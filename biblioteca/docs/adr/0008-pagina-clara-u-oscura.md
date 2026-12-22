# 8. Página clara u oscura, como en PageKeeper

Fecha: 2026-12-11 · Estado: aceptado; el código, en `lector-documentos` (ADR 17)

## Contexto

El lector ponía siempre la página en blanco, también con el tema oscuro de la
Sala: de noche deslumbra. PageKeeper ya resolvió cómo oscurecer un PDF y qué
hacer con sus imágenes.

## Decisión

- **Un menú «Aspecto»** en la barra del lector (en el móvil, solo el icono):
  página «Clara» u «Oscura» y, con la oscura, la casilla «Imágenes en su
  color». Un solo botón con un panel pequeño, para no llenar la barra.
- **La página sigue el tema de la Sala.** Lo elegido en el menú dura mientras
  el tema no cambie, y solo en esta pestaña (`sessionStorage`), igual que el
  tema ([ADR 0003 de la web](../../../docs/adr/0003-el-tema-sigue-al-del-sistema.md)): cuando el tema cambia, la
  página vuelve a seguirlo.
- **Cómo se oscurece**, como en PageKeeper: un PDF ya viene dibujado, así que
  se invierte la página entera con un filtro (`invert(.93) hue-rotate(180deg)`),
  que deja el papel casi negro y conserva los tonos de los colores.
- **Las imágenes, de serie, se invierten con la página**, como en PageKeeper.
  La casilla les devuelve su color: al dibujar cada página se buscan en su
  lista de operaciones las zonas donde pinta imágenes y se copian sin filtro
  en una capa encima. Una imagen casi a toda plana (más del 70 % de la página,
  o el 85 % entre todas) puede ser un escaneo, que se invierte con lo demás, o
  una ilustración a sangre, como muchas portadas, que conserva su color (desde
  la 1.15.6; antes todas se tomaban por escaneos). Se distinguen por lo que se
  ve: se cuenta qué parte de la página es papel (píxeles claros y sin color) y,
  si hace falta, cuánto texto lleva. Es ilustración si el papel no llega al
  60 %, o si no llega al 85 % y la página tiene menos de 300 letras; si no, se
  invierte. Los cortes salen de las 166 páginas de la Sala con una imagen a
  toda plana: las portadas ilustradas y las páginas oscuras quedan por debajo
  del 60 % o casi sin texto, y las de texto sobre un fondo de imagen, entre el
  60 y el 85 % pero con cientos de letras. Es una regla aproximada: una
  contraportada clara con mucho texto puede quedar en su color. El código
  viene de PageKeeper (`js/lector.js` e `imagenes-pdf.js`, del mismo autor,
  licencia MIT).
- La capa se hace siempre al dibujar y se enseña o se oculta con una clase:
  cambiar la opción no vuelve a dibujar nada. Vale para las dos páginas, la
  lectura continua, el paso de página y las miniaturas.
- El panel del índice («Índice» y «Páginas») va con la página: oscuro con la
  oscura y claro con la clara (desde la 1.15.4; antes quedaba siempre claro).
- La cara sin página del libro abierto (junto a la portada o la última) también
  se oscurece (desde la 1.15.5).
- El resaltado de la búsqueda pasa a mezclarse en «screen» con la página
  oscura, para que siga viéndose.

## Validación

Chromium, Firefox y WebKit, en escritorio, móvil y tableta, con el tema claro
y el oscuro: la página se oscurece, la capa de imágenes aparece donde están
las fotos y los logotipos (guía del INTEF, págs. 2 y 3) y desaparece al
desmarcar; la lectura continua y las miniaturas también se oscurecen.

## Consecuencias

- Una imagen con fondo blanco propio (un gráfico en un recuadro) sale como un
  recuadro blanco si se pide en su color: por eso, de serie, se invierte.
- No se guarda nada entre visitas.
