// view/?f=official/sci-2024 (or -key) · view/?f=<book>: the pages are pictures, so no other app or tab opens and Back always returns to the list
(() => {
const P = window.MD_PAGES, O = window.MD_OFFICIAL, get = () => { const n = new URLSearchParams(location.search).get('f') || ''; return Object.hasOwn(P, n) ? n : ''; };
const U = { q:['الموضوع','Sujet','Paper'], k:['الحل','Corrigé','Key'], dl:['تنزيل PDF','Télécharger le PDF','Download the PDF'], pg:['الصفحة {n} من {t}','Page {n} sur {t}','Page {n} of {t}'],
 none:['هذا الملف غير موجود.','Ce fichier est introuvable.','This file was not found.'], all:['المواضيع الرسمية','Sujets officiels','Official papers'] };
let f = get();
const off = () => /^official\/(sci|lph|fl|bem)-(\d{4})(-key)?$/.exec(f), book = () => MD_LIBRARY.find(b => b.f === f);
const title = () => { const m = off(), b = book(); return m ? [0, 1, 2].map(i => `${m[1] === 'bem' ? 'BEM' : `Bac · ${O.NAME[m[1]][i]}`} ${m[2]}`) : b ? b.t : ['Mrs Mina Demmou','Mrs Mina Demmou','Mrs Mina Demmou']; };
const TT = ['', '', '']; const sync = () => title().forEach((x, i) => { TT[i] = x; }); sync();
const S = MD_SHELL(TT, (T, lang) => { if (!f) return `<section class="card"><p>${T(U.none)}</p><a class="ub" href="../official/">${T(U.all)}</a></section>`;
 const m = off(), b = book(), base = m && `official/${m[1]}-${m[2]}`, kb = m ? O.KB[f.slice(9)] : b && b.kb, th = m && O.list(m[1]).find(p => p.y === +m[2]);
 return `<section class="uhead"><h1>${T(TT)}</h1>${th ? `<p class="mute" dir="ltr">${th.t.map(t => t[0]).join(' / ')}</p>` : ''}</section>
 <div class="vb">${m ? `<div class="tabs" role="tablist">${[[base, U.q], [base + '-key', U.k]].filter(x => P[x[0]]).map(([n, t]) => `<button role="tab" aria-selected="${n === f}" data-f="${n}">${T(t)}</button>`).join('')}</div>` : ''}<a class="ub" href="../files/${f}.pdf" download><span>${T(U.dl)}</span>${kb ? ` <small dir="ltr">${MD_SIZE(kb, lang)}</small>` : ''}</a></div>
 <ol class="pgs">${P[f].map((h, i) => `<li><img src="../files/pages/${f}/${i + 1}.webp" width="1100" height="${h}" ${i ? 'loading="lazy"' : ''} alt="${T(U.pg).replace('{n}', i + 1).replace('{t}', P[f].length)}"></li>`).join('')}</ol>`; });
document.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b || b.dataset.f === f) return; f = b.dataset.f; history.replaceState(history.state, '', '?f=' + f); sync(); S.paint(); scrollTo(0, 0); });
})();
