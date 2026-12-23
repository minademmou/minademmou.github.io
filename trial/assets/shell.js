// Small page shell (top bar, language, theme) for simple pages one folder deep.
window.MD_SHELL = (title, render, after) => {
 const I = {ar:0, fr:1, en:2}, get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
 let lang = get('md-lang') in I ? get('md-lang') : 'ar';
 const T = a => Array.isArray(a) ? a[I[lang]] : a, HOME = ['الرئيسية','Accueil','Home'];
 const paint = () => {
  const R = document.documentElement; R.lang = lang; R.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.title = `${T(title)} – Mrs Mina Demmou`;
  document.getElementById('app').innerHTML = `<header class="bar"><a class="back" href="../" aria-label="${T(HOME)}"><svg class="ic flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg><img src="../assets/badge.png" width="40" height="40" alt=""><span>Mrs Mina</span></a>
 <div class="tools"><div class="lang" role="group" aria-label="Language">${[['ar','ع'],['fr','FR'],['en','EN']].map(([k,n]) => `<button class="${k===lang?'on':''}" data-l="${k}" aria-pressed="${k===lang}">${n}</button>`).join('')}</div>
 <button class="rnd" id="theme" aria-label="Light / dark"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></svg></button></div></header>
<main class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="../">${T(HOME)}</a> › <b aria-current="page">${T(title)}</b></nav>${render(T, lang)}</main>`;
  after && after(T, lang);
 };
 document.addEventListener('click', e => {
  const l = e.target.closest('[data-l]'); if (l && !l.closest('.msb')) { lang = l.dataset.l; set('md-lang', lang); const op = [...document.querySelectorAll('.ans')].filter(a => !a.hidden).map(a => a.id); paint(); op.forEach(i => { const a = document.getElementById(i), b = document.querySelector(`[aria-controls="${i}"]`); if (a && b) { a.hidden = false; b.setAttribute('aria-expanded', true); } }); return; }
  if (e.target.closest('#theme')) { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; set('md-theme', r.dataset.theme); return; }
  const b = e.target.closest('.ans-b'); if (b) { const a = document.getElementById(b.getAttribute('aria-controls')), o = a.hidden; a.hidden = !o; b.setAttribute('aria-expanded', o); }
 });
 const th = get('md-theme'); if (th) document.documentElement.dataset.theme = th; else if (matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.dataset.theme = 'dark';
 paint(); return {paint, get, set};
};
