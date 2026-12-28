// Mobile menu toggle
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// Count taps on call buttons as GoatCounter events (no cookies, no personal data)
document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
  if (!a || !window.goatcounter || !window.goatcounter.count) return;
  window.goatcounter.count({
    path: 'appel ' + location.pathname,
    title: 'Appel',
    event: true
  });
});
