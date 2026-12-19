/* =====================================================================
   INVITACIÓN 2 · BODA CIVIL (tarde y noche)
   Edita solo el texto entre comillas. "" vacío = se muestra "Pendiente".
   ===================================================================== */
window.INVITACION = {
  id: "civil",
  tema: "tarde",                          // estilo vino con arco. No cambiar.

  evento: "Boda Civil",
  frase: "Nos casamos",
  nombresMostrados: "Karen & Javier",

  horaInicio: "16:00",
  horaFin: "00:00",

  // Texto de invitación (puedes reescribirlo libremente)
  mensaje: "Después de tanto amor compartido, decidimos unir nuestras vidas. Nos encantaría que nos acompañes a celebrar nuestra boda civil.",

  // Programa (tomado del itinerario oficial)
  // Iconos disponibles: puerta, jarro, bendicion, anillos, cena, baile, elote, brindis, flor
  programa: [
    { hora: "16:00", titulo: "Bienvenida", detalle: "Recepción con cervezas de bienvenida, barra de coctelería y música.", icono: "arco" },
    { hora: "17:00", titulo: "Ceremonia civil", detalle: "Celebración oficial del matrimonio.", icono: "anillos" },
    { hora: "00:00", titulo: "Cierre", detalle: "Agradecimiento y despedida.", icono: "brindis" }
  ],

  vestimenta: {
    titulo: "Formal",
    detalle: ""          // (2026-12-19: quitado "Te sugerimos vestir en estos colores." junto con la paleta)
  },
  paletaVestimenta: false,               // sin las muestras de colores (2026-12-19)

  // MESA DE REGALOS. El código QR se genera solo a partir del enlace.
  // Para agregar otra:  { nombre: "Liverpool", url: "https://..." }
  mesasRegalo: { mostrar: true, lista: [
    { nombre: "Amazon", url: "https://www.amazon.com.mx/wedding/guest-view/1XA5DN7K51WR0" },
    { nombre: "Liverpool", url: "https://mesaderegalos.liverpool.com.mx/milistaderegalos/60062846" }
  ] },

  // Fecha límite para confirmar. Formato "AAAA-MM-DD".  PENDIENTE
  fechaLimite: "",

  // FORMULARIO DE CONFIRMACIÓN (Google Forms) · ver GUIA-PARA-EDITAR.md
  formulario: {
    url: "",
    campos: { nombre: "", asistencia: "", personas: "", mensaje: "" },
    envioDirecto: true
  },

  // FOTOGRAFÍAS PROPIAS DE LA BODA CIVIL (sesión de la pedida, 2026-12-16).
  // Sustituyen a las fotos comunes solo en esta invitación. Carpeta: fotos/civil/
  fotoPortada: { src: "../fotos/civil/civil-portada-ramo.jpg", foco: "50% 26%" },
  fotosDestacadas: [
    { src: "../fotos/civil/civil-propuesta-letras.jpg", foco: "50% 60%" },
    { src: "../fotos/civil/civil-anillo-estuche.jpg", foco: "50% 40%" }
  ],
  fotos: [
    // (2026-12-18: quitadas civil-manos-corazon, civil-abrazo-espalda y civil-muestra-anillo, a pedido de Danna)
    { src: "../fotos/civil/civil-frente-a-frente.jpg", foco: "60% 30%" },
    { src: "../fotos/civil/civil-manos-abrazo.jpg", foco: "60% 50%" },
    { src: "../fotos/civil/civil-mesa-velas.jpg", foco: "54% 40%" }
  ],

  // MÚSICA DE FONDO: empieza al abrir el sobre (clic en el sello o en "Abrir invitación").
  // "" = sin música. Carpeta: musica/
  musica: { src: "../musica/civil.mp3", titulo: "Heaven" },
};
