/* Match the homepage's pointer-following dotted banner effect. */
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('main#content .page.section').forEach(function (page) {
    var dots = document.createElement('div');
    dots.className = 'inner-banner-dots';
    dots.setAttribute('aria-hidden', 'true');
    page.append(dots);
    page.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;
      var rect = dots.getBoundingClientRect();
      var x = event.clientX - rect.left;
      var y = event.clientY - rect.top;
      dots.style.setProperty('--dot-x', x + 'px');
      dots.style.setProperty('--dot-y', y + 'px');
    });
    page.addEventListener('pointerleave', function () {
      dots.style.setProperty('--dot-x', '-300px');
      dots.style.setProperty('--dot-y', '-300px');
    });
  });
})();
