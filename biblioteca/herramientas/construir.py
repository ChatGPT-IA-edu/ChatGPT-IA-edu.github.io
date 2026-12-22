#!/usr/bin/env python3
"""Genera los datos de la web de la biblioteca a partir de fuente/documentos.json.

    python3 herramientas/construir.py [--pdfs CARPETA ...]

Es incremental: de cada documento nuevo saca, una sola vez, su número de páginas, su portada,
el texto de cada página (solo si se puede guardar) y su índice; lo ya sacado se queda como está.
Después rehace libros.json y el índice de búsqueda. Busca el PDF de cada documento, por este
orden, en las carpetas de --pdfs (<id>.pdf o <id>.epub), en los almacenes clonados junto a este repositorio
(../biblioteca-pdf*) y, si no, lo baja de su almacén publicado.

Salida, en datos/:
  libros.json          las fichas que lee la web
  indices.json         el índice de cada documento ({id: [{t, p, n}]}; [] si no tiene)
  tecnico.json         páginas, proporción, peso y letras de cada PDF
  portadas/<id>.webp   portada, 520 px de alto
  textos/<id>.json     texto de cada página, solo de los que tienen copia
  lugares/<id>.json    en un EPUB, dónde empieza cada página (epub.py; ADR 17)
  buscar/<2 letras>.json  {palabra: [[número del documento, veces], ...]}
  pares/<cubeta>.json     {"palabra palabra": [números de los documentos]}: cada pareja de palabras
                          seguidas, para encontrar una frase exacta sin bajar los textos (ADR 7)
"""
import argparse, collections, glob, json, os, re, shutil, subprocess, sys, tempfile, unicodedata, urllib.request
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
BIB = os.path.dirname(AQUI)
RAIZ = os.path.dirname(BIB)
D = os.path.join(BIB, 'datos')
sys.path.insert(0, AQUI)
from licnorm import norm as licn
import epub

WEB = 'https://chatgpt-ia-edu.github.io'
# Tope de cada almacén de PDF (GitHub Pages no publica más de 1 GB por sitio)
TOPE_MB = 800


def leer(p, defecto):
    return json.load(open(p)) if os.path.exists(p) else defecto


def guardar(p, x, **kw):
    with open(p, 'w') as f: json.dump(x, f, ensure_ascii=False, **kw)


def extension(doc):
    if 'pdf' in doc.get('formatos', []): return 'pdf'   # de los dos formatos, el PDF da la portada, el texto y las páginas (ADR 18)
    return 'epub' if (doc.get('archivo') or '').lower().endswith('.epub') else 'pdf'


def en_los_dos(doc):
    return {'pdf', 'epub'} <= set(doc.get('formatos', []))


def buscar_pdf(doc, carpetas, tmp, ext=None):
    i, ext = doc['id'], ext or extension(doc)
    for c in carpetas + sorted(glob.glob(os.path.join(os.path.dirname(RAIZ), 'biblioteca-pdf*'))):
        p = os.path.join(c, f'{i}.{ext}')
        if os.path.exists(p): return p
    if doc.get('almacen'):
        p = os.path.join(tmp, f'{i}.{ext}')
        try:
            urllib.request.urlretrieve(f"{WEB}/{doc['almacen']}/{i}.{ext}", p)
            return p
        except OSError as e:
            print(f"No se ha podido bajar {i}.{ext} de {doc['almacen']}: {e}", file=sys.stderr)
    return None


