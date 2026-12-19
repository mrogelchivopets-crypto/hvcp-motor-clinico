# VetCIE-1 v3.3 · Revisión de los signos clínicos con la literatura (M66)

18/12/2026 (hora de El Salvador). Alcance: solo el Excel VetCIE-1 y su documentación; `index.html` no se modificó. Los cambios del motor quedan como **propuestas** para la Dirección General.

## Resumen

- Se revisaron los **356 diagnósticos** del clasificador: 179 que están en el motor (fase 1) y 177 que no lo están (fase 2). Ninguno quedó pendiente.
- Columna J reescrita con signos de consulta (sin laboratorio ni imagen). Promedio de signos: **3.26** en la v3.2 → **10.23** en la v3.3 (conteo automático por separadores; cuando perro y gato difieren se cuentan los dos, y algunas J incluyen una frase de reseña).
- Se agregaron 11 columnas (R–AB): reseña, anamnesis, presentación, examen físico, discriminantes, diferenciales, laboratorio e imagen, claves del motor, signos sin clave, referencias y estado.
- **1098 citas** a **799 fuentes distintas**. Cada artículo se verificó en Europe PMC o PubMed (PMID, PMCID o DOI y título) y se volvió a comprobar con `scripts/vetcie/verificar_referencias.py`: todos existen y su título coincide con la cita, salvo la guía WSAVA de dolor 2022 (DOI 10.1111/jsap.13566), que no está indexada y se verificó en wsava.org. Los libros se citan sin atribuirles cifras.
- Frecuencias: solo las leídas en el resumen o el texto completo (frecuente > 50 %, común 20–50 %, ocasional < 20 %, con su fuente); lo demás dice «sin cifra publicada».
- **87 diagnósticos para validar por la Dirección** (lista abajo).

## Estados de revisión

| Estado | En el motor | Fuera del motor | Total |
|---|---|---|---|
| revisado | 110 | 71 | 181 |
| revisado; para validar por la Dirección | 7 | 15 | 22 |
| revisado con poca evidencia | 47 | 41 | 88 |
| revisado con poca evidencia; para validar por la Dirección | 15 | 50 | 65 |
| **Total** | 179 | 177 | 356 |

«Poca evidencia» = no hay series de casos con frecuencias de signos para perro o gato; la ficha se apoya en revisiones, consensos o reportes de caso.

## Laboratorio e imagen retirados de la columna J

19 hallazgos salieron de J y pasaron a «Laboratorio e imagen esperados» (columna X):

| Código | Diagnóstico | Retirado de J |
|---|---|---|
| PER-INF-HEM-004 | Anaplasmosis Canina | trombocitopenia |
| GEN-PAR-190 | Dirofilariasis | insuficiencia cardíaca (diagnóstico, no signo) |
| PER-INF-HEM-003 | Ehrlichiosis Canina | anemia |
| GEN-HEM-085 | Hemoparásitos | anemia |
| GEN-INF-391 | Leptospirosis | insuficiencia renal (diagnóstico, no signo) |
| FEL-INF-065 | Leucemia Viral Felina (FeLV) | anemia |
| FEL-INF-340 | Micoplasmosis Hemotrópica Felina | anemia |
| GEN-PAR-323 | Hepatozoonosis | anemia |
| GEN-NEO-442 | Hemangiosarcoma Esplénico | anemia |
| GEN-NEO-212 | Neoplasia del Bazo | hemorragias internas (hemoabdomen: se confirma por ecografía o abdominocentesis) |
| GEN-NEO-247 | Hemangiosarcoma | hemorragia interna (hemoperitoneo: se confirma con ecografía y abdominocentesis) |
| GEN-HEM-020 | Babesiosis | anemia |
| GEN-HEM-005 | Aplasia Medular | anemia |
| GEN-HEM-040 | Esplenomegalia | anemia |
| GEN-GAS-210 | Megaesófago | neumonía por aspiración (complicación diagnosticada por imagen) |
| GEN-MUS-388 | Miopatía por Captura | mioglobinuria |
| GEN-TRA-526 | Quemadura de Piel | hipoalbuminemia |
| GEN-TOX-522 | Araneísmo | hemólisis |
| GEN-TOX-493 | Intoxicación por etilenglicol | IRA (azotemia) |

## Referencias más usadas

| Usos | Identificador | Referencia |
|---|---|---|
| 12 | libro (capítulo no verificado) | Ettinger SJ, Feldman EC, Côté E. Textbook of Veterinary Internal Medicine, 9.ª ed. Elsevier; 2024 |
| 8 | PMID:28185306 | Lappin MR, Blondeau J, Boothe D, et al. Antimicrobial use Guidelines for Treatment of Respiratory Tract Disease in Dogs  |
| 8 | PMID:26260508 | Hensel P, Santoro D, Favrot C, Hill P, Griffin C. Canine atopic dermatitis: detailed guidelines for diagnosis and allerg |
| 7 | PMID:16355731 | Gerber B, Boretti FS, Kley S, Laluha P, Müller C, Sieber N, Unterer S, Wenger M, Flückiger M, Glaus T, Reusch CE. Evalua |
| 6 | PMID:19481034 | Thiry E, Addie D, Belák S, et al. Feline herpesvirus infection. ABCD guidelines on prevention and management. J Feline M |
| 6 | PMID:15515585 | Evans J, Levesque D, Shelton GD. Canine inflammatory myopathies: a clinicopathologic review of 200 cases. J Vet Intern M |
| 6 | PMID:21440473 | Sævik BK, Trangerud C, Ottesen N, Sørum H, Eggertsdóttir AV. Causes of lower urinary tract disease in Norwegian cats. J  |
| 5 | PMID:11785727 | Podell M. Inflammatory myopathies. Vet Clin North Am Small Anim Pract. 2002;32(1):147-167 |
| 5 | PMID:32243654 | Luis Fuentes V, Abbott J, Chetboul V, Côté E, Fox PR, Häggström J, Kittleson MD, Schober K, Stern JA. ACVIM consensus st |
| 5 | PMID:29120036 | Dickson D, Little CJL, Harris J, Rishniw M. Rapid assessment with physical examination in dyspnoeic cats: the RAPID CAT  |
| 5 | PMID:41742497 | Heilmann RM, Jergens AE, Kathrani A, Allenspach K, Salavati Schmitz S, Priestnall SL, et al. ACVIM-endorsed statement: c |
| 5 | PMID:21410570 | Hobi S, Linek M, Marignac G, et al. Clinical characteristics and causes of pruritus in cats: a multicentre study on feli |
| 5 | PMID:32715504 | Niemiec B, Gawor J, Nemec A, et al. World Small Animal Veterinary Association Global Dental Guidelines. J Small Anim Pra |
| 5 | libro | Pavletic MM. Atlas of Small Animal Wound Management and Reconstructive Surgery, 4.ª ed. Wiley-Blackwell, 2018 |
| 4 | PMID:43052621 | Alabí Córdova AS, Rivera MHR, Calchi AC, et al. Molecular evidence of vector/blood borne and hemotropic bacteria in dogs |

Dato local: Alabí Córdova et al. 2026 (PMID:43052621), PCR en perros y gatos de San Salvador: *Ehrlichia* spp. 7.06 % de perros, *Anaplasma* 2.97 %, hemoplasmas 8.47 % de gatos.

## Simulación v3.2 frente a v3.3 (sustituta de los modos D y E de M64)

Los archivos de la simulación M64 (`claude/sim/*`) no están disponibles en esta sesión, así que se usó una simulación sustituta sobre el motor publicado (`HEAD`), con los 168 diagnósticos del motor que tienen fila en el Excel:

- **Modo D (texto):** los signos se leen del texto de la columna J con un diccionario fijo (`scripts/vetcie/mapa_signos.py`), el mismo para la v3.2 y la v3.3. Mide cuánto ayuda la descripción.
- **Modo E (claves):** se usan las «Claves del motor» escritas en la revisión (signos y respuestas a preguntas). Mide si el motor reconoce el cuadro bien descrito; cuando falla aquí, el problema es del motor.

| Modo | Signos promedio | Top-1 | Top-3 |
|---|---|---|---|
| D · J v3.2 | 2.7 | 55/168 (33 %) | 87/168 (52 %) |
| D · J v3.3 | 6.3 | 57/168 (34 %) | 94/168 (56 %) |
| E · claves v3.3 | 7.6 | 135/168 (80 %) | 161/168 (96 %) |

**Por número de signos** (top-3 / casos):

| Signos | D · v3.2 | D · v3.3 | E · v3.3 |
|---|---|---|---|
| 0-2 | 36/84 | 2/10 | 6/6 |
| 3-4 | 41/67 | 13/31 | 20/21 |
| 5-6 | 7/14 | 29/47 | 36/37 |
| 7-8 | 2/2 | 30/48 | 38/39 |
| 9-99 | 1/1 | 20/32 | 61/65 |

Lectura:
- Con la J nueva el diagnóstico correcto entra al top-3 en 94 de 168 (antes 87); el top-1 casi no cambia (55 → 57). Con más signos aparecen más competidores, y el motor no siempre los separa.
- **Mejora por mejor descripción:** 17 diagnósticos entran al top-3 con la J nueva: Angioedema, Insuficiencia Cardíaca Congestiva, Absceso Perianal, Miasis Cutánea, Atresia Anal, Síndrome de Hemorragia Gastrointestinal Aguda, Barro Biliar, Poliartritis Reumatoide, Neoplasias Mamarias, Neoplasia del Bazo, Osteosarcoma, Encefalitis, Coccidiosis Intestinal, Intoxicación por Rodenticidas, Trauma Craneoencefálico, Neumotórax Traumático, Absceso Subcutáneo.
- **Pierden con la J nueva:** 10. En 9 de ellos el modo E sí los pone en el top-3: el texto describe bien el cuadro, pero los signos generales (vómito, letargo, anorexia) solo no bastan y el motor necesita las respuestas a sus preguntas. Detalle:
  - GEN-GAS-408 Obstrucción Intestinal: puesto 2 → 6 (E: 1); delante quedan pancreatitis, parvo.
  - GEN-GAS-462 Gastroenteritis aguda inespecífica: puesto 2 → 7 (E: 1); delante quedan parvo, pancreatitis.
  - GEN-HEM-066 Anemia Hemolítica Inmunomediada: puesto 3 → 4 (E: 1); delante quedan hemopar, lepto.
  - GEN-NEO-498 Neoplasia de vías urinarias: puesto 3 → 7 (E: 6); delante quedan pancreatitis, hemopar.
  - GEN-NEU-290 Epilepsia Idiopática: puesto 1 → 5 (E: 1); delante quedan estructural, hipoglucemia.
  - GEN-REP-310 Hiperplasia Prostática Benigna: puesto 1 → 5 (E: 1); delante quedan prostatitis, itu.
  - GEN-RES-076 Traqueobronquitis Infecciosa Canina: puesto 3 → 4 (E: 2); delante quedan moquillo, neumonia.
  - GEN-RES-490 Edema pulmonar no cardiogénico: puesto 2 → 7 (E: 1); delante quedan derrame, neumotorax.
  - GEN-TOX-472 Intoxicación por paracetamol: puesto 1 → 4 (E: 1); delante quedan pancreatitis, hepatopatia.
  - GEN-TOX-478 Exposición tóxica no identificada: puesto 1 → 6 (E: 1); delante quedan anticolin, sapo.
