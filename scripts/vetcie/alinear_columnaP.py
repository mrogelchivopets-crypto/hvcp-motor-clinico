# Alinea la columna P («Tratamiento disponible en HVCP») de la hoja «Clasificador Principal»
# del Excel VetCIE-1 con la salida de scripts/vetcie/tratamientos.mjs.
# Uso: python3 scripts/vetcie/alinear_columnaP.py entrada.xlsx tratamientos.json salida.xlsx
# Solo cambia la columna P de los códigos que el motor propone como diagnóstico.
import openpyxl,json,re,sys
ENT,JS,SAL=sys.argv[1:4]
d=json.load(open(JS))
PROT=("• Analgesia según el dolor registrado en el examen físico (el motor la ajusta): sin dolor → no indicada, reevaluar cada 4–6 h; "
 "leve → meloxicam (dipirona si el AINE está contraindicado; en gatos, dosis única) y reevaluar en 1–2 h; "
 "moderado → dipirona + morfina a dosis baja (perro 0.1–0.2 mg/kg, gato 0.1 mg/kg) ± meloxicam; "
 "intenso → morfina + fentanilo en CRI + ketamina en CRI + dipirona ± meloxicam")
def texto(v):
  if 'c' in v and 'f' in v:
    c,f=v['c']['P'],v['f']['P']
    if c==f: L=list(c)
    else:
      L=[l+(" (solo perros)" if l not in f else "") for l in c]+["• En gatos: "+l[2:] for l in f if l not in c]
  else: L=list(v.get('c',v.get('f'))['P'])
  L=[l for l in L if not re.match(r'• Analgesia según (el )?dolor$',l)]
  if any(v[e]['regDolor'] or v[e]['analgSegun'] for e in 'cf' if e in v): L.append(PROT)
  return "\n".join(L)
wb=openpyxl.load_workbook(ENT);ws=wb['Clasificador Principal']
cam=[];iguales=0;sin=[]
for r in range(4,ws.max_row+1):
  c=ws.cell(r,1).value
  if not c or not re.match(r'^[A-Z]{3}-',str(c)): continue
  v=d.get(c)
  if not v: sin.append(c);continue
  t=texto(v)
  if (ws.cell(r,16).value or '').strip()!=t: cam.append(c);ws.cell(r,16).value=t
  else: iguales+=1
wb.save(SAL)
print('Cambian:',', '.join(cam))
print(len(cam),'cambian',iguales,'iguales',len(sin),'sin dx en el motor')
