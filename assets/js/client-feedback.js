/* All controls below are browser-session wireframes, without real services. */
const wf = selector => document.querySelector(selector);
const wfOptions = ['Illustrative stock A','Illustrative index B','Illustrative stock C','Illustrative index D','Illustrative stock E'];
const wfEsc = value => { const node = document.createElement('span'); node.textContent = String(value); return node.innerHTML; };
function wfRefresh() {
  const s = demoState;
  const failed = !!s.demoPaymentFailed && !s.subscribed;
  wf('#payment-failure-title').textContent = failed ? 'Payment attempt unsuccessful' : 'No failed payment to show';
  wf('#payment-failure-copy').textContent = failed ? 'This is a simulated failure. No payment has been taken, and your package selection remains available for retry.' : 'There is no failed payment attempt in this demonstration session.';
  wf('#payment-failure-reason').hidden = !failed;
  const eligibleFeedback = !!s.subscribed && s.autoRenew === false;
  wf('#nonrenewal-heading').textContent = eligibleFeedback ? 'Automatic renewal is off' : 'Feedback is not available yet';
  wf('#nonrenewal-copy').textContent = eligibleFeedback ? 'Your choice has been recorded in this demonstration. Your current access continues to the end of your paid period. The question below is optional.' : 'This optional survey is available after you turn off automatic renewal in your demonstration subscription.';
  wf('#nonrenewal-form').hidden = !eligibleFeedback;
  wf('#nonrenewal-return').hidden = eligibleFeedback;
  wf('#nonrenewal-form button').disabled = !!s.nonrenewalSurveySubmitted;
  wf('#nonrenewal-message').textContent = s.nonrenewalSurveySubmitted ? 'Feedback already recorded for this demonstration.' : '';
  const active = s.subscribed ? (s.activeChannels || s.channels || []) : [];
  const select = wf('#question-channel'); const selected = select.value;
  select.innerHTML = '<option value="">Choose a subscribed channel</option>' + active.map(name => `<option value="${wfEsc(name)}">${wfEsc(name)}</option>`).join('');
  if (active.includes(selected)) select.value = selected;
  const questionAvailable = active.length > 0;
  wf('#question-access-notice').hidden = questionAvailable;
  select.disabled = !questionAvailable;
  wf('#question-analysis').disabled = !questionAvailable;
  wf('#question-text').disabled = !questionAvailable;
  wf('#question-form button[type=submit]').disabled = !questionAvailable;
  wf('#renewal-state').textContent = !s.subscribed ? 'Automatic renewal: no active subscription' : s.autoRenew === false ? 'Automatic renewal: off' : 'Automatic renewal: on';
  const cancelLink = wf('#subscription a[href="#cancel-renewal"]'); cancelLink.hidden = !s.subscribed || s.autoRenew === false;
  const existing = s.subscribed ? (s.activeChannels || s.channels || []) : [];
  document.querySelectorAll('#package-form [name="channel"]').forEach(input => { input.disabled = existing.includes(input.value); if (input.disabled) input.checked = true; });
  wf('#billing').disabled = !!s.subscribed;
  const filter = wf('#admin-question-filter'); const filterValue = filter.value;
  filter.innerHTML = '<option value="">All channels</option>' + wfOptions.map(name => `<option>${wfEsc(name)}</option>`).join(''); filter.value = filterValue;
  const questions = (s.questions || []).filter(q => !filter.value || q.channel === filter.value).slice().sort((a, b) => a.channel.localeCompare(b.channel) || (a.group || 'zzz').localeCompare(b.group || 'zzz'));
  wf('#admin-question-list').innerHTML = questions.length ? questions.map(q => `<article class="wf-row"><label><input type="checkbox" data-question-id="${(s.questions || []).indexOf(q)}"> <strong>${wfEsc(q.channel)}</strong></label><p>${wfEsc(q.text)}</p><small>Topic: ${wfEsc(q.group || 'Ungrouped')} · ${wfEsc(q.analysis)}</small></article>`).join('') : '<p class="wf-empty">No demonstration questions in this view.</p>';
  const reasons = ['High subscription price','Difficulty understanding the analysis','Unmet expectations','Limited usage','Unavailable stocks or indices','No longer needing the service','Other reasons'];
  const feedback = s.nonrenewalFeedback || [];
  wf('#feedback-stats').innerHTML = `<p>${feedback.length ? `${feedback.length} demo ${feedback.length === 1 ? 'response' : 'responses'} · optional survey` : 'No demo responses yet · optional survey'}</p>` + reasons.map(reason => { const count = feedback.filter(x => (typeof x === 'string' ? x : x.reason) === reason).length; const percent = feedback.length ? Math.round(count * 100 / feedback.length) : 0; return `<div class="wf-stat"><span>${wfEsc(reason)}</span><strong>${feedback.length ? `${count} · ${percent}%` : 'No responses'}</strong><div class="feedback-bar" aria-hidden="true"><span style="width:${percent}%"></span></div></div>`; }).join('');
  wf('#feedback-stats').insertAdjacentHTML('beforeend', feedback.filter(x => typeof x === 'object' && x.reason === 'Other reasons' && x.detail).map(x => `<div class="wf-row"><strong>Other reason</strong><p>${wfEsc(x.detail)}</p></div>`).join('')); 
  wf('#clarification-list').innerHTML = !s.subscribed ? '<p class="wf-empty">General clarifications are available to subscribers. <a href="#package">Choose a package</a>.</p>' : (s.contentDrafts || []).filter(item => item.type === 'General clarification' && item.published && active.includes(item.channel)).map(item => `<article class="wf-row"><strong>${wfEsc(item.channel)}</strong><p>${wfEsc(item.title)}</p><p>${wfEsc(item.english || item.arabic || 'Explanation to be supplied.')}</p><small>Illustrative general clarification</small></article>`).join('') || '<p class="wf-empty">No general clarifications are available for your subscribed channels in this demonstration.</p>';
  wf('#content-list').innerHTML = (s.contentDrafts || []).map((item, index) => `<div class="wf-row"><strong>${wfEsc(item.title)}</strong><p>${wfEsc(item.type)} · ${wfEsc(item.channel)} · ${item.published ? (item.archived || item.type === 'Archived analysis' ? 'Demo archived' : 'Demo published') : 'Demo draft'}</p><button type="button" class="text-link" data-edit="${index}">Edit demo content</button> ${!item.published ? `<button type="button" class="text-link" data-publish="${index}">Publish demo content</button>` : item.type !== 'General clarification' && item.type !== 'Archived analysis' ? `<button type="button" class="text-link" data-archive="${index}">${item.archived ? 'Restore from archive' : 'Archive demo content'}</button>` : ''}</div>`).join('') || '<p class="wf-empty">No demonstration drafts yet.</p>';
  renderDemoContent();
  renderDemoBilling();
  if (location.hash === '#questions') {
    let context = null; try { context = JSON.parse(sessionStorage.getItem('faisal-question-context') || 'null'); } catch (_) {}
    if (context) { if (active.includes(context.channel)) { select.value = context.channel; renderDemoContent(); const analysis = wf('#question-analysis'); if ([...analysis.options].some(option => option.value === context.analysis)) analysis.value = context.analysis; } sessionStorage.removeItem('faisal-question-context'); }
  }
}
const contentChannel = wf('#content-channel'); contentChannel.innerHTML = wfOptions.map(name => `<option>${wfEsc(name)}</option>`).join('');
const kycExample = document.createElement('div'); kycExample.className = 'wf-kyc-example';
const kycLanguage = wf('#kyc-language');
function renderKycExample() {
  const arabic = kycLanguage.selectedIndex === 1;
  kycExample.lang = arabic ? 'ar' : 'en'; kycExample.dir = arabic ? 'rtl' : 'ltr';
  const groups = arabic ? [['البيانات الشخصية', ['الاسم الكامل','تاريخ الميلاد','الجنسية']],['معلومات الاتصال', ['البريد الإلكتروني','العنوان']],['بيانات الهوية',['نوع الهوية','رقم الهوية','تاريخ انتهاء الهوية']],['الملف المالي والمخاطر',['الخبرة الاستثمارية','الأهداف الاستثمارية']]] : [['Personal details',['Full name','Date of birth','Nationality']],['Contact details',['Email address','Address']],['Identity details',['ID type','Identification number','ID expiry date']],['Financial and risk profile',['Investment experience','Investment objectives']]];
  kycExample.innerHTML = `<p>${arabic ? 'حقول توضيحية فقط — تعتمد الخزانة المتطلبات النهائية.' : 'Illustrative fields only — AlKhizanah must confirm final requirements.'}</p>` + groups.map(([title, fields]) => `<div class="wf-kyc-group"><h3>${wfEsc(title)}</h3>${fields.map(field => `<label>${wfEsc(field)}<input disabled placeholder="${arabic ? 'حقل توضيحي' : 'Example field'}"></label>`).join('')}</div>`).join('');
}
wf('#kyc-form fieldset:nth-of-type(2)').append(kycExample); kycLanguage.addEventListener('change', renderKycExample); renderKycExample();
// Illustrative form labels and instructions in both languages; compliance approval remains pending.
const kycTranslations = {
 'Form language':'لغة النموذج', 'Complete bilingual form content and translation require implementation.':'المحتوى والترجمة التوضيحية بحاجة إلى اعتماد وتنفيذ.',
 '01 · KYC form':'٠١ · نموذج اعرف عميلك', 'Personal details, address and identification fields will appear here in Arabic or English.':'ستظهر البيانات الشخصية والعنوان والهوية هنا بالعربية أو الإنجليزية. [تؤكد الخزانة الحقول المطلوبة.]',
 '02 · Identity verification':'٠٢ · التحقق من الهوية', 'Simulate secure ID upload and identity verification':'محاكاة رفع الهوية الآمن والتحقق منها',
 'Accepted documents, file formats, upload limits and retention rules require AlKhizanah confirmation.':'تخضع المستندات المقبولة وصيغ الملفات وحدود الرفع وسياسات الاحتفاظ لتأكيد الخزانة.',
 '03 · Risk assessment':'٠٣ · تقييم المخاطر', 'Simulate completion of risk assessment':'محاكاة إكمال تقييم المخاطر', 'Risk scoring is illustrated in this preview.':'تقييم المخاطر الآلي توضيحي؛ يجب توفير الأسئلة وقواعد التقييم المعتمدة.',
 'Risk assessment:':'تقييم المخاطر:', 'No actual score is calculated; approved questions, scoring and thresholds require AlKhizanah confirmation.':'لا يتم احتساب درجة فعلية؛ يجب تأكيد الأسئلة والدرجات والحدود من الخزانة.',
 '04 · Electronic signature':'٠٤ · التوقيع الإلكتروني', 'Simulate signature step':'محاكاة خطوة التوقيع', 'Signed PDF generation is included in the intended flow. No actual signature or PDF is created in this demo.':'يتضمن المسار المقترح إنشاء ملف PDF موقّع. لا ينشأ توقيع أو ملف فعلي في هذا العرض.',
 'Signature:':'التوقيع:', 'Preview signed PDF layout →':'معاينة نموذج ملف PDF الموقّع ←', 'Submit demonstration application':'إرسال الطلب التجريبي', 'After submission, AlKhizanah reviews the application before payment and access.':'بعد الإرسال، تراجع الخزانة الطلب قبل الدفع وإتاحة الوصول.'
};
const kycStaticNodes = []; const walker = document.createTreeWalker(wf('#kyc-form'), NodeFilter.SHOW_TEXT); while (walker.nextNode()) { const node = walker.currentNode; const text = node.nodeValue.trim(); if (kycTranslations[text] && !node.parentElement.closest('.wf-kyc-example')) kycStaticNodes.push({ node, text }); }
function translateKyc() { const ar = kycLanguage.selectedIndex === 1; kycStaticNodes.forEach(({node,text}) => { node.nodeValue = ar ? kycTranslations[text] : text; }); wf('#kyc-form').dir = ar ? 'rtl' : 'ltr'; wf('#kyc-form').lang = ar ? 'ar' : 'en'; }
kycLanguage.addEventListener('change', translateKyc); translateKyc();
const kycPageHeading = wf('#kyc > h1'); const kycHeadingEnglish = kycPageHeading.textContent;
const kycPageIntro = [...wf('#kyc').querySelectorAll(':scope > p:not(.eyebrow)')].map(node => ({node, english:node.textContent}));
const kycPreview = wf('#kyc-form a[href="#kyc-document"]'); const kycPreviewEnglish = kycPreview.textContent;
function translateKycPage() { const ar = kycLanguage.selectedIndex === 1; kycPageHeading.textContent = ar ? 'أكمل التحقق من هويتك.' : kycHeadingEnglish; kycPageIntro.forEach(({node,english}, i) => { node.textContent = ar ? (i === 0 ? 'أكمل التحقق بالعربية أو الإنجليزية، ثم أرسل طلبك للمراجعة.' : 'هذا عرض توضيحي لا يجمع بيانات الهوية؛ استخدم معلومات افتراضية فقط. تخضع المتطلبات النهائية لتأكيد العميل والامتثال.') : english; }); kycPreview.textContent = ar ? 'معاينة نموذج ملف PDF الموقّع ←' : kycPreviewEnglish; }
kycLanguage.addEventListener('change', translateKycPage); translateKycPage();
const kycNavMap = {'Home':'الرئيسية','About':'عن الدكتور','Channels':'القنوات','Dashboard':'لوحة المشترك','Sign in':'تسجيل الدخول','Contact':'اتصل بنا','Build a package':'أنشئ باقتك','Menu':'القائمة'};
const kycNavNodes = [...document.querySelectorAll('.primary-nav a, .tablet-cta, .menu-toggle b')].map(node => ({node, english:node.textContent.trim()}));
function translateKycNavigation() { const ar = location.hash === '#kyc' && kycLanguage.selectedIndex === 1; kycNavNodes.forEach(({node,english}) => { node.textContent = ar ? (kycNavMap[english] || english) : english; }); const nav = wf('.primary-nav'); nav.lang = ar ? 'ar' : 'en'; nav.dir = ar ? 'rtl' : 'ltr'; const crumb = wf('#kyc [aria-label="Breadcrumb"]'); if (crumb) { const links = crumb.querySelectorAll('a'); if (links[0]) links[0].textContent = ar ? 'الرئيسية' : 'Home'; if (links[1]) links[1].textContent = ar ? 'إنشاء حساب' : 'Create account'; const current = crumb.querySelector('li:last-child'); if (current) current.textContent = ar ? 'التحقق' : 'Verification'; crumb.dir = ar ? 'rtl' : 'ltr'; crumb.lang = ar ? 'ar' : 'en'; } }
kycLanguage.addEventListener('change', translateKycNavigation); window.addEventListener('hashchange', () => requestAnimationFrame(translateKycNavigation)); translateKycNavigation();



