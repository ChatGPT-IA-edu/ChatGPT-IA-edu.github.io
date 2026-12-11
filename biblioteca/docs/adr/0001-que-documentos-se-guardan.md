# 1. Solo se guardan los documentos cuya licencia lo permite

Fecha: 2026-12-11 · Estado: aceptado

## Contexto

El tema Biblioteca digital del grupo tenía 130 mensajes con documentos (12
repetidos). Cualquiera de la comunidad los comparte, pero compartir un
archivo en un grupo cerrado no es lo mismo que republicarlo en una web abierta:
muchos llevan «todos los derechos reservados» o no dicen nada.

## Decisión

- Se revisó la licencia de cada documento, primero en el propio documento y,
  si no decía nada, en la web oficial donde se publica. Cada entrada de
  `fuente/documentos.json` guarda la licencia, la prueba (`evidencia`), dónde
  se vio y lo segura que es.
- Si el documento trae una licencia Creative Commons, manda sobre lo que diga
  su web, aunque la web ponga «todos los derechos reservados». Lo decidió
  Juan José de Haro el 11-12-2026.
- Se guarda copia (`veredicto: guardar`) de lo que tiene una licencia abierta
  (CC, reutilización de la UE, OGL, «reproducción autorizada citando la
  fuente»). Del resto (`solo_enlace`) hay ficha, portada y búsqueda en la
  ficha, pero ni el PDF ni su texto: se lee en la web de quien lo publica.
- Resultado inicial: 89 de 118 documentos con copia.

## Alternativas descartadas

- **Guardarlo todo, como en Telegram.** El grupo es cerrado; la web, no.
- **Enlazar siempre a la web oficial.** Muchas direcciones cambian o
  desaparecen; con licencia abierta, la copia garantiza que siga disponible.

## Consecuencias

- Cada documento nuevo exige revisar su licencia antes de publicarlo; ante la
  duda, `solo_enlace`.
- El texto de los que no se guardan no se publica, así que la búsqueda dentro
  del texto solo alcanza a los que tienen copia.
