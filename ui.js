/* Product screens for the AMLAK CLOUD preview pages.
   Layout, labels and figures follow the app screens in AMLAK CLOUD's own Instagram posts;
   the figures are sample data. Colours come from CSS variables, so each page themes them. */
I.wallet='<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 14h2"/>';
I.homeb='<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>';
I.search='<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>';
I.bell='<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>';
I.grid='<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>';
I.task='<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>';
const UIT={
 ar:{nav:['الرئيسية','العقود','التحصيل','الصيانة','التقارير'],search:'ابحث عن عقد، مستأجر، وحدة…',hi:'مرحباً بك',sub:'أهلاً بك في لوحة التحكم',
  k:[['120','وحدة','homeb'],['45','تحصيل','wallet'],['8','مستأجر','user'],['12','عقد','file']],
  ch:'إجمالي التحصيلات',months:['يناير','فبراير','مارس','أبريل','مايو','يونيو'],dn:'حالة الوحدات',dnc:'إجمالي',dl:['مشغولة','تحت الصيانة','شاغرة'],
  dash:'لوحة التحكم',perf:'ملخص الأداء',pk:[['8','المهام'],['26','المستأجرين'],['42','الوحدات'],['18','العقارات']],units:'الوحدات',occ:'نسبة الإشغال',
  tasksH:'المهام المطلوبة',tasks:[['تجديد عقد','شقة 12','عرض'],['طلب صيانة','شقة 5','متابعة']],sample:'بيانات توضيحية'},
 en:{nav:['Home','Contracts','Collections','Maintenance','Reports'],search:'Search contracts, tenants, units…',hi:'Welcome back',sub:'Your dashboard at a glance',
  k:[['120','Units','homeb'],['45','Collections','wallet'],['8','Tenants','user'],['12','Contracts','file']],
  ch:'Total collections',months:['Jan','Feb','Mar','Apr','May','Jun'],dn:'Unit status',dnc:'Total',dl:['Occupied','Under maintenance','Vacant'],
  dash:'Dashboard',perf:'Performance',pk:[['8','Tasks'],['26','Tenants'],['42','Units'],['18','Properties']],units:'Units',occ:'Occupancy rate',
  tasksH:'Tasks to do',tasks:[['Contract renewal','Apt 12','View'],['Maintenance request','Apt 5','Follow']],sample:'Sample data'}
};
const navIco=['homeb','file','wallet','wrench','chart'];
const uiChart=()=>`<svg class="u-ch" viewBox="0 0 520 170" preserveAspectRatio="none" aria-hidden="true"><g class="u-grid"><line x1="0" y1="20" x2="520" y2="20"/><line x1="0" y1="70" x2="520" y2="70"/><line x1="0" y1="120" x2="520" y2="120"/><line x1="0" y1="168" x2="520" y2="168"/></g><path class="u-area" d="M10 140 L110 118 L210 124 L310 92 L410 80 L510 46 L510 170 L10 170Z"/><polyline class="u-line" points="10,140 110,118 210,124 310,92 410,80 510,46"/>${[[10,140],[110,118],[210,124],[310,92],[410,80],[510,46]].map(([x,y])=>`<circle class="u-dot" cx="${x}" cy="${y}" r="5"/>`).join('')}</svg>`;
const uiDonut=c=>`<svg viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="15.9" fill="none" class="u-d0" stroke-width="5"/><circle cx="21" cy="21" r="15.9" fill="none" class="u-d1" stroke-width="5" stroke-dasharray="62 38" stroke-dashoffset="25"/><circle cx="21" cy="21" r="15.9" fill="none" class="u-d2" stroke-width="5" stroke-dasharray="13 87" stroke-dashoffset="-37"/><text x="21" y="21" text-anchor="middle" class="u-dn">8</text><text x="21" y="27" text-anchor="middle" class="u-dnl">${c}</text></svg>`;
/* Desktop screen, drawn at 1200x750 and scaled to fit its frame. */
function laptopScreen(){const u=UIT[L];return `<div class="u-desk" dir="${L==='ar'?'rtl':'ltr'}">
 <aside class="u-side"><div class="u-brand"><img src="assets/mark.webp" alt=""><b>AMLAK CLOUD</b></div>${u.nav.map((n,k)=>`<span class="u-nav${k?'':' on'}">${sv(navIco[k],1.8)}${n}</span>`).join('')}</aside>
 <div class="u-main">
  <div class="u-top"><span class="u-search">${sv('search',2)}${u.search}</span><span class="u-icons"><i>${sv('bell',1.8)}</i><i class="u-av"></i></span></div>
  <div class="u-hi"><b>${u.hi}</b><small>${u.sub}</small></div>
  <div class="u-kpis">${u.k.map(([v,l,i])=>`<div class="u-kpi"><span class="u-ki">${sv(i,1.8)}</span><b>${v}</b><small>${l}</small></div>`).join('')}</div>
  <div class="u-row"><div class="u-card"><h5>${u.ch}</h5>${uiChart()}<div class="u-mo">${u.months.map(m=>`<span>${m}</span>`).join('')}</div></div>
  <div class="u-card u-dcard"><h5>${u.dn}</h5><div class="u-donut">${uiDonut(u.dnc)}<ul>${u.dl.map((d,k)=>`<li><i class="u-l${k}"></i>${d}</li>`).join('')}</ul></div></div></div>
  <p class="u-sample">${u.sample}</p>
 </div></div>`}
