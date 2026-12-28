# Historial de cambios del Motor Clínico

## v8.0 — compilación 2026-12-28c · M73: duplicados mamarios y testiculares; VetCIE-1 v3.8 validada y v3.9 · 28/12/2026 · 15:10

Autorizada por la Dirección General el 28/12/2026: aplica la propuesta de duplicados de M73 y valida el Excel VetCIE-1 v3.8.

**Duplicados** (no se borra ni se cambia ningún código)
- Preferidos: **GEN-NEO-071** Neoplasias Mamarias (diagnóstico `neo_mam` del motor) y **GEN-NEO-145** Tumor Testicular.
- Duplicados: GEN-NEO-292 Neoplasia Mamaria y GEN-NEO-461 Tumor de Glándula Mamaria → GEN-NEO-071; GEN-NEO-395 Neoplasia Testicular → GEN-NEO-145.
- `DX_EQUIV`: en los indicadores, un cierre con un duplicado cuenta como el preferido. GEN-NEO-292 y GEN-NEO-461 pasan a contar como contemplados por el motor; GEN-NEO-395 sigue fuera, como GEN-NEO-145.
- Buscador del cierre (`VC_DUP`): el duplicado sale siempre después de su preferido, marcado «duplicado: use GEN-NEO-…». El médico todavía puede elegirlo.
- Ningún cierre del registro usa los duplicados (071: 6 cierres; 145: 1), así que los indicadores no cambian.

**Excel VetCIE-1 v3.9** (`scripts/vetcie/construir_v39.py`)
- La v3.8 queda validada por la Dirección. La v3.9 es la v3.8 con los duplicados marcados en «Estado de revisión» (columna AB) de los 5 códigos («código preferido…» o «duplicado: usar…»), más el título y la portada.
- Cambian solo esas 7 celdas; formato y demás hojas iguales.
- Subida a OneDrive (`Documentos/Motor/VetCIE-1_HVCP_Clasificador_v3.9.xlsx`); la v3.8 no se editó. CLAUDE.md apunta a la v3.9.
- Catálogo frente al Excel: sin diferencias nuevas (siguen las 10 de redacción anteriores a M73).

**Verificación, antes del commit** (contra `HEAD` 2026-12-28b)
- `node --check` del script inline: OK.
- Registro (795 casos, 491 evaluables): presuntivos e indicadores idénticos.
- `tests/equivalencia.spec.js` (800 casos): idénticos.
- `v8`, `v8_medicos`, `flujo`, `m49` y `sesion`: 61 aprobadas, 8 omitidas (las 3 variantes WebKit de `v8_consola` fallan porque este equipo no tiene WebKit).
- Búsquedas:
  - «mamaria» → GEN-NEO-071, luego los duplicados 292 y 461 marcados;
  - «neoplasia mamaria» → GEN-NEO-071 y después GEN-NEO-292;
  - «testicular» → GEN-NEO-145 antes de GEN-NEO-395;
  - las búsquedas de M73 sin cambios.

## v8.0 — compilación 2026-12-28b · M73: la extensión de la neoplasia en el cierre pasa a la versión oficial · 28/12/2026 · 13:19

Autorizada por la Dirección General el 28/12/2026, después de la prueba piloto de la compilación 2026-12-28a.
- `M73_EXT=true` en `index.html`: el campo opcional «Extensión de la neoplasia» y «Sitio de metástasis» se muestran en el cierre oficial cuando el diagnóstico definitivo o un concomitante es del capítulo 02 (detalle en la sección 2026-12-28a).
- `piloto/index.html` vuelve a ser una página que redirige a la versión oficial; se quita `piloto/version.json`.
- Sin otros cambios. Siguen pendientes de decisión de la Dirección los duplicados mamarios y testiculares (sección 2026-12-28a) y la validación del Excel VetCIE-1 v3.8 (CLAUDE.md sigue en la v3.7).

**Verificación, antes del commit** (contra `HEAD` 2026-12-28a)
- `node --check` del script inline: OK.
- Registro (795 casos, 491 evaluables): presuntivos e indicadores idénticos.
- `tests/equivalencia.spec.js` (800 casos): idénticos.
- `v8`, `v8_medicos`, `flujo`, `m49` y `sesion`: 61 aprobadas, 8 omitidas (las 3 variantes WebKit de `v8_consola` fallan porque este equipo no tiene WebKit).
- Página oficial en el teléfono (390 × 844): cierre de prueba GEN-NEO-531 + metástasis a distancia (pulmón, hueso) guardado como `{ext:"dist", ext_sitio:["pul","hue"]}` y exportado como «Metástasis a distancia (pulmón, hueso)»; sin desbordes ni errores de página.

## v8.0 — compilación 2026-12-28a · neoplasias en el cierre: carcinoma de células escamosas, neoplasia metastásica, extensión y búsqueda completa (M73) · 28/12/2026 · 12:02

Pedida por la Dirección General el 28/12/2026 a partir del caso MC-S22JKB (diagnóstico definitivo: carcinoma de células escamosas con metástasis). El catálogo no tenía el carcinoma de células escamosas cutáneo ni una entrada para la neoplasia metastásica, y el buscador del cierre cortaba en 8 resultados («neoplasia» o «tumor» dejaban fuera diagnósticos). Los puntos 1, 2 y 4 se publican en la página oficial. El punto 3 (extensión) va como **prueba piloto** en `piloto/index.html` hasta que la Dirección lo autorice. No cambian el motor, sus diagnósticos ni sus puntajes.

**1 · Códigos nuevos del capítulo 02** (`VCIE` y Excel VetCIE-1 v3.8). Son los números libres siguientes al GEN-NEO-530, el más alto del clasificador v3.7.
- **GEN-NEO-531 Carcinoma de células escamosas cutáneo**: plano nasal, pabellón auricular, dígito o subungueal.
  - Sinónimos: carcinoma epidermoide; carcinoma espinocelular; CCE; SCC; carcinoma escamoso de piel; carcinoma de células escamosas digital; cáncer de piel.
  - Solo para el buscador (`VC_SINON`): plano nasal, pabellón auricular, oreja, nariz, dígito, dedo, subungueal, lecho ungueal, queratosis actínica.
  - Excel: reseña (gatos blancos y perros poco pigmentados con exposición solar; perros grandes de pelaje negro en el dígito), lesión costrosa o ulcerada que no cicatriza, cojera y uña deformada en el dígito, diferenciales (en el gato, carcinoma digital metastásico de un carcinoma pulmonar).
  - Referencias: Withrow & MacEwen's Small Animal Clinical Oncology, 6.ª ed. (2020); Ettinger, 9.ª ed. (2024).
- **GEN-NEO-532 Neoplasia maligna con metástasis, primario no determinado**.
  - Sinónimos: metástasis; enfermedad metastásica; carcinomatosis; metástasis pulmonares; cáncer.
  - Solo para el buscador: metastásico, diseminación, nódulos pulmonares, primario desconocido.
  - Se usa cuando no se identificó el tumor primario; si se conoce, se registra el primario.
- Las dos están fuera del motor (solo catálogo de cierre), con estado «revisado y para validar» en el Excel.

**2 · Sinónimos de neoplasias existentes** (al final de los que ya tenían):
- GEN-NEO-503 Neoplasia oral: carcinoma de células escamosas oral; carcinoma epidermoide oral; carcinoma amigdalino; CCE oral; SCC; tumor oral; cáncer oral;
- GEN-NEO-165 Neoplasias Cutáneas: tumor de piel; tumor cutáneo; cáncer de piel; carcinoma basocelular; tricoblastoma; adenoma sebáceo; histiocitoma; lipoma;
- GEN-NEO-260 Neoplasia Pulmonar: tumor pulmonar; cáncer de pulmón; carcinoma pulmonar; adenocarcinoma pulmonar; carcinoma broncoalveolar; masa pulmonar;
- GEN-NEO-120 Sarcoma de Tejidos Blandos: sarcoma de partes blandas; tumor y cáncer de tejidos blandos; hemangiopericitoma; tumor de la vaina nerviosa periférica; liposarcoma; sarcoma asociado al sitio de inyección;
- GEN-NEO-378 Osteosarcoma: tumor óseo; cáncer de hueso; sarcoma osteogénico; osteosarcoma apendicular;
- GEN-NEO-382 Melanoma Maligno: melanoma; tumor melanocítico; melanoma oral, digital y subungueal;
- GEN-NEO-187 Mastocitoma Cutáneo: mastocitoma; tumor de mastocitos; tumor de células cebadas; MCT; tumor de piel;
- GEN-NEO-202 Neoplasia Hepática: tumor hepático; cáncer de hígado; carcinoma y adenoma hepatocelular; colangiocarcinoma; masa hepática;
- GEN-NEO-212 Neoplasia del Bazo: tumor esplénico; tumor del bazo; cáncer de bazo; masa esplénica;
- GEN-NEO-157 Linfoma Multicéntrico: linfoma; linfosarcoma; linfoma canino; tumor de ganglios; cáncer de ganglios linfáticos.

**Propuesta para la Dirección: duplicados** (no se borró ni cambió ningún código)
- **Mamaria:** GEN-NEO-071 «Neoplasias Mamarias», GEN-NEO-292 «Neoplasia Mamaria» y GEN-NEO-461 «Tumor de Glándula Mamaria».
  - Se propone **GEN-NEO-071** como preferido: es el código del diagnóstico del motor (`neo_mam`) y el único usado en el registro (6 cierres).
  - Las otras dos quedarían marcadas «duplicado: usar GEN-NEO-071» en el Excel; en el motor, como equivalentes en `DX_EQUIV` para que un cierre con ellas cuente como acierto.
- **Testicular:** GEN-NEO-145 «Tumor Testicular» y GEN-NEO-395 «Neoplasia Testicular»; ninguna está en el motor.
  - Se propone **GEN-NEO-145**: tiene el único cierre del registro (1).
  - GEN-NEO-395 quedaría marcada como duplicado, con equivalencia 395 → 145.
- La Dirección decide; hasta entonces el buscador muestra las tres mamarias y las dos testiculares.

**3 · Extensión de la neoplasia en el cierre — PRUEBA PILOTO** (`piloto/index.html`, compilación 2026-12-28a-piloto)
- Campo opcional «Extensión de la neoplasia». Aparece cuando el diagnóstico definitivo o un concomitante es del capítulo 02. Opciones: Localizada / Metástasis en linfonodo regional / Metástasis a distancia / No evaluada.
- Con «Metástasis a distancia» aparece «Sitio de metástasis» (varios): pulmón, hígado, bazo, hueso, piel, otro.
- No bloquea el guardado. Si al guardar ya no hay neoplasia en el cierre, la extensión se borra.
- Se guarda en el cierre como `tests.ext` (`loc`, `ln`, `dist`, `ne`) y `tests.ext_sitio` (arreglo: `pul`, `hig`, `baz`, `hue`, `piel`, `otro`). El servidor guarda `tests` completo, así que no hace falta cambiar la base de datos (las columnas fijas de `guardar_cierre` no tienen `ext`).
- Exportación (en las dos páginas): columna «Extensión de la neoplasia» en la hoja «Casos» (p. ej. «Metástasis a distancia (pulmón, hueso)») y su entrada en el «Diccionario».
- El código está también en `index.html` con `M73_EXT=false`. Para pasarlo a oficial: `M73_EXT=true` en `index.html`, nueva compilación y quitar el piloto (como en M68).

**4 · Búsqueda completa en el cierre** (`regBuscaVC`, `vcRango`, `vcPintar`)
- Se calculan todas las coincidencias y se muestran las 8 primeras, con el botón «Ver todas (N)» para el resto.
- Orden:
  1. el nombre o el código empieza con lo escrito;
  2. todo lo escrito está en el nombre;
  3. solo en sinónimos: igual a un sinónimo > un sinónimo empieza con lo escrito > en cualquier parte.
  - Dentro de cada grupo, orden alfabético.
- Sin coincidencias exactas sigue la búsqueda de nombres parecidos de M72.

**MC-S22JKB**
- No está en la exportación del registro de las 10:02 del 28/12/2026 (795 casos): se registró después. No se tocó.
- El médico puede cerrarlo, o reabrirlo si ya lo cerró sin código. En la página oficial: GEN-NEO-531 con la base de la confirmación, y la metástasis en las notas (GEN-NEO-532 no corresponde, porque el primario se conoce). En el piloto: GEN-NEO-531 + «Metástasis a distancia» y sus sitios (probado con un caso de prueba).

**Verificación, antes del commit** (contra `HEAD` 2026-12-27a)
- `node --check` del script inline: OK.
- **Registro** (exportación del 28/12/2026 10:02, 795 casos, 491 cierres evaluables): los 10 primeros presuntivos de cada caso, con su puntaje, son idénticos en los 795; indicadores (aciertos, capítulos, por diagnóstico, fuera del motor, por médico, Crítico ER, RCP) idénticos.
- **`tests/equivalencia.spec.js`** (800 casos, `EQ_REPORTE=1`): 800 idénticos.
- **`v8.spec.js`, `v8_medicos`, `flujo.spec.js`, `m49.spec.js` y `sesion.spec.js`:** 61 aprobadas, 8 omitidas. Las 3 variantes WebKit de `v8_consola` fallan porque este equipo no tiene WebKit, igual que con `HEAD`.
- **Búsquedas** (página real):
  - «carcinoma de células escamosas» → 1.º GEN-NEO-531, 2.º Neoplasia oral;
  - «metástasis» → GEN-NEO-532;
  - «epidermoide», «SCC», «CCE», «escamoso» → GEN-NEO-531 y Neoplasia oral; «espinocelular» → GEN-NEO-531;
  - «cáncer» → GEN-NEO-532, GEN-NEO-531 y las 8 neoplasias con «cáncer» en los sinónimos (8 + «Ver todas (10)»);
  - «carcinoma» → 7 entradas; «tumor» → 8 + «Ver todas (16)»; «neoplasia» → 8 + «Ver todas (17)», que muestra las 17;
  - «erlichia» sigue encontrando Ehrlichiosis canina (M72).
- **Teléfono (390 × 844):** búsqueda, «Ver todas» y el campo de extensión del piloto sin desbordes ni errores de página.
  - Cierre de prueba en el piloto: GEN-NEO-531 + metástasis a distancia (pulmón, hueso) → `tests` = `{ext:"dist", ext_sitio:["pul","hue"]}`; en la exportación, «Metástasis a distancia (pulmón, hueso)».
  - Con «Localizada» los sitios se borran.
  - La página oficial no muestra el campo.
- **Catálogo frente al Excel v3.8** (código, capítulo, nombre y sinónimos de los 359 códigos): las entradas de M73 coinciden. Quedan las 10 diferencias de redacción que ya había entre `HEAD` y la v3.7 (FEL-HEP-MET-042, GEN-CIR-513, GEN-DEN-501, GEN-DEN-507, GEN-MUS-504, GEN-REP-506, GEN-TOX-519, GEN-TOX-521), de propuestas anteriores. No se tocaron: se pueden alinear en una próxima versión.

**Excel VetCIE-1 v3.8** (`scripts/vetcie/construir_v38.py`)
- Subido a OneDrive (`Documentos/Motor/VetCIE-1_HVCP_Clasificador_v3.8.xlsx`); la v3.7 no se editó.
- Cambios:
  - 2 filas nuevas completas (28 columnas) en «Clasificador Principal», en orden alfabético dentro del capítulo 02, con el formato de la fila vecina;
  - 2 filas en «Índice Alfabético» (renumerado, 359);
  - sinónimos de las 10 neoplasias (columna E del Clasificador y D del índice);
  - título, filtro y portada (capítulo 02: 32 → 34; total: 357 → 359; versión 3.8).
- Las demás hojas, el formato, las combinaciones y los anchos quedan iguales.
- La columna P de los códigos nuevos se escribió con el mismo criterio que las neoplasias fuera del motor (cirugía con la anestesia disponible, citología, referir), porque el motor no tiene tratamiento para ellos.
- CLAUDE.md sigue apuntando a la v3.7 hasta que la Dirección valide la v3.8.

## v8.0 — compilación 2026-12-27a · Sinónimos y aviso del cierre sin código; «Orina poco o nada» (M72) · 27/12/2026 · 13:22

Autorizada por la Dirección General el 27/12/2026, a partir del análisis del registro de ese día (793 casos, 490 cierres evaluables). La escala de dolor, también propuesta, queda fuera por decisión de la Dirección.

**1 · Cierres escritos a mano sin código**
- **Problema:** 19 cierres del registro se guardaron con texto libre, sin código VetCIE-1, y cuentan como fallos del motor. Casi todos tenían código en el catálogo (p. ej. «erlichia», «metritis», «luxación coxofemoral bilateral», «intoxicación por raticidas», «herida por cortopunzante», «dirofilaria», «muerte embrionaria»).
  - Causa: cuando el texto no coincidía con ningún nombre, el cierre lo guardaba sin avisar; y la búsqueda solo reconocía partes exactas de palabras («erlichia» no encontraba «Ehrlichiosis»).
- **Sinónimos del catálogo** (`VCIE`, y el Excel VetCIE-1 v3.7):
  - PER-INF-HEM-003 Ehrlichiosis canina: Erliquiosis;
  - GEN-TRA-480 Fractura o luxación: Luxación coxofemoral; Luxación de cadera;
  - GEN-REP-343 Endometritis: Metritis;
  - GEN-REP-245 Piometra: Metritis posparto;
  - GEN-TRA-524 Herida por corte, laceración o punción: herida infectada; púas de puercoespín;
  - PER-TRA-MIS-038 Traumatismo: Traumatismo por caída; Caída de altura;
  - GEN-CIR-508 Infección del sitio quirúrgico: Herida quirúrgica inflamada (y «ISQ incisional», que ya estaba en el Excel);
  - GEN-URI-335 Urolitiasis vesical: Microlitiasis vesical;
  - GEN-TOX-196 Intoxicación por rodenticidas: Raticidas; Veneno para ratas;
  - GEN-PAR-002 Amebiasis: Entamoeba histolytica;
  - GEN-PAR-190 Dirofilariasis: Dirofilaria; Gusano del corazón;
  - GEN-REP-505 Muerte fetal: Muerte embrionaria (y «momificación fetal», que ya estaba en el Excel).
- **Solo para el buscador** (`VC_SINON`, faltas de ortografía vistas): erlichia, erlichiosis, ehrlichia, erliquia; entamoeba hystolitica; raticida; corto punzante.
- **Búsqueda tolerante:** sin coincidencias exactas, el buscador del cierre y las sugerencias ofrecen nombres parecidos (`vcParecidos`): cada palabra de 5 letras o más se compara con el inicio de las palabras del catálogo que empiezan con la misma letra, con hasta 1 diferencia (5–6 letras) o 2 (7 o más). «parbo», «moquiyo» y «piometria» encuentran Parvovirosis, Moquillo y Piometra.
- **Aviso siempre:** al elegir «No está en VetCIE-1», el cierre muestra un aviso aunque no haya parecidos: el diagnóstico sin código no cuenta en los indicadores ni sirve para mejorar el motor; revisar la ortografía o buscar por otro nombre; sin diagnóstico confirmado, usar «Sin diagnóstico definitivo». El médico puede seguir y guardarlo sin código.
- Sin código equivalente en el catálogo (siguen como texto libre si el médico lo decide): atelectasia lobar, sospecha de insulinoma, arco aórtico derecho persistente, pólipos (sin localización), colecta uterina y paciente sano.
- Los 19 cierres ya guardados no se cambian.

**2 · «Orina poco o nada»** (bloque IIFE «M72», antes de `const ST = {`)
- **Problema:** 8 cierres de infección urinaria (GEN-URI-153 y su equivalente GEN-URI-027); ninguno en el top-3. En 5 se marcó «Orina poco o nada» (MC-KTJ3DA, MC-GWXDSL, MC-JYR3H6, MC-APGS6E, MC-9VJVUN), que el motor lee como oliguria (obstrucción, falla renal); el médico lo usaba también para la polaquiuria.
- **Cambio:**
  - el signo se llama «Orina poco o nada (poca orina en el día)»;
  - pregunta nueva cuando está marcado, «Cuando dice que orina poco, ¿qué se observa?»: poca orina en todo el día o no orina (oliguria o anuria) / orina muchas veces, en gotas o chorritos (polaquiuria) / intenta orinar y no le sale nada (esfuerzo sin resultado);
  - con «polaquiuria» o «esfuerzo sin resultado», el signo cuenta como ese signo. En hembras deja de contar como oliguria; en machos se suma sin quitarla, para que la obstrucción uretral siga en la lista;
  - la pregunta y «¿Vejiga a la palpación?» se muestran mientras el signo esté marcado;
  - sin respuesta, el signo se lee como hasta ahora.
- No cambian pesos, reglas ni diagnósticos.

**Verificación, antes del commit** (contra `HEAD` 2026-12-22a)
- `node --check` del script inline: OK.
- **Registro** (exportación del 27/12/2026, 793 casos, 490 cierres evaluables): 1.er lugar 302 → 302, top-3 370 → 370; ningún caso cambia. Ningún caso guardado tiene la pregunta nueva.
- **Efecto de la pregunta** en los 23 cierres con «Orina poco o nada», si el médico responde «polaquiuria» (el peor supuesto para los demás diagnósticos):
  - infección urinaria: MC-9VJVUN fuera de la lista → 1.º; MC-APGS6E fuera → 2.º; MC-JYR3H6 13.º → 6.º; MC-GWXDSL 9.º → 4.º; MC-KTJ3DA (gato macho) 5.º igual;
  - bajan un lugar: MC-F29BRD (obstrucción uretral) 1.º → 2.º, MC-SSALQ9 (urolitiasis uretral) 1.º → 2.º, MC-Q8RYRL (hiperplasia prostática) 4.º → 6.º;
  - las otras 7 obstrucciones uretrales siguen 1.ª.
- **Casos de ejemplo:** gato macho con «polaquiuria» sin palpar la vejiga: obstrucción uretral 1.ª (antes del ajuste para machos desaparecía de la lista); con vejiga distendida: obstrucción 1.ª (125). Perra con «polaquiuria»: cistitis 1.ª.
- **Buscador:** de los 19 textos del registro, 13 encuentran su código. De los 6 sin código equivalente: «pólipos» sugiere Pólipos nasales y «colecta uterina» Piometra del muñón y Maceración fetal; atelectasia e insulinoma no sugieren nada; «paciente sano» y «arco aórtico» solo dan coincidencias descartables.
- **`tests/escenarios_dx.mjs`:** sin cambios en ningún diagnóstico ni escenario (típico 93.9 % / 99.7 %; sin preguntas 66.0 % / 83.9 %); 0 errores de página.
- **`tests/equivalencia.spec.js`** (800 casos, `EQ_REPORTE=1`): top-5, lista de alta probabilidad y alertas sin cambios en los 800.
  - Los 800 difieren en la vista de signos, por el nombre nuevo de «Orina poco o nada».
  - 24 casos, todos con ese signo marcado, difieren además en puntajes y en la SOAP, por la pregunta nueva y la de la vejiga.
- **`v8.spec.js`, `flujo.spec.js` y `sesion.spec.js`:** 44 aprobadas, 5 omitidas.

**Excel VetCIE-1 v3.7** (`scripts/vetcie/construir_v37.py`)
- Subido a OneDrive (`Documentos/Motor/VetCIE-1_HVCP_Clasificador_v3.7.xlsx`); la v3.6 no se editó.
- Cambian solo 26 celdas: los sinónimos de los 12 diagnósticos en «Clasificador Principal» (columna E) y en «Índice Alfabético» (columna D), el título y la portada. Formato y demás hojas iguales.
- Los 12 sinónimos coinciden con `index.html`. CLAUDE.md apunta a la v3.7.

## v8.0 — compilación 2026-12-22a · «Dolor agudo no controlado» con dolor ausente o leve en el examen (M71) · 22/12/2026 · 12:58

Autorizada y mandada a publicar por la Dirección General el 22/12/2026, en el análisis programado de las 10:35. Casos de origen: MC-WVQ4VB, MC-FCRAS5, MC-NPEPPW y MC-NHM5TS.
- **Cambio** (bloque IIFE «M71», antes de `const ST = {`): «dolor_pseudo» (GEN-SIS-467) suma la regla `["dolorx",["0","1"],-25]`. Con dolor 0 o 1 en el examen resta 25 puntos. No cambia ningún otro diagnóstico, peso ni regla.
- **Motivo:** con la compilación 2026-12-21b, «Dolor agudo no controlado» quedaba 1.º en 4 cierres del registro y no se confirmaba en ninguno:
  - MC-WVQ4VB: hernia diafragmática, dolor 1;
  - MC-FCRAS5: fractura, dolor 1;
  - MC-NPEPPW: anaplasmosis;
  - MC-NHM5TS: ehrlichiosis, dolor 0.

**Verificación, antes del commit** (contra `HEAD` 2026-12-21b)
- `node --check` del script inline: OK.
- **Registro** (exportación del 22/12/2026 a las 10:02; 496 casos desde el inicio del análisis, 332 cierres evaluables):
  - 1.er lugar 206 → 207; top-3 258 → 258.
  - Mejoran: MC-NHM5TS (2.º → 1.º), MC-QKJAFE (4.º → 3.º) y MC-GWXDSL (10.º → 9.º).
  - Bajan, como se anticipó y aprobó: MC-E36RTU (2.º → 5.º) y MC-L62LRL (5.º → fuera de la lista). Los dos se cerraron como «dolor agudo» con dolor 0 en el examen; la sección de M52 ya los considera cierres inconsistentes.
  - «Dolor agudo» queda 1.º en 5 casos del registro, antes en 11. Cambia el 1.er lugar en 6 casos (MC-WVQ4VB, MC-Q8S8Y7, MC-VLDG9T, MC-FLP8GY, MC-NHM5TS y MC-E67HN3).
- **`tests/equivalencia.spec.js` contra HEAD (800 casos, `EQ_REPORTE=1`):** 781 idénticos y 19 distintos.
  - Los 19 tienen dolor 0 o 1 en el examen. Solo baja el puntaje de «dolor_pseudo»; ningún otro diagnóstico cambia de puntaje.
  - Cambia el top-5 en 2: n.º 216 (dolor_pseudo 85 → 60, peritonitis pasa a 1.ª) y n.º 613 (dolor_pseudo 75 sale del top-5 y de la lista de alta).
  - La lista de alertas no cambia en ningún caso.
- **`tests/v8.spec.js`:** 41 aprobadas y 1 fallida. La fallida es la prueba del Excel, porque la nube no descarga la biblioteca XLSX de cdnjs; también falla con la compilación 2026-12-21b.
- El Excel VetCIE-1 no requiere cambios: no cambian códigos, nombres, sinónimos ni tratamientos.

## v8.0 — compilación 2026-12-21b · Corrección de M70: se quita el peso sapo·estado mental alterado (M70b) · 21/12/2026 · 12:52

Autorizada por la Dirección General el 21/12/2026.
- **Cambio:** en el bloque M70 se quita solo `S("sapo","ment",10)`. Los otros 49 pesos de M70 y el resto del motor no cambian.
- El sapo no tenía peso para `ment` antes de M70 (verificado en el motor cargado de 2026-12-19c), y así queda.
- **Motivo:**
  - En `tests/escenarios_dx.mjs`, escenario «sin preguntas», la rabia bajó en el top-3 de 92 a 16 de 180 combinaciones (51.1 → 8.9 %).
  - Lo causaba solo este peso: con estado mental alterado, sialorrea, paresia, convulsiones y ataxia, el sapo sumaba +10 y sacaba a la rabia del 3.er lugar.
  - El VetCIE-1 v3.6 da «frecuente» al conjunto de signos neurológicos (ataxia, nistagmo, desorientación, estupor), no al estado mental por separado. Es el mismo tipo de frecuencia ambigua que ya se excluyó en otros 6 pesos de M70.
- **Pancreatitis, escenario «sin preguntas»** (83.3 → 16.7 % en 1.er lugar con M70): no es un defecto del motor y no se corrige.
  - El escenario ahora incluye fiebre porque M70 le dio peso, y con ese mismo paciente la compilación 2026-12-19c da el mismo resultado.
  - Según la medición de la Dirección, con los signos antiguos M70 da 150 de 180 en 1.er lugar, igual que antes. El top-3 es 100 % en ambos casos.

**Verificación, antes del commit** (contra `HEAD` 2026-12-21a)
- `node --check` del script inline: OK. En el motor cargado quedan 49 pesos de M70; sapo·ment sin peso.
- **Registro** (exportación del 21/12/2026, 712 casos, 440 con cierre evaluable):
  - frente a 2026-12-21a: 1.er lugar 271 → 271, top-3 336 → 336; ningún caso cambia de posición ni de 1.er lugar;
  - frente a 2026-12-19c: 271 → 271 y 336 → 336.
- **`tests/escenarios_dx.mjs`:**
  - rabia, sin preguntas: top-3 8.9 → 51.1 % (16 → 92 de 180), igual que en 2026-12-19c;
  - sapo, sin preguntas: 1.º en las 180 combinaciones, antes y después;
  - ningún otro diagnóstico cambia;
  - totales: típico top-1 93.9 %, top-3 99.7 % (iguales); sin preguntas top-1 66.0 %, top-3 83.6 → 83.9 %.
- **Simulación por perfiles** (`tests/simulacion_motor.mjs 1384 HEAD`): top-1 76.5 % y top-3 92.1 %, sin cambios; ningún perfil mejora ni empeora.
- **`tests/equivalencia.spec.js` contra HEAD (2026-12-21a; 800 casos, `EQ_REPORTE=1`):** 799 idénticos y 1 distinto.
  - El caso distinto (n.º 37): el sapo (42) sale del 3.er lugar de la lista, sin cambio en el 1.º (estreñimiento 90).
  - Lista de alta probabilidad y alertas: sin cambios.
- **`v8.spec.js`, `flujo.spec.js` y `sesion.spec.js`:** 44 aprobadas, 5 omitidas.
- El Excel VetCIE-1 no requiere cambios: no cambian códigos, nombres, sinónimos ni tratamientos.
## Exportación: Excel dividido por meses y comprimido; la nube reemplaza a la PC · 21/12/2026 · 12:50

Autorizado por la Dirección General el 21/12/2026, después de la prueba en paralelo nube frente a PC del 15 al 18/12/2026 (evaluación en `Registro del motor/prueba_nube/Evaluacion_prueba_paralelo_2026-12-15_al_18.md`). Sin código de caso de origen. **El motor no cambia:** `index.html`, `MC_BUILD` y `version.json` siguen igual.

**Cambio** (`scripts/exportar_registro.mjs`)
- `Registro_Motor_Clinico_HVCP.xlsx` ahora tiene solo el **mes en curso**. Además, en `meses/` hay un Excel por mes (`Registro_Motor_Clinico_HVCP_AAAA-MM.xlsx`), según la fecha del caso en hora de El Salvador. Todos los libros tienen las mismas hojas que antes; los indicadores de cada libro son los de su mes.
- `historico/` guarda la copia del día del Excel del mes en curso.
- Los Excel se escriben **comprimidos**: SheetJS los guardaba sin comprimir.
- El log agrega «Excel por meses (n)».
- Motivo: el libro con todo el registro llegó a 7,52 MB y ya no cabía en el límite de ~7 MB con que la tarea en la nube sube archivos a OneDrive.

**Verificación** con el registro real (21/12/2026, 715 casos):
- Noviembre: 305 casos, 1,00 MB. Diciembre: 410 casos, 1,35 MB. 305 + 410 = 715, igual que `registro.json`.
- El libro de noviembre comprimido y el mismo sin comprimir tienen el mismo contenido en las 8 hojas. La única fila distinta es «Generado».
- Antes, el libro de diciembre sin comprimir pesaba 4,39 MB.

**Otros**
- `README.md` y la nota del tablero (`scripts/tablero/generar_tablero_html.py`) mencionan los Excel por mes.
- `docs/tarea_nube_oficial.md`: instrucción de la tarea oficial en la nube (10:01 y 16:01), que exporta y analiza en la carpeta real.
- La tarea de Windows de la PC queda solo como respaldo manual. Pendiente para la Dirección General:
  - crear la rutina en la nube;
  - quitar en la PC la tarea «HVCP Motor - Exportar registro» y la tarea de Claude «hvcp-analisis-diario-motor».

## v8.0 — compilación 2026-12-21a · Lote 1 del VetCIE-1 v3.6: 50 pesos de signos con frecuencia publicada (M70) · 21/12/2026 · 12:02

Autorizada por la Dirección General el 21/12/2026. Origen: frecuencias de signos publicadas en el VetCIE-1 v3.6 (sin código de caso de origen).

**Cambio** (bloque IIFE «M70», antes de `const ST = {`)
- Solo pesos positivos en `s` de diagnósticos existentes, con la escala aprobada: +10 «frecuente» (> 50 %), +5 «común» (20–50 %).
- Cada peso se aplica solo si el diagnóstico no tiene peso positivo para ese signo. Antes del cambio, ninguno de los 50 tenía peso.
- No cambian `k`, `r`, `need` ni otros pesos. Tampoco DX, SIGNS, QS, MOTIVOS, fluidoterapia, tratamientos, medicamentos, exámenes ni la SOAP.
- **Pesos:**
  - ge_aguda: hemq 5, anor 5, letar 5;
  - shga: hemat 5;
  - intusus: masaab 5, pesop 10, letar 10;
  - hepatopatia: mel 5, pupd 5;
  - enc_hep: pupd 5;
  - hipotir: alop 10;
  - lepto: dabd 5, taqp 5;
  - tea: arrit 10, taqp 10;
  - rodent: dist 5;
  - estructural: paresia 5;
  - permetrina: atax 5, hiperest 5, fieb 5;
  - sapo: ment 10;
  - linfoma_med: pupd 10, anor 10, vom 5;
  - parvo: pali 5, tlc 5;
  - pancreatitis: fieb 5;
  - colangitis: diar 5, letar 10;
  - ahim: anor 10, fieb 5, vom 5;
  - moquillo: anor 5, letar 10, vom 5;
  - metilx: fieb 5;
  - xilitol: letar 5;
  - uvas: anor 5;
  - golpe_calor: letar 5;
  - temblor: fieb 5;
  - neo_esplen: colap 5;
  - thc: fieb 5, letar 10, vom 5;
  - neo_uri: anor 5, letar 5;
  - poliartritis: anor 5;
  - barro_biliar: letar 5;
  - coral: vom 5;
  - himen: disn 5.
- **Excluidos a propósito:**
  - sepsis·taqp: hace bajar a la neumonía bacteriana de MC-D7QJN2 y al shock hipovolémico de MC-BZ66VN;
  - metaldehido·atax: desplaza al síndrome de temblor;
  - miastenia·tos, coral·atax, taponamiento·ascitis, permetrina·hipot, pancreatitis·hipot y tea·hipot: frecuencia ambigua o ya cubierta por M67.

**Verificación, antes del commit**
- `node --check` del script inline: OK. Los 50 pesos quedan aplicados en el motor cargado.
- **Registro** (exportación del 21/12/2026, 712 casos, 440 con cierre evaluable; compilación 2026-12-19c frente a M70):
  - 1.er lugar 271 → 271, top-3 336 → 336 (igual que la medición previa de la Dirección).
  - Cambia la posición del cierre en 5 casos, todos fuera del top-3 antes y después:
    - MC-U5GKTG 4.º → 5.º;
    - MC-25375V 4.º → 5.º;
    - MC-38VGBW 7.º → 8.º;
    - MC-CN3GM9 10.º → 11.º;
    - MC-29ARUZ: el cierre no está en la lista, antes ni después.
  - MC-N5Z6T5 no cambia de posición: cierre 3.º, pero el 1.er lugar pasa de sepsis a colangitis.
  - **Cambian de 1.er lugar 8 casos:**
    - MC-29ARUZ: pancreatitis → gastroenteritis aguda;
    - MC-JFAUFQ: tétanos → moquillo;
    - MC-N5Z6T5: sepsis → colangitis;
    - MC-84JXE5: pancreatitis → colangitis;
    - MC-89V2EU: leptospirosis → moquillo;
    - MC-JJA8P7: SHGA → gastroenteritis aguda;
    - MC-AWUGAQ: ICC → leptospirosis;
    - MC-3JERVF: giardiasis → gastroenteritis aguda.
