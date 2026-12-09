# 3. El tema sigue al del sistema

Fecha: 2026-12-09 · Estado: propuesto

## Contexto

La versión anterior no tenía tema oscuro. Las webs de Juanjo llevan un botón
para cambiarlo, con el criterio de que al abrir manda el del sistema.

## Decisión

- Al abrir la web, el tema es el del sistema.
- Un botón en la cabecera cambia entre claro y oscuro; su rótulo dice lo que
  hace pulsarlo.
- Lo elegido se mantiene mientras el sistema no cambie el suyo; se guarda en
  `sessionStorage` (`cieTema`), así que no se recuerda en otra visita.
- `assets/tema.js` se carga en el `<head>` para que la página no parpadee.

## Consecuencias

La página de privacidad lo explica.

## Validación

Prueba con Playwright: el botón cambia el tema y su rótulo.
