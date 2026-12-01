# Genera los datos del tablero del Motor Clínico HVCP: una fila por caso, sin texto libre ni datos del propietario.
# Uso: python -I generar_tablero.py <registro.json> <index.html> <salida.json> [omisiones.json]
#   omisiones.json (opcional, de scripts/tablero/omisiones.mjs): datos que faltaron para que el motor pusiera el diagnóstico en 1.er lugar.
import json, re, sys, statistics, datetime as D

registro, index_html, salida = sys.argv[1:4]
try:
    # Sin 4.º argumento se usa omisiones.json junto a la salida (Reportes/tablero), que deja la exportación.
    import os
    _om = json.load(open(sys.argv[4] if len(sys.argv) > 4 else os.path.join(os.path.dirname(os.path.abspath(salida)), 'omisiones.json'), encoding='utf-8'))
except (FileNotFoundError, ValueError):
    _om = {}
OMIS = _om.get('casos', {})
EXAM = _om.get('examenes', {})  # exámenes por realizar de la nota SOAP: [[id, inmediato], …]
EXAM_CAT = _om.get('examenes_cat', {})
d = json.load(open(registro, encoding='utf-8'))
html = open(index_html, encoding='utf-8').read()

# Catálogo de diagnósticos del motor: constante DX más DX.push / ADD.
catalogo = {}
for m in re.finditer(r'\{id:"([^"]+)",([^\n]{0,500})', html):
    resto = m.group(2)
    c = re.search(r'\bc:"([A-Z]{3}-[^"]+)"', resto)
    s = re.search(r'\bsys:"([a-z]+)"', resto)
    if c and s:
        for cod in c.group(1).split(' / '):
            catalogo[cod.strip()] = s.group(1)

# Equivalencias de códigos del motor (DX_EQUIV): un definitivo equivalente cuenta como acierto, igual que en los indicadores del motor.
EQUIV = {}
for bloque in re.findall(r'(?:const DX_EQUIV=|Object\.assign\(DX_EQUIV,)\{([^}]*)\}', html):
    for a, b in re.findall(r'"([A-Z]{3}-[^"]+)"\s*:\s*"([^"]+)"', bloque):
        EQUIV[a] = b
eq = lambda x: EQUIV.get(x, x)
def codigos(cad):  # «A / B» → {A, B} y sus equivalentes
    s = set(x.strip() for x in cad.split(' / '))
    return s | {eq(x) for x in s}

SISTEMAS = {'dig': 'Digestivo', 'uro': 'Urogenital', 'res': 'Respiratorio', 'cv': 'Cardiovascular / hemoparásitos',
            'tra': 'Traumatismo', 'neu': 'Neurológico', 'hep': 'Hepatobiliar', 'tox': 'Toxicología',
            'end': 'Endocrino', 'der': 'Dermatología', 'oft': 'Oftalmología', 'rep': 'Reproductivo'}
HEMO = {'est': 'Estable', 'comp': 'Compensado', 'desc': 'Descompensado', 'pcr': 'Paro', None: 'Sin marcar'}
CONC = {'alerta': 'Alerta', 'dep': 'Deprimido u obnubilado', 'estupor': 'Estupor', 'coma': 'Coma', 'crit': 'Crítico ER', 'ssv': 'Sin signos vitales'}
VENCE_H = 30  # igual que en el motor: sin cierre del médico con más de 30 h = «cerrado por tiempo»
TZ = D.timezone(D.timedelta(hours=-6))  # El Salvador
corte = D.datetime.fromisoformat(d['generado'].replace('Z', '+00:00')).astimezone(TZ)
ayer = (corte - D.timedelta(days=1)).date()

def turno(h):  # turnos del hospital: diurno 6:00 a. m.–6:00 p. m.; nocturno 6:00 p. m.–6:00 a. m.
    return 'Diurno' if 6 <= h < 18 else 'Nocturno'

