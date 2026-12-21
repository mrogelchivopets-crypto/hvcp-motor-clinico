# Genera el tablero del Motor Clínico HVCP como una página HTML autocontenida (sin recursos externos).
# Uso: python -I generar_tablero_html.py <casos.json> <propuestas.json> <salida.html>
# Los datos de cada caso van dentro de la página y un script propio recalcula todas las secciones según el rango de
# fechas que elija el usuario (un día, un rango o atajos). Funciona sin conexión; sin datos del propietario ni notas clínicas.
import json, sys, html, datetime as D

casos_p, _props_p, salida = sys.argv[1:4]  # el 2.º argumento (propuestas) ya no se usa: se conserva por compatibilidad con la exportación
cj = json.load(open(casos_p, encoding='utf-8'))
casos = cj['rows']
meta = {m['label']: m['value'] for m in cj.get('meta', []) if m.get('type') != 'code'}
corte = meta.get('Corte del registro (hora de El Salvador)', '—')
e = lambda s: html.escape('' if s is None else str(s))

# Datos por caso que necesita la página (solo lo necesario para los indicadores)
CAMPOS = ['id', 'fecha', 'dia', 'turno', 'dispositivo', 'especie', 'version', 'min_soap', 'min_cierre', 'min_total', 'medico', 'cerrado', 'cerrado_por_tiempo',
          'estado', 'conciencia', 'critico', 'critico_completo', 'rcp', 'rcp_dx_codigo', 'horas', 'confirmacion', 'confirmacion2',
          'objetiva', 'dx_codigo', 'dx_nombre', 'evaluable', 'dx_en_motor', 'dx_medico', 'sistema', 'rango_motor', 'top1', 'top3',
          'primero_motor', 'insuficiente', 'hemo_marcado', 'hemo_analizado', 'hemo_discordante', 'omis', 'examenes']