- **Simulación por perfiles** (`tests/simulacion_motor.mjs 1384 HEAD`, 173 perfiles × 8):
  - top-1 76.0 → 76.4 %, top-3 91.8 → 92.1 %.
  - Mejoran colangitis, AHIM, xilitol, THC y coral. Empeora sapo, 100 → 87.5 %.
  - La medición previa de la Dirección (947 → 947, top-3 1167 → 1166) usó otro generador de casos, por eso las cifras no coinciden.
  - Con 3000 casos: 75.1 → 75.5 % y 91.4 → 91.6 %. Mejoran 7 perfiles; empeoran rabia (58.8 → 52.9 %) y sapo (88.2 → 82.4 %).
- **`tests/escenarios_dx.mjs`:**
  - típico: top-1 94.3 → 93.9 %, top-3 99.8 → 99.7 %;
  - sin preguntas: top-1 66.2 → 66.0 %, top-3 82.7 → 83.6 %.
  - Típico, bajan en top-1 (siguen en el top-3):
    - gastroenteritis aguda 100 → 86.1 %: el cachorro da parvovirosis;
    - neoplasia esplénica 83.3 → 66.7 %: frente a hemoabdomen;
    - torsión esplénica 75 → 58.3 %: frente a intususcepción y neoplasia esplénica;
    - barro biliar 75 → 50 %: frente a colangitis.
  - Típico, suben: SHGA 88.9 → 100 %, xilitol 77.8 → 83.3 %, neoplasia urinaria 93.3 → 100 %.
  - Sin preguntas: pancreatitis 83.3 → 16.7 % en top-1 (sigue 100 % en el top-3); rabia 51.1 → 8.9 % en top-3.
- **`tests/equivalencia.spec.js` contra HEAD (2026-12-19c; 800 casos, `EQ_REPORTE=1`):**
  - 345 casos con algún puntaje distinto;
  - 139 con otro top-5, 17 con otro 1.er lugar;
  - 81 con otra lista de alta probabilidad.
  - Alertas: 5 casos, solo en los avisos informativos «Pregunta que más ayuda a diferenciar» y «Resultados que pueden cambiar el diagnóstico». Ninguna alerta clínica cambia.
- **`v8.spec.js`, `flujo.spec.js` y `sesion.spec.js`:** 44 aprobadas, 5 omitidas.
- El Excel VetCIE-1 no requiere cambios: no cambian códigos, nombres, sinónimos ni tratamientos.

## v8.0 — compilación 2026-12-19c · SNAP moquillo (distemper) en los exámenes del cierre (M69) · 19/12/2026 · 17:50

Autorizada por la Dirección General el 19/12/2026 («Aprueba M69» y luego «Publica»; propuesta de la tarea programada de las 16:35, numerada M69 porque M68 ya estaba usada). Caso de origen: MC-UQDKVD (moquillo confirmado por laboratorio; el resultado solo pudo escribirse en «Otros» como «DISTEMPER»). **No cambia ningún puntaje.**
- **Cierre:** nuevo examen «SNAP moquillo (distemper)» (`tests.moq`, Positivo/Negativo) en `LABT`, después del SNAP parvovirus.
  - Solo se ofrece en perros (`LABT_SP`); en un gato aparece solo si ya tiene resultado.
  - Sube a «Exámenes del caso» cuando el motor lo recomendó (`snap_distemper` en `LB_LABT`) o con base «Laboratorio»; cuenta como prueba para el aviso M10 (`PRU`).
- **`regDatosCierre()`:** el resultado pasa al motor como «Moquillo positivo/negativo» (`virq` = `dpos`/`dneg`), sumado a lo que ya tenga `virq` si el par de moquillo no estaba respondido. En gatos no se envía.
- **Exportación:** columna «SNAP moquillo (distemper)» en la hoja «Casos» (sale de `LABT`) y su fila en «Diccionario».
- El Excel VetCIE-1 no requiere cambios: no cambian códigos, nombres, sinónimos ni tratamientos.

**Verificación, antes del commit**
- `node --check` del script inline: OK.
- **Registro (437 casos desde el 27/11/2026, 2026-12-19b frente a 2026-12-19c):** sin diferencias en la lista ordenada, la lista de alta probabilidad ni la simulación con los datos del cierre.
- **Prueba funcional:** MC-UQDKVD con SNAP moquillo positivo en el cierre → `virq` = [«Parvovirus positivo», «Moquillo positivo»] y moquillo pasa de 2.º a 1.º. Con parvo positivo y moquillo negativo → [`ppos`, `dneg`]. En gato no se envía nada. El examen aparece en el cierre de un perro y no en el de un gato.
- **`tests/equivalencia.spec.js` contra HEAD (2026-12-19b; 800 casos, `EQ_REPORTE=1`):** 800 idénticos, 0 distintos.
- **`tests/v8.spec.js` y `tests/m49.spec.js`:** 55 de 56 pasan. Falla solo «Excel: columnas nuevas…», porque en la nube no se puede descargar la biblioteca XLSX de cdnjs; falla igual con la compilación 2026-12-19b.

## v8.0 — compilación 2026-12-19b · M68 pasa a la versión oficial: parvovirosis frente a gastroenteritis parasitaria en cachorros sin vacunas; vacunación en el registro · 19/12/2026 · 17:00

La Dirección General autorizó el 19/12/2026 publicar como versión oficial la prueba piloto 2026-12-19b-piloto (sección siguiente). Caso de origen: MC-CPMP3P.
- El `index.html` oficial es idéntico al del piloto; solo cambian la compilación y la ruta de `config.js`.
- `version.json` pasa a 2026-12-19b; «Nuevo paciente» actualiza los dispositivos.
- `piloto/index.html` vuelve a ser una página que redirige a la versión oficial; se eliminó `piloto/version.json`.
- Desde ahora la exportación diaria de la PC (`scripts/exportar_registro.mjs`, que usa el `index.html` oficial) incluye «Vacunación» y «Protección vacunal» en «Casos», y `vac`, `vp`, `vpl`, `vr` en «Matriz ML».

**Verificación, antes del commit**
- `node --check` del script inline: OK.
- **`tests/equivalencia.spec.js` contra HEAD (2026-12-19a; 800 casos, `EQ_REPORTE=1`):** el mismo resultado que en el piloto.
  - Los 800 difieren solo en «respuestas» (claves `m68_*`), y 1 caso además en el puntaje.
  - Top-5, lista de alta probabilidad y alertas: sin cambios.
- Las demás pruebas son las del piloto (sección siguiente).
- El Excel VetCIE-1 no requiere cambios: no cambian códigos, nombres, sinónimos ni tratamientos.

## v8.0 — compilación 2026-12-19b-piloto · parvovirosis frente a gastroenteritis parasitaria en cachorros sin vacunas; vacunación en el registro (M68) · 19/12/2026 · 16:40 · prueba piloto

Pedida por la Dirección General el 19/12/2026. La tarea pide publicar directo solo con autorización expresa; sin ella, **se publica como prueba piloto** en https://mrogelchivopets-crypto.github.io/hvcp-motor-clinico/piloto/
- Los archivos del piloto son `piloto/index.html` (con `../config.js`) y `piloto/version.json`.
- El `index.html` oficial y su `version.json` (2026-12-19a) **no cambian**.
- Los casos del piloto van al mismo registro, con la compilación «2026-12-19b-piloto».

**Caso de origen:** MC-CPMP3P (19/12/2026, compilación 2026-12-18a).
- Paciente: canino < 6 meses, 2.5 kg, deprimido u obnubilado.
- Signos: vómito, diarrea, dolor abdominal, anorexia y letargo; sin desparasitación reciente ni contacto con enfermos.
- El motor dio 1.º gastroenteritis parasitaria (95) y 2.º parvovirosis (88). El cierre fue parvovirosis, confirmada por SNAP positivo.

**Evaluación**
- La vacunación sí se tomó en cuenta: parvovirosis +35 «Sin protección vacunal» y +30 «Cachorro < 6 meses». Perdió porque:
  - la gastroenteritis parasitaria sumó +10 «Paciente estable» pese a la depresión;
  - la parvovirosis no ganaba puntos por la depresión ni por su cuadro clásico.
- **Reconstrucción:** el caso no está en la exportación disponible (18/12), y leerlo en línea exige iniciar sesión en el registro de producción. Se reconstruyó con los datos de la tarea, un examen físico normal y la respuesta «Pasiva, sin esfuerzo (regurgitación)» a «¿Cómo expulsa la comida?».
  - Con la compilación 2026-12-18a reproduce exactamente los puntajes registrados: 95/88 con «Sin vacunas», «Antirrábica sola» o «Más de 1 año sin vacunas», y 95/73 con «Esquema al día».
  - Con 2026-12-19a queda empatado 95/95, con la parvovirosis 1.ª.
- **Registro:** todos los casos guardan la vacunación en `ent.vac` (619 de 619 en la exportación del 18/12). Lo que faltaba era exportarla.

**Reglas** (bloque IIFE «M68», antes de `const ST = {`)
- **Claves derivadas** (envoltura de `answers()`):
  - `m68_conc`: estado de conciencia, o «nr» si no se registró;
  - `m68_vda`: vómito + diarrea + anorexia o letargo, en < 1 año;
  - `m68_cnv`: < 1 año (`e0`/`e1`), sin protección vacunal (`vp` o `vpl` = `noprot`), con vómito y diarrea;
  - `m68_ddep`: deprimido u obnubilado o estupor, con vómito y diarrea;
  - `m68_djov`: lo mismo que `m68_ddep`, en < 1 año.
- **Parvovirosis:**
  - `m68_djov` +15 «Depresión del estado de conciencia: compromiso sistémico»;
  - `m68_vda` +10 «Vómito y diarrea con anorexia o letargo: cuadro de parvovirosis»;
  - `m68_cnv` +10 «Cachorro sin vacunas con vómito y diarrea: parvovirosis hasta descartarla con SNAP».
- **Panleucopenia felina:** las mismas tres reglas, con `vpl` y gatitos.
- **Gastroenteritis parasitaria:**
  - «Paciente estable» +10 solo si el paciente está alerta o no se registró la conciencia;
  - `m68_ddep` −10 «Depresión con vómito y diarrea: descartar parvovirosis primero»;
  - no cambian las reglas de desparasitación ni de edad.
- **Alerta roja** con `m68_cnv`:
  - perro: «Cachorro sin vacunas con vómito y diarrea: realizar SNAP parvo antes de dar el alta; manejar en el área de aislamiento hasta tener el resultado»;
  - gato: la misma alerta con la prueba rápida de panleucopenia.
- **Ajustes respecto de la tarea** (medidos en el registro):
  - La depresión (+15) se limita a < 1 año con vómito y diarrea. Sin esa condición, la parvovirosis pasaba a 1.ª en adultos con ERC o shock y en un juvenil que solo vomitaba: MC-WGSB74 (ERC 1.º → 2.º), MC-6VPVW7, MC-SK83FH y MC-8RLVLC.
  - «Vómito y diarrea con anorexia o letargo» (+10) también se limita a < 1 año. En el perro adulto MC-M4A78Q sacaba la gastroenteritis aguda del top-3.
  - El estado de conciencia «estupor» se llama `estupor` en el motor, no `est`.
- **Desempate (punto 4) — no se cambia:**
  - Con igual puntaje, el motor ya desempata por hallazgos a favor y luego por gravedad (`prio`). No hay tope de puntaje: el puntaje visible es el mismo que el interno.
  - Se probó poner la gravedad primero. En el registro bajaba el top-1 de 234 a 230 y el top-3 de 294 a 293:
    - pierden MC-5GJPWF (gastroenteritis aguda), MC-ZX78HR (ERC frente a piometra), MC-HAQ7YA (IVDD frente a tétanos), MC-PSB3AV (hemoparásitos frente a sepsis) y MC-QM5CCC (gastroenteritis parasitaria frente a panleucopenia);
    - gana MC-5RFTUJ.
  - Por eso queda el orden actual.

**Vacunación en el registro y en el Excel** (`regLibro()`; la exportación diaria `scripts/exportar_registro.mjs` usa la misma función)
- **Hoja «Casos»:** columnas «Vacunación» (opciones marcadas, p. ej. «Sin vacunas») y «Protección vacunal» (Protegido, Incompleta, Sin protección o Desconocida, según `vp` en el perro y `vpl` en el gato), después de «Estado de conciencia».
- **«Matriz ML»:** columnas `vac` (claves de `ST.vac` unidas por «+»), `vp`, `vpl` y `vr`, al final, para no mover las columnas existentes.
- **«Diccionario»:** tres entradas nuevas.
- La protección se calcula desde `ent.vac` con la misma lógica que `vacStatus()`. Si un caso no guardó la vacunación, las columnas quedan vacías.
- **Exportación de prueba** con el registro del 18/12: 619 casos con vacunación.
  - «Sin protección» 386, «Protegido» 157, «Incompleta» 76.
  - Sin errores en la página.
- El tablero solo muestra la especie del paciente, así que no se le agregaron columnas.
- **Importante:** la exportación diaria de la PC usa el `index.html` oficial. Las columnas de vacunación aparecerán en el Excel del registro cuando M68 pase a la versión oficial.

**Verificación** (antes del commit, contra `HEAD` 2026-12-19a)
1. **Código:** `node --check` del script inline: OK.
2. **MC-CPMP3P reconstruido:**

   | Vacunación | 2026-12-18a | 2026-12-19a | M68 |
   |---|---|---|---|
   | Sin vacunas | gastroenteritis parasitaria 95, parvovirosis 88, coccidiosis 70 | parvovirosis 95, gastroenteritis parasitaria 95, coccidiosis 70 | parvovirosis 130, gastroenteritis parasitaria 75, coccidiosis 70 (margen 55) |
   | Esquema al día | gastroenteritis parasitaria 95, parvovirosis 73 | gastroenteritis parasitaria 95, parvovirosis 80 | parvovirosis 105, gastroenteritis parasitaria 75 |

   La alerta roja aparece con «Sin vacunas» en el cachorro y en el gatito. No aparece con «Esquema al día» ni en el adulto.
3. **Registro completo** (exportación del 18/12, 619 casos y 383 evaluables):
   - top-1 236 → 236, top-3 297 → 296.
   - Parvovirosis: 9 de 9 en el top-1, antes y después.
   - Gastroenteritis parasitaria: 6 de 9 en el top-1, antes y después; top-3 de 9 a 8.
   - Panleucopenia: 19 de 22 en el top-1, igual.
   - MC-CPMP3P y los casos posteriores al 18/12 no están en esta exportación.
   - **Revisados uno por uno:**
     - MC-8RLVLC 1.º → 1.º;
     - MC-U3Q5VV 1.º → 1.º;
     - MC-XEL4XD 1.º → 1.º;
     - MC-ZQ33QB 1.º → 1.º;
     - MC-QM5CCC 1.º → 1.º, empatada con la panleucopenia en 90;
     - MC-25375V 3.º → 4.º. Es un cachorro sin vacunas, deprimido, con diarrea hemorrágica y shock compensado, sin SNAP parvo en el cierre. La regla −10 pedida actúa como se buscaba.
   - **Cambian de 1.º:**
     - MC-KDBDUF, sin cierre: gastroenteritis parasitaria → parvovirosis;
     - MC-3MLE88: leptospirosis → parvovirosis. El cierre es hemoparásitos y sigue 6.º; no gana ni pierde.
4. **`tests/equivalencia.spec.js`** (800 casos, `EQ_REPORTE=1`):
   - los 800 difieren solo en «respuestas», por las claves derivadas `m68_*`, y 1 caso en el puntaje;
   - top-5, 1.er lugar, lista de alta probabilidad y alertas: sin cambios.
5. **Simulación del VetCIE-1:**
   - Sin los archivos de M64, se usó la sustituta de M66: `scripts/vetcie/sim_proxy.mjs`, 504 casos.
   - Top-3 sin cambios: v3.2 D 87, v3.3 D 92, v3.3 E 160.
   - Top-1 sin cambios, salvo E 135 → 134: intususcepción 1.º → 2.º.
6. **Casos publicados (34):** top-1 20 → 20, top-3 25 → 25.
7. **`tests/escenarios_dx.mjs`:**
   - típicos: top-1 94.5 → 94.3 %, top-3 99.8 % igual;
   - sin preguntas: top-1 66.4 → 66.2 %.
   - Bajan en top-1, por el cachorro deprimido con vómito y diarrea, que ahora da parvovirosis:
     - típico: gastroenteritis parasitaria 100 → 83.3 % y SHGA 100 → 88.9 %;
     - sin preguntas: pancreatitis 100 → 83.3 % y Addison 58.3 → 50 %.
   - Top-3: igual en todos, salvo gastroenteritis parasitaria sin preguntas, 41.7 → 36.1 %.
   - 0 errores de página.
8. **Suite de interfaz** (`v8.spec.js`, `flujo.spec.js`, `sesion.spec.js`, Chromium): 44 aprobadas, 5 omitidas.
9. **Piloto:** `/piloto/` carga `../config.js`, muestra la compilación 2026-12-19b-piloto y no tiene errores.

- El Excel VetCIE-1 no requiere cambios: no cambian códigos, nombres, sinónimos ni tratamientos.
- **Para pasar a la versión oficial**, con autorización de la Dirección General:
  - copiar el motor del piloto a `index.html`, con `config.js` y `MC_BUILD` 2026-12-19b, y actualizar `version.json`;
  - volver a dejar `piloto/` como redirección, como en M63.

## VetCIE-1 · 19/12/2026 · v3.6: diagnósticos «para validar» validados por la Dirección · 12:58

Pedida por la Dirección General el 19/12/2026 («Sí, crea la v3.6 con los 88 validados»). **No cambia el motor.**
- **Excel:** nueva `VetCIE-1_HVCP_Clasificador_v3.6.xlsx`, subida a OneDrive `Documentos/Motor/` el 19/12/2026. La v3.5 no se editó.
  - Se genera con `scripts/vetcie/construir_v36.py` sobre la v3.5.
- **Qué cambia:** la columna AB («Estado de revisión») de 88 diagnósticos pasa de «para validar» a «validado por la Dirección (19/12/2026)»:
  - 22 «revisado; para validar por la Dirección» de M66;
  - 65 «revisado con poca evidencia; para validar por la Dirección» de M66;
  - GEN-NEO-530 «revisado y para validar» de M67.
- **Estados resultantes (357):**
  - revisado: 181;
  - revisado con poca evidencia: 88;
  - revisado; validado por la Dirección: 23;
  - revisado con poca evidencia; validado por la Dirección: 65.
- **Comprobado celda por celda:** solo cambian esas 88 celdas y la versión del título y de la portada. Las demás columnas, hojas, el formato y las combinaciones quedan iguales.
- `CLAUDE.md`: la versión vigente pasa a la 3.6.

## VetCIE-1 · 19/12/2026 · v3.5 validada como versión vigente · 10:05

La Dirección General validó la v3.5 el 19/12/2026 («valida la v3.5 y actualiza CLAUDE.md»).
- `CLAUDE.md` pasa de la v3.2 a `Documentos/Motor/VetCIE-1_HVCP_Clasificador_v3.5.xlsx`, versión vigente 3.5. Es la base del motor desde ahora.
- El Excel no se modificó: la v3.5 queda tal como se subió.
- La columna AB («Estado de revisión») conserva los rótulos de la revisión: 87 diagnósticos «para validar por la Dirección» (M66) y GEN-NEO-530 «revisado y para validar» (M67). Cambiarlos exige una versión nueva del Excel.

## VetCIE-1 · 19/12/2026 · v3.5: columna Y con los signos nuevos de M67 · 09:44

Pedida por la Dirección General el 19/12/2026 («actualiza la columna Y del Excel con los signos nuevos»). **No cambia el motor.**
- **Excel:** nueva `VetCIE-1_HVCP_Clasificador_v3.5.xlsx`, subida a OneDrive `Documentos/Motor/` el 19/12/2026. La v3.4 no se editó.
  - Se genera con `scripts/vetcie/construir_v35.py` sobre la v3.4 y `docs/vetcie/datos/m67_signos_nuevos_motor.json` (pesos de los signos nuevos en el motor 2026-12-19a).
- **Qué se agregó:** los 8 signos de M67 (`taquic`, `polaq`, `estorn`, `propio`, `ceguera`, `hifema`, `horner`, `miocl`).
  - Van a la columna Y («Claves del motor») de 84 filas: 91 claves en total (taquicardia 28, hifema o uveítis 15, ceguera 14, estornudos 11, polaquiuria 8, propioceptivos 7, Horner 5, mioclonías 3).
  - Una clave entra si la columna Z de la fila nombraba el signo, o si el motor le da peso positivo en ese diagnóstico.
  - Solo por el peso del motor entran 7: anafilaxia, ICC, golpe de calor y taquicardia; prostatitis y urolitiasis uretral, polaquiuria; trauma craneoencefálico, Horner; rodenticidas, hifema.
- **Columna Z («Signos sin clave en el motor»):** salen los 84 ítems que ahora tienen clave.
  - Cuando el signo nuevo los cubre solo en parte, queda lo que sigue sin clave. Por ejemplo, «Uveítis o coriorretinitis» → «Coriorretinitis», y «Soplo anémico con taquicardia» → «Soplo anémico».
  - **No se tocan:**
    - «Estornudo inverso», que no es el signo estornudos;
    - la ceguera transitoria de la fase postictal (epilepsia y crisis convulsiva), que llevaría a marcar ceguera en una epilepsia.
- **Comprobado celda por celda:** solo cambian las columnas Y y Z de esas filas y la versión del título y de la portada. Las demás columnas, hojas, el formato y las combinaciones quedan iguales.
- **Detalle por fila:** `docs/vetcie/datos/v35_columnaY.json`.
- `CLAUDE.md` sigue en 3.2 hasta que la Dirección valide la v3.3–v3.5.

## v8.0 — compilación 2026-12-19a · Propuestas 1–10 de la revisión de signos del VetCIE-1 v3.3 (M67) · 19/12/2026 · 08:33

Autorizada por la Dirección General el 19/12/2026 («aplica las propuestas 1 a 10 al motor»), con publicación en la versión oficial. Las propuestas salen de `docs/vetcie/revision_signos_v3.3.md` (M66).
- **Dónde va:** bloque IIFE «M67», antes de `const ST = {`.
- **Mecanismos del bloque:** signos nuevos, pesos `s`, signos de entrada `k`, reglas `r` y `need`. Incluye:
  - envoltura de `exDerive()`, que deriva la taquicardia de la FC;
  - envoltura de `scoreDx()` en la primera llamada, para los ajustes de leptospirosis y miastenia que el código redefine después de `const ST`.
- **Fuera del bloque:**
  - `EXCTRL.taquic`;
  - código nuevo GEN-NEO-530 en `VCIE` (357 códigos);
  - alerta amarilla de fractura de pelvis en `renderAlerts`.

**Cambios**
- **P1 · Signo «taquicardia» (`taquic`).**
  - Se deriva de la FC (gato > 220; cachorro > 220; perro < 10 kg > 180; otros > 160) y queda bloqueado por el examen, como la bradicardia.
  - Pesa en 25 diagnósticos: metilxantinas, THC, escorpionismo, metaldehído, otros tóxicos, shock, sepsis, dolor, hemoabdomen, hipertiroidismo, arritmia, taponamiento, ICC, golpe de calor, anafilaxia y otros.
  - THC `brad` baja de 10 a 5.
- **P2 · Reglas repetidas unidas en una con el peso neto:**
  - Addison (especie gato);
  - lipidosis (duración y condición corporal);
  - micoplasmosis felina (garrapatas);
  - CIRDC (duración de la tos).
  - **Se dejan:** «4Dx positivo» de hemoparásitos (+40 y −10), porque el +40 es el que deja entrar al diagnóstico por un examen decisivo (regla M24 de ≥ 40; unirlas a +30 sacaba a MC-YMDNZK de la lista). Tampoco se tocan las tres reglas de ictericia de leptospirosis, que tienen condiciones distintas.
- **P3 · Cistitis separada de la pielonefritis; signo «polaquiuria» (`polaq`) separado de `estr`.**
  - `itu` pasa a «Infección urinaria alta / pielonefritis»:
    - la fiebre deja de ser signo de entrada (+15);
    - `need` de fiebre, PU/PD, letargo, anorexia, vómito, azotemia o temperatura alta (−15);
    - tratamiento: enrofloxacina en el perro; en el gato, ceftriaxona o cefovecina (bloque M60).
  - Diagnóstico nuevo `cistitis` (GEN-URI-027, ISCAID 2019):
    - tratamiento: amoxicilina-clavulanato 3–5 días y meloxicam;
    - resta en gatos menores de 7 años (cistitis idiopática más probable) y con fiebre o azotemia.
  - `polaq` entra también en CIF, urolitiasis canina y felina, neoplasia urinaria y prostatitis.
- **P4 · Hemoparásitos separados.**
  - `hemopar` pasa a «Ehrlichiosis / anaplasmosis (hemoparásitos)»: sin imidocarb, con hifema y signos oculares.
  - Diagnóstico nuevo `babesia` (GEN-HEM-020, solo perros):
    - entra con ictericia, orina oscura, fiebre o palidez;
    - `need` de ictericia, orina oscura o anemia;
    - tratamiento: imidocarb.
- **P5 · Gato: hipotermia y bradicardia relativa** en pancreatitis, ICC, TEA, sepsis (+5 cada una) y eclampsia.
  - **Ajuste:** se quitó la bradicardia en peritonitis, porque pasaba a 1.º en MC-RJCFDW (panleucopenia).
- **P6 · Ajustes de signos de entrada.**
  - IVDD: sin `pptr` (resta −10).
  - Megaesófago: sin vómito como signo de entrada.
  - Miastenia: `debej` 25 y `regurg` 30; en el gato no exige megaesófago.
- **P7 · Signo «estornudos» (`estorn`)** en complejo respiratorio felino, calicivirus, CIRDC, conjuntivitis y periodontal.
- **P8 · Pesos.**
  - Neumonía `fieb` 10.
  - Vaginitis: `lamv` 10, `desv` 25.
  - Barro biliar: ecografía de vesícula +45 → +25, `vom` 15, `dabd` 10.
  - Parvovirosis `letar` 10.
  - Leptospirosis `letar` y `anor` 10.
  - Sin la resta por `agua=si` en IRA e insuficiencia hepática.
- **P9 · Fracturas.**
  - `fractura`: entra con `noapoya` (15) y `dolmanip` (5).
  - Diagnóstico nuevo `fract_mand` (GEN-TRA-195): trauma con sangrado oral o dificultad para comer.
  - Alerta amarilla «Posible fractura de pelvis: descartar lesión urinaria» con trauma por atropello o caída y dolor posterior, sin apoyo o paresia (Godart 2025).
- **P10 · Signos neurológicos y oculares nuevos:**
  - déficits propioceptivos (`propio`), ceguera (`ceguera`), hifema (`hifema`), Horner (`horner`) y mioclonías (`miocl`);
  - se agregaron a glaucoma, uveítis, vestibular, moquillo, IVDD, ivermectina y otros.
  - `estructural` pasa a «Meningoencefalitis (infecciosa o inmunomediada)»: adulto joven +5, fiebre +10.
  - Diagnóstico nuevo `neo_intracr`, **código nuevo GEN-NEO-530 «Neoplasia intracraneal»**: mayor de 10 años +25, joven −20, fiebre −10.
- **Indicadores:** las equivalencias de `DX_EQUIV` no cambian:
  - cistitis sigue contando como infección urinaria (GEN-URI-153);
  - babesiosis sigue contando como hemoparásitos (PER-INF-HEM-003);
  - fractura mandibular sigue contando como fractura o luxación (GEN-TRA-480).
- **Seguridad (corregido antes del commit):** al cambiar el tratamiento de `itu`, el gato volvía a recibir enrofloxacina, porque la sustitución felina de M60 estaba ligada a la lista anterior.
  - Ahora la lista se modifica en su lugar.
  - Verificado: ningún diagnóstico propone enrofloxacina en gatos.

**Verificación, antes del commit, contra `HEAD` (2026-12-18a)**
1. **Código:** `node --check` del script inline: OK. 173 diagnósticos y 357 códigos.
2. **Registro desde el 28/11** (exportación del 18/12, 382 casos y 271 evaluables):
   - top-1 163 → 164 y top-3 209 → 210.
   - Cambia la posición del cierre o el 1.º en 23 evaluables.
   - **Ganan:**
     - MC-XJ67UF (fractura mandibular) 99 → 9;
     - MC-VNWU2K (arritmia) 2 → 1;
     - MC-BZ66VN, MC-FAGU4B, MC-U58EX4, MC-ZC4WWG, MC-7Q3H4T, MC-38VGBW y MC-QVT8LE, un puesto cada uno.
   - **Pierden:**
     - MC-APGS6E (infección urinaria; gata de 1–3 años con oliguria y esfuerzo): 4 → fuera. En gatas jóvenes la causa probable es la cistitis idiopática, que sigue 1.ª.
     - MC-LNAQAW (micoplasmosis felina, gata hipotérmica y bradicárdica): 2 → 4; sube la sepsis.
     - MC-CWJ4T9 (traumatismo) 2 → 3; la fractura mandibular queda 1.ª.
     - MC-WR2QA9, MC-ZMNM42, MC-QE284V, MC-38CNT2 y MC-534HEV, un puesto cada uno.
     - MC-9LPTXF, MC-N5Z6T5 y MC-CAP4V6 cambian de 1.º sin cambiar la posición del cierre.
3. **Casos publicados (34):** top-1 20 → 20, top-3 23 → 25. Cambian:
   - neoplasia urinaria 4 → 3;
   - meningoencefalitis 5 → 2;
   - colangitis 5 → 6;
   - ligadura de uréter 2 → 3.
4. **`tests/equivalencia.spec.js`** (800 casos sintéticos, `EQ_REPORTE=1`): 708 con alguna diferencia, todas esperadas.
   - La mayoría son de vista, por los chips nuevos de los motivos.
   - Top-5 distinto en 277 casos y 1.er lugar en 54. Pierde sobre todo hemoparásitos (23), y ganan babesiosis (10) y sepsis (11).
   - Lista de alta probabilidad distinta en 207 casos.
   - **Alertas:**
     - cambian las informativas «Pregunta que más ayuda a diferenciar» y «Resultados que pueden cambiar el diagnóstico»;
     - aparece la nueva de fractura de pelvis en 6 casos;
     - ninguna otra alerta de triaje cambia.
5. **`tests/escenarios_dx.mjs`:**
   - típicos: top-1 95.2 → 94.5 %, top-3 99.8 % igual;
   - sin preguntas: top-1 65.4 → 66.4 %.
   - Los nuevos quedan en el top-3 en el 100 % de los típicos: cistitis, babesiosis, fractura mandibular y neoplasia intracraneal.
   - Bajan en top-1 típico:
     - barro biliar 100 → 75 %, por la baja del peso de la ecografía;
     - prostatitis 100 → 91.7 %;
     - vaginitis 55.6 → 50 %.
6. **Pruebas:**
   - `tests/auditoria_catalogo.mjs`: 1 error, que ya estaba en `HEAD` («tea: regla pulsof=deb», de M65).
   - Suite de interfaz (`v8.spec.js`, `flujo.spec.js`, `sesion.spec.js`, Chromium): 44 aprobadas, 5 omitidas.

**Excel VetCIE-1 v3.4** (OneDrive `Documentos/Motor/VetCIE-1_HVCP_Clasificador_v3.4.xlsx`, subido el 19/12/2026; se genera con `scripts/vetcie/construir_v34.py` sobre la v3.3 y `alinear_columnaP.py`). La v3.3 y la v3.2 no se editaron.
- **Fila nueva GEN-NEO-530 «Neoplasia Intracraneal»** (capítulo 02), con todas sus columnas:
  - referencias Snyder 2006, Troxel 2003 y Bagley 1999, verificadas en Europe PMC;
  - estado «revisado y para validar».
- También se actualizaron el índice alfabético (renumerado, 357) y la portada (capítulo 02: 32; total 357; versión 3.4).
- **Columna P regenerada con el motor:** cambian 7 códigos: PER-INF-HEM-003, GEN-HEM-020, GEN-NEU-126, GEN-URI-027, GEN-URI-153, GEN-TRA-195 y GEN-NEO-530.
- Comprobado celda por celda: las demás hojas, celdas y formatos no cambian.
- `CLAUDE.md` sigue en 3.2 hasta que la Dirección valide la v3.3/v3.4.
- La columna Y («Claves del motor») de las filas existentes describe el motor de la v3.3; no se actualizó con los signos nuevos.

## VetCIE-1 · 18/12/2026 · v3.3: revisión de signos clínicos con la literatura (M66) · 23:15

Pedida por la Dirección General el 18/12/2026. **No cambia el motor** (`index.html`, `MC_BUILD` y `version.json` sin cambios); los ajustes del motor quedan como propuestas.
- **Excel:** nueva `VetCIE-1_HVCP_Clasificador_v3.3.xlsx`, subida a OneDrive `Documentos/Motor/` el 18/12/2026; el repositorio no guarda archivos `.xlsx` (`.gitignore`), se regenera con `scripts/vetcie/construir_v33.py`. La v3.2 no se editó y sigue siendo la versión vigente en `CLAUDE.md` hasta que la Dirección valide la v3.3.
  - Columna J reescrita con signos de consulta (sin laboratorio ni imagen): promedio 3.26 → 10.23 signos (conteo automático; perro y gato por separado cuando difieren).
  - 11 columnas nuevas (R–AB): reseña típica, anamnesis clave, signos de presentación, examen físico, signos discriminantes, diferenciales, laboratorio e imagen esperados, claves del motor, signos sin clave en el motor, referencias y estado de revisión.
  - Sin cambios en códigos, nombres oficiales, tratamientos (P), pruebas (Q), las demás hojas ni el formato (comprobado celda por celda); cambia la versión del título y de la portada.
- **Estados (356 diagnósticos):** revisado 181; revisado; para validar por la Dirección 22; revisado con poca evidencia 88; revisado con poca evidencia; para validar por la Dirección 65. 87 quedan para validar por la Dirección.
- **Referencias:** 1098 citas a 799 fuentes, verificadas en Europe PMC o PubMed. 19 hallazgos de laboratorio o diagnósticos salieron de la columna J.
- **Simulación sustituta** (motor `HEAD`, 168 diagnósticos del motor con fila en el Excel; los archivos de M64 no estaban disponibles):
  - modo D (texto de J): top-1 55 → 57, top-3 87 → 94;
  - modo E (claves de la revisión): top-1 135, top-3 161; 7 diagnósticos fallan aun con las claves completas (fallas del motor).
- **Detalle:** `docs/vetcie/revision_signos_v3.3.md` (informe, lista para validar y propuestas para el motor) y `docs/vetcie/revision_signos_cap01.md` … `cap18.md`.
- Sin códigos de caso: la revisión parte del catálogo, no de casos del registro.

## v8.0 — compilación 2026-12-18a · P1–P6 de la simulación integral: picaduras y mordeduras venenosas, Addison, edema cardiogénico frente a neumotórax y hernia, TEA felino, AHIM y golpe de calor (M65) · 18/12/2026 · 14:29

Autorizada por la Dirección General el 18/12/2026 («aplica las propuestas de p1 a p6»), con publicación en la versión oficial.
- **Origen:** `Simulacion integral 2026-12-18.md`, una prueba independiente con el VetCIE-1 v3.2 y casos publicados. P7 (enriquecer el Excel VetCIE-1) no entra en esta tarea.
- **Dónde va:** en el bloque IIFE «M65», antes de `const ST = {`.
- **Mecanismos:** `need`, reglas `r` con condición, pesos `s`, envoltura de `exDerive()` (P4) y envoltura de `scoreDx()` (como M42 y M45) para las reglas que combinan signos.
- **Fuera del bloque:** en P1, la entrada `venanim:"picad"` en `PIN` de `renderS3`, con el mismo mecanismo de preguntas prioritarias que usó M54.
- No cambia códigos, nombres ni tratamientos, así que el Excel VetCIE-1 no requiere cambios.

