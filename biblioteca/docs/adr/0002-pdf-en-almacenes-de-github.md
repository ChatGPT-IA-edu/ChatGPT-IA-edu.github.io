# 2. Los PDF, en almacenes de GitHub servidos desde el mismo dominio

Fecha: 2026-12-11 · Estado: aceptado

## Contexto

Los 89 PDF que se pueden guardar ocupan 583 MB, y la biblioteca crece. La web
del grupo es estática (GitHub Pages) y sus normas prohíben cargar recursos de
terceros. Se subió una copia a Hugging Face
(`ChatGPT-IA-edu/biblioteca`), que admite CORS y descargas por trozos.

## Decisión

- Los PDF van en repositorios aparte de la organización, los **almacenes**
  (`biblioteca-pdf`, después `biblioteca-pdf-2`…), servidos por GitHub Pages
  en `https://chatgpt-ia-edu.github.io/<almacén>/<id>.pdf`: el mismo dominio
  que la web, así que leer un documento no avisa a nadie más. Lo eligió Juan
  José de Haro el 11-12-2026, y pidió que fuera escalable y lo más
  desatendido posible.
- Cada documento guarda en su ficha (`almacen`) dónde está su PDF: cuando un
  almacén llega a 800 MB se abre el siguiente y la web no cambia.
- En los almacenes los PDF solo se añaden: reescribirlos haría crecer el
  historial de git sin límite. Se borra solo el que quien lo aportó retira del
  grupo con el botón del bot (ADR 5); su copia queda en el historial de git.
- Sin copia en Hugging Face. Se mantuvo como copia pública hasta que Juanjo
  la quitó el 11-12-2026 («Quita lo de hugging face»): los PDF ya están en
  GitHub y en el tema de Telegram, y la copia solo añadía otra clave y otro paso
  que podía fallar. Se borró.

## Validación

- `curl -r 0-99` al almacén publicado devuelve 206 (pdf.js puede abrir un PDF
  grande sin bajarlo entero), con `content-type: application/pdf`; un PDF
  bajado entero es idéntico al original.
- Las pruebas en Chromium, Firefox y WebKit no registran ninguna petición fuera
  del dominio.
- La primera publicación de 583 MB tardó 8 min 31 s en GitHub Pages.

## Alternativas descartadas

- **Hugging Face como origen.** Funciona, pero cada lectura avisaría a un
  tercero y habría que contarlo en la política de privacidad.
- **Los PDF en el repositorio de la web.** Lo haría pesado de clonar y lo
  acercaría al límite de 1 GB de Pages.
- **Git LFS.** GitHub Pages no sirve archivos de LFS y la cuota gratuita es
  pequeña.

## Consecuencias

- Límites que vigilar: 1 GB por sitio de Pages (de ahí el tope de 800 MB),
  100 MB por archivo (el mayor de hoy, 43 MB) y unos 100 GB de tráfico al mes
  por sitio, como orientación de GitHub.
- Quien mantenga la biblioteca tiene que poder escribir en los almacenes.
