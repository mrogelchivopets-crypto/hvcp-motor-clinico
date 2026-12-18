// Pruebas de la v8.0 (V1–V7). Sin Supabase: config.js con marcadores, así los casos quedan en la cola local
// del dispositivo (localStorage «mc_cola_registro»), que sirve para comprobar si se registró un caso.
import { test, expect } from "@playwright/test";

import { SIN_CONFIG, abrir, COMPLETO, llenar, generar, rutaCaptura } from "./v8_util.mjs";

test("V1: sin condición corporal no se genera la nota ni se registra el caso, y no hay botón para saltarla", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const { cc, ...sinCC } = COMPLETO;
  await llenar(page, { ...sinCC, conc: "alerta" });
  const r = await generar(page);
  expect(r.soap).toBe("");
  expect(r.cola).toBe(0);
  await expect(page.locator("#aviso")).toContainText("Condición corporal");
  await expect(page.getByText("Generar sin la condición corporal")).toHaveCount(0);
  expect(await page.evaluate(() => faltantes().map((x) => x.k))).toEqual(["cc"]);
  // Con la condición corporal, sí
  await page.evaluate(() => { avisoCerrar(); setEx("cc", "3"); });
  const r2 = await generar(page);
  expect(r2.soap).toContain("S — SUBJETIVO".slice(0, 1));
  expect(r2.cola).toBe(1);
  expect(errores).toEqual([]);
  await ctx.close();
});

test("V2: cada obligatorio vacío, uno a la vez, bloquea la nota y el registro; las funciones internas tampoco lo saltan", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const bloquean = [];
  for (const k of Object.keys(COMPLETO)) {
    await page.evaluate(() => resetAll());
    const { [k]: _, ...datos } = COMPLETO;
    await llenar(page, { ...datos, conc: "alerta" });
    const r = await generar(page);
    await page.evaluate(() => avisoCerrar());
    if (r.soap === "" && r.cola === 0) bloquean.push(k);
  }
  expect(bloquean).toEqual(Object.keys(COMPLETO));
  // Llamadas directas a las funciones internas, con un obligatorio vacío
  await page.evaluate(() => resetAll());
  const { peso, ...sinPeso } = COMPLETO;
  await llenar(page, { ...sinPeso, conc: "alerta" });
  const d = await page.evaluate(async () => { genSOAPbase(); regTrasSOAP(); await REG.cola; await new Promise((r) => setTimeout(r, 300));
    return { soap: document.getElementById("soap").value, cola: JSON.parse(localStorage.getItem("mc_cola_registro") || "[]").length }; });
  expect(d).toEqual({ soap: "", cola: 0 });
  // Completo: sí genera y registra
  await page.evaluate(() => setPeso("18"));
  const ok = await generar(page);
  expect(ok.soap).not.toBe(""); expect(ok.cola).toBe(1);
  expect(errores).toEqual([]);
  await ctx.close();
});

// ─── V3: estado hemodinámico automático ───
const N = { fc: "110", temp: "38.6", muc: "rosa", tllc: "n", pulso: "n" };
const VECTORES = [
  ["perro grande (30 kg), todo en rango", { esp: "c", peso: "30", edad: "e2", ex: N }, "est"],
  ["perro grande, FC 160 (> 140)", { esp: "c", peso: "30", edad: "e2", ex: { ...N, fc: "160" } }, "comp"],
  ["perro pequeño (5 kg), FC 150 (≤ 160)", { esp: "c", peso: "5", edad: "e2", ex: { ...N, fc: "150" } }, "est"],
  ["perro pequeño (5 kg), FC 175", { esp: "c", peso: "5", edad: "e2", ex: { ...N, fc: "175" } }, "comp"],
  ["cachorro (< 6 meses), FC 190 (≤ 200)", { esp: "c", peso: "8", edad: "e0", ex: { ...N, fc: "190" } }, "est"],
  ["perro, TLLC 2–3 s", { esp: "c", peso: "20", edad: "e2", ex: { ...N, tllc: "l" } }, "comp"],
  ["perro, TLLC > 3 s", { esp: "c", peso: "20", edad: "e2", ex: { ...N, tllc: "l3" } }, "desc"],
  ["perro, pulso filiforme con PAS normal", { esp: "c", peso: "20", edad: "e2", ex: { ...N, pulso: "fil" }, pas: "n" }, "desc"],
  ["perro, pulso ausente", { esp: "c", peso: "20", edad: "e2", ex: { ...N, pulso: "aus" } }, "desc"],
  ["perro, mucosas grisáceas", { esp: "c", peso: "20", edad: "e2", ex: { ...N, muc: "gris" } }, "desc"],
  ["perro, PAS < 90 con el resto en rango", { esp: "c", peso: "20", edad: "e2", ex: N, pas: "bajo" }, "desc"],
  ["perro, PAS no registrada y taquicardia", { esp: "c", peso: "20", edad: "e2", ex: { ...N, fc: "170" } }, "comp"],
  ["perro, bradicardia (50) con mucosas pálidas", { esp: "c", peso: "30", edad: "e2", ex: { ...N, fc: "50", muc: "pali" } }, "desc"],
  ["perro, bradicardia (50) sin hipoperfusión", { esp: "c", peso: "30", edad: "e2", ex: { ...N, fc: "50" } }, "est"],
  ["gato, todo en rango (FC 180)", { esp: "f", peso: "4", edad: "e2", ex: { ...N, fc: "180" } }, "est"],
  ["gato, FC 240", { esp: "f", peso: "4", edad: "e2", ex: { ...N, fc: "240" } }, "comp"],
  ["gato con tríada: FC 110, 36.5 °C y PAS < 90", { esp: "f", peso: "4", edad: "e3", ex: { ...N, fc: "110", temp: "36.5" }, pas: "bajo" }, "desc"],
  ["gato sin tríada: FC 110 e hipotermia, PAS normal", { esp: "f", peso: "4", edad: "e3", ex: { ...N, fc: "110", temp: "36.5" }, pas: "n" }, "est"],
  ["perro, mucosas rojas", { esp: "c", peso: "20", edad: "e2", ex: { ...N, muc: "roja" } }, "comp"],
  ["perro, pulso débil", { esp: "c", peso: "20", edad: "e2", ex: { ...N, pulso: "deb" } }, "comp"],
  ["perro, pulso saltón", { esp: "c", peso: "20", edad: "e2", ex: { ...N, pulso: "salt" } }, "est"],
  ["datos incompletos: sin TLLC", { esp: "c", peso: "20", edad: "e2", ex: { ...N, tllc: "" } }, null],
  ["datos incompletos pero pulso filiforme", { esp: "c", peso: "20", edad: "e2", ex: { fc: "120", pulso: "fil" } }, "desc"],
];

test("V3: tabla de vectores del estado hemodinámico", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const res = [];
  for (const [nombre, v, esperado] of VECTORES) {
    const k = await page.evaluate((v) => {
      resetAll(); setEsp(v.esp); setPeso(v.peso); setEdad(v.edad);
      for (const [c, x] of Object.entries(v.ex)) if (x !== "") setEx(c, x);
      if (v.pas) ST.ans.pas = v.pas;
      return { k: hemoCalc().k, crit: hemoCalc().crit, hemo: HEMO() };
    }, v);
    res.push({ nombre, esperado, obtenido: k.k, crit: k.crit.join(", ") });
  }
  console.log(res.map((r) => `${r.obtenido === r.esperado ? "OK " : "MAL"} ${r.nombre} → ${r.obtenido ?? "pendiente"}${r.crit ? " (" + r.crit + ")" : ""}`).join("\n"));
  expect(res.filter((r) => r.obtenido !== r.esperado)).toEqual([]);
  expect(errores).toEqual([]);
  await ctx.close();
});

test("V3: la nota SOAP dice «Estado hemodinámico (calculado)» y no hay selector manual", async ({ browser }) => {
  const { ctx, page } = await abrir(browser);
  await llenar(page, { ...COMPLETO, fc: "170", tllc: "l", conc: "alerta" });
  await expect(page.locator("#s1")).not.toContainText("Estado hemodinámico al ingreso");
  await expect(page.locator(".hemobox.y")).toContainText("Shock compensado");
  const r = await generar(page);
  expect(r.soap).toContain("Estado hemodinámico (calculado): Shock compensado — taquicardia (170 lpm), TLLC 2–3 s");
  await ctx.close();
});

test("V3: capturas de los tres colores en modo claro y oscuro", async ({ browser }) => {
  const { ctx, page } = await abrir(browser, { viewport: { width: 820, height: 1180 } });
  for (const tema of ["oscuro", "claro"]) {
    if (tema === "claro") await page.evaluate(() => toggleTheme());
    for (const [nombre, ex] of [["estable", N], ["compensado", { ...N, fc: "170" }], ["descompensado", { ...N, pulso: "fil" }]]) {
      await page.evaluate((ex) => { resetAll(); setEsp("c"); setPeso("20"); setEdad("e2"); for (const [c, x] of Object.entries(ex)) setEx(c, x); }, ex);
      await page.locator(".hemobox").screenshot({ path: rutaCaptura(`v3-${nombre}-${tema}.png`) });
    }
  }
  await ctx.close();
});

// ─── V4: estado de conciencia ───
const cola = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("mc_cola_registro") || "[]"));
test("V4: el puntaje de conciencia está en los 8 diagnósticos indicados y en ningún otro", async ({ browser }) => {
  const { ctx, page } = await abrir(browser);
  const r = await page.evaluate(() => ({ con: DX.filter((d) => d.r.some((x) => x[0] === "conc")).map((d) => d.id).sort(), faltan: CONC_DX.filter((id) => !DX.find((d) => d.id === id)) }));
  expect(r.faltan).toEqual([]);
  expect(r.con).toEqual(["anticolin", "enc_hep", "epilepsia", "etilenglicol", "golpe_calor", "hipoglucemia", "ivermectina", "tce"]);
  await ctx.close();
});

