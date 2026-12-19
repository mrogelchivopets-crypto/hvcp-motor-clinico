# Construye el VetCIE-1 v3.5 a partir de la v3.4: agrega a la columna Y («Claves del motor») los 8 signos que creó M67
# (taquic, polaq, estorn, propio, ceguera, hifema, horner, miocl) y los quita de la columna Z («Signos sin clave en el motor»).
# Un signo nuevo entra en la Y de un código si:
#   a) la columna Z de esa fila lo nombraba (el signo deja de estar «sin clave»), o
#   b) el motor le da peso positivo en el diagnóstico con ese código (nuevos.json, sacado del motor 2026-12-19a).
# No cambia ninguna otra columna ni hoja (salvo la versión del título y de la portada).
# Uso: python3 scripts/vetcie/construir_v35.py VetCIE_v3.4.xlsx docs/vetcie/datos/m67_signos_nuevos_motor.json VetCIE_v3.5.xlsx [informe.json]
import sys, re, json, openpyxl
ENT, NUE, SAL = sys.argv[1:4]
INF = sys.argv[4] if len(sys.argv) > 4 else None
ORDEN = ["taquic", "polaq", "estorn", "propio", "ceguera", "hifema", "horner", "miocl"]
RX = {"taquic": r"taquicard", "polaq": r"polaquiur|micciones? frecuentes", "estorn": r"estornud",
      "propio": r"propiocep", "ceguera": r"ceguera|p[eé]rdida de (la )?visi[oó]n|d[eé]ficit de amenaza|respuesta de amenaza",
      "hifema": r"hifema|hipopion|uve[ií]tis", "horner": r"horner", "miocl": r"mioclon"}
# Signos que el texto nombra pero que no son el signo del motor (se dejan en Z sin agregar la clave)
EXCLUIR = [r"estornudo inverso", r"fase postictal"]
# Ítems que el signo nuevo cubre solo en parte: queda en Z lo que sigue sin clave
RESTO = {"Uveítis o coriorretinitis": "Coriorretinitis", "Coriorretinitis o uveítis": "Coriorretinitis",
         "Hemorragias de retina o hifema": "Hemorragias de retina", "Uveítis o hemorragias de retina": "Hemorragias de retina",
         "Ceguera aguda o hemorragia retiniana (hipertensión)": "Hemorragia retiniana (hipertensión)",
         "Soplo anémico con taquicardia": "Soplo anémico", "Taquicardia con ruidos cardíacos apagados": "Ruidos cardíacos apagados",
         "Ceguera central con reflejos pupilares normales": "Reflejos pupilares normales (ceguera central)"}
mot = {}
for d in json.load(open(NUE))["dx"]:
    for k, v in d["s"].items():
        if v > 0: mot.setdefault(d["c"], set()).add(k)

def claves_en(y):
    return {t.strip().split(" ")[0] for t in (y or "").split(";")[0].split(",") if t.strip()}

def agregar(y, nuevas):
    if not nuevas: return y
    if not y: return ", ".join(nuevas)
    partes = y.split(";", 1)
    cab = partes[0].rstrip()
    cab = (cab + ", " if cab else "") + ", ".join(nuevas)
    return cab + (";" + partes[1] if len(partes) > 1 else "")

wb = openpyxl.load_workbook(ENT); ws = wb["Clasificador Principal"]
assert ws.cell(2, 25).value == "Claves del motor" and ws.cell(2, 26).value == "Signos sin clave en el motor"
inf = []
for r in range(4, ws.max_row + 1):
    cod = ws.cell(r, 1).value
    if not cod or not re.match(r"^[A-Z]{3}-", str(cod)): continue
    y, z = ws.cell(r, 25).value, ws.cell(r, 26).value
    ya = claves_en(y); por_z, nz, movidos = set(), [], []
    for it in [t for t in (z or "").split("; ") if t.strip()]:
        hall = [k for k, p in RX.items() if re.search(p, it, re.I)]
        if not hall or any(re.search(e, it, re.I) for e in EXCLUIR): nz.append(it); continue
        por_z.update(hall); movidos.append(it)
        if it in RESTO: nz.append(RESTO[it])
    por_m = mot.get(cod, set())
    nuevas = [k for k in ORDEN if (k in por_z or k in por_m) and k not in ya]
    if not nuevas and not movidos: continue
    ws.cell(r, 25).value = agregar(y, nuevas)
    ws.cell(r, 26).value = "; ".join(nz) or None
    inf.append({"codigo": cod, "nombre": ws.cell(r, 4).value, "agregadas": nuevas,
                "por_columna_Z": sorted(por_z & set(nuevas)), "por_peso_del_motor": sorted((por_m - por_z) & set(nuevas)),
                "salen_de_Z": movidos, "quedan_en_Z": [RESTO[m] for m in movidos if m in RESTO]})
ws.cell(1, 1).value = ws.cell(1, 1).value.replace("3.4", "3.5")
wp = wb["Portada"]; wp["A5"].value = wp["A5"].value.replace("3.4", "3.5")
wb.save(SAL)
if INF: json.dump(inf, open(INF, "w"), ensure_ascii=False, indent=1)
print(len(inf), "filas;", sum(len(x["agregadas"]) for x in inf), "claves agregadas;", sum(len(x["salen_de_Z"]) for x in inf), "ítems salen de Z")
