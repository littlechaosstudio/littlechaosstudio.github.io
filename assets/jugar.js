/* Chicken Fuss · página /jugar/ (destino del QR de las camisetas, de las bios y de los anuncios) · v5 · 25/12/2026
   - PUBLICADO = true desde el 23/12/2026: en Android salta sola a la ficha de Google Play; en iPhone u ordenador muestra el botón de descarga.
   - Etiqueta de campaña: si la dirección trae utm_source y utm_campaign (por ejemplo, /jugar/?utm_source=instagram&utm_campaign=bio-es),
     se pasan al enlace de Google Play para medirlas en Play Console. Solo se aceptan minúsculas, cifras y guiones (hasta 40); lo demás se ignora.
   - v5: el navegador interno de TikTok (se identifica con «trill» o «musical_ly») convierte cualquier enlace a Google Play,
     incluido el «intent» de la v4, en la versión web de Play, que pide iniciar sesión. Allí no se redirige: se oculta el botón
     y se explica cómo salir a Chrome («⋯» → «Abrir en el navegador»). Desde Chrome, la página salta sola a la app de Play Store. */
(function () {
  var PUBLICADO = true;
  var PLAY = "https://play.google.com/store/apps/details?id=com.chickenfuss.game";
  var html = document.documentElement;
  var q = new URLSearchParams(location.search);
  var ok = /^[a-z0-9-]{1,40}$/;
  ["utm_source", "utm_campaign"].forEach(function (k) {
    var v = q.get(k);
    if (v && ok.test(v)) { PLAY += "&" + k + "=" + v; }
  });
  var ua = navigator.userAgent;
  var android = /Android/i.test(ua);
  var tiktok = /trill|musical_ly|BytedanceWebview/i.test(ua);
  if (PUBLICADO) {
    html.className += " publicado";
    if (android && !tiktok) { location.replace(PLAY); return; }
    document.addEventListener("DOMContentLoaded", function () {
      var a = document.getElementById("play");
      if (a) { a.href = PLAY; }
      if (!(android && tiktok)) { return; }
      if (a) { a.parentNode.hidden = true; }
      var main = document.querySelector("main");
      if (!main) { return; }
      var d = document.createElement("div");
      d.className = "aviso";
      d.innerHTML =
        '<p class="centro np"><span class="l-es"><b>Para descargarlo desde TikTok:</b><br>1. Pulsa <b>⋯</b> arriba a la derecha.<br>2. Elige <b class="nw">«Abrir en el navegador»</b>.</span>' +
        '<span class="l-en"><b>To download it from TikTok:</b><br>1. Tap <b>⋯</b> at the top right.<br>2. Choose <b class="nw">“Open in browser”</b>.</span></p>';
      main.insertBefore(d, main.firstChild);
    });
  }
})();
