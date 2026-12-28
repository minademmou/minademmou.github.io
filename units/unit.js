// Shared unit-page engine. Each unit page sets window.UNIT (units/<id>/data.js), then loads this file.
// UI texts are [ar, fr, en]. English content may hold simple HTML written by us (<b>, <mark>).
(() => {
const U = Object.assign({tests:[], soon:[], pdfs:[], arena:true}, window.UNIT, window.UNIT_OVERRIDE || {});
try { localStorage.setItem('md-last', U.id); } catch (e) {} // home page "Continue: <unit>" button
const UI = {
 bac:['البكالوريا','Bac','Bac'], unit:['الوحدة','Unité','Unit'], seq:['المقطع','Séquence','Sequence'],
 bem4:['السنة الرابعة متوسط · BEM','4e année moyenne · BEM','4th year middle school · BEM'],
 tabs:{lesson:['الدرس','Leçon','Lesson'], vocab:['المفردات','Vocabulaire','Vocabulary'], grammar:['القواعد','Grammaire','Grammar'], ex:['تمارين','Exercices','Exercises'], quiz:['اختبر نفسك','Teste-toi','Test yourself'], tests:['اختبارات وحلول','Examens corrigés','Exams with keys'], pdf:['كتب PDF','Livres PDF','PDF books']},
 back:['رجوع','Retour','Back'], help:['بالعربية','En arabe','In Arabic'],
 read:['نص للقراءة','Texte à lire','Reading text'], ideas:['الأفكار الأساسية','Idées clés','Key ideas'], remember:['تذكّر','À retenir','Remember'],
 write:['تدرّب على الكتابة','Entraîne-toi à écrire','Writing practice'], plan:['الخطة','Plan','Plan'],
 word:['الكلمة','Mot','Word'], meaning:['المعنى','Sens','Meaning'], example:['مثال','Exemple','Example'],
 mistake:['خطأ شائع','Erreur fréquente','Common mistake'], full:['الدرس الكامل مع اختبار','Leçon complète avec quiz','Full lesson with quiz'],
 gl:['دروس القواعد في هذه الوحدة','Leçons de grammaire de cette unité','Grammar lessons in this unit'], glB:['دروس القواعد في هذا المقطع','Leçons de grammaire de cette séquence','Grammar lessons in this sequence'],
 glD:['أنجزت {n} من {t}','{n} sur {t} terminées','Done: {n}/{t}'],
 show:['أظهر الحل','Voir la réponse','Show answer'], hide:['أخفِ الحل','Cacher','Hide answer'],
 showAll:['أظهر كل الحلول','Tout afficher','Show all answers'], hideAll:['أخفِ كل الحلول','Tout cacher','Hide all answers'],
 open:['افتح','Ouvrir','Open'], soon:['قيد التحضير','En préparation','Coming soon'], arena:['تدرّب في الساحة','S’entraîner dans l’arène','Practise in the Arena'],
 off:['مواضيع رسمية مع الحل','Sujets officiels corrigés','Official papers with keys'], fullP:['موضوع كامل مع التصحيح','Sujet complet corrigé','Full paper with answer key'], online:['حلّه على الموقع','À faire en ligne','Do it online'], got:['علامتك {n}','Ta note {n}','Your mark {n}'], dl:['للتحميل','À télécharger','To download'],
 quizT:['اختبر نفسك','Teste-toi','Test yourself'],
 qIntro:['10 أسئلة من هذه الوحدة. أجب عنها كلها، ثم اضغط "صحّح". كل سؤال بنقطتين.','10 questions sur cette unité. Réponds à tout puis appuie sur « Corriger ». 2 points par question.','10 questions on this unit. Answer them all, then press "Mark". 2 points each.'],
 qMean:['ما معنى','Quel est le sens de','What is the meaning of'], qType:['اكتب الإجابة','Écris la réponse','Type the answer'],
 mark:['صحّح','Corriger','Mark'], again:['اختبار جديد','Nouveau test','New test'], best:['أفضل علامة لك: {n}/20','Ta meilleure note : {n}/20','Your best mark: {n}/20'],
 yourMark:['علامتك','Ta note','Your mark'], right:['صحيح','Juste','Right'], wrongIs:['الإجابة:','Réponse :','Answer:'],
 m18:['ممتاز! أنت جاهز لهذه الوحدة 🎉','Excellent ! Tu es prêt pour cette unité 🎉','Excellent! You are ready for this unit 🎉'],
 m12:['جيد. راجع الأخطاء ثم أعد الاختبار.','Bien. Revois tes erreurs puis recommence.','Good. Look at your mistakes and try again.'],
 m0:['راجع "الدرس" و"القواعد" ثم أعد المحاولة.','Revois « Leçon » et « Grammaire » puis recommence.','Look at "Lesson" and "Grammar" again, then try again.'],
 cards:['🃏 بطاقات المراجعة','🃏 Cartes de révision','🃏 Flashcards'], table:['📋 الجدول','📋 Le tableau','📋 Table'],
 flip:['اضغط على البطاقة لترى المعنى','Touche la carte pour voir le sens','Tap the card to see the meaning'],
 know:['أعرفها ✓','Je sais ✓','I know it ✓'], dunno:['لا أعرفها ↻','Je ne sais pas ↻','Not yet ↻'],
 left:['{n} بطاقة متبقية','{n} cartes restantes','{n} cards left'], doneC:['أتقنت كل الكلمات 🎉','Tu connais tous les mots 🎉','You know all the words 🎉'], restart:['ابدأ من جديد','Recommencer','Start again'],
 shareW:['شارك عبر واتساب','Partager sur WhatsApp','Share on WhatsApp'], copy:['انسخ الرابط','Copier le lien','Copy the link'], copied:['تم النسخ ✓','Copié ✓','Copied ✓'],
 story:['صورة لقصة إنستغرام','Image pour story Instagram','Instagram story image'], making:['جاري التحضير…','Préparation…','Preparing…'],
 tip:['ابدأ بـ "الدرس"، ثم "المفردات" و"القواعد"، ثم حلّ "التمارين" قبل أن تنظر إلى الحل.','Commence par « Leçon », puis « Vocabulaire » et « Grammaire », puis fais les « Exercices » avant de regarder la réponse.','Start with "Lesson", then "Vocabulary" and "Grammar", then do the "Exercises" before you look at the answers.']
};
const I = {ar:0, fr:1, en:2};
const TABS = ['lesson','vocab','grammar','ex','quiz','tests','pdf'];
let lang = 'ar'; try { const s = localStorage.getItem('md-lang'); if (s in I) lang = s; } catch (e) {}
let tab = TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'lesson';
const T = a => Array.isArray(a) ? a[I[lang]] : a;
const ar = s => `<span class="ua" dir="rtl" lang="ar">${s}</span>`;
const file = f => `../../files/${f}.pdf`;
const ic = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const BACK = 'M19 12H5M11 6l-6 6 6 6', DL = 'M12 4v11m-5-5 5 5 5-5M5 20h14', GO = 'M5 12h14M13 6l6 6-6 6';

const plain = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g,' ').trim(); };
// ---- quiz /20 built from the unit's own data ----
const norm = s => String(s).toLowerCase().replace(/<[^>]+>/g,'').replace(/[’']/g,"'").replace(/[·.,;:!?“”"()]/g,' ').replace(/\s+/g,' ').trim();
const shuffle = a => { a = a.slice(); for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
let QZ = null, QA = {}, QDONE = false;
function makeQuiz(){
 const typed = [];
 U.ex.forEach(s => { if (s.type==='vb' || s.type==='wd') s.items.forEach(([q,a]) => { const A = String(a); if (A.length <= 32 && !/[:/]/.test(A) && !/……/.test(q)) typed.push({k:'tx', q, a:A}); }); });
 const nT = Math.min(6, typed.length), nM = 10 - nT; // always 10 questions: fill with vocabulary when a unit has fewer typed items
 const mc = shuffle(U.vocab).slice(0,nM).map(([w,a]) => { const others = shuffle(U.vocab.filter(v => v[1]!==a)).slice(0,3).map(v => v[1]); return {k:'mc', q:w, o:shuffle([a,...others]), a}; });
 QZ = shuffle(mc.slice(0,2).concat(shuffle(typed).slice(0,nT)).concat(mc.slice(2))); QA = {}; QDONE = false;
}
const bestKey = () => 'md-quiz-' + U.id;
// ---- flashcards ----
let FC = null; // {mode, queue, flipped, known}
function fcStart(){ FC = {queue: shuffle(U.vocab.map((_,i) => i)), flipped:false, known:0}; }
// ---- story image 1080x1920 ----
async function storyImage(btn){
 const old = btn.textContent; btn.textContent = T(UI.making); btn.disabled = true;
 try {
  await Promise.all(['700 80px Fredoka','400 96px "Great Vibes"','700 52px Cairo','600 40px "Source Sans 3"'].map(f => document.fonts.load(f).catch(()=>{})));
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d');
  const g = x.createLinearGradient(0,0,0,1920); g.addColorStop(0,'#3a2c58'); g.addColorStop(1,'#231938'); x.fillStyle = g; x.fillRect(0,0,1080,1920);
  const r = x.createRadialGradient(980,120,40,980,120,900); r.addColorStop(0,'rgba(138,85,224,.55)'); r.addColorStop(1,'rgba(138,85,224,0)'); x.fillStyle = r; x.fillRect(0,0,1080,1920);
  const img = new Image(); img.src = '../../assets/badge.png'; await img.decode().catch(()=>{});
  x.save(); x.beginPath(); x.arc(540,250,110,0,Math.PI*2); x.fillStyle = '#fff'; x.fill(); x.clip(); try { x.drawImage(img,430,140,220,220); } catch (e) {} x.restore();
  x.textAlign = 'center'; x.fillStyle = '#fff'; x.font = '400 92px "Great Vibes", cursive'; x.fillText('Mrs Mina Demmou', 540, 470);
  const BEM = U.lv === 'bem';
  x.font = '700 40px Fredoka, sans-serif'; x.fillStyle = '#d99a2b'; x.fillText(BEM ? `BEM · Sequence ${U.n}` : `Bac · Unit ${U.n}`, 540, 580);
  const wrap = (text, font, maxW, y, lh, color, dir) => { x.font = font; x.fillStyle = color; x.direction = dir || 'ltr'; const words = text.split(' '); let line = '', yy = y;
   for (const w of words) { const t2 = line ? line + ' ' + w : w; if (x.measureText(t2).width > maxW && line) { x.fillText(line, 540, yy); line = w; yy += lh; } else line = t2; }
   if (line) { x.fillText(line, 540, yy); yy += lh; } x.direction = 'ltr'; return yy; };
  let y = wrap(U.title, '700 84px Fredoka, sans-serif', 920, 700, 96, '#ffffff');
  y = wrap(U.theme[0], '700 50px Cairo, sans-serif', 920, y + 10, 64, '#b4aacb', 'rtl');
  // remember box
  const box = (top, h) => { x.fillStyle = 'rgba(255,255,255,.08)'; x.strokeStyle = 'rgba(255,255,255,.16)'; x.lineWidth = 2; x.beginPath(); x.roundRect(90, top, 900, h, 40); x.fill(); x.stroke(); };
  const rem = plain(U.lesson.remember[0]), top = y + 50;
  const count = (text, font, maxW) => { x.font = font; let n = 1, line = ''; for (const w of text.split(' ')) { const t2 = line ? line + ' ' + w : w; if (x.measureText(t2).width > maxW && line) { n++; line = w; } else line = t2; } return n; };
  const remH = 150 + count(rem, '600 42px "Source Sans 3", sans-serif', 800) * 58; box(top, remH);
  x.fillStyle = '#d99a2b'; x.font = '700 44px Fredoka, sans-serif'; x.fillText('Remember', 540, top + 80);
  wrap(rem, '600 42px "Source Sans 3", sans-serif', 800, top + 150, 58, '#f3eefc');
  // grammar list: only what fits above the footer
  let gy = top + remH + 100; x.font = '700 44px Fredoka, sans-serif'; x.fillStyle = '#fff'; x.fillText('Grammar', 540, gy); gy += 70;
  for (const gr of U.grammar) { const t3 = '• ' + plain(gr.t), h = count(t3, '600 38px "Source Sans 3", sans-serif', 900) * 52; if (gy + h > 1770) break; gy = wrap(t3, '600 38px "Source Sans 3", sans-serif', 900, gy, 52, '#e9e2f7'); }
  x.font = '700 40px Fredoka, sans-serif'; x.fillStyle = '#d99a2b'; x.fillText('minademmou.github.io', 540, 1840);
  const blob = await new Promise(res => c.toBlob(res, 'image/png'));
  const name = `story-${U.id}.png`, f = new File([blob], name, {type:'image/png'});
  if (navigator.canShare && navigator.canShare({files:[f]})) { await navigator.share({files:[f], title:U.title}).catch(()=>{}); }
  else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
 } finally { btn.textContent = old; btn.disabled = false; }
}

function ansBtn(id, a){
 return `<button class="ub ans-b" aria-expanded="false" aria-controls="${id}">${T(UI.show)}</button><p class="ans en" id="${id}" hidden>${a}</p>`;
}

function flashHTML(){
 if (!FC.queue.length) return `<section class="card fc-done"><p>${T(UI.doneC)}</p><button class="ub" id="fcR">${T(UI.restart)}</button></section>`;
 const [w,a,e] = U.vocab[FC.queue[0]];
 return `<section class="fc-wrap"><button class="fc${FC.flipped?' on':''}" id="fcCard" aria-live="polite">
  <span class="fc-f en">${w}</span>${FC.flipped ? `<span class="fc-b" dir="rtl" lang="ar">${a}</span><span class="fc-e en">${e}</span>` : `<span class="fc-h">${T(UI.flip)}</span>`}</button>
  <div class="fc-acts"><button class="ub" id="fcNo">${T(UI.dunno)}</button><button class="ub" id="fcYes">${T(UI.know)}</button></div>
  <p class="mute fc-left">${T(UI.left).replace('{n}', FC.queue.length)}</p></section>`;
}
// Grammar lessons of this unit, at the top of the page: not done first. On a phone it is one line that opens, so the tabs are on the first screen
let GALL = false;
function lessonsCard(){
 let d = []; try { d = JSON.parse(localStorage.getItem('md-done') || '[]'); } catch (e) {} if (!Array.isArray(d)) d = [];
 const G = U.grammar.map(g => ({...g, ok:d.includes(g.id)})), n = G.filter(g => g.ok).length; G.sort((a, b) => a.ok - b.ok);
 return `<section class="card ul${GALL ? ' all' : ''}"><button class="ul-b" id="ulA" aria-expanded="${GALL}" aria-controls="ulL"><span>${T(U.lv === 'bem' ? UI.glB : UI.gl)}</span><small${n ? ' class="ok"' : ''}>${n ? `<span class="sr">${T(UI.glD).replace('{n}', n).replace('{t}', G.length)}</span><bdi dir="ltr" aria-hidden="true">✓ ${n}/${G.length}</bdi>` : `(${G.length})`}</small><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="ul-h"><h2>${T(U.lv === 'bem' ? UI.glB : UI.gl)}</h2>${n ? `<span>${T(UI.glD).replace('{n}', n).replace('{t}', G.length)}</span>` : ''}</div>
 <ul id="ulL">${G.map(g => `<li><a class="${g.ok ? 'ok' : ''}" href="../../lessons/${g.id}/"><span class="en" dir="ltr">${g.t}</span><b aria-hidden="true">${g.ok ? '✓' : ic(GO).replace('class="ic"','class="ic flip"')}</b></a></li>`).join('')}</ul></section>`;
}
const P = {
 lesson(){
  const L = U.lesson;
  return `<section class="card"><p class="en lead">${L.intro}</p>${ar(L.ar)}</section>
  <section class="card"><h2 class="txh"><span>${T(UI.read)}</span><span class="en">${L.text.title}</span></h2>
   <div class="en text">${L.text.body.map(p => `<p>${p}</p>`).join('')}</div>${ar(L.text.ar)}</section>
  <section class="card"><h2>${T(UI.ideas)}</h2><ul class="ideas">${L.ideas.map(([e,a]) => `<li><span class="en">${e}</span>${ar(a)}</li>`).join('')}</ul></section>
  <aside class="remember"><b>💡 ${T(UI.remember)}</b><p class="en">${L.remember[0]}</p>${ar(L.remember[1])}</aside>
  <section class="card"><h2>✍️ ${T(UI.write)}</h2><p class="en"><b>${L.write.task}</b></p>${ar(L.write.ar)}
   <h3>${T(UI.plan)}</h3><ol class="en">${L.write.plan.map(x => `<li>${x}</li>`).join('')}</ol></section>`;
 },
 vocab(){
  const fc = FC ? flashHTML() : '';
  return `<div class="tools2"><button class="ub" id="fcT" aria-pressed="${!!FC}">${T(FC ? UI.table : UI.cards)}</button></div>${fc}<section class="card"${FC ? ' hidden' : ''}><div class="tw"><table class="vt"><thead><tr><th>${T(UI.word)}</th><th>${T(UI.meaning)}</th><th>${T(UI.example)}</th></tr></thead><tbody>
   ${U.vocab.map(([w,a,e]) => `<tr><td class="en"><b>${w}</b></td><td dir="rtl" lang="ar">${a}</td><td class="en">${e}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="card"><h2><span class="en">${U.morph.title}</span> · ${U.morph.ar}</h2><ul class="ideas">${U.morph.rows.map(([e,a]) => `<li><b class="en">${e}</b>${ar(a)}</li>`).join('')}</ul></section>
  <aside class="remember"><b>🔤 <span class="en">${U.phon.title}</span></b><p class="en">${U.phon.rule}</p>${ar(U.phon.ar)}</aside>`;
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
 quiz(){
  if (!QZ) makeQuiz();
  let best = 0; try { best = +localStorage.getItem(bestKey()) || 0; } catch (e) {}
  const score = QDONE ? QZ.reduce((n,q,i) => n + (QA[i] && (q.k==='mc' ? QA[i]===q.a : norm(QA[i])===norm(q.a)) ? 2 : 0), 0) : 0;
  const row = (q,i) => { const ok = QDONE && QA[i] != null && (q.k==='mc' ? QA[i]===q.a : norm(QA[i])===norm(q.a));
   const res = QDONE ? `<p class="qres ${ok?'ok':'no'}">${ok ? '✓ '+T(UI.right) : '✗ '+T(UI.wrongIs)+' <span class="'+(q.k==='mc'?'':'en')+'">'+q.a+'</span>'}</p>` : '';
   if (q.k==='mc') return `<li class="qz"><p>${T(UI.qMean)} <b class="en">${q.q}</b>${lang==='ar'?'؟':' ?'}</p><div class="qopts">${q.o.map(o => `<button data-qi="${i}" data-qv="${o.replace(/"/g,'&quot;')}" aria-pressed="${QA[i]===o}"${QDONE?' disabled':''}>${o}</button>`).join('')}</div>${res}</li>`;
   return `<li class="qz"><p class="en" id="ql${i}">${q.q}</p><input class="qin en" aria-labelledby="ql${i}" data-qt="${i}" value="${(QA[i]||'').replace(/"/g,'&quot;')}" placeholder="${T(UI.qType)}" autocomplete="off" spellcheck="false"${QDONE?' disabled':''} dir="ltr">${res}</li>`; };
  return `<section class="card"><p>${T(UI.qIntro)}</p>${best ? `<p class="mute">${T(UI.best).replace('{n}',best)}</p>` : ''}</section>`
   + (QDONE ? `<section class="card qscore" aria-live="polite"><span>${T(UI.yourMark)}</span><b>${score}/20</b><p>${T(score>=18?UI.m18:score>=12?UI.m12:UI.m0)}</p></section>` : '')
   + `<section class="card"><ol class="qlist">${QZ.map(row).join('')}</ol>${QDONE ? `<button class="ub big" id="qAgain">${T(UI.again)}</button>` : `<button class="ub big" id="qMark">${T(UI.mark)}</button>`}</section>`;
 },
 tests(){
  const of = U.lv === 'bem' ? MD_OFFICIAL.list('bem') : MD_OFFICIAL.forUnit(U.id), on = MD_BOOKS.exams(U.lv, '', U.id), pd = MD_BOOKS.forUnit(U.id).filter(b => b.k === 'exam' || b.k === 'key');
  return on.map(e => { let m = 0; try { m = +localStorage.getItem('md-exam-' + e.id) || 0; } catch (x) {} return `<section class="card row"><div><h2>${T(e.name)}</h2><p class="mute">${T(UI.fullP)}${m ? ' · ' + T(UI.got).replace('{n}', m + (e.max ? '/' + e.max : '')) : ''}</p></div><a class="ub" href="../../exams/${e.id}/">${T(UI.online)}</a></section>`; }).join('')
   + (pd.length ? `<section class="card"><h2>${T(UI.dl)}</h2>${MD_BOOKS.shelf(pd, lang, '../../', true)}</section>` : '') + (of.length ? `<section class="card"><h2>${T(UI.off)}</h2>${MD_OFFICIAL.rows(of, lang, '../../', U.id.startsWith('lit'))}</section>` : '');
 },
 pdf(){ return `<section class="card"><h2>${T(UI.dl)}</h2>${MD_BOOKS.shelf(MD_BOOKS.forUnit(U.id), lang, '../../', true)}</section>`; }
};

