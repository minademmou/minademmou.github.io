// 1AM · 2AM · 3AM · 1AS · 2AS: grammar lessons, online exams and Mrs Mina's files.
(() => {
const G = [[['المتوسط','Moyen','Middle school'],['1am','2am','3am','bem']],[['الثانوي','Secondaire','Secondary school'],['1as','2as','bac']]], OUT = {bem:['4AM<small>BEM</small>','../units/bem/'], bac:['3AS<small>Bac</small>','../units/']};
const LV = [['1as',['1AS · أولى ثانوي','1AS · 1re secondaire','1AS · 1st secondary']],['2as',['2AS · ثانية ثانوي','2AS · 2e secondaire','2AS · 2nd secondary']],['3am',['3AM · ثالثة متوسط','3AM · 3e moyenne','3AM · 3rd middle']],['2am',['2AM · ثانية متوسط','2AM · 2e moyenne','2AM · 2nd middle']],['1am',['1AM · أولى متوسط','1AM · 1re moyenne','1AM · 1st middle']]];
const UI = {title:['كل المستويات','Tous les niveaux','All levels'], lead:['دروس قواعد مع تمارين، واختبارات محلولة، وكتيّبات للتحميل.','Leçons de grammaire avec exercices, examens corrigés et livrets à télécharger.','Grammar lessons with practice, exams with answer keys, and booklets to download.'], les:['دروس القواعد','Leçons de grammaire','Grammar lessons'], done:['أنهيته ✓','Terminé ✓','Done ✓'], play:['العب تحدّي اليوم','Jouer au défi du jour','Play the daily challenge'], online:['حلّ على الموقع مع التصحيح','À faire en ligne avec corrigé','Do it online with the key'], books:['كتيّبات للتحميل','Livrets à télécharger','Booklets to download']};
const cur = () => { const h = location.hash.slice(1); if (LV.some(l => l[0] === h)) return h; let p = ''; try { p = localStorage.getItem('md-pick'); } catch (e) {} return LV.some(l => l[0] === p) ? p : '1as'; };
const S = MD_SHELL(UI.title, (T, lang) => { const lv = cur(), ex = MD_BOOKS.exams(lv), bk = MD_BOOKS.forLevel(lv), ls = window.LESSONS.filter(x => x.lv === lv).sort((a, b) => (a.g === 'c') - (b.g === 'c')); let done = []; try { done = JSON.parse(localStorage.getItem('md-done') || '[]'); } catch (e) {}
 return `<section class="uhead"><h1>${T(UI.title)}</h1><p class="tip">${T(UI.lead)}</p></section>
 <div class="lvg">${G.map(([h,l]) => `<section><h2>${T(h)}</h2><div>${l.map(k => OUT[k] ? `<a href="${OUT[k][1]}">${OUT[k][0]}</a>` : `<button aria-pressed="${k===lv}" data-lv="${k}">${k.toUpperCase()}</button>`).join('')}</div></section>`).join('')}</div>
 <h2 class="lvn">${T(LV.find(l => l[0] === lv)[1])}</h2>
 <section class="card"><h2>${T(UI.les)}</h2><ol class="lvl">${ls.map((x, n) => `<li><a href="../lessons/${x.id}/"><b class="ln" data-nosub>${n + 1}</b><span class="en" dir="ltr">${x.t}</span>${done.includes(x.id) ? `<i>${T(UI.done)}</i>` : ''}</a></li>`).join('')}</ol></section>
 ${ex.length ? `<section class="card"><h2>${T(UI.online)}</h2><div class="share">${ex.map(e => `<a class="ub" href="../exams/${e.id}/">📝 ${T(e.name)}</a>`).join('')}</div></section>` : ''}
 ${bk.length ? `<section class="card"><h2>${T(UI.books)}</h2>${MD_BOOKS.shelf(bk, lang, '../', true)}</section>` : ''}
 <p><a class="ub" href="../daily/">${T(UI.play)}</a></p>`; });
document.addEventListener('click', e => { const b = e.target.closest('[data-lv]'); if (b) { history.replaceState(null, '', '#' + b.dataset.lv); S.paint(); } });
addEventListener('hashchange', S.paint);
})();
