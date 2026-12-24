const I={
 auto:'<path d="M21 12a9 9 0 0 1-15.5 6.2M3 12a9 9 0 0 1 15.5-6.2"/><path d="M21 4v5h-5M3 20v-5h5"/>',
 file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
 wrench:'<path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 6.3-6.3a4 4 0 0 1-5-5L13 5z" transform="translate(-2 -1)"/><path d="M4 20l5-5"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
 paper:'<path d="M8 3h9a2 2 0 0 1 2 2v14l-3-2-3 2-3-2-3 2V5a2 2 0 0 1 2-2z" transform="translate(-1 0)"/><path d="M10 8h5M10 12h5"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/>',
 data:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M8 11h6"/>',
 maint:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
 home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.2 2.2 3.7 5"/>',
 crane:'<path d="M4 21V5h10M4 5l4-3M14 5v4M8 21V11h4v10M16 21v-6h4v6M2 21h20"/>',
 brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
 check:'<path d="M5 12l5 5 9-10"/>',
 building:'<path d="M4 21V4h10v17M14 9h6v12M8 8h2M8 12h2M8 16h2M17 13h0M17 17h0M2 21h20"/>',
 fb:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
 ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
 x:'<path d="M4 4l16 16M20 4L4 20"/>',
 li:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.1M12 17v-6M12 13.5c0-1.5 1-2.5 2.3-2.5S16 12 16 13.5V17"/>'
};
const sv=(k,w=1.7)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
/* Content taken from the original site: amlakcloud.com/new-home-ar/ (Arabic) and amlakcloud.com/new-home/ (English), same sections in the same order. */
const T={
 ar:{
  nav:['الرئيسية','من نحن','الخدمات'],contactUs:'تواصل معنا',
  brand:'AMLAK CLOUD',h1a:':AMLAK CLOUD',h1b:'إدارة عقاراتك بذكاء وسهولة',
  lead:'الحل الأمثل لإدارة العقارات والإيجارات في قطر.',book:'احجز استشارتك المجانية',
  clients:'عملائنا',
  pH:'هل تواجه هذه الصعوبات في إدارة عقاراتك؟',pP:'الحل الأمثل لإدارة العقارات والإيجارات في قطر.',
  pCta:'حان الوقت للانتقال إلى إدارة أكثر ذكاء مع AMLAK CLOUD',
  sH1:'الحل:',sH2:'AMLAK CLOUD',sP:'منصة سحابية متكاملة وسهلة الاستخدام تمكنك من إدارة جميع جوانب عقاراتك من مكان واحد:',
  aH1:'من يستفيد من',aH2:'AMLAK CLOUD',
  fH:'الميزات',
  lH:'خطة الإطلاق السريع',
  cH1:'إدارة عقاراتك لا يجب أن تكون معقدة. مع AMLAK CLOUD، يمكنك اختصار شهور من العمل اليدوي',cH2:'إلى دقائق.',
  start:'ابدأ الآن',demo:'تجربة العرض التجريبي',
  news:'انضم إلى النشرة الإخبارية لأملاك',newsPh:'بريدك الإلكتروني',sub:'اشترك',okMsg:'شكراً لك. هذه صفحة معاينة، فلم يُرسل شيء.',
  tag:'إدارة عقاراتك بذكاء وسهولة',links:'الروابط',
  copy:'© 2025 AMLAK CLOUD. جميع الحقوق محفوظة',
  preview:'صفحة معاينة لتصميم جديد. المحتوى من موقع أملاك كلاود الحالي.'
 },
 en:{
  nav:['Home','About Us','Services'],contactUs:'Contact Us',
  brand:'AMLAK CLOUD',h1a:'Manage Your Properties',h1b:'Smartly & Easily',
  lead:'The ultimate solution for real estate and rental management in Qatar.',book:'Free Consultation',
  clients:'Our Clients',
  pH:'Are you facing these issues in managing your properties?',pP:'The ultimate solution for real estate and rental management in Qatar.',
  pCta:'It’s time to move to smarter, more efficient property management with AMLAK CLOUD.',
  sH1:'The Solution:',sH2:'AMLAK CLOUD',sP:'A comprehensive and user-friendly cloud platform that lets you manage everything from one place',
  aH1:'Who Benefits From',aH2:'AMLAK CLOUD',
  fH:'Key Features',
  lH:'Quick Launch Plan',
  cH1:'Property management shouldn’t be complicated. With AMLAK CLOUD, months of manual work can be',cH2:'reduced to minutes.',
  start:'Get Started Today',demo:'Request Free Demo',
  news:'Join the Amlak Newsletter',newsPh:'Your email address',sub:'Subscribe',okMsg:'Thank you. This is a preview page, so nothing was sent.',
  tag:'Manage Your Properties Smartly and Easily',links:'Main Links',
  copy:'© 2025 AMLAK CLOUD. All Rights Reserved.',
  preview:'Preview of a new design. Content is from the current AMLAK CLOUD website.'
 }
};
T.ar.bookAlt=T.ar.book;T.en.bookAlt='Book Free Consultation';
const probs=[
 {i:'paper',ar:'التتبع اليدوي والملفات الورقية التي تستهلك وقتك وجهدك',en:'Manual tracking and paperwork that waste time & effort'},
 {i:'card',ar:'صعوبة متابعة المدفوعات وتجنب التأخير',en:'Difficulty monitoring payments and avoiding delays'},
 {i:'data',ar:'نقص البيانات والتحليلات لاتخاذ قرارات دقيقة',en:'Lack of data and insights for informed decisions'},
 {i:'maint',ar:'إدارة الصيانة بطرق معقدة وغير فعالة',en:'Complicated maintenance management'}
];
const sols=[
 {i:'auto',ar:['أتمتة العمليات','تحصيل الإيجارات وتجديد العقود تلقائيا'],en:['Automated Processes','Rent collection and contract renewals']},
 {i:'file',ar:['إدارة العقود والفواتير','إنشاء وتتبع العقود والفواتير بسهولة'],en:['Contract & billing management','Create and track invoices/contracts easily']},
 {i:'wrench',ar:['إدارة الصيانة','استقبال وجدولة الطلبات مع متابعة الحالة'],en:['Maintenance management','Receive, schedule, and track requests']},
 {i:'chart',ar:['التقارير والتحليلات','رؤى دقيقة وفورية حول الأداء المالي'],en:['Analytics and reporting','Real-time financial performance insights']},
 {i:'user',ar:['بوابة المستأجر','تجربة سلسة للمستأجرين'],en:['Tenant portal','Smooth experience for tenants']},
 {i:'shield',ar:['أمان عالي','تشفير وحماية بيانات متوافقة مع المعايير القطرية'],en:['High security','Advanced encryption, compliant with Qatari standards']}
];
const aud=[
 {i:'home',ar:'ملاك العقارات الذين لديهم وحدات متعددة',en:'Property owners with multiple units'},
 {i:'building',ar:'شركات إدارة الأملاك والمجمعات',en:'Real estate management companies'},
 {i:'crane',ar:'المطورون العقاريون لإدارة المشاريع',en:'Developers managing large projects'},
 {i:'brief',ar:'الوكالات العقارية لتقديم خدمات احترافية',en:'Agencies offering property management services'}
];
const feats=[
 {i:'building',ar:['إدارة العقارات','سكنية، تجارية، مواقف…'],en:['Property management','Residential, commercial, parking…']},
 {i:'users',ar:['إدارة المستأجرين','تتبع العقود، مواعيد الدفع والتجديد، التأمين'],en:['Tenant management','Contracts, payment dates, renewals, insurance']},
 {i:'card',ar:['الفواتير والمدفوعات','إصدار تلقائي، تنبيهات، دفع عبر البريد الإلكتروني أو WhatsApp'],en:['Billing & payments','Automated invoices, reminders, WhatsApp/email payments']}
];
const steps=[
 {ar:['التصميم والإعداد','جاهز خلال 4 أسابيع'],en:['Setup customization','Ready in 4 weeks']},
 {ar:['إطلاق تجريبي','أسبوعان لضمان الأداء'],en:['Pilot launch','Ready in 2 weeks']},
 {ar:['الدعم والتدريب','دعم كامل لفريقك'],en:['Support and training','Full team onboarding']}
];
const clients=[{src:'assets/client-pearl-gates.png',alt:'The Pearl Gates',h:40},{src:'assets/client-fg-realty.png',alt:'FG Realty',h:26}];
const socials=[{k:'fb',n:'Facebook'},{k:'ig',n:'Instagram',u:'https://www.instagram.com/amlak.cloud/'},{k:'x',n:'X'},{k:'li',n:'LinkedIn'}];
/* Photos from Unsplash (free licence), colour-graded to the Amlak Cloud palette. */
const photos={
 living:{f:'assets/living.webp',by:'Pipcke',u:'pipcke',ar:'صالة معيشة هادئة',en:'A calm living room'},
 sunset:{f:'assets/westbay-sunset.webp',by:'Ömer Evren',u:'omerevren',ar:'أبراج الخليج الغربي وقت الغروب، الدوحة',en:'West Bay towers at sunset, Doha'},
 dhow:{f:'assets/dhow-mia.webp',by:'Hongbin',u:'hbsun2013',ar:'سفن المحامل قرب متحف الفن الإسلامي، الدوحة',en:'Dhows by the Museum of Islamic Art, Doha'},
 katara:{f:'assets/katara-lusail.webp',by:'Popup Agency',u:'popup_agency',ar:'أبراج كتارا في لوسيل',en:'Katara Towers, Lusail'},
 qanat:{f:'assets/qanat-quartier.webp',by:'Visit Qatar',u:'visitqatar',ar:'قناة كوارتييه في اللؤلؤة',en:'Qanat Quartier, The Pearl'},
 night:{f:'assets/westbay-night.webp',by:'Visit Qatar',u:'visitqatar',ar:'أبراج الدفنة ليلاً',en:'Dafna towers at night'},
 pearl:{f:'assets/pearl-night.webp',by:'Akbar Nemati',u:'akbarnemati',ar:'جزيرة اللؤلؤة ليلاً',en:'The Pearl at night'},
 corniche:{f:'assets/corniche-skyline.webp',by:'Shahaz Wangare',u:'shahaz',ar:'أفق الدوحة من حديقة المتحف على الكورنيش',en:'Doha skyline from the Corniche'}
};
const creditHTML=()=>{const seen={};return (L==='ar'?'الصور من Unsplash: ':'Photos from Unsplash: ')+Object.values(photos).filter(p=>!seen[p.u]&&(seen[p.u]=1)).map(p=>`<a href="https://unsplash.com/@${p.u}?utm_source=amlak_cloud_preview&utm_medium=referral" target="_blank" rel="noopener">${p.by}</a>`).join(L==='ar'?'، ':', ')};
const $=s=>document.querySelector(s);
let L='ar';
try{L=localStorage.getItem('amlak-lang')||'ar'}catch(e){}
function paint(){
 const t=T[L],r=document.documentElement;
 r.lang=L;r.dir=L==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(el=>{const v=t[el.dataset.i];if(v!=null)el.textContent=v});
 document.querySelectorAll('[data-ph]').forEach(el=>el.placeholder=t[el.dataset.ph]);
 document.querySelectorAll('[data-ico]').forEach(el=>el.innerHTML=sv(el.dataset.ico,+(el.dataset.w||1.8)));
 document.querySelectorAll('[data-lang]').forEach(el=>el.textContent=L==='ar'?'English':'العربية');
 document.querySelectorAll('.ok').forEach(el=>el.hidden=true);
 document.title=(L==='ar'?'أملاك كلاود | إدارة عقاراتك بذكاء وسهولة':'Amlak Cloud | Manage Your Properties Smartly & Easily');
 if(window.draw)window.draw(t);
}
const socialHTML=()=>socials.map(s=>s.u?`<a href="${s.u}" target="_blank" rel="noopener" aria-label="${s.n}">${sv(s.k)}</a>`:`<span aria-label="${s.n}">${sv(s.k)}</span>`).join('');
document.addEventListener('click',e=>{
 if(e.target.closest('[data-lang]')){e.preventDefault();L=L==='ar'?'en':'ar';try{localStorage.setItem('amlak-lang',L)}catch(_){}paint()}
});
document.addEventListener('submit',e=>{
 const f=e.target;if(!f.matches('.leadform'))return;e.preventDefault();
 const req=[...f.querySelectorAll('[required]')].find(x=>!x.value.trim());if(req){req.focus();return}
 const ok=f.querySelector('.ok');ok.textContent=T[L].okMsg;ok.hidden=false;
});
/* Keep only the photos a page uses, so the credit line names only those photographers. */
const usePhotos=keys=>Object.keys(photos).forEach(k=>{if(!keys.includes(k))delete photos[k]});
const credHTML=()=>creditHTML().replace('Unsplash','<bdi>Unsplash</bdi>').replace(/<a /g,'<bdi><a ').replace(/<\/a>/g,'</a></bdi>');
const heroTitle=t=>L==='ar'?t.h1b:t.h1a+' '+t.h1b;
