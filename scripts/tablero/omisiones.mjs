// Datos que faltaron para que el motor pusiera en 1.er lugar el diagnóstico que indicó el médico (para el tablero).
// Uso: node scripts/tablero/omisiones.mjs <registro.json> <index.html> <salida omisiones.json>
//   Variables: PW_RUTA=/ruta/al/chromium (en la nube) o PW_CANAL=msedge (Windows sin Chrome).
// Para cada caso cerrado con diagnóstico definitivo codificado que está en el catálogo del motor (sin contar RCP), reproduce el caso
// en el motor (misma función que scripts/retroalimentacion.mjs) y simula, uno por uno, los signos, preguntas, antecedentes y exámenes
// que usan las reglas de ese diagnóstico y que el médico no registró. Guarda los que lo suben de puesto y si con ellos llega al 1.º.
// Los campos obligatorios del motor (especie, peso, edad, sexo, conciencia, constantes y examen físico) no cuentan como dato faltante.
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
const dir = await mkdtemp(join(tmpdir(), "hvcp-omis-"));
const browser = await chromium.launch(process.env.PW_RUTA ? { executablePath: process.env.PW_RUTA } : { channel: process.env.PW_CANAL || "chrome" });
let res, motor;
try {
  await writeFile(join(dir, "index.html"), await readFile(htmlP));
  await writeFile(join(dir, "config.js"), 'window.HVCP_CONFIG={supabaseUrl:"https://TU-PROYECTO.supabase.co",supabaseAnonKey:"PEGUE-AQUI-LA-ANON-KEY"};');
  const page = await browser.newPage(); const err = []; page.on("pageerror", (e) => err.push(String(e))); page.on("dialog", (d) => d.dismiss());
  await page.route("**/*", (r) => (r.request().url().startsWith("file:") ? r.continue() : r.abort()));
  await page.goto(pathToFileURL(join(dir, "index.html")).href);
  motor = await page.evaluate(() => MOTOR_VER + "+" + MOTOR_BUILD);
  res = await page.evaluate(analizarEnMotor, { casos: cands });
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
await writeFile(salida, JSON.stringify({ generado: new Date().toISOString(), motor, casos }));
console.log(`Omisiones: ${Object.keys(casos).length} casos analizados con el motor ${motor}`);