test("V4: estupor y coma suben esos diagnósticos sin desplazar uno con evidencia clara", async ({ browser }) => {
  const { ctx, page } = await abrir(browser);
  const caso = async (conc, datos) => page.evaluate(({ conc, datos }) => {
    resetAll(); setEsp(datos.esp); setPeso(datos.peso); setEdad("e3"); setSexo(datos.sexo);
    for (const [k, v] of Object.entries(datos.ex)) setEx(k, v);
    ST.avisoMot = true; setMotivo(datos.motivo); datos.signos.forEach((x) => { if (!ST.signs.has(x)) toggleSign(x); });
    Object.assign(ST.ans, datos.ans || {}); setConc(conc);
    const l = scoreDx(); return { top: l.slice(0, 3).map((x) => x.d.id + ":" + x.sc), pos: (id) => 0, lista: l.map((x) => x.d.id + ":" + x.sc) };
  }, { conc, datos });
  // Obstrucción uretral felina con vejiga distendida: sigue 1.ª con coma
  const obst = { esp: "f", peso: "5", sexo: "mc", motivo: "uro", signos: ["estr", "olig", "vom"], ex: { fc: "150", temp: "37.8", muc: "rosa", tllc: "n", pulso: "n", vej: "grande" }, ans: { orinq: "obst" } };
  const o1 = await caso("dep", obst), o2 = await caso("coma", obst);
  expect(o1.top[0].split(":")[0]).toBe("obs_uret_f");
  expect(o2.top[0].split(":")[0]).toBe("obs_uret_f");
  // Trauma craneoencefálico: con estupor sube 10 frente a deprimido, y con alerta baja 10
  const tce = { esp: "c", peso: "20", sexo: "mc", motivo: "tra", signos: ["traum"], ex: { fc: "120", temp: "38.5", muc: "rosa", tllc: "n", pulso: "n" }, ans: {} };
  const sc = (r) => Number((r.lista.find((x) => x.startsWith("tce:")) || "tce:0").split(":")[1]);
  const [dep, est, ale] = [await caso("dep", tce), await caso("estupor", tce), await caso("alerta", tce)];
  expect(sc(est) - sc(dep)).toBe(10);
  expect(sc(dep) - sc(ale)).toBe(10);
  console.log("TCE deprimido/estupor/alerta:", sc(dep), sc(est), sc(ale), "· obstrucción con coma:", o2.top.join(" | "));
  await ctx.close();
});

test("V4: «Sin signos vitales» no exige nada más, no calcula presuntivos, registra rcp: true y cierra sin diagnóstico", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  await page.evaluate(() => { setConc("ssv"); });
  expect(await page.evaluate(() => faltantes().map((x) => x.k))).toEqual([]);
  await expect(page.locator("#alerts")).toContainText("Registre el peso (aunque sea estimado) para las dosis de RCP");
  await expect(page.locator("#alerts")).toContainText("RCP inmediata (RECOVER 2024)");
  expect(await page.evaluate(() => scoreDx().length)).toBe(0);
  const r = await generar(page);
  expect(r.soap).toContain("Estado de conciencia: Sin signos vitales — protocolo RCP");
  expect(r.soap).toContain("RCP (RECOVER 2024): Compresiones");
  const q = await cola(page);
  expect(q).toHaveLength(2); expect(q[0].t).toBe("caso"); expect(q[0].p.ent.rcp).toBe(true); expect(q[0].p.ent.hemo).toBe("pcr"); expect(q[0].p.ent.esp ?? null).toBe(null);
  expect(q[1].t).toBe("cierre"); expect(q[1].k).toBe(q[0].k); expect(q[1].p.sinDx).toBe(true); expect(q[1].p.dx).toBe(null);
  expect(await page.evaluate(() => cerrado(colaLeer()[1].p))).toBe(true);
  expect(errores).toEqual([]);
  await ctx.close();
});

test("V4: «Crítico ER» con el examen vacío genera presuntivos, prioridad 1 y SOAP diferida; luego iguala a un caso normal", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const pac = { esp: "c", peso: "25", edad: "e2", sexo: "mc", vac: "aldia", conc: "crit" };
  await llenar(page, pac);
  expect(await page.evaluate(() => faltantes().map((x) => x.k))).toEqual([]);
  await expect(page.locator("#alerts")).toContainText("Prioridad 1 (triaje)");
  await expect(page.locator("#alerts")).toContainText("Paciente priorizado: complete el examen físico cuando esté estable");
  expect(await page.evaluate(() => scoreDx().length)).toBeGreaterThan(0);
  await expect(page.locator("#exfis .miss")).toHaveCount(0);
  const r = await generar(page);
  expect(r.soap).toContain("Estado de conciencia: Crítico ER — examen físico diferido");
  expect(r.soap).toMatch(/Examen físico sin registrar: FC, FR, Temperatura/);
  const q = await cola(page); expect(q[0].p.ent.critico).toBe(true);
  // Se completa el examen y se cambia la conciencia: igual a un caso normal con los mismos datos
  const despues = await page.evaluate((ex) => { for (const [k, v] of Object.entries(ex)) setEx(k, v); setConc("alerta"); return scoreDx().slice(0, 5).map((x) => x.d.id + ":" + x.sc); },
    { fc: "110", fr: "24", temp: "38.6", muc: "rosa", tllc: "n", pulso: "n", dh: "0", card: "n", pulm: "n", cc: "3" });
  expect(await page.evaluate(() => faltantes().length)).toBe(0);
  const normal = await page.evaluate(() => { const sig = [...ST.signs], mot = ST.motivo; resetAll();
    setEsp("c"); setPeso("25"); setEdad("e2"); setSexo("mc"); setVac("aldia");
    for (const [k, v] of Object.entries({ fc: "110", fr: "24", temp: "38.6", muc: "rosa", tllc: "n", pulso: "n", dh: "0", card: "n", pulm: "n", cc: "3" })) setEx(k, v);
    ST.avisoMot = true; setMotivo(mot); sig.forEach((x) => { if (!ST.signs.has(x)) toggleSign(x); }); setConc("alerta");
    return scoreDx().slice(0, 5).map((x) => x.d.id + ":" + x.sc); });
  expect(despues).toEqual(normal);
  expect(errores).toEqual([]);
  await ctx.close();
});

// ─── V6: versión única y actualización al dar «Nuevo paciente» ───
test("V6: la versión 8.0 sale de una sola constante (título, encabezado y SOAP)", async ({ browser }) => {
  const { ctx, page } = await abrir(browser);
  expect(await page.title()).toBe("HVCP ER Motor Clínico v8.0 · registro en línea");
  await expect(page.locator("#htitle")).toHaveText("Motor Clínico de Urgencias v8.0 · registro en línea");
  await llenar(page, { ...COMPLETO, conc: "alerta" });
  expect((await generar(page)).soap).toContain("Motor Clínico HVCP v8.0 como apoyo");
  const q = await page.evaluate(() => JSON.parse(localStorage.getItem("mc_cola_registro"))[0].p.v);
  expect(q).toBe("8.0+" + (await page.evaluate(() => MC_BUILD)));
  await ctx.close();
});

test("V6: «Nuevo paciente» recarga si version.json trae otro build; igual o sin red, reinicia sin error", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  // Igual: no recarga
  await ctx.route("**/version.json", (r) => page.evaluate(() => ({ version: MC_VERSION, build: MC_BUILD })).then((j) => r.fulfill({ contentType: "application/json", body: JSON.stringify(j) })));
  await page.evaluate(() => { setEsp("c"); window.__marca = 1; });
  await page.evaluate(() => nuevoPaciente());
  expect(await page.evaluate(() => [window.__marca, ST.esp])).toEqual([1, null]);
  // Sin red: no recarga, reinicia
  await ctx.unroute("**/version.json");
  await ctx.route("**/version.json", (r) => r.abort());
  await page.evaluate(() => { setEsp("f"); });
  await page.evaluate(() => nuevoPaciente());
  expect(await page.evaluate(() => [window.__marca, ST.esp])).toEqual([1, null]);
  // Otro build: recarga con ?v=<build>
  await ctx.unroute("**/version.json");
  await ctx.route("**/version.json", (r) => r.fulfill({ contentType: "application/json", body: JSON.stringify({ version: "8.0", build: "2099-01-01z" }) }));
  await Promise.all([page.waitForURL(/\?v=2099-01-01z/), page.evaluate(() => nuevoPaciente())]);
  expect(await page.evaluate(() => window.__marca)).toBeUndefined();
  expect(errores).toEqual([]);
  await ctx.close();
});

// ─── V7: protección contra recarga accidental ───
const estadoST = (page) => page.evaluate(() => JSON.stringify({ esp: ST.esp, peso: ST.peso, edad: ST.edad, sexo: ST.sexo, conc: ST.conc, vac: [...ST.vac], ex: ST.ex, motivo: ST.motivo, signs: [...ST.signs].sort(), ans: ST.ans }));
async function medioCaso(page) {
  await page.evaluate(() => { setEsp("c"); setPeso("12.5"); setEdad("e3"); setSexo("he"); setVac("aldia"); setConc("dep");
    setEx("fc", "130"); setEx("temp", "39.6"); setEx("muc", "pali"); ST.avisoMot = true; setMotivo("dig"); toggleSign("diar"); answer("dur", "d1"); });
}

