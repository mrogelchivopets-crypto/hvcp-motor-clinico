# Evaluación de la asertividad inicial del Motor Clínico (primer lugar con los datos de la consulta)

**Fecha:** 16/12/2026 · **Motor evaluado (HEAD):** v8.0, build 2026-12-16a · **Registro:** exportación del 16/12/2026, 16:00 UTC. Hay 548 casos; **336 son evaluables**: tienen cierre con diagnóstico definitivo y confirmación, sin anulados, pruebas ni RCP.
**Tipo de tarea:** evaluación. No se modificó `index.html`, `MC_BUILD` ni `version.json`. Las propuestas se probaron como parches en memoria y quedan pendientes de autorización de la Dirección General.
**Detalle por caso:** `asertividad_inicial_casos.xlsx` (una fila por error, con los datos de tiempo cero).

## 1. Resumen (una página)

| | Top-1 | Top-3 |
|---|---|---|
| Línea base del 15/12 (versión que atendió) | 193/330 (58 %) | 256 (78 %) |
| Versión que atendió (registro del 16/12) | 194/336 (57,7 %) | 260 (77,4 %) |
| **HEAD 2026-12-16a, tiempo cero** | **198/336 (58,9 %)** | **265 (78,9 %)** |
| **HEAD + las 8 propuestas recomendadas (P01–P18)** | **210/336 (62,5 %)** | 264 (78,6 %) |

- **Método de tiempo cero.** Cada caso se reprodujo solo con lo que se ingresó antes del SOAP: reseña, vacunas, antecedentes, conciencia, examen físico, motivo, signos y respuestas. No se usaron laboratorios, pruebas rápidas, imágenes, hallazgos ni notas.
- **HEAD frente a la versión que atendió.** 192 casos se aciertan en ambas. HEAD corrige 6 y pierde 2 (MC-5YQTH8 y MC-867WSH, que pasan de 1.º a 2.º).
- **Validación temporal.** Las propuestas se diseñaron con el 70 % más antiguo del registro (235 casos, hasta el 05/12/2026 16:30 UTC) y se midieron en el 30 % más reciente (101 casos).
  - **Validación:** top-1 **56 → 62**; top-3 **77 → 77**, sin cambio.
  - **Diseño:** top-1 142 → 148; top-3 188 → 187. Sale del top-3 MC-L62LRL, un cierre inconsistente; ver P01.
- **Errores de HEAD:** 138. De ellos, 19 tienen el definitivo fuera del motor y 119 lo tienen dentro. En 49 el definitivo quedó 2.º y en 18 quedó 3.º.

**Distribución A–F de los 138 errores**

| Categoría | Casos | % |
|---|---|---|
| A · Ponderación | 32 | 23,2 % |
| B · Probabilidad previa | 7 | 5,1 % |
| C · Dato clínico no capturado | 26 | 18,8 % |
|   — el dato existía en el motor, pero no se respondió o se respondió de forma contradictoria | 22 | |
|   — el dato no existía en el motor | 4 | |
| D · Indistinguible sin examen | 34 | **24,6 %**, con justificación caso por caso en el Excel |
| E · Fuera del motor | 11 | 8,0 % |
| F · Categoría o cierre | 28 | 20,3 % |

En la categoría E hay 11 casos y no 19: los otros 8 fuera del motor son cierres inespecíficos o sin equivalencia, y están en F.

**Conclusión:** solo la cuarta parte de los errores requiere un examen para resolverse (D). La mitad (A + B + C, 65 casos) puede corregirse con pesos, prevalencia o preguntas. Una de cada cinco (F) no es un error clínico del motor, sino de categoría o de cierre.

## 2. Top-1 por diagnóstico definitivo (n ≥ 8)

| Definitivo | n | Top-1 HEAD | Top-3 HEAD | Top-1 con propuestas |
|---|---|---|---|---|
| Hemoparásitos (ehrlichiosis/anaplasmosis) | 39 | 26 (67 %) | 34 | 28 (72 %) |
| Panleucopenia felina | 20 | 15 (75 %) | 18 | 17 (85 %) |
| Fuera del motor | 19 | 0 | 0 | 0 |
| Piometra | 17 | 13 (76 %) | 16 | 13 |
| **ERC/IRC** | 12 | **7 (58 %)** | 10 | 7 |
| Traumatismo/politrauma | 12 | 8 (67 %) | 11 | 8 |
| Fractura o luxación | 11 | 7 (64 %) | 7 | 7 |
| **Gastroenteritis aguda inespecífica** | 10 | **4 (40 %)** | 7 | 4 |
| Parvovirosis | 9 | 9 (100 %) | 9 | 9 |
| Mordedura | 9 | 6 (67 %) | 8 | 6 |
| Gastroenteritis parasitaria | 8 | 5 (62 %) | 7 | 5 |
| Epilepsia | 8 | 7 (88 %) | 8 | 7 |

