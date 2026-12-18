// Tratamiento del motor por diagnóstico y especie, para la columna P del Excel VetCIE-1.
// Uso: node scripts/servir.mjs 5174   (en otra terminal)
//      node scripts/vetcie/tratamientos.mjs salida.json [http://127.0.0.1:5174/index.html]
// Luego: python3 scripts/vetcie/alinear_columnaP.py VetCIE.xlsx salida.json VetCIE_alineado.xlsx
import { createRequire } from "node:module"; import fs from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const URL = process.argv[3] || "http://127.0.0.1:5174/index.html";
const b=await chromium.launch(process.env.PW_CHROMIUM?{executablePath:process.env.PW_CHROMIUM}:{}); const ctx=await b.newContext();
await ctx.route("**/config.js",r=>r.fulfill({contentType:"text/javascript",body:'window.HVCP_CONFIG={supabaseUrl:"x",supabaseAnonKey:"x"};'}));
const p=await ctx.newPage(); await p.goto(URL); await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const C=DX.map(d=>d.c).filter((c,i,a)=>a.indexOf(c)===i);const o={};
 const fmtT=t=>{const x=DR[t.id];return `• ${x.n} (${x.prod}): ${(t.dose&&t.dose.c)||x.c}${t.sub?` — en lugar de ${t.sub} (no disponible)`:""}${t.note?". "+t.note:""}`};
 for(const c of C){const d=DX.find(x=>x.c===c); if(!d){o[c]=null;continue}
  const sp=(d.sp||["c","f"]); const res={sp};
  for(const e of ["c","f"]){ if(!sp.includes(e))continue; ST.esp=e;ST.peso=null;ST.ex={};
   const r=resolveTx(d.tx); const reg=r.out.some(t=>t.proc&&/^Registre el dolor/.test(t.proc));
   const P=r.out.filter(t=>!(t.proc&&/^Registre el dolor/.test(t.proc))).map(t=>t.proc!==undefined?"• "+t.proc:fmtT(t));
   if(r.gaps.length)P.push("No disponible en HVCP: "+r.gaps.join(", ")+".");
   res[e]={P,txt:P.join("\n"),regDolor:reg,analgSegun:d.tx.some(t=>t[0]==="_"&&/[Aa]nalgesia según (el )?dolor/.test(t[1])),enro:P.some(l=>/Enrofloxacina/.test(l))};}
  o[c]=res;}
 return o});
fs.writeFileSync(process.argv[2],JSON.stringify(r,null,1)); await b.close();
