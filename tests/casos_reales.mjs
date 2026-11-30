// Casos clínicos reales publicados (docs/v8/casos_reales.json: 34 reportes de acceso abierto de Europe PMC, codificados
// con el vocabulario del motor solo con los datos de cada fuente). Reproduce cada caso en index.html y, si se indica,
// en una versión base de git, y muestra la posición del diagnóstico final.
// Uso: node tests/casos_reales.mjs [referencia_base]   (PW_RUTA=/opt/pw-browsers/chromium en la nube; PW_CANAL=msedge en Windows sin Chrome)
import { chromium } from "@playwright/test";
import { readFile, writeFile, mkdtemp } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path"; import { tmpdir } from "node:os"; import { fileURLToPath, pathToFileURL } from "node:url";
const RAIZ = resolve(fileURLToPath(new URL("..", import.meta.url))), REF = process.argv[2];
const C = JSON.parse(await readFile(join(RAIZ, "docs/v8/casos_reales.json"), "utf8"));
const b = await chromium.launch(process.env.PW_RUTA ? { executablePath: process.env.PW_RUTA } : { channel: process.env.PW_CANAL || "chrome" });
async function pagina(html) {
  const d = await mkdtemp(join(tmpdir(), "cr-")); await writeFile(join(d, "index.html"), html);
  await writeFile(join(d, "config.js"), 'window.HVCP_CONFIG={supabaseUrl:"https://TU-PROYECTO.supabase.co",supabaseAnonKey:"PEGUE-AQUI-LA-ANON-KEY"};');
  const p = await b.newPage(); const err = []; p.on("pageerror", (e) => err.push(String(e)));
  await p.route("**/*", (r) => (r.request().url().startsWith("file:") ? r.continue() : r.abort()));
  await p.addInitScript(() => { try { localStorage.setItem("hvcp_medico", JSON.stringify({ id: "1", nombre: "Validación" })); localStorage.setItem("hvcp_aviso_pin", "1"); } catch (e) {} });
  await p.goto(pathToFileURL(join(d, "index.html")).href); return { p, err };
}
const run = (p, c) => p.evaluate((c) => { resetAll(); const cp = (o) => JSON.parse(JSON.stringify(o || {}));
  Object.assign(ST, { esp: c.especie || null, peso: c.peso ?? null, edad: c.edad || null, sexo: c.sexo || null, conc: c.conc || null, ex: cp(c.ex), motivo: c.motivo || null, ans: cp(c.ans) });
  ST.signs.clear(); (c.signs || []).filter((s) => SIGNS[s]).forEach((s) => ST.signs.add(s)); ST.hxs.clear(); (c.hxs || []).forEach((h) => ST.hxs.add(h));
  renderAll(); const l = scoreDx(), i = l.findIndex((x) => x.d.id === c.dx_id);
  return { pos: i < 0 ? 99 : i + 1, top: l.slice(0, 3).map((x) => x.d.id) }; }, c);
const A = await pagina(await readFile(join(RAIZ, "index.html"), "utf8"));
const B = REF ? await pagina(execFileSync("git", ["show", `${REF}:index.html`], { cwd: RAIZ, encoding: "utf8", maxBuffer: 64 << 20 })) : null;
let a1 = 0, a3 = 0, b1 = 0, b3 = 0; const P = (v) => (v === 99 ? "fuera" : v);
for (const c of C) {
  const x = await run(A.p, c), y = B ? await run(B.p, c) : null;
  a1 += x.pos === 1; a3 += x.pos <= 3; if (y) { b1 += y.pos === 1; b3 += y.pos <= 3; }
  console.log(`${String(c.n).padStart(2)} ${c.especie} ${c.dx_id.padEnd(13)} ${String(P(x.pos)).padEnd(5)}${y ? " (base " + P(y.pos) + ")" : ""}  ${x.top.join(", ")}  ${c.pmcid}`);
}
console.log(JSON.stringify({ casos: C.length, actual: { top1: a1, top3: a3 }, ...(B ? { base: { ref: REF, top1: b1, top3: b3 } } : {}), errores: A.err.length + (B ? B.err.length : 0) }));
await b.close();