/* Phone screen, drawn at 360x760. */
function phoneScreen(){const u=UIT[L];return `<div class="u-ph" dir="${L==='ar'?'rtl':'ltr'}">
 <div class="u-sb"><span>9:41</span><span class="u-sbi"><svg viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 16 12" aria-hidden="true"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.5 6.9a6.4 6.4 0 0 1 9 0L11.4 8a4.9 4.9 0 0 0-6.8 0zM1.3 4.7a9.5 9.5 0 0 1 13.4 0l-1.1 1.1a8 8 0 0 0-11.2 0z"/></svg><svg viewBox="0 0 27 12" aria-hidden="true"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor" opacity=".45"/><rect x="2.5" y="2.5" width="16" height="7" rx="1.6"/><rect x="24" y="4" width="2" height="4" rx="1" opacity=".45"/></svg></span></div>
 <div class="u-pt"><b>${u.dash}</b>${sv('grid',1.8)}</div>
 <div class="u-wel"><div><b>${u.hi}</b><small>${u.sub}</small></div><img src="assets/mark.webp" alt=""></div>
 <h6>${u.perf}</h6><div class="u-pk">${u.pk.map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join('')}</div>
 <h6>${u.units}</h6><div class="u-occ"><div><small>${u.occ}</small><b>85%</b></div><span class="u-bar"><i></i></span></div>
 <h6>${u.tasksH}</h6>${u.tasks.map(([a,b,c])=>`<div class="u-tk"><span class="u-tki">${sv(a===u.tasks[0][0]?'file':'wrench',1.8)}</span><span><b>${a}</b><small>${b}</small></span><em>${c}</em></div>`).join('')}
 <nav class="u-tab">${navIco.slice(0,4).map((i,k)=>`<span class="${k?'':'on'}">${sv(i,1.8)}<small>${u.nav[k]}</small></span>`).join('')}</nav>
</div>`}
/* Fit fixed-size screens to their frames. */
function fitScreens(){document.querySelectorAll('.dv-phone').forEach(e=>e.style.setProperty('--pw',e.offsetWidth+'px'));document.querySelectorAll('.dv-laptop').forEach(e=>e.style.setProperty('--lw',e.offsetWidth+'px'));document.querySelectorAll('[data-fit]').forEach(box=>{const w=+box.dataset.fit,inner=box.firstElementChild;if(!inner)return;const s=box.clientWidth/w;inner.style.transform=`scale(${s})`;box.style.height=(inner.offsetHeight*s)+'px'})}
function mountScreens(){document.querySelectorAll('[data-screen]').forEach(el=>{el.innerHTML=el.dataset.screen==='phone'?phoneScreen():laptopScreen()});fitScreens()}
window.addEventListener('resize',fitScreens);
