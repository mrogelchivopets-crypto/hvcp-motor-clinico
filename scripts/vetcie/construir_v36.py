# Construye el VetCIE-1 v3.6 a partir de la v3.5: la Dirección General validó el 19/12/2026 los diagnósticos que la
# revisión dejó «para validar» (M66 y M67). Solo cambia la columna AB («Estado de revisión») de esas filas y la versión
# del título y de la portada. Uso: python3 scripts/vetcie/construir_v36.py VetCIE_v3.5.xlsx VetCIE_v3.6.xlsx
import sys, openpyxl
ENT, SAL = sys.argv[1:3]
V = "validado por la Dirección (19/12/2026)"
CAMBIO = {"revisado; para validar por la Dirección": "revisado; " + V,
          "revisado con poca evidencia; para validar por la Dirección": "revisado con poca evidencia; " + V,
          "revisado y para validar": "revisado; " + V}
wb = openpyxl.load_workbook(ENT); ws = wb["Clasificador Principal"]
assert ws.cell(2, 28).value == "Estado de revisión"
n = 0
for r in range(4, ws.max_row + 1):
    e = ws.cell(r, 28).value
    if e in CAMBIO: ws.cell(r, 28).value = CAMBIO[e]; n += 1
    elif e and "validar" in e: raise SystemExit(f"estado no previsto en la fila {r}: {e}")
ws.cell(1, 1).value = ws.cell(1, 1).value.replace("3.5", "3.6")
wp = wb["Portada"]; wp["A5"].value = wp["A5"].value.replace("3.5", "3.6")
wb.save(SAL); print(n, "estados validados")
