# 14. Ampliar la zona de lectura

Fecha: 2026-12-12 · Estado: aceptado; el código, en `lector-documentos` (ADR 17)

## Contexto

Con el móvil en horizontal, la barra del navegador, la barra de arriba del lector y la de abajo (página,
tamaño y forma de leer) dejaban una franja de unas pocas líneas para el documento. Juanjo: «El lector de pdf
necesita un botón para maximizar la zona de lectura. Con el móvil horizontal prácticamente no se puede leer».
El lector ya tenía un botón de pantalla completa, pero oculto en pantallas de menos de 821 px, y en el iPhone
Safari no deja poner a pantalla completa más que los vídeos.

## Decisión

- **Un botón «Amplía la zona de lectura»** en la barra del lector, en todos los tamaños (sustituye al de
  pantalla completa). Quita las dos barras del lector y, donde el navegador lo permite (Chrome y Firefox en
  Android y en el ordenador), pone el lector a pantalla completa, sin la barra del navegador. Donde no lo
  permite (el iPhone), se quedan solo sin barras, que es la mayor parte de lo que se gana.
- **Para volver**, un botón redondo y discreto en la esquina de arriba a la derecha, Esc o salir de la pantalla
  completa con el gesto del sistema. En modo libro siguen las flechas para pasar página. Cerrar el lector
  también lo deja como estaba.
- **No se recuerda** para la próxima vez: la pantalla completa solo se puede pedir con un toque de quien lee.

## Validación

Con probar-web, en Chromium, Firefox y WebKit, en escritorio, tableta y móvil en horizontal (915 × 412): el
botón se ve, al pulsarlo desaparecen las barras y crece la zona de la página, y el botón de la esquina y Esc
vuelven a enseñarlas sin cerrar el lector. En Firefox sin ventana, la tableta simulada encoge al pasar a pantalla
completa porque su «pantalla» virtual (768 px) es más pequeña que la tableta: es cosa del entorno de prueba. La pantalla completa en un móvil de verdad, pendiente de que Juanjo
la pruebe en el suyo (Playwright no la reproduce).
