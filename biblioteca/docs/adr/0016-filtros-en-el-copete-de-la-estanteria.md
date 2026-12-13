# 16. Los filtros, como placas en el copete de la estantería

Fecha: 2026-12-13 · Estado: aceptado · Sustituye al ADR 13

## Contexto

La barra de dos filas del ADR 13 seguía siendo confusa: once píldoras de temas centradas, que se partían donde
caían, debajo de otra fila de botones marrones rellenos que parecían pulsados aunque no lo estuvieran. Juanjo:
«no me gustan las etiquetas centradas, queda todo confuso, hay que buscar sistemas alternativos».

Se compararon en una maqueta cinco sistemas: un panel lateral, un panel desplegable con columnas, las dos filas
alineadas a la izquierda con los temas en rejilla, una barra de desplegables y la barra integrada en la propia
estantería (placas en el copete o un fichero de catálogo junto a ella). El panel lateral lo descartó porque no
lo quería siempre a la vista; de la barra de desplegables quiso todo en una sola línea; y eligió las placas en el
copete, que integran los filtros en la sala sin quitarle sitio a la estantería.

## Decisión

- **Los filtros son placas de latón atornilladas al copete**, la tabla de arriba de la estantería: Mis lecturas
  (si hay algo), Temas, Etiquetas, Oficiales, Año e Idioma. Favoritos no lleva placa (1.15.2): repetía la del
  primer estante, «Tus favoritos», que hace lo mismo; en «Portadas», su sección lleva siempre la tarjeta «Ver tus
  N favoritos», que pone el filtro y, con él, la franja de compartir la selección (ADR 12). Cada placa abre su lista; la placa
  lleva grabado cuántas cosas hay marcadas en ella. «Cómo se lee» es otra placa, en el otro extremo, solo con
  el icono ⓘ y el rótulo al pasar por encima, para que quepa en la línea con todas las demás (1.15.3); su
  ventana sale justo debajo de ella. Si aun así el copete se queda corto (la mesa de «Leyendo» estrecha la
  estantería, y en el móvil y la tableta), las placas pierden su icono y quedan solo con el rótulo; se mide en los
  cinco idiomas.
- **En «Portadas»**, que no tiene estantería, las mismas placas van en una barra encima de las portadas, con los
  colores de la página y no de madera.
- **Los temas, con casillas, como los demás filtros**: se pueden marcar varios y salen los documentos de
  cualquiera de ellos. Antes solo se podía uno. La placa de tema de cada estante sigue eligiendo ese tema solo.
- **Cada lista tiene arriba «Desmarcar todo»**, que solo aparece cuando hay algo marcado en ella.
- **Lo marcado sale debajo de la línea de arriba**, cada cosa con su ×, en lugar de al lado de cada botón.
- **Sin la frase de ayuda** («Pulsa un libro para abrir su ficha…»): la línea de arriba solo aparece cuando hay
  algo que decir (lo que se busca o se filtra, o por dónde ibas).
- **En el móvil, primero el carrito de «Recién llegados»**, después la estantería con sus placas y al final la
  mesa de «Leyendo». En la 1.15.0 la estantería iba primero, para tener los filtros arriba; Juanjo prefirió que
  las novedades se vean antes (1.15.1).
- En un aula del campus (ADR 10) no hay placa de temas.

## Consecuencias

- Los filtros dejan de ocupar una franja propia encima de la sala: forman parte del mueble.
- Las listas son los mismos paneles de antes (etiquetas con buscador, oficiales por España y fuera, años,
  idiomas, mis lecturas), con uno nuevo para los temas.
- Dejan de usarse las claves `pulsa`, `solo_tema`, `fila_filtrar`, `quitar_todas` y `quitar_todos` de
  `textos.js`, que se quitan; se añaden `b_tema_t`, `tema_nota` y `desmarcar`, y `f_tema` recibe una lista.

## Validación

Con probar-web en Chromium, Firefox y WebKit, escritorio, móvil y tableta, tema claro y oscuro (18
combinaciones), con un guion que marca dos temas y comprueba el número de la placa, lo marcado debajo y
«Desmarcar todo»; marca un año y lo quita con su ×; usa la placa de un estante; abre «Cómo se lee» y mide que
sale debajo de su botón y dentro de la pantalla; pasa a «Portadas» y filtra por una etiqueta desde la barra de
allí. Sin errores de JavaScript ni desbordamiento, con las capturas revisadas. En un aula del campus no sale la
placa de temas.
