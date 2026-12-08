/* Shared phone waveform; animate only when each preview is visible. */
(() => {
  const heights = [18, 28, 42, 64, 92, 56, 36, 24, 18, 30, 48, 66, 40, 24, 16];
  const previews = [
    ['#sample .sample-device-column', '.sample-wave'],
    ['#channel .channel-feature-visual', '.channel-sample-wave']
  ];
  previews.forEach(([containerSelector, waveSelector]) => {
    const container = document.querySelector(containerSelector);
    const wave = container?.querySelector(waveSelector);
    if (!wave) return;
    const bars = document.createDocumentFragment();
    for (let index = 0; index < 66; index++) {
      const bar = document.createElement('i');
      bar.style.setProperty('--wave-height', `${heights[index % heights.length]}px`);
      bar.style.setProperty('--wave-delay', `${-((index * .137) % 2.5).toFixed(2)}s`);
      bar.style.setProperty('--wave-duration', `${(1.35 + (index % 7) * .14).toFixed(2)}s`);
      bars.appendChild(bar);
    }
    wave.replaceChildren(bars);
    if (!('IntersectionObserver' in window)) { container.classList.add('wave-visible'); return; }
    new IntersectionObserver(entries => {
      container.classList.toggle('wave-visible', entries[0].isIntersecting);
    }, { threshold: .1 }).observe(container);
  });
})();
