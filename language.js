(function () {
  'use strict';
  const translations = {
    'Skip to content':'انتقل إلى المحتوى','Dr. Faisal Almalik':'د. فيصل المالك','Financial Markets Analysis & Advisory':'تحليل الأسواق المالية والاستشارات',
    'Home':'الرئيسية','About':'عن الدكتور','Channels':'القنوات','Dashboard':'لوحة التحكم','Contact':'تواصل معنا','Sign in':'تسجيل الدخول','Menu':'القائمة',
    'Build a package':'أنشئ باقتك','Build your package':'أنشئ باقتك','Market analysis':'تحليل الأسواق','A clearer view':'رؤية أوضح','of the':'لـ','markets':'الأسواق','you follow':'التي تتابعها',
    'Choose the stock and index channels you want to follow, and explore written and video market analysis in one place.':'اختر قنوات الأسهم والمؤشرات التي تريد متابعتها، واستكشف تحليلات الأسواق المكتوبة والمرئية في مكان واحد.',
    '20+ Years of Experience in Financial Markets.':'أكثر من 20 عاماً من الخبرة في الأسواق المالية.','SAMPLE ANALYSIS':'نموذج التحليل','Go beyond the price. Explore the context, key questions and supporting notes behind a market update.':'تجاوز السعر واستكشف السياق والأسئلة الرئيسية والملاحظات المصاحبة لتحديثات السوق.','Perspectives with Dr. Faisal':'رؤى مع د. فيصل','♫ Original audio':'♫ الصوت الأصلي','♫　View on TikTok ↗':'♫　شاهد على تيك توك ↗','View sample analysis':'شاهد نموذج التحليل','Explore the':'استكشف','analysis':'التحليل','Explore the analysis.':'استكشف التحليل.','Discover the format and perspective behind the channels.':'اكتشف أسلوب التحليل والرؤية التي تقدمها القنوات.','Explore channels':'استكشف القنوات',
    'Market channels':'قنوات الأسواق','Choose the':'اختر','you want to follow':'التي تريد متابعتها','Each channel follows one stock or index.':'تتابع كل قناة سهماً أو مؤشراً واحداً.',
    'Stock Channel':'قناة أسهم','Index Channel':'قناة مؤشرات','Understand companies through clear analysis, valuation context, and key price levels.':'افهم الشركات من خلال تحليلات واضحة وسياق التقييم ومستويات الأسعار المهمة.',
    'Gain a clearer view of market trends, sentiment, and the economic forces behind them.':'احصل على رؤية أوضح لاتجاهات السوق ومعنوياته والعوامل الاقتصادية المؤثرة فيه.',
    'Stay informed with thoughtful commentary and fresh perspectives on Nasdaq movements.':'تابع تحركات ناسداك من خلال تحليلات مدروسة ورؤى متجددة.','Explore channel':'استكشف القناة',
    'Your channels,':'قنواتك،','in':'في','one place':'مكان واحد','See selected channels, recent analysis and subscription details in your dashboard.':'اطّلع على قنواتك المختارة وأحدث التحليلات وتفاصيل اشتراكك في لوحة التحكم.','Preview dashboard':'معاينة لوحة التحكم',
    '◈ My Channels':'◈ قنواتي','Analysis':'التحليل','Subscription':'الاشتراك','Activity':'النشاط','Settings':'الإعدادات','Dashboard overview':'نظرة عامة على لوحة التحكم','Your analysis, organised around the markets you follow.':'تحليلاتك منظمة حول الأسواق التي تتابعها.',
    'Last 30 days':'آخر 30 يوماً','Last 7 days':'آخر 7 أيام','Last 90 days':'آخر 90 يوماً','Last 365 days':'آخر 365 يوماً','My channels':'قنواتي','Stock analysis':'تحليل الأسهم','ACTIVE':'نشط','Manage your package':'إدارة باقتك','Selected channels':'القنوات المختارة','Stock and index channels':'قنوات الأسهم والمؤشرات','Latest research':'أحدث الأبحاث','Recent updates':'آخر التحديثات','Analysis overview':'نظرة عامة على التحليلات','Channel mix':'توزيع القنوات','● Stocks':'● الأسهم','● Indices':'● المؤشرات','● Research':'● الأبحاث','Market watch':'متابعة الأسواق','Stock channel':'قناة أسهم','Index':'مؤشر','↗ Analysis':'↗ التحليل','↗ Sample':'↗ نموذج','Market trends':'اتجاهات السوق','Overview':'نظرة عامة','Recent analysis':'أحدث التحليلات','Recent updates →':'آخر التحديثات ←','Active · Manage your package':'نشط · إدارة باقتك','Subscriber access':'دخول المشترك','Account overview':'نظرة عامة على الحساب','Illustrative preview · Sample data':'معاينة توضيحية · بيانات نموذجية',
    'WHAT SUBSCRIBERS GET':'مزايا المشتركين','Your channels, in':'قنواتك في','one place.':'مكان واحد.','Explore video analysis and podcast conversations from the channels you follow, organised in one personal dashboard.':'استكشف التحليلات المرئية وحوارات البودكاست من القنوات التي تتابعها، منظمة في لوحة تحكم شخصية واحدة.','Watch and listen.':'شاهد واستمع.','Discover market perspectives through video episodes and podcast discussions.':'اكتشف رؤى الأسواق من خلال حلقات الفيديو وحوارات البودكاست.','Your library, your interests.':'مكتبتك، اهتماماتك.','Keep your selected channels and saved episodes together.':'احتفظ بقنواتك المختارة وحلقاتك المحفوظة في مكان واحد.','Discover':'استكشف','Video episodes':'حلقات الفيديو','Podcasts':'البودكاست','Saved episodes':'الحلقات المحفوظة','YOUR PERSONAL LIBRARY':'مكتبتك الشخصية','Preview':'معاينة','Watch & listen':'شاهد واستمع','FEATURED CONVERSATION':'حوار مميز','Stock perspectives':'رؤى الأسهم','The conversation behind the markets.':'حوارات حول الأسواق.','From your channels':'من قنواتك','Video & audio':'فيديو وصوت','VIDEO PODCAST':'بودكاست مرئي','AUDIO PODCAST':'بودكاست صوتي','A wider perspective':'رؤية أوسع','Inside the conversation':'داخل الحوار',
    'YOUR CHANNELS':'قنواتك','Chosen around you.':'مختارة من أجلك.','Follow the conversations that matter':'تابع الحوارات التي تهمك','More to explore':'المزيد للاستكشاف',
    'GET STARTED':'ابدأ الآن','Start with your':'ابدأ بما','interests':'يهمك','Three steps from choosing to your dashboard.':'ثلاث خطوات من الاختيار إلى لوحة التحكم.','Learn more':'اعرف المزيد','Step 01':'الخطوة 01','Step 02':'الخطوة 02','Step 03':'الخطوة 03',
    'Choose channels':'اختر القنوات','Select 1–5 available channels.':'اختر من قناة واحدة إلى خمس قنوات متاحة.','Choose a billing period and review your selection.':'اختر فترة الفوترة وراجع اختياراتك.','Register and verify':'سجّل وتحقق من هويتك','Complete digital KYC. After AlKhizanah approval, pay to access your channels.':'أكمل إجراءات التحقق الرقمي من الهوية. بعد موافقة الخزانة، ادفع للوصول إلى قنواتك.',
    'Founder':'المؤسس','The':'الرؤية','perspective':'المتميزة','behind':'وراء','the analysis':'التحليل','Dr. Faisal Al-Malik':'د. فيصل المالك','is a Saudi entrepreneur, financial advisor, and economic consultant with a background in civil engineering, economics, and financial engineering.':'رائد أعمال سعودي ومستشار مالي واقتصادي، يمتلك خبرة في الهندسة المدنية والاقتصاد والهندسة المالية.','About Dr. Faisal':'عن د. فيصل','Market Expert':'خبير أسواق','20+ Years Experience':'أكثر من 20 عاماً من الخبرة','Financial Analyst':'محلل مالي','Global Markets':'الأسواق العالمية','Trusted Advisor':'مستشار موثوق','Clients Worldwide':'عملاء حول العالم',
    'MEMBERSHIP FAQS':'أسئلة شائعة عن العضوية','Questions before':'أسئلة قبل','you':'أن','invest':'تستثمر','Straight answers on markets, membership and billing, so you can start with confidence.':'إجابات واضحة عن الأسواق والعضوية والفوترة لتبدأ بثقة.','Talk to an analyst':'تحدث إلى محلل','Replies within one business day':'الرد خلال يوم عمل واحد',
    'How do I choose channels?':'كيف أختار القنوات؟','Explore the available channels and select the markets and analysis that interest you when building your package.':'استكشف القنوات المتاحة واختر الأسواق والتحليلات التي تهمك عند إنشاء باقتك.',
    'What is included in membership?':'ماذا تشمل العضوية؟','Membership includes access to the channels you select, recent analysis and your personal market dashboard.':'تشمل العضوية الوصول إلى القنوات التي تختارها وأحدث التحليلات ولوحة الأسواق الخاصة بك.',
    'What billing periods are available?':'ما فترات الفوترة المتاحة؟','Choose the billing period that fits your package during checkout. Pricing details will be shown before you confirm.':'اختر فترة الفوترة المناسبة لباقتك عند إتمام الطلب. ستظهر تفاصيل الأسعار قبل التأكيد.',
    'Can I change my channels?':'هل يمكنني تغيير قنواتي؟','Channel changes and any applicable terms will be shown in your account or package settings.':'ستظهر خيارات تغيير القنوات والشروط المطبقة في إعدادات حسابك أو باقتك.',
    'Can I turn off automatic renewal?':'هل يمكنني إيقاف التجديد التلقائي؟','Check your subscription settings for renewal options and the terms applicable to your package.':'راجع إعدادات اشتراكك لمعرفة خيارات التجديد والشروط المطبقة على باقتك.',
    'Your next step':'خطوتك التالية','Choose what you want to':'اختر ما تريد','follow':'متابعته','Explore the channels and build a package around your interests.':'استكشف القنوات وأنشئ باقة تناسب اهتماماتك.','Markets':'الأسواق','Large caps':'شركات كبرى','ETF':'صندوق متداول','Forex':'العملات','Bonds':'السندات','Gold':'الذهب','Commodities':'السلع','None selected':'لم يتم اختيار أي قناة',
    'Explore':'استكشف','Analysis archive':'أرشيف التحليلات','Membership':'العضوية','Create an account':'إنشاء حساب','My account':'حسابي','Preference survey':'استبيان التفضيلات','Admin dashboard (demo)':'لوحة الإدارة (تجريبية)','Legal':'الشروط القانونية','Terms & conditions':'الشروط والأحكام','Privacy policy':'سياسة الخصوصية','Market risk disclaimer':'إخلاء مسؤولية مخاطر السوق','© 2026 Dr. Faisal Almalik':'© 2026 د. فيصل المالك','Market analysis platform. Any figures shown are sample data.':'منصة لتحليل الأسواق. جميع الأرقام المعروضة بيانات نموذجية.'
  };
  const button = document.getElementById('language-switch');
  const originals = new WeakMap();
  let language = 'en';
  function translate(node) {
    if (!node || node.nodeType !== Node.TEXT_NODE || !node.parentElement || node.parentElement.closest('script,style,#language-switch')) return;
    const text = node.nodeValue, trimmed = text.trim();
    if (!trimmed) return;
    if (language === 'ar') {
      let translated = translations[trimmed];
      if (!translated && /^\d+ selected$/.test(trimmed)) translated = trimmed.split(' ')[0] + ' مختارة';
      if (translated) { if (!originals.has(node)) originals.set(node, text); node.nodeValue = text.replace(trimmed, translated); }
    } else if (originals.has(node)) { node.nodeValue = originals.get(node); originals.delete(node); }
  }
  function scan(root) {
    if (root.nodeType === Node.TEXT_NODE) return translate(root);
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node; while ((node = walker.nextNode())) translate(node);
  }
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    window.dispatchEvent(new Event('resize'));
    button.textContent = next === 'ar' ? 'English' : 'العربية';
    button.lang = next === 'ar' ? 'en' : 'ar';
    button.setAttribute('aria-label', next === 'ar' ? 'Switch to English' : 'Switch to Arabic');
    document.querySelector('#top h1').setAttribute('aria-label', next === 'ar' ? 'رؤية أوضح للأسواق التي تتابعها' : 'A clearer view of the markets you follow');
    scan(document.body);
    try { localStorage.setItem('site-language', next); } catch (_) {}
  }
  button.addEventListener('click', function () { setLanguage(language === 'en' ? 'ar' : 'en'); });
  new MutationObserver(function (records) { if (language !== 'ar') return; records.forEach(function (record) { if (record.type === 'characterData') translate(record.target); else record.addedNodes.forEach(scan); }); }).observe(document.body, {childList:true, characterData:true, subtree:true});
  try { if (localStorage.getItem('site-language') === 'ar') setLanguage('ar'); } catch (_) {}
})();
