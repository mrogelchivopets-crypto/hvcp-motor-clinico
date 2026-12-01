// Barrido por escenarios de cada diagnóstico + prueba de estrés (sin red).
// Uso: node tests/escenarios_dx.mjs [casos_estres=20000]   (PW_RUTA=/opt/pw-browsers/chromium en la nube)
// Para cada diagnóstico, en cada combinación compatible de especie × sexo × edad × conciencia:
//   tipico   — todos sus signos que suman, la mejor respuesta de cada pregunta que suma, antecedentes y requisito cumplidos
//   sinPreg  — los mismos signos, sin responder preguntas (lo que pasa si el médico no responde)
//   ruido    — típico + 2 signos ajenos del mismo motivo
//   llave    — solo un signo llave (cada uno por separado)
//   decisivo — un signo llave + las respuestas de examen decisivas (≥ +40), si el diagnóstico las tiene
//   minimo   — el signo llave + los 2 datos que más suman
// Mide si el diagnóstico queda 1.º y entre los 3 primeros. Un diagnóstico que no queda 1.º en «tipico» es un defecto del motor;
// los demás escenarios miden cuánto depende de los datos. La prueba de estrés genera casos al azar y verifica que no haya
// errores de página, puntajes no numéricos ni nota SOAP vacía. Resultado en docs/v8/escenarios_dx.json.
import { chromium } from "@playwright/test";
import { readFile, writeFile, mkdtemp, mkdir } from "node:fs/promises";
import { join, resolve } from "node:path"; import { tmpdir } from "node:os"; import { fileURLToPath, pathToFileURL } from "node:url";
const RAIZ = resolve(fileURLToPath(new URL("..", import.meta.url))), N_ESTRES = Number(process.argv[2] || 20000);
const spec = await readFile(join(RAIZ, "tests/equivalencia.spec.js"), "utf8");
const fn = (n) => { const i = spec.indexOf(`function ${n}(`); return spec.slice(i, spec.indexOf("\n}\n", i) + 2); };
const b = await chromium.launch(process.env.PW_RUTA ? { executablePath: process.env.PW_RUTA } : { channel: process.env.PW_CANAL || "chrome" });
const d = await mkdtemp(join(tmpdir(), "esc-")); await writeFile(join(d, "index.html"), await readFile(join(RAIZ, "index.html")));
await writeFile(join(d, "config.js"), 'window.HVCP_CONFIG={supabaseUrl:"https://TU-PROYECTO.supabase.co",supabaseAnonKey:"x"};');
const p = await b.newPage(); const err = []; p.on("pageerror", (e) => err.push(String(e))); p.on("dialog", (x) => x.dismiss());
await p.route("**/*", (r) => (r.request().url().startsWith("file:") ? r.continue() : r.abort()));
await p.addInitScript(() => { try { localStorage.setItem("hvcp_medico", JSON.stringify({ id: "1", nombre: "Escenarios" })); localStorage.setItem("hvcp_aviso_pin", "1"); } catch (e) {} });
await p.goto(pathToFileURL(join(d, "index.html")).href);
await p.evaluate(`window.__gen=${fn("generarYAplicar")};`);

