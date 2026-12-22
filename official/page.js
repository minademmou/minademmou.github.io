// Official past papers with their keys, one list per stream.
(() => {
const O = window.MD_OFFICIAL;
const UI = { title:['المواضيع الرسمية مع الحل','Sujets officiels corrigés','Official papers with keys'],
 lead:['مواضيع البكالوريا وشهادة التعليم المتوسط من 2008 إلى 2026. حلّ الموضوع كاملًا أولًا، ثم افتح الحل.','Sujets du Bac et du BEM de 2008 à 2026. Fais d’abord le sujet entier, puis ouvre le corrigé.','Bac and BEM papers from 2008 to 2026. Do the whole paper first, then open the key.'],
 src:['المواضيع من إعداد الديوان الوطني للامتحانات والمسابقات. النسخ الممسوحة من eddirasa.com وdzexams.pro.','Sujets de l’ONEC. Copies numérisées : eddirasa.com et dzexams.pro.','Papers by ONEC. Scanned copies from eddirasa.com and dzexams.pro.'] };
const get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
const G = ['sci','lph','fl','bem']; let g = location.hash.slice(1); if (!G.includes(g)) g = O.group(get('md-pick')) || 'sci';
const S = MD_SHELL(UI.title, (T, lang) => `<section class="uhead"><h1>${T(UI.title)}</h1><p class="tip">${T(UI.lead)}</p></section>
 <div class="tabs" role="tablist">${G.map(k => `<button role="tab" aria-selected="${k===g}" data-g="${k}">${T(O.NAME[k])}</button>`).join('')}</div>
 <section class="card">${O.rows(O.list(g), lang, '../')}</section><p class="mute">${T(UI.src)}</p>`);
document.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) { g = b.dataset.g; history.replaceState(null, '', '#' + g); S.paint(); } });
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (G.includes(h)) { g = h; S.paint(); } });
})();
