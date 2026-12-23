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
 bolt:'M13 2L4 14h7l-1 8 9-12h-7z',
 more:'M4 6h7v7H4zM14 6h6v7h-6zM4 16h7v4H4zM14 16h6v4h-6z', family:'M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM2 21v-3a5 5 0 0 1 10 0v3M13 21v-2a4 4 0 0 1 8 0v2', insta:'M4 4h16v16H4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 7h.01'
};
const ITEMS = [
 ['home','home','',['الرئيسية','Accueil','Home']],
 ['bac','cap','units/',['البكالوريا','Bac','Bac']],
 ['bem','book','units/bem/',['BEM رابعة متوسط','BEM 4AM','BEM 4AM']],
 ['more','more','levels/',['كل المستويات','Tous les niveaux','All levels']],
 0,
 ['lessons','list','#lessons',['دروس القواعد','Grammaire','Grammar lessons']],
 ['exams','exam','#exams',['اختبارات وحلول','Examens corrigés','Exams with keys']],
 ['official','stamp','official/',['مواضيع رسمية','Sujets officiels','Official papers']],
 ['books','shelf','#books',['كتب وتمارين','Livres et exercices','Books & exercises']],
 ['sug','star','suggestions/',['اقتراحات باك 2027','Suggestions Bac 2027','Bac 2027 tips']],
 0,
 ['plan','cal','plan/',['خطة المراجعة','Plan de révision','Revision plan']],
 ['daily','bolt','daily/',['تحدّي اليوم','Défi du jour','Daily challenge']],
 ['game','play','arena/',['لعبة الساحة','Jeu de l’arène','Arena game']],
 ['calc','calc','calc/',['احسب معدلك','Calcule ta moyenne','Average calculator']],
 ['parents','family','parents/',['للأولياء','Pour les parents','For parents']],
 ['insta','insta','https://www.instagram.com/mrs_mina.eng/',['إنستغرام','Instagram','Instagram']]
];
const rel = location.pathname.slice(new URL(BASE).pathname.length);
const active = () => {
 if (/^units\/bem|^lessons\/bem-|^exams\/bem/.test(rel)) return 'bem';
 if (/^exams\//.test(rel)) return 'exams';
 const m = rel.match(/^(units|lessons|arena|calc|plan|parents|levels|suggestions|official|daily)\//);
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
  .map(([k,ic,h,t]) => `<a href="${BASE + h}"${k === cur ? ' aria-current="page"' : ''}><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[ic]}"/></svg><span>${t[l]}</span></a>`).join('')
  + `<button type="button" aria-expanded="${document.body.classList.contains('msb-open')}" aria-controls="msb"${cur === 'menu' ? ' class="on"' : ''}><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span>${['القائمة','Menu','Menu'][l]}</span></button>`;
}
function drawer(open){ const b = document.body, was = b.classList.contains('msb-open'); if (open === was) return;
 b.classList.toggle('msb-open', open); const btn = bar.querySelector('button'); btn.setAttribute('aria-expanded', open);
 (open ? nav.querySelector('.msb-x') : btn).focus({preventScroll:true}); }
bar.addEventListener('click', e => { if (e.target.closest('button')) drawer(true); else if (e.target.closest('a[href$="#lessons"],a[href$="#exams"]')) setTimeout(render); });
shade.addEventListener('click', () => drawer(false));
nav.addEventListener('click', e => { if (e.target.closest('.msb-x,a')) drawer(false); });
addEventListener('keydown', e => { if (!document.body.classList.contains('msb-open')) return;
 if (e.key === 'Escape') drawer(false);
 else if (e.key === 'Tab') { const f = [...nav.querySelectorAll('button,a')], i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } });
matchMedia('(min-width:761px)').addEventListener('change', e => { if (e.matches) document.body.classList.remove('msb-open'); });
addEventListener('pageshow', () => document.body.classList.remove('msb-open'));
function render(){
 const l = I[document.documentElement.lang] ?? I[get('md-lang')] ?? 0, on = active(), s6 = get('md-stream6');
 cpr.innerHTML = `<span dir="ltr">© 2026 Mrs Mina Demmou</span> <a href="${BASE}rights/">${['حقوق الاستعمال','Droits d’utilisation','Rights of use'][l]}</a>`;
 nav.setAttribute('aria-label', ['القائمة','Menu','Menu'][l]);
 tabs(l, on);
 nav.innerHTML = `<button type="button" class="msb-x" aria-label="${['إغلاق القائمة','Fermer le menu','Close the menu'][l]}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><a class="msb-logo" href="${BASE}"><img src="${BASE}assets/badge.png" width="68" height="68" alt=""><b>Mrs Mina</b></a><ul class="msb-menu">` + ITEMS.map(x => { if (!x) return '<li class="sep" role="presentation"></li>';
  const [k, ic, h, t] = x, ext = /^http/.test(h), href = ext ? h : BASE + h + (k === 'bac' && s6 ? '#' + s6 : '');
  return `<li><a href="${href}"${k === on ? ' class="on" aria-current="page"' : ''}${ext ? ' target="_blank" rel="noopener"' : ''}><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[ic]}"/></svg><span>${t[l]}</span></a></li>`; }).join('') + '</ul>';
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
// Long copies carry the source (not on the official papers, they are not hers; short copies stay clean for dictionaries)
if (!/^official\//.test(rel)) document.addEventListener('copy', e => {
 const s = getSelection(), t = String(s); if (t.length < 120 || !s.rangeCount || !e.clipboardData || e.target.closest?.('input,textarea,[contenteditable]')) return;
 const url = 'https://minademmou.github.io/' + rel, d = document.createElement('div'); d.append(s.getRangeAt(0).cloneContents());
 d.querySelectorAll('script,style').forEach(x => x.remove());
 e.clipboardData.setData('text/plain', `${t}\n\n© Mrs Mina Demmou · ${url}`);
 e.clipboardData.setData('text/html', `${d.innerHTML}<p>© Mrs Mina Demmou · <a href="${url}">${url}</a></p>`); e.preventDefault();
});
// English mode: small Arabic line under every English text
{ const V = 'v=97fa4f41', /* written by assets/subs/_src/build.js */ c = document.createElement('link'), j = document.createElement('script');
 c.rel = 'stylesheet'; c.href = `${BASE}assets/subs/subs.css?${V}`; j.src = `${BASE}assets/subs/subs.js?${V}`; j.dataset.dict = `${BASE}assets/subs/ar.json?${V}`; document.head.append(c, j); }
})();
