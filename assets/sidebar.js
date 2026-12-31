// Side menu: icon + title for everything. Tablet and computer: always visible. Phone: a bottom bar on every page, its last button opens this menu as a drawer.
(() => {
if (window.__msb) return; window.__msb = 1;
const BASE = new URL('../', document.currentScript.src).href;
const I = {ar:0, fr:1, en:2};
const get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
const ICON = {
 home:'M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10', cap:'M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5', book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5',
 list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01', exam:'M9 3h6v3H9zM6 5h12v16H6zM9 11h6M9 15h4', shelf:'M4 4h4v16H4zM10 4h4v16h-4zM16.5 5l3.4-.8L23 19l-3.4.8z',
 stamp:'M6 3h9l4 4v14H6zM15 3v4h4M9.5 14l2 2 4-4',
 star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z', cal:'M4 6h16v14H4zM4 10h16M9 3v5M15 3v5', play:'M7 4v16l13-8z', calc:'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',
 note:'M6 3h13v18H6zM3.500 7h4M3.500 12h4M3.500 17h4M11 9l5 5M16 9l-5 5', gauge:'M3 18a9 9 0 0 1 18 0M12 18l4.500-6M12 18h.01', ear:'M4 14v-2a8 8 0 0 1 16 0v2M4 14h4v6H4zM16 14h4v6h-4z',
 bolt:'M13 2L4 14h7l-1 8 9-12h-7z',
 more:'M4 6h7v7H4zM14 6h6v7h-6zM4 16h7v4H4zM14 16h6v4h-6z', family:'M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM2 21v-3a5 5 0 0 1 10 0v3M13 21v-2a4 4 0 0 1 8 0v2', insta:'M4 4h16v16H4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 7h.01'
};
// Coloured drawings for the main places, the same on the home doors and in the phone bar, so a pupil can find them without reading
const DRAW = (() => { const D = '#231938', P = '#6d3bd0', L = '#b79bf0', W = '#fbf9ff', G = '#e3ab45', s = `stroke="${D}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
 const N = {
 lessons:`<rect x="7" y="5" width="30" height="38" rx="4" fill="${L}" ${s}/><path d="M13 5v38M18 14h13M18 21h13M18 28h8" fill="none" ${s}/><path d="M33 41l2-8 9-12 5 4-9 12z" fill="${G}" ${s}/>`,
 exams:`<path d="M9 4h22l9 9v31H9z" fill="${W}" ${s}/><path d="M31 4v9h9" fill="${L}" ${s}/><path d="M15 17h12M15 24h9" ${s}/><circle cx="34" cy="34" r="11" fill="${P}" ${s}/><path d="M29 34l4 4 7-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
 daily:`<path d="M28 3L9 28h13l-3 18 20-26H26z" fill="${G}" ${s}/>`,
 books:`<rect x="5" y="9" width="11" height="34" rx="2" fill="${P}" ${s}/><rect x="16" y="5" width="11" height="38" rx="2" fill="${G}" ${s}/><path d="M29 12l10-3 9 32-10 3z" fill="${L}" ${s}/><path d="M5 17h11M16 13h11M16 35h11" ${s}/>`,
 hunt:`<circle cx="21" cy="20" r="14" fill="${W}" ${s}/><path d="M31 31l13 12" stroke="${G}" stroke-width="7" stroke-linecap="round"/><path d="M16 15l10 10M26 15L16 25" stroke="${P}" stroke-width="4" stroke-linecap="round"/>`,
 home:`<path d="M5 24L26 6l21 18" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 23v21h30V23L26 10z" fill="${L}" ${s}/><rect x="21" y="29" width="10" height="15" fill="${W}" ${s}/>`,
 units:`<path d="M14 22v13c6 5 18 5 24 0V22" fill="${G}" ${s}/><path d="M26 7l23 11-23 11L3 18z" fill="${L}" ${s}/><path d="M45 20v13" stroke="${G}" stroke-width="3" stroke-linecap="round"/>`};
 return k => `<svg class="draw" viewBox="0 0 52 48" aria-hidden="true">${N[k]}</svg>`; })();
window.MD_DRAW = DRAW;
// The phone's own Back button closes what is open (drawer, search, a choice) before it leaves the page
const LAY = []; window.MD_LAYER = {
 open(fn){ LAY.push(fn); try { history.pushState({...history.state, lay:LAY.length}, ''); } catch (e) {} },
 back(){ if (LAY.length) history.back(); },                                   // close the last one, its function runs
 drop(){ const n = LAY.length; LAY.length = 0; if (n) history.go(-n); }        // the choice was made: forget them quietly
};
addEventListener('popstate', e => { const n = (e.state && e.state.lay) || 0; while (LAY.length > n) LAY.pop()(); });
document.addEventListener('click', e => { const a = LAY.length && e.target.closest('a[href]'); if (!a || a.target || a.hasAttribute('download') || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
 e.preventDefault(); while (LAY.length) LAY.pop()(); location.replace(a.href); });
// My mistakes: every wrong answer of an exam, lesson, unit test, dictation or daily challenge. It comes back after 1, 3 and 7 days; three good answers and it is gone.
const DAY = () => Math.floor((Date.now() + 36e5) / 864e5), STEP = [1, 3, 7];
window.MD_ERR = {
 all(){ try { const l = JSON.parse(get('md-errors') || '[]'); return Array.isArray(l) ? l.filter(x => x && x.k !== 'say') : []; /* old dictation mistakes needed the voice, now removed */ } catch (e) { return []; } },
 save(l){ try { localStorage.setItem('md-errors', JSON.stringify(l.slice(-150))); } catch (e) {} },
 add(x){ const l = this.all().filter(y => y.i !== x.i); l.push({...x, s:0, d:DAY() + 1}); this.save(l); },   // {i:id, q:question, a:answer, o:choices?, u:page, n:where from}
 mark(i, ok){ const l = this.all(), x = l.find(y => y.i === i); if (!x) return; if (!ok) { x.s = 0; x.d = DAY() + 1; } else if (++x.s >= STEP.length) l.splice(l.indexOf(x), 1); else x.d = DAY() + STEP[x.s]; this.save(l); },
 due(){ const t = DAY(); return this.all().filter(x => x.d <= t); }, day:DAY
};
// {g, t} starts a group: a heading that opens on phones, a thin line on wider screens
const ITEMS = [
 ['home','home','',['الرئيسية','Accueil','Home']],
 ['bac','cap','units/',['البكالوريا','Bac','Bac']],
 ['bem','book','units/bem/',['BEM رابعة متوسط','BEM 4AM','BEM 4AM']],
 ['more','more','levels/',['كل المستويات','Tous les niveaux','All levels']],
 {g:'learn', t:['تعلّم','Apprendre','Learn']},
 ['lessons','list','#lessons',['دروس القواعد','Grammaire','Grammar lessons']],
 ['exams','exam','#exams',['اختبارات وحلول','Examens corrigés','Exams with keys']],
 ['official','stamp','official/',['مواضيع رسمية','Sujets officiels','Official papers']],
 ['books','shelf','#books',['كتب وتمارين','Livres et exercices','Books & exercises']],
 ['sug','star','suggestions/',['اقتراحات باك 2027','Suggestions Bac 2027','Bac 2027 tips']],
 {g:'train', t:['تدرّب','S’entraîner','Practise']},
 ['plan','cal','plan/',['خطة المراجعة','Plan de révision','Revision plan']],
 ['my','note','my/',['دفتر أخطائي','Mes erreurs','My mistakes']],
 ['ready','gauge','my/#ready',['هل أنا جاهز؟','Suis-je prêt ?','Am I ready?']],
 ['daily','bolt','daily/',['تحدّي اليوم','Défi du jour','Daily challenge']],
 ['game','play','arena/',['لعبة الساحة','Jeu de l’arène','Arena game']],
 {g:'tools', t:['أدوات','Outils','Tools']},
 ['calc','calc','calc/',['احسب معدلك','Calcule ta moyenne','Average calculator']],
 ['parents','family','parents/',['للأولياء','Pour les parents','For parents']],
 ['insta','insta','https://www.instagram.com/mrs_mina.eng/',['إنستغرام','Instagram','Instagram']]
];
// Middle school years 1 to 4: what belongs to the Bac (or to an exam year) is not listed. Everything stays in "All levels"
const HIDE = p => /^[123]am$/.test(p) ? ['bac','sug','game','calc','official','plan'] : p === 'bem' ? ['bac','sug','game'] : [];
let GRP = '';
const rel = location.pathname.slice(new URL(BASE).pathname.length);
const active = () => {
 if (/^view\//.test(rel)) return /[?&]f=official\//.test(location.search) ? 'official' : 'books';
 if (/^units\/bem|^lessons\/bem-|^exams\/bem/.test(rel)) return 'bem';
 if (/^exams\//.test(rel)) return 'exams';
 const m = rel.match(/^(units|lessons|arena|calc|plan|parents|levels|suggestions|official|daily|my|listen)\//);
 if (m && m[1] === 'my') return location.hash === '#ready' ? 'ready' : 'my';
 if (m) return {units:'bac', lessons:'lessons', arena:'game', levels:'more', suggestions:'sug'}[m[1]] || m[1];
 return {'#exams':'exams', '#books':'books', '#lessons':'lessons'}[location.hash] || 'home';
};
const nav = document.createElement('div'); // not <nav>: the Arena styles every <nav>
nav.className = 'msb'; nav.id = 'msb'; nav.setAttribute('role', 'navigation');
const cpr = document.createElement('p'); cpr.className = 'cpr'; document.body.append(cpr); // one line at the bottom of every page
document.body.appendChild(nav); document.body.classList.add('msb-on');
const bar = document.createElement('div'), shade = document.createElement('div'); // phone only (CSS)
bar.className = 'mtb'; bar.setAttribute('role', 'navigation'); shade.className = 'msb-shade'; document.body.append(shade, bar);
const TAB = {home:'home', bac:'units', bem:'units', more:'units', lessons:'lessons', exams:'exams'};
function tabs(l, on){
 const p = get('md-pick') || (get('md-level') === 'bem' ? 'bem' : get('md-stream6')), oth = /^\d/.test(p), cur = TAB[on] || 'menu';
 bar.setAttribute('aria-label', ['الشريط السفلي','Barre du bas','Bottom bar'][l]);
 bar.innerHTML = [['home','home','',['الرئيسية','Accueil','Home']],
  ['units','cap',oth ? 'levels/#' + p : p === 'bem' ? 'units/bem/' : 'units/' + (get('md-stream6') ? '#' + get('md-stream6') : ''),oth ? ['مستواي','Mon niveau','My level'] : ['الوحدات','Unités','Units']],
  ['lessons','list','#lessons',['دروس','Leçons','Lessons']], ['exams','exam','#exams',['اختبارات','Examens','Exams']]]
  .map(([k,ic,h,t]) => `<a href="${BASE + h}"${k === cur ? ' aria-current="page"' : ''}>${DRAW(k)}<span>${t[l]}</span></a>`).join('')
  + `<button type="button" aria-expanded="${document.body.classList.contains('msb-open')}" aria-controls="msb"${cur === 'menu' ? ' class="on"' : ''}><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span>${['القائمة','Menu','Menu'][l]}</span></button>`;
}
function drawer(open){ const b = document.body, was = b.classList.contains('msb-open'); if (open === was) return;
 b.classList.toggle('msb-open', open); const btn = bar.querySelector('button'); btn.setAttribute('aria-expanded', open);
 (open ? nav.querySelector('.msb-x') : btn).focus({preventScroll:true}); }
bar.addEventListener('click', e => { if (e.target.closest('button')) { drawer(true); MD_LAYER.open(() => drawer(false)); } else if (e.target.closest('a[href$="#lessons"],a[href$="#exams"]')) setTimeout(render); });
const shut = () => LAY.length ? MD_LAYER.back() : drawer(false);
shade.addEventListener('click', shut);
nav.addEventListener('click', e => { const h = e.target.closest('[data-g]'); if (h) { GRP = h.dataset.g === GRP ? '-' : h.dataset.g; nav.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-expanded', b.dataset.g === GRP)); nav.querySelectorAll('[data-in]').forEach(i => i.classList.toggle('o', i.dataset.in === GRP)); return; }
 if (e.target.closest('.msb-x') || (e.target.closest('a[target]') && document.body.classList.contains('msb-open'))) shut(); });
addEventListener('keydown', e => { if (!document.body.classList.contains('msb-open')) return;
 if (e.key === 'Escape') shut();
 else if (e.key === 'Tab') { const f = [...nav.querySelectorAll('button,a')].filter(x => x.offsetWidth), i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } });
matchMedia('(min-width:761px)').addEventListener('change', e => { if (e.matches) document.body.classList.remove('msb-open'); });
addEventListener('pageshow', () => document.body.classList.remove('msb-open'));
function render(){
 const l = I[document.documentElement.lang] ?? I[get('md-lang')] ?? 0, on = active(), s6 = get('md-stream6');
 cpr.innerHTML = `<span dir="ltr">© 2026 Mrs Mina Demmou</span> <a href="${BASE}rights/">${['حقوق الاستعمال','Droits d’utilisation','Rights of use'][l]}</a>`;
 nav.setAttribute('aria-label', ['القائمة','Menu','Menu'][l]);
 tabs(l, on);
 const hid = HIDE(get('md-pick') || (get('md-level') === 'bem' ? 'bem' : '')), shown = ITEMS.filter(x => x.g || x[0] === on || !hid.includes(x[0])); let g = '';
 if (!GRP) { GRP = 'learn'; let c = ''; for (const x of ITEMS) { if (x.g) c = x.g; else if (x[0] === on && c) GRP = c; } }   // the group of this page is open
 nav.innerHTML = `<button type="button" class="msb-x" aria-label="${['إغلاق القائمة','Fermer le menu','Close the menu'][l]}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><a class="msb-logo" href="${BASE}"><img src="${BASE}assets/badge.png" width="68" height="68" alt=""><b>Mrs Mina</b></a><ul class="msb-menu">` + shown.map(x => {
  if (x.g) { g = x.g; return `<li class="grp"><button type="button" data-g="${g}" aria-expanded="${g === GRP}"><span>${x.t[l]}</span><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></li>`; }
  const [k, ic, h, t] = x, ext = /^http/.test(h), href = ext ? h : BASE + h + (k === 'bac' && s6 ? '#' + s6 : '');
  return `<li${g ? ` data-in="${g}"${g === GRP ? ' class="o"' : ''}` : ''}><a href="${href}"${k === on ? ' class="on" aria-current="page"' : ''}${ext ? ' target="_blank" rel="noopener"' : ''}><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[ic]}"/></svg><span>${t[l]}</span></a></li>`; }).join('') + '</ul>';
}
// Back button (.back in every top bar): returns to the page the pupil came from inside the site, otherwise to the parent page
let depth = 1;
const track = first => { try { const s = history.state && history.state.md; if (s) depth = s;
 else { const inside = !first || (document.referrer && new URL(document.referrer).origin === location.origin); depth = inside ? (+sessionStorage.getItem('md-depth') || 0) + 1 : 1; history.replaceState({...history.state, md:depth}, ''); }
 sessionStorage.setItem('md-depth', depth); } catch (e) {} };
track(true); addEventListener('hashchange', () => track(false)); addEventListener('pageshow', e => { if (e.persisted) track(false); });
document.addEventListener('click', e => { const b = e.target.closest('.bar .back,header .home'); if (!b || e.ctrlKey || e.metaKey || e.shiftKey || !(b.matches('.home') || b.querySelector('.flip'))) return;
 e.preventDefault(); if (depth > 1) history.back(); else { try { sessionStorage.setItem('md-depth', 0); } catch (x) {} location.replace(b.href); } });
addEventListener('hashchange', render); addEventListener('md-pick', render); // the home tells us when the level changes
new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:['lang']}); // follows the page's language buttons
render();
// Search on every page: a button in the top bar opens this window over the page. The lists are loaded only when it is used (the home has them already).
{ const FV = 'v=c7269d28' /* written by assets/subs/_src/findver.py */, LISTS = ['lessons/list.js','assets/library.js','assets/exams-index.js','assets/books.js','assets/official.js','assets/find.js'];
 const L = () => I[document.documentElement.lang] ?? 0, NAME = ['ابحث عن درس أو تمرين أو اختبار','Cherche une leçon, un exercice, un examen','Search a lesson, an exercise or an exam'];
 const ov = document.createElement('div'); ov.className = 'ov'; ov.id = 'ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
 ov.innerHTML = '<div class="pal"><input id="q" type="search" autocomplete="off"><ul id="res"></ul></div>'; document.body.append(ov);
 const q = ov.querySelector('input'), res = ov.querySelector('ul'), isOpen = () => ov.classList.contains('open'); let from = null, got = null;
 const has = f => ({'lessons/list.js':window.LESSONS, 'assets/library.js':window.MD_LIBRARY, 'assets/exams-index.js':window.MD_EXAMS, 'assets/books.js':window.MD_BOOKS, 'assets/official.js':window.MD_OFFICIAL, 'assets/find.js':window.MD_SEARCH})[f];
 const load = () => got || (got = LISTS.filter(f => !has(f)).reduce((p, f) => p.then(() => new Promise((ok, no) => { const s = document.createElement('script'); s.src = `${BASE}${f}?${FV}`; s.onload = ok; s.onerror = no; document.head.append(s); })), Promise.resolve()).catch(e => { got = null; throw e; }));
 const show = () => { res.innerHTML = MD_SEARCH(q.value, L(), BASE); res.scrollTop = 0; };
 const fill = () => window.MD_SEARCH && LISTS.every(has) ? show() : load().then(() => { if (isOpen()) show(); }, () => { res.innerHTML = `<li class="none">${['لا يوجد اتصال بالإنترنت. حاول مرة أخرى.','Pas de connexion. Réessaie.','No connection. Try again.'][L()]}</li>`; });
 // the page behind stays still; where there is a scrollbar its place is kept, so nothing moves sideways
 const lock = on => { const R = document.documentElement; R.classList.toggle('ovg', on && R.scrollHeight > R.clientHeight); R.classList.toggle('ovl', on); };
 const close = () => { ov.classList.remove('open'); lock(false); if (from && from.isConnected) from.focus({preventScroll:true}); };
 window.MD_FIND = text => { if (isOpen()) return; from = document.activeElement; q.value = text || ''; q.placeholder = NAME[L()]; q.setAttribute('aria-label', NAME[L()]); ov.setAttribute('aria-label', NAME[L()]); ov.classList.add('open'); lock(true); MD_LAYER.open(close); q.focus(); fill(); };
 q.addEventListener('input', fill);
 document.addEventListener('click', e => { if (e.target.closest('[data-find]')) MD_FIND(); else if (e.target === ov) MD_LAYER.back(); });
 addEventListener('keydown', e => { const op = isOpen();
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); op ? MD_LAYER.back() : MD_FIND(); }
  else if (op && e.key === 'Escape') { e.preventDefault(); MD_LAYER.back(); }
  else if (op && e.key === 'Enter' && e.target === q) { const a = res.querySelector('a'); if (a && q.value.trim()) a.click(); }
  else if (op && e.key === 'Tab') { const f = [q, ...res.querySelectorAll('a')], i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } });
 // pages draw their bar again when the language changes: put the button back each time
 const put = () => { const t = document.querySelector('.bar .tools .lang, header .top > .lang'); if (!t) return; let b = t.parentElement.querySelector('[data-find]');
  if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'fnd'; b.dataset.find = ''; b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3"/></svg>'; t.before(b); }
  const n = NAME[L()]; if (b.getAttribute('aria-label') !== n) b.setAttribute('aria-label', n); };
 put(); new MutationObserver(put).observe(document.body, {childList:true, subtree:true}); new MutationObserver(put).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
}
// Long copies carry the source (not on the official papers, they are not hers; short copies stay clean for dictionaries)
if (!/^official\//.test(rel)) document.addEventListener('copy', e => {
 const s = getSelection(), t = String(s); if (t.length < 120 || !s.rangeCount || !e.clipboardData || e.target.closest?.('input,textarea,[contenteditable]')) return;
 const url = 'https://minademmou.github.io/' + rel, d = document.createElement('div'); d.append(s.getRangeAt(0).cloneContents());
 d.querySelectorAll('script,style').forEach(x => x.remove());
 e.clipboardData.setData('text/plain', `${t}\n\n© Mrs Mina Demmou · ${url}`);
 e.clipboardData.setData('text/html', `${d.innerHTML}<p>© Mrs Mina Demmou · <a href="${url}">${url}</a></p>`); e.preventDefault();
});
// English mode: small Arabic line under every English text
{ const V = 'v=12ee631d', /* written by assets/subs/_src/build.js */ c = document.createElement('link'), j = document.createElement('script');
 if (!window.MD_SUBS) { /* in English mode the head block (mina-website-docs/head.py) has loaded them already */ c.rel = 'stylesheet'; c.href = `${BASE}assets/subs/subs.css?${V}`; j.src = `${BASE}assets/subs/subs.js?${V}`; j.dataset.dict = `${BASE}assets/subs/ar.json?${V}`; document.head.append(c, j); } }
})();
