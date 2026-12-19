# Traduce un texto de signos clínicos (columna J del VetCIE-1) a claves de SIGNS del motor con un diccionario fijo de
# expresiones (el mismo para la v3.2 y la v3.3, para que la comparación sea justa). Uso como módulo: claves(texto) -> set.
import re, unicodedata
def norm(s): return unicodedata.normalize("NFD", (s or "").lower()).encode("ascii", "ignore").decode()
P = {
 "vom": r"vomit", "arc": r"arcada|nausea improductiva", "diar": r"diarre", "hemq": r"diarrea (hemorragica|con sangre)|hematoquec|sangre fresca en (las )?heces",
 "hemat": r"hematemesis|vomito con sangre", "mel": r"melena|heces negras", "dist": r"distension abdominal|abdomen distendido|abdomen (en )?tonel|abdomen aumentado",
 "dabd": r"dolor abdominal|abdomen agudo|abdomen doloroso", "anor": r"anorexi|hiporexi|inapetenc|no come", "sial": r"sialorre|hipersalivac|ptialismo|babeo",
 "regurg": r"regurgit", "nodef": r"tenesmo|estrenimiento|constipac|no defeca|disquecia", "pupd": r"poliuri|polidipsi|pu/pd", "cet": r"aliento cetonico|olor cetonico",
 "pesop": r"perdida de peso|adelgaz|caquexi|emaciac", "icter": r"icteri", "estr": r"estranguri|disuri|esfuerzo( \w+)? para orinar|pujo para orinar", "olig": r"oliguri|anuri|no orina|orina poco",
 "hemu": r"hematuri|pigmenturi|orina (roja|oscura)|hemoglobinuri", "desv": r"descarga vulvar|secrecion vulvar|flujo vulvar", "prep": r"secrecion prepucial|sangre por (la )?uretra",
 "parto": r"contracciones|parto prolongado|distoci|esfuerzos (de parto )?ineficaces", "mastit": r"mama (caliente|dolorosa)|mastitis",
 "disn": r"disnea|dificultad respiratoria|respiracion (laboriosa|con esfuerzo)|distres respiratorio", "taqp": r"taquipne|respiracion rapida|jadeo",
 "tos": r"\btos\b", "cian": r"cianos", "ruido": r"estridor|ronquido|ruido respiratorio", "secnas": r"secrecion nasal|descarga nasal|rinorre", "secoc": r"secrecion ocular|descarga ocular|epifora",
 "epist": r"epistaxis", "pali": r"palidez|mucosas palidas|anemi(a|co) clinic", "colap": r"colapso|debilidad (aguda|generalizada)?|postracion|decubito",
 "sinc": r"sincope", "tlc": r"pulso debil|tllc (prolongado|>)|mala perfusion|hipoperfusion", "brad": r"bradicardi", "arrit": r"soplo|arritmi|deficit de pulso",
 "petq": r"petequi|equimosis|sangrado espontaneo|hemorragias? (espontanea|mucosa)", "pptr": r"paralisis (aguda )?de (miembros )?posteriores|extremidades frias",
 "urtic": r"urticari|angioedema|edema facial", "methb": r"metahemoglobin|mucosas (marron|achocolatad)", "bocaroja": r"encias rojas|manotea la boca",
 "conv": r"convulsi|crisis epileptic|status", "temb": r"tembl", "fasc": r"fasciculac", "atax": r"ataxi", "ment": r"estupor|coma\b|depresion (del estado|mental)|obnubil|alteracion (del estado )?mental",
 "vest": r"nistagm|inclinacion de (la )?cabeza|head tilt|vestibular", "paresia": r"paresi|paralisis|plejia", "debej": r"intolerancia al ejercicio|debilidad (que empeora )?con el ejercicio|fatiga",
 "dvert": r"dolor (de columna|cervical|de cuello|espinal|lumbar)", "mios": r"miosis", "midr": r"midriasis", "rigid": r"rigidez|risa sardonica|trismo|opistotonos",
 "ojo": r"ojo rojo|blefaroespasmo|dolor ocular|exoftalm|proptosis|opacidad corneal|uveitis|ojo doloroso|lagrimeo", "fieb": r"fiebre|hipertermia|pirexia", "hipot": r"hipotermi",
 "letar": r"letargi|letargo|apati|decaimiento|depresion", "expt": r"exposicion (a|al) (toxico|veneno)|ingestion de", "incont": r"incontinencia|goteo de orina",
 "hiperest": r"hiperestesi|sobresalto", "traum": r"traumatism|atropell|caida", "herida": r"herida|mordedura|laceraci", "cojera": r"cojera|claudicac",
 "masaab": r"masa abdominal|esplenomegalia|hepatomegalia|organomegalia", "masamam": r"nodulos? mamari|masa mamari", "linfad": r"linfadenomegali|linfadenopat|ganglios aumentados|linfonodos aumentados",
 "calor": r"exposicion al calor|ambiente caluroso|ejercicio intenso", "halit": r"halitosis|mal aliento", "dfloj": r"dientes (flojos|fracturados)|sarro|calculo dental|movilidad dental",
 "ulcoral": r"ulceras?( o \w+)? (orales|en (la )?lengua|en (las )?encias|en (la )?boca)|estomatitis", "sangoral": r"sangrado oral|sangrado de encias", "disfag": r"disfagi|dificultad para (comer|tragar)", "masaor": r"masa (oral|en la boca)",
 "hinch": r"inflamacion facial|aumento de volumen (facial|en la cara)", "bulto": r"bulto|nodulo (subcutaneo|cutaneo)|masa (subcutanea|cutanea)", "pus": r"purulent|fistula|absceso|pus\b",
 "larvas": r"larvas|miasis", "prur": r"prurit|rascado", "erup": r"papula|pustula|costra|eritema|exantema|dermatitis", "alop": r"alopeci|perdida de pelo",
 "arrastre": r"se arrastra|lamido anal|arrastre", "noapoya": r"no apoya", "artinf": r"articulaci(on|ones) (inflamada|caliente)|efusion articular|artritis", "dolmanip": r"dolor a la (palpacion|manipulacion)",
 "ascitis": r"ascitis|efusion abdominal|liquido libre", "alurem": r"aliento uremico|halitosis uremica", "inflam": r"edema|tumefacci|inflamacion",
 "posq": r"posquirurgic|cirugia reciente", "celoc": r"signos de celo", "masagen": r"masa (vaginal|vulvar|peneana|prepucial)", "ingobj": r"ingestion de (un )?(objeto|cuerpo extrano)",
 "picad": r"mordedura de serpiente|picadura", "edloc": r"edema local|dolor local", "perin": r"perineal", "hemext": r"hemorragia (externa|activa)", "edmiem": r"edema de (los )?miembros",
 "despiel": r"necrosis (de )?piel|desprendimiento de piel|quemadura",
}
RX = {k: re.compile(v) for k, v in P.items()}
def claves(texto):
    t = norm(texto)
    return {k for k, r in RX.items() if r.search(t)}