**Cambios**
- **P1 · Mordedura o picadura de animal venenoso (`picad`)**
  - En `coral`, `escorp`, `himen` y `arana`, el `need` resta −5 si «¿Qué animal fue?» (`venanim`) no se respondió.
  - Si se respondió con otro animal, resta −30, igual que antes (`need.pen` −5 más una regla `venanim` con los otros animales de −25). En la coral, «No vio el animal» cuenta como sin respuesta.
  - Con `picad` marcado:
    - `sapo` −25 («Mordedura o picadura: el sapo es contacto oral»);
    - `parvo`, `panleuco` y `tetanos` −20 («Mordedura o picadura de animal venenoso registrada»).
  - Con `picad` marcado, `venanim` pasa a pregunta clave: sale de «Más preguntas» y es la primera de su sistema.
- **P2 · Crisis addisoniana**
  - `addison.need`: vómito, diarrea, bradicardia, anorexia o Na/K bajo o hiperkalemia, con −25 («Sin signos digestivos, bradicardia ni electrolitos sugestivos»). No tenía `need`.
  - `addison.s.colap` pasa de 15 a 10.
- **P3 · Edema cardiogénico frente a neumotórax, hernia diafragmática y derrame**
  - `icc.need` exige arritmia, soplo o cardiopatía (`card`), galope o crepitaciones, con −20. Reemplaza el `need` anterior («Sin signos respiratorios»), que siempre se cumplía porque `icc` solo entra con disnea, taquipnea, tos o cianosis.
  - `icc` −15 en cachorros (`e0`, `e1`) sin cardiopatía registrada.
  - `neumotorax`: `cian` +5; con `traum`, +10 si la auscultación no es de crepitaciones. **Ajuste:** con auscultación normal registrada no suma, porque llevaba el neumotórax al 1.er lugar en traumas sin signos respiratorios (MC-4PFJLE, MC-BHNJHP, MC-JKGL7R).
  - `hernia_diaf`: `ausc` `sv` pasa de +10 a +20, y +10 con `debej` o `vom`.
- **P4 · TEA felino**
  - En `exDerive()`, en el gato, `e.pulso` ausente o filiforme da `pulsof` «aus», y débil da «deb»; `perf` no cambia.
  - **Ajustes:**
    - El pulso solo se deriva con paresia o parálisis de posteriores, que es cuando aplica la pregunta «¿Pulso femoral en miembros afectados?».
    - El pulso débil no cuenta en shock compensado o descompensado, porque ahí es sistémico. Sin este ajuste se perdían MC-AN5R8V (trauma torácico, 1.º → 3.º) y MC-2L9X3J (PIF, 3.º → 4.º).
  - `tea`: `paresia` como signo de entrada (+15; no suma si ya está `pptr`, que es el mismo hallazgo) y `pulsof` «deb» +20.
  - `prn` en el gato: −15 con `pulsof` «aus».
- **P5 · AHIM frente a hepatopatía**
  - Con palidez e ictericia juntas, `ahim` +20 («Palidez con ictericia: hemólisis (ictericia prehepática)»).
  - Con palidez e ictericia, sin petequias, melena ni hematemesis, `hepatopatia` −15.
  - Hemoparásitos y micoplasmosis felina no se tocan.
- **P6 · Golpe de calor**
  - Con `calor` y además colapso, alteración mental, taquipnea, disnea o fiebre, `golpe_calor` +20. La fiebre cuenta también por temperatura alta o muy alta, porque con `calor` el motor no deriva `fieb`.
  - Con `calor`: `pif` −15 y `neumonia` −10.
- **Orden de la lista:** el reordenamiento conserva los desempates previos y vuelve a aplicar la regla existente «El shock es un estado: se prioriza la causa probable a ≤ 10 puntos».

**Verificación, antes del commit, contra `HEAD` (2026-12-17k)**
1. **Código:** `node --check` del script inline: OK.
2. **Simulación VetCIE-1**
   - Sin M64 ni los archivos `claude/sim/*` (están en el proyecto de claude.ai, no en el repositorio ni en OneDrive), se usó un sustituto: los cuadros de la columna «Signos Clínicos» del VetCIE-1 v3.2, traducidos a mano para los 13 diagnósticos tocados, en perro y gato. Modo D = signos; modo E = signos + anamnesis (picadura, calor, trauma).
   - **Modo D:** top-1 de 6 a 9, top-3 de 8 a 13 (de 25); Addison 1.º en cuadros ajenos de 3 a 0.
   - **Modo E:** top-1 de 13 a 18, top-3 de 18 a 22 (de 25).
   - **Pierde el top-3 solo la ICC** (de 1.º–2.º a 13.º–14.º) con el cuadro «disnea, tos, intolerancia al ejercicio» sin auscultación. Es el efecto buscado en P3: con soplo, galope o crepitaciones vuelve a ser 1.ª en perro y gato.
   - **Escenarios dirigidos (52):** se cumplen las metas de P1 a P6. Por ejemplo:
     - escorpionismo, coral, araña e himenópteros quedan 1.º con picadura, con o sin `venanim`;
     - TEA aparece siempre con paresia en el gato y queda 1.º con pulso ausente;
     - AHIM queda por encima de hepatopatía con palidez e ictericia;
     - golpe de calor queda 1.º en perro y gato.
3. **Casos publicados:** se midieron los 34 de `docs/v8/casos_reales.json`: 20/34 en el top-1 y 23/34 en el top-3, antes y después, sin cambios caso por caso. **Pendiente:** los 11 nuevos de la simulación integral (`claude/sim/casos_reales_nuevos.json`) no están disponibles en el repositorio.
4. **Registro desde el 28/11** (exportación del 18/12, 382 casos y 271 evaluables):
   - Acierto real sin cambios: 163/271 en el top-1 y 209/271 en el top-3.
   - Cambia de 1.º solo MC-3MLE88: Addison pasa a lepto. El cierre es hemoparásitos y sigue 6.º, así que no gana ni pierde.
   - **`tests/equivalencia.spec.js` (800 casos sintéticos, `EQ_REPORTE=1`):** 271 con alguna diferencia, todas esperadas.
     - Top-5 en 105 casos y 1.er lugar en 15.
     - Ganan el 1.er lugar golpe de calor (4), neumotórax (4), hernia diafragmática, himenópteros, TEA, derrame, sepsis, hemoparásitos y retrovirus felino (1 cada uno).
     - Pierden el 1.er lugar sapo (3), Addison (3), neumonía, ERC, politraumatismo, parvovirosis, TVT, arritmia, piometra, miasis y tétanos (1 cada uno).
     - La lista de alta probabilidad cambia en 64 casos.
     - Alertas: solo las informativas «Pregunta que más ayuda a diferenciar» y «Resultados que pueden cambiar el diagnóstico», en 10 casos, porque dependen de la distancia entre el 1.º y el 2.º. Ninguna alerta de triaje cambia.
5. **Pruebas**
   - `tests/auditoria_catalogo.mjs`: 0 errores.
   - **`tests/escenarios_dx.mjs`:** típicos sin cambios (top-1 95.2 %, top-3 99.8 %, los mismos 17 fallos); «sin preguntas» top-1 de 63.3 a 65.4 %. Pierden en «sin preguntas»:
     - contusión: top-1 de 100 a 0, sigue en el top-3; con trauma y disnea sin auscultación va primero el neumotórax;
     - micoplasmosis felina: top-3 de 20 a 0, desplazada por AHIM.
   - **Suite de interfaz** (`v8.spec.js`, `flujo.spec.js`, `sesion.spec.js`, Chromium): 61 aprobadas, 8 omitidas. Las 3 de consola del proyecto «webkit» no arrancan en la nube, porque no hay WebKit.
6. **Robustez:** cada signo solo (222) y todos los pares (12 210), en perro y gato: 0 errores. Addison 1.º pasa de 310 a 138 pares y del 5.º al 37.º lugar entre los diagnósticos que más salen 1.º.

## Excel VetCIE-1 v3.2 · columna P alineada con el motor (compilación 2026-12-17k) · 18/12/2026 · 11:57

Autorizada por la Dirección General («aplica actualización pendiente»). El Excel VetCIE-1 es la base del motor; desde ahora se actualiza junto con cada cambio del motor (regla nueva en `CLAUDE.md`). El motor no cambia.

**Excel** (`Documentos/Motor/VetCIE-1_HVCP_Clasificador_v3.2.xlsx`, reemplazado en el mismo lugar)
- La columna P («Tratamiento disponible en HVCP») de 167 filas muestra exactamente el tratamiento que da el motor para ese diagnóstico. Sin cambios: 1 fila que ya coincidía y 188 códigos que el motor no propone como diagnóstico.
- 16 diagnósticos solo de gato usan el tratamiento de gato; en 6 de perro y gato con tratamiento distinto se marcan «(solo perros)» y «En gatos:». Ninguna fila de gato lleva enrofloxacina (M60).
- 49 diagnósticos en los que el motor ajusta la analgesia según el dolor llevan el protocolo completo de analgesia por dolor, en lugar de una lista fija de analgésicos.
- Algunas filas pierden medicamentos que el motor no receta para ese diagnóstico (p. ej., dexametasona en GEN-DER-440, ketoprofeno en GEN-OFT-030). Para recuperarlos hay que agregarlos primero al motor como regla autorizada.
- Solo cambió la columna P de «Clasificador Principal»; las otras 8 hojas, el número de filas y el formato quedaron iguales.

**Repositorio:** se agregaron `scripts/vetcie/tratamientos.mjs` y `scripts/vetcie/alinear_columnaP.py`, que reproducen exactamente el archivo subido.

## v8.0 — compilación 2026-12-17k · M63 pasa a la versión oficial: registro por día hospitalario de 6:00 a. m. a 6:00 a. m. y turno AM, PM o Todo · 17/12/2026 · 22:27

La Dirección General autorizó publicar como versión oficial la prueba piloto 2026-12-17j-piloto (sección siguiente).
- El `index.html` oficial es idéntico al del piloto; solo cambian la compilación y la ruta de `config.js`.
- `version.json` pasa a 2026-12-17k; «Nuevo paciente» actualiza los dispositivos.
- `piloto/index.html` vuelve a ser una página que redirige a la versión oficial; se eliminó `piloto/version.json`.
- El motor clínico no cambia.

**Verificación, antes del commit**
- `node --check` del script inline: OK.
- **`tests/equivalencia.spec.js` contra HEAD (800 casos, `EQ_REPORTE=1`):** 0 casos distintos.
- Las demás pruebas son las del piloto (sección siguiente).

## v8.0 — compilación 2026-12-17j-piloto · registro: día hospitalario de 6:00 a. m. a 6:00 a. m., filtro por día y por turno AM, PM o Todo (M63) · 17/12/2026 · 22:20 · prueba piloto

Solicitada por la Dirección General: un cambio de la interfaz del panel del administrador, sin código de caso de origen. **Se publica como prueba piloto** en https://mrogelchivopets-crypto.github.io/hvcp-motor-clinico/piloto/
- Los archivos del piloto son `piloto/index.html` (con `../config.js`) y `piloto/version.json`.
- El `index.html` oficial y su `version.json` (2026-12-17i) **no cambian**.
- El motor clínico (diagnósticos, alertas y tratamientos) no cambia.

**Definiciones** (hora de El Salvador, independiente de la zona horaria del dispositivo)
- **Día hospitalario D:** de las 6:00 a. m. de D a las 6:00 a. m. de D+1. Por ejemplo, un caso del 18 a las 5:59 a. m. cuenta para el día 17.
- **Turno AM:** de 6:00 a. m. a 6:00 p. m. **Turno PM:** de 6:00 p. m. a 6:00 a. m. del día siguiente. **Todo** = AM + PM.

**Cambios en el panel de Registro**
- **Selección del período**
  - En «Período» se agrega la opción «Día específico», con un selector de fecha y flechas ◀ ▶ para pasar de un día a otro, limitadas a las fechas del registro.
  - Al abrir el panel, el día propuesto es el día hospitalario actual.
  - «Últimos N días» se corta a las 6:00 a. m.
- **Turno**
  - Botones «Todo», «AM» y «PM».
  - El filtro se aplica en un solo lugar (`regFiltrarVet`), así que Casos, Indicadores, Uso, Usuarios y la exportación a Excel usan los mismos casos.
  - El turno se recuerda en el dispositivo (`reg_turno`); el día no se recuerda.
- **Textos y avisos**
  - Debajo de la barra aparece una línea «Evaluando: …» con el día, el turno y el horario exacto.
  - Si el período tiene casos de menos de 30 h, Indicadores y Uso muestran el aviso «Período con casos abiertos», porque el % de cierre y el acierto aún pueden cambiar.
- **Vista Uso**
  - El gráfico «Casos por día hospitalario» agrupa por día hospitalario.
  - Una nota aclara que las sesiones se cuentan por día calendario completo y no se separan por turno. La base de datos no se modificó.
  - Corrección: en «Por veterinario o dispositivo», el nombre de un dispositivo se toma de su caso más reciente, así que la etiqueta no cambia entre Todo, AM y PM.
- **Excel**
  - La hoja «Período» indica el día y el turno, por ejemplo «Día 16/12/2026 · PM (6:00 p. m.–6:00 a. m.)».
  - El archivo se llama, por ejemplo, `Registro_MC_2026-12-16_PM.xlsx`.

**Verificación, antes del commit** (585 casos del registro exportado el 17/12 a las 16:04, con un administrador simulado)
- **Código:** `node --check` del script inline: OK.
- **Cortes:**
  - 5:59 a. m. → día anterior, PM; 6:00 a. m. → día nuevo, AM.
  - 5:59 p. m. → AM; 6:00 p. m. → PM.
- **Sumas:** AM + PM = Todo los días 14, 15 y 16/12 (15 = 7 + 8, 5 = 5 + 0, 13 = 7 + 6) en casos, cerrados, vencidos, cada tarjeta de Uso y la tabla por veterinario. Casos, Indicadores, Uso, Usuarios y Excel dan el mismo número de casos.
- **Zona horaria:** con el dispositivo en otra zona horaria (America/New_York), el resultado es idéntico.
- **Pantallas:**
  - celular (390 px) y tablet (820 px), en tema claro y oscuro: sin desplazamiento horizontal;
  - flechas de 44 × 40 px;
  - 0 errores de consola.
- **«Últimos 30 días»:** 0 casos cambian de día, porque el registro empieza el 19/11. En «Últimos 7 días» cambia 1 caso, registrado entre las 0:00 y las 6:00 del 11/12.
- **`tests/equivalencia.spec.js` (800 casos, `EQ_REPORTE=1`):** 0 casos distintos.
- **Suite de interfaz (Chromium):** 61 aprobadas, 8 omitidas. Las 3 de consola del proyecto «webkit» no arrancan en la nube, porque no hay WebKit.
- **Piloto:** `/piloto/` carga `../config.js`, muestra la compilación 2026-12-17j-piloto y no tiene errores.

## v8.0 — compilación 2026-12-17i · hidrocefalia y embolismo fibrocartilaginoso en el catálogo de cierre (M62) · 17/12/2026 · 21:11

Autorizada por la Dirección General. Origen: la revisión del clasificador VetCIE-1 (base en OneDrive). En la versión 3.2 del Excel, que ahora tiene 356 códigos, hay 2 códigos que no estaban en el catálogo de cierre del motor, y por eso no se podía cerrar un caso con ellos.

**Cambio.** Se agregaron al literal de `VCIE` con el mismo nombre y sinónimo que el Excel v3.2:
- **GEN-NEU-524** Hidrocefalia, capítulo 06; sinónimo «Hidrocefalia congénita o adquirida».
- **GEN-NEU-525** Embolismo Fibrocartilaginoso, capítulo 06; sinónimos «Mielopatía isquémica; EFC; FCE».

Quedan solo en el catálogo de cierre: no son diagnósticos presuntivos y no cambian puntajes. Para que el motor los proponga habría que diseñar sus reglas y medirlas.

**Excel VetCIE-1 v3.2** (`Documentos/Motor/VetCIE-1_HVCP_Clasificador_v3.2.xlsx`; la 3.1 quedó sin cambios)
- Se agregaron los 6 códigos del motor que faltaban, con todas sus columnas: GEN-TRA-524, GEN-TRA-525, GEN-TRA-526, GEN-DER-527, GEN-NEO-528 y GEN-CAR-529.
- Se actualizaron el índice alfabético y la portada.
- Se llenaron 9 sinónimos vacíos con los del motor.
- Se reflejan M60 y M61: en los gatos, sin enrofloxacina; metronidazol para anaerobios.
- Ahora el motor (356 códigos) y el Excel tienen los mismos códigos.
- Pendiente: los números 524 y 525 se repiten entre GEN-NEU y GEN-TRA. Los códigos completos son distintos, así que no hay conflicto en el cierre.

**Verificación, antes del commit**
- `node --check` del script inline: OK. `tests/auditoria_catalogo.mjs`: 0 errores.
- **Registro desde el 28/11** (348 casos): 0 cambios en diagnósticos, alta probabilidad, alertas y tratamiento.
- **`tests/equivalencia.spec.js` (800 casos, `EQ_REPORTE=1`):** 0 casos distintos.
- **Suite de interfaz (Chromium):** 61 aprobadas, 8 omitidas; se agregó la prueba «M62», que confirma que la búsqueda de cierre encuentra los 2 códigos y que no hay códigos duplicados. Las 3 de consola en el proyecto «webkit» no arrancan en la nube (no hay WebKit).

## v8.0 — compilación 2026-12-17h · metronidazol para anaerobios en infecciones abdominales y uterinas (M61) · 17/12/2026 · 20:30

Autorizada por la Dirección General («Agrega el metronidazol»). Resuelve el pendiente de cobertura de anaerobios que quedó anotado en M60 (caso de origen MC-B3HV9E), con la opción 1.

**Cambio.** Va en el bloque IIFE «M61», antes de `const ST = {`.
- La ampicilina-sulbactam no está en el formulario y se sustituye por ceftriaxona, que no cubre anaerobios.
- Se agrega metronidazol, en perro y gato, inmediatamente después del antibiótico:

| Diagnóstico | Nota del metronidazol |
|---|---|
| Peritonitis séptica | «Anaerobios del foco abdominal (la ceftriaxona no los cubre)» |
| Piometra | «Anaerobios (la ceftriaxona no los cubre)» |
| Piometra del muñón | «Anaerobios (la ceftriaxona no los cubre)» |
| Shock séptico / SIRS | «Si el foco es abdominal o uterino (peritonitis, piometra): anaerobios; la ceftriaxona no los cubre» |

- En el gato, M60 ya agregaba metronidazol en peritonitis, piometra y piometra del muñón como parte del reemplazo de la enrofloxacina. Ahora lo agrega M61 en ambas especies y M60 solo pone la amikacina. Queda una sola línea de metronidazol.
- La dosis del formulario no cambia: 10–15 mg/kg IV lento o PO cada 12 h, sin superar 30 mg/kg/día. Ejemplos: perro de 18 kg, 180–270 mg (36–54 mL de la solución de 5 mg/mL); gato de 2.1 kg, 21–31.5 mg.

**Verificación, antes del commit**
- `node --check` del script inline: OK.
- **Perro de 18 kg y gato de 2.1 kg** con los 4 diagnósticos: una sola línea de metronidazol con su dosis calculada. Neumonía, infección urinaria y prostatitis sin cambios. En el gato sigue sin aparecer la enrofloxacina.
- **Registro desde el 28/11** (348 casos sin pruebas), antes y después:
  - diagnósticos y puntajes, alta probabilidad y alertas: 0 cambios;
  - en 38 casos (27 de perro y 11 de gato) el tratamiento de la nota agrega el metronidazol.
- **`tests/equivalencia.spec.js` (800 casos, `EQ_REPORTE=1`):** 164 casos distintos, solo en el plan terapéutico (lista de diagnósticos y SOAP); 0 cambios en top-5, alta probabilidad y alertas.
- **Suite de interfaz (Chromium):** 60 aprobadas, 8 omitidas; se agregó la prueba «M61». Las 3 de consola en el proyecto «webkit» no arrancan en la nube (no hay WebKit), como en M60.

## v8.0 — compilación 2026-12-17g · sin enrofloxacina en gatos (M60) · 17/12/2026 · 20:05

Autorizada por la Dirección General. Es una corrección de seguridad del tratamiento: no cambia diagnósticos, puntajes, preguntas ni alertas.

**Caso de origen: MC-B3HV9E** (17/12/2026). Gato de 9 meses y 2.1 kg con sepsis; la nota SOAP indicó «Enrofloxacina… máximo 5 mg/kg q24h (riesgo de ceguera) → 10.5 mg». El caso se registró después de la exportación de las 4 p. m., por eso no está en la reproducción del registro.

**Fundamento**
- En gatos, la enrofloxacina produce degeneración retiniana aguda difusa. El daño depende de la dosis, pero se ha descrito aun cerca de 5 mg/kg/día y suele ser irreversible.
- Las guías ISCAID recomiendan evitarla en gatos; si se necesita una fluoroquinolona, marbofloxacina o pradofloxacina. Ninguna de las dos está en el formulario HVCP.
- Referencias:
  - Wiebe V, Hamilton P, *J Am Vet Med Assoc* 2002;221(11):1568-1571;
  - Gelatt KN et al., *Vet Ophthalmol* 2001;4(2):99-106;
  - Weese JS et al., ISCAID urinary guidelines, *Vet J* 2019;247:8-25;
  - Lappin MR et al., ISCAID respiratory guidelines, *J Vet Intern Med* 2017;31(2):279-294.

**Cambio.** Va en el bloque IIFE «M60», antes de `const ST = {`.
1. Ficha `DR.enrofloxacina`, en gato: «No recomendada en gatos: degeneración retiniana (ceguera) aun a dosis de 5 mg/kg/día. Usar la alternativa indicada», sin dosis calculada (`mf` y `hf` nulos). Es la red de seguridad si el fármaco aparece por otra vía.
2. Con especie gato, `resolveTx` reemplaza la línea de enrofloxacina por la alternativa del diagnóstico, en la lista de tratamiento y en la nota SOAP. Cada sustituto lleva «Sustituye a enrofloxacina (no se recomienda en gatos)». Si el diagnóstico ya tiene el fármaco, queda una sola línea con la nota combinada. En el perro no cambia nada.

| Diagnóstico | Gato: reemplazo |
|---|---|
| Shock séptico / SIRS (`sepsis`) | Amikacina: «Sepsis grave: añadir para gramnegativos solo con el paciente rehidratado y sin azotemia; vigilar cilindros en orina. Si hay azotemia, mantener solo la ceftriaxona» |
| Peritonitis séptica | Amikacina (misma nota) + metronidazol: «Anaerobios del foco abdominal (la ceftriaxona no los cubre)» |
| Piometra y piometra del muñón | Amikacina (misma nota) + metronidazol: «Anaerobios» |
| Neumonía | Doxiciclina: «Gato: cubre Mycoplasma y Bordetella; seguir con agua o alimento» + amikacina: «Solo si es grave o séptica, con el paciente rehidratado y sin azotemia» |
| Infección urinaria / pielonefritis | Ceftriaxona: «Pielonefritis en paciente hospitalizado» + cefovecina: «Pielonefritis en manejo ambulatorio; ajustar según urocultivo» |
| Prostatitis | Solo perro: sin cambios |

Las dosis felinas de amikacina, ceftriaxona, cefovecina, doxiciclina y metronidazol ya existían en el formulario y no se cambiaron. Ejemplo, gato de 2.1 kg con sepsis: ceftriaxona 52.5 mg (0.53 mL) y amikacina 21–31.5 mg (0.08–0.13 mL).

**Pendiente de decisión: cobertura de anaerobios (sin corregir en esta compilación)**
- La ampicilina-sulbactam (`ampsulb`) no está en el formulario y se sustituye por ceftriaxona, que **no cubre anaerobios**.
- Afecta también al perro en peritonitis, piometra, piometra del muñón y sepsis de foco abdominal.
- Opciones:
  1. agregar metronidazol en esos diagnósticos en ambas especies;
  2. que el hospital incorpore ampicilina-sulbactam al formulario.

**Verificación, antes del commit**
- `node --check` del script inline: OK.
- **Gato de 2.1 kg** con sepsis, peritonitis, piometra, piometra del muñón, neumonía y pielonefritis: ninguna lista ni nota SOAP indica enrofloxacina con dosis; aparecen las alternativas con su dosis calculada.
- **Perro de 18 kg** con los mismos diagnósticos y prostatitis: lista de tratamiento y SOAP idénticas a la compilación 2026-12-17f.
- **Registro desde el 28/11** (exportación del 17/12 a las 4:04 p. m., 348 casos sin pruebas, 113 felinos), antes y después:
  - diagnósticos y puntajes, alta probabilidad y alertas: 0 cambios;
  - **16 casos felinos** tenían enrofloxacina en el tratamiento de su lista de alta probabilidad, que es la que usa la nota SOAP. Son MC-8ZHQAJ, MC-LNAQAW, MC-9NR669, MC-ZX78HR, MC-Z8U887, MC-5Y9DA9, MC-W8UKYD, MC-N5Z6T5, MC-RJCFDW, MC-QE284V, MC-R8C2RZ, MC-2L9X3J, MC-HE4VUS, MC-E67HN3, MC-WERBAV y MC-76XE3Q. Después del cambio: 0;
  - 52 casos felinos la tenían en algún diagnóstico del top-5; después: 0;
  - ningún caso de perro cambia el tratamiento.
- **`tests/equivalencia.spec.js` (800 casos, `EQ_REPORTE=1`):** 87 casos distintos, todos de gato y solo en el plan terapéutico (lista de diagnósticos y SOAP); 0 cambios en top-5, alta probabilidad y alertas.
- **`tests/v8.spec.js`, `flujo.spec.js`, `sesion.spec.js` y el resto de la suite de interfaz (Chromium):** 59 aprobadas, 8 omitidas. Se agregó la prueba «M60». Las 3 de consola en el proyecto «webkit» no arrancan en la nube porque no hay navegador WebKit; la causa es el entorno y no tiene relación con el cambio.

## v8.0 — compilación 2026-12-17f · obstrucción sin ingestión de objeto (M58) y aviso de FC y FR intercambiadas (M59) · 17/12/2026 · 18:30

Autorizada por la Dirección General. Origen: análisis programado del 17/12 a las 16:35 (incoherencias entre signos, motor y cierre).

**M58 · Obstrucción por cuerpo extraño sin ingestión de objeto.** Va en el bloque IIFE «M58», antes de `const ST = {`.
- La regla de «Cuerpo extraño / obstrucción intestinal» (GEN-GAS-408) sumaba con «¿Ingestión de objeto?» = sí (+40) o posible (+20), pero no restaba con «no». Por eso quedaba 1.ª solo con vómito o dolor abdominal.
- Casos: MC-LSE2EL (cierre: barro biliar), MC-JJ6D43, MC-V2PGVW y MC-FELAS4.
- Cambio: «objeto = no» −10. La resta es pequeña porque el dueño puede no haber visto la ingestión.

**M59 · Aviso «¿Intercambió FC y FR?».** Es una edición puntual en `fcfrAviso()` y en las alertas.
- Antes, el aviso solo aparecía con FC < 40 y FR > 60. Ahora también aparece cuando la FR supera a la FC y la FR es de 40 rpm o más.
- No cambia puntajes.
- Casos: MC-YWJUQB (FC 60 y FR 145), MC-52NK5V, MC-J8CRC3, MC-DPDP87, MC-JQJ245 y MC-4MW7D5.

**Verificación, antes del commit**
- `node --check` del script inline: OK.
- **Registro del 17/12, 348 casos con perfil, antes y después:**
  - definitivo en 1.er lugar 152 → 152; top-3 194 → 195 (MC-FAGU4B, gastroenteritis aguda, sube de 4.º a 3.º); ningún definitivo empeora;
  - cambia el 1.º en 3 casos: MC-JJ6D43, MC-V2PGVW y MC-FELAS4, donde la obstrucción deja el 1.er lugar.
- **`tests/equivalencia.spec.js` (800 casos, `EQ_REPORTE=1`):** 52 casos distintos, todos esperados.
  - 37 con «objeto = no» (M58): solo la obstrucción baja 10 puntos; cambia el 1.º en 3 casos y la alerta «Pregunta que más ayuda a diferenciar» en 2.
  - 11 con la FR mayor que la FC (M59): solo se agrega el aviso «¿Intercambió FC y FR?», sin cambios de diagnósticos ni de alta probabilidad.
  - 4 con ambos.
- **`tests/v8.spec.js` (Chromium):** 38 aprobadas. Se agregó la prueba «M58 · M59». La prueba del Excel falla en la nube porque no puede descargar XLSX de cdnjs; la causa es la red y no tiene relación con el cambio.

**Señales a vigilar, sin cambio**
- Piometra 1.ª en perras con gestación confirmada o probable: MC-FRZL5K y MC-LLS6F8. Falta en el catálogo «aborto» y «parto inminente o descarga normal de la gestación».
- Absceso del 4.º premolar 2.º en una picadura de abeja en la cara: MC-CWUSNG.

## v8.0 — compilación 2026-12-17e · ojos, edema, hemorragia externa, desprendimiento de piel y catálogo de cierre (M57) · 17/12/2026 · 15:50

Autorizada por la Dirección General. Origen: `docs/evaluaciones/diseno_m57_2026-12-17.md` (commit e5db85a), a partir de los reportes de Emergencia del 17/12:
- MC-LX3C7V: prolapso de la glándula del tercer párpado sin opción para registrarlo;
- pedido de neoplasia ocular y TVT ocular;
- perro con edema de un miembro;
- faltaban los motivos de edema, hemorragia y desprendimiento de piel.

La lógica va en el bloque IIFE «M57», antes de `const ST = {`. Los códigos y sinónimos van en el literal de `VCIE`.

**A · Ojos**
- Signo «Ojo rojo, doloroso, protruido o con una masa». «Secreción nasal» se agrega al motivo «Problema en los ojos».
- «¿Qué se observa en el ojo?» suma 3 opciones: masa rosada en el ángulo interno, masa en párpado, conjuntiva u órbita, y conjuntiva roja con córnea clara. Las 3 restan −30 a proptosis, úlcera corneal, glaucoma y uveítis.
- Diagnósticos nuevos:
  - **prolapso de la glándula del tercer párpado** (GEN-OFT-416);
  - **conjuntivitis** (GEN-OFT-030);
  - **neoplasia ocular o periocular** (**GEN-NEO-528**, código nuevo).
- TVT entra también con el signo de ojo; masa ocular +20.

**B · Hemorragia**
- El motivo pasa a llamarse «Sangrado o hemorragia (externa o interna) o mucosas pálidas».
- Signo nuevo «Hemorragia activa externa (herida, oreja, uña, boca o nariz)» en los motivos Sangrado, Trauma y Piel.
- Pesos del signo nuevo: shock hipovolémico +25 (signo llave y fuente de pérdida en su requisito); herida por corte +10; rodenticida +10.

**C · Edema y desprendimiento de piel**
- Motivo nuevo «Edema, hinchazón o reacción alérgica».
- Signos nuevos: «Edema de uno o más miembros» y «Desprendimiento, pérdida o necrosis de piel».
- Preguntas nuevas: «¿Cómo es el edema de los miembros?» y «¿Cómo se produjo la lesión de la piel?».
- Diagnósticos nuevos:
  - edema por obstrucción linfática o venosa (**GEN-CAR-529**);
  - edema por hipoalbuminemia (GEN-GAS-270);
  - avulsión de piel o *degloving* (**GEN-TRA-525**);
  - quemadura de piel (**GEN-TRA-526**);
  - necrosis cutánea (**GEN-DER-527**).
- Araneísmo entra también con el desprendimiento de piel.

**D · Catálogo de cierre**
- Se borraron 75 sinónimos de búsqueda corridos desde la fusión de la v8.0. Cada uno era el sinónimo del diagnóstico siguiente en orden alfabético; por ejemplo, «Proptosis» en el prolapso de glándula y «Aumento rápido de presión ocular» en Giardiasis. La lista está en el informe de diseño.
- Sinónimos nuevos: GEN-OFT-416 («cherry eye», glándula lagrimal), GEN-ALR-004, GEN-GAS-270 y GEN-NEO-423.
- Se agregaron los 5 códigos nuevos.

**Verificación, antes del commit**
- `node --check` del script inline: OK.
- Auditoría del catálogo: 0 errores, 0 avisos (169 dx, 111 signos, 98 preguntas, 20 motivos).
- **Registro del 17/12, 570 casos, antes y después:** 0 cambios de 1.er lugar y 0 de top-5.
- **`tests/equivalencia.spec.js` (800 casos, `EQ_REPORTE=1`):** 0 cambios de top-5, de alta probabilidad y de alertas. Las diferencias son todas esperadas:
  - `vistas.s2` en todos los casos: motivo nuevo y signo de ojo renombrado;
  - en unos 120 casos, sobre todo de ojos y sangrado: diagnósticos nuevos por debajo del top-5 (`dx`) y la nota SOAP con los nombres nuevos.
- **Escenarios** (3000 perfiles): típico 94,9 → 95,2 %. Los 8 diagnósticos nuevos quedan 1.º en su escenario típico.
  - Contra la compilación 17d, ningún diagnóstico existente baja.
  - «Shock hipovolémico» sin preguntas y con datos mínimos sube de 0 a 100 %.
- **Simulación** (3000 casos, 2864 comparables): 74,6 → 74,8 %. 3 mejoran y 0 empeoran.
- **Casos reales publicados:** 20/34 y 23/34, sin cambio.
- **Pruebas de interfaz (Chromium):** 57 aprobadas, 8 omitidas. Se agregó la prueba «M57» en `tests/v8.spec.js`.

## v8.0 — compilación 2026-12-17d · palpación del miembro (M55), prueba de parvovirus en gato y resultados clave visibles (M56) · 17/12/2026 · 14:40

Autorizada por la Dirección General. Origen: `docs/evaluaciones/diseno_m55_m56_2026-12-17.md` (commit 9d6cd55). M55 y M56‑A van en el bloque IIFE «M55», antes de `const ST = {`. M56‑B va en `renderS3`.

**M55 · «¿Qué encuentra al palpar el miembro o la zona afectada?» (`fxq`)**
- Casos que la originaron: MC-7AKYEE, MC-STJQB4 y MC-RLMR43 (fracturas confirmadas fuera del 1.er lugar).
- Se muestra con los signos «cojera», «no apoya» o «trauma».
- Pesos:
  - deformidad o crepitación: fractura +45; ligamento cruzado −20; artrosis −20; osteosarcoma −10;
  - luxación: fractura +35; artrosis −20;
  - cajón o compresión tibial: ligamento cruzado +40; fractura −20;
  - aumento de volumen óseo sin trauma: osteosarcoma +35; fractura −20;
  - dolor sin deformidad: fractura −10;
  - sin hallazgos: fractura −25; ligamento cruzado −15; osteosarcoma −15.
- Referencias: Tobias & Johnston, *Veterinary Surgery: Small Animal*, 2.ª ed.; Piermattei, Flo & DeCamp, *Handbook of Small Animal Orthopedics and Fracture Repair*, 5.ª ed.

**M56‑A · Prueba rápida de parvovirus en gato (`fpvq`)**
- Pregunta de laboratorio, solo para gatos. Panleucopenia: positivo +45, negativo −25 (los mismos pesos que la parvovirosis en el perro).
- Origen: la panleucopenia quedó 1.ª sin ser el cierre en 6 casos, y la prueba rápida (`virq`) solo existía para perros.

**M56‑B · Resultados clave visibles**
- Hasta 3 resultados de laboratorio sin responder, los de mayor peso en el top‑5 (los mismos del aviso «Resultados que pueden cambiar el diagnóstico»), se muestran abiertos con el título «Si ya tiene estos resultados, ingréselos».
- Los resultados ya respondidos también quedan visibles.
- El resto sigue en la sección plegada, ahora llamada «Otros resultados de laboratorio e imagen».
- No cambia puntajes.

**Verificación, antes del commit**
- `node --check` del script inline: OK.
- **Registro del 16/12, 548 casos, antes y después:** 0 cambios de 1.er lugar y 0 de top-5. Nadie ha respondido aún las preguntas nuevas.
- **Contrafactual en los evaluables** (diseño): con la respuesta de palpación, top-1 210 → 213 y 0 pérdidas. Con la prueba de parvovirus en gato, 3 gatos más quedan en 1.er lugar y 0 pierden.
- **`tests/equivalencia.spec.js` (800 casos, `EQ_REPORTE=1`):** 30 idénticos y 770 distintos, todos esperados. En los 800 casos hay 0 cambios de top-5 y de alta probabilidad.
  - `vistas.s3`: bloque de resultados clave y preguntas nuevas.
  - Alertas, en 19 casos (17 gatos y 2 con signos de trauma o cojera): aparecen «Resultados que pueden cambiar el diagnóstico» (la prueba de parvovirus del gato) o «Pregunta que más ayuda a diferenciar» (la palpación del miembro).