Hay dos diagnósticos con top-1 menor que 60 %:

- **Gastroenteritis aguda inespecífica (40 %).** Los 6 errores se reparten así: 1 B, 1 C y 1 D frente a la gastroenteritis parasitaria; 1 B frente a lepto; 1 D frente a panleuco; y 1 C por una forma de expulsión contradictoria. Es un diagnóstico de exclusión, por lo que su top-1 es bajo por naturaleza. Su top-3 es 70 %.
- **ERC (58 %).** Los 5 errores son: 2 D (vómito con IRC detectable solo por creatinina), 1 C (duración sin responder, MC-E443QR), 1 F (concomitante, MC-GN6YK3) y 1 C de dato inexistente (sin pregunta de poliuria/polidipsia en geriátrico, MC-3SZ3C4).

**Diagnósticos que el motor pone 1.º con poca precisión** (veces 1.º / aciertos):

| Diagnóstico | Veces 1.º | Aciertos |
|---|---|---|
| Shock hipovolémico | 11 | 3 |
| Dolor/pseudodisnea | 7 | 1 |
| Gastroenteritis aguda | 12 | 4 |
| ICC | 9 | 3 |
| Obstrucción GI | 7 | 2 |
| Pancreatitis | 7 | 2 |
| Sepsis | 5 | 1 |
| Colapso traqueal | 4 | 1 |
| Leptospirosis | 1 | 0 |

Las propuestas P01, P02, P04 y P13 atacan estos sobrediagnósticos.

## 3. Pares de confusión

Ningún par definitivo → 1.º del motor llega a n ≥ 5. Por eso no se propone ningún cambio de peso solo por par; los ajustes con n < 5 se apoyan en bibliografía. Agrupados por familia:

| Definitivo → 1.º del motor | n | Categoría predominante | Signos de tiempo cero que diferencian | Casos |
|---|---|---|---|---|
| Hemoparásitos → dolor/pseudodisnea | 3 | A | sin signos de dolor; dolor 0–1 en el examen; garrapatas, epistaxis, petequias | NPEPPW, NHM5TS, G6PC8C |
| Hemoparásitos → sepsis / addison / ICC / otros | 6 | A/B/D | garrapatas, epistaxis, petequias, mucosas pálidas | PSB3AV, HT27RY, WVC4GE, 3MLE88, 237UHT, SVDF6X |
| GE aguda / shock → panleucopenia | 4 | A/D | vacunación vigente, ausencia de vómito, exposición tóxica | 69UUDS, ZC4WWG, N5EZK6, UPCGKY |
| Panleucopenia → GE aguda / shock | 4 | B/A/D | gato 1–5 años **no vacunado**, contagio | 5RFTUJ, EMX6V6, W2QQL4, GKGCKK |
| Parvo → GE parasitaria (y al revés) | 2 | C/D | contagio y desparasitación sin responder | 25375V, YSWVNL |
| Causa → **shock hipovolémico** (estado) | 6 | A | el shock es consecuencia; la causa queda a ≤ 10–20 puntos | CAP4V6, LNAQAW, G2HF4L, RH436M, AN5R8V, W2QQL4 |
| CIRDC → colapso traqueal | 2 | A/C | **tos de menos de 2 semanas**; contagio | CUSMEW, YZ633T |
| ERC → IRA | 1 | C | duración (aguda o crónica) sin responder | E443QR |
| HPB → urolitiasis | 2 | A/C | próstata aumentada al tacto rectal | QQB564, Q8RYRL |
| Arritmia → ICC | 2 | A/D | síncope en reposo con taquicardia | VNWU2K, GM4MTU |
| Traumatismo → fractura / mordedura / uroabdomen | 4 | F | jerarquía: trauma → lesión concreta | QYBE9E, CWJ4T9, EZDKLF, MMHGU8 |

## 4. Probabilidad previa local (especie × motivo × edad; estratos con n ≥ 10)

