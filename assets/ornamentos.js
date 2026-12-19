/* Ornamentos estilo bordado tenango · Karen & Javier (dibujo original, vectorial).
   TENANGO.marco(ancho, alto, paleta, "arriba"|"abajo")  → grupo SVG
   paleta: { p1, p2, p3, p4, acento, hoja, ave, ala, fondo } */
(function () {
  "use strict";
  var GOTA = "M0 0 C6 -6 7 -17 0 -26 C-7 -17 -6 -6 0 0Z";
  function rep(n, f) { var s = ""; for (var i = 0; i < n; i++) s += f(i); return s; }
  function g(x, y, rot, sc, inner) { return '<g transform="translate(' + x + " " + y + ")" + (rot ? " rotate(" + rot + ")" : "") + (sc !== 1 ? " scale(" + sc + ")" : "") + '">' + inner + "</g>"; }
  function gota(x, y, rot, sc, c) { return '<path d="' + GOTA + '" fill="' + c + '" transform="translate(' + x + " " + y + ") rotate(" + rot + ") scale(" + sc + ')"/>'; }
  // flor margarita: pétalos en gota + centro + anillo de puntos
  function flor(x, y, r, c1, c2, fondo, n) {
    n = n || 12; var s = r / 26;
    var p = rep(n, function (i) { return '<path d="' + GOTA + '" transform="rotate(' + (i * 360 / n) + ') translate(0 -' + (r * 0.32) + ") scale(" + s * 0.78 + ')" fill="' + c1 + '"/>'; });
    var d = rep(n, function (i) { var a = (i + 0.5) * 2 * Math.PI / n; return '<circle cx="' + (Math.sin(a) * r * 0.42).toFixed(1) + '" cy="' + (-Math.cos(a) * r * 0.42).toFixed(1) + '" r="' + (r * 0.045).toFixed(2) + '" fill="' + c2 + '"/>'; });
    return g(x, y, 0, 1, p + '<circle r="' + r * 0.3 + '" fill="' + c2 + '"/><circle r="' + r * 0.17 + '" fill="' + fondo + '"/><circle r="' + r * 0.09 + '" fill="' + c1 + '"/>' + d);
  }
  // abanico: flor de medio círculo que se abre hacia arriba
  function abanico(x, y, r, c1, c2, fondo) {
    var s = r / 26, p = "";
    [-75, -50, -25, 0, 25, 50, 75].forEach(function (a, i) { p += '<path d="' + GOTA + '" transform="rotate(' + a + ") translate(0 -" + r * 0.28 + ") scale(" + s * (i % 2 ? 0.7 : 0.95) + ')" fill="' + (i % 2 ? c2 : c1) + '"/>'; });
    var d = rep(9, function (i) { var a = -Math.PI / 2 + (i - 4) * 0.36; return '<circle cx="' + (Math.cos(a) * r * 1.18).toFixed(1) + '" cy="' + (Math.sin(a) * r * 1.18).toFixed(1) + '" r="' + (r * 0.05).toFixed(2) + '" fill="' + c1 + '"/>'; });
    return g(x, y, 0, 1, p + '<path d="M' + (-r * 0.34) + ' 0 A' + r * 0.34 + " " + r * 0.34 + " 0 0 1 " + r * 0.34 + ' 0Z" fill="' + c2 + '"/><circle r="' + r * 0.12 + '" fill="' + fondo + '"/>' + d);
  }
  // ave mirando a la derecha
  function ave(x, y, sc, c, ala, fondo, flip) {
    var b = '<path d="M-16 4 C-16 -9 0 -16 12 -12 C19 -10 22 -3 18 2 C10 11 -8 13 -16 4Z" fill="' + c + '"/>' +
      '<circle cx="15" cy="-10" r="6.5" fill="' + c + '"/><path d="M21 -11 L29 -8.5 L21 -6Z" fill="' + c + '"/><circle cx="16.5" cy="-11" r="1.5" fill="' + fondo + '"/>' +
      gota(-14, 4, -100, 0.55, c) + gota(-14, 5, -128, 0.45, c) + gota(-14, 3, -74, 0.45, c) +
      gota(-2, -2, -62, 0.5, ala) + gota(-6, 0, -80, 0.36, ala) + '<path d="M-2 12 L-4 18 M3 11 L3 18" stroke="' + c + '" stroke-width="1.6" stroke-linecap="round"/>';
    return '<g transform="translate(' + x + " " + y + ") scale(" + (flip ? -sc : sc) + " " + sc + ')">' + b + "</g>";
  }
  // vid con hojas en gota que termina en espiral
  function vid(c, h) {
    var s = '<path d="M0 0 C26 -14 52 6 80 -4 C102 -12 116 -34 104 -48 C96 -57 82 -50 88 -41" fill="none" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round"/>';
    [[16, -6, -60], [30, -4, 120], [46, -1, -50], [60, -1, 130], [76, -4, -40], [92, -14, 150], [102, -26, 20]].forEach(function (v, i) { s += gota(v[0], v[1], v[2], i % 2 ? 0.5 : 0.62, h); });
    return s;
  }
  function puntos(x, y, c, n) { return rep(n, function (i) { return '<circle cx="' + (x + i * 7) + '" cy="' + y + '" r="1.8" fill="' + c + '"/>'; }); }

  // ramita: tallo corto con cinco gotas en abanico
  function rama(x, y, rot, sc, c) {
    var s = '<path d="M0 0 V-14" stroke="' + c + '" stroke-width="2" stroke-linecap="round"/>';
    [-56, -28, 0, 28, 56].forEach(function (a, i) { s += gota(0, -12, a, i === 2 ? 0.72 : 0.56, c); });
    return g(x, y, rot, sc, s);
  }
  function ramaBaja(x1, x2, y, c, h) {
    var s = '<path d="M' + x1 + " " + y + " Q" + ((x1 + x2) / 2) + " " + (y + 8) + " " + x2 + " " + y + '" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round"/>';
    for (var i = 1; i < 5; i++) { var x = x1 + (x2 - x1) * i / 5; s += gota(x, y + 3, i % 2 ? 150 : 210, 0.42, h); }
    return s;
  }
  // media composición (lado izquierdo); se refleja para el derecho
  function mitad(W, H, P, abajo) {
    var Y = function (y) { return abajo ? H - y : y; }, R = function (r) { return abajo ? 180 - r : r; }, fy = abajo ? -1 : 1, cx = W / 2;
    var s = "";
    s += '<g transform="translate(' + (cx - 34) + " " + Y(34) + ") scale(-1 " + fy + ')">' + vid(P.hoja, P.hoja) + "</g>";
    s += flor(0, Y(0), 34, P.p1, P.p2, P.fondo, 12);
    s += flor(cx * 0.42, Y(26), 22, P.p3, P.p2, P.fondo, 10);
    s += rama(cx * 0.07, Y(abajo ? 52 : 74), -18, 1.05, P.hoja) + flor(cx * 0.2, Y(70), 12, P.acento, P.p1, P.fondo, 8);
    s += rama(cx * 0.8, Y(abajo ? 52 : 70), 22, 0.9, P.hoja);
    s += ramaBaja(cx * 0.22, cx * 0.72, abajo ? H - 112 : 106, P.hoja, P.hoja);
    s += ave(cx * 0.47, Y(abajo ? 120 : 84), 1.05, P.ave, P.ala, P.fondo, false);
    s += flor(cx * 0.86, Y(104), 11, P.p4, P.p2, P.fondo, 8) + flor(cx * 0.12, Y(112), 10, P.p3, P.p2, P.fondo, 8);
    s += flor(cx * 0.97, Y(126), 7, P.p1, P.p2, P.fondo, 8);
    s += puntos(cx * 0.58, Y(12), P.p1, 4) + puntos(cx * 0.02, Y(136), P.p2, 3);
    return s;
  }
  function marco(W, H, P, pos) {
    var abajo = pos === "abajo", cx = W / 2, centro;
    centro = abajo ? abanico(cx, H, 54, P.p1, P.p2, P.fondo) : flor(cx, 0, 52, P.p1, P.p2, P.fondo, 16);
    var izq = mitad(W, H, P, abajo);
    return "<g>" + izq + '<g transform="translate(' + W + ' 0) scale(-1 1)">' + izq + "</g>" + centro +
      flor(cx, abajo ? H - 86 : 86, 9, P.p3, P.p2, P.fondo, 8) + "</g>";
  }
  var PALETAS = {
    tarde: { p1: "#C8336E", p2: "#E2A42B", p3: "#F09367", p4: "#CE5A43", acento: "#2FA7A0", hoja: "#6E7A3A", ave: "#6A1F3A", ala: "#2FA7A0", fondo: "#FBF6EE" },
    manana: { p1: "#B8925A", p2: "#B8925A", p3: "#B8925A", p4: "#B8925A", acento: "#B8925A", hoja: "#B8925A", ave: "#B8925A", ala: "#FBF6EE", fondo: "#FBF6EE" }
  };

  /* =================================================================
     SISTEMA ORNAMENTAL v3 · "pintado a mano"
     Siguiendo las referencias (bordado tenango / cerámica a una tinta):
     - formas planas, SIN contornos: el color se aplica en superficies;
     - los detalles internos son cortes en negativo (color del fondo) o
       un segundo tono, como la pincelada de la cerámica;
     - elementos base: pluma (gota curva), voluta con espiral, flor de
       pétalos redondos, abanico, hojas, puntos;
     - composición simétrica, pesos en las esquinas y centro libre.
     Todo es dibujo original en SVG.
     ================================================================= */
  function f1(n) { return Math.round(n * 10) / 10; }
  function B(inner, d, cls) { return '<g class="b' + (cls ? " " + cls : "") + '" style="--d:' + (d || 0).toFixed(2) + 's">' + inner + "</g>"; }
  function T(x, y, rot, sc) { return 'transform="translate(' + f1(x) + " " + f1(y) + ")" + (rot ? " rotate(" + f1(rot) + ")" : "") + (sc && sc !== 1 ? " scale(" + sc + ")" : "") + '"'; }

  // --- motor de pincel: convierte una línea central en una superficie de ancho variable ---
  function cub(q, t) { var u = 1 - t; return [u * u * u * q[0] + 3 * u * u * t * q[2] + 3 * u * t * t * q[4] + t * t * t * q[6], u * u * u * q[1] + 3 * u * u * t * q[3] + 3 * u * t * t * q[5] + t * t * t * q[7]]; }
  function muestras(segs, n) { var p = []; segs.forEach(function (q, k) { for (var i = k ? 1 : 0; i <= n; i++) p.push(cub(q, i / n)); }); return p; }
  function espiral(cx, cy, r0, a0, vueltas, dir, n) { var p = []; for (var i = 0; i <= n; i++) { var t = i / n, a = a0 + dir * t * vueltas * 2 * Math.PI, r = r0 * (1 - 0.72 * t); p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; }
  function pincel(pts, wf, color, op) {
    var L = [], R = [], n = pts.length;
    for (var i = 0; i < n; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
      var w = wf(i / (n - 1), dx / d, dy / d) / 2, nx = -dy / d * w, ny = dx / d * w;
      L.push([pts[i][0] + nx, pts[i][1] + ny]); R.push([pts[i][0] - nx, pts[i][1] - ny]);
    }
    var s = "M" + L.map(function (p) { return f1(p[0]) + " " + f1(p[1]); }).join("L");
    s += "L" + R.reverse().map(function (p) { return f1(p[0]) + " " + f1(p[1]); }).join("L") + "Z";
    return '<path d="' + s + '" fill="' + color + '"' + (op ? ' opacity="' + op + '"' : "") + "/>";
  }
  // perfiles de ancho
  function gotaW(w) { return function (t) { return w * Math.pow(Math.sin(Math.min(1, t * 1.25 + 0.06) * Math.PI / 1.0001 * 0.5 + (t > 0.8 ? 0 : 0)), 0.6) * Math.pow(1 - t, 0.55) * 1.6 + 0.3; }; }
  function afinaW(w0, w1) { return function (t) { return Math.max(0.4, w0 + (w1 - w0) * t) * Math.min(1, t * 8 + 0.25); }; }

  // PLUMA: gota de punta redonda que se curva (el elemento firma de las referencias)
  function gotaLinea(l, curv) { var n = 22, p = [[0, 0]], th = 0, x = 0, y = 0, ds = l / n; for (var i = 1; i <= n; i++) { th += curv * ds * (i / n); x += Math.sin(th) * ds; y -= Math.cos(th) * ds; p.push([x, y]); } return p; }
  function anchoGota(w) { return function (t) { var m = 0.66; return 0.3 + (t < m ? w * Math.pow(t / m, 0.85) : w * Math.sqrt(Math.max(0, 1 - Math.pow((t - m) / (1 - m), 2)))); }; }
  function pluma(x, y, rot, l, w, c, curv) { return "<g " + T(x, y, rot) + ">" + pincel(gotaLinea(l, curv || 0), anchoGota(w), c) + "</g>"; }
  // RIZO: línea central con curvatura creciente (termina en espiral)
  function rizo(len, k0, k1, n) { var p = [[0, 0]], a = [0], th = 0, x = 0, y = 0, ds = len / n; for (var i = 1; i <= n; i++) { var s = i / n; th -= (k0 + k1 * Math.pow(s, 2.2)) * ds; x += Math.cos(th) * ds; y += Math.sin(th) * ds; p.push([x, y]); a.push(th); } return { p: p, a: a }; }
  // RAMEADO: voluta con plumas graduadas en el lado exterior (avanza hacia +x y se enrolla hacia arriba)
  function rameado(x, y, rot, sc, P, o) {
    o = o || {}; var len = o.len || 150, w0 = o.w0 || 7, R = rizo(len, o.k0 || 0.002, o.k1 || 0.09 * 150 / len, 60), c = o.c || P.voluta, s = "";
    s += pincel(R.p, function (t) { return w0 * Math.pow(1 - t, 0.9) * 0.85 + 1.5; }, c);
    var e = R.p[R.p.length - 1]; s += '<circle cx="' + f1(e[0]) + '" cy="' + f1(e[1]) + '" r="' + f1(w0 * 0.42) + '" fill="' + c + '"/>';
    var cols = o.cols || [P.f2, P.f1];
    (o.pl || [0.06, 0.18, 0.3, 0.42, 0.54, 0.66]).forEach(function (t, i) {
      var k = Math.round(t * 60), pt = R.p[k], th = R.a[k], w = (w0 * Math.pow(1 - t, 0.9) * 0.85 + 1.5) / 2;
      var nx = -Math.sin(th), ny = Math.cos(th), L = (o.L || 34) * (1 - t * (o.baja || 0.6));
      s += pluma(pt[0] + nx * w * 0.5, pt[1] + ny * w * 0.5, Math.atan2(ny, nx) * 180 / Math.PI + 90 + (o.lean || 40), L, L * (o.anch || 0.5), cols[i % cols.length], -(o.cv || 0.04));
    });
    (o.dentro || []).forEach(function (t, i) { var k = Math.round(t * 60), pt = R.p[k], th = R.a[k]; s += hoja(pt[0], pt[1], th * 180 / Math.PI + 90 - 140, (o.L || 34) * 0.45, P, i % 2); });
    return "<g " + T(x, y, rot) + (o.flip ? ' ' : "") + ">" + (o.flip ? '<g transform="scale(' + (sc || 1) + " " + -(sc || 1) + ')">' : '<g transform="scale(' + (sc || 1) + ')">') + s + "</g></g>";
  }
  // HOJA plana con nervadura en negativo
  function hoja(x, y, rot, l, P, alt) {
    var c = alt ? P.hoja2 : P.hoja;
    var p = gotaLinea(l, (alt ? 1 : -1) * 0.012), g = pincel(p, function (t) { return 0.3 + l * 0.36 * Math.pow(Math.sin(Math.PI * t), 0.8) * (1.15 - t * 0.5); }, c);
    g += pincel(gotaLinea(l * 0.7, (alt ? 1 : -1) * 0.012).slice(3), function (t) { return 0.2 + l * 0.035 * Math.sin(Math.PI * t); }, P.vena);
    return "<g " + T(x, y, rot) + ">" + g + "</g>";
  }
  // VOLUTA: trazo que se enrolla en espiral, con plumas brotando del lado exterior
  function voluta(x, y, rot, s, P, o) {
    o = o || {}; var c = o.c || P.voluta, dir = o.dir || 1;
    var q = [0, 0, 18, -4, 40, -2, 58, -14];
    var pts = muestras([q], 14), fin = pts[pts.length - 1];
    var esp = espiral(fin[0] - 9 * 0, fin[1] + 9, 9, -Math.PI / 2, 0.85, dir, 16);
    // unir: desplazamos el centro de la espiral para que empiece donde termina la curva
    var off = [fin[0] - esp[0][0], fin[1] - esp[0][1]]; esp = esp.map(function (p) { return [p[0] + off[0], p[1] + off[1]]; });
    var linea = pts.concat(esp.slice(1)), g = pincel(linea, function (t) { return 5.2 * (1 - t) + 1.1; }, c);
    (o.plumas || [[0.22, 13, -20], [0.42, 16, -10], [0.62, 15, 6]]).forEach(function (h, i) {
      var p = cub(q, h[0]), p2 = cub(q, Math.min(1, h[0] + 0.02)), a = Math.atan2(p2[1] - p[1], p2[0] - p[0]) * 180 / Math.PI;
      g += pluma(p[0], p[1], a - 90 + h[2] * dir * 0 + h[2], h[1], h[1] * 0.42, i % 2 ? (o.c2 || P.f1) : (o.c3 || P.f2), 0.35);
    });
    return "<g " + T(x, y, rot, s) + (dir < 0 ? "" : "") + ">" + g + "</g>";
  }
  // FLOR de pétalos redondos en anillos (margarita de talavera)
  function florP(x, y, r, P, v) {
    v = v || {}; var n = v.n || 10, st = 360 / n, s = "", i;
    var pet = function (l, w) { return "M0 0 C" + f1(w * 0.9) + " " + f1(-l * 0.1) + " " + f1(w * 1.15) + " " + f1(-l * 0.9) + " 0 " + f1(-l) + " C" + f1(-w * 1.15) + " " + f1(-l * 0.9) + " " + f1(-w * 0.9) + " " + f1(-l * 0.1) + " 0 0Z"; };
    for (i = 0; i < n; i++) s += '<path d="' + pet(r, r * 0.3) + '" transform="rotate(' + f1(i * st) + ')" fill="' + (v.b || P.f1) + '"/>';
    for (i = 0; i < n; i++) s += '<path d="' + pet(r * 0.62, r * 0.13) + '" transform="rotate(' + f1(i * st) + ') translate(0 ' + f1(-r * 0.3) + ')" fill="' + (v.a || P.brillo) + '" opacity="' + (v.op || 0.42) + '"/>';
    s += '<circle r="' + f1(r * 0.27) + '" fill="' + (v.c || P.f3) + '"/><circle r="' + f1(r * 0.15) + '" fill="' + (v.d || P.centro) + '"/>';
    for (i = 0; i < 10; i++) { var an = i * Math.PI / 5; s += '<circle cx="' + f1(Math.sin(an) * r * 0.21) + '" cy="' + f1(-Math.cos(an) * r * 0.21) + '" r="' + f1(r * 0.022 + 0.25) + '" fill="' + P.fondo + '"/>'; }
    return "<g " + T(x, y, v.rot || 0) + ">" + s + "</g>";
  }
  // FLOR pequeña de cinco pétalos
  function flor5(x, y, r, P, c, cc) {
    var s = "";
    for (var i = 0; i < 5; i++) s += '<path d="M0 0 C' + f1(r * 0.55) + " " + f1(-r * 0.15) + " " + f1(r * 0.7) + " " + f1(-r * 0.95) + " 0 " + f1(-r) + " C" + f1(-r * 0.7) + " " + f1(-r * 0.95) + " " + f1(-r * 0.55) + " " + f1(-r * 0.15) + ' 0 0Z" transform="rotate(' + i * 72 + ')" fill="' + (c || P.f3) + '"/>';
    return "<g " + T(x, y, 0) + ">" + s + '<circle r="' + f1(r * 0.3) + '" fill="' + P.fondo + '"/><circle r="' + f1(r * 0.18) + '" fill="' + (cc || P.centro) + '"/></g>';
  }
  // ABANICO: flor de gotas redondas que se abre (la "campana" de las referencias)
  function abanico2(x, y, rot, r, P, o) {
    o = o || {}; var s = "", angs = [-64, -40, -18, 0, 18, 40, 64].reverse();
    angs.forEach(function (a, i) { var l = r * [0.74, 0.86, 0.96, 1.05, 0.96, 0.86, 0.74][i]; s += pluma(0, 0, a * 1.12, l, l * 0.36, i % 2 ? (o.c2 || P.f2) : (o.c || P.f1), a * 0.0009 * 0); });
    s += '<path d="M' + f1(-r * 0.32) + ' 1 A' + f1(r * 0.32) + " " + f1(r * 0.32) + " 0 0 1 " + f1(r * 0.32) + ' 1Z" fill="' + (o.base || P.f3) + '"/><circle cy="-1" r="' + f1(r * 0.1) + '" fill="' + P.fondo + '"/>';
    return "<g " + T(x, y, rot) + ">" + s + "</g>";
  }
  function capullo(x, y, rot, s, P, c) {
    return "<g " + T(x, y, rot, s) + ">" + pluma(0, 0, 0, 26, 13, c || P.f1, 0) + pluma(0, -2, -32, 14, 6, P.hoja, -0.2) + pluma(0, -2, 32, 14, 6, P.hoja2, 0.2) + "</g>";
  }
  function zarcillo(x, y, rot, s, P) { return "<g " + T(x, y, rot, s) + ">" + pincel(espiral(0, 0, 9, 0, 1.1, 1, 18).reverse(), function (t) { return 0.6 + 1.6 * t; }, P.tallo) + "</g>"; }
  function bayas(x, y, P, c) { return "<g " + T(x, y, 0) + ">" + [[0, 0, 2.4], [6, -3, 2], [11, -4, 1.6], [16, -3, 1.2]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + (c || P.f4) + '"/>'; }).join("") + "</g>"; }
  function bez(q, t) { return cub(q, t); }
  // rama curva con hojas (tallo pintado que se afina)
  function ramaC(q, P, hojas, ancho) {
    var s = pincel(muestras([q], 20), function (t) { return (ancho || 1.8) * (1.25 - t * 0.85); }, P.tallo);
    (hojas || []).forEach(function (h, i) { var p = cub(q, h[0]), p2 = cub(q, Math.min(1, h[0] + 0.02)), a = Math.atan2(p2[1] - p[1], p2[0] - p[0]) * 180 / Math.PI + 90; s += hoja(p[0], p[1], a + (h[1] > 0 ? 48 : -48), h[2], P, i % 2); });
    return s;
  }

  // AVE pintada: cuerpo en gota, ala y cola de plumas (sin trazos)
  function ave2(x, y, sc, P) {
    var g = '<path d="M-16 3 C-12 -9 4 -14 14 -9 C20 -5 20 5 12 10 C2 15 -10 12 -16 3Z" fill="' + P.ave + '"/>';
    g += '<circle cx="14" cy="-5" r="6.6" fill="' + P.ave + '"/><path d="M19.5 -7 L27 -4.6 L19.5 -2.6Z" fill="' + P.f3 + '"/><circle cx="15.6" cy="-6.2" r="1.3" fill="' + P.fondo + '"/>';
    g += pluma(-14, 0, -112, 17, 6, P.ave, 0.02) + pluma(-14, 1, -132, 15, 5, P.f1, 0.02) + pluma(-14, 2, -92, 14, 5, P.acento, -0.02);
    g += pluma(-4, -1, -74, 17, 7, P.ala, -0.03) + pluma(-6, 0, -98, 12, 5, P.f2, -0.02);
    return "<g " + T(x, y, 0, sc) + ">" + g + "</g>";
  }

  // ---- COMPOSICIÓN del marco (mitad izquierda en la franja superior 400×180; se refleja) ----
  function mitadP(P, ev) {
    var s = "", ave1 = ev === "tarde";
    // gran voluta que nace bajo la flor central, se abre en arco y se enrolla hacia abajo
    s += B('<g class="mece">' + rameado(176, 44, 180, 0.9, P, { len: 150, w0: 6.5, L: 32, lean: 46, anch: 0.46, cols: [P.f2, P.f1, P.f4], pl: [0.04, 0.13, 0.22, 0.31, 0.4, 0.49, 0.58, 0.67], baja: 0.55, dentro: [0.12, 0.34] }) + "</g>", 0.12);
    // esquina: voluta que baja por el borde y se enrolla hacia dentro
    s += B('<g class="mece">' + rameado(20, 40, 90, 0.78, P, { len: 150, w0: 6, L: 30, lean: 44, c: P.voluta2, cols: [P.f1, P.f3, P.f2], pl: [0.08, 0.19, 0.3, 0.41, 0.52, 0.63] }) + "</g>", 0.3);
    // flor de la esquina
    s += B(florP(30, 24, 26, P, { n: 10, b: P.f4, c: P.f3, d: P.centro }), 0.2);
    // flor pequeña con hojas que cuelga del rizo
    s += B(hoja(88, 114, -150, 18, P) + hoja(88, 114, 160, 15, P, 1) + flor5(90, 104, 9, P, P.acento, P.centro), 0.5);
    if (ave1) s += B(ave2(58, 140, 0.95, P), 0.7);
    return s;
  }
  function centroArriba(P) {
    return B(hoja(200, 44, -118, 26, P) + hoja(200, 44, 118, 26, P, 1) + hoja(200, 50, -160, 18, P, 1) + hoja(200, 50, 160, 18, P), 0.15) + B(florP(200, 30, 36, P, { n: 12 }), 0) +
      B('<circle cx="200" cy="82" r="2.4" fill="' + P.f1 + '"/><circle cx="200" cy="91" r="1.8" fill="' + P.f2 + '"/><circle cx="200" cy="98" r="1.3" fill="' + P.f3 + '"/>', 0.4);
  }
  function centroAbajo(P, H) {
    return B(hoja(200, H - 6, -70, 30, P) + hoja(200, H - 6, 70, 30, P, 1), 0.15) + B(abanico2(200, H - 4, 0, 40, P, { c: P.f1, c2: P.f2, base: P.f3 }), 0) +
      B(flor5(200, H - 62, 8, P, P.acento, P.centro), 0.3);
  }
  // MARCO · TENANGO.marcoP(400, 180, paleta, "arriba"|"abajo", "tarde"|"manana")
  function marcoP(W, H, P, pos, ev) {
    var der = '<g transform="translate(' + W + ' 0) scale(-1 1)">';
    if (pos === "abajo") {
      var vol = '<g transform="translate(0 ' + H + ') scale(1 -1)">' + mitadP(P, "sinAve") + "</g>";
      return vol + der + vol + "</g>" + centroAbajo(P, H);
    }
    var izq = mitadP(P, ev);
    return izq + der + izq + "</g>" + centroArriba(P);
  }

  // ROSETA del sello: medallón formado por dos ramas de plumas que suben y se encuentran arriba
  function roseta(P, bg) {
    var s = '<circle cx="110" cy="110" r="106" fill="' + bg + '"/>';
    var rama = rameado(112, 192, 0, 1, P, { len: 222, k0: 1 / 82, k1: 0.00001, w0: 3.4, L: 20, baja: 0.25, lean: 52, anch: 0.48, cv: 0.02, cols: [P.f1, P.f2, P.f3], pl: [0.06, 0.15, 0.24, 0.33, 0.42, 0.51, 0.6, 0.69, 0.78, 0.87] });
    s += B(rama, 0.1) + B('<g transform="translate(220 0) scale(-1 1)">' + rama + "</g>", 0.2);
    s += B(hoja(110, 30, -62, 16, P) + hoja(110, 30, 62, 16, P, 1) + florP(110, 26, 16, P, { n: 10 }), 0.45);
    s += B(abanico2(110, 196, 0, 15, P, { c: P.f1, c2: P.f2, base: P.f3 }), 0.5);
    return s;
  }

  // ICONOS del programa (viewBox 0 0 64 64): pictograma fino + flor pintada sin contorno
  function icono(nombre, P) {
    var L = 'fill="none" stroke="' + P.icono + '" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" pathLength="1" class="tr"';
    function p(d) { return '<path d="' + d + '" ' + L + "/>"; }
    var mini = function (x, y, r, c) { return flor5(x, y, r, P, c || P.f1, P.centro); };
    var hj = function (x, y, rot, l, alt) { return hoja(x, y, rot, l, P, alt); };
    var I = {
      puerta: p("M14 58V30C14 17 22 9 32 9C42 9 50 17 50 30V58") + p("M22 58V32C22 23 26 17 32 17C38 17 42 23 42 32V58") + p("M8 58H56") + hj(18, 24, -40, 11) + hj(46, 24, 40, 11, 1) + mini(32, 9, 6),
      jarro: p("M17 27H43C45 41 41 52 30 54C19 52 15 41 17 27Z") + p("M43 31C53 31 53 45 41 46") + p("M25 21C21 17 29 13 25 7M33 21C29 17 37 13 33 7") + p("M52 10V22M52 10L58 8V18") + '<circle cx="50" cy="22" r="2.3" fill="' + P.icono + '"/><circle cx="56" cy="18" r="2.1" fill="' + P.icono + '"/>' + mini(30, 39, 6, P.f2),
      bendicion: p("M32 6V58M20 21H44") + hj(32, 58, -42, 12) + hj(32, 58, 42, 12, 1) + mini(32, 21, 6),
      anillos: p("M26 40m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0") + p("M38 40m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0") + hj(32, 24, -55, 11) + hj(32, 24, 55, 11, 1) + mini(32, 22, 6),
      cena: p("M32 37m-16 0a16 16 0 1 0 32 0a16 16 0 1 0 -32 0") + p("M32 37m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0") + p("M9 20V55M6 20V28C6 32 12 32 12 28V20") + p("M55 20C59 26 59 34 55 37V55") + mini(32, 37, 6, P.f2),
      baile: p("M22 47V17L46 11V41") + '<ellipse cx="18" cy="47" rx="5" ry="4" fill="' + P.icono + '"/><ellipse cx="42" cy="41" rx="5" ry="4" fill="' + P.icono + '"/>' + p("M22 24L46 18") + hj(52, 54, 20, 11) + mini(54, 30, 5, P.f2),
      elote: p("M32 9C41 18 41 40 32 53C23 40 23 18 32 9Z") + p("M27 20H37M26 27H38M26 34H38M27 41H37M32 12V50") + hj(32, 58, -34, 22) + hj(32, 58, 34, 22, 1),
      brindis: '<g transform="translate(14 14) rotate(-14)">' + p("M0 4H13C13 15 10 20 6.5 20C3 20 0 15 0 4ZM6.5 20V36M1 36H12") + "</g>" + '<g transform="translate(37 11) rotate(14)">' + p("M0 4H13C13 15 10 20 6.5 20C3 20 0 15 0 4ZM6.5 20V36M1 36H12") + "</g>" + mini(32, 9, 5) + hj(32, 58, -40, 10) + hj(32, 58, 40, 10, 1),
      flor: florP(32, 30, 16, P, { n: 10 }) + hj(32, 56, -30, 13) + hj(32, 56, 30, 13, 1)
    };
    return I[nombre] || I.flor;
  }
  function iconoPara(titulo) {
    var t = String(titulo || "").toLowerCase();
    if (/bienven|recep/.test(t)) return "puerta";
    if (/desayun|caf|almuer/.test(t)) return "jarro";
    if (/religi|bendic|misa|orac/.test(t)) return "bendicion";
    if (/ceremon|civil|boda/.test(t)) return "anillos";
    if (/cena|comida|banquete/.test(t)) return "cena";
    if (/baile|dj|m[uú]sica|fiesta/.test(t)) return "baile";
    if (/antoj|elote|chilaq|snack/.test(t)) return "elote";
    if (/cierre|brindis|agradec/.test(t)) return "brindis";
    return "flor";
  }

  // Paletas (los mismos colores del proyecto)
  var PINTADO = {
    // Boda civil: multicolor sobre marfil; volutas en vino como el azul de la referencia
    tarde: { f1: "#C8336E", f2: "#F09367", f3: "#E2A42B", f4: "#CE5A43", centro: "#6A1F3A", acento: "#2FA7A0", hoja: "#6E7A3A", hoja2: "#8E9A4E", tallo: "#6E7A3A", voluta: "#6A1F3A", voluta2: "#2FA7A0", vena: "#FBF6EE", brillo: "#FBF6EE", ave: "#6A1F3A", ala: "#2FA7A0", fondo: "#FBF6EE", icono: "#6A1F3A" },
    // Despedida: una sola tinta dorada (como la referencia azul a una tinta) con un segundo tono champagne
    manana: { f1: "#B8925A", f2: "#C9A877", f3: "#B8925A", f4: "#D2B88E", centro: "#B8925A", acento: "#D9A7A0", hoja: "#B8925A", hoja2: "#CDB083", tallo: "#B8925A", voluta: "#B8925A", voluta2: "#C9A877", vena: "#FBF6EE", brillo: "#FBF6EE", ave: "#B8925A", ala: "#FBF6EE", fondo: "#FBF6EE", icono: "#A8834D" },
    // versión clara para el fondo vino del sello civil
    tardeOscuro: { f1: "#F07AA3", f2: "#F5B08A", f3: "#F2C25A", f4: "#E8806A", centro: "#FBF1E6", acento: "#5CC9C0", hoja: "#A7B266", hoja2: "#C2CB87", tallo: "#C2CB87", voluta: "#F5B08A", voluta2: "#5CC9C0", vena: "#6A1F3A", brillo: "#6A1F3A", ave: "#FBF1E6", ala: "#5CC9C0", fondo: "#6A1F3A", icono: "#FBF1E6" }
  };

  window.TENANGO = { marco: marco, rama: rama, flor: flor, abanico: abanico, ave: ave, gota: gota, PALETAS: PALETAS,
    marcoP: marcoP, roseta: roseta, florP: florP, flor5: flor5, hoja: hoja, capullo: capullo, zarcillo: zarcillo, ramaC: ramaC, icono: icono, iconoPara: iconoPara, B: B, PINTADO: PINTADO,
    pluma: pluma, voluta: voluta, abanico2: abanico2, pincel: pincel, muestras: muestras, espiral: espiral, rameado: rameado };

})();
