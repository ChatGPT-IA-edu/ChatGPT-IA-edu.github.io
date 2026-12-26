# AGENTS.md

Página principal de la comunidad ChatGPT-IA-edu
(<https://chatgpt-ia-edu.github.io/>). Estática, servida tal cual por GitHub
Pages, sin paso de construcción ni dependencias externas. En `resumen/` está
«Resumen de documentos», y en `biblioteca/`, la Biblioteca digital, cada una
con su propio README, AGENTS y ADR. Los PDF de la biblioteca están en otro
repositorio, `ChatGPT-IA-edu/biblioteca-pdf`.

## Archivos

- `index.html`: la portada. `privacidad.html`: la política de privacidad,
  enlazada en el pie.
- `recuperar-telegram/index.html`: cómo recuperar una cuenta de Telegram robada.
  Los nombres de los menús son los de las traducciones oficiales
  (<https://translations.telegram.org/>); al revisarla, se comprueban allí.
- `assets/styles.css`, `assets/main.js`, `assets/tema.js`: la misma base que
  la web de Vibe Coding Educativo, con los colores de este grupo (ADR 0002).
  Los textos, en cinco idiomas, en el objeto `translations` de `main.js`.
- `assets/fuentes/`: Lexend (OFL).
- `assets/logo.webp`, `vce.webp`, `edumedia.webp`: imágenes de la página.
  `assets/redes.jpg`: la de redes sociales, que se rehace con
  `node herramientas/redes.js` desde `herramientas/redes.html` (ADR 0005).
- `chatgptTelegram.jpeg`, `vce.jpeg`, `edumediaiag.jpeg`, `img/` y
  `favicon.ico` se quedan en la raíz porque los enlazan otras webs.
- `docs/adr/`: el porqué de cada decisión. Se crean con `nuevo-adr "Título"`.

## Al cambiar la página

- Todo texto visible lleva `data-lang="clave"` (o `data-lang-attr` para
  atributos) y su clave en los cinco idiomas: castellano, català, galego,
  euskara e inglés (ADR 0001). Se traduce en el mismo cambio.
- Lo que la portada cuenta del bot, el diario y la Biblioteca digital tiene que
  coincidir con lo que hacen hoy (ADR 0004).
- Nada que cargue recursos de terceros ni recoja datos de quien visita la web;
  si cambia lo que se guarda en el navegador, se cambia también
  `privacidad.html`.
- Si se mejora una pieza común (estilos, idiomas, tema), conviene llevarla
  también a la web de Vibe Coding Educativo.
- Al publicar una versión: número en el pie de las dos páginas, `?v=` de los
  recursos, etiqueta `vX.Y` y notas en GitHub, y fila en el README.

## Probar

```bash
python3 -m http.server 8766
probar-web http://localhost:8766/ -t ambos -c
probar-web http://localhost:8766/privacidad.html -d escritorio,movil -t ambos
```

Además, axe-core sin fallos en las dos páginas, también en el móvil.
