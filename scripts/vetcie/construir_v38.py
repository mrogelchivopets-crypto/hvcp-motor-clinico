# Construye el VetCIE-1 v3.8 a partir de la v3.7 (M73, 28/12/2026; caso MC-S22JKB): neoplasias en el cierre.
# - Dos códigos nuevos del capítulo 02 (los números libres siguientes al GEN-NEO-530, el más alto del clasificador):
#   GEN-NEO-531 «Carcinoma de células escamosas cutáneo» y GEN-NEO-532 «Neoplasia maligna con metástasis, primario no determinado»,
#   con la fila completa (columnas M66 incluidas) en «Clasificador Principal», el índice alfabético y la portada.
# - Sinónimos («tumor», «cáncer», nombres histológicos) al final de «Nombre Común / Sinónimos» (columna E) y de «Nombre Común»
#   (índice, columna D) de 10 neoplasias existentes.
# No se borra ni se cambia ningún código (los duplicados mamarios y testiculares quedan como propuesta en CAMBIOS.md).
# Uso: python3 scripts/vetcie/construir_v38.py VetCIE_v3.7.xlsx VetCIE_v3.8.xlsx [vcie_m73.json]
# El tercer argumento (opcional) guarda los códigos, nombres y sinónimos para el catálogo VCIE de index.html.
import sys, copy, json, unicodedata, openpyxl
from openpyxl.worksheet.cell_range import CellRange
ENT, SAL = sys.argv[1:3]
JS = sys.argv[3] if len(sys.argv) > 3 else None
CAP = "Enfermedades Neoplásicas"
LIBROS = ("Vail DM, Thamm DH, Liptak JM. Withrow and MacEwen's Small Animal Clinical Oncology. 6.ª ed. St. Louis: Elsevier; 2020.\n"
          "Ettinger SJ, Feldman EC, Côté E. Textbook of Veterinary Internal Medicine. 9.ª ed. St. Louis: Elsevier; 2024.")
BIBLIO = "Vail, Thamm y Liptak, Withrow & MacEwen's Small Animal Clinical Oncology, 6.ª ed. (2020); Ettinger, Feldman y Côté, Textbook of Veterinary Internal Medicine, 9.ª ed. (2024)."
QX = "• Procedimiento quirúrgico: anestesia disponible (isoflurano, sevoflurano, propofol, ketamina, medetomidina, midazolam); analgesia con morfina/fentanilo"