- **Falla real del motor** (fuera del top-3 aun con las claves completas, modo E): 7:
  - GEN-HEP-086 Colangitis: puesto 4; delante barro_biliar, hepatopatia, lipidosis.
  - GEN-NEO-463 Linfoma alimentario: puesto 7; delante neo_esplen, hepatopatia, hipoalb.
  - GEN-NEO-496 Linfoma mediastínico / neoplasia torácica: puesto 20; delante derrame, linfoma_multi, hernia_diaf.
  - GEN-NEO-498 Neoplasia de vías urinarias: puesto 6; delante hpb, urolit_c, retencion.
  - GEN-NEO-528 Neoplasia Ocular o Periocular: puesto fuera de la lista; delante prolapso_3p, linfoma_multi, hemopar.
  - GEN-NEU-482 Síndrome de temblor generalizado: puesto 5; delante anticolin, eclampsia, vestib.
  - GEN-REP-515 Síndrome de Ovario Remanente: puesto fuera de la lista; delante piom_munon, neo_mam, piometra.
- En 69 diagnósticos el modo E acierta y el D no: la descripción es correcta, pero depende de preguntas o del examen físico que el texto de J no captura. Es la parte que corresponde a la descripción y no al motor.
- Limitaciones: la simulación es determinista (un caso por diagnóstico), no usa la reseña completa ni el examen físico en el modo D, y el diccionario de texto puede no reconocer algunas frases. El orden por «falló en la simulación del 18/12» no pudo aplicarse porque ese archivo no está disponible.

## Para validar por la Dirección

Temas que se repiten:
- **Códigos duplicados o casi iguales en el catálogo:** fístula anal y perianal; colitis granulomatosa y ulcerativa; los dos síndromes de malabsorción; anemia aplásica y aplasia medular; las cuatro miositis (GEN-MUS-103, -128, -301, -336); miocardiopatía hipertrófica felina (GEN-CAR-168 y FEL-CAR-434); enfermedad mixomatosa mitral (GEN-CAR-424 y PER-CAR-VAL-020); traqueítis (GEN-RES-121 y -164); colangitis linfocítica (GEN-HEP-230 y -393); neoplasia y tumor mamario (GEN-NEO-292 y -461); neoplasia y tumor testicular (GEN-NEO-395 y -145); quiste dermatoide y dermoide; síndrome del ojo seco y QCS.
- **Superposición con códigos del motor:** cólico y dilatación gástrica con DVG; crisis convulsiva idiopática con epilepsia idiopática; polineuropatía idiopática con polirradiculoneuritis; queratitis ulcerativa con úlcera corneal; uveítis con uveítis anterior; obstrucción urinaria y FLUTD con obstrucción uretral y cistitis idiopática; asma con asma felina; encefalitis inmunomediada con encefalitis.
- **Alcance del código distinto al del motor:** GEN-TOX-234 «Intoxicación por Alimentos» (Excel: xilitol, chocolate, uvas, cebolla; motor: solo metilxantinas); GEN-END-390 Hipocalcemia (motor: solo eclampsia, −60 a quien no sea hembra lactante); PER-RES-CAR-021 Edema pulmonar (motor: solo cardiogénico); GEN-END-291 Diabetes tipo 1 (Excel «rara vez gatos»; motor: solo cetoacidosis).
- **Datos del Excel que la literatura contradice (columnas fuera del alcance, no se cambiaron):** GEN-MUS-400 anquilosis temporomandibular (la serie mayor tiene más gatos que perros); GEN-NEU-422 «Poliarteritis nodosa» (en el perro es SRMA); GEN-MUS-375 «Espongilosis» (errata de espondilosis); zoonosis de *Helicobacter* (columna N); GEN-NEO-141 glándulas anales (mezcla adenocarcinoma de saco anal y adenoma perianal); GEN-ORT-043 «Fractura de cadera» (pelvis, acetábulo o cuello femoral).
- **Contexto de El Salvador:** borreliosis (no hay registro de *Ixodes*); leishmaniosis (pocos datos caninos); araneísmo y escorpionismo sin casuística local; gusano barrenador reemergente en Centroamérica desde 2023 (miasis).

| Código | Diagnóstico | Cap. | Fase | Estado |
|---|---|---|---|---|
| GEN-GAS-220 | Enteritis Parasitarias | 01 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-INF-024 | Borreliosis | 01 | motor | revisado; para validar por la Dirección |
| GEN-INF-358 | Enterotoxemia | 01 | fuera | revisado; para validar por la Dirección |
| GEN-INF-432 | Micosis Sistémica | 01 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-PAR-002 | Amebiasis | 01 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-PAR-021 | Balantidiosis | 01 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-PAR-319 | Toxocariosis | 01 | fuera | revisado; para validar por la Dirección |
| PER-PAR-GAS-009 | Parasitosis por Nematodos | 01 | fuera | revisado; para validar por la Dirección |
| GEN-NEO-141 | Tumor de Glándulas Anales | 02 | fuera | revisado; para validar por la Dirección |
| GEN-NEO-145 | Tumor Testicular | 02 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-NEO-292 | Neoplasia Mamaria | 02 | fuera | revisado; para validar por la Dirección |
| GEN-NEO-357 | Epulis | 02 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-NEO-395 | Neoplasia Testicular | 02 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-NEO-461 | Tumor de Glándula Mamaria | 02 | fuera | revisado; para validar por la Dirección |
| GEN-HEM-005 | Aplasia Medular | 03 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-HEM-132 | Anemia Regenerativa | 03 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-HEM-354 | Anemia Aplásica | 03 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-NEU-422 | Poliarteritis Nodosa | 03 | fuera | revisado con poca evidencia; para validar por la Dirección |
| PER-HEM-NUT-051 | Anemia Nutricional | 03 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-MUS-103 | Miopatía Inflamatoria | 04 | fuera | revisado; para validar por la Dirección |
| GEN-MUS-128 | Miositis Autoinmune | 04 | fuera | revisado; para validar por la Dirección |
| GEN-MUS-252 | Poliartritis Reumatoide | 04 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-MUS-301 | Miositis Inmunomediada | 04 | fuera | revisado; para validar por la Dirección |
| GEN-MUS-336 | Polimiositis | 04 | fuera | revisado; para validar por la Dirección |
| GEN-END-291 | Diabetes Mellitus Tipo 1 | 05 | motor | revisado; para validar por la Dirección |
| GEN-END-390 | Hipocalcemia | 05 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-SIS-342 | Hipertermia Maligna | 05 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-NEU-321 | Polineuropatía Idiopática | 06 | fuera | revisado; para validar por la Dirección |
| GEN-NEU-453 | Neuropatía Periférica | 06 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-NEU-488 | Polirradiculoneuritis / parálisis flácida aguda | 06 | motor | revisado; para validar por la Dirección |
| GEN-DER-180 | Quiste Dermoid | 07 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DER-345 | Quiste Dermatoide | 07 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-OFT-063 | Uveítis | 07 | fuera | revisado; para validar por la Dirección |
| GEN-OFT-182 | Epífora Crónica | 07 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-OFT-276 | Síndrome del Ojo Seco | 07 | fuera | revisado; para validar por la Dirección |
| GEN-OFT-322 | Queratitis Ulcerativa | 07 | fuera | revisado; para validar por la Dirección |
| GEN-OFT-379 | Retinopatía | 07 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-CAR-158 | Miocarditis | 09 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-CAR-529 | Edema de Miembro por Obstrucción Linfática o Venosa | 09 | motor | revisado con poca evidencia; para validar por la Dirección |
| PER-RES-CAR-021 | Edema Pulmonar | 09 | motor | revisado; para validar por la Dirección |
| GEN-RES-121 | Traqueitis | 10 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-RES-164 | Traqueítis No Infecciosa | 10 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-RES-254 | Estenosis Traqueal | 10 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-RES-320 | Laringitis Infecciosa | 10 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DER-370 | Fístula Perianal | 11 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-GAS-042 | Fístula Anal | 11 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-GAS-179 | Dilatación Gástrica | 11 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-GAS-193 | Síndrome de Mala Absorción | 11 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-GAS-303 | Síndrome del Intestino Irritable | 11 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-GAS-314 | Colitis Granulomatosa | 11 | fuera | revisado; para validar por la Dirección |
| GEN-GAS-356 | Síndrome de Malabsorción Intestinal | 11 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-GAS-381 | Cólico Gástrico | 11 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-GAS-418 | Colitis Ulcerativa | 11 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-GAS-485 | Gastroenteritis bacteriana | 11 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-GAS-486 | Gastritis por Helicobacter | 11 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-HEP-023 | Barro Biliar | 11 | motor | revisado; para validar por la Dirección |
| GEN-TRA-460 | Prolapso Rectal | 11 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-HEP-086 | Colangitis | 12 | motor | revisado; para validar por la Dirección |
| GEN-HEP-230 | Colangiohepatitis Inmunomediada | 12 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-REP-192 | Torsión Testicular | 13 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-REP-343 | Endometritis | 13 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-REP-505 | Muerte Fetal | 13 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-REP-506 | Maceración Fetal | 13 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-URI-186 | Estenosis Uretral | 13 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DER-073 | Pododermatitis | 14 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DER-152 | Absceso Cutáneo | 14 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DER-284 | Dermatitis Psicógena Felina | 14 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DER-389 | Dermatitis por Contacto | 14 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DER-403 | Pioderma Profundo | 14 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DER-412 | Quiste Sebáceo | 14 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DER-420 | Sarna Notoédrica | 14 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DER-425 | Alopecia X | 14 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DER-428 | Dermatitis Seborreica | 14 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DER-527 | Necrosis Cutánea | 14 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-MUS-386 | Higroma | 14 | fuera | revisado con poca evidencia; para validar por la Dirección |
| PER-DER-TRA-048 | Enfisema Subcutáneo | 14 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-CIR-512 | Hernia Incisional | 15 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-MUS-388 | Miopatía por Captura | 15 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-MUS-400 | Anquilosis Temporomandibular | 15 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-DEN-499 | Estomatitis urémica | 16 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-ORA-398 | Hiperplasia Gingival | 16 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-GEN-022 | Balanopostitis | 17 | fuera | revisado con poca evidencia; para validar por la Dirección |
| GEN-SIS-217 | Shock Hipovolémico | 17 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-SIS-467 | Dolor agudo no controlado | 17 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-TOX-234 | Intoxicación por Alimentos | 18 | motor | revisado; para validar por la Dirección |
| GEN-TOX-520 | Escorpionismo | 18 | motor | revisado con poca evidencia; para validar por la Dirección |
| GEN-TOX-522 | Araneísmo | 18 | motor | revisado con poca evidencia; para validar por la Dirección |

