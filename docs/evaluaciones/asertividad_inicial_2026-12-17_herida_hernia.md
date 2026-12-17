# Diseño y medición: «Herida no por mordedura» (E1) y «Aumento de volumen perineal» (C1)

**Fecha:** 17/12/2026. Es un complemento de `asertividad_inicial_2026-12-16.md`.
- **Motor base:** v8.0, compilación 2026-12-16b (M52).
- **Registro:** exportación del 16/12, 548 casos.
- **Tipo de tarea:** diseño y medición. **No se modificó `index.html`.** Los diseños se probaron como parche en memoria y quedan pendientes de autorización de la Dirección General.

## 1. Qué mostró la revisión de los casos

### Herida no por mordedura (3 casos)

| Caso | Cierre (texto libre, sin código) | Datos de tiempo cero | 1.º del motor | Qué faltaba |
|---|---|---|---|---|
| MC-7HTDG2 | Herida por cortopunzante | gato · signo «Herida o mordedura» · pelea = sí · mecanismo = «Otro» | mordedura 60 | No hay diagnóstico ni opción de mecanismo para el corte con objeto |
| MC-P6D52G | Herida infectada | gata · herida · antecedente de cirugía · anemia · mecanismo = «Otro» | shock 50 | Origen de la herida no registrado |
| MC-T58ZBG | Herida posquirúrgica inflamada | perro · herida · mecanismo = «Otro» | mordedura 35 | El motor **ya tiene** «Infección del sitio quirúrgico» (GEN-CIR-508), pero solo entra con los signos de herida quirúrgica, que no se marcaron |

- **No se puede reusar «Herida penetrante».** En el registro hay 3 mordeduras confirmadas que se respondieron con «Herida penetrante» u «Otro» (MC-RUTD4X, MC-R9S6JG, MC-ZDEHF2). Un diagnóstico nuevo que puntúe esas respuestas les quitaría el 1.er lugar. Por eso el diseño usa **opciones nuevas** y no las existentes.
- **No hay código de cierre.** El catálogo solo tiene «Heridas por mordedura» (GEN-TRA-479), «Absceso» (GEN-TRA-436) y las complicaciones quirúrgicas (GEN-CIR-508 a 514). Los tres cierres se escribieron como texto libre y hoy no se pueden contar como acierto.

### Hernia perineal (4 casos en el registro)

**Corrección a la evaluación del 16/12:** el dato **sí existía**. La pregunta «¿Cómo es el problema para defecar?» tiene la opción «Aumento de volumen a un lado del ano», que suma +40 a hernia perineal.

| Caso | Fecha | Respuesta | Resultado |
|---|---|---|---|
| MC-LSAGX5 | 28/11 | aumento de volumen | acierto |
| MC-WY396V | 11/12 | aumento de volumen | acierto |
| MC-H3MAUW | 03/12 | heces duras | 2.º. La pregunta aún era de una sola respuesta; M40 la hizo múltiple ese mismo día |
| MC-YJD5ZX | 04/12 | heces duras | 3.º. Ya podía marcar las dos, pero no marcó el aumento de volumen |

- Con las dos respuestas marcadas, el motor actual ya pone la hernia 1.ª en los dos errores: MC-YJD5ZX con 110 frente a 95 de prostatitis, y MC-H3MAUW con 105 frente a 65.
- Por eso, en el Excel del 16/12 estos dos casos pasan de «C · no existía» a «C · existía sin responder».
- El problema es de **visibilidad**: el aumento de volumen está escondido como respuesta dentro de la pregunta de defecación, que solo aparece si se marca «No defeca o tenesmo». No está en la lista de signos.

## 2. Diseño propuesto

### E1 · Herida por corte, laceración o punción (no por mordedura)

1. **«¿Mecanismo del trauma?» (`traumt`)**: dos opciones nuevas, antes de «Otro»:
   - `corte`: «Corte, laceración o punción con un objeto (vidrio, lámina, alambre, clavo)».
   - `qx`: «Herida de una cirugía reciente».
2. **Diagnóstico nuevo `herida_lac`**, «Herida por corte, laceración o punción (no por mordedura)»:
   - Código nuevo de cierre propuesto: **GEN-TRA-524**, el siguiente libre, también en el catálogo de cierre. Sistema Trauma; perro y gato.
   - Signo llave: «Herida o mordedura».
   - Pesos de los signos: herida 35, inflamación 5, pus 5, fiebre 5.
   - Mecanismo «corte» +40.
   - Mecanismo «mordedura» o «cirugía»: −40. Animal venenoso: −25.
   - **Requisito:** mecanismo = corte. Sin él, −40 («Sin corte, laceración o punción con un objeto: pensar en mordedura»). Así no compite con mordedura cuando no se responde o se responde «Herida penetrante» u «Otro».
   - Conducta: analgesia; lavado y desbridamiento; cierre primario si la herida es limpia y tiene menos de 6–8 h; manejo abierto si está contaminada; antibiótico solo si está contaminada o infectada.
   - Referencia: Pavletic M.M., *Atlas of Small Animal Wound Management and Reconstructive Surgery*, 4.ª ed., 2018.
3. **Mordedura**: mecanismo «corte» −30; mecanismo «cirugía» −40.
4. **Infección del sitio quirúrgico (`isq`)**:
   - entra también con el signo «Herida o mordedura»;
   - mecanismo «cirugía» +40;
   - requisito: cirugía reciente, signos en la herida quirúrgica o mecanismo «cirugía» (si falta, −40, para que la herida común no la active).

