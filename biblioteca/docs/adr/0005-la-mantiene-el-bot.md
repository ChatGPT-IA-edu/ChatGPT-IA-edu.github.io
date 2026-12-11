# 5. La biblioteca la mantiene el bot del grupo

Fecha: 2026-12-11 · Estado: aceptado

## Contexto

Al tema Biblioteca digital llegan documentos cada semana. Juanjo pidió que la
web fuera «escalable y lo más desatendida posible»: que lo nuevo apareciera sin
que nadie tuviera que añadirlo a mano.

En el tema, el Bot de IA Educativa ya publica cada documento con una ficha
(resumen, palabras clave y licencia) y solo adjunta el archivo si la licencia
lo permite. Quien lo aporta tiene 48 horas para quitarlo con un botón del bot.

## Decisión

- **El bot prepara y publica.** En el NAS, el paso `biblioteca_web.py` del
  índice del bot (cada 15 minutos) busca lo publicado en el tema desde el
  mensaje 55431 que aún no está en `fuente/documentos.json`, baja el PDF y hace
  la ficha de la web con Claude Haiku a partir de la del grupo, con las
  etiquetas, los temas y las procedencias de esta carpeta como única opción.
  En cuanto está preparada, el servicio `biblioteca-web` sube el PDF al almacén abierto
  y su entrada a la fuente, ejecuta `construir.py` y hace commit y push, primero
  del almacén y después de la web, y pone al día la copia de Hugging Face.
  Detalle en el ADR 0068 del repositorio `bot-chatgpt-ia-edu`.
- **Sale enseguida y se quita si su autor lo quita.** Al principio esperaba las
  48 horas del plazo para quitarlo; Juanjo prefirió que saliera al momento y que
  el bot lo retirara si quien lo aportó lo quita del grupo con el botón «Quitar»
  (11-12-2026: «Q lo haga el bot»). El bot apunta lo quitado y el servicio lo
  saca de la fuente, del almacén (el único caso en que se borra un PDF) y de
  Hugging Face. Lo que borre a mano un administrador en Telegram se quita de la
  web a mano.
- **Se guarda copia solo si hay dos síes.** El del modelo, que lee la licencia
  de la ficha, y el de las mismas reglas con que el bot decide en el grupo si
  adjunta el archivo. Si no coinciden, `solo_enlace`: el error posible es
  quedarse corto, no publicar lo que no se puede.
- **Un token del grupo, solo para esto.** Fine-grained, de la organización
  ChatGPT-IA-edu, con permiso de escribir contenido solo en la web y en los
  almacenes. Caduca el 12-12-2027; el bot avisa a Juanjo un mes antes. Los
  commits van firmados «Bot de IA Educativa».
- **Lo aportado antes del 55431** (las 21 aportaciones que eran solo un enlace)
  lo revisaron agentes el 11-12-2026 como el resto: licencia, ficha y portada.
  Lo que no es un documento queda en `fuente/descartados.json`.

## Consecuencias

- La ficha del bot es menos cuidada que la revisada a mano (confianza
  «media»). Se puede corregir en la fuente en cualquier momento; el bot no
  reescribe lo que ya está publicado.
- Si algo falla (GitHub, el almacén lleno, el token), el bot avisa a Juanjo por
  Telegram y reintenta cada 15 minutos; lo pendiente no se pierde.
- Quien edite a mano tiene que hacer `git pull` antes: el bot puede haber
  publicado entretanto.

## Validación

- La ficha del bot se probó con dos documentos ya revisados a mano. En el 55430
  (Generalitat, CC BY 4.0) tema, procedencia, licencia y veredicto coinciden
  con la revisión manual. En el 54810 (guía de la AEPD) coinciden tema y
  procedencia, pero el bot dio `solo_enlace`: el PDF no lleva licencia y la
  ficha del grupo dice que no se puede compartir, mientras que el aviso legal
  de la AEPD la da CC BY-NC-SA para sus guías. Es el error que se acepta
  (quedarse corto); se corrige a mano en la fuente. El título corto y la firma
  respetan los límites en los dos.
