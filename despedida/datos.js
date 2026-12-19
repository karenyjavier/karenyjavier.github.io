/* =====================================================================
   INVITACIÓN 1 · BRIDAL SHOWER (mañana; antes "Despedida Religiosa")
   Edita solo el texto entre comillas. "" vacío = se muestra "Pendiente".
   ===================================================================== */
window.INVITACION = {
  id: "despedida",
  tema: "manana",                         // estilo dorado sobre marfil. No cambiar.

  // Foto que se ve primero, en la pantalla de apertura (sobre). "" = sin foto.
  fotoSobre: "",

  evento: "Bridal Shower",
  alEvento: "al Bridal Shower",          // para el mensaje de WhatsApp ("confirmar nuestra asistencia al Bridal Shower")
  frase: "",                              // (antes "Con la bendición de Dios"; quitada 2026-12-18)
  cruz: false,                            // sin la cruz de la portada

  // PENDIENTE DE CONFIRMAR: ¿solo "Karen" o "Karen & Javier"?
  nombresMostrados: "Karen & Javier",

  horaInicio: "10:00",
  horaFin: "15:00",

  // Texto de invitación (puedes reescribirlo libremente)
  mensaje: "Con alegría en el corazón, queremos compartir contigo una mañana de celebración, música y bendiciones antes de nuestra boda.",

  // Programa (tomado del itinerario oficial)
  // Iconos disponibles: puerta, jarro, bendicion, anillos, cena, baile, elote, brindis, flor
  programa: [
    { hora: "10:00", titulo: "Bienvenida", detalle: "Recepción, barra de pan de bienvenida y lluvia de sobres.", icono: "arco" },
    { hora: "11:00", titulo: "Desayuno con música en vivo", detalle: "Desayuno acompañado por un cantante profesional.", icono: "plato" },
    { hora: "13:00", titulo: "Bridal Shower", detalle: "Actividad religiosa y bendiciones para los novios.", icono: "cruz" }
  ],

  // Código de vestimenta
  textoWhatsApp: false,                   // sin el texto "Toca el botón…" arriba del botón de WhatsApp (2026-12-18)
  vestimenta: {                           // (quitada y restaurada el 2026-12-18)
    titulo: "Formal",
    detalle: ""          // (2026-12-19: quitado junto con la paleta)
  },
  paletaVestimenta: false,               // sin las muestras de colores (2026-12-19)

  // MESA DE REGALOS. El código QR se genera solo a partir del enlace.
  // LLUVIA DE SOBRES (sustituye a la mesa de regalos en esta invitación)
  lluviaSobres: {
    mostrar: true,
    titulo: "Lluvia de sobres",
    texto: "Tu presencia es nuestro mejor regalo. Si deseas tener un detalle con nosotros, ese día tendremos una lluvia de sobres."
  },

  // Mesas de regalo: ocultas en esta invitación (mostrar: false). Los enlaces se conservan.
  mesasRegalo: { mostrar: false, lista: [
    { nombre: "Amazon", url: "https://www.amazon.com.mx/wedding/guest-view/1XA5DN7K51WR0" },
    { nombre: "Liverpool", url: "https://mesaderegalos.liverpool.com.mx/milistaderegalos/60062846" }
  ] },

  // Fecha límite para confirmar. Formato "AAAA-MM-DD".  PENDIENTE
  fechaLimite: "",

  // FORMULARIO DE CONFIRMACIÓN (Google Forms) · ver GUIA-PARA-EDITAR.md
  formulario: {
    url: "",            // PENDIENTE: enlace del formulario que termina en /viewform
    campos: {           // PENDIENTE: números "entry.XXXX" de cada pregunta
      nombre: "",
      asistencia: "",
      personas: "",
      mensaje: ""
    },
    envioDirecto: true  // true = se envía sin salir de la invitación
  },

  // Fotos propias de esta invitación (si se borran, usa las de datos-comunes.js)
  fotoPortada: { src: "../fotos/portada-despedida.png", foco: "50% 50%" },
  fotosDestacadas: [
    { src: "../fotos/pareja-frente-a-frente.jpg", foco: "50% 35%" }
    // (2026-12-18: quitada pareja-beso-vertical, a pedido de Danna)
  ],

  // MÚSICA DE FONDO: empieza al abrir el sobre (clic en el sello o en "Abrir invitación").
  // "" = sin música. Carpeta: musica/
  musica: { src: "../musica/despedida.mp3", titulo: "Can't Help Falling in Love" },

  // Galería "Nosotros" de esta invitación (2026-12-18: sin las fotos de beso
  // pareja-beso-anillo, pareja-beso-arco y pareja-beso-vertical, a pedido de Danna)
  fotos: [
    // (2026-12-18: quitada también pareja-retrato)
    { src: "../fotos/pareja-sonrisa.jpg", foco: "50% 40%" },
    { src: "../fotos/pareja-frente-a-frente.jpg", foco: "50% 35%" },
    { src: "../fotos/pareja-abrazo.jpg", foco: "50% 35%" }
  ],
};
