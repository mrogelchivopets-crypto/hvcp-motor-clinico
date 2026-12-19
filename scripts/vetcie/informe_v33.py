# Cifras del informe M66 (VetCIE-1 v3.3): estados, signos de J antes/después, laboratorio retirado, referencias,
# lista para validar, signos sin clave agrupados y notas para el motor. Uso: python3 scripts/vetcie/informe_v33.py v3.2.xlsx salida.json
import json, glob, re, sys, collections, unicodedata, openpyxl
X, OUT = sys.argv[1:3]
D = {}
for a in sorted(glob.glob("docs/vetcie/datos/cap*_f*.json")):
    cap, fase = re.search(r"cap(\d+)_(f\d)", a).groups()
    for d in json.load(open(a)): d["cap"], d["fase"] = cap, fase; D[d["codigo"]] = d
ws = openpyxl.load_workbook(X, read_only=True)["Clasificador Principal"]
J32 = {r[0]: r[9] for r in ws.iter_rows(min_row=3, values_only=True) if r[0] and r[9]}
n32 = lambda t: len([x for x in re.split(r"[,;.]", t or "") if x.strip()])
def n33(t):  # signos de la J nueva: sin paréntesis, separados por «;» o «,», sin los segmentos que solo dan la frecuencia
    t = re.sub(r"\([^()]*\)", "", re.sub(r"\([^()]*\)", "", t or ""))
    return len([x for x in re.split(r"[;,.]", t) if x.strip() and not re.match(r"\s*(frecuente|com[uú]n|ocasional|sin cifra|raro|rara|muy frecuente)\b", x.strip(), re.I)])
def norm(s): return "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn")
GRUPOS = [("Taquicardia", r"taquicard"), ("Estornudos", r"estornud"), ("Polaquiuria", r"polaquiur|micciones frecuentes"), ("Epífora", r"epifora|lagrim"),
  ("Pigmenturia u orina oscura", r"pigmentur|orina (roja|oscura|cafe)|hemoglobinur|mioglobinur"), ("Déficits propioceptivos", r"propiocep"),
  ("Atrofia o condición muscular baja", r"atrofia muscular|condicion muscular"), ("Ceguera o pérdida de visión", r"ceguera|perdida de (la )?vision|choca con"),
  ("Blefaroespasmo", r"blefaroesp"), ("Hifema o uveítis", r"hifema|uveitis|coriorretin"), ("Marcha rígida o rigidez", r"rigid|envarad"),
  ("Trismo (no abre la boca)", r"trismo|abrir la boca"), ("Megaesófago o regurgitación", r"megaesof"), ("Respiración con boca abierta", r"boca abierta"),
  ("Tos a la palpación traqueal", r"palpa\w* (la )?traque|traque\w* .*palpa"), ("Ritmo de galope", r"galope"), ("Mioclonías", r"mioclon"),
  ("Lamido genital", r"lamido genital|lamido de (la )?vulva|lamido del pene"), ("Periuria o vocaliza al orinar", r"periuria|fuera del lugar|vocaliza al orinar"),
  ("Hepatomegalia o esplenomegalia palpable", r"hepatomegalia|esplenomegalia"), ("Equimosis", r"equimosis"), ("Disfonía o cambio de voz", r"disfonia|cambio .*voz|ladrido"),
  ("Parálisis facial", r"paralisis facial"), ("Síndrome de Horner", r"horner"), ("Moco en heces o colitis", r"moco"), ("Disquecia o dolor al defecar", r"disquecia|dolor al defecar"),
  ("Vermes o segmentos en heces", r"vermes|segmentos de tenia|proglot"), ("Infecciones recurrentes", r"infecciones recurrentes"),
  ("Retraso del crecimiento", r"retraso del crecimiento"), ("Polifagia", r"polifag"), ("Sobrepeso u obesidad", r"sobrepeso|obesidad"),
  ("Contagio en personas o animales de la casa", r"personas|zoonos|contagio"), ("Exposición a fármaco o vacuna reciente", r"farmaco|vacuna"),
  ("Enfisema o crepitación subcutánea", r"enfisema|crepitacion subcut"), ("Sacudidas de cabeza o secreción ótica", r"sacudid|otica|cerumen"),
  ("Hiporreflexia", r"hiporreflex|arreflex"), ("Renuencia a saltar o subir escaleras", r"saltar|escaleras"), ("Pulgas visibles", r"pulga")]
gr = collections.defaultdict(set); otros = collections.Counter()
for c, d in D.items():
    for s in d.get("sin_clave") or []:
        k = next((g for g, rx in GRUPOS if re.search(rx, norm(s))), None)
        if k: gr[k].add(c)
        else: otros[s] += 1
refs = collections.Counter(); refcod = collections.defaultdict(set)
for c, d in D.items():
    for r in d.get("referencias") or []:
        k = (r.get("id") or r.get("cita", "")[:60]).split(";")[0].strip(); refs[k] += 1; refcod[k].add(r.get("cita", "")[:140])
est = collections.Counter(d["estado"] for d in D.values())
res = {"total": len(D), "estados": est, "estados_por_fase": {f: collections.Counter(d["estado"] for d in D.values() if d["fase"] == f) for f in ("f1", "f2")},
  "signos_J": {"antes": round(sum(n32(J32.get(c)) for c in D) / len(D), 2), "despues": round(sum(n33(d.get("J_nueva")) for d in D.values()) / len(D), 2),
               "fuera_4_10": [c for c, d in D.items() if not 4 <= n33(d.get("J_nueva")) <= 10]},
  "lab_retirados": [(c, D[c]["nombre"], x) for c in D for x in D[c].get("lab_retirados_de_J") or []],
  "refs_total": sum(refs.values()), "refs_unicas": len(refs), "refs_top": [(k, n, sorted(refcod[k])[0]) for k, n in refs.most_common(25)],
  "validar": [(c, d["nombre"], d["cap"], d["fase"], d["estado"]) for c, d in sorted(D.items(), key=lambda x: (x[1]["cap"], x[0])) if "validar" in d["estado"]],
  "sin_clave_grupos": sorted([(g, len(v), sorted(v)) for g, v in gr.items()], key=lambda x: -x[1]), "sin_clave_otros": otros.most_common(30),
  "notas_motor": [(c, d["nombre"], d["notas_motor"]) for c, d in D.items() if d["fase"] == "f1" and d.get("notas_motor")]}
json.dump(res, open(OUT, "w"), ensure_ascii=False, indent=1)
print(json.dumps({k: res[k] for k in ("total", "estados", "signos_J", "refs_total", "refs_unicas")}, ensure_ascii=False))
print(len(res["lab_retirados"]), "lab;", len(res["validar"]), "validar;", [(g, n) for g, n, _ in res["sin_clave_grupos"][:15]])
