# 10. La Sala dentro del campus virtual

Fecha: 2026-12-11 · Estado: aceptado

## Contexto

El campus de Vibe Coding Educativo pasa a ser el «Campus virtual de Vibe Coding
Educativo y ChatGPT-IA-edu», con un edificio para la Biblioteca digital. Juanjo
pidió un aula por tema y, en cada una, la Sala misma con el tema aplicado, sin
abrir otra ventana, «así se aprovecha toda su potencia» y no salen tantos
documentos a la vez. El campus es de otro repositorio
(vibe-coding-educativo.github.io, `vce-app_edu/campus`, su ADR 0007) y la
incrusta en un `iframe`.

## Decisión

- **Modo aula: `?aula=<tema>`**, con una de las claves de `fuente/temas.json`.
  La Sala carga entonces solo los libros de ese tema (`LIBROS` filtrado al
  arrancar): los idiomas y sus recuentos, las etiquetas, los oficiales, el
  carro, la mesa y la búsqueda se quedan dentro del tema sin tocar cada
  función. Un resultado de la búsqueda de otro tema no pasa `pasaFiltros`.
- **El tema no se cambia**: sin botones de tema, y `filtrarTema` no hace nada
  (el separador de la estantería y el tema de la ficha tampoco).
- **La cabecera dice dónde se está**: el tema es el título, con su color, y
  debajo «Sala de lectura · N documentos de la Biblioteca digital…». Delante,
  un botón «Volver al aula» que avisa al campus con
  `parent.postMessage({ sala: 'salir' }, '*')`; es el campus quien la cierra.
- **`&tema=dark|light`** pone el día o la noche del campus al abrirla, con
  `cieTema.alternar()` si hace falta. Dentro de la Sala se puede cambiar igual.
- Sin `?aula`, la Sala no cambia en nada.

## Consecuencias

- Lo leído dentro del campus queda aparte de lo leído en la Sala abierta
  directamente: el navegador guarda por separado los datos de una página
  incrustada en otro sitio. Juanjo lo sabe y lo acepta.
- El buscador del campus no encuentra los documentos de la biblioteca: se
  buscan dentro de la Sala de cada aula. Se podrá añadir si hace falta.
- Si cambian las claves de los temas, el campus deja de encontrar las aulas
  viejas (sus direcciones `#biblioteca-digital/<tema>`): sus aulas salen de
  `fuente/temas.json`, así que se ponen al día solas, pero los enlaces viejos no.

## Cómo se validó

Con la Sala y el campus en local (la Sala en el puerto 8766, con CORS): en
Chromium y Firefox, en escritorio y móvil, de día y de noche, el aula de «Ética
y pensamiento crítico» abre la Sala con sus 15 documentos, sin botones de tema,
con el tema del campus; la búsqueda de «privacidad» se queda en 6 de ellos sin
errores, y «Volver al aula» la cierra. En el móvil de Juanjo se abre la ficha
dentro del campus. El WebKit de Playwright en Linux no dibuja
bien el 3D del campus (ya pasaba antes): falta verlo en un iPhone.
