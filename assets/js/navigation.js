const menuButton = document.querySelector('.menu-toggle');
const primaryNavigation = document.querySelector('.primary-nav');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  primaryNavigation.classList.remove('is-open');
}

function updateActiveNavigation() {
  const currentHash = location.hash;
  document.querySelectorAll('.primary-nav .nav-link').forEach((link) => {
    const active = currentHash && link.hash === currentHash && link.pathname === location.pathname;
    link.classList.toggle('is-active', Boolean(active));
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

if (menuButton && primaryNavigation) {
  document.querySelector('.skip-link')?.addEventListener('click', (event) => {
    const activePage = document.querySelector('.page:target');
    if (activePage) {
      event.preventDefault();
      activePage.setAttribute('tabindex', '-1');
      activePage.focus();
    }
  });
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    primaryNavigation.classList.toggle('is-open', open);
  });
  primaryNavigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
  window.addEventListener('hashchange', updateActiveNavigation);
  // Each hash represents a full view; keep its header visible after navigation.
  window.addEventListener('hashchange', () => {
    if (document.querySelector('.page:target')) requestAnimationFrame(() => window.scrollTo(0, 0));
  });
  updateActiveNavigation();
}

// Each hash represents an inner page; show its place in the site after the banner.
document.addEventListener('DOMContentLoaded', () => {
  const pages = {
    about: ['About'], channel: ['Channels'], sample: ['Channels', 'Sample analysis'],
    analysis: ['Channels', 'Analysis detail'], archive: ['Channels', 'Analysis archive'],
    package: ['Build a package'], checkout: ['Build a package', 'Review package'],
    'upgrade-payment': ['My account', 'Subscription', 'Review addition payment'], 'upgrade-confirmation': ['My account', 'Subscription', 'Channel addition'], payment: ['Build a package', 'Review package', 'Payment'], 'payment-confirmation': ['Build a package', 'Payment confirmation'], 'payment-failed': ['Build a package', 'Payment failed'], invoice: ['My account', 'Billing history', 'Invoice'],
    signin: ['Sign in'], register: ['Create account'], kyc: ['Create account', 'Verification'], 'kyc-document': ['Create account', 'Verification', 'Signed document preview'],
    status: ['Create account', 'Application status'], 'admin-review': ['Create account', 'Application status', 'Admin review'], 'admin-pricing': ['Pricing settings'],
    dashboard: ['Dashboard'], survey: ['Dashboard', 'Preference survey'],
    'survey-confirmation': ['Dashboard', 'Preference survey', 'Confirmation'],
    account: ['My account'], profile: ['My account', 'Profile'],
    subscription: ['My account', 'Subscription'], 'billing-history': ['My account', 'Billing history'],
    contact: ['Contact'], 'contact-confirmation': ['Contact', 'Confirmation'],
    questions: ['Dashboard', 'Ask a question'], clarifications: ['Dashboard', 'General clarifications'],
    'cancel-renewal': ['My account', 'Subscription', 'Turn off renewal'], 'nonrenewal-survey': ['My account', 'Subscription', 'Optional feedback'],
    admin: ['Admin dashboard'], 'admin-questions': ['Admin dashboard', 'Subscriber questions'], 'admin-feedback': ['Admin dashboard', 'Non-renewal feedback'], 'admin-content': ['Admin dashboard', 'Content management'], 'voice-workflow': ['Admin dashboard', 'Content management', 'Voice workflow'], 'admin-portability': ['Admin dashboard', 'Ownership and portability'],
    terms: ['Terms & conditions'], privacy: ['Privacy policy'], risk: ['Market risk disclaimer']
  };
  const destinations = { 'Channels':'#channel', 'Build a package':'#package', 'Review package':'package-review.html#checkout', 'Create account':'#register', 'Verification':'kyc-verification.html#kyc', 'Application status':'#status', 'Dashboard':'#dashboard', 'Preference survey':'#survey', 'My account':'#account', 'Subscription':'#subscription', 'Billing history':'#billing-history', 'Admin dashboard':'#admin', 'Content management':'#admin-content', 'Contact':'contact.html#contact' };
  Object.entries(pages).forEach(([id, labels]) => {
    const page = document.getElementById(id);
    const heading = page?.querySelector(':scope > h1');
    if (!heading) return;
    const nav = document.createElement('nav'); nav.className = 'breadcrumbs'; nav.setAttribute('aria-label', 'Breadcrumb');
    const list = document.createElement('ol');
    const home = document.createElement('li'); const homeLink = document.createElement('a');
    homeLink.href = '../index.html'; homeLink.textContent = 'Home'; home.append(homeLink); list.append(home);
    labels.forEach((label, index) => {
      const item = document.createElement('li');
      if (index < labels.length - 1 && destinations[label]) {
        const link = document.createElement('a'); link.href = destinations[label]; link.textContent = label; item.append(link);
      } else { item.textContent = label; item.setAttribute('aria-current', 'page'); }
      list.append(item);
    });
    nav.append(list); heading.after(nav);
  });
});
