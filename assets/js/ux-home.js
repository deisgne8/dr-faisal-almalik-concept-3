document.querySelector('.market-section .market-link[href="pages.html#analysis"]')?.setAttribute('href', 'pages.html#sample');
document.querySelectorAll('.market-home .market-columns a[href="pages.html#channel"]').forEach((link, index) => link.addEventListener('click', () => sessionStorage.setItem('faisal-channel', String(index))));

// Use a clear image placeholder for the dashboard preview.
const dashboardPreview = document.querySelector('.market-dashboard');
if (dashboardPreview) {
  dashboardPreview.setAttribute('role', 'img');
  dashboardPreview.setAttribute('aria-label', 'Subscriber dashboard image placeholder');
  dashboardPreview.classList.add('dashboard-image-placeholder');
  dashboardPreview.textContent = 'SUBSCRIBER DASHBOARD / IMAGE PLACEHOLDER';
}