### C1 · Aumento de volumen perineal como signo

1. **Signo nuevo `perin`**, «Aumento de volumen perineal (a un lado del ano)», en los motivos Defecación y Urinario.
2. **Hernia perineal**: el signo entra como llave y suma +40, igual que la respuesta «Aumento de volumen a un lado del ano».
3. **Estreñimiento**: el signo resta −15, igual que esa respuesta.
4. Referencia: Gill S.S. & Barstad R.D. 2018, *Vet Clin Small Anim* 48:781–795. El aumento de volumen perineal es el signo cardinal; la retroflexión de la vejiga causa estranguria en cerca del 20 % de los casos, por eso el signo va también en el motivo Urinario.

## 3. Medición

### 3.1 Registro real (548 casos, tiempo cero)

**0 cambios en el 1.er lugar y 0 en el top-5.** Las opciones y el signo nuevos nunca se respondieron, y el requisito de `herida_lac` impide que tome casos de mordedura. Las 3 mordeduras con «Herida penetrante» u «Otro» conservan su 1.er lugar.

### 3.2 Contrafactual: los 5 casos con el dato que correspondía

| Caso | Dato agregado | Motor actual | Con el diseño |
|---|---|---|---|
| MC-7HTDG2 | mecanismo = corte | mordedura 60 | **herida_lac 75** · mordedura 30 |
| MC-P6D52G | mecanismo = corte | ahim 40 · shock 40 · mordedura 40 | **herida_lac 75** · shock 50 |
| MC-P6D52G | mecanismo = cirugía | ahim 40 · shock 40 | **isq 45** · shock 45 (empate clínico) |
| MC-T58ZBG | mecanismo = cirugía | mordedura 35 | **isq 40** |
| MC-YJD5ZX | signo perineal | prostatitis 95 · hernia 70 (3.ª) | **hernia 110** · prostatitis 95 |
| MC-H3MAUW | signo perineal | estreñimiento 65 · hernia 65 (2.ª) | **hernia 105** · HPB 65 |

- Los 5 casos quedarían 1.º si el médico registra el dato.
- MC-P6D52G depende del origen de la herida, que no consta. Con cualquiera de las dos respuestas queda 1.º.
- El cierre de las heridas cuenta como acierto solo si se usa el código nuevo (GEN-TRA-524) o el de infección del sitio quirúrgico (GEN-CIR-508). Hoy esos tres cierres son texto libre.

### 3.3 Regresión con casos ficticios (`tests/`)

- **`tests/simulacion_motor.mjs`** (3000 casos, 160 perfiles más el nuevo):
  - top-1 74,6 % → 74,9 %; top-3 91,2 % → 91,3 %; 0 errores de página.
  - **Hernia perineal:** top-1 63,2 % → 94,7 %; top-3 84,2 % → 100 %.
  - **Herida por corte:** perfil nuevo con top-1 100 %.
  - Mordedura (78,9 %), infección del sitio quirúrgico (77,8 %), absceso (100 %) y estreñimiento (84,2 %): sin cambio.
  - Ningún perfil empeora.
- **`tests/escenarios_dx.mjs`**: sin fallos nuevos en el escenario «típico» (94,8 % → 94,9 %); estrés de 3000 casos sin excepciones.
  - **Hernia perineal:** típico 73,3 % → 100 % y sale de la lista de fallos; sin preguntas 0 % → 60 %; con un solo signo llave 10 % → 45 %.
  - **Herida por corte:** típico 100 %. Sin responder el mecanismo o con solo el signo llave queda 0 % en 1.er lugar, por diseño: sin el dato del corte no debe ganarle a mordedura.
  - **Infección del sitio quirúrgico, con un solo signo llave:** 100 % → 66,7 %. Es el escenario con solo «Herida o mordedura», que por diseño no debe ponerla 1.ª. Con signos de herida quirúrgica sigue 100 %.
- **`tests/equivalencia.spec.js`:** no se completó; la corrida se detuvo. Debe correrse antes de aplicar el cambio al motor.

### 3.4 Efecto esperado en el porcentaje de acierto

| | 1.er lugar | Top-3 |
|---|---|---|
| Motor publicado (2026-12-16b), registro del 16/12 | 210/336 (62,5 %) | 264 |
| Con el diseño, registro tal como está | 210/336 (62,5 %) | 264 |
| Con el diseño, si se registra el dato en los 5 casos | 215/336 (64,0 %) | 267 |

Las 3 heridas solo cuentan como acierto si se cierran con código: GEN-TRA-524 (nuevo) o GEN-CIR-508.

## 4. Recomendación

| # | Propuesta | Efecto medido | Riesgo | Recomendación |
|---|---|---|---|---|
| C1 | Signo «Aumento de volumen perineal» | +2 si se marca (contrafactual); hernia en la simulación 63 % → 95 % | ninguno en el registro ni en los escenarios | **Aplicar** |
| E1 | Diagnóstico «Herida por corte…» + opciones «Corte» y «Cirugía» en el mecanismo + código de cierre GEN-TRA-524 | +3 si se responde el mecanismo (contrafactual); 0 cambios en el registro | requiere crear el código de cierre en el catálogo y en la exportación | **Aplicar**, con el código nuevo |
| F | Retroalimentación de cierre | — | — | Cerrar la herida quirúrgica infectada como «Infección del sitio quirúrgico» (GEN-CIR-508) y no como texto libre. Responder el mecanismo de la herida y marcar «Aumento de volumen perineal» cuando se vea |
