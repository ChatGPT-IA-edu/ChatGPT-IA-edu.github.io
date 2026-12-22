# AGENTS.md · Sala de lectura

La web se llama «Sala de lectura» (desde la 1.2.0): «Biblioteca digital» es el
tema 21753 del grupo de Telegram, de donde salen los documentos. En los textos
de la web y del bot no se llama «Biblioteca digital» a la web.

Lee antes el `README.md` de esta carpeta y sus ADR. Las normas del sitio
(`../AGENTS.md`) valen también aquí.

**Idiomas** (ADR 11): los textos de la Sala están en `textos.js`, con la misma
clave en los cinco idiomas del sitio (castellano, català, galego, euskara e
inglés); en el HTML, `data-t`, `data-th` o `data-ta`, y en el programa,
`T('clave', datos)`. Todo texto nuevo se traduce en el mismo cambio. Una
etiqueta nueva de `fuente/etiquetas.txt`, un tema nuevo o una licencia nueva
que no sea CC necesita su fila en `etiq`, `temas` o `licencias` de los otros
cuatro idiomas (si falta, sale en castellano). El título, la autoría, la cita y
el resumen de cada documento no se traducen. Para probar un idioma:
`?lang=ca` (o gl, eu, en). Al cambiar `textos.js`, se sube también su `?v=`.

## La fuente: `fuente/documentos.json`

Una entrada por documento del tema 21753 del grupo, `id` = número del mensaje,
también los que se aportaron solo como enlace. `datos/` se regenera con
`python3 herramientas/construir.py`, que es incremental: solo saca el texto, la
portada y el índice de lo que no los tiene. A lo que no tiene PDF a mano le
hace una portada genérica (color de su tema, título y autoría).

**La mantiene el bot** (ADR 0068 del repositorio `bot-chatgpt-ia-edu`): lo que
se publica en el tema a partir del mensaje 55431 lo prepara el Bot de IA
Educativa en el NAS y, en cuanto lo tiene, lo añade aquí, sube el PDF al
almacén y hace el commit, firmado «Bot de IA Educativa». Si quien lo aportó lo
quita del grupo con el botón del bot (puede hacerlo durante 48 horas), el bot
lo retira de la fuente y del almacén, y `construir.py` borra su
portada, su texto y su rastro en la búsqueda. Antes de tocar la fuente a
mano, `git pull`: el bot puede haber publicado mientras tanto.

`fuente/descartados.json` recoge los mensajes del tema anteriores al 55431 que
no son documentos (vídeos, noticias, publicaciones de redes, enlaces rotos), con
el motivo, para no volver a revisarlos.

| Campo | Qué es |
|---|---|
| `id`, `llegada`, `archivo`, `mb` | Mensaje, fecha (AAAA-MM-DD), nombre del archivo y peso en Telegram. |
| `titulo`, `corto`, `autor`, `firma`, `anyo`, `idioma` | `corto` ≤ 38 caracteres (el lomo); `firma` ≤ 32 (autoría abreviada); `idioma`: es, ca, en, gl, eu…; `anyo` puede faltar. |
| `resumen`, `claves` | Resumen de 45 a 75 palabras; de 3 a 7 etiquetas, solo de `fuente/etiquetas.txt`. |
| `tema` | Uno de `fuente/temas.json`. |
| `procedencia` | Lista: `estado`, una comunidad (`cataluna`, `canarias`…), `ue` o `internacional`; vacía si no es de una administración. Las claves, en `PROC` de `index.html`. |
| `veredicto` | `guardar` (la licencia permite redistribuirlo) o `solo_enlace`. |
| `licencia`, `evidencia`, `donde`, `url_oficial`, `confianza`, `nota` | La licencia, la prueba (cita literal), dónde se vio, la web oficial del documento y lo seguro que es. |
| `almacen` | Repositorio donde está su PDF o su EPUB (`biblioteca-pdf`…), solo si se guarda. |
| `formatos` | Solo si el documento está en los dos: `["pdf", "epub"]`. En el almacén, `<id>.pdf` y `<id>.epub`. Es una sola ficha (ADR 18). |
| `duplicado_de` | Si es un repetido: el `id` que se queda. No sale en la web. |
| `sustituido_por` | Si hay una versión más reciente en la biblioteca: su `id`. |
| `sin_indice` | El índice que se saca de este PDF no sirve: no se enseña. |
| `audio` | No es un PDF (lleva al mensaje del grupo). |
| `no_descargable` | La licencia permite guardarlo, pero su web no deja bajar el PDF de forma automática: va como `solo_enlace` y la ficha lo explica. |

## Normas

- **Licencias** (ADR 1): solo se guarda lo que la licencia permite. La CC del
  propio documento manda sobre lo que diga su web; si el documento no dice
  nada, vale la de su web. Ante la duda, `solo_enlace`.
- **Almacenes** (ADR 2): los PDF solo se añaden, nunca se reescriben; solo se
  borra el que quien lo aportó retira del grupo. Tope de
  800 MB por almacén; las normas para abrir el siguiente están en el
  `AGENTS.md` del almacén. El texto de los documentos que no se guardan no se
  publica (`datos/textos/` solo tiene los de `guardar`).
- **Repetidos**: antes de añadir, buscar por título y autoría en la fuente. Si
  es otra versión del mismo documento, la antigua lleva `sustituido_por`.
- **`datos/` no se edita a mano**, salvo una portada hecha a propósito (la del
  audio 44714), que `construir.py` respeta porque ya existe. Para rehacer algo
  de un documento, se borra lo suyo (su texto, su portada, su entrada en
  `tecnico.json` o en `indices.json`) y se vuelve a construir.
- **Privacidad**: nada que cargue recursos de terceros ni recoja datos. Si
  cambia lo que se guarda en el navegador, se cambia `../privacidad.html`
  (claves `privP2` de `../assets/main.js`, en los cinco idiomas).
- **Versiones**: número en el pie, fila en `CHANGELOG.md` y etiqueta
  `biblioteca-vX.Y.Z`.
- **Instalable** (ADR 15): `sw.js` va siempre antes a la red, así que una versión nueva
  llega sin tocarlo; solo se cambia `CACHE` si cambia lo que guarda. Nada de los almacenes
  de PDF entra en la caché.

## El lector

`lector/` es una copia del proyecto `lector-documentos` y aquí no se toca (ADR 17): se cambia allí y se trae con su
`herramientas/actualizar.mjs`. Lo de la Sala está en `index.html`: las variables `--lector-*` y el apartado «Lector» del programa
(por dónde se va, el buscador, el aspecto guardado).

Un EPUB lleva en `archivo` un nombre acabado en `.epub` y va en el almacén como `<id>.epub`. `herramientas/epub.py` lo reparte en
páginas contando las letras igual que el lector: si cambia `corridoHtml` en uno, cambia en el otro.

## Probar

```bash
# La web con el almacén al lado, como en GitHub Pages
mkdir -p /tmp/sitio && ln -sfn ~/Documentos/github/chatgpt-ia-edu.github.io/* /tmp/sitio/ \
  && ln -sfn ~/Documentos/github/biblioteca-pdf /tmp/sitio/biblioteca-pdf
cd /tmp/sitio && python3 -m http.server 8793
probar-web http://127.0.0.1:8793/biblioteca/ -n chromium,firefox,webkit -d escritorio,movil,tableta -t ambos
```
