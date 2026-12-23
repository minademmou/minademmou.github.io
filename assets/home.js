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
 
 find:['ابحث عن درس أو تمرين أو اختبار','Cherche une leçon, un exercice, un examen','Search a lesson, an exercise or an exam'],
 cont:['أكمل من حيث توقفت: {u}','Reprendre : {u}','Carry on: {u}'],
 who:['اختر سنتك لتبدأ','Choisis ton année','Choose your year'], whoP:['دروس واختبارات إنجليزية مع الحل، مجانًا.','Leçons et examens d’anglais corrigés, gratuits.','English lessons and exams with keys, free.'], dlP:['الموضوع PDF','Sujet PDF','Paper PDF'], dlK:['الحل PDF','Corrigé PDF','Key PDF'], errs:['دفتر أخطائي','Mes erreurs','My mistakes'], rdy:['هل أنا جاهز؟','Suis-je prêt ?','Am I ready?'], lis:['اسمع واكتب','Écoute et écris','Listen and write'], due:['دفتر أخطائي: {n} للمراجعة اليوم','Mes erreurs : {n} à revoir aujourd’hui','My mistakes: {n} to review today'], noB:['لا توجد ملفات لهذه السنة بعد. الدروس والاختبارات جاهزة على الموقع.','Pas encore de fichiers pour cette année. Les leçons et les examens sont prêts sur le site.','No files for this year yet. The lessons and exams are ready on the site.'], whoS:['اختر شعبتك','Choisis ta filière','Choose your stream'], y3:['السنة الثالثة ثانوي · البكالوريا','3e année secondaire · Bac','Year 3 secondary · Bac'], years:['كل السنوات','Toutes les années','All years'], midG:['المتوسط','Moyen','Middle school'], secG:['الثانوي','Secondaire','Secondary school'],
 units:['وحداتك','Tes unités','Your units'], seqs:['مقاطعك','Tes séquences','Your sequences'], unit:['الوحدة {n}','Unité {n}','Unit {n}'], seq:['المقطع {n}','Séquence {n}','Sequence {n}'],
 mark:['أفضل علامة لك: {n}/20','Ta meilleure note : {n}/20','Your best mark: {n}/20'], nomark:['لم تختبر نفسك بعد','Pas encore de note','Not tested yet'],
 sug:['اقتراحات بكالوريا 2027','Suggestions Bac 2027','Bac 2027 suggestions'], 
 
 exams:['اختبارات وحلول','Examens corrigés','Exams with keys'], online:['حلّه على الموقع','À faire en ligne','Do it online'], pdfEx:['اختبارات وحلول للتحميل','Examens et corrigés à télécharger','Exams and keys to download'], got:['علامتك {n}','Ta note {n}','Your mark {n}'],
 off:['مواضيع رسمية مع الحل','Sujets officiels corrigés','Official papers with keys'], offAll:['كل السنوات منذ 2008','Toutes les années depuis 2008','Every year since 2008'],
 books:['رفّ كتبي','Mes livres','My bookshelf'], booksP:['اضغط على الكتاب لتفتحه أو تحمّله.','Touche un livre pour l’ouvrir ou le télécharger.','Tap a book to open or download it.'], all:['عرض الكل','Tout voir','See all'],
 lessons:['دروس القواعد','Leçons de grammaire','Grammar lessons'], gt:['الأزمنة وأشكال الفعل','Temps et formes verbales','Tenses and verb forms'], gc:['أدوات الربط والتعبير','Connecteurs et expression','Connectors and expression'], done:['أنهيته ✓','Terminé ✓','Done ✓'],
 day:['تحدّي اليوم','Défi du jour','Daily challenge'], mine:['مستواي','Mon niveau','My level'], change:['غيّر','Changer','Change'], bigL:['القاعدة مع تمارين','La règle et des exercices','The rule and exercises'], bigE:['مواضيع كاملة مع التصحيح','Sujets complets corrigés','Full papers with keys'], bigD:['5 أسئلة في دقيقتين','5 questions en 2 minutes','5 questions in 2 minutes'], bigB:['ملفات للتحميل','Fichiers à télécharger','Files to download'], bigH:['اكتشف الكلمة الخاطئة','Trouve le mot faux','Find the wrong word'],
 hunt:['صيد الخطأ','Chasse aux erreurs','Mistake hunt'],
 plan:['خطة المراجعة','Plan de révision','Revision plan'], game:['لعبة الساحة','Le jeu de l’arène','Arena game'], calc:['احسب معدلك','Calcule ta moyenne','Work out your average'], par:['للأولياء','Pour les parents','For parents'], 
 teach:['أستاذة اللغة الإنجليزية. كل ما في الموقع مجاني لتلاميذي.','Professeure d’anglais. Tout le site est gratuit pour mes élèves.','English teacher. Everything here is free for my students.'], insta:['تابعني على إنستغرام','Suis-moi sur Instagram','Follow me on Instagram'], cred:['مصادر الصور','Crédits photos','Photo credits'],
 cdBac:['باقي على البكالوريا','Avant le Bac','Until the Bac'], cdBem:['باقي على شهادة المتوسط','Avant le BEM','Until the BEM'], approx:['تقريبًا','environ','approx.'], over:['بالتوفيق في الامتحان!','Bonne chance !','Good luck!'],
 home:['الرئيسية','Accueil','Home'], tUnits:['الوحدات','Unités','Units'], tEx:['اختبارات','Examens','Exams'], tBooks:['كتب','Livres','Books'], tLes:['دروس','Leçons','Lessons'],
 none:['لا توجد نتيجة. جرّب كلمة أخرى.','Aucun résultat. Essaie un autre mot.','Nothing found. Try another word.'], back:['رجوع','Retour','Back'], pickF:['اختر شعبتك أو مستواك في الأعلى لتظهر لك دروسك وتمارينك.','Choisis ta filière ou ton niveau pour voir tes cours.','Choose your stream or level above to see your lessons.']
};
const BAC = [['se','sci',['علوم تجريبية','Sciences expérimentales','Experimental sciences']],['m','sci',['رياضيات','Mathématiques','Mathematics']],['tm','sci',['تقني رياضي','Technique mathématique','Technical maths']],['ge','sci',['تسيير واقتصاد','Gestion et économie','Management & economics']],['lp','lit',['آداب وفلسفة','Lettres et philosophie','Letters & philosophy']],['fl','lit',['لغات أجنبية','Langues étrangères','Foreign languages']]];
const YR = [['السنة الأولى','1re année','Year 1'],['السنة الثانية','2e année','Year 2'],['السنة الثالثة','3e année','Year 3'],['السنة الرابعة','4e année','Year 4']];
const MID = [['1am','1AM'],['2am','2AM'],['3am','3AM'],['bem','4AM · BEM']], SEC = [['1as','1AS'],['2as','2AS'],['3as','3AS · Bac']]; // 3as opens the six streams
// our own drawings: a school bag for middle school, a graduation cap on books for secondary school
const ART = {mid:'<svg class="art" viewBox="0 0 96 72" aria-hidden="true"><path d="M36 16v-4a9 9 0 0 1 18 0v4" fill="none" stroke="#e6dbfb" stroke-width="5"/><rect x="22" y="15" width="46" height="51" rx="14" fill="#f3eefc"/><path d="M22 34h46" stroke="#b79bf0" stroke-width="4"/><rect x="30" y="42" width="30" height="18" rx="6" fill="#b79bf0"/><rect x="41" y="30" width="8" height="11" rx="3" fill="#e3ab45"/><g transform="rotate(18 80 40)"><path d="M75 22h10v30l-5 9-5-9z" fill="#e3ab45"/><path d="M75 52h10l-5 9z" fill="#f3eefc"/><rect x="75" y="17" width="10" height="7" rx="2" fill="#b79bf0"/></g></svg>',
 sec:'<svg class="art" viewBox="0 0 96 72" aria-hidden="true"><rect x="16" y="56" width="62" height="11" rx="3" fill="#b79bf0"/><rect x="22" y="44" width="54" height="11" rx="3" fill="#f3eefc"/><path d="M28 49.500h30" stroke="#b79bf0" stroke-width="2.500"/><path d="M30 25v11c8 7 28 7 36 0V25" fill="#cdb8f6"/><path d="M48 6l36 14-36 14-36-14z" fill="#f3eefc"/><path d="M48 20l30 6v13" fill="none" stroke="#e3ab45" stroke-width="3" stroke-linecap="round"/><circle cx="78" cy="42" r="4" fill="#e3ab45"/></svg>'};
