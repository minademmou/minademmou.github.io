// Shared lesson engine. Each lesson page sets window.LESSON, then loads this file.
// Texts written as [ar, fr, en]; a plain string is the same in every language.
// English content may hold simple HTML (<mark>, <b>, <u>); it is written by us, not by users.
(() => {
const D = window.LESSON, LIST = window.LESSONS || [];
const UI = {
 s1:['القاعدة','La règle','The rule'], s2:['أمثلة','Exemples','Examples'], s3:['أخطاء شائعة','Erreurs fréquentes','Common mistakes'], s4:['على نمط البكالوريا','Style Bac','Bac style'], s5:['تدرّب الآن','Entraîne-toi','Practise now'],
 thP:['الأداة','Outil','Pattern'], thR:['القاعدة','Règle','Rule'],
 no:['الدرس {n}','Leçon {n}','Lesson {n}'], min:['⏱ {n} دقائق','⏱ {n} minutes','⏱ {n} minutes'], minL:['⏱ {n} دقيقة','⏱ {n} minutes','⏱ {n} minutes'], // Arabic: 3-10 دقائق, above 10 دقيقة
 all:['كل الشعب','Toutes les filières','All streams'], lit:['آداب ولغات','Lettres et langues','Letters & languages'], sci:['الشعب العلمية','Filières scientifiques','Scientific streams'],
 gt:['التصريف','Conjugaison','Tenses & verb forms'], gc:['أدوات الربط','Connecteurs','Connectors'],
 qI:['أجب ثم اضغط "تحقّق". التصحيح يظهر فورًا.','Réponds puis appuie sur « Vérifier ». La correction s’affiche tout de suite.','Answer, then press "Check". The correction shows at once.'],
 check:['تحقّق','Vérifier','Check'], right:['صحيح! أحسنت 👏','Correct ! Bravo 👏','Correct! Well done 👏'], wrong:['ليس تمامًا. الإجابة الصحيحة:','Pas tout à fait. La bonne réponse :','Not quite. The right answer:'],
 hint:['تلميح:','Indice :','Hint:'], again:['أعد المحاولة','Recommencer','Try again'],
 great:['ممتاز! فهمت الدرس.','Excellent ! Tu as compris la leçon.','Excellent! You’ve got it.'], more:['راجع الأخطاء الشائعة ثم أعد المحاولة.','Revois les erreurs fréquentes puis recommence.','Look at the common mistakes and try again.'],
 doneT:['✓ أكملت هذا الدرس','✓ Leçon terminée','✓ Lesson completed'],
 next:['الدرس التالي','Leçon suivante','Next lesson'], last:['أكملت كل دروس هذا القسم 🎉','Tu as fini toutes les leçons 🎉','You finished every lesson 🎉'],
 toBac:['← كل دروس البكالوريا','← Tous les cours du Bac','← All Bac lessons'], toBem:['← كل دروس المتوسط','← Tous les cours du BEM','← All BEM lessons'],
 test:['كيف يأتي في الاختبار','Comment ça tombe à l’examen','How it comes in the exam'], toLv:['← دروس مستواك واختباراته','← Leçons et examens de ton niveau','← Lessons and exams of your level'],
 '1am':['السنة الأولى متوسط','1re année moyenne','1st year middle school'], '2am':['السنة الثانية متوسط','2e année moyenne','2nd year middle school'], '3am':['السنة الثالثة متوسط','3e année moyenne','3rd year middle school'], '1as':['السنة الأولى ثانوي','1re année secondaire','1st year secondary school'], '2as':['السنة الثانية ثانوي','2e année secondaire','2nd year secondary school'],
 bem:['السنة الرابعة متوسط','4e année moyenne','4th year middle school'], toArena:['تدرّب أكثر في الساحة','Plus d’entraînement dans l’arène','More practice in the Arena'], wa:['تحدَّ صديقك على واتساب','Défie un ami sur WhatsApp','Challenge a friend on WhatsApp'], vs:['صديقك جمع {n} في هذا التدريب. هل تغلبه؟','Ton ami a eu {n} à cet exercice. Feras-tu mieux ?','Your friend scored {n} here. Can you beat that?'], msg:['جبت {n} في هذا الدرس، تقدر تغلبني؟','J’ai eu {n} à cette leçon, tu peux me battre ?','I got {n} in this lesson. Can you beat me?'], print:['اطبع الدرس','Imprimer','Print the lesson']
};
const I = {ar:0, fr:1, en:2};
let lang = 'ar'; try { const s = localStorage.getItem('md-lang'); if (s in I) lang = s; } catch (e) {}
// In Arabic text, isolate each English run so the sentence keeps its right-to-left order.
const bidi = s => lang === 'ar' && typeof s === 'string' && /[؀-ۿ]/.test(s) && !/<[a-z]/i.test(s)
 ? s.replace(/(: )([A-Za-z][^؀-ۿ.:"()←]*(?:, [^؀-ۿ.:"(),←]+){3,})\.?$|"[A-Za-z][^"؀-ۿ]*"|[A-Za-z][A-Za-z0-9'’…\/+\-–, ]*(?:→ [A-Za-z][A-Za-z0-9'’…\/+\-–, ]*)+[A-Za-z0-9'’…]|[A-Za-z][A-Za-z0-9'’…\/+\-–, ]*[A-Za-z0-9'’…][!?]?|[A-Za-z]/g, (m, c, l) => l ? `${c}<bdi dir="ltr" class="wl">${l}</bdi>` : `<bdi dir="ltr">${m}</bdi>`).replace(/→(?![^<]*<\/bdi>)/g, '←') : s; // right-to-left: the arrow points left
const L = a => bidi(a == null ? '' : Array.isArray(a) ? (a[I[lang]] ?? a[0] ?? '') : a);
const U = (k, n) => bidi(String(UI[k][I[lang]] ?? UI[k][0]).replace('{n}', n));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => s.toLowerCase().replace(/[’‘`]/g,"'").replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim();
const KEY = 'md-done', ID = D.id;
const answers = {}, typed = {};
const me = LIST.find(x => x.id === ID) || {g:'t', st:'all', t:D.title};
const LV = me.lv || 'bac', lvOf = x => x.lv || 'bac';
const HOME = LV === 'bac' || LV === 'bem' ? '../../#' + LV : '../../levels/#' + LV, sec = i => i === 4 && LV !== 'bac' ? 'test' : 's' + i;
// Bilingual translation line: shown only when it exists in the current language.
const tr = a => { const v = Array.isArray(a) ? a[I[lang]] : a; return v ? `<span class="tr">${bidi(v)}</span>` : ''; };

function stream(){ let s = 'all'; try { s = localStorage.getItem('md-stream') || 'all'; } catch (e) {} return s; }
function nextLesson(){
 const st = stream(), i = LIST.findIndex(x => x.id === ID);
 return LIST.slice(i + 1).find(x => lvOf(x) === LV && (LV !== 'bac' || st === 'all' || x.st === 'all' || x.st === st));
}
function isDone(){ try { return JSON.parse(localStorage.getItem(KEY) || '[]').includes(ID); } catch (e) { return false; } }

function formula(f){
 return `<div class="formula">${f.map(p => ['=','+','→','≠','/','…'].includes(p) ? `<span class="eq">${p}</span>`
  : p[0] === '*' ? `<span class="k u">${p.slice(1)}</span>` : `<span class="k">${p}</span>`).join('')}</div>`;
}

// the number this lesson has in the pupil's own list (same order as the home page)
const NO = (() => { const st = stream(); return LIST.filter(x => lvOf(x) === LV && (LV !== 'bac' || st === 'all' || x.st === 'all' || x.st === st)).sort((a, b) => (a.g === 'c') - (b.g === 'c')).findIndex(x => x.id === ID) + 1; })();
const VS = (() => { const m = location.hash.match(/^#vs=(\d{1,2})$/), n = (D.write || []).length + (D.choose || []).length; return m && +m[1] <= n ? `${+m[1]}/${n}` : ''; })();
function page(){
 const nx = nextLesson();
 const longT = D.title.length > 22 ? ' long' : '';
 return `<div class="wrap">
<header class="bar">
 <a class="back" href="${HOME}"><svg class="ic flip" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg><img src="../../assets/badge.png" width="40" height="40" alt=""><span>Mrs Mina</span></a>
 <div class="tools"><div class="lang" role="group" aria-label="Language">${[['ar','ع'],['fr','FR'],['en','EN']].map(([k,n]) => `<button class="${k===lang?'on':''}" data-l="${k}" aria-pressed="${k===lang}">${n}</button>`).join('')}</div>
 <button class="rnd" id="theme" aria-label="Light / dark"><svg class="ic" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></svg></button></div>
</header>
<div class="top">
 <div class="crumb">${NO ? `<b class="lno">${U('no', NO)}</b> ` : ''}${U(me.g==='c'?'gc':'gt')} · ${L(D.crumb)}</div>
 <h1 class="en${longT}">${D.title}</h1>
 <p>${L(D.lead)}</p>
 <div class="meta"><span class="chip">${U((D.time || 10) > 10 ? 'minL' : 'min', D.time || 10)}</span><span class="chip st"><svg class="ic tx" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5"/></svg>${U(LV === 'bac' ? me.st : LV)}</span></div>
</div>
<nav class="path" aria-label="Steps">
 ${['rule','ex','mis','bac','quiz'].map((h,i) => `<a href="#${h}" ${h==='quiz'?'id="pq"':''}><b>${i+1}</b><span>${U(sec(i+1))}</span></a>`).join('')}
</nav>
<section class="card" id="rule"><h2><span class="n">1</span><span>${U('s1')}</span></h2><div class="rule">
 ${D.formula ? formula(D.formula) : ''}
 <p class="big">${L(D.rule)}</p>
 ${D.table ? `<table><thead><tr><th>${U('thP')}</th><th>${U('thR')}</th></tr></thead><tbody>${D.table.map(r => `<tr><td>${r[0]}</td><td><span class="en">${r[1]}</span>${tr(r[2])}</td></tr>`).join('')}</tbody></table>` : ''}
 ${D.note ? `<div class="note"><span>${L(D.note)}</span></div>` : ''}
</div></section>
<section class="card" id="ex"><h2><span class="n">2</span><span>${U('s2')}</span></h2>
 <ul class="ex">${D.examples.map(e => `<li><div class="en">${e[0]}</div>${tr(e[1])}</li>`).join('')}</ul>
</section>
<section class="card" id="mis"><h2><span class="n">3</span><span>${U('s3')}</span></h2>
 <div class="mis">${D.mistakes.map(m => `<div class="pair"><div class="en"><span>❌</span><span class="bad">${m[0]}</span></div><div class="en"><span>✅</span><span class="good">${m[1]}</span></div><small>${L(m[2])}</small></div>`).join('')}</div>
</section>
<section class="card bac" id="bac"><h2><span class="n">4</span><span>${U(sec(4))}</span></h2>
 <p class="big">${L(D.bac.intro)}</p>
 ${D.bac.steps.length ? `<ol class="steps">${D.bac.steps.map(s => `<li>${L(s)}</li>`).join('')}</ol>` : ''}
 <div class="model en">${D.bac.model.map(([k,v]) => `<div><b>${k}</b>${v}</div>`).join('')}</div>
</section>
<section class="card" id="quiz"><h2><span class="n">5</span><span>${U('s5')}</span></h2>
 <p class="big">${L(D.quizIntro) || U('qI')}</p>
 ${VS ? `<p class="big"><b>${U('vs', VS)}</b></p>` : ''}
 <div id="qs"></div>
 <div class="score" id="score" hidden><b id="sc"></b><span id="scT"></span><button class="btn sec" id="again">${U('again')}</button><button class="btn" id="wa">${U('wa')}</button></div>
 <div class="tick" id="tick">${U('doneT')}</div>
</section>
${nx ? `<a class="card next" href="../${nx.id}/"><span><small>${U('next')}</small><b>${nx.t}</b></span><svg class="ic flip" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>`
     : `<div class="card next"><b>${U('last')}</b></div>`}
<div class="end">
 <a class="btn sec" href="${HOME}">${U(LV === 'bac' ? 'toBac' : LV === 'bem' ? 'toBem' : 'toLv')}</a>
 ${LV === 'bac' ? `<a class="btn" href="../../arena/">${U('toArena')}</a>` : ''}
 <button class="btn sec" id="print">${U('print')}</button>
</div>
</div>`;
}

function drawQuiz(){
 let h = (D.write || []).map((q,i) => `<div class="q"><p class="en s" id="ql${i}">${q.q}</p>
  <div class="row"><input type="text" id="in${i}" aria-labelledby="ql${i}" placeholder="${esc(q.ph || '')}" autocomplete="off" spellcheck="false" value="${esc(typed[i] ?? '')}"><button class="btn" data-check="${i}">${U('check')}</button></div>
  <div class="fb" id="fb${i}"></div></div>`).join('');
 h += (D.choose || []).map((q,i) => `<div class="q"><p class="en s">${q.s}</p><div class="opts">${q.o.map((o,j) => `<button data-mc="${i}" data-j="${j}">${esc(o)}</button>`).join('')}</div><div class="fb" id="fm${i}"></div></div>`).join('');
 document.getElementById('qs').innerHTML = h;
 (D.write || []).forEach((_,i) => answers['w'+i] && showW(i));
 (D.choose || []).forEach((_,i) => answers['c'+i] && showC(i));
 total();
}
const book = (k, q, a, o) => window.MD_ERR && MD_ERR.add({i:`l:${ID}:${k}`, u:`lessons/${ID}/`, n:D.title, q, a, ...(o ? {o} : {})});
function showW(i){
 const r = answers['w'+i], q = D.write[i], fb = document.getElementById('fb'+i);
 fb.className = 'fb ' + (r.ok ? 'ok' : 'no');
 fb.innerHTML = r.ok ? U('right') : `${U('wrong')}<span class="en">${esc(q.show || q.ok[0])}</span>${q.h ? `<small>${U('hint')} ${L(q.h)}</small>` : ''}`;
}
function showC(i){
 const r = answers['c'+i], q = D.choose[i], fb = document.getElementById('fm'+i);
 document.querySelectorAll(`[data-mc="${i}"]`).forEach(b => { const j = +b.dataset.j; b.disabled = true;
  if (j === q.a) b.classList.add('ok'); else if (j === r.j) b.classList.add('no'); });
 fb.className = 'fb ' + (r.ok ? 'ok' : 'no');
 fb.innerHTML = r.ok ? U('right') : `${U('wrong')} <span class="en">${esc(q.s.replace(/_{2,}/, q.o[q.a]).replace(/<[^>]+>/g,''))}</span>`;
}
function total(){
 const n = (D.write || []).length + (D.choose || []).length, got = Object.keys(answers).length, box = document.getElementById('score');
 if (got < n) { box.hidden = true; return; }
 const ok = Object.values(answers).filter(a => a.ok).length;
 box.hidden = false;
 document.getElementById('sc').textContent = `${ok}/${n}`;
 document.getElementById('scT').textContent = ok >= n - 1 ? U('great') : U('more');
 if (ok >= n - 1) { try { const d = JSON.parse(localStorage.getItem(KEY) || '[]'); if (!d.includes(ID)) { d.push(ID); localStorage.setItem(KEY, JSON.stringify(d)); } } catch (e) {} }
 marks();
}
function marks(){ const d = isDone(); document.getElementById('tick').classList.toggle('on', d); document.getElementById('pq').classList.toggle('done', d); }

function paint(){
 document.querySelectorAll('[id^=in]').forEach(e => typed[e.id.slice(2)] = e.value);
 const root = document.documentElement;
 root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
 document.title = `${D.title} – Mrs Mina Demmou`;
 document.getElementById('app').innerHTML = page();
 drawQuiz(); marks();
}

document.addEventListener('click', e => {
 const l = e.target.closest('[data-l]');
 if (l) { lang = l.dataset.l; try { localStorage.setItem('md-lang', lang); } catch (x) {} paint(); return; }
 if (e.target.closest('#theme')) { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('md-theme', r.dataset.theme); } catch (x) {} return; }
 if (e.target.closest('#wa')) { const n = Object.values(answers).filter(a => a.ok).length; open('https://wa.me/?text=' + encodeURIComponent(`${D.title}\n${UI.msg[I[lang]].replace('{n}', document.getElementById('sc').textContent)}\n${location.origin + location.pathname}#vs=${n}`), '_blank', 'noopener'); return; }
 if (e.target.closest('#print')) { print(); return; }
 const c = e.target.closest('[data-check]');
 if (c) { const i = +c.dataset.check, v = document.getElementById('in'+i).value; if (!v.trim()) return;
  typed[i] = v; answers['w'+i] = {ok: D.write[i].ok.some(a => norm(a) === norm(v))}; if (!answers['w'+i].ok) book('w'+i, D.write[i].q, esc(D.write[i].show || D.write[i].ok[0])); showW(i); total(); return; }
 const m = e.target.closest('[data-mc]');
 if (m && !m.disabled) { const i = +m.dataset.mc, j = +m.dataset.j; answers['c'+i] = {j, ok: j === D.choose[i].a}; if (j !== D.choose[i].a) book('c'+i, D.choose[i].s, esc(D.choose[i].o[D.choose[i].a]), D.choose[i].o.map(esc)); showC(i); total(); return; }
 if (e.target.closest('#again')) { for (const k in answers) delete answers[k]; for (const k in typed) delete typed[k]; drawQuiz(); document.getElementById('in0')?.focus(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id?.startsWith('in')) document.querySelector(`[data-check="${e.target.id.slice(2)}"]`)?.click(); });

try { const th = localStorage.getItem('md-theme'); if (th) document.documentElement.dataset.theme = th; else if (matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.dataset.theme = 'dark'; } catch (e) {}
paint(); if (VS) document.getElementById('quiz').scrollIntoView();
})();
