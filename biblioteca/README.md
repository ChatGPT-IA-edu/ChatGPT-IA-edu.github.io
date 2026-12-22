# Sala de lectura

La Sala de lectura de la Biblioteca digital es la página de la comunidad ChatGPT-IA-edu con los documentos sobre IA en educación
que se comparten en el [tema Biblioteca digital](https://t.me/ChatGPTedu/21753)
del grupo de Telegram: guías, marcos, normativa, estudios e informes, cada uno
con su ficha, para buscarlos, leerlos y descargarlos.

Dirección: https://chatgpt-ia-edu.github.io/biblioteca/. Un documento se abre
directamente con `#libro=<id>`, el número de su mensaje en el grupo.

## Cómo funciona

- **Qué se guarda.** Solo los documentos cuya licencia permite redistribuirlos
  (97 de 139). Los demás tienen ficha, pero se leen en la web de quien los
  publica. La licencia Creative Commons del propio documento manda sobre lo
  que diga su web; si el documento no dice nada, vale la de la web
  ([ADR 1](docs/adr/0001-que-documentos-se-guardan.md)).
- **Dónde están los PDF.** En repositorios aparte del grupo, los almacenes
  ([`biblioteca-pdf`](https://github.com/ChatGPT-IA-edu/biblioteca-pdf),
  y `biblioteca-pdf-2`… cuando se llene), servidos por GitHub Pages desde el
  mismo dominio que la web: leer un documento no avisa a ningún tercero
  ([ADR 2](docs/adr/0002-pdf-en-almacenes-de-github.md)).
- **Búsqueda.** La web no baja el texto de todos los documentos: un índice
  partido por las dos primeras letras de cada palabra dice en qué documentos
  sale y cuántas veces, y solo se baja el texto de los que más la tratan para
  enseñar las páginas ([ADR 3](docs/adr/0003-busqueda-por-trozos.md)). Se
  buscan palabras enteras o su comienzo; entre comillas, la frase exacta, que
  un índice de parejas de palabras seguidas encuentra sin bajar los textos; con
  un guion delante, se excluye una palabra. El botón «Cómo buscar» lo ofrece
  en un panel ([ADR 7](docs/adr/0007-frase-exacta-y-busqueda-avanzada.md)).
- **Una sola fuente.** Todo sale de `fuente/documentos.json`; lo que lee la
  web, en `datos/`, lo genera `herramientas/construir.py`
  ([ADR 4](docs/adr/0004-una-fuente-y-una-orden.md)).
- **Se mantiene sola.** Lo que se publica en el tema lo prepara el Bot de IA
  Educativa y lo añade a la web en unos minutos; si quien lo aportó lo quita
  del grupo con el botón del bot, sale también de la web ([ADR 5](docs/adr/0005-la-mantiene-el-bot.md)).

- **Mis lecturas.** La Sala recuerda la página por la que va cada documento
  y lo que se marca como leído, para seguir donde se dejó
  y filtrar por ello. Lo empezado deja su balda y va a una mesa de lectura,
  el último que se abrió, abierto, y los demás tumbados, con la página por la
  que se va; la × de cada uno, o «Devolver a la estantería» en su ficha, lo
  devuelve a su balda. Para notas, subrayados o seguir en otro dispositivo, cada
  ficha lleva a PageKeeper con el documento ya cargado
  ([ADR 6](docs/adr/0006-mis-lecturas-en-el-navegador.md)).
- **Favoritos.** Una estrella, desde la ficha o el menú de cada libro, para hacerse una selección propia, que
  va a su propio estante, el primero de la estantería; el botón «Favoritos» la enseña sola y deja compartirla con un enlace (`?sel=12,34,56`) o como lista para pegar
  en un correo o un aula. Quien abre el enlace ve esa selección y puede guardarla en sus favoritos
  ([ADR 12](docs/adr/0012-favoritos-y-selecciones-compartidas.md)).
- **Menú de cada libro.** Con el botón derecho, o dejando el dedo medio segundo
  en el móvil, sobre un lomo, un libro de la mesa o una portada: leer, la
  ficha, favorito, leído, devolver a la estantería, descargar, PageKeeper y
  compartir ([ADR 9](docs/adr/0009-menu-contextual-de-los-libros.md)).
- **Dentro del campus virtual.** Con `?aula=<tema>`, la Sala de un solo tema,
  sin botones de tema y con «Volver al aula»: así la incrusta cada aula de la
  Biblioteca digital del campus de Vibe Coding Educativo y ChatGPT-IA-edu
  ([ADR 10](docs/adr/0010-la-sala-dentro-del-campus.md)).

La página no recoge datos de quien la visita ni carga nada de terceros. Se puede instalar como aplicación ([ADR 15](docs/adr/0015-instalable.md)). Guarda
en el navegador, sin que salga de él, lo de «Mis lecturas» (se borra desde su
panel), los favoritos (se quitan con su estrella o con «Vaciar»), la vista elegida (estantería o portadas) para la próxima visita y,
mientras dura la pestaña, que ya se ha visto el aviso de bienvenida.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página entera: estilos, iconos, temas, procedencias y código. |
| `textos.js` | Los textos de la Sala en los cinco idiomas del sitio, con los nombres de los temas, las etiquetas, las comunidades y las licencias ([ADR 11](docs/adr/0011-la-sala-en-cinco-idiomas.md)). |
| `manifest.webmanifest`, `sw.js`, `icono*` | Lo que la hace instalable: el manifiesto, el service worker (va antes a la red y guarda copia de lo visto para abrir sin conexión, sin los PDF) y los iconos, sacados del de la pestaña ([ADR 15](docs/adr/0015-instalable.md)). |
| `lector/` | El lector de PDF y EPUB: una copia del proyecto `lector-documentos`, que aquí no se toca ([ADR 17](docs/adr/0017-un-lector-comun-que-abre-epub.md)). Lleva pdf.js (Apache 2.0). |
| `fuente/documentos.json` | **La fuente**: una entrada por mensaje del tema, con su ficha, su licencia y la decisión de guardarlo o no. |
| `fuente/temas.json` | Los 11 temas y sus colores (los de la web están también en `TEMAS` de `index.html`). |
| `fuente/descartados.json` | Mensajes del tema que no son documentos, con el motivo. |
| `fuente/etiquetas.txt` | Vocabulario cerrado de etiquetas: las fichas solo usan estas. |
| `herramientas/construir.py` | Genera `datos/` a partir de la fuente. |
| `herramientas/indices.mjs` | Saca el índice de un PDF (pdf.js en node); lo llama `construir.py`. |
| `herramientas/epub.py` | Saca de un EPUB sus páginas y su portada; lo llama `construir.py`. |
| `herramientas/licnorm.py` | Nombre corto y enlace de cada licencia. |
| `datos/` | Generado: `libros.json`, `indices.json`, `tecnico.json`, `portadas/`, `textos/`, `lugares/` (dónde empieza cada página de un EPUB), `buscar/` y `pares/`. No se edita a mano. |
| `docs/adr/` | Registro de decisiones. |
| `CHANGELOG.md` | Notas de cada versión. |
| `LICENSE.txt`, `LICENSE-CONTENIDOS` | Licencias del código (AGPL v3 o posterior) y de los contenidos (CC BY-SA 4.0). Cada documento conserva la suya. |

## Añadir un documento a mano

Lo normal es que lo haga el bot. A mano, primero `git pull`, y después:

1. Añadir su entrada a `fuente/documentos.json` (los campos, en `AGENTS.md`).
2. Si se puede guardar, subir el PDF como `<id>.pdf` (o el EPUB como `<id>.epub`, con su nombre en `archivo`) al almacén abierto y
   poner `"almacen"` en su entrada.
3. `python3 herramientas/construir.py --pdfs CARPETA` (la carpeta con el archivo,
   también si solo va enlazado, para sacar su portada).
4. Probar y publicar.

Necesita `pdfinfo`, `pdftoppm` y `pdftotext` (poppler-utils), Pillow, y node
con `npm install` hecho en `herramientas/`.

- **Página clara u oscura.** El menú «Aspecto» del lector oscurece la página,
  como PageKeeper, y deja elegir si las imágenes se invierten con ella o
  conservan su color; sigue el tema de la Sala mientras no se cambie
  ([ADR 8](docs/adr/0008-pagina-clara-u-oscura.md)).

## Comprobaciones tras cada cambio

1. La estantería y las portadas muestran todos los documentos.
2. Una búsqueda da los documentos y las páginas, y la ficha lleva a la página.
   «ia» no encuentra «materia»; `"pensamiento crítico"` da menos que sin
   comillas; «Cómo buscar» (frase, alguna, sin estas palabras) cambia el
   resultado, y el buscador del lector sigue las mismas reglas.
3. El lector abre un PDF del almacén, con índice, miniaturas y descarga; y un EPUB, por su página y con lo buscado señalado.
4. Un documento sin copia lleva a su web; el audio, al mensaje del grupo; lo
   que no tiene PDF, con su portada genérica.
5. Filtros de tema, etiquetas, idioma, oficiales, año y mis lecturas, solos y
   combinados.
6. Mis lecturas: pasar páginas, cerrar y volver a abrir sigue en la misma
   página; «Favorito» y «Leído» cambian el lomo y la
   portada; lo empezado pasa a la mesa (el último abierto, abierto, y al tocarlo
   sigue en su página; los demás, tumbados de ocho en ocho) y su × o «Devolver a
   la estantería» lo devuelve a su balda, con «Deshacer» en el aviso; la mesa
   y el carro se ocultan si se quedan sin libros a la vista, y caben a 900 px
   y en el móvil; «Cómo se lee» abre y cierra la leyenda, y su nota lleva a las portadas; «Seguir leyendo»
   arriba; «Borrar mis lecturas» lo deja todo limpio. El botón de PageKeeper abre el documento allí con su título.
7. «Aspecto»: con la página oscura, el papel y el texto se invierten; «Imágenes
   en su color» devuelve el suyo a las fotos; al cambiar el tema de la Sala,
   la página lo sigue. En las dos páginas, la continua y las miniaturas.
8. Menú de cada libro: botón derecho y pulsación larga, en las baldas, la mesa
   y las portadas, sin abrir el libro; sus marcas cambian el lomo y Esc lo
   cierra.
9. Chromium, Firefox y WebKit, en escritorio, móvil y tableta, tema claro y
   oscuro, y axe-core sin fallos.
10. En los cinco idiomas (`?lang=ca`, `gl`, `eu`, `en`): sin textos en castellano
    fuera del título, el resumen y la cita de cada documento; el selector de la
    cabecera cambia el idioma sin perder la búsqueda ni el libro abierto, y los
    rótulos caben en el móvil.

## Créditos

Autor: Juan José de Haro, para la comunidad ChatGPT-IA-edu. Los documentos son
de quienes los publicaron, con su licencia. Iconos de
[Lucide](https://lucide.dev/) (licencia ISC), lector con
[pdf.js](https://mozilla.github.io/pdf.js/) (Apache 2.0) y letra Lexend (OFL).
Página, fichas y búsqueda hechas con IA (Claude Code, diciembre de 2026),
[nivel 4 del MIAE](https://jjdeharo.github.io/miae/?nivel=4).
