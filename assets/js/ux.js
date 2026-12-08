/* Interactive UX prototype. State is temporary and never verifies identity or takes payment. */
const ux = document.querySelector.bind(document);
const uxAll = (selector) => [...document.querySelectorAll(selector)];
const uxState = () => demoState;
const uxSave = state => { Object.assign(demoState, state); saveDemo(); };
const labels = ['Illustrative stock A', 'Illustrative index B', 'Illustrative stock C', 'Illustrative index D', 'Illustrative stock E'];
const route = hash => { const entries = { '#kyc': 'kyc-verification.html#kyc', '#checkout': 'package-review.html#checkout' }; if (entries[hash]) location.href = entries[hash]; else location.hash = hash; };
const create = (tag, html, cls) => { const node = document.createElement(tag); node.innerHTML = html; if (cls) node.className = cls; return node; };

// Reflect the current selections and supplied pricing rules.
function updatePackageSummary() {
  const count = uxAll('#package-form [name=channel]:checked').length;
  ux('#package-count').textContent = `${count} / 5`;
  ux('#package-period').textContent = billingLabel(ux('#billing').value);
  renderPackagePrice(ux('#package-price'), count, ux('#billing').value, 'package-summary-row');
  if (uxState().subscribed) { const note = document.createElement('p'); note.className = 'package-summary-note'; note.textContent = 'Full-period package illustration only; the addition charge and proration are to be confirmed.'; ux('#package-price').prepend(note); }
  ux('.package-next p').textContent = uxState().subscribed ? 'Review your channel addition. Existing channels and the billing period stay unchanged.' : 'Review your choices before continuing to registration or sign-in.';
}
ux('#package-form').addEventListener('change', updatePackageSummary);
updatePackageSummary();

const sample = create('section', '<p class="eyebrow">PUBLIC SAMPLE / ILLUSTRATIVE</p><h1>How a channel update could look.</h1><p>This example shows the structure of an update; it does not contain a market view or recommendation.</p><div class="panel"><h2>Context and questions</h2><p>An update could introduce the asset, explain which developments are being considered and set out the context for readers. [Approved sample, sources and publication details require client confirmation.]</p><h3>Supporting notes</h3><p>Relevant sources and definitions would appear here, alongside the publication date. [To be confirmed.]</p></div><p><a class="button" href="#channel">Explore channels</a></p>', 'page section');
sample.id = 'sample'; ux('#analysis').before(sample);

const channel = ux('#channel');
const channelLabel = create('div', '<strong>Selected channel:</strong> <span id="channel-example"></span>', 'channel-selected');
channelLabel.setAttribute('aria-live', 'polite');
channel.querySelector('.channel-overview-copy .channel-kicker').after(channelLabel);
const channelNav = create('nav', '<span class="channel-nav-label">EXPLORE EXAMPLE CHANNELS</span><a href="#channel" data-channel="0">Stock A</a><a href="#channel" data-channel="1">Index B</a><a href="#channel" data-channel="2">Stock C</a><a href="#channel" data-channel="3">Index D</a><a href="#channel" data-channel="4">Stock E</a>', 'subnav channel-nav');
channel.querySelector('h1').after(channelNav);
function showChannel() {
  const selected = Number(sessionStorage.getItem('faisal-channel') || 0);
  const name = labels[selected] || labels[0];
  const shortName = name.replace(/^Illustrative /i, '');
  const isIndex = name.toLowerCase().includes('index');
  ux('#channel-title').textContent = `${isIndex ? 'Index' : 'Stock'} Channels`;
  ux('#channel-example').textContent = name;
  channel.querySelector('.channel-overview-copy h2').textContent = `Follow ${shortName}.`;
  channel.querySelector('.channel-overview-copy p:not(.channel-kicker)').textContent = `Explore written and video analysis, supporting notes, and updates for ${shortName}. This is example content.`;
  const featureTitle = channel.querySelector('.channel-feature-copy h3');
  featureTitle.textContent = `Exploring market context for ${shortName}`;
  channel.querySelector('.channel-feature-copy > p').textContent = `This example introduces the context and questions that an analysis of ${shortName} could explore.`;
  channel.querySelector('.channel-update h3').textContent = `An example update for ${shortName}`;
  channel.querySelector('.channel-update div > p').textContent = `An example of how a channel update could connect recent developments with the analysis.`;
  ux('#analysis > .eyebrow').textContent = `Analysis / ${name}`;
  channelNav.querySelectorAll('[data-channel]').forEach(link => {
    if (Number(link.dataset.channel) === selected) { link.setAttribute('aria-current', 'true'); link.setAttribute('aria-selected', 'true'); }
    else { link.removeAttribute('aria-current'); link.removeAttribute('aria-selected'); }
  });
}
channelNav.addEventListener('click', event => { const link = event.target.closest('[data-channel]'); if (link) { sessionStorage.setItem('faisal-channel', link.dataset.channel); showChannel(); updateView(); accessState(); } });
showChannel();

