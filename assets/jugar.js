/* Chicken Fuss · página /jugar/ (destino del QR de las camisetas y del enlace de las bios) · v3 · 23/12/2026
   - PUBLICADO = true desde el 23/12/2026: en Android salta sola a la ficha de Google Play; en iPhone u ordenador muestra el botón de descarga.
   - Etiqueta de campaña: si la dirección trae utm_source y utm_campaign (por ejemplo, /jugar/?utm_source=instagram&utm_campaign=bio-es),
     se pasan al enlace de Google Play para medirlas en Play Console. Solo se aceptan minúsculas, cifras y guiones (hasta 40); lo demás se ignora. */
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
  if (PUBLICADO) {
    html.className += " publicado";
    if (/Android/i.test(navigator.userAgent)) { location.replace(PLAY); return; }
    document.addEventListener("DOMContentLoaded", function () {
      var a = document.getElementById("play");
      if (a) { a.href = PLAY; }
    });
  }
})();