| Estrato | n | Definitivos más frecuentes | 1.º más frecuente del motor | Top-1 |
|---|---|---|---|---|
| Perro · digestivo · < 1 año | 16 | parvo 9, GE parasitaria 4 | parvo 12 | 12 |
| Gato · digestivo · < 1 año | 15 | panleuco 8, GE parasitaria 2 | panleuco 12 | 10 |
| Perro · digestivo · 1–5 años | 15 | GE aguda 6, fuera del motor 3, hemoparásitos 2 | GE aguda 4, parvo 2, obstrucción 2 | **4** |
| Gato · general · 1–5 años | 13 | retrovirus 2, micoplasma 1, linfoma 1 | **shock 4**, pancreatitis 2 | **4** |
| Perro · urinario · 5–10 años | 11 | piometra 4, HPB 4, urolitiasis 2 | urolitiasis 4 | 7 |
| Perro · general · > 10 años | 11 | hemoparásitos 4, hepatopatía 3 | hemoparásitos 3 | 7 |
| Perro · respiratorio · 5–10 años | 11 | **CIRDC 5** | CIRDC 3, **colapso traqueal 2** | 5 |
| Perro · general · 1–5 años | 10 | **hemoparásitos 6** | hemoparásitos 3, addison 2, shock 2 | 5 |
| Perro · respiratorio · > 10 años | 10 | ICC 4, CIRDC 2 | ICC 5 | 4 |

- **Hemoparásitos** es el definitivo más frecuente del hospital: 39 de 231 perros, 17 %. Se probaron tres priores (P10 global, P10b con garrapatas y P10c para perro con motivo general):
  - P10 y P10b ganan en el periodo de diseño, pero **bajan el top-1 de validación** (56 → 55). Se rechazan.
  - P10c gana 2 en diseño y 0 en validación. No se recomienda todavía; conviene reevaluarlo con más casos recientes.
- **Panleucopenia** (20 casos) tiene un ajuste aceptado, P07: la penalización «adulto joven» se aplica solo si el gato tiene alguna vacuna.
- En el estrato **gato · general · 1–5 años**, el motor pone «shock» 1.º 4 veces y no acierta ninguna. P02 lo corrige.

## 5. Margen entre el 1.º y el 2.º («empate clínico»)

| Margen 1.º–2.º (puntos) | Casos | Top-1 | Top-2 |
|---|---|---|---|
| 0 (empate) | 27 | 8 (30 %) | 18 (67 %) |
| 1–5 | 60 | 28 (47 %) | 42 (70 %) |
| 6–10 | 38 | 14 (37 %) | 26 (68 %) |
| 11–20 | 65 | 44 (68 %) | 52 (80 %) |
| > 20 | 116 | 96 (83 %) | 101 (87 %) |

- Tabla sobre los 306 casos con el definitivo en el motor y al menos dos diagnósticos en la lista. Con un margen de **10 puntos o menos** (125 casos, 41 %), el 1.º acierta solo el 40 %, y el 1.º o el 2.º aciertan el 69 %.
- **Propuesta V1, presentación:** cuando el margen sea ≤ 10, mostrar «**Empate clínico**» con los dos primeros al mismo nivel, junto con el dato o examen de cabecera que los separa (los de la categoría D: frotis, SNAP, urianálisis, T-FAST, radiografía de tórax). No cambia puntajes ni el top-1 medido. Evita que el médico lea el 1.º como más seguro de lo que es.

## 6. Calidad del ingreso

| | Errores (138) | Aciertos (198) |
|---|---|---|
| Preguntas clínicas visibles (sin laboratorio) | 12,2 | 11,4 |
| Sin responder | 5,8 (48 %) | 5,0 (44 %) |
| Conciencia sin registrar | 43 (31 %) | 69 (35 %) |
| Marcados «datos insuficientes» | 15 | 9 |

- La diferencia de respuesta entre errores y aciertos es pequeña: **la mayoría de los errores son de diseño** (A, B, D, E y F), no de captura.
- Errores de captura: los 22 casos C con dato existente.
  - 3 respondieron la forma de expulsión como «regurgitación» con vómito y arcadas.
  - 1 registró inicio «gradual» en una fractura traumática.
  - 1 no marcó la herida aunque el trauma era una mordedura.
  - 3 tienen solo 1 o 2 signos.
- En 70 de los 118 errores con el definitivo en el motor y lista generada quedó **sin responder** al menos una pregunta clínica que discriminaba entre el 1.º y el definitivo (sección 9).

