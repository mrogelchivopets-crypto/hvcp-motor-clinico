// Simulación sustituta v3.2 frente a v3.3 (M66): corre los casos de sim_casos.py en index.html y da la posición del dx.
// Uso: node scripts/servir.mjs 5174 &   PW_RUTA=/opt/pw-browsers/chromium node scripts/vetcie/sim_proxy.mjs casos.json salida.json
import { chromium } from "@playwright/test"; import fs from "node:fs";
const [, , ENT, SAL] = process.argv; const C = JSON.parse(fs.readFileSync(ENT, "utf8"));
const b = await chromium.launch(process.env.PW_RUTA ? { executablePath: process.env.PW_RUTA } : {});
const ctx = await b.newContext();
await ctx.route("**/*", (r) => { const u = new URL(r.request().url()); if (u.hostname !== "127.0.0.1") return r.abort();
  if (u.pathname.endsWith("/config.js")) return r.fulfill({ contentType: "text/javascript", body: 'window.HVCP_CONFIG={supabaseUrl:"x",supabaseAnonKey:"x"};' }); return r.continue(); });
await ctx.addInitScript(() => { localStorage.setItem("hvcp_medico", JSON.stringify({ id: "1", nombre: "P" })); localStorage.setItem("hvcp_aviso_pin", "1"); });
const p = await ctx.newPage(); const err = []; p.on("pageerror", (e) => err.push(String(e)));
await p.goto(process.env.MOTOR_URL || "http://127.0.0.1:5174/index.html"); await p.waitForTimeout(300);
const R = await p.evaluate((C) => C.map((c) => {
  ["edad","sexo","hemo","peso","motivo","motivo2","conc"].forEach((k) => (ST[k] = null));
  ST.esp = c.esp; ST.edad = c.edad || null; ST.sexo = c.sexo || null; ST.hemo = c.hemo || null; ST.signs = new Set((c.signs || []).filter((s) => SIGNS[s])); ST.hxs = new Set(); ST.vac = new Set();
  ST.ans = { ...(c.ans || {}) }; ST.ex = { ...(c.ex || {}) };
  let l; try { l = scoreDx().map((x) => x.d.id); } catch (e) { return { id: c.id, ver: c.ver, modo: c.modo, err: String(e) }; }
  const i = l.findIndex((x) => c.dx.includes(x));
  return { id: c.id, ver: c.ver, modo: c.modo, n: ST.signs.size, pos: i < 0 ? 99 : i + 1, top: l.slice(0, 3) };
}), C);
fs.writeFileSync(SAL, JSON.stringify({ R, err })); console.log("casos", R.length, "errores", err.length); await b.close();
