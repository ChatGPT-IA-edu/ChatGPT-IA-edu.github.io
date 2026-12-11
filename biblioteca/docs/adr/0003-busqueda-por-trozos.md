# 3. La búsqueda baja solo lo que necesita

Fecha: 2026-12-11 · Estado: aceptado

## Contexto

El boceto bajaba el texto de todos los documentos al abrir la página. Con los
89 documentos que se guardan son 22 MB, que irían a más con cada documento,
también en el móvil.

## Decisión

- `datos/buscar/<2 letras>.json`: índice invertido partido por las dos
  primeras letras de cada palabra (`{palabra: [[id del documento, veces],
  ...]}`), con la misma normalización que `norm()` de la web
  (minúsculas, sin tildes, palabras de 3 letras o más). Al buscar, se baja solo
  el trozo de cada palabra y se aceptan las palabras que empiezan igual.
- Los documentos se ordenan por cuántas veces sale lo buscado y se baja el
  texto (`datos/textos/<id>.json`) solo de los 24 que más lo tratan, de seis en
  seis, para enseñar las páginas y los fragmentos; la lista se actualiza a
  medida que llegan. El de una ficha que se abre se baja al abrirla.
- La ficha (título, autoría, resumen, etiquetas) se busca en la propia página.

## Validación

Con 118 documentos: 86.227 palabras en 1.175 trozos, 3,7 MB en total y el
mayor de 224 KB. Una búsqueda de dos palabras baja dos trozos y como mucho
24 textos.

## Consecuencias

- El índice guarda el número de cada documento y no su posición en
  `libros.json` (cambio del 11-12-2026, al empezar a mantenerla el bot): añadir
  uno solo cambia las palabras que salen en él, y una lista vieja en la caché
  del navegador no lleva a documentos equivocados.
- El texto bajado es el de `pdftotext`; un PDF escaneado sin texto solo se
  encuentra por su ficha.
