// M49 · Cierre de casos simplificado (hallazgos propios por examen, hemograma y heces, un solo control al guardar).
// Se prueba sobre la página piloto (piloto/index.html) mientras la Dirección General no la apruebe como oficial.
// M49_URL=/index.html la prueba sobre la página oficial.
import { test, expect } from "@playwright/test";
import { abrir, COMPLETO, llenar, rutaCaptura } from "./v8_util.mjs";

const URL = process.env.M49_URL || "/piloto/index.html";
const CEL = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const ESC = { viewport: { width: 1366, height: 900 } };

async function pagina(browser, opts = {}) {
  const r = await abrir(browser, opts);
  // El motor usa su propio tema (oscuro por defecto, botón del encabezado), no el del sistema
  await r.page.evaluate((t) => localStorage.setItem("hvcp_tema", t), opts.colorScheme === "light" ? "light" : "dark");
  await r.page.goto(URL);
  // Capturas: las barras fijas (pasos y resultado) no tapan la ficha
  await r.page.addStyleTag({ content: "#stepnav,#bbar{position:static!important}" });
  await r.page.evaluate(() => localStorage.removeItem("mc_cola_registro"));
  return r;
}
// Consulta real en el motor → caso del registro (la misma entrada y salida que se guardan en el servidor) → ficha de cierre.
async function casoCerrar(page, { esp = "c", sexo = "mc", motivo, signos, ans = {} }) {
  await llenar(page, { ...COMPLETO, esp, sexo, conc: "alerta" });
  return page.evaluate(async ({ motivo, signos, ans }) => {
    ST.avisoMot = true; setMotivo(motivo); [...ST.signs].forEach((s) => toggleSign(s)); signos.forEach((s) => toggleSign(s));
    Object.entries(ans).forEach(([q, v]) => answer(q, v)); renderAll();
    genSOAP(); await REG.cola; await new Promise((r) => setTimeout(r, 300));
    const caso = JSON.parse(localStorage.getItem("mc_cola_registro") || "[]").find((c) => c.t === "caso").p;
    localStorage.removeItem("mc_cola_registro");
    // Sin servidor de prueba: la ficha se dibuja con un registro simulado y el cierre queda en la cola del dispositivo.
    window.regConectar = async () => false; regToggle(true); REG.listo = true; REG.sb = {}; REG.casos = [caso]; REG.cierres = new Map(); regAbrir(caso.id);
    return caso;
  }, { motivo, signos, ans });
}
const cierreGuardado = (page) => page.evaluate(() => (JSON.parse(localStorage.getItem("mc_cola_registro") || "[]").find((c) => c.t === "cierre") || {}).p || null);
async function elegirDx(page, buscar, nombre) {
  await page.locator("#regvc").fill(buscar);
  await page.locator("#regvcres .reg-vc", { hasText: nombre }).first().click();
}
const guardar = (page) => page.locator('#regbody button[onclick="regGuardarCierre()"]');
const examen = (page, id) => page.locator(`.reg-test[data-x="${id}"]`);
const hallazgo = (page, id, txt) => page.locator(`.reg-test[data-x="${id}"] + .reg-th button.opt`, { hasText: txt });
async function excelFila(page, caso, cierre) {
  return page.evaluate(async ({ caso, cierre }) => {
    REG.casos = [caso]; REG.cierres = new Map([[caso.id, cierre]]);
    await cargarXLSX(); const wb = regLibro("Prueba");
    return XLSX.utils.sheet_to_json(wb.Sheets["Casos"], { defval: "" })[0];
  }, { caso, cierre });
}
async function sinScroll(page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
}
// El xlsx se sirve desde node_modules (la nube no llega a cdnjs).
async function xlsxLocal(ctx) {
  await ctx.route("https://cdnjs.cloudflare.com/**/xlsx*", (r) => r.fulfill({ path: "node_modules/xlsx/dist/xlsx.full.min.js", contentType: "text/javascript" }));
}