const FAM = ['We Are a Family',['المشاعر والعواطف','Sentiments et émotions','Feelings and emotions'],'family.svg'], ETH = ['Ethics in Business',['أخلاقيات العمل','Éthique dans les affaires','Business ethics'],'ethics.webp'];
const UN = {
 sci:[['sci-ethics',...ETH],['sci-safety','Safety First',['الإشهار والمستهلك','Publicité et consommateurs','Adverts and consumers'],'safety.webp'],['sci-astronomy','Astronomy',['علم الفلك','Astronomie','Space and planets'],'astronomy.webp'],['sci-family',...FAM]],
 lit:[['lit-ancient','Ancient Civilizations',['الحضارات القديمة','Civilisations anciennes','Exploring the past'],'ancient.webp'],['lit-ethics',...ETH],['lit-education','Education in the World',['التعليم في العالم','L’éducation dans le monde','Schools around the world'],'education.webp'],['lit-family',...FAM]],
 bem:[['bem-1','Landmarks & Figures',['المعالم والشخصيات','Monuments et personnages','Landmarks and famous people'],'bem-1.webp'],['bem-2','Personality & Experiences',['شخصيتي وتجاربي','Personnalité et expériences','My life experiences'],'bem-2.webp'],['bem-3','Community & Citizenship',['مجتمعي والمواطنة','Communauté et citoyenneté','Being a good citizen'],'bem-3.webp']]
};
// ---- the one choice ----
let choosing = false, streams = false, pick = get('md-pick'); if (!pick) pick = get('md-level') === 'bem' ? 'bem' : get('md-stream6');
if (pick && ![...BAC, ...MID, ...SEC].some(x => x[0] === pick) || pick === '3as') pick = '';
const isBac = () => BAC.some(b => b[0] === pick);
const grp = () => isBac() ? BAC.find(b => b[0] === pick)[1] : pick === 'bem' ? 'bem' : '';
const lvl = () => !pick || isBac() ? 'bac' : pick;
function choose(k){ pick = k; choosing = streams = false; set('md-pick', k); if (isBac()) { set('md-stream6', k); set('md-stream', grp()); set('md-level', 'bac'); } else set('md-level', k); paint(); dispatchEvent(new Event('md-pick')); }
const myUnits = () => UN[grp()] || [];
const myExams = () => MD_BOOKS.exams(lvl(), isBac() ? grp() : '');
const myBooks = () => MD_BOOKS.forLevel(lvl(), isBac() ? grp() : '');
const examMark = id => +get('md-exam-' + id) || 0;
const svg = p => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const SR = 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3';

