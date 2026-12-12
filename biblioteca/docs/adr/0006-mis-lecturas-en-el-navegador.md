# 6. Mis lecturas, en el navegador de quien lee; lo demás, en PageKeeper

Fecha: 2026-12-11 · Estado: aceptado

## Contexto

Juanjo quería que la Sala hiciera de «lector personal»: que de un libro
guardara la página por la que se va. Había dos caminos para ir más allá:
convertir el lector de la Sala en un lector completo (notas, subrayados,
sincronizar entre dispositivos) o quedarse en lo que sirve a quien vuelve a la
Sala y mandar lo demás a PageKeeper, el lector de PDF y EPUB que ya guarda
todo eso en la nube de cada persona.

La Sala no tiene servidor ni cuentas, y no recoge datos de quien la visita
(ADR 2, `../privacidad.html`).

## Decisión

- **En la Sala, solo lo que sirve para volver.** La página por la que se va
  en cada documento, «Leer luego» y «Leído», el filtro «Mis
  lecturas» y «Seguir leyendo» en la línea de arriba (y en las portadas, una
  sección). Se guarda en `localStorage` (`salaLecturas`: por número de
  documento, `p`, `n`, `t`, `luego`, `leido`) y no sale del navegador. Se
  borra desde el panel de «Mis lecturas», con un segundo toque para confirmar,
  sin ventanas.
- **Empezar es pasar de la primera página.** Abrir un documento y cerrarlo no
  lo pone en «Leyendo». Si se marca como leído, manda sobre lo demás; si se
  empieza uno que estaba para luego, pasa a «Leyendo». Al llegar a la última
  página se avisa de que se puede marcar como leído, pero no se marca solo:
  muchos documentos terminan en anexos y bibliografía que no se leen.
- **Lo demás, en PageKeeper.** Cada ficha con copia lleva «Leer en
  PageKeeper», que abre `https://pagekeeper.github.io/#libro=<PDF>&nombre=<título>`:
  PageKeeper pregunta, lo descarga desde el almacén (GitHub Pages permite la
  descarga desde otro origen) y lo guarda con su título. El nombre en el
  enlace se añadió a PageKeeper en su 1.8.0 para esto, porque el almacén
  guarda los PDF por número.
- **Las marcas en la estantería son objetos de la propia escena**: un punto
  de libro de papel que asoma por arriba (rojo si es para luego) y una marca
  de leído siempre en el mismo sitio del lomo, encima del sello «WEB». La
  leyenda las explica solo cuando hay alguna.
- **Lo empezado, en una mesa de lectura** (1.6.0, a petición de Juanjo: las
  marcas no bastaban para ver qué se está leyendo). Como los recién llegados
  en su carro, los libros empezados dejan su balda y pasan a una mesa, a la
  izquierda de la estantería: todos, tumbados para que el título se lea en
  horizontal y quepa al lado la página por la que se va, en montones de ocho
  (el último abierto, arriba; desde el segundo montón, en otra fila, detrás).
  El último que se abrió está abierto sobre la mesa (1.7.0, a petición de
  Juanjo: «el libro que se está leyendo debería aparecer abierto»): título en
  la página izquierda; en la derecha, la página y una barra de avance. Desde
  la 1.8.0 está dibujado como un libro (tapa, canto de las hojas, páginas
  curvadas hacia el lomo y renglones): con una tarjeta plana no se veía que
  lo fuera («no se ve bien que es un libro»). Al
  tocarlo sigue la lectura en esa página. Filtrar o buscar los trata como al
  resto.
- **Sacarlos de la mesa, a la vista** (1.7.0, Juanjo pidió «algo que sea
  fácil de ver y hacer»): cada libro de la mesa lleva una × siempre visible, y
  la ficha, el botón «Devolver a la estantería». Olvida la página guardada y
  lo devuelve a su balda sin preguntar; el aviso de abajo lleva «Deshacer»
  durante siete segundos. «Leído» también lo saca, con su marca. Entre 821 y 1180 px de
  ancho, la mesa y el carro van en una fila encima de la estantería, para que
  quepa todo; en el móvil, encima, como ya iba el carro.
