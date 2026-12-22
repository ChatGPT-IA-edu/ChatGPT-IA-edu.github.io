# 17. Un lector común con la Escuela Bilateria, que abre también EPUB

Fecha: 2026-12-22 · Estado: aceptado

## Contexto

Juanjo pidió que el lector de la Sala y el de la Escuela Bilateria abriesen también EPUB, y preguntó si no convenía hacer uno solo para no
tener que arreglar dos. El de la Escuela había salido de este, pero ya casi no compartían líneas y cada uno tenía mejoras que al otro le
faltaban.

## Decisión

- **El lector es un proyecto propio, `lector-documentos`**, y la Sala lleva una copia exacta en `lector/`. Sustituye al que iba dentro de
  `index.html` y a `pdfjs/`. Lo de la Sala se pone desde fuera: el aspecto, con variables de CSS; el buscador (ADR 7), «Mis lecturas» (ADR 6)
  y la página clara u oscura (ADR 8), con opciones. Los ADR 8 y 14 siguen valiendo, pero su código está ahora en ese proyecto.
- **`salaLecturas` no cambia**: lo guardado antes sirve, también el tamaño, la forma de leer y el sitio de la página.
- **Un EPUB, con páginas.** No las tiene, pero la Sala las necesita para el grosor del lomo, los resultados de la búsqueda y «Vas por la
  página N». `epub.py` lo reparte en páginas de unas 1.800 letras y guarda dónde empieza cada una; el lector cuenta por ellas.
- **El índice de un EPUB** lo saca el lector del propio libro: no va en `indices.json`.

## Alternativas descartadas

- **Contar un EPUB por porcentaje**, como hace el lector si no se le dan páginas: habría que cambiar en los cinco idiomas todo lo que habla de páginas,
  y una cita de la búsqueda sería menos precisa.
- **Pasar los EPUB a PDF**: se pierde lo que tienen de bueno, que la letra y la página se amoldan a la pantalla.

## Consecuencias

- La página de un EPUB en la Sala no es la de la edición en papel ni la de otro programa.
- Se pierde la nota del menú «Aspecto» que decía si la página seguía el tema de la Sala; lo sigue igual.

## Validación

Las páginas calculadas de cuatro libros (684), comparadas letra por letra con las del lector: todas empiezan donde dice. En una copia de la Sala con un EPUB
añadido, en Chromium, Firefox y WebKit, a 317, 390 y 1366 px, en claro y en oscuro: abrir desde la ficha y desde la búsqueda, lecturas guardadas antes del cambio,
descarga, Escape, «Ficha», la X, el botón de atrás, el aviso del final y volver por donde se iba.
