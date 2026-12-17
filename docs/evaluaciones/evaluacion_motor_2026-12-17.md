# Evaluación integral del motor — 17 de diciembre de 2026

Motor evaluado: v8.0, build **2026-12-17b** (incluye M52 y M53). Esta evaluación **no modifica `index.html`**: las propuestas se aplicarán solo con autorización de la Dirección General.

## 1. Fuentes y pruebas

| Prueba | Qué mide | Resultado |
|---|---|---|
| Registro en línea (548 casos; 311 con perfil v8.0) | Uso real: datos llenados, preguntas respondidas | §3 |
| Casos evaluables (336 con diagnóstico de cierre) | Asertividad en tiempo cero (antes del cierre) | **Top‑1 210/336 (62,5 %) · Top‑3 264/336 (78,6 %)** |
| `tests/escenarios_dx.mjs` (3000 perfiles, 161 dx) | Cada diagnóstico en su presentación típica | Típico 94,9 % / 99,8 %; sin preguntas 64,3 % / 85,7 % |
| `tests/simulacion_motor.mjs` (3000 casos) | Casos sintéticos variados | Top‑1 75,0 %, top‑3 91,4 %; 0 errores |
| `tests/casos_reales.mjs` (34 casos publicados) | Casos de literatura | Top‑1 20/34, top‑3 23/34 |
| `tests/auditoria_catalogo.mjs` | Coherencia del catálogo | 0 errores, 0 avisos (161 dx, 108 signos, 94 preguntas, 19 motivos) |
| Revisión de textos | Ayudas y signos mostrados a la especie o sexo equivocado | §4 |
| Pruebas de interfaz (Playwright) | Flujo del médico | 54 aprobadas, 8 omitidas (webkit no disponible aquí) |

Corrección a la auditoría: `tests/auditoria_catalogo.mjs` marcaba un error falso desde M52 («regla sobre dolorx»), porque su examen de prueba no llenaba la escala de dolor. Se agregó `dolor: "2"` al examen de prueba; el motor no cambia.

## 2. Asertividad por grupo (336 casos evaluables, build 2026-12-17b)

| Motivo | n | Top‑1 | Top‑3 |
|---|---|---|---|
| Vómito o diarrea | 72 | 53 % | 76 % |
| Decaimiento | 50 | 64 % | 80 % |
| Respiratorio | 35 | 57 % | 77 % |
| Trauma | 32 | 66 % | 81 % |
| Urinario/reproductivo | 30 | 70 % | 80 % |
| Neurológico | 21 | 71 % | 81 % |
| Dolor | 15 | 53 % | 67 % |
| Parto/mama | 15 | 80 % | 87 % |
| Piel y herida | 14 | 43 % | 64 % |
| Abdomen | 13 | 77 % | 85 % |

- Perro 63 % / 79 %; gato 62 % / 77 %.
- Número de signos marcados: con 1 signo, 62 % / 75 %; con 3, 63 % / 85 %. El top‑3 mejora con 2–4 signos.
- Casos marcados «Datos insuficientes»: 31 % de top‑1 contra 60 % en el resto.
- Diagnósticos de cierre que más se pierden: hemoparásitos (11 casos fuera del 1.er lugar), fractura (4 fuera del top‑3), ITU (3), retrovirosis (3), ERC (5 fuera del 1.er lugar), piometra (3 en 2.º–3.er lugar).
- Diagnósticos que más veces quedan 1.º sin ser el cierre: gastroenteritis aguda (7), panleucopenia (6), parvovirosis (6), hemoparásitos (6), pancreatitis (6).

### Lectura

