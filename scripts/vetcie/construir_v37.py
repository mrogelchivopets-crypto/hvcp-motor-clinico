# Construye el VetCIE-1 v3.7 a partir de la v3.6 (M72, 27/12/2026): sinónimos nuevos para 12 diagnósticos que los médicos
# escribieron a mano en el cierre sin elegir el código (erlichia, metritis, luxación coxofemoral, raticidas...). Solo se agrega
# texto al final de «Nombre Común / Sinónimos» (Clasificador Principal, columna E) y de «Nombre Común» (Índice Alfabético,
# columna D), y cambia la versión del título y de la portada. Los demás datos y hojas no cambian.
# Uso: python3 scripts/vetcie/construir_v37.py VetCIE_v3.6.xlsx VetCIE_v3.7.xlsx
import sys, openpyxl
ENT, SAL = sys.argv[1:3]
NUEVOS = {
    "PER-INF-HEM-003": "Erliquiosis",
    "GEN-TRA-480": "Luxación coxofemoral; Luxación de cadera",
    "GEN-REP-343": "Metritis",
    "GEN-REP-245": "Metritis posparto",
    "GEN-TRA-524": "herida infectada; púas de puercoespín",
    "PER-TRA-MIS-038": "Traumatismo por caída; Caída de altura",
    "GEN-CIR-508": "Herida quirúrgica inflamada",
    "GEN-URI-335": "Microlitiasis vesical",
    "GEN-TOX-196": "Raticidas; Veneno para ratas",
    "GEN-PAR-002": "Entamoeba histolytica",
    "GEN-PAR-190": "Dirofilaria; Gusano del corazón",
    "GEN-REP-505": "Muerte embrionaria",
}
def junta(v, n): return n if not v else (v if n.lower() in v.lower() else v + "; " + n)
wb = openpyxl.load_workbook(ENT)
ws = wb["Clasificador Principal"]; assert ws.cell(2, 1).value == "Código VetCIE" and ws.cell(2, 5).value == "Nombre Común / Sinónimos"
wi = wb["Índice Alfabético"]; assert wi.cell(2, 2).value == "Código VetCIE" and wi.cell(2, 4).value == "Nombre Común"
hechos = {}
for hoja, cc, cs in ((ws, 1, 5), (wi, 2, 4)):
    for r in range(3, hoja.max_row + 1):
        c = hoja.cell(r, cc).value
        if c in NUEVOS:
            hoja.cell(r, cs).value = junta(hoja.cell(r, cs).value, NUEVOS[c]); hechos[(hoja.title, c)] = hoja.cell(r, cs).value
faltan = [(h.title, c) for h in (ws, wi) for c in NUEVOS if (h.title, c) not in hechos]
if faltan: raise SystemExit(f"códigos no encontrados: {faltan}")
ws.cell(1, 1).value = ws.cell(1, 1).value.replace("3.6", "3.7")
wp = wb["Portada"]; wp["A5"].value = wp["A5"].value.replace("3.6", "3.7")
wb.save(SAL)
for (h, c), v in sorted(hechos.items()): print(h, c, "→", v)
