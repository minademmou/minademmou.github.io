// Shared helpers for the library and the exam lists. Needs assets/library.js and assets/exams-index.js before it.
window.MD_BOOKS = (() => {
 const I = {ar:0, fr:1, en:2};
 const KIND = {exam:['اختبارات','Examens','Exams'], key:['حلول','Corrigés','Answer keys'], ex:['تمارين','Exercices','Exercises'], write:['كتابة','Écriture','Writing'], lesson:['درس','Leçon','Lesson']};
 const pages = (n, l) => l === 'ar' ? (n === 1 ? 'صفحة واحدة' : n === 2 ? 'صفحتان' : n <= 10 ? n + ' صفحات' : n + ' صفحة') : n + (n === 1 ? ' page' : ' pages');
 const forUnit = u => (window.MD_LIBRARY || []).filter(b => b.u.includes(u));
 const forLevel = (lv, st) => (window.MD_LIBRARY || []).filter(b => b.lv === lv && (!st || b.st === 'all' || b.st === st));
 const exams = (lv, st, unit) => (window.MD_EXAMS || []).filter(e => e.lv === lv && (!st || e.st === 'all' || e.st === st) && (!unit || e.units.includes(unit)));
 const shelf = (list, lang, base, all) => `<ul class="shelf${all ? ' all' : ''}"${all ? '' : ' tabindex="0"'}>${list.map(b => `<li><a class="book" href="${base}files/${b.f}.pdf" target="_blank" rel="noopener"><b>${b.t[I[lang]]}</b><small>${KIND[b.k][I[lang]]}، ${pages(b.p, lang)}</small><img src="${base}assets/covers/${b.f}.webp" width="${b.w}" height="${b.h}" loading="lazy" alt=""></a></li>`).join('').replace(/،/g, lang === 'ar' ? '،' : ',')}</ul>`;
 const KINDS = {exam:['الاختبارات','Examens','Exams'], key:['التمارين والاختبارات مع الحل','Corrigés','Answer keys'], ex:['التمارين','Exercices','Exercises'], write:['الكتابة والفقرات','Écriture','Writing'], lesson:['الدروس','Leçons','Lessons']};
 return {KINDS, shelf, forUnit, forLevel, exams, KIND, pages};
})();
