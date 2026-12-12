# 11. La Sala en los cinco idiomas del sitio

Fecha: 2026-12-12 · Estado: aceptado

## Contexto

La Sala se hizo solo en castellano, dejando «las demás versiones para el final»
(`AGENTS.md`). El 12-12-2026 Juanjo pidió traducirla «a los idiomas habituales»:
los cinco del sitio y del campus (castellano, català, galego, euskara e inglés,
ADR 0001 del repositorio). La Sala es una sola página con unas 2.400 líneas, y
casi todo su texto lo arma el programa (la línea de arriba, la ficha, los
paneles, el lector), no el HTML.

## Decisión

- **Un archivo de textos, `textos.js`**, como el del campus: `TEXTOS.<idioma>`,
  con la misma clave en los cinco. Cada texto es una cadena o, si lleva datos o
  cambia con el número, una función. `T(clave, datos)` da el del idioma de la
  Sala y, si falta, el castellano. Sin bibliotecas de fuera (el sitio no tiene
  dependencias).
- **Lo fijo del HTML** lleva `data-t` (su texto), `data-th` (su HTML) o
  `data-ta="atributo:clave;…"`; el castellano se queda escrito en el HTML para
  quien no tenga JavaScript.
- **Las frases que se arman con los filtros** («12 documentos oficiales de
  Cataluña de 2025 en English…») no se traducen trozo a trozo: cada idioma da sus
  piezas `f_*` y las junta con `f_unir` a su manera. En inglés y euskera, que no
  encadenan así, van separadas por «·». Las listas se unen con la «o» y la «y» de
  cada idioma.
- **Se traduce lo que es de la Sala**: la interfaz, los temas, las etiquetas,
  las comunidades y los nombres de las licencias que no son una CC. Las claves
  siguen siendo las de la fuente (en castellano), así que los filtros, los
  enlaces y lo guardado en «Mis lecturas» no cambian con el idioma.
- **No se traduce lo que viene del documento**: el título, la autoría, la cita y
  el resumen se quedan como en la fuente, que el bot escribe en castellano
  (ADR 5). El resumen lleva `lang="es"` en los otros idiomas, para los lectores
  de pantalla.
- **La búsqueda encuentra también por el nombre traducido** de las etiquetas y
  del tema: en inglés, «assessment» encuentra los de «Evaluación».
- **Qué idioma sale**: el de `?lang=` (lo pasa el campus al abrir un aula); si
  no, el elegido con el selector de la cabecera o en la web de la comunidad, que
  lo guardan con la misma clave (`language`, misma web); si no, el del
  navegador; fuera de los cinco, castellano. Lo que ya decía la política de
  privacidad («guarda en tu navegador el idioma que eliges») vale tal cual.
- Al cambiar de idioma se rehace lo que está a la vista sin recargar: la
  búsqueda, los filtros y el libro abierto siguen.

## Alternativas descartadas

- **Una biblioteca de i18n**: añadiría una dependencia a una web que no tiene
  ninguna, para lo que hace una función de una línea.
- **Una página por idioma**: cinco copias de 2.400 líneas que mantener a la vez.
- **Traducir también los resúmenes**: haría falta que el bot los escribiera en
  cinco idiomas al publicar cada documento y rehacer los 140 que hay. Juanjo
  decidió el 12-12-2026 dejarlos en castellano: casi todos los documentos están
  en castellano, y quien lee en catalán, gallego o euskera también lo lee.

## Consecuencias

- Todo texto nuevo de la Sala va en `textos.js`, en los cinco idiomas, en el
  mismo cambio; sin él sale en castellano. Una etiqueta nueva de
  `fuente/etiquetas.txt` o una licencia nueva necesita su fila en `etiq` o
  `licencias` de los otros cuatro idiomas; sin ella sale en castellano.
- Las traducciones las hizo la IA (Claude) y no las ha revisado una persona
  nativa de cada idioma: el euskera es el que más conviene que revise alguien.

## Cómo se validó

Con `probar-web` en Chromium, Firefox y WebKit, en escritorio, móvil y tableta,
con el tema claro y el oscuro, en cada idioma (`?lang=`): sin errores de
JavaScript ni desbordamiento, con las capturas revisadas (cabecera, barra de
filtros, línea de arriba con búsqueda y filtros, ficha y lector). Un script de
node comprueba que los cinco idiomas tienen las mismas claves, del mismo tipo y
con el mismo HTML.

## Cabecera de la Sala (1.12.2, 12-12-2026)

Quien llega directamente a la Sala puede desconocer la relación entre la
Biblioteca digital y el grupo. La cabecera explica el origen de los documentos
en los cinco idiomas y enlaza el nombre del grupo a Telegram. El pie conserva
los enlaces al tema concreto y a la web de la comunidad.