const analysis = ux('#analysis');
const protectedBody = create('div', '', 'protected-analysis');
const analysisHeading = analysis.querySelector('h2');
const analysisNote = analysis.querySelector('h3');
const analysisCopy = analysisHeading.nextElementSibling;
const noteCopy = analysisNote.nextElementSibling;
analysisHeading.before(protectedBody);
[analysisHeading, analysisCopy, analysisNote, noteCopy].forEach(node => protectedBody.appendChild(node));
const preview = create('p', 'Preview: This illustrative update introduces the subject and the questions to be explored.');
protectedBody.before(preview);
preview.className = 'analysis-preview';
const analysisLayout = create('div', '', 'analysis-layout');
const analysisMain = create('article', '', 'analysis-main');
const analysisSidebar = create('aside', '', 'analysis-sidebar');
analysisSidebar.setAttribute('aria-label', 'Analysis access and related content');
const accessNotice = analysis.querySelector('.notice');
const relatedLink = analysis.querySelector('a[href="#archive"]');
const previewLabel = create('p', 'ANALYSIS OVERVIEW', 'analysis-kicker');
const relatedTitle = create('h2', 'More from this channel');
const relatedCopy = create('p', 'Explore more analysis and updates in the channel archive.');
analysis.append(analysisLayout);
analysisLayout.append(analysisMain, analysisSidebar);
analysisMain.append(previewLabel, preview, protectedBody);
analysisSidebar.append(accessNotice, relatedTitle, relatedCopy, relatedLink);
function accessState() { const s = uxState(); const channel = labels[Number(sessionStorage.getItem('faisal-channel') || 0)] || labels[0]; const unlocked = !!s.subscribed && (s.activeChannels || s.channels || []).includes(channel); protectedBody.hidden = !unlocked; }
accessState();

// Keep entry points on the checkout path, even when the visitor signs in or registers.
const checkout = ux('#checkout');
const checkoutPayment = checkout.querySelector('a[href="#payment"]');
checkoutPayment.href = 'payment.html#payment';
checkoutPayment.className = 'button';
checkoutPayment.textContent = 'Continue to simulated payment';
const checkoutRegister = checkout.querySelector('a[href="#register"]');
const checkoutSignin = checkout.querySelector('a[href="#signin"]');
const checkoutStatus = create('a', 'View application status', 'text-link');
checkoutStatus.href = 'application-status.html#status';
checkout.querySelector('.button-row').append(checkoutStatus);
const checkoutHint = create('p', '');
checkout.querySelector('.button-row').before(checkoutHint);
function syncCheckout() {
  const s = uxState();
  const ready = !!s.signedIn && s.application === 'approved' && !!s.channels?.length && !!s.billing;
  checkoutPayment.hidden = !ready;
  checkoutRegister.hidden = !!s.signedIn;
  checkoutSignin.hidden = !!s.signedIn;
  checkoutStatus.hidden = !s.signedIn || ready;
  checkout.querySelector('#new-subscription-actions h2').textContent = ready ? 'Continue to payment' : s.signedIn ? 'Check your verification' : 'Continue to your account';
  checkout.querySelector('#new-subscription-actions > p').textContent = ready ? 'Your demonstration application is approved. Continue with your selected package.' : s.signedIn ? 'Complete verification and wait for simulated approval before payment.' : 'Register or sign in to continue with your package.';
  checkoutHint.textContent = 'Demonstration only: no personal information or payment is sent.';
}

