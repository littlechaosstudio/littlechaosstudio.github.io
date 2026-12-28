/* Little Chaos Studio · /jugar/ redirige a chickenfuss.com/jugar/ · v1 · 28/12/2026
   Conserva utm_source y utm_campaign (mismas reglas que jugar.js: minúsculas, cifras y guiones, hasta 40). */
(function () {
  var q = new URLSearchParams(location.search), ok = /^[a-z0-9-]{1,40}$/, p = [];
  ["utm_source", "utm_campaign"].forEach(function (k) { var v = q.get(k); if (v && ok.test(v)) { p.push(k + "=" + v); } });
  location.replace("https://chickenfuss.com/jugar/" + (p.length ? "?" + p.join("&") : ""));
})();
