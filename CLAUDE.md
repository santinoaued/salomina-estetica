# Salomina Estética Integral (propuesta de Raudo Estudio)

Demo de landing para un centro de estética de Paraná, Entre Ríos. Todavía no es cliente. Contexto, datos públicos y lo que falta confirmar: `docs/brief.md`.

- Stack: HTML, CSS y JS estáticos, sin build. Por CDN: fuentes Clash Display (títulos) y Satoshi (texto) de Fontshare, y GSAP 3.13 + ScrollTrigger de jsDelivr.
- Fontshare ignora la segunda familia si se piden dos en la misma URL. Por eso hay un `<link>` por familia.
- `index.html` tiene el esqueleto. `js/main.js` lee `data/site.json`, arma las secciones y después agrega el motion.
- `data/site.json` es la única fuente de contenido: servicios por grupo (con su color de campo), las tres etapas de "Para empezar", frases de reseñas, textos, fotos por lugar y créditos.
  - El WhatsApp está solo en `business.whatsapp`. No está confirmado como WhatsApp (`whatsappConfirmed: false`).
  - `promos` y `team` están vacíos a propósito: no se inventan. Todavía no tienen sección.
  - Horarios: con `hours.confirmed` en false la página muestra "Horarios a confirmar".
- Diseño (taste-skill, dirección "sentence-as-layout"; la tipografía se cambió a sans a pedido de Tino):
  - El titular lleva una foto girando adentro de la frase (`.slot`).
  - Servicios: campos de color apilados (sticky) con chips "Sumar".
  - "Para empezar": un marco fijo con tres niveles de zoom.
  - Pie con el nombre gigante.
  - Botones en píldora y radio de 24px en los marcos. Sin sombras ni degradés.
- Motion, todo en `motion()` de `main.js`:
  - Entrada del titular por máscara y foto de portada que se abre como persiana.
  - Cinta de servicios que acelera y cambia de sentido con el scroll.
  - Campos que se achican y se desvanecen al taparse.
  - Zoom con scrub, contador del 4,7, parallax en las fotos y botones magnéticos.
  - Sin GSAP o con `prefers-reduced-motion` no anima nada y se ve todo: la clase `.no-motion` activa una cinta por CSS y saca el pin de "Para empezar".
- Fotos: flores en CC0 en `assets/photos/`, con créditos en `credits.json` y en el pie. Son ambientación: hay que reemplazarlas por fotos reales del centro.
- La flor del logo (`<symbol id="flor">` y `favicon.svg`) es una aproximación dibujada. Hay que cambiarla por el logo real.
- Celular hasta 640px: la foto del titular pasa a su propia línea, entre "Estética integral" y "en Paraná.". La barra superior muestra solo la marca y "Turnos".
- `fetch` no funciona abriendo el archivo directo. Para previsualizar: `python -m http.server 4341` en esta carpeta, o la configuración "salomina" del `launch.json` de `C:\Web Development\.claude`.
- Deploy: `.github/workflows/deploy.yml` publica en GitHub Pages solo los archivos del sitio (no `docs/` ni `prompt-sesion.md`). El repo y el push los hace Tino.
- El inspector de taste-skill (`inspect.mjs`) se cuelga seguido en `Page.captureScreenshot` en este equipo. La revisión se hace con capturas del navegador.
