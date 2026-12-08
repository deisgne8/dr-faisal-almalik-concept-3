// Prototype state lives only in this browser tab; it is not an account or backend.
const stateKey = 'faisal-wireframe-demo';
let demoState = {};
try { demoState = JSON.parse(sessionStorage.getItem(stateKey) || '{}'); } catch (_) { demoState = {}; }
if (demoState.application === 'more information requested') demoState.application = 'submitted';
const saveDemo = () => { try { sessionStorage.setItem(stateKey, JSON.stringify(demoState)); } catch (_) {} };
const byId = (id) => document.getElementById(id);
const packageForm = byId('package-form');
const billing = byId('billing');
const billingLabel = period => periodKeys.includes(period) ? periodName(periodKeys.indexOf(period)) : 'Not selected';

// Pricing supplied in the project brief; amounts are calculated in halalas.
function calculatePackagePrice(count, period) {
  const index = periodKeys.indexOf(period);
  if (count < 1 || count > 5 || index < 0) return null;
  const { months, discount: durationDiscount } = pricingSettings.periods[index];
  const quantityDiscount = pricingSettings.quantity[count - 1];
  const base = Math.round(pricingSettings.base * 100) * count * months;
  const afterQuantity = base * (100 - quantityDiscount) / 100;
  const subtotal = Math.round(afterQuantity * (100 - durationDiscount) / 100);
  const vat = Math.round(subtotal * 15 / 100);
  return { base, quantityDiscount, durationDiscount, quantitySaving: base - afterQuantity, durationSaving: afterQuantity - subtotal, subtotal, vat, total: subtotal + vat };
}
function renderPackagePrice(target, count, period, rowClass) {
  target.replaceChildren();
  const price = calculatePackagePrice(count, period);
  if (!price) { const message = document.createElement('p'); message.className = 'package-summary-note'; message.textContent = 'Select channels and a billing period to see your total.'; target.append(message); return; }
  const money = amount => `SAR ${(amount / 100).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
  const rows = [['Base price', money(price.base)], [`Channel discount (${price.quantityDiscount}%)`, `− ${money(price.quantitySaving)}`], [`Period discount (${price.durationDiscount}%)`, `− ${money(price.durationSaving)}`], ['Subtotal (excl. VAT)', money(price.subtotal)], ['VAT (15%)', money(price.vat)], ['Total (incl. VAT)', money(price.total)]];
  rows.forEach(([label, value], index) => {
    const row = document.createElement('div'); row.className = `${rowClass}${index === rows.length - 1 ? ' price-total' : ''}`;
    const name = document.createElement('span'); name.textContent = label;
    const amount = document.createElement('strong'); amount.textContent = value;
    row.append(name, amount); target.append(row);
  });
}

function updateView() {
  const channels = demoState.channels || [];
  const activeChannels = demoState.activeChannels || (demoState.subscribed ? channels : []);
  const currentChannel = ['Illustrative stock A', 'Illustrative index B', 'Illustrative stock C', 'Illustrative index D', 'Illustrative stock E'][Number(sessionStorage.getItem('faisal-channel') || 0)] || 'Illustrative stock A';
  const hasChannelAccess = !!demoState.subscribed && activeChannels.includes(currentChannel);
  const selection = byId('checkout-selection');
  selection.replaceChildren();
  if (channels.length) {
    const label = document.createElement('p'); label.className = 'checkout-detail-label'; label.textContent = `Selected channels (${channels.length})`;
    const list = document.createElement('ul'); list.className = 'checkout-channel-list';
    channels.forEach((channel) => { const item = document.createElement('li'); item.textContent = channel; list.append(item); });
    const period = document.createElement('div'); period.className = 'checkout-period';
    const periodLabel = document.createElement('span'); periodLabel.textContent = 'Billing period';
    const periodValue = document.createElement('strong'); periodValue.textContent = billingLabel(demoState.billing);
    period.append(periodLabel, periodValue); selection.append(label, list, period);
  } else {
    const empty = document.createElement('p'); empty.className = 'checkout-empty'; empty.textContent = 'No channels selected yet. Build a package to review your choices here.'; selection.append(empty);
  }
  const addingChannels = !!demoState.subscribed;
  const addedChannels = channels.filter(channel => !activeChannels.includes(channel));
  byId('checkout-price').hidden = addingChannels;
  byId('upgrade-summary').hidden = !addingChannels;
  byId('upgrade-actions').hidden = !addingChannels;
  byId('new-subscription-actions').hidden = addingChannels;
  document.querySelector('#checkout .checkout-details > .checkout-note').textContent = addingChannels && demoState.autoRenew === false ? 'Automatic renewal is currently off. Access and renewal terms require client confirmation.' : 'Packages renew automatically. Final renewal and cancellation terms require client confirmation.';
  if (addingChannels) {
    const price = calculatePackagePrice(channels.length, demoState.billing);
    const amount = price ? `SAR ${(price.total / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'Unavailable';
    const summary = byId('upgrade-summary'); summary.replaceChildren();
    [['Currently subscribed', activeChannels.join(', ') || 'None'], ['Channels to add', addedChannels.join(', ') || 'No new channels selected'], ['Current charge', 'To be confirmed'], ['Full-period package illustration (incl. VAT)', amount]].forEach(([label, value]) => { const row = document.createElement('div'); row.className = 'checkout-pricing'; const name = document.createElement('span'); name.textContent = label; const text = document.createElement('strong'); text.textContent = value; row.append(name, text); summary.append(row); });
    const note = document.createElement('p'); note.className = 'checkout-note'; note.textContent = 'The full-period illustration is not the amount due now. Proration, timing and the actual charge require client confirmation.'; summary.append(note);
    byId('simulate-upgrade').disabled = !addedChannels.length;
  } else { renderPackagePrice(byId('checkout-price'), channels.length, demoState.billing, 'checkout-pricing'); }
  const dashboardChannels = byId('dashboard-channels');
  dashboardChannels.replaceChildren();
  const dashboardSelection = demoState.subscribed ? activeChannels : channels;
  if (dashboardSelection.length) {
    const list = document.createElement('ul'); list.className = 'dashboard-channel-list';
    dashboardSelection.forEach((channel) => { const item = document.createElement('li'); const link = document.createElement('a'); link.href = '#channel'; link.dataset.openChannel = channel; link.textContent = channel; item.append(link); list.append(item); });
    dashboardChannels.append(list);
  } else {
    dashboardChannels.textContent = 'No channels selected yet. Build a package to choose your channels.';
  }
  document.querySelector('.dashboard-channel-copy .button').textContent = demoState.subscribed ? 'Add channels' : channels.length ? 'Edit selection' : 'Choose channels';
  byId('subscription-page-status').textContent = demoState.subscribed ? 'Demo subscription active' : 'No active subscription';
  byId('subscription-page-channels').textContent = dashboardSelection.length ? dashboardSelection.join(', ') : 'No channels selected';
  byId('subscription-page-period').textContent = billingLabel(demoState.billing);
  const subscriptionPrice = calculatePackagePrice(dashboardSelection.length, demoState.billing);
  byId('subscription-page-price').textContent = demoState.subscribed && subscriptionPrice ? `SAR ${(subscriptionPrice.total / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'No active subscription';
  byId('subscription-page-price').previousElementSibling.textContent = demoState.demoUpgradePendingTerms ? 'Full-period illustration (not amount paid)' : 'Total including VAT';
  byId('application-status').textContent = demoState.application === 'approved' ? 'Demonstration status: approved.' : demoState.application === 'submitted' ? 'Demonstration status: submitted for review.' : 'No demonstration application submitted.';
  // Keep the journey in step with the demonstration application, including payment.
  const journeyStep = demoState.subscribed ? 3 : demoState.application === 'approved' ? 2 : demoState.application === 'submitted' ? 1 : 0;
  document.querySelectorAll('#status .application-steps li').forEach((item, index) => {
    const state = index < journeyStep ? 'complete' : index === journeyStep ? 'current' : 'upcoming';
    item.dataset.stepState = state;
    if (state === 'current') item.setAttribute('aria-current', 'step'); else item.removeAttribute('aria-current');
    const number = item.querySelector('.application-step-number');
    number.textContent = state === 'complete' ? '✓' : String(index + 1).padStart(2, '0');
    number.setAttribute('aria-hidden', 'true');
    let label = item.querySelector('.application-step-state');
    if (!label) { label = document.createElement('span'); label.className = 'application-step-state'; item.querySelector('div').prepend(label); }
    label.textContent = state === 'complete' ? 'Completed' : state === 'current' ? 'Current step' : 'Upcoming';
  });
  byId('admin-status').textContent = `Demonstration status: ${demoState.application || 'not submitted'}`;
  const statusPayment = document.querySelector('#status .button-row a[href="#payment"]');
  if (statusPayment) statusPayment.hidden = demoState.application !== 'approved';
  const channelNotice = document.querySelector('#channel .notice');
  channelNotice.replaceChildren();
  channelNotice.append(document.createTextNode(hasChannelAccess ? 'Demonstration subscriber access: active. ' : 'Subscriber access: locked for this channel. '));
  const link = document.createElement('a');
  link.href = hasChannelAccess ? '#analysis' : '#package';
  link.textContent = hasChannelAccess ? 'View analysis' : 'Choose a package';
  channelNotice.append(link);
  const analysisNotice = document.querySelector('#analysis .notice');
  analysisNotice.replaceChildren();
  analysisNotice.append(document.createTextNode(hasChannelAccess ? 'Demonstration subscriber access is active. Example analysis is shown below.' : 'This analysis is available to subscribers of this channel. '));
  if (!hasChannelAccess) {
    const link = document.createElement('a'); link.href = '#package'; link.textContent = 'Explore packages'; analysisNotice.append(link);
  }
  renderPreferenceConfirmation();
}

function renderPreferenceConfirmation() {
  const ranking = demoState.ranking || [];
  byId('survey-confirmation').querySelector('h1').textContent = ranking.length ? 'Preferences submitted.' : 'Your preferences.';
  byId('preference-summary-title').textContent = ranking.length ? 'Your ranked assets' : 'No preferences submitted yet';
  byId('preference-summary-copy').textContent = ranking.length ? 'Your selections are saved for this browser session.' : 'Complete the preference survey to rank your example assets.';
  const list = byId('preference-summary-list'); list.replaceChildren();
  ranking.forEach(asset => { const item = document.createElement('li'); const label = document.createElement('span'); label.textContent = asset; item.append(label); list.append(item); });
  byId('survey-confirmation').querySelector('.preference-actions a[href="#survey"]').textContent = ranking.length ? 'Edit preferences →' : 'Complete survey →';
}

packageForm.querySelectorAll('[name=channel]').forEach((input) => { input.checked = (demoState.channels || []).includes(input.value); });
if (demoState.billing) billing.value = demoState.billing;
packageForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const channels = [...packageForm.querySelectorAll('[name=channel]:checked')].map((input) => input.value);
  if (channels.length < 1 || channels.length > 5) { byId('package-error').textContent = 'Choose between one and five channels.'; return; }
  const activeChannels = demoState.activeChannels || (demoState.subscribed ? demoState.channels || [] : []);
  if (demoState.subscribed && activeChannels.some(channel => !channels.includes(channel))) { byId('package-error').textContent = 'Existing channels cannot be replaced during an active subscription.'; return; }
  byId('package-error').textContent = '';
  demoState.channels = channels; demoState.billing = billing.value; saveDemo(); updateView(); location.href = 'package-review.html#checkout';
});
byId('kyc-form').addEventListener('submit', (event) => { event.preventDefault(); demoState.application = 'submitted'; saveDemo(); updateView(); location.hash = '#status'; });
byId('demo-approve').addEventListener('click', () => { demoState.application = 'approved'; saveDemo(); updateView(); });
byId('demo-subscribe').addEventListener('click', () => {
  if (!demoState.channels?.length) { location.hash = '#package'; return; }
  const price = calculatePackagePrice(demoState.channels.length, demoState.billing);
  demoState.subscribed = true; demoState.demoPaymentFailed = false; demoState.activeChannels = [...demoState.channels]; if (typeof demoState.autoRenew !== 'boolean') demoState.autoRenew = true;
  (demoState.demoInvoices ||= []).push({ channels: [...demoState.channels], period: billingLabel(demoState.billing), total: price ? price.total : null, breakdown: price, date: new Date().toISOString().slice(0,10), method: document.querySelector('[name="payment-method"]:checked')?.value || 'mada' });
  demoState.selectedInvoice = demoState.demoInvoices.length - 1; saveDemo(); updateView(); location.hash = '#payment-confirmation';
});
byId('survey-form').addEventListener('submit', (event) => { event.preventDefault(); demoState.preference = { asset: byId('asset').value, rank: byId('rank').value }; saveDemo(); updateView(); location.hash = '#survey-confirmation'; });
function filterArchive() {
  const query = byId('search').value.trim().toLowerCase();
  const format = byId('filter').value;
  let visible = 0;
  document.querySelectorAll('.archive-item').forEach((item) => {
    const matches = (format === 'All formats' || item.dataset.format === format) && item.textContent.toLowerCase().includes(query);
    item.hidden = !matches; if (matches) visible++;
  });
  byId('archive-empty').hidden = visible > 0;
}
byId('filter').addEventListener('change', filterArchive);
byId('search').addEventListener('input', filterArchive);
updateView();