## Propuestas para el motor (no aplicadas)

### Las 10 principales

1. **Signo nuevo «taquicardia»** (25 diagnósticos: intoxicaciones —THC, metilxantinas, escorpión—, shock, dolor, hemangiosarcoma, hipertiroidismo, ICC). Hoy solo existe `brad`; en THC la taquicardia (37 %) es más común que la bradicardia que el motor premia.
1. **Corregir reglas duplicadas o contradictorias:** `hemopar` `snap4=pos` (+40 y −10); `lepto` `s_icter` tres veces (+45); `addison` `especie=f` dos veces; `lipidosis` `dur` y `cc=obeso` dos veces; `myco_f` `garr=si` y `cirdc` `tosdur=ag` repetidas.
1. **Separar cistitis de pielonefritis** (`itu` lleva `fieb` y `pupd`, que no se esperan en la cistitis esporádica; ISCAID 2019) y **crear «polaquiuria»** separada de `estr` (hoy la misma clave describe obstrucción y polaquiuria).
1. **`hemopar`: separar el cuadro hemolítico (Babesia: ictericia, pigmenturia) del hemorrágico (Ehrlichia/Anaplasma: petequias, epistaxis, uveítis)** y sumar `icter` y `ojo`. Prevalencias locales: Alabí Córdova 2026.
1. **Gato: hipotermia y letargo.** Pancreatitis felina (letargo 100 %, anorexia 97 %, hipotermia 68 %) sin peso; ICC/TEA felino con `temp=bajo` +5 pese a ser predictor fuerte; sepsis felina con bradicardia relativa; eclampsia felina preparto con hipotermia.
1. **`ivdd`: quitar `pptr`** (es el signo del tromboembolismo; en la hernia discal el pulso femoral está presente) y **`megaesofago`: quitar `vom` de `k`**; en miastenia, ajustar `debej`/`regurg` y no penalizar al gato sin megaesófago.
1. **Signo «estornudos»** (12 diagnósticos: calicivirus, rinotraqueítis, complejo respiratorio felino, tos de las perreras, neoplasia nasal, clamidiasis). Es el signo más característico de la rinotraqueítis y no existe en el motor.
1. **Pesos que contradicen la literatura:** neumonía `fieb` 20 (la fiebre falta en más de la mitad; auscultación anormal 68 %); vaginitis `lamv` > `desv` (lamido ≈10 %); barro biliar `eco=vesic` +45 (hallazgo incidental en 66.5 %); parvovirus `letar` 3 (71 %); leptospirosis `letar`/`anor` 5 (88–96 %); `agua=si` resta en IRA e insuficiencia hepática pese a la leptospirosis en época lluviosa.
1. **Fracturas:** la fractura mandibular comparte la entrada «fractura» (k = cojera) y queda baja; proponer entrada propia o reglas con `sangoral`, `disfag`, `sial`; sumar `noapoya` y `dolmanip`; alerta de ruptura urinaria en fractura de pelvis (6.4 veces más probable; Godart 2025).
1. **Signos neurológicos y oculares sin clave:** déficits propioceptivos (7), ceguera o pérdida de visión (15), hifema o uveítis (14), anisocoria, Horner (4), mioclonías (3). Además, en `estructural` separar encefalitis (perro joven) de neoplasia (+25 para e4–e5).

### Signos nuevos sugeridos, agrupados (número de diagnósticos que los usan)

| Signo | Diagnósticos |
|---|---|
| Taquicardia | 25 |
| Marcha rígida o rigidez | 20 |
| Atrofia o condición muscular baja | 16 |
| Ceguera o pérdida de visión | 15 |
| Hifema o uveítis | 14 |
| Disfonía o cambio de voz | 13 |
| Estornudos | 12 |
| Pigmenturia u orina oscura | 12 |
| Sacudidas de cabeza o secreción ótica | 12 |
| Hepatomegalia o esplenomegalia palpable | 9 |
| Retraso del crecimiento | 9 |
| Epífora | 8 |
| Trismo (no abre la boca) | 7 |
| Moco en heces o colitis | 7 |
| Exposición a fármaco o vacuna reciente | 7 |
| Déficits propioceptivos | 7 |
| Respiración con boca abierta | 7 |
| Tos a la palpación traqueal | 6 |
| Pulgas visibles | 6 |
| Polaquiuria | 6 |
| Polifagia | 6 |
| Periuria o vocaliza al orinar | 6 |
| Blefaroespasmo | 5 |
| Equimosis | 5 |
| Contagio en personas o animales de la casa | 5 |
| Megaesófago o regurgitación | 5 |
| Enfisema o crepitación subcutánea | 5 |
| Lamido genital | 5 |
| Infecciones recurrentes | 4 |
| Vermes o segmentos en heces | 4 |
| Disquecia o dolor al defecar | 4 |
| Sobrepeso u obesidad | 4 |
| Síndrome de Horner | 4 |
| Renuencia a saltar o subir escaleras | 4 |
| Ritmo de galope | 4 |
| Mioclonías | 3 |
| Hiporreflexia | 3 |
| Parálisis facial | 3 |

Otros sin agrupar que se repiten: Otitis externa recurrente (6); Asas intestinales engrosadas a la palpación (4); Alopecia simétrica no pruriginosa (4); Cambios de conducta o desorientación (4); Masa ulcerada (3); Distensión yugular (3); Intolerancia al ejercicio (3); Giro de cabeza o marcha en círculos (3); Pérdida de la arritmia sinusal respiratoria (3); Fracturas costales palpables (3); Estrés ambiental reciente (mudanza, gato nuevo) (3); Úlcera corneal dendrítica (2); Pulso saltón (2); Hemoptisis (2); Exposición a excremento de aves o murciélagos (2).

### Diferenciales que el motor no separa

- Cistitis frente a pielonefritis (una sola entrada `itu`).
- Babesiosis frente a ehrlichiosis y anaplasmosis (una sola entrada `hemopar`).
- Encefalitis (MUO, moquillo) frente a neoplasia intracraneal (`estructural`).
- PIF seca frente a efusiva (la `need` casi excluye la seca).
- Obstrucción uretral y urolitiasis vesical en el perro (solo existen las entradas felinas).
- Fractura mandibular frente a fractura de miembro o pelvis.
- Colangitis bacteriana del perro (la entrada es solo felina; vómito 89 %, ictericia 56 %; Tamborini 2016) y *Platynosomum* en el gato (64.1 % en Centroamérica).
- Ovario remanente frente a estrógenos exógenos (pueden coexistir); piometra del muñón por estrógenos tópicos o tamoxifeno.
- Dolor (jadeo) frente a disnea: quitar `disn` de `k` en «dolor agudo no controlado».
- Shock hipovolémico en el gato: la regla `s_brad` −20 debería aplicarse solo al perro.
- Viuda negra (dolor y rigidez con abdomen rígido) frente a reclusa (necrosis en días); escorpión: dolor intenso con poco edema (`edloc` los junta).
- Reacción alérgica sin anafilaxia (angioedema; RECOVER 2026 la separa de la anafilaxia): no tiene entrada.

### Notas por diagnóstico del motor

Comparación de cada diagnóstico del motor con la literatura (claves que faltan en `k` o `s`, pesos y reglas). También están en cada `docs/vetcie/revision_signos_capNN.md`; el Excel lleva las claves (columna Y) y los signos sin clave (columna Z), no estas notas.

