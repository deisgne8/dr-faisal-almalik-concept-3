/* Add decorative imagery without moving any flow controls or headings. */
window.addEventListener('load', function () {
  document.querySelectorAll('main .page').forEach(function (page) {
    var heading = page.querySelector(':scope > h1') || (page.id === 'admin-content' && page.querySelector(':scope > h2'));
    if (!heading || page.querySelector(':scope > .brand-hero-visual')) return;
    var visual = document.createElement('div');
    visual.className = 'brand-hero-visual';
    visual.setAttribute('aria-hidden', 'true');
    heading.insertAdjacentElement('afterend', visual);
    if (page.id === 'admin-content' && !page.querySelector(':scope > .breadcrumbs')) {
      var nav = document.createElement('nav');
      nav.className = 'breadcrumbs';
      nav.setAttribute('aria-label', 'Breadcrumb');
      nav.innerHTML = '<ol><li><a href="../index.html">Home</a></li><li><a href="#admin">Admin dashboard</a></li><li aria-current="page">Content management</li></ol>';
      visual.insertAdjacentElement('afterend', nav);
    }
  });
});
