# SPDX-License-Identifier: AGPL-3.0-or-later
"""Lo que construir.py necesita de un EPUB: sus páginas, dónde empieza cada una y su portada.

Un EPUB no tiene páginas: aquí se reparte en unas de LARGO letras, para que en la Sala tenga su grosor, salga en la búsqueda
con su página y se pueda decir por dónde se va. El lector las recibe en datos/lugares/<id>.json como «capítulo.letra», contando
las letras igual que él (corridoHtml, en lector/texto.js, y el orden de capítulos de lector/libro-epub.js)."""
import io, posixpath, re, urllib.parse, zipfile
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

LARGO = 1800
BLOQUES = set('p div li ul ol dl dt dd h1 h2 h3 h4 h5 h6 blockquote pre table tr td th figure figcaption section article aside header footer nav hr body'.split())
SIN_TEXTO = set('script style template iframe object noscript embed applet frameset portal'.split())
VACIAS = set('area base br col embed hr img input link meta param source track wbr frame'.split())


class Protegido(Exception):
    """El libro lleva protección anticopia."""


class Corrido(HTMLParser):
    """El texto del cuerpo de un capítulo, con un salto entre bloques."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.s, self.pila, self.antes, self.n, self.cuerpo = '', [], None, 0, False

    def handle_starttag(self, tag, attrs):
        if tag == 'body': self.cuerpo = True
        if tag in VACIAS: return
        self.n += 1; self.pila.append((tag, self.n))

    def handle_startendtag(self, tag, attrs): pass

    def handle_endtag(self, tag):
        for k in range(len(self.pila) - 1, -1, -1):
            if self.pila[k][0] == tag: del self.pila[k:]; break

    def handle_data(self, d):
        if not self.cuerpo or not any(t == 'body' for t, _ in self.pila) or any(t in SIN_TEXTO for t, _ in self.pila): return
        bloque = next((n for t, n in reversed(self.pila) if t in BLOQUES), None)
        if self.antes is not None and bloque != self.antes and not re.search(r'\s$', self.s): self.s += '\n'
        self.antes = bloque; self.s += d


def corrido(html):
    p = Corrido()
    # Un CDATA o un elemento vacío escrito a la manera de XML (<a id="x"/>) no abren nada
    p.feed(re.sub(r'<!\[CDATA\[.*?\]\]>', '', html.replace('\r\n', '\n'), flags=re.S)); p.close()
    return p.s


def sin_ns(x): return x.tag.rsplit('}', 1)[-1] if isinstance(x.tag, str) else ''


def ruta(desde, u):
    u = urllib.parse.unquote(u.split('#')[0])
    return posixpath.normpath(posixpath.join(posixpath.dirname(desde), u)).lstrip('/')


class Libro:
    def __init__(self, camino):
        self.z = zipfile.ZipFile(camino); self.nombres = set(self.z.namelist())
        cont = ET.fromstring(self.z.read('META-INF/container.xml'))
        self.opf = next(x.get('full-path') for x in cont.iter() if sin_ns(x) == 'rootfile')
        self.paquete = ET.fromstring(self.z.read(self.opf))
        self.piezas = {x.get('id'): dict(ruta=ruta(self.opf, x.get('href') or ''), tipo=x.get('media-type') or '', es=(x.get('properties') or '').split())
                       for x in self.paquete.iter() if sin_ns(x) == 'item'}
        orden = [self.piezas.get(x.get('idref')) for x in self.paquete.iter() if sin_ns(x) == 'itemref']
        self.capitulos = [x['ruta'] for x in orden if x and x['ruta'] in self.nombres and re.search('html|xml|svg', x['tipo'])]
        if not self.capitulos: raise ValueError('El EPUB no tiene capítulos')
        if 'META-INF/encryption.xml' in self.nombres:
            cifrado = {urllib.parse.unquote(x.get('URI') or '') for x in ET.fromstring(self.z.read('META-INF/encryption.xml')).iter() if sin_ns(x) == 'CipherReference'}
            if cifrado & set(self.capitulos): raise Protegido('El EPUB lleva protección anticopia')

    def texto(self, camino):
        b = self.z.read(camino)
        if b[:2] in (b'\xff\xfe', b'\xfe\xff'): return b.decode('utf-16')
        m = re.match(rb'<\?xml[^>]*encoding=["\']([\w-]+)', b.lstrip(b'\xef\xbb\xbf'))
        try: return b.decode(m.group(1).decode() if m else 'utf-8-sig').lstrip('\ufeff')
        except (LookupError, UnicodeDecodeError): return b.decode('utf-8', 'replace')

    def paginas(self):
        """[texto de cada página], [«capítulo.letra» donde empieza]"""
        textos, lugares, llevo = [], [], 0
        for c, camino in enumerate(self.capitulos, 1):
            s = corrido(self.texto(camino)); i = 0
            if not s.strip(): continue
            while i < len(s):
                # Un capítulo empieza página, salvo que la de antes lleve muy poco
                if not textos or llevo >= LARGO or (i == 0 and llevo > LARGO // 4):
                    # JavaScript cuenta dos letras por cada una de fuera del plano básico (un emoji)
                    textos.append(''); lugares.append(f"{c}.{len(s[:i].encode('utf-16-le')) // 2 if textos[1:] else 0}"); llevo = 0
                fin = min(len(s), i + LARGO - llevo)
                if fin < len(s):
                    corte = max(s.rfind(' ', i + 1, fin), s.rfind('\n', i + 1, fin))
                    if corte > i: fin = corte + 1
                    else: fin = min(len(s), fin)
                trozo = s[i:fin]; textos[-1] += ' ' + trozo; llevo += len(trozo); i = fin
                if fin < len(s): llevo = LARGO
        if lugares: lugares[0] = '1.0'
        return [re.sub(r'\s+', ' ', t).strip() for t in textos], lugares

    def repartir(self, n):
        """Dónde empieza cada una de sus n páginas: para el que está también en PDF, que lleva las de este y así se sigue en el otro."""
        textos = [corrido(self.texto(x)) for x in self.capitulos]
        total, lugares, antes, c = sum(map(len, textos)), ['1.0'], 0, 0   # antes: las letras de los capítulos ya pasados
        for k in range(1, n):
            letra = total * k // n
            while c < len(textos) - 1 and letra >= antes + len(textos[c]): antes += len(textos[c]); c += 1
            s, i = textos[c], letra - antes
            i = s.rfind(' ', 0, i) + 1
            lugares.append(f"{c + 1}.{len(s[:i].encode('utf-16-le')) // 2}")
        return lugares

    def portada(self):
        """La imagen de la portada, o None."""
        from PIL import Image
        meta = next((x.get('content') for x in self.paquete.iter() if sin_ns(x) == 'meta' and x.get('name') == 'cover'), None)
        cual = next((x for x in self.piezas.values() if 'cover-image' in x['es']), None) or self.piezas.get(meta)
        if not cual:  # si no lo dice, la primera imagen del primer capítulo
            m = re.search(r'<(?:img|image)\b[^>]*?(?:src|href)=["\']([^"\']+)', self.texto(self.capitulos[0]))
            cual = m and dict(ruta=ruta(self.capitulos[0], m.group(1)))
        if not cual or cual['ruta'] not in self.nombres: return None
        try: return Image.open(io.BytesIO(self.z.read(cual['ruta']))).convert('RGB')
        except Exception: return None  # un SVG, por ejemplo
