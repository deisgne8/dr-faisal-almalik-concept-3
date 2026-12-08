/* Organize the existing content editor inside a dashboard-style workspace. */
(() => {
  const page = document.querySelector('#admin-content');
  const layout = page?.querySelector(':scope > .wf-layout');
  if (!layout || page.querySelector('.editor-workspace')) return;
  const workspace = document.createElement('div'); workspace.className = 'editor-workspace';
  const header = document.createElement('header'); header.className = 'editor-workspace-header';
  const title = document.createElement('strong'); title.textContent = 'Content management';
  const badge = document.createElement('span'); badge.textContent = 'Demonstration';
  header.append(title, badge);
  layout.before(workspace); workspace.append(header, layout);
})();
