# Motor Clínico HVCP — reglas para Claude Code

## Fuente única: GitHub (rama `main`)
- Este repositorio es la única copia oficial del motor. Los médicos usan `index.html` publicado en **GitHub Pages** con registro en línea (Supabase): **cada push a `main` lo publica**.
- La página artifact de claude.ai (3v6EcUKGsCDDwx68dxD8Dv) ya no se usa ni se actualiza.
- Una tarea programada en la nube (10:35 y 16:35, hora de El Salvador) clona este repositorio, analiza el registro y, con autorización de la Dirección General, sube cambios a `main`. Por eso la carpeta local puede quedar atrasada.

## Antes de trabajar
1. `git pull --ff-only origin main` (si falla por cambios locales: `git stash`, `git pull --ff-only`, `git stash pop` y resolver).
2. Leer las primeras secciones de `CAMBIOS.md` para saber qué cambió y qué casos ya se atendieron.
3. Los scripts que usan el motor (`scripts/retroalimentacion.mjs`, reportes, tablero) deben correr sobre el `index.html` ya actualizado.

## Al terminar un cambio del motor
1. Solo cambios autorizados por la Dirección General.
2. No cambiar el nombre ni `MC_VERSION` (hoy 8.0) salvo indicación expresa. Actualizar `MC_BUILD` (fecha y letra, p. ej. `2026-11-27a`) y `version.json` con los mismos valores: «Nuevo paciente» lo compara para actualizar los dispositivos. `MOTOR_VER` y `MOTOR_BUILD` son alias; no editarlos.
3. Ajustes de reglas o pesos: bloque IIFE antes de `const ST = {`.
4. Verificar: `node --check` del script inline, reproducción de todos los casos del registro antes/después y `tests/equivalencia.spec.js` (800 casos por defecto) comparando top-5, lista de alta probabilidad y alertas. Esta prueba compara el `index.html` de la carpeta con el de `HEAD`: correrla **antes del commit**. En un ajuste de reglas aprobado, las diferencias que muestra son las esperadas: revisarlas y anotarlas en `CAMBIOS.md`.
5. Agregar una sección al inicio de `CAMBIOS.md` con fecha, hora, propuesta (M#) y los códigos de caso que la originaron.
6. `git pull --rebase origin main`, commit y `git push origin main`.
7. **Actualizar el Excel VetCIE-1** (ver «Excel VetCIE-1: base del motor») si el cambio toca diagnósticos, códigos, sinónimos, tratamientos o formulario.

## Excel VetCIE-1: base del motor
- El clasificador VetCIE-1 en OneDrive (`Documentos/Motor/VetCIE-1_HVCP_Clasificador_v3.9.xlsx`, versión vigente 3.9: la 3.8 de M73 validada por la Dirección General el 28/12/2026, con los duplicados mamarios y testiculares marcados) es la **base del motor**: códigos, nombres, sinónimos y tratamientos deben coincidir con `index.html`. Al subir una versión nueva, las anteriores no se editan.
- Si un cambio agrega o modifica un código del catálogo de cierre (`VCIE`) o un diagnóstico (`DX`): agregar o corregir la fila del Excel (con todas sus columnas), el índice alfabético y la portada.
- Si un cambio toca tratamientos, dosis o el formulario: regenerar la columna P («Tratamiento disponible en HVCP») con el motor ya actualizado:
  1. `node scripts/servir.mjs 5174`
  2. `node scripts/vetcie/tratamientos.mjs tratamientos.json` (en la nube: `PW_CHROMIUM=/opt/pw-browsers/chromium`)
  3. `python3 scripts/vetcie/alinear_columnaP.py VetCIE.xlsx tratamientos.json VetCIE_nuevo.xlsx`
  - Usa la especie del diagnóstico (solo gato → tratamiento de gato; perro y gato distintos → «(solo perros)» y «En gatos:») y, donde el motor ajusta la analgesia según el dolor, el protocolo de analgesia por dolor.
- Verificar que solo cambió lo esperado (las demás hojas y el formato iguales), subir el archivo al mismo lugar de OneDrive y anotarlo en la sección de `CAMBIOS.md`.
- Si la tarea corre sin acceso a OneDrive, dejar anotado en `CAMBIOS.md` «Pendiente: actualizar el Excel VetCIE-1» con lo que hay que cambiar.

## Reglas fijas
- Desde la v8.0 cada caso lleva el perfil del médico (usuario y PIN). En reportes y análisis, identificar los casos por su código (MC-…) y a los médicos por el nombre de su perfil; los casos anteriores a la v8.0 o sin perfil, por dispositivo («Anónimo · disp.»).
- Nunca copiar datos de propietarios. No subir `.env` ni claves (solo la publishable key de `config.js`).
- Los archivos de OneDrive («Registro del motor») son salidas de la exportación: no editarlos a mano.