const kycChecks = [...wf('#kyc-form').querySelectorAll('input[type="checkbox"]')];
kycChecks.forEach((input, index) => { input.checked = !!demoState.kycDemoChecks?.[index]; });
function updateKycDemoStates() {
  const names = ['kyc-id-state','kyc-risk-state','kyc-signature-state'];
  const values = [kycChecks[0].checked ? 'Identity verification simulated — no file uploaded.' : 'Document status: not provided. No document is uploaded in this demonstration.', kycChecks[1].checked ? 'Simulated completion — score and thresholds to be confirmed' : 'Not completed', kycChecks[2].checked ? 'Simulated — no signature collected' : 'Not completed'];
  const arValues = [kycChecks[0].checked ? 'تمت محاكاة التحقق من الهوية؛ لم يتم رفع ملف.' : 'حالة المستند: لم يُقدّم. لا يُرفع أي مستند في هذا العرض.', kycChecks[1].checked ? 'اكتملت المحاكاة؛ الدرجات والحدود بانتظار التأكيد' : 'لم يكتمل', kycChecks[2].checked ? 'تمت المحاكاة؛ لم يُجمع توقيع' : 'لم يكتمل'];
  names.forEach((id, i) => { wf(`#${id}`).textContent = kycLanguage.selectedIndex === 1 ? arValues[i] : values[i]; });
  wf('#document-id-state').textContent = kycChecks[0].checked ? 'Simulated' : 'Not completed';
  wf('#document-risk-state').textContent = kycChecks[1].checked ? 'Simulated; score to confirm' : 'Not completed';
  wf('#document-signature-state').textContent = kycChecks[2].checked ? 'Simulated' : 'Not completed';
}
kycLanguage.addEventListener('change', updateKycDemoStates);
kycChecks.forEach(input => input.addEventListener('change', () => { demoState.kycDemoChecks = kycChecks.map(item => item.checked); saveDemo(); updateKycDemoStates(); })); updateKycDemoStates();
wf('#admin-question-filter').addEventListener('change', wfRefresh);
wf('#group-questions').addEventListener('click', () => { const selected = [...document.querySelectorAll('[data-question-id]:checked')]; const group = wf('#question-group-name').value.trim(); if (selected.length < 2 || !group) { wf('#group-message').textContent = 'Select at least two related questions and enter a topic.'; return; } const items = selected.map(input => demoState.questions[Number(input.dataset.questionId)]); if (new Set(items.map(item => item.channel)).size !== 1) { wf('#group-message').textContent = 'Select questions from the same channel.'; return; } items.forEach(item => item.group = group); saveDemo(); wf('#group-message').textContent = 'Demo questions grouped by topic.'; wfRefresh(); });
wf('#question-form').addEventListener('submit', event => { event.preventDefault(); const channel = wf('#question-channel').value; if (!demoState.subscribed || !(demoState.activeChannels || demoState.channels || []).includes(channel)) { wf('#question-message').textContent = 'Choose a channel included in your demonstration subscription.'; return; } const questions = demoState.questions || []; questions.push({channel,analysis:wf('#question-analysis').value,text:wf('#question-text').value.trim()}); demoState.questions = questions; saveDemo(); wf('#question-text').value = ''; wf('#question-message').textContent = 'Demo question recorded in this browser session. No individual reply will be sent.'; wfRefresh(); });
wf('#confirm-nonrenewal').addEventListener('click', () => { if (!demoState.subscribed) { location.hash = '#subscription'; return; } if (demoState.autoRenew !== false) demoState.nonrenewalSurveySubmitted = false; demoState.autoRenew = false; saveDemo(); wfRefresh(); location.hash = '#nonrenewal-survey'; });
wf('#nonrenewal-reason').addEventListener('change', () => { wf('#nonrenewal-other-wrap').hidden = wf('#nonrenewal-reason').value !== 'Other reasons'; });
wf('#nonrenewal-form').addEventListener('submit', event => { event.preventDefault(); if (!demoState.subscribed || demoState.autoRenew !== false || demoState.nonrenewalSurveySubmitted) return; const value = wf('#nonrenewal-reason').value; if (value) (demoState.nonrenewalFeedback ||= []).push({ reason:value, detail: value === 'Other reasons' ? wf('#nonrenewal-other').value.trim() : '' }); demoState.nonrenewalSurveySubmitted = true; saveDemo(); wfRefresh(); wf('#nonrenewal-message').textContent = value ? 'Thank you. Your demo feedback has been recorded.' : 'Feedback skipped. Your non-renewal choice remains in place.'; });
wf('#simulate-upgrade').addEventListener('click', () => { const active = demoState.activeChannels || []; const selected = demoState.channels || []; if (!demoState.subscribed || !demoState.signedIn || demoState.application !== 'approved' || active.some(name => !selected.includes(name)) || !selected.some(name => !active.includes(name))) { wf('#upgrade-message').textContent = 'A verified demonstration subscription and new channel selection are required.'; return; } location.hash = '#upgrade-payment'; });