- **Escenarios** (3000 perfiles): típico 94,9 % y top-3 99,8 %, sin cambios. Fractura, ligamento cruzado, artrosis, osteosarcoma, politrauma y panleucopenia siguen en 100 % en el escenario típico.
- **Simulación** (3000 casos): 74,9 → 75,3 % (top-3 91,4 → 91,6 %). 2 mejoran y 0 empeoran.
- **Casos reales publicados:** 20/34 y 23/34, sin cambio.
- **Auditoría del catálogo:** 0 errores, 0 avisos (96 preguntas).
- **Pruebas de interfaz (Chromium):** 56 aprobadas, 8 omitidas. Se agregó la prueba «M55 · Palpación del miembro…» en `tests/v8.spec.js`.

## v8.0 — compilación 2026-12-17c · practicidad del llenado (M54) · 17/12/2026 · 11:20

Autorizada por la Dirección General. Origen: `docs/evaluaciones/evaluacion_motor_2026-12-17.md` (commit 050bcf6). No cambia ningún puntaje. Va en el bloque IIFE «M54», antes de `const ST = {`; tres ajustes puntuales van fuera del bloque, en `SIGSX`, `renderS3` y `regSnapshot`.

- **A · Celo como pregunta clave.** Aplica a hembra entera, no cachorra (< 6 meses), con vómito, dolor abdominal, anorexia, letargo, PU/PD, descarga vulvar o fiebre. Antes quedaba escondida en «Más preguntas».
  - Casos que la originaron: MC-8V5B33, MC-66VRWU y MC-3ALYUJ (piometra en 2.º o 3.er lugar). Con celo = sí, los tres quedan 1.º.
  - En el registro, la pregunta estaba respondida en 42 de 96 hembras enteras con signos compatibles.
- **B · «¿Días desde la monta?»** solo se muestra con gestación confirmada o probable, o con signo de parto o descarga vulvar. Antes salía a toda hembra con dolor abdominal: 25 casos del registro sin gestación la tuvieron visible.
- **C · Ayudas según la especie.**
  - `defq`, `vejiga`, `objeto`, `apet` y `pelea`: el texto sobre gatos pasa a `hf` y el perro tiene su propio texto.
  - `hto` y `tosdur`: el gato tiene su propio texto (antes leía el del perro).
  - «Se lame la vulva o vulva irritada» (`lamv`) solo se ofrece a hembras (`SIGSX`).
- **D · Registro: «Preguntas sin responder»** (`qPend`) ya no cuenta las respondidas por el examen físico o los antecedentes (temperatura, perfusión, auscultación, vejiga, glucemia, garrapatas, condición corporal, antecedentes). Antes, «temperatura» figuraba como pendiente en 243 casos que tenían la temperatura medida. Los casos ya registrados conservan el valor anterior.

**Verificación, antes del commit**
- `node --check` del script inline: OK.
- **Registro del 16/12, 548 casos, antes y después:** 0 cambios de 1.er lugar y 0 de top-5. Evaluables: top-1 210/336 y top-3 264, sin cambio.
- **`tests/equivalencia.spec.js` (800 casos, `EQ_REPORTE=1`):** 218 idénticos y 582 distintos, todos esperados. En los 800 casos hay 0 cambios de top-5, de alta probabilidad y de alertas.
  - `vistas.s3` (pantalla de preguntas): celo como clave, «Días desde la monta» oculta y ayudas por especie.
  - `vistas.s2` (pantalla de signos, solo machos): «Se lame la vulva» ya no se ofrece.
  - `respuestas` y `soap` (26 casos): la respuesta de «Días desde la monta» sin gestación, o el signo «lamido de vulva» marcado al azar en un macho, ya no entran.
- **Auditoría del catálogo:** 0 errores, 0 avisos.
- **Pruebas de interfaz (Chromium):** 55 aprobadas, 8 omitidas. Se agregó la prueba «M54» en `tests/v8.spec.js`.

## v8.0 — compilación 2026-12-17b · revisión de pruebas de interfaz tras M52 y M53 · 17/12/2026 · 10:08

Revisión pedida por la Dirección General para que el motor quede en orden para los médicos. No hay cambios clínicos.
- **Prueba «M45 · Shock hipovolémico baja 15» fallaba.** Desde M52, cuando el shock cede el 1.er lugar a la causa (a ≤ 10 puntos), se muestra con el puntaje de la causa y la prueba ya no veía la baja de M45, aunque se seguía aplicando.
  - El motor guarda ahora el puntaje propio del shock en `sc0`. La pantalla, el orden y los puntajes no cambian.
  - La prueba lee `sc0`.
- **Prueba nueva «M53»** en `tests/v8.spec.js`. Comprueba que:
  - la pregunta del mecanismo aparece con el signo «Herida o mordedura» y muestra las opciones nuevas;
  - corte → herida_lac 1.ª; cirugía → infección del sitio quirúrgico 1.ª; mordedura o sin responder → mordedura 1.ª;
  - el signo perineal está en los motivos Defecación y Urinario y pone la hernia perineal 1.ª;
  - GEN-TRA-524 está en el catálogo de cierre.
- **Resultado:** las pruebas de interfaz con Chromium (flujo, M49, v8, consola, médicos y sesión) pasan: 54 aprobadas, 8 omitidas, 0 errores de consola. Las 3 de WebKit no se pudieron correr: ese navegador no está instalado en el entorno de la nube.

## v8.0 — compilación 2026-12-17a · herida no por mordedura y aumento de volumen perineal (M53) · 17/12/2026 · 09:38

Autorizada por la Dirección General. Origen: `docs/evaluaciones/asertividad_inicial_2026-12-17_herida_hernia.md` (commit 085f493). Va en el bloque IIFE «M53», antes de `const ST = {`, y el código nuevo se agregó al catálogo de cierre (`VCIE`).

**E1 · Herida por corte, laceración o punción (no por mordedura)**
- Casos que la originaron: MC-7HTDG2 (herida cortopunzante), MC-P6D52G (herida infectada) y MC-T58ZBG (herida posquirúrgica inflamada). Los tres se cerraron como texto libre; el motor solo tenía «Heridas por mordedura».
- **«¿Mecanismo del trauma?»**: opciones nuevas «Corte, laceración o punción con un objeto» (`corte`) y «Herida de una cirugía reciente» (`qx`). No se reusaron «Herida penetrante» ni «Otro», porque hay mordeduras confirmadas con esas respuestas (MC-RUTD4X, MC-R9S6JG, MC-ZDEHF2).
- **Diagnóstico nuevo `herida_lac`**, con código de cierre nuevo **GEN-TRA-524**:
  - signo llave: «Herida o mordedura»;
  - mecanismo «corte» +40; mecanismo «mordedura» o «cirugía» −40;
  - requisito: mecanismo = corte; sin él, −40.
- **Mordedura:** mecanismo «corte» −30 y «cirugía» −40.
- **Infección del sitio quirúrgico (`isq`):** entra también con el signo «Herida o mordedura». Mecanismo «cirugía» +40. Requisito: cirugía reciente, signos de herida quirúrgica o mecanismo «cirugía»; sin ninguno, −40.
- Referencia: Pavletic M.M., *Atlas of Small Animal Wound Management and Reconstructive Surgery*, 4.ª ed., 2018.

**C1 · Signo «Aumento de volumen perineal (a un lado del ano)» (`perin`)**
- Casos que la originaron: MC-YJD5ZX y MC-H3MAUW.
- Aparece en los motivos Defecación y Urinario.
- **Hernia perineal:** el signo entra como llave y suma +40, igual que la respuesta de la pregunta de defecación.
- **Estreñimiento:** el signo resta −15.
- Referencia: Gill S.S. & Barstad R.D. 2018, *Vet Clin Small Anim* 48:781–795.

**Verificación, antes del commit**
- `node --check` del script inline: OK.
- **Registro del 16/12, 548 casos, antes y después:** 0 cambios de 1.er lugar y 0 de top-5. Los datos nuevos aún no se han registrado. Evaluables: top-1 210/336 y top-3 264, sin cambio.
- **Contrafactual con el dato que correspondía:** los 5 casos quedan 1.º.

| Caso | Dato agregado | Resultado |
|---|---|---|
| MC-7HTDG2 | corte | herida_lac 75 frente a mordedura 30 |
| MC-P6D52G | corte | herida_lac 75 |
| MC-P6D52G | cirugía | isq 45, en empate clínico con shock |
| MC-T58ZBG | cirugía | isq 40 |
| MC-YJD5ZX | signo perineal | hernia 110 frente a prostatitis 95 |
| MC-H3MAUW | signo perineal | hernia 105 |

  - Si se registran esos datos y los cierres usan el código, el top-1 sería 215/336 (64,0 %).
- **`tests/equivalencia.spec.js` contra HEAD** (800 casos, `EQ_REPORTE=1`): 621 idénticos y 179 distintos.
  - Los 179 difieren solo en la pantalla de signos y preguntas: el signo nuevo y las opciones nuevas del mecanismo.
  - 0 cambios en top-5, 1.er lugar, lista de alta probabilidad y alertas.
  - En 1 caso entra `isq` más abajo del top-5: edema de la herida quirúrgica con herida.
- **Casos ficticios:**
  - Simulación (3000 casos): top-1 74,6 % → 74,9 %; hernia perineal 63,2 % → 94,7 %; herida_lac (perfil nuevo) 100 %. Ningún perfil empeora.
  - `tests/escenarios_dx.mjs`:
    - típico 94,8 % → 94,9 %; la hernia perineal sale de los fallos en típico (73 % → 100 %);
    - estrés sin excepciones.
    - Bajas esperadas: `isq` con solo el signo «Herida» y `herida_lac` sin responder el mecanismo no quedan 1.º.

## v8.0 — compilación 2026-12-16b · asertividad inicial: 8 ajustes de ponderación y «Empate clínico» (M52) · 16/12/2026 · 14:21

Autorizada por la Dirección General a partir de la evaluación `docs/evaluaciones/asertividad_inicial_2026-12-16.md` (commits ec657e5 y 77f0146). Usa el registro del 16/12 (exportación de las 16:00 UTC) con los datos de tiempo cero, es decir, los ingresados antes del SOAP.

**Cambios.** Van en el bloque IIFE «M52», antes de `const ST = {`, salvo P07.

| # | Cambio | Casos que lo originaron |
|---|---|---|
| P01 | La escala de dolor del examen (`ex.dolor`) entra a las respuestas como `dolorx`. `dolor_pseudo` exige signos de dolor o dolor 2–3; si no, −15 | MC-5YQTH8, MC-G6PC8C, MC-WERBAV, MC-V7UZQK, MC-NHM5TS |
| P02 | Si el shock hipovolémico queda 1.º y la causa está a ≤ 10 puntos, la causa pasa a 1.º. El shock queda 2.º, con el mismo puntaje y la nota «El shock es un estado» | MC-RH436M, MC-G2HF4L, MC-AN5R8V, MC-W2QQL4, MC-CAP4V6, MC-LNAQAW |
| V1 | Insignia «Empate clínico» en el 1.º y el 2.º cuando están a ≤ 10 puntos. Con ese margen, en el registro el 1.º acierta 40 % y el 1.º o el 2.º, 69 % | — |
| P04 | Tos aguda (< 2 semanas): colapso traqueal −15 y CIRDC +10 | MC-CUSMEW, MC-5YQTH8, MC-YZ633T |
| P05 | Próstata aumentada: urolitiasis canina −20 | MC-QQB564, MC-Q8RYRL |
| P07 | Panleucopenia: la regla «adulto joven −15» solo resta si el gato tiene alguna vacuna (`vpl` = prot, parc o desc). Se aplicó en la propia regla `R("panleuco","edad",["e2"],…)`, porque se crea después de `const ST` | MC-EMX6V6, MC-5RFTUJ |
| P09 | Epistaxis: hemoparásitos +10 | MC-PSB3AV |
| P13 | Obstrucción GI sin vómito, arcadas ni hilo, y sin objeto, cuerpo extraño en la ecografía ni masa o asas plegadas: −25 | MC-5Y9DA9 |
| P18 | Signo «Larvas en una herida»: peso en miasis de 50 a 70 | MC-W3F2M4 |
| F1 | `DX_EQUIV`: «Hemoparásitos» del catálogo de cierre (GEN-HEM-085) ≡ PER-INF-HEM-003 | — |

- Las referencias bibliográficas están en el comentario del bloque y en el informe.
- **No se aplicaron:**
  - Insulinoma, microlitiasis y muerte embrionaria: se cerraron como texto libre, sin código, así que no se pueden mapear en `DX_EQUIV`.
  - E1 (herida no por mordedura), C1 (aumento de volumen perineal), C2 (PU/PD en vómito geriátrico) y D1 (examen de cabecera primero): falta diseñarlas y medirlas.

**Verificación, antes del commit**
- `node --check` del script inline: OK.
- **Registro del 16/12, 336 casos evaluables, en tiempo cero:**

| Periodo | Top-1 HEAD | Top-1 nuevo | Top-3 HEAD | Top-3 nuevo |
|---|---|---|---|---|
| Total | 198 (58,9 %) | **210 (62,5 %)** | 265 | 264 |
| Validación (30 % reciente, desde el 05/12 16:30 UTC) | 56 | **62** | 77 | 77 |
| Diseño | 142 | 148 | 188 | 187 |

  - **Ganan el 1.er lugar (14):** MC-5Y9DA9, MC-W2QQL4, MC-EMX6V6, MC-V7UZQK, MC-CUSMEW, MC-QQB564, MC-AN5R8V, MC-WERBAV, MC-PSB3AV, MC-G6PC8C, MC-G2HF4L, MC-W3F2M4, MC-RH436M y MC-5YQTH8.
  - **Pierden el 1.er lugar (2):**
    - MC-E36RTU: el definitivo es «dolor agudo», pero el examen registró dolor 0.
    - MC-6VPVW7: el shock cede ante el hipotiroidismo.
  - **Sale del top-3 MC-L62LRL:** el definitivo es «dolor agudo» con dolor 0 y un síncope; es un cierre inconsistente.
- **Todos los casos del registro (548):** cambia el 1.er lugar en 27; los 8 que no son de la tabla anterior son abiertos o no evaluables. Cambia el top-5 en 89.
- **`tests/equivalencia.spec.js` contra HEAD** (800 casos, `EQ_REPORTE=1`): 269 idénticos y 531 distintos.
  - La mayoría difiere solo en las respuestas (nuevo `dolorx`, 254) o en la lista de diagnósticos (insignia «Empate clínico» y notas).
  - Cambia el top-5 en 66 casos y la lista de alta probabilidad en 41.
  - Cambia el 1.er lugar en 17 casos: en 13 el shock cede a la causa (P02) y en 4 aparece miasis 1.ª al marcar larvas (P18).
  - Las alertas cambian en 3 casos: «Pregunta que más ayuda a diferenciar» en 2 y «Resultados que pueden cambiar el diagnóstico» en 1. Dependen del diferencial.
- **Regresión de la evaluación** (simulación de 3000 casos y `tests/escenarios_dx.mjs`):
  - Top-1 de la simulación: 74,7 % → 74,5 %. Típico: 94,8 % sin cambio.
  - Riesgo conocido: en el shock puro sin preguntas respondidas, el shock queda 2.º (P02), por eso se acompaña de «Empate clínico».

## v8.0 — compilación 2026-12-16a · panleucopenia con leucocitos normales (M50) y equivalencias en la retroalimentación (M51) · 16/12/2026 · 11:45

Autorizadas por la Dirección General a partir del análisis de las 10:35, con la exportación del 16/12 a las 10:00.

**M50 · Panleucopenia felina: los leucocitos normales o altos la hacen improbable**
- **Evidencia:** desde el 28/11, la panleucopenia quedó 1.ª y no se confirmó en 4 casos que no se habían atendido: MC-69UUDS, MC-ZC4WWG, MC-5KDJ8K y MC-N5EZK6. En el mismo período se confirmó en 15 casos, 11 de ellos en 1.er lugar.
- **Causa:** la leucopenia sumaba +30, pero los leucocitos normales no restaban nada. MC-5KDJ8K tenía leucocitos normales y la panleucopenia quedó 1.ª; el definitivo era pancreatitis.
- **Cambio:** un bloque IIFE antes de `const ST = {` agrega a `panleuco` la regla `["leuco",["n","alto"],-30,"Leucocitos normales o altos: improbable"]`. Solo actúa cuando se responde el leucograma.
- Se descartó endurecer también la regla de edad adulta: en la simulación bajaba a MC-7G46FC, que era panleucopenia confirmada.

**M51 · `scripts/retroalimentacion.mjs` aplica DX_EQUIV.** No cambia el motor ni los puntajes.
- **Problema:** el script comparaba el código del cierre sin aplicar las equivalencias. MC-9NR669 (bronconeumonía GEN-RES-025, equivalente a GEN-RES-166) salía «fuera del catálogo» aunque el motor lo tenía 3.º.
- **Cambio:** la nueva función `dxEquivDe()` lee de `index.html` la base de `DX_EQUIV` y cada `Object.assign` posterior (11 equivalencias). Con ellas se normalizan el código del cierre, `sal.top` y el diagnóstico que se busca en el motor.
- **Resultado:** con el registro del 16/12 siguen siendo 128 candidatos. MC-9NR669 pasa de «fuera del catálogo» a la posición registrada 3.ª.

**Verificación, antes del commit**
- `node --check` del script inline y del script de retroalimentación: OK.
- **Registro desde el 28/11 (311 casos), antes y después:**
  - Cambia el 1.er lugar en 2 casos:
    - MC-5KDJ8K: pancreatitis, el definitivo, pasa de 2.ª a 1.ª.
    - MC-Y9ASEL: caso abierto; pasa a 1.º retrovirosis.
  - En MC-ZQ33QB y MC-NKQNX8 la panleucopenia sale del top-3; su definitivo y su 1.er lugar no cambian.
  - Ningún diagnóstico definitivo empeora. Los 15 casos confirmados de panleucopenia conservan su posición.
- **`tests/equivalencia.spec.js` contra HEAD (800 casos, `EQ_REPORTE=1`):** 766 idénticos y 34 distintos.
  - Los 34 son gatos (o casos sin especie) con leucocitos «normales» o «leucocitosis» en los que baja la panleucopenia.
  - Cambia el top-5 en 8 casos, el 1.er lugar en 3 y la lista de alta probabilidad en 6.
  - Los títulos de las alertas no cambian. En 2 casos cambia el contenido de «Pregunta que más ayuda a diferenciar», porque depende del diferencial.
  - No hay diferencias fuera de la panleucopenia.
- **`tests/v8.spec.js`:** 33 OK y 1 falla. La que falla es la prueba del Excel: la nube no puede descargar la biblioteca XLSX de cdnjs. Falla igual con la compilación anterior.

## v8.0 — compilación 2026-12-15a · M49 pasa a versión oficial · 15/12/2026 · 20:10

La Dirección General autorizó publicar la prueba piloto M49 (cierre simplificado). Los cambios y la evidencia están en la sección siguiente.

- `index.html` es ahora el piloto, con dos diferencias: carga `config.js` en lugar de `../config.js` y lleva `MC_BUILD="2026-12-15a"`. `version.json` tiene la misma compilación. `MC_VERSION` sigue en 8.0. Al tocar «Nuevo paciente», los dispositivos se actualizan solos.
- `piloto/index.html` ahora solo redirige a la página oficial, y se borró `piloto/version.json`. `tests/m49.spec.js` prueba la página oficial.
- **Verificación sobre la página oficial:**
  - `node --check`: OK.
  - **Equivalencia de 800 casos contra la compilación 2026-12-08a**, con el mismo resultado que el piloto:
    - Top-5 y alta probabilidad idénticos en los 800.
    - En 597 cambia solo el dibujo de las preguntas eco y T-FAST.
    - En 2 aparece además «Pregunta que más ayuda a diferenciar».
  - `m49.spec.js` (14 pruebas), `v8.spec.js`, `sesion.spec.js` y `v8_medicos.spec.js`: 49 OK; se saltan 3 que necesitan el servidor de prueba.
  - El código del motor es idéntico al del piloto, que ya se verificó contra el registro desde el 28/11 y el Excel.

## v8.0 — compilación 2026-12-15a-piloto · cierre simplificado: hallazgos propios por examen, hemograma y heces, un solo control al guardar (M49) · 15/12/2026 · 18:45 · prueba piloto (publicada como oficial en la compilación 2026-12-15a)

