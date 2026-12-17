Vamos a construir una demo de landing para Salomina Estética Integral (Paraná, Entre Ríos), como propuesta de Raudo Estudio. Todavía no es cliente.

1. Leé docs/brief.md completo antes de nada. Ahí están los datos públicos, la identidad visual aproximada, los problemas y las secciones propuestas.
2. Usá la skill taste-skill (design-taste-frontend) para la dirección de arte y seguí su loop de revisión con capturas hasta que la página se vea diseñada, no genérica. Respetá la identidad del centro: fucsia de protagonista, verde oliva o mostaza y turquesa de acento, base clara, tono cálido y profesional (no "spa genérico").
3. Stack: HTML, CSS y JS estáticos, sin backend ni build obligatorio. Todo el contenido sale de un único data/site.json (servicios por área, promos, equipo, horarios y textos) que el JS lee y renderiza. Mobile first.
4. Incluí:
   - una banda visible "Propuesta de Raudo Estudio" (arriba o abajo, discreta pero clara);
   - <meta name="robots" content="noindex, nofollow">;
   - CTA de WhatsApp general y uno por área de servicio, a wa.me/5493435126550 con el mensaje armado desde site.json (encodeURIComponent). El número no está confirmado como WhatsApp: dejalo en un solo lugar de site.json para cambiarlo fácil;
   - datos estructurados LocalBusiness/BeautySalon con lo confirmado.
5. No inventes precios, horarios, promos ni nombres de profesionales. Lo que el brief marca con ⚠️ va como "a confirmar" o "Consultanos por WhatsApp", y las secciones sin datos (promos, equipo) se ocultan solas si el array está vacío.
6. Dejala lista para GitHub Pages con un workflow de Actions en .github/workflows/deploy.yml. Referencia: C:\Web Development\hibiscus-casa-de-te\.github\workflows\deploy.yml (adaptalo a un sitio estático sin build si hace falta). No crees el repo, no hagas push ni publiques nada: eso lo hace Tino.
7. Escribí un CLAUDE.md corto en la raíz con: qué es el proyecto, stack, estructura de carpetas, cómo editar site.json y cómo previsualizar.
8. Imágenes: no descargues fotos de Instagram. Usá placeholders sobrios en la paleta, marcados para reemplazar por fotos reales del centro.

Al terminar, contame qué quedó, qué datos faltan confirmar con el negocio y cómo previsualizarla.