// ---- pieces ----
const myName = () => { const b = BAC.find(x => x[0] === pick); return b ? '3AS · ' + T(b[2]) : pick === 'bem' ? '<bdi>4AM\u00a0(BEM)</bdi>' : pick.toUpperCase(); };
const row = (k, name, code, on) => `<button data-pick="${k}" aria-pressed="${on}"><span>${name}</span>${code ? `<i dir="ltr">${code}</i>` : ''}</button>`;
const card = (h, art, rows) => `<section class="yc"><h2>${T(h)}${art}</h2>${rows}</section>`;
const mine = tag => `<section class="mine"><${tag}>${T(UI.mine)}: <b>${myName()}</b></${tag}><button data-choose>${T(UI.change)}</button></section>`;
// tag: the heading level that is free on this page
const chooser = tag => pick && !choosing ? mine(tag) : streams
 ? `<${tag} class="hh">${T(UI.whoS)}</${tag}><p class="hp">${T(UI.y3)}</p><div class="ys one">${card(UI.secG, ART.sec, BAC.map(b => row(b[0], T(b[2]), '', b[0] === pick)).join('') + `<button class="up" data-years><svg class="ic flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>${T(UI.years)}</button>`)}</div>`
 : `<${tag} class="hh">${T(UI.who)}</${tag}><p class="hp">${T(UI.whoP)}</p><div class="ys">${[[UI.midG, ART.mid, MID],[UI.secG, ART.sec, SEC]].map(([h,a,l]) => card(h, a, l.map(([k,c],i) => row(k, T(YR[i]), c, k === pick || (k === '3as' && isBac()))).join(''))).join('')}</div>`;
