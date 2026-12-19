# Construye el VetCIE-1 v3.4 a partir de la v3.3 (M67): agrega el código nuevo GEN-NEO-530 «Neoplasia intracraneal»
# (fila completa en «Clasificador Principal», índice alfabético y portada). La columna P se alinea después con
# scripts/vetcie/alinear_columnaP.py usando el motor ya actualizado.
# Uso: python3 scripts/vetcie/construir_v34.py VetCIE_v3.3.xlsx VetCIE_v3.4_sinP.xlsx
import sys, copy, openpyxl
from openpyxl.worksheet.cell_range import CellRange
ENT, SAL = sys.argv[1:3]
COD = "GEN-NEO-530"
REF = ("Snyder JM, Shofer FS, Van Winkle TJ, Massicotte C. Canine intracranial primary neoplasia: 173 cases (1986-2003). J Vet Intern Med. 2006;20(3):669-675 · PMID:16734106; DOI:10.1892/0891-6640(2006)20[669:cipnc]2.0.co;2\n"
       "Troxel MT, Vite CH, Van Winkle TJ, et al. Feline intracranial neoplasia: retrospective review of 160 cases (1985-2001). J Vet Intern Med. 2003;17(6):850-859 · PMID:14658723; DOI:10.1111/j.1939-1676.2003.tb02525.x\n"
       "Bagley RS, Gavin PR, Moore MP, et al. Clinical signs associated with brain tumors in dogs: 97 cases (1992-1997). J Am Vet Med Assoc. 1999;215(6):818-819 · PMID:10496135")
FILA = {
 1: COD, 2: "02", 3: "Enfermedades Neoplásicas", 4: "Neoplasia Intracraneal",
 5: "Tumor cerebral; meningioma; glioma",
 6: "Tumor primario del encéfalo o de sus meninges (meningioma, glioma, tumor de plexos coroideos, linfoma del sistema nervioso) o secundario (metástasis o extensión de un tumor vecino). Produce signos neurológicos progresivos según su localización.",
 7: "Primaria: meningioma (45 % en perros, 58 % en gatos), astrocitoma y oligodendroglioma (perro), linfoma (14 % en gatos), tumores hipofisarios. Secundaria: metástasis o extensión directa.",
 8: "Perros, gatos.",
 9: "Animales mayores: mediana de 9 años en perros (95 % ≥ 5 años; Bagley 1999); 11.3 ± 3.8 años en gatos (Troxel 2003). Poco frecuente en perros menores de 5 años.",
 10: "Convulsiones, el signo de presentación más frecuente en perros (Snyder 2006; Bagley 1999); alteración de la conciencia (26 %), marcha en círculos (22.5 %) y convulsiones (22.5 %) en gatos, en los que el 21 % no tiene signos neurológicos específicos (Troxel 2003); ataxia, inclinación de cabeza, cambios de conducta, ceguera aparente; curso progresivo.",
 11: "Resonancia magnética o tomografía; radiografía de tórax y ecografía abdominal antes de la imagen avanzada (otra neoplasia en el 23 % de los perros; Snyder 2006); histopatología.",
 12: "Control de las convulsiones; prednisolona para el edema peritumoral; manitol si hay hipertensión intracraneal; cirugía, radioterapia o quimioterapia según el tipo (referir).",
 13: "—", 14: "No.",
 15: "Snyder 2006 (J Vet Intern Med); Troxel 2003 (J Vet Intern Med); Bagley 1999 (J Am Vet Med Assoc).",
 18: "Perro o gato mayor (perro mediana 9 años, 95 % ≥ 5 años; gato 11.3 ± 3.8 años).",
 19: "Primera convulsión después de los 4–5 años; cambios de conducta o de la marcha progresivos en semanas o meses; sin fiebre ni antecedente infeccioso.",
 20: "Convulsiones (signo más frecuente en el perro); en el gato alteración de la conciencia, marcha en círculos y convulsiones.",
 21: "Déficits neurológicos asimétricos o focales entre crisis (propiocepción, amenaza, nervios craneales); temperatura normal.",
 22: "1) Edad ≥ 5 años (perro) o gato mayor. 2) Primera convulsión en adulto con déficits interictales. 3) Curso progresivo sin fiebre.",
 23: "Epilepsia idiopática: inicio entre 6 meses y 6 años, examen interictal normal; meningoencefalitis: perro joven a mediano, curso de días, puede haber fiebre o dolor cervical; trastornos metabólicos: glucosa, calcio, amonio.",
 24: "Resonancia o tomografía: masa intracraneal; radiografía de tórax y ecografía abdominal para buscar otra neoplasia; hemograma y química para descartar causas metabólicas.",
 25: "conv, ment, atax, vest, paresia, propio, ceguera; edad=e3|e4|e5",
 26: "Cambios de conducta progresivos",
 27: REF,
 28: "revisado y para validar",
}
wb = openpyxl.load_workbook(ENT)

