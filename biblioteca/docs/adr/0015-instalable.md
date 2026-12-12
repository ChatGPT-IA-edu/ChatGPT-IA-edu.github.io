# 15. La Sala, instalable

Fecha: 2026-12-12 · Estado: aceptado

## Contexto

Juanjo preguntó si la Sala era instalable y pidió que lo fuera. No tenía manifiesto ni service worker, así que
los navegadores no ofrecían instalarla.

## Decisión

- **Manifiesto** (`manifest.webmanifest`): nombre «Sala de lectura · Biblioteca digital de ChatGPT-IA-edu»,
  nombre corto «Sala de lectura», `start_url` y `scope` en la propia carpeta, ventana propia (`standalone`), los
  colores de la Sala y los iconos sacados del de la pestaña (los libros en la balda): 192 y 512 px, uno adaptable
  para Android con el dibujo dentro de la zona segura y otro de 180 px para el iPhone. El manifiesto va en
  castellano; dentro, la Sala sigue en el idioma de cada persona (ADR 11).
- **Service worker** (`sw.js`) que siempre va antes a la red y guarda una copia de lo que llega; la copia solo
  se usa sin conexión. Así nadie se queda con una versión vieja tras publicar una nueva, y no hace falta cambiar
  el nombre de la caché en cada versión. No guarda los PDF de los almacenes (pesan mucho y el lector los pide a
  trozos), ni las peticiones parciales, ni nada de otro sitio.
- **Fuera de un aula del campus** (ADR 10): incrustada en el campus no se registra.
- **Sin botón propio de instalar**: lo ofrece el navegador (el icono de la barra de direcciones en el ordenador,
  «Instalar aplicación» o «Añadir a pantalla de inicio» en el menú del móvil).

## Consecuencias

- La política de privacidad cuenta que se guarda una copia de las páginas vistas (portada 2.7). No son datos de
  quien lee, sino los archivos de la propia web.
- Sin conexión se abre la Sala con lo ya visto; la búsqueda solo encuentra en los trozos de índice que ya se
  habían bajado, y los PDF se leen solo si se descargaron.

## Validación

Chromium (`Page.getInstallabilityErrors` por el protocolo de depuración) no da ningún error de instalación ni
del manifiesto; con la red cortada, la Sala vuelve a abrir con sus libros. probar-web en Chromium, Firefox y
WebKit, escritorio y móvil, sin errores. La instalación en un móvil de verdad, pendiente de que Juanjo la pruebe.
