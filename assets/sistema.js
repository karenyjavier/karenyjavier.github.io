/* =====================================================================
   CONEXIÓN CON EL SISTEMA DE INVITACIONES · Karen & Javier
   Lee el código personal del enlace (?i=XXXXXXXXXX), pide al servidor
   SOLO los datos de esa familia (nombre y pases) y después arranca la
   invitación. No hace falta editar este archivo: la dirección del
   servidor se escribe en assets/datos-comunes.js → sistema.apiUrl
   ===================================================================== */
(function () {
  "use strict";
  var S = (window.BODA && window.BODA.sistema) || {}, C = window.INVITACION || {};
  var api = String(S.apiUrl || "").trim();
  var activo = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(api) || /^http:\/\/127\.0\.0\.1:\d+\/exec$/.test(api);
  var q = new URLSearchParams(location.search);
  var t = String(q.get("i") || "").trim();
  if (!/^[2-9a-zA-Z]{10}$/.test(t)) t = "";
  var SIS = window.SISTEMA = { activo: activo, token: t, vista: q.get("vista") === "1" };

  SIS.llamar = function (body) {
    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    var to = ctl ? setTimeout(function () { ctl.abort(); }, 20000) : 0;
    return fetch(api, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow", signal: ctl ? ctl.signal : undefined, credentials: "omit" })
      .then(function (r) { clearTimeout(to); if (!r.ok) throw new Error("http"); return r.json(); });
  };

  if (!activo || !t) return;

  // Mientras llega la respuesta, una pantalla de espera con los colores de la invitación.
  var app = document.getElementById("app");
  if (app) app.innerHTML = '<div class="espera" role="status">' + '<svg class="espera-logo" viewBox="450 455 772 605" aria-hidden="true"><g fill="currentColor">'+["M575 498.5H688A3.5 3.5 0 0 1 688 505.5H575A3.5 3.5 0 0 1 575 498.5Z", "M605 504H655.5L654 775H605Z", "M668.5 647.5C672 641 688 628 697.5 622.5L809 821.5C809.5 823.5 808 825 806 825H780C778.5 825 777.5 824.3 777 823.2L668.5 647.5Z", "M854.32 478.75C793.73 479.67 738.60 493.60 692.78 535.25C685.85 541.55 668.66 559.55 662.29 563.41C661.10 564.13 659.44 564.94 658.09 564.12C655.02 562.25 655.26 553.17 655.17 550.04C654.91 541.74 655.15 533.37 654.30 525.10C654.26 524.75 653.44 516.54 651.74 518.78C650.10 520.96 650.33 525.13 650.21 527.68C649.27 547.15 650.00 566.80 650.00 586.28C650.00 618.58 649.77 650.88 650.04 683.17C650.05 684.65 649.96 696.24 650.86 696.88C651.09 697.04 651.29 696.30 651.32 696.21C652.09 693.77 652.34 691.11 652.75 688.59C660.18 643.13 673.69 608.38 704.45 573.40C713.43 563.19 723.10 553.63 734.22 545.75C770.17 520.30 824.54 506.19 868.24 504.75C894.91 503.88 956.97 504.28 969.13 533.82C972.80 542.75 970.93 552.69 967.86 561.49C961.45 579.87 950.72 597.48 941.48 614.57C930.28 635.27 919.62 656.25 907.81 676.63C895.94 697.11 883.00 716.94 871.21 737.48C851.76 771.35 834.17 806.46 813.27 839.49C800.54 859.61 785.10 882.63 769.09 900.15C744.39 927.17 696.71 964.37 662.96 978.55C650.95 983.60 638.17 986.77 625.44 989.39C594.03 995.87 551.98 994.03 523.87 977.24C501.54 963.91 486.94 947.96 494.81 920.65C502.37 894.39 523.62 868.99 545.95 853.68C561.41 843.08 580.93 834.96 598.22 827.76C605.62 824.68 612.89 821.31 620.32 818.32C636.02 811.99 651.98 806.18 667.79 800.14C683.29 794.22 699.00 788.78 714.13 781.92C718.74 779.83 727.77 775.62 724.70 769.02C723.74 766.95 721.77 765.54 719.68 764.76C706.75 759.89 687.66 771.89 672.60 768.89C651.00 764.60 656.05 745.75 645.08 740.30C640.60 738.08 635.07 738.14 630.19 738.09C624.61 738.03 618.22 737.72 612.94 739.87C597.70 746.11 613.51 779.49 595.49 800.62C585.29 812.59 555.13 827.27 540.49 837.38C530.44 844.33 520.99 852.23 512.69 861.22C495.05 880.33 478.31 909.40 474.60 935.36C473.15 945.51 473.67 955.92 475.16 966.04C478.10 985.97 485.91 1006.28 503.56 1017.59C509.54 1021.42 516.21 1024.01 522.94 1026.21C560.04 1038.33 587.89 1038.23 625.33 1027.89C641.72 1023.36 657.69 1017.63 673.36 1011.05C702.22 998.95 746.92 976.98 771.52 958.38C784.13 948.84 799.34 932.73 810.30 920.97C837.80 891.46 858.90 860.70 877.18 824.79C895.36 789.06 909.16 751.35 924.62 714.43C931.63 697.68 939.38 681.16 947.37 664.85C955.40 648.42 963.71 631.95 974.35 617.02C992.39 591.70 1015.01 570.37 1041.01 553.40C1066.15 536.98 1119.51 510.53 1148.99 507.78C1161.43 506.61 1173.88 508.94 1186.30 509.36C1189.40 509.47 1192.99 509.69 1195.93 508.50C1196.61 508.22 1197.61 507.69 1197.53 506.81C1197.23 503.32 1182.70 502.15 1180.07 501.89C1159.84 499.89 1139.58 498.25 1119.34 496.45C1084.61 493.37 1049.88 490.32 1015.16 487.21C994.26 485.33 973.35 483.01 952.41 481.77C934.62 480.71 916.74 481.02 898.93 480.49C884.05 480.05 869.22 478.53 854.32 478.75Z", "M790.2 749.2L848.6 751.2C850.6 751.3 851.6 752.6 851 754.4L848.2 762.6C847.7 764.1 846.6 765 845 765L796.4 764.4C794.9 764.4 793.9 763.6 793.5 762.2L787.6 752.6C786.9 750.6 788 749.1 790.2 749.2Z", "M1023.95 685.76C1021.72 685.74 1019.47 687.22 1017.65 688.34C1011.89 691.88 1006.54 696.12 1000.97 699.96C987.09 709.54 973.03 719.02 958.06 726.83C953.41 729.26 948.66 731.51 943.84 733.59C939.85 735.31 916.30 742.93 919.87 749.62C921.16 752.05 925.09 751.27 927.17 750.75C938.91 747.85 977.09 726.79 988.48 719.58C996.55 714.47 1022.13 696.46 1025.06 688.11C1025.43 687.07 1025.33 685.77 1023.95 685.76Z"].map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</g></svg>' + '<p>Preparando tu invitación…</p></div>';
  document.documentElement.setAttribute("data-tema", C.tema === "tarde" ? "tarde" : "manana");

  function intenta(n) {
    return SIS.llamar({ a: "ver", t: t, ev: C.id, vista: SIS.vista }).catch(function (e) {
      if (n > 0) return new Promise(function (ok) { setTimeout(ok, 1200); }).then(function () { return intenta(n - 1); });
      return { ok: false, error: "red" };
    });
  }
  window.ESPERA_INVITADO = intenta(1).then(function (r) {
    if (r && r.ok === false && r.error === "evento" && /^(civil|despedida)$/.test(r.ruta || "")) {
      location.replace("../" + r.ruta + "/?i=" + encodeURIComponent(t) + (SIS.vista ? "&vista=1" : ""));
      return new Promise(function () {});
    }
    window.INVITADO = r && r.ok ? { familia: String(r.familia || "").slice(0, 120), pases: r.pases | 0, respuesta: r.respuesta || null, cerrado: !!r.cerrado }
      : { error: (r && r.error) || "red" };
    window.INVITADO_LISTO = true;
  });
})();
