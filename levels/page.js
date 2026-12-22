// 1AS · 2AS · 2AM · 3AM: Mrs Mina's files and online exams for the other levels.
(() => {
const LV = [['1as',['1AS · أولى ثانوي','1AS · 1re secondaire','1AS · 1st secondary']],['2as',['2AS · ثانية ثانوي','2AS · 2e secondaire','2AS · 2nd secondary']],['3am',['3AM · ثالثة متوسط','3AM · 3e moyenne','3AM · 3rd middle']],['2am',['2AM · ثانية متوسط','2AM · 2e moyenne','2AM · 2nd middle']]];
const UI = {title:['مستويات أخرى','Autres niveaux','Other levels'], lead:['اختبارات وكتيّبات للتحميل، واختبارات تُحلّ على الموقع مع التصحيح.','Examens et livrets à télécharger, et examens en ligne avec corrigé.','Exams and booklets to download, and online exams with answer keys.'], online:['حلّ على الموقع مع التصحيح','À faire en ligne avec corrigé','Do it online with the key'], books:['كتيّبات للتحميل','Livrets à télécharger','Booklets to download']};
const cur = () => { const h = location.hash.slice(1); return LV.some(l => l[0] === h) ? h : '1as'; };
const S = MD_SHELL(UI.title, (T, lang) => { const lv = cur(), ex = MD_BOOKS.exams(lv), bk = MD_BOOKS.forLevel(lv);
 return `<section class="uhead"><h1>${T(UI.title)}</h1><p class="tip">${T(UI.lead)}</p></section>
 <div class="tabs" role="tablist">${LV.map(([k,n]) => `<button role="tab" aria-selected="${k===lv}" data-lv="${k}">${T(n)}</button>`).join('')}</div>
 ${ex.length ? `<section class="card"><h2>${T(UI.online)}</h2><div class="share">${ex.map(e => `<a class="ub" href="../exams/${e.id}/">📝 ${T(e.name)}</a>`).join('')}</div></section>` : ''}
 <section class="card"><h2>${T(UI.books)}</h2>${MD_BOOKS.shelf(bk, lang, '../', true)}</section>`; });
document.addEventListener('click', e => { const b = e.target.closest('[data-lv]'); if (b) { history.replaceState(null, '', '#' + b.dataset.lv); S.paint(); } });
addEventListener('hashchange', S.paint);
})();