NUEVOS = [
 {"cod": "GEN-NEO-531", "vc": "Carcinoma de células escamosas cutáneo", "antes": "GEN-NEO-357",  # primero del capítulo (antes de «Epulis»)
  "fila": {
   4: "Carcinoma de Células Escamosas Cutáneo",
   5: "Carcinoma epidermoide; carcinoma espinocelular; CCE; SCC; carcinoma escamoso de piel; carcinoma de células escamosas digital; cáncer de piel",
   6: "Tumor maligno de los queratinocitos de la piel en el plano nasal, el pabellón auricular, los párpados, la piel ventral poco pigmentada, el dígito o el lecho ungueal (subungueal). Lesión costrosa o ulcerada que no cicatriza; localmente invasivo; en el dígito destruye la tercera falange. El carcinoma de células escamosas oral se registra como «Neoplasia oral» (GEN-NEO-503).",
   7: "Exposición crónica a la radiación ultravioleta en piel blanca o poco pigmentada (precedida a menudo por queratosis actínica o carcinoma in situ); el subungueal del perro no se asocia al sol y predomina en razas grandes de pelaje negro.",
   8: "Gatos, perros.",
   9: "Animales adultos y geriátricos. Gato: blanco o con orejas y nariz blancas, con exposición solar; plano nasal, pabellones auriculares y párpados. Perro: razas de piel clara y pelo corto que toman sol (piel ventral); el subungueal, en perros grandes de pelaje negro (Schnauzer gigante, Poodle estándar, Labrador negro, Rottweiler, Gordon setter).",
   10: "Costra, erosión o úlcera en el plano nasal o el borde del pabellón auricular que no cicatriza y crece en semanas o meses; sangrado de la lesión; deformación o pérdida del tejido (nariz, borde de la oreja); en el dígito: cojera, dedo inflamado, uña deformada, rota o caída, secreción o úlcera del lecho ungueal; linfonodos regionales aumentados en la enfermedad avanzada; metástasis a distancia poco frecuente y tardía (Withrow 2020).",
   11: "Biopsia e histopatología (la citología puede orientar); radiografía del dígito (lisis de la tercera falange); aspirado del linfonodo regional; radiografía de tórax para estadificar. En el gato con carcinoma digital, radiografía de tórax: puede ser metástasis de un carcinoma pulmonar.",
   12: "Escisión quirúrgica con márgenes amplios (planectomía nasal, pinnectomía, amputación del dígito); en lesiones superficiales tempranas, crioterapia, radioterapia, terapia fotodinámica o electroquimioterapia; antiinflamatorio no esteroideo como coadyuvante; referir a oncología o cirugía.",
   13: "Limitar la exposición al sol en gatos blancos y perros de piel clara (sobre todo de 10 a 16 h); revisar y biopsiar las costras de la nariz y las orejas que no cicatrizan.",
   14: "No.",
   15: BIBLIO,
   16: "• Biopsia (o citología) y radiografía de tórax y del dígito antes de decidir la cirugía\n" + QX + "\n• Referir a oncología o cirugía",
   17: "• LAB0057 CAAF / citología\n• LAB0001 Hemograma\nNo disponible en HVCP (externo): Biopsia / histopatología.\nImagen: radiografía del dígito y de tórax.",
   18: "Gato adulto o geriátrico blanco o con orejas y nariz blancas, con exposición solar. Perro de piel clara y pelo corto que toma sol; en el dígito, perro grande de pelaje negro (Withrow 2020).",
   19: "Costra o herida en la nariz o la punta de las orejas que no cicatriza, sangra o crece desde hace semanas o meses, a veces tratada sin mejoría como dermatitis o herida; gato que toma sol; en el dígito, cojera progresiva, uña rota o caída, dedo hinchado que no mejora con antibióticos.",
   20: "Consulta por una herida que no cicatriza en la nariz o las orejas, o por cojera con un dedo inflamado o una uña deformada (sin cifras publicadas por signo).",
   21: "Lesión costrosa, erosiva o ulcerada, proliferativa o destructiva, en el plano nasal, el borde del pabellón auricular, los párpados o la piel ventral poco pigmentada; en el dígito, aumento de volumen, uña deformada o ausente, úlcera o secreción del lecho ungueal, dolor; palpar los linfonodos regionales (mandibulares, preescapulares, poplíteos).",
   22: "1) Costra o úlcera que no cicatriza en el plano nasal o las orejas de un gato blanco que toma sol. 2) Dígito inflamado con uña deformada o caída y lisis de la tercera falange en un perro grande de pelaje negro. 3) Crecimiento lento y progresivo a pesar del tratamiento de una supuesta herida o dermatitis.",
   23: "Queratosis actínica o dermatitis solar: eritema y costras sin invasión (puede preceder al carcinoma; la biopsia lo separa); Pénfigo foliáceo o dermatitis inmunomediada: lesiones simétricas y múltiples, pústulas, biopsia; Herida traumática o infectada: cicatriza con el tratamiento; Paroniquia u onicomicosis: varios dedos, sin lisis ósea; Melanoma subungueal: masa pigmentada, biopsia; En el gato, carcinoma digital metastásico de un carcinoma pulmonar: varios dedos, radiografía de tórax.",
   24: "Biopsia incisional o escisional (diagnóstico definitivo); citología del linfonodo regional; radiografía del dígito con lisis de la tercera falange; radiografía de tórax (tres proyecciones) para metástasis o, en el gato, para el carcinoma pulmonar primario; hemograma y química antes de la anestesia.",
   25: "bulto, erup, hemext, cojera, linfad; curso=cr",
   26: "Costra o úlcera que no cicatriza en el plano nasal o el pabellón auricular; Uña deformada, rota o caída; Lisis de la tercera falange",
   27: LIBROS,
   28: "revisado y para validar",
  }},
 {"cod": "GEN-NEO-532", "vc": "Neoplasia maligna con metástasis, primario no determinado", "antes": "GEN-NEO-292",  # antes de «Neoplasia Mamaria»
  "fila": {
   4: "Neoplasia Maligna con Metástasis, Primario No Determinado",
   5: "Metástasis; enfermedad metastásica; carcinomatosis; metástasis pulmonares; cáncer",
   6: "Neoplasia maligna con diseminación demostrada (nódulos pulmonares, hepáticos o esplénicos, lesiones óseas, efusión neoplásica, carcinomatosis) cuyo tumor primario no se identificó o no se estudió. Si el primario se conoce, se registra el primario como diagnóstico y la extensión de la neoplasia en el cierre.",
   7: "Carcinomas (mamario, pulmonar, de células escamosas, de glándulas apocrinas, de tiroides, de vías urinarias), hemangiosarcoma, melanoma, osteosarcoma y otros sarcomas; el linfoma se registra con su propio código.",
   8: "Perros, gatos.",
   9: "Animales geriátricos; en perras enteras o esterilizadas tarde, sobre todo por carcinoma mamario.",
   10: "Pérdida de peso, anorexia y letargo; tos, taquipnea o disnea (metástasis pulmonares o efusión pleural); distensión abdominal (efusión o masas); cojera o dolor óseo (metástasis óseas); linfonodos aumentados; a veces hipercalcemia paraneoplásica o tumor primario palpable (mama, piel, boca, dígito).",
   11: "Radiografía de tórax en tres proyecciones (patrón nodular intersticial); ecografía abdominal; citología de nódulos o efusiones; búsqueda del primario (examen de mamas, piel, boca, dígitos, linfonodos); tomografía; histopatología o necropsia.",
   12: "Paliativo según la calidad de vida: analgesia; toracocentesis o abdominocentesis si hay efusión; prednisolona o antiinflamatorio no esteroideo; quimioterapia paliativa según el tipo celular; referir a oncología.",
   13: "Revisión y extirpación temprana de los tumores primarios; esterilización temprana de las perras (carcinoma mamario).",
   14: "No.",
   15: BIBLIO,
   16: "• Analgesia según dolor; toracocentesis o abdominocentesis si hay efusión\n• Citología de nódulos o efusiones y búsqueda del tumor primario\n• Referir a oncología; cuidados paliativos",
   17: "• LAB0057 CAAF / citología (aspirado o efusión)\n• LAB0001 Hemograma\n• LAB0056 Calcio\nImagen: radiografía de tórax, ecografía abdominal.",
   18: "Perro o gato geriátrico; perra entera o esterilizada tarde con tumores mamarios (Withrow 2020).",
   19: "Tumor extirpado antes o masa sin estudiar (mama, piel, boca, dígito); pérdida de peso progresiva, decaimiento, tos o respiración rápida, abdomen que crece, cojera sin trauma.",
   20: "Consulta por pérdida de peso y decaimiento, tos o dificultad respiratoria, o abdomen distendido en un paciente geriátrico (sin cifras publicadas por signo).",
   21: "Condición corporal baja; masa palpable en mamas, piel, boca o dígitos; linfonodos aumentados; sonidos pulmonares disminuidos en la efusión pleural; hepatomegalia o esplenomegalia irregular; onda de líquido abdominal; dolor óseo.",
   22: "1) Nódulos múltiples en la radiografía de tórax o en la ecografía abdominal. 2) Antecedente de tumor maligno o masa sin estudiar. 3) Paciente geriátrico con pérdida de peso y signos respiratorios o abdominales.",
   23: "Neoplasia primaria con el sitio identificado: registrar el primario (p. ej., «Neoplasia Pulmonar», «Neoplasia Mamaria») y la extensión; Linfoma multicéntrico: linfonodos generalizados, citología; Neumonía o enfermedad fúngica: fiebre, patrón alveolar o miliar, citología; Hemangiosarcoma: masa esplénica o cardíaca con hemoabdomen o hemopericardio.",
   24: "Radiografía de tórax con nódulos; ecografía abdominal con nódulos hepáticos o esplénicos o efusión; citología con células neoplásicas; anemia o hipercalcemia posibles; histopatología o necropsia para el diagnóstico definitivo.",
   25: "pesop, anor, letar, tos, disn, dist, cojera, linfad",
   26: "Nódulos pulmonares en la radiografía; Nódulos hepáticos o esplénicos en la ecografía; Antecedente de tumor maligno",
   27: LIBROS,
   28: "revisado y para validar",
  }},
]