- **La leyenda, plegada.** Estorbaba al lado de la estantería: ahora es un
  botón «Cómo se lee» en el rincón de arriba a la izquierda que la abre y la
  cierra (también con Esc o tocando fuera).

### La vista de cada libro (1.10.0)

Juanjo: «el lector debe conservar el estado de lectura de cada libro: pagina, zoom, libro o continua, etc».
Junto a la página, cada libro guarda su vista (`v`): la forma de leer (libro o continua), el tamaño y el
sitio dentro de la página, en proporción al tamaño de la mesa para que sirva aunque cambie la ventana. Se
apunta al ampliar, al cambiar de forma de leer, al desplazarse (medio segundo después de parar) y al cerrar
el lector. Al abrirlo se recupera; el sitio exacto, solo si se vuelve a la misma página (a doble página, a
la misma hoja abierta), porque abrir en otra página, desde un resultado de búsqueda o «Leer desde el
principio», pide empezar arriba. Un libro sin vista guardada toma la forma de leer del último que se ha
leído. Devolver un libro a su balda olvida también su sitio. El aspecto de la página (clara u oscura) sigue
siendo uno para toda la Sala, porque es una preferencia de quien lee y no del libro.

### La vista de la Sala (1.12.1)

Juanjo: «al seleccionar estanteria o portadas en la sala de lectura debe ser persistente para cada usuario».
La vista elegida, estantería o portadas, pasa de `sessionStorage` (duraba lo que la pestaña) a
`localStorage` (`salaVista`), en el navegador de cada persona y sin salir de él, como lo demás de este ADR.
La próxima visita abre en la vista en que se dejó; quien no ha elegido nunca, en la estantería. El aviso de
bienvenida ya visto sigue durando lo que la pestaña. La política de privacidad lo cuenta (portada 2.5).

### Los favoritos sustituyen a «Leer luego» (1.13.0)

Los favoritos van en el mismo registro (`fav`), pero tienen su propio ADR (12): «Borrar mis lecturas» ya no los
quita. «Leer luego» (el punto rojo en el lomo y la cinta en la portada) se retiró: Juanjo lo vio como lo mismo
que los favoritos y prefirió dejar solo estos. Al abrir la Sala, lo que alguien tenía en «Leer luego» pasa a sus
favoritos (`luego` se convierte en `fav`), así que nadie pierde lo apuntado. «Mis lecturas» queda en «Leyendo» y
«Leídos».

## Consecuencias

- La Sala sigue sin servidor ni cuentas. Lo de «Mis lecturas» es de cada
  navegador: no pasa del ordenador al móvil. Para eso está PageKeeper.
- La política de privacidad de la web (`privP2` de `../assets/main.js`, en los
  cinco idiomas) cuenta lo que se guarda y cómo borrarlo.

## Validación

Probado con probar-web en Chromium, Firefox y WebKit, en escritorio, móvil y
tableta, con tema claro y oscuro: la página se guarda al pasar de página, se
recupera al recargar, los filtros cuentan bien y las marcas salen en lomos y
portadas. El enlace a PageKeeper se comprobó abriéndolo en PageKeeper.

Mesa (1.6.0): con siete empezados, dos montones, el más reciente arriba,
ninguno repetido en las baldas ni en el carro; un filtro de tema deja en la
mesa solo el que cumple; devolverlo lo pone en su balda y borra su registro.
1.7.0: con uno y con siete empezados, el más reciente sale abierto y al
tocarlo sigue en su página; la × de un tumbado y la del abierto lo devuelven
(la del abierto no lo abre), «Deshacer» lo vuelve a poner con su página y el
botón de la ficha también lo devuelve, en los tres navegadores, los tres
tamaños y los dos temas; axe-core sin fallos. Sin desbordamiento en el móvil ni a 900, 1000 y 1200 px.

1.10.0: un libro en continua, ampliado al 150 % y bajado hasta media página 6, y otro en modo libro en la
página 9, al 200 % y desplazado, se cierran, se recarga la Sala y se vuelven a abrir desde la mesa: los dos
salen con su forma de leer, su tamaño, su página y su sitio (a unos pocos píxeles), y un tercero sin vista
toma la forma de leer del último; en Chromium y Firefox, en escritorio, móvil y tableta, sin errores.
