// Daily challenge · Mistake Hunt · free practice, for every level. No account, nothing sent: results stay in this browser.
// A challenge link carries only level, day number and the five right/wrong marks: #c=bac.12.11011
(() => {
const LV = {'1am':['1AM · أولى متوسط','1AM · 1re moyenne','1AM · 1st middle'],'2am':['2AM · ثانية متوسط','2AM · 2e moyenne','2AM · 2nd middle'],'3am':['3AM · ثالثة متوسط','3AM · 3e moyenne','3AM · 3rd middle'],'bem':['4AM · شهادة المتوسط','4AM · BEM','4AM · BEM'],'1as':['1AS · أولى ثانوي','1AS · 1re secondaire','1AS · 1st secondary'],'2as':['2AS · ثانية ثانوي','2AS · 2e secondaire','2AS · 2nd secondary'],'bac':['3AS · البكالوريا','3AS · Bac','3AS · Bac']};
const SHORT = {'1am':'1AM','2am':'2AM','3am':'3AM','bem':'4AM','1as':'1AS','2as':'2AS','bac':'Bac'};
const U = {
 title:['تحدّي اليوم','Défi du jour','Daily challenge'], lead:['5 أسئلة، نفسها لكل تلاميذ مستواك، وتتغيّر كل يوم.','5 questions, les mêmes pour tout ton niveau, nouvelles chaque jour.','5 questions, the same for everyone in your level, new every day.'],
 num:['التحدّي رقم {n}','Défi n° {n}','Challenge no. {n}'], tHunt:['صيد الخطأ','Chasse aux erreurs','Mistake hunt'], tFree:['تمرّن أكثر','Encore des exercices','More practice'],
 huntLead:['في كل نص 5 أخطاء يقع فيها التلاميذ كثيرًا. جدها وصحّحها قبل نهاية الوقت.','Chaque texte cache 5 erreurs fréquentes. Trouve-les et corrige-les à temps.','Each text hides 5 common mistakes. Find and correct them in time.'],
 freeLead:['10 أسئلة من مستواك في كل جولة. أخطاؤك السابقة تعود أولًا.','10 questions de ton niveau par série. Tes erreurs reviennent d’abord.','10 questions from your level each round. Your past mistakes come back first.'],
 level:['مستواي','Mon niveau','My level'], change:['غيّر المستوى','Changer de niveau','Change level'], pick:['اختر مستواك لتبدأ','Choisis ton niveau pour commencer','Choose your level to start'],
 vs:['صديقك تحدّاك وجمع {n}/5. هل تغلبه؟','Ton ami te défie avec {n}/5. Feras-tu mieux ?','Your friend scored {n}/5. Can you beat that?'],
 c:['اختر الكلمة الصحيحة','Choisis le bon mot','Choose the right word'], o:['رتّب الكلمات لتكوّن جملة','Remets les mots dans l’ordre','Put the words in order'], h:['في الجملة خطأ واحد. اضغط عليه.','Il y a une erreur dans la phrase. Touche-la.','There is one mistake in this sentence. Tap it.'], fix:['أحسنت، وجدته. ما التصحيح؟','Trouvé ! Quelle est la correction ?','You found it. What is the correction?'],
 check:['تحقّق','Vérifier','Check'], next:['التالي','Suivant','Next'], end:['شاهد نتيجتك','Voir ton résultat','See your result'], yes:['صحيح!','Correct !','Correct!'], no:['ليس بعد. الجواب:','Pas encore. La réponse :','Not yet. The answer:'], lesson:['راجع هذا الدرس','Revoir cette leçon','Review this lesson'],
 you:['أنت','Toi','You'], him:['صديقك','Ton ami','Your friend'], win:['غلبت صديقك! أرسل له النتيجة.','Tu as gagné ! Envoie-lui le résultat.','You won! Send them the result.'], lose:['صديقك تقدّم عليك هذه المرة. راجع أخطاءك وارجع غدًا.','Ton ami gagne cette fois. Revois tes erreurs et reviens demain.','Your friend wins this time. Review your mistakes and come back tomorrow.'], tie:['تعادل! الحسم غدًا.','Égalité ! La revanche demain.','It’s a tie! Settle it tomorrow.'],
 m5:['كاملة! 5 من 5.','Sans faute ! 5 sur 5.','Perfect! 5 out of 5.'], m3:['نتيجة جيدة. راجع ما فاتك في الأسفل.','Bon résultat. Revois ce que tu as manqué.','Good result. Review what you missed below.'], m0:['بداية فقط. اقرأ القواعد في الأسفل وارجع غدًا.','Ce n’est qu’un début. Lis les règles ci-dessous et reviens demain.','It’s only a start. Read the rules below and come back tomorrow.'],
 streak:['أيام متتالية: {n} 🔥','Jours de suite : {n} 🔥','Days in a row: {n} 🔥'], back:['التحدّي القادم بعد {h} سا و{m} د','Prochain défi dans {h} h {m} min','Next challenge in {h} h {m} min'],
 wa:['تحدَّ صديقك على واتساب','Défie un ami sur WhatsApp','Challenge a friend on WhatsApp'], copy:['انسخ الرابط','Copier le lien','Copy the link'], copied:['نُسخ ✓','Copié ✓','Copied ✓'], story:['صورة للستوري','Image pour la story','Story image'],
 msg:['جبت {n}/5 في الإنجليزية، تقدر تغلبني؟','J’ai eu {n}/5 en anglais, tu peux me battre ?','I got {n}/5 in English. Can you beat me?'], hmsg:['لقيت {n} من 5 أخطاء في «{t}». جرّب أنت:','J’ai corrigé {n} erreurs sur 5 dans « {t} ». À toi :','I fixed {n} of 5 mistakes in “{t}”. Your turn:'],
 missed:['ما فاتك','À revoir','What you missed'], today:['العب تحدّي اليوم','Jouer au défi du jour','Play today’s challenge'], more:['تمرّن على 10 أسئلة أخرى','10 autres questions','Practise 10 more questions'], again:['جولة جديدة','Nouvelle série','New round'], goHunt:['جرّب صيد الخطأ','Essayer la chasse aux erreurs','Try the mistake hunt'],
 start:['ابدأ الصيد','Commencer','Start the hunt'], notime:['العب دون وقت','Jouer sans chrono','Play without a timer'], found:['وجدت {n} من 5','{n} sur 5 trouvées','{n} of 5 found'], pen:['كل ضغطة خاطئة تنقص 5 ثوانٍ.','Chaque erreur de clic coûte 5 secondes.','Each wrong tap costs 5 seconds.'], stop:['أنهِ وأظهر الأخطاء','Terminer et voir les erreurs','Finish and show the mistakes'], corr:['صحّحت {n} من 5','{n} corrigées sur 5','{n} of 5 corrected'], other:['نص آخر','Un autre texte','Another text'], all5:['الأخطاء الخمسة','Les 5 erreurs','The 5 mistakes'],
 score:['نتيجتك {n} من {t}','Ton score : {n} sur {t}','Your score: {n} out of {t}'], tap:['اضغط على الكلمة الخاطئة، ثم اختر التصحيح.','Touche le mot faux, puis choisis la correction.','Tap the wrong word, then choose the correction.']
};
const get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
let T = a => a[0]; const t = (k, o) => T(U[k]).replace(/\{(\w)\}/g, (m, x) => o && x in o ? o[x] : m);

// ---- bank ----
const parseErr = s => { const m = s.match(/^(.*?)\{(.+?)>(.+?)\|(.+?)\}(.*)$/); return {pre:m[1], bad:m[2], good:m[3], alt:m[4], post:m[5]}; };
const BANK = {}, bank = lv => BANK[lv] || (BANK[lv] = (() => { const b = {c:[], o:[], h:[], p:[]}; let p = null;
 for (const l of MD_DAILY[lv].trim().split('\n')) { const f = l.split('|');
  if (f[0] === 'c') b.c.push({k:'c', r:f[1], s:f[2], a:f[3], opts:f.slice(3), id:l});
  else if (f[0] === 'o') b.o.push({k:'o', r:f[1], ok:f.slice(2).join('|').split('//'), id:l});
  else if (f[0] === 'P') b.p.push(p = {t:f[1], q:[]});
  else { const q = {k:'h', r:f[0], ...parseErr(l.slice(f[0].length + 1)), id:l}; p.q.push(q); b.h.push(q); } }
 return b; })());
const rng = seed => { let a = 2166136261; for (const ch of seed) a = Math.imul(a ^ ch.charCodeAt(0), 16777619); return () => { a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; };
const shuf = (l, r) => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
// Day changes at midnight in Algeria (UTC+1) for everybody.
const START = Date.UTC(2026,11,23) / 864e5, today = () => Math.max(1, Math.floor((Date.now() + 36e5) / 864e5) - START + 1);
// k questions a day, going through the whole list in a new random order each time before anything comes back.
const take = (l, k, day, seed) => { const out = [], n = l.length; for (let i = 0; i < k; i++) { let x = (day - 1) * k + i, q; do { q = shuf(l, rng(seed + Math.floor(x / n)))[x % n]; x++; } while (out.includes(q)); out.push(q); } return out; };
const setOf = (lv, day) => { const b = bank(lv), c = take(b.c, 3, day, lv + 'c'); return [c[0], take(b.h, 1, day, lv + 'h')[0], c[1], take(b.o, 1, day, lv + 'o')[0], c[2]]; };

// ---- state ----
let D; try { D = JSON.parse(get('md-daily')) || {}; } catch (e) { D = {}; } D.done = D.done || {}; D.bad = D.bad || [];
const save = () => { const k = Object.keys(D.done); if (k.length > 120) k.slice(0, k.length - 120).forEach(x => delete D.done[x]); D.bad = D.bad.slice(-40); set('md-daily', JSON.stringify(D)); };
const own = () => { const p = get('md-pick') || (get('md-level') === 'bem' ? 'bem' : get('md-stream6')); return p; };
const level = () => { const [l, p] = (D.lv || '').split('@'); if (l in LV && p === own()) return l; const o = own(); return !o ? '' : o in LV ? o : 'bac'; };
let lv = level(), tab = 'day', ch = null, day = today(), choosing = false, G = null, H = null, tick = 0;
function readHash(){ const h = location.hash.slice(1), m = h.match(/^c=(\w{3})\.(\d{1,5})\.([01]{5})$/), n = h.match(/^hunt(?:=(\w{3})\.(\d))?$/);
 ch = null; day = today(); tab = 'day'; G = H = null; clearInterval(tick);
 if (m && m[1] in LV && +m[2] >= 1 && +m[2] <= today()) { ch = {bits:m[3]}; lv = m[1]; day = +m[2]; }
 else if (n) { tab = 'hunt'; if (n[1] in LV) { lv = n[1]; if (bank(lv).p[+n[2]]) H = {i:+n[2]}; } }
 else if (h === 'free') tab = 'free'; }
const key = () => lv + '.' + day, bits = () => D.done[key()] || '';
const streak = () => D.last >= today() - 1 ? D.streak || 0 : 0;

// ---- one question (shared by the challenge and free practice) ----
const words = q => { const w = []; const push = (s, e) => s.trim().split(/\s+/).filter(Boolean).forEach(x => w.push([x, e])); push(q.pre); push(q.bad); const from = w.length - q.bad.split(' ').length; for (let i = from; i < w.length; i++) w[i][1] = 1; const m = q.post.match(/^([^\s]*)(.*)$/); w[w.length-1][0] += m[1]; push(m[2]); return w.map(x => [x[0], x[1] ? 1 : 0]); };
const fixed = q => `${esc(q.pre)}<del>${esc(q.bad)}</del> <ins>${esc(q.good)}</ins>${esc(q.post)}`;
const answer = q => q.k === 'c' ? esc(q.s).replace('___', `<ins>${esc(q.a)}</ins>`) : q.k === 'o' ? esc(q.ok[0]) : fixed(q);
const rule = q => q.r[0] === '@' ? `<a href="../lessons/${q.r.slice(1)}/">${t('lesson')}</a>` : T(MD_RULES[q.r]);
const plain = s => s.toLowerCase().replace(/[.?!,]/g,'').replace(/\s+/g,' ').trim();
const tokens = q => shuf(q.ok[0].replace(/[.?!]$/, '').split(' '), rng(q.id));
function ask(q, S){ // S: {v: choice, line: [], step, ok}
 const over = S.ok !== undefined; let x = `<p class="task">${t(q.k === 'h' && S.step ? 'fix' : q.k)}</p>`;
 if (q.k === 'c') x += `<p class="qs en" data-nosub>${esc(q.s).replace('___', '……')}</p><div class="dopts" data-nosub>${shuf(q.opts, rng(q.id)).map(o => `<button data-o="${esc(o)}" ${over ? 'disabled' : ''} class="${over ? o === q.a ? 'r' : o === S.v ? 'w' : '' : ''}">${esc(o)}</button>`).join('')}</div>`;
 if (q.k === 'o') { const W = tokens(q), end = q.ok[0].slice(-1); x += `<div class="line" data-nosub>${S.line.map((n, i) => `<button data-un="${i}" ${over ? 'disabled' : ''}>${esc(W[n])}</button>`).join('')}<b aria-hidden="true">${end}</b></div><div class="pool" data-nosub>${W.map((w, i) => S.line.includes(i) ? '' : `<button data-w="${i}">${esc(w)}</button>`).join('')}</div>${over ? '' : `<button class="big1" id="chk" ${S.line.length < W.length ? 'disabled' : ''}>${t('check')}</button>`}`; }
 if (q.k === 'h') x += `<p class="ws" data-nosub>${words(q).map(([w, e], i) => `<button data-h="${i}" data-e="${e}" ${over || S.step ? 'disabled' : ''} class="${S.step && e ? 'sel' : over && S.v === i ? 'miss' : ''}">${esc(w)}</button>`).join(' ')}</p>${S.step ? `<div class="dopts two" data-nosub>${shuf([q.good, q.alt], rng(q.id)).map(o => `<button data-o="${esc(o)}" ${over ? 'disabled' : ''} class="${over ? o === q.good ? 'r' : o === S.v ? 'w' : '' : ''}">${esc(o)}</button>`).join('')}</div>` : ''}`;
 if (over) x += `<div class="fbk ${S.ok ? 'y' : 'n'}" role="status"><b>${t(S.ok ? 'yes' : 'no')}</b>${S.ok && q.k === 'c' ? '' : `<p class="en ws" data-nosub style="margin:4px 0">${answer(q)}</p>`}<p>${rule(q)}</p></div><button class="big1" id="nx">${t(G.i + 1 < G.list.length ? 'next' : 'end')}</button>`;
 return `<section class="card">${x}</section>`;
}
const fresh = () => ({line:[]});
const toBook = q => window.MD_ERR && MD_ERR.add({i:'d:' + q.id, u:'daily/', n:U.title, q:q.k === 'c' ? esc(q.s).replace('___','……') : q.k === 'h' ? esc(q.pre + q.bad + q.post) : tokens(q).map(esc).join(' / '), t:q.k, a:q.k === 'c' ? esc(q.a) : q.k === 'h' ? esc(q.pre + q.good + q.post) : esc(q.ok[0]), ...(q.k === 'c' ? {o:q.opts.map(esc)} : {})});
function settle(ok){ const q = G.list[G.i]; G.S.ok = ok; G.res.push(ok ? 1 : 0); D.bad = D.bad.filter(x => x !== q.id); if (!ok) { D.bad.push(q.id); toBook(q); }
 if (G.daily) { D.done[key()] = G.res.join(''); if (G.res.length === 5 && day === today() && D.last !== day) { D.streak = D.last === day - 1 ? (D.streak || 0) + 1 : 1; D.last = day; } }
 save(); draw(); const n = document.getElementById('nx'); n && n.focus({preventScroll:true}); n && n.scrollIntoView({block:'nearest'}); }

// ---- views ----
const squares = (b, now) => `<div class="sq" role="img" aria-label="${[...b].filter(x => x === '1').length}/5">${[0,1,2,3,4].map(i => `<i class="${i < b.length ? b[i] === '1' ? 'y' : 'n' : i === now ? 'now' : ''}">${i < b.length ? b[i] === '1' ? '✓' : '✗' : i + 1}</i>`).join('')}</div>`;
const sum = b => [...b].filter(x => x === '1').length;
const levels = () => lv && !choosing ? `<div class="lvb"><span>${t("level")}: <bdi data-nosub>${T(LV[lv])}</bdi></span>${ch ? '' : `<button data-ch>${t('change')}</button>`}</div>` : `<div class="lvb"><span>${t('pick')}</span>${[[['المتوسط','Moyen','Middle school'],['1am','2am','3am','bem']],[['الثانوي','Secondaire','Secondary school'],['1as','2as','bac']]].map(([h,l]) => `<div class="lvr"><b>${T(h)}</b>${l.map(k => `<button data-lv="${k}" aria-pressed="${k === lv}"><bdi>${k === 'bac' ? '3AS<small>Bac</small>' : k === 'bem' ? '4AM<small>BEM</small>' : SHORT[k]}</bdi></button>`).join('')}</div>`).join('')}</div>`;
const wrongs = (l, head) => l.length ? `<section class="card"><h2>${t(head || 'missed')}</h2><ul class="wrongs">${l.map(q => `<li><p class="en ws" data-nosub>${answer(q)}</p><p class="mute">${rule(q)}</p></li>`).join('')}</ul></section>` : '';
const share = () => `<button class="big1" data-wa>${t('wa')}</button><div class="share"><button class="ub" data-cp>${t('copy')}</button><button class="ub" data-st>${t('story')}</button></div>`;
const link = () => location.origin + location.pathname + '#c=' + key() + '.' + bits();
const message = () => { const b = bits(), s = streak(); return `${[...b].map(x => x === '1' ? '✓' : '✗').join(' ')} · ${sum(b)}/5\n${t('title')} ${day} · ${SHORT[lv]}\n${t('msg', {n:sum(b)})}${s > 1 ? '\n' + t('streak', {n:s}).replace(' 🔥', '') : ''}\n${link()}`; };
function dayView(){
 const b = bits(), done = b.length === 5;
 const head = `<section class="dh"><h1>${t('title')}</h1><p>${t('lead')}</p>${ch ? `<p class="vs">${t('vs', {n:sum(ch.bits)})}</p>` : ''}${lv ? squares(b, G && G.S.ok === undefined ? b.length : -1) : ''}</section>`;
 if (!lv) return head + levels();
 if (!done || (G && G.daily && G.i < 5)) { if (!G || !G.daily) G = {daily:1, list:setOf(lv, day), i:b.length, res:[...b].map(Number), S:fresh()}; return head + levels() + ask(G.list[G.i], G.S); }
 const n = sum(b), f = ch && sum(ch.bits), ms = 864e5 - (Date.now() + 36e5) % 864e5;
 return head + levels() + `<section class="card res"><p class="sc">${n}/5</p>${ch ? `<div class="rowv"><b>${t('you')}</b>${squares(b)}</div><div class="rowv"><b>${t('him')}</b>${squares(ch.bits)}</div><p class="big">${t(n > f ? 'win' : n < f ? 'lose' : 'tie')}</p>` : `<p class="big">${t(n === 5 ? 'm5' : n > 2 ? 'm3' : 'm0')}</p>`}
 ${streak() ? `<p class="mute">${t('streak', {n:streak()})}</p>` : ''}<div>${share()}</div>
 ${day === today() ? `<p class="mute">${t('back', {h:Math.floor(ms / 36e5), m:Math.floor(ms % 36e5 / 6e4)})}</p>` : ''}
 <div class="share">${ch && (D.done[lv + '.' + today()] || '').length < 5 ? `<a class="ub" href="#">${t('today')}</a>` : ''}<a class="ub" href="#free">${t('more')}</a><a class="ub" href="#hunt">${t('goHunt')}</a></div></section>` + wrongs(setOf(lv, day).filter((q, i) => b[i] === '0'));
}
function freeView(){
 const head = `<section class="uhead"><h1>${t('tFree')}</h1><p class="tip">${t('freeLead')}</p></section>` + levels(); if (!lv) return head;
 if (!G || G.daily) { const b = bank(lv), all = [...b.c, ...b.o, ...b.h], r = Math.random, bad = shuf(all.filter(q => D.bad.includes(q.id)), r).slice(0, 4); G = {list:shuf([...bad, ...shuf(all.filter(q => !D.bad.includes(q.id)), r).slice(0, 10 - bad.length)], r), i:0, res:[], S:fresh()}; }
 if (G.i < G.list.length) return head + `<p class="mute" style="margin:0 4px 8px" dir="ltr">${G.i + 1} / ${G.list.length}</p>` + ask(G.list[G.i], G.S);
 return head + `<section class="card res"><p class="big">${t('score', {n:G.res.filter(Boolean).length, t:G.list.length})}</p><button class="big1" data-again>${t('again')}</button></section>` + wrongs(G.list.filter((q, i) => !G.res[i]));
}
const secs = 120, clock = () => { const s = Math.max(0, Math.ceil((H.end - Date.now()) / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function huntView(){
 const head = `<section class="uhead"><h1>${t('tHunt')}</h1><p class="tip">${t('huntLead')}</p></section>` + levels(); if (!lv) return head;
 const P = bank(lv).p; if (!H) H = {i:0}; const p = P[H.i];
 if (!H.on) return head + `<section class="card"><ul class="hl dopts" data-nosub>${P.map((x, i) => `<li><button data-p="${i}" aria-pressed="${i === H.i}" class="${i === H.i ? 'r' : ''}" style="${i === H.i ? 'border-color:var(--acc);background:var(--accl);color:var(--acc)!important' : ''}">${esc(x.t)}</button></li>`).join('')}</ul><p style="margin:14px 0 0">${t('tap')} ${t('pen')}</p><label class="chk"><input type="checkbox" id="nt" ${H.free ? 'checked' : ''}> ${t('notime')}</label><button class="big1" id="go">${t('start')}</button></section>`;
 const n = H.got.filter(x => x !== undefined).length, txt = p.q.map((q, k) => H.got[k] !== undefined || H.over ? fixed(q) : words(q).map(([w, e], i) => `<button data-hp="${k}.${i}" data-e="${e}" class="${H.miss.has(k + '.' + i) ? 'miss' : ''} ${H.fix === k && e ? 'sel' : ''}">${esc(w)}</button>`).join(' ')).join(' ');
 const right = H.got.filter(Boolean).length;
 return head + `<section class="card"><div class="row"><h2 data-nosub><bdi class="en">${esc(p.t)}</bdi></h2>${H.over || H.free ? '' : `<span class="clock" id="clk" role="timer">${clock()}</span>`}</div><p class="ws" data-nosub>${txt}</p>
 ${H.over ? `<p class="big" role="status">${t('corr', {n:right})}</p><button class="big1" data-hs>${t('wa')}</button><div class="share"><button class="ub" data-ho>${t('other')}</button></div>` : `${H.fix !== null ? `<p class="task">${t('fix')}</p><div class="dopts two" data-nosub>${shuf([p.q[H.fix].good, p.q[H.fix].alt], rng(p.q[H.fix].id)).map(o => `<button data-hf="${esc(o)}">${esc(o)}</button>`).join('')}</div>` : ''}<p class="mute" role="status">${t('found', {n})}</p><button class="ub" data-hx>${t('stop')}</button>`}</section>` + (H.over ? wrongs(p.q, 'all5') : '');
}
const endHunt = () => { clearInterval(tick); H.over = 1; H.fix = null; bank(lv).p[H.i].q.forEach((q, k) => { D.bad = D.bad.filter(x => x !== q.id); if (!H.got[k]) { D.bad.push(q.id); toBook(q); } }); save(); draw(); };

readHash();
const S0 = MD_SHELL(U.title, tt => { T = tt; return `<div class="tabs" role="tablist">${[['day','title',ch ? location.hash : '#'],['hunt','tHunt','#hunt'],['free','tFree','#free']].map(([k, n, h]) => `<button role="tab" aria-selected="${k === tab}" data-tab="${h}">${t(n)}</button>`).join('')}</div><div id="dq">${view()}</div>`; });
function view(){ return tab === 'hunt' ? huntView() : tab === 'free' ? freeView() : dayView(); }
function draw(){ const d = document.getElementById('dq'); if (d) d.innerHTML = view(); }
const flash = (b, s) => { const o = b.textContent; b.textContent = s; setTimeout(() => { b.textContent = o; }, 1800); };
// wa.me turns coloured emoji (🟪 ⬜ 🔥 ✅) into question marks: only plain signs such as ✓ ✗ · in these messages
const wa = s => open('https://wa.me/?text=' + encodeURIComponent(s), '_blank', 'noopener');
document.getElementById('app').addEventListener('click', e => {
 const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, q = G && G.list[G.i];
 if ('tab' in d) { if (d.tab === '#') { history.replaceState(null, '', location.pathname); lv = level(); readHash(); S0.paint(); } else if (location.hash !== d.tab) location.hash = d.tab; return; }
 if ('ch' in d) { choosing = true; draw(); return; }
 if (d.lv) { lv = d.lv; D.lv = lv + '@' + own(); choosing = false; G = H = null; clearInterval(tick); save(); draw(); return; }
 if (b.id === 'nx') { G.i++; G.S = fresh(); if (G.daily && G.i >= 5) G = null; draw(); scrollTo({top:0}); return; }
 if ('again' in d) { G = null; draw(); scrollTo({top:0}); return; }
 // answers
 if (d.o !== undefined) { G.S.v = d.o; settle(d.o === (q.k === 'c' ? q.a : q.good)); return; }
 if (d.w) { G.S.line.push(+d.w); draw(); return; }
 if (d.un) { G.S.line.splice(+d.un, 1); draw(); return; }
 if (b.id === 'chk') { const W = tokens(q), s = plain(G.S.line.map(i => W[i]).join(' ')); settle(q.ok.some(o => plain(o) === s)); return; }
 if (d.h) { G.S.v = +d.h; if (d.e === '1') { G.S.step = 1; draw(); } else settle(false); return; }
 // hunt
 if (d.p) { H.i = +d.p; draw(); return; }
 if (b.id === 'go') { H = {i:H.i, free:document.getElementById('nt').checked, on:1, got:Array(5), miss:new Set(), fix:null, end:Date.now() + secs * 1000}; clearInterval(tick);
  if (!H.free) tick = setInterval(() => { const c = document.getElementById('clk'); if (!H || H.over) return clearInterval(tick); if (Date.now() >= H.end) return endHunt(); if (c) { c.textContent = clock(); c.classList.toggle('low', H.end - Date.now() < 20000); } }, 250);
  draw(); return; }
 if (d.hp) { const k = +d.hp.split('.')[0]; if (d.e === '1') H.fix = k; else { H.miss.add(d.hp); H.end -= 5000; } draw(); return; }
 if (d.hf !== undefined) { H.got[H.fix] = d.hf === bank(lv).p[H.i].q[H.fix].good; H.fix = null; if (H.got.filter(x => x !== undefined).length === 5) endHunt(); else draw(); return; }
 if ('hx' in d) return endHunt();
 if ('ho' in d) { H = {i:(H.i + 1) % bank(lv).p.length, free:H.free}; draw(); scrollTo({top:0}); return; }
 if ('hs' in d) return wa(`${H.got.length ? [...Array(5)].map((_, i) => H.got[i] ? '✓' : '✗').join(' ') : ''}\n${t('hmsg', {n:H.got.filter(Boolean).length, t:bank(lv).p[H.i].t})}\n${location.origin + location.pathname}#hunt=${lv}.${H.i}`);
 // share
 if ('wa' in d) return wa(message());
 if ('cp' in d) { navigator.clipboard.writeText(message()).then(() => flash(b, t('copied')), () => prompt('', link())); return; }
 if ('st' in d) story();
});
addEventListener('hashchange', () => { if (!location.hash.startsWith('#c=')) lv = level(); readHash(); S0.paint(); scrollTo({top:0}); });

// Story picture (1080 × 1920), made in the browser.
async function story(){
 try { await document.fonts.load("700 80px Cairo", 'تحدّي'); await document.fonts.load("400 90px 'Great Vibes'"); await document.fonts.load("700 80px Fredoka"); } catch (e) {}
 const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), b = bits(), n = sum(b), F = document.documentElement.lang === 'ar' ? 'Cairo' : 'Fredoka';
 x.fillStyle = '#231938'; x.fillRect(0, 0, 1080, 1920); x.fillStyle = '#5b2bb0'; x.fillRect(0, 1500, 1080, 420);
 const im = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = '../assets/badge.png'; });
 if (im) { x.save(); x.beginPath(); x.arc(540, 330, 130, 0, 7); x.clip(); x.drawImage(im, 410, 200, 260, 260); x.restore(); }
 const w = (s, y, f, col) => { x.font = f; x.fillStyle = col; x.fillText(s, 540, y, 980); }; x.textAlign = 'center'; x.direction = document.documentElement.dir;
 w('Mrs Mina Demmou', 560, "400 84px 'Great Vibes'", '#f3eefc'); w(`${t('title')} · ${SHORT[lv]}`, 720, `700 68px ${F}, Cairo`, '#f3eefc');
 [...b].forEach((v, i) => { const px = 540 - 470 + i * 192; x.fillStyle = v === '1' ? '#8f5cf0' : '#f3eefc'; x.beginPath(); x.roundRect(px, 830, 172, 172, 34); x.fill(); });
 x.direction = 'ltr'; w(`${n}/5`, 1290, '700 230px Fredoka', '#fff'); x.direction = document.documentElement.dir;
 if (streak() > 1) w(t('streak', {n:streak()}), 1410, `700 56px ${F}, Cairo`, '#b4aacb');
 w(t('msg', {n}), 1640, `700 54px ${F}, Cairo`, '#fff'); x.direction = 'ltr'; w('minademmou.github.io/daily', 1770, '600 50px Fredoka', '#f3eefc');
 const blob = await new Promise(r => c.toBlob(r, 'image/png')), file = new File([blob], 'daily-challenge.png', {type:'image/png'});
 if (navigator.canShare && navigator.canShare({files:[file]})) { try { await navigator.share({files:[file]}); return; } catch (e) { if (e.name === 'AbortError') return; } }
 const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
window.MD_DAILY_API = {bank, setOf, words, tokens, plain, today, LV}; // used by the checks
})();