SINONIMOS = {
 "GEN-NEO-503": "carcinoma de células escamosas oral; carcinoma epidermoide oral; carcinoma amigdalino; CCE oral; SCC; tumor oral; cáncer oral",
 "GEN-NEO-165": "Tumor de piel; tumor cutáneo; cáncer de piel; carcinoma basocelular; tricoblastoma; adenoma sebáceo; histiocitoma; lipoma",
 "GEN-NEO-260": "Tumor pulmonar; cáncer de pulmón; carcinoma pulmonar; adenocarcinoma pulmonar; carcinoma broncoalveolar; masa pulmonar",
 "GEN-NEO-120": "Sarcoma de partes blandas; tumor de tejidos blandos; cáncer de tejidos blandos; hemangiopericitoma; tumor de la vaina nerviosa periférica; liposarcoma; sarcoma asociado al sitio de inyección",
 "GEN-NEO-378": "Tumor óseo; cáncer de hueso; sarcoma osteogénico; osteosarcoma apendicular",
 "GEN-NEO-382": "Melanoma; tumor melanocítico; melanoma oral; melanoma digital; melanoma subungueal",
 "GEN-NEO-187": "Mastocitoma; tumor de mastocitos; tumor de células cebadas; MCT; tumor de piel",
 "GEN-NEO-202": "Tumor hepático; cáncer de hígado; carcinoma hepatocelular; adenoma hepatocelular; colangiocarcinoma; masa hepática",
 "GEN-NEO-212": "Tumor esplénico; tumor del bazo; cáncer de bazo; masa esplénica",
 "GEN-NEO-157": "Linfoma; linfosarcoma; linfoma canino; tumor de ganglios; cáncer de ganglios linfáticos",
}