test("V7: medio caso, recarga y «Recuperar» con todos los campos, signos y respuestas; tras la SOAP el borrador desaparece", async ({ browser }) => {
  const { ctx, page, errores, dialogos } = await abrir(browser, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await medioCaso(page);
  const antes = await estadoST(page);
  await page.waitForTimeout(2600);
  await page.reload();
  await expect(page.locator("#borrador")).toContainText(/Recuperar paciente en curso \(\d\d:\d\d/);
  await page.screenshot({ path: rutaCaptura("v7-recuperar-celular.png") });
  await page.locator("#borrador").getByRole("button", { name: "Recuperar" }).click();
  expect(await estadoST(page)).toBe(antes);
  await expect(page.locator("#borrador")).toBeHidden();
  // Completar y generar la nota: el borrador se borra
  await llenar(page, { fr: "24", tllc: "n", pulso: "n", dh: "0", card: "n", pulm: "n", cc: "3" });
  const r = await generar(page); expect(r.soap).not.toBe("");
  expect(await page.evaluate(() => localStorage.getItem(borKey()))).toBeNull();
  await page.reload();
  await expect(page.locator("#borrador")).toBeHidden();
  expect(errores).toEqual([]);
  await ctx.close();
});

test("V7: aviso al salir solo con paciente en curso sin SOAP; «Descartar» y «Nuevo paciente» borran el borrador", async ({ browser }) => {
  const { ctx, page } = await abrir(browser);
  await ctx.route("**/version.json", (r) => r.abort());
  // Sin paciente: no hay aviso
  expect(await page.evaluate(() => { const e = new Event("beforeunload", { cancelable: true }); window.dispatchEvent(e); return e.defaultPrevented; })).toBe(false);
  await medioCaso(page);
  expect(await page.evaluate(() => { const e = new Event("beforeunload", { cancelable: true }); window.dispatchEvent(e); return e.defaultPrevented; })).toBe(true);
  // El aviso también guarda el borrador al instante
  expect(await page.evaluate(() => !!localStorage.getItem(borKey()))).toBe(true);
  await page.evaluate(() => nuevoPaciente()); await page.waitForTimeout(300);
  expect(await page.evaluate(() => localStorage.getItem(borKey()))).toBeNull();
  await ctx.close();
});

test("V7: el borrador sobrevive a la recarga por versión nueva (V6)", async ({ browser }) => {
  const { ctx, page } = await abrir(browser);
  await medioCaso(page); const antes = await estadoST(page);
  await ctx.route("**/version.json", (r) => r.fulfill({ contentType: "application/json", body: JSON.stringify({ version: "8.0", build: "2099-01-01z" }) }));
  await Promise.all([page.waitForURL(/\?v=2099-01-01z/), page.evaluate(() => nuevoPaciente())]);
  await expect(page.locator("#borrador")).toContainText("Recuperar paciente en curso");
  await page.locator("#borrador").getByRole("button", { name: "Recuperar" }).click();
  expect(await estadoST(page)).toBe(antes);
  await ctx.close();
});

test("V7: arrastrar hacia abajo en pantalla táctil no recarga la página", async ({ browser }) => {
  const { ctx, page } = await abrir(browser, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  expect(await page.evaluate(() => [getComputedStyle(document.documentElement).overscrollBehaviorY, getComputedStyle(document.body).overscrollBehaviorY])).toEqual(["contain", "contain"]);
  await page.evaluate(() => { window.__sigue = true; window.scrollTo(0, 0); });
  const cdp = await ctx.newCDPSession(page);
  const t = (type, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: 195, y }] });
  await t("touchStart", 120); for (let y = 140; y <= 700; y += 40) await t("touchMove", y); await t("touchEnd", 700);
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => window.__sigue)).toBe(true);
  await ctx.close();
});

test("Hipotermia: grados de la escala de hipotermia secundaria (Oncken 2001) sin cambiar el puntaje", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => [37.6, 37.4, 36.7, 36.6, 35.5, 35.4, 34.6, 33, 32.9, 30].map((t) => { const c = tempCls(t); return [t, c.s, c.c]; }));
  expect(r).toEqual([
    [37.6, "normotermia", "g"], [37.4, "hipotermia leve", "y"], [36.7, "hipotermia leve", "y"], [36.6, "hipotermia moderada", "y"],
    [35.5, "hipotermia moderada", "y"], [35.4, "hipotermia severa", "r"], [34.6, "hipotermia severa", "r"], [33, "hipotermia severa", "r"],
    [32.9, "hipotermia crítica", "r"], [30, "hipotermia crítica", "r"]]);
  await page.evaluate(() => { setEsp("f"); setEx("temp", "34.6"); });
  await expect(page.locator("#exfis")).toContainText("Hipotérmico (hipotermia severa)");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("Casos con más de 30 h sin cierre: salen de Pendientes y pasan a «Cerrado por tiempo»", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const h = (n) => new Date(Date.now() - n * 36e5).toISOString();
    const est = [[h(2), null], [h(29.9), null], [h(30.1), null], [h(72), { dx: null, conf: "", labs: {} }], [h(72), { sinDx: true }], [h(72), { dx: { c: "X", n: "X" }, conf: "clin" }], [h(1), { sinDx: true }]]
      .map(([f, k]) => estadoCaso(f, k));
    // Lista del administrador
    REG.casos = [["MC-A", 2, null], ["MC-B", 40, null], ["MC-C", 50, { sinDx: true }], ["MC-D", 31, { dx: null, conf: "" }]].map(([id, n, k]) => {
      if (k) REG.cierres.set(id, k);
      return { id, f: h(n), v: "8.0", ent: { esp: "c" }, sal: { top: [], insuf: false } };
    });
    const lista = (f) => { REG.filtro = f; const d = document.createElement("div"); d.innerHTML = regLista(); return [...d.querySelectorAll(".reg-row .code")].map((e) => e.textContent); };
    const botones = (() => { const d = document.createElement("div"); d.innerHTML = regLista(); return [...d.querySelectorAll(".reg-tools .opts .opt")].map((b) => b.textContent); })();
    const filas = { pend: lista("pend"), cerr: lista("cerr"), venc: lista("venc"), todos: lista("todos").length };
    // «Mis casos» del médico
    MC.casos = [{ codigo: "MC-1", f: h(3), cerrado: false }, { codigo: "MC-2", f: h(45), cerrado: false }, { codigo: "MC-3", f: h(45), cerrado: true, sinDx: true }];
    misCasosRender();
    const mc = document.getElementById("miscasos").innerText;
    return { est, botones, filas, mc };
  });
  expect(r.est).toEqual(["pend", "pend", "venc", "venc", "cerr", "cerr", "cerr"]);
  expect(r.botones).toEqual(["Pendientes (1)", "Cerrados (1)", "Cerrados por tiempo (2)", "Todos (4)"]);
  expect(r.filas).toEqual({ pend: ["MC-A"], cerr: ["MC-C"], venc: ["MC-B", "MC-D"], todos: 4 });
  expect(r.mc).toContain("Pendientes de cerrar, últimas 30 h (1)");
  expect(r.mc).toContain("Cerrados (1)");
  expect(r.mc).toContain("Cerrados por tiempo (1)");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("Excel: columnas nuevas, RCP fuera del acierto, crítico, conciencia, estado hemodinámico y hoja «Por médico»", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(async () => {
    const h = (n) => new Date(Date.now() - n * 36e5).toISOString();
    const top = [{ c: "GEN-DIG-001", n: "Gastritis", sc: 40 }, { c: "GEN-DIG-002", n: "Otro", sc: 30 }];
    const caso = (id, n, ent, medico) => ({ id, f: h(n), v: "8.0+2026-11-27", vet: medico || "Anónimo", medico, ent: { esp: "c", ex: {}, signsAll: [], ...ent },
      sal: { top, alta: [], soap: ["GEN-DIG-001"], soapAuto: true, insuf: false, faltan: [], qPend: [], qVis: 0 } });
    REG.casos = [
      caso("MC-AAAAA2", 2, { conc: "alerta", hemo: "est", critico: false, rcp: false }, "Dra. Uno"),
      caso("MC-AAAAA3", 40, { conc: "crit", hemo: "desc", critico: true, rcp: false }, "Dra. Uno"),
      caso("MC-AAAAA4", 5, { conc: "alerta", hemo: "comp", critico: true, rcp: false }, "Dr. Dos"),
      caso("MC-AAAAA5", 5, { conc: "ssv", hemo: "pcr", critico: false, rcp: true }, "Dr. Dos"),
      caso("MC-AAAAA6", 60, { hemo: "est" }, undefined),
    ];
    const dx = (c) => ({ dx: { c, n: c, cap: "" }, conf: "lab", fc: h(1) });
    REG.cierres = new Map([["MC-AAAAA2", dx("GEN-DIG-001")], ["MC-AAAAA4", dx("GEN-DIG-002")], ["MC-AAAAA5", dx("GEN-DIG-001")], ["MC-AAAAA6", { sinDx: true, fc: h(1) }]]);
    await cargarXLSX();
    const wb = regLibro("Prueba"), hoja = (n) => XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, defval: "" });
    const casos = XLSX.utils.sheet_to_json(wb.Sheets["Casos"], { defval: "" });
    const col = (k) => casos.map((x) => x[k]);
    const ind = hoja("Indicadores"), fila = (t) => { const v = (ind.find((x) => x[0] === t) || []).slice(1, 5); while (v.length && v[v.length - 1] === "") v.pop(); return v; };
    const ml = hoja("Matriz ML");
    return {
      hojas: wb.SheetNames,
      medico: col("Médico"), estado: col("Estado del caso"), conc: col("Estado de conciencia"), crit: col("Crítico ER"),
      completo: col("Completó el examen después"), rcp: col("RCP"), top1: col("Acierto top-1"),
      acc: fila("Top-1"), rcpN: fila("Casos sin signos vitales (RCP)"), rcpEv: fila("  con diagnóstico definitivo (fuera del acierto)"),
      critN: fila("Pacientes «Crítico ER»"), critComp: fila("  completaron el examen físico después"), critTop3: fila("  acierto top-3"),
      alerta: fila("Alerta"), desc: fila("Shock descompensado"), sinConc: fila("Sin marcar (casos anteriores a la v8.0)"),
      porMed: hoja("Por médico").slice(0, 4),
      mlCab: ml[0].slice(15, 20), mlFila: ml[1].slice(15, 20),
    };
  });
  expect(r.hojas).toContain("Por médico");
  expect(r.medico).toEqual(["Dra. Uno", "Dra. Uno", "Dr. Dos", "Dr. Dos", ""]);
  expect(r.estado).toEqual(["Cerrado", "Cerrado por tiempo", "Cerrado", "Cerrado", "Cerrado"]);
  expect(r.conc).toEqual(["Alerta", "Crítico ER", "Alerta", "Sin signos vitales", ""]);
  expect(r.crit).toEqual(["No", "Sí", "Sí", "No", ""]);
  expect(r.completo).toEqual(["", "No", "Sí", "", ""]);
  expect(r.rcp).toEqual(["No", "No", "No", "Sí", ""]);
  expect(r.top1).toEqual([1, "", 0, "", ""]);           // el caso RCP con diagnóstico no cuenta para el acierto
  expect(r.acc[0]).toBe("50% (1/2)");
  expect(r.rcpN).toEqual([1]); expect(r.rcpEv).toEqual([1]);
  expect(r.critN).toEqual([2]); expect(r.critComp).toEqual([1]); expect(r.critTop3).toEqual(["100% (1/1)"]);
  expect(r.alerta).toEqual([2, 2, "50% (1/2)", "100% (2/2)"]);
  expect(r.desc).toEqual([1, 0, "—", "—"]);
  expect(r.sinConc).toEqual([1, 0, "—", "—"]);
  expect(r.porMed[0]).toEqual(["Médico", "Casos generados", "Pendientes (menos de 30 h)", "Cerrados", "Cerrados por tiempo", "% cerrados por el médico", "Con dx definitivo", "Top-1", "Top-3"]);
  expect(r.porMed[1].slice(0, 6)).toEqual(["Dr. Dos", 2, 0, 2, 0, "100%"]);
  expect(r.porMed[2].slice(0, 6)).toEqual(["Dra. Uno", 2, 0, 1, 1, "50%"]);
  expect(r.porMed[3].slice(0, 6)).toEqual(["Sin perfil (anterior a la v8.0)", 1, 0, 1, 0, "100%"]);
  expect(r.mlCab).toEqual(["conciencia", "critico", "rcp", "medico", "estado"]);
  expect(r.mlFila).toEqual(["alerta", 0, 0, "Dra. Uno", "cerr"]);
  expect(errores).toEqual([]);
  await ctx.close();
});

