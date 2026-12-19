# Genera docs/vetcie/revision_signos_capNN.md a partir de docs/vetcie/datos/capNN_f1.json y capNN_f2.json.
# Uso: python3 scripts/vetcie/revision_md.py NN [NN…]
import json, sys, os, glob
NOM = {"01": "Enfermedades Infecciosas y Parasitarias", "02": "Enfermedades Neoplásicas", "03": "Enfermedades de la Sangre y Hematopoyéticas",
       "04": "Enfermedades del Sistema Inmune y Alérgicas", "05": "Enfermedades Endocrinas y Metabólicas", "06": "Enfermedades del Sistema Nervioso",
       "07": "Enfermedades del Ojo y Anexos", "08": "Enfermedades del Oído", "09": "Enfermedades del Sistema Cardiovascular",
       "10": "Enfermedades del Aparato Respiratorio", "11": "Enfermedades del Aparato Digestivo", "12": "Enfermedades Hepatobiliares",
       "13": "Enfermedades del Aparato Urogenital", "14": "Enfermedades de la Piel y Tejido Subcutáneo", "15": "Enfermedades Musculoesqueléticas",
       "16": "Enfermedades de Cavidad Oral y Dental", "17": "Traumatismos, Urgencias y Condiciones Diversas", "18": "Intoxicaciones y Envenenamientos"}
CAMPOS = [("J_nueva", "Signos clínicos (columna J nueva)"), ("resena", "Reseña típica"), ("anamnesis", "Anamnesis clave"), ("presentacion", "Signos de presentación"),
          ("examen", "Examen físico"), ("discriminantes", "Signos discriminantes"), ("diferenciales", "Diferenciales y cómo separarlos"),
          ("lab_imagen", "Laboratorio e imagen esperados"), ("claves_motor", "Claves del motor"), ("notas_motor", "Notas para el motor")]
def md(nn):
    reg = []
    for f, fase in (("f1", "en el motor"), ("f2", "fuera del motor")):
        p = f"docs/vetcie/datos/cap{nn}_{f}.json"
        if os.path.exists(p): reg += [(fase, d) for d in json.load(open(p))]
    if not reg: return None
    est = {}
    for _, d in reg: e = d.get("estado", "pendiente").split(";")[0].strip(); est[e] = est.get(e, 0) + 1
    L = [f"# VetCIE-1 v3.3 · Revisión de signos clínicos · Capítulo {nn}: {NOM.get(nn, '')}", "",
         f"M66. {len(reg)} diagnósticos: " + ", ".join(f"{v} {k}" for k, v in sorted(est.items())) + ".",
         "Frecuencias: frecuente > 50 %, común 20–50 %, ocasional < 20 %; «sin cifra publicada» cuando la literatura no la da.", ""]
    for fase, d in reg:
        L += [f"## {d['codigo']} · {d.get('nombre', '')}", "", f"*{fase} · estado: {d.get('estado', '')}*", ""]
        for k, t in CAMPOS:
            v = d.get(k)
            if v: L += [f"**{t}.** {v}", ""]
        if d.get("lab_retirados_de_J"): L += ["**Salen de la columna J (laboratorio o imagen).** " + "; ".join(d["lab_retirados_de_J"]), ""]
        if d.get("sin_clave"): L += ["**Signos sin clave en el motor.** " + "; ".join(d["sin_clave"]), ""]
        if d.get("referencias"):
            L += ["**Referencias.**", ""] + [f"- {r.get('cita', '')}" + (f" · {r['id']}" if r.get("id") else "") + (f" · {r['uso']}" if r.get("uso") else "") for r in d["referencias"]] + [""]
    open(f"docs/vetcie/revision_signos_cap{nn}.md", "w").write("\n".join(L))
    return len(reg)
if __name__ == "__main__":
    for nn in sys.argv[1:]: print(nn, md(nn))