def extraer(i, pdf, abierta, tec):
    info = subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout
    pags = int(re.search(r'Pages:\s+(\d+)', info).group(1))
    os.makedirs(f'{D}/portadas', exist_ok=True); os.makedirs(f'{D}/textos', exist_ok=True)
    with tempfile.TemporaryDirectory() as t:
        subprocess.run(['pdftoppm', '-f', '1', '-l', '1', '-scale-to', '520', '-png', pdf, f'{t}/p'], check=True, capture_output=True)
        im = Image.open(glob.glob(f'{t}/p*.png')[0]).convert('RGB')
        im.save(f'{D}/portadas/{i}.webp', 'WEBP', quality=78)
    w, h = im.size
    txt = subprocess.run(['pdftotext', '-enc', 'UTF-8', pdf, '-'], capture_output=True, text=True).stdout
    paginas = [re.sub(r'\s+', ' ', p).strip() for p in txt.split('\f')][:pags]
    paginas += [''] * (pags - len(paginas))
    if abierta: guardar(f'{D}/textos/{i}.json', paginas)
    tec[str(i)] = dict(paginas=pags, proporcion=round(h / w, 3), mb=round(os.path.getsize(pdf) / 1048576, 1),
                       letras=sum(map(len, paginas)), vacias=sum(1 for p in paginas if len(p) < 30))
    print(i, pags, 'págs.', tec[str(i)]['letras'], 'letras', flush=True)


def extraer_epub(d, camino, abierta, tec):
    i, libro = d['id'], epub.Libro(camino)
    paginas, lugares = libro.paginas()
    for c in ('portadas', 'textos', 'lugares'): os.makedirs(f'{D}/{c}', exist_ok=True)
    im = libro.portada()
    if im:
        im = im.resize((max(1, round(im.width * 520 / im.height)), 520)); w, h = im.size
        im.save(f'{D}/portadas/{i}.webp', 'WEBP', quality=78)
    else: portada_generica(d); w, h = 368, 520
    if abierta: guardar(f'{D}/textos/{i}.json', paginas); guardar(f'{D}/lugares/{i}.json', lugares)
    tec[str(i)] = dict(paginas=len(paginas), proporcion=round(h / w, 3), mb=round(os.path.getsize(camino) / 1048576, 1),
                       letras=sum(map(len, paginas)), vacias=sum(1 for p in paginas if len(p) < 30))
    print(i, 'EPUB,', len(paginas), 'págs.', tec[str(i)]['letras'], 'letras', flush=True)


def portada_generica(d):
    """Para lo que solo se enlaza y no tiene PDF: una cubierta del color de su tema con el título y la autoría."""
    from PIL import ImageDraw, ImageFont
    color = json.load(open(f'{BIB}/fuente/temas.json'))['colores'].get(d.get('tema'), '#5a5a5a')
    w, h = 368, 520
    im = Image.new('RGB', (w, h), color); dib = ImageDraw.Draw(im)
    def letra(tam, negrita=True):
        for f in ('DejaVuSans-Bold.ttf' if negrita else 'DejaVuSans.ttf',):
            for base in ('/usr/share/fonts/truetype/dejavu/', '/usr/share/fonts/TTF/', ''):
                try: return ImageFont.truetype(base + f, tam)
                except OSError: pass
        return ImageFont.load_default(tam)
    def lineas(texto, fuente, ancho):
        out, actual = [], ''
        for p in texto.split():
            prueba = (actual + ' ' + p).strip()
            if dib.textlength(prueba, font=fuente) <= ancho: actual = prueba
            else: out.append(actual); actual = p
        return out + [actual] if actual else out
    dib.rectangle([24, 24, w - 24, h - 24], outline='#ffffff66', width=2)
    y, f = 70, letra(26)
    for l in lineas(d['titulo'], f, w - 90)[:8]:
        dib.text((45, y), l, font=f, fill='#ffffff'); y += 34
    f2 = letra(17, False)
    y = max(y + 24, h - 120)
    for l in lineas(d.get('autor') or '', f2, w - 90)[:3]:
        dib.text((45, y), l, font=f2, fill='#ffffffcc'); y += 23
    os.makedirs(f'{D}/portadas', exist_ok=True)
    im.save(f'{D}/portadas/{d["id"]}.webp', 'WEBP', quality=80)