filas = []
for c in d['casos']:
    if c.get('prueba') or c.get('anulado'):
        continue
    f = D.datetime.fromisoformat(c['f']).astimezone(TZ)
    e, s = c['ent'], c['sal']
    k = d['cierres'].get(c['id'])
    horas = (corte - f).total_seconds() / 3600
    # Casos de paro (sin signos vitales): el motor no calcula presuntivos; no cuentan para el acierto.
    rcp = bool(e.get('rcp') or e.get('conc') == 'ssv')
    cerrado = bool(k and (k.get('sinDx') or (k.get('dx') and k.get('conf'))))
    codigo_cierre = (k or {}).get('dx') and k['dx'].get('c') or None
    codigo = None if rcp else codigo_cierre
    rango = None
    if codigo:
        tops = [codigos(t['c']) for t in s.get('top', [])]
        rango = next((i + 1 for i, t in enumerate(tops) if codigo in t or eq(codigo) in t), None)
    conf = (k or {}).get('conf') or None
    conf2 = (k or {}).get('conf2') or None  # segunda base (opcional, desde v7.9.7)
    hemo_ef = e.get('hemoEf')
    # Tiempos (minutos): «min» = del inicio del llenado (primer dato del paciente) a la nota SOAP; «f» = hora de la primera nota SOAP;
    # «fc» = hora del cierre. Solo se calculan para casos cerrados por el médico.
    min_cierre = None
    if cerrado and k.get('fc'):
        try:
            min_cierre = max(0, round((D.datetime.fromisoformat(k['fc'].replace('Z', '+00:00')) - f).total_seconds() / 60))
        except ValueError:
            min_cierre = None
    min_total = (c['min'] + min_cierre) if (min_cierre is not None and c.get('min') is not None) else None
    filas.append({
        'id': c['id'],
        'fecha': f.strftime('%Y-%m-%d %H:%M'),
        'dia': f.strftime('%Y-%m-%d'),
        'turno': turno(f.hour),
        'dispositivo': c['vet'].split('disp.')[-1].strip() if 'disp.' in c['vet'] else c['vet'],
        'especie': {'c': 'Canino', 'f': 'Felino'}.get(e.get('esp'), e.get('esp')),
        'version': c.get('v'),
        'min_soap': c.get('min'),
        'min_cierre': min_cierre,
        'min_total': min_total,
        'ayer': f.date() == ayer,
        'ult7': horas <= 7 * 24,
        'ult30': horas <= 30 * 24,
        'medico': c.get('medico') or None,
        'cerrado': cerrado,
        'cerrado_por_tiempo': not cerrado and horas > VENCE_H,
        'estado': 'Cerrado' if cerrado else ('Cerrado por tiempo' if horas > VENCE_H else 'Pendiente'),
        'abierto_48h': not cerrado and horas > 48,
        'conciencia': CONC.get(e.get('conc'), e.get('conc')) if e.get('conc') else None,
        'critico': e.get('critico'),
        'critico_completo': (e.get('conc') not in (None, 'crit')) if e.get('critico') else None,
        'rcp': rcp,
        'rcp_dx_codigo': codigo_cierre if rcp else None,
        'horas': round(horas),
        'confirmacion': conf,
        'confirmacion2': conf2,
        # Objetiva si cualquiera de las dos bases lo es.
        'objetiva': conf in ('histo', 'lab', 'img', 'qx') or conf2 in ('histo', 'lab', 'img', 'qx'),
        'dx_codigo': codigo,
        'dx_nombre': (k or {}).get('dx') and k['dx'].get('n') or None,
        'evaluable': bool(codigo),
        'dx_en_motor': (codigo in catalogo or eq(codigo) in catalogo) if codigo else None,
        # Diagnóstico que indicó el médico (codificado o escrito a mano, dentro o fuera del catálogo), sin contar el paro (RCP)
        'dx_medico': bool(cerrado and not rcp and (k or {}).get('dx') and not (k or {}).get('sinDx')),
        'sistema': SISTEMAS.get(catalogo.get(codigo), catalogo.get(codigo)) if codigo in catalogo else ('Fuera del motor' if codigo else None),
        'rango_motor': rango,
        'top1': (rango == 1) if codigo else None,
        'top3': (rango is not None and rango <= 3) if codigo else None,
        'primero_motor': s['top'][0]['n'] if s.get('top') else None,
        'insuficiente': bool(s.get('insuf')),
        # El estado hemodinámico es calculado desde el 26/11 (V3); antes de la compilación 2026-12-01e se registraba como faltante aunque estuviera calculado
        'faltan': '; '.join(f for f in s.get('faltan', []) if not (f == 'Estado hemodinámico' and (e.get('hemo') or e.get('hemoEf')))),
        'hemo_marcado': HEMO.get(e.get('hemo'), e.get('hemo')),
        'hemo_analizado': HEMO.get(hemo_ef, hemo_ef) if hemo_ef else None,
        'hemo_discordante': (hemo_ef != e.get('hemo')) if hemo_ef else None,
        'omis': OMIS.get(c['id']) if (cerrado and not rcp) else None,
        'examenes': EXAM.get(c['id']),
    })

filas.sort(key=lambda r: r['fecha'], reverse=True)
codigo_fuente = open(__file__, encoding='utf-8').read()
# Perfiles de médico (también sin casos) desde la exportación; vacío si la cuenta no puede leerlos.
medicos = [{'nombre': m.get('nombre'), 'activo': bool(m.get('activo')),
            'creado': D.datetime.fromisoformat(m['creado'].replace('Z', '+00:00')).astimezone(TZ).strftime('%Y-%m-%d') if m.get('creado') else None}
           for m in (d.get('medicos') or []) if m.get('nombre')]
json.dump({'rows': filas, 'medicos': medicos, 'examenes_cat': EXAM_CAT, 'meta': [
    {'label': 'generar_tablero.py', 'value': codigo_fuente, 'type': 'code', 'lang': 'python'},
    {'label': 'Entrada', 'value': 'Registro del motor › datos › registro.json'},
    {'label': 'Corte del registro (hora de El Salvador)', 'value': corte.strftime('%Y-%m-%d %H:%M')},
    {'label': 'Diagnósticos en el catálogo del motor', 'value': str(len(catalogo))},
    {'label': 'Versión del motor', 'value': str(d.get('version_motor'))},
]}, open(salida, 'w', encoding='utf-8'), ensure_ascii=False)
print(len(filas), 'casos ·', corte.strftime('%Y-%m-%d %H:%M'))
