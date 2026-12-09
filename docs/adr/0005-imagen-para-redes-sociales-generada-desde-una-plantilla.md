# 5. Imagen para redes sociales generada desde una plantilla

Fecha: 2026-12-09 · Estado: propuesto

## Contexto

Al compartir el enlace no salía ninguna imagen: la página no tenía etiquetas
Open Graph.

## Decisión

- `assets/redes.jpg` (1200×630) con el nombre, el lema, el logotipo y las
  cuatro piezas del grupo, en los colores de la página.
- Se genera con `node herramientas/redes.js` desde `herramientas/redes.html`,
  con Lexend local; así se rehace al cambiar el contenido.
- Etiquetas Open Graph y de X en la portada, con la imagen y su texto
  alternativo.

## Validación

Captura revisada a tamaño real; el título cabe en una línea.
