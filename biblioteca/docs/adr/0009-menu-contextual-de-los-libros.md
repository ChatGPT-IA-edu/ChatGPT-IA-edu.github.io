# 9. Menú contextual de los libros

Fecha: 2026-12-11 · Estado: aceptado

## Contexto

Lo que se puede hacer con un documento (leerlo, apuntarlo para luego, marcarlo
como leído, devolverlo a la estantería, descargarlo, compartirlo) estaba solo
en su ficha: había que abrirla para cada cosa. Juanjo pidió un menú con el
botón derecho del ratón, y con una pulsación larga en el móvil, en las dos
vistas.

## Decisión

- **Un menú con las acciones de la ficha**, sobre cualquier libro: los lomos de
  las baldas y del carro, los libros de la mesa y las portadas. Primero leer
  (o «Seguir en la p. …») y ver la ficha; después «Añadir a favoritos» (desde la 1.13.0, ADR 12, que sustituye a «Leer luego»), «Marcar como
  leído» y, si está empezado, «Devolver a la estantería»; al final descargar,
  PageKeeper, copiar el enlace, el grupo y la web oficial. Solo salen las que
  ese documento admite (sin copia, no hay descarga ni PageKeeper) y cada
  marca dice lo que hará con ese libro («Quitar de favoritos», «Ya no está
  leído»). Lo que se marca desde el menú avisa abajo, sin abrir la ficha.
- **Cómo se abre**: botón derecho; en pantallas táctiles, el dedo quieto medio
  segundo (iOS no da el evento del menú del navegador, así que se mide el
  tiempo a mano, y si el dedo se mueve más de 10 px es que desliza por la
  balda y no se abre); con teclado, la tecla de menú o Mayúsculas+F10 sobre
  el libro enfocado. El toque que lo abre no abre además el libro.
- **Se maneja como un menú**: flechas, Inicio, Fin, Esc (vuelve al libro) y
  Tab lo cierra; se cierra tocando fuera, al desplazar o al cambiar el tamaño.
  Nunca se sale de la pantalla, y mientras está abierto no salen las notas
  flotantes de los lomos.
- **Sin el menú del navegador sobre los libros**: se sustituye solo encima de
  un libro; en el resto de la página sigue el de siempre. Se evita además que
  la pulsación larga seleccione el título.

## Consecuencias

- Lo mismo que en la ficha, a un gesto: sin código nuevo de lecturas, porque
  usa las mismas funciones (`devolver`, `descargar`, `enlacePK`).
- Es un atajo: todo sigue en la ficha, para quien no conozca el gesto.

## Validación

Chromium, Firefox y WebKit, en escritorio, móvil y tableta, tema claro y
oscuro: el menú sale con el botón derecho en el escritorio y con la pulsación
larga en táctil, sobre un lomo, un libro tumbado, el abierto de la mesa y una
portada, sin abrir el libro; «Leer luego» lo apunta, Esc lo cierra,
«Devolver a la estantería» saca el libro de la mesa y «Ver la ficha» la abre.