1. **Hemoparásitos.** En 10 de los 11 casos el cierre se confirmó por laboratorio (4Dx, frotis, plaquetas) que **no estaba registrado en el caso**. El motor lo deja 2.º o 3.º con solo «garrapatas». No es un defecto de reglas: los resultados de laboratorio llegan después y no se agregan al caso.
2. **Parvo/panleucopenia primero en cachorros sin vacuna con cuadro digestivo.** Es una prioridad defendible (descartar virus primero). Pero la prueba rápida de parvovirus (`virq`) se responde en solo el 11 % de los casos en que aparece.
3. **Piometra.** En 3 hembras enteras con vómito y dolor abdominal, la pregunta «¿Celo en los últimos 2 meses?» quedó escondida en «Más preguntas». Con celo = sí, los 3 casos quedan 1.º (MC‑8V5B33, MC‑66VRWU, MC‑3ALYUJ). En el registro, de 96 hembras enteras con signos compatibles, solo 42 tienen la pregunta respondida (44 %).
4. **Fractura.** El diagnóstico solo tiene «cojera» (25) y «trauma» (10). No existe ningún dato que la confirme en la consulta (deformidad, crepitación, inestabilidad). Casos: MC‑RLMR43, MC‑7AKYEE, MC‑STJQB4, MC‑PS4XJ2.
5. **«Dolor agudo no controlado» con escala de dolor 0.** Aparece 1.º en MC‑NHM5TS (cierre: hemoparásitos). Se midió una penalización de −20 con escala 0: +1 caso en el 1.er lugar, 0 pérdidas, pero MC‑E36RTU sale del top‑3; ese caso se **cerró** como dolor agudo con escala 0. El efecto es mínimo y el registro de la escala es inconsistente. **No se recomienda** cambiar la regla; se recomienda reforzar el uso de la escala.

## 3. Practicidad: cómo llenan los médicos (311 casos v8.0)

| Indicador | Valor |
|---|---|
| Tiempo por caso (mediana) | 6 min |
| Preguntas visibles por caso (mediana) | 20 |
| Preguntas respondidas por caso (mediana) | 4 |
| Casos con 0 preguntas respondidas | 40 (13 %) |
| Casos con 1 solo signo | 105 (34 %) |
| Estado de conciencia registrado | 100 % |
| Examen físico básico (FC, FR, T, mucosas, TLLC) | 97 % |
| Escala de dolor | 60 % |
| Datos insuficientes | 20 (6 %) |

### Respuesta a las preguntas cuando están visibles

- Clínicas, con respuesta alta: expulsión 79 %, garrapatas 72 %, palpación abdominal 71 %, mecanismo del trauma 68 %.
- Clínicas, con respuesta baja: tóxico sospechado 10 %, frecuencia del vómito 24 %, agua estancada 26 %.
- Laboratorio, entre 4 % y 28 % (esperable: muchos resultados llegan después).

### Hallazgos de practicidad

- **P1. Preguntas clave mal priorizadas.** El motor muestra 5 preguntas «clave» y esconde el resto (24–25) en «Más preguntas». En hembras enteras, el celo, que decide piometra, queda escondido.
- **P2. «¿Días desde la monta?» fuera de contexto.** Se muestra a toda hembra con dolor abdominal, aunque no esté gestante: 25 casos del registro sin signo de parto ni descarga la tuvieron visible.
- **P3. El registro sobrestima las preguntas pendientes.** El campo «Preguntas sin responder» del registro y del Excel cuenta como pendientes las que ya se respondieron con el examen físico (temperatura, perfusión, auscultación, vejiga, glucemia). En la pantalla del médico no aparecen, porque se marcan como «Ya respondidas en el paso 1». Ejemplos: «temperatura» figura como pendiente en 243 casos con la temperatura medida y «perfusión» en 333. En v8.0, la mediana de pendientes pasa de 12 a 9 al descontarlas. Esto distorsiona los análisis del registro.
- **P4. Laboratorio que no vuelve al caso.** Hemoparásitos y otros diagnósticos se confirman por laboratorio que no queda en el caso. Ya existe «Reevaluación del mismo paciente»; falta recordarlo cuando el diagnóstico principal depende de una prueba pendiente.

## 4. Textos por especie y sexo

Ayudas que la especie equivocada ve (el motor ya tiene la variante para gato `hf`; falta usarla):

| Pregunta | Lo ve | Texto actual |
|---|---|---|
| `defq` | Perro | «En gato macho, el esfuerzo en el arenero suele ser urinario…» |
| `vejiga` | Perro | «Vejiga grande y firme en gato macho con estranguria…» |
| `objeto` | Perro | «Gato con vómito: revisar debajo de la lengua…» |
| `apet` | Perro | «…hipertiroidismo felino o diabetes mellitus» |
| `pelea` | Perro | «…frecuentes en gatos machos enteros…» |
| `hto` | Gato | «…diarrea hemorrágica en perro pequeño: SHGA» |
| `tosdur` | Gato | «Tos de más de 2 meses en un perro adulto…» |

