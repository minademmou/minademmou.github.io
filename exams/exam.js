// Interactive Bac mock exam. Each page sets window.EXAM, then loads this file.
// Choice items (true/false, multiple choice) are marked at once; other items open their answer key.
(() => {
const E = window.EXAM;
const UI = {
 back:['رجوع','Retour','Back'], text:['النص','Le texte','The text'], close:['أغلق','Fermer','Close'],
 intro:['أجب على الورقة أو في رأسك، ثم افتح الحل لكل سؤال. أسئلة الصواب والخطأ والاختيار تُصحَّح فورًا.','Réponds sur papier ou dans ta tête, puis ouvre la correction. Vrai/faux et QCM sont corrigés tout de suite.','Answer on paper or in your head, then open the key. True/false and multiple choice are marked at once.'],
 show:['أظهر الحل','Voir la correction','Show the key'], hide:['أخفِ الحل','Cacher','Hide the key'],
 auto:['علامتك في أسئلة الاختيار: {n} من {t}','Ta note aux questions à choix : {n} sur {t}','Your mark on choice questions: {n} of {t}'],
 model:['نموذج إجابة','Exemple de réponse','Model answer'], 
 pdf:['الموضوع PDF','Sujet PDF','Paper PDF'], pdfk:['الحل PDF','Corrigé PDF','Key PDF'],
 mk:['صحّح ورقتك','Corrige ta copie','Mark your paper'], mkOff:['ارجع إلى الاختبار','Revenir au sujet','Back to the exam'], mkI:['حللت على الورق؟ قارن كل جواب بالحل، ثم اختر ما أصبت. تُحسب علامتك على 20.','Tu as répondu sur papier ? Compare avec la correction puis choisis. Ta note est calculée sur 20.','Worked on paper? Compare each answer with the key, then choose. Your mark out of 20 is worked out for you.'],
 all:['كله صحيح','Tout juste','All correct'], half:['نصفه','La moitié','Half'], none:['خطأ','Faux','Wrong'], yours:['علامتك:','Ta note :','Your mark:'], left:['بقي {n} لتقدّره','Encore {n} à évaluer','{n} left to mark'], est:['علامة تقديرية: قدّرتها بنفسك، وأستاذتك هي التي تقرّر.','Note indicative : c’est toi qui l’as estimée, ta professeure décide.','An estimate: you judged it yourself, your teacher decides.'],
 wr:['قدّر فقرتك','Évalue ton texte','Judge your writing'], again:['أعد الاختبار من البداية','Recommencer l’examen','Start the exam again'], sure:['ستُمسح إجاباتك في هذا الاختبار. هل تتابع؟','Tes réponses à cet examen seront effacées. Continuer ?','Your answers in this exam will be cleared. Continue?'],
 wa:['تحدَّ صديقك على واتساب','Défie un ami sur WhatsApp','Challenge a friend on WhatsApp'], vs:['صديقك جمع {n} من {t} في أسئلة الاختيار. هل تغلبه؟','Ton ami a eu {n} sur {t} aux questions à choix. Feras-tu mieux ?','Your friend scored {n} of {t} on the choice questions. Can you beat that?'], won:['غلبت صديقك!','Tu as battu ton ami !','You beat your friend!'], msg:['جبت {n} من {t} في هذا الاختبار، تقدر تغلبني؟','J’ai eu {n} sur {t} à cet examen, tu peux me battre ?','I got {n} of {t} in this exam. Can you beat me?'],
 unit:['الوحدة','Unité','Unit'],
 mine:['موضوع أصلي كُتب لهذا الموقع على شكل المواضيع الرسمية.','Sujet original écrit pour ce site, au format officiel.','Original paper written for this site, in the official format.'],
 choose:['اختر','Choisis','Choose'], best:['أفضل علامة لك: {n} من {t}','Ta meilleure note : {n} sur {t}','Your best mark: {n} of {t}'],
 keyBy:['التصحيح من إعداد الموقع، راجِعه مع أستاذتك.','Corrigé préparé par le site : vérifie-le avec ta professeure.','Answer key prepared by the site: check it with your teacher.']
};
const I = {ar:0, fr:1, en:2};
let lang = 'ar'; try { const s = localStorage.getItem('md-lang'); if (s in I) lang = s; } catch (e) {}
const T = a => Array.isArray(a) ? a[I[lang]] : a;
const ic = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const BACK = 'M19 12H5M11 6l-6 6 6 6', DL = 'M12 4v11m-5-5 5 5 5-5M5 20h14';
// Answers stay on this phone until "start again"; they are dropped if the paper itself was changed since
const SAVE = 'md-ans-' + E.id, VER = JSON.stringify(E.parts).length; let S = {}; try { const s = JSON.parse(localStorage.getItem(SAVE) || '{}'); if (s && s.v === VER) S = s; } catch (e) {}
const picked = S.p || {}, marks = S.m || {}; // id -> chosen value; id -> 1, 0.5 or 0 (and w = writing mark)
const save = () => { try { localStorage.setItem(SAVE, JSON.stringify({v:VER, p:picked, m:marks})); } catch (e) {} };
let mode = location.hash === '#key', lay = false;
const vs = (() => { const m = location.hash.match(/^#vs=(\d{1,2}(?:\.5)?)$/); return m ? +m[1] : null; })();
const num = h => parseFloat((String(h).match(/\(\s*([\d.]+)\s*(?:pts?|points?)/) || [])[1]) || 0, plain = s => s.replace(/<[^>]+>/g, '');
const WMAX = num(E.writing.h || '(05 pts)') || 5, weight = (p, it) => it.pts ? parseFloat(it.pts) : num(p.h) / p.items.length;
const keyOf = it => it.k === 'mc' ? `${String.fromCharCode(97 + it.a)}) ${it.o[it.a]}` : it.k === 'tf' ? it.s.map(([s, a], j) => `${String.fromCharCode(97 + j)}. ${a === 'T' ? 'True' : 'False'}`).join(' · ') : it.k === 'sel' ? it.r.map(([l, o, a]) => `${l} → <b>${o[a]}</b>`).join('<br>') : it.a;
const fmt = n => String(Math.round(n * 4) / 4);
function total20(){ let n = 0, left = 0; E.parts.forEach((p, pi) => p.items.forEach((it, ii) => { const m = marks[`${pi}-${ii}`]; if (m == null) left++; else n += m * weight(p, it); })); if (marks.w == null) left++; else n += marks.w; return {n, left}; }
const markRow = id => `<div class="mk"><div class="mkb" role="group">${[[1, 'all'], [.5, 'half'], [0, 'none']].map(([v, u]) => `<button data-mk="${id}" data-v="${v}" aria-pressed="${marks[id] === v}">${T(UI[u])}</button>`).join('')}</div></div>`;
let k = 0;
const key = html => { const id = 'k' + (k++); return mode ? `<div class="ans en">${html}</div>` : `<button class="ub ans-b" aria-expanded="false" aria-controls="${id}">${T(UI.show)}</button><div class="ans en" id="${id}" hidden>${html}</div>`; };

function item(it, pi, ii){
 if (mode) { const pts = weight(E.parts[pi], it); return `<li><p class="en"><b>${it.t}</b> <small class="pts">(${fmt(pts)})</small></p>${it.q ? `<div class="en q">${it.q}</div>` : ''}<div class="ans en">${keyOf(it)}</div>${markRow(`${pi}-${ii}`)}</li>`; }
 const id = `${pi}-${ii}`, pts = it.pts ? ` <small class="pts">(${it.pts})</small>` : '';
 if (it.k === 'mc') return `<li><p class="en"><b>${it.t}</b>${pts}</p><div class="qopts en">${it.o.map((o,j) => `<button data-c="${id}" data-v="${j}" data-a="${it.a}"${picked[id]!=null?' disabled':''} class="${picked[id]!=null ? (j===it.a?'ok':(+picked[id]===j?'no':'')) : ''}">${String.fromCharCode(97+j)}) ${o}</button>`).join('')}</div></li>`;
 if (it.k === 'sel') return `<li><p class="en"><b>${it.t}</b></p>${it.q ? `<div class="en q">${it.q}</div>` : ''}<ul class="selr en">${it.r.map(([l,o,a],j) => { const sid = `${id}-${j}`, p = picked[sid], ok = p!=null && +p===a;
   return `<li class="${p!=null?(ok?'ok':'no'):''}"><span>${l}</span><select data-sel="${sid}" aria-label="${l.replace(/<[^>]+>/g,'').replace(/"/g,'&quot;')}"${p!=null?' disabled':''}><option value="">${T(UI.choose)}</option>${o.map((x,i) => `<option value="${i}"${p!=null&&+p===i?' selected':''}>${x}</option>`).join('')}</select>${p!=null?`<em>${ok?'✓':'✗ '+o[a]}</em>`:''}</li>`; }).join('')}</ul></li>`;
 if (it.k === 'tf') return `<li><p class="en"><b>${it.t}</b>${pts}</p><ol class="tf en" type="a">${it.s.map(([s,a],j) => { const sid = `${id}-${j}`, p = picked[sid];
   return `<li><span>${s}</span><span class="tfb">${['T','F'].map(v => `<button data-c="${sid}" data-v="${v}" data-a="${a}"${p!=null?' disabled':''} class="${p!=null ? (v===a?'ok':(p===v?'no':'')) : ''}">${v}</button>`).join('')}</span></li>`; }).join('')}</ol></li>`;
 return `<li><p class="en"><b>${it.t}</b>${pts}</p>${it.q ? `<div class="en q">${it.q}</div>` : ''}${key(it.a)}</li>`;
}
// Phones: once the text is off the screen, a button opens it over the question; closing returns to the same place
const fx = document.createElement('button'), sh = document.createElement('div'); let shOpen = false;
fx.className = 'fxt'; fx.hidden = true; sh.className = 'fxs'; sh.hidden = true; document.body.append(fx, sh);
const paras = () => E.text.paras.map((p,i) => `<p><b class="pn">§${i+1}</b> ${p}</p>`).join('');
const fxShow = () => { const t = document.getElementById('etxt'); fx.hidden = shOpen || !t || t.getBoundingClientRect().bottom > 120; };
const fxPaint = () => { fx.innerHTML = `${ic('M12 7v13M12 7c-2-2-5-2.500-9-2.500V17c4 0 7 .5 9 3 2-2.500 5-3 9-3V4.500c-4 0-7 .5-9 2.500z')}<span>${T(UI.text)}</span>`; fxShow(); };
function fxOpen(){
 shOpen = true; sh.innerHTML = `<div class="fxb" role="dialog" aria-modal="true" aria-label="${T(UI.text)}"><div class="fxh"><b class="en">${E.text.title}</b><button data-fxc>${T(UI.close)}</button></div><div class="en text exam-text fxp" tabindex="0">${paras()}</div></div>`;
 sh.hidden = false; document.documentElement.classList.add('fxon'); fxShow(); sh.querySelector('[data-fxc]').focus({preventScroll:true});
 MD_LAYER.open(() => { shOpen = false; sh.hidden = true; document.documentElement.classList.remove('fxon'); fxShow(); fx.focus({preventScroll:true}); });
}
fx.addEventListener('click', fxOpen);
sh.addEventListener('click', e => { if (e.target === sh || e.target.closest('[data-fxc]')) MD_LAYER.back(); });
document.addEventListener('keydown', e => { if (!shOpen) return; if (e.key === 'Escape') MD_LAYER.back(); if (e.key === 'Tab') { e.preventDefault(); (document.activeElement.matches('.fxp') ? sh.querySelector('[data-fxc]') : sh.querySelector('.fxp')).focus(); } });
addEventListener('scroll', fxShow, {passive:true}); addEventListener('resize', fxShow);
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
 <section class="uhead"><span class="chip"><svg class="ic tx" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5"/></svg>${T(E.stream)}</span> <span class="chip">⏱ ${E.time || '2h30'}</span><h1 class="en">${E.title}</h1>${mode ? "" : `<p class="tip"><svg class="ic tx" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z"/></svg>${T(UI.intro)}</p>`}
  <div class="exb"><a class="ub" href="../../files/exams/${E.id}_Paper.pdf" download>${ic(DL)} <span>${T(UI.pdf)}<small dir="ltr">${E.kb[0]}&nbsp;${lang === 'fr' ? 'Ko' : 'KB'}</small></span></a><a class="ub" href="../../files/exams/${E.id}_Key.pdf" download>${ic(DL)} <span>${T(UI.pdfk)}<small dir="ltr">${E.kb[1]}&nbsp;${lang === 'fr' ? 'Ko' : 'KB'}</small></span></a><button class="ub pri" data-mode>${mode ? T(UI.mkOff) : T(UI.mk)}</button></div>
  ${mode ? `<p class="tip">${T(UI.mkI)}</p>` : vs !== null && vs <= sc.t ? `<p class="tip vsb">${T(UI.vs).replace('{n}', vs).replace('{t}', sc.t)}${sc.n > vs ? ` <b>${T(UI.won)}</b>` : ''}</p>` : ''}</section>
 <section class="card" id="etxt">${mode ? `<details><summary><b>${T(UI.text)}</b></summary>` : ""}<h2 class="txh"><span>📖 ${T(UI.text)}</span><span class="en">${E.text.title}</span></h2><div class="en text exam-text">${paras()}</div>${mode ? '</details>' : ''}</section>
 ${E.parts.map((p,pi) => `<section class="card"><h2 class="en">${p.h}</h2><ol class="exl2 exam-q">${p.items.map((it,ii) => item(it,pi,ii)).join('')}</ol></section>`).join('')}
 ${mode ? '' : `<section class="card qscore" aria-live="polite"><span>${T(UI.auto).replace('{n}', sc.n).replace('{t}', sc.t)}</span>${best ? `<p>${T(UI.best).replace('{n}', best).replace('{t}', sc.t)}</p>` : ''}${Object.keys(picked).length ? `<div class="exb"><button class="ub pri" data-wa>${T(UI.wa)}</button><button class="ub" data-again>${T(UI.again)}</button></div>` : ''}</section>`}
 <section class="card"><h2 class="en">${E.writing.h || 'Part Two: Written Expression (05 pts)'}</h2>${E.writing.topics.map(t => `<p class="en">${t}</p>`).join('')}
  <h3>✍️ ${T(UI.model)} ${E.writing.topics.length > 1 ? '<span class="en">(Topic One)</span>' : ''}</h3>${key(E.writing.model)}${mode ? `<label class="mkw"><b>${T(UI.wr)}</b><select data-mw><option value="">…</option>${Array.from({length:WMAX * 2 + 1}, (_, i) => WMAX - i / 2).map(v => `<option value="${v}"${marks.w === v ? ' selected' : ''}>${v} / ${WMAX}</option>`).join('')}</select></label>` : ''}</section>
 ${mode ? (() => { const r = total20(); return `<section class="card mks" aria-live="polite"><p><span>${T(UI.yours)}</span> <b dir="ltr">${fmt(r.n)} / 20</b></p><p class="mute">${r.left ? T(UI.left).replace('{n}', r.left) : T(UI.est)}</p></section>`; })() : ''}
 <p class="mute">${T(E.pdf ? UI.keyBy : UI.mine)}</p>
 <a class="ub big backb" href="${E.back}">${ic(BACK).replace('class="ic"','class="ic flip"')} ${T(UI.back)}</a>
</main>`;
 fxPaint();
}
document.addEventListener('click', e => {
 const l = e.target.closest('[data-l]'); if (l) { lang = l.dataset.l; try { localStorage.setItem('md-lang', lang); } catch (x) {} keepKeys(() => {}); return; }
 if (e.target.closest('#theme')) { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('md-theme', r.dataset.theme); } catch (x) {} return; }
 const c = e.target.closest('[data-c]'); if (c && !c.disabled) { keepKeys(() => { picked[c.dataset.c] = c.dataset.v; save(); wrong(c.dataset.c); }); return; }
 if (e.target.closest('[data-mode]')) { if (mode && lay) { MD_LAYER.back(); return; } mode = !mode; if (mode) { seed(); if (window.MD_LAYER) { lay = true; MD_LAYER.open(() => { mode = false; lay = false; paint(); }); } } else if (location.hash === '#key') history.replaceState(history.state, '', location.pathname); paint(); scrollTo(0, 0); return; }
 const mk = e.target.closest('[data-mk]'); if (mk) { marks[mk.dataset.mk] = +mk.dataset.v; marked(); return; }
 if (e.target.closest('[data-again]')) { if (!confirm(T(UI.sure))) return; for (const o of [picked, marks]) for (const x in o) delete o[x]; try { localStorage.removeItem(SAVE); } catch (x) {} paint(); scrollTo(0, 0); return; }
 if (e.target.closest('[data-wa]')) { const s = autoScore(); open('https://wa.me/?text=' + encodeURIComponent(`${E.title}\n${T(UI.msg).replace('{n}', s.n).replace('{t}', s.t)}\n${location.origin + location.pathname}#vs=${s.n}`), '_blank', 'noopener'); return; }
 const b = e.target.closest('.ans-b');
 if (b) { const a = document.getElementById(b.getAttribute('aria-controls')); const open = a.hidden; a.hidden = !open; b.setAttribute('aria-expanded', open); b.textContent = T(open ? UI.hide : UI.show); }
});
document.addEventListener('change', e => { const s = e.target.closest('[data-sel]'); if (s && s.value !== '') { const id = s.dataset.sel; keepKeys(() => { picked[id] = s.value; save(); wrong(id); }); }
 const w = e.target.closest('[data-mw]'); if (w) { if (w.value === '') delete marks.w; else marks.w = +w.value; marked(); } });
// a wrong choice goes to the notebook of mistakes
function wrong(id){ const [pi, ii, j] = id.split('-').map(Number), it = E.parts[pi].items[ii], v = picked[id], x = {i:`e:${E.id}:${id}`, u:`exams/${E.id}/`, n:E.short};
 if (!window.MD_ERR) return; if (it.k === 'mc' && +v !== it.a) MD_ERR.add({...x, q:it.t, o:it.o, a:it.o[it.a]});
 if (it.k === 'tf' && v !== it.s[j][1]) MD_ERR.add({...x, q:`${E.text.title}: ${it.s[j][0]}`, o:['True', 'False'], a:it.s[j][1] === 'T' ? 'True' : 'False'});
 if (it.k === 'sel' && +v !== it.r[j][2]) MD_ERR.add({...x, q:`${it.t.replace(/^\d+[.)]\s*/, '')}<br>${it.r[j][0]}`, o:it.r[j][1], a:it.r[j][1][it.r[j][2]]}); }
// questions already answered on the site come with their mark
function seed(){ E.parts.forEach((p, pi) => p.items.forEach((it, ii) => { const id = `${pi}-${ii}`; if (marks[id] != null || it.k === 'open') return; if (it.k === 'mc') { if (picked[id] != null) marks[id] = +picked[id] === it.a ? 1 : 0; return; }
 const L = it.k === 'tf' ? it.s.map((s, j) => picked[`${id}-${j}`] === undefined ? null : picked[`${id}-${j}`] === s[1]) : it.r.map((r, j) => picked[`${id}-${j}`] === undefined ? null : +picked[`${id}-${j}`] === r[2]); if (L.includes(null)) return; const s = L.filter(Boolean).length / L.length; marks[id] = s === 1 ? 1 : s >= .5 ? .5 : 0; })); }
function marked(){ save(); const r = total20(); if (!r.left) { try { localStorage.setItem('md-mark-' + E.id, fmt(r.n)); } catch (e) {} } const y = scrollY; paint(); scrollTo(0, y); }
if (mode) seed();
// repaint without closing the answer keys the student has opened
function keepKeys(fn){ const open = [...document.querySelectorAll('.ans')].filter(a => !a.hidden).map(a => a.id), y = scrollY; fn(); paint(); open.forEach(i => { const a = document.getElementById(i); if (a) { a.hidden = false; const b = document.querySelector(`[aria-controls="${i}"]`); b.setAttribute('aria-expanded', true); b.textContent = T(UI.hide); } }); scrollTo(0, y); }
try { const th = localStorage.getItem('md-theme'); if (th) document.documentElement.dataset.theme = th; else if (matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.dataset.theme = 'dark'; } catch (e) {}
paint();
})();