datos = {'casos': [{k: c.get(k) for k in CAMPOS} for c in casos], 'medicos': cj.get('medicos', []), 'corte': corte, 'examenes_cat': cj.get('examenes_cat', {})}
datos_js = json.dumps(datos, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
generado = D.datetime.now(D.timezone(D.timedelta(hours=-6))).strftime('%Y-%m-%d %H:%M')

SCRIPT = r'''
const DATOS = JSON.parse(document.getElementById("datos").textContent);
const C = DATOS.casos, VENCE_H = 30;
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pctv = (k, n) => (n ? Math.round(1000 * k / n) / 10 : null);
const pct = (v) => (v == null ? "—" : v.toFixed(1).replace(".", ",") + " %");
const pk = (k, n) => (n ? `${k} (${pct(pctv(k, n))})` : "—");
function wilson(k, n) { if (!n) return [null, null]; const z = 1.96, q = k / n, den = 1 + z * z / n, c = (q + z * z / (2 * n)) / den, h = z * Math.sqrt(q * (1 - q) / n + z * z / (4 * n * n)) / den; return [Math.round(1000 * (c - h)) / 10, Math.round(1000 * (c + h)) / 10]; }
const fdia = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}`;
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const CONF = { lab: "laboratorio", img: "imagen", histo: "histopatología", qx: "cirugía", clin: "clínica", resp: "respuesta al tratamiento" };
const confTxt = (c) => (CONF[c.confirmacion] || c.confirmacion || "sin indicar") + (c.confirmacion2 ? " + " + (CONF[c.confirmacion2] || c.confirmacion2) : "");
const dias = [...new Set(C.map((c) => c.dia))].sort(), MIN = dias[0] || "", MAX = (DATOS.corte || "").slice(0, 10) || dias[dias.length - 1] || "";
const addDias = (d, n) => { const x = new Date(d + "T12:00:00"); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };

// Tiempos: cuantil con interpolación y formato «12 min», «3 h 20 min», «1 d 4 h»
function cuantil(L, q) { const v = L.filter((x) => x != null).sort((a, b) => a - b); if (!v.length) return null; const i = (v.length - 1) * q, b = Math.floor(i); return v[b] + (v[Math.min(b + 1, v.length - 1)] - v[b]) * (i - b); }
function dur(m) { if (m == null) return "—"; m = Math.round(m); if (m < 60) return m + " min"; if (m < 1440) { const h = Math.floor(m / 60), r = m % 60; return h + " h" + (r ? " " + r + " min" : ""); } const d = Math.floor(m / 1440), h = Math.round((m % 1440) / 60); return d + " d" + (h ? " " + h + " h" : ""); }
const TRAMOS_SOAP = [[5, "Menos de 5 min"], [10, "5 a 10 min"], [15, "10 a 15 min"], [30, "15 a 30 min"], [60, "30 a 60 min"], [Infinity, "Más de 1 h"]];
const TRAMOS_CIERRE = [[30, "Menos de 30 min"], [60, "30 min a 1 h"], [240, "1 a 4 h"], [720, "4 a 12 h"], [1440, "12 a 24 h"], [Infinity, "Más de 24 h"]];
function tramos(L, T) { const n = L.length, o = T.map(([, t]) => [t, 0]); L.forEach((v) => { o[T.findIndex(([lim]) => v < lim)][1]++; }); return o.map(([t, k]) => [t, k, `${t}: ${k} de ${n} casos (${pct(pctv(k, n))})`]); }
const limpio = (s) => s.replace(/^¿(.*?)\?\s*→\s*«(.*)»$/, "$1: $2").replace(/\s*→\s*«(.*)»$/, ": $1");
// Cada título de columna lleva una flecha (⇅) para ordenar la tabla por esa columna (ver ordenarTabla).
// Fila: arreglo de valores o {v, cls, fijo}; fijo = "arriba" | "abajo" (no se mueven) | "grupo" (se ordenan aparte, al final).
// Un valor puede ser {t, k}: t se muestra y k se usa para ordenar (p. ej. la fecha completa).
function tabla(cab, filas, num = []) {
  const th = cab.map((h, i) => `<th class="${num.includes(i) ? "n" : ""}" aria-sort="none"><button type="button" class="ocol" data-c="${i}" title="Ordenar por «${esc(h)}»">${esc(h)}<span class="fl" aria-hidden="true">⇅</span></button></th>`).join("");
  const celda = (v, i) => { const o = v != null && typeof v === "object"; return `<td class="${num.includes(i) ? "n" : ""}"${o ? ` data-k="${esc(v.k)}"` : ""}>${esc(o ? v.t : v)}</td>`; };
  const tb = filas.length ? filas.map((f, j) => `<tr data-i="${j}"` + (f.cls ? ` class="${f.cls}"` : "") + ((f.fijo || (f.cls === "tot" && "abajo")) ? ` data-fijo="${f.fijo || "abajo"}"` : "") + ">" + (f.v || f).map(celda).join("") + "</tr>").join("")
    : `<tr><td colspan="${cab.length}">Ninguno en este rango.</td></tr>`;
  return `<div class="tw"><table><thead><tr>${th}</tr></thead><tbody>${tb}</tbody></table></div>`;
}
function hbar(filas, fmt, color = "var(--c1)", W = 560) {
  if (!filas.length) return '<p class="note">Sin datos en este rango.</p>';
  const lw = Math.min(Math.max(40, ...filas.map((r) => 7 * String(r[0]).length)) + 10, W * 0.45), bh = 20, gap = 8, H = filas.length * (bh + gap);
  const mx = Math.max(1, ...filas.map((r) => r[1])), sc = (W - lw - 80) / mx;
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img">` + filas.map(([lab, v, tip], i) => { const y = i * (bh + gap), w = Math.max(1, v * sc);
    return `<g><title>${esc(tip)}</title><text class="lab" x="${lw - 8}" y="${y + bh / 2}" dy="0.35em" text-anchor="end">${esc(lab)}</text><rect x="${lw}" y="${y}" width="${w.toFixed(1)}" height="${bh}" rx="3" fill="${color}"/><text x="${(lw + w + 6).toFixed(1)}" y="${y + bh / 2}" dy="0.35em">${esc(fmt(v))}</text></g>`; }).join("") + "</svg>";
}
// Agrupa por día; por semana (lunes) si el rango pasa de 45 días; por mes si pasa de 180. Siempre en orden cronológico.
function cubetas(desde, hasta) {
  const n = Math.round((new Date(hasta + "T12:00:00") - new Date(desde + "T12:00:00")) / 864e5) + 1;
  const modo = n > 180 ? "mes" : n > 45 ? "semana" : "dia", clave = (d) => {
    if (modo === "dia") return d; if (modo === "mes") return d.slice(0, 7);
    const x = new Date(d + "T12:00:00"); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x.toISOString().slice(0, 10); };
  const lista = []; for (let d = desde; d <= hasta; d = addDias(d, 1)) { const k = clave(d); if (lista[lista.length - 1] !== k) lista.push(k); }
  const etq = (k) => (modo === "mes" ? `${MESES[+k.slice(5, 7) - 1]} ${k.slice(0, 4)}` : modo === "semana" ? `sem. ${k.slice(8, 10)}/${k.slice(5, 7)}` : `${k.slice(8, 10)}/${k.slice(5, 7)}`);
  return { modo, lista, clave, etq };
}
function columnas(cub, series, valores, W = 900, H = 260) {
  // Columnas apiladas: series [[clave, etiqueta, color]]; valores Map(cubeta -> {clave: n}).
  // Segmentos separados por una línea del color de fondo, número dentro si cabe y total arriba de cada columna.
  const m = { t: 22, r: 8, b: 30, l: 34 }, n = cub.lista.length, paso_x = (W - m.l - m.r) / Math.max(1, n);
  const tot = (k) => series.reduce((a, s) => a + ((valores.get(k) || {})[s[0]] || 0), 0), mx = Math.max(1, ...cub.lista.map(tot));
  const paso = mx > 40 ? 10 : mx > 15 ? 5 : mx > 6 ? 2 : 1, tope = Math.ceil(mx / paso) * paso, ys = (v) => m.t + (H - m.t - m.b) * (1 - v / tope);
  const w = Math.min(56, Math.max(4, paso_x * 0.62)), r = Math.min(4, w / 4);
  let o = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img">`;
  for (let v = 0; v <= tope; v += paso) o += `<line class="grid" x1="${m.l}" x2="${W - m.r}" y1="${ys(v)}" y2="${ys(v)}"/><text x="${m.l - 6}" y="${ys(v)}" dy="0.35em" text-anchor="end">${v}</text>`;
  const cada = Math.max(1, Math.ceil(n / 16));
  cub.lista.forEach((k, i) => { const cx = m.l + (i + 0.5) * paso_x, x = cx - w / 2, vals = valores.get(k) || {}, T = tot(k); let base = 0;
    const tip = cub.etq(k) + " · total " + T + "\n" + series.filter((s) => vals[s[0]]).map((s) => `${s[1]}: ${vals[s[0]]} (${pct(pctv(vals[s[0]], T))})`).join("\n");
    o += `<g class="col"><title>${esc(tip)}</title><rect x="${(cx - paso_x / 2).toFixed(1)}" y="${m.t}" width="${paso_x.toFixed(1)}" height="${H - m.t - m.b}" fill="transparent"/>`;
    const vis = series.filter(([cl]) => vals[cl]), ult = vis.length - 1;
    vis.forEach(([cl, , col], j) => { const v = vals[cl], y0 = ys(base), y1 = ys(base + v), h = y0 - y1; base += v;
      const path = j === ult ? `M${x},${y0}V${y1 + r}Q${x},${y1} ${x + r},${y1}H${x + w - r}Q${x + w},${y1} ${x + w},${y1 + r}V${y0}Z` : `M${x},${y0}V${y1}H${x + w}V${y0}Z`;
      o += `<path d="${path}" fill="${col}" stroke="var(--bg)" stroke-width="1.5"/>`;
      if (h >= 15 && w >= 18) o += `<text class="inv" x="${cx.toFixed(1)}" y="${((y0 + y1) / 2).toFixed(1)}" dy="0.35em" text-anchor="middle">${v}</text>`; });
    if (T) o += `<text class="tot" x="${cx.toFixed(1)}" y="${(ys(T) - 7).toFixed(1)}" text-anchor="middle">${T}</text>`;
    o += "</g>"; if (i % cada === 0) o += `<text x="${cx.toFixed(1)}" y="${H - 10}" text-anchor="middle">${esc(cub.etq(k))}</text>`; });
  return o + "</svg>";
}
// Ancho real del contenedor: en el celular las columnas no se encogen hasta volverse ilegibles
const ancho = (s) => Math.max(300, Math.min(1048, Math.round($(s).clientWidth || 900)));
function barra100(segs, total, W = 760) {
  if (!total) return '<p class="note">Sin diagnósticos del médico en este rango.</p>';
  let o = `<svg viewBox="0 0 ${W} 34" width="100%" role="img">`, acc = 0;
  segs.forEach(([etq, v, col]) => { if (!v) return; const x0 = acc * W / total; acc += v; const x1 = acc * W / total;
    o += `<g><title>${esc(etq)}: ${v} de ${total} (${pct(pctv(v, total))})</title><rect x="${x0.toFixed(1)}" y="2" width="${Math.max(1, x1 - x0 - 1).toFixed(1)}" height="30" fill="${col}"/>`;
    if (x1 - x0 > 24) o += `<text class="inv" x="${((x0 + x1) / 2).toFixed(1)}" y="17" dy="0.35em" text-anchor="middle">${v}</text>`; o += "</g>"; });
  return o + "</svg>";
}
// Orden por columna: 1.er toque, de mayor a menor (números) o A–Z (texto); 2.º, al revés; 3.º, vuelve al orden original.
// Se recuerda por tabla en este navegador (tablero_orden_cols). Las celdas vacías («—») van siempre al final.
let ORDC = {};
try { ORDC = JSON.parse(localStorage.getItem("tablero_orden_cols") || "{}") || {}; } catch (e) { ORDC = {}; }
const claveTabla = (t) => { const c = t.closest("[id]"), a = t.closest(".area"); return (c ? c.id : "") + (a ? ":" + a.querySelector("h3").firstChild.textContent.trim() : ""); };
function claveCelda(td) {
  const s = (td.dataset.k != null ? td.dataset.k : td.textContent).trim(); if (!s || s === "—") return null;
  // Fechas: «2026-12-15 10:50» y «28/11/2026» se ordenan como números (primer toque: la más reciente)
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?$/); if (m) return +(m[1] + m[2] + m[3] + (m[4] || "00") + (m[5] || "00"));
  m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/); if (m) return +(m[3] + m[2] + m[1] + "0000");
  m = s.match(/^(?:(\d+) d)?\s*(?:(\d+) h)?\s*(?:(\d+) min)?$/); if (m && (m[1] || m[2] || m[3])) return (+m[1] || 0) * 1440 + (+m[2] || 0) * 60 + (+m[3] || 0);
  m = s.match(/^(-?\d+(?:,\d+)?)(?:\s*%|\.º)?(?:\s*[(–].*)?$/); if (m) return +m[1].replace(",", ".");
  return s;
}
const filasDatos = (t) => [...t.tBodies[0].rows].filter((r) => r.dataset.i != null);
function esNumerica(t, c) { const v = filasDatos(t).map((r) => r.cells[c] ? claveCelda(r.cells[c]) : null).filter((x) => x != null), n = v.filter((x) => typeof x === "number").length; return n > 0 && n >= v.length - n; }
function ordenarTabla(t) {
  const k = claveTabla(t), F = filasDatos(t), nc = t.tHead.rows[0].cells.length; let st = ORDC[k]; if (st && !(st[0] < nc)) st = null;
  [...t.tHead.rows[0].cells].forEach((th, i) => { const on = !!st && st[0] === i; th.classList.toggle("on", on); th.setAttribute("aria-sort", on ? (st[1] === "asc" ? "ascending" : "descending") : "none"); th.querySelector(".fl").textContent = on ? (st[1] === "asc" ? "▲" : "▼") : "⇅"; });
  if (!F.length) return;
  const orig = (a, b) => a.dataset.i - b.dataset.i, G = { arriba: 0, "": 1, grupo: 2, abajo: 3 }, g = (r) => r.dataset.fijo || "";
  let cmp = orig;
  if (st) { const c = st[0], num = esNumerica(t, c), sg = st[1] === "asc" ? 1 : -1, K = new Map(F.map((r) => { const v = r.cells[c] ? claveCelda(r.cells[c]) : null; return [r, v == null ? null : num ? (typeof v === "number" ? v : null) : String(v)]; }));
    cmp = (a, b) => { const x = K.get(a), y = K.get(b); if (x == null || y == null) return (x == null) - (y == null) || orig(a, b); return (num ? x - y : x.localeCompare(y, "es", { sensitivity: "base", numeric: true })) * sg || orig(a, b); }; }
  F.sort((a, b) => G[g(a)] - G[g(b)] || (g(a) === "arriba" || g(a) === "abajo" ? orig(a, b) : cmp(a, b))).forEach((r) => t.tBodies[0].appendChild(r));
}
document.addEventListener("click", (ev) => {
  const b = ev.target.closest(".ocol"); if (!b) return;
  const t = b.closest("table"), k = claveTabla(t), c = +b.dataset.c, st = ORDC[k], p1 = esNumerica(t, c) ? "desc" : "asc", p2 = p1 === "desc" ? "asc" : "desc";
  if (!st || st[0] !== c) ORDC[k] = [c, p1]; else if (st[1] === p1) ORDC[k] = [c, p2]; else delete ORDC[k];
  try { localStorage.setItem("tablero_orden_cols", JSON.stringify(ORDC)); } catch (e) { /* sin almacenamiento: solo esta vista */ }
  ordenarTabla(t);
});
const leyenda = (segs) => `<div class="legend">${segs.map((s) => `<span><i style="background:${s[2]}"></i>${esc(s[1])}</span>`).join("")}</div>`;

function render() {
  const desde = $("#desde").value || MIN, hasta = $("#hasta").value || MAX;
  const S = C.filter((c) => c.dia >= desde && c.dia <= hasta), n = S.length;
  // Solo se marca el atajo que se pulsó (si dos atajos dan el mismo rango, p. ej. «30 días» y «Todo», no se marcan ambos)
  document.querySelectorAll(".rapido").forEach((b) => b.classList.toggle("on", b.textContent === ATAJO));
  const txtR = desde === hasta ? `el ${fdia(desde)}` : `del ${fdia(desde)} al ${fdia(hasta)}`;
  $("#rango").textContent = `${ATAJO ? ATAJO + " · " : ""}Viendo ${txtR} · ${n} casos`;
  // Cada sección muestra el rango que está usando: todos los valores corresponden a las fechas elegidas
  document.querySelectorAll("main section > h2").forEach((h) => { let s = h.querySelector(".rng"); if (!s) { s = document.createElement("span"); s.className = "rng"; h.appendChild(s); } s.textContent = desde === hasta ? fdia(desde).slice(0, 5) : `${fdia(desde).slice(0, 5)} – ${fdia(hasta).slice(0, 5)}`; });
  // Indicadores
  const cerr = S.filter((c) => c.cerrado).length, venc = S.filter((c) => c.cerrado_por_tiempo).length, pend = n - cerr - venc;
  const ev = S.filter((c) => c.evaluable), obj = ev.filter((c) => c.objetiva), t3o = obj.filter((c) => c.top3).length, ic3o = wilson(t3o, obj.length);
  const MD = S.filter((c) => c.dx_medico);
  const cat = (c) => (!c.dx_codigo || !c.dx_en_motor ? "fuera" : c.rango_motor == null ? "nop" : c.rango_motor === 1 ? "p1" : c.rango_motor <= 3 ? "p23" : "p4");
  const cuenta = (L) => L.reduce((o, c) => (o[cat(c)] = (o[cat(c)] || 0) + 1, o), {});
  const cm = cuenta(MD);
  $("#tiles").innerHTML = [["Casos", n, desde === hasta ? "en el día" : "en el rango"], ["Casos cerrados", pct(pctv(cerr, n)), `${cerr} de ${n}`], ["Pendientes", pend, "menos de 30 h sin cierre"],
    ["Cerrados por tiempo", venc, "más de 30 h sin cierre"], ["Diagnóstico del médico en el top-3", pct(pctv((cm.p1 || 0) + (cm.p23 || 0), MD.length)), `${(cm.p1 || 0) + (cm.p23 || 0)} de ${MD.length} diagnósticos`],
    ["Acierto top-3 (objetiva)", pct(pctv(t3o, obj.length)), obj.length ? `IC 95 % ${pct(ic3o[0])}–${pct(ic3o[1])} · n = ${obj.length}` : "sin casos"]]
    .map(([a, b, c]) => `<div class="tile"><span class="lbl">${esc(a)}</span><span class="val">${esc(b)}</span><span class="win">${esc(c)}</span></div>`).join("");
  // Exámenes recomendados por el motor en la nota SOAP («Exámenes por realizar»)
  const XC = DATOS.examenes_cat || {}, conX = S.filter((c) => c.examenes), conRec = conX.filter((c) => c.examenes.length), totX = conX.reduce((a, c) => a + c.examenes.length, 0), inmX = conX.reduce((a, c) => a + c.examenes.filter((x) => x[1]).length, 0);
  $("#x-tiles").innerHTML = conX.length ? [["Notas SOAP con exámenes recomendados", pct(pctv(conRec.length, conX.length)), `${conRec.length} de ${conX.length} notas`], ["Exámenes recomendados", totX, `${inmX} como inmediatos`], ["Promedio por caso", conRec.length ? (Math.round(10 * totX / conRec.length) / 10).toString().replace(".", ",") : "—", "en las notas con exámenes"]]
    .map(([a, b, c]) => `<div class="tile"><span class="lbl">${esc(a)}</span><span class="val">${esc(b)}</span><span class="win">${esc(c)}</span></div>`).join("") : "";
  // Por área: Laboratorio, Imagen (radiografía y ecografía), Pruebas rápidas, Procedimientos y Monitoreo
  const AREA = { "Laboratorio": "Laboratorio", "Radiografía": "Imagen", "Ecografía": "Imagen", "Prueba rápida": "Pruebas rápidas", "Procedimiento": "Procedimientos", "Monitoreo": "Monitoreo" };
  const AREAS = ["Laboratorio", "Imagen", "Pruebas rápidas", "Procedimientos", "Monitoreo"];
  const area = (id) => AREA[(XC[id] || {}).g] || "Laboratorio";
  const porA = {}, porX = {}; conX.forEach((c) => { const as = new Set(); c.examenes.forEach(([id, u]) => { const r = porX[id] || (porX[id] = { n: 0, u: 0 }); r.n++; r.u += u; as.add(area(id)); }); as.forEach((a) => porA[a] = (porA[a] || 0) + 1); });
  $("#g-x").innerHTML = conX.length ? hbar(AREAS.filter((a) => porA[a]).sort((a, b) => porA[b] - porA[a]).map((a) => [a, porA[a], `${a}: recomendado en ${porA[a]} de ${conX.length} casos (${pct(pctv(porA[a], conX.length))})`]), (v) => `${v} caso${v === 1 ? "" : "s"}`, "var(--c3)", ancho("#g-x")) : '<p class="note">Sin casos en este rango.</p>';
  const pl = (k, s, p) => `${k} ${k === 1 ? s : p}`, totA = (a) => Object.entries(porX).filter(([id]) => area(id) === a).reduce((s, [, r]) => s + r.n, 0);
  $("#t-x").innerHTML = [...AREAS].sort((a, b) => totA(b) - totA(a)).map((a) => { const L = Object.entries(porX).filter(([id]) => area(id) === a).sort((p, q) => q[1].n - p[1].n || q[1].u - p[1].u); if (!L.length) return "";
    const tot = L.reduce((s, [, r]) => s + r.n, 0), inm = L.reduce((s, [, r]) => s + r.u, 0), img = a === "Imagen";
    return `<div class="area"><h3>${esc(a)} <span class="rng">${pl(tot, "examen", "exámenes")} en ${pl(porA[a] || 0, "caso", "casos")} · ${pl(inm, "inmediato", "inmediatos")}</span></h3>` +
      tabla(["Examen", ...(img ? ["Tipo"] : []), "Casos en que se recomendó", "% de los casos", "Como inmediato"], L.map(([id, r]) => [(XC[id] || {}).n || id, ...(img ? [(XC[id] || {}).g || ""] : []), r.n, pct(pctv(r.n, conX.length)), r.u]), img ? [2, 3, 4] : [1, 2, 3]) + "</div>"; }).join("") || '<p class="note">Sin exámenes en este rango.</p>';
  // Tiempos de la atención
  const tS = S.map((c) => c.min_soap).filter((v) => v != null), tC = S.map((c) => c.min_cierre).filter((v) => v != null), tT = S.map((c) => c.min_total).filter((v) => v != null);
  const ficha = (tit, L, sub) => `<div class="tile"><span class="lbl">${esc(tit)}</span><span class="val">${esc(dur(cuantil(L, 0.5)))}</span><span class="win">${L.length ? `mediana · la mitad de los casos entre ${esc(dur(cuantil(L, 0.25)))} y ${esc(dur(cuantil(L, 0.75)))} · n = ${L.length}` : "sin casos"}</span><span class="win">${esc(sub)}</span></div>`;
  $("#tiempos").innerHTML = ficha("Llenado del motor hasta la nota SOAP", tS, "Del primer dato del paciente a la nota SOAP.") + ficha("De la nota SOAP al cierre del caso", tC, "Casos cerrados por el médico.") + ficha("Del inicio del llenado al cierre", tT, "Llenado + espera hasta el cierre.");
  $("#g-t-soap").innerHTML = hbar(tramos(tS, TRAMOS_SOAP), String, "var(--c3)");
  $("#g-t-cierre").innerHTML = hbar(tramos(tC, TRAMOS_CIERRE), String, "var(--c1)");
  // Casos por día / semana / mes
  const cub = cubetas(desde, hasta), porDia = new Map();
  S.forEach((c) => { const k = cub.clave(c.dia), o = porDia.get(k) || {}; o[c.cerrado ? "c" : "a"] = (o[c.cerrado ? "c" : "a"] || 0) + 1; porDia.set(k, o); });
  $("#t-dia").textContent = cub.modo === "dia" ? "Casos por día" : cub.modo === "semana" ? "Casos por semana" : "Casos por mes";
  $("#g-dia").innerHTML = columnas(cub, [["c", "Cerrados", "var(--c1)"], ["a", "Abiertos", "var(--c2)"]], porDia, ancho("#g-dia"));
  // Gráfica nueva: dónde quedó el diagnóstico que indicó el médico
  const SEG = [["p1", "1.er lugar", "var(--c1)"], ["p23", "2.º o 3.er lugar", "var(--c3)"], ["p4", "4.º lugar o más abajo", "var(--c2)"], ["nop", "El motor no lo propuso (está en su catálogo)", "var(--gray)"], ["fuera", "No está en el catálogo del motor", "var(--bad)"]];
  $("#l-medico").innerHTML = leyenda(SEG);
  $("#g-medico").innerHTML = barra100(SEG.map(([k, t, col]) => [t, cm[k] || 0, col]), MD.length);
  const porDiaMd = new Map(); MD.forEach((c) => { const k = cub.clave(c.dia), o = porDiaMd.get(k) || {}; o[cat(c)] = (o[cat(c)] || 0) + 1; porDiaMd.set(k, o); });
  $("#l-medico-dia").innerHTML = leyenda(SEG); $("#t-medico-dia").textContent = "¿Dónde quedó el diagnóstico del médico? · por " + (cub.modo === "dia" ? "día" : cub.modo);
  $("#g-medico-dia").innerHTML = MD.length ? columnas(cub, SEG, porDiaMd, ancho("#g-medico-dia")) : '<p class="note">Sin diagnósticos del médico en este rango.</p>';
  $("#t-medico").innerHTML = tabla(["Dónde quedó el diagnóstico del médico", "Diagnósticos", "%"],
    [...SEG.map(([k, t]) => [t, cm[k] || 0, pct(pctv(cm[k] || 0, MD.length))]), { v: ["Total de diagnósticos que indicaron los médicos", MD.length, MD.length ? "100,0 %" : "—"], cls: "tot" }], [1, 2]);
  $("#f-medico").textContent = MD.length ? `De ${MD.length} diagnósticos definitivos que registraron los médicos en este rango, el motor puso ${cm.p1 || 0} en 1.er lugar (${pct(pctv(cm.p1 || 0, MD.length))}) y ${(cm.p1 || 0) + (cm.p23 || 0)} entre sus 3 primeras opciones (${pct(pctv((cm.p1 || 0) + (cm.p23 || 0), MD.length))}). Cuenta todos los diagnósticos registrados, codificados o escritos a mano, estén o no en el catálogo del motor; no cuenta los pacientes sin signos vitales (RCP).` : "";
  // Acierto (evaluables) con intervalo de confianza
  const fila = (nom, L) => { const a1 = L.filter((c) => c.top1).length, a3 = L.filter((c) => c.top3).length, w1 = wilson(a1, L.length), w3 = wilson(a3, L.length);
    return [nom, L.length, pk(a1, L.length), L.length ? `${pct(w1[0])}–${pct(w1[1])}` : "—", pk(a3, L.length), L.length ? `${pct(w3[0])}–${pct(w3[1])}` : "—"]; };
  $("#t-acierto").innerHTML = tabla(["Casos evaluables", "n", "1.er lugar", "IC 95 %", "Top-3", "IC 95 %"], [fila("Todos", ev), fila("Confirmación objetiva", obj), fila("Sin confirmación objetiva", ev.filter((c) => !c.objetiva))], [1, 2, 3, 4, 5]);
  // Casos en que el motor no acertó
  const ver = (() => { const m = {}; S.forEach((c) => m[c.version] = (m[c.version] || 0) + 1); return Object.entries(m).sort((a, b) => b[1] - a[1])[0]?.[0]; })();
  const des = ev.filter((c) => !c.top3).sort((a, b) => (a.fecha < b.fecha ? 1 : -1)).map((c) => { const m = [];
    if (!c.dx_en_motor) m.push("El diagnóstico no está en el catálogo del motor, así que no podía proponerlo."); else if (c.rango_motor == null) m.push("El motor tiene este diagnóstico, pero no lo incluyó en su lista para este caso."); else m.push(`El motor lo tiene y lo puso en el puesto ${c.rango_motor}, fuera de los tres primeros.`);
    if (c.omis) { const u = [...c.omis.datos].sort((p, q) => p.pos - q.pos).slice(0, 3); if (u.length) m.push("No se registró: " + u.map((x) => `${limpio(x.dato)} (con ese dato quedaba ${x.pos}.º)`).join("; ") + "."); else if (c.dx_en_motor) m.push("Ningún dato no registrado de sus reglas lo subía: hay que revisar el motor."); }
    if (!c.objetiva) m.push("El diagnóstico definitivo no tiene confirmación objetiva."); if (c.version !== ver) m.push(`Se registró con la versión ${c.version} del motor.`);
    return [c.id, { t: c.fecha.slice(8, 10) + "/" + c.fecha.slice(5, 7) + " " + c.fecha.slice(11), k: c.fecha }, c.dx_nombre, confTxt(c), !c.dx_en_motor ? "No está en el motor" : c.rango_motor ? c.rango_motor + ".º" : "No apareció", c.primero_motor, m.join(" ")]; });
  $("#t-des").innerHTML = tabla(["Caso", "Fecha", "Diagnóstico definitivo", "Conf.", "Puesto en el motor", "Primer diagnóstico del motor", "Por qué no acertó"], des);
  // Acierto por sistema y por diagnóstico (de mayor a menor)
  const agrupar = (clave, nom) => { const g = new Map(); ev.forEach((c) => { const k = c[clave] || "—", r = g.get(k) || { n: nom(c), en: c.dx_en_motor, k: 0, o: 0, t1: 0, t3: 0 }; r.k++; r.o += c.objetiva; r.t1 += !!c.top1; r.t3 += !!c.top3; g.set(k, r); }); return [...g.values()].sort((a, b) => b.k - a.k || b.t3 - a.t3 || String(a.n).localeCompare(String(b.n), "es")); };
  $("#t-sis").innerHTML = tabla(["Sistema", "n", "Top-1", "Top-3", "Objetivos"], agrupar("sistema", (c) => c.sistema || "—").map((r) => [r.n, r.k, r.t1, r.t3, r.o]), [1, 2, 3, 4]);
  $("#t-dx").innerHTML = tabla(["Diagnóstico", "n", "Obj.", "Top-1", "Top-3"], agrupar("dx_codigo", (c) => c.dx_nombre).map((r) => [r.n + (r.en ? "" : " (fuera del motor)"), r.k, r.o, r.t1, r.t3]), [1, 2, 3, 4]);
  $("#t-fuera").innerHTML = tabla(["Caso", "Código", "Diagnóstico", "Confirmación"], ev.filter((c) => !c.dx_en_motor).map((c) => [c.id, c.dx_codigo, c.dx_nombre, confTxt(c)]));
  // Por médico: todos los perfiles, de mayor a menor; dispositivos sin perfil al final
  const pm = new Map(), perf = new Map((DATOS.medicos || []).map((m) => [m.nombre, m]));
  S.forEach((c) => { const k = c.medico || `Sin perfil · disp. ${c.dispositivo}`, r = pm.get(k) || [0, 0, 0, 0, 0, [], []]; r[0]++; if (c.min_soap != null) r[5].push(c.min_soap); if (c.min_cierre != null) r[6].push(c.min_cierre); r[1] += c.estado === "Pendiente"; r[2] += c.cerrado; r[3] += !!c.cerrado_por_tiempo; r[4] += !!c.hemo_discordante; pm.set(k, r); });
  perf.forEach((m, k) => { if (!pm.has(k)) pm.set(k, [0, 0, 0, 0, 0, [], []]); });
  const filasMed = [...pm.entries()].sort((a, b) => (a[0].startsWith("Sin perfil") - b[0].startsWith("Sin perfil")) || b[1][0] - a[1][0] || b[1][2] - a[1][2] || a[0].localeCompare(b[0], "es"))
    .map(([k, v]) => { const m = perf.get(k); return { v: [k, m ? (m.activo ? "Activo" : "Inactivo") : "—", m && m.creado ? fdia(m.creado) : "—", v[0], v[1], v[2], v[3], v[0] ? pct(pctv(v[2], v[0])) : "—", dur(cuantil(v[5], 0.5)), dur(cuantil(v[6], 0.5)), v[4]], fijo: k.startsWith("Sin perfil") ? "grupo" : "" }; });
  $("#n-med").textContent = perf.size ? `Todos los perfiles de médico (${perf.size}), también los que no tienen casos en este rango (${[...perf.keys()].filter((k) => !(pm.get(k) || [0])[0]).length}), de mayor a menor número de casos (toque el título de una columna para ordenar de otra forma). Pendientes: menos de 30 h sin cierre. Los casos anteriores a la v8.0 se agrupan por dispositivo al final.` : "Casos por médico (v8.0), de mayor a menor. Los casos anteriores a la v8.0 se agrupan por dispositivo al final.";
  $("#t-med").innerHTML = tabla(["Médico", "Estado", "Perfil creado", "Generados", "Pendientes", "Cerrados", "Cerrados por tiempo", "% cerrado", "Hasta la SOAP (mediana)", "SOAP → cierre (mediana)", "Triaje discordante"], filasMed, [3, 4, 5, 6, 7, 8, 9, 10]);
  // Turnos y campos faltantes (de mayor a menor)
  const tur = ["Diurno", "Nocturno"].map((t) => [t, S.filter((c) => c.turno === t).length]).sort((a, b) => b[1] - a[1]);
  $("#g-turno").innerHTML = hbar(tur.map(([t, v]) => [t, v, `${t}: ${v} casos (${pct(pctv(v, n))})`]), String, "var(--c1)", ancho("#g-turno"));
  // Qué faltó para que el motor pusiera el diagnóstico del médico en 1.er lugar (simulación con el motor actual; sin campos obligatorios)
  const OM = S.filter((c) => c.omis), no1 = OM.filter((c) => c.omis.pos !== 1), uno = no1.filter((c) => c.omis.datos.some((x) => x.pos === 1));
  const varios = no1.filter((c) => !uno.includes(c) && c.omis.con_todo === 1), nada = no1.length - uno.length - varios.length;
  $("#n-omis").textContent = OM.length ? `${OM.length} casos cerrados con un diagnóstico que el motor tiene. Con los datos registrados, el motor actual pone ${OM.length - no1.length} en 1.er lugar (${pct(pctv(OM.length - no1.length, OM.length))}); en los otros ${no1.length}:` : "Sin casos cerrados con un diagnóstico del catálogo en este rango.";
  const SO = [["uno", "Un solo dato que faltó lo ponía 1.º", "var(--c1)"], ["varios", "Necesitaba varios datos que faltaron", "var(--c3)"], ["nada", "Aun con los datos, no llega al 1.º (revisar el motor)", "var(--bad)"]];
  $("#l-omis").innerHTML = no1.length ? leyenda(SO) : "";
  $("#g-omis").innerHTML = no1.length ? barra100([[SO[0][1], uno.length, SO[0][2]], [SO[1][1], varios.length, SO[1][2]], [SO[2][1], nada, SO[2][2]]], no1.length) : "";
  const ag = new Map(); no1.forEach((c) => c.omis.datos.forEach((x) => { const k = limpio(x.dato), r = ag.get(k) || { tipo: x.tipo, n: 0, a1: 0, casos: [] }; r.n++; r.a1 += x.pos === 1; r.casos.push(c.id); ag.set(k, r); }));
  $("#t-omis").innerHTML = tabla(["Dato que faltó registrar", "Tipo", "Casos en que subía el diagnóstico", "Lo ponía 1.º"], [...ag.entries()].sort((a, b) => b[1].n - a[1].n || b[1].a1 - a[1].a1 || a[0].localeCompare(b[0], "es")).slice(0, 20).map(([k, r]) => [k, r.tipo, r.n, r.a1]), [2, 3]);
  $("#t-omis-casos").innerHTML = tabla(["Caso", "Diagnóstico del médico", "Puesto con lo registrado", "Dato que más lo acercaba", "Puesto con ese dato"], no1.sort((a, b) => (a.fecha < b.fecha ? 1 : -1)).map((c) => { const x = [...c.omis.datos].sort((p, q) => p.pos - q.pos)[0];
    return [c.id, c.dx_nombre, c.omis.pos ? c.omis.pos + ".º" : "No apareció", x ? limpio(x.dato) : "Ninguno de los datos que usan sus reglas lo sube", x ? x.pos + ".º" : "—"]; }), [2, 4]);
  // Grupos aparte: RCP, Crítico ER, conciencia y estado hemodinámico (de mayor a menor; «Sin marcar» al final)
  const norcp = S.filter((c) => !c.rcp), rcp = S.filter((c) => c.rcp), crit = norcp.filter((c) => c.critico);
  const grupo = (nom, L) => { const E = L.filter((c) => c.evaluable); return [nom, L.length, E.length, E.length ? pk(E.filter((c) => c.top1).length, E.length) : "—", E.length ? pk(E.filter((c) => c.top3).length, E.length) : "—"]; };
  const ordenar = (L) => L.sort((a, b) => b[1] - a[1] || b[2] - a[2]);
  $("#n-grupos").textContent = `Los casos sin signos vitales (RCP) no cuentan para el acierto: el motor no calcula presuntivos en el paro. RCP: ${rcp.length} casos, ${rcp.filter((c) => c.cerrado).length} cerrados, ${rcp.filter((c) => c.rcp_dx_codigo).length} con diagnóstico definitivo codificado. Crítico ER: ${crit.length} pacientes; ${crit.filter((c) => c.critico_completo).length} completaron el examen físico después.`;
  $("#t-conc").innerHTML = tabla(["Estado de conciencia", "Casos", "Evaluables", "Top-1", "Top-3"], [{ v: grupo("Crítico ER (marcado alguna vez)", crit), fijo: "arriba" }, ...ordenar(["Alerta", "Deprimido u obnubilado", "Estupor", "Coma", "Crítico ER"].map((x) => grupo(x, norcp.filter((c) => c.conciencia === x)))), { v: grupo("Sin marcar (antes de la v8.0)", norcp.filter((c) => !c.conciencia)), fijo: "abajo" }], [1, 2, 3, 4]);
  $("#t-hemo").innerHTML = tabla(["Estado hemodinámico", "Casos", "Evaluables", "Top-1", "Top-3"], [...ordenar(["Estable", "Compensado", "Descompensado"].map((x) => grupo(x, norcp.filter((c) => c.hemo_marcado === x)))), { v: grupo("Sin marcar", norcp.filter((c) => !["Estable", "Compensado", "Descompensado"].includes(c.hemo_marcado))), fijo: "abajo" }], [1, 2, 3, 4]);
  const disc = S.filter((c) => c.hemo_discordante), conH = S.filter((c) => c.hemo_discordante != null);
  $("#n-triaje").textContent = `Estado hemodinámico marcado distinto del analizado por el motor: ${disc.length} de ${conH.length} casos (${pct(pctv(disc.length, conH.length))}).`;
  $("#t-triaje").innerHTML = tabla(["Caso", "Disp.", "Marcado", "Analizado"], disc.map((c) => [c.id, c.dispositivo, c.hemo_marcado, c.hemo_analizado]));
  $("#t-venc").innerHTML = tabla(["Caso", "Registro", "Horas", "Médico o dispositivo", "Especie"], S.filter((c) => c.cerrado_por_tiempo).sort((a, b) => b.horas - a.horas).map((c) => [c.id, c.fecha, c.horas, c.medico || c.dispositivo, c.especie]), [2]);
  // Orden por columna que eligió el usuario (se conserva al cambiar las fechas)
  document.querySelectorAll("main table").forEach(ordenarTabla);
}
let ATAJO = "Todo";
function poner(d, h, atajo) { ATAJO = atajo || null; $("#desde").value = d < MIN ? MIN : d; $("#hasta").value = h > MAX ? MAX : h; render(); }
const ultimo = MAX, rapidos = [["Último día", ultimo, ultimo], ["Ayer", addDias(ultimo, -1), addDias(ultimo, -1)], ["7 días", addDias(ultimo, -6), ultimo], ["30 días", addDias(ultimo, -29), ultimo], ["Este mes", ultimo.slice(0, 8) + "01", ultimo], ["Todo", MIN, MAX]];
$("#rapidos").innerHTML = rapidos.map(([t, d, h]) => `<button type="button" class="rapido" data-d="${d < MIN ? MIN : d}" data-h="${h}">${t}</button>`).join("");
document.querySelectorAll(".rapido").forEach((b) => b.addEventListener("click", () => poner(b.dataset.d, b.dataset.h, b.textContent)));
["#desde", "#hasta"].forEach((s) => { const i = $(s); i.min = MIN; i.max = MAX; i.addEventListener("change", () => { if ($("#desde").value > $("#hasta").value) $(s === "#desde" ? "#hasta" : "#desde").value = i.value; ATAJO = null; render(); }); });
poner(MIN, MAX, "Todo");
let _rz; addEventListener("resize", () => { clearTimeout(_rz); _rz = setTimeout(render, 200); });
'''

page = f'''<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tablero Motor Clínico</title>
<style>
:root{{--bg:#f7f8f7;--fg:#1c2421;--mut:#5c6964;--line:#dce2df;--panel:#fff;--c1:#1f7a68;--c2:#d08a2b;--c3:#5b8fc9;--bad:#b8443a;--muted-bar:#b9c4bf;--grid:#e6ebe8;--ok:#2e8b57;--lb:#9cc7ec;--gray:#b5bdba;color-scheme:light}}
@media (prefers-color-scheme:dark){{:root{{--bg:#131817;--fg:#e4eae7;--mut:#9fadaa;--line:#2b3431;--panel:#1a201e;--c1:#4cc2a8;--c2:#e8a650;--c3:#7fb0e6;--bad:#e2776c;--muted-bar:#4a5753;--grid:#252d2a;--ok:#4cbf7f;--lb:#6fa6d6;--gray:#5d6864;color-scheme:dark}}}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}}
main{{max-width:1080px;margin:0 auto;padding:24px 16px 56px;display:flex;flex-direction:column;gap:32px}}
h1{{font-size:1.6rem;margin:0;text-wrap:balance}} h2{{font-size:1.1rem;margin:0}} h3{{font-size:1rem;margin:0}}
.lead{{margin:8px 0 0;max-width:70ch}} .sub,.note{{color:var(--mut);font-size:.85rem;margin:4px 0 0;max-width:75ch}}
.filtro{{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line);padding:10px 0;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}}
.filtro label{{font-size:.85rem;color:var(--mut);display:flex;gap:6px;align-items:center}}
.filtro input{{font:inherit;padding:5px 8px;border:1px solid var(--line);border-radius:6px;background:var(--panel);color:var(--fg)}}
.rapido{{font:inherit;font-size:.85rem;padding:5px 10px;border:1px solid var(--line);border-radius:14px;background:var(--panel);color:var(--fg);cursor:pointer}}
.rapido.on{{background:var(--c1);border-color:var(--c1);color:#fff}} #rango{{font-weight:600;font-size:.9rem}}
.tiles{{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:12px}}
.tile,.prop{{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:14px 16px;display:flex;flex-direction:column;gap:4px;min-width:0}}
.lbl,.win{{font-size:.8rem;color:var(--mut)}} .val{{font-size:1.9rem;line-height:1.1;font-variant-numeric:tabular-nums}}
section{{display:flex;flex-direction:column;gap:10px;min-width:0}}
.g2{{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:32px}}
svg{{display:block;overflow:visible;max-width:100%}} svg text{{fill:var(--mut);font-size:12px}} svg .lab{{fill:var(--fg)}} svg .inv{{fill:#fff;font-weight:600}}
svg .grid{{stroke:var(--grid)}} svg .tot{{fill:var(--fg);font-weight:600}} svg .col:hover path{{opacity:.85}}
.card{{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:16px 16px 10px;display:flex;flex-direction:column;gap:10px;min-width:0}}
.legend{{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:.8rem;color:var(--mut)}} .legend i{{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px}}
.tw{{overflow-x:auto;max-width:100%}}
table{{border-collapse:collapse;width:100%;font-size:.85rem;font-variant-numeric:tabular-nums}}
th,td{{padding:6px 8px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}} th{{color:var(--mut);font-weight:600}}
td.n,th.n{{text-align:right;white-space:nowrap}}
.ocol{{all:unset;cursor:pointer;display:inline-flex;align-items:baseline;gap:4px;border-radius:3px}} .ocol:hover{{color:var(--fg)}} .ocol:focus-visible{{outline:2px solid var(--c1);outline-offset:2px}}
.ocol .fl{{font-size:.75em;opacity:.5}} th.on{{color:var(--fg)}} th.on .fl{{opacity:1;color:var(--c1)}}
.pill{{display:inline-block;padding:1px 8px;border-radius:10px;font-size:.8rem;border:1px solid var(--c2);color:var(--c2)}}
.des td:last-child{{min-width:280px}}
details{{font-size:.85rem;color:var(--mut)}}
.rng{{font-size:.75rem;font-weight:500;color:var(--mut);border:1px solid var(--line);border-radius:10px;padding:1px 8px;margin-left:8px;white-space:nowrap;vertical-align:middle}}
.area{{margin-top:6px}} .area h3{{margin:10px 0 4px}}
tr.tot td{{font-weight:700;border-top:2px solid var(--line)}} .frase{{margin:10px 0 0;max-width:75ch}}
</style></head><body><main>
<header>
<h1>Motor Clínico de Urgencias · Tablero</h1>
<p class="sub">Hospital Veterinario Chivo Pets · registro hasta el {e(corte)} (hora de El Salvador) · página generada el {generado} · se actualiza en cada exportación. Sin datos del propietario ni notas clínicas.</p>
<p class="note">Toque el título de cualquier columna (⇅) para ordenar esa tabla como prefiera: de mayor a menor, de menor a mayor o en orden alfabético. Un tercer toque vuelve al orden original. Este navegador recuerda el orden elegido.</p>
<noscript><p class="lead"><b>Abra este archivo en un navegador (Chrome, Edge o Safari) para ver los indicadores:</b> la vista previa de OneDrive no ejecuta la página.</p></noscript>
</header>
<div class="filtro" role="group" aria-label="Filtrar por fecha">
<label>Desde <input type="date" id="desde"></label><label>Hasta <input type="date" id="hasta"></label>
<div id="rapidos" style="display:flex;flex-wrap:wrap;gap:6px"></div><span id="rango" aria-live="polite"></span>
</div>
<div class="tiles" id="tiles"></div>
<section class="card"><h2>Tiempos de la atención</h2>
<p class="note">Se mide en el dispositivo: el llenado empieza con el primer dato del paciente y termina al generar la nota SOAP; el cierre es cuando el médico registra el diagnóstico definitivo o «sin diagnóstico definitivo». Se usa la mediana porque unos pocos casos que se dejan abiertos alargan mucho el promedio. Los cerrados por tiempo no cuentan. Las tres medianas no se suman entre sí: cada una se calcula por separado.</p>
<div class="tiles" id="tiempos"></div>
<div class="g2"><div><h3>Llenado hasta la nota SOAP</h3><div id="g-t-soap"></div></div><div><h3>De la nota SOAP al cierre</h3><div id="g-t-cierre"></div></div></div></section>
<section class="card"><h2 id="t-dia">Casos por día</h2><div class="legend"><span><i style="background:var(--c1)"></i>Cerrados</span><span><i style="background:var(--c2)"></i>Abiertos</span></div><div id="g-dia"></div></section>
<section><h2>¿Dónde quedó el diagnóstico que indicó el médico?</h2>
<p class="note">Todos los diagnósticos definitivos que registraron los médicos (codificados o escritos a mano, estén o no en el catálogo del motor) frente al lugar en que el motor los puso en su lista. Pase el cursor sobre una barra para ver el detalle.</p>
<div id="l-medico"></div><div id="g-medico"></div><p class="frase" id="f-medico"></p><div id="t-medico"></div>
</section>
<section class="card"><h2 id="t-medico-dia">¿Dónde quedó el diagnóstico del médico? · por día</h2><p class="note">Diagnósticos que registraron los médicos cada día, según el lugar que les dio el motor. Pase el cursor sobre una columna para ver el detalle.</p><div id="l-medico-dia"></div><div id="g-medico-dia"></div></section>
<section class="card"><h2>Exámenes recomendados por el motor</h2>
<p class="note">«Exámenes por realizar» de la nota SOAP de cada caso: los de los diagnósticos que fueron a la nota (los que eligió el médico o, si no eligió, el más probable), ajustados a la especie, como los mostró el motor. «Inmediato»: el motor lo marcó como prioritario. Sin casos de RCP.</p>
<div class="tiles" id="x-tiles"></div>
<h3>Casos en que se recomendó cada área</h3><p class="note">Imagen: radiografías, AFAST, TFAST, ecografía abdominal y ecocardiografía. Pruebas rápidas: 4Dx, FeLV/FIV, parvovirus, panleucopenia, moquillo y leishmaniasis. Procedimientos: abdominocentesis, toracocentesis y citologías. Monitoreo: ECG, presión arterial y oximetría.</p><div id="g-x"></div>
<h3>Cada examen, por área</h3><div id="t-x"></div></section>
<section class="card"><h2>¿Qué faltó para que el motor pusiera el diagnóstico del médico en 1.er lugar?</h2>
<p class="note">Se vuelve a correr cada caso cerrado en el motor actual y se agregan, uno por uno, los signos, preguntas, antecedentes y exámenes que usan las reglas de ese diagnóstico y que no se registraron. Los campos obligatorios (datos del paciente, vacunación, constantes y examen físico) no aparecen: ya no pueden faltar. No incluye los diagnósticos que el motor no tiene ni los casos de RCP.</p>
<p class="frase" id="n-omis"></p><div id="l-omis"></div><div id="g-omis"></div>
<h3>Datos que más faltaron</h3><div id="t-omis"></div>
<details><summary>Ver caso por caso</summary><div id="t-omis-casos"></div></details></section>
<section><h2>Acierto del motor en los casos evaluables</h2><p class="note">Evaluables: cierre con diagnóstico codificado, sin contar el paro (RCP). Confirmación objetiva: histopatología o necropsia, laboratorio específico, imagen o cirugía. Con pocos casos el rango probable (IC 95 %) es amplio.</p><div id="t-acierto"></div></section>
<section><h2>Casos en que el motor no acertó, y por qué</h2><p class="note">Cierres evaluables cuyo diagnóstico no quedó entre los tres primeros, del más reciente al más antiguo.</p><div class="des" id="t-des"></div></section>
<div class="g2">
<section><h2>Acierto por sistema</h2><div id="t-sis"></div></section>
<section><h2>Acierto por diagnóstico</h2><p class="note">Un ajuste de pesos o reglas requiere 30 casos con confirmación objetiva.</p><div id="t-dx"></div></section>
</div>
<section><h2>Diagnósticos definitivos que el motor no tiene</h2><p class="note">Se propone agregar uno cuando aparece 3 veces o más.</p><div id="t-fuera"></div></section>
<section><h2>Por médico</h2><p class="note" id="n-med"></p><div id="t-med"></div></section>
<section><h2>Casos por turno</h2><p class="note">Turno diurno 6:00 a. m.–6:00 p. m. · turno nocturno 6:00 p. m.–6:00 a. m. (hora de la nota SOAP).</p><div id="g-turno"></div></section>
<section><h2>Grupos que se reportan aparte</h2><p class="note" id="n-grupos"></p><div class="g2"><div id="t-conc"></div><div id="t-hemo"></div></div></section>
<section><h2>Triaje que no concuerda con las constantes</h2><p class="note" id="n-triaje"></p><div id="t-triaje"></div></section>
<section><h2>Cerrados por tiempo (más de 30 h sin cierre)</h2><div id="t-venc"></div></section>
<details><summary>Cómo se calculan los indicadores</summary><p>Todas las secciones se recalculan con el rango de fechas elegido (fecha de la nota SOAP, hora de El Salvador). Se excluyen casos de prueba y anulados. Un caso es cerrado cuando el médico registró el diagnóstico definitivo con su confirmación o «sin diagnóstico definitivo»; sin eso y con más de 30 h desde el corte, es «cerrado por tiempo». Un caso es evaluable cuando su cierre tiene un diagnóstico codificado y el paciente no llegó sin signos vitales (RCP); el acierto compara ese código con la lista del motor, con las mismas equivalencias de códigos que el motor (los códigos compuestos «A / B» cuentan si coincide cualquiera). La gráfica «¿Dónde quedó el diagnóstico que indicó el médico?» cuenta todos los diagnósticos definitivos registrados, también los escritos a mano o fuera del catálogo, y el puesto en la lista que el motor dio al generar la nota (hasta 8 diagnósticos). Intervalos de confianza del 95 % de Wilson. Los días, semanas y meses van en orden cronológico; las tablas, de mayor a menor; con la flecha (⇅) del título de cada columna se puede ordenar la tabla por esa columna (un toque: de mayor a menor o A–Z; otro: al revés; un tercero: el orden original). Las filas «Crítico ER», «Sin marcar» y los totales no se mueven, y los dispositivos sin perfil quedan al final. Fuente: Registro del motor › datos › registro.json. El detalle por caso está en el Excel Registro_Motor_Clinico_HVCP.xlsx de esta carpeta (mes en curso) y en la carpeta meses (un Excel por mes).</p></details>
</main>
<script type="application/json" id="datos">{datos_js}</script>
<script>{SCRIPT}</script>
</body></html>'''
open(salida, 'w', encoding='utf-8').write(page)
print(f'Tablero HTML: {salida} · {len(casos)} casos')