test("Turnos del hospital: diurno 6:00–18:00 y nocturno 18:00–6:00 (hora de El Salvador)", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => ["05:59", "06:00", "17:59", "18:00", "23:30"].map((h) => turnoSV(`2026-11-27T${h}:00-06:00`).split(" ")[0]));
  expect(r).toEqual(["Nocturno", "Diurno", "Diurno", "Nocturno", "Nocturno"]);
  expect(errores).toEqual([]);
  await ctx.close();
});

test("Cerrar sesión: pide confirmación, borra el perfil del dispositivo y vuelve a la pantalla de inicio", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  await expect(page.locator("#medbtn")).toHaveText("👤 Médico de prueba");
  await expect(page.locator("#salirbtn")).toBeVisible();
  // Si cancela, la sesión sigue
  await page.evaluate(() => { window.confirm = () => false; });
  await page.locator("#salirbtn").click();
  expect(await page.evaluate(() => MED && MED.nombre)).toBe("Médico de prueba");
  // Si confirma, se cierra
  await page.evaluate(() => { window.confirm = () => true; });
  await page.locator("#salirbtn").click();
  await expect(page.locator("#perfil")).toBeVisible();
  expect(await page.evaluate(() => [MED, localStorage.getItem("hvcp_medico")])).toEqual([null, null]);
  await expect(page.locator("#salirbtn")).toBeHidden();
  await expect(page.locator("#miscasosbtn")).toBeHidden();
  await expect(page.locator("#medbtn")).toHaveText("Iniciar sesión");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("Administrador: pestaña «Usuarios» con perfiles de médico y sus estadísticas", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const h = (n) => new Date(Date.now() - n * 36e5).toISOString();
    const U = "00000000-0000-4000-8000-0000000000a1", D = "00000000-0000-4000-8000-0000000000a2", T = "00000000-0000-4000-8000-0000000000a3";
    REG.meds = [
      { id: U, nombre: "Dra. Uno", activo: true, bloqueado_hasta: null, creado: h(100) },
      { id: D, nombre: "Dr. Dos", activo: true, bloqueado_hasta: new Date(Date.now() + 6e4).toISOString(), creado: h(90) },
      { id: T, nombre: "Dr. Tres", activo: false, bloqueado_hasta: null, creado: h(80) }];
    REG.medDisp = [{ usuario: "d1", medico_id: U, activo: true }, { usuario: "d2", medico_id: U, activo: true }, { usuario: "d3", medico_id: D, activo: false }];
    const top = [{ c: "GEN-DIG-001", n: "Gastritis", sc: 40 }];
    const caso = (id, n, medicoId, medico, ent = {}) => ({ id, f: h(n), v: "8.0", medicoId, medico, min: 5, ent: { esp: "c", ex: {}, signsAll: [], ...ent },
      sal: { top, alta: [], soap: ["GEN-DIG-001"], soapAuto: true, insuf: false, faltan: [], qPend: [], qVis: 0 } });
    REG.casos = [caso("MC-U1", 2, U, "Dra. Uno"), caso("MC-U2", 10, U, "Dra. Uno"), caso("MC-U3", 40, U, "Dra. Uno"),
      caso("MC-D1", 5, D, "Dr. Dos", { rcp: true, conc: "ssv" }), caso("MC-X1", 60, null, undefined)];
    REG.cierres = new Map([["MC-U2", { dx: { c: "GEN-DIG-001", n: "Gastritis" }, conf: "lab", fc: h(1), cerradoPor: "Dr. Dos" }],
      ["MC-D1", { sinDx: true, fc: h(1), cerradoPor: "Dr. Dos" }]]);
    REG.vet = "";
    const d = document.createElement("div"); d.innerHTML = regMedicos();
    const filas = [...d.querySelectorAll("#medtabla tr")].slice(1).map((tr) => [...tr.querySelectorAll("td")].map((td) => td.innerText.trim()));
    const btn = !!document.querySelector('#regtabs .opt[data-v="med"]');
    return { btn, filas, kpis: d.querySelector(".reg-kpis").innerText };
  });
  expect(r.btn).toBe(true);
  const fila = (n) => r.filas.find((f) => f[0].startsWith(n));
  // Columnas: médico, casos, pendientes, cerrados, por tiempo, % cerrados, cierres hechos, con dx, top-1, top-3, mediana, último, dispositivos
  expect(fila("Dra. Uno").slice(1, 8)).toEqual(["3", "1", "1", "1", "33%", "0", "1"]);
  expect(fila("Dra. Uno")[8]).toContain("100%");
  expect(fila("Dra. Uno")[12]).toBe("2");
  expect(fila("Dr. Dos")[0]).toContain("Bloqueado");
  expect(fila("Dr. Dos").slice(1, 8)).toEqual(["1", "0", "1", "0", "100%", "2", "0"]);
  expect(fila("Dr. Tres")[0]).toContain("Inactivo");
  expect(fila("Dr. Tres")[1]).toBe("0");
  expect(r.filas[r.filas.length - 1][0]).toContain("Sin perfil");
  expect(r.kpis).toContain("perfiles de médico");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("Recuperar caso: carga los datos, arma la nota SOAP y al regenerarla actualiza el mismo caso", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  await llenar(page, { ...COMPLETO, conc: "alerta" });
  const g = await generar(page);
  const cod = (g.soap.match(/Registro Motor Clínico: (MC-[A-Z0-9]{6})/) || [])[1];
  expect(cod).toBeTruthy();
  const antes = await page.evaluate(() => ({ ex: JSON.stringify(ST.ex), signs: [...ST.signs], motivo: ST.motivo, peso: ST.peso, min: JSON.parse(localStorage.getItem("mc_cola_registro"))[0].p.min }));
  // Otro paciente en pantalla y luego «Recuperar caso» con el código (el caso sigue en la cola: sin conexión)
  await page.evaluate(() => resetAll());
  await page.locator("#recbtn").click();
  await expect(page.locator("#recdlg")).toBeVisible();
  await page.locator("#reccod").fill(cod.toLowerCase().replace("-", " "));
  await page.locator("#recdlg .pf-btn.pri").click();
  await expect(page.locator("#recdlg")).toBeHidden();
  const r = await page.evaluate(() => ({ ex: JSON.stringify(ST.ex), signs: [...ST.signs], motivo: ST.motivo, peso: ST.peso, cur: REG.cur, soap: document.getElementById("soap").value, msg: document.getElementById("regmsg").textContent }));
  expect(r.ex).toBe(antes.ex);
  expect(r.signs).toEqual(antes.signs);
  expect(r.motivo).toBe(antes.motivo);
  expect(r.peso).toBe(antes.peso);
  expect(r.cur.id).toBe(cod);
  expect(r.soap).toContain("Caso recuperado del registro");
  expect(r.soap).toContain(`Registro Motor Clínico: ${cod}`);
  expect(r.msg).toContain(`Caso ${cod} recuperado`);
  // Agrega un dato y genera la nota otra vez: no crea otro caso
  await page.evaluate(() => setEx("gluc", "60"));
  const g2 = await generar(page);
  const cola = await page.evaluate(() => JSON.parse(localStorage.getItem("mc_cola_registro")));
  expect(g2.cola).toBe(1);
  expect(cola[0].k).toBe(cod);
  expect(cola[0].p.ent.ex.gluc).toBe("60");
  expect(cola[0].p.min).toBe(antes.min);
  expect(errores).toEqual([]);
  await ctx.close();
});

