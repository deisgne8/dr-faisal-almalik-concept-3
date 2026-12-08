/* Reorganize the existing admin overview without changing its demo flows. */
(() => {
  const section = document.querySelector('#admin');
  const grid = section?.querySelector(':scope > .wf-grid');
  const lead = section?.querySelector(':scope > .wf-lead');
  const note = section?.querySelector(':scope > .wf-note');
  if (!grid || !lead || !note || section.querySelector('.admin-workspace')) return;
  const pages = [
    ['Subscriber questions', 'admin-questions.html#admin-questions'],
    ['Content management', 'admin-content-management.html#admin-content'],
    ['Non-renewal feedback', 'admin-feedback.html#admin-feedback'],
    ['Compliance review', 'admin-review.html#admin-review'],
    ['Pricing settings', 'admin-pricing.html#admin-pricing'],
    ['Platform portability', 'admin-portability.html#admin-portability']
  ];
  const workspace = document.createElement('div');
  workspace.className = 'admin-workspace';
  const header = document.createElement('header');
  header.className = 'admin-workspace-header';
  const title = document.createElement('strong'); title.textContent = 'Admin dashboard';
  const badge = document.createElement('span'); badge.textContent = 'Demonstration';
  header.append(title, badge);
  const nav = document.createElement('nav'); nav.className = 'admin-workspace-nav'; nav.setAttribute('aria-label', 'Admin dashboard navigation');
  const navTitle = document.createElement('span'); navTitle.className = 'admin-nav-label'; navTitle.textContent = 'ADMIN WORKSPACE'; nav.append(navTitle);
  const overview = document.createElement('a'); overview.href = 'admin-dashboard.html#admin'; overview.textContent = 'Overview'; overview.setAttribute('aria-current', 'page'); nav.append(overview);
  pages.forEach(([name, href]) => { const link = document.createElement('a'); link.textContent = name; link.href = href; nav.append(link); });
  const main = document.createElement('div'); main.className = 'admin-workspace-main';
  const hero = document.createElement('div'); hero.className = 'admin-workspace-intro';
  const kicker = document.createElement('p'); kicker.className = 'admin-workspace-kicker'; kicker.textContent = 'ADMINISTRATION / OVERVIEW';
  const heading = document.createElement('h2'); heading.textContent = 'Manage your workspace.';
  hero.append(kicker, heading, lead, note);
  const gridHeading = document.createElement('h2'); gridHeading.className = 'admin-tools-heading'; gridHeading.textContent = 'Your admin tools';
  grid.querySelectorAll(':scope > a').forEach((link, index) => { if (pages[index]) link.href = pages[index][1]; });
  grid.before(workspace); main.append(hero, gridHeading, grid); workspace.append(header, nav, main);
})();