## 7. Médico frente a motor (definitivo 2.º o 3.º en HEAD)

- En 67 casos el definitivo quedó 2.º o 3.º. En **31** (46 %) el SOAP del médico eligió el definitivo, es decir, el médico superó al motor.
- Por categoría, esos 31 casos se reparten así:
  - **A: 12.** El médico ponderó lo que el motor no:
    - tos aguda → CIRDC;
    - próstata;
    - epistaxis y petequias → hemoparásitos;
    - ausencia de vómito → no obstrucción;
    - shock como estado.
  - **C: 6.** El médico tenía el dato y no lo ingresó: tipo de trauma, pelea, aumento perineal, poliuria/polidipsia.
  - **B: 5.** Prevalencia local de hemoparásitos y de panleucopenia.
  - **D: 4.**
  - **F: 4.**
- Los datos de tiempo cero que usó el médico están, en su mayoría, ya en el motor. Las propuestas P01, P02, P04, P05, P07, P09 y P13 trasladan esa ponderación.

## 8. Propuestas numeradas (ordenadas por casos netos ganados en 1.º lugar)

Formato de las ganancias y pérdidas: los casos con `*` pertenecen al periodo de validación (30 % reciente). Las propuestas P se midieron cada una por separado sobre HEAD.

| # | Propuesta | Cat. | Cambio exacto | Gana 1.º | Pierde 1.º | Neto | Top-3 | Validación (top-1 / top-3) |
|---|---|---|---|---|---|---|---|---|
| 1 | **P01 Dolor sin dolor** | A | `dolor_pseudo.need = {s:[dabd,dvert,cojera,noapoya,artinf,dolmanip,hiperest,posq,traum,herida,pptr,paresia], a:[[dolorx,["2","3"]]], pen:-15}`, con `dolorx` = escala de dolor del examen (`ex.dolor`), que hoy no usa ninguna regla | 5YQTH8, G6PC8C, WERBAV, V7UZQK* | E36RTU | **+3** | −1 (L62LRL, diseño) | 57/77 |
| 2 | **P02 Shock como estado** | A | si shock hipovolémico queda 1.º y el 2.º está a ≤ 10 puntos, el 2.º (la causa) pasa a 1.º y shock a 2.º | RH436M, G2HF4L, AN5R8V, W2QQL4* | 6VPVW7 | **+3** | 0 | 57/77 |
| 3 | **P04 Tos aguda → CIRDC** | A | colap_traq `["tosdur",["ag"],-15,"Tos aguda (< 2 semanas): pensar primero en traqueobronquitis infecciosa"]`; cirdc `["tosdur",["ag"],+10]` | 5YQTH8, CUSMEW* | — | **+2** | 0 | 57/77 |
| 4 | **P07 Panleuco en adulto joven no vacunado** | B | la regla panleuco `edad e2 −15` solo aplica si `vpl ∈ {prot, parc, desc}` | EMX6V6*, W2QQL4* | — | **+2** | 0 | 58/77 |
| 5 | **F1 Equivalencias de cierre** | F | DX_EQUIV: insulinoma → hipoglucemia; microlitiasis → urolitiasis; muerte embrionaria → muerte fetal; «hemoparásitos» GEN-HEM-085 → PER-INF-HEM-003 (4 cierres en el registro) | 8VJQTS, CUTRND, PY3M3H | — | **+3 (medición)** | +3 | — |
| 6 | **P05 Próstata aumentada** | A | urolit_c `["prost",["aum"],-20,"Próstata aumentada: considerar hiperplasia prostática"]` | QQB564* | — | +1 | 0 | 57/77 |
| 7 | **P09 Epistaxis** | A | hemopar `["s_epist",["si"],+10,"Epistaxis en zona con garrapatas"]` | PSB3AV | — | +1 | 0 | 56/77 |
| 8 | **P13 Obstrucción sin vómito** | A | `obstruc.need = {s:[vom,arc,hilo], a:[[objeto,["si"]],[eco,["ce"]],[palp,["masa","plic"]]], pen:-25}` | 5Y9DA9* | — | +1 | 0 | 57/77 |
| 9 | **P18 Larvas visibles** | A | miasis: peso del signo `larvas` de 50 a 70 | W3F2M4 | — | +1 | 0 | 56/77 |
| 10 | **E1 Herida no por mordedura** | E | nuevo diagnóstico «Herida (corte, laceración, posquirúrgica o infectada)» en Piel/Trauma, con signos herida, pus e inflamación y la pregunta «origen de la herida» | T58ZBG, 7HTDG2, P6D52G (posibles) | — | +3 (por diseñar y medir) | — | — |
| 11 | **C1 Aumento de volumen perineal** | C (no existía) | nuevo signo «Aumento de volumen perineal» (motivo Defecación/Urinario) con peso en hernia_perineal | YJD5ZX, H3MAUW (posibles) | — | +2 (por medir) | — | — |
| 12 | **C2 PU/PD en vómito geriátrico** | C (no existía) | pregunta «¿Toma más agua y orina más?» visible con vómito en perro o gato > 5 años; suma a ERC | 3SZ3C4 (posible) | — | +1 (por medir) | — | — |
| 13 | **V1 Empate clínico** | presentación | ver sección 5 | — | — | 0 | 0 | — |
| 14 | **D1 Examen de cabecera primero** | D | en «Exámenes sugeridos», poner primero el examen más rápido que separa al 1.º del 2.º (columna «Propuesta» de los casos D en el Excel) | — | — | 0 | 0 | — |

