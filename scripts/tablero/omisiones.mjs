// Datos que faltaron para que el motor pusiera en 1.er lugar el diagnóstico que indicó el médico (para el tablero).
// Uso: node scripts/tablero/omisiones.mjs <registro.json> <index.html> <salida omisiones.json>
//   Variables: PW_RUTA=/ruta/al/chromium (en la nube) o PW_CANAL=msedge (Windows sin Chrome).
// Para cada caso cerrado con diagnóstico definitivo codificado que está en el catálogo del motor (sin contar RCP), reproduce el caso
// en el motor (misma función que scripts/retroalimentacion.mjs) y simula, uno por uno, los signos, preguntas, antecedentes y exámenes
// que usan las reglas de ese diagnóstico y que el médico no registró. Guarda los que lo suben de puesto y si con ellos llega al 1.º.
// Los campos obligatorios del motor (especie, peso, edad, sexo, conciencia, constantes y examen físico) no cuentan como dato faltante.
// Además reconstruye los «Exámenes por realizar» de la nota SOAP de cada caso (los de los diagnósticos que fueron a la nota,
// con la misma regla del motor: sustitutos de exámenes no disponibles, ajuste por especie, glucosa ya medida e ictericia).
import { chromium } from "@playwright/test";
import { readFile, writeFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { analizarEnMotor } from "../retroalimentacion.mjs";

const [regP, htmlP, salida] = process.argv.slice(2);
if (!salida) { console.error("Uso: node omisiones.mjs <registro.json> <index.html> <salida.json>"); process.exit(2); }
const R = JSON.parse(await readFile(regP, "utf8"));
const cerrado = (k) => !!(k && (k.sinDx || (k.dx && k.conf)));
const cands = [];
for (const c of R.casos) {
  const k = R.cierres[c.id];
  if (c.prueba || c.anulado || !cerrado(k) || k.sinDx || !k.dx || !k.dx.c) continue;
  if (c.ent && (c.ent.rcp || c.ent.conc === "ssv")) continue;
  cands.push({ codigo: c.id, dx: String(k.dx.c).trim(), top1: c.sal && c.sal.top && c.sal.top[0] ? c.sal.top[0].c : null, ent: c.ent || {} });
}
const todos = R.casos.filter((c) => !c.prueba && !c.anulado && !(c.ent && (c.ent.rcp || c.ent.conc === "ssv")))
  .map((c) => ({ codigo: c.id, soap: (c.sal && c.sal.soap) || [], ent: { esp: c.ent && c.ent.esp, ex: c.ent && c.ent.ex, signsAll: c.ent && c.ent.signsAll, signs: c.ent && c.ent.signs } }));
const dir = await mkdtemp(join(tmpdir(), "hvcp-omis-"));
const browser = await chromium.launch(process.env.PW_RUTA ? { executablePath: process.env.PW_RUTA } : { channel: process.env.PW_CANAL || "chrome" });
let res, motor, exam;
try {
  await writeFile(join(dir, "index.html"), await readFile(htmlP));
  await writeFile(join(dir, "config.js"), 'window.HVCP_CONFIG={supabaseUrl:"https://TU-PROYECTO.supabase.co",supabaseAnonKey:"PEGUE-AQUI-LA-ANON-KEY"};');
  const page = await browser.newPage(); const err = []; page.on("pageerror", (e) => err.push(String(e))); page.on("dialog", (d) => d.dismiss());
  await page.route("**/*", (r) => (r.request().url().startsWith("file:") ? r.continue() : r.abort()));
  await page.goto(pathToFileURL(join(dir, "index.html")).href);
  motor = await page.evaluate(() => MOTOR_VER + "+" + MOTOR_BUILD);
  res = await page.evaluate(analizarEnMotor, { casos: cands });
  exam = await page.evaluate((casos) => {
    const G = (id) => /^rx_/.test(id) ? "Radiografía" : ["afast", "tfast", "eco_abd", "ecocardio"].includes(id) ? "Ecografía"
      : /^snap_|^leish$/.test(id) ? "Prueba rápida" : ["abdominocentesis", "toracocentesis", "citologia", "cito_vag"].includes(id) ? "Procedimiento"
      : ["ecg", "pa", "spo2"].includes(id) ? "Monitoreo" : "Laboratorio";
    const cat = Object.fromEntries(Object.entries(LB).map(([id, v]) => [id, { n: v.n, g: G(id) }]));
    const out = {};
    for (const c of casos) {
      const e = c.ent || {}; resetAll(); ST.esp = e.esp || null; ST.ex = { ...(e.ex || {}) };
      const alta = (c.soap || []).map((cod) => DX.find((d) => d.c === cod)).filter(Boolean);
      const ids = {};
      alta.forEach((d) => d.lab.forEach((l) => { let id = l.replace("!", ""), u = l[0] === "!"; if (!LB[id]) return; if (LB[id].inv === false) { if (LSUB[id]) id = LSUB[id]; else return; } id = labSp(id); if (!id) return; ids[id] = ids[id] || u; }));
      if (alta.length && (e.signsAll || e.signs || []).includes("icter")) { ids.hepatico = true; ids.uro = true; }
      out[c.codigo] = Object.entries(ids).map(([id, u]) => [id, u ? 1 : 0]);
    }
    resetAll(); return { cat, casos: out };
  }, todos);
  if (err.length) throw new Error("Errores del motor: " + err.join(" | "));
} finally { await browser.close(); await rm(dir, { recursive: true, force: true }); }

// Los campos obligatorios (datos del paciente, vacunación, constantes y examen físico) ya no pueden faltar: si no se marcó el
// signo que sale del examen es porque el examen fue normal, no una omisión. Solo la glucemia del examen es opcional.
const OBLIG = new Set(["Dato del paciente", "Condición corporal", "Vacunación", "Constante o examen físico"]);
const obligatorio = (x) => OBLIG.has(x.tipo) && x.clave !== "q:gluc";
const casos = {};
cands.forEach((c, i) => {
  const r = res[i];
  if (!r.dxId || !r.base) return; // fuera del catálogo del motor
  const util = (r.faltantes || []).filter((x) => !obligatorio(x) && x.conDato.pos && (!r.base.pos || x.conDato.pos < r.base.pos));
  casos[c.codigo] = { pos: r.base.pos, con_todo: r.conTodo ? r.conTodo.pos : r.base.pos,
    datos: util.map((x) => ({ tipo: x.tipo, dato: x.dato, pos: x.conDato.pos })) };
});
await writeFile(salida, JSON.stringify({ generado: new Date().toISOString(), motor, casos, examenes: exam.casos, examenes_cat: exam.cat }));
console.log(`Omisiones: ${Object.keys(casos).length} casos analizados; exámenes recomendados en ${Object.keys(exam.casos).length} notas SOAP · motor ${motor}`);