Pedido de la Dirección General. Es un cambio de interfaz, así que se publica **solo como prueba piloto**, en `piloto/` (https://mrogelchivopets-crypto.github.io/hvcp-motor-clinico/piloto/). La página oficial (`index.html`, compilación 2026-12-08a) y `version.json` **no cambian**. El piloto pasa a ser oficial solo cuando la Dirección General lo indique: entonces se copia `piloto/index.html` a `index.html`, con `config.js` en lugar de `../config.js`, y se actualizan `MC_BUILD` y `version.json`; `MC_VERSION` sigue en 8.0.

Los casos del piloto van al registro real, con la versión `8.0+2026-12-15a-piloto`, que permite separarlos en el Excel.

**Evidencia (registro desde el 28/11; 227 cierres, exportación del 15/12):**
- Exámenes anormales: eco 52, 4Dx positivo 65, Rx abdomen 20, T-FAST 12, Rx tórax 10, orina 1.
- 33 llevan el hallazgo «No determinado»: eco 18, Rx abdomen 7, Rx tórax 5, T-FAST 2, orina 1. El hallazgo obligatorio (M9) se llenaba con «No determinado» para poder guardar. Además, eco y Rx compartían la lista de la pregunta del motor, sin hallazgos propios de cada examen.
- El hemograma y el examen de heces no tenían casilla: se anotaban en «Otros resultados» o en las notas (10 cierres mencionan hemograma; 2, heces o parásitos).
- Guardar podía encadenar hasta tres ventanas: M10, M46 (`confirm()`) y «No registró el diagnóstico» (`confirm()`).

**Parte A · cierre**
- **A1 · Hallazgos propios por examen**, opcionales y de selección múltiple:
  - Rx tórax, T-FAST, Rx abdomen, eco y orina tienen su propia lista, más «Otro», que abre un texto de hasta 120 caracteres.
  - Se guardan en `tests[id+"_hs"]` (lista) y `tests[id+"_otro"]`.
  - `tests[id+"_h"]` conserva su significado: el primer hallazgo marcado, con su equivalente en el motor cuando lo tiene (así `regDatosCierre` lo sigue pasando al motor).
  - Los cierres nuevos no ofrecen «No determinado». Los viejos se leen, se muestran («Registrado antes: …») y se exportan igual.
  - 4Dx no cambia: una sola opción y el aviso M38. Ya no ofrece «No determinado».
  - Decisiones en las listas:
    - La silueta cardíaca de la Rx de tórax se separa en «aumentada» y «globosa» (esta última pasa al motor como derrame pericárdico).
    - En la eco no se agregó «Riñones aumentados o nefritis», porque la opción M43 «Riñones alterados» ya lo cubre.
- **A2 · Exámenes nuevos:**
  - Hemograma (`hg`: anormal o normal), con hallazgos: anemia regenerativa, anemia no regenerativa, leucopenia, leucocitosis, trombocitopenia y hemoparásitos.
  - Examen general de heces (`egh`: positivo o negativo), con hallazgos: Giardia, coccidias, nematodos, Trichuris y sangre.
  - Están en el cierre, en la lista de exámenes de M10 (`PRU`) y en las hojas «Casos» y «Diccionario» del Excel (dos columnas nuevas al final del bloque de exámenes).
  - El tablero no lista los exámenes del cierre: sin cambio.
- **A3 · Un solo control al guardar.** Solo bloquean dos cosas:
  - un cierre sin diagnóstico, sin «Sin diagnóstico definitivo» y sin ningún dato;
  - un diagnóstico sin base de confirmación.
  
  Lo demás va a un panel único, «Revise antes de guardar», con «Volver» y «Guardar así»:
  - la base de la confirmación sin el examen que la respalda (M10);
  - valores fuera de rango (M46), que además se ven en rojo en su propio campo apenas se escriben;
  - un cierre sin diagnóstico definitivo.
  
  Junto a los hallazgos se lee: «Hallazgo opcional: ayuda a ajustar el motor».
- **A4 · Formulario más corto:**
  - Arriba van los exámenes que el motor recomendó en la nota SOAP del caso y los que ya tienen resultado. Con la base «Imagen» suben todos los de imagen; con «Laboratorio», los de laboratorio. El resto queda en «+ Agregar examen».
  - Los valores numéricos van en «Valores de laboratorio (opcional)», desplegable. Se abre si hay valores o si el motor recomendó química, electrolitos, hemograma, lactato, glucosa, hematocrito y proteínas totales, o perfil renal.
  - Concomitantes y notas quedan recogidos («+ Agregar concomitante», «+ Agregar nota») salvo que tengan contenido.
  - Los avisos M34 y M38 no cambian.

**Parte B · motor**
- **B1.** Pregunta `eco`, opción nueva `fbrad` «Fetos vivos con bradicardia (estrés fetal)» (roja):
  - Distocia +25, «Estrés fetal en la ecografía».
  - Alerta roja «Bradicardia fetal», con texto distinto para la perra y para la gata.
  - Refs.: Lopate 2008; Zone & Wanke 2001.
  - La pregunta `eco` ahora también se muestra con el signo «parto», que antes no la mostraba en la distocia.
- **B2.** Pregunta `tfast`, opción nueva `consol` «Consolidación pulmonar (neumonía)» (amarilla): neumonía +20, «Consolidación en T-FAST o radiografía».

**Lo que se quita:**
- el bloqueo por hallazgo obligatorio (M9);
- la ventana M10 «Falta el resultado que confirma el diagnóstico», que pasa a ser un punto del panel;
- el `confirm()` de valores improbables (M46);
- el `confirm()` de cierre sin diagnóstico definitivo.

**Verificación (piloto frente a la compilación oficial 2026-12-08a):**
- `node --check` del script inline: OK.
- **Registro desde el 28/11** (304 casos, 227 con cierre): `regDatosCierre`, la entrada al motor con y sin cierre, el texto de hallazgos y los indicadores (`regStats`) dan resultados **idénticos**.
- **Excel:**
  - «Casos»: las columnas anteriores son idénticas. Hay 2 columnas nuevas (Hemograma, Examen general de heces), vacías en los cierres anteriores. Los 32 cierres con «No determinado» se exportan igual.
  - Las hojas Indicadores, Por médico, Por diagnóstico, Fuera del motor y Matriz ML son idénticas.
  - «Diccionario»: 5 filas nuevas o con texto nuevo.
- **Equivalencia (800 casos, `EQ_REPORTE=1`):**
  - Top-5 y lista de alta probabilidad idénticos en los 800.
  - En 597 cambia solo el dibujo de las preguntas eco y T-FAST, por los botones nuevos.
  - En 2 aparece además «Pregunta que más ayuda a diferenciar»:
    - uno de neumonía, porque ahora la T-FAST la diferencia;
    - uno de distocia, porque la eco ahora se ve con «parto».
  - Las combinaciones aleatorias no marcaron `fbrad` ni `consol`. Su efecto se probó aparte en `tests/m49.spec.js`.
- `v8.spec.js` y `sesion.spec.js`: OK.
  - `flujo.spec.js` se salta sin `.env`; se actualizó su comentario.
  - `v8_consola` con WebKit no corre en la nube porque falta el navegador; con Chromium, OK.
- **`tests/m49.spec.js` (nuevo, sobre el piloto): 14 pruebas OK.**
  - Bronconeumonía: Rx anormal + patrón alveolar + base imagen se guarda con un toque. Distocia: la eco con «fetos con bradicardia» se guarda y sale en el Excel. Ambas en celular 390 × 844 y en escritorio, claro y oscuro.
  - Eco anormal sin hallazgo: se guarda sin avisos.
  - Base imagen sin examen + Na 200 + sin diagnóstico: un solo panel con 3 puntos, con el sodio en rojo. «Volver» no guarda; «Guardar así» guarda.
  - «Otro» con texto, hemograma y heces aparecen en «Hallazgos específicos» y en sus columnas.
  - Solo arriba los recomendados: la eco y la Rx de abdomen en la distocia, y la Rx de tórax en la neumonía.
  - Solo bloquean los dos casos indicados. Un cierre viejo con «No determinado» se lee igual.
  - En la consulta, eco `fbrad` + parto deja la distocia primero con la alerta roja (perra y gata); T-FAST `consol` sube la neumonía 20.
  - Sin desplazamiento horizontal y sin errores en la consola.

## Tablero · 15/12/2026 · flechas para ordenar cada tabla por cualquier columna (pedido por Melvyn; reemplaza el selector «Ordenar listas»)

Melvyn prefirió, en lugar de un solo botón para todo el tablero, una flecha en cada indicador para ordenar cada tabla como quiera. Se quita el selector «Ordenar listas» de la entrada anterior (mismo día), y la página vuelve al orden de siempre más las flechas.

- **Qué cambia (`scripts/tablero/generar_tablero_html.py`):** el título de cada columna de todas las tablas lleva una flecha (⇅). Las tablas siguen mostrando por defecto su orden de siempre.
  - 1.er toque: de mayor a menor si la columna es de números, porcentajes, tiempos o fechas (la más reciente primero); A–Z si es de texto. Se ordena en español: las tildes no separan y la Ñ va después de la N.
  - 2.º toque: al revés (▲).
  - 3.er toque: vuelve al orden original (⇅).
  - Los empates conservan el orden original, y las celdas vacías («—») van siempre al final.
  - Cada tabla recuerda su orden en el navegador (`tablero_orden_cols`), también al cambiar las fechas y al recargar. Si el navegador no deja guardar, funciona igual sin recordar.
  - **Filas que no se mueven:**
    - «Crítico ER (marcado alguna vez)» va siempre primero.
    - «Sin marcar» va siempre al final.
    - La fila de total va siempre al final.
    - En «Por médico», los «Sin perfil · disp. …» se ordenan entre ellos y van siempre al final.
  - Las gráficas de barras («Casos en que se recomendó cada área», «Casos por turno», tramos de tiempo) y las columnas por día no cambian.
  - Un aviso bajo el encabezado y la nota «Cómo se calculan los indicadores» explican cómo usar las flechas.
- No cambia el motor (`index.html`, `MC_BUILD` ni `version.json`).
- **Verificación:**
  - `py_compile` de los dos scripts del tablero y `node --check` del script generado: OK.
  - Se generó con la exportación del 15/12 (541 casos). Sin tocar las flechas, el contenido y el orden de todas las tablas y gráficas son idénticos al tablero anterior en «Todo», «7 días», «Último día», «Ayer», «30 días» y «Este mes».
  - **Se probaron:**
    - A–Z, Z–A y regreso al orden original («Acierto por diagnóstico»);
    - números («Top-3» y «% cerrado», con las celdas «—» al final);
    - tiempos (medianas) y fechas («Perfil creado», «Cerrados por tiempo» y «Casos en que el motor no acertó», la más reciente primero);
    - las filas fijas de los grupos y del total;
    - los «Sin perfil» al final;
    - una tabla de «Cada examen, por área».
  - El orden se conserva al cambiar las fechas y al recargar. Con el almacenamiento bloqueado no da error.
  - Escritorio y celular (390 × 844), en claro y oscuro: sin desplazamiento horizontal de la página ni errores en la consola.

## Tablero · 15/12/2026 · orden alfabético o de mayor a menor en las listas (pedido por Melvyn)

- **Qué cambia (`scripts/tablero/generar_tablero_html.py`):** en la barra del filtro de fechas hay un grupo nuevo, «Ordenar listas», con los botones «Mayor a menor» (predeterminado) y «A–Z».
  - Todas las listas de abajo se reordenan al momento.
  - El mismo selector («Ordenar: Mayor a menor | A–Z») está también debajo del título de cada sección que se puede ordenar: exámenes recomendados, «¿Qué faltó…?», acierto por sistema, acierto por diagnóstico, por médico, casos por turno y grupos aparte. Melvyn no lo encontraba en la barra de arriba. Todos los botones están sincronizados, y el botón pulsado se queda en el mismo lugar de la pantalla.
  - La elección se guarda en el navegador (`tablero_orden`). Si el navegador no deja guardar, se usa «Mayor a menor» y no da error.
  - El orden se hace con una sola función, `ordenarLista`. En «Mayor a menor» conserva los desempates de antes. En «A–Z» ordena en español: las tildes no separan (Á junto a A) y la Ñ va después de la N; con el mismo nombre, va primero el número mayor.
  - La nota de «Por médico» y la de «Cómo se calculan los indicadores» dicen «en orden alfabético» cuando se elige A–Z.
- **Listas que obedecen al selector:**
  - Exámenes recomendados: «Casos en que se recomendó cada área» y «Cada examen, por área», tanto las áreas como los exámenes dentro de cada una.
  - «Datos que más faltaron»: primero se eligen los 20 más frecuentes y después se ordenan, así que en A–Z aparecen los mismos 20 datos.
  - Acierto por sistema y acierto por diagnóstico.
  - Por médico: los «Sin perfil · disp. …» van siempre al final, en los dos modos.
  - Casos por turno.
  - Grupos aparte (estado de conciencia y estado hemodinámico): «Crítico ER (marcado alguna vez)» sigue primero y «Sin marcar» sigue al final.
- **Listas que no cambian:**
  - Los tramos de tiempo siguen de menor a mayor.
  - Casos por día y las columnas por día siguen en orden cronológico.
  - «Casos en que el motor no acertó» y el detalle caso por caso de «¿Qué faltó…?» siguen del más reciente al más antiguo.
  - «Cerrados por tiempo» sigue de más a menos horas.
  - «Diagnósticos definitivos que el motor no tiene» es una lista de casos.
  - Su orden tiene un sentido temporal o clínico.
- No cambia el motor (`index.html`, `MC_BUILD` ni `version.json`).
- **Verificación:**
  - `py_compile` de los dos scripts del tablero y `node --check` del script generado: OK.
  - Se generó con la exportación del 15/12 (541 casos) y se comparó con el tablero anterior en «Mayor a menor». En 22 listas y en los rangos «Todo», «7 días», «Último día», «Ayer», «30 días» y «Este mes», el orden y el contenido son idénticos.
  - En A–Z, en todos esos rangos:
    - todas las listas del selector quedan en orden alfabético;
    - los «Sin perfil» quedan al final y las filas fijas de los grupos no se mueven;
    - «Datos que más faltaron» muestra los mismos 20 datos;
    - las listas que no cambian quedan iguales.
  - Al recargar, recuerda el modo. Con el almacenamiento bloqueado funciona sin error.
  - Escritorio y celular (390 × 844), en claro y oscuro: sin desplazamiento horizontal ni errores en la consola.

## Script de exportación · 11/12/2026 · el tablero usa el lanzador `py` en Windows (no cambia el motor)

Autorizado por la Dirección General el 11/12/2026 («si»). Desde el 09/12 cada exportación terminaba con «tablero: ERROR no se encontró Python»: en cp-admin01 el comando `python` apunta al acceso directo de la Microsoft Store.

- **Qué cambia (`scripts/exportar_registro.mjs`, `generarTablero`):** en Windows se usa `py` y, si no existe, `python`; en otros sistemas, `python3` y luego `python`. La variable `PYTHON` sigue teniendo prioridad.
- No cambia `index.html`, `MC_BUILD` ni `version.json`: puntajes, listas, alertas y nota SOAP quedan iguales.
- **Verificación:** `node --check` del script: OK. Prueba del respaldo: si el primer comando no existe, usa el siguiente.
- Para que surta efecto, cp-admin01 debe tener el repositorio al día (`git pull`), lo que la exportación hace sola al empezar si no hay cambios locales.

## v8.0 — compilación 2026-12-08a · 08/12/2026 11:18 · aviso de valor improbable en los laboratorios del cierre (M46)

Autorizada y publicada por la Dirección General el 08/12/2026 («apruebo M46 y publica»), del análisis de las 10:35 sobre la exportación de las 10:00 (casos desde el 07/12 a las 16:35).

- **M46 · Aviso de valor improbable en los laboratorios del cierre (solo interfaz; no cambia puntajes).**
  - **Por qué:** 3 cierres con sodio de 110–112 mmol/L en pacientes alerta, sin signos de hiponatremia: MC-25RLKT, MC-YVERYQ y MC-PVCZGQ. Además, los dos últimos tienen el mismo K (4,2) y el mismo BUN (13). Es probable que sea un error de captura o de unidad. Estos valores le dicen al motor «hiponatremia y Na/K bajo» (`regDatosCierre`) y pasan al Excel.
  - **Qué cambia:** función nueva `labsImprobables` y rangos `LAB_RANGO`, junto a `LABN`. Al guardar el cierre, si Na < 120 o > 180 mmol/L, K < 2 o > 9 mmol/L, glucosa < 20 o > 800 mg/dL, Hto < 5 o > 80 % o creatinina > 20 mg/dL, se pide confirmar: «Valor fuera del rango habitual: … Revise el valor y la unidad. ¿Confirmar y guardar?». Si el médico confirma, se guarda igual; si no, vuelve al formulario. Es una edición puntual en `regGuardarCierre()`, después del aviso M9 del hallazgo.
- **Verificación contra la 2026-12-07a (`HEAD`), antes del commit:**
  - `node --check` del script: OK.
  - **Registro desde el 28/11 (206 casos, exportación del 08/12 10:00):** 206 listas idénticas antes y después, con y sin los resultados del cierre.
  - **Equivalencia, 800 casos con `EQ_REPORTE=1`:** 800 idénticos.
  - `tests/v8.spec.js`: 34 OK. La prueba del Excel pasó con la librería xlsx local, porque en la nube el CDN está bloqueado. `flujo.spec.js` y `sesion.spec.js`: OK; se omiten 5 que necesitan Supabase.
  - **Prueba del aviso en la página:**
    - Na 110: pide confirmar. Si el médico cancela, no se guarda; si confirma, se guarda.
    - Na 144: se guarda sin aviso.

## v8.0 — compilación 2026-12-07a · 07/12/2026 11:53 · shock hipovolémico en paciente alerta con pulso normal (M45)

Autorizada y publicada por la Dirección General el 07/12/2026 («aprobado y publica»), del análisis de las 10:35 sobre la exportación de las 10:44. Casos desde el 04/12 a las 16:00, porque el fin de semana no hubo exportación.

- **M45 · Shock hipovolémico / hemorrágico (GEN-SIS-217).**
  - **Por qué:** desde el 28/11 quedó 1.º en 6 casos y no se confirmó en ninguno: MC-LB266U, MC-GKGCKK, MC-AN5R8V, MC-XLASH9, MC-CAP4V6 y MC-PSB3AV. En 3 el paciente estaba alerta y con pulso femoral normal (MC-LB266U, MC-XLASH9 y MC-PSB3AV). La palidez, el TLLC prolongado o la deshidratación venían de la causa: panleucopenia, EII y ehrlichiosis.
  - **Qué cambia (bloque antes de `const ST = {`):** con conciencia «Alerta» y pulso normal, baja 15 puntos, con el texto «Alerta y con pulso normal: buscar la causa de la palidez o del TLLC prolongado». Sigue en la lista. Se envuelve `scoreDx()` (como M42), se reordena y se recalculan los empates. Las alertas de triaje («Shock descompensado» y otras) no cambian.
- **Verificación contra la 2026-12-06c (`HEAD`), antes del commit:**
  - `node --check` del script: OK.
  - **Registro desde el 28/11 (195 casos, exportación del 07/12 10:42):** cambian 15 listas, en todas solo el puntaje de Shock hipovolémico.
    - Cambia el 1.er lugar en 3. MC-LB266U: panleucopenia (definitivo) 2.º → 1.º. MC-PSB3AV: ehrlichiosis (definitivo) 3.º → 2.º. MC-XLASH9: EII sigue 4.ª.
    - Ningún definitivo empeora. No hay ningún shock hipovolémico confirmado entre los afectados.
  - **Equivalencia, 800 casos con `EQ_REPORTE=1`:** 785 idénticos y 15 distintos, todos por Shock hipovolémico (−15 o fuera de la lista).
    - 5 cambian el top-5 y 3 la lista de alta. En todos, la única diferencia es que baja Shock hipovolémico.
    - 1 agrega el aviso informativo «Pregunta que más ayuda a diferenciar» porque cambió el diagnóstico que compite.
    - Los otros 10 cambian solo por debajo del top-5 o en las vistas.
  - `tests/v8.spec.js`, `flujo.spec.js` y `sesion.spec.js`: OK, con una prueba nueva de M45. Se omiten 5 que necesitan Supabase. La prueba del Excel pasó con la librería xlsx local, porque en la nube el CDN está bloqueado.

## v8.0 — compilación 2026-12-06c · 06/12/2026 · se publican M42, M43 y M44 (compilación 2026-12-04b de la PC) junto con los cambios del 06/12

La Dirección General pidió subirlas el 06/12/2026 («Ok, actualiza»). Las aprobó el 04/12; el detalle está en la sección 2026-12-04b. Esa compilación quedó en la rama `propuesta/m42-m44` y nunca llegó a `main`. Ahora se integra sobre la 2026-12-06b. Se conserva el gráfico «Versión del motor» de un solo total por versión. La rama `propuesta/m41-malassezia` es una versión anterior de la propuesta de Malassezia y M44 la reemplaza: no debe integrarse. Desde la nube no se pudo borrar; se puede borrar en GitHub.

- **Verificación contra la 2026-12-06b (`HEAD`):**
  - `node --check` del script: OK.
  - **Registro (313 casos, copia del 01/12):** 299 iguales y 14 distintos, todos explicados.
    - 11 casos por M42: Neoplasia mamaria baja 35 puntos fuera del motivo `rep`. Deja de ser 1.ª en MC-RCEX9N, MC-S43EAP, MC-X4MK79 y MC-ZY74B9. También cambian MC-6GGUP4, MC-GGBYCR, MC-GVPEEA, MC-AD73CL, MC-HJURA4 y MC-XVPFSA.
    - 4 casos con signos de piel por M44: aparecen las preguntas de citología y raza (MC-38VGBW, MC-5X9RGN, MC-PRZL26, MC-R9S6JG). En MC-R9S6JG entra Malassezia con 10 puntos, lejos del top-5.
  - **Equivalencia, 800 casos con `EQ_REPORTE=1`:** 353 idénticos y 447 distintos, la misma cifra que reportó la compilación 2026-12-04b.
    - 67 cambian el top-5 y 47 la lista de alta. En todos, la única diferencia es que baja Neoplasia mamaria.
    - 8 cambian un aviso informativo.
  - `tests/v8.spec.js`, `flujo.spec.js` y `sesion.spec.js`: 35 OK, incluidas las pruebas de M42–M44. Se omiten 5 que necesitan Supabase. La prueba del Excel pasó con la librería xlsx local.

## v8.0 — compilación 2026-12-06b · 06/12/2026 07:43 · «Versión del motor»: solo el total por versión

Pedido de la Dirección General el 06/12/2026, después de ver la 2026-12-06a: no mostrar las compilaciones, solo el valor agrupado.

- El gráfico muestra una sola barra por versión (v8.0, v7.9.7, v7.9.6), que suma todas sus compilaciones, de la versión más nueva a la más antigua. Se quita el detalle desplegable por compilación de la 2026-12-06a.
- Solo el panel de uso: no cambia puntajes, listas, alertas, la nota SOAP ni el Excel.
- **Verificación:**
  - `node --check`: OK.
  - Equivalencia, 800 casos: 800 idénticos.
  - `tests/v8.spec.js`, `flujo.spec.js` y `sesion.spec.js`: OK. El Excel pasó con la librería xlsx local.
  - Vista en el teléfono con las cifras de la captura: v8.0 180, v7.9.7 236, v7.9.6 1.

## v8.0 — compilación 2026-12-06a · 06/12/2026 07:35 · «Versión del motor» agrupada por versión en el panel de uso

Pedido de la Dirección General el 06/12/2026: en el panel «Uso», cada compilación salía como una barra suelta (v7.9.7, v7.9.7+2026-11-25a, v8.0+2026-12-04a…), mezcladas y ordenadas por número de casos.

- **Qué cambia (solo el panel de uso del registro; no cambia puntajes, listas, alertas, la nota SOAP ni el Excel):**
  - Una barra por versión (v8.0, v7.9.7, v7.9.6), de la más nueva a la más antigua, con el total de casos. Entre paréntesis, el número de compilaciones.
  - Al tocar una versión se despliegan sus compilaciones, una por cada cambio o análisis publicado, de la más nueva a la más antigua. Se muestran con fecha y letra (p. ej. «04/12/26 · a») y la que está en uso lleva «· actual».
  - La versión más nueva aparece abierta. Una versión sin compilaciones (v7.9.6) queda como una sola barra.
  - Función nueva `usoVersiones`.
- **Verificación (antes del commit):**
  - `node --check` del script: OK.
  - Equivalencia, 800 casos con `EQ_REPORTE=1`: 800 idénticos.
  - `tests/v8.spec.js`, `flujo.spec.js` y `sesion.spec.js`: OK. La prueba del Excel pasó con la librería xlsx local, porque en la nube el CDN está bloqueado.
  - Vista probada en el teléfono (430 px) con las cifras de la captura de la Dirección: sin cortes de texto ni errores.

## v8.0 — compilación 2026-12-04b · 04/12/2026 17:30 · neoplasia mamaria incidental (M42), opciones nuevas de la ecografía (M43) y dermatitis por Malassezia (M44)

Autorizadas por la Dirección General el 04/12/2026 («apruebo M42 y M43, aplica la de malassezia»), del análisis de las 16:35. La propuesta de Malassezia estaba en la rama `propuesta/m41-malassezia` como «M41»; se renumeró M44 porque M41 ya era la regla del 4Dx de los hemoparásitos.

- **M42 · Neoplasia mamaria (GEN-NEO-071) como hallazgo incidental.**
  - **Por qué:** la masa mamaria (casi siempre del examen físico, «mam = sí») le daba 80 puntos en la hembra entera adulta y la ponía 1.ª por encima del problema agudo. Desde el 28/11 quedó 1.ª en 4 casos y no se confirmó en ninguno.
  - **Casos:** MC-8V5B33 y MC-E9FCYJ (piometra), MC-RCEX9N (linfoma multicéntrico) y MC-8EYNFA (hipocalcemia, ya atendido en M21). Referencia: MC-GGBYCR.
  - **Qué cambia (bloque antes de `const ST = {`):** si el motivo de consulta no es «Parto, posparto o glándula mamaria» (`rep`), Neoplasia mamaria baja 35 puntos, con el texto «Masa mamaria como hallazgo incidental: atender primero el motivo de consulta». Sigue en la lista. Se envuelve `scoreDx()` (como el bloque del paro, `ssv`), se reordena y se recalculan los empates.
- **M43 · Opciones nuevas en «¿Hallazgo principal en la ecografía abdominal?» (solo registro, sin puntaje).**
  - **Por qué:** cierres con ecografía anormal y hallazgo «No determinado» por falta de opción: MC-XFY2LC (nefropatía), MC-APGS6E (uretritis), MC-T769JC (cistitis y masa esplénica).
  - **Qué cambia:** antes de «Sin hallazgos relevantes» se agregan «Riñones alterados (pielectasia, nefropatía o urolitos renales)» (`renal`), «Pared vesical engrosada o uretra alterada, sin masa» (`pared`) y «Masa en bazo, hígado u otro órgano» (`masaorg`). Salen también en el hallazgo del cierre (`LABT_H` usa las opciones de la pregunta). Sin reglas: no cambian puntajes.
- **M44 · Dermatitis por Malassezia (GEN-DER-334, ya en VetCIE-1).**
  - **Por qué:** consulta del 03/12/2026 (Cocker hembra de 6 años, prurito y sospecha de Malassezia; caso no registrado): el motor no la podía proponer.
  - **Qué cambia:** diagnóstico nuevo `malassezia` (claves `seb` y `prur`; requiere piel grasosa o levaduras en la citología, −25 sin ellas); signo nuevo «Piel grasosa, seborrea o olor rancio» (`seb`) en el motivo de piel; opción «Pliegues, espacios interdigitales y conductos auditivos» en `zonap`; preguntas nuevas «¿Citología de piel u oído?» (`citop`) y «¿Raza predispuesta a Malassezia?» (`razapiel`, solo perros); pioderma +15 con cocos en la citología de piel; dermatitis alérgica +5 con seborrea. La citología de masas (`citoq`) no cambia. Referencia: Bond et al., Vet Dermatol 2020 (WAVD).
- **Verificación (antes del commit):**
  - `node --check` del script: OK.
  - Registro desde el 28/11, 152 casos reproducidos antes (HEAD, 2026-12-04a) y después: cambian 6 listas, todas por M42; M43 y M44 no cambian ningún caso registrado.
    - MC-E9FCYJ: piometra (definitivo) 2.º → 1.º.
    - MC-8V5B33: piometra 4.º → 3.º (con el dato del cierre, 1.º sin cambio).
    - MC-GGBYCR: neoplasia torácica (definitivo) 3.º → 2.º.
    - MC-RCEX9N: Neoplasia mamaria 65 → 30, empatada con el linfoma (definitivo, 2.º sin cambio); la lista de alta queda vacía.
    - MC-6GGUP4 y MC-GVPEEA: Neoplasia mamaria sale del top-4; el definitivo no cambia de posición.
    - Ningún definitivo empeora.
  - Equivalencia, 800 casos con `EQ_REPORTE=1`: 353 idénticos y 447 distintos.
    - 380 sin cambio en el top-5, la lista de alta ni las alertas:
      - 336 solo en las vistas: el signo nuevo «Piel grasosa, seborrea o olor rancio», el conteo de diagnósticos (159 → 160) y las opciones nuevas de la ecografía.
      - 40 con masa mamaria: Neoplasia mamaria −35 por debajo del top-5 (M42).
      - 4 con prurito: cambia la lista completa por debajo del top-5 (M44).
    - 67 con cambio en el top-5 o en la lista de alta: en todos baja Neoplasia mamaria 35 puntos (M42); ningún otro diagnóstico cambia de puntaje. En 8 de ellos se agrega un aviso informativo («Pregunta que más ayuda a diferenciar» o «Resultados que pueden cambiar el diagnóstico») porque cambió el diagnóstico que compite. Malassezia no aparece en ningún top-5.
  - `tests/v8.spec.js`: 33/33 OK, con dos pruebas nuevas (M44: escenarios de Malassezia; M42/M43). La prueba del Excel, con la librería xlsx local, porque en la nube el CDN está bloqueado.

## v8.0 — compilación 2026-12-04a · 04/12/2026 11:03 · hemoparásitos con 4Dx positivo entran en la lista sin signos clave (M41)

Autorizada («apruebo M41») y publicada («publica el cambio») por la Dirección General el 04/12/2026, del análisis de las 10:35.

- **M41 · Hemoparásitos (PER-INF-HEM-003) con 4Dx positivo y sin signos clave.**
  - **Por qué:** en un perro con 4Dx positivo pero sin anemia, petequias, fiebre, letargo, anorexia, epistaxis, linfadenopatía ni signos digestivos, «Hemoparásitos» no entraba en la lista. La regla del 4Dx valía 30, y M24 solo deja entrar un diagnóstico por un examen que valga 40 o más.
  - **Casos:** MC-YMDNZK (tos y secreción nasal, con garrapatas; cerrado como ehrlichiosis, quedó fuera de la lista) y MC-ZPGVZD (convulsiones; el 4Dx solo está en el cierre).
  - **Qué cambia (bloque antes de `const ST = {`):** la regla `snap4 = pos` de «Hemoparásitos» pasa de 30 a 40 y se agrega `snap4 = pos` −10. El puntaje no cambia (+30 como antes), pero el 4Dx positivo ya cuenta como examen decisivo (M24) y el diagnóstico entra en la lista.
- **Verificación (antes del commit):**
  - `node --check` del script: OK.
  - Registro completo, 381 casos reproducidos antes (HEAD, 2026-12-03b) y después: cambian 3 listas, sin cambios de puntaje en otros diagnósticos.
    - MC-YMDNZK: ehrlichiosis (definitivo) de fuera de la lista a 1.º.
    - MC-PVD84H: los hemoparásitos entran 2.º; el definitivo sigue 1.º.
    - MC-E36RTU: los hemoparásitos entran 3.º.
    - Con los datos del cierre: MC-RLMR43 pasa de 11.º a 12.º (fuera del top-8 en ambos); MC-5YQTH8 y MC-E36RTU sin cambio de posición.
  - Equivalencia, 800 casos con `EQ_REPORTE=1`: 789 idénticos y 11 distintos. Top-5, puntajes y lista de alta idénticos en los 800.
    - 3 casos de perro con 4Dx positivo: los hemoparásitos entran al final de la lista (puestos 11.º, 16.º y 24.º, con 20–30 puntos). En uno, el diagnóstico vecino queda marcado como empate.
    - 8 casos: en el aviso «Resultados que pueden cambiar el diagnóstico», «Resultado de la prueba 4Dx» pasa delante de «Plaquetas» (la regla ahora vale 40). Solo el orden del texto.
  - `tests/v8.spec.js`: 31/31 OK (la prueba del Excel con la librería xlsx local, porque en la nube el CDN está bloqueado).

## v8.0 — compilación 2026-12-03b · 03/12/2026 14:05 · la pregunta de defecación admite varias respuestas (M40)

Autorizada y pedida su publicación por la Dirección General el 03/12/2026 («aprueba y publica M39»), del análisis de las 10:35. Se presentó como «M39» y se renumeró M40, porque M39 ya era la metritis fuera del posparto y la vaginitis (compilación 2026-12-03a).

- **M40 · «¿Cómo es el problema para defecar?» (`defq`) admite varias respuestas (solo interfaz, como M34 y M38).**
  - **Por qué:** la pregunta aceptaba una sola respuesta. En MC-H3MAUW (perro macho entero adulto, sin defecar) se eligió «Heces duras y escasas» y el bulto perineal quedó solo en el texto del cierre («hernia perianal con compromiso de lóbulo prostático»). El motor dejó empatados con 65 puntos el estreñimiento, la hernia perineal (definitivo) y la HPB, y la hernia quedó 2.ª por el orden de la lista.
  - **Caso:** MC-H3MAUW. Referencia: MC-LSAGX5 (hernia perineal con «bulto», 1.er lugar).
  - **Qué cambia:** la pregunta pasa a «¿Cómo es el problema para defecar? (puede marcar varios)» (`multi`).
    - «Sin orificio anal…» y «Salen heces por la vulva» son respuestas únicas (`ex`): al elegirlas se borran las demás.
    - «Heces duras y escasas» y «Esfuerzo sin heces; recto lleno de heces duras» se excluyen entre sí (`pairs`), para no sumar dos veces el estreñimiento.
    - «Aumento de volumen a un lado del ano» se combina con cualquiera de las dos.
  - **No cambia pesos ni reglas:** `ruleMatch` ya puntuaba respuestas múltiples. Con heces duras + bulto, MC-H3MAUW queda 1.º (hernia perineal 105, HPB 65, estreñimiento 50). Una sola respuesta se guarda igual que antes (texto, no lista), así que los casos registrados no cambian.
- **Verificación (antes del commit):**
  - `node --check` del script: OK.
  - Registro completo, 360 casos reproducidos antes (HEAD, 2026-12-03a) y después: listas idénticas en todos (también con los datos del cierre).
  - Equivalencia, 800 casos con `EQ_REPORTE=1`: 730 idénticos y 70 distintos, todos solo en las vistas y la nota SOAP (texto nuevo de la pregunta); top-5, puntajes, lista de alta y alertas idénticos en los 800. Repetida con una copia sin el texto nuevo: 800 idénticos.
  - `tests/v8.spec.js`: 31/31 OK (la prueba del Excel, con la librería xlsx local).
  - Interfaz probada: duras + bulto se guardan juntos; «recto» reemplaza a «duras»; «sin orificio anal» borra las demás; sin errores en la consola.
  - Escenarios: perro macho entero con recto lleno + bulto → hernia perineal 1.º (105); perra entera con duras + bulto → estreñimiento 1.º; cachorro sin orificio anal → atresia anal 1.º (sin cambio).

## v8.0 — compilación 2026-12-03a · 03/12/2026 09:50 · guardado más robusto; metritis fuera del posparto y vaginitis (M39)

Pedido de la Dirección General el 03/12/2026 a partir del reporte de dos médicas del hospital: «el motor no les permite guardar» (varios médicos lo reportan de forma intermitente) y «no aparece el diagnóstico de metritis que no sea posparto, ni vulvovaginitis».

- **Guardado: por qué fallaba y qué cambia (solo registro; no cambia puntajes).**
  - **Causa principal:** si la biblioteca del registro (supabase-js, desde cdn.jsdelivr.net) no cargaba al abrir la página (red débil o lenta), el registro quedaba sin conexión hasta recargar. Los cierres daban «No se pudo guardar. Revise la conexión», los casos se quedaban en la cola y no se podía entrar con el PIN. Ahora la conexión se reintenta sola: al guardar, al volver la conexión, al volver a la pestaña y cada minuto (`regConectar`).
  - **Sesión vencida o rechazada** (teléfono bloqueado o la app en segundo plano mucho tiempo): el cierre no verificaba la sesión antes de enviar. Ahora la verifica; si el servidor rechaza el token (JWT vencido, `sin_sesion`), la renueva y reintenta una vez (`regRenovar`). La cola hace lo mismo.
  - **Cierre sin conexión:** antes se perdía (solo el mensaje de error). Ahora queda guardado en el dispositivo y se envía solo, como ya pasaba con los casos. El indicador de arriba muestra «1 cierre pendiente».
  - **Cola:** un caso o cierre rechazado por el servidor ya no detiene a los demás. Ya no se descarta en silencio a los 5 intentos: los rechazos definitivos, o tras 10 intentos, se guardan en el dispositivo (`mc_cola_rechazados`) y se avisa con el código del error.
  - **Base de la confirmación que «no se marca» (videos de las médicas: MC-DVJXCN, un gato con FIV en tableta, y un perro con ehrlichiosis).**
    - En la tableta, la médica tocaba la base de la confirmación y no cambiaba. «Imagen diagnóstica» no se marcaba, «Prueba de laboratorio» no se quitaba y «Histopatología» se quedó marcada sin poder quitarla. Al guardar salía «Indique la base de la confirmación».
    - Es el patrón de un toque que llega dos veces: marca y desmarca al instante. Ahora se ignora el mismo botón repetido en menos de 450 ms (`tapRepetido`). Vale para la base, los resultados de las pruebas y su hallazgo.
    - Lo marcado se ve mejor en la ficha del cierre: ✓, negrita y borde más fuerte en el tema claro.
    - Debajo de los botones se lee qué base quedó: «Marcada: …». Si no hay ninguna, sale en rojo «Ninguna marcada: toque una opción».
  - **Mensajes:** los errores del cierre (falta la base de confirmación, falta el hallazgo principal de M9, error del servidor) salen en rojo junto a «Guardar», con un aviso flotante y desplazamiento hasta el mensaje (en el teléfono quedaban fuera de la vista y en gris). Un error del servidor muestra su código para reportarlo.
- **M39 · Metritis fuera del posparto (GEN-REP-343).**
  - El diagnóstico pasa a llamarse «Metritis (posparto, posaborto o tras la monta)».
  - Pregunta nueva «¿Antecedente reproductivo en las últimas 4 semanas?» (`antrep`: aborto, monta o inseminación, ninguno), en hembra entera o en lactancia con descarga vulvar.
  - Reglas: aborto +35, monta o inseminación +25. Esas respuestas también cumplen el requisito («Sin parto, aborto ni monta recientes»: −40).
  - Tratamiento: se agrega descartar Brucella canis tras un aborto.
  - Sin la respuesta nueva los puntajes no cambian.
- **M39 · Vaginitis / vulvovaginitis (código VetCIE-1 nuevo GEN-REP-523).**
  - Signo nuevo «Se lame la vulva o vulva irritada o enrojecida» (`lamv`), en los motivos urinario/reproductivo y parto/posparto.
  - Requiere descarga vulvar o lamido de la vulva (−40 sin ellos).
  - Se aleja con fiebre, decaimiento, anorexia, vómito, PU/PD, dolor o distensión abdominal, en machos, con celo reciente, tras el parto o el aborto, y con descarga verde, marrón, sangre o loquios. Así, en la hembra entera con signos sistémicos va primero la piometra o la metritis.
  - Suma en cachorras (vaginitis juvenil) y con descarga purulenta.
  - Exámenes: citología vaginal, urianálisis, urocultivo y ecografía abdominal.
- **Verificación (antes del commit):**
  - `node --check` del script: OK.
  - Registro del 01/12: 313 casos reproducidos antes (HEAD, 2026-12-02c) y después, con el top-3 y la posición de la metritis. 0 diferencias.
  - Equivalencia, 800 casos (`EQ_REPORTE=1 EQ_MODO=diagnostico`): 16 distintos, todos esperados.
    - 15 casos tienen los mismos puntajes, la misma lista de alta y las mismas alertas. Cambian el nombre nuevo de la metritis, la vaginitis entre los «otros diferenciales» o la pregunta que más ayuda a diferenciar.
    - 1 caso (346) cambia el top-5: la vaginitis entra 5.ª con 10 puntos en una lista que tenía 3 diagnósticos.
  - Escenarios clínicos:
    - Aborto o monta reciente con descarga y fiebre: metritis 1.ª.
    - Cachorra con descarga mucoide y lamido: vaginitis 1.ª.
    - Esterilizada con descarga y lamido: vaginitis 1.ª y piometra del muñón 2.ª.
    - Entera con descarga purulenta sin celo reciente: piometra 60 y vaginitis 55, ambas en alta.
    - Piometra clásica, aun con lamido: piometra 1.ª y sin vaginitis en el top-5.
  - Toques en tableta simulada (1280×800, táctil, tema claro): marcar, marcar la segunda base y quitarla funcionan; un toque duplicado en 60 ms ya no desmarca.
  - Guardado probado con un Supabase simulado en el teléfono: 9/9.
    - La biblioteca bloqueada al abrir pone el cierre en la cola. Al volver la conexión, la cola se envía sin recargar.
    - Con JWT vencido, renueva la sesión y guarda.
    - Un fallo de red pone el cierre en la cola.
    - Un rechazo definitivo no bloquea la cola.
    - Los mensajes salen en rojo, con el código del error.
  - `tests/v8.spec.js`, `flujo.spec.js` y `sesion.spec.js`: OK. La prueba del Excel pasó con la librería xlsx local, porque en la nube el CDN está bloqueado. Las pruebas de WebKit no corren porque WebKit no está instalado en la nube.

## v8.0 — compilación 2026-12-02c · 02/12/2026 18:27 · aviso de 4Dx positivo en el cierre (M38)

Autorizada por la Dirección General el 02/12/2026, del análisis de las 16:35 (propuesta presentada como «M37» y renumerada M38, porque M37 ya era el motivo de animales venenosos).

- **M38 · Aviso de 4Dx positivo en el cierre (solo interfaz, como M34).**
  - **Por qué:** desde que el hallazgo del 4Dx es obligatorio (M9), 16 de 41 cierres con «Positivo a Ehrlichia o Anaplasma» no registraron ehrlichiosis, anaplasmosis ni hemoparásitos como diagnóstico ni como concomitante.
  - **Casos:** MC-QUMZU9 y MC-J4HWWB (nuevos), más MC-JZE8U8, MC-QVT8LE, MC-PVD84H, MC-5PAQ55, MC-38CNT2, MC-E36RTU, MC-LSAGX5, MC-R6XRUD, MC-64XDU5, MC-6VPVW7, MC-FELAS4, MC-GVPEEA, MC-4BALLL y MC-R9S6JG.
  - **Cuándo aparece:** en un perro con 4Dx = Positivo en el cierre, con el hallazgo elegido y sin la enfermedad que ese hallazgo indica (función `regAviso4dx`, tabla `AVISO_4DX`):
    - Ehrlichia o Anaplasma: si no están Ehrlichiosis canina (PER-INF-HEM-003), Anaplasmosis canina (PER-INF-HEM-004) ni Hemoparásitos (GEN-HEM-085). La babesiosis (GEN-HEM-020) no lo apaga, porque el 4Dx no detecta Babesia: se compara el código exacto, sin DX_EQUIV.
    - Dirofilaria: si no está Dirofilariasis (GEN-PAR-190).
    - Borrelia (Lyme): si no está Borreliosis (GEN-INF-024).
    - Sin hallazgo o con «No determinado» no aparece (primero va el hallazgo obligatorio de M9).
  - **Qué ofrece:** agregar la enfermedad con un toque, como concomitante o, si todavía no hay diagnóstico, como principal; o «Solo exposición (seropositivo)», que guarda `tests["4dx_exp"] = "si"` (se puede deshacer) y sale en el Excel como «SNAP 4Dx: … (solo exposición)» en «Hallazgos específicos».
  - Al quitar el 4Dx o cambiar su hallazgo se borra la marca de exposición. No requiere cambios en Supabase (`tests` es un objeto libre).
  - No cambia puntajes, listas, alertas ni la nota SOAP.
- **Verificación (antes del commit):**
  - `node --check` del script: OK.
  - Registro completo, 346 casos reproducidos antes (HEAD, 2026-12-02b) y después: listas idénticas en todos.
  - Equivalencia, 800 casos con `EQ_REPORTE=1`: 800 idénticos, 0 distintos.
  - `tests/v8.spec.js`: 31/31 OK (la prueba del Excel, con la librería xlsx local; en la nube el CDN está bloqueado).
  - Aviso probado en la ficha del cierre con 13 escenarios: aparece con Ehrlichia, Dirofilaria y Lyme; no aparece en gatos, sin hallazgo, con «No determinado» ni con la enfermedad ya registrada; la babesiosis no lo apaga; «Solo exposición» lo oculta y se borra al cambiar el 4Dx.

## v8.0 — compilación 2026-12-02b · 02/12/2026 18:10 · accidentes por animales venenosos en un motivo propio (M37)

Pedido y autorizado por la Dirección General el 02/12/2026 («publica M37»). Objetivo: que los accidentes por animales venenosos sean más prácticos de encontrar y que quede registrado qué animal fue y si el propietario lo identificó. Antes, la serpiente y el sapo solo aparecían como opciones de «¿Tóxico sospechado?», dentro de «Intoxicación», y no existían la coral, el alacrán, las abejas ni las arañas. Casos del registro: MC-QE3W73 (ofídico) y MC-ZXPEFC (sapo).

- **Motivo nuevo «Mordedura o picadura de animal venenoso (serpiente, escorpión, abejas, araña, sapo)»** (`venen`), justo debajo de «Intoxicación».
  - Marca «Mordedura o picadura de animal venenoso» (`picad`, signo nuevo) y «Exposición o sospecha de tóxico».
  - Signo nuevo «Edema o dolor intenso en el sitio de la mordedura o picadura» (`edloc`).
  - `picad` también está en los motivos tóxico, trauma, piel, neurológico y colapso.
- **Preguntas nuevas, en la parte subjetiva de la nota SOAP:**
  - «¿Qué animal fue y lo identificó el propietario?» (`venanim`): vipérida, coral, serpiente sin identificar, alacrán, abejas/avispas/hormigas, araña, sapo o «no lo vio».
  - «¿Cómo se identificó el animal?» (`venid`): foto o el animal, visto y reconocido, o no lo vio.
  - «¿Dónde fue la mordedura o picadura?» (`vensitio`): cara, cuello o boca dan el aviso de la vía aérea.
  - «¿Cuántas picaduras?» (`vennum`).
  - «¿Tiempo desde la exposición?» también aparece con `picad`.
  - Con `picad`, se ocultan «¿Tóxico sospechado?» y «¿Exposición posible no presenciada?», salvo si ya se respondieron.
- **Diagnósticos nuevos (códigos VetCIE-1 nuevos):**
  - Envenenamiento por serpiente coral (GEN-TOX-519).
  - Escorpionismo (GEN-TOX-520).
  - Picaduras de himenópteros (GEN-TOX-521).
  - Araneísmo, viuda negra o reclusa (GEN-TOX-522).
  - Cada uno suma +60 cuando se identifica su animal y −40 cuando el animal es otro.
- **Diagnósticos existentes:**
  - Ofídico: `venanim` vipérida +60 y serpiente sin identificar +40; signos `edloc` +25 y `picad` +15.
  - Sapo: `venanim` sapo +60.
  - Anafilaxia: abejas +20.
  - Heridas por mordedura: −25 si fue un animal venenoso.
  - Tóxicos químicos: `picad` −40; exposición tóxica no identificada: −40 si se identificó el animal.
  - El flujo anterior (Intoxicación → «¿Tóxico sospechado?» serpiente o sapo) no cambia.
- **Verificación (antes del commit):**
  - `node --check`: OK.
  - Auditoría del catálogo: 0 errores y 0 avisos (158 diagnósticos, 105 signos, 91 preguntas, 19 motivos).
  - Registro completo (340 casos) antes y después: listas idénticas; acierto sin cambio (113 en 1.er lugar y 150 en el top-3 de 180).
  - Equivalencia (800 casos, `EQ_REPORTE=1`): 800 idénticos (el generador no usa el motivo nuevo).
  - `tests/v8.spec.js`: 31/31.
  - Escenarios simulados, todos con el diagnóstico esperado en 1.er lugar: vipérido, coral sin signos y con parálisis, alacrán, abejas (con colapso y disnea, anafilaxia 2.ª), viuda negra, sapo, «no vio el animal», flujo anterior, MC-QE3W73 y MC-ZXPEFC.
  - Vista en celular revisada.
- **Nota:** el formulario marca el antiveneno como «No disponible en HVCP»; la nota SOAP lo indica.

## v8.0 — compilación 2026-12-02a · 02/12/2026 12:20 · retrovirosis en el cierre (M34), fractura mandibular ≡ fractura o luxación (M35) y cuerpo extraño gastrointestinal sin obstrucción (M36)

Autorizadas por la Dirección General el 02/12/2026: M34 y M35, del análisis de las 10:35, y M36, pedida en la misma respuesta («cuerpo extraño sin patrón obstructivo»).

- **M34 · Aviso de retrovirosis en el cierre (solo interfaz).**
  - **Cuándo aparece:** en un gato con FeLV / FIV = positivo en el cierre, si la retrovirosis no es ni el diagnóstico ni un concomitante.
  - **Qué hace:** ofrece con un botón agregar «Leucemia viral felina (FEL-INF-065)» o «Inmunodeficiencia felina (FEL-INF-IMM-031)», como concomitante o, si todavía no hay diagnóstico, como principal (función `regAvisoFelv`).
  - **Casos:** MC-XJ67UF, MC-AV78VR, MC-E67HN3 y MC-WERBAV, más MC-LDLQE4, MC-7HTDG2, MC-PRZL26 y MC-EXQNV6.
  - No cambia puntajes.
- **M35 · Equivalencia en los indicadores:** `DX_EQUIV` GEN-TRA-195 (fractura mandibular) ≡ GEN-TRA-480 (fractura o luxación), como la de cadera. Caso: MC-XJ67UF.
- **M36 · Cuerpo extraño gastrointestinal sin obstrucción (`ce_gi`, código nuevo GEN-GAS-518 en VetCIE-1).**
  - **Por qué:** el motor solo tenía «Cuerpo extraño / obstrucción intestinal» (GEN-GAS-408), además del esofágico y del oral.
  - **Casos:**
    - MC-SUVFDS: nota «ecografía con cuerpo extraño sin obstrucción», cerrado como obstrucción intestinal.
    - MC-RUL7EA: «cuerpo extraño confirmado», cierre sin diagnóstico.
  - **Agregados nuevos:**
    - Signo «Ingirió o pudo ingerir un objeto» (`ingobj`), en los motivos digestivo, abdomen, tóxico y decaimiento. Activa la pregunta «¿Ingestión de objeto observada?».
    - Opción «Cuerpo extraño sin obstrucción (sin asas dilatadas)» (`cesin`) en la ecografía abdominal y en el hallazgo de la Rx de abdomen del cierre.
  - **Reglas de `ce_gi`:**
    - A favor: ingestión observada +30 (posible +10), `cesin` +60, vómito ocasional +15 e ingestión en < 24 h +10.
    - En contra: asa obstruida −30, imagen en diana −20, vómito incoercible −20, masa o asas plegadas −10, hipokalemia −10, distensión −15 y colapso −10.
    - Sin ingestión ni imagen compatible: −40.
  - **`cesin` en los demás diagnósticos:** obstrucción −35, intususcepción −15, gastroenteritis aguda −25 y pancreatitis −25.
  - **Tratamiento en la nota:**
    - Emesis solo en perros, con ingestión de menos de 2 h y un objeto romo (no si es cortante, lineal, una pila o un cáustico).
    - Endoscopía o gastrotomía si el objeto está en el estómago.
    - Radiografías seriadas cada 6–12 h si está en el intestino, y cirugía si no avanza.
    - Retiro temprano de pilas, imanes o cuerpos extraños lineales.
    - No dar metoclopramida.
  - **Comportamiento:**
    - Sin imagen, el vómito con ingestión observada sigue poniendo primero la obstrucción (la urgencia) y `ce_gi` 2.º.
    - Con `cesin`, `ce_gi` queda 1.º (MC-SUVFDS y MC-RUL7EA simulados: 1.º, con la obstrucción 2.ª).
    - Con asa obstruida, vómito incoercible o dolor, la obstrucción sigue 1.ª.
    - Un paciente sin signos que solo ingirió un objeto queda con `ce_gi` 1.º.
- **Verificación (antes del commit):**
  - `node --check` del script: OK.
  - Auditoría del catálogo: 0 errores y 0 avisos (154 diagnósticos, 103 signos, 87 preguntas).
  - Registro completo, 340 casos reproducidos antes y después: listas idénticas en todos (ningún caso usó `ingobj` ni `cesin`); acierto actual sin cambio (113 en 1.er lugar y 150 en el top-3 de 180).
  - Equivalencia, 800 casos con `EQ_REPORTE=1`: 368 distintos, todos esperados.
    - 179 solo muestran el botón del signo nuevo en el paso 2.
    - Los demás muestran la opción nueva oculta en la ecografía, o `ce_gi` más abajo en la lista cuando se respondió «ingestión observada».
    - En 1 caso, `ce_gi` (35) entra 5.º en lugar de «dolor como causa» (20).
    - Ningún cambio en la lista de alta probabilidad, las alertas ni la nota SOAP.
  - `tests/v8.spec.js`: 31/31 OK (la prueba del Excel, con la librería xlsx local; en la nube el CDN está bloqueado).
  - Aviso M34 probado en la ficha del cierre con MC-E67HN3.

## Tablero · 01/12/2026 · exámenes recomendados por el motor (pedido por Melvyn)

- **`scripts/tablero/omisiones.mjs`:** además de las omisiones, reconstruye los «Exámenes por realizar» de la nota SOAP de cada caso (sin RCP). Son los exámenes de los diagnósticos que fueron a la nota (los elegidos por el médico o, si no eligió, el más probable), con la misma regla del motor: sustitutos de exámenes no disponibles, ajuste por especie, glucosa ya medida e ictericia. Guarda el examen y si fue «inmediato», más el catálogo con nombre y tipo (laboratorio, radiografía, ecografía, prueba rápida, procedimiento, monitoreo).
- **Tablero:** sección nueva «Exámenes recomendados por el motor», que se recalcula con el filtro de fechas:
  - indicadores: notas con exámenes, total de exámenes, inmediatos y promedio por caso;
  - barra con los casos en que se recomendó cada tipo;
  - tabla de cada examen con casos, % de los casos y cuántas veces fue inmediato.
- Con el registro del 01/12 11:41 hay 312 notas SOAP; en 306 se recomendaron exámenes. En total fueron 1452 (708 inmediatos), 4,7 por caso. Por tipo de examen:
  - Laboratorio: 290 casos.
  - Ecografía: 167 casos (abdominal 98, AFAST 51, TFAST 35, ecocardiografía 28).
  - Radiografía: 121 casos (tórax 83).
  - Monitoreo: 91 casos.
  - Pruebas rápidas: 85 casos (4Dx 33, FeLV/FIV 30).
  - Procedimientos: 20 casos.
- Las barras de ancho completo («Casos por turno» y la nueva) se dibujan al ancho real de la pantalla.
- **Por área** (mismo día, a pedido de Melvyn): la barra y las tablas se separan en Laboratorio, Imagen (radiografía y ecografía, con columna «Tipo»), Monitoreo, Pruebas rápidas y Procedimientos. Cada área muestra sus exámenes, casos e inmediatos, y van de mayor a menor. Con el registro del 01/12: Laboratorio 855 exámenes en 290 casos, Imagen 342 en 199, Monitoreo 130 en 91, Pruebas rápidas 102 en 85 y Procedimientos 23 en 20.
- Sin cambios en el motor.

## Tablero · 01/12/2026 · el filtro de fechas se ve en todas las secciones (pedido por Melvyn)

- Se comprobó que todas las secciones se recalculan con las fechas elegidas (comparación «Todo» frente a «Último día»: solo los títulos quedan iguales).
- **Corrección:** al pulsar «Todo» también se marcaba «30 días», porque el registro empieza el 19/11 y los dos rangos coinciden; parecía que se veía otro rango. Ahora solo se marca el atajo pulsado, y ninguno si las fechas se eligen a mano.
- La línea del filtro dice el atajo, el rango y el número de casos («Todo · Viendo del 19/11/2026 al 01/12/2026 · 313 casos»), y cada sección muestra en su título el rango que usa (p. ej. «22/11 – 30/11»).
- Sin cambios en el motor.

## Tablero · 01/12/2026 · «Campos que faltaron» se reemplaza por «¿Qué faltó para que el motor pusiera el diagnóstico del médico en 1.er lugar?» (pedido por Melvyn)

- **Motivo:** los campos obligatorios (datos del paciente, vacunación, constantes y examen físico) ya no pueden faltar, así que esa sección no servía. Lo útil es saber qué signos, preguntas, antecedentes o exámenes no se registraron y habrían puesto el diagnóstico del médico en 1.er lugar.
- **`scripts/tablero/omisiones.mjs` (nuevo):** vuelve a correr en el motor actual cada caso cerrado cuyo diagnóstico está en el catálogo (sin RCP). Agrega, uno por uno, los datos que usan las reglas de ese diagnóstico y que no se registraron; usa la misma función `analizarEnMotor` de `scripts/retroalimentacion.mjs`. Guarda los datos que suben el diagnóstico y si con ellos llega al 1.º. No cuenta los campos obligatorios; del examen físico solo cuenta la glucemia, que es opcional. Escribe `Reportes/tablero/omisiones.json`. Tarda unos segundos.
- **Tablero:**
  - Sección nueva con la barra «un solo dato lo ponía 1.º», «necesitaba varios datos» y «aun con los datos no llega al 1.º (revisar el motor)».
  - Tabla «Datos que más faltaron», con los casos en que cada dato subía el diagnóstico y en cuántos lo ponía 1.º, y detalle caso por caso.
  - «Casos en que el motor no acertó» ahora dice qué dato no registrado lo acercaba y en qué puesto quedaba, en lugar de los campos obligatorios.
  - Se quitó «Campos que faltaron». Todo se recalcula con el filtro de fechas.
- **`generar_tablero.py`:** 4.º argumento opcional `omisiones.json`; sin él, usa el que está junto a la salida.
- **`exportar_registro.mjs`:**
  - Corre `omisiones.mjs` antes de generar el tablero; si falla, el tablero se genera sin esa sección.
  - Los scripts del tablero ahora se toman del repositorio (`scripts/tablero`). Antes se usaba una copia en `~/.claude/scheduled-tasks/hvcp-analisis-diario-motor`, que no recibía los cambios del tablero; la variable `TABLERO_SCRIPTS` permite seguir usándola.
- **`retroalimentacion.mjs`:**
  - Exporta `analizarEnMotor` y solo corre su análisis al llamarlo directamente.
  - Al reproducir un caso carga también el estado de conciencia (`ST.conc`), que antes se omitía.
- Con el registro del 01/12 11:41 hay 158 casos cerrados con diagnóstico del catálogo, y el motor actual pone 105 en 1.er lugar. De los 53 restantes:
  - 31 llegaban al 1.º con un solo dato que no se registró.
  - 9 necesitaban varios datos.
  - 13 no llegan al 1.º aunque se agreguen los datos (revisar el motor).
  - Los datos que más faltaron: petequias (7 casos, en los 7 lo ponía 1.º), frotis con Babesia (6/6), trombocitopenia (5/5), 4Dx positivo (5/5), anorexia (9/3) y hematocrito 15–25 % (7/2).
- **Sin cambios en el motor.**
- **Verificación:** `node --check` de los tres scripts. `retroalimentacion.mjs` sigue corriendo de forma directa. Tablero con el registro real en escritorio y celular, con «Todo», «7 días» y «Último día», sin errores.

## Tablero · 01/12/2026 · tiempos de la atención (pedido por Melvyn)

- **Sección nueva «Tiempos de la atención»** (`generar_tablero.py` y `generar_tablero_html.py`), con mediana, rango intercuartil y n, y se recalcula con el filtro de fechas:
  1. **Llenado del motor hasta la nota SOAP:** campo `min` del caso, medido en el dispositivo desde el primer dato del paciente.
  2. **De la nota SOAP al cierre:** de la hora de la primera nota SOAP (`f`) a la del cierre (`fc`). Solo casos cerrados por el médico.
  3. **Del inicio del llenado al cierre:** suma de los dos tiempos anteriores en cada caso.
  - Gráficas de distribución por tramos para los tiempos 1 y 2.
  - En «Por médico», columnas nuevas «Hasta la SOAP (mediana)» y «SOAP → cierre (mediana)».
  - Se quitó el indicador «Minutos hasta la nota SOAP», que ahora está en la sección.
- Con el registro del 01/12 11:41: llenado hasta la SOAP 7 min (la mitad entre 3 y 22 min, n = 313); SOAP → cierre 14 min (3 min–1 h 11 min, n = 176); inicio → cierre 36 min (8 min–1 h 58 min, n = 176).
- **Sin cambios en el motor.**
- **Verificación:** Playwright en escritorio y celular, con «Todo» y «Último día», sin errores ni desplazamiento horizontal.

## v8.0 — compilación 2026-12-01e · 01/12/2026 · «Estado hemodinámico» ya no aparece como campo faltante cuando está calculado; tablero más legible y sin propuestas (pedido por Melvyn)

- **Motor (captura del caso, `regSnapshot`):** desde el 26/11 (V3) el estado hemodinámico se calcula solo con FC, TLLC, mucosas y pulso, pero la captura seguía revisando el campo manual, que ya no se llena. Por eso todos los casos registraban «Estado hemodinámico» como campo faltante (100 % en el tablero). Ahora solo falta si el cálculo quedó pendiente porque faltan esas constantes. Para los casos ya registrados, la ficha, la pestaña «Indicadores» y la columna «Campos faltantes» del Excel no lo cuentan cuando el caso tiene estado calculado (función `faltanDe`). Lo mismo en el tablero (`generar_tablero.py`). Con el registro del 01/12, los casos de los últimos 7 días con datos insuficientes bajan del 100 % con «Estado hemodinámico» a los que de verdad quedaron pendientes.
- **Tablero (`generar_tablero_html.py`):** columnas apiladas más legibles: segmentos separados, número dentro de cada segmento cuando cabe, total arriba de cada columna, ancho máximo de columna, esquinas redondeadas y detalle al pasar el cursor. «¿Dónde quedó el diagnóstico del médico? · por día» pasa a una tarjeta aparte con su leyenda, igual que «Casos por día». Las gráficas usan el ancho real de la pantalla (en el celular ya no se encogen). Se quitó la sección «Propuestas pendientes de aprobación»: el segundo argumento del script se conserva por compatibilidad, pero ya no se usa.
- **Sin cambios en la lógica clínica:** equivalencia (300 casos), todos idénticos.
- **Verificación:** `node --check`, OK. `tests/v8.spec.js` 31/31 OK (las dos pruebas del Excel, con la librería xlsx local). Prueba directa: sin constantes falta «Estado hemodinámico»; con FC, TLLC, mucosas y pulso ya no. Tablero con el registro real en escritorio y celular (claro y oscuro), sin errores ni desplazamiento horizontal.

## Tablero · 01/12/2026 · filtro por día o rango de días y gráfica «¿Dónde quedó el diagnóstico que indicó el médico?» (pedido por Melvyn)

- **Filtro de fechas (`scripts/tablero/generar_tablero_html.py`):** barra fija arriba con «Desde» y «Hasta» y atajos «Último día», «Ayer», «7 días», «30 días», «Este mes» y «Todo». Todas las secciones (indicadores, casos por día, acierto con IC 95 %, casos en que no acertó, por sistema y diagnóstico, fuera del catálogo, por médico, turnos, campos que faltaron, grupos aparte, triaje y cerrados por tiempo) se recalculan para el rango. Las propuestas no dependen del filtro. Los datos van dentro de la página (sin recursos externos, sin datos del propietario): hay que abrir el archivo en un navegador; la vista previa de OneDrive no ejecuta la página. «Casos por día» pasa a semanas si el rango supera 45 días y a meses si supera 180, siempre en orden cronológico.
- **Gráfica nueva:** todos los diagnósticos definitivos que registraron los médicos (codificados o escritos a mano, estén o no en el catálogo; sin contar RCP ni «sin diagnóstico definitivo») según el lugar que les dio el motor: 1.er lugar, 2.º o 3.er, 4.º o más abajo, «el motor no lo propuso (está en su catálogo)» y «no está en el catálogo». Barra de 100 %, tabla con totales y columnas por día (o semana/mes). Indicador nuevo «Diagnóstico del médico en el top-3».
- **`scripts/tablero/generar_tablero.py`:** el puesto en el motor usa las mismas equivalencias de códigos que el motor (`DX_EQUIV`) y los códigos compuestos «A / B»; campo nuevo `dx_medico`.
- Con el registro del 01/12 11:41 (todo el periodo): 174 diagnósticos del médico → 105 en 1.er lugar (60,3 %), 28 en 2.º–3.º (16,1 %), 11 en 4.º o más abajo (6,3 %), 21 no propuestos (12,1 %) y 9 fuera del catálogo (5,2 %); top-3 76,4 %.
- **Sin cambios en el motor ni en la lógica clínica** (no cambia la compilación).
- **Verificación:** tablero generado con el registro real; Playwright en escritorio y celular (390 px, modo oscuro): atajos y rango manual recalculan, los segmentos suman el total, sin errores de JavaScript ni desplazamiento horizontal.

## v8.0 — compilación 2026-12-01d · 01/12/2026 · todos los médicos en el tablero y tablas de mayor a menor (pedido por Melvyn)

- **Tablero (`scripts/tablero/generar_tablero.py` y `generar_tablero_html.py`):** la sección «Por médico» muestra **todos los perfiles de médico**, también los que aún no tienen casos (desde `medicos` de `registro.json`, migración 11), con columnas nuevas «Estado» y «Perfil creado». Orden: de mayor a menor número de casos (empates por cerrados y nombre); los perfiles sin casos después; los dispositivos sin perfil (antes de la v8.0) al final. Con el registro del 01/12 11:41: 26 perfiles, 10 sin casos.
- **Orden de mayor a menor en números** (los días, semanas y meses siguen en orden cronológico):
  - Tablero: «Casos por turno», «Estado de conciencia» y «Estado hemodinámico» de mayor a menor («Sin marcar» al final). Ya lo estaban «Acierto por diagnóstico», «Por sistema», «Campos que faltaron» y «Cerrados por tiempo»; «Casos por día» sigue cronológico.
  - Motor (panel del administrador): pestaña «Uso», «Por turno» y «Versión del motor» de mayor a menor (antes en orden fijo y por versión); «Indicadores» y Excel, estado de conciencia y estado hemodinámico de mayor a menor («Sin marcar» al final). «Usuarios», «Por veterinario o dispositivo», «Especie», «Motivos», «Por sistema», «Por diagnóstico» y «Fuera del motor» ya iban de mayor a menor; «Por día de la semana» (lun → dom) y «Casos por día o semana» siguen en orden.
- **Sin cambios en la lógica clínica.**
- **Verificación:** `node --check` y compilación de los scripts de Python, OK. Tablero generado con el registro real del 01/12 (313 casos, 26 perfiles): «Por médico» con los 26 perfiles en orden. `tests/v8.spec.js` 31/31 OK; equivalencia (80 casos) idénticos.
- Observación: hay un perfil «María de los angeles cahaco piche» (0 casos) que parece un duplicado con error de escritura de «María de los angeles Chacón piche» (4 casos); se puede desactivar desde Supabase si se confirma.

## Pruebas · 01/12/2026 · las capturas de las pruebas ya no bloquean la actualización automática del motor

- **Problema:** `tests/v8.spec.js`, `tests/v8_capturas.spec.js` y `tests/v8_medicos.spec.js` guardaban capturas en `docs/v8/capturas` (imágenes versionadas) cada vez que corrían. La copia del repositorio quedaba con cambios locales y la exportación automática dejaba de actualizar el motor («motor sin actualizar (hay cambios locales sin guardar)»), como pasó el 30/11 con `docs/v8/capturas/v7-recuperar-celular.png`.
- **Cambio 1 (pruebas):** función `rutaCaptura(nombre)` en `tests/v8_util.mjs`. Por defecto guarda en `test-results/capturas/` (ignorado por git). Para actualizar a propósito las capturas de la documentación: `CAPTURAS=1` (en PowerShell, `$env:CAPTURAS="1"`) y hacer commit de las imágenes. Se cambiaron las 11 rutas de las tres pruebas.
- **Cambio 2 (exportación):** `scripts/exportar_registro.mjs` ya no cuenta como «cambios locales» los de `docs/v8/capturas`, así que una captura regenerada por una copia vieja de las pruebas no frena la actualización del motor (solo fallaría si esa misma imagen también cambió en GitHub).
- **Sin cambios en el motor ni en la lógica clínica** (no cambia la compilación).
- **Verificación:** `tests/v8.spec.js` y `tests/v8_capturas.spec.js`: 33/33 OK y `git status` sin cambios en `docs/v8/capturas` (17 capturas en `test-results/capturas`). Con una captura modificada a mano, la comprobación de la exportación no la cuenta.

## v8.0 — compilación 2026-12-01c · 01/12/2026 · todos los perfiles de médico en el Excel (pedido por Melvyn)

- **Motivo:** el listado de médicos salía solo del registro exportado, que trae casos; los perfiles creados sin casos no aparecían.
- **Excel (`regLibro`, lo usan «Exportar a Excel» y la exportación automática):** hoja nueva **«Perfiles de médico»** con todos los perfiles, también los que tienen 0 casos: estado (activo, inactivo o bloqueado), fecha de creación, casos, pendientes, cerrados, cerrados por tiempo, % cerrados, cierres hechos, último caso y dispositivos con sesión. Solo aparece cuando la cuenta puede leer los perfiles.
- **`scripts/exportar_registro.mjs`:** `datos/registro.json` incluye `medicos` (id, nombre, activo, creado); `null` si la cuenta no puede leerlos.
- **Migración 11** (`supabase/migrations/20261201001100_lector_perfiles.sql`): la cuenta lectora de la exportación automática también lee `medicos` y `medico_dispositivo` (antes solo el administrador). El hash del PIN sigue sin concederse. **Aplicada en prueba y producción el 01/12/2026** (desde la sesión de Claude Code en la computadora de la Dirección General): en el proyecto de prueba (hvcp-prueba) y en producción (editor SQL) se crearon las políticas `medicos_leer_lector` y `medico_dispositivo_leer_lector`, ambas SELECT con `puede_leer()`; `npm run test:rls` en prueba: 11/11 OK. Exportación automática con producción: «1/12/2026, 11:41:10 a. m. · OK · 313 casos (176 cerrados) · motor al día (2271030) · tablero actualizado»; `datos/registro.json` ya trae `medicos` con 26 perfiles (solo id, nombre, activo y creado; sin el PIN).
- **Verificación:** `node --check`, OK. Migraciones 01–11 en un Postgres 16 local: un veterinario no ve perfiles; la cuenta lectora ve el perfil sin casos y sus dispositivos; leer el PIN da «permission denied». `tests/v8.spec.js`: prueba nueva de la hoja; 31/31 OK. Equivalencia (80 casos): idénticos (sin cambios clínicos).

## v8.0 — compilación 2026-12-01b · 01/12/2026 · auditoría, barrido por escenarios y motor más inteligente (M30–M33)

Pedido de la Dirección General: correr todas las simulaciones posibles por diagnóstico y escenario, probar que el motor no falle y hacerlo más inteligente e intuitivo.

### Pruebas nuevas (se pueden repetir después de cada cambio)
- `tests/auditoria_catalogo.mjs`: revisa que diagnósticos, signos, preguntas, motivos, reglas, fármacos, exámenes, códigos VetCIE-1 y equivalencias estén bien conectados. Resultado: **0 errores**, 0 avisos (153 diagnósticos, 102 signos, 87 preguntas, 18 motivos).
- `tests/escenarios_dx.mjs`: cada diagnóstico en cada combinación compatible de especie × sexo × edad × conciencia, en 6 escenarios (más de 170 000 evaluaciones) y una prueba de estrés de 20 000 casos al azar. Resultado en `docs/v8/escenarios_dx.json`.

| Escenario | Evaluaciones | 1.er lugar (antes → después) | Top-3 (antes → después) |
|---|---|---|---|
| Típico completo | 22 587 | 93,6 → **95,5 %** | 99,6 → **99,7 %** |
| Típico + 2 signos ajenos | 22 587 | 89,1 → **91,1 %** | 99,2 → 99,5 % |
| Mínimo (signo llave + 2 datos más fuertes) | 22 587 | 86,1 → **87,7 %** | 96,6 → 95,9 % |
| Examen decisivo + 1 signo | 3 462 | 90,2 → **92,2 %** | 95,8 → 96,7 % |
| Signos completos sin responder preguntas | 22 587 | 66,1 → 66,2 % | 86,1 → 86,1 % |
| Un solo signo | 78 330 | 20,4 % | 40,9 % |
| Estrés: casos al azar | 20 000 | 0 excepciones, 0 puntajes no numéricos, 0 notas SOAP vacías, 0 errores de página | |

Conclusión: con el cuadro típico el motor deja el diagnóstico entre los 3 primeros en el 99,7 % de las evaluaciones; sin responder las preguntas, el 1.er lugar cae a 66 %. La diferencia la hacen los datos que ingresa el médico. Los 16 diagnósticos que no siempre quedan 1.º con el cuadro típico quedan todos en el top-3 y son por diseño: parvovirus primero en cachorros frente a giardiasis, coccidiosis, enteropatía, gastroenteritis bacteriana o Helicobacter (hasta que la prueba lo descarte); obstrucción uretral antes que urolitiasis o neoplasia urinaria en gatos machos; eclampsia antes que temblores en hembras lactando; hemoabdomen antes que neoplasia esplénica; hiperplasia prostática penalizada en castrados.

### Cambios en el motor
- **M30 · Lógica clínica:** piometra −50 en menores de 6 meses (antes del primer celo); hiperplasia prostática −30 adicional en castrados; con xilitol identificado, la hipoglucemia general suma +10 (antes +30) y queda 1.ª la intoxicación por xilitol; esofagitis +20 con dolor o dificultad para tragar y +10 con inicio agudo (megaesófago −10 con dolor al tragar).
- **M31 · Exámenes que diferencian:** opciones nuevas en la ecografía («Masa en la pared de la vejiga o la uretra»: neoplasia urinaria +50, urolitiasis −15; «Imagen en diana»: intususcepción +50) y en la T-FAST o Rx de tórax («Masa en el mediastino craneal»: linfoma mediastínico +50). Pregunta nueva **«¿Hallazgo en el frotis de sangre?»** (Mycoplasma +50 micoplasmosis; Babesia o mórulas +45 hemoparásitos; esferocitos o autoaglutinación +40 AHIM; negativo −10, sin descartar).
- **M32 · Pregunta que más ayuda a diferenciar:** cuando el 2.º diagnóstico tiene al menos el 60 % del puntaje del 1.º, una alerta azul indica la pregunta sin responder que más los separa según sus propias reglas (p. ej., «Retrovirosis felina frente a Micoplasmosis hemotrópica: Hallazgo en el frotis de sangre»; «Urolitiasis frente a Neoplasia urinaria: Hallazgo principal en la ecografía abdominal»).
- **M33 · Limpieza:** se quitaron 5 reglas vacías de peso 0 (ira, obs_uret_f, cirdc, shock_hipo, hemoabd).

### Verificación
- `node --check`, OK. Auditoría del catálogo: 0 errores.
- Registro (152 cierres): sin pérdidas (97 y 125 con los datos registrados; 105 y 130 con los del cierre); MC-38VGBW 9.º → 8.º.
- Casos reales publicados (34): sin cambios (20 y 23).
- Simulación (3000 casos contra 2026-12-01a): 1.er lugar 72,0 → 72,5 %, top-3 89,5 → 89,7 %; mejoran AHIM (85 → 90 %), micoplasmosis (95 → 100 %), esofagitis (60 → 75 %) y neoplasia urinaria (89,5 → 100 %); baja la hiperplasia prostática (80 → 75 %) solo en perfiles de machos castrados, que ahora se penalizan a propósito.
- `tests/equivalencia.spec.js` contra 2026-12-01a con `EQ_REPORTE=1` (800 casos): 731 distintos, pero solo 9 cambian diagnósticos (top-5 o lista de alta), todos explicados: piometra en cachorras (8) e hipoglucemia con xilitol identificado (1); cambia el 1.º en 2. El resto son las alertas nuevas (pregunta que más ayuda a diferenciar, 287; recordatorio de resultados, 141) y las opciones o la pregunta nuevas. Ninguna alerta existente desaparece.
- `tests/v8.spec.js`: prueba nueva de M30–M32; 30/30 OK (la prueba de M27 se ajustó: el frotis puede pedirse antes que la FeLV/FIV porque pesa más).
- Trabajo hecho en la rama `verificacion-m30-m33` y pasado a `main` al terminar la verificación.

## v8.0 — compilación 2026-12-01a · 01/12/2026 · recordatorio de resultados y TVT (M27–M28); revisión de casos cercanos (M29)

Autorizadas por la Dirección General el 01/12/2026, con la meta de llegar al 87 % de acierto entre los 3 primeros. Punto de partida (compilación 2026-11-30c, 152 cierres evaluables): 125 en el top-3 (82,2 %); la meta son 133. De los 27 fuera del top-3: 5 por resultados que solo quedaron en el cierre, 1 fuera del catálogo (TVT), 4 cercanos (4.º–6.º), 7 lejanos y 10 que no aparecen.

- **M27 · Recordatorio de resultados.** Alerta informativa (azul) «Resultados que pueden cambiar el diagnóstico» cuando hay preguntas de laboratorio o imagen sin responder que suman +30 o más a alguno de los 5 diagnósticos más probables; muestra hasta 4, ordenadas por cuánto pueden cambiar el resultado, y recuerda usar «Recuperar caso» si el resultado llega después. Además, al guardar un cierre con resultados que no se ingresaron en el motor, el mensaje lo dice y pide pulsar «Ver nota SOAP o agregar datos». Casos que lo originaron (resultado decisivo solo en el cierre; con él quedan 1.º–3.º): MC-3MLE88 (4Dx), MC-7DLPEQ (4Dx), MC-38VGBW (FeLV), MC-QKJAFE (FeLV y ecografía), MC-7AKYEE (TFAST).
- **M28 · Tumor venéreo transmisible (TVT, GEN-NEO-423).** Signo nuevo «Masa, sangrado o secreción en vulva, vagina, pene o prepucio» (motivos urinario o reproductivo y piel) y pregunta nueva «¿Citología de la masa o lesión?» (células redondas compatibles con TVT, inflamatoria u otras células tumorales). Diagnóstico nuevo (solo perros): masa genital +40; citología compatible +60; enteros +10; sin masa genital ni citología, −20. Absceso y pioderma +10 con citología inflamatoria. Plan: vincristina semanal, hemograma antes de cada dosis, esterilización. Caso: MC-X5LT5X (TVT confirmado; registrado solo con «secreción purulenta» en la cara, sin masa ni citología, así que no cambia con sus datos). Referencia: Ganguly, Das & Das, Vet Comp Oncol 2016.
- **M29 · Revisión de los 4 casos cercanos: sin cambio de pesos.** En ninguno el motor falló con los datos completos; faltaba el dato clave: neumotórax traumático 4.º (MC-XDUBQB, sin TFAST y con auscultación normal), hiperplasia prostática 4.ª (MC-Q8RYRL, sin datos de próstata), traqueobronquitis 5.ª (MC-YZ633T, perra toy mayor: el colapso traqueal 1.º es razonable) y neoplasia urinaria 6.ª (MC-83L5H2, registrada con motivo ocular). Ajustar pesos por casos aislados empeoraría otros pacientes; el recordatorio de M27 pide la TFAST o la ecografía cuando son decisivas.

### Verificación
- `node --check` del script, OK.
- Registro (152 cierres): sin cambios (97 y 125 con los datos registrados; 105 y 130 con los del cierre). Es lo esperado: M27 y M28 no cambian puntajes con los datos ya registrados; su efecto depende de que se ingresen los resultados.
- Casos reales publicados (34): sin cambios (20 y 23).
- Simulación (3000 casos, contra 2026-11-30c): en los 2981 comparables, top-3 89,4 % → 89,4 % y 1.er lugar 71,7 → 71,8 %; ninguno empeora; TVT 100 % (el perfil nuevo cambia el reparto de casos, por eso la cifra absoluta difiere de la corrida anterior).
- `tests/equivalencia.spec.js` contra HEAD con `EQ_REPORTE=1` (800 casos): 200 distintos y en ninguno cambia el top-5 ni la lista de alta; solo aparece el recordatorio de resultados (118) y la pregunta de citología donde corresponde.
- `tests/v8.spec.js`: prueba nueva de M27–M28; 29/29 OK.

### Camino al 87 %
- Si los resultados de los 5 casos de M27 se hubieran ingresado, el top-3 sería 130/152 (85,5 %). Para llegar a 133 hace falta que el equipo ingrese los resultados en el motor (antes de la nota o después con «Recuperar caso») y cerrar más casos con datos completos; se medirá en los próximos análisis.

## v8.0 — compilación 2026-11-30c · 30/11/2026 18:00 · examen decisivo, torsión esplénica en gatos y ligadura del uréter tras laparotomía (M24–M26)

Autorizadas por la Dirección General el 30/11/2026, tras la validación con 3000 simulaciones, 34 casos reales publicados y el registro (sección siguiente).

- **M24 · Un examen decisivo basta para considerar el diagnóstico.** Antes un diagnóstico solo entraba si había alguno de sus signos llave. Ahora también entra si una respuesta de laboratorio o imagen le suma +40 o más (por ejemplo, derrame pericárdico en la TFAST → taponamiento; vísceras abdominales en el tórax → hernia diafragmática; 4Dx positivo a Dirofilaria; páncreas alterado en la ecografía). Los antecedentes no cuentan para esto. Cambio en `scoreDx`. Caso real: PMC11256139 (taponamiento con derrame pericárdico en la TFAST, sin colapso, palidez, disnea ni distensión): de no aparecer a 1.º.
- **M25 · Torsión esplénica también en gatos** (rara, descrita), con −10 y el texto «confirmar con ecografía Doppler». Caso real: PMC10832429: de no aparecer a 4.º.
- **M26 · Ligadura o lesión del uréter:** +10 con laparotomía (incluye la castración de un criptórquido abdominal) y +5 con castración. Caso real: PMC9201503 (ligadura bilateral de uréteres tras laparotomía por criptorquidia): de 5.º a 2.º.
- Implementación: M24 en la condición de entrada de `scoreDx`; M25 y M26 en un bloque IIFE antes de `const ST = {`.

### Verificación
- `node --check` del script, OK.
- **Registro (152 cierres evaluables):** sin cambios en el 1.er lugar ni en el top-3 (97 y 125 con los datos registrados; 105 y 130 con los del cierre). Solo MC-6GGUP4, que ya estaba fuera, pasa de 22.º a 23.º.
- **Casos reales publicados (34):** 1.er lugar 19 → 20, top-3 21 → **23**. Mejoran el taponamiento (1.º), la ligadura del uréter (2.º) y la torsión esplénica felina (4.º). La pancreatitis grave en shock pasa de 9.º a 10.º (sube la hipoglucemia por su glucosa baja; ya estaba fuera del top-3).
- **Simulación (3000 casos, contra 2026-11-30b):** top-3 90,7 % → **91,0 %**; torsión esplénica 45 → 85 %; ninguno empeora (`docs/v8/simulacion_motor.json`).
- `tests/equivalencia.spec.js` contra HEAD con `EQ_REPORTE=1` (800 casos al azar): 236 distintos, **todos explicados** por una respuesta de examen decisiva presente en el caso (hernia diafragmática ← TFAST con vísceras, 30; taponamiento ← derrame pericárdico, 23; dirofilariosis ← 4Dx, 9; pancreatitis ← ecografía, 8; hipoglucemia ← glucosa baja, 7; neumotórax, 7; derrame pleural, 6; moquillo ← prueba positiva, 6; y otros) o por la torsión esplénica en gatos (4). Cambia el 1.º en 20 y la lista de alta en 64; ninguna alerta cambia.
- `tests/v8.spec.js`: prueba nueva de M24–M26; 28/28 OK.

## Validación · 30/11/2026 · 3000 simulaciones, 34 casos reales publicados y el registro (pedido por Melvyn)

Motor evaluado: compilación 2026-11-30b (con M20–M23). Sin cambios en el motor en esta sección.

| Fuente | Casos | 1.er lugar | Entre los 3 primeros | Antes de los cambios del 30/11 (2026-11-29b) |
|---|---|---|---|---|
| Simulación por perfiles (`tests/simulacion_motor.mjs`) | 3000 (152 perfiles) | 73,3 % | 91,0 % | 73,3 % · 90,7 % |
| Casos reales publicados (`tests/casos_reales.mjs`, `docs/v8/casos_reales.json`) | 34 (18 perros, 16 gatos) | 19 (56 %) | 21 (62 %) | 19 · 21 |
| Registro del hospital (cierres evaluables, datos registrados) | 152 | 97 (64 %) | 125 (82 %) | 97 · 123 |
| Registro, con los resultados que solo quedaron en el cierre | 152 | 105 (69 %) | 130 (86 %) | 105 · 127 |

- **Simulación** (`node tests/simulacion_motor.mjs 3000 71faf82`): un perfil por diagnóstico con especie y sexo compatibles (incluye exclusiones fuertes por sexo), conciencia, signo clave, signos de apoyo, respuestas y antecedentes que suman, el requisito del diagnóstico y ruido (un signo ajeno en la mitad de los casos). Mejoran eclampsia (55 → 65 % en el top-3), micoplasmosis (70 → 85 %) y seroma (84 → 100 %); ninguno empeora. Más débiles: intoxicación por chocolate (40 %), Helicobacter (40 %) y uvas (45 %), sobre todo cuando no se responde qué tóxico fue («exposición tóxica no identificada» queda 1.ª, que es lo correcto sin ese dato). Confusiones más frecuentes: micoplasmosis → retrovirosis, esofagitis → megaesófago, linfoma mediastínico → derrame pleural, xilitol → hipoglucemia, torsión esplénica → neoplasia esplénica. Resultado completo en `docs/v8/simulacion_motor.json`.
- **Casos reales publicados:** 34 reportes de caso de acceso abierto (Europe PMC), codificados solo con los datos de cada fuente (PMCID y cita en el archivo). Fuera del top-3: Addison atípico en perra diabética con hipoglucemia (5.º), gastroenteritis parasitaria (6.º), colangitis con lipidosis concomitante (5.º), parálisis por garrapata con neumonía (5.º), **taponamiento con derrame pericárdico en la TFAST que no aparece** (el perro no tenía ningún signo llave), absceso cerebral (5.º), pancreatitis grave en shock (9.º), **torsión esplénica en gato** (el diagnóstico está definido solo para perros), miastenia sin regurgitación registrada, neoplasia urinaria felina (4.º), **ligadura de uréter tras laparotomía por criptorquidia** (5.º; las reglas solo suman con OVH o cirugía urinaria), metaldehído en gato sin exposición conocida (9.º) y uroabdomen tras sondaje uretral (no aparece).
- **M24 (aplicada en la compilación 2026-11-30c):** que una respuesta de examen decisiva (regla de +40 o más en una pregunta de laboratorio o imagen) baste para considerar el diagnóstico aunque falten sus signos llave. Efecto medido: casos reales 19 → 20 en 1.er lugar (el taponamiento pasa a 1.º); registro sin cambios en el top-3; simulación 91,0 % → 91,0 %. Autorizada y aplicada.
- Torsión esplénica en gatos (M25) y ligadura de uréter con laparotomía (M26): autorizadas y aplicadas en la compilación 2026-11-30c.

## v8.0 — compilación 2026-11-30b · 30/11/2026 · casos en que el motor no llegó al diagnóstico (M20–M23, pedido de la Dirección General)

Origen: análisis del registro del 30/11 a las 16:00 (297 casos, 176 cierres; 152 evaluables: definitivo codificado, con confirmación y sin RCP), pedido por Melvyn. Con la compilación 2026-11-30a: 97 en 1.er lugar y 123 entre los 3 primeros; 29 fuera del top-3 (4 por datos que solo quedaron en el cierre, 5 fuera del catálogo y 20 de ajuste, 9 de ellos ya citados en secciones anteriores).

- **M20 · Prueba FeLV / FIV.** El cierre registra la prueba (28 cierres, 11 positivos) pero el motor no tenía dónde ingresarla. Pregunta nueva «¿Resultado de la prueba FeLV / FIV?» (gatos, en exámenes): retrovirosis +45 con positivo y −30 con negativo; micoplasmosis +10 con positivo. «Reproducir con los datos del cierre» la toma de `tests.felv`. En los indicadores, FeLV (FEL-INF-065) y FIV (FEL-INF-IMM-031) equivalen a la retrovirosis del motor (antes contaban como «fuera del catálogo»). Casos: MC-38VGBW y MC-4UXZLJ (FeLV definitivo; retrovirosis 9.ª) y los positivos MC-C2SXFV, MC-QKJAFE, MC-RH436M, MC-A2DMYT, MC-STJQB4. Peso elegido entre 35, 40 y 45: con 45 se gana más sin perjudicar más casos.
- **M21 · Eclampsia en hembra registrada como «entera».** Antes quedaba excluida (y con −60) si no estaba marcada «en lactancia / posparto». Ahora entra en una hembra entera con signos de periparto (motivo de parto o posparto, glándula mamaria en el examen, parto o mastitis), con +15 y el texto «confirmar si parió o está lactando». En los demás sexos no cambia. Caso: MC-8EYNFA (temblores, fasciculaciones, glándula mamaria, motivo de posparto; hipocalcemia por laboratorio): de no aparecer a 2.º.
- **M22 · Calibración de M15 con el primer caso real.** Seroma: también se activa con «Edema o inflamación de la zona operada» (+15) y suma +5 sin fiebre. Hemorragia posquirúrgica: −10 a los 3–5 días. Caso: MC-38CNT2 (seroma tras extirpación de masa, registrado con edema y no con aumento de volumen): de no aparecer a 2.º (1.º hemoparásitos con 4Dx positivo y anemia, concomitante).
- **M23 · Indicadores:** Edema pulmonar (PER-RES-CAR-021, capítulo cardiovascular) equivale a Edema pulmonar cardiogénico / ICC (GEN-CAR-324). Casos: MC-6GGUP4 y MC-BANPER (siguen fuera del top-3: 22.º y 7.º; ahora cuentan como diagnóstico del motor y no como «fuera del catálogo»).
- Implementación: bloque IIFE antes de `const ST = {`; la condición de periparto de M21 está en `scoreDx` (línea de exclusión de la eclampsia) y el mapeo de FeLV en `regDatosCierre`.

### Verificación
- `node --check` del script, OK.
- **Los 152 cierres evaluables, antes y después:** con los datos registrados, 1.er lugar 97 → 97 y top-3 123 → **125**; con los datos del cierre, 1.er lugar 105 → 105 y top-3 127 → **130**. Mejoran MC-38CNT2, MC-8EYNFA, MC-38VGBW (con la FeLV del cierre: 1.º), MC-4UXZLJ (4.º), MC-6GGUP4 y MC-BANPER. Bajan un lugar, siempre dentro del top-3 y solo con la FeLV positiva del cierre: MC-QKJAFE (estreñimiento, 1.º → 2.º) y MC-RH436M (neoplasia de bazo, 2.º → 3.º), porque la retrovirosis sube; es clínicamente esperable (FeLV como causa de fondo).
- `tests/equivalencia.spec.js` contra HEAD con `EQ_REPORTE=1` (800 casos): 339 distintos, todos revisados. 331 solo muestran la pregunta nueva (gatos o especie sin marcar) sin cambio en el top-5 ni en la lista de alta. Cambia el 1.º en 2 (el seroma sube, M22). Entran al top-5: seroma (2), eclampsia (1, hembra entera con glándula mamaria y convulsiones) y miasis (1, porque baja la hemorragia a los 5 días). Ninguna alerta cambia.
- `tests/v8.spec.js`: prueba nueva de M20–M23; 27/27 OK.

### Retroalimentación (sin cambio en el motor)
- **Datos que solo quedaron en el cierre** (con ellos el definitivo habría quedado 1.º o 3.º): MC-QKJAFE (estreñimiento; resultados de laboratorio), MC-3MLE88 (ehrlichiosis; 4Dx positivo no ingresado), MC-7AKYEE (fractura; radiografía no ingresada). MC-7DLPEQ ya estaba citado.
- **Señales a vigilar** (1 caso cada una; < 3 para cambiar pesos): megaesófago registrado como estreñimiento (MC-PMT6A7), gastroenteritis bacteriana con 4Dx positivo (MC-FELAS4), colangitis felina con vesícula anormal en la ecografía (MC-RT98SU), traqueobronquitis infecciosa por debajo del colapso traqueal (MC-YZ633T), neumotórax traumático 4.º (MC-XDUBQB), hiperplasia prostática 4.ª (MC-Q8RYRL), ERC felina por debajo de panleucopenia (MC-4TMEY6), IRA 10.ª (MC-CN3GM9). Cierres con datos inconsistentes o sin signos: MC-83L5H2 (neoplasia urinaria registrada con motivo ocular), MC-C2SXFV (sin signos registrados).

## v8.0 — compilación 2026-11-30a · 30/11/2026 16:25 · ICC sin doble conteo de galope o arritmia (M17); hipocalcemia ≡ eclampsia (M18) y cistitis ≡ infección urinaria (M19)

Autorizadas por la Dirección General (Melvyn Rogel) el 30/11/2026, tras el análisis de las 10:35.

- **M17 · Edema pulmonar cardiogénico (ICC izquierda):** el ritmo de galope o la arritmia del examen físico ya no suman como «cardiopatía o soplo» (+30) cuando no hay antecedente cardíaco; conservan su propio peso (galope +25, arritmia +15). El soplo y el antecedente cardíaco no cambian. Casos de origen (ICC 1.ª sin confirmarse): MC-534HEV, MC-237UHT, MC-3SZ3C4, MC-GGBYCR, MC-DEBY6Q, MC-BA2XZ6 y MC-W6G2ZT.
- **M18 · Indicadores:** Hipocalcemia (GEN-END-390) equivale a Hipocalcemia puerperal / eclampsia (GEN-REP-111) en DX_EQUIV. Casos: MC-H3PVVS y MC-8EYNFA. No cambia puntajes.
- **M19 · Indicadores:** Cistitis (GEN-URI-027) equivale a Infección urinaria / pielonefritis (GEN-URI-153) en DX_EQUIV. Caso: MC-9VJVUN. No cambia puntajes.
- Implementación: bloque IIFE antes de `const ST = {` (deriva `cardx` del examen y agrega la regla a la ICC; amplía DX_EQUIV).

### Verificación
- `node --check` del script, OK.
- Registro completo (exportación del 30/11 a las 10:00, 295 casos) reproducido antes y después: 6 casos distintos, todos porque baja la ICC (MC-3SZ3C4, MC-GGBYCR, MC-DEBY6Q, MC-BA2XZ6, MC-HBSPZ4 y MC-TCGLZ5). En los 150 cierres evaluables, el diagnóstico definitivo queda 1.º en 95 (antes 94) y entre los 3 primeros en 121 (antes 119); ningún caso empeora y las 2 ICC confirmadas siguen 1.ª. M19 no cambia ninguna lista.
- `tests/equivalencia.spec.js` contra HEAD con `EQ_REPORTE=1` (800 casos, con M17 y M18): 678 idénticos y 122 distintos, todos esperados y revisados. En los 122 el examen tiene galope o arritmia; solo cambia el puntaje de la ICC (y con él el orden, la lista de alta en 16 y la nota SOAP en 8); ninguna alerta cambia. La ICC deja el 1.er lugar en 10. M19 solo amplía DX_EQUIV.
- `tests/v8.spec.js`: 26/26 (en la nube la librería xlsx se sirvió desde `node_modules`, porque cdnjs no es accesible desde ahí).
- Reporte relacionado: «Casos en los que el motor no llegó al diagnóstico del médico» (29 de 150 cierres fuera del top-3: 19 por omisión de datos, 4 fuera del catálogo, 4 de ajuste y 2 inconsistentes).

## Verificación · 30/11/2026 · reproducción del registro para M15 y M16

- Registro del 27/11 a las 16:00 (última exportación: 236 casos, 122 cierres), leído de OneDrive con el conector de Microsoft 365. Cada caso reproducido con todos sus datos en la compilación 2026-11-28b (antes de M15) y en la 2026-11-29b (con M15 y M16).
- **231 de 236 casos idénticos.** En los 5 distintos no cambia el 1.er diagnóstico, la lista de alta probabilidad ni las alertas:
  - MC-9VJVUN (hembra esterilizada, «Cirugía reciente», oliguria; cerrado como cistitis) y MC-XB9E9E (hembra esterilizada, «Cirugía reciente», vómito): aparece abajo «Ligadura o lesión del uréter» (20 y 10 puntos). Esperado.
  - MC-74FT3Y, MC-4KXV6X y MC-GYHDVN (incontinencia): aparece la pregunta «¿Desde cuándo gotea orina?». Esperado.
- `tests/equivalencia.spec.js`: `generarYAplicar` vuelve a aceptar solo la semilla (como la llama la tarea programada); con un arreglo `[semilla, conConc]` sigue funcionando.
- La exportación automática no corre desde el 27/11 a las 16:00 (computadora apagada o sin sesión de Windows): los casos del fin de semana no están en el registro de OneDrive.

## v8.0 — compilación 2026-11-29b · 29/11/2026 · ovario remanente, piometra del muñón y ligadura del uréter (M16, pedido de la Dirección General)

Origen: Melvyn pidió agregar las tres complicaciones que habían quedado fuera de M15. Sin códigos de caso de origen.

- **Signo nuevo:** «Signos de celo en hembra esterilizada» (vulva inflamada, sangrado, atrae machos; la gata vocaliza o se revuelca). Solo se ofrece en hembras esterilizadas; está en los motivos urinario o reproductivo y posquirúrgico.
- **Preguntas nuevas:** hace cuánto la esterilizaron (solo con celo o descarga vulvar, en hembras esterilizadas), si recibe hormonas (progestágenos, o cremas o geles con estrógenos de una persona de la casa) y desde cuándo gotea orina (desde la cirugía y constante, meses o años después, o desde antes). Van en la parte S de la nota SOAP.
- **Síndrome de ovario remanente** (GEN-REP-515, código nuevo): signo de celo en hembra esterilizada; +10 meses o años después de la esterilización; −35 con estrógenos de la casa (imitan el celo). Plan: citología vaginal, progesterona 2–3 semanas después del celo (> 2 ng/mL) o AMH, laparotomía en celo o diestro revisando ambos pedículos. No urgente.
- **Piometra del muñón uterino** (GEN-REP-516, código nuevo; en los indicadores equivale a Piometra, GEN-REP-245): solo en hembras esterilizadas o de sexo no registrado, y solo con descarga vulvar, signos de celo o progestágenos; +25 con progestágenos. La piometra actual sigue excluida en hembras esterilizadas. Diferencial en el texto: granuloma del muñón.
- **Ligadura o lesión del uréter durante la cirugía** (GEN-URI-517, código nuevo): solo con cirugía reciente (signo «Operado recientemente», antecedente «Cirugía reciente», tipo de cirugía o goteo desde la cirugía); +20 OVH, +15 cirugía urinaria, +35 goteo constante desde la cirugía, −20 goteo tardío y acostada (incompetencia del esfínter), +10 días a semanas después, +10 líquido libre. Plan: ecografía (hidronefrosis e hidrouréter), creatinina, referir a cirugía pronto.
- **Literatura:** Ball et al., JAVMA 2010 (ovario remanente, 21 casos); Animals 2025;15:3106 (93 casos, AMH); Adin, Vet Clin North Am 2011; Hagman, Vet Clin North Am 2018; Walton et al., Front Vet Sci 2022 (ligadura bilateral de uréteres); Fossum 2019; Tobias & Johnston 2018.
- **Prueba de equivalencia:** modo `EQ_REPORTE=1` (guarda todos los casos distintos para revisarlos) y ya no cuenta como diferencia el botón de un signo nuevo sin marcar.

### Verificación
- `node --check` del script, OK. Sin migración.
- `v8.spec.js`: prueba nueva con 7 escenarios (ovario remanente en perra y gata, piometra del muñón con y sin progestágenos, piometra en hembra entera, ligadura del uréter con fístula y bilateral) y 4 controles en los que no deben aparecer (macho sin cirugía, goteo tardío sin cirugía, hembra esterilizada con vómito sin descarga, hembra entera). 26/26 OK.
- **Equivalencia contra la compilación 2026-11-29a (800 casos, `EQ_REPORTE=1`): 736 idénticos y 64 distintos, todos esperados y revisados.** En ninguno cambia el 1.er diagnóstico, la lista de alta probabilidad ni las alertas. Entran al top-5 la ligadura del uréter (3 casos) y la piometra del muñón (4). La ligadura del uréter aparece en 45 casos, todos con cirugía reciente registrada; la piometra del muñón en 7, todos con descarga vulvar, celo o progestágenos (4 hembras esterilizadas y 3 sin sexo registrado); la pregunta del goteo aparece en 16, todos con incontinencia. La prueba normal (sin `EQ_REPORTE`) falla por estos 64 casos, como corresponde a un ajuste de reglas.
- Reproducción de los casos del registro: no se pudo hacer en esta sesión (sin acceso a Supabase).

## v8.0 — compilación 2026-11-29a · 29/11/2026 · complicaciones posquirúrgicas (M15, pedido de la Dirección General)

Origen: comentario de un médico compartido por Melvyn: llegarán pacientes operados aquí o en otras veterinarias con complicaciones posquirúrgicas, y el motor no tenía cómo registrarlas ni orientar el diagnóstico. Sin códigos de caso de origen (propuesta nueva, no salió del análisis del registro).

- **Antecedente:** «Cirugía reciente» ya existía (solo sumaba en peritonitis y esofagitis); ahora también suma en los diagnósticos nuevos.
- **Motivo nuevo:** «Complicación posquirúrgica (operado recientemente)», que marca el signo «Operado recientemente».
- **Signos nuevos** (grupo «Herida quirúrgica y posoperatorio»): herida enrojecida, caliente o dolorosa; secreción purulenta o mal olor; herida contaminada o sucia; puntos abiertos (dehiscencia); órganos o grasa expuestos (evisceración); aumento de volumen; edema o inflamación; sangrado, hematoma o equimosis; lesión por debajo de un vendaje.
- **Preguntas nuevas:** qué cirugía (OVH, castración, digestiva, urinaria, otra abdominal, mastectomía o masa, ortopédica, torácica o respiratoria, otra), hace cuánto (< 24 h, 1–2, 3–5, 6–14, 15–30 días), dónde se operó (este hospital u otra veterinaria), collar isabelino y reposo, y cómo es el aumento de volumen (seroma, infección, reducible, hematoma). Las cuatro primeras van en la parte S de la nota SOAP.
- **Diagnósticos nuevos** (códigos VetCIE-1 nuevos): infección del sitio quirúrgico (GEN-CIR-508), dehiscencia de la herida (GEN-CIR-509), evisceración (GEN-CIR-510), seroma (GEN-CIR-511), hernia incisional (GEN-CIR-512), hemorragia posquirúrgica (GEN-CIR-513) y lesión por vendaje (GEN-CIR-514). Cada uno con exámenes y plan con los fármacos del listado HVCP. Sus signos llave son los nuevos: no aparecen en casos sin datos posquirúrgicos.
- **Diagnósticos existentes**, solo con las preguntas o signos nuevos: peritonitis séptica +25 con cirugía digestiva (fuga de la sutura intestinal; +10 más a los 3–5 días), neumonía +15 con anestesia en las últimas 48 h, obstrucción de vías aéreas superiores +20 con cirugía respiratoria, uroabdomen +20 con cirugía urinaria, shock séptico con secreción purulenta o evisceración, shock hipovolémico con sangrado de la herida, dolor agudo con «operado recientemente».
- **Alertas nuevas:** evisceración (emergencia quirúrgica, qué hacer), retirar el vendaje, sospecha de fuga de la sutura intestinal (cirugía digestiva + dolor, vómito, fiebre o shock) y posible hemorragia en las primeras 48 h.
- **Literatura:** Tobias & Johnston, Veterinary Surgery: Small Animal (2018); Fossum, Small Animal Surgery (2019); BSAVA Manual of Wound Management; Eugster et al., Vet Surg 2004; Gower, Weisse & Brown, JAVMA 2009; Ralphs, Jessen & Lipowitz, JAVMA 2003; Adin, Vet Clin North Am 2011; Anderson & White, Vet Surg 2000; Ovbey et al., Vet Anaesth Analg 2014.
- **No incluidas** (poco frecuentes en urgencias o sin datos para distinguirlas en el motor): síndrome de ovario remanente, piometra del muñón, ligadura de uréter, ceguera posanestésica felina, hipocalcemia tras tiroidectomía, fascitis necrotizante (queda como signo de alarma en la infección del sitio quirúrgico). Se pueden agregar si el registro muestra casos.
- **Textos actualizados:** nota de la pestaña «Uso» y la regla de `CLAUDE.md` sobre médicos anónimos (desde la v8.0 los casos llevan el perfil del médico).
- **Prueba de equivalencia:** ya no cuenta como diferencia un agregado al catálogo que el caso no usó (signo nuevo sin marcar y su grupo en la lista); cualquier otra diferencia sigue fallando.

### Verificación
- `node --check` del script, OK. Sin migración (el registro guarda motivo, signos y respuestas como texto y JSON).
- 8 escenarios clínicos (`v8.spec.js`, prueba nueva): evisceración, infección (gato), seroma, hernia incisional, hemorragia post-OVH, fuga intestinal, lesión por vendaje y dehiscencia quedan 1.º, con sus alertas; sin datos posquirúrgicos no aparece ningún diagnóstico nuevo; la nota SOAP lleva la historia quirúrgica. `v8.spec.js` 25/25 OK.
- `tests/equivalencia.spec.js` contra HEAD: **800/800 casos idénticos** (top-5, puntajes, alta, alertas, vistas y nota SOAP). Prueba de sensibilidad con `CONC_SUBE` alterado: 4 de 8 lotes fallan; restaurado.
- Reproducción de los casos del registro: no se pudo hacer en esta sesión (sin acceso a Supabase). Como ningún caso registrado tiene los signos o preguntas nuevos, su resultado no cambia (lo confirma la equivalencia).
- Captura: `docs/v8/capturas/m15-posquirurgico-signos.png`.

## Pruebas · 29/11/2026 · prueba de equivalencia «antes / después» (pedido por Melvyn)

- **Motivo:** `tests/equivalencia.spec.js` comparaba con la v7.9.6 y fallaba desde la v8.0 (estado hemodinámico calculado y escala de conciencia), aunque el motor estuviera bien.
- **Qué cambió:** ahora compara el `index.html` de la carpeta con el de la última versión guardada en git (`HEAD`; otra referencia con `EQ_REF`), escrito en `tests/fixtures/base_git.html` (no se sube). Por defecto 800 casos. El generador marca el estado de conciencia (alerta, deprimido, estupor, coma, Crítico ER, sin signos vitales), las dos versiones corren sin registro en línea y con un perfil de médico simulado, y la nota SOAP se arma aunque falte un obligatorio. `EQ_BASE` sigue sirviendo para `catalogo:importar`; `EQ_V7=1` omite la conciencia para comparar versiones anteriores a la v8.0. `tests/regresion_v8.mjs` ajustado a la nueva forma de llamar al generador.
- **Uso:** correrla **antes del commit** (después, las dos versiones son iguales). Actualizados `CLAUDE.md` y el README.
- **Sin cambios en el motor** (no cambia la compilación).
- **Verificación:** 800/800 casos idénticos (6,4 min). Prueba de sensibilidad: con `CONC_SUBE` cambiado de 10 a 25, 4 de los 8 lotes fallan con la diferencia en el top-5; restaurado.

## v8.0 — compilación 2026-11-28b · 28/11/2026 · «Recuperar caso» y encabezado ordenado (pedido por Melvyn)

### Recuperar un caso por su código
- **Motivo:** no había forma de volver a ver la nota SOAP de un caso ni de agregarle datos. La casilla «Reevaluación de un paciente ya registrado» pedía el código pero no cargaba nada.
- **Qué cambió:** botón **«Recuperar caso»** en el encabezado. Con el código MC, el motor carga los datos guardados del caso (paciente, conciencia, examen, motivo, signos, respuestas y diagnósticos elegidos para la nota) y vuelve a armar la nota SOAP, con la línea «Caso recuperado del registro · creado el … por …» y el código. El caso queda como caso en curso: si el médico agrega datos y pulsa «Generar nota SOAP», **se actualiza ese mismo caso** (no se crea otro). La fecha y los minutos hasta la SOAP del registro original no cambian.
- **Otras entradas:** botón «Recuperar caso» junto al código en la casilla de reevaluación; botón **«Ver nota SOAP o agregar datos»** en la ficha del caso (cierre por código y panel del admin); botón **«Nota»** en cada caso de «Mis casos». Un caso que todavía está en la cola del dispositivo se recupera sin conexión.
- **La nota se arma con las reglas de la versión actual del motor.** En casos anteriores a la v8.0 que no tienen todos los obligatorios, la nota se muestra igual y se avisa qué falta.
- **Migración 10** (`supabase/migrations/20261128001000_recuperar_caso.sql`): `registrar_caso` acepta la actualización desde otro dispositivo si en ese dispositivo hay un médico que entró con su usuario y PIN (sesión abierta y perfil activo); conserva el médico que creó el caso y guarda el último que lo actualizó (`casos.actualizado_por_medico`). Un dispositivo sin perfil sigue sin poder cambiar casos de otros. **Sin la 10, todo funciona en el dispositivo donde se creó el caso**; desde otro dispositivo se ve la nota y aparece un aviso al intentar guardar. **Aplicada en producción el 29/11/2026** por la Dirección General (SQL Editor, «Success»). Verificado con una consulta: existe `casos.actualizado_por_medico` y `registrar_caso` es la versión de la 10 (`true | true`).

### Encabezado
- Botones en tres grupos: **Paciente** (Nuevo paciente, Recuperar caso), **Registro** (Mis casos, Registro de casos) y **Médico** (nombre, Cerrar sesión). En el celular quedan en una cuadrícula de dos columnas del mismo tamaño.
- **El modo claro u oscuro va aparte**, como botón redondo con ícono (sol o luna) junto al estado de conexión.
- Corregido: los botones principales de las ventanas (perfil, recuperar) salían con letra monoespaciada pequeña por un choque de estilos con `.pri`.

### Verificación
- `node --check` del script, OK. Lógica clínica sin cambios.
- `tests/v8.spec.js`: 3 pruebas nuevas (recuperar desde la cola, actualizar sin crear otro caso y conservar los minutos; código inválido, reevaluación y ficha; grupos del encabezado y botón del tema). 25/25 OK. `v8_consola.spec.js` en Chromium OK (WebKit no está instalado en este entorno).
- Migración 10 probada en un Postgres 16 local con las 10 migraciones: sin perfil → `codigo_ocupado`; médico con PIN en otro dispositivo → actualiza y conserva médico, fecha y minutos; tras «Cerrar sesión» → `codigo_ocupado`; con el id de otro médico sin su PIN → `codigo_ocupado`; el dispositivo original sigue actualizando.
- Capturas: `docs/v8/capturas/encabezado-*.png`, `recuperar-caso-dialogo.png`, `recuperar-caso-nota.png`.

## v8.0 — compilación 2026-11-28a · 28/11/2026 · pestaña «Usuarios» en el panel de administrador (pedido por Melvyn)

- **Qué cambió:** pestaña nueva **«Usuarios»** junto a Casos · Indicadores · Uso. Lista todos los perfiles de médico (también los que no tienen casos en el período) con: estado (Activo, Inactivo o Bloqueado por PIN), fecha de creación del perfil, casos generados, pendientes (< 30 h), cerrados, cerrados por tiempo, % cerrados, cierres hechos por ese médico, casos con diagnóstico definitivo, acierto top-1 y top-3 del motor (sin RCP), mediana hasta la nota SOAP, último caso y dispositivos con la sesión abierta. Los casos anteriores a la v8.0 van en «Sin perfil».
- **Datos:** las estadísticas usan los casos ya cargados (mismo período y filtro que las otras pestañas). Perfiles y dispositivos se leen de `medicos` y `medico_dispositivo`, que la migración 08 ya deja leer solo al admin (sin el hash del PIN). **Sin migración nueva.** Se borran de la memoria al cerrar la sesión de administrador.
- **Lógica clínica:** sin cambios (solo `regMedCargar`, `regMedFilas`, `regMedicos`, el botón de la pestaña y la llamada en `regCargar`).
- **Verificación:** `node --check` del script, OK. `tests/v8.spec.js`: prueba nueva «Administrador: pestaña Usuarios» (conteos, estados, cierres hechos, dispositivos, «Sin perfil»); 21/21 OK. `tests/equivalencia.spec.js` falla igual en `main` sin este cambio (compara con la v7.9.6, anterior al estado hemodinámico calculado de la v8.0); no lo causa este cambio. Captura: `docs/v8/capturas/admin-usuarios-celular.png`.

## v8.0 — compilación 2026-11-27b · publicada el 27/11/2026 a las 17:58 (base: v7.9.7 compilación 2026-11-27a)

Rama `v8.0`, un commit por cambio; PR a `main` sin fusionar (lo aprueba la Dirección General).

**Decisiones de Melvyn (26/11/2026):** criterios del estado hemodinámico automático aprobados tal cual; escala de conciencia de 5 estados con puntaje acotado aprobada tal cual, más el estado «Crítico ER» (libera los obligatorios del examen físico para priorizar al paciente); perfil por médico opción A (nombre + PIN); número de versión v8.0. El registro deja de ser anónimo.

**Decisiones de Melvyn (27/11/2026), preguntadas antes de programar:**
- Numeración V1–V7 (no M12–M18: M12 y M13 ya son propuestas pendientes del análisis en la nube).
- Perfiles en el servidor (Supabase, migración 08), no solo en el dispositivo.
- Se agregan opciones de examen que faltaban para los criterios: TLLC «2–3 s» y «> 3 s»; pulso «Débil» y «Filiforme» por separado.
- La simulación se reconstruye (los scripts originales de 3000 casos no están en el repositorio; solo `Simulacion_Motor_Clinico_v7_0.xlsx`).
- Criterios que no cabían en el pedido: pulso débil solo → compensado; mucosas rojas solas → compensado; pulso saltón o déficit de pulso solos → estable.

### V1 · Condición corporal obligatoria — `f6c444d`
- **Qué cambió:** se quitó el botón de atajo de la condición corporal; `cc` entra en `REQ` (obligatorio).
- **Motivo:** la condición corporal quedaba sin llenar en la mayoría de casos.
- **Zonas:** bloque CC del examen físico, `REQ`.
- **Verificación:** `tests/v8.spec.js` (sin CC no genera SOAP; con CC sí). **Resultado:** OK.

### V2 · Obligatorios reales y sin atajos — `80844df`
- **Qué cambió:** `REQ` = especie, conciencia, peso, edad, sexo, vacunas, FC, FR, temperatura, mucosas, TLLC, pulso, deshidratación, auscultación cardíaca y pulmonar, CC. `genSOAPbase` y `regTrasSOAP` no avanzan con faltantes ni sin médico. Excepciones: «Sin signos vitales» solo pide especie; «Crítico ER» omite el grupo del examen físico.
- **Atajos encontrados:** solo el botón de CC (V1). No había otros.
- **Zonas:** `REQ`, `faltantes()`, `genSOAPbase`, `regTrasSOAP`.
- **Verificación:** aviso de obligatorios en pantalla y bloqueo de SOAP/registro (`v8.spec.js`). **Resultado:** OK.

### V3 · Estado hemodinámico automático — `e7b86c1`
- **Qué cambió:** el médico ya no marca el estado; `hemoCalc()` lo calcula desde el examen y lo muestra en un recuadro de solo lectura con color (verde estable, amarillo compensado, rojo descompensado, gris «Pendiente» si falta un dato). La nota SOAP dice «Estado hemodinámico (calculado): X — criterios». Se apagaron las alertas de incoherencia shock/estado marcado (ya no hay estado marcado).
- **Opciones agregadas (decisión 27/11):** TLLC `2–3 s` y `> 3 s`; pulso `Débil` y `Filiforme`.
- **Rangos de FC usados:** taquicardia — gato > 220, cachorro > 200, perro < 10 kg > 160, otros perros > 140. Bradicardia — gato < 120 (< 160 con hipoperfusión), perro < 60, perro < 10 kg < 80 (< 100 con hipoperfusión).
- **Zonas:** `EX_TLLC`, `EX_PULSO`, `hemoCalc`, `hemoInfo` (envoltura), `hemoBox`, CSS claro/oscuro, SOAP, instantánea del registro.
- **Verificación:** 23 vectores clínicos con el estado esperado (`v8.spec.js`). **Resultado:** 23/23.

### V4 · Estado de conciencia (6 estados) — `e7171e9`
- **Qué cambió:** escala Alerta / Deprimido / Estupor / Coma, más «Crítico ER» y «Sin signos vitales». Alertas: «Prioridad 1 (triaje)» en estupor, coma y Crítico ER; recordatorio de completar el examen en Crítico ER; recordatorio de peso para RCP. SOAP: línea de conciencia, «examen físico diferido» con los campos faltantes, texto de RCP.
- **Magnitud del puntaje:** ±10 (`CONC_SUBE` / `CONC_BAJA`) solo en los diagnósticos que alteran la conciencia: TCE, hipoglucemia, encefalopatía hepática, anticolinesterásicos, ivermectina, etilenglicol, golpe de calor, epilepsia. Justificación: es el mismo peso que un signo de apoyo; ordena entre candidatos sin crear un diagnóstico por sí solo. La hiponatremia no es diagnóstico del motor; no se creó.
- **«Sin signos vitales»:** no calcula diagnósticos (`scoreDx` devuelve vacío); el caso se registra como RCP sin motivo de consulta. Ajustado después en V4b.
- **Zonas:** `P_CONC`, `answers` (`A.conc`), `scoreDx` (envoltura), `setConc`, alertas, SOAP, `regTrasSOAP`.
- **Verificación:** `v8.spec.js`. **Resultado:** OK.

### V5 · Perfil por médico (nombre + PIN) — `ab5dba6`
- **Qué cambió:** pantalla de perfil al abrir el motor; botones «Médico» y «Mis casos» en el encabezado. Cada caso y cierre lleva `medicoId`. «Mis casos» lista los casos del médico pendientes de cerrar.
- **Desviación del pedido:** el PIN no se guarda con SHA-256 en el navegador, sino con bcrypt en el servidor (`extensions.crypt`); 5 intentos fallidos = espera de 60 s. Es más seguro y permite usar el mismo perfil en cualquier dispositivo.
- **Migración 08** (`supabase/migrations/20261127000800_v8_medicos.sql`): tablas `medicos` y `medico_dispositivo`; columnas nuevas en `casos` y `cierres`; funciones `listar_medicos`, `crear_medico`, `entrar_medico`, `salir_medico`, `mis_casos`; `registrar_caso`, `guardar_cierre` y `admin_casos` actualizadas. Compatible con la v7.9.7 publicada (campos nuevos opcionales). **Aplicada solo en el proyecto de prueba.**
- **Verificación:** `tests/v8_medicos.spec.js` contra el proyecto de prueba (perfiles, PIN, bloqueo, «Mis casos» y cierre desde el panel, en celular y tablet). **Resultado:** OK.

### V6 · Versión única 8.0 y actualización — `21ce3b7`
- **Qué cambió:** `MC_VERSION="8.0"` y `MC_BUILD="2026-11-27a"` son la única fuente; título, encabezado, SOAP, pie y registro la leen de ahí (`MOTOR_VER`/`MOTOR_BUILD` quedan como alias). `version.json` en la raíz. «Nuevo paciente» consulta `version.json` sin caché y recarga si hay una compilación nueva; sin red sigue normal.
- **Zonas:** constantes de versión, `nuevoPaciente()`, `scripts/catalogo_lib.mjs` (`cambiarVersion`, `leerBuild`, `actualizarVersionJson`), `scripts/catalogo_importar.mjs`.
- **Verificación:** `v8.spec.js` (misma versión: no recarga; versión distinta: recarga con `?v=`). **Resultado:** OK.

### V7 · Protección contra recarga accidental — `7043e96`
- **Qué cambió:** sin recarga por arrastre (`overscroll-behavior-y: contain`); borrador automático del paciente en curso cada ~2 s por médico (`hvcp_borrador_<medicoId>`); barra «Recuperar paciente en curso» con Recuperar / Descartar; aviso del navegador al salir con paciente sin nota SOAP. El borrador se borra al generar la SOAP o con «Nuevo paciente» y sobrevive a la recarga por versión nueva.
- **Zonas:** CSS, `#borrador`, `bor*`, `renderRight` (envoltura), `beforeunload`.
- **Verificación:** `v8.spec.js` (recargar → recuperar idéntico; descartar; SOAP borra). **Resultado:** OK.

### Ajustes pedidos por Melvyn el 27/11/2026 (después de abrir el PR)

#### V4b · «Sin signos vitales»: SOAP directa y caso cerrado sin diagnóstico — `51d1167`
- **Qué cambió:** con «Sin signos vitales» ya no se exige ningún otro dato (antes pedía la especie). Se genera la nota SOAP y el caso queda **cerrado** con «Sin diagnóstico definitivo» y la nota «Cierre automático: paciente sin signos vitales al ingreso (RCP)».
- **Cómo:** el cierre va en la cola local inmediatamente después del caso; la cola ahora envía casos (`registrar_caso`) y cierres (`guardar_cierre`), en orden. Sin red, ambos se envían al reconectar. No requiere cambios en el servidor (la migración 08 ya acepta `sinDx` y especie vacía).
- **Zonas:** `faltantes()`, `regTrasSOAP`, `regCierreRCP` (nueva), `colaEnviar_`, `netPintar`, `colaTiene`.
- **Verificación:** `v8.spec.js` (sin especie: SOAP, caso con `rcp: true` y cierre `sinDx` en la cola) y `v8_medicos.spec.js` contra el proyecto de prueba (el servidor guarda el cierre con `sin_dx = true`, sin diagnóstico y `rcp = true`). **Resultado:** OK.

#### Hipotermia graduada con la escala de hipotermia secundaria — `2f4dfdc`
- **Motivo:** un gato con 34.6 °C salía como «hipotermia leve». El motor usaba la escala de hipotermia **primaria** por exposición (leve 32–37, moderada 28–32, severa < 28 °C; Wong 1983, de medicina humana).
- **Literatura:** en el paciente enfermo o traumatizado (hipotermia **secundaria**, la habitual en urgencias) los efectos adversos aparecen a temperaturas más altas; por eso Oncken, Kirby y Rudloff (Compend Contin Educ Pract Vet 2001;23:506–521) propusieron leve 36.7–37.7, moderada 35.5–36.7, severa 33–35.5 y crítica < 33 °C, escala aceptada en veterinaria y usada en la revisión de Brodeur et al. (J Vet Emerg Crit Care 2017) y en estudios felinos recientes (con cortes de ±0.1 °C).
- **Qué cambió:** leve 36.7–37.5 (amarillo), moderada 35.5–36.7 (amarillo), severa 33–35.5 (rojo), crítica < 33 °C (rojo). 34.6 °C = **hipotermia severa**. Se aplica a todos los pacientes: el motor no distingue la causa, y la escala secundaria es la más prudente.
- **Lo que no cambia:** el umbral de hipotermia (< 37.5 °C) y el puntaje de los diagnósticos; solo la etiqueta, el color y el texto de la SOAP. El top-5 de la regresión no puede cambiar por esto.
- **Zonas:** `tempCls()`, ayuda de «Temperatura».
- **Verificación:** prueba con 10 temperaturas en los límites de cada grado (`v8.spec.js`). **Resultado:** OK.

#### «Cerrado por tiempo»: casos con más de 30 h sin cierre del médico
- **Motivo:** muchos casos de más de 24 h nunca se cierran (el médico está de acuerdo con el presuntivo, lo olvidó o no quiso), y eso no deja ver los pendientes reales.
- **Qué cambió:** todo caso sin cierre con más de 30 h desde la nota SOAP pasa a **«Cerrado por tiempo»** y sale de «Pendientes». Es un estado calculado (`VENCE_H = 30`, `vencido()`, `estadoCaso()`): no se escribe nada en el servidor ni hace falta migración. Se separa de «Sin diagnóstico definitivo», que es una decisión del médico. El médico todavía puede registrar el diagnóstico definitivo; entonces pasa a «Cerrado».
- **Dónde se ve:** la lista del registro (filtros Pendientes · Cerrados · Cerrados por tiempo · Todos, y la etiqueta en cada fila), el aviso en la ficha, «Mis casos» (pendientes de las últimas 30 h, cerrados y cerrados por tiempo) y los indicadores de uso (porcentaje de cerrados por el médico y por tiempo).
- **Pendiente:** la exportación y el análisis lo incorporan en la segunda parte; estos casos no cuentan para el acierto.
- **Verificación:** `v8.spec.js` (límites 29.9 h y 30.1 h, filtros, conteos y «Mis casos»). **Resultado:** OK.

### Segunda parte: exportación y análisis (27/11/2026)

#### Excel (`regLibro`, `regStats`; lo usan «Exportar a Excel» y la exportación de las 10:00 y 16:00)
- **Hoja «Casos», columnas nuevas:** Médico, Estado del caso (Pendiente · Cerrado · Cerrado por tiempo), Cerrado por, Estado de conciencia, Crítico ER, Completó el examen después, RCP. «Estado hemodinámico» ya existía. Vacías en los casos anteriores a la v8.0.
- **Hoja «Matriz ML»:** columnas `conciencia`, `critico`, `rcp`, `medico`, `estado`.
- **Hoja «Indicadores»:** el acierto **excluye los casos sin signos vitales (RCP)**, que se reportan aparte (cuántos, cerrados, sin diagnóstico, con diagnóstico). Aparte también: pacientes «Crítico ER» (cuántos, cuántos completaron el examen después, acierto top-1 y top-3), acierto por estado de conciencia y por estado hemodinámico.
- **Hoja nueva «Por médico»:** casos generados, pendientes (< 30 h), cerrados, cerrados por tiempo, % cerrados, con diagnóstico definitivo, top-1 y top-3. Los casos anteriores a la v8.0 quedan como «Sin perfil».
- **Diccionario:** las columnas nuevas.

#### Migración 09 (`20261127000900_v8_lector_y_marcas.sql`)
- **Corrige un error de la 08:** la 08 volvía a limitar `admin_casos` a administradores y la cuenta lectora de la exportación automática dejaba de leer el registro. La 09 vuelve a `puede_leer()` y conserva el nombre del médico.
- **`critico` y `rcp` ya no se pierden:** un disparador conserva `true` aunque el médico complete el examen y vuelva a generar la nota; así se sabe cuántos críticos completaron el examen después. `conciencia` guarda el último valor.
- **Turnos del hospital:** `turno_de()` pasa a diurno (6:00 a. m.–6:00 p. m.) y nocturno (6:00 p. m.–6:00 a. m.); igual en el motor (`turnoSV`, tablero de uso), el tablero y el análisis diario. Con los datos del 27/11: 157 diurnos y 79 nocturnos.
- **Proyecto de prueba:** aplicadas la 06 (no estaba) y la 09. **Producción:** aplicar 08 y 09 juntas antes de fusionar.

#### Tablero y análisis diario
- `scripts/tablero/generar_tablero.py`: campos `medico`, `estado`, `cerrado_por_tiempo`, `conciencia`, `critico`, `critico_completo`, `rcp`; los casos RCP no son evaluables. «Cerrado» ahora usa la misma regla que el motor (antes contaba cualquier cierre, aunque no tuviera diagnóstico ni confirmación: con los datos del 27/11, 122 → 111 cerrados).
- `scripts/tablero/generar_tablero_html.py`: «Por dispositivo» → «Por médico»; «Abiertos más de 48 h» → «Cerrados por tiempo»; sección nueva «Grupos que se reportan aparte» (RCP, Crítico ER, conciencia, estado hemodinámico). El acierto no cambia con los datos actuales (67/104 top-1, 85/104 top-3).
- `scripts/retroalimentacion.mjs`: no analiza casos RCP.
- Instrucciones de la tarea «hvcp-analisis-diario-motor»: versión nueva en `docs/v8/analisis_diario_SKILL_v8.md` (estados, resumen por médico, RCP fuera del acierto, crítico, conciencia y estado hemodinámico). **Se activan cuando la Dirección General lo apruebe**, copiándolas con los dos scripts del tablero a la carpeta de la tarea.

#### Verificación
- `v8.spec.js`: prueba del Excel (columnas, RCP fuera del acierto, crítico, conciencia, estado hemodinámico, «Por médico» y Matriz ML). 24 pruebas sin red OK.
- `v8_medicos.spec.js` contra el proyecto de prueba: «Crítico ER» → alerta conserva `critico = true` y `admin_casos` entrega médico y conciencia. 3 pruebas OK.
- Exportación manual de prueba con los datos de producción (cuenta lectora, carpeta temporal): 237 casos, 112 cerrados, 113 cerrados por tiempo, 12 pendientes; columnas nuevas vacías (producción aún sin la 08). Muestra con columnas llenas en el proyecto de prueba (3 casos, anulados después).

### Regresión (`tests/regresion_v8.mjs`, resultado en `docs/v8/regresion_v8.json`)
- Identidad clínica: **600 de 600** combinaciones con top-5 y puntajes idénticos (v7.9.7 con el mismo estado hemodinámico que calcula la v8.0; conciencia = Deprimido).
- Simulación por perfiles (142 perfiles, uno por diagnóstico; 3000 casos por semilla), acierto top-1 v7.9.7 vs. v8.0: semilla 1 — 66,7 % vs. 66,7 %; semilla 2 — 66,8 % vs. 66,8 %. Sin errores de página en ninguna de las dos versiones. Ningún diagnóstico baja.
- La cifra absoluta no es comparable con el 85,6 % de referencia: esa simulación (3000 casos, 113 perfiles) no está disponible; esta se reconstruyó desde las reglas del motor.
- Consola sin errores en Chromium y WebKit, en escritorio, tablet y celular (`tests/v8_consola.spec.js`).
- Capturas en `docs/v8/capturas`.

### Campos nuevos del registro
`conciencia`, `hemo` (calculado), `hemoCriterios`, `medicoId`, `medico`, `rcp`, `critico`, `version` (8.0). En el servidor: `casos.conciencia`, `critico`, `rcp`, `hemo_criterios`, `medico_id`; `cierres.cerrado_por_medico`.

### Publicación (27/11/2026, autorizada por la Dirección General)
- **Producción (`bjvdjznnktgfweipeshn`):** migraciones **06, 08 y 09** aplicadas, en ese orden. La 06 (rol «lector») nunca se había aplicado en producción y la 09 la necesita; la exportación automática entra con la cuenta de administrador, que la 06 no cambia. Verificado: la exportación con el Excel nuevo leyó los 237 casos.
- **Compilación 2026-11-27b** (la 27a era la v7.9.7). PR n.º 1 fusionado en `main` (`42819de`); GitHub Pages publica la v8.0.
- **Análisis diario:** instrucciones y scripts del tablero nuevos activos en la tarea «hvcp-analisis-diario-motor» desde la corrida del 28/11 a las 10:10.
- `tests/flujo.spec.js` (pruebas de la v7) actualizado: perfil de médico simulado, peso, pulso, condición corporal y conciencia.

### Inicio con usuario y PIN — compilación 2026-11-27c (pedido por Melvyn el 27/11/2026)
- **Qué cambió:** la pantalla «¿Quién atiende?» ya no muestra la lista de nombres. Pide **usuario** (el nombre con que se creó el perfil) y **PIN**, y funciona en cualquier dispositivo: el PIN se verifica en el servidor y el dispositivo queda registrado para ese médico. El usuario no distingue mayúsculas, acentos ni espacios de más. «Crear mi perfil» sigue disponible para la primera vez.
- **Sin cambios en el servidor:** usa `listar_medicos` y `entrar_medico` de la 08 (mismo bloqueo de 60 s tras 5 PIN incorrectos).
- **Corrección:** lo escrito en la pantalla de perfil ya no se borra si la pantalla se vuelve a dibujar mientras carga.
- **Pruebas:** `v8_medicos.spec.js` (sin lista de nombres, usuario inexistente, usuario en mayúsculas y con espacios, bloqueo, otro dispositivo) y `flujo.spec.js` (el primer dispositivo crea el perfil y los demás entran con usuario y PIN). Captura: `docs/v8/capturas/v5-inicio-usuario-pin.png`.

### «Cerrar sesión» — compilación 2026-11-27d (pedido por Melvyn el 27/11/2026)
- **Qué cambió:** botón **«Cerrar sesión»** en la barra superior, visible con un médico activo. Pide confirmación, avisa al servidor (`salir_medico`: deja de aceptar casos a nombre de ese médico en el dispositivo), borra el perfil del dispositivo y vuelve a la pantalla de usuario y PIN. El botón con el nombre del médico sigue sirviendo para cambiar de médico; sin sesión dice «Iniciar sesión». El paciente en curso no se borra.
- **Verificación:** `v8.spec.js` (cancelar mantiene la sesión; confirmar la cierra, oculta «Mis casos» y «Cerrar sesión» y muestra el inicio). Capturas: `docs/v8/capturas/v5-cerrar-sesion-celular.png` y `-tablet.png`. 26 pruebas sin red OK.

### Límites conocidos
- Seguridad del PIN: 4 dígitos con bcrypt y bloqueo por intentos; protege contra errores y uso casual, no contra alguien con acceso a la cuenta del dispositivo.
- Borrador por dispositivo (localStorage): no pasa de un dispositivo a otro.

## v7.9.7 · 27/11/2026 10:45 · heridas por mordedura frente a politrauma (M14)

Origen: análisis del registro del 26/11 a las 15:43 (211 casos y 97 cierres), hecho en Claude Code. Aprobado por la Dirección General el 27/11. Casos de origen:
- MC-ZDEHF2: pelea = sí y paciente estable. Politrauma 40, heridas por mordedura 35 (3.er lugar).
- MC-AXY2FR: empate 45–45 sin la pregunta de pelea respondida.
De 5 cierres por heridas por mordedura, solo 2 quedaban en 1.er lugar.

- Heridas por mordedura: **+20** con «¿Pelea, mordedura o herida punzante en los últimos 3–10 días?» = Sí. Antes no usaba esa pregunta. Es el mismo peso que ya usa el absceso.
- Politrauma: **−10** con mecanismo «Mordedura / pelea» y **−10** con pelea = Sí, solo con estado hemodinámico estable. En shock no se penaliza: una mordedura puede causar lesiones internas graves.
- Es un bloque IIFE antes de `const ST`. `MOTOR_BUILD` pasa a `2026-11-27a`; `MOTOR_VER` no cambia.
- MC-AXY2FR no cambia: sin la pregunta respondida es una omisión de datos, no un ajuste.
- La numeración sigue después de M12 y M13, propuestas por el análisis del 26/11 a las 16:35 y pendientes de aprobación.

### Verificación
- Sintaxis: `node --check` del script, OK.
- 231 casos del registro (exportación del 27/11 a las 10:19):
  - cambian 5 en el top-5 y 4 en la lista de alta, todos con pelea o mordedura respondida;
  - 0 cambios en las alertas y sin errores de página;
  - MC-ZDEHF2: heridas por mordedura del 3.º al 1.er lugar (55 contra 30);
  - ningún caso cerrado empeora; MC-E3UBVH sigue 1.º.
- 1200 casos generados con `generarYAplicar` de `tests/equivalencia.spec.js`, 166 de ellos con pelea o mordedura:
  - 17 cambian en el top-5 y 12 en la lista de alta, todos con pelea o mordedura;
  - 0 cambios en los casos sin pelea y 0 en las alertas;
  - sin errores de página.

## v7.9.7 · 26/11/2026 11:00 · anaplasmosis y babesiosis equivalen a hemoparásitos en los indicadores (M11)

Origen: análisis del registro del 26/11 a las 10:35 (203 casos y 103 cierres). Aprobado por la Dirección General. Caso de origen: MC-7DLPEQ (anaplasmosis canina confirmada por 4Dx, contada como «fuera del catálogo»).

- `DX_EQUIV` agrega Anaplasmosis canina (PER-INF-HEM-004) y Babesiosis (GEN-HEM-020) → Hemoparásitos (PER-INF-HEM-003), en un bloque antes de `const ST`. Los códigos equivalentes cuentan como contemplados por el motor (`MOTOR_C`) y como acierto en los indicadores del registro.
- No cambia ningún diagnóstico ni puntaje. MC-7DLPEQ pasa de «fuera del catálogo» a 6.º lugar en los indicadores; con el 4Dx del cierre, Hemoparásitos queda 1.º.
- `MOTOR_BUILD` pasa a `2026-11-26a`; `MOTOR_VER` no cambia.

### Verificación
- Sintaxis: `node --check` del script, OK.
- 203 casos del registro: misma lista completa de diagnósticos con puntajes y misma lista de alta probabilidad; `regDatosCierre` sin diferencias. Solo cambia el indicador de MC-7DLPEQ.
- 1200 casos generados desde las reglas de cada diagnóstico: 0 diferencias en el top-5, la lista de alta y las alertas. Sin errores de página.

## v7.9.7 · 25/11/2026 11:40 · aviso de base de confirmación sin resultado (M10)

Origen: análisis del registro del 25/11 a las 10:43 (153 casos y 72 cierres). Aprobado por la Dirección General como aviso no bloqueante. Casos de origen: MC-4EAY72, MC-CUTRND, MC-CFCABE, MC-PY3M3H, MC-PS4XJ2 y MC-XVPFSA (base «imagen» sin ningún examen de imagen); MC-782BSM, MC-2TVB5F, MC-HJURA4, MC-DC4FQ4 y MC-PWTG2Z (base «laboratorio» sin valores ni pruebas).

- Evidencia: 9 de 23 cierres por imagen no tenían ningún examen de imagen registrado y 5 de 21 por laboratorio no tenían valores ni pruebas. M9 no lo detecta porque solo actúa cuando hay un examen marcado como anormal.
- Al guardar un cierre con base «Imagen diagnóstica» (en `conf` o `conf2`) sin ecografía, radiografía (tórax, abdomen, cabeza o cadera), T-FAST ni A-FAST, o con base «Prueba de laboratorio específica» sin ningún valor (lactato, glucosa, Hto, PT, BUN, creatinina, Na, K) ni prueba (SNAP parvo, 4Dx, FeLV/FIV, frotis, autoaglutinación, urianálisis), aparece el aviso «Falta el resultado que confirma el diagnóstico» con «Registrar el resultado» (lleva a los exámenes) o «Guardar sin el resultado».
- El texto de «Otros resultados» cuenta como resultado, para exámenes que no están en la lista. No aplica a cierres «Sin diagnóstico definitivo» ni a las demás bases.
- `MOTOR_BUILD` pasa a `2026-11-25a`; `MOTOR_VER` no cambia.

### Verificación
- Sintaxis: `node --check` del script, OK.
- 153 casos del registro: misma lista de alta probabilidad y mismo top-5 con puntajes; `regDatosCierre` sin diferencias.
- 1200 casos generados desde las reglas de cada diagnóstico: 0 diferencias en la lista de alta y el top-5.
- Interfaz: 11 combinaciones de base y resultados. Avisa solo cuando falta el resultado de la base marcada. «Guardar sin el resultado» guarda una vez. El mensaje de M9 (hallazgo principal) sigue apareciendo cuando corresponde. Sin errores de página.

## v7.9.7 · 24/11/2026 17:30 · compilación en el registro (M8) y hallazgo principal obligatorio (M9)

Origen: análisis del registro del 24/11 a las 16:45 (136 casos y 56 cierres). Aprobado por la Dirección General (M8 y M9). Casos de origen: MC-BANPER y MC-UTMWVG (registrados como 7.9.7 antes de cambios que conservaron ese número); MC-X2GR63, MC-A2DMYT y MC-NT9M5R (cierres posteriores a la publicación de las 12:03 sin hallazgo específico); MC-66VRWU, MC-8G2VKH, MC-QUN38H, MC-6D7SX3 y MC-QGHRT2 (hallazgo de la eco no ingresado).

### Compilación (M8)
- Constante `MOTOR_BUILD` (hoy `2026-11-24b`, fecha y letra). Se actualiza en cada publicación; `MOTOR_VER` no cambia.
- Cada caso guarda `v` como «7.9.7+2026-11-24b». Se usa ese campo porque `registrar_caso` guarda `sal` campo por campo y descartaría un campo nuevo dentro de `sal`; no requiere migración (`version_motor` admite 20 caracteres).
- Excel: «Versión motor» muestra solo 7.9.7 y la columna nueva «Compilación» muestra la etiqueta (vacía en casos anteriores). Explicadas en «Diccionario». Un caso nuevo con compilación vieja = tableta con caché.

### Hallazgo principal obligatorio (M9)
- Evidencia: 0 de 26 resultados anormales o positivos con hallazgo en todo el registro, 0 de 3 desde la publicación de M1.
- Con ecografía, radiografía de tórax o de abdomen, T-FAST o urianálisis «Anormal», o 4Dx «Positivo», el cierre no se guarda sin «Hallazgo principal»; el renglón se marca «(obligatorio)». Nueva opción «No determinado» (`<examen>_h:"nd"`), que no se envía al motor en `regDatosCierre`.

### Verificación
- Sintaxis: `node --check` del script, OK.
- 136 casos del registro: misma lista de alta probabilidad y mismo top-5 con puntajes; `regDatosCierre` sin diferencias.
- 1200 casos generados desde las reglas de cada diagnóstico: 0 diferencias en la lista de alta y el top-5.
- Cierre con eco anormal y 4Dx positivo sin hallazgo: bloqueado con mensaje; con hallazgo o «No determinado»: pasa.

## v7.9.7 · 24/11/2026 · indicadores: «¿Dónde quedó el diagnóstico del médico?»

- La tabla de acierto (top-1, top-3, SOAP y top-3 con los datos del cierre, con IC95 en cada celda) se reemplaza por una tabla de posiciones: en 1.er lugar, en 2.º o 3.er lugar, fuera de los 3 primeros y total, con casos y %, para todos los casos y para los de confirmación objetiva.
- Encima, una frase automática y una barra apilada (verde, azul claro y gris). Debajo, notas con la coincidencia de la SOAP, el rango probable (IC 95 %) y, cuando difiere, el top-3 con los datos del cierre.

## v7.9.7 · 24/11/2026 · urolitiasis vesical o sedimento urinario felino (M7)

Origen: caso MC-AMXZ4N (gata esterilizada con sedimento urinario). En gatos el motor solo tenía obstrucción uretral, cistitis idiopática e infección urinaria; el sedimento o los urolitos vesicales no tenían diagnóstico propio. Aprobado por la Dirección General con un solo caso.

- Diagnóstico nuevo, solo gatos: «Urolitiasis vesical o sedimento urinario felino (cristaluria)» (GEN-URI-335). Entra con esfuerzo para orinar o hematuria.
- Suma: cristales de estruvita u oxalato en el sedimento (+30), ecografía con sedimento o urolitos vesicales (+30), hembra (+10), obstrucción urinaria previa (+10), vejiga distendida (+5), sobrepeso (+5). Sin cristales: −10. Sin cristales ni hallazgo vesical en la ecografía: −20.
- Exámenes: examen general de orina y ecografía abdominal (inmediatos), urocultivo y radiografía. Tratamiento: analgesia, más agua y manejo ambiental, dieta de disolución (estruvita) o cistotomía, antibiótico solo con urocultivo positivo; si no puede orinar, tratar como obstrucción uretral.
- Resultados: MC-AMXZ4N (vejiga distendida) sigue con obstrucción uretral 1.ª y urolitiasis 3.ª; con estruvita o sedimento en la eco, urolitiasis pasa a 1.ª. En machos con vejiga distendida la obstrucción no cambia.
- Regresión: 127 casos del registro con la misma lista de alta probabilidad (1 caso cambia en el top-5); 1000 casos generados: 7 listas distintas, todas gatos con cristales o hallazgo vesical en la eco.

## v7.9.7 · 24/11/2026 · cierre con hallazgos específicos, cierre obligatorio, condición corporal y buscador

Origen: análisis del registro del 24/11 (127 casos, 57 cierres). Aprobado por la Dirección General (M1, M2, M3, M5 y M6). No cambia ningún diagnóstico ni puntaje: 127 casos del registro y 1000 casos generados desde las reglas de cada diagnóstico dan la misma lista de alta probabilidad y el mismo top-5.

### Cierre: hallazgo específico de los exámenes (M1)
- Evidencia: 8 de 10 cierres con imagen «anormal» sin el hallazgo, 16 de 18 resultados de 4Dx y los 4 cierres con laboratorio sin esos datos en el caso. En los 3 casos en que el motor puso primero la pancreatitis (piometra, colangitis y barro biliar confirmados por eco), con el hallazgo de la eco el diagnóstico real sube al 1.er o 2.º lugar.
- Al marcar «Anormal» en ecografía abdominal, radiografía de tórax o de abdomen, T-FAST o urianálisis, o «Positivo» en 4Dx, aparece «Hallazgo principal» con las opciones de la pregunta equivalente del motor (`eco`, `tfast`, `snap4`, `crist`).
- Se guarda aparte en `tests` como `<examen>_h` (p. ej., `eco:"anormal"`, `eco_h:"utero"`); el valor general no cambia, así que la base de datos, `importar_registro.mjs` y la retroalimentación siguen funcionando igual. El Excel agrega la columna «Hallazgos específicos».
- Indicadores: fila «Top-3 con los datos del cierre». Los casos cuyo cierre trae resultados no ingresados (4Dx, parvovirus, ecografía, T-FAST o Rx, autoaglutinación, cristales, creatinina, hematocrito, glucosa y Na/K) se reproducen en el motor actual con esas respuestas; los demás conservan su posición original.

### Cierre obligatorio y sugerencia de código (M2)
- No se guarda un cierre sin diagnóstico (ni «Sin diagnóstico definitivo») y sin ningún resultado (había 8 de 57). Con resultados pero sin diagnóstico, se pide confirmar y el caso sigue pendiente.
- «No está en VetCIE-1»: antes de aceptar un diagnóstico escrito a mano se sugieren las coincidencias de VetCIE-1 (p. ej., «dirofilaria» → Dirofilariasis GEN-PAR-190).

### Aviso de condición corporal (M3)
- Con los datos obligatorios completos y sin condición corporal, un aviso (no bloqueante) antes de la nota SOAP: «Registrar la condición corporal» o «Generar sin la condición corporal». Faltó en 6 de 15 casos nuevos.

### Equivalencia de códigos en los indicadores (M5)
- «Fractura de cadera» (GEN-ORT-043) cuenta como «Fractura o luxación» (GEN-TRA-480) (caso MC-STJQB4). Los códigos equivalentes ya no aparecen como «fuera del motor» (también la bronconeumonía, GEN-RES-025).

### Sinónimos en el buscador VetCIE-1 del cierre (M6)
- «colecistitis» y «mucocele» encuentran Barro biliar (GEN-HEP-023); «sedimento urinario», «cristaluria» y «arenilla» encuentran Urolitiasis vesical (GEN-URI-335) y FLUTD (FEL-URI-MET-035). Solo amplían la búsqueda: el catálogo y los códigos no cambian (caso MC-AMXZ4N).

## v7.9.7 · 19/11/2026 · actualización de la lógica clínica

Origen: `HVCP_ER_Motor_Clinico_v7_9_6.html` actualizado por el hospital (19/11/2026). Se integró sobre el motor con registro en línea. Pruebas: 240 casos idénticos al HTML entregado (diagnósticos, puntajes, alertas, paneles y nota SOAP).

### Estado hemodinámico efectivo
- El motor compara el estado hemodinámico marcado con las constantes: FC, mucosas, TLLC, pulso y PAS.
- Si se marcó shock y las constantes son normales, analiza al paciente como **estable**. Si se marcó estable o no se marcó, pero hay al menos dos signos de shock, lo analiza como **compensado** o **descompensado**.
- Una alerta avisa del ajuste. La nota SOAP indica el estado marcado y con qué estado se analizó.
- Afecta los diagnósticos, la fluidoterapia (bolos), las contraindicaciones de los AINE y la detección de bradicardia.

### Oliguria: obstructiva o renal
- Pregunta nueva: «¿Intenta orinar y no puede, o casi no produce orina?».
- Con esfuerzo sin resultado, suma a urolitiasis, obstrucción uretral, HPB, prostatitis y retención.
- Con oliguria sin esfuerzo, suma a IRA, ERC y leptospirosis, y resta a las causas obstructivas.
- Oliguria con esfuerzo o vejiga grande se registra también como estranguria.
- La pregunta de próstata también aparece con oliguria y tiene un texto de ayuda nuevo.

### Nota SOAP
- Ya no muestra el código VetCIE-1 junto a cada diagnóstico presuntivo ni el código de laboratorio junto a cada examen.

### Cuadros respiratorios (caso MC-BANPER)
- Antecedentes nuevos: «Enfermedad respiratoria previa o tos crónica» y «Colapso traqueal o bronquitis crónica conocidos».
- Neumonía: suma con antecedente respiratorio (+15) y con leucocitosis (+20). La pregunta de leucocitos aparece también con disnea o respiración rápida.
- Edema cardiogénico (ICC): resta 15 sin cardiopatía ni soplo conocidos.
- Taponamiento: resta 25 con crepitaciones o sibilancias. Shock hipovolémico: resta 15 con hallazgos pulmonares.
- «¿Cómo se alimenta?» solo aparece en menores de 6 meses.
- Registro: «Bronconeumonía» (GEN-RES-025) cuenta como «Neumonía bacteriana / por aspiración» (GEN-RES-166) en los aciertos.

### Guía rápida de auscultación pulmonar
- Recuadro desplegable justo debajo de «Auscultación pulmonar»: qué opción marcar según el tipo de estertor y a qué orienta, más la localización. La pregunta «¿Auscultación torácica?» tiene la misma ayuda resumida.

### Cierre de casos: dos bases de confirmación, más radiografías y diagnóstico del médico en la lista
- «Base de la confirmación» admite hasta 2 opciones (se guardan en `conf` y `conf2`); la confirmación cuenta como objetiva si cualquiera de las dos lo es. El Excel exportado muestra ambas («Prueba de laboratorio específica + Imagen diagnóstica»).
- Exámenes del cierre: se agregan radiografía de abdomen (`rxa`), de cabeza (`rxcab`) y de cadera (`rxcad`), además de la de tórax.
- En la lista del registro, los casos cerrados muestran el diagnóstico definitivo del médico (o «Sin diagnóstico definitivo»); los pendientes siguen mostrando el presuntivo del motor.

### Aliento urémico, deshidratación obligatoria y ajustes por el registro del 23/11
- Signo nuevo «Aliento urémico (olor a orina o amoníaco)»; junto con las úlceras orales aparece en los motivos de decaimiento, vómito o diarrea, metabólico y urinario. Suma a ERC agudizada, IRA y estomatitis urémica, y genera la alerta «Aliento urémico: medir creatinina» si no hay creatinina ingresada.
- Signo nuevo «Inflamación o aumento de volumen (cara, miembros o cuerpo)» en trauma, dolor y piel; suma a politrauma, fractura, mordedura y absceso.
- Pancreatitis baja 25 puntos si la ecografía muestra otra causa (vesícula, útero, cuerpo extraño o vejiga).
- El aviso de FC y FR iguales (o intercambiadas) también aparece debajo de las constantes.
- El % de deshidratación pasa a ser dato obligatorio («< 5%» cuenta como respondido).
- Fecha y hora debajo del título de la página principal.
- Mensaje «Información guardada» al guardar el cierre del caso.

### Nota SOAP según la práctica del hospital, ascitis y lipidosis
- SOAP: «A — Análisis» lleva la interpretación de los exámenes ingresados, el diagnóstico presuntivo y los exámenes por realizar; «P — Plan» lleva fluidoterapia, tratamiento y líneas para completar procedimientos realizados, hospitalización o alta y lo explicado al propietario.
- El buscador del diagnóstico definitivo también busca en los sinónimos (p. ej., «esteatosis hepática» o «hígado graso» encuentran Lipidosis hepática felina).
- Signo nuevo «Ascitis o líquido libre abdominal» (motivos de dolor o distensión abdominal y de decaimiento); suma a PIF efusiva, uroabdomen, hemoabdomen, peritonitis y hepatopatía.
- Antecedente nuevo «Tratamiento prolongado reciente (antibióticos u otros)».
- Lipidosis hepática felina: más peso a la anorexia prolongada, la obesidad y el tratamiento prolongado reciente. Addison baja más en gatos.

### Ajustes por el registro del 21/11
- Registro: los filtros muestran la cantidad en «Pendientes», «Cerrados» y «Todos».
- Bradicardia felina por debajo de 120 lpm (160 en shock); antes 140.
- Avisos «¿Intercambió FC y FR?» (FC < 40 con FR > 60) y «FC y FR iguales».
- La retención urinaria neurogénica exige un signo urinario (esfuerzo sin resultado, poca orina, goteo o vejiga distendida); con paresia sola sube la IVDD.
- Pregunta nueva «¿Desde cuándo tose?» y diagnóstico bronquitis crónica canina (GEN-RES-384).
- Opción de ecografía «Vesícula con barro, mucocele o pared engrosada» y diagnóstico barro biliar, mucocele o colecistitis (GEN-HEP-023).

### Reevaluaciones, aviso de FR y motivo ocular
- Casilla «Reevaluación de un paciente ya registrado» (con el código anterior opcional): genera la nota SOAP pero no crea un caso nuevo, para no duplicar pacientes en el registro.
- Aviso «Verifique la FR» cuando la FR pasa de 100 rpm y no hay FC registrada.
- Con el motivo «Problema en los ojos», los diagnósticos oculares suman 20 puntos.
- scripts/Registro_MC_a_Drive.gs: Google Apps Script que copia cada hora el registro en línea a una hoja de Google y a un .xlsx en Drive.

### Descarga vulvar, muerte y maceración fetal, muela carnicera y SOAP sin caracteres especiales
- La nota SOAP ya no incluye «/», «&» ni comillas: las fechas usan guiones, las fracciones «de», las unidades «por» (mg por kg) y las alternativas «o».
- Preguntas nuevas en hembras: tipo de descarga vulvar, gestación o parto reciente y días desde la monta; opción nueva en ecografía «Fetos sin latido o gas en útero o fetos».
- Diagnósticos nuevos: muerte fetal (GEN-REP-505) y maceración fetal (GEN-REP-506), códigos nuevos en el clasificador, y metritis posparto (GEN-REP-343). Piometra y distocia usan el tipo de descarga.
- Signo nuevo «Fístula o herida que drena debajo del ojo (maxilar)» y diagnóstico absceso del cuarto premolar superior, muela carnicera (GEN-DEN-507, código nuevo).

### Aviso visible de datos obligatorios
- Auscultación cardíaca y pulmonar pasan a ser obligatorias (no se exigen en paro).
- Al elegir el motivo de consulta con datos obligatorios pendientes se abre un cuadro con la lista de lo que falta: «Completar datos» lleva al primer campo pendiente; «Elegir motivo de todos modos» permite continuar en una urgencia.
- Si se intenta generar la nota SOAP sin esos datos aparece el cuadro «No se generó la nota SOAP» con la lista de faltantes; la nota no se genera ni se registra el caso.

### Motivo «Dolor», «Piel y herida» y coherencia con el motivo
- Motivo nuevo «Dolor (miembro, columna o abdomen)» con el grupo de signos «Dolor y aparato locomotor»: cojera o dolor en un miembro, no apoya un miembro, articulación inflamada o caliente, se queja o agrede al tocarlo, además de dolor de columna, abdominal, paresia y parálisis aguda de posteriores.
- Preguntas nuevas: dónde está el dolor y cómo comenzó.
- Diagnósticos nuevos: ruptura de ligamento cruzado craneal (GEN-MUS-504, código nuevo en el clasificador), artrosis (GEN-MUS-016), osteosarcoma (GEN-NEO-378), poliartritis (GEN-MUS-252) y artritis séptica (GEN-MUS-330). Fractura, IVDD y tromboembolismo felino usan las preguntas nuevas.
- «Herida, piel o dolor» pasa a llamarse «Piel y herida» y ya no incluye los signos de dolor.
- La condición corporal 2/5 ya no se registra sola como «Pérdida de peso» (solo la 1/5); la pérdida de peso referida la marca el médico.
- Coherencia con el motivo: un diagnóstico de otro sistema que solo se apoya en signos generales (fiebre, pérdida de peso, letargo, anorexia, linfonodos, hipotermia, respiración rápida) baja al 60 % de su puntaje. No aplica a sepsis, shock, anafilaxia, golpe de calor, politrauma ni a diagnósticos cardiovasculares con el paciente en shock.

### Piel, trauma y signos desplegables
- El motivo «Trauma, herida o dolor» se separa en «Trauma (atropello, caída, golpe o pelea)» y «Herida, piel o dolor».
- Grupo nuevo de signos «Piel y tejido subcutáneo»: bulto bajo la piel, secreción purulenta o fístula, larvas en una herida, prurito, erupción, alopecia y arrastre o lamido anal; «Herida o mordedura» pasa a este grupo.
- Preguntas nuevas: cómo es el aumento de volumen, pelea o mordedura reciente y dónde están las lesiones de piel.
- Diagnósticos nuevos (códigos del clasificador): absceso subcutáneo o por mordedura (GEN-TRA-436), absceso o saculitis de sacos anales (GEN-DER-176), dermatitis alérgica por pulgas (GEN-DER-440), sarna sarcóptica (GEN-DER-058), pioderma (GEN-DER-155), dermatitis alérgica (GEN-DER-034), dermatofitosis (GEN-DER-327) y miasis cutánea (GEN-DER-348). Edema súbito en cara suma a anafilaxia.
- «Otros signos por sistema» y cada grupo se despliegan con una flecha azul y el texto «Ver signos / Ocultar».

### Datos obligatorios y botón de información
- Obligatorios (asterisco rojo): especie, edad, sexo, vacunación, FC, FR, temperatura, color de mucosas y TLLC. Sin ellos no se genera la nota SOAP ni se registra el caso; el motor los marca en rojo y los lista en «Alertas de triaje». En paro (RCP) no se exigen las constantes.
- Valores imposibles (FC fuera de 20–350 lpm, FR fuera de 4–150 rpm, temperatura fuera de 30–44 °C): alerta roja; el valor no se usa en el análisis ni permite generar la SOAP.
- Ícono «i» junto a cada campo del paciente y del examen físico: abre un cuadro breve con el significado y los valores de referencia.

### Registro en línea
- Columna nueva `hemo_efectivo` (migración `20261119000500_hemo_efectivo.sql`). Guarda el estado con el que el motor analizó al paciente. `hemo` sigue siendo el que marcó el médico.
- En el panel del administrador, la ficha muestra «Analizado como …» cuando los dos estados difieren. El Excel tiene la columna «Estado hemodinámico analizado».
- Los casos registrados antes de aplicar la migración no tienen este dato.
