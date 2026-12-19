# Construye el VetCIE-1 v3.3 a partir de la v3.2 y de docs/vetcie/datos/cap*_f*.json (M66).
# Uso: python3 scripts/vetcie/construir_v33.py VetCIE_v3.2.xlsx VetCIE_v3.3.xlsx
# Cambia solo: la columna J («Signos Clínicos») de los diagnósticos revisados, 11 columnas nuevas (R–AB) en «Clasificador Principal»,
# el título de la hoja y la versión de la portada. No toca códigos, nombres, tratamientos (P) ni pruebas (Q).
import json, sys, glob, copy, openpyxl
from openpyxl.utils import get_column_letter as L
ENT, SAL = sys.argv[1:3]
D = {}
for a in sorted(glob.glob("docs/vetcie/datos/cap*_f*.json")):
    for d in json.load(open(a)): D[d["codigo"]] = d
NUEVAS = [("Reseña típica", "resena", 36), ("Anamnesis clave", "anamnesis", 40), ("Signos de presentación", "presentacion", 40),
          ("Examen físico", "examen", 44), ("Signos discriminantes", "discriminantes", 36), ("Diferenciales y cómo separarlos", "diferenciales", 48),
          ("Laboratorio e imagen esperados", "lab_imagen", 44), ("Claves del motor", "claves_motor", 30), ("Signos sin clave en el motor", "sin_clave", 32),
          ("Referencias de signos", "referencias", 60), ("Estado de revisión", "estado", 22)]
wb = openpyxl.load_workbook(ENT); ws = wb["Clasificador Principal"]
ult = 17 + len(NUEVAS)
h, dato = ws.cell(2, 17), ws.cell(4, 17)
for i, (t, _, w) in enumerate(NUEVAS):
    c = 18 + i; x = ws.cell(2, c); x.value = t
    for a in ("font", "fill", "border", "alignment", "number_format"): setattr(x, a, copy.copy(getattr(h, a)))
    ws.column_dimensions[L(c)].width = w
# filas de capítulo combinadas hasta la última columna nueva
for m in [m for m in list(ws.merged_cells.ranges) if m.min_col == 1 and m.max_col == 17]:
    r = m.min_row; ws.unmerge_cells(str(m)); ws.merge_cells(start_row=r, start_column=1, end_row=r, end_column=ult)
if ws.auto_filter.ref: ws.auto_filter.ref = f"A2:{L(ult)}{ws.max_row}"
t = ws.cell(1, 1).value
if t and "3.2" in t: ws.cell(1, 1).value = t.replace("3.2", "3.3")
hechos, faltan = 0, []
for r in range(4, ws.max_row + 1):
    cod = ws.cell(r, 1).value
    if not cod or not ws.cell(r, 4).value or str(cod).strip().startswith("▶"): continue
    d = D.get(cod)
    if not d: faltan.append(cod); continue
    if d.get("J_nueva"): ws.cell(r, 10).value = d["J_nueva"]
    for i, (_, k, _) in enumerate(NUEVAS):
        v = d.get(k)
        if k == "sin_clave": v = "; ".join(v or [])
        elif k == "referencias": v = "\n".join(f"{x.get('cita', '')}" + (f" · {x['id']}" if x.get("id") else "") for x in (v or []))
        x = ws.cell(r, 18 + i); x.value = v or None
        for a in ("font", "fill", "border", "alignment"): setattr(x, a, copy.copy(getattr(ws.cell(r, 17), a)))
    hechos += 1
p = wb["Portada"]
for row in p.iter_rows():
    for x in row:
        if isinstance(x.value, str) and x.value.startswith("Versión 3.2"): x.value = x.value.replace("Versión 3.2", "Versión 3.3")
wb.save(SAL)
print(json.dumps({"revisados_en_excel": hechos, "sin_revision": faltan}, ensure_ascii=False))