const unitsSec = () => { const l = myUnits(); if (!l.length) return pick ? '' : `<p class="mute" style="margin:0 0 32px">${T(UI.pickF)}</p>`; const b = pick === 'bem';
 return `<section class="sec"><h2>${T(b ? UI.seqs : UI.units)}</h2><div class="un${b ? ' three' : ''}">${l.map((u,i) => { const m = +get('md-quiz-' + u[0]) || 0; return `<a href="units/${u[0]}/"><img src="assets/units/${u[3]}" width="640" height="400" alt="" ${i > 1 ? 'loading="lazy"' : ''}><div><small>${T(b ? UI.seq : UI.unit).replace('{n}', i+1)}</small><b dir="ltr">${u[1]}</b>${u[1] === T(u[2]) ? '' : `<span>${T(u[2])}</span>`}<em class="${m >= 10 ? 'ok' : ''}">${m ? T(UI.mark).replace('{n}', m) : T(UI.nomark)}</em></div></a>`; }).join('')}</div></section>`; };
const door = (h, p, a, b, hot) => `<a href="${h}"${hot ? ' class="hot"' : ''}>${MD_DRAW(p)}<b>${T(a)}</b><span>${T(b)}</span></a>`;
const big = () => `<div class="big">${door('#lessons','lessons',UI.lessons,UI.bigL)}${door('#exams','exams',UI.exams,UI.bigE)}${door('daily/','daily',UI.day,UI.bigD,true)}${myBooks().length ? door('#books','books',UI.tBooks,UI.bigB) : door('daily/#hunt','hunt',UI.hunt,UI.bigH)}</div>`;
const tag = t => ` <span class="lvt">${t || MD_BOOKS.level(lvl(), lang)}</span>`; // every list says whose it is
const examRow = e => { const m = examMark(e.id); return `<li><a class="ro" href="exams/${e.id}/"><b>${T(e.name)}</b><span class="meta"><span class="lvt">${MD_BOOKS.who(e, lang)}</span>${m ? `<span class="ok">${T(UI.got).replace('{n}', m + (e.max ? '/' + e.max : ''))}</span>` : ''}</span><span class="go">${T(UI.online)}</span></a><p class="dl">${[['Paper', UI.dlP], ['Key', UI.dlK]].map(([f, n]) => `<a href="files/exams/${e.id}_${f}.pdf" download><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>${T(n)}</a>`).join('')}</p></li>`; };
const examsSec = () => { const l = myExams(), b = myBooks().filter(x => x.k === 'exam' || x.k === 'key'); if (!l.length && !b.length) return '';
 return `<section class="sec">${l.length ? `<ul class="rows">${l.map(examRow).join('')}</ul>` : ''}${b.length ? `<h2 style="margin:36px 0 12px">${T(UI.pdfEx)}</h2>${MD_BOOKS.shelf(b, lang, '', true)}` : ''}</section>`; };