for (const [vista, opts] of [["celular", CEL], ["escritorio", ESC]]) {
  for (const tema of ["claro", "oscuro"]) {
    test(`M49 · bronconeumonía: Rx anormal + patrón alveolar + base imagen se guarda con un toque · ${vista} · ${tema}`, async ({ browser }) => {
      const { ctx, page, errores } = await pagina(browser, { ...opts, colorScheme: tema === "oscuro" ? "dark" : "light" });
      const caso = await casoCerrar(page, { motivo: "res", signos: ["disn", "tos"], ans: { tfast: "consol" } });
      expect(caso.sal.soap).toContain("GEN-RES-166");
      // Arriba solo los exámenes que el motor recomendó (Rx de tórax, T-FAST, hemograma); el resto en «+ Agregar examen»
      await expect(examen(page, "rxt")).toBeVisible();
      await expect(examen(page, "eco")).toHaveCount(0);
      await expect(page.getByRole("button", { name: "+ Agregar examen" })).toBeVisible();
      await expect(page.locator("details.reg-labs")).toHaveAttribute("open", ""); // el motor recomendó hemograma
      await expect(page.getByRole("button", { name: "+ Agregar concomitante" })).toHaveCount(0); // aparece con el diagnóstico
      await expect(page.getByRole("button", { name: "+ Agregar nota" })).toBeVisible();
      await elegirDx(page, "bronconeum", "Bronconeumonía");
      await page.locator("#regbody button.opt", { hasText: "Imagen" }).first().click();
      await examen(page, "rxt").getByRole("button", { name: "Anormal" }).click();
      await expect(page.locator(".reg-th .reg-hop").first()).toHaveText("Hallazgo opcional: ayuda a ajustar el motor.");
      await hallazgo(page, "rxt", "Patrón alveolar").click();
      await expect(hallazgo(page, "rxt", "Patrón alveolar")).toHaveAttribute("aria-pressed", "true");
      await sinScroll(page);
      await page.locator("#regbody").screenshot({ path: rutaCaptura(`m49_bronconeumonia_${vista}_${tema}.png`) });
      await guardar(page).click();
      await expect(page.locator("#aviso")).toHaveCount(0);
      await expect(page.locator("#regedmsg")).toContainText("guardado en este dispositivo");
      const k = await cierreGuardado(page);
      expect(k.dx.c).toBe("GEN-RES-025");
      expect(k.tests).toMatchObject({ rxt: "anormal", rxt_hs: ["alv"], rxt_h: "alv" });
      expect(errores).toEqual([]);
      await ctx.close();
    });

    test(`M49 · distocia: eco «fetos con bradicardia» se guarda y sale en el Excel · ${vista} · ${tema}`, async ({ browser }) => {
      const { ctx, page, errores } = await pagina(browser, { ...opts, colorScheme: tema === "oscuro" ? "dark" : "light" });
      await xlsxLocal(ctx);
      const caso = await casoCerrar(page, { sexo: "he", motivo: "rep", signos: ["parto"] });
      // Arriba la ecografía y la Rx de abdomen que recomienda la distocia; no la Rx de tórax ni la T-FAST
      await expect(examen(page, "eco")).toBeVisible();
      await expect(examen(page, "rxa")).toBeVisible();
      await expect(examen(page, "rxt")).toHaveCount(0);
      await expect(examen(page, "tfast")).toHaveCount(0);
      await page.locator("#regbody button.opt", { hasText: "Distocia" }).first().click();
      await page.locator("#regbody button.opt", { hasText: "Imagen" }).first().click();
      await examen(page, "eco").getByRole("button", { name: "Anormal" }).click();
      await hallazgo(page, "eco", "Fetos vivos con bradicardia").click();
      await sinScroll(page);
      await page.locator("#regbody").screenshot({ path: rutaCaptura(`m49_distocia_${vista}_${tema}.png`) });
      await guardar(page).click();
      await expect(page.locator("#aviso")).toHaveCount(0);
      await expect(page.locator("#regedmsg")).toContainText("guardado en este dispositivo");
      const k = await cierreGuardado(page);
      expect(k.tests).toMatchObject({ eco: "anormal", eco_hs: ["fbrad"], eco_h: "fbrad" });
      const fila = await excelFila(page, caso, k);
      expect(fila["Hallazgos específicos"]).toContain("Fetos vivos con bradicardia");
      expect(fila["Ecografía abdominal"]).toBe("Anormal");
      expect(errores).toEqual([]);
      await ctx.close();
    });
  }
}

