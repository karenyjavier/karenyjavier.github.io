/* =====================================================================
   DATOS COMUNES · Karen & Javier
   Aquí van los datos que comparten las DOS invitaciones.
   Para cambiar algo: edita solo el texto entre comillas "..." y guarda.
   Si un dato todavía no existe, déjalo vacío "" y la invitación
   mostrará automáticamente una etiqueta "Pendiente".
   ===================================================================== */
window.BODA = {

  // Nombres de los novios
  novios: {
    ella: "Karen",
    el: "Javier"
  },

  // FECHA DE LA BODA (es el mismo día para los dos eventos)
  // Formato: "AAAA-MM-DD"
  fecha: "2027-04-03",

  // Hora a la que termina la cuenta regresiva ese día (hora del lugar).
  // "00:00" = termina justo al empezar el 3 de abril de 2027 en las dos invitaciones.
  // Si lo dejas vacío "", cada invitación cuenta hasta la hora de inicio de su evento.
  cuentaRegresivaHora: "00:00",

  // Zona horaria del lugar (Guanajuato, centro de México). No cambiar.
  zonaHoraria: "-06:00",

  // Lugar
  lugar: {
    nombre: "Cascadia",
    direccion: "",                       // PENDIENTE: calle, número, colonia, ciudad
    lat: 20.7315075,
    lng: -101.3742979,
    // Enlace de Google Maps que nos compartieron
    mapsUrl: "https://www.google.com/maps/place/Cascadia/@20.7315125,-101.3768728,17z/data=!3m1!4b1!4m6!3m5!1s0x842b81000fda6cbf:0x82ec0e8488ddf0b8!8m2!3d20.7315075!4d-101.3742979!16s%2Fg%2F11yp8czc3_"
  },

  // FOTOGRAFÍAS (solo de Karen y Javier, tomadas de la carpeta de Drive y
  // reducidas a 1600 px). Están en la carpeta "fotos".
  // Cada foto puede llevar "foco": el punto que siempre debe verse al recortar
  // (horizontal% vertical%). Así las caras nunca se cortan ni se deforman.
  fotos: [
    { src: "../fotos/pareja-retrato.jpg", foco: "50% 42%" },
    { src: "../fotos/pareja-beso-arco.jpg", foco: "48% 38%" },
    { src: "../fotos/pareja-sonrisa.jpg", foco: "50% 40%" },
    { src: "../fotos/pareja-frente-a-frente.jpg", foco: "50% 35%" },
    { src: "../fotos/pareja-beso-anillo.jpg", foco: "50% 48%" },
    { src: "../fotos/pareja-abrazo.jpg", foco: "50% 35%" },
    { src: "../fotos/pareja-beso-vertical.jpg", foco: "50% 32%" }
  ],

  // Foto principal en arco, justo después de la portada ("" = sin foto).
  // Cada invitación puede usar otra poniendo fotoPortada en su datos.js.
  fotoPortada: { src: "../fotos/pareja-retrato.jpg", foco: "50% 42%" },

  // Dos fotos destacadas que aparecen entre secciones
  // (la 1.ª después del programa y la 2.ª después de la vestimenta).
  fotosDestacadas: [
    { src: "../fotos/pareja-abrazo.jpg", foco: "50% 35%" },
    { src: "../fotos/pareja-beso-anillo.jpg", foco: "50% 48%" }
  ],

  // SISTEMA DE INVITACIONES (enlaces únicos y confirmaciones en Google Sheets).
  // Pega aquí la dirección de la "Aplicación web" de Apps Script (termina en /exec).
  // Vacío "" = modo sencillo sin servidor. Ver sistema/GUIA-DEL-SISTEMA.md
  // Número de WhatsApp para confirmar asistencia (con 52 de México delante, sin espacios ni signos)
  whatsappConfirmar: "524622100941",

  sistema: {
    apiUrl: "https://script.google.com/macros/s/AKfycbwZiL_hCSoC6Uy0DdJuMNavwmDw14BTuWiICNgTAUbY3tojtGM50MR4qXXRn7mNmYFV/exec"
  }
};
