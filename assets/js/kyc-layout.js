/* Organize the existing KYC controls without changing verification behavior. */
window.addEventListener('load', function () {
  var section = document.getElementById('kyc');
  var form = document.getElementById('kyc-form');
  if (!section || !form || section.querySelector('.kyc-workspace')) return;
  var intro = section.querySelector(':scope > .kyc-intro');
  var notice = section.querySelector(':scope > .kyc-demo-notice');
  if (intro && notice) {
    var introPanel = document.createElement('div');
    introPanel.className = 'kyc-intro-panel';
    intro.before(introPanel);
    introPanel.append(intro, notice);
  }
  var fields = Array.from(form.querySelectorAll(':scope > fieldset'));
  if (!fields.length) return;
  var workspace = document.createElement('div');
  workspace.className = 'kyc-workspace';
  var nav = document.createElement('nav');
  nav.className = 'kyc-step-nav';
  nav.setAttribute('aria-label', 'Verification steps');
  var heading = document.createElement('h2');
  heading.textContent = section.querySelector(':scope > h1').textContent;
  nav.appendChild(heading);
  var buttons = fields.map(function (fieldset) {
    var button = document.createElement('button');
    button.type = 'button';
    button.textContent = fieldset.querySelector('legend').textContent.trim();
    button.addEventListener('click', function () {
      fieldset.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      fieldset.setAttribute('tabindex', '-1');
      fieldset.focus({ preventScroll: true });
    });
    nav.appendChild(button);
    return button;
  });
  form.before(workspace);
  workspace.append(nav, form);
  var language = document.getElementById('kyc-language');
  if (language) language.addEventListener('change', function () {
    buttons.forEach(function (button, index) { button.textContent = fields[index].querySelector('legend').textContent.trim(); });
    heading.textContent = section.querySelector(':scope > h1').textContent;
    nav.dir = form.dir;
    nav.lang = form.lang;
  });
});
