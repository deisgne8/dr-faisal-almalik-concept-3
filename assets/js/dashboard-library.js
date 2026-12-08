/* Navigation for the dashboard's existing sections and pages. */
(function () {
  var layout = document.querySelector('#dashboard .dashboard-layout');
  var main = layout && layout.querySelector('.dashboard-main');
  if (!main || layout.querySelector('.dashboard-library-nav')) return;
  var nav = document.createElement('nav');
  nav.className = 'dashboard-library-nav';
  nav.setAttribute('aria-label', 'Dashboard navigation');
  nav.innerHTML = '<p class="dashboard-library-label">My dashboard</p>' +
    '<button type="button" aria-pressed="false" data-dashboard-target="analysis">Discover</button>' +
    '<button type="button" class="dashboard-library-current" aria-pressed="true" data-dashboard-target="channels">My channels</button>' +
    '<a href="analysis-archive.html#archive">Analysis archive</a>' +
    '<a href="questions-clarifications.html#questions">Questions</a>' +
    '<a href="subscription-management.html#subscription">Subscription</a>' +
    '<a href="subscriber-dashboard.html#account">My account</a>';
  nav.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-dashboard-target]');
    if (!button) return;
    nav.querySelectorAll('button[data-dashboard-target]').forEach(function (item) {
      var selected = item === button;
      item.classList.toggle('dashboard-library-current', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    var destination = button.dataset.dashboardTarget === 'channels' ? main.querySelector('.dashboard-block:not(.dashboard-analysis)') : main.querySelector('.dashboard-analysis');
    if (destination) destination.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'});
  });
  var header = document.createElement('div');
  header.className = 'dashboard-workspace-header';
  header.innerHTML = '<div><strong>My dashboard</strong></div>' +
    '<a href="account.html#account">My account <span aria-hidden="true">→</span></a>';
  layout.insertBefore(header, main);
  layout.insertBefore(nav, main);
})();
