// Cambia entre español e inglés y recuerda la elección.
(function () {
  var guardado = localStorage.getItem('idioma');
  var idioma = guardado || ((navigator.language || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  function poner(i) {
    document.documentElement.dataset.idioma = i;
    document.documentElement.lang = i;
    var b = document.getElementById('idioma');
    if (b) b.textContent = i === 'es' ? 'English' : 'Español';
  }
  poner(idioma);
  document.addEventListener('DOMContentLoaded', function () {
    poner(idioma);
    var b = document.getElementById('idioma');
    if (b) b.addEventListener('click', function () {
      idioma = idioma === 'es' ? 'en' : 'es';
      localStorage.setItem('idioma', idioma);
      poner(idioma);
    });
  });
})();

// Parallax: cada capa con data-parallax se mueve a su propia velocidad.
document.addEventListener('DOMContentLoaded', function () {
  var capas = [].slice.call(document.querySelectorAll('[data-parallax]'));
  var quieto = matchMedia('(prefers-reduced-motion: reduce)'), pedido = false;
  function mover() {
    pedido = false;
    capas.forEach(function (c) { c.style.translate = quieto.matches ? '' : '0 ' + (scrollY * Number(c.dataset.parallax)).toFixed(1) + 'px'; });
  }
  addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(mover); } }, { passive: true });
  mover();
});