const officialSec = () => { const g = MD_OFFICIAL.group(pick); return g ? `<section class="sec"><div class="sec-h"><h2>${T(UI.off)}${tag((g === 'bem' ? '' : MD_BOOKS.level('bac', lang) + ' · ') + T(MD_OFFICIAL.NAME[g]))}</h2><a href="official/#${g}">${T(UI.offAll)}</a></div>${MD_OFFICIAL.rows(MD_OFFICIAL.list(g).slice(0,6), lang, '')}</section>` : ''; };
const myLessons = () => window.LESSONS.filter(x => (x.lv || 'bac') === lvl() && (!isBac() || x.st === 'all' || x.st === grp())).sort((a, b) => (a.g === 'c') - (b.g === 'c')); // tenses first, so the numbers run 1, 2, 3 down the page
const lessonRow = (x, n) => `<li><a href="lessons/${x.id}/"><b class="ln" data-nosub>${n + 1}</b><span dir="ltr">${x.t}</span>${JSON.parse(get('md-done') || '[]').includes(x.id) ? `<i>${T(UI.done)}</i>` : ''}</a></li>`;
const lessonList = () => { const L = myLessons();
 return ['t','c'].filter(k => L.some(x => x.g === k)).map(k => `<h3 class="less-h">${T(k === 't' ? UI.gt : UI.gc)}</h3><ul class="less">${L.filter(x => x.g === k).map(x => lessonRow(x, L.indexOf(x))).join('')}</ul>`).join(''); };
const lessonsSec = () => `<section class="sec"><h2>${T(UI.lessons)}${tag()}</h2><ul class="less">${myLessons().map(lessonRow).join('')}</ul></section>`;
const other = () => lvl() !== 'bac' && lvl() !== 'bem'; // 1AM · 2AM · 3AM · 1AS · 2AS have no units: their lessons come first
const teacher = () => `<footer class="teach"><img src="assets/badge.png" width="68" height="68" alt=""><div><b>Mrs Mina Demmou</b><p>${T(UI.teach)}</p></div><a class="go" href="https://www.instagram.com/mrs_mina.eng/" target="_blank" rel="noopener">${T(UI.insta)}</a></footer>
 <details class="cred"><summary>${T(UI.cred)}</summary><ul>${Object.entries(window.MD_CREDITS || {}).map(([k,c]) => `<li dir="ltr">${k}: <a href="${c.page}" target="_blank" rel="noopener">${c.by}</a>, ${c.lic}</li>`).join('')}</ul></details>`;

// ---- countdown: months · days · hours ----
const EXAMS = {bac:{date:'2027-06-06', approx:true}, bem:{date:'2027-05-18', approx:true}}; // set approx:false when the ministry announces the dates (also in plan/)
const ARU = {mo:['شهر','شهران','أشهر','شهرًا'], dy:['يوم','يومان','أيام','يومًا'], hr:['ساعة','ساعتان','ساعات','ساعة']}, OT = {mo:['','mois','months'], dy:['','jours','days'], hr:['','heures','hours']};
const word = (k,n) => lang === 'ar' ? ARU[k][n === 1 ? 0 : n === 2 ? 1 : n <= 10 ? 2 : 3] : OT[k][I[lang]];
function countdown(){ const box = $('cd'); if (!box) return; const lv = pick === 'bem' ? 'bem' : 'bac', ex = EXAMS[lv], end = new Date(ex.date + 'T08:00:00'), now = new Date();
 if (end <= now) { box.innerHTML = `<b>${T(UI.over)}</b>`; return; }
 let mo = (end.getFullYear()-now.getFullYear())*12 + end.getMonth()-now.getMonth(); const add = k => { const d = new Date(now); d.setMonth(d.getMonth()+k); return d; }; if (add(mo) > end) mo--;
 const rest = end - add(mo), v = {mo, dy:Math.floor(rest/864e5), hr:Math.floor(rest%864e5/36e5)};
 box.innerHTML = `<span>${T(lv === 'bem' ? UI.cdBem : UI.cdBac)}${ex.approx ? ` <small>(${T(UI.approx)})</small>` : ''}</span><b>${['mo','dy','hr'].map(k => `<span>${v[k]} ${word(k, v[k])}</span>`).join(' · ')}</b>`; }
setInterval(countdown, 60000);