**Combinado P01 + P02 + P04 + P05 + P07 + P09 + P13 + P18:**

| | Diseño (235): top-1 | Diseño: top-3 | Validación (101): top-1 | Validación: top-3 | Total: top-1 | Total: top-3 |
|---|---|---|---|---|---|---|
| HEAD | 142 | 188 | 56 | 77 | 198 (58,9 %) | 265 |
| Con propuestas | 148 | 187 | 62 | 77 | **210 (62,5 %)** | 264 |

- Ganan 1.º 14 casos: 5YQTH8, RH436M, W3F2M4, G2HF4L, G6PC8C, PSB3AV, WERBAV, AN5R8V, QQB564\*, CUSMEW\*, V7UZQK\*, EMX6V6\*, W2QQL4\*, 5Y9DA9\*.
- Pierden 1.º 2 casos: 6VPVW7 (endocrino; shock deja de ser 1.º) y E36RTU (definitivo «dolor agudo» con dolor 0 en el examen).
- Sin P02, el combinado da 208 (61,9 %).

### Cada propuesta, con bibliografía y advertencias

- **P01 (A).** Base: la taquipnea por dolor exige dolor demostrable (Mathews K. et al. 2014, *WSAVA Guidelines for Recognition, Assessment and Treatment of Pain*, JSAP 55:E10–E68). Los casos que gana son 3 hemoparásitos/CIRDC, 1 asma y 1 vestibular.
  - **Advertencia de top-3:** en el periodo de diseño sale del top-3 MC-L62LRL. Su definitivo es «Dolor agudo no controlado», con dolor 0 en el examen y como único signo un síncope. Es el mismo patrón de cierre inconsistente (F) que E36RTU.
  - Se probaron penalizaciones de −35, −20, −15 y −10: todas pierden ese mismo caso; −15 conserva las 4 ganancias.
  - El top-3 de validación no baja. **La Dirección General decide** si acepta esa pérdida (recomendado) o si prefiere retroalimentar el cierre (F2) primero.
- **P02 (A).** Base: el shock hipovolémico es un estado fisiopatológico secundario; el diagnóstico es la causa (Silverstein D. & Hopper K., *Small Animal Critical Care Medicine*, 3.ª ed., 2023, cap. «Shock»).
  - **Regresión:** en casos ficticios de shock puro sin preguntas respondidas, el shock deja de ser 1.º. Simulación: perfil shock 78,9 % → 47,4 % de top-1; escenario «sin preguntas» 100 % → 0 %. En todos queda 2.º.
  - Recomendación: aplicarla junto con V1 («Empate clínico»), para que el shock se vea al mismo nivel que la causa.
  - Alternativa sin riesgo: solo V1. En ese caso se pierden las +3.