- **PER-INF-HEM-004 Anaplasmosis Canina.** El motor agrupa Ehrlichia, Anaplasma y Babesia en «hemopar» y no separa la forma hemolítica (Babesia: ictericia, pigmenturia) de la hemorrágica (Ehrlichia/Anaplasma: petequias, epistaxis). La regla snap4=pos aparece dos veces (+40 y −10; neto +30), probablemente un error. cojera y artinf (poliartritis) no están en s. masaab (esplenomegalia) no está en s.
- **GEN-INF-024 Borreliosis.** La regla edad e0/e1 −10 contradice la literatura: la artritis de Lyme es típica de perros jóvenes (Littman 2018). artinf no está en k ni en s. En El Salvador la prevalencia esperada es muy baja; valorar si el diagnóstico debe exigir viaje a zona endémica además del 4Dx.
- **GEN-INF-351 Calicivirus Felino.** Coincide con la literatura (ulcoral como clave principal, lesloc=dorso). Falta disfag en s. No existe la clave «Estornudos».
- **GEN-PAR-405 Coccidiosis Intestinal.** letar no está en s aunque se asocia a C. canis. La respuesta desp=cri ya cubre la procedencia.
- **GEN-INF-281 Complejo Respiratorio Felino.** tos está en k pero no en s y es poco típica del cuadro (predominan estornudos, que no tienen clave). Faltan ojo/ojoq (conjuntivitis, queratitis) y letar en s.
- **GEN-PAR-190 Dirofilariasis.** hemu (hematuria) está en k y s como sustituto de la hemoglobinuria del síndrome de la vena cava; conviene una clave de pigmenturia. El motor solo considera perros (sp=c); la dirofilariasis felina (dificultad respiratoria, tos, vómito) no aparece. pali, tlc y ascitis no están en s.
- **PER-INF-HEM-003 Ehrlichiosis Canina.** Comparte la entrada «hemopar» con Anaplasma y Babesia. ojo (uveítis) no está en k ni en s aunque es un signo común y a veces el único motivo de consulta (Komnenou 2007). vom tiene peso 5 aunque fue común (32 %). snap4=pos aparece dos veces (+40 y −10).
- **GEN-GAS-070 Gastroenteritis Parasitarias.** pali, mel y dist (anquilostomiasis y abdomen abultado) no están en s.
- **GEN-PAR-044 Giardiasis.** El dolor abdominal de la columna J v3.2 no se respalda como signo típico; el motor no lo usa (correcto).
- **GEN-HEM-085 Hemoparásitos.** icter no está en k ni en s de «hemopar» aunque es un signo común de babesiosis (Solano-Gallego 2016); hemu está en s como sustituto de la pigmenturia. El motor no tiene entrada de babesiosis separada; conviene dividir hemolítica (Babesia: icter, pigmenturia) de hemorrágica (Ehrlichia/Anaplasma).
- **FEL-INF-IMM-031 Inmunodeficiencia Viral Felina (FIV).** El motor agrupa FeLV y FIV en «retro» y da a pali peso 15 (más propio de FeLV). ulcoral (estomatitis) y secnas (rinitis crónica), manifestaciones típicas de FIV (Hosie 2009), no están en s. La regla s_herida=si −15 penaliza al gato con mordeduras, que es justamente el de riesgo para FIV; revisar.
- **GEN-INF-391 Leptospirosis.** dabd (39 %) y taqp/disn (forma pulmonar, ligada a mortalidad) no están en s; letar y anor (≥88 %) pesan solo 5. s_icter=si aparece tres veces (+15, +10, +20 = +45), probable error de duplicación.
- **FEL-INF-065 Leucemia Viral Felina (FeLV).** El motor agrupa FeLV y FIV en «retro»; la regla edad e2/e3 +10 favorece adultos, pero FeLV afecta más a gatos jóvenes (Lutz 2009). La masa mediastínica (tfast=masamed) y ausc=apag no se usan en «retro».
- **FEL-INF-340 Micoplasmosis Hemotrópica Felina.** fieb (fase aguda) no está en k ni en s. garr=si aparece dos veces (+10 y +5).
- **PER-INF-RES-002 Moquillo Canino.** paresia (el signo neurológico más frecuente, 70.6 %; Freire 2025), ment y letar no están en s. Las mioclonías no tienen clave (temb o fasc son aproximaciones). Ojo: la forma neurológica puede aparecer en perros vacunados; la regla vp=prot −25 puede ser excesiva.
- **FEL-INF-350 Panleucopenia Felina.** atax (forma cerebelosa de gatitos) y hipot no están en s; dabd tampoco. Coincide en lo demás.
- **PER-INF-GAS-001 Parvovirosis Canina.** letar (71 %) pesa solo 3 y anor 5; pali, tlc y dabd no están en s. La deshidratación (64 %) se capta en el examen (dh) pero no aparece en la regla del diagnóstico.
- **FEL-INF-SIS-034 Peritonitis Infecciosa Felina.** La forma seca (sin efusión: fiebre, pesop, uveítis, signos neurológicos) queda casi fuera del motor por el need (dist, disn o icter); conviene una entrada o vía para la PIF no efusiva. sexo=me no se usa.
- **GEN-INF-406 Rabia.** disfag (mandíbula caída/parálisis faríngea) e hiperest no están en k ni en s. La pregunta «rabia» ya incluye el cambio de conducta; no existe un signo de agresividad.
- **GEN-INF-410 Tétanos.** mios, disfag e hiperest (constantes en grado II; Dörfelt 2023) no están en k ni en s. La regla traumt solo da +10 a pen/mord; la fuente principal son heridas digitales y de uña (corte).
- **GEN-RES-076 Traqueobronquitis Infecciosa Canina.** arc (arcadas, muy típicas) no está en k ni en s; vomtipo=espuma lo cubre en parte. tosdur=ag aparece dos veces (+10 y +10).
- **GEN-NEO-442 Hemangiosarcoma Esplénico.** need.s incluye 'traum' para un cuadro que la literatura define como no traumático (Aronsohn 2009): en un trauma el motor puede listar hemangiosarcoma; revisar. No hay clave de taquicardia (solo bradicardia), signo central del shock hemorrágico. La entrada 'hemoabd' es solo perro (sp=c), coherente con la literatura.
- **GEN-NEO-463 Linfoma alimentario.** 'anor' no está en k y pesa solo 5, aunque en el gato es frecuente (60-70 %) y más que la diarrea (Paulin 2018); considerar añadirla a k. 'dur' pregunta por la duración del cuadro digestivo: adecuada aquí. La penalización 'palp=plic' (-15) es razonable. No hay clave de asas engrosadas (solo 'palp=masa').
- **GEN-NEO-496 Linfoma mediastínico / neoplasia torácica.** En perros la PU/PD (51.4 %), el letargo (62.9 %) y la anorexia (55.7 %) son más frecuentes que los signos respiratorios (45.7 %) y no tienen peso en 's'. El 'need' exige silencio ventral o antecedente de retrovirus: en perros sin derrame (o en gatos FeLV negativos, 50/55 en Fabrizio 2014) se penaliza -25; revisar para perros.
- **GEN-NEO-157 Linfoma Multicéntrico.** Sin discrepancias mayores: 'linfad' es el discriminante. Falta una respuesta negativa para garrapatas/4Dx positivo (garr=si, snap4=pos) que separe la hiperplasia reactiva por hemoparásitos, muy prevalente en El Salvador.
- **GEN-NEO-498 Neoplasia de vías urinarias.** La pregunta 'dur' se formula como duración del cuadro digestivo y se usa aquí para signos urinarios; conviene una pregunta de duración genérica. La regla 'ant=retro' (+20) no tiene sustento en la literatura del carcinoma urotelial (sí del linfoma vesical felino); revisar. No hay clave de polaquiuria, segundo signo más frecuente en gatos (50 %).
- **GEN-NEO-212 Neoplasia del Bazo.** Coherente con la literatura: 'masaab' es el discriminante y está en 'need'. 'ascitis' no tiene peso en 's' aunque el hemoabdomen está en 38 % de los casos (lo cubre la entrada 'hemoabd').
- **GEN-NEO-528 Neoplasia Ocular o Periocular.** El motor solo reconoce la masa por 'ojoq=masa'; no hay clave de exoftalmos no traumático (proptosis se refiere al globo fuera de la órbita), ni de protrusión del tercer párpado: el tumor orbitario no se distingue del absceso retrobulbar.
- **GEN-NEO-503 Neoplasia oral.** 'sial' no tiene peso y es frecuente en el carcinoma sublingual del gato; considerar añadirla. Por lo demás, k y s coinciden con los signos descritos.
- **GEN-NEO-071 Neoplasias Mamarias.** Falta la regla 'hormq=prog' (progestágenos), factor de riesgo documentado en gatas y gatos (Rodrigues-Jesus 2025) y frecuente en el medio. Lo demás coincide.
- **GEN-NEO-378 Osteosarcoma.** Coherente con la literatura: 'fxq=masa' (+35) y 'dolinicio=gradual' son discriminantes. 'need' penaliza el inicio súbito, que ocurre en la fractura patológica: considerar no penalizar si hay 'fxq=masa'.
- **GEN-NEO-423 Tumor Venéreo Transmisible (TVT).** 'prep' (secreción prepucial o sangre por uretra sin orinar) no está en k ni en s, aunque es la presentación típica en machos; añadir. 'secnas' falta para la forma nasal. La regla 'sexo=he/me' (+10) es coherente con perros enteros.
- **GEN-HEM-066 Anemia Hemolítica Inmunomediada.** 'anor' (79 %) y 'fieb' (46 %) no tienen peso en 's'; la fiebre no debería empujar solo hacia infecciosas. No hay clave de orina roja/pigmenturia (29 %), que separa la hemólisis de la hemorragia. 'disn' está fuera de k pese a figurar en J v3.2; su frecuencia es baja (9 %).
- **GEN-HEM-020 Babesiosis.** La entrada 'hemopar' agrupa Babesia, Ehrlichia y Anaplasma: 'icter' y la hemoglobinuria (propias de la hemólisis por Babesia) no tienen peso, y 'epist'/'petq' (más propios de Ehrlichia) sí. En 'r' aparece dos veces 'snap4=pos' con +40 y -10 (contradictorio; el neto +30 favorece Ehrlichia/Anaplasma y no Babesia); revisar. 'garr=si' (+35) es el discriminante principal y coincide con la literatura.
- **GEN-ALR-004 Angioedema.** Este código comparte la entrada 'anafilaxia': no hay entrada para la reacción alérgica no complicada (angioedema sin compromiso sistémico), que la guía RECOVER 2026 separa de la anafilaxia. No hay pregunta de vacuna o fármaco reciente, desencadenante más citado junto con himenópteros. 'need' exige urticaria o exposición, coherente.
- **GEN-MUS-252 Poliartritis Reumatoide.** Coincide con la literatura: 'dolloc=varios' (+35) es el discriminante principal y 'fieb' pesa 15. 'garr=si' suma +10 porque la entrada agrupa la poliartritis infecciosa; separar en El Salvador la causa por hemoparásitos con 'snap4=pos' ayudaría. La forma erosiva (reumatoide) no tiene datos propios: el motor la trata como poliartritis general.
- **GEN-END-291 Diabetes Mellitus Tipo 1.** El código del Excel es diabetes mellitus (no complicada) pero la entrada del motor 'cad' es la cetoacidosis: un diabético estable con PU/PD, polifagia y adelgazamiento depende de la glucemia. El Excel dice 'rara vez gatos', pero la diabetes felina es frecuente (Waite 2025): corregir la reseña. Faltan reglas para corticoides recientes (hx=cort; OR 4.07) y diestro/progestágenos.
- **FEL-END-135 Hipertiroidismo.** No hay clave para el nódulo tiroideo palpable ni para la taquicardia, los hallazgos de examen que más lo separan; 'arrit' (soplo o arritmia) está en k con peso 20, alto para un hallazgo menos específico. 'apet=aum' (+25) es coherente.
- **GEN-END-203 Hipoadrenocorticismo.** En 'r' la regla 'especie=f' aparece dos veces (-15 y -20): penalización doble; dejar una. La bradicardia pesa 20 en 's' pero la literatura consultada no da su frecuencia; anorexia (68.5 %) y letargo (64.8 %) pesan solo 5. 'need' exige signos digestivos, bradicardia o electrolitos: la forma eunatrémica sin signos digestivos agudos quedaría penalizada.
- **GEN-END-390 Hipocalcemia.** La entrada 'eclampsia' penaliza fuerte (-60) a cualquier paciente que no sea hembra lactante o entera: las hipocalcemias por tiroidectomía, etilenglicol, renal o pancreatitis (incluidas en el código general 'Hipocalcemia' del Excel) no aparecen. 'rigid' no está en k ni en s aunque la rigidez es parte del cuadro tetánico. 'gestq=parida' podría sumar.
- **GEN-END-464 Hipoglucemia.** Coherente: 'gluc=lo' (+60) domina. 'razar=toy' no suma aunque la hipoglucemia juvenil de razas toy es una causa clásica (sin cifra verificada). No hay clave para mioclonías, descritas como manifestación de hipoglucemia por insulinoma (Polidoro 2026).
- **GEN-END-441 Hipotiroidismo Canino.** La entrada 'hipotir' modela solo el coma mixedematoso; el hipotiroidismo crónico del Excel (letargo 76 %, alopecia 56 %, obesidad 44 %) casi no tiene peso: 'alop' no está en s y 'cc=obeso' suma 10. Si se quiere que el motor reconozca el cuadro crónico, añadir 'alop' y una clave de ganancia de peso.
- **FEL-HEP-MET-042 Lipidosis Hepática Felina.** Coherente: 'anor' e 'icter' pesan 25 y 'fieb' resta. En 'r' se repiten 'dur=d2/d3' (+15 y +10) y 'cc=obeso' (+10 dos veces): suma doble, revisar. La sialorrea (marcador de gravedad) no tiene peso.
- **GEN-NEU-126 Encefalitis.** El motor usa una sola entrada («estructural») para neoplasia y meningoencefalitis, con edad e4–e5 +25. La MUO afecta sobre todo a perros jóvenes a de mediana edad y el moquillo a jóvenes no vacunados: la regla de edad favorece la neoplasia y resta a la encefalitis. Convendría separar encefalitis de neoplasia, o al menos sumar por contagio=si, vacunación incompleta, mioclonías y virq=dpos, y no restar por edad e1–e2. La fiebre (columna J v3.2) es poco habitual en MUO.
- **GEN-NEU-290 Epilepsia Idiopática.** Coincide en general con la literatura (edad e1–e2 +20, epis=postic +35). La IVETF y Zimmermann 2009 sugieren que el estatus epiléptico como primera crisis debe orientar a intoxicación más que a epilepsia idiopática: valorar restar por convt=status con convhx=primera.
- **GEN-NEU-279 Herniación de Disco Intervertebral.** La entrada «ivdd» tiene pptr (parálisis de posteriores fríos y dolorosos, signo del tromboembolismo) como clave y peso +10: en la hernia discal los miembros están tibios y con pulso femoral. Sugerencia: quitar pptr de k/s o restar con pulsof=aus, y sumar con pulsof=pres. Para la forma cervical (dolor de cuello sin paresia) dvert ya la cubre.
- **GEN-NEU-331 Miastenia Gravis.** Dewey 1997: la debilidad con el ejercicio se documentó solo en el 50 % de los perros con forma generalizada y en ninguno con forma fulminante; el 36 % tuvo forma focal sin debilidad de miembros. El peso de debej (35) es mayor que el de regurg (25), y la literatura apoya lo contrario. En el gato predomina la debilidad generalizada sin megaesófago, de modo que la regla need (regurgitación, mejoría con reposo o raza) penaliza a gatos con debilidad sin regurgitación. Valorar tfast=masamed como suma en gatos.
- **GEN-NEU-488 Polirradiculoneuritis / parálisis flácida aguda.** Coincide (paresq=asc +45). Faltan claves de reflejos disminuidos, disfonía y alimentación con pollo crudo, que es el factor de riesgo más fuerte publicado. La evidencia de parálisis por Rhipicephalus sanguineus es escasa (un reporte): el peso de garr=si (+10) es razonable pero no debería subir sin evidencia local.
- **GEN-NEU-482 Síndrome de temblor generalizado.** La entrada «temblor» solo suma temb; la literatura muestra que casi la mitad de los temblores generalizados son tóxicos (Liatis 2025), por lo que el motor debe mantener las intoxicaciones por encima cuando haya sialorrea, midriasis, hiperestesia o exposición. Para el síndrome idiopático convendría sumar edad e1–e2, raza pequeña, signos vestibulocerebelosos (atax, vest) y restar por expt/toxt.
- **GEN-NEU-346 Síndrome Vestibular Idiopático.** Coincide en el perro (vestt=per +30, edad e4–e5 +25). En el gato, la regla de edad avanzada no aplica y la causa más frecuente de síndrome periférico es la otitis media/interna, que el motor no separa: convendría una pregunta por otitis externa o signos respiratorios previos y por parálisis facial o Horner.
- **GEN-OFT-030 Conjuntivitis.** Coincide (ojoq=conj +40). En el gato, convendría sumar si hay secreción nasal o estornudos (herpesvirus) para no derivar a vías respiratorias sin mencionar el ojo.
- **PER-OFT-GLA-053 Glaucoma Agudo.** Coincide (ojoq=duro +50). Faltan la raza (Cocker, Basset, Shih Tzu, Shiba), el sexo femenino y la edad media. El signo midr (Midriasis) no está en k ni s de la entrada; podría sumar.
- **GEN-OFT-416 Prolapso de Glándula de Tercer Párpado.** Coincide (ojoq=tercer +50, edad joven +10, braquicefálico +5). Las razas grandes (Gran Danés, Cane Corso) también están predispuestas, y el motor solo suma por braquicefálico.
- **GEN-OFT-487 Proptosis del globo ocular.** Coincide (ojoq=prop +50, braquicefálico +10). traum tiene peso en s pero no está en k; podría sumar el mecanismo (traumt=mord).
- **GEN-OFT-457 Úlcera Corneal.** Coincide (ojoq=opac +40, braquicefálico +10). Los spaniels también están predispuestos (3 veces), y el motor no los distingue.
- **GEN-OFT-404 Uveítis Anterior.** Coincide (ojoq=miosis +40, garr=si +5). La ehrlichiosis es la causa infecciosa más frecuente en la serie de perros y en El Salvador es endémica: snap4=pos o plaq=bajo podrían sumar. En gatos jóvenes con fiebre, pensar en PIF.
- **GEN-CAR-006 Arritmias Cardíacas.** Coincide (arrit y sinc 30). Las arritmias secundarias a causas extracardíacas (dilatación gástrica, torsión esplénica, trauma, sapo) deberían seguir mostrando la causa primaria por encima.
- **GEN-CAR-468 Derrame pericárdico / taponamiento cardíaco.** Coincide (ausc=apag +35, tfast=peric +50). La ascitis (clave «ascitis») no está en k ni s; la literatura la asocia al derrame idiopático (Stafford Johnson 2004). Faltan la distensión yugular y el pulso paradójico.
- **GEN-CAR-529 Edema de Miembro por Obstrucción Linfática o Venosa.** Coincide (edmq=uno/masa suman, varios resta). Sin evidencia publicada de frecuencias.
- **PER-RES-CAR-021 Edema Pulmonar.** El código abarca el edema cardiogénico y el no cardiogénico, pero el motor solo tiene la entrada cardiogénica («icc»), que resta 20 con evento=elec/agua/obst/conv. El edema no cardiogénico no aparece como diagnóstico separado: diferencial que el motor no separa.
- **GEN-CAR-324 Insuficiencia Cardíaca Congestiva.** Comparte la entrada «icc» con el edema pulmonar. Ferasin 2013: la tos en perros con enfermedad mitral no se asoció a la insuficiencia cardíaca sino al tamaño de la aurícula y a la vía aérea; el peso bajo de tos (5) es coherente. En el gato, la hipotermia (temp=bajo, +5) fue uno de los mejores predictores de causa cardíaca (Dickson 2018; Abboud 2025): podría pesar más. La insuficiencia cardíaca derecha (ascitis, derrame pleural) no tiene entrada propia.
- **GEN-TRA-397 Torsión Esplénica.** Coincide (masaab 25, razag=si +20). El Bulldog Inglés (11,8 % de los casos) no es de tórax profundo, por lo que razag no lo cubre. La clave hemu representa hematuria; aquí el signo es hemoglobinuria.
- **FEL-CAR-469 Tromboembolismo arterial felino.** Coincide (pptr 50, pulsof=aus +40). La hipotermia (66 %) solo suma +5 con temp=bajo: podría pesar más. El texto del signo pptr dice «posteriores», pero 20,8 % de los gatos tienen un solo miembro afectado, que puede ser anterior (Borgeat 2014).
- **GEN-RES-200 Asma Felina.** La literatura no separa asma de bronquitis crónica felina en consulta (Grotheer 2020): el motor las agrupa bien en una sola entrada. La tos es el signo más constante (95 %) y su peso (15) iguala al de disn; podría pesar más que disn. «arc» (arcadas) está en k aunque la literatura no da frecuencia: mantenerlo porque los propietarios confunden la tos felina con arcadas. Falta un diferencial explícito de dirofilariasis felina (HARD), relevante en clima tropical.
- **GEN-RES-025 Bronconeumonía.** Kogan 2008 muestra que la fiebre falta en más de la mitad de los perros: el peso de «fieb» (20) es el mayor de la entrada y supera al de tos (15) y disn (10); la auscultación anormal (68 %) es más constante. Conviene que la ausencia de fiebre o temp=n no reste y que ausc=crep pese más que fieb. Falta un factor de riesgo de enfermedad neurológica o anestesia reciente sin cirugía (cxtipo cubre solo cirugía).
- **GEN-RES-384 Bronquitis Crónica.** Las claves coinciden con la definición (tos > 2 meses). Falta una clave de obesidad (cc ≥ 4), que también separa colapso traqueal, y de arritmia sinusal respiratoria, que ayuda a separar la tos de origen cardíaco.
- **GEN-RES-144 Colapso Traqueal.** Las claves coinciden. Falta clave de obesidad (cc ≥ 4; 97 % en Kim 2024) y de tos inducible a la palpación traqueal. La reseña (razar=toy) pesa 35, bien sustentado.
- **GEN-RES-466 Derrame pleural.** Las claves coinciden con los discriminantes (ausc=sv, patron=rapsup, tfast=pleural). Podría sumar «hipot» con especie=f (temperatura más baja en la causa cardíaca; König 2019) y «fieb» (piotórax o PIF) para orientar la causa, aunque el diagnóstico del motor es el síndrome.
- **GEN-RES-490 Edema pulmonar no cardiogénico.** Las claves coinciden (evento pesa 45). Tras electrocución conviene enlazar con la quemadura oral (quem=cable, ulcoral) porque la mayoría no llega por dificultad respiratoria (Drobatz 1995). La edad joven (edad=e0/e1) no está en r y apoya el diagnóstico.
- **GEN-RES-166 Neumonía Bacteriana.** Misma entrada del motor que la bronconeumonía (neumonia): ver nota de GEN-RES-025 sobre el peso de «fieb» (20) frente a la auscultación. Falta una regla para cachorro recién adquirido o de tienda (Bordetella; Radhakrishnan 2007) y para inmunosupresión.
- **GEN-TRA-431 Neumotórax Traumático.** Claves coherentes (ausc=sd y tfast=neumo). Podría sumar bultoq=crep (enfisema subcutáneo) y traumt=pen. Muchos neumotórax traumáticos son leves (To 2025): el motor no debería exigir disn para sugerirlo si tfast=neumo.
- **GEN-RES-421 Obstrucción de Vías Aéreas Superiores.** Claves coherentes (patron=insp 40, razar=braq 30). La regla cxtipo=tor (+20) no tiene sustento en la literatura revisada; sí lo tendría la sedación o anestesia reciente. Falta clave de cambio de voz y de obesidad (Packer 2015).
- **GEN-TRA-133 Trauma Torácico.** El código se equipara en el motor solo con la contusión pulmonar (contusion: k disn, traum). El trauma torácico de la literatura incluye neumotórax, hemotórax, fracturas costales, tórax inestable, hernia diafragmática y contusión miocárdica. Falta una entrada o regla para tórax inestable y fracturas costales, y para traumt=mord con heridas torácicas penetrantes.
- **GEN-GAS-019 Atresia Anal.** Coincide con la literatura (k=nodef, reglas defq=ano/vulva y edad e0). La atonía de colon tras distensión prolongada es complicación posquirúrgica, no signo de consulta.
- **GEN-HEP-023 Barro Biliar.** El motor une barro, mucocele y colecistitis. En la literatura el vómito es el signo más frecuente (69 %) y el dolor abdominal solo el 19 %, pero s pone dabd 15 e icter 15 frente a vom 10: conviene subir vom y bajar dabd. eco=vesic suma 45 aunque el barro es hallazgo incidental en dos tercios de los perros ecografiados: el peso debería exigir signos o ictericia. Faltan reglas por raza predispuesta e hipercortisolismo (hx no tiene opción de Cushing).
- **GEN-GAS-489 Cuerpo extraño esofágico.** Coincide (k regurg, sial, arc). Convendría que el signo ingobj (ya existe) entrara en k o sumara en s, porque la ingesta de hueso o cuero es el dato que más lo separa.
- **GEN-GAS-518 Cuerpo Extraño Gastrointestinal sin Obstrucción.** Coincide (need exige ingobj u objeto; s negativos para dist, dabd y colap). La literatura respalda que la mayoría está sin signos.
- **GEN-GAS-035 Dilatación-Vólvulo Gástrica.** Coincide (k arc y dist, razag, palp=timp). El taqp ya suma 5; la literatura lo halla en 65 % y las mucosas congestionadas en 51 %: valorar muc=roja/perf=hiper como regla positiva temprana.
- **GEN-GAS-139 Enfermedad Inflamatoria Intestinal (EII).** Coincide en lo esencial (dur=d3 +35). En gatos la diarrea no domina y el signo principal es la pérdida de peso; la regla palp=plic -15 es correcta, pero palp=masa (asa engrosada) podría sumar en gato.
- **GEN-GAS-270 Enteropatía Perdedora de Proteínas.** El motor lo trata como «edema por hipoalbuminemia» genérico (k edmiem, ascitis). La pérdida de peso (88 %) solo suma 10 y no está en k; conviene que pesop entre en k o suba en s. Falta separar nefropatía (proteinuria) y hepatopatía en el mismo dx.
- **GEN-GAS-318 Esofagitis por Reflujo.** Coincide (ant=cx +10, s_disfag +20). Falta una regla para antecedente de vómito crónico y para fármacos orales irritantes en gato. Evidencia escasa de frecuencias de signos.
- **GEN-GAS-483 Estreñimiento, obstipación o megacolon.** Coincide (vejiga=grande -30, defq duras/recto, hx=renal). Falta una regla por sobrepeso (cc=obeso) y por episodios previos; el dolor a la palpación predijo peor respuesta al enema (Benjamin 2020).
- **GEN-GAS-486 Gastritis por Helicobacter.** Coincide; peso bajo (vom 10) adecuado para un diagnóstico de exclusión. El Excel (columna N) dice «Zoonosis: No», pero Neiger 2000 describe un potencial zoonótico pequeño pero real (no se modifica aquí; para revisión).
- **GEN-GAS-462 Gastroenteritis aguda inespecífica.** Coincide. Podría sumar una regla para estancia en pensión o criadero (riesgo OR 9,5), hoy no existe pregunta.
- **GEN-GAS-485 Gastroenteritis bacteriana.** La literatura indica que no se distingue clínicamente de la gastroenteritis aguda inespecífica; s da fieb 15 y hemq 15, lo que puede sobreestimarla frente a ge_aguda y SHGA. Falta una pregunta de dieta cruda.
- **GEN-GAS-300 Intususcepción Intestinal.** Coincide (palp=masa +40, eco=diana +50). Falta: regla por enteritis o parvovirus previo (virq=ppos, contagio) y por gato ≥ 6 años con signos crónicos; masaab no está en s; anor y letar (> 70 % en gatos) tampoco.
- **GEN-GAS-210 Megaesófago.** k incluye vom, lo que hace aparecer megaesófago en cualquier vómito (la regla expul=vom -30 lo compensa solo si se responde). Conviene quitar vom de k. Falta s para debej (miastenia gravis, 38 % de los adquiridos).
- **GEN-GAS-408 Obstrucción Intestinal.** Coincide. hilo pesa 50 y está bien, pero en gatos solo el 17 % de los cuerpos lineales tiene el hilo bajo la lengua: su ausencia no debe restar. nodef (31 %) y letar no suman en s.
- **GEN-GAS-430 Pancreatitis Aguda.** En perros coincide. En gatos los signos dominantes son letargo (100 %), anorexia (97 %) e hipotermia (68 %); el motor tiene especie=f con peso 0 y no da peso a letar ni hipot: proponer reglas por especie. Faltan reglas por Schnauzer miniatura y endocrinopatía.
- **GEN-TRA-455 Peritonitis Séptica.** Coincide (cxtipo=gi +25, palp=difuso/fluido). En gatos el dolor falta en 38 % y hay bradicardia relativa: proponer regla brad para especie=f. letar y anor no suman en s.
- **GEN-GAS-361 Síndrome de Hemorragia Gastrointestinal Aguda.** Coincide (hto=high +35). Falta una regla por tamaño o raza pequeña, y virq=pneg como regla positiva (separarlo de parvovirus).
- **GEN-GAS-481 Úlcera gastroduodenal / sangrado digestivo alto.** Coincide (mel y hemat 35, hx=cort +30). La need resta 25 si hay melena sin vómito ni AINE/corticoides: la literatura dice que el sangrado no siempre es visible y que la hepatopatía es tan frecuente como los AINE, por lo que hx=hep debería contar para la need.
- **GEN-HEP-086 Colangitis.** El motor modela solo la colangitis felina (sp=['f']); la literatura documenta colangitis bacteriana en perros con vómito (89 %) e ictericia (56 %) (Tamborini 2016): conviene abrir la entrada a perros o crear una de colangitis o colecistitis canina. «fieb» pesa 25 (más que icter, 20): adecuado para la forma neutrofílica, pero la linfocítica es afebril y crónica con pérdida de peso; falta pesop en k o s. Falta regla para eco=vesic y para pancreatitis o enfermedad intestinal concomitante. Contexto local: Platynosomum (lagartijas) no está representado.
- **GEN-HEP-307 Encefalopatía Hepática.** Las claves coinciden. Falta «temb» en k o s: los temblores son un signo frecuente en gatos con shunt (Liatis 2025). Falta una regla de reseña por raza predispuesta (Yorkshire, Maltés, Habanero, Pug; Tobias 2003): razar=toy podría sumar con edad=e0/e1. La regla gluc=lo (+10) podría confundir con hipoglucemia primaria; la hipoglucemia acompaña a la falla hepática, pero el diferencial debe separarse.
- **GEN-HEP-114 Insuficiencia Hepática.** Las claves coinciden. Falta la cica (Cycas revoluta) en toxt; es una planta ornamental común y causa falla hepática aguda con mortalidad de 12 a 32 % (Lake 2020; Albretsen 1998). La regla agua=si (−10) resta, aunque la leptospirosis es causa de falla hepática aguda (8 %; Lester 2016): revisar el signo de esa regla (quizá busca separar leptospirosis como diagnóstico propio). Considerar «pupd» (20 %) y «mel» en s.
- **GEN-URI-027 Cistitis.** El motor (itu) puntúa fieb (10) y pupd (5) como signos de entrada: en la cistitis bacteriana esporádica la fiebre y la PU/PD no se esperan (orientan a pielonefritis o prostatitis; ISCAID 2019); conviene separar cistitis de pielonefritis o pesar fieb solo para pielonefritis. La clave estr («esfuerzo para orinar sin resultado») describe obstrucción, no la polaquiuria de la cistitis; falta un signo «polaquiuria/micciones escasas y frecuentes».
- **GEN-URI-451 Cistitis Idiopática Felina.** Las k del motor (estr, hemu) coinciden con la literatura, pero estr está redactado como obstructivo («sin resultado»). La literatura destaca polaquiuria, periuria y estrés como datos de consulta que el motor no tiene. No hay pregunta de estrés/cambio de ambiente ni de sobrepeso como factor (cc existe pero no se usa en cif).
- **GEN-REP-341 Distocia.** Concordante: parto (50) + partoq/desvq/diasg/eco=fbrad. La raza (miniatura, braquicefálica) y el tamaño de camada, que la literatura identifica como factores, no están en el motor.
- **GEN-REP-111 Eclampsia.** Concordante. En gatas la presentación es preparto y puede cursar con hipotermia (Fascetti 1999), y el motor penaliza !hl/!he con -60 y suma temp alta: una gata gestante (he) con hipotermia quedaría poco favorecida. El 19 % sin signos típicos limita la entrada por k.
- **GEN-REP-343 Endometritis.** Concordante con la presentación clásica. Sin frecuencias publicadas verificadas: evidencia escasa.
- **GEN-REP-310 Hiperplasia Prostática Benigna.** Concordante (prep, hemu, nodef; fieb −15; prost=aum +40). La literatura indica que el signo más común es la secreción uretral; el motor la representa con prep.
- **GEN-URI-153 Infección de Vías Urinarias.** El motor usa una sola entrada (itu) para cistitis y pielonefritis: fieb y pupd en k favorecen cistitis sin fiebre de forma indebida. Propuesta: separar cistitis bacteriana (sin fiebre) de pielonefritis (fiebre, dolor lumbar, azotemia).
- **PER-REN-SIS-013 Insuficiencia Renal Aguda.** Concordante. El motor da agua=si −10 y no tiene toxt=eg en r: la leptospirosis (agua estancada, época lluviosa) y el etilenglicol son causas de IRA relevantes en El Salvador; conviene revisar ese signo negativo. Falta un dato de duración (<7 días) para separar de ERC.
- **GEN-REN-067 Insuficiencia Renal Crónica (IRC).** Concordante. Falta en k la anemia de consulta (pali solo derivado de mucosas) y los riñones pequeños a la palpación, que separan ERC de IRA.
- **GEN-URI-517 Ligadura o Lesión Iatrogénica del Uréter.** Concordante. cxdias=d0 y d2 no suman en r aunque el 58 % presenta signos desde el despertar (Plater 2020): conviene incluirlos.
- **GEN-REP-506 Maceración Fetal.** Concordante con la descripción clínica; sin datos de frecuencia publicados.
- **GEN-REP-373 Mastitis.** Concordante (mastit 45).
- **GEN-REP-505 Muerte Fetal.** Concordante; sin datos de frecuencia publicados.
- **GEN-URI-353 Obstrucción Uretral.** La entrada del motor para este código es solo felina (obs_uret_f); en perros la obstrucción depende de urolit_c. La literatura respalda vejiga=grande como discriminante (40) y estr (40). Hipotermia (hipot) no está en s aunque es dato de gravedad; nodef en k con peso 0 refleja la confusión con estreñimiento.
- **GEN-REP-245 Piometra.** Concordante. El motor incluye nodef en k (10) sin respaldo en la literatura revisada. La piometra cerrada (35 % en Jitpean 2017) no tiene descarga: depende de pupd, dabd y eco=utero; la depresión más marcada en la cerrada no está reflejada. Pregunta de progestágenos (hormq=prog) solo en piom_munon, no en piometra.
- **GEN-REP-516 Piometra del Muñón Uterino.** El motor solo suma hormq=prog; la literatura describe piometra del muñón por estrógenos tópicos (Sterman 2019) y tamoxifeno (Ehrhardt 2023): considerar sumar hormq=estr. eco=utero no está en r de piom_munon.
- **GEN-REP-484 Prostatitis aguda / absceso prostático.** Concordante (prost=dolor 40, prep 25, fieb 15).
- **GEN-URI-497 Retención urinaria neurogénica.** Concordante con la literatura; el motor no distingue vejiga flácida (NMI) de espástica (NMS), dato que orienta el nivel de la lesión.
- **GEN-REP-515 Síndrome de Ovario Remanente.** Concordante (celoc 50). hormq=estr −35: la literatura reporta coexistencia de ovario remanente y estrógenos exógenos (Guerini 2026), por lo que la penalización no debería descartarlo. espcuando=rec −10: en gatas 65 % muestran celo inmediatamente tras la cirugía (Zambelli 2025), por lo que no conviene penalizar en gatas.
- **GEN-URI-465 Uroabdomen.** Concordante. Falta en r el antecedente de sondaje/desobstrucción reciente (ant=obsu) como causa iatrogénica.
- **GEN-URI-146 Urolitiasis Uretral.** La entrada urolit_c es solo canina; el gato macho se cubre con obs_uret_f. La raza (Dálmata, Bulldog, Yorkshire, Schnauzer) no se usa en el motor. crist=oxal no suma en urolit_c.
- **GEN-URI-335 Urolitiasis Vesical.** La entrada del motor (urolit_f) es solo felina: no hay una entrada canina para urolitiasis vesical no obstructiva (urolit_c es obstructiva). En gatos con urolitos el dolor es menos frecuente (Gerber 2005).
- **GEN-REP-523 Vaginitis / Vulvovaginitis.** El motor da a lamv 25 y a desv 20: según Johnson 1991 el lamido y la polaquiuria solo aparecen en ≈10 %, y el dato principal es la descarga persistente no hemorrágica; convendría que desv pese más que lamv. Los pesos negativos para fiebre, PU/PD y decaimiento coinciden con la literatura.
- **GEN-DER-176 Absceso Perianal.** El motor exige arrastre y zona perianal (need), lo que coincide con la literatura. bultoq=fluct no suma en saco_anal y sí (+30) en absceso subcutáneo: un absceso de saco anal fluctuante puede quedar clasificado como absceso subcutáneo; convendría que zonap=perianal reste en «absceso» o que bultoq=fluct sume también en saco_anal. sp incluye gato aunque es raro (Corbee 2021); la regla especie=c +5 es coherente.
- **GEN-TRA-436 Absceso Subcutáneo.** Coincide con la literatura (bultoq=fluct +30, pelea=si +20). La regla sexo=me +5 es baja frente a la diferencia publicada en gatos (O'Neill 2023); podría pesar más en gato macho entero. Ver nota de absceso perianal: falta una regla zonap=perianal que lo reste.
- **GEN-DER-034 Dermatitis Alérgica.** El motor no tiene otitis ni lamido de patas, dos de los datos más útiles de los criterios de Favrot. zonap=orejas −10 es coherente porque esa opción describe los bordes de las orejas (sarna), no la cara interna del pabellón. La regla edad e1–e2 +5 se aproxima al criterio de inicio < 3 años.
- **GEN-DER-440 Dermatitis Alérgica por Pulgas.** Coincide la regla zonap=dorso +35. La pregunta garr mezcla garrapatas con falta de control de ectoparásitos; un signo propio de pulgas o heces de pulga separaría mejor la DAPP de la dermatitis atópica.
- **GEN-DER-334 Dermatitis por Malassezia.** Coincide: need exige seb o citop=levad y zonap=plieg +30. El vocabulario no tiene otitis, frecuente en esta enfermedad.
- **GEN-DER-327 Dermatofitosis Felina.** Coincide (zonap=circ +35; especie=f +5). Falta una pregunta sobre lesiones en personas de la casa, que sirve para tiña y sarna sarcóptica.
- **GEN-DER-348 Miasis Cutánea.** Coincide: larvas pesa 70 y basta. Con la reemergencia del gusano barrenador en Centroamérica convendría que el motor muestre una alerta (identificar larvas, notificación a la autoridad sanitaria y riesgo para personas) cuando se marque larvas.
- **GEN-DER-527 Necrosis Cutánea.** need (pielq=sola o inyec) coincide. Falta una pregunta de fármaco o vacuna recientes, que es el dato de anamnesis más útil (Voie 2012); hx=cort solo cubre AINE y corticoides. El diagnóstico agrupa entidades distintas (vasculitis, eritema multiforme, necrólisis epidérmica tóxica, necrosis por inyección).
- **GEN-DER-155 Pioderma Superficial.** pus («secreción purulenta, fístula o mal olor») está en k y pesa 20, y fieb suma 5, pero describen la pioderma profunda, no la superficial. Separar pioderma superficial y profunda en el motor, o un signo de pústulas y collaretes, mejoraría el reparto con la dermatitis alérgica y la tiña.
- **GEN-DER-058 Sarna Sarcóptica.** Coincide (zonap=orejas +35; dorso −10). El reflejo otopodal sería la pregunta nueva más útil (valor predictivo negativo 0.98; Mueller 2001).
- **GEN-MUS-330 Artritis Séptica.** fieb pesa 15, pero la fiebre puede faltar (Mielke 2018); no debería ser decisiva. Falta usar el antecedente de cirugía ortopédica (posq con cxtipo=orto) como regla. dolloc=varios −15 ayuda a separar de la poliartritis por garrapatas, que el motor no separa por otra vía.
- **GEN-MUS-016 Artrosis.** En gato la artrosis rara vez se presenta como cojera (Enomoto 2020): con k = cojera, la presentación felina queda fuera. Coinciden dolinicio=gradual +30 y edad e3–e5 +15.
- **GEN-ORT-043 Fractura de Cadera.** El motor usa una sola entrada «fractura» (k = cojera, traum) para todas las fracturas. La fractura de pelvis tiene datos propios: no apoya ambos posteriores y riesgo urinario y neurológico; faltan reglas que alerten de ruptura urinaria (no orina o hematuria tras trauma). El nombre oficial «Fractura de Cadera» puede abarcar pelvis, acetábulo y cuello femoral: conviene precisarlo.
- **GEN-TRA-195 Fractura Mandibular.** Comparte la entrada «fractura» (k = cojera, traum). Una fractura mandibular no cojea, así que solo entra por traum y con puntaje bajo; los signos que la definen (sangrado oral, sialorrea, no puede comer tras trauma) no suman. Propuesta: entrada propia o reglas con sangoral, disfag y sial cuando hay traum.
- **GEN-CIR-317 Hernia Diafragmática.** k exige traum; una hernia crónica puede llegar sin trauma reciente referido y quedar fuera. tfast=visc +60 coincide con el hallazgo definitivo. La disnea pesa solo 10, aunque es el signo predominante (Pereira 2023).
- **GEN-CIR-512 Hernia Incisional.** Coincide (hqbultoq=reduc +45, need). Los signos de estrangulación (vom, dabd) pesan solo 5: si el bulto no se reduce y hay vómito o dolor, la alerta debería subir.
- **GEN-CIR-396 Hernia Perineal.** Coincide (perin +40, sexo=me +35, defq=bulto +40). Falta peso para la retroflexión vesical, que es la complicación urgente (20 %; Hosgood 1995): estr pesa 5 y orinq=obst y nak=hiperk no suman en hernia_perineal.
- **GEN-MUS-504 Ruptura de Ligamento Cruzado Craneal.** sp = solo perro, pero ocurre en gatos (menos frecuente). fxq=cajon +40 es adecuado, pero el cajón es poco sensible en el paciente despierto (Carobbi 2009): fxq=normal −15 puede castigar rupturas parciales. Una opción de fxq para efusión de rodilla sin inestabilidad ayudaría.
- **GEN-DEN-507 Absceso del Cuarto Premolar Superior.** Las claves coinciden (fistmax 40, hinch 25). La literatura revisada no da frecuencias de signos para este cuadro. Falta una clave de dolor al abrir la boca para separar el absceso retrobulbar.
- **GEN-DEN-500 Cuerpo extraño oral o estrangulación lingual.** Las claves coinciden (hilo 35, lesloc=base 30). Las lesiones por palo en perros (herida faríngea, enfisema cervical) no tienen clave propia y pueden quedar fuera; considerar ingobj/objeto=si y bultoq=crep en cuello. Reseña de perros (perro joven-adulto mediano) no está en r.
- **GEN-DEN-039 Enfermedades Periodontales.** Las claves coinciden. Falta una regla de raza pequeña o toy (razar=toy) y de braquicéfalos, que la literatura asocia con más riesgo (O'Neill 2021; Wallis 2021).
- **GEN-DEN-499 Estomatitis urémica.** Las claves coinciden (lesloc=punta 30, crea=m/s 30, alurem). «sial» no está en s aunque es parte del cuadro de la Excel; «pali» (anemia de la enfermedad renal crónica) tampoco. Falta regla agua=si para la falla renal aguda por leptospirosis. No hay series veterinarias con frecuencias de signos de la estomatitis urémica.
- **GEN-DEN-502 Gingivoestomatitis crónica felina.** Las claves coinciden (lesloc=fauces 35, curso=cr 15). Podría sumar felvq=pos (FIV en 13.5 %; mayor riesgo con FIV o FeLV) y «linfad». La regla edad=e0 (−15) es coherente con la edad media de 7 años.
- **GEN-DEN-501 Quemadura oral eléctrica o cáustica.** Las claves coinciden (quem pesa 45 y need exige quem). Conviene que quem=cable sume también a «Edema pulmonar no cardiogénico» (evento=elec) para no omitir el edema, que puede aparecer horas después (Drobatz 1995). No hay series con frecuencias de las lesiones orales.
- **GEN-TRA-525 Avulsión de Piel (Degloving).** k = [despiel] y need traum o pielq=arrastre coinciden con la literatura. Convendría sumar noapoya (pérdida de función del miembro) y, en la forma cerrada por mordedura, aceptar traumt=mord: hoy la regla pielq solo contempla arrastre.
- **GEN-CIR-509 Dehiscencia de la Herida Quirúrgica.** Sin discrepancias con la literatura: k = [dehisc], cxdias=d5, collar=no y evisc negativo coinciden.
- **GEN-SIS-467 Dolor agudo no controlado.** k incluye disn (dificultad respiratoria): el dolor da taquipnea o jadeo, no dificultad respiratoria verdadera; se propone retirar disn de k o restarle peso cuando patron no es jadeo. El resto (patron=jadeo, ausc=n, need de signos de dolor) coincide con las guías.
- **GEN-CIR-510 Evisceración.** Sin discrepancias: k = [evisc]. La forma traumática (4/12; Gower 2009) no suma: se podría agregar traum y traumt=pen como apoyo.
- **GEN-TRA-480 Fractura o luxación.** s no incluye noapoya ni dolmanip, que son los signos de consulta más típicos de fractura; se propone sumarlos. Lo demás (fxq=deform o luxa, dolinicio=trauma) coincide.
- **GEN-SIS-338 Golpe de Calor.** s no incluye disn (respiración anormal, el signo más frecuente: 54 %; Hall 2022), letar, diar, hemq, sial, atax ni conv; se propone sumarlos con calor. Falta una regla para Retriever o Malinois (solo razar=braq). La M65 ya corrigió fieb con calor.
- **GEN-CIR-513 Hemorragia Posquirúrgica.** s no incluye tlc ni hipot (signos de hipoperfusión). Falta una regla de raza (galgo) y de coagulopatía conocida.
- **GEN-TRA-524 Herida por Corte, Laceración o Punción.** Sin discrepancias: need traumt=corte y penalización de mordedura y venenosos coinciden.
- **GEN-TRA-479 Heridas por mordedura.** Sin discrepancias importantes. El peso bajo de la víctima es un factor de gravedad que el motor no usa.
- **GEN-CIR-508 Infección del Sitio Quirúrgico.** Sin discrepancias: k y pesos coinciden con los criterios de ISQ. Podría sumar cxtipo=orto (implantes) como factor de riesgo.
- **GEN-CIR-514 Lesión por Vendaje.** Sin discrepancias: k = [vendaje]. Podría sumar especie=gato (complicaciones más frecuentes en gatos).
- **GEN-TRA-526 Quemadura de Piel.** s solo tiene despiel. Convendría sumar disn y tos cuando hay inhalación de humo y enlazar con quem=cable o evento=elec (quemadura eléctrica). Las complicaciones sistémicas (shock, hipotermia, sepsis) no suman.
- **GEN-CIR-511 Seroma Posquirúrgico.** Sin discrepancias: las reglas de hqbultoq separan seroma de infección, hernia y hematoma como la literatura.
- **GEN-SIS-217 Shock Hipovolémico.** La regla s_brad=si −20 penaliza la bradicardia, pero en el gato la bradicardia es típica del shock (Reed 2026): limitarla al perro. Las penalizaciones de dist y palp=fluido (−15) bajan el shock en el hemoabdomen traumático o posquirúrgico, que es hipovolémico; revisar si deben aplicarse solo sin trauma ni cirugía.
- **GEN-SIS-285 Shock Séptico.** Coincide en general. En el gato la sepsis suele ser hipotérmica y bradicárdica (Brady 2000; Goggs 2026): fieb tiene 20 y temp=bajo suma 15, pero falta sumar brad o s_brad en gatos. Podría sumar dabd e icter en gatos.
- **GEN-TRA-227 Trauma Craneoencefálico.** s no incluye mios (miosis bilateral, signo de gravedad) ni vest; falta una clave de anisocoria. traumt=mord no suma (18 % de los TCE por ataque de perro; Beltran 2014).
- **PER-TRA-MIS-038 Traumatismo.** s no incluye tlc, hemext, taqp, ment ni paresia, que marcan la gravedad del politrauma (Simpson 2009). Lo demás coincide.
- **GEN-TOX-522 Araneísmo.** k incluye 'despiel' (útil para la reclusa) pero no 'dabd' ni 'temb', que solo pesan en s; para la viuda negra el discriminante es dolor con rigidez y abdomen rígido (palp=difuso), que el motor no premia. 'hemu' (hematuria) se usa como sustituto de pigmenturia por hemólisis.
- **GEN-TOX-477 Envenenamiento ofídico (vipéridos).** k incluye 'expt' y 'colap', que no discriminan; falta 'hinch' (edema facial), que corresponde a la mordedura en la cabeza, la localización más frecuente (Hackett 2002). 'edloc' con peso 25 coincide con la literatura.
- **GEN-TOX-519 Envenenamiento por Serpiente Coral.** k solo tiene 'picad': el diagnóstico depende casi por completo de venanim=serp_c. Faltan en s 'vom' (signo más frecuente, 42 %) y 'hemu' (pigmenturia por hemólisis en 38 % de perros); 'edloc' con peso negativo es coherente. Conviene premiar paresq=asc.
- **GEN-TOX-520 Escorpionismo.** 'edloc' (texto «edema o dolor intenso») pesa 20 y está en k, pero el discriminante clínico es dolor con poco edema: un signo de «dolor local sin edema» separaría mejor el escorpionismo de los vipéridos y los himenópteros.
- **GEN-TOX-478 Exposición tóxica no identificada.** 'midr' en k con peso 10 no discrimina (aparece en sapo, ivermectina, THC, permetrina); 'methb' en k corresponde a paracetamol y nitritos, no a un tóxico desconocido. Es un diagnóstico de exclusión: conviene que el motor lo proponga solo cuando expt está presente y ningún tóxico específico sume.
- **GEN-TOX-471 Intoxicación por AINE.** k incluye 'olig', que aparece tarde (lesión renal en 14 %); falta 'anor' y los signos neurológicos de dosis altas (74 % de los perros tratados con recambio plasmático ingirieron dosis neurotóxicas; Butty 2022).
- **GEN-TOX-234 Intoxicación por Alimentos.** El código GEN-TOX-234 («Intoxicación por alimentos», con xilitol, chocolate, uvas y cebolla en la v3.2) corresponde en el motor solo a metilxantinas (id metilx). Para validar si el código debe renombrarse a metilxantinas o dividirse; la cebolla o el ajo (anemia por cuerpos de Heinz) no tienen entrada en el motor. 'conv' pesa 5 y el signo más frecuente, la agitación, no tiene clave.
- **GEN-TOX-470 Intoxicación por carbamatos / organofosforados.** Coincide con la literatura (fasc 25, mios 20, sial 15). Falta en s 'atax' e 'hipot' para el gato (Klainbart 2022); la debilidad no tiene clave propia y se registra como 'colap'.
- **GEN-TOX-493 Intoxicación por etilenglicol.** Coincide con las dos fases (atax, pupd, olig). 'alurem' y 'patron=kuss' (respiración profunda por acidosis) no tienen peso; crist=oxal (+45) y exppos=garaje (+35) son los discriminantes correctos.
- **GEN-TOX-491 Intoxicación por lactonas macrocíclicas (ivermectina, doramectina).** Coincide con la literatura; falta un signo de ceguera aguda, que es el discriminante frente a marihuana y otros tóxicos con ataxia y midriasis, y una pregunta de raza ABCB1 (el motor tiene razamg para miastenia, pero no para MDR1).
- **GEN-TOX-492 Intoxicación por marihuana (THC).** k coincide con los signos más frecuentes. 'brad' (s 10) contradice la literatura reciente: la taquicardia fue más común (37 %; Binagia 2024); el motor no tiene signo de taquicardia. Falta 'letar' (63 %) y 'vom' (26 %).
- **GEN-TOX-495 Intoxicación por metaldehído.** Falta 'atax' (signo más frecuente, 69 %; Dutil 2023) en k y en s. 'calor' (exposición a calor o ejercicio) se usa como sustituto de hipertermia, lo que puede confundir con golpe de calor: es mejor temp=vhi, que ya suma.
- **GEN-TOX-494 Intoxicación por micotoxinas tremorgénicas.** k coincide (temb 25). Falta 'atax' e 'hiperest', que la literatura describe junto al temblor (Hart 2026). 'vom' en k con peso 10 está sobrevalorado: el vómito se reportó en 1 de 5 perros.
- **GEN-TOX-472 Intoxicación por paracetamol.** Coincide (methb 40, cian 20). 'urtic' (urticaria o edema facial) sirve para el edema facial, pero arrastra puntaje de reacción alérgica. En el perro el discriminante es hepático (icter, hep_lab=alta), que no está en las reglas.
- **GEN-TOX-473 Intoxicación por permetrina en gatos.** Coincide (temb y fasc 25). Falta 'hiperest' (41 %) y 'fieb' (29 %) en s.
- **GEN-TOX-196 Intoxicación por Rodenticidas.** Falta 'letar' (86 % de los sintomáticos; Paulin 2024) y 'taqp'; 'disn' y ausc=sv coinciden con el hemotórax, que es el sitio más frecuente. Conviene premiar tfast=pleural.
- **GEN-TOX-476 Intoxicación por sapo.** Coincide (sial 20, bocaroja 25). 'picad' en k (mordedura de animal venenoso) es discutible: el perro muerde el sapo, no al revés; se mantiene porque el motor agrupa la exposición en venanim. Faltan en s los signos neurológicos no convulsivos (ataxia, estupor), que Roberts 2000 describe como los más comunes.
- **GEN-TOX-475 Intoxicación por uvas o pasas.** Falta 'letar' y 'anor' en s; 'olig' en k aparece tarde (24–72 h) y se asocia a mal pronóstico. El motor no tiene tamarindo ni crémor tártaro en toxt.
- **GEN-TOX-474 Intoxicación por xilitol.** Falta 'letar' (segundo signo más común) y 'atax'. gluc=lo (+20) es el discriminante correcto; conviene una regla con nak=hipok y hep_lab=alta para la forma hepática.
- **GEN-TOX-521 Picaduras de Himenópteros.** Coincide (picad, urtic, edloc, hinch). Falta 'vom' y 'diar' con peso suficiente (41 % con signos digestivos o respiratorios; Chapman 2024) y el antecedente de picadura previa como factor de riesgo.

## Archivos

- Excel: `VetCIE-1_HVCP_Clasificador_v3.3.xlsx` (OneDrive `Documentos/Motor/`; se regenera con `scripts/vetcie/construir_v33.py` a partir de la v3.2 y de `docs/vetcie/datos/`). La v3.2 no se modificó y sigue siendo la versión vigente en `CLAUDE.md` hasta la validación de la Dirección.
- Fichas por capítulo: `docs/vetcie/revision_signos_cap01.md` … `cap18.md`; datos en `docs/vetcie/datos/capNN_f1.json` (motor) y `capNN_f2.json` (fuera del motor).
- Scripts: `scripts/vetcie/verificar_referencias.py`, `revision_md.py`, `construir_v33.py`, `informe_v33.py`, `mapa_signos.py`, `sim_casos.py`, `sim_proxy.mjs`.
