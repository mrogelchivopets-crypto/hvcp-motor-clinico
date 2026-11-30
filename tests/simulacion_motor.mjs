// Simulación por perfiles del motor v8.0 (sin red).
// Uso: node tests/simulacion_motor.mjs [casos=3000] [referencia_base=HEAD~1] [semilla=1]
//   Variables: PW_CANAL=msedge (navegador instalado), PW_RUTA=/ruta/al/chromium (en la nube: /opt/pw-browsers/chromium).
// Un perfil por diagnóstico del motor; cada caso se genera desde las reglas del propio diagnóstico:
//   especie y sexo compatibles (requisitos y exclusiones fuertes por sexo, p. ej. hembra esterilizada o lactancia), estado de conciencia,
//   un signo clave, signos de apoyo (45 %), respuestas que suman (55 %), antecedentes que suman (40 %),
//   el requisito «need» del diagnóstico (85 %) y, en la mitad de los casos, un signo ajeno del mismo motivo (ruido).
// Cada caso se reproduce igual en la versión actual (index.html) y en la versión base (git), y se compara
// si el diagnóstico del perfil queda 1.º y entre los 3 primeros. Resultado en docs/v8/simulacion_motor.json.
import { chromium } from "@playwright/test";
import { readFile, writeFile, mkdtemp, mkdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path"; import { tmpdir } from "node:os"; import { fileURLToPath, pathToFileURL } from "node:url";

const RAIZ = resolve(fileURLToPath(new URL("..", import.meta.url)));
const N = Number(process.argv[2] || 3000), REF = process.argv[3] || "HEAD~1", SEM = Number(process.argv[4] || 1);

const PERFIL = `function perfilCaso(semilla, id){
  let s=semilla>>>0||1; const rnd=()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296};
  const p=(x)=>rnd()<x, uno=(l)=>l[Math.floor(rnd()*l.length)], log=[];
  const hacer=(f,...a)=>{log.push([f,...a]);window[f](...a)};
  const d=DX.find(x=>x.id===id), esp=uno(d.sp); hacer("setEsp",esp);
  // Sexo: requisito del diagnóstico (need) o regla que suma; si no, al azar
  const sxNeed=((d.need&&d.need.a)||[]).filter(([q])=>q==="sexo").flatMap(([,v])=>v);
  const sxPos=d.r.filter(([q,v,dl])=>q==="sexo"&&dl>0&&!v.some(x=>x[0]==="!")).flatMap(([,v])=>v);
  // Exclusiones fuertes por sexo (reglas con −60 o menos): «sexo = x» excluye x; «sexo ≠ x» deja solo x
  let perm=P_SEXO.map(o=>o[0]);
  d.r.filter(([q,,dl])=>q==="sexo"&&dl<=-60).forEach(([,v])=>{const neg=v.filter(x=>x[0]==="!").map(x=>x.slice(1)); perm=neg.length?perm.filter(x=>neg.includes(x)):perm.filter(x=>!v.includes(x))});
  if(d.id==="piometra")perm=perm.filter(x=>["he","hl"].includes(x));
  const okP=l=>l.filter(x=>perm.includes(x));
  const sx=okP(sxNeed).length?uno(okP(sxNeed)):(okP(sxPos).length&&p(0.8))?uno(okP(sxPos)):uno(perm.length?perm:P_SEXO.map(o=>o[0])); hacer("setSexo",sx);
  const edPos=d.r.filter(([q,v,dl])=>q==="edad"&&dl>0&&!v.some(x=>x[0]==="!")).flatMap(([,v])=>v);
  hacer("setEdad",(edPos.length&&p(0.6))?uno(edPos):uno(P_EDAD)[0]);
  hacer("setPeso",(esp==="f"?2+rnd()*5:3+rnd()*40).toFixed(1));
  const cnPos=d.r.filter(([q,v,dl])=>q==="conc"&&dl>0&&!v.some(x=>x[0]==="!")).flatMap(([,v])=>v);
  hacer("setConc",(cnPos.length&&p(0.6))?uno(cnPos):(r=>r<0.6?"alerta":r<0.9?"dep":"estupor")(rnd()));
  const okSx=k=>!SIGSX[k]||SIGSX[k].includes(sx);
  const clave=d.k.filter(k=>SIGNS[k]&&okSx(k)); const k0=uno(clave.length?clave:Object.keys(d.s).filter(k=>SIGNS[k]));
  const mot=MOTIVOS.filter(m=>m.signs.includes(k0)||m.pre.includes(k0)); const M=mot.length?uno(mot):uno(MOTIVOS); hacer("setMotivo",M.id);
  const marcar=k=>{if(SIGNS[k]&&okSx(k)&&!ST.signs.has(k))hacer("toggleSign",k)};
  marcar(k0);
  Object.entries(d.s).forEach(([k,w])=>{if(w>0&&k!==k0&&p(0.45))marcar(k)});
  const responder=(q,v)=>{if(q==="ant"){if(!ST.hxs.has(v))hacer("setHx",v);return}
    const Q=QS.find(x=>x.id===q); if(Q&&ST.ans[q]===undefined&&Q.o.some(o=>o[0]===v))hacer("answer",q,v)};
  // Requisito «need» del diagnóstico (un signo o una respuesta de la lista)
  if(d.need&&p(0.85)){const ops=[...(d.need.s||[]).map(k=>["s",k]),...(d.need.a||[]).filter(([q])=>q!=="sexo").map(([q,v])=>["a",q,uno(v)])];
    if(ops.length){const o=uno(ops); if(o[0]==="s")marcar(o[1]); else responder(o[1],o[2])}}
  d.r.forEach(([q,vals,dl,,cond])=>{if(dl>0&&vals.length&&!vals.some(v=>String(v)[0]==="!")&&!["sexo","edad","especie","conc","hemo"].includes(q)&&p(q==="ant"?0.4:0.55)){
    if(cond)responder(cond[0],cond[1][0]); responder(q,vals[0])}});
  // Ruido: un signo del motivo que no apoya este diagnóstico
  if(p(0.5)){const aj=M.signs.filter(k=>!(k in d.s)&&k!==k0&&okSx(k)); if(aj.length)marcar(uno(aj))}
  log.push(["renderAll"]); renderAll(); return log;
}`;
const APLICAR = `function aplicar(log){for(const [fn,...a] of log){try{window[fn](...a)}catch(e){}}}`;

const b = await chromium.launch(process.env.PW_RUTA ? { executablePath: process.env.PW_RUTA } : { channel: process.env.PW_CANAL || "chrome" });
async function pagina(html) {
  const d = await mkdtemp(join(tmpdir(), "sim-")); await writeFile(join(d, "index.html"), html);
  await writeFile(join(d, "config.js"), 'window.HVCP_CONFIG={supabaseUrl:"https://TU-PROYECTO.supabase.co",supabaseAnonKey:"PEGUE-AQUI-LA-ANON-KEY"};');
  const p = await b.newPage(); const err = []; p.on("pageerror", (e) => err.push(String(e))); p.on("dialog", (x) => x.dismiss());
  await p.route("**/*", (r) => (r.request().url().startsWith("file:") ? r.continue() : r.abort()));
  await p.addInitScript(() => { try { localStorage.setItem("hvcp_medico", JSON.stringify({ id: "00000000-0000-4000-8000-000000000001", nombre: "Simulación" })); localStorage.setItem("hvcp_aviso_pin", "1"); } catch (e) {} });
  await p.goto(pathToFileURL(join(d, "index.html")).href);
  await p.evaluate(`window.__perfil=${PERFIL};window.__apl=${APLICAR};
    window.__lista=()=>scoreDx().slice(0,10).map(x=>x.d.id);
    window.__reset=()=>{resetAll();ST.avisoMot=true;};`);
  return { p, err };
}
const html = await readFile(join(RAIZ, "index.html"), "utf8");
const base = execFileSync("git", ["show", `${REF}:index.html`], { cwd: RAIZ, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
const A = await pagina(html), B = await pagina(base);
const ids = await A.p.evaluate(() => DX.map((d) => d.id)), idsBase = new Set(await B.p.evaluate(() => DX.map((d) => d.id)));
const nombres = Object.fromEntries(await A.p.evaluate(() => DX.map((d) => [d.id, d.n])));

const porDx = {}, roba = {}; let t1 = 0, t3 = 0, b1 = 0, b3 = 0, nComun = 0, a1c = 0, a3c = 0;
for (let i = 0; i < N; i++) {
  const id = ids[i % ids.length], semilla = SEM * 1000003 + i * 7919;
  await A.p.evaluate(() => __reset()); await B.p.evaluate(() => __reset());
  const log = await A.p.evaluate(([s, id]) => __perfil(s, id), [semilla, id]);
  await B.p.evaluate((l) => __apl(l), log);
  const [la, lb] = await Promise.all([A.p.evaluate(() => __lista()), B.p.evaluate(() => __lista())]);
  const ia = la.indexOf(id), ib = lb.indexOf(id);
  const x = (porDx[id] = porDx[id] || { n: 0, t1: 0, t3: 0, b1: 0, b3: 0, enBase: idsBase.has(id) });
  x.n++; if (ia === 0) { x.t1++; t1++; } if (ia >= 0 && ia < 3) { x.t3++; t3++; }
  if (idsBase.has(id)) { nComun++; if (ia === 0) a1c++; if (ia >= 0 && ia < 3) a3c++; if (ib === 0) { x.b1++; b1++; } if (ib >= 0 && ib < 3) { x.b3++; b3++; } }
  if (ia !== 0 && la[0]) { const k = `${id}→${la[0]}`; roba[k] = (roba[k] || 0) + 1; }
}
await b.close();
const pc = (k, n) => +(100 * k / n).toFixed(1);
const filas = Object.entries(porDx).map(([id, x]) => ({ id, n: nombres[id], casos: x.n, top1: pc(x.t1, x.n), top3: pc(x.t3, x.n), ...(x.enBase ? { top1_base: pc(x.b1, x.n), top3_base: pc(x.b3, x.n) } : { nuevo: true }) }));
const out = {
  fecha: new Date().toISOString(), casos: N, perfiles: ids.length, base: REF,
  actual: { top1: pc(t1, N), top3: pc(t3, N) },
  comparable: { casos: nComun, actual_top1: pc(a1c, nComun), actual_top3: pc(a3c, nComun), base_top1: pc(b1, nComun), base_top3: pc(b3, nComun) },
  mejoran: filas.filter((f) => !f.nuevo && f.top3 > f.top3_base).map((f) => `${f.id} ${f.top3_base}→${f.top3}`),
  empeoran: filas.filter((f) => !f.nuevo && f.top3 < f.top3_base).map((f) => `${f.id} ${f.top3_base}→${f.top3}`),
  debiles: filas.filter((f) => f.top3 < 60).sort((a, b) => a.top3 - b.top3),
  confusiones: Object.entries(roba).sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, n]) => ({ par: k, casos: n })),
  porDiagnostico: filas.sort((a, b) => a.top3 - b.top3),
  errores: { actual: A.err.length, base: B.err.length },
};
await mkdir(join(RAIZ, "docs/v8"), { recursive: true });
await writeFile(join(RAIZ, "docs/v8/simulacion_motor.json"), JSON.stringify(out, null, 1));
console.log(JSON.stringify({ casos: out.casos, perfiles: out.perfiles, actual: out.actual, comparable: out.comparable, mejoran: out.mejoran.length, empeoran: out.empeoran, debiles: out.debiles.length, errores: out.errores }, null, 1));
