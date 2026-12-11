# 7. Frase exacta y búsqueda avanzada

Fecha: 2026-12-11 · Estado: aceptado

## Contexto

La búsqueda exigía todas las palabras, pero cada una podía estar en cualquier
sitio de la página y se buscaba dentro de otras palabras: «ia» salía en
«materia» y «día», y «de» o «la» en casi todas las páginas. Buscar «uso de la
ia» era casi buscar «uso», y no había forma de pedir una frase exacta.

## Decisión

- **Palabras enteras o su comienzo.** El texto se parte en palabras (letras y
  números seguidos, sin tildes ni mayúsculas) y cada palabra buscada tiene que
  coincidir con el principio de una: «ia» encuentra «IA» e «IAG», no
  «materia»; «evalua», «evaluación» y «evaluar». Una palabra partida con guion
  a final de línea («pensa- miento») vuelve a ser una.
- **Palabras vacías.** «de», «la», «y», «the», «per»… (lista `VACIAS` de la
  web, en los cuatro idiomas de la Sala) no cuentan como palabra suelta, salvo
  si no se ha escrito otra cosa; dentro de una frase, sí.
- **Frase exacta** entre comillas (`"pensamiento crítico"`), combinable con
  palabras sueltas, y **exclusión** con un guion delante (`-universidad`), que
  quita los documentos que tienen esa palabra en alguna página.
- **«Cómo buscar»**, un botón dentro del buscador que abre un panel: todas las
  palabras (de serie), la frase exacta o alguna de las palabras, y un campo
  «Sin estas palabras». El botón lleva un punto si se ha cambiado algo. La
  forma elegida dura lo que la visita.
- **Índice de parejas.** Para no bajar el texto de cada candidato,
  `herramientas/construir.py` guarda cada pareja de palabras seguidas con los
  documentos donde sale, repartidas en 2.048 archivos
  (`datos/pares/<n>.json`) por un resumen FNV-1a de la pareja. Una frase de
  *n* palabras baja *n − 1* archivos de unos 13 KB y se queda con los
  documentos que tienen todas sus parejas; solo de esos se baja el texto para
  comprobar la frase y enseñar las páginas.
- La palabra de dos letras entra ahora en el índice de palabras (antes, de
  tres), para poder buscar «IA» o «TIC» sin que se cuele lo que las contiene;
  los números, solo de 4 a 8 cifras (años, códigos).
- El buscador del lector usa las mismas reglas, y resalta la frase entera si
  cabe en un renglón.

La web y `construir.py` parten las palabras y calculan la cubeta de la misma
forma (`tokens()` y `cubeta()` en los dos); si se cambia una, hay que cambiar
la otra y rehacer los datos.

## Validación

- Con 97 documentos con texto: 978.986 parejas en 2.048 archivos (32 MB en el
  repositorio; el mayor, 16 KB). `construir.py` tarda 23 s y usa 560 MB de
  memoria, que el NAS donde corre el bot tiene de sobra.
- Las parejas y las cubetas que calcula la web coinciden con las de
  `construir.py` en cuatro documentos de muestra (61.955 parejas).
- Mismas cifras en Chromium, Firefox y WebKit: «"pensamiento crítico"», 56
  documentos (sin comillas, 57); «ia», 133, sin «materia»; la frase con «sin
  universidad», 13; «alguna» con una palabra que no existe da los de la otra.
- El lector encuentra y resalta la frase en las páginas.

## Consecuencias

- El repositorio crece 32 MB, una sola vez, y algo con cada documento; cada
  búsqueda baja solo lo que necesita.
- Una frase con candidatos de sobra (más de 24) enseña primero los que más
  tratan sus palabras; los demás se comprueban al abrir su ficha.
- Excluir es por documento: una palabra corriente («universidad») quita muchos.
