# 18. Un documento en PDF y en EPUB es una sola ficha

Fecha: 2026-12-22 · Estado: aceptado

## Contexto

Con el lector común (ADR 17) la Sala tiene documentos en PDF y en EPUB, pero cada uno en un solo formato. Juanjo preguntó si uno que esté
en los dos tendría una ficha o dos, y pidió contar con ello, con un campo nuevo que diga los formatos.

## Decisión

- **Una ficha y un libro en la estantería.** En la fuente, `formatos: ["pdf", "epub"]`; en el almacén, los dos archivos con el mismo número.
- **El PDF hace de principal**: da la portada, el texto que se busca, el índice y las páginas.
- **Las mismas páginas en los dos.** `construir.py` reparte el texto del EPUB en tantas páginas como tiene el PDF (`datos/lugares/<id>.json`).
  Así «Vas por la página 20» vale para los dos y se sigue en uno donde se dejó en el otro.
- **La ficha** tiene «Leer · PDF» y «Leer · EPUB», y una descarga para cada uno; en el móvil, donde no caben, se descargan desde la
  información del lector. La portada y la mesa de «Leyendo» abren el último formato que se leyó.

## Alternativas

- **Dos documentos relacionados**: el mismo libro saldría dos veces en la estantería, en la búsqueda y en las cuentas.
- **Guardar por separado por dónde se va en cada formato**: obliga a elegir cuál se enseña y a buscar el sitio al cambiar.

## Consecuencias

- La página del EPUB es aproximada: el reparto es por letras, y un PDF con muchas imágenes no lleva las mismas en cada página.
- El bot publica cada archivo del grupo como un documento. Si alguien sube los dos formatos, hoy se juntan a mano.

## Comprobación

En una copia de la Sala, con un documento de 61 páginas y un EPUB de prueba, en Chromium (1366 y 317 px), Firefox y WebKit: se empieza en
el PDF, se sigue en el EPUB por la misma página y se vuelve. Las 52 comprobaciones de la 1.16.0 siguen bien.