const signForm = ux('#signin form');
const registerForm = ux('#register form');
const demoNotice = '<p class="notice">Prototype only. Use fictional details; no account is created or authenticated.</p>';
signForm.insertAdjacentHTML('afterbegin', '<p class="signin-preview-note">Preview only. Do not enter real credentials.</p>'); registerForm.insertAdjacentHTML('beforebegin', demoNotice);
ux('#profile form').insertAdjacentHTML('beforebegin', '<p class="notice">Prototype only. Changes are not saved; use fictional details.</p>');
signForm.addEventListener('submit', event => { event.preventDefault(); const s = uxState(); s.signedIn = true; uxSave(s); route(s.channels?.length ? '#status' : '#dashboard'); });
registerForm.addEventListener('submit', event => { event.preventDefault(); const s = uxState(); s.signedIn = true; uxSave(s); route('#kyc'); });
ux('#profile form').addEventListener('submit', event => { event.preventDefault(); alert('Demonstration only: profile changes were not saved.'); route('#account'); });
ux('#contact form').addEventListener('submit', event => { event.preventDefault(); route('#contact-confirmation'); });
ux('#status .button-row').insertAdjacentHTML('afterbegin', '<a class="button" href="#payment">Continue to simulated payment</a>');
ux('#status .button-row a[href="#package"]').textContent = 'Edit package';
const payment = ux('#demo-subscribe');
payment.addEventListener('click', event => {
  const s = uxState();
  if (s.subscribed) {
    event.stopImmediatePropagation();
    route('#checkout');
    return;
  }
  if (!s.signedIn || s.application !== 'approved') {
    event.stopImmediatePropagation();
    ux('#payment .notice').textContent = 'Complete simulated sign-in and approval before continuing. No payment is collected.';
    route(!s.signedIn ? '#signin' : '#status');
  }
}, true);

// Rank five illustrative assets, as described in the project brief.
const rankNames = ['First', 'Second', 'Third', 'Fourth', 'Fifth'];
const surveyForm = ux('#survey-form');
surveyForm.innerHTML = '<fieldset><legend>Rank illustrative assets</legend><p>Choose each example asset once, in order of preference.</p><div id="survey-rank-fields"></div><p id="rank-error" role="alert"></p></fieldset><button class="button">Submit preferences</button>';
const rankFields = ux('#survey-rank-fields');
rankNames.forEach((name, index) => {
  const label = document.createElement('label'); label.htmlFor = `rank-${index}`; label.textContent = `${name} preference`;
  const select = document.createElement('select'); select.id = `rank-${index}`; select.required = true;
  const placeholder = document.createElement('option'); placeholder.value = ''; placeholder.textContent = 'Select an asset'; select.append(placeholder);
  labels.forEach(asset => { const option = document.createElement('option'); option.value = asset; option.textContent = asset; select.append(option); });
  if (uxState().ranking?.[index]) select.value = uxState().ranking[index];
  rankFields.append(label, select);
});
surveyForm.addEventListener('submit', event => {
  event.preventDefault(); event.stopImmediatePropagation();
  const ranking = rankNames.map((_, index) => ux(`#rank-${index}`).value);
  if (new Set(ranking).size !== ranking.length) { ux('#rank-error').textContent = 'Choose a different asset for each rank.'; return; }
  const s = uxState(); s.ranking = ranking; uxSave(s);
  renderPreferenceConfirmation();
  route('#survey-confirmation');
}, true);

function refreshUx() {
  const s = uxState();
  updateView();
  syncCheckout();
  ux('#dashboard-status').textContent = s.subscribed ? 'Demo subscription active' : 'No active subscription';
  ux('#dashboard-subscription').textContent = s.subscribed ? `Illustrative subscription active · ${billingLabel(s.billing)}` : 'No active demonstration subscription. Build a package to see your options.';
  accessState();
  const map = { sample:'channel', analysis:'channel', archive:'channel', package:'channel', checkout:'channel', payment:'channel', register:'signin', kyc:'signin', status:'signin', 'admin-review':'signin', survey:'dashboard', account:'dashboard', profile:'dashboard', subscription:'dashboard', 'billing-history':'dashboard' };
  const section = location.hash.slice(1); const parent = map[section] || section;
  uxAll('.primary-nav .nav-link').forEach(link => { const active = link.hash === `#${parent}`; link.classList.toggle('is-active', active); if (active) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current'); });
}
window.addEventListener('hashchange', refreshUx);
refreshUx();
