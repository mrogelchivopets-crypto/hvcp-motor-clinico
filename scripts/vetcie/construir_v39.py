# Construye el VetCIE-1 v3.9 a partir de la v3.8 (validada por la Dirección General el 28/12/2026): marca los duplicados
# del capítulo 02 según la decisión de la Dirección (M73). No se borra ni cambia ningún código: solo se agrega texto al final
# de «Estado de revisión» (Clasificador Principal, columna AB) de los 5 códigos y cambia la versión del título y de la portada.
# En index.html los duplicados cuentan como el preferido (DX_EQUIV) y el buscador los marca (VC_DUP).
# Uso: python3 scripts/vetcie/construir_v39.py VetCIE_v3.8.xlsx VetCIE_v3.9.xlsx
import sys, openpyxl
ENT, SAL = sys.argv[1:3]
F = "Dirección General, 28/12/2026"
MARCA = {
 "GEN-NEO-071": f"código preferido para la neoplasia mamaria (duplicados: GEN-NEO-292, GEN-NEO-461; {F})",
 "GEN-NEO-292": f"duplicado: usar GEN-NEO-071 Neoplasias Mamarias ({F})",
 "GEN-NEO-461": f"duplicado: usar GEN-NEO-071 Neoplasias Mamarias ({F})",
 "GEN-NEO-145": f"código preferido para la neoplasia testicular (duplicado: GEN-NEO-395; {F})",
 "GEN-NEO-395": f"duplicado: usar GEN-NEO-145 Tumor Testicular ({F})",
}
wb = openpyxl.load_workbook(ENT)
ws = wb["Clasificador Principal"]; assert ws.cell(2, 1).value == "Código VetCIE" and ws.cell(2, 28).value == "Estado de revisión"
assert "3.8" in ws.cell(1, 1).value
hechos = {}
for r in range(3, ws.max_row + 1):
    c = ws.cell(r, 1).value
    if c in MARCA:
        v = ws.cell(r, 28).value; ws.cell(r, 28).value = (v + "; " if v else "") + MARCA[c]; hechos[c] = ws.cell(r, 28).value
if set(hechos) != set(MARCA): raise SystemExit(f"códigos no encontrados: {set(MARCA) - set(hechos)}")
ws.cell(1, 1).value = ws.cell(1, 1).value.replace("3.8", "3.9")
wp = wb["Portada"]; wp["A5"].value = wp["A5"].value.replace("3.8", "3.9")
wb.save(SAL)
for c, v in sorted(hechos.items()): print(c, "→", v)
