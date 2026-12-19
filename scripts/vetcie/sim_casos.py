# Arma los casos de la simulación sustituta v3.2 frente a v3.3 (M66). Uso: python3 scripts/vetcie/sim_casos.py v3.2.xlsx motor.json casos.json
# motor.json: {"DX":[{id,c,sp}], "EQ":{…}} (exportado de index.html). Modo D = signos del texto de J (mismo diccionario en las dos versiones);
# modo E = claves del motor escritas en la revisión (solo v3.3).
import json, sys, glob, re, openpyxl, os
sys.path.insert(0, os.path.dirname(__file__)); from mapa_signos import claves
X, MJ, OUT = sys.argv[1:4]; M = json.load(open(MJ)); EQ = M["EQ"]
ids = {}
for d in M["DX"]:
    for c in {d["c"], EQ.get(d["c"], d["c"])}: ids.setdefault(c, []).append(d)
SIG = set(M["SIGNS"]); EXK = {"muc", "tllc", "pulso", "card", "pulm", "temp", "fc", "fr", "vej", "dolor", "cc", "abm", "mam", "linf", "ecto", "gluc", "dh"}
D = {}
for a in glob.glob("docs/vetcie/datos/cap*_f1.json"):
    for d in json.load(open(a)): D[d["codigo"]] = d
def parse(cm):
    s, ans, ex = set(), {}, {}
    for t in re.split(r"[,;]", cm or ""):
        t = t.strip().strip(".")
        if "=" in t:
            k, v = [x.strip() for x in t.split("=", 1)]; v = re.split(r"[/| ]", v)[0]
            (ex if k in EXK else ans)[k] = v
        elif t in SIG: s.add(t)
    return s, ans, ex
ws = openpyxl.load_workbook(X)["Clasificador Principal"]; C = []
for r in range(4, ws.max_row + 1):
    cod = ws.cell(r, 1).value
    if cod not in ids: continue
    dx = ids[cod]; esp = "c" if any("c" in d["sp"] for d in dx) else "f"; lid = [d["id"] for d in dx]
    C.append({"id": cod, "ver": "3.2", "modo": "D", "dx": lid, "esp": esp, "signs": sorted(claves(ws.cell(r, 10).value))})
    d = D.get(cod)
    if d:
        C.append({"id": cod, "ver": "3.3", "modo": "D", "dx": lid, "esp": esp, "signs": sorted(claves(d.get("J_nueva")))})
        s, ans, ex = parse(d.get("claves_motor")); top = {k: ans.pop(k) for k in ("edad", "sexo", "hemo") if k in ans}
        if ans.get("especie") in ("c", "f"): esp = ans.pop("especie")
        C.append({"id": cod, "ver": "3.3", "modo": "E", "dx": lid, "esp": esp, "signs": sorted(s), "ans": ans, "ex": ex, **top})
json.dump(C, open(OUT, "w"), ensure_ascii=False); print(len(C), "casos")