function paint(){
 document.querySelectorAll('[data-qt]').forEach(i => QA[+i.dataset.qt] = i.value);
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
 <section class="uhead"><span class="chip"><svg class="ic tx" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5"/></svg>${chip}</span> <span class="chip">${unitL} ${U.n}</span><h1 class="en">${U.title}</h1><p class="theme">${T(U.theme)}${lang === 'en' || U.theme[2] === U.title ? '' : ` · <bdi>${U.theme[2]}</bdi>`}</p><p class="tip"><svg class="ic tx" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z"/></svg>${T(UI.tip)}</p></section>
 ${lessonsCard()}
 <div class="tabs" role="tablist" aria-label="${unitL}">${TABS.map(k => `<button role="tab" id="t-${k}" aria-controls="panel" aria-selected="${k===tab}" tabindex="${k===tab?0:-1}" data-t="${k}">${T(UI.tabs[k])}</button>`).join('')}</div>
 <div id="panel" role="tabpanel" aria-labelledby="t-${tab}" tabindex="0">${P[tab]()}</div>
 <div class="share"><a class="ub sm" href="https://wa.me/?text=${encodeURIComponent(U.title + ' – Mrs Mina Demmou\n' + location.href.split('#')[0])}" target="_blank" rel="noopener">💬 ${T(UI.shareW)}</a><button class="ub sm" id="cpL">🔗 ${T(UI.copy)}</button><button class="ub sm" id="story">📸 ${T(UI.story)}</button></div>
 <a class="ub big backb" href="${HUB}">${ic(BACK).replace('class="ic"','class="ic flip"')} ${T(UI.back)}</a>
</main>`;
 slim();
}

// Phones: the seven sections stay reachable in one line under the top bar once the big buttons are scrolled away.
const S2 = document.createElement('nav'); S2.className = 'tabs2'; S2.hidden = true; document.body.append(S2);
function slim(){
 S2.setAttribute('aria-label', U.title);
 S2.innerHTML = TABS.map(k => `<button data-t2="${k}"${k===tab?' aria-current="true"':''}>${T(UI.tabs[k])}</button>`).join('');
 slimShow(); slimMid();
}
function slimShow(){ const off = document.querySelector('.tabs').getBoundingClientRect().bottom < 128; /* 128 = lower edge of the slim bar */ if (off === S2.hidden) { S2.hidden = !off; if (off) slimMid(); } }
function slimMid(){ const c = S2.querySelector('[aria-current]'); if (c && !S2.hidden) { const a = c.getBoundingClientRect(), b = S2.getBoundingClientRect(); S2.scrollLeft += a.left + a.width/2 - b.left - b.width/2; } }
addEventListener('scroll', slimShow, {passive:true}); addEventListener('resize', slimShow);
S2.addEventListener('click', e => { const b = e.target.closest('[data-t2]'); if (!b) return; setTab(b.dataset.t2);
 scrollTo({top: document.getElementById('panel').getBoundingClientRect().top + scrollY - 136, behavior:'instant'}); slimShow(); slimMid(); S2.querySelector('[aria-current]').focus({preventScroll:true}); });

function setTab(k, focus){
 tab = k; history.replaceState(null, '', '#' + k); paint();
 if (focus) document.getElementById('t-' + k).focus();
}

document.addEventListener('click', e => {
 const l = e.target.closest('[data-l]');
 if (l) { lang = l.dataset.l; try { localStorage.setItem('md-lang', lang); } catch (x) {} const op = [...document.querySelectorAll('.ans')].filter(a => !a.hidden).map(a => a.id); paint(); op.forEach(i => { const a = document.getElementById(i), b = document.querySelector(`[aria-controls="${i}"]`); if (a && b) { a.hidden = false; b.setAttribute('aria-expanded', true); b.textContent = T(UI.hide); } }); return; }
 if (e.target.closest('#theme')) { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('md-theme', r.dataset.theme); } catch (x) {} return; }
 if (e.target.closest('#ulA')) { GALL = !GALL; document.querySelector('.ul').classList.toggle('all', GALL); document.getElementById('ulA').setAttribute('aria-expanded', GALL); return; }
 const t = e.target.closest('[data-t]'); if (t) { setTab(t.dataset.t); return; }
 const b = e.target.closest('.ans-b');
 if (b) { const a = document.getElementById(b.getAttribute('aria-controls')); const open = a.hidden; a.hidden = !open; b.setAttribute('aria-expanded', open); b.textContent = T(open ? UI.hide : UI.show); return; }
 const qo = e.target.closest('[data-qi]'); if (qo && !QDONE) { QA[+qo.dataset.qi] = qo.dataset.qv; qo.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b===qo)); return; }
 if (e.target.closest('#qMark')) { document.querySelectorAll('[data-qt]').forEach(i => QA[+i.dataset.qt] = i.value); QDONE = true;
  const sc = QZ.reduce((n,q,i) => n + (QA[i] && (q.k==='mc' ? QA[i]===q.a : norm(QA[i])===norm(q.a)) ? 2 : 0), 0);
  QZ.forEach((q,i) => { if (window.MD_ERR && !(QA[i] && (q.k==='mc' ? QA[i]===q.a : norm(QA[i])===norm(q.a)))) MD_ERR.add({i:`u:${U.id}:${q.q}`, u:`units/${U.id}/`, n:U.title || U.id, q:q.q, a:q.a, ...(q.k==='mc' ? {o:q.o} : {})}); });
  try { if (sc > (+localStorage.getItem(bestKey()) || 0)) localStorage.setItem(bestKey(), sc); } catch (x) {}
  paint(); document.querySelector('.qscore')?.scrollIntoView({block:'center'}); return; }
 if (e.target.closest('#qAgain')) { makeQuiz(); paint(); return; }
 if (e.target.closest('#fcT')) { FC = FC ? null : (fcStart(), FC); paint(); return; }
 if (e.target.closest('#fcCard')) { FC.flipped = !FC.flipped; paint(); document.getElementById('fcCard')?.focus(); return; }
 if (e.target.closest('#fcYes')) { FC.queue.shift(); FC.flipped = false; paint(); document.getElementById('fcCard')?.focus(); return; }
 if (e.target.closest('#fcNo')) { FC.queue.push(FC.queue.shift()); FC.flipped = false; paint(); document.getElementById('fcCard')?.focus(); return; }
 if (e.target.closest('#fcR')) { fcStart(); paint(); return; }
 const cp = e.target.closest('#cpL'); if (cp) { navigator.clipboard?.writeText(location.href.split('#')[0]).then(() => { cp.textContent = T(UI.copied); setTimeout(() => cp.textContent = '🔗 ' + T(UI.copy), 1800); }); return; }
 const st = e.target.closest('#story'); if (st) { storyImage(st); return; }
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
