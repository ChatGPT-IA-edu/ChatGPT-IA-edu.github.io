# 19. La ficha en el móvil: primero el resumen

Fecha: 2026-12-26 · Estado: aceptado

## Contexto

En el móvil, la ficha de un documento apenas dejaba sitio para el resumen (aviso de Juanjo, con una captura). La
portada ocupaba el 28 % de la altura y los botones, tres filas. Además, la altura se medía en `vh`, que no descuenta
la barra del navegador, y la última fila de botones quedaba cortada. En una pantalla de 317 × 566 px, el resumen
tenía 22 px.

## Decisión

Hasta 820 px de ancho:

- La portada va pequeña en la cabecera, junto al título. `ponerPortada()` la mueve allí, con su sello, y la devuelve a
  su página si la pantalla se ensancha. Al pulsarla se sigue abriendo el documento.
- La ficha se desplaza entera, cabecera incluida, y solo quedan fijos los botones: así un título muy largo no deja
  el resumen sin sitio.
- «Leer» va a lo ancho y los demás botones, en una sola fila de iconos con su rótulo debajo.
- La altura se mide en `dvh`, con `vh` de reserva.
- Los avisos salen por encima de los botones, no sobre ellos.

En pantallas más anchas no cambia nada.

## Validación

En 317 × 566 px, el resumen pasa de 22 a 229 px. Probado con Playwright en Chromium, Firefox y WebKit, de 317 a
1280 px, en vertical y apaisado, tema claro y oscuro, los cinco idiomas, con el título más largo, con documentos sin
copia y con dos formatos (simulado: aún no hay ninguno). Con el móvil apaisado, el resumen queda debajo de la
cabecera y hay que desplazarse para leerlo. No se ha probado en un teléfono real.