def insertar(ws, fila, ult):
    """Inserta una fila antes de «fila», con el formato de la fila anterior, y corre combinaciones, alturas y filtro."""
    alturas = {r: ws.row_dimensions[r].height for r in range(fila, ws.max_row + 1)}
    merges = [CellRange(str(m)) for m in ws.merged_cells.ranges]
    for m in merges: ws.unmerge_cells(str(m))
    ws.insert_rows(fila)
    for m in merges:
        if m.min_row >= fila: m.shift(row_shift=1)
        ws.merge_cells(str(m))
    for r in sorted(alturas, reverse=True): ws.row_dimensions[r + 1].height = alturas[r]
    ws.row_dimensions[fila].height = ws.row_dimensions[fila - 1].height
    for c in range(1, ult + 1):
        a, b = ws.cell(fila - 1, c), ws.cell(fila, c)
        for at in ("font", "fill", "border", "alignment", "number_format", "protection"): setattr(b, at, copy.copy(getattr(a, at)))

# Clasificador Principal: orden alfabético dentro del capítulo 02 (después de «Neoplasia Hepática»)
ws = wb["Clasificador Principal"]
assert not any(ws.cell(r, 1).value == COD for r in range(1, ws.max_row + 1)), "el código ya existe"
pos = next(r for r in range(4, ws.max_row + 1) if ws.cell(r, 1).value == "GEN-NEO-202") + 1
assert ws.cell(pos, 4).value == "Neoplasia Mamaria"
insertar(ws, pos, 28)
q = next(r for r in range(4, ws.max_row + 1) if ws.cell(r, 1).value == "GEN-NEU-126")
FILA[17] = ws.cell(q, 17).value  # mismas pruebas que la meningoencefalitis en el motor (lab compartido)
for c, v in FILA.items(): ws.cell(pos, c).value = v
if ws.auto_filter.ref: ws.auto_filter.ref = f"A2:AB{ws.max_row}"
ws.cell(1, 1).value = ws.cell(1, 1).value.replace("3.3", "3.4")

# Índice alfabético
wi = wb["Índice Alfabético"]
pi = next(r for r in range(3, wi.max_row + 1) if wi.cell(r, 2).value == "GEN-NEO-202") + 1
insertar(wi, pi, 7)
for c, v in enumerate([None, COD, "Neoplasia Intracraneal", "Tumor cerebral; meningioma; glioma", "02", "Enfermedades Neoplásicas", "No."], 1):
    wi.cell(pi, c).value = v
n = 0
for r in range(3, wi.max_row + 1):
    if wi.cell(r, 2).value: n += 1; wi.cell(r, 1).value = n

# Portada
wp = wb["Portada"]
assert wp["G11"].value == 31 and wp["G28"].value == 356
wp["G11"].value = 32; wp["G28"].value = 357
wp["A5"].value = wp["A5"].value.replace("3.3", "3.4")
wb.save(SAL)
print("fila", pos, "índice", pi, "total índice", n)
