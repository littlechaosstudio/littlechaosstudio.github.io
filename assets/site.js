/* Little Chaos Studio · idioma de la web · v1 · 28/11/2026
   Elige español o inglés según el navegador (o la elección guardada) y permite cambiarlo.
   Sin JavaScript se muestran los dos idiomas. */
(function () {
  var html = document.documentElement;
  var guardado = null;
  try { guardado = localStorage.getItem("lcs_idioma"); } catch (e) {}
  var param = (location.search.match(/[?&]lang=(es|en)\b/) || [])[1];
  var nav = (navigator.language || "en").toLowerCase().indexOf("es") === 0 ? "es" : "en";
  aplicar(param || guardado || nav);

  function aplicar(l) {
    html.setAttribute("data-lang", l);
    html.setAttribute("lang", l);
    var t = html.getAttribute("data-title-" + l);
    if (t) document.title = t;
    var bs = document.querySelectorAll(".idioma button");
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", bs[i].getAttribute("data-l") === l ? "true" : "false");
  }

  document.addEventListener("DOMContentLoaded", function () {
    aplicar(html.getAttribute("data-lang"));
    var bs = document.querySelectorAll(".idioma button");
    for (var i = 0; i < bs.length; i++) {
      bs[i].addEventListener("click", function () {
        var l = this.getAttribute("data-l");
        try { localStorage.setItem("lcs_idioma", l); } catch (e) {}
        aplicar(l);
      });
    }
  });
})();
