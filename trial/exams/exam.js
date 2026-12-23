// Interactive Bac mock exam. Each page sets window.EXAM, then loads this file.
// Choice items (true/false, multiple choice) are marked at once; other items open their answer key.
(() => {
const E = window.EXAM;
const UI = {
 back:['رجوع','Retour','Back'], text:['النص','Le texte','The text'],
 intro:['أجب على الورقة أو في رأسك، ثم افتح الحل لكل سؤال. أسئلة الصواب والخطأ والاختيار تُصحَّح فورًا.','Réponds sur papier ou dans ta tête, puis ouvre la correction. Vrai/faux et QCM sont corrigés tout de suite.','Answer on paper or in your head, then open the key. True/false and multiple choice are marked at once.'],
 show:['أظهر الحل','Voir la correction','Show the key'], hide:['أخفِ الحل','Cacher','Hide the key'],
 auto:['علامتك في أسئلة الاختيار: {n} من {t}','Ta note aux questions à choix : {n} sur {t}','Your mark on choice questions: {n} of {t}'],
 model:['نموذج إجابة','Exemple de réponse','Model answer'], note:['ملاحظة للأستاذة','Note pour la professeure','Note for the teacher'],
 print:['اطبع الموضوع','Imprimer le sujet','Print the paper'], pdf:['حمّل الموضوع PDF','Télécharger le sujet PDF','Download the PDF'], unit:['الوحدة','Unité','Unit'],
 mine:['موضوع أصلي كُتب لهذا الموقع على شكل المواضيع الرسمية.','Sujet original écrit pour ce site, au format officiel.','Original paper written for this site, in the official format.'],
 choose:['اختر','Choisis','Choose'], best:['أفضل علامة لك: {n} من {t}','Ta meilleure note : {n} sur {t}','Your best mark: {n} of {t}'],
 keyBy:['التصحيح من إعداد الموقع، راجِعه مع أستاذتك.','Corrigé préparé par le site : vérifie-le avec ta professeure.','Answer key prepared by the site: check it with your teacher.']
};
const I = {ar:0, fr:1, en:2};
let lang = 'ar'; try { const s = localStorage.getItem('md-lang'); if (s in I) lang = s; } catch (e) {}
const T = a => Array.isArray(a) ? a[I[lang]] : a;
const ic = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const BACK = 'M19 12H5M11 6l-6 6 6 6', DL = 'M12 4v11m-5-5 5 5 5-5M5 20h14';
const picked = {}; // id -> chosen value
let k = 0;
const key = html => { const id = 'k' + (k++); return `<button class="ub ans-b" aria-expanded="false" aria-controls="${id}">${T(UI.show)}</button><div class="ans en" id="${id}" hidden>${html}</div>`; };

function item(it, pi, ii){
 const id = `${pi}-${ii}`, pts = it.pts ? ` <small class="pts">(${it.pts})</small>` : '';
 if (it.k === 'mc') return `<li><p class="en"><b>${it.t}</b>${pts}</p><div class="qopts en">${it.o.map((o,j) => `<button data-c="${id}" data-v="${j}" data-a="${it.a}"${picked[id]!=null?' disabled':''} class="${picked[id]!=null ? (j===it.a?'ok':(+picked[id]===j?'no':'')) : ''}">${String.fromCharCode(97+j)}) ${o}</button>`).join('')}</div></li>`;
 if (it.k === 'sel') return `<li><p class="en"><b>${it.t}</b></p>${it.q ? `<div class="en q">${it.q}</div>` : ''}<ul class="selr en">${it.r.map(([l,o,a],j) => { const sid = `${id}-${j}`, p = picked[sid], ok = p!=null && +p===a;
   return `<li class="${p!=null?(ok?'ok':'no'):''}"><span>${l}</span><select data-sel="${sid}" aria-label="${l.replace(/<[^>]+>/g,'').replace(/"/g,'&quot;')}"${p!=null?' disabled':''}><option value="">${T(UI.choose)}</option>${o.map((x,i) => `<option value="${i}"${p!=null&&+p===i?' selected':''}>${x}</option>`).join('')}</select>${p!=null?`<em>${ok?'✓':'✗ '+o[a]}</em>`:''}</li>`; }).join('')}</ul></li>`;
 if (it.k === 'tf') return `<li><p class="en"><b>${it.t}</b>${pts}</p><ol class="tf en" type="a">${it.s.map(([s,a],j) => { const sid = `${id}-${j}`, p = picked[sid];
   return `<li><span>${s}</span><span class="tfb">${['T','F'].map(v => `<button data-c="${sid}" data-v="${v}" data-a="${a}"${p!=null?' disabled':''} class="${p!=null ? (v===a?'ok':(p===v?'no':'')) : ''}">${v}</button>`).join('')}</span></li>`; }).join('')}</ol></li>`;
 return `<li><p class="en"><b>${it.t}</b>${pts}</p>${it.q ? `<div class="en q">${it.q}</div>` : ''}${key(it.a)}</li>`;
}
function autoScore(){
 let n = 0, t = 0;
 E.parts.forEach((p,pi) => p.items.forEach((it,ii) => {
  if (it.k === 'mc') { t += 1; if (+picked[`${pi}-${ii}`] === it.a) n += 1; }
  if (it.k === 'sel') it.r.forEach(([,,a],j) => { t += .5; if (picked[`${pi}-${ii}-${j}`] != null && +picked[`${pi}-${ii}-${j}`] === a) n += .5; });
  if (it.k === 'tf') it.s.forEach(([,a],j) => { t += .5; if (picked[`${pi}-${ii}-${j}`] === a) n += .5; });
 }));
 return {n, t};
}
function paint(){
 k = 0;
 const R = document.documentElement; R.lang = lang; R.dir = lang === 'ar' ? 'rtl' : 'ltr';
 document.title = `${E.title} – Mrs Mina Demmou`;
 const sc = autoScore();
 const bk = 'md-exam-' + E.id; let best = 0; try { best = +localStorage.getItem(bk) || 0; if (sc.n > best) { localStorage.setItem(bk, sc.n); best = sc.n; } } catch (e) {}
 const crumbs = E.crumbs ? E.crumbs.map(([h,l]) => `<a href="${h}">${T(l)}</a>`).join(' › ') : `<a href="../../units/">Bac</a> › <a href="${E.back}">${T(UI.unit)} ${E.unitN}</a>`;
 document.getElementById('app').innerHTML = `
<header class="bar">
 <a class="back" href="${E.back}" aria-label="${T(UI.back)}">${ic(BACK).replace('class="ic"','class="ic flip"')}<img src="../../assets/badge.png" width="40" height="40" alt=""><span>Mrs Mina</span></a>
 <div class="tools"><div class="lang" role="group" aria-label="Language">${[['ar','ع'],['fr','FR'],['en','EN']].map(([c,n]) => `<button class="${c===lang?'on':''}" data-l="${c}" aria-pressed="${c===lang}">${n}</button>`).join('')}</div>
 <button class="rnd" id="theme" aria-label="Light / dark"><svg class="ic" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></svg></button></div>
</header>
<main class="wrap">
 <nav class="crumbs" aria-label="Breadcrumb">${crumbs} › <b aria-current="page">${T(E.short)}</b></nav>
 <section class="uhead"><span class="chip">🎓 ${T(E.stream)}</span> <span class="chip">⏱ ${E.time || '2h30'}</span><h1 class="en">${E.title}</h1><p class="tip">🧭 ${T(UI.intro)}</p>
  <div class="share">${E.pdf ? `<a class="ub sm" href="../../files/${E.pdf}.pdf" download>${ic(DL)} ${T(UI.pdf)}</a>` : `<button class="ub sm" id="pr">🖨️ ${T(UI.print)}</button>`}</div></section>
 <section class="card"><h2>📖 ${T(UI.text)} · <span class="en">${E.text.title}</span></h2><div class="en text exam-text">${E.text.paras.map((p,i) => `<p><b class="pn">§${i+1}</b> ${p}</p>`).join('')}</div></section>
 ${E.parts.map((p,pi) => `<section class="card"><h2 class="en">${p.h}</h2><ol class="exl2 exam-q">${p.items.map((it,ii) => item(it,pi,ii)).join('')}</ol></section>`).join('')}
 <section class="card qscore" aria-live="polite"><span>${T(UI.auto).replace('{n}', sc.n).replace('{t}', sc.t)}</span>${best ? `<p>${T(UI.best).replace('{n}', best).replace('{t}', sc.t)}</p>` : ''}</section>
 <section class="card"><h2 class="en">${E.writing.h || 'Part Two: Written Expression (05 pts)'}</h2>${E.writing.topics.map(t => `<p class="en">${t}</p>`).join('')}
  <h3>✍️ ${T(UI.model)} ${E.writing.topics.length > 1 ? '<span class="en">(Topic One)</span>' : ''}</h3>${key(E.writing.model)}</section>
 ${E.note ? `<aside class="remember"><b>📝 ${T(UI.note)}</b><p>${E.note}</p></aside>` : ''}
 <p class="mute">${T(E.pdf ? UI.keyBy : UI.mine)}</p>
 <a class="ub big backb" href="${E.back}">${ic(BACK).replace('class="ic"','class="ic flip"')} ${T(UI.back)}</a>
</main>`;
}
document.addEventListener('click', e => {
 const l = e.target.closest('[data-l]'); if (l) { lang = l.dataset.l; try { localStorage.setItem('md-lang', lang); } catch (x) {} paint(); return; }
 if (e.target.closest('#theme')) { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('md-theme', r.dataset.theme); } catch (x) {} return; }
 const c = e.target.closest('[data-c]'); if (c && !c.disabled) { keepKeys(() => { picked[c.dataset.c] = c.dataset.v; }); return; }
 if (e.target.closest('#pr')) { print(); return; }
 const b = e.target.closest('.ans-b');
 if (b) { const a = document.getElementById(b.getAttribute('aria-controls')); const open = a.hidden; a.hidden = !open; b.setAttribute('aria-expanded', open); b.textContent = T(open ? UI.hide : UI.show); }
});
document.addEventListener('change', e => { const s = e.target.closest('[data-sel]'); if (s && s.value !== '') { const id = s.dataset.sel; keepKeys(() => { picked[id] = s.value; }); } });
// repaint without closing the answer keys the student has opened
function keepKeys(fn){ const open = [...document.querySelectorAll('.ans')].filter(a => !a.hidden).map(a => a.id), y = scrollY; fn(); paint(); open.forEach(i => { const a = document.getElementById(i); if (a) { a.hidden = false; const b = document.querySelector(`[aria-controls="${i}"]`); b.setAttribute('aria-expanded', true); b.textContent = T(UI.hide); } }); scrollTo(0, y); }
try { const th = localStorage.getItem('md-theme'); if (th) document.documentElement.dataset.theme = th; else if (matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.dataset.theme = 'dark'; } catch (e) {}
paint();
})();
