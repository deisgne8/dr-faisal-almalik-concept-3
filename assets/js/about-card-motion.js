/* Match the homepage's pointer-responsive channel card motion. */
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('#about .about-details section').forEach((card) => {
    if (!card.hasAttribute('tabindex')) card.tabIndex = 0;
    card.addEventListener('pointermove', (event) => {
      if (reducedMotion.matches || event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.setProperty('--about-ry', (x * 10).toFixed(2) + 'deg');
      card.style.setProperty('--about-rx', (-y * 10).toFixed(2) + 'deg');
    });
    const reset = () => {
      card.style.setProperty('--about-ry', '0deg');
      card.style.setProperty('--about-rx', '0deg');
    };
    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointercancel', reset);
    reducedMotion.addEventListener('change', reset);
  });
})();
