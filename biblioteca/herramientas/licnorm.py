import re
def norm(s):
    t = s.lower()
    if 'open government' in t or 'ogl' in t: return 'OGL v3.0', 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/'
    cc = re.search(r'cc[ -]by[a-z -]*|creative commons|reconeixement|reconocimiento|attribution|atribuci', t)
    if not cc:
        if 'reutiliza' in t and ('2011/833' in t or '2017/1842' in t):
            return 'Reutilización UE', ('https://eur-lex.europa.eu/eli/dec/2011/833/oj' if '2011/833' in t else 'https://eur-lex.europa.eu/eli/dec/2017/1842/oj')
        if 'citando la fuente' in t: return 'Reproducción autorizada citando la fuente', None
        return s, None
    m = re.search(r'cc[ -]by([a-z -]*)', t)
    partes = []
    if m:
        partes = [p for p in ('nc', 'nd', 'sa') if re.search(r'\b' + p + r'\b', m.group(1))]
    else:
        if re.search(r'no ?comercial|noncommercial|non-commercial', t): partes.append('nc')
        if re.search(r'sin ?obra ?derivada|noderiv|no deriv', t): partes.append('nd')
        if re.search(r'compartir ?igual|sharealike|share alike', t): partes.append('sa')
    v = re.search(r'([34])\.0', t); v = v.group(1) + '.0' if v else None
    sufijo = ' IGO' if 'igo' in t else ' ES' if re.search(r'[34]\.0 es\b|españa', t) else ' CR' if 'costa rica' in t else ''
    nombre = 'CC BY' + ''.join('-' + p.upper() for p in partes) + (' ' + v if v else '') + sufijo
    url = None
    if v:
        url = f"https://creativecommons.org/licenses/{'-'.join(['by'] + partes)}/{v}/" + ('igo/' if sufijo == ' IGO' and v == '3.0' else 'es/' if sufijo == ' ES' and v == '3.0' else 'cr/' if sufijo == ' CR' else '')
    else:
        url = None
    return nombre + ('' if v else ' (versión no indicada)'), url
