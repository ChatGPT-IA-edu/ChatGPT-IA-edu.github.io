# 4. Una sola fuente y una orden que lo genera todo

Fecha: 2026-12-11 · Estado: aceptado

## Contexto

Los datos se prepararon con varios scripts y retoques a mano (licencias,
fichas, índices). Para que la biblioteca crezca sin trabajo manual, y para que
el bot del grupo la pueda mantener solo, tiene que haber un único sitio que
editar y una orden que haga el resto.

## Decisión

- `fuente/documentos.json` es la fuente: una entrada por mensaje del tema, con
  ficha, licencia y decisión. Los campos, en `AGENTS.md`.
- `herramientas/construir.py` genera `datos/`. Es incremental: de cada
  documento nuevo saca una vez su número de páginas, portada, texto e índice, y
  luego rehace `libros.json` y la búsqueda. Busca el PDF en las carpetas que se
  le den, en los almacenes clonados junto al repositorio o, si no, en el
  almacén publicado.
- Los índices se sacan con pdf.js en node (`indices.mjs`): el del propio PDF si
  sus títulos están de verdad en las páginas a las que lleva; si no, los
  títulos por tamaño de letra. `construir.py` los limpia (quita la entrada
  «Índice», une títulos partidos, pasa a minúsculas los que van en
  mayúsculas). Los que no sirven se marcan con `sin_indice`.

## Validación

- Con los datos ya hechos, la orden reproduce exactamente `libros.json` y los
  1.175 trozos de búsqueda.
- Borrado lo de un documento, lo vuelve a sacar idéntico, tanto del almacén
  local como bajándolo del publicado.

## Consecuencias

- `datos/` no se edita a mano; lo que se quiera cambiar se cambia en la fuente.
- Requiere poppler-utils, Pillow y node con pdfjs-dist.