- **P04 (A).** La tos de menos de 2 semanas en perro sugiere CIRDC; el colapso traqueal es crónico y recurrente (Reagan K.L. & Sykes J.E. 2020, *Vet Clin Small Anim* 50:405–418; Della Maggiore A. 2020, *Vet Clin Small Anim* 50:419–430).
- **P05 (A).** La HPB es la prostatopatía más frecuente en el macho entero mayor de 5 años; la próstata aumentada y simétrica es su signo cardinal (Smith J. 2008, *Theriogenology* 70:375–383; Christensen B.W. 2018, *Vet Clin Small Anim* 48:701–719).
- **P07 (B).** La panleucopenia afecta a gatos de cualquier edad sin inmunidad; la edad pesa menos que la vacunación (Truyen U. et al. 2009, ABCD guidelines, *JFMS* 11:538–546; Stuetzer B. & Hartmann K. 2014, *Vet J* 201:150–155). Panleucopenia tiene 20 casos, el mínimo para un ajuste previo.
- **P09 (A).** La epistaxis aparece en 25–50 % de la ehrlichiosis canina (Mylonakis M.E. et al. 2004, *JVIM* 18:319–324). Solo hay 1 caso: el ajuste se apoya en la bibliografía.
- **P13 (A).** El vómito está en más del 90 % de las obstrucciones por cuerpo extraño (Hayes G. 2009, *JSAP* 50:576–583).
- **P18 (A).** Las larvas visibles son patognomónicas de miasis (Hall M.J.R. et al. 2016, *Med Vet Entomol* 30:1–19). Hay 1 caso: se apoya en la bibliografía. En la simulación, miasis pasa de 94 % a 100 %.
- **F1 (F).** No cambia la clínica del motor; corrige la medición. Sumado al combinado daría 213 (63,4 %). Requiere actualizar `DX_EQUIV`.
- **F2, retroalimentación de cierre.** Afecta a 11 casos: estados como definitivo, cierres no coherentes con el motivo y «paciente sano». Recordatorio en M49: si el definitivo es un estado (shock, dolor, edema pulmonar), registrar la causa como definitivo y el estado como concomitante.
- **F3, enfermedad de fondo.** Afecta a 6 casos: FeLV/FIV o hemoparásitos crónicos como definitivo, cuando el motivo de consulta fue otra enfermedad. Propuesta: aceptar como acierto el 1.º del motor que coincide con un concomitante del cierre. Es un cambio de medición en `regEval` que debe autorizarse aparte.
- **C1.** Gill S.S. & Barstad R.D. 2018, *Vet Clin Small Anim* 48:781–795: el aumento de volumen perineal es el signo cardinal de la hernia perineal. **C2.** IRIS 2023: la PU/PD es el signo más temprano de la ERC.

### Probadas y rechazadas

| Propuesta | Resultado | Motivo |
|---|---|---|
| P10 prior de hemoparásitos en perro (+10) | +5 −3; validación 56 → 55 | baja en validación |
| P10b hemoparásitos con garrapatas (+10) | +4 −2; validación 56 → 55 | baja en validación |
| P10c hemoparásitos en perro con motivo general (+10) | +2 −0, todo en diseño | sin efecto en validación; reevaluar |
| P06 pancreatitis felina con dolor craneal (−15) | +1 −1 | neto 0 |
| P08 «se marcó vómito y no regurgitación» en megaesófago (−25) | 0 en top-1; +3 en top-3 | en la simulación, megaesófago baja de 100 % a 78,9 % |
| P17 panleuco sin vómito (−15 o −10) | +1 −1 / 0 −1 | pierde un panleuco real (MC-LB266U) |
| P15 parvo en adulto (−20) | sin efecto | — |
| P19 tétanos con inicio inmediato tras trauma (−25) | sin cambio de 1.º | correcto clínicamente (Burkitt J.M. et al. 2007, *JVIM* 21:1220–1227), pero no gana casos |
| P20 sapo sin exposición identificada (−20) | sin cambio de 1.º | — |
| Shock con penalización −50 | +2 −1 | sustituida por P02 |

### Regresión: casos ficticios y escenarios de `tests/`

Se compararon el parche combinado y HEAD.

- **`tests/simulacion_motor.mjs`** (3000 casos, 160 perfiles):
  - top-1 74,7 % → 74,5 %; top-3 90,3 % → 90,4 %; 0 errores de página.
  - Cambios de 1.º lugar:

| Perfil | Top-1 HEAD | Top-1 con parche | Causa |
|---|---|---|---|
| Shock | 78,9 % | 47,4 % | P02; queda 2.º |
| Cirdc | 78,9 % | 84,2 % | P04 |
| Miasis | 94,4 % | 100 % | P18 |
| Seroma | 83,3 % | 88,9 % | — |
| Tiña | 72,2 % | 66,7 % | — |
| Pioderma | 77,8 % | 72,2 % | — |
| Coral | 66,7 % | 61,1 % | — |

  - Tiña, pioderma y coral bajan 1 caso de 18 cada uno.
  - Top-3: HPB 89,5 % → 94,7 %; colangitis 94,7 % → 100 %.
