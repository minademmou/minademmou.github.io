// Animated sidebar for desktop & tablet (phones keep the bottom tab bar; hidden by CSS under 761px).
// 3 states saved in localStorage 'md-sb': pill → rail → full. No libraries.
// Remembers the student's level / stream (md-level, md-stream6) and opens the menu on his own units.
(() => {
if (window.__msb) return; window.__msb = 1;
const BASE = new URL('../', document.currentScript.src).href; // site root (works on GitHub Pages and Cloudflare)
const INSTA = 'https://www.instagram.com/mrs_mina.eng/';
const I = {ar:0, fr:1, en:2};
const get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
let lang = I[get('md-lang')] !== undefined ? get('md-lang') : 'ar';
const T = a => Array.isArray(a) ? a[I[lang]] : a;

const UI = {
 home:['الرئيسية','Accueil','Home'], bac:['البكالوريا','Bac','Bac'], bem:['BEM 4AM','BEM 4AM','BEM 4AM'],
 tests:['الاختبارات','Examens','Tests'], game:['لعبة الساحة','Jeu de l’arène','Arena game'], insta:['إنستغرام','Instagram','Instagram'],
 search:['ابحث عن درس…','Chercher une leçon…','Search a lesson…'], all:['ابحث في كل الموقع ←','Chercher dans tout le site →','Search the whole site →'],
 none:['لا توجد نتيجة هنا','Aucun résultat ici','No result here'],
 newB:['جديد','Nouveau','New'], seq:['المقطع','Séquence','Sequence'], unit:['الوحدة','Unité','Unit'],
 change:['غيّر شعبتك','Changer de filière','Change your stream'], pick:['اختر شعبتك','Choisis ta filière','Choose your stream'],
 open:['افتح القائمة','Ouvrir le menu','Open the menu'], expand:['وسّع القائمة','Agrandir le menu','Expand the menu'],
 collapse:['صغّر القائمة','Réduire le menu','Collapse the menu'], close:['أغلق','Fermer','Close'], theme:['فاتح / داكن','Clair / sombre','Light / dark'],
 menu:['القائمة','Menu','Menu'], parents:['للأولياء','Pour les parents','For parents'], plan:['خطة المراجعة','Plan de révision','Revision plan'],
 card:['جديد: اختبارات بكالوريا 2027','Nouveau : examens du Bac 2027','New: Bac 2027 tests'], cardS:['تدرّب قبل الامتحان','Entraîne-toi avant l’examen','Practise before the exam']
};
const STREAMS = [
 ['se','sci',['علوم تجريبية','Sciences expérimentales','Experimental sciences']],
 ['m','sci',['رياضيات','Mathématiques','Mathematics']],
 ['tm','sci',['تقني رياضي','Technique mathématique','Technical maths']],
 ['ge','sci',['تسيير واقتصاد','Gestion et économie','Management & economics']],
 ['lp','lit',['آداب وفلسفة','Lettres et philosophie','Letters & philosophy']],
 ['fl','lit',['لغات أجنبية','Langues étrangères','Foreign languages']]
];
const UNITS = {
 sci:[['sci-ethics','Ethics in Business'],['sci-safety','Safety First'],['sci-astronomy','Astronomy'],['sci-family','We Are a Family']],
 lit:[['lit-ancient','Ancient Civilizations'],['lit-ethics','Ethics in Business'],['lit-education','Education in the World'],['lit-family','We Are a Family']]
};
const SEQS = [['bem-1','Landmarks & Outstanding Figures'],['bem-2','Personality & Experiences'],['bem-3','Community & Citizenship']];
const NEW = {bac:true, bem:true}; // small badges on new content
const SHOW_CARD = false; // "New: Bac 2027 tests" card: hidden until the tests exist (her decision, 21 Dec 2026)
const ICON = {
 home:'M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10', cap:'M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5', book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5',
 exam:'M9 3h6v3H9zM6 5h12v16H6zM9 11h6M9 15h4', play:'M7 4v16l13-8z', insta:'M4 4h16v16H4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 7h.01',
 search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3', moon:'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z', chev:'M6 9l6 6 6-6',
 x:'M6 6l12 12M18 6L6 18', cal:'M4 6h16v14H4zM4 10h16M9 3v5M15 3v5', family:'M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM2 21v-3a5 5 0 0 1 10 0v3M13 21v-2a4 4 0 0 1 8 0v2', side:'M4 4h16v16H4zM10 4v16', dots:'M5 12h.01M12 12h.01M19 12h.01', star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z'
};
const ic = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
const url = p => BASE + p;

// where are we? → active section + current page
const rel = decodeURIComponent(new URL(location.href).pathname).slice(new URL(BASE).pathname.length);
const isHome = rel === '' || rel === 'index.html';
let active = 'home';
if (/^units\/bem/.test(rel) || /^lessons\/bem-/.test(rel)) active = 'bem';
else if (/^units\//.test(rel) || /^lessons\//.test(rel)) active = 'bac';
else if (/^arena\//.test(rel)) active = 'game';
else if (/^exams\//.test(rel)) active = 'tests';
else if (/^plan\//.test(rel)) active = 'plan';
else if (/^parents\//.test(rel)) active = 'parents';
else if (isHome && location.hash === '#exams') active = 'tests';
const here = (rel.match(/^units\/([a-z0-9-]+)\//) || [])[1] || '';

let s6 = get('md-stream6'); if (!STREAMS.some(s => s[0] === s6)) s6 = '';
const group = s6 ? STREAMS.find(s => s[0] === s6)[1] : (here.startsWith('lit-') ? 'lit' : here.startsWith('sci-') ? 'sci' : '');
let open = {bac: active === 'bac' || (active === 'home' && get('md-level') === 'bac'), bem: active === 'bem' || (active === 'home' && get('md-level') === 'bem')};
let picking = !s6 && !group;
const wide = () => matchMedia('(min-width:761px)').matches;
let state = ['pill','rail','full'].includes(get('md-sb')) ? get('md-sb') : 'rail';

// a <div role=navigation>, not <nav>: some pages (the Arena) style every <nav> for their own menus
const nav = document.createElement('div');
nav.className = 'msb'; nav.id = 'msb'; nav.setAttribute('role', 'navigation');
document.body.appendChild(nav); document.body.classList.add('msb-on');

function item(key, icon, label, href, extra = ''){
 const on = active === key ? ' on' : '';
 const badge = NEW[key] ? `<span class="msb-badge">${T(UI.newB)}</span>` : '';
 if (key === 'bac' || key === 'bem') return `<li><button class="msb-item${on}" data-k="${key}" aria-expanded="${!!open[key]}" aria-controls="msb-${key}"${on ? ' aria-current="true"' : ''}>${ic(icon)}<span>${label}</span>${badge}<span class="chev">${ic('chev')}</span></button>${extra}</li>`;
 return `<li><a class="msb-item${on}" data-k="${key}" href="${href}"${on ? ' aria-current="page"' : ''}${key==='insta' ? ' target="_blank" rel="noopener"' : ''}>${ic(icon)}<span>${label}</span>${badge}</a></li>`;
}
function bacSub(){
 const g = group, list = g ? UNITS[g] : [];
 const sName = s6 ? T(STREAMS.find(s => s[0] === s6)[2]) : '';
 return `<div class="msb-sub2${open.bac ? ' open' : ''}" id="msb-bac"><div><ul class="msb-menu">
  ${g ? `<li class="grp">${sName || T(UI.unit)}</li>` + list.map(([id,t],i) => `<li><a href="${url('units/' + id + '/')}" class="${id===here?'here':''}">${i+1}. <span dir="ltr">${t}</span></a></li>`).join('') : ''}
  ${picking ? `<li class="grp">${T(UI.pick)}</li>` + STREAMS.map(([k,,n]) => `<li><button class="msb-link" data-s="${k}">${T(n)}</button></li>`).join('')
            : `<li><button class="msb-link" data-change>🔄 ${T(UI.change)}</button></li>`}
</ul></div></div>`;
}
function bemSub(){
 return `<div class="msb-sub2${open.bem ? ' open' : ''}" id="msb-bem"><div><ul class="msb-menu">${SEQS.map(([id,t],i) => `<li><a href="${url('units/' + id + '/')}" class="${id===here?'here':''}">${T(UI.seq)} ${i+1} · <span dir="ltr">${t}</span></a></li>`)
.join('')}</ul></div></div>`;
}
const LABEL = {home:UI.home, bac:UI.bac, bem:['BEM','BEM','BEM'], tests:UI.tests, game:UI.game, plan:UI.plan, parents:UI.parents};

function render(){
 nav.setAttribute('aria-label', T(UI.menu));
 nav.dataset.state = state;
 document.body.classList.toggle('msb-railon', state === 'rail');
 nav.innerHTML = `
<button class="msb-pill" data-go="rail" aria-label="${T(UI.open)}" aria-expanded="false"><img src="${url('assets/badge.png')}" alt="" width="40" height="40">${ic('side')}</button>
<div class="msb-rail" role="group" aria-label="${T(UI.menu)}">
 <button class="logo" data-go="full" aria-label="${T(UI.expand)}" title="${T(UI.expand)}"><img src="${url('assets/badge.png')}" alt="" width="44" height="44"></button>
 <hr>
 ${[['home','home',url('')],['bac','cap',url('units/')],['bem','book',url('units/bem/')],['tests','exam',url('#exams')],['game','play',url('arena/')],['insta','insta',INSTA]]
   .map(([k,i,h]) => `<a href="${h}" class="${active===k?'on':''}" aria-label="${T(UI[k] || LABEL[k])}" title="${T(UI[k] || LABEL[k])}"${active===k?' aria-current="page"':''}${k==='insta'?' target="_blank" rel="noopener"':''}>${ic(i)}${NEW[k]?'<span class="msb-dot"></span>':''}</a>`).join('')}
 <hr>
 <button data-go="search" aria-label="${T(UI.search)}" title="Ctrl K">${ic('search')}</button>
 <button data-theme-t aria-label="${T(UI.theme)}" title="${T(UI.theme)}">${ic('moon')}</button>
 <button data-go="pill" aria-label="${T(UI.collapse)}" title="${T(UI.collapse)}">${ic('x')}</button>
</div>
<div class="msb-full" role="group" aria-label="${T(UI.menu)}">
 <div class="msb-spine" aria-hidden="true"><span class="msb-mark"></span><b>${T(LABEL[active] || UI.home)}</b></div>
 <div class="msb-body">
  <div class="msb-head"><a href="${url('')}" aria-label="${T(UI.home)}"><img src="${url('assets/badge.png')}" alt="" width="54" height="54"></a>
   <div><div class="msb-name">Mrs Mina Demmou</div><div class="msb-sub">Bac &amp; BEM English</div></div>
   <button class="msb-x" data-go="rail" aria-label="${T(UI.collapse)}">${ic('x')}</button></div>
  <label class="msb-search">${ic('search')}<input id="msb-q" type="search" autocomplete="off" placeholder="${T(UI.search)}" aria-label="${T(UI.search)}"><kbd>Ctrl K</kbd></label>
  <div class="msb-scroll">
   <ul class="msb-menu msb-res" id="msb-res" hidden></ul>
   <ul class="msb-menu" id="msb-menu">
    ${item('home','home',T(UI.home),url(''))}
    ${item('bac','cap',T(UI.bac),'',bacSub())}
    ${item('bem','book',T(UI.bem),'',bemSub())}
    ${item('tests','exam',T(UI.tests),url('#exams'))}
    ${item('game','play',T(UI.game),url('arena/'))}
    ${item('plan','cal',T(UI.plan),url('plan/'))}
    ${item('parents','family',T(UI.parents),url('parents/'))}
    ${item('insta','insta',T(UI.insta),INSTA)}
   </ul>
   ${SHOW_CARD ? `<a class="msb-new" href="${url('#exams')}">${ic('star')}<span>${T(UI.card)}<small>${T(UI.cardS)}</small></span></a>` : ''}
  </div>
  <div class="msb-foot"><div class="msb-lang" role="group" aria-label="Language">${[['ar','ع'],['fr','FR'],['en','EN']].map(([k,n]) => `<button data-l="${k}" class="${k===lang?'on':''}" aria-pressed="${k===lang}">${n}</button>`).join('')}</div>
   <button class="msb-theme" data-theme-t aria-label="${T(UI.theme)}">${ic('moon')}</button></div>
 </div>
</div>`;
 placeMark();
}
// spine mark sits at the height of the active item, so the two look joined
function placeMark(){
 const m = nav.querySelector('.msb-mark'), a = nav.querySelector('#msb-menu .msb-item.on');
 if (!m) return;
 if (!a || state !== 'full') { m.classList.remove('on'); return; }
 const top = a.getBoundingClientRect().top - nav.querySelector('.msb-full').getBoundingClientRect().top;
 m.style.top = top + 'px'; m.style.height = a.offsetHeight + 'px'; m.classList.add('on');
}

function go(s, focus){
 state = s; set('md-sb', s); render();
 if (!focus) return;
 const t = s === 'full' ? nav.querySelector(focus === 'search' ? '#msb-q' : '.msb-x') : s === 'rail' ? nav.querySelector('.msb-rail .logo') : nav.querySelector('.msb-pill');
 if (t) requestAnimationFrame(() => t.focus());
}

// search: menu entries here; "whole site" goes to the home search (?q=)
function entries(){
 const e = [[T(UI.home), url('')],[T(UI.tests), url('#exams')],[T(UI.game), url('arena/')]];
 for (const g of ['sci','lit']) for (const [id,t] of UNITS[g]) e.push([t, url('units/' + id + '/'), (g==='sci' ? 'Bac · Sci' : 'Bac · Lit')]);
 SEQS.forEach(([id,t],i) => e.push([t, url('units/' + id + '/'), 'BEM ' + (i+1)]));
 return e;
}
function search(q){
 const res = nav.querySelector('#msb-res'), menu = nav.querySelector('#msb-menu');
 q = q.trim().toLowerCase();
 if (!q) { res.hidden = true; menu.hidden = false; return; }
 const hits = entries().filter(([t,,s]) => (t + ' ' + (s||'')).toLowerCase().includes(q)).slice(0, 6);
 res.innerHTML = (hits.length ? hits.map(([t,h,s]) => `<li><a class="msb-item" href="${h}"><span dir="ltr">${t}</span><small>${s||''}</small></a></li>`).join('') : `<li class="msb-empty">${T(UI.none)}</li>`)
  + `<li><a class="msb-item" href="${url('?q=' + encodeURIComponent(q))}">${ic('search')}<span>${T(UI.all)}</span></a></li>`;
 res.hidden = false; menu.hidden = true;
}

nav.addEventListener('click', e => {
 const g = e.target.closest('[data-go]');
 if (g) { const s = g.dataset.go; if (s === 'search') go('full', 'search'); else go(s, true); return; }
 const k = e.target.closest('button.msb-item[data-k]');
 if (k) { const key = k.dataset.k; open[key] = !open[key];
  k.setAttribute('aria-expanded', open[key]); nav.querySelector('#msb-' + key).classList.toggle('open', open[key]);
  setTimeout(placeMark, 380); return; }
 const s = e.target.closest('[data-s]');
 if (s) { s6 = s.dataset.s; const grp = STREAMS.find(x => x[0] === s6)[1]; set('md-stream6', s6); set('md-stream', grp); set('md-level', 'bac');
  picking = false; location.href = url('units/#' + s6); return; }
 if (e.target.closest('[data-change]')) { picking = true; const sub = nav.querySelector('#msb-bac'); sub.outerHTML = bacSub(); nav.querySelector('#msb-bac [data-s]')?.focus(); return; }
 const l = e.target.closest('[data-l]');
 if (l) { set('md-lang', l.dataset.l); location.reload(); return; }
 if (e.target.closest('[data-theme-t]')) { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; set('md-theme', r.dataset.theme); }
});
nav.addEventListener('input', e => { if (e.target.id === 'msb-q') search(e.target.value); });
nav.addEventListener('keydown', e => {
 if (e.target.id === 'msb-q' && e.key === 'Enter') { const a = nav.querySelector('#msb-res a'); if (a) location.href = a.href; }
});
addEventListener('keydown', e => {
 if (!wide()) return;
 if (e.key === 'Escape' && state === 'full') { e.preventDefault(); go('rail', true); return; }
 // Ctrl/⌘+K: the home page has its own search dialog; elsewhere open the panel search
 if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !document.getElementById('openK')) { e.preventDefault(); go('full', 'search'); }
});
// click outside the full panel folds it back to the rail
document.addEventListener('pointerdown', e => { if (state === 'full' && wide() && !nav.contains(e.target)) go('rail'); });
addEventListener('hashchange', () => { if (isHome) { active = location.hash === '#exams' ? 'tests' : 'home'; render(); } });
addEventListener('resize', () => { if (state === 'full') placeMark(); });
render();
})();
