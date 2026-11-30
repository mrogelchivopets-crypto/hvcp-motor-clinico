// Equivalencia clínica «antes / después»: el motor en la carpeta (index.html) debe dar EXACTAMENTE el mismo
// resultado que la última versión guardada en git (HEAD) para las mismas entradas. Así se comprueba que un cambio
// no mueve diagnósticos, puntajes ni alertas sin querer. Si el cambio SÍ debe moverlos (un ajuste de reglas
// aprobado, M#), las diferencias que muestra la prueba son justamente las que hay que revisar y anotar en CAMBIOS.md.
// Desde la v8.0 (28/11/2026) reemplaza la comparación fija con la v7.9.6, que dejó de servir con el estado
// hemodinámico calculado y la escala de conciencia.
//
// Cada caso se genera al azar (semilla fija, reproducible) en la versión base usando los propios
// catálogos del motor (MOTIVOS, SIGNS, QS, VAC, HXS, EX_*) y las mismas funciones que usa la
// interfaz (setEsp, setMotivo, toggleSign, answer, setEx…). Las acciones se repiten tal cual en
// la versión nueva y se compara:
//   · scoreDx() completo: id, puntaje, hallazgos a favor/en contra, desempates (incluye el top 5)
//   · altaList(), alertas (ST._al) y el HTML de alertas, diagnósticos, laboratorios,
//     fluidoterapia, IRIS, sistemas, preguntas y barra inferior
//   · la nota SOAP completa (con la hora congelada para que la fecha coincida)
//
// Variables opcionales:
//   EQ_CASOS=800                           número de casos (por defecto 800, el mínimo que pide CLAUDE.md)
//   EQ_REF=origin/main                     compara contra otra referencia de git (por defecto HEAD)
//   EQ_REPORTE=1                           no se detiene en la primera diferencia: guarda TODOS los casos distintos
//                                          (entradas, top-5, alta y alertas antes/después) en test-results/equivalencia_reporte_<lote>.json
//                                          para revisar un ajuste de reglas aprobado
//   EQ_BASE=/tests/fixtures/anterior.html  compara contra un archivo (la versión que deja catalogo:importar);
//                                          tests/fixtures/original_v7_9_6.html es la v7.9.6 (solo con EQ_V7=1)
//   EQ_MODO=diagnostico                    compara solo el razonamiento clínico (diagnósticos, puntajes,
//                                          alertas, preguntas, sistemas, fluidoterapia e IRIS) y no el texto
//                                          que sale del catálogo (planes, exámenes, nota SOAP), que es lo que
//                                          cambia a propósito al actualizar medicamentos o exámenes.
import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const CASOS = Number(process.env.EQ_CASOS || 800);
// Versión base: por defecto el index.html de HEAD, escrito en tests/fixtures/base_git.html (no se sube al repositorio).
function baseDesdeGit() {
  const ref = process.env.EQ_REF || "HEAD";
  const html = execFileSync("git", ["show", `${ref}:index.html`], { cwd: RAIZ, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  mkdirSync(join(RAIZ, "tests", "fixtures"), { recursive: true });
  writeFileSync(join(RAIZ, "tests", "fixtures", "base_git.html"), html);
  return "/tests/fixtures/base_git.html";
}
const BASE = process.env.EQ_BASE || baseDesdeGit();
// El generador de casos de la v8.0 marca el estado de conciencia (obligatorio desde la v8.0); EQ_V7=1 lo omite
// para comparar dos versiones anteriores a la v8.0.
const CON_CONC = !process.env.EQ_V7;
const REPORTE = !!process.env.EQ_REPORTE;
const SOLO_DX = process.env.EQ_MODO === "diagnostico";
const LOTES = 8;
const HORA_FIJA = new Date("2026-11-17T10:30:00-06:00");

// Se ejecuta dentro de la página original: genera y aplica un caso, devuelve las acciones.
// Acepta generarYAplicar(semilla) (forma anterior, la usan la tarea programada y otros scripts) o generarYAplicar([semilla, conConc]).
function generarYAplicar(arg) {
  const [semilla, conConc] = Array.isArray(arg) ? arg : [arg, typeof setConc === "function"];
  let s = semilla >>> 0 || 1;
  const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  const p = (prob) => rnd() < prob;
  const uno = (l) => l[Math.floor(rnd() * l.length)];
  const num = (a, b, dec = 0) => (a + rnd() * (b - a)).toFixed(dec);
  const log = [];
  const hacer = (fn, ...args) => { log.push([fn, ...args]); window[fn](...args); };

  const esp = p(0.92) ? uno(P_ESP)[0] : null;
  if (esp) hacer("setEsp", esp);
  if (p(0.85)) hacer("setEdad", uno(P_EDAD)[0]);
  if (p(0.85)) hacer("setSexo", uno(P_SEXO)[0]);
  if (p(0.85)) hacer("setHemo", uno(P_HEMO)[0]);
  // v8.0: estado de conciencia (sobre todo alerta; a veces deprimido, estupor, coma, Crítico ER o sin signos vitales)
  if (conConc && typeof setConc === "function" && p(0.9)) { const r = rnd(); hacer("setConc", r < 0.55 ? "alerta" : r < 0.75 ? "dep" : r < 0.83 ? "estupor" : r < 0.88 ? "coma" : r < 0.96 ? "crit" : "ssv"); }
  if (p(0.8)) hacer("setPeso", num(0.8, 55, 1));
  if (esp && p(0.7)) { const n = 1 + Math.floor(rnd() * 2); for (let i = 0; i < n; i++) hacer("setVac", uno(VAC[esp])[0]); }
  if (p(0.5)) { const n = 1 + Math.floor(rnd() * 3); for (let i = 0; i < n; i++) hacer("setHx", uno(HXS)[0]); }
  // Examen físico
  if (p(0.6)) hacer("setEx", "temp", num(35, 42.5, 1));
  if (p(0.55)) hacer("setEx", "fc", num(35, 240));
  if (p(0.5)) hacer("setEx", "fr", num(8, 90));
  if (p(0.6)) hacer("setEx", "muc", uno(EX_MUC)[0]);
  if (p(0.55)) hacer("setEx", "tllc", uno(EX_TLLC)[0]);
  if (p(0.45)) hacer("setEx", "pulso", uno(EX_PULSO)[0]);
  if (p(0.4)) hacer("setEx", "card", uno(EX_CARD)[0]);
  if (p(0.4)) hacer("setEx", "pulm", uno(EX_PULM)[0]);
  if (p(0.3)) hacer("setEx", "vej", uno(EX_VEJ)[0]);
  if (p(0.4)) hacer("setEx", "dh", uno(EX_DH)[0]);
  if (p(0.35)) hacer("setEx", "dolor", uno(EX_DOL)[0]);
  if (p(0.25)) hacer("setEx", "gluc", num(25, 520));
  if (p(0.3)) hacer("setEx", "cc", String(1 + Math.floor(rnd() * 5)));
  if (p(0.12)) hacer("setEx", "mam", "si");
  if (p(0.12)) hacer("setEx", "linf", "gen");
  if (p(0.12)) hacer("setEx", "abm", "si");
  if (p(0.2)) hacer("setEx", "ecto", uno(["no", "garr", "pulg"]));
  // Motivo, signos y preguntas
  hacer("setMotivo", uno(MOTIVOS).id);
  if (p(0.2)) { const m2 = uno(MOTIVOS.filter((m) => m.id !== ST.motivo)).id; hacer("setMotivo2", m2); }
  const M = MOTIVOS.find((m) => m.id === ST.motivo);
  const nMot = Math.floor(rnd() * 5), nOtros = Math.floor(rnd() * 4);
  for (let i = 0; i < nMot && M.signs.length; i++) { const id = uno(M.signs); if (!ST.signs.has(id)) hacer("toggleSign", id); }
  const todos = Object.keys(SIGNS);
  for (let i = 0; i < nOtros; i++) { const id = uno(todos); if (!ST.signs.has(id)) hacer("toggleSign", id); }
  for (let ronda = 0; ronda < 2; ronda++) {
    visibleQs().forEach((q) => {
      if (ST.ans[q.id] !== undefined || !p(0.65)) return;
      const n = q.multi ? 1 + Math.floor(rnd() * 2) : 1;
      for (let i = 0; i < n; i++) hacer("answer", q.id, uno(q.o)[0]);
    });
  }
  if (p(0.25)) {
    const cand = scoreDx().slice(0, 4);
    if (cand.length) { const n = 1 + Math.floor(rnd() * Math.min(2, cand.length)); for (let i = 0; i < n; i++) { const id = uno(cand).d.id; log.push(["__soapSel", id]); ST.soapSel.add(id); } }
  }
  if (p(0.15)) { const t = uno(["rl", "ssn", "mix"]); log.push(["__fl", "tipo", t]); ST.fl.tipo = t; ST.fl.tipoSet = true; }
  log.push(["renderAll"]); renderAll();
  return log;
}

// Se ejecuta en la página nueva: repite las mismas acciones.
function aplicar(log) {
  for (const [fn, ...args] of log) {
    if (fn === "__soapSel") ST.soapSel.add(args[0]);
    else if (fn === "__fl") { ST.fl[args[0]] = args[1]; ST.fl.tipoSet = true; }
    else window[fn](...args);
  }
}

// Se ejecuta en ambas páginas: todo lo que produce el motor.
function extraer(soloDx) {
  const all = scoreDx();
  const html = (id) => { const e = document.getElementById(id); return e ? e.innerHTML : null; };
  const salida = {
    dx: all.map((x) => ({ id: x.d.id, sc: x.sc, nr: x.nr, tie: !!x.tie, lab: !!x.labHit, pos: x.pos, neg: x.neg, sg: x.sg })),
    alta: altaList(all).map((x) => [x.d.id, x.sc]),
    alertas: ST._al || [],
    respuestas: answers(),
    vistas: Object.fromEntries(["alerts", "dxcount", "dxlist", "labs", "fluids", "flout", "iriscard", "systems", "s1", "s2", "s3", "bbar"]
      .filter((id) => !soloDx || !["dxlist", "labs"].includes(id)).map((id) => [id, html(id)])),
  };
  if (soloDx) return salida;
  (window.__soapSinValidar || genSOAPbase)();
  // El número de versión de la nota puede diferir del original a propósito (p. ej. 7.9.6 → 7.9.7).
  salida.soap = document.getElementById("soap").value.replace(/Motor Clínico HVCP v[\d.]+/g, "Motor Clínico HVCP v·");
  salida.soapmsg = document.getElementById("soapmsg").textContent;
  return salida;
}

// Agregados al catálogo que el caso no usó (signos nuevos sin marcar, su grupo en la lista de signos): no son una
// diferencia clínica. Se quitan de la versión nueva solo si no existen en la base; cualquier otro cambio sigue fallando.
function sinAgregadosNoUsados(a, b) {
  const r = { ...b.respuestas };
  for (const k of Object.keys(r)) if (!(k in a.respuestas) && /^s_/.test(k) && r[k] === "no") delete r[k];
  const vistas = { ...b.vistas };
  // Signos que no existen en la base: se quita su botón si no está marcado
  const nuevos = Object.keys(b.respuestas).filter((k) => /^s_/.test(k) && !(k in a.respuestas)).map((k) => k.slice(2));
  for (const [id, html] of Object.entries(vistas)) {
    if (!html || !a.vistas[id] || html === a.vistas[id]) continue;
    let h = html;
    for (const sg of nuevos) h = h.replace(new RegExp(`<button class="chip[^"]*" aria-pressed="false" onclick="toggleSign\\('${sg}'\\)">[^<]*</button>`, "g"), "");
    vistas[id] = h;
  }
  for (const [id, html] of Object.entries(vistas)) {
    if (!html || !a.vistas[id] || html === a.vistas[id]) continue;
    // Grupo de signos («sgrp») que no está en la base y no tiene ningún signo marcado
    vistas[id] = html.replace(/<details class="sgrp"[^>]*>.*?<\/div><\/details>/g, (g) => (a.vistas[id].includes(g.slice(0, g.indexOf("</summary>"))) || /aria-pressed="true"/.test(g) ? g : ""));
  }
  return { ...b, respuestas: r, vistas };
}

async function listo(page) {
  await page.waitForLoadState("load");
  expect(await page.evaluate(() => typeof scoreDx === "function" && typeof renderAll === "function")).toBe(true);
}

async function abrir(browser, ruta) {
  const ctx = await browser.newContext();
  await ctx.route("**/*", (r) => {
    const u = new URL(r.request().url());
    if (u.hostname !== "127.0.0.1") return r.abort();
    // Las dos versiones sin registro en línea (el registro no influye en el resultado clínico).
    if (u.pathname.endsWith("/config.js")) return r.fulfill({ contentType: "text/javascript", body: 'window.HVCP_CONFIG={supabaseUrl:"https://TU-PROYECTO.supabase.co",supabaseAnonKey:"x"};' });
    return r.continue();
  });
  // v8.0: perfil de médico simulado, para que no aparezca la pantalla de perfil.
  await ctx.addInitScript(() => { try { localStorage.setItem("hvcp_medico", JSON.stringify({ id: "00000000-0000-4000-8000-000000000001", nombre: "Prueba" })); localStorage.setItem("hvcp_aviso_pin", "1"); } catch (e) {} });
  const page = await ctx.newPage();
  const errores = [];
  page.on("pageerror", (e) => errores.push(String(e)));
  await page.clock.setFixedTime(HORA_FIJA);
  await page.goto(ruta);
  await listo(page);
  return { ctx, page, errores };
}

const porLote = Math.ceil(CASOS / LOTES);
for (let lote = 0; lote < LOTES; lote++) {
  test(`equivalencia clínica · lote ${lote + 1}/${LOTES}`, async ({ browser }) => {
    const O = await abrir(browser, BASE);
    const N = await abrir(browser, process.env.EQ_NUEVO || "/index.html");
    let comparados = 0, conDx = 0; const distintos = [];
    for (let i = 0; i < porLote; i++) {
      const caso = lote * porLote + i;
      if (caso >= CASOS) break;
      const semilla = 7919 * (caso + 1) + 104729;
      await Promise.all([O.page.reload(), N.page.reload()]);
      await listo(O.page);
      await listo(N.page);
      const log = await O.page.evaluate(generarYAplicar, [semilla, CON_CONC]);
      await N.page.evaluate(aplicar, log);
      const [a, b0] = await Promise.all([O.page.evaluate(extraer, SOLO_DX), N.page.evaluate(extraer, SOLO_DX)]);
      const b = sinAgregadosNoUsados(a, b0);
      const msj = `caso ${caso} (semilla ${semilla}); acciones: ${JSON.stringify(log)}`;
      if (REPORTE) {
        if (JSON.stringify(a) !== JSON.stringify(b)) {
          const t5 = (o) => o.dx.slice(0, 5).map((x) => `${x.id} ${x.sc}`), al = (o) => o.alertas.map((x) => x[1]);
          const partes = Object.keys(b).filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
          if (b.vistas && a.vistas) partes.push(...Object.keys(b.vistas).filter((k) => a.vistas[k] !== b.vistas[k]).map((k) => "vistas." + k));
          distintos.push({ caso, semilla, acciones: log, partes, top5: { antes: t5(a), despues: t5(b) }, alta: { antes: a.alta, despues: b.alta }, alertas: { antes: al(a), despues: al(b) } });
        }
      } else {
        expect(b.dx.slice(0, 5).map((x) => [x.id, x.sc]), "top 5 y puntajes · " + msj).toEqual(a.dx.slice(0, 5).map((x) => [x.id, x.sc]));
        expect(b, msj).toEqual(a);
      }
      comparados++; if (a.dx.length) conDx++;
    }
    expect(O.errores, "errores en la versión base").toEqual([]);
    expect(N.errores, "errores en la versión nueva").toEqual([]);
    if (REPORTE) {
      mkdirSync(join(RAIZ, "test-results"), { recursive: true });
      writeFileSync(join(RAIZ, "test-results", `equivalencia_reporte_${lote + 1}.json`), JSON.stringify(distintos, null, 1));
      console.log(`lote ${lote + 1}: ${comparados - distintos.length} idénticos, ${distintos.length} distintos (test-results/equivalencia_reporte_${lote + 1}.json)`);
    } else console.log(`lote ${lote + 1}: ${comparados} casos idénticos (${conDx} con diagnósticos)`);
    await O.ctx.close(); await N.ctx.close();
  });
}
