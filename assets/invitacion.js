/* =====================================================================
   MOTOR DE LAS INVITACIONES · Karen & Javier
   No es necesario editar este archivo: los textos y datos viven en
   assets/datos-comunes.js y en el datos.js de cada invitación.
   Enlace personalizado:  .../civil/?para=Familia%20Pérez&pases=4
   ===================================================================== */
(function arrancar() {
  "use strict";
  // Con el sistema de invitaciones, espera los datos de la familia antes de dibujar.
  if (window.ESPERA_INVITADO && !window.INVITADO_LISTO) { window.ESPERA_INVITADO.then(arrancar); return; }
  var B = window.BODA || {}, C = window.INVITACION || {};
  var app = document.getElementById("app");
  if (!app || !C.id) { if (app) app.innerHTML = '<p class="cargando">Falta el archivo datos.js de esta invitación.</p>'; return; }
  document.documentElement.classList.add("js");
  document.documentElement.setAttribute("data-tema", C.tema === "tarde" ? "tarde" : "manana");

  /* ---------- utilidades ---------- */
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function vacio(v) { return v == null || String(v).trim() === ""; }
  function pend(label) { return '<span class="pend">Pendiente: ' + esc(label) + "</span>"; }
  function txt(v, label) { return vacio(v) ? pend(label) : esc(v); }
  function rep(n, f) { var s = ""; for (var i = 0; i < n; i++) s += f(i); return s; }
  function safeUrl(u) { u = String(u || "").trim(); return /^(https?:|\.\.?\/|\/|fotos\/|musica\/)/i.test(u) && !/^javascript:/i.test(u) ? u : ""; }
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  function partes(f) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(f || "").trim()); return m ? { y: +m[1], m: +m[2], d: +m[3] } : null; }
  function fechaLarga(f) { var p = partes(f); if (!p) return ""; var dt = new Date(Date.UTC(p.y, p.m - 1, p.d, 12)); return DIAS[dt.getUTCDay()] + " " + p.d + " de " + MESES[p.m - 1] + " de " + p.y; }
  function momento(f, h) { var p = partes(f); if (!p) return null; var hh = /^\d{1,2}:\d{2}$/.test(h || "") ? h : "00:00"; if (hh.length === 4) hh = "0" + hh; var t = Date.parse(f + "T" + hh + ":00" + (B.zonaHoraria || "-06:00")); return isNaN(t) ? null : t; }

  /* ---------- personalización ----------
     Con el sistema activo (sistema.apiUrl en datos-comunes.js) los datos vienen del servidor
     según el código secreto ?i=… y ya no se pueden cambiar desde la dirección.
     Sin sistema, sigue funcionando el modo sencillo ?para=…&pases=… */
  var SIS = window.SISTEMA || {}, INV = window.INVITADO || null, para, pases;
  if (SIS.activo) {
    para = INV && INV.familia ? INV.familia : "";
    pases = INV && INV.pases >= 1 && INV.pases <= 20 ? INV.pases : 0;
  } else {
    var q = new URLSearchParams(location.search);
    para = (q.get("para") || "").slice(0, 80).trim();
    pases = parseInt(q.get("pases"), 10); if (!(pases >= 1 && pases <= 20)) pases = 0;
  }

  /* ---------- ornamentos (SVG) ---------- */
  var TEAR = "M0 0 C9 -10 9 -26 0 -38 C-9 -26 -9 -10 0 0Z";
  function med(cx, cy, r, c, bg) {
    var g = '<g transform="translate(' + cx + " " + cy + ") scale(" + (r / 66) + ')">';
    g += rep(8, function (k) {
      return '<g transform="rotate(' + k * 45 + ')"><path d="' + TEAR + '" transform="translate(0 -14)" fill="' + c + '"/><path d="M0 -20 C4 -25 4 -34 0 -42 C-4 -34 -4 -25 0 -20Z" fill="' + bg + '"/><circle cy="-58" r="3" fill="' + c + '"/></g>' +
        '<g transform="rotate(' + (k * 45 + 22.5) + ')"><path d="M0 -22 C6 -28 6 -38 0 -46 C-6 -38 -6 -28 0 -22Z" fill="' + c + '"/><path d="M0 -48 C12 -52 14 -60 8 -66 C10 -58 4 -54 0 -52 C-4 -54 -10 -58 -8 -66 C-14 -60 -12 -52 0 -48Z" fill="' + c + '"/></g>';
    });
    return g + '<circle r="11" fill="' + c + '"/><circle r="6" fill="' + bg + '"/><circle r="3" fill="' + c + '"/><circle r="64" fill="none" stroke="' + c + '" stroke-width="1.2"/></g>';
  }
  function bloom(x, y, c, a) { return '<g transform="translate(' + x + " " + y + ')">' + rep(6, function (i) { return '<path d="' + TEAR + '" transform="rotate(' + i * 60 + ') scale(.36)" fill="' + a + '"/>'; }) + '<circle r="3.5" fill="' + c + '"/></g>'; }
  function spray(c, a, h) {
    var g = '<g transform="scale(' + h / 170 + ')"><path d="M0 0 C-22 -40 -26 -110 0 -170" fill="none" stroke="' + c + '" stroke-width="2"/>';
    [[-8, -30, -50], [-16, -62, -60], [-18, -96, -80], [-14, -130, -100]].forEach(function (v) {
      g += '<path d="' + TEAR + '" transform="translate(' + v[0] + " " + v[1] + ") rotate(" + v[2] + ') scale(.7)" fill="' + c + '"/><path d="' + TEAR + '" transform="translate(' + v[0] + " " + v[1] + ") rotate(" + (v[2] + 90) + ') scale(.45)" fill="' + c + '"/>';
    });
    g += bloom(-28, -50, c, a) + bloom(-32, -112, c, a);
    return g + '<g transform="translate(0 -170)">' + rep(5, function (i) { return '<path d="' + TEAR + '" transform="rotate(' + i * 72 + ') scale(.5)" fill="' + a + '"/>'; }) + '<circle r="5" fill="' + c + '"/></g></g>';
  }
  function crown(x, y, s, c, a) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + [-60, -30, 0, 30, 60].map(function (r) { return '<path d="' + TEAR + '" transform="rotate(' + r + ") scale(" + (r ? 0.45 : 0.6) + ')" fill="' + c + '"/>'; }).join("") + '<circle r="6" fill="' + a + '"/></g>'; }
  function fan(x, y, rot, s, c) { return '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ") scale(" + s + ')">' + [-50, -25, 0, 25, 50].map(function (r) { return '<path d="' + TEAR + '" transform="rotate(' + (r + 180) + ") scale(" + (r ? 0.7 : 0.9) + ')" fill="' + c + '"/>'; }).join("") + '<circle r="5" fill="' + c + '"/></g>'; }
  function tile(x, y, w, c, bg) {
    var s = '<g transform="translate(' + x + " " + y + ')"><rect width="' + w + '" height="' + w + '" fill="' + bg + '"/>' + med(w / 2, w / 2, w * 0.36, c, bg);
    [[0, 0], [w, 0], [0, w], [w, w]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + w * 0.16 + '" fill="' + c + '"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + w * 0.09 + '" fill="' + bg + '"/>'; });
    return s + "</g>";
  }
  function arco(x1, x2, top, bot) { var m = (x1 + x2) / 2, w = x2 - x1; return "M" + x1 + " " + bot + " V" + (top + w * 0.55) + " C" + x1 + " " + (top + w * 0.2) + " " + (m - w * 0.3) + " " + (top + w * 0.05) + " " + m + " " + top + " C" + (m + w * 0.3) + " " + (top + w * 0.05) + " " + x2 + " " + (top + w * 0.2) + " " + x2 + " " + (top + w * 0.55) + " V" + bot + "Z"; }
  // Monograma elegido: Romana con trazo cursivo
  // Monograma K & J (v3): K romana Bodoni + J caligráfica cuyo trazo inferior abraza la K y llega a su pie
  var MONO_D = ["M147.85 70.6L259.85 70.6L259.85 75.85L231.85 75.85C227.93 75.85 224.85 78.93 224.85 82.85L224.85 170.1C229.34 159.43 234.64 149.16 240.9 139.47C255.58 116.72 275.47 97.66 298.07 82.87C322.95 66.59 351.97 54.99 381.57 51.23C405.21 48.23 430.91 51.29 455.59 54.22C463.51 55.16 471.32 56.08 478.93 56.8C511.31 59.82 543.84 61.07 576.28 63.35C590.22 64.33 604.14 65.49 618.06 66.72C619.71 66.87 621.39 67.02 623.11 67.17C660.59 70.52 714.5 75.34 747.4 59.32C748.15 58.86 749.14 59.1 749.59 59.86C750.05 60.62 749.81 61.6 749.05 62.06C741.79 67.25 733.7 70.89 725.11 73.23C700.59 79.9 667.72 79.34 636.53 77.58C635.1 78 633.69 78.5 632.3 79.08C617.82 85.09 603.99 100.93 594.73 113.25C583.03 128.81 574.72 146.31 566.04 163.64C558.5 178.7 551.05 193.82 543.5 208.88C527.39 241.05 510.94 273.06 494.06 304.83C449.16 389.26 393.75 485.33 316.44 543.77C276.11 574.25 227.82 595.19 177.17 599.34C159.82 600.77 142.18 600.24 125.19 596.24C83.86 586.5 44.37 552.61 50.66 506.39C53.19 487.79 62.83 470.6 74.04 455.83C99.51 422.27 133.53 400.08 170.7 383.33C177.67 378.91 182.85 370.03 182.85 361.97L182.85 82.85C182.85 78.93 179.77 75.85 175.85 75.85L147.85 75.85ZM224.85 279.06L224.85 349.64C224.85 356.55 229.75 360.47 236.18 358.94C242.16 357 248.15 355.09 254.14 353.18C269.49 348.27 284.87 343.36 300.42 339.15L304.73 346.62C289.34 350.9 274.13 355.89 258.94 360.87C247.57 364.59 236.18 368.27 224.85 372.11L224.47 372.24L223.43 372.6L222.39 372.95L221.35 373.31L220.31 373.66C174.35 389.46 127.44 409.23 94.78 446.66C85.23 457.6 77.04 469.91 71.42 483.33C66.43 495.26 62.16 510.15 66.53 522.92C71.13 536.38 85.08 547.17 96.96 554.01C145.48 581.99 206.11 567.92 252.45 542.17C267.19 533.98 281.01 524.14 294.04 513.48C360.62 459 416.41 368.54 459.31 294.26C485.24 249.38 509.95 203.8 538.45 160.45C554.6 135.88 575.73 105.72 598.65 87.3C604.17 82.86 609.94 79.14 615.96 76.29L613.91 76.15C604 75.49 594.55 74.85 585.94 74.48C555.15 73.12 524.31 72.64 493.51 71.79C491.84 71.74 490.18 71.7 488.51 71.65C462.75 70.93 436.7 70.19 411.11 73.46C369.84 78.73 332.19 90.78 299.33 117.12C248.67 157.72 230.59 217.59 224.85 279.06ZM339.07 389.1L243.11 222.89C248.01 204.68 254.77 187.27 264.07 171.18L389.88 389.1ZM495.16 320.79C496.82 317.7 498.47 314.62 500.11 311.55C537.51 301.36 569.55 282.57 603.29 244.98C603.92 244.14 605.11 243.97 605.95 244.6C606.79 245.24 606.96 246.43 606.33 247.27C595.48 264.31 580.94 278.48 564.52 290.15C542.36 305.9 519.11 315.09 495.16 320.79ZM368.23 334.61L364.04 327.35C380.16 325.72 396.35 324.8 412.5 323.73C419.53 323.26 426.34 322.77 432.95 322.21C431.4 324.8 429.83 327.38 428.26 329.96C422.31 330.41 416.35 330.81 410.37 331.22C396.38 332.16 382.31 333.12 368.23 334.61Z"];
  function monoG(c) { return '<g fill="' + c + '">' + MONO_D.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + "</g>"; }
  function mono(c, cls) { return '<svg class="' + (cls || "mono") + '" viewBox="38 38 724 575" role="img" aria-label="Monograma K y J">' + monoG(c) + "</svg>"; }
  function divisor(c) {
    var DD = window.DIVISOR_DANNA && window.DIVISOR_DANNA[tarde ? "tarde" : "manana"];
    if (DD) return '<svg class="div danna" viewBox="' + DD.vb + '" aria-hidden="true">' + DD.svg + "</svg>";
    if (!TA) return "";
    return '<svg class="div" viewBox="0 0 240 44" aria-hidden="true">' + TA.divisorT(PP) + "</svg>";
  }

  var tarde = C.tema === "tarde";
  var K = tarde ? { orn: "#6A1F3A", acc: "#CE5A43", bg: "#FBF6EE", hero: "#FBF6EE", heroInk: "#6A1F3A", wall: "#EAD9D2", sobre: "#6A1F3A", sobreInk: "#FBF1E6", sobreOrn: "#F0A599" }
                : { orn: "#B8925A", acc: "#D9A7A0", bg: "#FBF6EE", hero: "#FBF6EE", heroInk: "#5B2A3A", wall: "#EFE4D3", sobre: "#FBF6EE", sobreInk: "#5B2A3A", sobreOrn: "#B8925A" };
  var TG = window.TENANGO, PAL = TG ? TG.PALETAS[tarde ? "tarde" : "manana"] : null;
  var PP = TG && TG.PINTADO ? TG.PINTADO[tarde ? "tarde" : "manana"] : null;
  if (!PP) TG = null;
  var TA = TG && window.TALAVERA ? window.TALAVERA : null;
  // marco ilustrado de la portada (estilo cerámica pintada)
  var PD = window.PORTADA_DANNA;
  function marco(pos) {
    if (PD && pos === "abajo" && PD[tarde ? "tarde" : "manana"]) { var hb = +PD.vb.split(" ")[3]; return '<div class="marco abajo danna" data-par="0.08"><svg viewBox="' + PD.vb + '" aria-hidden="true"><g transform="translate(0 ' + hb + ') scale(1 -1)">' + PD[tarde ? "tarde" : "manana"] + "</g></svg></div>"; }
    if (PD && pos === "arriba" && PD[tarde ? "tarde" : "manana"]) return '<div class="marco arriba danna" data-par="-0.10"><svg viewBox="' + PD.vb + '" aria-hidden="true">' + PD[tarde ? "tarde" : "manana"] + "</svg></div>";
    return TA ? '<div class="marco ' + pos + '" data-par="' + (pos === "arriba" ? "-0.10" : "0.08") + '"><svg viewBox="0 0 400 180" aria-hidden="true">' + TA.marcoT(PP, pos) + "</svg></div>" : "";
  }

  // Fondo de escritorio: azulejo tenue
  try {
    var tc = tarde ? "#DDC6BE" : "#E2D2B8";
    var pat = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" fill="' + K.wall + '"/>' + (TG ? (function () { var P3 = { fondo: K.wall, centro: tc, hoja: tc, hoja2: tc, vena: K.wall }; return TG.flor5(30, 30, 12, P3, tc, tc) + TG.flor5(90, 90, 12, P3, tc, tc) + TG.hoja(90, 40, 30, 16, P3) + TG.hoja(30, 100, -30, 16, P3, 1); })() : "") + "</svg>";
    document.body.style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent(pat) + '")';
  } catch (e) {}

  /* ---------- datos derivados ---------- */
  var fecha = B.fecha, inicio = momento(fecha, C.horaInicio);
  // La cuenta regresiva termina el día de la boda a la hora indicada en datos-comunes.js
  // (cuentaRegresivaHora). Vacío = a la hora de inicio de cada evento.
  var horaCuenta = vacio(B.cuentaRegresivaHora) ? C.horaInicio : B.cuentaRegresivaHora;
  var meta = momento(fecha, horaCuenta), finDia = momento(fecha, "00:00"); if (finDia) finDia += 864e5;
  var fechaTxt = vacio(fecha) ? pend("fecha") : esc(fechaLarga(fecha) || fecha);
  var horario = (C.horaInicio || "") + (C.horaFin ? " a " + C.horaFin : "") + " h";
  var lugar = B.lugar || {};
  var mapsUrl = safeUrl(lugar.mapsUrl) || ("https://www.google.com/maps/search/?api=1&query=" + lugar.lat + "," + lugar.lng);
  var wazeUrl = "https://waze.com/ul?ll=" + lugar.lat + "," + lugar.lng + "&navigate=yes";
  var enMarco = false; try { enMarco = window.self !== window.top; } catch (e) { enMarco = true; }

  /* ---------- fotos ---------- */
  // Cada foto puede ser "ruta.jpg" o { src: "ruta.jpg", foco: "50% 30%" } (foco = punto que debe quedar visible al recortar)
  function fotoDe(x) { if (!x) return null; if (typeof x === "string") x = { src: x }; var u = safeUrl(x.src); return u ? { src: u, foco: /^[\d.]+% [\d.]+%$/.test(x.foco || "") ? x.foco : "50% 40%", alt: x.alt || "Karen y Javier" } : null; }
  // adorno de esquina para fotos: voluta corta con plumas y una flor
  function adorno(pos) {
    if (!TG) return "";
    var x = 32, y = 88, g = "";
    // ramillete en L que abraza la esquina: plumas hacia arriba y hacia la derecha
    g += TG.B(TG.pluma(x, y - 6, -4, 34, 13, PP.f1, 0.01) + TG.pluma(x + 6, y, 94, 34, 13, PP.f1, -0.01) + TG.pluma(x + 2, y - 4, 22, 26, 11, PP.f2, 0) + TG.pluma(x + 4, y - 2, 68, 26, 11, PP.f2, 0), 0.1);
    g += TG.B(TG.hoja(x, y - 30, -14, 18, PP) + TG.hoja(x + 30, y, 104, 18, PP, 1) + TG.flor5(x - 1, y - 52, 5, PP, PP.f3, PP.centro) + TG.flor5(x + 52, y + 1, 5, PP, PP.f3, PP.centro), 0.3);
    g += TG.B(TG.florP(x, y, 15, PP, { n: 10 }), 0);
    return '<svg class="esq ' + pos + '" viewBox="0 0 120 120" aria-hidden="true">' + g + "</svg>";
  }
  // cenefas de talavera arriba y abajo de cada foto (la de abajo, reflejada)
  function cenefa(pos) {
    var GD = window.GUIRNALDA_DANNA;
    if (GD && GD[tarde ? "tarde" : "manana"]) return '<svg class="cenefa cf guirnalda ' + pos + '" viewBox="' + GD.vb + '" aria-hidden="true">' + GD[tarde ? "tarde" : "manana"] + "</svg>";
    var PF = window.PORTADA_DANNA && window.PORTADA_DANNA[tarde ? "tarde" : "manana"];
    if (PF) { var hp = +PD.vb.split(" ")[3]; return '<svg class="cenefa cf flores ' + pos + '" viewBox="' + PD.vb + '" aria-hidden="true">' + (pos === "abajo" ? '<g transform="translate(0 ' + hp + ') scale(1 -1)">' + PF + "</g>" : PF) + "</svg>"; }
    var CF = window.CENEFA_FOTO && window.CENEFA_FOTO[tarde ? "civil" : "despedida"];
    if (CF) { var h = +CF.vb.split(" ")[3]; return '<svg class="cenefa cf ' + pos + '" viewBox="' + CF.vb + '" aria-hidden="true">' + (pos === "abajo" ? '<g transform="translate(0 ' + h + ') scale(1 -1)">' + CF.g + "</g>" : CF.g) + "</svg>"; }
    return TA ? '<svg class="cenefa ' + pos + '" viewBox="-30 0 260 84" aria-hidden="true">' + (pos === "abajo" ? '<g transform="translate(0 84) scale(1 -1)">' + TA.cenefaFoto(PP) + "</g>" : TA.cenefaFoto(PP)) + "</svg>" : ""; }
  function fotoEd(f, forma, pie) {
    if (!f) return "";
    return '<figure class="foto-ed f-' + forma + ' rvm">' + cenefa("arriba") + '<div class="ph"><img src="' + esc(f.src) + '" alt="' + esc(f.alt) + '" loading="lazy" decoding="async" style="object-position:' + f.foco + '" data-par="0.06"></div>' + cenefa("abajo") + (pie ? '<figcaption>' + pie + "</figcaption>" : "") + "</figure>";
  }
  var fotoPortada = fotoDe(C.fotoPortada || B.fotoPortada);
  var destacadas = (C.fotosDestacadas || B.fotosDestacadas || []).map(fotoDe).filter(Boolean);
  function portadaFoto() { return fotoPortada ? '<section class="sec foto-sec">' + fotoEd(fotoPortada, "arco", '<span class="sc">' + esc((B.novios || {}).ella || "") + " &amp; " + esc((B.novios || {}).el || "") + "</span>") + "</section>" : ""; }
  function destacada(i) { return destacadas[i] ? '<section class="sec foto-sec alt2">' + fotoEd(destacadas[i], i % 2 ? "alta" : "ancha") + "</section>" : ""; }

  /* ---------- secciones ---------- */
  function sobre() {
    // Sello de lacre liso (referencia de Danna) con el logo grabado al centro
    var cera = tarde ? { c: "#F09367", cl: "#F8BE9A", cd: "#C8664A", brillo: "#FFE3D0", tinta: "#A8462E" } : { c: "#B8925A", cl: "#D2B07C", cd: "#8C6A3A", brillo: "#F6E6C6", tinta: "#6E5128" };
    cera.logo = function (col) { var s9 = 0.147; return '<g transform="translate(' + (112 - 400 * s9).toFixed(1) + " " + (113 - 325.5 * s9).toFixed(1) + ") scale(" + s9 + ')">' + monoG(col) + "</g>"; };
    var selloImg = '<div class="sello-img ' + (tarde ? "civil" : "despedida") + '" role="img" aria-label="Sello de lacre con el monograma de Karen y Javier"></div>';
    var sello = selloImg || '<svg viewBox="0 0 220 220" role="img" aria-label="Sello con el logo de Karen y Javier">' + (TA && TA.selloLacre ? TA.selloLacre(cera) : cera.logo(cera.tinta)) + "</svg>";
    // Foto de portada del sobre (solo si la invitación la define en datos.js)
    var fs = safeUrl(C.fotoSobre);
    var fotoS = fs ? '<div class="foto-sobre"><img src="' + esc(fs) + '" alt="Karen y Javier" decoding="async"></div>' : "";
    return '<div class="sobre" id="sobre" role="dialog" aria-label="Abrir invitación"><div class="hoja izq"></div><div class="hoja der"></div>' +
      '<div class="centro' + (fotoS ? " con-foto" : "") + '">' + fotoS + '<div class="sello">' + sello + "</div>" +
      (para ? '<div class="para">Para</div><div class="nombre">' + esc(para) + "</div>" : '<div class="para">Tienes una invitación</div>') +
      '<div class="ev">' + esc((C.evento || "").toUpperCase()) + '</div><button class="abrir" id="abrir" type="button">Abrir invitación</button></div></div>';
  }

  function hero() {
    var orn = marco("arriba") + marco("abajo");
    var cruz = (tarde || C.cruz === false) ? "" : '<svg width="22" height="30" viewBox="0 0 22 30" aria-hidden="true"><path d="M11 2V28M3 10H19" stroke="' + K.orn + '" stroke-width="1.5"/></svg>';
    return '<header class="hero" id="inicio">' + orn + '<div class="cont">' + cruz + (vacio(C.frase) ? "" : '<div class="frase">' + esc(C.frase) + "</div>") + mono(tarde ? K.heroInk : "#5B2A3A") +
      "<h1>" + txt((C.nombresMostrados || "").toUpperCase(), "nombres") + '</h1><div class="ev">' + esc((C.evento || "").toUpperCase()) + "</div>" +
      '<div class="fecha">' + fechaTxt + '</div><div class="lugar">' + esc(lugar.nombre || "") + " · " + esc(horario) + "</div>" +
      '<div class="cuenta-tit">Faltan</div><div class="cuenta" id="cuenta" role="timer" aria-label="Cuenta regresiva">' + ["Días", "Horas", "Minutos", "Segundos"].map(function (u) { return '<div><b><span class="n">--</span></b><span class="u">' + u + "</span></div>"; }).join("") + "</div>" +
      '<div class="fiesta" id="fiesta" hidden></div>' +
      '<div class="cuenta-nota" id="cuentaNota">' + (meta ? "" : "La cuenta regresiva empieza en cuanto se confirme la fecha.") + "</div>" +
      '</div></header>';
  }

  function bienvenida() {
    var s = para ? '<p class="saludo">Querida ' + esc(para) + ",</p>" : "";
    var p = pases ? '<div class="pases">Hemos reservado <b>' + pases + "</b> " + (pases === 1 ? "lugar" : "lugares") + " para ti</div>" : "";
    return '<section class="sec rv" id="bienvenida"><span class="sub">Te invitamos</span><h2>' + esc(C.evento || "") + "</h2>" + divisor(K.orn) + s + "<p>" + txt(C.mensaje, "mensaje") + "</p>" + p + "</section>";
  }

  function programa() {
    var li = (C.programa || []).map(function (e, i) {
      var ID = window.ICONOS_DANNA && window.ICONOS_DANNA[e.icono];
      var ic = ID ? '<svg class="ico danna" viewBox="' + ID.vb + '" aria-hidden="true"><g><path fill="' + (tarde ? "#C8336E" : K.orn) + '" fill-rule="evenodd" d="' + ID.d + '"/></g></svg>' : TG ? '<svg class="ico" viewBox="0 0 64 64" aria-hidden="true">' + TG.icono(e.icono || TG.iconoPara(e.titulo), PP) + "</svg>" : "";
      return '<li class="ev-item ' + (i % 2 ? "der" : "izq") + '"><div class="med' + (ID ? " danna" : "") + '">' + ic + '</div><div class="txt"><span class="h">' + txt(e.hora, "hora") + (vacio(e.hora) ? "" : " h") + "</span><h3>" + txt(e.titulo, "actividad") + "</h3>" + (vacio(e.detalle) ? "" : '<p class="d">' + esc(e.detalle) + "</p>") + "</div></li>";
    }).join("");
    return '<section class="sec alt" id="programa"><span class="sub rv">El día</span><h2 class="rv">Programa</h2>' + divisor(K.orn) + '<ol class="prog" id="prog"><span class="eje" aria-hidden="true"><i></i></span>' + (li || "<li>" + pend("programa") + "</li>") + "</ol></section>";
  }

  function ubicacion() {
    var mapa;
    if (!enMarco) {
      mapa = '<iframe title="Mapa de ' + esc(lugar.nombre) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + lugar.lat + "," + lugar.lng + '&z=16&output=embed"></iframe>';
    } else {
      mapa = '<svg class="dib" viewBox="0 0 440 220" aria-hidden="true"><rect width="440" height="220" fill="' + K.bg + '"/>' + (TG ? rep(6, function (i) { var c = tarde ? "#E7D4CE" : "#EADFCB", P2 = { fondo: K.bg, centro: c, hoja: c, hoja2: c, vena: K.bg }; return TG.flor5(i * 80 + 20, i % 2 ? 60 : 160, 18, P2, c, c) + TG.hoja(i * 80 + 60, i % 2 ? 180 : 80, i % 2 ? 30 : -30, 26, P2); }) : "") + '<g transform="translate(220 112)"><path d="M0 34 C-6 20 -28 6 -28 -14 A28 28 0 0 1 28 -14 C28 6 6 20 0 34Z" fill="' + K.orn + '"/><circle cy="-14" r="10" fill="' + K.bg + '"/></g></svg>';
    }
    return '<section class="sec rv" id="ubicacion"><span class="sub">¿Dónde?</span><h2>' + esc(lugar.nombre || "") + "</h2>" + divisor(K.orn) +
      (vacio(lugar.direccion) ? "" : "<p>" + esc(lugar.direccion) + "</p>") + "<p>" + fechaTxt + " · " + esc(horario) + "</p>" +
      '<div class="mapa">' + mapa + '</div><div class="botones"><a class="btn" href="' + esc(mapsUrl) + '" target="_blank" rel="noopener">Abrir en Google Maps</a><a class="btn lin" href="' + esc(wazeUrl) + '" target="_blank" rel="noopener">Abrir en Waze</a></div></section>';
  }

  function vestimenta() {
    if (C.vestimenta === false) return "";
    var v = C.vestimenta || {};
    var ITJ = window.ICONOS_DANNA && window.ICONOS_DANNA.traje;
    var COLS = [["Vino", "#6A1F3A"], ["Fucsia", "#C8336E"], ["Cempasúchil", "#E2A42B"], ["Apricot", "#F09367"], ["Cobre", "#CE5A43"], ["Olivo", "#6E7A3A"], ["Turquesa", "#2FA7A0"]];
    var paleta = '<div class="paleta-vest">' + COLS.map(function (c) { return '<div><i style="background:' + c[1] + '"></i>' + c[0] + "</div>"; }).join("") + "</div>";
    var ic0 = ITJ ? '<svg class="ic traje" viewBox="' + ITJ.vb + '" aria-hidden="true"><path fill="' + (tarde ? "#C8336E" : K.orn) + '" fill-rule="evenodd" d="' + ITJ.d + '"/></svg>' : "";
    var ic = ic0 || '<svg class="ic" viewBox="0 0 120 90" aria-hidden="true"><path d="M44 10 L52 4 H68 L76 10 L72 22 L80 86 H40 L48 22Z" fill="none" stroke="' + K.orn + '" stroke-width="1.6"/><path d="M52 4 L60 16 L68 4" fill="none" stroke="' + K.orn + '" stroke-width="1.6"/>' + (TG ? TG.hoja(26, 60, -20, 16, PP) + TG.hoja(26, 60, -60, 13, PP, 1) + TG.flor5(20, 38, 7, PP, PP.f1, PP.f3) + TG.hoja(94, 60, 20, 16, PP, 1) + TG.hoja(94, 60, 60, 13, PP) + TG.flor5(100, 38, 7, PP, PP.f1, PP.f3) : "") + "</svg>";
    var res = tarde ? '<div class="reserv"><div><i style="background:#FFFFFF"></i>Blanco</div><div><i style="background:linear-gradient(135deg,#E8E8EA,#A9AAB0,#EDEDEF)"></i>Plateado</div></div><p class="aviso">Reservados para la novia</p>' : "";
    return '<section class="sec alt rv" id="vestimenta"><span class="sub">Código de</span><h2>Vestimenta</h2>' + divisor(K.orn) + '<div class="vest">' + ic + "<h3>" + txt(v.titulo, "código de vestimenta") + "</h3>" + (vacio(v.detalle) ? "" : "<p>" + esc(v.detalle) + "</p>") + (C.paletaVestimenta === false ? "" : paleta) + "</div></section>";
  }

  function qrSvg(u, color) {
    if (!window.qrcode || !u) return "";
    try {
      var qr = window.qrcode(0, "M"); qr.addData(u); qr.make();
      var n = qr.getModuleCount(), d = "";
      for (var r = 0; r < n; r++) for (var c2 = 0; c2 < n; c2++) if (qr.isDark(r, c2)) d += "M" + c2 + " " + r + "h1v1h-1z";
      return '<svg class="qr" viewBox="-2 -2 ' + (n + 4) + " " + (n + 4) + '" role="img" aria-label="Código QR de la mesa de regalos" shape-rendering="crispEdges"><rect x="-2" y="-2" width="' + (n + 4) + '" height="' + (n + 4) + '" fill="#FFFFFF"/><path d="' + d + '" fill="' + color + '"/></svg>';
    } catch (e) { return ""; }
  }
  function regalos() {
    var ls = C.lluviaSobres;
    if (ls && ls.mostrar) {
      return '<section class="sec rv" id="regalos"><h2>' + esc(ls.titulo || "Lluvia de sobres") + "</h2>" + divisor(K.orn) +
        '<div class="regalos"><div class="regalo-card lluvia">' + (window.GUIRNALDA_DANNA ? '<svg class="cenefa-r guirnalda" viewBox="' + window.GUIRNALDA_DANNA.vb + '" aria-hidden="true">' + window.GUIRNALDA_DANNA[tarde ? "tarde" : "manana"] + "</svg>" : "") +
        '<div class="sobre-ilus" role="img" aria-label="Sobre sellado con el monograma de Karen y Javier"><div class="sello-l ' + (tarde ? "civil" : "despedida") + '"><i></i></div></div>' +
        "<p>" + txt(ls.texto, "texto de la lluvia de sobres") + "</p></div></div></section>";
    }
    var m = C.mesasRegalo || {}; if (!m.mostrar) return "";
    var l = (m.lista || []).filter(function (x) { return x && !vacio(x.nombre); });
    var tarjetas = l.map(function (x) {
      var u = safeUrl(x.url);
      if (!u) return '<div class="regalo-card"><h3>' + esc(x.nombre) + "</h3><p>" + pend("enlace") + "</p></div>";
      return '<div class="regalo-card">' + (window.GUIRNALDA_DANNA ? '<svg class="cenefa-r guirnalda" viewBox="' + window.GUIRNALDA_DANNA.vb + '" aria-hidden="true">' + window.GUIRNALDA_DANNA[tarde ? "tarde" : "manana"] + "</svg>" : TA ? '<svg class="cenefa-r" viewBox="-30 0 260 84" aria-hidden="true">' + TA.cenefaFoto(PP) + "</svg>" : "") +
        '<span class="sc2">Nuestra mesa en</span><h3>' + esc(x.nombre) + "</h3>" +
        '<div class="qr-marco">' + qrSvg(u, tarde ? K.orn : "#6A1F3A") + "</div>" +
        '<p class="qr-nota">Escanea el código con la cámara de tu celular</p>' +
        '<a class="btn" href="' + esc(u) + '" target="_blank" rel="noopener">Ver mesa de regalos</a></div>';
    }).join("");
    var cont = l.length ? '<div class="regalos">' + tarjetas + "</div>" : "<p>" + pend("mesas de regalo y sus enlaces") + "</p>";
    return '<section class="sec rv" id="regalos"><h2>Mesa de regalos</h2>' + divisor(K.orn) + "<p>Tu presencia es nuestro mejor regalo. Si deseas tener un detalle con nosotros, aquí está nuestra mesa.</p>" + cont + "</section>";
  }

  function galeria() {
    if (C.galeria === false) return "";
    var f = (C.fotos || B.fotos || []).map(fotoDe).filter(Boolean);
    var items = f.length ? f.map(function (x, i) { return '<figure><img src="' + esc(x.src) + '" alt="Karen y Javier, foto ' + (i + 1) + '" loading="lazy" decoding="async" style="object-position:' + x.foco + '"></figure>'; }).join("")
      : rep(3, function (i) { return '<figure><div class="vacia">' + pend("foto " + (i + 1)) + "</div></figure>"; });
    return '<section class="sec alt rv" id="galeria"><span class="sub">Nosotros</span><h2>Karen &amp; Javier</h2>' + divisor(K.orn) + '<div class="gal rvm" id="gal" tabindex="0" aria-label="Galería de fotos">' + items + '</div><div class="gal-nav"><button type="button" id="galPrev" aria-label="Foto anterior">‹</button><button type="button" id="galNext" aria-label="Foto siguiente">›</button></div></section>';
  }

  function confirmar() {
    var wa = String(B.whatsappConfirmar || "").replace(/\D/g, "");
    if (wa) {
      var limW = vacio(C.fechaLimite) ? "Por favor confírmanos lo antes posible." : "Por favor confírmanos antes del " + esc(fechaLarga(C.fechaLimite) || C.fechaLimite) + ".";
      var msgW = (para ? "Hola, somos " + para + ". " : "Hola. ") + "Queremos confirmar nuestra asistencia " + (C.alEvento || "a la " + (C.evento || "boda")) + " de Karen y Javier.";
      return '<section class="sec rv" id="confirmar"><span class="sub">Te esperamos</span><h2>Confirma tu asistencia</h2>' + divisor(K.orn) + "<p>" + limW + "</p>" +
        '<div class="rsvp-wa">' + (C.textoWhatsApp === false ? "" : "<p>Toca el botón para confirmarnos por WhatsApp.</p>") + '<a class="btn wa" href="https://wa.me/' + wa + "?text=" + encodeURIComponent(msgW) + '" target="_blank" rel="noopener">' +
        '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z"/></svg>' +
        "Confirmar asistencia</a></div></section>";
    }
    var lim = vacio(C.fechaLimite) ? "Por favor confírmanos lo antes posible." : "Por favor confírmanos antes del " + esc(fechaLarga(C.fechaLimite) || C.fechaLimite) + ".";
    var max = pases || 10;
    var opts = rep(max, function (i) { return '<option value="' + (i + 1) + '"' + (i + 1 === max && pases ? " selected" : "") + ">" + (i + 1) + "</option>"; });
    return '<section class="sec rv" id="confirmar"><span class="sub">Te esperamos</span><h2>Confirma tu asistencia</h2>' + divisor(K.orn) + "<p>" + lim + '</p><form class="rsvp" id="rsvp" novalidate>' +
      '<label for="fNombre">Nombre o familia</label><input type="text" id="fNombre" name="nombre" autocomplete="name" maxlength="120" value="' + esc(para) + '"' + (SIS.activo && para ? " readonly" : "") + " required>" +
      '<label id="lAsis">¿Nos acompañas?</label><div class="opc" role="radiogroup" aria-labelledby="lAsis"><label><input type="radio" name="asis" value="Sí asistiré"><span>Sí, ahí estaré</span></label><label><input type="radio" name="asis" value="No podré asistir"><span>No podré ir</span></label></div>' +
      '<div id="bloquePersonas"><label for="fPersonas">¿Cuántas personas asistirán?' + (pases ? " (máximo " + pases + ")" : "") + '</label><select id="fPersonas" name="personas">' + opts + "</select></div>" +
      '<label for="fMsg">Mensaje para los novios (opcional)</label><textarea id="fMsg" name="mensaje" maxlength="500"></textarea>' +
      '<div class="err" id="fErr" role="alert"></div><button class="btn" type="submit" id="fEnviar">Enviar confirmación</button><p class="aviso">Tus datos solo los verán los novios.</p></form></section>';
  }

  function pie() {
    return '<footer class="pie">' + mono(K.sobreInk) + '<p style="font-family:Bodoni Moda,serif;letter-spacing:.22em;opacity:1">' + esc((C.nombresMostrados || "").toUpperCase()) + "</p><p>" + fechaTxt + " · " + esc(lugar.nombre || "") + '</p><div class="botones"><a class="btn" id="cal" href="#" ' + (inicio ? "" : 'aria-disabled="true"') + ">Agregar a mi calendario</a></div>" + (inicio ? "" : '<p class="aviso" style="color:inherit">Disponible cuando se confirme la fecha.</p>') + "</footer>";
  }

  app.innerHTML = sobre() + '<div class="inv" id="inv">' + hero() + portadaFoto() + bienvenida() + programa() + destacada(0) + ubicacion() + vestimenta() + destacada(1) + regalos() + galeria() + confirmar() + pie() + "</div>";

  /* ---------- títulos: palabras que suben desde una máscara ---------- */
  Array.prototype.forEach.call(document.querySelectorAll(".sec h2"), function (h) {
    if (h.querySelector(".pend")) return;
    var w = h.textContent.trim().split(/\s+/);
    h.setAttribute("aria-label", h.textContent.trim());
    h.innerHTML = w.map(function (x, i) { return '<span class="w" aria-hidden="true"><span style="--i:' + i + '">' + esc(x) + "</span></span>"; }).join(" ");
    h.classList.add("rvt");
  });

  /* ---------- apertura del sobre ---------- */
  var sob = document.getElementById("sobre"), inv = document.getElementById("inv"), reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.body.classList.add("bloq");
  requestAnimationFrame(function () { sob.classList.add("listo"); });
  /* ---------- música de fondo ----------
     Un solo <audio> para toda la página (nunca se crea otro). No suena al cargar:
     arranca desde el segundo 0 dentro del mismo clic que abre el sobre, que es lo
     que Safari, Chrome y los navegadores móviles exigen para reproducir sonido. */
  var mus = (function () {
    var m = C.musica && (typeof C.musica === "string" ? { src: C.musica } : C.musica), src = m && safeUrl(m.src);
    if (!src) return null;
    var a = window.__kjAudio;
    if (!a) {
      a = window.__kjAudio = new Audio();
      a.preload = "auto"; a.loop = true; a.setAttribute("playsinline", ""); a.src = src;
      try { a.load(); } catch (e) {}
    }
    var b = document.createElement("button");
    b.type = "button"; b.className = "musica-btn"; b.id = "musicaBtn";
    b.setAttribute("aria-label", "Pausar o reanudar la música" + (m.titulo ? " (" + m.titulo + ")" : ""));
    b.setAttribute("aria-pressed", "false");
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="nota" d="M9 17.5V6.2l10-2.2v11.3"/><circle class="nota-c" cx="6.6" cy="17.6" r="2.4"/><circle class="nota-c" cx="16.6" cy="15.4" r="2.4"/><path class="tacha" d="M4 4l16 16"/></svg>';
    document.body.appendChild(b);
    var quiere = false, porOculto = false;
    function pintar() { var on = !a.paused; b.classList.toggle("suena", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }
    function tocar() { var p; try { p = a.play(); } catch (e) {} if (p && p.catch) p.catch(function () { pintar(); }); }
    a.addEventListener("play", pintar); a.addEventListener("pause", pintar); a.addEventListener("playing", pintar);
    b.addEventListener("click", function () { if (a.paused) { quiere = true; tocar(); } else { quiere = false; a.pause(); } });
    // si el invitado cambia de app o de pestaña, se pausa y luego sigue donde iba
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { if (!a.paused) { porOculto = true; a.pause(); } }
      else if (porOculto && quiere) { porOculto = false; tocar(); }
    });
    return {
      iniciar: function () { if (quiere) return; quiere = true; try { a.currentTime = 0; } catch (e) {} tocar(); b.classList.add("visible"); }
    };
  })();
  var abiertoYa = false;
  function abrirSobre() {
    if (abiertoYa) return; abiertoYa = true;
    if (mus) mus.iniciar();
    sob.classList.add("abierto"); document.body.classList.remove("bloq");
    setTimeout(function () { inv.classList.add("vivo"); }, reduce ? 0 : 450);
    setTimeout(function () { sob.classList.add("fuera"); var h = document.getElementById("inicio"); if (h) h.setAttribute("tabindex", "-1"); }, reduce ? 0 : 1150);
  }
  document.getElementById("abrir").addEventListener("click", abrirSobre);
  var selloBtn = sob.querySelector(".sello");
  if (selloBtn) {
    selloBtn.classList.add("clic"); selloBtn.setAttribute("role", "button"); selloBtn.setAttribute("tabindex", "0"); selloBtn.setAttribute("aria-label", "Abrir invitación");
    selloBtn.addEventListener("click", abrirSobre);
    selloBtn.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirSobre(); } });
  }

  /* ---------- cuenta regresiva ---------- */
  // Las fechas se calculan con la zona horaria del lugar (datos-comunes.js), así que
  // todos los invitados ven el mismo tiempo restante sin importar dónde estén.
  var cuenta = document.getElementById("cuenta"), nota = document.getElementById("cuentaNota"), fiesta = document.getElementById("fiesta");
  var cajas = cuenta.querySelectorAll("b"), previo = [];
  function poner(i, val) {
    if (previo[i] === val) return;
    var b = cajas[i], viejo = b.querySelector(".n");
    if (previo[i] === undefined || reduce) { viejo.textContent = val; previo[i] = val; return; }
    previo[i] = val;
    var nuevo = document.createElement("span"); nuevo.className = "n entra"; nuevo.textContent = val;
    viejo.classList.add("sale"); b.appendChild(nuevo);
    setTimeout(function () { if (viejo.parentNode) viejo.parentNode.removeChild(viejo); nuevo.classList.remove("entra"); }, 650);
  }
  function celebrar(despues) {
    cuenta.hidden = true; var t = cuenta.previousElementSibling; if (t) t.hidden = true; nota.textContent = "";
    fiesta.hidden = false;
    fiesta.innerHTML = '<svg viewBox="0 0 120 60" aria-hidden="true">' + (TG ? TG.B(TG.hoja(60, 52, -60, 22, PP) + TG.hoja(60, 52, 60, 22, PP, 1), 0) + TG.B(TG.florP(60, 30, 24, PP, { n: 8 }), 0.1) + TG.B(TG.flor5(24, 40, 9, PP, PP.f3, PP.f2) + TG.flor5(96, 40, 9, PP, PP.f3, PP.f2), 0.25) : "") + "</svg>" +
      "<strong>" + (despues ? "¡Gracias por celebrar con nosotros!" : "¡Hoy es el gran día!") + "</strong><span>" + (despues ? "Karen &amp; Javier" : "Te esperamos para celebrar juntos") + "</span>";
    requestAnimationFrame(function () { fiesta.classList.add("in"); });
  }
  var reloj;
  function tic() {
    if (!meta) return;
    var ahora = Date.now(), d = meta - ahora;
    if (d <= 0) { celebrar(finDia && ahora >= finDia); return; }
    var v = [Math.floor(d / 864e5), Math.floor(d / 36e5) % 24, Math.floor(d / 6e4) % 60, Math.floor(d / 1e3) % 60];
    for (var i = 0; i < 4; i++) poner(i, i ? String(v[i]).padStart(2, "0") : String(v[i]));
    reloj = setTimeout(tic, 1000 - (ahora % 1000) + 15); // alineado al cambio de segundo
  }
  if (meta) tic();
  document.addEventListener("visibilitychange", function () { if (!document.hidden && meta) { clearTimeout(reloj); tic(); } });

  /* ---------- aparición al desplazar ---------- */
  var rv = document.querySelectorAll(".rv,.rvt,.rvm,.ev-item,.div,.prog");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -10% 0px" });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add("in"); });
  if (reduce) inv.classList.add("vivo");

  /* ---------- parallax ligero y línea del programa ---------- */
  var par = Array.prototype.slice.call(document.querySelectorAll("[data-par]")), prog = document.getElementById("prog"), pend2 = false;
  function cuadro() {
    pend2 = false; var vh = window.innerHeight;
    par.forEach(function (el) {
      var r = (el.parentNode.getBoundingClientRect ? el.parentNode : el).getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var k = parseFloat(el.getAttribute("data-par")) || 0, off = (r.top + r.height / 2 - vh / 2) * k;
      el.style.transform = "translate3d(0," + off.toFixed(1) + "px,0)" + (el.tagName === "IMG" ? " scale(1.12)" : "");
    });
    if (prog) { var r2 = prog.getBoundingClientRect(), f = Math.min(1, Math.max(0, (vh * 0.75 - r2.top) / r2.height)); prog.style.setProperty("--pr", f.toFixed(3)); }
  }
  function alMover() { if (!pend2) { pend2 = true; requestAnimationFrame(cuadro); } }
  if (!reduce) { window.addEventListener("scroll", alMover, { passive: true }); window.addEventListener("resize", alMover); cuadro(); }
  else if (prog) prog.style.setProperty("--pr", "1");

  /* ---------- galería ---------- */
  var gal = document.getElementById("gal");
  if (gal) {
  function mover(dir) { var f = gal.querySelector("figure"); if (f) gal.scrollBy({ left: dir * (f.getBoundingClientRect().width + 12), behavior: reduce ? "auto" : "smooth" }); }
  document.getElementById("galPrev").addEventListener("click", function () { mover(-1); });
  document.getElementById("galNext").addEventListener("click", function () { mover(1); });
  gal.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { e.preventDefault(); mover(1); } if (e.key === "ArrowLeft") { e.preventDefault(); mover(-1); } });
  }

  /* ---------- calendario ---------- */
  var cal = document.getElementById("cal");
  cal.addEventListener("click", function (e) {
    e.preventDefault(); if (!inicio) return;
    var fin = momento(B.fecha, C.horaFin); if (!fin) fin = inicio + 5 * 36e5; else if (fin <= inicio) fin += 864e5;
    function z(t) { return new Date(t).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    var u = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(C.evento + " · " + C.nombresMostrados) + "&dates=" + z(inicio) + "/" + z(fin) + "&location=" + encodeURIComponent((lugar.nombre || "") + (lugar.direccion ? ", " + lugar.direccion : "")) + "&details=" + encodeURIComponent(location.origin + location.pathname);
    var a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove();
  });

  /* ---------- confirmación ---------- */
  if (!document.getElementById("rsvp")) return;
  var form = document.getElementById("rsvp"), err = document.getElementById("fErr"), F = C.formulario || {}, clave = "rsvp-" + C.id + "-" + para;
  var bloqueP = document.getElementById("bloquePersonas");
  if (SIS.activo) { confirmacionSistema(); return; }
  form.addEventListener("change", function () { var a = form.querySelector("input[name=asis]:checked"); bloqueP.style.display = a && a.value.indexOf("No") === 0 ? "none" : ""; });
  function gracias(si) {
    form.innerHTML = '<div class="gracias"><svg viewBox="0 0 90 90" aria-hidden="true">' + (TG ? TG.florP(45, 45, 40, PP, { n: 8 }) : "") + '</svg><h3 style="font-size:24px">' + (si ? "¡Gracias por confirmar!" : "Gracias por avisarnos") + "</h3><p>" + (si ? "Te esperamos con mucho cariño." : "Te extrañaremos. Gracias por tu cariño.") + "</p></div>";
  }
  try { var prev = localStorage.getItem(clave); if (prev) gracias(prev === "si"); } catch (e) {}
  form.addEventListener("submit", function (e) {
    e.preventDefault(); err.textContent = "";
    var nombre = form.nombre.value.trim(), a = form.querySelector("input[name=asis]:checked");
    if (!nombre) { err.textContent = "Escribe tu nombre o el de tu familia."; form.nombre.focus(); return; }
    if (!a) { err.textContent = "Elige si nos acompañas."; return; }
    var si = a.value.indexOf("Sí") === 0, personas = si ? form.personas.value : "0", msg = form.mensaje.value.trim();
    var url = String(F.url || "").trim(), c = F.campos || {};
    if (!/^https:\/\/docs\.google\.com\/forms\//.test(url)) { err.innerHTML = "La confirmación todavía no está conectada. " + pend("formulario de Google"); return; }
    var p = new URLSearchParams();
    if (c.nombre) p.set(c.nombre, nombre); if (c.asistencia) p.set(c.asistencia, a.value); if (c.personas) p.set(c.personas, personas); if (c.mensaje && msg) p.set(c.mensaje, msg);
    var ok = function () { try { localStorage.setItem(clave, si ? "si" : "no"); } catch (x) {} gracias(si); };
    var abrir = function () { var a2 = document.createElement("a"); a2.href = url.replace(/\/viewform.*$/, "/viewform") + "?usp=pp_url&" + p.toString(); a2.target = "_blank"; a2.rel = "noopener"; document.body.appendChild(a2); a2.click(); a2.remove(); ok(); };
    if (F.envioDirecto && c.nombre && c.asistencia) {
      var btn = document.getElementById("fEnviar"); btn.textContent = "Enviando…"; btn.disabled = true;
      fetch(url.replace(/\/viewform.*$/, "/formResponse"), { method: "POST", mode: "no-cors", body: p }).then(ok).catch(function () { btn.textContent = "Enviar confirmación"; btn.disabled = false; abrir(); });
    } else abrir();
  });

  /* ---------- confirmación con el sistema de invitaciones ---------- */
  function confirmacionSistema() {
    var formHTML = form.innerHTML;
    function nota(html) { form.innerHTML = '<p class="nota-sis">' + html + "</p>"; }
    if (!SIS.token) { nota("Para confirmar, abre el enlace personal que te enviamos por WhatsApp."); return; }
    if (!INV || INV.error === "enlace") { nota("No encontramos esta invitación. Revisa que el enlace esté completo o escríbenos para enviarte el tuyo."); return; }
    function resumen(r) {
      var si = r.asiste;
      form.innerHTML = '<div class="resumen gracias"><svg viewBox="0 0 90 90" aria-hidden="true">' + (TG ? TG.florP(45, 45, 40, PP, { n: 8 }) : "") + "</svg>" +
        '<h3>' + (si ? "¡Gracias por confirmar!" : "Gracias por avisarnos") + "</h3>" +
        (si ? '<p><span class="cifra">' + r.personas + "</span></p><p>" + (r.personas === 1 ? "persona confirmada" : "personas confirmadas") + "</p><p>Te esperamos con mucho cariño.</p>"
            : "<p>Te extrañaremos. Gracias por tu cariño.</p>") +
        (INV.cerrado ? '<p class="aviso">La confirmación ya cerró. Si necesitas cambiar algo, escríbenos.</p>' : '<button type="button" class="liga" id="fCambiar">Cambiar mi respuesta</button>') + "</div>";
      var b = document.getElementById("fCambiar");
      if (b) b.addEventListener("click", function () { abrirForm(r); });
    }
    function abrirForm(prev) {
      form.innerHTML = formHTML;
      err = document.getElementById("fErr"); bloqueP = document.getElementById("bloquePersonas");
      if (prev) {
        var rb = form.querySelector('input[name=asis][value="' + (prev.asiste ? "Sí asistiré" : "No podré asistir") + '"]'); if (rb) rb.checked = true;
        if (prev.asiste && prev.personas) form.personas.value = String(prev.personas);
        form.mensaje.value = prev.mensaje || "";
        bloqueP.style.display = prev.asiste ? "" : "none";
      }
    }
    if (INV.cerrado && !INV.respuesta) { nota("La confirmación ya cerró. Si tienes alguna duda, escríbenos."); return; }
    if (INV.respuesta) resumen(INV.respuesta);
    form.addEventListener("change", function () { var a = form.querySelector("input[name=asis]:checked"); if (a && bloqueP) bloqueP.style.display = a.value.indexOf("No") === 0 ? "none" : ""; });
    form.addEventListener("submit", function (e) {
      e.preventDefault(); if (!err) return; err.textContent = "";
      var a = form.querySelector("input[name=asis]:checked");
      if (!a) { err.textContent = "Elige si nos acompañas."; return; }
      var si = a.value.indexOf("Sí") === 0, msg = form.mensaje.value.trim();
      var btn = document.getElementById("fEnviar"); btn.textContent = "Enviando…"; btn.disabled = true;
      SIS.llamar({ a: "confirmar", t: SIS.token, asiste: si, personas: si ? parseInt(form.personas.value, 10) : 0, mensaje: msg }).then(function (r) {
        if (r && r.ok) { INV.respuesta = r.respuesta; resumen(r.respuesta); return; }
        btn.textContent = "Enviar confirmación"; btn.disabled = false;
        var m = { personas: "Elige cuántas personas asistirán (máximo " + ((r && r.max) || pases) + ").", cerrado: "La confirmación ya cerró. Escríbenos si necesitas cambiar algo.", enlace: "No encontramos esta invitación. Escríbenos para revisarlo." };
        err.textContent = m[r && r.error] || "No pudimos guardar tu respuesta. Intenta de nuevo en un momento.";
      }).catch(function () { btn.textContent = "Enviar confirmación"; btn.disabled = false; err.textContent = "Parece que no hay conexión. Revisa tu internet e intenta de nuevo."; });
    });
  }
})();