def junta(v, n): return n if not v else (v if n.lower() in v.lower() else v + "; " + n)
def norm(t): return unicodedata.normalize("NFD", str(t)).encode("ascii", "ignore").decode().lower()

def insertar(ws, fila, ult, molde):
    """Inserta una fila antes de «fila» con el formato de la fila «molde» (índice previo a la inserción); corre combinaciones y alturas."""
    alturas = {r: ws.row_dimensions[r].height for r in range(fila, ws.max_row + 1)}
    merges = [CellRange(str(m)) for m in ws.merged_cells.ranges]
    for m in merges: ws.unmerge_cells(str(m))
    ws.insert_rows(fila)
    for m in merges:
        if m.min_row >= fila: m.shift(row_shift=1)
        ws.merge_cells(str(m))
    for r in sorted(alturas, reverse=True): ws.row_dimensions[r + 1].height = alturas[r]
    src = molde + 1 if molde >= fila else molde
    ws.row_dimensions[fila].height = ws.row_dimensions[src].height
    for c in range(1, ult + 1):
        a, b = ws.cell(src, c), ws.cell(fila, c)
        for at in ("font", "fill", "border", "alignment", "number_format", "protection"): setattr(b, at, copy.copy(getattr(a, at)))

wb = openpyxl.load_workbook(ENT)
ws = wb["Clasificador Principal"]; assert ws.cell(2, 1).value == "Código VetCIE" and ws.cell(2, 5).value == "Nombre Común / Sinónimos" and ws.cell(2, 28).value == "Estado de revisión"
wi = wb["Índice Alfabético"]; assert [wi.cell(2, c).value for c in (2, 3, 4, 5)] == ["Código VetCIE", "Nombre Oficial", "Nombre Común", "Capítulo"]
assert "3.7" in ws.cell(1, 1).value

# 1) Sinónimos de neoplasias existentes
hechos = {}
for hoja, cc, cs in ((ws, 1, 5), (wi, 2, 4)):
    for r in range(3, hoja.max_row + 1):
        c = hoja.cell(r, cc).value
        if c in SINONIMOS:
            hoja.cell(r, cs).value = junta(hoja.cell(r, cs).value, SINONIMOS[c]); hechos[(hoja.title, c)] = hoja.cell(r, cs).value
faltan = [(h.title, c) for h in (ws, wi) for c in SINONIMOS if (h.title, c) not in hechos]
if faltan: raise SystemExit(f"códigos no encontrados: {faltan}")

# 2) Códigos nuevos
for N in NUEVOS:
    cod, F = N["cod"], dict(N["fila"])
    assert not any(ws.cell(r, 1).value == cod for r in range(1, ws.max_row + 1)), f"{cod} ya existe"
    F.update({1: cod, 2: "02", 3: CAP})
    assert sorted(F) == list(range(1, 29)), f"{cod}: faltan columnas {set(range(1, 29)) - set(F)}"
    pos = next(r for r in range(4, ws.max_row + 1) if ws.cell(r, 1).value == N["antes"])
    insertar(ws, pos, 28, pos)  # formato de la fila de neoplasia que queda debajo (no del separador del capítulo)
    for c, v in F.items(): ws.cell(pos, c).value = v
    # índice alfabético: orden por nombre oficial sin tildes
    clave = norm(F[4])
    pi = next((r for r in range(3, wi.max_row + 1) if wi.cell(r, 2).value and norm(wi.cell(r, 3).value) > clave), wi.max_row + 1)
    insertar(wi, pi, 7, pi)
    for c, v in enumerate([None, cod, F[4], F[5], "02", CAP, "No."], 1): wi.cell(pi, c).value = v
    print("nuevo", cod, "fila", pos, "índice", pi)
n = 0
for r in range(3, wi.max_row + 1):
    if wi.cell(r, 2).value: n += 1; wi.cell(r, 1).value = n
if ws.auto_filter.ref: ws.auto_filter.ref = f"A2:AB{ws.max_row}"
ws.cell(1, 1).value = ws.cell(1, 1).value.replace("3.7", "3.8")

# 3) Portada: cuentas y versión
wp = wb["Portada"]
assert wp["G11"].value == 32 and wp["G28"].value == 357, (wp["G11"].value, wp["G28"].value)
wp["G11"].value = 34; wp["G28"].value = 359
wp["A5"].value = wp["A5"].value.replace("3.7", "3.8")
wb.save(SAL)
print("total índice", n)
for (h, c), v in sorted(hechos.items()): print(h, c, "→", v)
if JS:
    json.dump({"nuevos": [[N["cod"], N["vc"], N["fila"][5], "02"] for N in NUEVOS], "sinonimos": SINONIMOS}, open(JS, "w"), ensure_ascii=False, indent=1)
