# 2. La misma base que la web de Vibe Coding Educativo

Fecha: 2026-12-09 · Estado: propuesto

## Contexto

La versión anterior cargaba Tailwind desde su CDN y la tipografía Inter desde
Google Fonts: cada visita pedía recursos a terceros, y la de Tailwind no está
pensada para producción. La web de Vibe Coding Educativo pasó el mismo día a
estilos propios (su ADR 0002), probada en tres navegadores y con axe-core.

## Decisión

- Se parte de la hoja de estilos, el guion de idiomas y el del tema de la web
  de Vibe Coding Educativo (versión 1.7), con los colores de ChatGPT-IA-edu: el
  verde de siempre para la marca y los botones principales, y el ámbar solo
  para lo de cada semana, igual que en la otra web.
- La tipografía, Lexend (OFL), va en `assets/fuentes/`.
- Los nombres internos que eran de la otra web pasan a `cieTema` y `cie:tema`.

## Alternativas descartadas

- Conservar Tailwind compilado: añade un paso de construcción a una página que
  no lo necesita.

## Consecuencias

Las dos webs se parecen y comparten soluciones; una mejora en una se puede
llevar a la otra copiando la pieza. Ninguna carga nada de otras empresas.