# --- Índices: los saca indices.mjs (pdf.js en node) y aquí se limpian ---
SIG = {'IA', 'AI', 'ODITE', 'UNESCO', 'UE', 'EU', 'TFG', 'TFM', 'STEM', 'STEAM', 'LLM', 'LLMS', 'OCDE', 'OECD', 'RGPD', 'GDPR', 'ESO', 'FP',
       'TIC', 'TAC', 'TEP', 'ABP', 'DUA', 'NEE', 'EDUTEC', 'INTEF', 'AEPD', 'PISA', 'ISTE', 'CSTA', 'REA', 'OER', 'DIGCOMP', 'MOOC', 'UOC',
       'UC3M', 'UPM', 'IAG', 'GPT', 'CHATGPT', 'K-12', 'ODS', 'SDG', 'ONU', 'UN', 'XXI', 'II', 'III', 'IV', 'APA', 'EE.UU.', 'EEUU', 'USA',
       'UK', 'JRC', 'CC', 'BY', 'ML', 'NLP', 'PLN', 'API', 'PDF', 'URL', 'TEA', 'TDAH', 'EBAU', 'PAU', 'JSON'}
TOC = re.compile(r'^(índice( general)?|indice|contents?|table of contents.*|tabla de contenidos?|sumario|contenido|índex)$', re.I)
NUM = re.compile(r'^(\d+(\.\d+)*\.?|[a-z]\.|[IVX]+\.|cap[íi]tulo|chapter|annex|anexo|art[íi]culo|secci[óo]n)\s', re.I)


def frase(t):
    """Pasa a minúsculas los títulos en mayúsculas, respetando las siglas."""
    letras = [c for c in t if c.isalpha()]
    if not letras or sum(c.isupper() for c in letras) / len(letras) < .7: return t
    out, primero = [], True
    for w in re.split(r'(\s+)', t.lower()):
        core = re.sub(r'[^\wà-ÿ.-]', '', w).upper()
        if core in SIG or core.rstrip('.,:') in SIG: w = w.upper()
        elif primero and re.search(r'[a-zà-ÿ]', w):
            j = re.search(r'[a-zà-ÿ]', w).start(); w = w[:j] + w[j].upper() + w[j + 1:]
        if re.search(r'\w', w): primero = bool(re.search(r'[.:?!]$', w))
        out.append(w)
    return ''.join(out)


def limpiar_indice(v):
    r = []
    for e in v:
        t = re.sub(r'(\w)- (?=[a-zà-ÿ])', r'\1-', e['t'].strip())
        if TOC.match(t): continue
        # Una línea de la misma página que sigue a un título sin terminar es su continuación
        if r and r[-1]['p'] == e['p'] and not re.search(r'[.?!]$', r[-1]['t']) and not NUM.match(t) and (t[:1].islower() or len(r[-1]['t']) < 70 and (
                t[:1] in '(¿' or re.search(r'\b(la|el|de|del|en|para|y|con|los|las|a|the|of|and|for|in|to|per|i|amb)$|[:,\-–]$', r[-1]['t'], re.I))):
            r[-1]['t'] = (r[-1]['t'] + ' ' + t).replace('  ', ' '); continue
        r.append(dict(e, t=frase(t)))
    # Fuera las frases (párrafos que algunos PDF meten en su índice) y los índices que solo miran la portada
    r = [e for e in r if len(e['t']) <= 140 and not (e['t'].endswith('.') and len(e['t'].split()) > 12)]
    return r if len(r) >= 3 and any(e['p'] > 2 for e in r) else []


