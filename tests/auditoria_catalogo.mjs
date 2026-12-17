// Auditoría estática del catálogo del motor (sin red): referencias rotas o incoherentes entre diagnósticos, signos,
// preguntas, motivos, fármacos, exámenes y códigos VetCIE-1. Sale con código 1 si encuentra errores.
// Uso: node tests/auditoria_catalogo.mjs   (PW_RUTA=/opt/pw-browsers/chromium en la nube; PW_CANAL=msedge en Windows sin Chrome)
import { chromium } from "@playwright/test";
import { readFile, writeFile, mkdtemp } from "node:fs/promises";
import { join, resolve } from "node:path"; import { tmpdir } from "node:os"; import { fileURLToPath, pathToFileURL } from "node:url";
const RAIZ = resolve(fileURLToPath(new URL("..", import.meta.url)));
const b = await chromium.launch(process.env.PW_RUTA ? { executablePath: process.env.PW_RUTA } : { channel: process.env.PW_CANAL || "chrome" });
const d = await mkdtemp(join(tmpdir(), "aud-")); await writeFile(join(d, "index.html"), await readFile(join(RAIZ, "index.html")));
await writeFile(join(d, "config.js"), 'window.HVCP_CONFIG={supabaseUrl:"https://TU-PROYECTO.supabase.co",supabaseAnonKey:"x"};');
const p = await b.newPage(); const err = []; p.on("pageerror", (e) => err.push(String(e)));
await p.route("**/*", (r) => (r.request().url().startsWith("file:") ? r.continue() : r.abort()));
await p.goto(pathToFileURL(join(d, "index.html")).href);
const r = await p.evaluate(() => {
  const E = [], W = [], e = (t) => E.push(t), w = (t) => W.push(t);
  const Q = new Map(QS.map((q) => [q.id, q])), ops = (q) => new Set(q.o.map((o) => o[0]));
  // Preguntas «derivadas» que no están en QS pero el motor sí responde (answers(), exDerive)
  resetAll(); const derivadas = new Set(["especie", "edad", "sexo", "hemo", "conc", "vp", "vr", "vpl", "vfl", "ant", "hx", "card", "dm", "convhx", ...Object.keys(SIGNS).map((s) => "s_" + s), "s_urin", "s_exptnr", "s_gi2"]);
  // Datos que salen del examen físico: se calculan con un examen completo de prueba (galope → «galope» y «cardx», condición corporal → «cc», escala de dolor → «dolorx», etc.)
  for (const card of ["galope", "arrit", "soplo", "n"]) { ST.esp = "c"; ST.peso = 10; ST.ex = { temp: "38.5", fc: "100", fr: "20", gluc: "100", muc: "rosa", tllc: "n", pulso: "n", card, pulm: "n", vej: "n", cc: "3", dolor: "2", ecto: "garr", mam: "no", linf: "no", abm: "no" };
    try { Object.keys(exDerive().a || {}).forEach((k) => derivadas.add(k)); } catch (x) {} }
  resetAll();
  const opcDerivadas = { especie: ["c", "f"], edad: P_EDAD.map((x) => x[0]), sexo: P_SEXO.map((x) => x[0]), hemo: P_HEMO.map((x) => x[0]), conc: P_CONC.map((x) => x[0]), ant: HXS.map((x) => x[0]) };
  const ids = new Set(); DX.forEach((x) => { if (ids.has(x.id)) e(`Diagnóstico repetido: ${x.id}`); ids.add(x.id); });
  const qids = new Set(); QS.forEach((q) => { if (qids.has(q.id)) e(`Pregunta repetida: ${q.id}`); qids.add(q.id); (q.w || []).forEach((s) => { if (!SIGNS[s]) e(`Pregunta ${q.id}: signo de activación inexistente «${s}»`); }); });
  MOTIVOS.forEach((m) => [...m.signs, ...m.pre].forEach((s) => { if (!SIGNS[s]) e(`Motivo ${m.id}: signo inexistente «${s}»`); }));
  const LBk = new Set(Object.keys(LB)), DRk = new Set([...Object.keys(DR), ...Object.keys(GAP)]);
  for (const x of DX) {
    if (!x.n) e(`${x.id}: sin nombre`); if (!x.c) w(`${x.id}: sin código VetCIE-1`); else if (!x.c.includes("/") && !VC.has(x.c)) w(`${x.id}: código ${x.c} no está en el clasificador VetCIE-1`);
    if (!SYS[x.sys]) e(`${x.id}: sistema inexistente «${x.sys}»`);
    if (!x.sp || !x.sp.length) e(`${x.id}: sin especie`);
    if (!x.k || !x.k.length) e(`${x.id}: sin signos llave`); (x.k || []).forEach((s) => { if (!SIGNS[s] && s !== "expt") e(`${x.id}: signo llave inexistente «${s}»`); });
    Object.keys(x.s || {}).forEach((s) => { if (!SIGNS[s]) e(`${x.id}: peso para signo inexistente «${s}»`); });
    Object.keys(x.miss || {}).forEach((s) => { if (!SIGNS[s]) e(`${x.id}: «miss» con signo inexistente «${s}»`); });
    const reglas = [...(x.r || []), ...((x.need && x.need.a) || []).map(([q, v]) => [q, v, 0, ""])];
    if (x.need) (x.need.s || []).forEach((s) => { if (!SIGNS[s]) e(`${x.id}: «need» con signo inexistente «${s}»`); });
    for (const [q, vals, dl, , cond] of reglas) {
      const vs = (vals || []).map((v) => String(v).replace("!", ""));
      if (Q.has(q)) { const o = ops(Q.get(q)); vs.forEach((v) => { if (!o.has(v)) e(`${x.id}: regla ${q}=${v}: la pregunta no tiene esa opción`); }); }
      else if (opcDerivadas[q]) { vs.forEach((v) => { if (!opcDerivadas[q].includes(v)) e(`${x.id}: regla ${q}=${v}: valor inexistente`); }); }
      else if (!vs.length && !dl) w(`${x.id}: regla vacía sobre «${q}» (peso 0, no hace nada)`);
      else if (!derivadas.has(q)) e(`${x.id}: regla sobre «${q}», que no es pregunta ni dato derivado`);
      if (typeof dl !== "number" || isNaN(dl)) e(`${x.id}: regla ${q} con peso no numérico`);
      if (cond) { const [cq, cv] = cond; if (Q.has(cq)) cv.forEach((v) => { if (!ops(Q.get(cq)).has(String(v).replace("!", ""))) e(`${x.id}: condición ${cq}=${v} inexistente`); }); }
    }
    (x.lab || []).forEach((l) => { const id = l.replace("!", ""); if (!LBk.has(id)) e(`${x.id}: examen inexistente «${id}»`); });
    (x.tx || []).forEach(([f]) => { if (f !== "_" && !DRk.has(f)) e(`${x.id}: fármaco inexistente «${f}»`); });
    if (!x.why) w(`${x.id}: sin explicación (why)`); if (!x.ref) w(`${x.id}: sin referencia bibliográfica`);
    // ¿Puede aparecer? Puntaje máximo alcanzable con sus signos y reglas positivas (sin requisitos)
    const max = (x.b || 0) + Object.values(x.s || {}).filter((v) => v > 0).reduce((a, v) => a + v, 0) + (x.r || []).filter((r) => r[2] > 0).reduce((a, r) => a + r[2], 0);
    if (max < 40) w(`${x.id}: puntaje máximo alcanzable bajo (${max})`);
  }
  Object.entries(DX_EQUIV).forEach(([a, c]) => { if (!DX.some((x) => x.c === c)) e(`DX_EQUIV ${a} → ${c}: ningún diagnóstico del motor tiene ese código`); });
  Object.entries(SUB).forEach(([a, c]) => { if (!DR[c]) e(`Sustituto de ${a} → ${c}: no está en el listado de fármacos`); });
  return { errores: E, avisos: W, dx: DX.length, signos: Object.keys(SIGNS).length, preguntas: QS.length, motivos: MOTIVOS.length };
});
await b.close();
console.log(JSON.stringify({ ...r, erroresPagina: err }, null, 1));
process.exit(r.errores.length || err.length ? 1 : 0);