// 1) Barrido por escenarios (por diagnóstico, para no bloquear la página en una sola llamada)
const ids = await p.evaluate(() => DX.map((x) => x.id));
const res = {};
for (const id of ids) {
  res[id] = await p.evaluate((id) => {
    const d = DX.find((x) => x.id === id), Q = new Map(QS.map((q) => [q.id, q]));
    const sexos = (() => { let perm = P_SEXO.map((o) => o[0]);
      d.r.filter(([q, , dl]) => q === "sexo" && dl <= -60).forEach(([, v]) => { const neg = v.filter((x) => x[0] === "!").map((x) => x.slice(1)); perm = neg.length ? perm.filter((x) => neg.includes(x)) : perm.filter((x) => !v.includes(x)); });
      ((d.need && d.need.a) || []).filter(([q]) => q === "sexo").forEach(([, v]) => { perm = perm.filter((x) => v.includes(x)); });
      if (d.id === "piometra") perm = perm.filter((x) => ["he", "hl"].includes(x)); if (d.id === "eclampsia") perm = perm.filter((x) => x === "hl");
      return perm; })();
    const edades = P_EDAD.map((x) => x[0]).filter((e) => !d.r.some(([q, v, dl]) => q === "edad" && dl <= -40 && v.includes(e)));
    const concs = ["alerta", "dep", "estupor"];
    const pos = d.r.filter(([q, v, dl]) => dl > 0 && v.length && !v.some((x) => String(x)[0] === "!"));
    const mejor = {}; pos.forEach(([q, v, dl, , cond]) => { if (["sexo", "edad", "especie", "conc", "hemo"].includes(q)) return; if (!mejor[q] || mejor[q].dl < dl) mejor[q] = { v: v[0], dl, cond }; });
    const decisivas = Object.entries(mejor).filter(([q, x]) => x.dl >= 40 && q !== "ant" && Q.has(q) && Q.get(q).lab);
    const sOk = (k, sx) => SIGNS[k] && (!SIGSX[k] || SIGSX[k].includes(sx));
    const correr = (esp, sx, ed, cn, signs, ans, hxs) => {
      resetAll(); ST.avisoMot = true; ST.esp = esp; ST.sexo = sx; ST.edad = ed; ST.conc = cn; ST.peso = esp === "f" ? 4 : 15;
      const k0 = signs[0]; const mot = MOTIVOS.find((m) => m.signs.includes(k0) || m.pre.includes(k0)); ST.motivo = mot ? mot.id : null;
      signs.forEach((s) => ST.signs.add(s)); hxs.forEach((h) => ST.hxs.add(h));
      Object.entries(ans).forEach(([q, v]) => { const QQ = Q.get(q); if (QQ) ST.ans[q] = QQ.multi ? [v] : v; });
      const l = scoreDx(); const i = l.findIndex((x) => x.d.id === id); return i < 0 ? 99 : i + 1;
    };
    const out = { tipico: [0, 0, 0], sinPreg: [0, 0, 0], ruido: [0, 0, 0], llave: [0, 0, 0], decisivo: [0, 0, 0], minimo: [0, 0, 0], fallosTipico: [] };
    const sumar = (k, pos) => { out[k][0]++; if (pos === 1) out[k][1]++; if (pos <= 3) out[k][2]++; };
    for (const esp of d.sp) for (const sx of sexos) for (const ed of edades) for (const cn of concs) {
      const llaves = d.k.filter((k) => sOk(k, sx)); if (!llaves.length) continue;
      const apoyo = Object.entries(d.s).filter(([k, w]) => w > 0 && sOk(k, sx)).map(([k]) => k);
      const signsT = [...new Set([llaves[0], ...apoyo, ...llaves])];
      if (d.need) (d.need.s || []).slice(0, 1).forEach((k) => { if (sOk(k, sx) && !signsT.includes(k)) signsT.push(k); });
      const ansT = {}, hxT = []; Object.entries(mejor).forEach(([q, x]) => { if (q === "ant") hxT.push(x.v); else { ansT[q] = x.v; if (x.cond) ansT[x.cond[0]] = x.cond[1][0]; } });
      if (d.need && !(d.need.s || []).some((k) => signsT.includes(k))) { const a = ((d.need.a || []).filter(([q]) => q !== "sexo"))[0]; if (a) { if (a[0] === "ant") hxT.push(a[1][0]); else ansT[a[0]] = a[1][0]; } }
      const pT = correr(esp, sx, ed, cn, signsT, ansT, hxT); sumar("tipico", pT); if (pT !== 1 && out.fallosTipico.length < 6) out.fallosTipico.push({ esp, sx, ed, cn, pos: pT, top: scoreDx().slice(0, 3).map((x) => x.d.id) });
      sumar("sinPreg", correr(esp, sx, ed, cn, signsT, {}, []));
      const mot = MOTIVOS.find((m) => m.signs.includes(signsT[0])); const ajenos = mot ? mot.signs.filter((k) => !(k in d.s) && !d.k.includes(k) && sOk(k, sx)).slice(0, 2) : [];
      sumar("ruido", correr(esp, sx, ed, cn, [...signsT, ...ajenos], ansT, hxT));
      llaves.forEach((k) => sumar("llave", correr(esp, sx, ed, cn, [k], {}, [])));
      if (decisivas.length) sumar("decisivo", correr(esp, sx, ed, cn, [llaves[0]], Object.fromEntries(decisivas.map(([q, x]) => [q, x.v])), []));
      const top2 = [...apoyo.map((k) => [k, d.s[k], "s"]), ...Object.entries(mejor).map(([q, x]) => [q, x.dl, "a"])].sort((a, b2) => b2[1] - a[1]).slice(0, 2);
      sumar("minimo", correr(esp, sx, ed, cn, [llaves[0], ...top2.filter((t) => t[2] === "s").map((t) => t[0])], Object.fromEntries(top2.filter((t) => t[2] === "a" && t[0] !== "ant").map((t) => [t[0], mejor[t[0]].v])), top2.filter((t) => t[0] === "ant").map((t) => mejor.ant.v)));
    }
    return { n: d.n, ...out };
  }, id);
}

