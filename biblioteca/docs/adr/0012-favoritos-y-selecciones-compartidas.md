# 12. Favoritos y selecciones compartidas

Fecha: 2026-12-12 · Estado: aceptado

## Contexto

Juanjo pidió que se pudieran marcar favoritos «para hacerse uno su propia biblioteca», útil «para el que quiera
una selección de libros», y dejó la forma al agente. Una selección sirve sobre todo para pasarla a otras
personas: un claustro, un aula, un curso de formación. La Sala no tiene servidor ni cuentas y no recoge datos
de quien la visita (ADR 2, ADR 6), así que lo que se marca solo puede guardarse en el navegador, y la manera de
pasarlo a otra persona es el propio enlace.

## Decisión

- **Una estrella por documento.** Se marca y se quita desde la ficha (botón «Favorito», junto a «Leído») y desde el menú de cada libro (ADR 9). Es independiente de las lecturas: un libro puede estar leído y
  ser favorito. Se guarda en el mismo registro de «Mis lecturas» (`salaLecturas`, campo `fav` con el momento en
  que se marcó, que da el orden de la selección).
- **Un estante propio.** Juanjo: «deben ponerse en un estante aparte, de lo contrario no se ven». Los favoritos
  dejan su balda y pasan al primer estante de la estantería, solos (lo demás empieza en la balda de abajo), en
  el orden en que se marcaron y con una placa dorada «Tus favoritos» que, al pulsarla, deja ver solo ellos. Como
  en la mesa y el carro, cada libro está en un solo sitio: uno empezado sigue en la mesa.
- **Se ve también la estrella**: en el lomo, debajo del idioma (el título se acorta para dejarle sitio); en la
  portada, en la esquina de arriba; en la mesa, delante del título. La leyenda la explica cuando hay alguna.
- **Un filtro «Favoritos»**, solo cuando hay alguno; se combina con los demás filtros y con la búsqueda. Se pone
  con la placa del primer estante, «Tus favoritos» (desde la 1.15.2 ya no tiene placa entre los filtros, ADR 16).
  En las portadas, sin filtrar, una sección «Tus favoritos» detrás de «Seguir leyendo», con la tarjeta «Ver tus N
  favoritos» que pone el filtro. Con el filtro, los documentos van en el orden en que se marcaron.
- **Compartir la selección.** Con el filtro puesto, una franja dice cuántos son y ofrece «Copiar el enlace»
  (`?sel=12,34,56`, los números de los documentos en su orden), «Copiar la lista» (título, autoría, año y enlace
  de cada uno, más el de toda la selección, para pegar en un correo, un mensaje o un aula), «Enviar…» donde el
  dispositivo tiene menú de compartir, y «Vaciar», con un segundo toque para confirmar.
- **Abrir una selección compartida.** `?sel=` abre la Sala con solo esos documentos y una franja que lo explica,
  con «Guardar en mis favoritos» (añade los que falten, en su orden) y «Salir de la selección». Va en la
  consulta y no en el `#`, porque el `#` lo usa cada libro al abrirse (`#libro=`); al cerrar la ficha se
  conserva la consulta. Los números que ya no están en la Sala se ignoran; si no queda ninguno, se avisa.
- **Sustituyen a «Leer luego».** Al ver las dos marcas, Juanjo las tomó por lo mismo («a lo que tú llamabas leer
  luego es lo que yo llamé favoritos») y eligió dejar solo los favoritos, que además tienen estante y se
  comparten. Lo que alguien tuviera en «Leer luego» pasa a sus favoritos al abrir la Sala (ADR 6).
- **Borrar mis lecturas no se lleva los favoritos**: una selección cuesta de hacer y no debe perderse al limpiar
  las páginas guardadas. Se quitan con su estrella o con «Vaciar».

## Alternativas descartadas

- **Varias listas con nombre** (una por curso o tema): más potente, pero pide pantallas para crearlas,
  renombrarlas y elegir en cuál va cada libro. Con una lista y el enlace se cubre el caso habitual; se puede
  ampliar si se pide.
- **Guardar la selección en un servidor** para tener un enlace corto: rompe la regla de no tener servidor ni
  datos de quien visita.

## Consecuencias

- Los favoritos son de cada navegador, como las lecturas: no pasan del ordenador al móvil, salvo con el enlace.
- El enlace crece con la selección (unos seis caracteres por documento): cien documentos caben de sobra.
- La política de privacidad lo cuenta (`privP2` de `../assets/main.js`, portada 2.6).

## Validación

Con probar-web, en Chromium, Firefox y WebKit, escritorio, móvil y tableta, tema claro y oscuro: se marcan dos
libros desde la ficha y uno desde el menú; el contador da 3, salen 3 estrellas en los lomos y los 3 están solos
en el primer estante, con el siguiente tema en la balda de abajo; con el filtro
quedan 3 en la estantería y 3 en las portadas; la lista lleva el enlace de la selección; el enlace, abierto en
un navegador sin favoritos, enseña los 3 con su franja, cerrar una ficha no pierde `?sel=`, «Guardar en mis
favoritos» los añade y «Salir» quita `?sel=`; «Vaciar», con dos toques, los quita todos.
