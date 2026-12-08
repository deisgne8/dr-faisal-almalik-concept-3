/* Editorial wireframe copy. No factual credentials, prices or market advice are assumed. */
const draftCopy = {
  about: {
    '[Biography, credentials and affiliations to be confirmed.]': 'Dr. Faisal Al-Malik is a Saudi entrepreneur, financial advisor, and economic consultant whose multidisciplinary background spans civil engineering, finance, economics, and investment management. He began his career on major infrastructure projects in Riyadh before moving into investment management at the Saudi Central Bank. His international experience includes roles and training with Daiwa, Nomura, Goldman Sachs, and J.P. Morgan. He holds advanced degrees from Princeton University in Finance and The George Washington University in Economics & Financial Engineering. With more than two decades of experience in economic consulting, asset management, and financial strategy, he currently leads economic advisory projects at Dr. Faisal Al-Malik’s Office, focusing on financial analysis, investment strategies, and macroeconomic development. [Biography and qualifications supplied for client approval.]',
    '[Methodology to be confirmed.]': 'Illustrative approach: Each update could introduce the market context, explore relevant developments and explain the questions behind the analysis. Written and video formats can help subscribers follow the topics that matter to them.',
    '[Markets to be confirmed.]': 'Illustrative coverage: Dedicated stock and index channels bring related analysis and updates together in one place. Subscribers can select the channels most relevant to their interests.',
    '[Approved analysis sample to be provided.]': 'Explore an illustrative market update to see how an analysis could present its context, key questions and supporting notes.'
  },
  analysis: {
    '[Approved analysis content or video placeholder.]': 'Example: An analysis may begin by looking at the wider market context, then consider the developments and questions relevant to a selected stock or index. Approved analysis is not yet available.',
    '[Sources and supporting notes to be provided.]': 'Supporting notes can provide definitions, references and the publication date alongside an analysis. Sources are not yet available.'
  },
  channel: {
    '[Insert an approved summary of the latest analysis, including the topics covered and any relevant context.]': 'Illustrative summary: This update introduces the context for the selected asset, highlights the questions considered in the analysis and points readers to the supporting notes.',
    '[Insert an approved channel update or a short note linking to a related analysis.]': 'Channel updates will appear here.'
  },
  dashboard: {
    '[Subscribed channel analysis placeholder]': 'The latest analysis from your selected channels will appear here. Open an item to read the full update and supporting notes.',
    '[Subscriber updates placeholder]': 'Channel updates will appear here.'
  },
  account: {
    '[Name and email]': 'Review the name and email associated with your account.',
    '[Package and renewal date]': 'View your chosen channels, billing period and renewal details.'
  },
  kyc: {
    '[KYC form fields to be confirmed]': 'Complete the requested account information before proceeding to verification.',
    '[Approved assessment questions to be supplied]': 'Answer the assessment questions provided in the approved onboarding process.'
  },
  subscription: {
    '[Current package, channels, billing period, renewal date and price to confirm.]': 'Review the channels in your package, your billing period and renewal details here.'
  },
  contact: {
    '[Contact details and response times to be confirmed.]': 'Have a question about channels, registration or your subscription? Send a message to the team using the form below.'
  },
  terms: {
    '[Approved terms to be supplied.]': 'The terms and conditions will explain eligibility, account responsibilities, subscription access, billing and cancellation. [Approved terms to be supplied by the client and legal advisers.]'
  },
  privacy: {
    '[Approved privacy policy to be supplied.]': 'The privacy policy will describe what information is collected, how it is used, who it is shared with and how to make a privacy enquiry. [Approved policy to be supplied by the client and legal advisers.]'
  },
  risk: {
    '[Approved market risk disclaimer to be supplied.]': 'This section will explain the risks and limitations relevant to the platform’s market analysis. [Approved market risk disclaimer to be supplied by the client and legal advisers.]'
  },
  status: {
    '[Review timeline to be confirmed.]': 'You can return here to see the progress of your application.'
  }
};
Object.entries(draftCopy).forEach(([id, entries]) => {
  const section = document.getElementById(id);
  if (!section) return;
  section.querySelectorAll('p').forEach((paragraph) => {
    const replacement = entries[paragraph.textContent.trim()];
    if (replacement) paragraph.textContent = replacement;
  });
});

const pageIntroductions = {
  archive: 'Browse past updates from this channel. Use the filters to find a particular format or search for a title.',
  payment: 'Review your package and continue once the payment provider is available.',
  signin: 'Sign in to return to your selected channels, recent analysis and subscription details.',
  register: 'Create an account to begin the registration and verification journey.',
  kyc: 'Complete your verification in Arabic or English, then submit your application for review.',
  dashboard: 'Your selected channels, latest analysis and subscription details are brought together here.',
  account: 'Find your profile details, subscription information and billing history in one place.',
  profile: 'Review and update the details associated with your account.',
  'billing-history': 'Review previous subscription charges and their status.'
};
Object.entries(pageIntroductions).forEach(([id, copy]) => {
  const section = document.getElementById(id);
  const heading = section?.querySelector(':scope > h1');
  if (!heading) return;
  const intro = document.createElement('p');
  intro.textContent = copy;
  if (id === 'kyc') intro.className = 'kyc-intro';
  heading.insertAdjacentElement('afterend', intro);
});