def sacar_indices(pdfs):
    """pdfs: {id: ruta}. Necesita node y pdfjs-dist (npm install en herramientas/)."""
    if not pdfs: return {}
    with tempfile.TemporaryDirectory() as t:
        for i, p in pdfs.items(): os.symlink(os.path.abspath(p), f'{t}/{i}.pdf')
        subprocess.run(['node', f'{AQUI}/indices.mjs', t, f'{t}/salida.json', *map(str, pdfs)], check=True,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return {i: limpiar_indice(v) for i, v in json.load(open(f'{t}/salida.json')).items()}


# --- Búsqueda: mismas reglas que norm() de la web (minúsculas y sin tildes, letra a letra) ---
def norm(s):
    return ''.join((unicodedata.normalize('NFD', ch)[0].lower() if len(unicodedata.normalize('NFD', ch)[0]) == 1 else ch.lower()) for ch in s)


# Las palabras de un texto, con las mismas reglas que tokens() de la web: letras y números seguidos, y
# una palabra partida con guion a final de línea («pensa- miento») vuelve a ser una
def tokens(p):
    n, out = norm(p), []
    for m in re.finditer(r'[^\W_]+', n):
        if out and re.fullmatch(r'-\s+', p[out[-1][2]:m.start()]) and p[m.start()].islower():
            out[-1] = (out[-1][0] + m.group(), out[-1][1], m.end())
        else:
            out.append((m.group(), m.start(), m.end()))
    return [t[0] for t in out]

# En qué archivo de pares/ va cada pareja: FNV-1a de 32 bits sobre sus caracteres, igual que cubeta() de la web
CUBETAS = 2048
def cubeta(par):
    h = 0x811c9dc5
    for ch in par: h = ((h ^ ord(ch)) * 0x01000193) & 0xffffffff
    return h % CUBETAS

def vale_palabra(w):
    return 2 <= len(w) <= 30 and (not w.isdigit() or 4 <= len(w) <= 8)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--pdfs', nargs='*', default=[], help='carpetas donde buscar <id>.pdf antes que en los almacenes')
    a = ap.parse_args()
    docs = [d for d in json.load(open(f'{BIB}/fuente/documentos.json')) if not d.get('duplicado_de')]
    tec, ind = leer(f'{D}/tecnico.json', {}), leer(f'{D}/indices.json', {})
    nuevos_ind, los_dos = {}, []
    with tempfile.TemporaryDirectory() as tmp:
        for d in docs:
            i, abierta = d['id'], d['veredicto'] == 'guardar'
            falta = str(i) not in tec or not os.path.exists(f'{D}/portadas/{i}.webp') or (abierta and not os.path.exists(f'{D}/textos/{i}.json'))
            if extension(d) == 'epub': ind[str(i)] = []   # el índice de un EPUB lo saca el lector del propio libro
            if en_los_dos(d) and abierta and (str(i) not in tec or 'mb_epub' not in tec[str(i)] or not os.path.exists(f'{D}/lugares/{i}.json')): los_dos.append(d)
            if d.get('audio') or not (falta or (abierta and str(i) not in ind)): continue
            pdf = buscar_pdf(d, a.pdfs, tmp)
            if not pdf:
                if abierta: print('Sin PDF:', i, '(pásalo con --pdfs)', file=sys.stderr); continue
                portada_generica(d); tec[str(i)] = dict(sin_pdf=True)   # solo enlace y sin PDF a mano
                print(i, 'portada genérica', flush=True); continue
            if falta and extension(d) == 'epub': extraer_epub(d, pdf, abierta, tec)
            elif falta: extraer(i, pdf, abierta, tec)
            if abierta and str(i) not in ind: nuevos_ind[i] = pdf
        for d in los_dos:
            i, otro = d['id'], buscar_pdf(d, a.pdfs, tmp, 'epub')
            if not otro or 'paginas' not in tec.get(str(i), {}): print('Sin EPUB:', i, '(pásalo con --pdfs)', file=sys.stderr); continue
            os.makedirs(f'{D}/lugares', exist_ok=True); guardar(f'{D}/lugares/{i}.json', epub.Libro(otro).repartir(tec[str(i)]['paginas']))
            tec[str(i)]['mb_epub'] = round(os.path.getsize(otro) / 1048576, 1); print(i, 'también en EPUB', flush=True)
        for i, v in sacar_indices(nuevos_ind).items():
            ind[str(i)] = [] if next(d for d in docs if d['id'] == int(i)).get('sin_indice') else v
    guardar(f'{D}/tecnico.json', dict(sorted(tec.items(), key=lambda kv: int(kv[0]))), indent=1)

    libros = []
    for d in docs:
        i, t, abierta = d['id'], tec.get(str(d['id']), {}), d['veredicto'] == 'guardar'
        lic, lic_url = licn(d['licencia']) if abierta or d.get('no_descargable') else (d.get('licencia') or 'Sin licencia abierta', None)
        url = d.get('url_oficial')
        if url and url.startswith('https://t.me/'): url = None
        l = dict(id=i, titulo=d['titulo'], corto=d['corto'], autor=d['autor'], firma=d['firma'], anyo=d.get('anyo'),
                 llegada=d['llegada'], paginas=t.get('paginas'), idioma=d['idioma'], tema=d['tema'], proc=d.get('procedencia', []),
                 abierta=abierta, licencia=lic, licencia_url=lic_url, resumen=d['resumen'], claves=d['claves'],
                 cita=f"{d['autor']}. ({d.get('anyo') or 's. f.'}). {d['titulo']}." + (f' {url}' if url else ''), url=url,
                 telegram=f'https://t.me/ChatGPTedu/21753/{i}',
                 pdf=f"../{d['almacen']}/{i}.{extension(d)}" if abierta and d.get('almacen') else None,
                 proporcion=t.get('proporcion', 1.414), mb=t.get('mb') or d.get('mb'), audio=bool(d.get('audio')))
        if extension(d) == 'epub': l['epub'] = True
        elif l['pdf'] and en_los_dos(d) and 'mb_epub' in t: l['en_epub'] = dict(ruta=f"../{d['almacen']}/{i}.epub", mb=t['mb_epub'])
        if d.get('sustituido_por'): l['sustituido_por'] = d['sustituido_por']
        if d.get('no_descargable'): l['no_descargable'] = True
        if abierta and not l['pdf']: print('Aviso:', i, 'se puede guardar pero no tiene almacén', file=sys.stderr)
        libros.append(l)
    # Lo que ya no está en la fuente (un documento retirado) no deja rastro: portada, texto ni datos técnicos
    vivos = {str(l['id']) for l in libros}
    for carpeta, ext in (('portadas', '.webp'), ('textos', '.json'), ('lugares', '.json')):
        if not os.path.isdir(f'{D}/{carpeta}'): continue
        for f in os.listdir(f'{D}/{carpeta}'):
            if f.endswith(ext) and f[:-len(ext)] not in vivos: os.remove(f'{D}/{carpeta}/{f}'); print('Quitado:', carpeta, f)
    for k in [k for k in tec if k not in vivos]: del tec[k]
    guardar(f'{D}/tecnico.json', dict(sorted(tec.items(), key=lambda kv: int(kv[0]))), indent=1)
    guardar(f'{D}/libros.json', libros, indent=1)
    guardar(f'{D}/indices.json', {k: v for k, v in ind.items() if any(l['id'] == int(k) and l['abierta'] for l in libros)})

    idx = collections.defaultdict(lambda: collections.defaultdict(int))
    pares = collections.defaultdict(set)
    for l in libros:   # por el número del documento, no por su sitio en la lista: añadir uno no cambia los demás
        if not l['abierta'] or not os.path.exists(f"{D}/textos/{l['id']}.json"): continue
        for p in json.load(open(f"{D}/textos/{l['id']}.json")):
            ws = tokens(p)
            for w in ws:
                if vale_palabra(w): idx[w][l['id']] += 1
            for a, b in zip(ws, ws[1:]):
                if len(a) <= 30 and len(b) <= 30: pares[a + ' ' + b].add(l['id'])
    trozos = collections.defaultdict(dict)
    for w, ds in idx.items(): trozos[w[:2]][w] = sorted(([k, n] for k, n in ds.items()), key=lambda x: (-x[1], -x[0]))
    shutil.rmtree(f'{D}/buscar', ignore_errors=True); os.makedirs(f'{D}/buscar')
    for k, v in trozos.items(): guardar(f'{D}/buscar/{k}.json', v, separators=(',', ':'))
    cubetas = collections.defaultdict(dict)
    for par, ds in pares.items(): cubetas[cubeta(par)][par] = sorted(ds)
    shutil.rmtree(f'{D}/pares', ignore_errors=True); os.makedirs(f'{D}/pares')
    for k, v in cubetas.items(): guardar(f'{D}/pares/{k}.json', dict(sorted(v.items())), separators=(',', ':'))
    print(len(libros), 'documentos;', sum(l['abierta'] for l in libros), 'con copia;', len(idx), 'palabras en', len(trozos), 'trozos;', len(pares), 'parejas en', len(cubetas), 'cubetas')


if __name__ == '__main__':
    main()
