// Demo settings are local to this browser tab and do not affect a live service.
const pricingDefaults = { base: 999, quantity: [0, 5, 10, 15, 20], periods: [{ months: 1, discount: 0 }, { months: 6, discount: 10 }, { months: 12, discount: 20 }] };
const pricingKey = 'faisal-demo-pricing';
function validPricing(value) {
  return value && Number.isFinite(value.base) && value.base > 0 && value.base <= 1000000 && Array.isArray(value.quantity) && value.quantity.length === 5 && value.quantity.every(n => Number.isFinite(n) && n >= 0 && n <= 100) && Array.isArray(value.periods) && value.periods.length === 3 && value.periods.every(p => Number.isInteger(p.months) && p.months >= 1 && p.months <= 120 && Number.isFinite(p.discount) && p.discount >= 0 && p.discount <= 100);
}
let pricingSettings = pricingDefaults;
try { const saved = JSON.parse(sessionStorage.getItem(pricingKey) || 'null'); if (validPricing(saved)) pricingSettings = saved; } catch (_) {}
const periodKeys = ['Monthly (illustrative)', '6 months (illustrative)', 'Annual (illustrative)'];
function periodName(index) { const n = pricingSettings.periods[index].months; return n === 1 ? '1 month' : `${n} months`; }
function updatePricingLabels() {
  const select = document.getElementById('billing');
  periodKeys.forEach((key, i) => { const option = Array.from(select.options).find(o => o.value === key); if (option) option.textContent = periodName(i); });
  const base = pricingSettings.base.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const daily = (pricingSettings.base / 30).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  document.getElementById('package-price-note').textContent = `SAR ${base} per channel per month (SAR ${daily}/day; minimum one month). Quantity and billing-period discounts apply. VAT is 15%.`;
}
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('admin-pricing-form');
  const quantityInputs = [...form.querySelectorAll('[name="quantity"]')];
  const periods = [['admin-monthly-months','admin-monthly-discount'],['admin-six-months','admin-six-discount'],['admin-annual-months','admin-annual-discount']];
  const populate = () => { document.getElementById('admin-base').value = pricingSettings.base; quantityInputs.forEach((input, i) => input.value = pricingSettings.quantity[i]); periods.forEach(([months, discount], i) => { document.getElementById(months).value = pricingSettings.periods[i].months; document.getElementById(discount).value = pricingSettings.periods[i].discount; }); };
  function refresh(message) { updatePricingLabels(); populate(); updateView(); updatePackageSummary(); document.getElementById('admin-pricing-message').textContent = message; }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const next = { base: Number(document.getElementById('admin-base').value), quantity: quantityInputs.map(input => Number(input.value)), periods: periods.map(([months, discount]) => ({ months: Number(document.getElementById(months).value), discount: Number(document.getElementById(discount).value) })) };
    if (!validPricing(next)) { document.getElementById('admin-pricing-message').textContent = 'Check the values and try again.'; return; }
    pricingSettings = next; try { sessionStorage.setItem(pricingKey, JSON.stringify(next)); } catch (_) {}
    refresh('Demo settings saved for this browser tab.');
  });
  document.getElementById('admin-pricing-reset').addEventListener('click', () => { pricingSettings = pricingDefaults; try { sessionStorage.removeItem(pricingKey); } catch (_) {} refresh('Supplied pricing restored for this browser tab.'); });
  populate(); updatePricingLabels(); updateView(); updatePackageSummary();
});
