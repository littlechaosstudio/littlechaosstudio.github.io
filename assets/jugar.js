/* Chicken Fuss · página /jugar/ (destino del QR de las camisetas, de las bios y de los anuncios) · v4 · 25/12/2026
   - PUBLICADO = true desde el 23/12/2026: en Android salta sola a la ficha de Google Play; en iPhone u ordenador muestra el botón de descarga.
   - Etiqueta de campaña: si la dirección trae utm_source y utm_campaign (por ejemplo, /jugar/?utm_source=instagram&utm_campaign=bio-es),
     se pasan al enlace de Google Play para medirlas en Play Console. Solo se aceptan minúsculas, cifras y guiones (hasta 40); lo demás se ignora.
   - v4: dentro de la app de TikTok, el navegador interno abre la versión web de Google Play (en inglés y pidiendo iniciar sesión).
     Allí se usa un enlace «intent» que abre la app de Play Store, y la página añade un aviso para abrirla en el navegador si no salta. */
(function () {
  var PUBLICADO = true;
  var ID = "com.chickenfuss.game";
  var PLAY = "https://play.google.com/store/apps/details?id=" + ID;
  var html = document.documentElement;
  var q = new URLSearchParams(location.search);
  var ok = /^[a-z0-9-]{1,40}$/;
  var utm = "";
  ["utm_source", "utm_campaign"].forEach(function (k) {
    var v = q.get(k);
    if (v && ok.test(v)) { utm += "&" + k + "=" + v; }
  });
  PLAY += utm;
  var ua = navigator.userAgent;
  var android = /Android/i.test(ua);
  var tiktok = /musical_ly|BytedanceWebview|TikTok|trill_/i.test(ua);
  var INTENT = "intent://details?id=" + ID + utm + "#Intent;scheme=market;package=com.android.vending;end";
  if (PUBLICADO) {
    html.className += " publicado";
    if (android && !tiktok) { location.replace(PLAY); return; }
    if (android && tiktok) { location.href = INTENT; }
    document.addEventListener("DOMContentLoaded", function () {
      var a = document.getElementById("play");
      if (!a) { return; }
      a.href = (android && tiktok) ? INTENT : PLAY;
      if (android && tiktok) {
        var p = document.createElement("p");
        p.className = "aviso";
        p.innerHTML = '<span class="l-es">¿No se abre Google Play? Pulsa <b>⋯</b> arriba a la derecha y elige <b class="nw">«Abrir en el navegador»</b>.</span>' +
          '<span class="l-en">Google Play doesn’t open? Tap <b>⋯</b> at the top right and choose <b class="nw">“Open in browser”</b>.</span>';
        a.parentNode.parentNode.appendChild(p);
      }
    });
  }
})();