- **`tests/escenarios_dx.mjs`**:
  - «típico»: 94,8 % → 94,8 % de top-1, sin nuevos fallos en típico.
  - HPB típico: 50 % → 75 %.
  - «sin preguntas»: 65,3 % → 64,5 %, por shock (100 % → 0 %, queda 2.º; ver P02).
  - «llave»: obstrucción con un solo signo llave 48 % → 31,7 %, por diseño de P13: sin vómito, la obstrucción baja; pancreatitis 22 % → 41 %.
  - Estrés: 3000 casos, 0 excepciones, 0 SOAP vacías.

## 9. Retroalimentación a médicos (categoría C con dato existente)

Son datos que el motor ya pregunta y que, en estos casos, habrían movido el diagnóstico. No es una evaluación del médico: la mayoría de estas preguntas aparecen después de marcar los signos y es fácil pasarlas por alto.

**Preguntas visibles sin responder que discriminaban entre el 1.º y el definitivo** (en 70 de los 118 errores con el definitivo en el motor y lista generada):

| Pregunta | Veces sin responder |
|---|---|
| ¿Cómo respira el paciente? | 11 |
| ¿Hallazgo principal a la palpación abdominal? | 10 |
| ¿Contacto con animales enfermos o antecedente de parvovirus o moquillo en el hogar? | 9 |
| ¿Presión arterial sistólica? | 8 |
| ¿Pelea, mordedura o herida punzante en los últimos 3–10 días? | 8 |
| ¿Tóxico sospechado? | 7 |
| ¿Cómo expulsa la comida? | 7 |
| ¿Contacto con agua estancada, roedores, inundaciones o ganado? | 5 |
| ¿Antecedente relevante? | 5 |
| ¿Está gestante o parió recientemente? · ¿Desparasitado en los últimos 3 meses? · ¿Apetito? · ¿Duración del cuadro digestivo? · ¿Cómo es el vómito? · ¿Acceso a basura o cambio de dieta? · ¿Producción de orina? | 4 c/u |
| ¿Celo en los últimos 2 meses? | 3 |
| ¿Cómo comenzó el dolor? · ¿Días desde la monta? · ¿Garrapatas? · ¿Próstata a la palpación rectal? · ¿Exposición posible? · ¿Mecanismo del trauma? | 2 c/u |

**Respuestas contradictorias** (5 casos):

- «Cómo expulsa la comida = regurgitación» marcado junto con vómito y arcadas (MC-FAGU4B, MC-QGHRT2, MC-WVC4GE). Recordar: la regurgitación es pasiva, sin contracción abdominal.
- Inicio «gradual» en una fractura por trauma (MC-RLMR43).
- Tipo de trauma «mordedura» sin marcar el signo «Herida o mordedura» (MC-DRKDKH).

**Ingreso mínimo** (MC-C2SXFV, MC-RCEX9N, MC-3S9LZC): con 1 o 2 signos generales, el motor no puede separar diagnósticos. Marcar todos los signos observados, aunque parezcan secundarios.

**Mensaje sugerido para el equipo:**

> Antes de generar el SOAP, revisar las preguntas amarillas pendientes: respiración, palpación abdominal, contagio, pelea o mordedura, forma de expulsión y duración. En 7 de cada 10 errores del motor faltaba al menos una de ellas.

## 10. Archivos y método

- `asertividad_inicial_casos.xlsx`:
  - hoja «Errores»: 138 filas con datos de tiempo cero, motor 1.º–3.º con puntajes, margen, definitivo, posición en HEAD y en la versión que atendió, SOAP, categoría, subtipo C, justificación, propuesta o examen de cabecera, y si queda 1.º con las propuestas;
  - hoja «Resumen».
- Reproducción:
  - cada caso se cargó en el `index.html` de HEAD, en un navegador sin red, con reseña, vacunas, antecedentes, conciencia, hemodinamia, examen, motivo, signos y respuestas del registro;
  - se ejecutó `scoreDx()` y se compararon los códigos con el mapeo `DX_EQUIV`;
  - el top-1 de la versión que atendió proviene de `sal.top` del registro.
- Identificación: los casos se identifican por código MC; no se incluyen datos de propietarios ni nombres de médicos.
