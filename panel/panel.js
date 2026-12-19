/* =====================================================================
   PANEL PRIVADO DE INVITADOS · Karen & Javier
   Habla con el servidor de Google Apps Script (sistema/Codigo.gs).
   La dirección del servidor se toma de assets/datos-comunes.js.
   ===================================================================== */
(function () {
  "use strict";
  var API = String(((window.BODA || {}).sistema || {}).apiUrl || "").trim();
  var API_OK = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(API) || /^http:\/\/127\.0\.0\.1:\d+\/exec$/.test(API);
  var EV = { civil: { nombre: "Boda Civil", ruta: "civil" }, despedida: { nombre: "Bridal Shower", ruta: "despedida" } };
  var MONO = ["M575 498.5H688A3.5 3.5 0 0 1 688 505.5H575A3.5 3.5 0 0 1 575 498.5Z", "M605 504H655.5L654 775H605Z", "M668.5 647.5C672 641 688 628 697.5 622.5L809 821.5C809.5 823.5 808 825 806 825H780C778.5 825 777.5 824.3 777 823.2L668.5 647.5Z", "M854.32 478.75C793.73 479.67 738.60 493.60 692.78 535.25C685.85 541.55 668.66 559.55 662.29 563.41C661.10 564.13 659.44 564.94 658.09 564.12C655.02 562.25 655.26 553.17 655.17 550.04C654.91 541.74 655.15 533.37 654.30 525.10C654.26 524.75 653.44 516.54 651.74 518.78C650.10 520.96 650.33 525.13 650.21 527.68C649.27 547.15 650.00 566.80 650.00 586.28C650.00 618.58 649.77 650.88 650.04 683.17C650.05 684.65 649.96 696.24 650.86 696.88C651.09 697.04 651.29 696.30 651.32 696.21C652.09 693.77 652.34 691.11 652.75 688.59C660.18 643.13 673.69 608.38 704.45 573.40C713.43 563.19 723.10 553.63 734.22 545.75C770.17 520.30 824.54 506.19 868.24 504.75C894.91 503.88 956.97 504.28 969.13 533.82C972.80 542.75 970.93 552.69 967.86 561.49C961.45 579.87 950.72 597.48 941.48 614.57C930.28 635.27 919.62 656.25 907.81 676.63C895.94 697.11 883.00 716.94 871.21 737.48C851.76 771.35 834.17 806.46 813.27 839.49C800.54 859.61 785.10 882.63 769.09 900.15C744.39 927.17 696.71 964.37 662.96 978.55C650.95 983.60 638.17 986.77 625.44 989.39C594.03 995.87 551.98 994.03 523.87 977.24C501.54 963.91 486.94 947.96 494.81 920.65C502.37 894.39 523.62 868.99 545.95 853.68C561.41 843.08 580.93 834.96 598.22 827.76C605.62 824.68 612.89 821.31 620.32 818.32C636.02 811.99 651.98 806.18 667.79 800.14C683.29 794.22 699.00 788.78 714.13 781.92C718.74 779.83 727.77 775.62 724.70 769.02C723.74 766.95 721.77 765.54 719.68 764.76C706.75 759.89 687.66 771.89 672.60 768.89C651.00 764.60 656.05 745.75 645.08 740.30C640.60 738.08 635.07 738.14 630.19 738.09C624.61 738.03 618.22 737.72 612.94 739.87C597.70 746.11 613.51 779.49 595.49 800.62C585.29 812.59 555.13 827.27 540.49 837.38C530.44 844.33 520.99 852.23 512.69 861.22C495.05 880.33 478.31 909.40 474.60 935.36C473.15 945.51 473.67 955.92 475.16 966.04C478.10 985.97 485.91 1006.28 503.56 1017.59C509.54 1021.42 516.21 1024.01 522.94 1026.21C560.04 1038.33 587.89 1038.23 625.33 1027.89C641.72 1023.36 657.69 1017.63 673.36 1011.05C702.22 998.95 746.92 976.98 771.52 958.38C784.13 948.84 799.34 932.73 810.30 920.97C837.80 891.46 858.90 860.70 877.18 824.79C895.36 789.06 909.16 751.35 924.62 714.43C931.63 697.68 939.38 681.16 947.37 664.85C955.40 648.42 963.71 631.95 974.35 617.02C992.39 591.70 1015.01 570.37 1041.01 553.40C1066.15 536.98 1119.51 510.53 1148.99 507.78C1161.43 506.61 1173.88 508.94 1186.30 509.36C1189.40 509.47 1192.99 509.69 1195.93 508.50C1196.61 508.22 1197.61 507.69 1197.53 506.81C1197.23 503.32 1182.70 502.15 1180.07 501.89C1159.84 499.89 1139.58 498.25 1119.34 496.45C1084.61 493.37 1049.88 490.32 1015.16 487.21C994.26 485.33 973.35 483.01 952.41 481.77C934.62 480.71 916.74 481.02 898.93 480.49C884.05 480.05 869.22 478.53 854.32 478.75Z", "M790.2 749.2L848.6 751.2C850.6 751.3 851.6 752.6 851 754.4L848.2 762.6C847.7 764.1 846.6 765 845 765L796.4 764.4C794.9 764.4 793.9 763.6 793.5 762.2L787.6 752.6C786.9 750.6 788 749.1 790.2 749.2Z", "M1023.95 685.76C1021.72 685.74 1019.47 687.22 1017.65 688.34C1011.89 691.88 1006.54 696.12 1000.97 699.96C987.09 709.54 973.03 719.02 958.06 726.83C953.41 729.26 948.66 731.51 943.84 733.59C939.85 735.31 916.30 742.93 919.87 749.62C921.16 752.05 925.09 751.27 927.17 750.75C938.91 747.85 977.09 726.79 988.48 719.58C996.55 714.47 1022.13 696.46 1025.06 688.11C1025.43 687.07 1025.33 685.77 1023.95 685.76Z"];
  var $ = function (id) { return document.getElementById(id); };
  var st = { s: "", ev: "civil", inv: [], cfg: { sitio: "", cierre: "", plantillas: {} }, hojas: [], editando: null, imp: [] };

  $("logo").innerHTML = '<svg viewBox="450 455 772 605" aria-hidden="true"><g fill="currentColor">' + MONO.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + "</g></svg>";

  /* ---------- utilidades ---------- */
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/\s+/g, " ").trim(); }
  function nombrePropio(s) {
    s = String(s || "").replace(/\s+/g, " ").trim();
    if (s !== s.toUpperCase()) return s;
    var chicas = { DE: 1, DEL: 1, LA: 1, LAS: 1, LOS: 1, Y: 1, E: 1 };
    return s.split(" ").map(function (w, i) { return i > 0 && chicas[w] ? w.toLowerCase() : w.toLowerCase().replace(/(^|[(\-.'])([a-záéíóúñü])/g, function (m, a, b) { return a + b.toUpperCase(); }); }).join(" ");
  }
  function toast(t) { var e = $("toast"); e.textContent = t; e.classList.add("ver"); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove("ver"); }, 2600); }
  function fecha(iso) { if (!iso) return ""; var d = new Date(iso); return isNaN(d) ? "" : d.toLocaleDateString("es-MX", { day: "numeric", month: "short" }) + " " + d.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" }); }
  function llamar(body) {
    if (st.s && !body.s) body.s = st.s;
    return fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow", credentials: "omit" })
      .then(function (r) { if (!r.ok) throw new Error("http"); return r.json(); })
      .then(function (r) { if (r && r.error === "sesion") { salir(true); throw new Error("sesion"); } return r; });
  }
  var ERR = { clave: "La clave no es correcta.", bloqueado: "Demasiados intentos. Espera 15 minutos.", "sin-clave": "Primero crea la clave desde la hoja: menú 💌 Invitaciones web.", familia: "Escribe el nombre de la familia.", pases: "Los pases deben ser de 1 a 20.", evento: "Elige el evento.", sitio: "La dirección debe empezar con https://", cierre: "Revisa la fecha.", corta: "La clave nueva debe tener al menos 8 caracteres.", "no-existe": "Esta familia ya no existe. Actualiza la lista.", muchas: "Máximo 1,000 filas por importación." };
  function msgErr(r) { return (r && ERR[r.error]) || "Algo salió mal. Revisa tu conexión e intenta de nuevo."; }

  /* ---------- enlaces y WhatsApp ---------- */
  function base() {
    if (st.cfg.sitio) return st.cfg.sitio;
    return new URL("../", location.href).href.replace(/\/$/, "");
  }
  function enlace(x) { return x.enlace || base() + "/" + EV[x.evento].ruta + "/?i=" + x.id; }
  function telWa(t) {
    t = String(t || "").trim(); if (!t) return "";
    var mas = t.charAt(0) === "+", d = t.replace(/\D/g, "");
    if (mas) return d;
    if (d.length === 10) return "52" + d;
    if (d.length === 12 && d.indexOf("52") === 0) return d;
    if (d.length === 13 && d.indexOf("521") === 0) return "52" + d.slice(3);
    return d;
  }
  function mensaje(x) {
    var p = st.cfg.plantillas[x.evento] || "{familia}\n{enlace}";
    return p.replace(/\{familia\}/g, x.familia).replace(/\{pases\}/g, x.pases).replace(/\{lugares\}/g, x.pases === 1 ? "lugar" : "lugares").replace(/\{enlace\}/g, enlace(x)).replace(/\{evento\}/g, EV[x.evento].nombre);
  }
  function copiar(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t).then(function () { toast("Enlace copiado"); });
    var a = document.createElement("textarea"); a.value = t; a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select();
    try { document.execCommand("copy"); toast("Enlace copiado"); } catch (e) { window.prompt("Copia el enlace:", t); } a.remove();
    return Promise.resolve();
  }

  /* ---------- sesión ---------- */
  function entrar(s) {
    st.s = s; try { sessionStorage.setItem("kj-panel", s); } catch (e) {}
    $("vLogin").hidden = true; $("vPanel").hidden = false; $("barraAcc").hidden = false;
    cargar();
  }
  function salir(caducada) {
    if (st.s && !caducada) llamar({ a: "salir" }).catch(function () {});
    st.s = ""; try { sessionStorage.removeItem("kj-panel"); } catch (e) {}
    $("vLogin").hidden = false; $("vPanel").hidden = true; $("barraAcc").hidden = true;
    if (caducada) $("eLogin").textContent = "Tu sesión terminó. Vuelve a escribir la clave.";
  }
  if (!API_OK) { $("avisoApi").hidden = false; $("btEntrar").disabled = true; }
  $("fLogin").addEventListener("submit", function (e) {
    e.preventDefault(); $("eLogin").textContent = "";
    var b = $("btEntrar"); b.disabled = true; b.textContent = "Entrando…";
    llamar({ a: "login", clave: $("clave").value }).then(function (r) {
      b.disabled = false; b.textContent = "Entrar";
      if (r.ok) { $("clave").value = ""; entrar(r.sesion); } else $("eLogin").textContent = msgErr(r);
    }).catch(function () { b.disabled = false; b.textContent = "Entrar"; $("eLogin").textContent = "No hay conexión con el servidor."; });
  });
  $("btSalir").addEventListener("click", function () { salir(false); });
  try { var ses = sessionStorage.getItem("kj-panel"); if (ses && API_OK) entrar(ses); } catch (e) {}

  /* ---------- datos ---------- */
  function cargar() {
    $("lista").innerHTML = '<p class="cargando">Cargando invitados…</p>';
    return llamar({ a: "datos" }).then(function (r) {
      if (!r.ok) { $("lista").innerHTML = '<p class="vacio">' + esc(msgErr(r)) + "</p>"; return; }
      st.inv = r.invitados || []; st.cfg = r.config || st.cfg; st.hojas = r.hojas || [];
      // Si el sitio ya está publicado y aún no se guardó su dirección, se guarda sola.
      if (!st.cfg.sitio && location.protocol === "https:") {
        var b = base();
        llamar({ a: "config", sitio: b }).then(function (x) { if (x.ok) { st.cfg.sitio = b; st.inv.forEach(function (i) { i.enlace = b + "/" + EV[i.evento].ruta + "/?i=" + i.id; }); } });
      }
      pintar();
    }).catch(function (e) { if (String(e && e.message) !== "sesion") $("lista").innerHTML = '<p class="vacio">No se pudo cargar la lista. Revisa tu conexión y toca ↻.</p>'; });
  }

  /* ---------- pintar ---------- */
  function estado(x) { return x.respuesta ? (x.respuesta.asiste ? "si" : "no") : "pend"; }
  function pintar() {
    document.body.setAttribute("data-ev", st.ev);
    [].forEach.call(document.querySelectorAll(".eventos button"), function (b) { b.setAttribute("aria-selected", b.getAttribute("data-ev") === st.ev ? "true" : "false"); });
    var del = st.inv.filter(function (x) { return x.evento === st.ev; });
    var pases = 0, pers = 0, si = 0, no = 0, env = 0, abr = 0;
    del.forEach(function (x) { pases += x.pases; if (x.respuesta) { if (x.respuesta.asiste) { si++; pers += x.respuesta.personas; } else no++; } if (x.enviada) env++; if (x.abrio) abr++; });
    var pct = pases ? Math.round(pers / pases * 100) : 0;
    $("cifras").innerHTML =
      '<div class="cifra"><b>' + del.length + "</b><span>familias</span></div>" +
      '<div class="cifra"><b>' + pases + "</b><span>pases asignados</span></div>" +
      '<div class="cifra si"><b>' + pers + "</b><span>personas confirmadas (" + pct + '%)</span><div class="barra-p"><i style="width:' + pct + '%"></i></div></div>' +
      '<div class="cifra si"><b>' + si + "</b><span>familias que sí van</span></div>" +
      '<div class="cifra no"><b>' + no + "</b><span>no asistirán</span></div>" +
      '<div class="cifra pend"><b>' + (del.length - si - no) + "</b><span>sin responder</span></div>" +
      '<div class="cifra"><b>' + env + "</b><span>invitaciones enviadas · " + abr + " abiertas</span></div>";
    var q = norm($("buscar").value), f = $("filtro").value;
    var vis = del.filter(function (x) {
      if (q && norm(x.familia + " " + x.telefono + " " + x.notas).indexOf(q) < 0) return false;
      var e = estado(x);
      if (f === "sinEnviar") return !x.enviada; if (f === "sinResp") return x.enviada && e === "pend";
      if (f === "si" || f === "no") return e === f; if (f === "abiertas") return !!x.abrio; return true;
    }).sort(function (a, b) { return a.familia.localeCompare(b.familia, "es"); });
    $("nota").hidden = !!st.cfg.sitio;
    $("nota").innerHTML = "Los enlaces todavía apuntan a esta misma dirección. Cuando publiques el sitio con tu dominio, escríbelo en <b>Ajustes</b>.";
    if (!vis.length) { $("lista").innerHTML = '<p class="vacio">' + (del.length ? "No hay familias con ese filtro." : "Aún no hay familias en " + EV[st.ev].nombre + ". Usa <b>+ Agregar familia</b> o <b>Importar</b>.") + "</p>"; return; }
    $("lista").innerHTML = vis.map(function (x) {
      var e = estado(x), r = x.respuesta;
      var chip = e === "si" ? '<span class="estado si">✓ Confirmó · ' + r.personas + " de " + x.pases + "</span>" : e === "no" ? '<span class="estado no">No asistirá</span>' : '<span class="estado pend">Sin responder</span>';
      var meta = [x.telefono ? "☎ " + esc(x.telefono) : "Sin teléfono", x.enviada ? "Enviada " + fecha(x.enviada) : "Sin enviar", x.abrio ? "Abierta " + x.veces + (x.veces === 1 ? " vez" : " veces") : "No abierta"];
      if (r && r.fecha) meta.push("Respondió " + fecha(r.fecha));
      if (x.notas) meta.push(esc(x.notas));
      return '<article class="fam" data-id="' + esc(x.id) + '"><div class="fam-top"><h3>' + esc(x.familia) + '</h3><span class="pases">' + x.pases + (x.pases === 1 ? " pase" : " pases") + "</span></div>" + chip +
        '<div class="meta">' + meta.map(function (m) { return "<span>" + m + "</span>"; }).join("") + "</div>" + (r && r.mensaje ? '<p class="msg">“' + esc(r.mensaje) + "”</p>" : "") +
        '<div class="acc"><button class="bt wa" data-a="wa" type="button">WhatsApp</button><button class="bt sec" data-a="copiar" type="button">Copiar enlace</button><button class="bt fant" data-a="ver" type="button">Ver</button><button class="bt fant" data-a="editar" type="button">Editar</button></div></article>';
    }).join("");
  }
  [].forEach.call(document.querySelectorAll(".eventos button"), function (b) { b.addEventListener("click", function () { st.ev = b.getAttribute("data-ev"); pintar(); }); });
  $("buscar").addEventListener("input", pintar); $("filtro").addEventListener("change", pintar);
  $("btRecargar").addEventListener("click", cargar);

  $("lista").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-a]"); if (!b) return;
    var id = b.closest(".fam").getAttribute("data-id"), x = st.inv.filter(function (i) { return i.id === id; })[0]; if (!x) return;
    var a = b.getAttribute("data-a");
    if (a === "copiar") copiar(enlace(x));
    else if (a === "ver") window.open(enlace(x) + "&vista=1", "_blank", "noopener");
    else if (a === "editar") abrirEditar(x);
    else if (a === "wa") {
      var n = telWa(x.telefono);
      window.open("https://wa.me/" + n + "?text=" + encodeURIComponent(mensaje(x)), "_blank", "noopener");
      if (!n) toast("No tiene teléfono: elige el contacto en WhatsApp");
      llamar({ a: "enviada", id: x.id }).then(function (r) { if (r.ok) { x.enviada = r.enviada; pintar(); } }).catch(function () {});
    }
  });

  /* ---------- agregar / editar ---------- */
  function abrirEditar(x) {
    st.editando = x || null;
    $("tEditar").textContent = x ? "Editar familia" : "Agregar familia";
    $("eFam").value = x ? x.familia : ""; $("eTel").value = x ? x.telefono : ""; $("ePases").value = x ? x.pases : 1;
    $("eEv").value = x ? x.evento : st.ev; $("eNotas").value = x ? x.notas : ""; $("eEditar").textContent = "";
    $("btBorrar").hidden = !x; $("btBorrarResp").hidden = !(x && x.respuesta);
    $("dEditar").showModal(); $("eFam").focus();
  }
  $("btAgregar").addEventListener("click", function () { abrirEditar(null); });
  $("fEditar").addEventListener("submit", function (e) {
    if (e.submitter && e.submitter.value === "cancel") return;
    e.preventDefault();
    var inv = { id: st.editando ? st.editando.id : "", familia: $("eFam").value.trim(), telefono: $("eTel").value, pases: $("ePases").value, evento: $("eEv").value, notas: $("eNotas").value };
    var b = $("btGuardar"); b.disabled = true;
    llamar({ a: "guardar", inv: inv }).then(function (r) {
      b.disabled = false;
      if (!r.ok) { $("eEditar").textContent = msgErr(r); return; }
      $("dEditar").close(); toast(st.editando ? "Cambios guardados" : "Familia agregada"); st.ev = inv.evento; cargar();
    }).catch(function () { b.disabled = false; $("eEditar").textContent = msgErr(); });
  });
  $("btBorrar").addEventListener("click", function () {
    var x = st.editando; if (!x || !window.confirm("¿Eliminar a " + x.familia + "? Su enlace dejará de funcionar.")) return;
    llamar({ a: "borrar", id: x.id }).then(function (r) { if (r.ok) { $("dEditar").close(); toast("Familia eliminada"); cargar(); } else $("eEditar").textContent = msgErr(r); });
  });
  $("btBorrarResp").addEventListener("click", function () {
    var x = st.editando; if (!x || !window.confirm("¿Borrar la respuesta de " + x.familia + "? Podrá volver a confirmar desde su enlace.")) return;
    llamar({ a: "reiniciar", id: x.id }).then(function (r) { if (r.ok) { $("dEditar").close(); toast("Respuesta borrada"); cargar(); } else $("eEditar").textContent = msgErr(r); });
  });

  /* ---------- importar ---------- */
  function csv(txt) {
    txt = txt.replace(/^﻿/, "");
    var primera = txt.split(/\r?\n/)[0] || "", sep = (primera.split(";").length > primera.split(",").length) ? ";" : (primera.split("\t").length > primera.split(",").length ? "\t" : ",");
    var filas = [], fila = [], c = "", q = false;
    for (var i = 0; i < txt.length; i++) {
      var ch = txt[i];
      if (q) { if (ch === '"') { if (txt[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
      else if (ch === '"') q = true;
      else if (ch === sep) { fila.push(c); c = ""; }
      else if (ch === "\n" || ch === "\r") { if (ch === "\r" && txt[i + 1] === "\n") i++; fila.push(c); filas.push(fila); fila = []; c = ""; }
      else c += ch;
    }
    if (c || fila.length) { fila.push(c); filas.push(fila); }
    return filas;
  }
  function cargaXlsx() {
    if (window.XLSX) return Promise.resolve(window.XLSX);
    return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = "vendor/xlsx.mini.min.js"; s.onload = function () { ok(window.XLSX); }; s.onerror = no; document.head.appendChild(s); });
  }
  function mapea(filas) {
    var h = -1, col = {};
    for (var i = 0; i < Math.min(8, filas.length); i++) {
      var r = filas[i].map(norm), n = r.findIndex(function (x) { return /NOMBRE|FAMILIA|INVITADO/.test(x); });
      if (n >= 0) { h = i; col.nombre = n; col.tel = r.findIndex(function (x) { return /TEL|CEL|CONTACTO|WHATS|MOVIL/.test(x); }); col.pases = r.findIndex(function (x) { return /PASE|BOLETO|LUGAR|CUPO/.test(x); }); col.ev = r.findIndex(function (x) { return /EVENTO|CELEBRACION/.test(x); }); break; }
    }
    if (h < 0) return null;
    return filas.slice(h + 1).map(function (r) { return { familia: String(r[col.nombre] == null ? "" : r[col.nombre]).trim(), telefono: col.tel >= 0 ? String(r[col.tel] == null ? "" : r[col.tel]) : "", pases: col.pases >= 0 ? r[col.pases] : 1, evento: col.ev >= 0 ? String(r[col.ev] || "") : "" }; })
      .filter(function (x) { return x.familia; });
  }
  function evDe(t) { var s = norm(t); if (!s) return ""; if (/CIVIL/.test(s)) return "civil"; if (/DESPEDIDA|RELIGIOS|DESAYUNO/.test(s)) return "despedida"; return ""; }
  function preparaImp() {
    var bon = $("iBonito").checked, def = $("iEv").value, ex = {};
    st.inv.forEach(function (x) { ex[x.evento + "|" + norm(x.familia)] = 1; });
    var vistos = {};
    var filas = st.impCrudo.map(function (x) {
      var ev = evDe(x.evento) || def, p = parseInt(x.pases, 10); if (!(p >= 1 && p <= 20)) p = 1;
      var k = ev + "|" + norm(x.familia), dup = !!(ex[k] || vistos[k]); vistos[k] = 1;
      return { familia: bon ? nombrePropio(x.familia) : x.familia, telefono: x.telefono, pases: p, evento: ev, dup: dup };
    });
    st.imp = filas;
    var nuevas = filas.filter(function (x) { return !x.dup; });
    $("iResumen").textContent = filas.length + " filas leídas · " + nuevas.length + " nuevas · " + (filas.length - nuevas.length) + " ya existen (se omiten).";
    $("iTabla").innerHTML = "<table><thead><tr><th>Familia</th><th>Teléfono</th><th>Pases</th><th>Evento</th></tr></thead><tbody>" + filas.slice(0, 300).map(function (x) {
      return '<tr class="' + (x.dup ? "dup" : "") + '"><td>' + esc(x.familia) + "</td><td>" + esc(x.telefono) + "</td><td>" + x.pases + "</td><td>" + EV[x.evento].nombre + "</td></tr>"; }).join("") + "</tbody></table>";
    $("btConfirmarImp").disabled = !nuevas.length;
  }
  $("btImportar").addEventListener("click", function () {
    $("archivo").value = ""; $("prev").hidden = true; $("eImportar").textContent = ""; $("okImportar").textContent = ""; $("btConfirmarImp").disabled = true;
    $("iEv").value = st.ev; $("cajaHojas").hidden = !st.hojas.length; $("dImportar").showModal();
  });
  $("btCerrarImp").addEventListener("click", function () { $("dImportar").close(); });
  $("iBonito").addEventListener("change", function () { if (st.impCrudo) preparaImp(); });
  $("iEv").addEventListener("change", function () { if (st.impCrudo) preparaImp(); });
  $("archivo").addEventListener("change", function () {
    var f = this.files[0]; $("eImportar").textContent = ""; $("okImportar").textContent = ""; if (!f) return;
    if (f.size > 5e6) { $("eImportar").textContent = "El archivo es muy grande (máx. 5 MB)."; return; }
    var esCsv = /\.csv$/i.test(f.name) || f.type === "text/csv";
    var lee = esCsv ? f.text().then(csv) : Promise.all([cargaXlsx(), f.arrayBuffer()]).then(function (v) { var wb = v[0].read(v[1], { type: "array" }); return v[0].utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false, defval: "" }); });
    lee.then(function (filas) {
      var m = mapea(filas);
      if (!m) { $("eImportar").textContent = "No encontré una columna de Nombre o Familia en las primeras filas."; return; }
      if (!m.length) { $("eImportar").textContent = "El archivo no tiene familias."; return; }
      st.impCrudo = m; $("prev").hidden = false; preparaImp();
    }).catch(function () { $("eImportar").textContent = "No pude leer el archivo. Guárdalo como .xlsx o .csv e intenta de nuevo."; });
  });
  $("btConfirmarImp").addEventListener("click", function () {
    var nuevas = st.imp.filter(function (x) { return !x.dup; }).map(function (x) { return { familia: x.familia, telefono: x.telefono, pases: x.pases, evento: x.evento }; });
    var b = this; b.disabled = true; b.textContent = "Importando…";
    var tot = 0, dup = 0, i = 0;
    (function lote() {
      var parte = nuevas.slice(i, i + 250); i += 250;
      if (!parte.length) { b.textContent = "Importar"; $("okImportar").textContent = "Listo: " + tot + " familias agregadas" + (dup ? " · " + dup + " ya existían" : "") + "."; st.impCrudo = null; $("prev").hidden = true; cargar(); return; }
      llamar({ a: "importar", filas: parte }).then(function (r) {
        if (!r.ok) { b.textContent = "Importar"; b.disabled = false; $("eImportar").textContent = msgErr(r); return; }
        tot += r.agregados; dup += r.duplicados; lote();
      }).catch(function () { b.textContent = "Importar"; b.disabled = false; $("eImportar").textContent = msgErr(); });
    })();
  });
  $("btHojas").addEventListener("click", function () {
    var b = this; b.disabled = true; b.textContent = "Trayendo…"; $("eImportar").textContent = ""; $("okImportar").textContent = "";
    llamar({ a: "importarHojas", bonito: $("iBonito").checked }).then(function (r) {
      b.disabled = false; b.textContent = "Traer de INV. CIVIL e INV. DESAYUNO";
      if (!r.ok) { $("eImportar").textContent = msgErr(r); return; }
      $("okImportar").textContent = "Listo: " + r.agregados + " familias agregadas" + (r.duplicados ? " · " + r.duplicados + " ya existían" : "") + "."; cargar();
    }).catch(function () { b.disabled = false; b.textContent = "Traer de INV. CIVIL e INV. DESAYUNO"; $("eImportar").textContent = msgErr(); });
  });

  /* ---------- exportar ---------- */
  $("btExportar").addEventListener("click", function () {
    var cab = ["Evento", "Familia", "Teléfono", "Pases", "Enlace", "Enviada", "Abrió", "Veces abierta", "Respuesta", "Personas confirmadas", "Mensaje", "Notas"];
    var celda = function (v) { v = String(v == null ? "" : v); if (/^[=+\-@]/.test(v)) v = "'" + v; return /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var filas = st.inv.filter(function (x) { return x.evento === st.ev; }).map(function (x) {
      var r = x.respuesta; return [EV[x.evento].nombre, x.familia, x.telefono, x.pases, enlace(x), fecha(x.enviada), fecha(x.abrio), x.veces, r ? (r.asiste ? "Sí asistirá" : "No asistirá") : "Pendiente", r ? r.personas : "", r ? r.mensaje : "", x.notas];
    });
    var txt = "﻿" + [cab].concat(filas).map(function (f) { return f.map(celda).join(","); }).join("\r\n");
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: "text/csv;charset=utf-8" }));
    a.download = "invitados-" + EV[st.ev].ruta + ".csv"; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  });

  /* ---------- ajustes ---------- */
  $("btAjustes").addEventListener("click", function () {
    $("aSitio").value = st.cfg.sitio || ""; $("aCierre").value = st.cfg.cierre || "";
    $("aPc").value = st.cfg.plantillas.civil || ""; $("aPd").value = st.cfg.plantillas.despedida || "";
    $("aClave1").value = ""; $("aClave2").value = ""; $("eAjustes").textContent = ""; $("dAjustes").showModal();
  });
  $("fAjustes").addEventListener("submit", function (e) {
    if (e.submitter && e.submitter.value === "cancel") return;
    e.preventDefault(); $("eAjustes").textContent = "";
    var b = $("btGuardarAj"); b.disabled = true;
    var cfg = { a: "config", sitio: $("aSitio").value.trim().replace(/\/+$/, ""), cierre: $("aCierre").value, plantillas: { civil: $("aPc").value, despedida: $("aPd").value } };
    var c1 = $("aClave1").value, c2 = $("aClave2").value;
    llamar(cfg).then(function (r) {
      if (!r.ok) throw r;
      return c2 ? llamar({ a: "clave", actual: c1, nueva: c2 }).then(function (r2) { if (!r2.ok) throw r2; }) : null;
    }).then(function () { b.disabled = false; $("dAjustes").close(); toast("Ajustes guardados"); cargar(); })
      .catch(function (r) { b.disabled = false; $("eAjustes").textContent = msgErr(r); });
  });
})();
