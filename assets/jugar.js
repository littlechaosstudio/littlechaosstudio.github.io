/* Chicken Fuss · página /jugar/ (destino del QR de las camisetas) · v2 · 23/12/2026 (publicado)
   CUANDO EL JUEGO ESTÉ PUBLICADO EN GOOGLE PLAY: cambiar  false  por  true  en la línea de PUBLICADO.
   - Con false: la página dice «Muy pronto, gratis en Google Play».
   - Con true: en Android salta sola a la ficha de Google Play; en iPhone u ordenador muestra el botón de descarga. */
(function () {
  var PUBLICADO = true;
  var PLAY = "https://play.google.com/store/apps/details?id=com.chickenfuss.game";
  var html = document.documentElement;
  if (PUBLICADO) {
    html.className += " publicado";
    if (/Android/i.test(navigator.userAgent)) { location.replace(PLAY); }
  }
})();