test("M49 · eco anormal sin hallazgo se guarda sin avisos", async ({ browser }) => {
  const { ctx, page, errores } = await pagina(browser, { ...CEL, colorScheme: "light" });
  await casoCerrar(page, { sexo: "he", motivo: "rep", signos: ["parto"] });
  await page.locator("#regbody button.opt", { hasText: "Distocia" }).first().click();
  await page.locator("#regbody button.opt", { hasText: "Imagen" }).first().click();
  await examen(page, "eco").getByRole("button", { name: "Anormal" }).click();
  await guardar(page).click();
  await expect(page.locator("#aviso")).toHaveCount(0);
  await expect(page.locator("#regedmsg")).toContainText("guardado en este dispositivo");
  const k = await cierreGuardado(page);
  expect(k.tests).toEqual({ eco: "anormal" });
  expect(errores).toEqual([]);
  await ctx.close();
});

for (const tema of ["claro", "oscuro"]) {
  test(`M49 · base imagen sin examen + Na 200 + sin diagnóstico: un solo panel con 3 puntos · ${tema}`, async ({ browser }) => {
    const { ctx, page, errores } = await pagina(browser, { ...CEL, colorScheme: tema === "oscuro" ? "dark" : "light" });
    await casoCerrar(page, { sexo: "he", motivo: "rep", signos: ["parto"] });
    await page.locator("#regbody button.opt", { hasText: "Distocia" }).first().click();
    await page.locator("#regbody button.opt", { hasText: "Imagen" }).first().click();
    await page.locator("#regbody .reg-pick button", { hasText: "Cambiar" }).click(); // queda sin diagnóstico, con la base marcada
    const na = page.locator("details.reg-labs label", { hasText: "Sodio" }).locator("input");
    await na.fill("200"); await na.blur();
    await expect(na).toHaveClass(/lab-fuera/); // el valor improbable, en rojo en su campo
    await expect(page.locator(".lab-fuera-t")).toBeVisible();
    await guardar(page).click();
    const panel = page.locator("#aviso");
    await expect(panel.locator("h3")).toHaveText("Revise antes de guardar");
    await expect(panel.locator("li")).toHaveCount(3);
    await expect(panel).toContainText("Imagen");
    await expect(panel).toContainText("Sodio");
    await expect(panel).toContainText("No registró el diagnóstico definitivo");
    await expect(page.locator(".lab-fuera-t")).toBeVisible();
    await panel.locator(".av-caja").screenshot({ path: rutaCaptura(`m49_revise_${tema}.png`) });
    await page.screenshot({ path: rutaCaptura(`m49_revise_pantalla_${tema}.png`) });
    // «Volver» no guarda; «Guardar así» guarda sin volver a preguntar
    await panel.getByRole("button", { name: "Volver" }).click();
    await expect(page.locator("#aviso")).toHaveCount(0);
    expect(await cierreGuardado(page)).toBeNull();
    await guardar(page).click();
    await page.locator("#aviso").getByRole("button", { name: "Guardar así" }).click();
    await expect(page.locator("#aviso")).toHaveCount(0);
    await expect(page.locator("#regedmsg")).toContainText("guardado en este dispositivo");
    const k = await cierreGuardado(page);
    expect(k.labs).toEqual({ na: 200 });
    expect(k.dx).toBeNull();
    expect(errores).toEqual([]);
    await ctx.close();
  });
}