// ---- views ----
const V = {
 home(){ if (!pick || choosing) return chooser('h1') + teacher();
  const last = [...UN.sci, ...UN.lit, ...UN.bem].find(u => u[0] === get('md-last')), mineU = last && myUnits().some(u => u[0] === last[0]);
  return chooser('h1') + big() + (other() ? '' : '<p class="cds" id="cd"></p>') + (mineU ? `<a class="cont" href="units/${last[0]}/">${T(UI.cont).replace('{u}', `<bdi>&nbsp;${last[1]}</bdi>`)}</a>` : '')
   + (MD_ERR.due().length ? `<a class="cont" href="my/">${T(UI.due).replace('{n}', MD_ERR.due().length)}</a>` : '') + (other() ? lessonsSec() : unitsSec()) + teacher(); },
 // without a year nothing is listed: the pupil never sees another level's papers
 lessons(){ return page(UI.lessons) + chooser('h2') + (pick && !choosing ? `<section class="sec">${lessonList()}</section>` : ''); },
 exams(){ return page(UI.exams) + chooser('h2') + (pick && !choosing ? examsSec() + officialSec() : ''); },
 books(){ if (!pick || choosing) return page(UI.books, UI.booksP) + chooser('h2'); const all = myBooks();
  return page(UI.books, UI.booksP) + chooser('h2') + ['key','exam','ex','write','lesson'].map(k => [k, all.filter(b => b.k === k)]).filter(x => x[1].length).map(([k,l]) => `<section class="sec"><h2>${MD_BOOKS.KINDS[k][I[lang]]}</h2>${MD_BOOKS.shelf(l, lang, '', true)}</section>`).join('') + (all.length ? '' : `<p class="hp">${T(UI.noB)}</p>`); }
};
const page = (h, p) => `<section class="uhead"><h1>${T(h)}</h1>${p ? `<p class="mute">${T(p)}</p>` : ''}</section>`;
function route(){ const h = location.hash.slice(1); if (h === 'bac') location.replace('units/' + (get('md-stream6') ? '#' + get('md-stream6') : '')); if (h === 'bem') location.replace('units/bem/'); return V[h] ? h : 'home'; }
function paint(){
 const R = document.documentElement; R.lang = lang; R.dir = lang === 'ar' ? 'rtl' : 'ltr'; const v = route();
 $('app').innerHTML = `<header class="wrap" style="padding-bottom:0"><div class="bar"><a class="back" href="#home">${v === 'home' ? '' : `<svg class="ic flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`}<img src="assets/badge.png" width="44" height="44" alt=""><span>Mrs Mina Demmou</span></a><div class="tools"><button class="rnd" data-find aria-label="${T(UI.find)}">${svg(SR)}</button><div class="lang" role="group" aria-label="Language">${[['ar','ع'],['fr','FR'],['en','EN']].map(([k,n]) => `<button class="${k===lang?'on':''}" data-l="${k}" aria-pressed="${k===lang}">${n}</button>`).join('')}</div><button class="rnd" id="theme" aria-label="Light / dark">${svg('M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z')}</button></div></div></header><main class="wrap" style="padding-top:0">${V[v]()}</main>`;
 $('q').placeholder = T(UI.find); countdown();
}

// ---- search: lessons, units, exams, books, pages ----
let IDX = null, opener = null;
function index(){ const lv = {bac:'Bac', bem:'BEM', '1as':'1AS', '2as':'2AS', '3am':'3AM', '2am':'2AM', '1am':'1AM'}, all = a => Array.isArray(a) ? a.join(' ') : a;
 return [...window.LESSONS.map(x => [x.t, 'lessons/' + x.id + '/', `${lv[x.lv || 'bac']} · ${T(UI.lessons)}`, x.id.replace(/-/g,' ') + ' grammar قواعد درس']),
  ...Object.entries(UN).flatMap(([g,l]) => l.map(u => [u[1], 'units/' + u[0] + '/', `${g === 'bem' ? 'BEM' : 'Bac'} · ${T(u[2])}`, all(u[2]) + ' unit وحدة vocabulary مفردات'])),
  ...MD_EXAMS.map(e => [T(e.name), 'exams/' + e.id + '/', `${lv[e.lv]} · ${T(UI.tEx)}`, all(e.name) + ' exam examen اختبار موضوع تصحيح حل']),
  ...MD_LIBRARY.map(b => [T(b.t), 'files/' + b.f + '.pdf', `${lv[b.lv]} · ${MD_BOOKS.KIND[b.k][I[lang]]}`, all(b.t) + ' ' + all(MD_BOOKS.KIND[b.k]) + ' ' + b.f.replace(/_/g,' ') + ' pdf كتاب تمارين']),
  ...['sci','lph','fl','bem'].flatMap(g => MD_OFFICIAL.list(g).map(p => [`${g === 'bem' ? 'BEM' : 'Bac'} ${p.y}`, `files/official/${g}-${p.y}.pdf`, T(MD_OFFICIAL.NAME[g]), p.t.map(t => t[0]).join(' ') + ' ' + all(MD_OFFICIAL.NAME[g]) + ' bac بكالوريا باك bem موضوع رسمي sujet official paper'])),
  ...[[UI.off,'official/'],[UI.sug,'suggestions/'],[UI.plan,'plan/'],[UI.day,'daily/'],[UI.hunt,'daily/#hunt'],[UI.game,'arena/'],[UI.calc,'calc/'],[UI.par,'parents/'],[UI.errs,'my/'],[UI.rdy,'my/#ready'],[UI.lis,'listen/']].map(([n,h]) => [T(n), h, '', all(n)])]; }
