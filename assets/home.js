// Home page. Views: #home · #lessons · #exams · #books. (#bac → units/, #bem → units/bem/)
// One choice only ("I am in…"), always visible, saved in md-pick; it filters units, exercises, exams, books and lessons.
(() => {
const I = {ar:0, fr:1, en:2};
const get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const $ = id => document.getElementById(id);
let lang = get('md-lang') in I ? get('md-lang') : 'ar';
const T = a => Array.isArray(a) ? a[I[lang]] : a;
const UI = {
 h1:['كل ما تحتاجه للنجاح في الإنجليزية','Tout pour réussir en anglais','Everything you need to pass English'],
 find:['ابحث عن درس أو تمرين أو اختبار','Cherche une leçon, un exercice, un examen','Search a lesson, an exercise or an exam'],
 cont:['أكمل من حيث توقفت: {u}','Reprendre : {u}','Carry on: {u}'],
 who:['أنا في…','Je suis en…','I am in…'], midG:['المتوسط','Moyen','Middle school'], secG:['الثانوي','Secondaire','Secondary school'], bacG:['3AS · البكالوريا، اختر شعبتك','3AS · Bac, choisis ta filière','3AS · Bac, choose your stream'],
 units:['وحداتك','Tes unités','Your units'], seqs:['مقاطعك','Tes séquences','Your sequences'], unit:['الوحدة {n}','Unité {n}','Unit {n}'], seq:['المقطع {n}','Séquence {n}','Sequence {n}'],
 mark:['أفضل علامة لك: {n}/20','Ta meilleure note : {n}/20','Your best mark: {n}/20'], nomark:['لم تختبر نفسك بعد','Pas encore de note','Not tested yet'],
 sug:['اقتراحات بكالوريا 2027','Suggestions Bac 2027','Bac 2027 suggestions'], sugP:['ماذا جاء في 2025 و2026، وعلى ماذا تتدرّب الآن.','Ce qui est tombé en 2025 et 2026, et sur quoi t’entraîner.','What came in 2025 and 2026, and what to train on now.'], sugB:['شاهد الاقتراحات','Voir les suggestions','See the suggestions'],
 quick:['تمرين سريع','Exercice rapide','Quick exercise'], show:['أظهر الحل','Voir la réponse','Show answer'], hide:['أخفِ الحل','Cacher','Hide answer'], other:['تمرين آخر','Un autre exercice','Another exercise'],
 exams:['اختبارات وحلول','Examens corrigés','Exams with keys'], online:['حلّه على الموقع','À faire en ligne','Do it online'], pdfEx:['اختبارات وحلول للتحميل','Examens et corrigés à télécharger','Exams and keys to download'], got:['علامتك {n}','Ta note {n}','Your mark {n}'],
 off:['مواضيع رسمية مع الحل','Sujets officiels corrigés','Official papers with keys'], offAll:['كل السنوات منذ 2008','Toutes les années depuis 2008','Every year since 2008'],
 books:['رفّ كتبي','Mes livres','My bookshelf'], booksP:['اضغط على الكتاب لتفتحه أو تحمّله.','Touche un livre pour l’ouvrir ou le télécharger.','Tap a book to open or download it.'], all:['عرض الكل','Tout voir','See all'],
 lessons:['دروس القواعد','Leçons de grammaire','Grammar lessons'], gt:['الأزمنة وأشكال الفعل','Temps et formes verbales','Tenses and verb forms'], gc:['أدوات الربط والتعبير','Connecteurs et expression','Connectors and expression'], done:['أنهيته ✓','Terminé ✓','Done ✓'],
 day:['تحدّي اليوم','Défi du jour','Daily challenge'], mine:['مستواي','Mon niveau','My level'], change:['غيّر','Changer','Change'], bigL:['القاعدة مع تمارين','La règle et des exercices','The rule and exercises'], bigE:['مواضيع كاملة مع التصحيح','Sujets complets corrigés','Full papers with keys'], bigD:['5 أسئلة في دقيقتين','5 questions en 2 minutes','5 questions in 2 minutes'], bigB:['ملفات للتحميل','Fichiers à télécharger','Files to download'], bigH:['اكتشف الكلمة الخاطئة','Trouve le mot faux','Find the wrong word'],
 dayP:['5 أسئلة في دقيقتين، نفسها لكل تلاميذ مستواك. العب ثم تحدَّ صديقك.','5 questions en deux minutes, les mêmes pour tout ton niveau. Joue, puis défie un ami.','5 questions in two minutes, the same for your whole level. Play, then challenge a friend.'], dayB:['العب الآن','Jouer','Play now'], hunt:['صيد الخطأ','Chasse aux erreurs','Mistake hunt'],
 more:['أدوات تساعدك','Outils utiles','Helpful tools'], plan:['خطة المراجعة','Plan de révision','Revision plan'], planP:['وحداتك أسبوعًا بأسبوع','Tes unités semaine par semaine','Your units week by week'], game:['لعبة الساحة','Le jeu de l’arène','Arena game'], gameP:['تدرّب وأنت تلعب','Entraîne-toi en jouant','Practise while you play'], calc:['احسب معدلك','Calcule ta moyenne','Work out your average'], calcP:['البكالوريا وBEM','Bac et BEM','Bac and BEM'], par:['للأولياء','Pour les parents','For parents'], parP:['كيف تتابعون ابنكم','Suivre votre enfant','Follow your child'],
 teach:['أستاذة اللغة الإنجليزية. كل ما في الموقع مجاني لتلاميذي.','Professeure d’anglais. Tout le site est gratuit pour mes élèves.','English teacher. Everything here is free for my students.'], insta:['تابعني على إنستغرام','Suis-moi sur Instagram','Follow me on Instagram'], cred:['مصادر الصور','Crédits photos','Photo credits'],
 cdBac:['باقي على البكالوريا','Avant le Bac','Until the Bac'], cdBem:['باقي على شهادة التعليم المتوسط','Avant le BEM','Until the BEM'], approx:['تاريخ تقريبي حتى تعلن الوزارة','Date approximative','Approximate date'], over:['بالتوفيق في الامتحان!','Bonne chance !','Good luck!'],
 home:['الرئيسية','Accueil','Home'], tUnits:['الوحدات','Unités','Units'], tEx:['اختبارات','Examens','Exams'], tBooks:['كتب','Livres','Books'], tLes:['دروس','Leçons','Lessons'],
 none:['لا توجد نتيجة. جرّب كلمة أخرى.','Aucun résultat. Essaie un autre mot.','Nothing found. Try another word.'], back:['رجوع','Retour','Back'], pickF:['اختر شعبتك أو مستواك في الأعلى لتظهر لك دروسك وتمارينك.','Choisis ta filière ou ton niveau pour voir tes cours.','Choose your stream or level above to see your lessons.']
};
const BAC = [['se','sci',['علوم تجريبية','Sciences expérimentales','Experimental sciences']],['m','sci',['رياضيات','Mathématiques','Mathematics']],['tm','sci',['تقني رياضي','Technique mathématique','Technical maths']],['ge','sci',['تسيير واقتصاد','Gestion et économie','Management & economics']],['lp','lit',['آداب وفلسفة','Lettres et philosophie','Letters & philosophy']],['fl','lit',['لغات أجنبية','Langues étrangères','Foreign languages']]];
const MID = [['1am','1AM'],['2am','2AM'],['3am','3AM'],['bem','4AM']], SEC = [['1as','1AS'],['2as','2AS']]; // 4AM = BEM
const FAM = ['We Are a Family',['المشاعر والعواطف','Sentiments et émotions','Feelings and emotions'],'family.svg'], ETH = ['Ethics in Business',['أخلاقيات العمل','Éthique dans les affaires','Business ethics'],'ethics.webp'];
const UN = {
 sci:[['sci-ethics',...ETH],['sci-safety','Safety First',['الإشهار والمستهلك','Publicité et consommateurs','Adverts and consumers'],'safety.webp'],['sci-astronomy','Astronomy',['علم الفلك','Astronomie','Space and planets'],'astronomy.webp'],['sci-family',...FAM]],
 lit:[['lit-ancient','Ancient Civilizations',['الحضارات القديمة','Civilisations anciennes','Exploring the past'],'ancient.webp'],['lit-ethics',...ETH],['lit-education','Education in the World',['التعليم في العالم','L’éducation dans le monde','Schools around the world'],'education.webp'],['lit-family',...FAM]],
 bem:[['bem-1','Landmarks & Figures',['المعالم والشخصيات','Monuments et personnages','Landmarks and famous people'],'bem-1.webp'],['bem-2','Personality & Experiences',['شخصيتي وتجاربي','Personnalité et expériences','My life experiences'],'bem-2.webp'],['bem-3','Community & Citizenship',['مجتمعي والمواطنة','Communauté et citoyenneté','Being a good citizen'],'bem-3.webp']]
};
// ---- the one choice ----
let choosing = false, pick = get('md-pick'); if (!pick) pick = get('md-level') === 'bem' ? 'bem' : get('md-stream6');
const isBac = () => BAC.some(b => b[0] === pick);
const grp = () => isBac() ? BAC.find(b => b[0] === pick)[1] : pick === 'bem' ? 'bem' : '';
const lvl = () => !pick || isBac() ? 'bac' : pick;
function choose(k){ pick = k; choosing = false; set('md-pick', k); if (isBac()) { set('md-stream6', k); set('md-stream', grp()); set('md-level', 'bac'); } else set('md-level', k); quick = null; paint(); dispatchEvent(new Event('md-pick')); }
const myUnits = () => UN[grp()] || [];
const myExams = () => MD_BOOKS.exams(lvl(), isBac() ? grp() : '');
const myBooks = () => MD_BOOKS.forLevel(lvl(), isBac() ? grp() : '');
const examMark = id => +get('md-exam-' + id) || 0;
const svg = p => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const SR = 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3';

// ---- pieces ----
const myName = () => { const b = BAC.find(x => x[0] === pick); return b ? '3AS · ' + T(b[2]) : pick === 'bem' ? '<bdi>4AM\u00a0(BEM)</bdi>' : pick.toUpperCase(); };
const chooser = () => pick && !choosing ? `<section class="mine"><p>${T(UI.mine)}: <b>${myName()}</b></p><button data-choose>${T(UI.change)}</button></section>` : `<section class="sec"><h2>${T(UI.who)}</h2><div class="who">${[[UI.midG, [['lv', MID]]],[UI.secG, [['lv', SEC],['', BAC.map(b => [b[0], b[2]]), UI.bacG]]]].map(([h,g]) => `<section><h3>${T(h)}</h3>${g.map(([c,l,p]) => `${p ? `<p>${T(p)}</p>` : ''}<div class="${c}" role="group" aria-label="${T(p || h)}">${l.map(([k,n]) => `<button data-pick="${k}" aria-pressed="${k===pick}">${T(n)}${k === 'bem' ? '<small>BEM</small>' : ''}</button>`).join('')}</div>`).join('')}</section>`).join('')}</div></section>`;
const unitsSec = () => { const l = myUnits(); if (!l.length) return pick ? '' : `<p class="mute" style="margin:0 0 32px">${T(UI.pickF)}</p>`; const b = pick === 'bem';
 return `<section class="sec"><h2>${T(b ? UI.seqs : UI.units)}</h2><div class="un${b ? ' three' : ''}">${l.map((u,i) => { const m = +get('md-quiz-' + u[0]) || 0; return `<a href="units/${u[0]}/"><img src="assets/units/${u[3]}" width="640" height="400" alt="" ${i > 1 ? 'loading="lazy"' : ''}><div><small>${T(b ? UI.seq : UI.unit).replace('{n}', i+1)}</small><b dir="ltr">${u[1]}</b>${u[1] === T(u[2]) ? '' : `<span>${T(u[2])}</span>`}<em class="${m >= 10 ? 'ok' : ''}">${m ? T(UI.mark).replace('{n}', m) : T(UI.nomark)}</em></div></a>`; }).join('')}</div></section>`; };
const band = () => lvl() === 'bac' ? `<section class="band"><div><h2>${T(UI.sug)}</h2><p>${T(UI.sugP)}</p></div><a class="go" href="suggestions/${pick === 'fl' ? '#fl' : pick === 'lp' ? '#lph' : ''}">${T(UI.sugB)}</a></section>` : '';
const big = () => `<div class="big">${[['#lessons','M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',UI.lessons,UI.bigL],['#exams','M9 3h6v3H9zM6 5h12v16H6zM9 11h6M9 15h4',UI.exams,UI.bigE],['daily/','M13 2L4 14h7l-1 8 9-12h-7z',UI.day,UI.bigD],
 myBooks().length ? ['#books','M4 4h4v16H4zM10 4h4v16h-4zM16.5 5l3.4-.8L23 19l-3.4.8z',UI.tBooks,UI.bigB] : ['daily/#hunt','M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3',UI.hunt,UI.bigH]].map(([h,p,a,b]) => `<a href="${h}"${h === 'daily/' ? ' class="hot"' : ''}>${svg(p)}<b>${T(a)}</b><span>${T(b)}</span></a>`).join("")}</div>`;
const tag = t => ` <span class="lvt">${t || MD_BOOKS.level(lvl(), lang)}</span>`; // every list says whose it is
const examRow = e => { const m = examMark(e.id); return `<li><a href="exams/${e.id}/"><b>${T(e.name)}</b><span class="meta"><span class="lvt">${MD_BOOKS.who(e, lang)}</span>${m ? `<span class="ok">${T(UI.got).replace('{n}', m + (e.max ? '/' + e.max : ''))}</span>` : ''}</span><span class="go">${T(UI.online)}</span></a></li>`; };
const examsSec = full => { const l = myExams(), b = myBooks().filter(x => x.k === 'exam' || x.k === 'key'); if (!l.length && !b.length) return '';
 return `<section class="sec">${full ? '' : `<div class="sec-h"><h2>${T(UI.exams)}${tag()}</h2><a href="#exams">${T(UI.all)}</a></div>`}${l.length ? `<ul class="rows">${(full ? l : l.slice(0,3)).map(examRow).join('')}</ul>` : ''}${full && b.length ? `<h2 style="margin:36px 0 12px">${T(UI.pdfEx)}</h2>${MD_BOOKS.shelf(b, lang, '', true)}` : ''}</section>`; };
const officialSec = full => { const g = MD_OFFICIAL.group(pick); return g ? `<section class="sec"><div class="sec-h"><h2>${T(UI.off)}${tag((g === 'bem' ? '' : MD_BOOKS.level('bac', lang) + ' · ') + T(MD_OFFICIAL.NAME[g]))}</h2><a href="official/#${g}">${T(UI.offAll)}</a></div>${MD_OFFICIAL.rows(MD_OFFICIAL.list(g).slice(0, full ? 6 : 2), lang, '')}</section>` : ''; };
const booksSec = () => !myBooks().length ? '' : `<section class="sec"><div class="sec-h"><h2>${T(UI.books)}${tag()}</h2><a href="#books">${T(UI.all)}</a></div>${MD_BOOKS.shelf(myBooks(), lang, '')}</section>`;
const myLessons = () => window.LESSONS.filter(x => (x.lv || 'bac') === lvl() && (!isBac() || x.st === 'all' || x.st === grp()));
const lessonRow = x => `<li><a href="lessons/${x.id}/"><span dir="ltr">${x.t}</span>${JSON.parse(get('md-done') || '[]').includes(x.id) ? `<i>${T(UI.done)}</i>` : ''}</a></li>`;
const lessonList = () => { const L = myLessons();
 return ['t','c'].map(k => `<h3 class="less-h">${T(k === 't' ? UI.gt : UI.gc)}</h3><ul class="less">${L.filter(x => x.g === k).map(lessonRow).join('')}</ul>`).join(''); };
const lessonsSec = () => `<section class="sec"><div class="sec-h"><h2>${T(UI.lessons)}${tag()}</h2><a href="#lessons">${T(UI.all)} (${myLessons().length})</a></div><ul class="less">${myLessons().slice(0,4).map(lessonRow).join('')}</ul></section>`;
const other = () => lvl() !== 'bac' && lvl() !== 'bem'; // 1AM · 2AM · 3AM · 1AS · 2AS have no units: their lessons come first
const teacher = () => `<footer class="teach"><img src="assets/badge.png" width="68" height="68" alt=""><div><b>Mrs Mina Demmou</b><p>${T(UI.teach)}</p></div><a class="go" href="https://www.instagram.com/mrs_mina.eng/" target="_blank" rel="noopener">${T(UI.insta)}</a></footer>
 <details class="cred"><summary>${T(UI.cred)}</summary><ul>${Object.entries(window.MD_CREDITS || {}).map(([k,c]) => `<li dir="ltr">${k}: <a href="${c.page}" target="_blank" rel="noopener">${c.by}</a>, ${c.lic}</li>`).join('')}</ul></details>`;

// ---- countdown: months · days · hours ----
const EXAMS = {bac:{date:'2027-06-06', approx:true}, bem:{date:'2027-05-18', approx:true}}; // set approx:false when the ministry announces the dates (also in plan/)
const ARU = {mo:['شهر','شهران','أشهر','شهرًا'], dy:['يوم','يومان','أيام','يومًا'], hr:['ساعة','ساعتان','ساعات','ساعة']}, OT = {mo:['','mois','months'], dy:['','jours','days'], hr:['','heures','hours']};
const word = (k,n) => lang === 'ar' ? ARU[k][n === 1 ? 0 : n === 2 ? 1 : n <= 10 ? 2 : 3] : OT[k][I[lang]];
function countdown(){ const box = $('cd'); if (!box) return; const lv = pick === 'bem' ? 'bem' : 'bac', ex = EXAMS[lv], end = new Date(ex.date + 'T08:00:00'), now = new Date();
 if (end <= now) { box.innerHTML = `<p class="cd-title">${T(UI.over)}</p>`; return; }
 let mo = (end.getFullYear()-now.getFullYear())*12 + end.getMonth()-now.getMonth(); const add = k => { const d = new Date(now); d.setMonth(d.getMonth()+k); return d; }; if (add(mo) > end) mo--;
 const rest = end - add(mo), v = {mo, dy:Math.floor(rest/864e5), hr:Math.floor(rest%864e5/36e5)};
 box.innerHTML = `<p class="cd-title">${T(lv === 'bem' ? UI.cdBem : UI.cdBac)}</p><div class="cd-row">${['mo','dy','hr'].map(k => `<div class="cd-t"><b>${v[k]}</b><span>${word(k, v[k])}</span></div>`).join('')}</div>${ex.approx ? `<p class="cd-note">${T(UI.approx)}</p>` : ''}`; }
setInterval(countdown, 60000);

// ---- one quick exercise, a new one every day ----
let PR = null, quick = null, turn = 0;
async function drawQuick(){ const box = $('quick'); if (!box) return;
 if (!PR) { try { PR = await (await fetch('assets/practice.json')).json(); } catch (e) { box.closest('.sec').remove(); return; } }
 const ids = myUnits().map(u => u[0]), pool = PR.filter(x => x.u.some(u => ids.includes(u))); if (!pool.length || !$('quick')) return;
 const day = Math.floor(Date.now()/864e5), step = 7; const at = i => pool[(day + turn + i) * step % pool.length];
 quick = [at(0)];
 $('quick').innerHTML = quick.map((x,i) => `<li><p class="task en">${x.t}</p><p class="q en">${x.q}</p><button class="ub" data-ans="${i}" aria-expanded="false" aria-controls="qa${i}">${T(UI.show)}</button><p class="ans en" id="qa${i}" hidden>${x.a}</p></li>`).join(''); }
const quickSec = () => myUnits().length ? `<section class="sec"><h2>${T(UI.quick)}${tag()}</h2><ul class="quick" id="quick"></ul><button class="ub" id="more3">${T(UI.other)}</button></section>` : '';

// ---- views ----
const V = {
 home(){ const last = [...UN.sci, ...UN.lit, ...UN.bem].find(u => u[0] === get('md-last'));
  return `<section class="board"><div><h1>${T(UI.h1)}</h1><button class="find" data-find>${svg(SR)}<span>${T(UI.find)}</span></button>${last ? `<a class="cont" href="units/${last[0]}/">${T(UI.cont).replace('{u}', `<bdi>&nbsp;${last[1]}</bdi>`)}</a>` : ''}</div>${other() ? '' : '<div id="cd"></div>'}</section>`
   + chooser() + big() + (other() ? lessonsSec() : '') + unitsSec() + band() + quickSec() + examsSec() + officialSec() + booksSec() + (other() ? '' : lessonsSec()) + teacher(); },
 lessons(){ return page(UI.lessons) + chooser() + `<section class="sec">${lessonList()}</section>`; },
 exams(){ return page(UI.exams) + chooser() + examsSec(true) + officialSec(true); },
 books(){ return page(UI.books, UI.booksP) + chooser() + (() => { const all = myBooks(); return ['key','exam','ex','write','lesson'].map(k => [k, all.filter(b => b.k === k)]).filter(x => x[1].length).map(([k,l]) => `<section class="sec"><h2>${MD_BOOKS.KINDS[k][I[lang]]}</h2>${MD_BOOKS.shelf(l, lang, '', true)}</section>`).join(''); })(); }
};
const page = (h, p) => `<section class="uhead"><h1>${T(h)}</h1>${p ? `<p class="mute">${T(p)}</p>` : ''}</section>`;
function route(){ const h = location.hash.slice(1); if (h === 'bac') location.replace('units/' + (get('md-stream6') ? '#' + get('md-stream6') : '')); if (h === 'bem') location.replace('units/bem/'); return V[h] ? h : 'home'; }
function paint(){
 const R = document.documentElement; R.lang = lang; R.dir = lang === 'ar' ? 'rtl' : 'ltr'; const v = route();
 $('app').innerHTML = `<header class="wrap" style="padding-bottom:0"><div class="bar"><a class="back" href="#home"><img src="assets/badge.png" width="44" height="44" alt=""><span>Mrs Mina Demmou</span></a><div class="tools"><button class="rnd" data-find aria-label="${T(UI.find)}">${svg(SR)}</button><div class="lang" role="group" aria-label="Language">${[['ar','ع'],['fr','FR'],['en','EN']].map(([k,n]) => `<button class="${k===lang?'on':''}" data-l="${k}" aria-pressed="${k===lang}">${n}</button>`).join('')}</div><button class="rnd" id="theme" aria-label="Light / dark">${svg('M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z')}</button></div></div></header><main class="wrap" style="padding-top:0">${V[v]()}</main>`;
 $('q').placeholder = T(UI.find); countdown(); drawQuick();
}

// ---- search: lessons, units, exams, books, pages ----
let IDX = null, opener = null;
function index(){ const lv = {bac:'Bac', bem:'BEM', '1as':'1AS', '2as':'2AS', '3am':'3AM', '2am':'2AM', '1am':'1AM'}, all = a => Array.isArray(a) ? a.join(' ') : a;
 return [...window.LESSONS.map(x => [x.t, 'lessons/' + x.id + '/', `${lv[x.lv || 'bac']} · ${T(UI.lessons)}`, x.id.replace(/-/g,' ') + ' grammar قواعد درس']),
  ...Object.entries(UN).flatMap(([g,l]) => l.map(u => [u[1], 'units/' + u[0] + '/', `${g === 'bem' ? 'BEM' : 'Bac'} · ${T(u[2])}`, all(u[2]) + ' unit وحدة vocabulary مفردات'])),
  ...MD_EXAMS.map(e => [T(e.name), 'exams/' + e.id + '/', `${lv[e.lv]} · ${T(UI.tEx)}`, all(e.name) + ' exam examen اختبار موضوع تصحيح حل']),
  ...MD_LIBRARY.map(b => [T(b.t), 'files/' + b.f + '.pdf', `${lv[b.lv]} · ${MD_BOOKS.KIND[b.k][I[lang]]}`, all(b.t) + ' ' + all(MD_BOOKS.KIND[b.k]) + ' ' + b.f.replace(/_/g,' ') + ' pdf كتاب تمارين']),
  ...['sci','lph','fl','bem'].flatMap(g => MD_OFFICIAL.list(g).map(p => [`${g === 'bem' ? 'BEM' : 'Bac'} ${p.y}`, `files/official/${g}-${p.y}.pdf`, T(MD_OFFICIAL.NAME[g]), p.t.map(t => t[0]).join(' ') + ' ' + all(MD_OFFICIAL.NAME[g]) + ' bac بكالوريا باك bem موضوع رسمي sujet official paper'])),
  ...[[UI.off,'official/'],[UI.sug,'suggestions/'],[UI.plan,'plan/'],[UI.day,'daily/'],[UI.hunt,'daily/#hunt'],[UI.game,'arena/'],[UI.calc,'calc/'],[UI.par,'parents/']].map(([n,h]) => [T(n), h, '', all(n)])]; }
const nrm = s => s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[ًٌٍَُِّْ]/g,'');
function search(){ IDX = IDX || index(); const w = nrm($('q').value).split(/\s+/).filter(Boolean); const hit = w.length ? IDX.filter(x => { const h = nrm(x[0] + ' ' + x[2] + ' ' + x[3]); return w.every(y => h.includes(y)); }) : IDX.slice(-6);
 $('res').innerHTML = hit.slice(0,12).map(x => `<li><a href="${x[1]}"><span><bdi>${x[0]}</bdi></span><small>${x[2]}</small></a></li>`).join('') || `<li class="mute" style="padding:12px">${T(UI.none)}</li>`; }
const openS = q => { opener = document.activeElement; IDX = null; $('ov').classList.add('open'); $('q').value = q || ''; search(); $('q').focus(); };
const closeS = () => { $('ov').classList.remove('open'); opener && opener.focus && opener.focus(); };

document.addEventListener('click', e => { const on = s => e.target.closest(s); let b;
 if (b = on('[data-pick]')) { choose(b.dataset.pick); const m = document.querySelector('[data-choose]'); m.focus({preventScroll:true}); m.scrollIntoView({block:'center'}); return; }
 if (on('[data-choose]')) { choosing = true; paint(); (document.querySelector('.who [aria-pressed=true]') || document.querySelector('.who button')).focus({preventScroll:true}); document.querySelector('.who').scrollIntoView({block:'center'}); return; }
 if (b = on('[data-l]')) { lang = b.dataset.l; set('md-lang', lang); paint(); return; }
 if (on('#theme')) { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; set('md-theme', r.dataset.theme); return; }
 if (on('[data-find]')) { openS(); return; }
 if (b = on('[data-ans]')) { const a = $('qa' + b.dataset.ans); a.hidden = !a.hidden; b.setAttribute('aria-expanded', !a.hidden); b.textContent = T(a.hidden ? UI.show : UI.hide); return; }
 if (on('#more3')) { turn++; drawQuick(); return; }
 if (e.target === $('ov')) closeS();
 if (on('#res a') && on('#res a').getAttribute('href').startsWith('#')) closeS();
});
$('q').addEventListener('input', search);
document.addEventListener('keydown', e => { const op = $('ov').classList.contains('open');
 if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); op ? closeS() : openS(); }
 else if (op && e.key === 'Escape') closeS();
 else if (op && e.key === 'Enter' && e.target.id === 'q') { const a = document.querySelector('#res a'); if (a && $('q').value.trim()) location.href = a.href; }
 else if (op && e.key === 'Tab') { const f = [$('q'), ...document.querySelectorAll('#res a')], i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
});
addEventListener('hashchange', () => { choosing = false; paint(); scrollTo(0, 0); });
const th = get('md-theme'); document.documentElement.dataset.theme = th || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
paint();
const q0 = new URLSearchParams(location.search).get('q'); if (q0) openS(q0);
if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