// 2) Prueba de estrés: casos al azar, sin errores, puntajes numéricos y nota SOAP no vacía
const estres = { casos: 0, sinNumero: 0, soapVacia: 0, excepciones: 0, ejemplos: [] };
for (let i = 0; i < N_ESTRES; i += 500) {
  const r = await p.evaluate(([i0, n]) => {
    const o = { casos: 0, sinNumero: 0, soapVacia: 0, excepciones: 0, ejemplos: [] };
    for (let j = 0; j < n; j++) {
      const sem = 7919 * (i0 + j + 1) + 15485863;
      try { resetAll(); ST.avisoMot = true; __gen(sem); const l = scoreDx(); o.casos++;
        if (l.some((x) => typeof x.sc !== "number" || isNaN(x.sc))) { o.sinNumero++; if (o.ejemplos.length < 3) o.ejemplos.push({ sem, tipo: "puntaje" }); }
        if (j % 10 === 0) { (window.__soapSinValidar || genSOAPbase)(); if (!document.getElementById("soap").value.trim()) { o.soapVacia++; if (o.ejemplos.length < 3) o.ejemplos.push({ sem, tipo: "soap" }); } }
      } catch (e) { o.excepciones++; if (o.ejemplos.length < 3) o.ejemplos.push({ sem, tipo: "excepción", msg: String(e).slice(0, 150) }); }
    }
    return o;
  }, [i, Math.min(500, N_ESTRES - i)]);
  for (const k of ["casos", "sinNumero", "soapVacia", "excepciones"]) estres[k] += r[k]; estres.ejemplos.push(...r.ejemplos);
}
await b.close();

const pc = (a) => (a[0] ? +(100 * a[1] / a[0]).toFixed(1) : null), pc3 = (a) => (a[0] ? +(100 * a[2] / a[0]).toFixed(1) : null);
const tot = {}; for (const k of ["tipico", "sinPreg", "ruido", "llave", "decisivo", "minimo"]) { const s = [0, 0, 0]; Object.values(res).forEach((x) => { s[0] += x[k][0]; s[1] += x[k][1]; s[2] += x[k][2]; }); tot[k] = { evaluaciones: s[0], top1: pc(s), top3: pc3(s) }; }
const fallos = Object.entries(res).filter(([, x]) => x.tipico[0] && x.tipico[1] < x.tipico[0]).map(([id, x]) => ({ id, n: x.n, tipico_top1: pc(x.tipico), tipico_top3: pc3(x.tipico), ejemplos: x.fallosTipico }))
  .sort((a, b2) => a.tipico_top1 - b2.tipico_top1);
const out = { fecha: new Date().toISOString(), diagnosticos: ids.length, totales: tot, fallosEnTipico: fallos,
  porDiagnostico: Object.fromEntries(Object.entries(res).map(([id, x]) => [id, Object.fromEntries(["tipico", "sinPreg", "ruido", "llave", "decisivo", "minimo"].map((k) => [k, { n: x[k][0], top1: pc(x[k]), top3: pc3(x[k]) }]))])),
  estres, erroresPagina: err.slice(0, 10) };
await mkdir(join(RAIZ, "docs/v8"), { recursive: true }); await writeFile(join(RAIZ, "docs/v8/escenarios_dx.json"), JSON.stringify(out, null, 1));
console.log(JSON.stringify({ diagnosticos: out.diagnosticos, totales: tot, fallosEnTipico: fallos.length, peores: fallos.slice(0, 12).map((f) => `${f.id} ${f.tipico_top1}%/${f.tipico_top3}%`), estres: { ...estres, ejemplos: estres.ejemplos.slice(0, 5) }, erroresPagina: err.length }, null, 1));
process.exit(err.length || estres.excepciones || estres.sinNumero ? 1 : 0);