function upgradeEligible() { const active = demoState.activeChannels || []; const selected = demoState.channels || []; return !!demoState.subscribed && !!demoState.signedIn && demoState.application === 'approved' && active.every(name => selected.includes(name)) && selected.some(name => !active.includes(name)); }
wf('#upgrade-pay-fail').addEventListener('click', () => { wf('#upgrade-payment-message').textContent = upgradeEligible() ? 'Simulated payment failed. No payment was taken; choose a method and retry.' : 'Select an additional channel before continuing.'; });
wf('#upgrade-pay-success').addEventListener('click', () => { if (!upgradeEligible()) { wf('#upgrade-payment-message').textContent = 'Select an additional channel before continuing.'; return; } const added = demoState.channels.filter(name => !(demoState.activeChannels || []).includes(name)); demoState.activeChannels = [...demoState.channels]; demoState.demoUpgradePendingTerms = true; (demoState.demoInvoices ||= []).push({ type:'channel-addition', channels:added, period:billingLabel(demoState.billing), date:new Date().toISOString().slice(0,10), method:document.querySelector('[name=upgrade-method]:checked')?.value || 'mada', total:null, breakdown:null }); demoState.selectedInvoice = demoState.demoInvoices.length - 1; saveDemo(); updateView(); wfRefresh(); wf('#upgrade-confirmation-copy').textContent = `Demo channels added: ${added.join(', ')}. No payment was taken. Charge, proration and effective date require client confirmation.`; location.hash = '#upgrade-confirmation'; });
let demoMedia = '';
function renderMediaDemo() { wf('#media-demo-status').textContent = demoMedia ? `${demoMedia} selected. No real file is uploaded.` : 'No example media selected. No real file is uploaded.'; wf('#media-replace-demo').disabled = !demoMedia; wf('#media-remove-demo').disabled = !demoMedia; }
wf('#media-select-demo').addEventListener('click', () => { demoMedia = `Illustrative ${wf('#content-type').value.toLowerCase()} media`; renderMediaDemo(); });
wf('#media-replace-demo').addEventListener('click', () => { demoMedia = `Replacement illustrative ${wf('#content-type').value.toLowerCase()} media`; renderMediaDemo(); });
wf('#media-remove-demo').addEventListener('click', () => { demoMedia = ''; renderMediaDemo(); });
wf('#demo-payment-fail').addEventListener('click', () => {
  if (demoState.subscribed) { location.href = 'package-review.html#checkout'; return; }
  if (!demoState.channels?.length) { location.hash = '#package'; return; }
  if (!demoState.signedIn || demoState.application !== 'approved') { location.hash = demoState.signedIn ? '#status' : '#signin'; return; }
  demoState.demoPaymentFailed = true; saveDemo(); wfRefresh(); location.hash = '#payment-failed';
});
let voiceProcessing = false;
function renderVoiceWorkflow() {
  const stage = demoState.voiceDemoStage || 'empty';
  wf('#voice-source-status').textContent = stage === 'empty' ? 'Not selected' : 'Demo Arabic recording selected';
  wf('#voice-process-status').textContent = voiceProcessing ? 'Processing simulation' : stage === 'empty' ? 'Waiting for source' : stage === 'selected' ? 'Ready to process' : 'Simulated English voice and subtitles ready';
  wf('#voice-process').disabled = stage === 'empty' || voiceProcessing;
  wf('#voice-select').disabled = voiceProcessing;
  wf('#voice-process').closest('.voice-step-content').classList.toggle('is-processing', voiceProcessing);
}
wf('#voice-select').addEventListener('click', () => { demoState.voiceDemoStage = 'selected'; saveDemo(); renderVoiceWorkflow(); wf('#voice-message').textContent = 'Illustrative source selected; no recording was uploaded.'; });
wf('#voice-process').addEventListener('click', () => { if (!demoState.voiceDemoStage || demoState.voiceDemoStage === 'empty' || voiceProcessing) return; voiceProcessing = true; wf('#voice-message').textContent = 'Simulating processing; no audio or subtitles are generated.'; renderVoiceWorkflow(); setTimeout(() => { voiceProcessing = false; demoState.voiceDemoStage = 'processed'; saveDemo(); renderVoiceWorkflow(); wf('#voice-message').textContent = 'Simulated processing complete; no audio or subtitles were generated.'; }, 1600); });
renderVoiceWorkflow();
let editingContent = null;
wf('#content-form').addEventListener('submit', event => { event.preventDefault(); const entry = {type:wf('#content-type').value,channel:contentChannel.value,title:wf('#content-title').value.trim(),arabic:wf('#content-arabic').value,english:wf('#content-english').value,mediaCaption:wf('#content-media-caption').value.trim(),mediaExample:demoMedia,archived: editingContent !== null ? !!demoState.contentDrafts[editingContent].archived : false,published: editingContent !== null ? !!demoState.contentDrafts[editingContent].published : false}; if (editingContent !== null) demoState.contentDrafts[editingContent] = entry; else (demoState.contentDrafts ||= []).push(entry); editingContent = null; saveDemo(); wf('#content-message').textContent = 'Demonstration draft saved in this browser tab. Nothing was published.'; wf('#content-title').value = ''; wf('#content-arabic').value = ''; wf('#content-english').value = ''; wf('#content-media-caption').value = ''; demoMedia = ''; renderMediaDemo(); wfRefresh(); });
wf('#content-list').addEventListener('click', event => { const edit = event.target.closest('[data-edit]'); if (edit) { editingContent = Number(edit.dataset.edit); const item = demoState.contentDrafts[editingContent]; wf('#content-type').value = item.type; contentChannel.value = item.channel; wf('#content-title').value = item.title; wf('#content-arabic').value = item.arabic || ''; wf('#content-english').value = item.english || ''; wf('#content-media-caption').value = item.mediaCaption || ''; demoMedia = item.mediaExample || ''; renderMediaDemo(); wf('#content-message').textContent = 'Editing demo content. Update the fields and save.'; wf('#content-title').focus(); return; } const archive = event.target.closest('[data-archive]'); if (archive) { const item = demoState.contentDrafts?.[Number(archive.dataset.archive)]; if (item && item.published) { item.archived = !item.archived; saveDemo(); wf('#content-message').textContent = item.archived ? 'Demo content moved to the archive.' : 'Demo content restored to current analysis.'; wfRefresh(); } return; } const button = event.target.closest('[data-publish]'); if (!button) return; const item = demoState.contentDrafts?.[Number(button.dataset.publish)]; if (item) { item.published = true; saveDemo(); wf('#content-message').textContent = 'Published in the demonstration only; no real content was published.'; wfRefresh(); } });
// Media controls describe intended language support without pretending audio exists.
const media = document.createElement('section'); media.className = 'wf-media'; media.innerHTML = '<p class="wf-kicker">VIDEO ANALYSIS / DEMONSTRATION</p><h3>Watch and listen</h3><div class="wf-media-placeholder" role="img" aria-label="Video unavailable in preview">VIDEO UNAVAILABLE IN PREVIEW</div><div class="wf-media-controls"><label for="analysis-audio">Audio</label><select id="analysis-audio"><option>Arabic — original</option><option>English — dubbed</option></select><label for="analysis-captions">Subtitles</label><select id="analysis-captions"><option>Off</option><option>English</option></select></div><p>English dubbing and subtitles are intended features. No audio or video is available in this prototype.</p>';
wf('.protected-analysis').prepend(media);
const questionLink = document.createElement('a'); questionLink.className='text-link'; questionLink.href='#questions'; questionLink.textContent='Ask a question about this analysis →'; wf('.analysis-sidebar').append(questionLink);
const channelPublished = document.createElement('div'); channelPublished.className = 'demo-published-list'; channelPublished.id = 'channel-published'; wf('.channel-feature').after(channelPublished);
const archivePublished = document.createElement('div'); archivePublished.className = 'demo-published-list'; archivePublished.id = 'archive-published'; wf('#archive-empty').before(archivePublished);
const dashboardPublished = document.createElement('div'); dashboardPublished.className = 'demo-published-list'; dashboardPublished.id = 'dashboard-published'; wf('.dashboard-feature').after(dashboardPublished);
const defaultAnalysisTitle = wf('#analysis > h1').textContent;
const defaultAnalysisCopy = analysisCopy.textContent;
function renderDemoContent() {
  const content = demoState.contentDrafts || [];
  const published = content.map((item, index) => ({ ...item, index })).filter(item => item.published && item.type !== 'General clarification');
  const selectedChannel = labels[Number(sessionStorage.getItem('faisal-channel') || 0)] || labels[0];
  const activeChannels = demoState.subscribed ? (demoState.activeChannels || demoState.channels || []) : [];
  const card = item => `<article class="demo-published-item archive-item" data-format="${item.type === 'Video analysis' ? 'Video' : 'Written'}"><p>${wfEsc(item.channel)} · ${wfEsc(item.type)}${item.archived || item.type === 'Archived analysis' ? ' · Archived' : ''} · Demo content</p><h3>${wfEsc(item.title)}</h3><p>Illustrative published content; open the item to view subscriber access.</p><a class="text-link" href="#analysis" data-demo-content="${item.index}">View analysis →</a></article>`;
  channelPublished.innerHTML = published.filter(item => item.channel === selectedChannel && !item.archived && item.type !== 'Archived analysis').map(card).join('');
  archivePublished.innerHTML = published.filter(item => item.channel === selectedChannel).map(card).join('');
  dashboardPublished.innerHTML = published.filter(item => activeChannels.includes(item.channel) && !item.archived && item.type !== 'Archived analysis').map(card).join('');
  const selectedIndex = sessionStorage.getItem('faisal-content');
  const selected = selectedIndex === null ? null : content[Number(selectedIndex)];
  const validSelected = selected && selected.published && selected.type !== 'General clarification' && selected.channel === selectedChannel;
  wf('#analysis > h1').textContent = validSelected ? selected.title : defaultAnalysisTitle;
  analysisCopy.textContent = validSelected ? (selected.english || selected.arabic || 'Demonstration content to be supplied.') : defaultAnalysisCopy;
  const exampleMedia = validSelected && selected.mediaExample ? selected : null;
  media.querySelector('.wf-media-placeholder').textContent = exampleMedia ? `${exampleMedia.mediaExample} — preview` : 'VIDEO UNAVAILABLE IN PREVIEW';
  media.querySelector('h3').textContent = exampleMedia ? (exampleMedia.mediaCaption || 'Illustrative media') : 'Watch and listen';
  media.hidden = !!validSelected && !exampleMedia && selected.type !== 'Video analysis';
  media.querySelector('.wf-media-controls').hidden = !!exampleMedia && exampleMedia.type !== 'Video analysis';
  wf('#analysis > .eyebrow').textContent = `Analysis / ${selectedChannel}`;
  const questionSelect = wf('#question-analysis'); const existingQuestion = questionSelect.value;
  questionSelect.innerHTML = '<option value="">Choose analysis</option><option>Understanding the latest market movements — illustrative</option>' + published.filter(item => item.channel === wf('#question-channel').value).map(item => `<option>${wfEsc(item.title)}</option>`).join('');
  if ([...questionSelect.options].some(option => option.value === existingQuestion)) questionSelect.value = existingQuestion;
  filterArchive();
}
function renderDemoBilling() {
  const invoices = demoState.demoInvoices || [];
  const completed = !!demoState.subscribed && invoices.length > 0;
  wf('#payment-confirmation > h1').textContent = completed ? 'Subscription simulation complete.' : 'Payment simulation.';
  wf('#payment-confirmation-status').textContent = completed ? 'Your demo subscription is active' : 'No simulated payment yet';
  wf('#payment-confirmation-copy').textContent = completed ? 'No payment was taken. This confirmation and invoice are examples for the wireframe.' : 'Complete the demonstration payment step to see an example confirmation.';
  wf('#confirmation-invoice-link').hidden = !completed;
  wf('#confirmation-payment-link').hidden = completed;
  wf('#upgrade-invoice-link').hidden = !(invoices[Number(demoState.selectedInvoice)]?.type === 'channel-addition');
  const money = value => value == null ? 'To be confirmed' : `SAR ${(value / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  wf('#demo-billing-history').innerHTML = invoices.length ? invoices.map((invoice, index) => `<div class="wf-row"><strong>${wfEsc(invoice.date)} · ${invoice.type === 'channel-addition' ? 'Demo channel addition' : 'Demo subscription'}</strong><p>${wfEsc(invoice.channels.join(', '))} · ${wfEsc(invoice.period)} · ${wfEsc(money(invoice.total))}</p><span>Simulated — no payment taken</span><br><a class="text-link" href="#invoice" data-invoice="${index}">View demo invoice →</a></div>`).reverse().join('') : '<p class="wf-empty">No demonstration payments yet.</p>';
  const invoice = invoices[Number(demoState.selectedInvoice)] || invoices[invoices.length - 1];
  const details = wf('#demo-invoice-details');
  if (!invoice) { details.innerHTML = '<p>No demonstration invoice is available. Complete the simulated subscription first.</p><a class="text-link" href="#package">Build a package →</a>'; return; }
  const rows = [['Type', invoice.type === 'channel-addition' ? 'Demo channel addition' : 'Demo subscription'], ['Date',invoice.date],['Channels',invoice.channels.join(', ')],['Effective date', invoice.type === 'channel-addition' ? 'To be confirmed' : invoice.date],['Billing period',invoice.period],['Payment method',({mada:'mada','apple-pay':'Apple Pay',card:'Credit or debit card'})[invoice.method] || 'Demonstration'],['Subtotal excluding VAT',money(invoice.breakdown?.subtotal)],['VAT (15%)',money(invoice.breakdown?.vat)],['Total including VAT',money(invoice.total)],['Status','Simulated — no payment taken']];
  details.innerHTML = rows.map(([label,value]) => `<div class="wf-stat"><span>${wfEsc(label)}</span><strong>${wfEsc(value)}</strong></div>`).join('');
}
wf('#question-channel').addEventListener('change', renderDemoContent);
document.addEventListener('click', event => {
  const invoiceLink = event.target.closest('[data-invoice]'); if (invoiceLink) { demoState.selectedInvoice = Number(invoiceLink.dataset.invoice); saveDemo(); renderDemoBilling(); return; }
  const channelChoice = event.target.closest('[data-open-channel]');
  if (channelChoice) { const index = labels.indexOf(channelChoice.dataset.openChannel); if (index >= 0) { sessionStorage.setItem('faisal-channel', String(index)); sessionStorage.removeItem('faisal-content'); showChannel(); updateView(); accessState(); wfRefresh(); } return; }
  const questionAnchor = event.target.closest('a[href]');
  if (questionAnchor?.hash === '#questions' && questionAnchor.closest('#analysis')) { const channel = labels[Number(sessionStorage.getItem('faisal-channel') || 0)] || labels[0]; const index = sessionStorage.getItem('faisal-content'); const item = index === null ? null : demoState.contentDrafts?.[Number(index)]; sessionStorage.setItem('faisal-question-context', JSON.stringify({ channel, analysis: item?.published && item.channel === channel ? item.title : 'Understanding the latest market movements — illustrative' })); }
  else if (questionAnchor?.hash === '#questions') sessionStorage.removeItem('faisal-question-context');
  const link = event.target.closest('a[data-demo-content]');
  if (link) { const item = demoState.contentDrafts?.[Number(link.dataset.demoContent)]; if (item?.published) { sessionStorage.setItem('faisal-channel', String(labels.indexOf(item.channel))); sessionStorage.setItem('faisal-content', link.dataset.demoContent); showChannel(); updateView(); accessState(); wfRefresh(); } return; }
  const channelLink = event.target.closest('#channel [data-channel]');
  if (channelLink) { sessionStorage.removeItem('faisal-content'); wfRefresh(); return; }
  if (event.target.closest('a[href="#analysis"]')) { sessionStorage.removeItem('faisal-content'); wfRefresh(); }
});
wf('#dashboard .dashboard-sidebar').insertAdjacentHTML('beforeend','<section class="dashboard-side-block"><h2>Questions & clarifications</h2><p>Ask about a published analysis or read general clarifications.</p><div class="dashboard-question-links"><a class="text-link" href="#questions">Ask a question →</a><a class="text-link" href="#clarifications">View clarifications →</a></div></section>');

wf('#admin-pricing .pricing-aside-actions').insertAdjacentHTML('beforeend','<a class="pricing-aside-secondary" href="admin-dashboard.html#admin">Admin dashboard</a>');
const kycApprove = wf('#demo-approve'); kycApprove.addEventListener('click', event => { if (demoState.application !== 'submitted') { event.stopImmediatePropagation(); wf('#admin-status').textContent = 'Submit a demonstration application before approval.'; } }, true);
window.addEventListener('hashchange', wfRefresh); wfRefresh();

// Content management is a separate admin page. Move the existing workspace
// out of the overview so it keeps its controls without duplicating markup.
const adminContentWorkspace = wf('#admin-content-workspace');
if (adminContentWorkspace) {
  adminContentWorkspace.id = 'admin-content';
  adminContentWorkspace.classList.add('page', 'section');
  document.querySelector('main').appendChild(adminContentWorkspace);
}

const dashboardMain = wf('#dashboard .dashboard-main');
const dashboardSidebar = wf('#dashboard .dashboard-sidebar');
const dashboardAnalysis = wf('#dashboard .dashboard-analysis');
if (dashboardMain && dashboardSidebar && dashboardAnalysis) {
  dashboardMain.insertBefore(dashboardSidebar, dashboardAnalysis);
}