const nrm = s => s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[ًٌٍَُِّْ]/g,'');
function search(){ IDX = IDX || index(); const w = nrm($('q').value).split(/\s+/).filter(Boolean); const hit = w.length ? IDX.filter(x => { const h = nrm(x[0] + ' ' + x[2] + ' ' + x[3]); return w.every(y => h.includes(y)); }) : IDX.slice(-6);
 $('res').innerHTML = hit.slice(0,12).map(x => `<li><a href="${x[1]}"><span><bdi>${x[0]}</bdi></span><small>${x[2]}</small></a></li>`).join('') || `<li class="mute" style="padding:12px">${T(UI.none)}</li>`; }
const openS = q => { opener = document.activeElement; IDX = null; $('ov').classList.add('open'); MD_LAYER.open(shutS); $('q').value = q || ''; search(); $('q').focus(); };
const shutS = () => { $('ov').classList.remove('open'); opener && opener.focus && opener.focus(); }, closeS = () => MD_LAYER.back();

document.addEventListener('click', e => { const on = s => e.target.closest(s); let b;
 if (b = on('[data-pick]')) { const k = b.dataset.pick; if (k === '3as') { streams = true; paint(); MD_LAYER.open(() => { streams = false; paint(); }); } else { MD_LAYER.drop(); choose(k); } scrollTo(0, 0); (document.querySelector('.ys button') || document.querySelector('[data-choose]')).focus({preventScroll:true}); return; }
 if (on('[data-years]')) { MD_LAYER.back(); return; }
 if (on('[data-choose]')) { choosing = true; streams = false; paint(); MD_LAYER.open(() => { choosing = false; paint(); }); scrollTo(0, 0); (document.querySelector('.ys [aria-pressed=true]') || document.querySelector('.ys button')).focus({preventScroll:true}); return; }
 if (b = on('[data-l]')) { lang = b.dataset.l; set('md-lang', lang); paint(); return; }
 if (on('#theme')) { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; set('md-theme', r.dataset.theme); return; }
 if (on('[data-find]')) { openS(); return; }
 if (e.target === $('ov')) closeS();
});
$('q').addEventListener('input', search);
document.addEventListener('keydown', e => { const op = $('ov').classList.contains('open');
 if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); op ? closeS() : openS(); }
 else if (op && e.key === 'Escape') closeS();
 else if (op && e.key === 'Enter' && e.target.id === 'q') { const a = document.querySelector('#res a'); if (a && $('q').value.trim()) a.click(); }
 else if (op && e.key === 'Tab') { const f = [$('q'), ...document.querySelectorAll('#res a')], i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
});
addEventListener('hashchange', () => { choosing = streams = false; paint(); scrollTo(0, 0); });
const th = get('md-theme'); document.documentElement.dataset.theme = th || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
paint();
const q0 = new URLSearchParams(location.search).get('q'); if (q0) openS(q0);
if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
