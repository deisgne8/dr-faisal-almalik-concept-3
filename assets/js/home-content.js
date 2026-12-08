// Illustrative copy only; the client must confirm product and membership details.
const homeFaqAnswers = [
  'Choose one to five stock or index channels in the package builder. Your selected channels will appear together in your dashboard. [Launch channels require client confirmation.]',
  'Your package provides access to analysis for your selected channels. Video analysis is planned with Arabic audio, English dubbing and English subtitles. Subscribers may submit questions about published analysis; general clarifications may be shared with all subscribers.',
  'Choose a 1-, 6- or 12-month period. The base price is SAR 999 per channel per month, excluding VAT. Quantity and duration discounts apply before 15% VAT.',
  'You can add channels up to a total of five. Existing channels cannot be replaced during an active subscription.',
  'Yes. You can turn off automatic renewal in your subscription settings. An optional feedback survey follows and does not delay your cancellation.'
];
document.querySelectorAll('.market-home .accordion details p').forEach((answer, index) => {
  if (homeFaqAnswers[index]) answer.textContent = homeFaqAnswers[index];
});
const homeSample = document.querySelector('.market-home .market-section p:not(.eyebrow)');
if (homeSample) homeSample.textContent = 'Illustrative preview: Explore how an update might introduce a selected market, set out the questions being considered and link to supporting notes. [Example only; approved analysis and format require client confirmation.]';
const channelCards = document.querySelectorAll('.market-home .market-columns a');
const channelDescriptions = [
  'Follow analysis for an example stock. [Asset to confirm.]',
  'Explore updates for an example index. [Index to confirm.]',
  'Follow another example stock channel. [Asset to confirm.]'
];
channelCards.forEach((card, index) => {
  const description = card.querySelector('p');
  if (description && channelDescriptions[index]) description.textContent = channelDescriptions[index];
  const visual = document.createElement('span');
  visual.className = 'channel-card-visual';
  visual.setAttribute('role', 'img');
  visual.setAttribute('aria-label', 'Channel image placeholder');
  visual.textContent = 'CHANNEL IMAGE / PLACEHOLDER';
  card.insertBefore(visual, card.querySelector('h3'));
  const action = document.createElement('span');
  action.className = 'channel-card-action';
  let next = description?.nextSibling;
  while (next) { const following = next.nextSibling; action.append(next); next = following; }
  card.append(action);
});

const homeIntro = document.querySelector('.market-home .market-dark p:not(.eyebrow)');
if (homeIntro) homeIntro.textContent = 'Choose the stock and index channels you want to follow, and explore written and video market analysis in one place. [Offer and launch content subject to client confirmation.]';
const membershipIntro = document.querySelector('.market-band p:not(.eyebrow)');
if (membershipIntro) membershipIntro.textContent = 'Bring one to five selected channels together in your subscriber dashboard, with access to their latest written and video analysis. [Membership features and access terms to be confirmed.]';
const homeBiography = document.querySelector('.market-home .market-image + div p:not(.eyebrow)');
if (homeBiography) homeBiography.textContent = 'Dr. Faisal Al-Malik is a Saudi entrepreneur, financial advisor, and economic consultant with a background in civil engineering, economics, and financial engineering. [Profile subject to client confirmation.]';
