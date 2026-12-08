/* Pointer clicks should not leave extra focus rings; keyboard focus remains visible. */
(() => {
  const root = document.documentElement;
  document.addEventListener('pointerdown', () => root.classList.add('using-pointer'), true);
  document.addEventListener('keydown', event => {
    if (!event.metaKey && !event.ctrlKey && !event.altKey) root.classList.remove('using-pointer');
  }, true);
})();
