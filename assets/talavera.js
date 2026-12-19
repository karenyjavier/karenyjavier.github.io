/* ================================================================
   SISTEMA ORNAMENTAL v4 · "talavera cargada"
   Composiciones más llenas, inspiradas en las referencias de Danna:
   margarita central de pétalos finos, flores estrella, comas
   (paisley), volutas con gotas, frondas de gotas y puntos.
   Sin animales ni mariposas. Formas planas, sin contornos.
   ================================================================ */
(function () {
  var TG = window.TENANGO; if (!TG) return;
  var pluma = TG.pluma, pincel = TG.pincel, rameado = TG.rameado, flor5 = TG.flor5, hoja = TG.hoja, B = TG.B, espiral = TG.espiral;
  function f1(n) { return Math.round(n * 10) / 10; }
  function T(x, y, rot, sc) { return 'transform="translate(' + f1(x) + " " + f1(y) + ")" + (rot ? " rotate(" + f1(rot) + ")" : "") + (sc && sc !== 1 ? " scale(" + sc + ")" : "") + '"'; }
  function pet(r0, r1, w) { // pétalo de punta redonda entre r0 y r1 (hacia arriba)
    var m = (r0 + r1) / 2;
    return "M0 " + f1(-r0) + " C" + f1(w) + " " + f1(-r0 - (r1 - r0) * 0.15) + " " + f1(w * 1.05) + " " + f1(-r1 + w * 0.9) + " 0 " + f1(-r1) + " C" + f1(-w * 1.05) + " " + f1(-r1 + w * 0.9) + " " + f1(-w) + " " + f1(-r0 - (r1 - r0) * 0.15) + " 0 " + f1(-r0) + "Z";
  }
  function picoP(r0, r1, w) { // pétalo en punta
    return "M0 " + f1(-r0) + " C" + f1(w) + " " + f1(-r0 - (r1 - r0) * 0.3) + " " + f1(w * 0.5) + " " + f1(-r1 + (r1 - r0) * 0.2) + " 0 " + f1(-r1) + " C" + f1(-w * 0.5) + " " + f1(-r1 + (r1 - r0) * 0.2) + " " + f1(-w) + " " + f1(-r0 - (r1 - r0) * 0.3) + " 0 " + f1(-r0) + "Z";
  }
  function anillo(n, f, off) { var s = ""; for (var i = 0; i < n; i++) s += f(i * 360 / n + (off || 0), i); return s; }
  // MARGARITA de pétalos finos (flor central de la referencia)
  function margarita(x, y, r, P, o) {
    o = o || {}; var n = o.n || 20, s = "";
    s += anillo(n, function (a) { return '<path d="' + pet(r * 0.3, r, r * 0.085) + '" transform="rotate(' + f1(a) + ')" fill="' + (o.b || P.f1) + '"/>'; });
    s += anillo(n, function (a) { return '<path d="' + pet(r * 0.32, r * 0.62, r * 0.05) + '" transform="rotate(' + f1(a) + ')" fill="' + (o.b2 || P.f2) + '" opacity="' + (o.op2 || 0.55) + '"/>'; });
    s += '<circle r="' + f1(r * 0.34) + '" fill="' + (o.c || P.f3) + '"/>';
    s += anillo(14, function (a) { return '<circle cy="' + f1(-r * 0.245) + '" r="' + f1(r * 0.03 + 0.3) + '" transform="rotate(' + f1(a) + ')" fill="' + (o.d || P.f4) + '"/>'; });
    s += '<circle r="' + f1(r * 0.14) + '" fill="' + (o.d || P.f4) + '"/>';
    return "<g " + T(x, y, o.rot || 0) + ">" + s + "</g>";
  }
  // FLOR ESTRELLA: dos coronas de pétalos en punta y centro de color
  function estrella(x, y, r, P, o) {
    o = o || {}; var n = o.n || 12, s = "";
    s += anillo(n, function (a) { return '<path d="' + picoP(r * 0.25, r, r * 0.2) + '" transform="rotate(' + f1(a) + ')" fill="' + (o.a || P.f2) + '"/>'; });
    s += anillo(n, function (a) { return '<path d="' + picoP(r * 0.25, r * 0.7, r * 0.17) + '" transform="rotate(' + f1(a) + ')" fill="' + (o.b || P.f3) + '"/>'; }, 180 / n);
    s += '<circle r="' + f1(r * 0.3) + '" fill="' + (o.c || P.acento) + '"/><circle r="' + f1(r * 0.12) + '" fill="' + P.fondo + '"/>';
    return "<g " + T(x, y, o.rot || 0) + ">" + s + "</g>";
  }
  // FLOR de cinco pétalos redondos (pequeña)
  function florecita(x, y, r, c, cc, P) {
    var s = anillo(5, function (a) { return '<circle cy="' + f1(-r * 0.55) + '" r="' + f1(r * 0.48) + '" transform="rotate(' + f1(a) + ')" fill="' + c + '"/>'; });
    return "<g " + T(x, y, 0) + ">" + s + '<circle r="' + f1(r * 0.3) + '" fill="' + P.fondo + '"/><circle r="' + f1(r * 0.18) + '" fill="' + cc + '"/></g>';
  }
  // COMA (paisley): gota que termina en un rizo
  function coma(x, y, rot, l, c, dir) { return pluma(x, y, rot, l, l * 0.42, c, (dir || 1) * 0.045 * 40 / l); }
  // PAISLEY: cabeza redonda y cola que se enrosca (forma de la referencia)
  function paisley(x, y, rot, r, c, flip, ojo) {
    var d = "M0 " + f1(r) + " C" + f1(-r * 1.15) + " " + f1(r) + " " + f1(-r * 1.2) + " " + f1(-r * 0.7) + " " + f1(-r * 0.1) + " " + f1(-r * 1.05) +
      " C" + f1(r * 0.9) + " " + f1(-r * 1.35) + " " + f1(r * 1.0) + " " + f1(-r * 2.2) + " " + f1(r * 0.25) + " " + f1(-r * 2.9) +
      " C" + f1(r * 1.6) + " " + f1(-r * 2.5) + " " + f1(r * 1.75) + " " + f1(-r * 0.6) + " " + f1(r * 0.95) + " " + f1(r * 0.35) +
      " C" + f1(r * 0.65) + " " + f1(r * 0.8) + " " + f1(r * 0.35) + " " + f1(r) + " 0 " + f1(r) + "Z";
    var g = '<path d="' + d + '" fill="' + c + '"/>' + (ojo ? '<circle cx="' + f1(r * 0.15) + '" cy="' + f1(-r * 0.05) + '" r="' + f1(r * 0.42) + '" fill="' + ojo + '"/>' : "");
    return "<g " + T(x, y, rot) + (flip ? "" : "") + ">" + (flip ? '<g transform="scale(-1 1)">' + g + "</g>" : g) + "</g>";
  }
  // FRONDA: tallo curvo con gotas a ambos lados que se hacen pequeñas hacia la punta
  function fronda(x, y, rot, len, P, o) {
    o = o || {}; var n = o.n || 7, c = o.c || P.f1, cols = o.cols || [c], curv = o.curv || 0.35, s = "", pts = [], i;
    for (i = 0; i <= 30; i++) { var t = i / 30, a = curv * t * t * 2; pts.push([Math.sin(a) * len * t * 0.5, -len * t]); }
    // tallo
    s += pincel(pts, function (t) { return (o.w || 3.2) * (1 - t * 0.75); }, o.tallo || c);
    for (i = 0; i < n; i++) {
      var t2 = 0.12 + i * (0.82 / n), k = Math.round(t2 * 30), p = pts[k], q = pts[Math.min(30, k + 1)], ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI + 90;
      var L = (o.L || 18) * (1 - t2 * 0.55);
      s += pluma(p[0], p[1], ang - 52, L, L * 0.48, cols[i % cols.length], 0.02);
      s += pluma(p[0], p[1], ang + 52, L, L * 0.48, cols[(i + 1) % cols.length], -0.02);
    }
    var e = pts[30]; s += pluma(e[0], e[1], o.punta || 0, (o.L || 18) * 0.6, (o.L || 18) * 0.3, cols[0], 0);
    return "<g " + T(x, y, rot) + ">" + s + "</g>";
  }
  // FLOR TALAVERA: pétalos redondos alrededor de un disco con dientes en negativo
  function florT(x, y, r, P, o) {
    o = o || {}; var n = o.n || 8, s = "";
    s += anillo(n, function (a) { return '<circle cy="' + f1(-r * 0.68) + '" r="' + f1(r * 0.32) + '" transform="rotate(' + f1(a) + ')" fill="' + (o.b || P.f1) + '"/>'; });
    s += '<circle r="' + f1(r * 0.5) + '" fill="' + P.fondo + '"/><circle r="' + f1(r * 0.42) + '" fill="' + (o.c || P.f3) + '"/>';
    s += anillo(n, function (a) { return '<path d="M0 ' + f1(-r * 0.5) + "L" + f1(r * 0.08) + " " + f1(-r * 0.37) + "L" + f1(-r * 0.08) + " " + f1(-r * 0.37) + 'Z" transform="rotate(' + f1(a + 180 / n) + ')" fill="' + P.fondo + '"/>'; });
    if (o.d) s += '<circle r="' + f1(r * 0.16) + '" fill="' + o.d + '"/>';
    return "<g " + T(x, y, o.rot || 0) + ">" + s + "</g>";
  }
  // ABANICO de gotas (como el remate central de las referencias)
  function abanicoG(x, y, rot, r, cols, n, ab, off) {
    n = n || 5; ab = ab || 110; off = off == null ? r * 0.12 : off; var s = "";
    for (var i = 0; i < n; i++) { var a = -ab / 2 + ab * i / (n - 1), m = 1 - Math.pow(Math.abs(a) / (ab / 2), 1.4) * 0.38, rad = a * Math.PI / 180;
      s += pluma(Math.sin(rad) * off, -Math.cos(rad) * off, a, r * m, r * m * 0.36, cols[i % cols.length], -a * 0.00025); }
    return "<g " + T(x, y, rot) + ">" + s + "</g>";
  }
  // RAMA S: tallo ondulado con gotas arriba y abajo (para cenefas y divisores)
  function ramaS(x0, y0, len, amp, P, o) {
    o = o || {}; var pts = [], i, n = 40, s = "";
    for (i = 0; i <= n; i++) { var t = i / n; pts.push([x0 + len * t, y0 + Math.sin(t * Math.PI * (o.ondas || 1.4) + (o.fase || 0)) * amp * (o.atenua ? 1 - t * 0.5 : 1)]); }
    s += pincel(pts, function (t) { return (o.w || 2.6) * (1 - t * 0.7) + 0.5; }, o.c || P.voluta);
    (o.gotas || []).forEach(function (g, j) {
      var k = Math.round(g[0] * n), p = pts[k], q = pts[Math.min(n, k + 1)], ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
      var L = g[2] || 14, lean = o.lean == null ? 42 : o.lean; s += pluma(p[0], p[1], g[1] > 0 ? ang + 180 - lean : ang + lean, L, L * 0.44, (o.cols || [P.f1])[j % (o.cols || [P.f1]).length], (g[1] > 0 ? 1 : -1) * 0.02);
    });
    var e = pts[n]; if (o.remate) s += '<circle cx="' + f1(e[0]) + '" cy="' + f1(e[1]) + '" r="' + f1((o.w || 2.6) * 0.6) + '" fill="' + (o.c || P.voluta) + '"/>';
    return s;
  }
  function punto(x, y, r, c) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + c + '"/>'; }
  function puntos(lista, c) { return lista.map(function (p) { return punto(p[0], p[1], p[2] || 2, p[3] || c); }).join(""); }


  /* ---------- COMPOSICIONES ---------- */
  // mitad izquierda de la cenefa de portada (400×180; se refleja)
  function mitadT(P) {
    var s = "";
    s += B('<g class="mece">' + fronda(150, 152, -66, 124, P, { c: P.f1, cols: [P.f1, P.f4], n: 7, L: 20, curv: -0.5 }) + "</g>", 0.25);
    s += B('<g class="mece">' + rameado(156, 100, 180, 0.95, P, { flip: true, len: 170, w0: 6, L: 28, lean: 44, anch: 0.46, c: P.voluta, cols: [P.acento, P.f2, P.f1], pl: [0.08, 0.16, 0.24, 0.32, 0.41, 0.5, 0.59, 0.68] }) + "</g>", 0.1);
    s += B('<g class="mece">' + rameado(0, 48, 14, 0.62, P, { len: 130, w0: 5, L: 26, lean: 40, c: P.voluta2, cols: [P.f3, P.acento], pl: [0.1, 0.25, 0.4, 0.55] }) + "</g>", 0.3);
    s += B(estrella(128, 38, 22, P, { a: P.f2, b: P.f3, c: P.acento }), 0.2);
    s += B(estrella(22, 118, 16, P, { a: P.acento, b: P.voluta2, c: P.f3 }), 0.35);
    s += B(margarita(78, 64, 14, P, { n: 14, b: P.f4, b2: P.f3, c: P.f3, d: P.voluta }), 0.3);
    s += B(florecita(154, 8, 9, P.f1, P.f3, P) + florecita(100, 92, 7, P.f4, P.f3, P) + florecita(56, 14, 7, P.acento, P.f3, P) + florecita(62, 166, 7, P.f3, P.f1, P), 0.4);
    s += B(paisley(124, 140, -70, 7, P.acento, 0), 0.3) + B(florT(157, 100, 10, P, { b: P.f1, c: P.f3 }), 0.25);
    s += B(hoja(108, 22, -60, 16, P) + hoja(40, 92, 200, 14, P, 1) + hoja(182, 150, 160, 15, P), 0.45);
    s += B(puntos([[104, 8, 2.2, P.acento], [188, 128, 2.2, P.f3], [86, 40, 2, P.f1], [36, 150, 2.2, P.f1], [124, 74, 1.8, P.f1], [8, 18, 2.4, P.f1], [146, 128, 2, P.f3], [96, 112, 1.8, P.acento], [30, 70, 2, P.f3], [118, 164, 2, P.acento], [186, 172, 1.8, P.f1], [142, 62, 1.6, P.acento]]), 0.5);
    return s;
  }
  // CENEFA de portada · TALAVERA.marcoT(paleta, "arriba"|"abajo")  (viewBox 0 0 400 180)
  function marcoT(P, pos) {
    var esp = function (g) { return g + '<g transform="translate(400 0) scale(-1 1)">' + g + "</g>"; };
    if (pos === "abajo") {
      return esp('<g transform="translate(0 180) scale(1 -1)">' + mitadT(P) + "</g>") +
        B(hoja(200, 150, -62, 30, P) + hoja(200, 150, 62, 30, P, 1) + hoja(200, 150, -100, 22, P, 1) + hoja(200, 150, 100, 22, P), 0.15) + B(margarita(200, 150, 32, P, { n: 20 }), 0) + B(florT(200, 80, 9, P, { b: P.acento, c: P.f3 }), 0.4);
    }
    return esp(mitadT(P)) + B(hoja(200, 84, -158, 24, P) + hoja(200, 84, 158, 24, P, 1), 0.2) + B(margarita(200, 34, 44, P, { n: 22 }), 0) + B(florT(200, 100, 9, P, { b: P.acento, c: P.f3 }), 0.4);
  }
  // CENEFA para fotos (viewBox -30 0 260 84): flor central, brazos ondulados con gotas y abanicos
  function cenefaFoto(P) {
    var arm = function () { var g = []; for (var i = 0; i < 8; i++) g.push([0.1 + i * 0.105, i % 2 ? 1 : -1, 18 - i * 1.2]); return ramaS(0, 0, 112, 8, P, { ondas: 1.2, fase: 0, gotas: g, cols: [P.f1, P.f2, P.f4], w: 3.4, lean: 58, c: P.voluta, remate: 1 }); };
    var s = B('<g class="mece"><g transform="translate(76 42) scale(-1 1)">' + arm() + '</g></g><g class="mece"><g transform="translate(124 42)">' + arm() + "</g></g>", 0.15);
    s += B(abanicoG(-12, 70, 0, 26, [P.acento, P.voluta2, P.acento], 5, 130) + abanicoG(212, 70, 0, 26, [P.acento, P.voluta2, P.acento], 5, 130), 0.3);
    s += B(puntos([[84, 17, 2.2, P.f3], [91, 10, 2.2, P.f3], [109, 10, 2.2, P.f3], [116, 17, 2.2, P.f3], [100, 6, 2.6, P.acento]]), 0.35);
    s += B(florT(100, 44, 24, P, { n: 8, b: P.f1, c: P.f3, d: P.f4 }), 0);
    s += B(florecita(40, 20, 6, P.acento, P.f3, P) + florecita(160, 20, 6, P.acento, P.f3, P) + florecita(46, 70, 5, P.f3, P.f1, P) + florecita(154, 70, 5, P.f3, P.f1, P), 0.4);
    return s;
  }
  // DIVISOR de sección (viewBox 0 0 240 44): abanico central y tallos con gotas
  function divisorT(P) {
    var g = []; for (var i = 0; i < 9; i++) g.push([0.08 + i * 0.1, i % 2 ? 1 : -1, 17 - i * 1.1]);
    var half = ramaS(0, 0, 110, 3.5, P, { ondas: 1, fase: Math.PI, gotas: g, cols: [P.f1, P.f2, P.acento], w: 2.4, lean: 64, remate: 1 });
    return '<g class="dv-l">' + '<g transform="translate(111 26) scale(-1 1)">' + half + "</g></g>" + '<g class="dv-r"><g transform="translate(129 26)">' + half + "</g></g>" + '<g class="dv">' + abanicoG(120, 28, 0, 24, [P.f1, P.f2, P.f1], 5, 124, 3) + punto(120, 33, 2.8, P.f3) + "</g>";
  }

  window.TALAVERA = { marcoT: marcoT, cenefaFoto: cenefaFoto, divisorT: divisorT, margarita: margarita, estrella: estrella, florecita: florecita, coma: coma, florT: florT, abanicoG: abanicoG, ramaS: ramaS, fronda: fronda, paisley: paisley, punto: punto, puntos: puntos, T: T, f1: f1, pet: pet, picoP: picoP, anillo: anillo };
})();
(function () {
  var TA = window.TALAVERA; if (!TA) return;
  var pincel = window.TENANGO.pincel;
  function f1(n) { return Math.round(n * 10) / 10; }
  var CX = 110, CY = 110;
  function pol(R, a) { var r = a * Math.PI / 180; return [CX + Math.sin(r) * R, CY - Math.cos(r) * R]; }
  // hoja de laurel (almendra) con base en (0,0) hacia arriba
  function hojaL(x, y, rot, l, c) { var w = l * 0.36; return '<path transform="translate(' + f1(x) + " " + f1(y) + ") rotate(" + f1(rot) + ')" d="M0 0C' + f1(w) + " " + f1(-l * 0.25) + " " + f1(w * 0.9) + " " + f1(-l * 0.75) + " 0 " + f1(-l) + "C" + f1(-w * 0.9) + " " + f1(-l * 0.75) + " " + f1(-w) + " " + f1(-l * 0.25) + ' 0 0Z" fill="' + c + '"/>'; }
  function rosa(x, y, r, c, bg, rot) {
    var s = '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + c + '"/>';
    var arc = function (rr, a0, a1, w) { var p0 = [x + Math.cos(a0) * rr, y + Math.sin(a0) * rr], p1 = [x + Math.cos(a1) * rr, y + Math.sin(a1) * rr]; return '<path d="M' + f1(p0[0]) + " " + f1(p0[1]) + " A" + f1(rr) + " " + f1(rr) + " 0 " + (a1 - a0 > Math.PI ? 1 : 0) + " 1 " + f1(p1[0]) + " " + f1(p1[1]) + '" fill="none" stroke="' + bg + '" stroke-width="' + f1(w) + '" stroke-linecap="round"/>'; };
    var q = (rot || 0) * Math.PI / 180;
    s += arc(r * 0.72, q + 0.3, q + 2.6, r * 0.13) + arc(r * 0.72, q + 3.3, q + 5.6, r * 0.13) + arc(r * 0.44, q + 1.6, q + 4.4, r * 0.12) + arc(r * 0.44, q + 4.9, q + 7.0, r * 0.12) + arc(r * 0.18, q, q + 3.6, r * 0.11);
    return s;
  }
  // rama que recorre el círculo de radio R entre los ángulos a0 y a1 (grados desde arriba, sentido horario)
  function rama(R, a0, a1, c, bg, o) {
    var pts = [], n = 60, i, dir = a1 > a0 ? 1 : -1, s = "";
    for (i = 0; i <= n; i++) pts.push(pol(R, a0 + (a1 - a0) * i / n));
    s += pincel(pts, function (t) { return 1.9 - t * 1.1; }, c);
    for (i = 1; i < n; i += 3) {
      var t = i / n, a = a0 + (a1 - a0) * t, p = pts[i], tan = a + 90 * dir; // tangente en grados (0 = arriba)
      if (t < 0.08) continue;
      if (o.fern && t < o.fern) { // tramo de helecho: folíolos finos a ambos lados
        for (var k = 0; k < 2; k++) { var q = pts[i + k * 2]; if (!q) continue; s += hojaL(q[0], q[1], tan - 70, 10 - t * 8, c) + hojaL(q[0], q[1], tan + 70, 10 - t * 8, c); }
        continue;
      }
      var L = 13 - t * 4;
      s += hojaL(p[0], p[1], tan - 48 * dir, L, c) + hojaL(p[0], p[1], tan + 48 * dir + (dir > 0 ? 0 : 0), L * 0.9, c);
    }
    var e = pts[n]; s += hojaL(e[0], e[1], a1 + 90 * dir, 9, c);
    (o.rosas || []).forEach(function (ra, j) { var p = pol(R + (ra[1] || 0), ra[0]); s += hojaL(p[0], p[1], ra[0] + 140, (ra[2] || 6) * 1.6, c) + hojaL(p[0], p[1], ra[0] + 220, (ra[2] || 6) * 1.6, c) + rosa(p[0], p[1], ra[2] || 6, c, bg, j * 70); });
    return s;
  }
  // SELLO DE CERA · TALAVERA.selloCera({ cera, cera2, brillo, tinta, logo })
  function selloCera(o) {
    var d = "", n = 120;
    for (var i = 0; i <= n; i++) { var th = i / n * Math.PI * 2, r = 99 + 3.4 * Math.sin(5 * th + 0.4) + 2.2 * Math.sin(7 * th + 1.7) + 1.6 * Math.sin(3 * th + 2.6); d += (i ? "L" : "M") + f1(CX + Math.cos(th) * r) + " " + f1(CY + Math.sin(th) * r); }
    var id = "cg" + Math.floor(Math.random() * 1e6);
    var s = '<defs><radialGradient id="' + id + '" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="' + o.cera2 + '"/><stop offset="1" stop-color="' + o.cera + '"/></radialGradient></defs>';
    s += '<path d="' + d + 'Z" fill="url(#' + id + ')"/>';
    // brillos de la cera
    var arco = function (R, a0, a1, w, op) { var p0 = pol(R, a0), p1 = pol(R, a1); return '<path d="M' + f1(p0[0]) + " " + f1(p0[1]) + " A" + R + " " + R + " 0 0 1 " + f1(p1[0]) + " " + f1(p1[1]) + '" fill="none" stroke="' + o.brillo + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + op + '"/>'; };
    s += arco(92, 290, 345, 2.2, 0.55) + arco(92, 110, 150, 1.8, 0.4) + arco(88, 300, 320, 1.2, 0.35);
    // borde hundido y anillo
    s += '<circle cx="110" cy="110" r="81" fill="none" stroke="' + o.cera + '" stroke-width="5" opacity=".55"/>';
    s += '<circle cx="110" cy="110" r="77" fill="none" stroke="' + o.tinta + '" stroke-width="1.6"/>';
    // corona: dos ramas que se cruzan abajo
    var g = rama(57, 170, 332, o.tinta, o.cera, { fern: 0.3, rosas: [[258, 0, 8], [300, 0, 6.5]] });
    g += rama(57, 190, 28, o.tinta, o.cera, { rosas: [[150, 0, 8.5], [104, 0, 7], [62, 0, 6]] });
    s += '<g class="b" style="--d:.1s">' + g + "</g>";
    s += '<g class="b" style="--d:.3s">' + (o.logo || "") + "</g>";
    return s;
  }
  TA.selloCera = selloCera;
})();
(function () {
  var TA = window.TALAVERA; if (!TA) return;
  function f1(n) { return Math.round(n * 10) / 10; }
  // SELLO DE LACRE liso (según la referencia): borde irregular con relieve, centro prensado y el logo grabado
  // TALAVERA.selloLacre({ c: tono medio, cl: tono claro, cd: tono oscuro, logo: function(color) -> svg del logo centrado en 110,110 })
  function selloLacre(o) {
    var id = "lc" + Math.floor(Math.random() * 1e6), d = "", n = 140, i;
    for (i = 0; i <= n; i++) { var th = i / n * Math.PI * 2, r = 100 + 3.2 * Math.sin(4 * th + 0.5) + 2.4 * Math.sin(7 * th + 2.1) + 1.4 * Math.sin(11 * th + 0.7); d += (i ? "L" : "M") + f1(110 + Math.cos(th) * r) + " " + f1(111 + Math.sin(th) * r * 0.97); }
    var s = "<defs>" +
      '<radialGradient id="' + id + 'g" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="' + o.cl + '"/><stop offset=".55" stop-color="' + o.c + '"/><stop offset="1" stop-color="' + o.cd + '"/></radialGradient>' +
      '<radialGradient id="' + id + 'd" cx="50%" cy="50%" r="50%"><stop offset=".86" stop-color="' + o.c + '"/><stop offset="1" stop-color="' + o.cd + '"/></radialGradient>' +
      '<filter id="' + id + 'b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"/></filter>' +
      '<filter id="' + id + 'b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.2"/></filter>' +
      '<clipPath id="' + id + 'c"><circle cx="112" cy="113" r="71"/></clipPath>' + '<clipPath id="' + id + 'k"><path d="' + d + 'Z"/></clipPath>' +
      "</defs>";
    // cera con volumen
    s += '<path d="' + d + 'Z" fill="url(#' + id + 'g)"/>';
    // brillo del borde (arriba a la izquierda) y sombra del borde (abajo a la derecha)
    s += '<g clip-path="url(#' + id + 'k)">';
    s += '<path d="M40 92 C48 56 80 30 122 26 C150 24 172 36 184 50" fill="none" stroke="' + o.brillo + '" stroke-width="7" stroke-linecap="round" opacity=".55" filter="url(#' + id + 'b)"/>';
    s += '<path d="M44 84 C54 58 76 40 104 33" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".45" filter="url(#' + id + 'b2)"/>';
    s += '<path d="M196 126 C192 168 160 198 116 204 C88 206 64 196 50 182" fill="none" stroke="' + o.cd + '" stroke-width="7" stroke-linecap="round" opacity=".55" filter="url(#' + id + 'b)"/></g>';
    // centro prensado: disco plano con sombra interior arriba-izquierda y luz abajo-derecha
    s += '<circle cx="112" cy="113" r="71" fill="url(#' + id + 'd)"/>';
    s += '<g clip-path="url(#' + id + 'c)"><circle cx="112" cy="113" r="71" fill="none" stroke="' + o.cd + '" stroke-width="10" opacity=".7" filter="url(#' + id + 'b)" transform="translate(4 5)"/>' +
      '<circle cx="112" cy="113" r="71" fill="none" stroke="' + o.brillo + '" stroke-width="5" opacity=".35" filter="url(#' + id + 'b)" transform="translate(-4 -4)"/></g>';
    s += '<circle cx="112" cy="113" r="71.5" fill="none" stroke="' + o.brillo + '" stroke-width="1.2" opacity=".5"/>';
    // logo grabado: luz desplazada + tono oscuro
    if (o.logo) s += '<g class="b" style="--d:.3s"><g opacity=".55" transform="translate(.9 1)">' + o.logo(o.brillo) + "</g>" + o.logo(o.tinta || o.cd) + "</g>";
    return s;
  }
  TA.selloLacre = selloLacre;
})();
