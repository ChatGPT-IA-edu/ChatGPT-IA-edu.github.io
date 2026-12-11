// Saca el índice de cada PDF: el suyo si es fiable; si no, los títulos del texto (letra más grande)
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import fs from 'node:fs';
const [, , carpeta, salida, ...ids] = process.argv;
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const res = {};
for (const id of ids) {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(`${carpeta}/${id}.pdf`)), verbosity: 0 }).promise;
  const N = doc.numPages, lineas = [], textoPag = [];
  for (let p = 1; p <= N; p++) {
    const tc = await (await doc.getPage(p)).getTextContent();
    textoPag[p] = norm(tc.items.map(i => i.str).join(' '));
    // Agrupa los trozos en líneas por altura y tamaño de letra
    const ls = [];
    for (const it of tc.items) {
      if (!it.str || !it.str.trim()) continue;
      const tam = Math.round(Math.hypot(it.transform[2], it.transform[3]) * 2) / 2, y = Math.round(it.transform[5]);
      let l = ls.find(x => Math.abs(x.y - y) < 2 && x.tam === tam);
      if (!l) ls.push(l = { y, tam, t: '', p, chars: 0 });
      l.t += (l.t && !l.t.endsWith(' ') && !it.str.startsWith(' ') ? ' ' : '') + it.str; l.chars += it.str.length;
    }
    ls.sort((a, b) => b.y - a.y); lineas.push(...ls);
  }
  // 1) El índice del PDF, solo si sus títulos están de verdad en las páginas a las que lleva
  let indice = [];
  const plano = [];
  const recorre = async (items, n) => { for (const it of items || []) { plano.push({ it, n }); await recorre(it.items, n + 1); } };
  await recorre(await doc.getOutline(), 1);
  for (const { it, n } of plano) {
    let dest = it.dest, p = null;
    try {
      if (typeof dest === 'string') dest = await doc.getDestination(dest);
      if (Array.isArray(dest)) p = typeof dest[0] === 'number' ? dest[0] + 1 : (await doc.getPageIndex(dest[0])) + 1;
    } catch (e) {}
    const t = (it.title || '').replace(/\s+/g, ' ').trim();
    const clave = norm(t).slice(0, 30);
    const vale = p && clave.length >= 4 && [p, p - 1, p + 1].some(q => textoPag[q] && textoPag[q].includes(clave));
    indice.push({ t, p, n: Math.min(n, 3), vale });
  }
  let origen = 'pdf';
  const buenos = indice.filter(e => e.vale);
  // Las marcas internas (_ORIENTACIONS_GENERALS) no son títulos
  const limpios = buenos.filter(e => !/_/.test(e.t));
  if (indice.length >= 3 && buenos.length / indice.length >= .6 && limpios.length >= 3) indice = limpios.map(({ t, p, n }) => ({ t, p, n }));
  else {
    // 2) Títulos por tamaño de letra
    origen = 'texto';
    const peso = new Map(); lineas.forEach(l => peso.set(l.tam, (peso.get(l.tam) || 0) + l.chars));
    const cuerpo = [...peso].sort((a, b) => b[1] - a[1])[0][0];
    const repetidas = new Map(); lineas.forEach(l => { const k = norm(l.t); repetidas.set(k, (repetidas.get(k) || 0) + 1); });
    let cand = lineas.filter(l => l.tam >= cuerpo * 1.2 && l.p > 1 && /[a-zà-ÿ]{3}/i.test(l.t) && l.t.trim().length >= 3 && l.t.length <= 120 && repetidas.get(norm(l.t)) <= Math.max(2, N * .15));
    // La página del índice impreso: se queda su título («Índice») y no sus líneas
    const TOC = /^(índice|índex|indice|index|contents|table of contents|sumario|sumari|contenido|contingut)$/i;
    const pagToc = new Set(lineas.filter(l => TOC.test(l.t.trim())).map(l => l.p));
    cand = cand.filter(l => !pagToc.has(l.p) || TOC.test(l.t.trim()));
    // Muchas líneas grandes en una misma página son un esquema o un dibujo, no títulos
    const porPag = new Map(); cand.forEach(l => { const k = l.p + ':' + l.tam; porPag.set(k, (porPag.get(k) || 0) + 1); });
    cand = cand.filter(l => porPag.get(l.p + ':' + l.tam) <= 5 && l.t.replace(/[^\p{L}]/gu, '').length >= 4);
    // Une títulos partidos en varias líneas
    const unidos = [];
    for (const l of cand) {
      const u = unidos[unidos.length - 1];
      if (u && u.p === l.p && u.tam === l.tam && u.y - l.y < l.tam * 1.8) { u.t += ' ' + l.t.trim(); u.y = l.y; }
      else unidos.push({ ...l, t: l.t.trim() });
    }
    // Un tamaño cuenta como título si se repite en varias páginas (no la letra gigante de una portadilla)
    const tams = [...new Set(unidos.map(u => u.tam))].filter(t => new Set(unidos.filter(u => u.tam === t).map(u => u.p)).size >= 2).sort((a, b) => b - a);
    let niveles = tams.slice(0, 3);
    // Si salen demasiados, solo los niveles más grandes
    while (niveles.length > 1 && unidos.filter(u => niveles.includes(u.tam)).length > Math.max(40, N * 1.2)) niveles = niveles.slice(0, -1);
    indice = unidos.filter(u => niveles.includes(u.tam) && u.t.length <= 110).map(u => ({ t: u.t.replace(/\s+/g, ' '), p: u.p, n: niveles.indexOf(u.tam) + 1 }));
    // Sin repeticiones seguidas
    indice = indice.filter((e, i) => !i || norm(e.t) !== norm(indice[i - 1].t));
    // 3) Si la letra no distingue los títulos (artículos científicos), los numerados: «2.1 Método»
    if (indice.length < 3) {
      origen = 'numerados';
      const PAL = /^(abstract|resumen|resum|introduction|introducción|introducció|conclusions?|conclusiones|conclusió|references|referencias|referències|bibliografía|bibliografia|discussion|discusión|methods?|método|acknowledg(e)?ments|agradecimientos|appendix|anexo|annex)$/i;
      let ult = 0;
      indice = [];
      for (const l of lineas) {
        const t = l.t.replace(/\s+/g, ' ').trim();
        const m = t.match(/^(\d{1,2}(?:\.\d{1,2}){0,2})\.?\s+(\p{Lu}.{2,80})$/u);
        if (m && !/[.,;:]$/.test(t) && !/\d{3,}/.test(m[2])) {
          const prim = +m[1].split('.')[0];
          if (prim < ult || prim > ult + 1 && m[1].includes('.') === false && prim !== ult + 1) continue;
          ult = prim; indice.push({ t, p: l.p, n: Math.min(3, m[1].split('.').length) });
        } else if (PAL.test(t)) indice.push({ t, p: l.p, n: 1 });
      }
      indice = indice.filter((e, i) => !i || norm(e.t) !== norm(indice[i - 1].t));
    }
  }
  // 4) Textos legales: capítulos, artículos y anexos, que es por donde se consultan
  const esArt = t => /^(Artículo|Article|Artigo)\s+\d+\s*$/.test(t.trim());
  if (lineas.filter(l => esArt(l.t)).length >= 10) {
    origen = 'legal'; indice = [];
    lineas.forEach((l, i) => {
      const t = l.t.replace(/\s+/g, ' ').trim(), sig = lineas[i + 1], titulo = sig && sig.p === l.p && sig.t.trim().length < 110 ? sig.t.replace(/\s+/g, ' ').trim() : '';
      if (/^(CAPÍTULO|CAPÍTOL|CHAPTER|TÍTULO|TÍTOL)\s+[IVXLC\d]+$/i.test(t)) indice.push({ t: t + (titulo ? '. ' + titulo : ''), p: l.p, n: 1 });
      else if (/^(SECCIÓN|SECCIÓ|SECTION)\s+\d+$/i.test(t)) indice.push({ t: t + (titulo ? '. ' + titulo : ''), p: l.p, n: 2 });
      else if (esArt(t)) indice.push({ t: t + (titulo ? '. ' + titulo : ''), p: l.p, n: 3 });
      else if (/^(ANEXO|ANNEX)\s+[IVXLC]+\b/.test(t)) indice.push({ t, p: l.p, n: 1 });
    });
    // Solo dos sangrías: capítulo y artículo
    const hay2 = indice.some(e => e.n === 2); indice.forEach(e => { if (!hay2 && e.n === 3) e.n = 2; });
  }
  res[id] = indice.length >= 3 ? indice : [];
  console.log(`${id} (${N} págs.) ${origen}: ${indice.length} entradas`);
  indice.slice(0, 12).forEach(e => console.log('   ' + '  '.repeat(e.n - 1) + e.t.slice(0, 80) + ' … ' + e.p));
}
fs.writeFileSync(salida, JSON.stringify(res));
