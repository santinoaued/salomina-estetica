# Brief: Salomina Estética Integral (Paraná, Entre Ríos)

Diagnóstico diario de Raudo Estudio, 2026-12-17. Fuentes: ficha de Google Maps, perfil público de Instagram, búsqueda web. Lo marcado con ⚠️ no está confirmado.

## Datos públicos

- Nombre: Salomina Estética Integral (en Google figura como "Salomina").
- Rubro: centro de estética integral. Según la bio de Instagram: medicina estética, kinesiología, cosmiatría, cosmetología, estética corporal, cabina solar, depilación definitiva "¡y más!".
- Destacadas de Instagram (sirven como mapa de servicios): Flebología, Pilates, Dermatocosmiatría, Promos, Kinesiología, Medicina Estética, Personalizados, Aparatología, Depilación definitiva, Cabina solar.
- Dirección: Dean J. Álvarez 169, E3102 Paraná, Entre Ríos.
- Google: 4,7 con 233 reseñas (182 de 5 estrellas, 37 de 4, 10 de 3, 0 de 2, 4 de 1).
- Teléfono: 0343 512-6550 (celular). ⚠️ No confirmé que sea el mismo número del WhatsApp: la bio de Instagram usa un link corto de WhatsApp Business (wa.me/message/GC3MJBOGTPUHE1) que no muestra el número.
- Instagram: @salominaestetica, 14,2 mil seguidores.
- Horario: la ficha dice que hoy cierra a las 20 h. ⚠️ Horario completo no confirmado.
- También vende productos y dicta un curso de cosmetología (lo mencionan las reseñas). ⚠️ No queda claro si el curso sigue vigente.
- Web propia: no tiene. El botón "Sitio web" de la ficha lleva a Instagram. La búsqueda web solo la muestra en un directorio de cosmetólogas.

## Identidad visual aproximada (de Instagram)

- Logo: flor geométrica multicolor (fucsia, verde lima, naranja, amarillo) sobre la palabra "SALOMINA" en fucsia, con "Estética Integral" debajo en letra chica.
- Paleta: fucsia/magenta (aprox. #D6246E ⚠️ a ojo), verde oliva o mostaza en las tapas de las destacadas (aprox. #B3A22A ⚠️), acentos turquesa en algunos posts, base blanca o crema.
- Tipografía: sans redondeada y amigable en el logo; los posts usan sans geométrica en negrita.
- Fotos: reales, del equipo de profesionales y de la sala de pilates. Tono cálido y cercano.

## Problemas detectados

1. Sin web propia: con 233 reseñas y 14,2 mil seguidores, el botón "Sitio web" de Google lleva a Instagram, que pide registrarse para ver más.
2. La ficha de Google no está reclamada: aparece "Reclamar esta empresa", y tiene solo 6 fotos. Nadie del negocio la está gestionando, y es lo primero que ve quien la busca en Google.
3. Oferta muy amplia (más de 10 líneas de servicio) desparramada en historias destacadas. Quien busca algo puntual, por ejemplo depilación definitiva o flebología, no tiene dónde ver de un vistazo si lo hacen, quién lo hace y cómo pedir turno.
4. Señales en las reseñas:
   - "Precios" es el tema que más se repite (9 menciones): la gente valora que es económico, pero no hay un lugar donde ver precios orientativos o promos vigentes fuera de Instagram.
   - Una reseña destacada por Google dice "servicio muy económico pero la atención regular", y otra critica la seriedad del curso de cosmetología. Una web con equipo, matrículas y propuesta clara ayuda a transmitir profesionalismo.
   - A favor: "cumplen los turnos" y "excelente trato" se repiten. Hay buena reputación para mostrar.
5. SEO local nulo: no hay ninguna página que diga "depilación definitiva en Paraná", "medicina estética en Paraná" o "kinesiología en Paraná" con su dirección.

## Qué le podemos resolver (por impacto)

1. Una landing propia para el botón "Sitio web" de Google, que ordene todos los servicios por área (medicina estética, estética corporal y facial, depilación, kinesiología y pilates, flebología, cabina solar).
2. Un WhatsApp por servicio: cada tarjeta abre WhatsApp con un mensaje armado ("Hola, quiero turno para depilación definitiva"). Les ordena las consultas y se las hace más fáciles de responder.
3. Una sección de promos que se actualiza desde un JSON (incluida en el abono), en vez de que vivan solo en historias que se borran.
4. SEO local por servicio: títulos y textos con servicio y ciudad, más datos estructurados de BeautySalon/MedicalBusiness.
5. Como extra para la charla: reclamar y completar la ficha de Google (fotos, servicios, link a la web nueva). Es de lo que más rinde.

## Propuesta de landing

Secciones, mobile first:

1. Hero: logo, "Estética Integral en Paraná", foto real del espacio, CTA "Pedí tu turno por WhatsApp" y "Cómo llegar".
2. Áreas de servicio: tarjetas por área, cada una con los tratamientos que incluye y un botón de WhatsApp con el mensaje ya armado para ese servicio.
3. Promos del mes: bloque destacado alimentado desde site.json. Si no hay promos confirmadas, no se muestra.
4. Equipo: profesionales por área (nombre de pila, especialidad y matrícula si la publican). ⚠️ Solo con datos que el negocio confirme; en la demo van placeholders.
5. Productos: mención corta de que venden productos en el local, sin catálogo.
6. Reseñas: 4,7 en Google con 233 reseñas, con dos o tres frases cortas parafraseadas y un link a la ficha.
7. Ubicación y horarios: dirección, mapa embebido y horario (a confirmar).
8. Footer: WhatsApp, Instagram, dirección. Banda "Propuesta de Raudo Estudio".

## Modelo de datos liviano

Un único `data/site.json`:

```json
{
  "business": {
    "name": "Salomina Estética Integral",
    "tagline": "Estética integral en Paraná",
    "address": "Dean J. Álvarez 169, Paraná, Entre Ríos",
    "whatsapp": "5493435126550",
    "whatsappConfirmed": false,
    "instagram": "https://www.instagram.com/salominaestetica/",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Salomina+Dean+J+Alvarez+169+Parana",
    "rating": { "value": 4.7, "count": 233 }
  },
  "services": [
    {
      "id": "depilacion",
      "area": "Depilación definitiva",
      "items": ["..."],
      "whatsappMessage": "Hola Salomina, quiero consultar por depilación definitiva."
    }
  ],
  "promos": [],
  "team": [],
  "hours": { "confirmed": false, "text": "Horarios a confirmar" },
  "texts": { "heroCta": "Pedí tu turno por WhatsApp", "pricesNote": "Consultanos precios y promos por WhatsApp" }
}
```

Áreas iniciales de `services`, sacadas de la bio y las destacadas: medicina estética, dermatocosmiatría y cosmetología, estética corporal y aparatología, depilación definitiva, kinesiología, pilates, flebología, cabina solar, tratamientos personalizados. Sin precios: `price` no existe hasta que el negocio pase datos.
