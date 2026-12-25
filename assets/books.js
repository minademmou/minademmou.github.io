// Shared helpers for the library and the exam lists. Needs assets/library.js and assets/exams-index.js before it.
window.MD_SIZE = window.MD_SIZE || ((k, l) => { const M = l === 'fr' ? ['Ko','Mo'] : ['KB','MB']; return k < 1000 ? k + '\u00a0' + M[0] : (k / 1024).toFixed(1) + '\u00a0' + M[1]; }); // size of a PDF, for pupils on mobile data
window.MD_BOOKS = (() => {
 const I = {ar:0, fr:1, en:2};
 const KIND = {exam:['اختبارات','Examens','Exams'], key:['حلول','Corrigés','Answer keys'], ex:['تمارين','Exercices','Exercises'], write:['كتابة','Écriture','Writing'], lesson:['درس','Leçon','Lesson']};
 const pages = (n, l) => l === 'ar' ? (n === 1 ? 'صفحة واحدة' : n === 2 ? 'صفحتان' : n <= 10 ? n + ' صفحات' : n + ' صفحة') : n + (n === 1 ? ' page' : ' pages');
 const forUnit = u => (window.MD_LIBRARY || []).filter(b => b.u.includes(u));
 const forLevel = (lv, st) => (window.MD_LIBRARY || []).filter(b => b.lv === lv && (!st || b.st === 'all' || b.st === st));
 const exams = (lv, st, unit) => (window.MD_EXAMS || []).filter(e => e.lv === lv && (!st || e.st === 'all' || e.st === st) && (!unit || e.units.includes(unit)));
 // whose is it: "Bac 3AS · science streams", "BEM 4AM", "2AM"
 const LVN = {bac:['باك 3AS','Bac 3AS','Bac 3AS'], bem:['BEM 4AM','BEM 4AM','BEM 4AM']}, STN = {sci:['الشعب العلمية','filières scientifiques','science streams'], lit:['آداب ولغات','lettres et langues','letters and languages'], all:['كل الشعب','toutes filières','all streams']};
 const level = (lv, l) => LVN[lv] ? LVN[lv][I[l]] : lv.toUpperCase();
 const who = (x, l) => level(x.lv, l) + (x.lv === 'bac' ? ' · ' + STN[x.st][I[l]] : '');
 const shelf = (list, lang, base, all) => `<ul class="shelf${all ? ' all' : ''}"${all ? '' : ' tabindex="0"'}>${list.map(b => `<li><a class="book" href="${base}files/${b.f}.pdf" target="_blank" rel="noopener"><b>${b.t[I[lang]]}</b><span class="blv">${level(b.lv, lang)}</span>${b.lv === 'bac' && b.st !== 'all' ? `<small>${STN[b.st][I[lang]]}</small>` : ''}<small>${KIND[b.k][I[lang]]}، ${pages(b.p, lang)}، <bdi>${MD_SIZE(b.kb, lang)}</bdi></small><img src="${base}assets/covers/${b.f}.webp" width="${b.w}" height="${b.h}" loading="lazy" alt=""></a></li>`).join('').replace(/،/g, lang === 'ar' ? '،' : ',')}</ul>`;
 const KINDS = {exam:['الاختبارات','Examens','Exams'], key:['التمارين والاختبارات مع الحل','Corrigés','Answer keys'], ex:['التمارين','Exercices','Exercises'], write:['الكتابة والفقرات','Écriture','Writing'], lesson:['الدروس','Leçons','Lessons']};
 return {who, level, KINDS, shelf, forUnit, forLevel, exams, KIND, pages};
})();
