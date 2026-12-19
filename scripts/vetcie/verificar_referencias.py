# Verifica en Europe PMC cada referencia de docs/vetcie/datos/*.json: que el PMID, PMCID o DOI exista y que el título
# del registro coincida con la cita (solapamiento de palabras). Uso: python3 scripts/vetcie/verificar_referencias.py [archivos…]
import json, sys, re, glob, time, urllib.request, urllib.parse
API = "https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&resultType=lite&pageSize=3&query="
cache = {}
def buscar(q):
    if q in cache: return cache[q]
    for i in range(3):
        try:
            with urllib.request.urlopen(API + urllib.parse.quote(q), timeout=30) as r:
                cache[q] = json.load(r)["resultList"]["result"]; return cache[q]
        except Exception: time.sleep(2 * (i + 1))
    cache[q] = None; return None
pal = lambda s: {w for w in re.findall(r"[a-záéíóúñü0-9]{4,}", (s or "").lower())}
def verificar(ref):
    ids = ref.get("id", "") or ""
    m = {k: v.strip().rstrip(".;") for k, v in re.findall(r"(PMID|PMCID|DOI)\s*:\s*(\S+?)(?=;\s|;?$|\s)", ids, re.I)}
    m = {k.upper(): v for k, v in m.items()}
    if not m: return ("libro_o_sin_id", None)
    q = ("EXT_ID:%s AND SRC:MED" % m["PMID"]) if "PMID" in m else ("PMCID:%s" % m["PMCID"]) if "PMCID" in m else ('DOI:"%s"' % m["DOI"])
    res = buscar(q)
    if res is None: return ("sin_conexion", None)
    if not res: return ("no_existe", q)
    r = res[0]; t = r.get("title", "")
    ok_ids = all([("PMID" not in m or r.get("pmid") == m["PMID"]), ("PMCID" not in m or (r.get("pmcid") or "").upper() == m["PMCID"].upper()),
                  ("DOI" not in m or (r.get("doi") or "").lower() == m["DOI"].lower())])
    sol = len(pal(t) & pal(ref.get("cita", ""))) / max(1, len(pal(t)))
    return ("ok" if ok_ids and sol >= 0.5 else "ids_distintos" if not ok_ids else "titulo_distinto", {"titulo": t, "pmid": r.get("pmid"), "pmcid": r.get("pmcid"), "doi": r.get("doi"), "solape": round(sol, 2)})
if __name__ == "__main__":
    arch = sys.argv[1:] or sorted(glob.glob("docs/vetcie/datos/*.json"))
    tot = {}; prob = []
    for a in arch:
        for d in json.load(open(a)):
            for ref in d.get("referencias", []):
                est, info = verificar(ref); tot[est] = tot.get(est, 0) + 1
                if est not in ("ok", "libro_o_sin_id"): prob.append({"archivo": a.split("/")[-1], "codigo": d["codigo"], "estado": est, "cita": ref.get("cita"), "id": ref.get("id"), "encontrado": info})
    print(json.dumps({"totales": tot, "problemas": prob}, ensure_ascii=False, indent=1))