`razamg`, `patron` y `alim` mencionan ambas especies y son correctas.

Signo sin filtro de sexo: **«Se lame la vulva o vulva irritada»** (`lamv`) se ofrece también a machos en los motivos urinario y parto. En el registro, ningún macho lo tiene marcado.

Hay 22 preguntas sin texto de ayuda. Las de más uso son: mecanismo del trauma, tóxico sospechado, celo, gestación, evento previo a la disnea, tipo de vómito y desparasitación.

## 5. Escenarios típicos (prueba sintética)

17 diagnósticos no quedan 1.º en su presentación típica. Casi todos pierden contra su «gemelo» clínico:

- esofagitis → megaesófago;
- alergia → Malassezia;
- urolitiasis felina → obstrucción uretral;
- HPB → urolitiasis;
- torsión esplénica → neoplasia esplénica;
- xilitol → hipoglucemia;
- vaginitis → piometra.
- En cachorros: gastroenteritis bacteriana, coccidiosis, Helicobacter, EII y giardiasis pierden contra parvovirosis.

En todos, el top‑3 es 100 % (salvo Helicobacter y HPB, 75 %). Solo la gastroenteritis bacteriana tiene casos reales perdidos (2). Prioridad baja: se revisarán cuando el registro muestre casos.

## 6. Propuestas priorizadas (requieren autorización)

### Prioridad 1 — practicidad, sin cambio de puntajes

| # | Propuesta | Efecto esperado | Riesgo |
|---|---|---|---|
| **M54‑A** | Celo como pregunta clave en hembra entera (no cachorra) con vómito, dolor abdominal, anorexia, letargo, PU/PD, descarga o fiebre | 3 piometras del registro pasan a 1.º si se responde «sí»; la pregunta deja de quedar escondida | Ninguno en puntajes |
| **M54‑B** | «¿Días desde la monta?» solo con gestación confirmada o probable, o con signo de parto o descarga | Menos preguntas irrelevantes (25 casos) | Ninguno en puntajes |
| **M54‑C** | Ayudas por especie: versión para gato en `hf` y versión para perro en `h`, en las 7 preguntas de §4. Filtro de sexo para «Se lame la vulva» (solo hembras) | El médico solo lee lo que aplica a su paciente | Ninguno |
| **M54‑D** | Registro: «Preguntas sin responder» sin contar las ya respondidas por el examen físico o los antecedentes | Indicadores del registro, el tablero y los análisis correctos | Ninguno en el diagnóstico |

### Prioridad 2 — dato nuevo (a diseñar y medir, como M53)

| # | Propuesta | Evidencia |
|---|---|---|
| **M55** | Fractura: pregunta «¿Hallazgo en el miembro?» (deformidad o angulación, crepitación, inestabilidad, no apoya, dolor sin deformidad). Opciones fuertes +40 a fractura y −20 a artrosis y ligamento cruzado | 4 fracturas fuera del top‑3; hoy ningún dato la distingue |
| **M56** | Prueba rápida de parvovirus como pregunta clave en cachorro sin vacuna con vómito o diarrea, y 4Dx o frotis como pregunta clave cuando hay hemoparásitos en el top‑3 con garrapatas | Parvo/panleuco 1.º sin ser el cierre en 12 casos; hemoparásitos confirmados por laboratorio ausente en 10 casos |

### Prioridad 3 — capacitación (sin cambio del motor)

- Marcar todos los signos presentes, no solo el principal: 34 % de los casos tiene 1 signo.
- Llenar la escala de dolor (60 % hoy). Usar 0 solo si no hay dolor: un caso se cerró como «dolor agudo» con escala 0.
- Cuando llega el laboratorio, usar «Reevaluación» del caso para agregarlo.

### No recomendado por ahora

- Penalizar «dolor agudo no controlado» con escala 0: efecto neto nulo en el top‑3 (§2, punto 5).
- Ajustar los 17 «gemelos» del escenario típico sin casos reales que lo respalden.
