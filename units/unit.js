// Shared unit-page engine. Each unit page sets window.UNIT (units/<id>/data.js), then loads this file.
// UI texts are [ar, fr, en]. English content may hold simple HTML written by us (<b>, <mark>).
(() => {
const U = Object.assign({tests:[], soon:[], pdfs:[], arena:true}, window.UNIT, window.UNIT_OVERRIDE || {});
const UI = {
 bac:['البكالوريا','Bac','Bac'], unit:['الوحدة','Unité','Unit'], seq:['المقطع','Séquence','Sequence'],
 bem4:['السنة الرابعة متوسط · BEM','4e année moyenne · BEM','4th year middle school · BEM'],
 tabs:{lesson:['الدرس','Leçon','Lesson'], vocab:['المفردات','Vocabulaire','Vocabulary'], grammar:['القواعد','Grammaire','Grammar'], ex:['تمارين','Exercices','Exercises'], tests:['اختبارات','Examens','Tests'], pdf:['ملفات PDF','PDF','PDF']},
 back:['رجوع','Retour','Back'], help:['بالعربية','En arabe','In Arabic'],
 read:['نص للقراءة','Texte à lire','Reading text'], ideas:['الأفكار الأساسية','Idées clés','Key ideas'], remember:['تذكّر','À retenir','Remember'],
 write:['تدرّب على الكتابة','Entraîne-toi à écrire','Writing practice'], plan:['الخطة','Plan','Plan'],
 word:['الكلمة','Mot','Word'], meaning:['المعنى','Sens','Meaning'], example:['مثال','Exemple','Example'],
 mistake:['خطأ شائع','Erreur fréquente','Common mistake'], full:['الدرس الكامل مع اختبار','Leçon complète avec quiz','Full lesson with quiz'],
 show:['أظهر الحل','Voir la réponse','Show answer'], hide:['أخفِ الحل','Cacher','Hide answer'],
 showAll:['أظهر كل الحلول','Tout afficher','Show all answers'], hideAll:['أخفِ كل الحلول','Tout cacher','Hide all answers'],
 open:['افتح','Ouvrir','Open'], soon:['قيد التحضير','En préparation','Coming soon'], arena:['تدرّب في الساحة','S’entraîner dans l’arène','Practise in the Arena'],
 tip:['ابدأ بـ "الدرس"، ثم "المفردات" و"القواعد"، ثم حلّ "التمارين" قبل أن تنظر إلى الحل.','Commence par « Leçon », puis « Vocabulaire » et « Grammaire », puis fais les « Exercices » avant de regarder la réponse.','Start with "Lesson", then "Vocabulary" and "Grammar", then do the "Exercises" before you look at the answers.']
};
const I = {ar:0, fr:1, en:2};
const TABS = ['lesson','vocab','grammar','ex','tests','pdf'];
let lang = 'ar'; try { const s = localStorage.getItem('md-lang'); if (s in I) lang = s; } catch (e) {}
let tab = TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'lesson';
const T = a => Array.isArray(a) ? a[I[lang]] : a;
const ar = s => `<span class="ua" dir="rtl" lang="ar">${s}</span>`;
const file = f => `../../files/${f}.pdf`;
const ic = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const BACK = 'M19 12H5M11 6l-6 6 6 6', DL = 'M12 4v11m-5-5 5 5 5-5M5 20h14', GO = 'M5 12h14M13 6l6 6-6 6';

function ansBtn(id, a){
 return `<button class="ub ans-b" aria-expanded="false" aria-controls="${id}">${T(UI.show)}</button><p class="ans en" id="${id}" hidden>${a}</p>`;
}

const P = {
 lesson(){
  const L = U.lesson;
  return `<section class="card"><p class="en lead">${L.intro}</p>${ar(L.ar)}</section>
  <section class="card"><h2>${T(UI.read)} · <span class="en">${L.text.title}</span></h2>
   <div class="en text">${L.text.body.map(p => `<p>${p}</p>`).join('')}</div>${ar(L.text.ar)}</section>
  <section class="card"><h2>${T(UI.ideas)}</h2><ul class="ideas">${L.ideas.map(([e,a]) => `<li><span class="en">${e}</span>${ar(a)}</li>`).join('')}</ul></section>
  <aside class="remember"><b>💡 ${T(UI.remember)}</b><p class="en">${L.remember[0]}</p>${ar(L.remember[1])}</aside>
  <section class="card"><h2>✍️ ${T(UI.write)}</h2><p class="en"><b>${L.write.task}</b></p>${ar(L.write.ar)}
   <h3>${T(UI.plan)}</h3><ol class="en">${L.write.plan.map(x => `<li>${x}</li>`).join('')}</ol></section>`;
 },
 vocab(){
  return `<section class="card"><div class="tw"><table class="vt"><thead><tr><th>${T(UI.word)}</th><th>${T(UI.meaning)}</th><th>${T(UI.example)}</th></tr></thead><tbody>
   ${U.vocab.map(([w,a,e]) => `<tr><td class="en"><b>${w}</b></td><td dir="rtl" lang="ar">${a}</td><td class="en">${e}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="card"><h2><span class="en">${U.morph.title}</span> · ${U.morph.ar}</h2><ul class="ideas">${U.morph.rows.map(([e,a]) => `<li><b class="en">${e}</b>${ar(a)}</li>`).join('')}</ul></section>
  <aside class="remember"><b>🔊 <span class="en">${U.phon.title}</span></b><p class="en">${U.phon.rule}</p>${ar(U.phon.ar)}</aside>`;
 },
 grammar(){
  return U.grammar.map(g => `<section class="card gcard"><h2 class="en">${g.t}</h2>
   <p class="en">${g.rule}</p>${ar(g.ar)}
   <p class="en exl">${g.ex}</p>
   <div class="mis"><b>⚠️ ${T(UI.mistake)}</b><p class="en"><s>${g.mistake[0]}</s></p><p class="en ok">✓ ${g.mistake[1]}</p></div>
   <a class="ub" href="../../lessons/${g.id}/">${T(UI.full)} ${ic(GO).replace('class="ic"','class="ic flip"')}</a></section>`).join('');
 },
 ex(){
  let k = 0;
  return `<div class="tools2"><button class="ub" id="all" aria-pressed="false">${T(UI.showAll)}</button></div>` + U.ex.map((s, si) => `<section class="card"><h2><span class="en">${String.fromCharCode(65+si)}. ${s.t}</span></h2>${ar(s.ar)}<ol class="exl2">
   ${s.items.map(it => { const id = 'a' + (k++);
     if (s.type === 'rw') return `<li class="en"><p>a) ${it[0]}</p><p>b) ${it[1]}</p>${ansBtn(id, it[2])}</li>`;
     return `<li class="en"><p>${it[0]}</p>${ansBtn(id, it[1])}</li>`; }).join('')}</ol></section>`).join('')
   + (U.arena ? `<a class="ub big" href="../../arena/">${T(UI.arena)} ${ic(GO).replace('class="ic"','class="ic flip"')}</a>` : '');
 },
 tests(){
  return U.tests.map(x => `<section class="card row"><div><h2>${T(x.t)}</h2><p class="mute">${T(x.note)}</p></div><a class="ub" href="${file(x.f)}" download>${ic(DL)} ${T(UI.open)}</a></section>`).join('')
   + U.soon.map(x => `<section class="card row dim"><h2>${T(x)}</h2><span class="chip">${T(UI.soon)}</span></section>`).join('');
 },
 pdf(){
  return U.pdfs.concat(U.tests).map(x => `<section class="card row"><h2>${T(x.t)}</h2><a class="ub" href="${file(x.f)}" download>${ic(DL)} ${T(UI.open)}</a></section>`).join('');
 }
};

function paint(){
 const R = document.documentElement;
 R.lang = lang; R.dir = lang === 'ar' ? 'rtl' : 'ltr';
 document.title = `${U.title} – Mrs Mina Demmou`;
 const BEM = U.lv === 'bem';
 const unitL = T(BEM ? UI.seq : UI.unit);
 // hub: BEM → its sequences page; Bac → the student's own stream if it belongs to this unit's group
 let s6 = ''; try { s6 = localStorage.getItem('md-stream6') || ''; } catch (e) {}
 const mine = (U.st === 'lit' ? ['lp','fl'] : ['se','m','tm','ge']);
 const HUB = BEM ? '../bem/' : '../#' + (mine.includes(s6) ? s6 : mine[0]);
 const top = BEM ? `<a href="${HUB}">BEM</a>` : `<a href="../">${T(UI.bac)}</a> › <a href="${HUB}">${T(U.stream)}</a>`;
 const chip = T(BEM ? UI.bem4 : U.stream);
 document.getElementById('app').innerHTML = `
<header class="bar">
 <a class="back" href="${HUB}" aria-label="${T(UI.back)}">${ic(BACK).replace('class="ic"','class="ic flip"')}<img src="../../assets/badge.png" width="40" height="40" alt=""><span>Mrs Mina</span></a>
 <div class="tools"><div class="lang" role="group" aria-label="Language">${[['ar','ع'],['fr','FR'],['en','EN']].map(([k,n]) => `<button class="${k===lang?'on':''}" data-l="${k}" aria-pressed="${k===lang}">${n}</button>`).join('')}</div>
 <button class="rnd" id="theme" aria-label="Light / dark"><svg class="ic" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></svg></button></div>
</header>
<main class="wrap">
 <nav class="crumbs" aria-label="Breadcrumb">${top} › <span>${unitL} ${U.n}</span> › <b aria-current="page">${T(UI.tabs[tab])}</b></nav>
 <section class="uhead"><span class="chip">🎓 ${chip}</span> <span class="chip">${unitL} ${U.n}</span><h1 class="en">${U.title}</h1><p class="theme">${T(U.theme)}</p><p class="tip">🧭 ${T(UI.tip)}</p></section>
 <div class="tabs" role="tablist" aria-label="${unitL}">${TABS.map(k => `<button role="tab" id="t-${k}" aria-controls="panel" aria-selected="${k===tab}" tabindex="${k===tab?0:-1}" data-t="${k}">${T(UI.tabs[k])}</button>`).join('')}</div>
 <div id="panel" role="tabpanel" aria-labelledby="t-${tab}" tabindex="0">${P[tab]()}</div>
 <a class="ub big backb" href="${HUB}">${ic(BACK).replace('class="ic"','class="ic flip"')} ${T(UI.back)}</a>
</main>`;
}

function setTab(k, focus){
 tab = k; history.replaceState(null, '', '#' + k); paint();
 if (focus) document.getElementById('t-' + k).focus();
}

document.addEventListener('click', e => {
 const l = e.target.closest('[data-l]');
 if (l) { lang = l.dataset.l; try { localStorage.setItem('md-lang', lang); } catch (x) {} paint(); return; }
 if (e.target.closest('#theme')) { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('md-theme', r.dataset.theme); } catch (x) {} return; }
 const t = e.target.closest('[data-t]'); if (t) { setTab(t.dataset.t); return; }
 const b = e.target.closest('.ans-b');
 if (b) { const a = document.getElementById(b.getAttribute('aria-controls')); const open = a.hidden; a.hidden = !open; b.setAttribute('aria-expanded', open); b.textContent = T(open ? UI.hide : UI.show); return; }
 const all = e.target.closest('#all');
 if (all) { const on = all.getAttribute('aria-pressed') !== 'true'; all.setAttribute('aria-pressed', on); all.textContent = T(on ? UI.hideAll : UI.showAll);
  document.querySelectorAll('.ans-b').forEach(x => { document.getElementById(x.getAttribute('aria-controls')).hidden = !on; x.setAttribute('aria-expanded', on); x.textContent = T(on ? UI.hide : UI.show); }); }
});
document.addEventListener('keydown', e => {
 const t = e.target.closest('[role=tab]'); if (!t) return;
 let i = TABS.indexOf(t.dataset.t);
 const fwd = lang === 'ar' ? 'ArrowLeft' : 'ArrowRight', bwd = lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
 if (e.key === fwd) i = (i + 1) % TABS.length; else if (e.key === bwd) i = (i + TABS.length - 1) % TABS.length;
 else if (e.key === 'Home') i = 0; else if (e.key === 'End') i = TABS.length - 1; else return;
 e.preventDefault(); setTab(TABS[i], true);
});
window.addEventListener('hashchange', () => { const k = location.hash.slice(1); if (TABS.includes(k) && k !== tab) { tab = k; paint(); } });
try { const th = localStorage.getItem('md-theme'); if (th) document.documentElement.dataset.theme = th; else if (matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.dataset.theme = 'dark'; } catch (e) {}
paint();
})();