test("M49 · «Otro» con texto sale en «Hallazgos específicos» del Excel; hemograma y heces con sus hallazgos", async ({ browser }) => {
  const { ctx, page, errores } = await pagina(browser, { ...CEL, colorScheme: "light" });
  await xlsxLocal(ctx);
  const caso = await casoCerrar(page, { motivo: "res", signos: ["disn", "tos"] });
  await elegirDx(page, "bronconeum", "Bronconeumonía");
  await page.locator("#regbody button.opt", { hasText: "Imagen" }).first().click();
  await examen(page, "rxt").getByRole("button", { name: "Anormal" }).click();
  await hallazgo(page, "rxt", "Otro").click();
  const otro = page.locator(".reg-th .reg-otro");
  await expect(otro).toBeFocused();
  await otro.fill("Fractura de esternón"); await otro.blur();
  // Hemograma y heces: exámenes nuevos, con su lista de hallazgos
  await page.getByRole("button", { name: "+ Agregar examen" }).click();
  await examen(page, "hg").getByRole("button", { name: "Anormal" }).click();
  await hallazgo(page, "hg", "Leucocitosis").click();
  await examen(page, "egh").getByRole("button", { name: "Positivo" }).click();
  await hallazgo(page, "egh", "Giardia").click();
  await guardar(page).click();
  await expect(page.locator("#regedmsg")).toContainText("guardado en este dispositivo");
  const k = await cierreGuardado(page);
  expect(k.tests).toMatchObject({ rxt: "anormal", rxt_hs: ["otro"], rxt_h: "otro", rxt_otro: "Fractura de esternón", hg: "anormal", egh: "pos" });
  const fila = await excelFila(page, caso, k);
  expect(fila["Hallazgos específicos"]).toContain("Otro: Fractura de esternón");
  expect(fila["Hallazgos específicos"]).toMatch(/Leucocitosis/);
  expect(fila["Hallazgos específicos"]).toMatch(/Giardia/);
  expect(fila["Hemograma"]).toBe("Anormal");
  expect(fila["Examen general de heces"]).toBe("Positivo");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M49 · solo se bloquea sin datos o con diagnóstico sin base; un cierre viejo con «No determinado» se lee igual", async ({ browser }) => {
  const { ctx, page, errores } = await pagina(browser, { ...CEL, colorScheme: "light" });
  const caso = await casoCerrar(page, { sexo: "he", motivo: "rep", signos: ["parto"] });
  await guardar(page).click();
  await expect(page.locator("#regedmsg")).toContainText("Registre el diagnóstico definitivo");
  await page.locator("#regbody button.opt", { hasText: "Distocia" }).first().click();
  await guardar(page).click();
  await expect(page.locator("#regedmsg")).toContainText("Indique la base de la confirmación");
  await expect(page.locator("#aviso")).toHaveCount(0);
  // Cierre guardado antes de M49: el hallazgo «No determinado» se muestra y se exporta igual
  const r = await page.evaluate((id) => {
    REG.cierres = new Map([[id, { dx: { c: "GEN-REP-341", n: "Distocia" }, conf: "img", tests: { eco: "anormal", eco_h: "nd" } }]]); regAbrir(id);
    return { txt: labtHTexto(REG.ed.tests), ficha: document.querySelector(".reg-test[data-x=eco] + .reg-th").textContent };
  }, caso.id);
  expect(r.txt).toBe("Ecografía abdominal: No determinado");
  expect(r.ficha).toContain("Registrado antes: No determinado");
  expect(errores).toEqual([]);
  await ctx.close();
});

test("M49 · consulta: eco con fetos bradicárdicos y motivo parto deja distocia primero con alerta roja (perra y gata)", async ({ browser }) => {
  const { ctx, page, errores } = await pagina(browser, { ...CEL, colorScheme: "light" });
  for (const esp of ["c", "f"]) {
    await llenar(page, { ...COMPLETO, esp, peso: esp === "f" ? "4" : "18", sexo: "he", conc: "alerta" });
    const r = await page.evaluate(() => {
      ST.avisoMot = true; setMotivo("rep"); [...ST.signs].forEach((s) => toggleSign(s)); toggleSign("parto"); answer("eco", "fbrad"); renderAll();
      const al = (ST._al || []).find((a) => a[1] === "Bradicardia fetal");
      return { top: scoreDx()[0].d.id, al, visible: !!document.querySelector("#alerts .alert.r") && document.getElementById("alerts").textContent.includes("Bradicardia fetal") };
    });
    expect(r.top).toBe("distocia");
    expect(r.al[0]).toBe("r");
    expect(r.al[2]).toMatch(esp === "f" ? /gata/i : /perra/i);
    expect(r.visible).toBe(true);
    await page.screenshot({ path: rutaCaptura(`m49_consulta_${esp}.png`) });
    await page.evaluate(() => resetAll());
  }
  // T-FAST con consolidación sube la neumonía 20
  const n = await page.evaluate(() => {
    const p = () => (scoreDx().find((x) => x.d.id === "neumonia") || { sc: 0 }).sc;
    setEsp("c"); ST.avisoMot = true; setMotivo("res"); toggleSign("disn"); toggleSign("tos"); renderAll(); const a = p(); answer("tfast", "consol"); renderAll(); return p() - a;
  });
  expect(n).toBe(20);
  expect(errores).toEqual([]);
  await ctx.close();
});