test("Recuperar caso: código inválido, desde la reevaluación y desde la ficha del registro", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  await page.evaluate(() => recAbrir("MC-12"));
  await page.locator("#recdlg .pf-btn.pri").click();
  await expect(page.locator("#recdlg .pf-msg")).toContainText("formato MC-");
  await page.evaluate(() => recCerrar());
  // La casilla de reevaluación muestra el botón «Recuperar caso»
  await page.locator("#regre").check();
  await expect(page.locator("#regrecbtn")).toBeVisible();
  // Desde la ficha de un caso (por ejemplo, el admin o el cierre por código)
  const r = await page.evaluate(() => {
    const caso = { id: "MC-ABCDE2", f: new Date(Date.now() - 5 * 36e5).toISOString(), min: 12, prueba: false, medico: "Dra. Uno", por: "otro-dispositivo",
      ent: { esp: "f", peso: 4.2, edad: "e2", sexo: "hc", conc: "alerta", vac: ["triple"], hxs: [], ex: { fc: "180", fr: "40", temp: "38.5", muc: "rosa", tllc: "n", pulso: "n", dh: "0", card: "n", pulm: "n", cc: "3" }, motivo: "dig", signs: ["vom"], ans: {} },
      sal: { top: [], soap: [], soapAuto: true } };
    REG.casos = [caso]; REG.cierres = new Map([["MC-ABCDE2", { sinDx: true }]]); REG.sel = caso;
    recDesdeFicha();
    return { cur: REG.cur, esp: ST.esp, soap: document.getElementById("soap").value, msg: document.getElementById("regmsg").textContent };
  });
  expect(r.cur).toMatchObject({ id: "MC-ABCDE2", min: 12, rec: true });
  expect(r.esp).toBe("f");
  expect(r.soap).toContain("creado el");
  expect(r.soap).toContain("por Dra. Uno");
  expect(r.msg).toContain("Ya está cerrado sin diagnóstico definitivo");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("Encabezado ordenado: grupos de botones y el tema en un botón aparte", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const grupos = await page.evaluate(() => [...document.querySelectorAll("header .hgrp")].map((g) => [...g.querySelectorAll("button")].map((b) => b.id || b.textContent.trim())));
  expect(grupos).toEqual([["Nuevo paciente", "recbtn"], ["miscasosbtn", "regbtn"], ["medbtn", "salirbtn"]]);
  const tema = page.locator("header .hright #themebtn");
  await expect(tema).toHaveAttribute("aria-label", "Cambiar a modo claro");
  await tema.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(tema).toHaveAttribute("aria-label", "Cambiar a modo oscuro");
  await tema.click();
  await expect(tema).toHaveAttribute("aria-label", "Cambiar a modo claro");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M15 · complicaciones posquirúrgicas: cada escenario deja primero el diagnóstico esperado", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const E = [
    ["evisc", "c", ["evisc", "dehisc"], { cxtipo: "ovh", cxdias: "d5", collar: "no" }, {}],
    ["isq", "f", ["hqinf", "hqpus", "fieb"], { cxtipo: "orq", cxdias: "d5" }, {}],
    ["seroma", "c", ["hqbulto"], { cxtipo: "masa", cxdias: "d5", hqbultoq: "seroma" }, {}],
    ["hernia_inc", "c", ["hqbulto"], { cxtipo: "ovh", cxdias: "d14", hqbultoq: "reduc" }, {}],
    ["hem_posq", "c", ["pali", "colap", "dist"], { cxtipo: "ovh", cxdias: "d0" }, { muc: "pali", tllc: "l", pulso: "deb", fc: "170" }],
    ["peritonitis", "c", ["dabd", "vom", "fieb"], { cxtipo: "gi", cxdias: "d5" }, {}],
    ["vendaje", "c", ["vendaje", "hqedema"], { cxtipo: "orto", cxdias: "d2" }, {}],
    ["dehisc", "c", ["dehisc", "hqsuc"], { cxtipo: "orq", cxdias: "d5", collar: "no" }, {}],
  ];
  const r = await page.evaluate((E) => E.map(([id, esp, signs, ans, ex]) => {
    resetAll(); setEsp(esp); setConc("alerta"); setMotivo("posq");
    signs.forEach((s) => { if (!ST.signs.has(s)) toggleSign(s); });
    Object.entries(ex).forEach(([k, v]) => setEx(k, v));
    Object.entries(ans).forEach(([q, v]) => answer(q, v));
    renderAll();
    return [id, (scoreDx()[0] || { d: {} }).d.id, (ST._al || []).map((a) => a[1])];
  }), E);
  r.forEach(([esperado, top]) => expect(top, esperado).toBe(esperado));
  expect(r.find((x) => x[0] === "evisc")[2]).toContain("Evisceración: emergencia quirúrgica");
  expect(r.find((x) => x[0] === "peritonitis")[2]).toContain("Sospecha de fuga de la sutura intestinal");
  expect(r.find((x) => x[0] === "vendaje")[2]).toContain("Retire el vendaje");
  // Sin datos posquirúrgicos, ninguno de los diagnósticos nuevos aparece
  const sinPosq = await page.evaluate(() => { resetAll(); setEsp("c"); setConc("alerta"); setMotivo("piel"); toggleSign("herida"); toggleSign("pus"); renderAll();
    return scoreDx().map((x) => x.d.id).filter((id) => ["isq", "dehisc", "evisc", "seroma", "hernia_inc", "hem_posq", "vendaje"].includes(id)); });
  expect(sinPosq).toEqual([]);
  // La historia quirúrgica va en la parte S de la nota SOAP
  const soap = await page.evaluate(() => { resetAll(); setEsp("c"); setConc("alerta"); setMotivo("posq"); toggleSign("hqinf"); answer("cxtipo", "ovh"); answer("cxdias", "d5"); answer("cxdonde", "otra"); renderAll(); window.__soapSinValidar(); return document.getElementById("soap").value; });
  expect(soap).toContain("Qué cirugía se le hizo: Esterilización de hembra (OVH)");
  expect(soap).toContain("Dónde se operó: En otra veterinaria");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M16 · ovario remanente, piometra del muñón y ligadura del uréter", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const E = [
    ["ovrem", "c", "hc", "uro", ["celoc"], { espcuando: "m24" }],
    ["ovrem", "f", "hc", "uro", ["celoc"], { espcuando: "ant" }],
    ["piom_munon", "c", "hc", "uro", ["desv", "pupd", "letar", "fieb"], { espcuando: "ant" }],
    ["piom_munon", "f", "hc", "uro", ["desv", "vom"], { hormq: "prog" }],
    ["piometra", "c", "he", "uro", ["desv", "pupd", "letar", "fieb"], { celo: "si" }],
    ["lig_ureter", "c", "hc", "posq", ["incont"], { cxtipo: "ovh", cxdias: "d14", incpost: "post" }],
    ["lig_ureter", "c", "hc", "posq", ["olig", "vom", "dabd"], { cxtipo: "ovh", cxdias: "d2" }],
  ];
  const top = await page.evaluate((E) => E.map(([, esp, sexo, mot, signs, ans]) => {
    resetAll(); setEsp(esp); setSexo(sexo); setConc("alerta"); setMotivo(mot);
    signs.forEach((s) => { if (!ST.signs.has(s)) toggleSign(s); });
    Object.entries(ans).forEach(([q, v]) => answer(q, v)); renderAll();
    return (scoreDx()[0] || { d: {} }).d.id;
  }), E);
  expect(top).toEqual(E.map((e) => e[0]));
  // No aparecen donde no corresponde
  const ids = await page.evaluate(() => {
    const correr = (sexo, mot, signs, ans) => { resetAll(); setEsp("c"); setSexo(sexo); setConc("alerta"); setMotivo(mot); signs.forEach((s) => { if (!ST.signs.has(s)) toggleSign(s); }); Object.entries(ans).forEach(([q, v]) => answer(q, v)); renderAll(); return scoreDx().map((x) => x.d.id); };
    return {
      macho: correr("mc", "uro", ["olig", "vom"], {}),                 // sin cirugía: no hay ligadura del uréter
      tardia: correr("hc", "uro", ["incont"], { incpost: "tard" }),     // goteo tardío sin cirugía
      vomito: correr("hc", "dig", ["vom", "fieb"], {}),                 // hembra esterilizada sin descarga ni celo
      entera: correr("he", "uro", ["desv"], {}),                        // hembra entera: piometra, no la del muñón
    };
  });
  expect(ids.macho).not.toContain("lig_ureter");
  expect(ids.tardia).not.toContain("lig_ureter");
  expect(ids.vomito).not.toContain("piom_munon");
  expect(ids.entera).not.toContain("piom_munon");
  expect(ids.entera).not.toContain("ovrem");
  // Indicadores: la piometra del muñón cuenta como acierto si el cierre dice «Piometra»
  expect(await page.evaluate(() => DX_EQUIV["GEN-REP-516"])).toBe("GEN-REP-245");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M20–M23 · FeLV/FIV, eclampsia en periparto, seroma con edema y equivalencias", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const correr = (esp, sexo, mot, signs, ans, ex) => { resetAll(); setEsp(esp); setSexo(sexo); setConc("alerta"); setMotivo(mot);
      signs.forEach((s) => { if (!ST.signs.has(s)) toggleSign(s); }); Object.entries(ex || {}).forEach(([k, v]) => setEx(k, v)); Object.entries(ans).forEach(([q, v]) => answer(q, v)); renderAll();
      return scoreDx().map((x) => [x.d.id, Math.round(x.sc)]); };
    const retroSin = correr("f", "me", "dig", ["vom", "diar", "letar", "pali"], {}).find((x) => x[0] === "retro");
    const retroPos = correr("f", "me", "dig", ["vom", "diar", "letar", "pali"], { felvq: "pos" }).find((x) => x[0] === "retro");
    const retroNeg = correr("f", "me", "dig", ["vom", "diar", "letar", "pali"], { felvq: "neg" }).find((x) => x[0] === "retro");
    const perraFelv = visibleQs().some((q) => q.id === "felvq") && ST.esp === "f";
    resetAll(); setEsp("c"); toggleSign("letar"); renderAll(); const enPerro = visibleQs().some((q) => q.id === "felvq");
    const eclHe = correr("c", "he", "rep", ["temb", "fasc"], {}, { mam: "si" }).map((x) => x[0]);
    const eclHeSinPeri = correr("c", "he", "neu", ["temb", "fasc"], {}).map((x) => x[0]);
    const seroma = correr("c", "mc", "posq", ["hqedema"], { cxtipo: "masa", cxdias: "d5" }, { temp: "38.5" }).map((x) => x[0]);
    const cierre = regDatosCierre({ tests: { felv: "pos" } }, { esp: "f", ans: {} });
    return { retroSin, retroPos, retroNeg, perraFelv, enPerro, eclHe, eclHeSinPeri, seroma, cierre,
      eq: [DX_EQUIV["FEL-INF-065"], DX_EQUIV["FEL-INF-IMM-031"], DX_EQUIV["PER-RES-CAR-021"]] };
  });
  expect(r.retroPos[1] - (r.retroSin ? r.retroSin[1] : 0)).toBe(45);
  expect(r.retroNeg ? r.retroNeg[1] : 0).toBeLessThan(r.retroSin ? r.retroSin[1] : 99);
  expect(r.enPerro).toBe(false);
  expect(r.eclHe).toContain("eclampsia");
  expect(r.eclHeSinPeri).not.toContain("eclampsia");
  expect(r.seroma[0]).toBe("seroma");
  expect(r.cierre).toEqual({ felvq: "pos" });
  expect(r.eq).toEqual(["FEL-INF-065 / FEL-INF-IMM-031", "FEL-INF-065 / FEL-INF-IMM-031", "GEN-CAR-324"]);
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M24–M26 · examen decisivo sin signos llave, torsión esplénica en gatos y ligadura del uréter tras laparotomía", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const correr = (esp, sexo, mot, signs, ans) => { resetAll(); setEsp(esp); if (sexo) setSexo(sexo); setConc("dep"); setMotivo(mot);
      signs.forEach((s) => { if (!ST.signs.has(s)) toggleSign(s); }); Object.entries(ans).forEach(([q, v]) => answer(q, v)); renderAll();
      return scoreDx().map((x) => x.d.id); };
    return {
      // Taponamiento: sin colapso, palidez, disnea ni distensión, pero con derrame pericárdico en la TFAST
      tapSin: correr("c", "hc", "gen", ["letar", "anor", "tos"], {}),
      tapCon: correr("c", "hc", "gen", ["letar", "anor", "tos"], { tfast: "peric" }),
      torsionGato: correr("f", "hc", "abd", ["letar", "vom", "dist", "masaab"], { palp: "masa" }),
      ureterLap: correr("c", "mc", "posq", ["letar", "vom", "olig"], { cxtipo: "lap", cxdias: "d5" }),
      ureterSinCx: correr("c", "mc", "uro", ["vom", "olig"], {}),
    };
  });
  expect(r.tapSin).not.toContain("taponamiento");
  expect(r.tapCon[0]).toBe("taponamiento");
  expect(r.torsionGato).toContain("torsion_esp");
  expect(r.ureterLap.slice(0, 3)).toContain("lig_ureter");
  expect(r.ureterSinCx).not.toContain("lig_ureter");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M27–M28 · recordatorio de resultados y tumor venéreo transmisible", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const correr = (esp, sexo, mot, signs, ans) => { resetAll(); setEsp(esp); setSexo(sexo); setConc("alerta"); setMotivo(mot); signs.forEach((s) => { if (!ST.signs.has(s)) toggleSign(s); }); Object.entries(ans).forEach(([q, v]) => answer(q, v)); renderAll();
      const al = (ST._al || []).find((a) => /Resultados que pueden/.test(a[1])); return { ids: scoreDx().map((x) => x.d.id), rec: al ? al[2] : "" }; };
    return { tvt: correr("c", "he", "uro", ["masagen", "desv"], {}), tvtCito: correr("c", "he", "uro", ["masagen"], { citoq: "tvt" }), desv: correr("c", "he", "uro", ["desv"], {}),
      gato: correr("f", "me", "gen", ["letar", "anor", "pali", "fieb"], {}), gatoCon: correr("f", "me", "gen", ["letar", "anor", "pali", "fieb"], { felvq: "pos" }) };
  });
  expect(r.tvt.ids[0]).toBe("tvt");
  expect(r.tvtCito.ids[0]).toBe("tvt");
  expect(r.desv.ids.slice(0, 3)).not.toContain("tvt");
  expect(r.gato.rec.split(". Si ya")[0].split(" · ").slice(0, 2)).toContain("Resultado de la prueba FeLV / FIV");
  expect(r.gatoCon.rec).not.toContain("FeLV");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M30–M32 · lógica clínica, exámenes que diferencian y pregunta que más ayuda a diferenciar", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const correr = (esp, sexo, edad, mot, signs, ans) => { resetAll(); setEsp(esp); setSexo(sexo); setEdad(edad); setConc("alerta"); setMotivo(mot); signs.forEach((s) => { if (!ST.signs.has(s)) toggleSign(s); }); Object.entries(ans).forEach(([q, v]) => answer(q, v)); renderAll();
      const a = (ST._al || []).find((x) => /diferenciar/.test(x[1])); return { ids: scoreDx().map((x) => x.d.id), dif: a ? a[2] : "" }; };
    return {
      cachorra: correr("c", "he", "e0", "uro", ["desv", "vom", "fieb"], {}).ids.slice(0, 3),
      castrado: correr("c", "mc", "e4", "uro", ["estr", "hemu"], {}).ids.slice(0, 3),
      masaVej: correr("c", "mc", "e4", "uro", ["hemu", "estr"], { eco: "masavej" }).ids[0],
      diana: correr("c", "me", "e0", "dig", ["vom", "hemq", "dabd"], { eco: "diana" }).ids[0],
      mediast: correr("f", "me", "e2", "res", ["disn", "taqp"], { tfast: "masamed" }).ids[0],
      myco: correr("f", "me", "e2", "hem", ["pali", "letar"], { frotisq: "myco" }).ids[0],
      xil: correr("c", "me", "e2", "tox", ["expt", "vom", "temb"], { toxt: "xil", gluc: "lo" }).ids[0],
      dif: correr("f", "me", "e2", "hem", ["pali", "letar"], {}).dif,
    };
  });
  expect(r.cachorra).not.toContain("piometra");
  expect(r.castrado).not.toContain("hpb");
  expect(r.masaVej).toBe("neo_uri");
  expect(r.diana).toBe("intusus");
  expect(r.mediast).toBe("linfoma_med");
  expect(r.myco).toBe("myco_f");
  expect(r.xil).toBe("xilitol");
  expect(r.dif).toContain("frotis");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("Excel: hoja «Perfiles de médico» con todos los perfiles, también sin casos", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  await page.addScriptTag({ path: "node_modules/xlsx/dist/xlsx.full.min.js" }).catch(() => {});
  const r = await page.evaluate(async () => {
    const h = (n) => new Date(Date.now() - n * 36e5).toISOString();
    REG.meds = [{ id: "a", nombre: "Dra. Con Casos", activo: true, bloqueado_hasta: null, creado: h(50) }, { id: "b", nombre: "Dr. Sin Casos", activo: true, bloqueado_hasta: null, creado: h(40) }];
    REG.medDisp = [];
    REG.casos = [{ id: "MC-AAAAA2", f: h(2), v: "8.0", medicoId: "a", medico: "Dra. Con Casos", min: 5, ent: { esp: "c", ex: {}, signsAll: [] }, sal: { top: [], alta: [], soap: [], soapAuto: true, insuf: false, faltan: [], qPend: [], qVis: 0 } }];
    REG.cierres = new Map(); REG.vet = "";
    await cargarXLSX(); const wb = regLibro("Prueba");
    return wb.SheetNames.includes("Perfiles de médico") ? XLSX.utils.sheet_to_json(wb.Sheets["Perfiles de médico"], { header: 1, defval: "" }) : null;
  });
  expect(r).not.toBeNull();
  const nombres = r.slice(1).map((f) => f[0]);
  expect(nombres).toContain("Dra. Con Casos");
  expect(nombres).toContain("Dr. Sin Casos");
  expect(r.find((f) => f[0] === "Dr. Sin Casos")[3]).toBe(0);
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M44 · Dermatitis por Malassezia: escenarios a–d (canino, hembra, 5–10 años, 12.7 kg, alerta, motivo piel)", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const top = (signos, resp) => page.evaluate(([signos, resp]) => {
    resetAll(); setEsp("c"); setSexo("he"); setEdad("e3"); setPeso("12.7"); setConc("alerta"); setMotivo("piel");
    signos.forEach((s) => toggleSign(s)); Object.entries(resp).forEach(([q, v]) => answer(q, v));
    return scoreDx().map((x) => x.d.id);
  }, [signos, resp]);
  // a) pliegues + seborrea → Malassezia 1.º
  expect((await top(["prur", "erup", "seb"], { zonap: "plieg" }))[0]).toBe("malassezia");
  // b) levaduras en la citología de piel → Malassezia entre los 3 primeros
  expect((await top(["prur", "erup"], { citop: "levad" })).slice(0, 3)).toContain("malassezia");
  // c) cara, patas, axilas e ingles, sin seborrea ni levaduras → la dermatitis alérgica sigue 1.ª
  expect((await top(["prur", "erup"], { zonap: "cara" }))[0]).toBe("alergia_piel");
  // d) zonas circulares sin pelo → tiña por encima de Malassezia
  const d = await top(["alop", "erup"], { zonap: "circ" }), it = d.indexOf("tina"), im = d.indexOf("malassezia");
  expect(it).toBeGreaterThanOrEqual(0); expect(im < 0 || it < im).toBe(true);
  // La citología de masas (citoq) no cambia: sigue sin la opción de levaduras
  expect(await page.evaluate(() => QS.find((q) => q.id === "citoq").o.map((o) => o[0]))).toEqual(["tvt", "inflam", "tumoral"]);
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M42 · Neoplasia mamaria incidental y M43 · opciones nuevas de la ecografía", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const caso = (motivo, signos) => page.evaluate(([motivo, signos]) => {
    resetAll(); setEsp("c"); setSexo("he"); setEdad("e4"); setPeso("12"); setConc("alerta"); setMotivo(motivo);
    signos.forEach((s) => toggleSign(s)); setEx("mam", "si");
    const l = scoreDx(); const x = l.find((y) => y.d.id === "neo_mam");
    return { top: l.map((y) => y.d.id), sc: x ? x.sc : null, neg: x ? x.neg : [] };
  }, [motivo, signos]);
  // Motivo digestivo: la masa mamaria del examen es un hallazgo incidental (−35)
  const dig = await caso("dig", ["vom", "diar", "dabd"]);
  expect(dig.top[0]).not.toBe("neo_mam");
  expect(dig.neg.join(" ")).toContain("hallazgo incidental");
  // Motivo «Parto, posparto o glándula mamaria»: sin cambio
  const rep = await caso("rep", []);
  expect(rep.top[0]).toBe("neo_mam");
  expect(rep.neg.join(" ")).not.toContain("hallazgo incidental");
  // M43: opciones nuevas antes de «Sin hallazgos», también en el hallazgo del cierre
  const o = await page.evaluate(() => ({ q: QS.find((q) => q.id === "eco").o.map((x) => x[0]), c: labtOpts("eco").map((x) => x[0]) }));
  for (const v of ["renal", "pared", "masaorg"]) { expect(o.q).toContain(v); expect(o.c).toContain(v); }
  expect(o.q.indexOf("masaorg")).toBeLessThan(o.q.indexOf("n"));
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M45 · Shock hipovolémico baja 15 con paciente alerta y pulso normal", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const caso = (conc, pulso) => page.evaluate(([conc, pulso]) => {
    resetAll(); setEsp("f"); setSexo("mc"); setEdad("e1"); setPeso("4"); setConc(conc); setMotivo("dig");
    ["diar", "vom"].forEach((s) => toggleSign(s));
    setEx("muc", "pali"); setEx("tllc", "l"); setEx("pulso", pulso); setEx("dh", "7");
    const l = scoreDx(); const x = l.find((y) => y.d.id === "shock_hipo");
    // M52: si el shock cede el 1.er lugar a la causa, se muestra con el puntaje de la causa; sc0 guarda el propio
    return { sc: x ? (x.sc0 ?? x.sc) : null, neg: x ? x.neg : [] };
  }, [conc, pulso]);
  const alerta = await caso("alerta", "n"), debil = await caso("alerta", "deb"), dep = await caso("dep", "n");
  // Solo con conciencia «Alerta» y pulso normal: −15 y el aviso; con pulso débil o deprimido, sin cambio
  expect(alerta.neg.join(" ")).toContain("Alerta y con pulso normal");
  expect(debil.neg.join(" ")).not.toContain("Alerta y con pulso normal");
  expect(dep.neg.join(" ")).not.toContain("Alerta y con pulso normal");
  if (alerta.sc !== null && dep.sc !== null) expect(dep.sc - alerta.sc).toBe(15);
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M53 · Herida no por mordedura y aumento de volumen perineal", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const top = () => scoreDx().slice(0, 3).map((x) => x.d.id);
    const herida = (mec) => { resetAll(); setEsp("c"); setSexo("me"); setEdad("e2"); setPeso("12"); setConc("alerta"); setMotivo("piel");
      toggleSign("herida"); renderAll(); const vis = visibleQs().some((q) => q.id === "traumt"); if (mec) answer("traumt", mec); return { vis, top: top() }; };
    const corte = herida("corte"), qx = herida("qx"), mord = herida("mord"), sinMec = herida(null);
    resetAll(); setEsp("c"); setSexo("me"); setEdad("e3"); setPeso("10"); setConc("alerta"); setMotivo("def"); renderAll();
    const enMotivo = MOTIVOS.find((m) => m.id === "def").signs.includes("perin") && MOTIVOS.find((m) => m.id === "uro").signs.includes("perin");
    toggleSign("nodef"); toggleSign("perin"); const hernia = top();
    return { corte, qx, mord, sinMec, enMotivo, hernia, opts: QS.find((q) => q.id === "traumt").o.map((o) => o[0]),
      cierre: VCIE.some((v) => v[0] === "GEN-TRA-524"), cod: DX.find((d) => d.id === "herida_lac").c };
  });
  expect(r.corte.vis).toBe(true);
  expect(r.opts).toEqual(expect.arrayContaining(["corte", "qx", "mord", "pen", "otro"]));
  expect(r.corte.top[0]).toBe("herida_lac");
  expect(r.qx.top[0]).toBe("isq");
  expect(r.mord.top[0]).toBe("mordedura");
  expect(r.sinMec.top[0]).toBe("mordedura");
  expect(r.enMotivo).toBe(true);
  expect(r.hernia[0]).toBe("hernia_perineal");
  expect(r.cierre).toBe(true);
  expect(r.cod).toBe("GEN-TRA-524");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M54 · Celo como pregunta clave, días desde la monta, ayudas por especie, lamido de vulva y preguntas pendientes", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const clave = () => [...document.querySelectorAll("#s3 > .q .q-t")].map((x) => x.textContent.trim());
    const hembra = (sx, ed) => { resetAll(); setEsp("c"); setSexo(sx); setEdad(ed); setPeso("20"); setConc("alerta"); setMotivo("dig");
      toggleSign("vom"); toggleSign("dabd"); renderAll(); return clave().some((t) => t.includes("Celo")); };
    const entera = hembra("he", "e4"), cachorra = hembra("he", "e0"), castrada = hembra("hc", "e4");
    hembra("he", "e3"); const monta0 = visibleQs().some((q) => q.id === "diasg");
    answer("gestq", "prob"); const monta1 = visibleQs().some((q) => q.id === "diasg");
    const defq = QS.find((q) => q.id === "defq"); resetAll(); setEsp("c"); const hPerro = qH(defq); setEsp("f"); const hGato = qH(defq);
    resetAll(); setEsp("c"); setSexo("me"); setEdad("e2"); setPeso("10"); setConc("alerta"); setMotivo("uro"); toggleSign("lamv"); toggleSign("estr"); toggleSign("colap");
    const lamvMacho = SG().has("lamv"); setEx("temp", "39"); renderAll(); const snap = regSnapshot(), tempVis = visibleQs().some((q) => q.id === "temp");
    return { tempVis, entera, cachorra, castrada, monta0, monta1, hPerro, hGato, lamvMacho, pend: snap.sal.qPend };
  });
  expect(r.entera).toBe(true);
  expect(r.cachorra).toBe(false);
  expect(r.castrada).toBe(false);
  expect(r.monta0).toBe(false);
  expect(r.monta1).toBe(true);
  expect(r.hPerro).not.toMatch(/gato/i);
  expect(r.hGato).toMatch(/gato/i);
  expect(r.lamvMacho).toBe(false);
  expect(r.tempVis).toBe(true);
  expect(r.pend).not.toContain("temp");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M55 · Palpación del miembro (fractura) y M56 · prueba de parvovirus en gato y resultados clave visibles", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const top = () => scoreDx().slice(0, 3).map((x) => x.d.id);
    const pata = (v) => { resetAll(); setEsp("f"); setSexo("hc"); setEdad("e2"); setPeso("4"); setConc("alerta"); setMotivo("tra");
      if (!ST.signs.has("traum")) toggleSign("traum"); renderAll(); const vis = visibleQs().some((q) => q.id === "fxq"); if (v) answer("fxq", v); return { vis, top: top() }; };
    const deform = pata("deform"), sinResp = pata(null);
    resetAll(); setEsp("c"); setSexo("mc"); setEdad("e3"); setPeso("35"); setConc("alerta"); setMotivo("dolor"); toggleSign("cojera"); toggleSign("noapoya");
    answer("dolloc", "post"); answer("fxq", "cajon"); const cajon = top();
    resetAll(); setEsp("f"); setSexo("he"); setEdad("e0"); setPeso("1.5"); setConc("alerta"); setMotivo("dig"); toggleSign("vom"); toggleSign("diar"); renderAll();
    const fpvVis = visibleQs().some((q) => q.id === "fpvq");
    const s3 = document.getElementById("s3"), clave = document.getElementById("labkey");
    const fuera = [...s3.querySelectorAll(":scope > .q .q-t")].map((x) => x.textContent).some((t) => t.includes("parvovirus en heces"));
    answer("fpvq", "pos"); const pos = top()[0];
    setEsp("c"); renderAll(); const fpvPerro = visibleQs().some((q) => q.id === "fpvq");
    return { deform, sinResp, cajon, fpvVis, clave: !!clave, fuera, pos, fpvPerro };
  });
  expect(r.deform.vis).toBe(true);
  expect(r.deform.top[0]).toBe("fractura");
  expect(r.sinResp.top[0]).not.toBe("fractura");
  expect(r.cajon[0]).toBe("cruzado");
  expect(r.fpvVis).toBe(true);
  expect(r.clave).toBe(true);
  expect(r.fuera).toBe(true);
  expect(r.pos).toBe("panleuco");
  expect(r.fpvPerro).toBe(false);
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M57 · Ojos (glándula del tercer párpado, neoplasia, conjuntivitis), motivo Edema, hemorragia externa, desprendimiento de piel y catálogo de cierre", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const top = () => scoreDx().slice(0, 3).map((x) => x.d.id);
    const paso = (esp, ed, mot, signos, ans) => { resetAll(); setEsp(esp); setSexo(esp === "f" ? "hc" : "me"); setEdad(ed); setPeso("10"); setConc("alerta"); setMotivo(mot);
      signos.forEach((s) => { if (!ST.signs.has(s)) toggleSign(s); }); renderAll(); Object.entries(ans).forEach(([k, v]) => answer(k, v)); return top(); };
    const ojoOpts = QS.find((q) => q.id === "ojoq").o.map((o) => o[0]);
    const cherry = paso("c", "e1", "oft", ["ojo"], { ojoq: "tercer" });
    const masa = paso("c", "e4", "oft", ["ojo"], { ojoq: "masa" });
    const conj = paso("f", "e1", "oft", ["ojo", "secoc"], { ojoq: "conj" });
    const edemaMot = MOTIVOS.find((m) => m.id === "edema");
    const edema = paso("c", "e4", "edema", ["edmiem"], { edmq: "masa" });
    const degl = paso("c", "e2", "tra", ["traum", "despiel"], { pielq: "arrastre" });
    const quem = paso("c", "e2", "piel", ["despiel"], { pielq: "quem" });
    const hem = MOTIVOS.find((m) => m.id === "hem");
    const vc = (c) => VC.get(c);
    const busca = (t) => VC_NORM.filter(([, s]) => t.split(" ").every((p) => s.includes(p))).map(([x]) => x[0]);
    return { ojoOpts, cherry, masa, conj, edema: !!edemaMot && edemaMot.signs.includes("edmiem"), edemaTop: edema, degl, quem,
      hemNom: hem.n, hemExt: hem.signs.includes("hemext"),
      nuevos: ["GEN-TRA-525", "GEN-TRA-526", "GEN-DER-527", "GEN-NEO-528", "GEN-CAR-529"].every((c) => !!vc(c)),
      lagrimal: busca("lagrimal"), proptosis: busca("proptosis"), giardia: vc("GEN-PAR-044")[2] };
  });
  expect(r.ojoOpts).toEqual(expect.arrayContaining(["tercer", "masa", "conj"]));
  expect(r.cherry[0]).toBe("prolapso_3p");
  expect(r.masa[0]).toBe("neo_ocular");
  expect(r.conj[0]).toBe("conjuntivitis");
  expect(r.edema).toBe(true);
  expect(r.edemaTop[0]).toBe("edema_obs");
  expect(r.degl[0]).toBe("avulsion");
  expect(r.quem[0]).toBe("quemadura");
  expect(r.hemNom).toMatch(/hemorragia/i);
  expect(r.hemExt).toBe(true);
  expect(r.nuevos).toBe(true);
  expect(r.lagrimal).toContain("GEN-OFT-416");
  expect(r.proptosis).not.toContain("GEN-OFT-416");
  expect(r.giardia).toBe("");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M62 · Hidrocefalia y embolismo fibrocartilaginoso en el catálogo de cierre", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const busca = (q) => { const p = q.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(/\s+/); return VC_NORM.filter(([, s]) => p.every((x) => s.includes(x))).map(([v]) => v[0]); };
    return { hidro: busca("hidrocefalia"), emb: busca("embolismo"), fce: busca("mielopatia isquemica"), dup: VCIE.length - new Set(VCIE.map((v) => v[0])).size };
  });
  expect(r.hidro).toContain("GEN-NEU-524");
  expect(r.emb).toContain("GEN-NEU-525");
  expect(r.fce).toContain("GEN-NEU-525");
  expect(r.dup).toBe(0);
  expect(errores).toEqual([]);
  await ctx.close();
});
test("M61 · Metronidazol para anaerobios en peritonitis, piometra, piometra del muñón y sepsis (perro y gato)", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const plan = (esp, peso, id) => { ST.esp = esp; ST.peso = peso; return resolveTx(DX.find((x) => x.id === id).tx).out.map(txText).join("\n"); };
    const o = {}; ["peritonitis", "piometra", "piom_munon", "sepsis"].forEach((id) => { o["c:" + id] = plan("c", 18, id); o["f:" + id] = plan("f", 2.1, id); });
    o["c:neumonia"] = plan("c", 18, "neumonia"); return o;
  });
  for (const k of ["peritonitis", "piometra", "piom_munon", "sepsis"]) {
    expect(r["c:" + k].match(/· Metronidazol/g), k).toHaveLength(1);
    expect(r["f:" + k].match(/· Metronidazol/g), k).toHaveLength(1);
    expect(r["c:" + k], k).toMatch(/Metronidazol.*→ 180–270 mg.*la ceftriaxona no los cubre/);
  }
  expect(r["c:neumonia"]).not.toMatch(/Metronidazol/);
  expect(errores).toEqual([]);
  await ctx.close();
});
test("M60 · Sin enrofloxacina en gatos: alternativas del formulario y perro sin cambios", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const plan = (esp, peso, id) => { ST.esp = esp; ST.peso = peso; return resolveTx(DX.find((x) => x.id === id).tx).out.map(txText).join("\n"); };
    const ids = ["sepsis", "peritonitis", "piometra", "piom_munon", "neumonia", "itu"], gato = {}, perro = {};
    ids.forEach((id) => { gato[id] = plan("f", 2.1, id); perro[id] = plan("c", 18, id); });
    perro.prostatitis = plan("c", 18, "prostatitis");
    // Sin duplicar: si el diagnóstico ya tiene el fármaco sustituto, una sola línea con la nota combinada
    const itu = DX.find((x) => x.id === "itu"); itu.tx.push(["ceftriaxona", "Línea de prueba"]); const dup = plan("f", 2.1, "itu"); itu.tx.pop();
    return { gato, perro, dup, ficha: [DR.enrofloxacina.mf, DR.enrofloxacina.hf] };
  });
  for (const [id, t] of Object.entries(r.gato)) {
    expect(t, id).not.toMatch(/· Enrofloxacina/);
    expect(t, id).toMatch(/Sustituye a enrofloxacina \(no se recomienda en gatos\)/);
  }
  expect(r.gato.sepsis).toMatch(/Amikacina.*→ 21–31\.5 mg/);
  expect(r.gato.peritonitis).toMatch(/Metronidazol.*→ 21–31\.5 mg/);
  expect(r.gato.neumonia).toMatch(/Doxiciclina.*→ 10\.5 mg/);
  expect(r.gato.itu).toMatch(/Cefovecina.*→ 16\.8 mg/);
  for (const id of ["sepsis", "peritonitis", "piometra", "neumonia", "itu", "prostatitis"]) expect(r.perro[id], id).toMatch(/· Enrofloxacina/);
  expect(r.dup.match(/· Ceftriaxona/g).length).toBe(1);
  expect(r.dup).toMatch(/Pielonefritis en paciente hospitalizado · Sustituye a enrofloxacina \(no se recomienda en gatos\) · Línea de prueba/);
  expect(r.ficha).toEqual([null, null]);
  expect(errores).toEqual([]);
  await ctx.close();
});
test("M58 · Obstrucción sin ingestión de objeto y M59 · aviso de FC y FR intercambiadas", async ({ browser }) => {
  const { ctx, page, errores } = await abrir(browser);
  const r = await page.evaluate(() => {
    const sc = (id) => (scoreDx().find((x) => x.d.id === id) || {}).sc;
    resetAll(); setEsp("c"); setSexo("he"); setEdad("e2"); setPeso("4"); setConc("alerta"); setMotivo("dig"); toggleSign("vom"); renderAll();
    const sinResp = sc("obstruc"); answer("objeto", "no"); const conNo = sc("obstruc"); answer("objeto", "si"); const conSi = sc("obstruc");
    const avisos = (fc, fr) => { setEx("fc", fc); setEx("fr", fr); renderAll(); return { caja: fcfrAviso() !== "", alerta: (ST._al || []).some((a) => /Intercambió FC y FR/.test(a[1])) }; };
    return { sinResp, conNo, conSi, invertidas: avisos("60", "145"), normales: avisos("120", "30"), gatoTaquipnea: avisos("200", "90") };
  });
  expect(r.conNo).toBe(r.sinResp - 10);
  expect(r.conSi).toBeGreaterThan(r.sinResp);
  expect(r.invertidas).toEqual({ caja: true, alerta: true });
  expect(r.normales).toEqual({ caja: false, alerta: false });
  expect(r.gatoTaquipnea).toEqual({ caja: false, alerta: false });
  expect(errores).toEqual([]);
  await ctx.close();
});
