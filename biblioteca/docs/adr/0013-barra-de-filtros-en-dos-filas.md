# 13. La barra de filtros, en dos filas con su rótulo

Fecha: 2026-12-12 · Estado: sustituido por el ADR 16

## Contexto

La barra de debajo de la cabecera había ido creciendo con cada filtro (etiquetas, oficiales, año, mis lecturas,
los idiomas uno a uno y los once temas) y todo salía seguido, en dos o tres líneas sin orden aparente. Juanjo:
«esto está muy desordenado, se puede ordenar que no sea tan caótico y sea más fácil de saber lo que vemos?».

## Decisión

- **Dos filas, cada una con su rótulo**: «Filtrar» y «Temas», separadas por una línea. En el móvil, cada fila se
  desliza a lo ancho por su cuenta.
- **«Filtrar»**, en este orden: primero lo de cada persona («Favoritos», ADR 12, y «Mis lecturas», solo si hay
  algo), después etiquetas, oficiales, año e idioma. Lo marcado en cada filtro sale justo a su lado, con su ×.
- **El idioma, en un desplegable como el del año**, con el nombre del idioma y cuántos documentos quedarían. Los
  idiomas sueltos ocupaban una fila de botones que se confundían con los temas. Lleva un icono propio, distinto
  del globo que elige el idioma de la página.
- **«Temas»**, los once con su color y su número, como antes. En un aula del campus (ADR 10) esta fila no sale.

## Consecuencias

- Los filtros con desplegable se ven y se usan igual; elegir un idioma pide un toque más que antes.
- Las claves `idioma_anade` e `idioma_quita` de `textos.js` dejan de usarse.

## Validación

Con probar-web en Chromium, Firefox y WebKit, escritorio, móvil y tableta, tema claro y oscuro: se abre el
desplegable de idioma, se marca uno, sale a su lado con su × y se quita con ella.
