// EN mode only: a small Arabic line under every English text, like a film subtitle. Dictionary: ar.json (built by _src/build.js).
// MD_SUBS_PAGE (subpages/<page>.js, loaded in the head) holds this page's own lines, so they are drawn with the page; the whole dictionary follows.
(() => {
const HTML = document.documentElement, URL_ = document.currentScript.dataset.dict;
const SKIP = '.bad,s,tr:has(>td[lang=ar])>td:first-child,script,style,svg,input,textarea,select,canvas,.sub-ar,[lang=ar],.lang,.back,.msb-logo,.opts,.qopts,.chips button,.tfb,.pn,.formula,.path b,[data-nosub]';
const INLINE = /^(B|STRONG|I|EM|U|MARK|S|SPAN|BDI|SMALL|A|KBD|SUP|SUB|CODE|LABEL)$/, AR = /[\u0600-\u06FF]/;
const norm = s => s.replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').trim();
let D = window.MD_SUBS_PAGE || null, P = [], busy = false, full = false;
const EDGE = /^((?:[^A-Za-z"'(\[]|\([a-e0-9]\)|[a-eA-J][.)](?=\s)|§\d)+)/;
// Whole text first, then without its number, emoji or points, then part by part.
function tr(s, deep){
 if (!/[A-Za-z]{2}/.test(s)) return /[A-Za-z]/.test(s) ? null : s;
 if (s in D) return D[s];
 const low = s.replace(/[.:!?…]+$/, ''); if (low in D) return D[low];
 for (const [re, a] of P) { const m = s.match(re); if (m) { let i = 1; return a.replace(/\{\w+\}/g, () => m[i++]); } }
 if (deep > 5) return null;
 const e = s.match(EDGE); if (e && e[1].length < s.length) { const r = tr(s.slice(e[1].length), (deep||0)+1); if (r) return e[1].replace(/^[a-eA-J][.)]\s*/,'').trimStart().replace(/…\s*$/, r[0] === '…' ? '' : '$&') + r; }
 const p = s.match(/^(.*\S)\s*(\([\d.,]+ ?(?:pts?|points)?\)|(?:[✓→↻·\uFE0F]|\p{Extended_Pictographic})+|⏱.*)$/u); if (p) return tr(p[1], (deep||0)+1);
 for (const sep of [' · ', ' › ', ' – ', ' / ', ', ', ': ']) if (s.includes(sep)) { const r = s.split(sep).map(x => tr(x, (deep||0)+2)); if (r.every(Boolean)) return r.join(sep === ', ' ? '، ' : sep); }
 return null;
}
const inlineOnly = n => n.nodeType === 3 || (n.nodeType === 1 && (INLINE.test(n.tagName)) && !n.matches(SKIP) && !n.matches('.chip') && [...n.childNodes].every(inlineOnly) && !/flex|grid|block/.test(getComputedStyle(n).display));
const runs = []; // {p: parent, n: nodes, s: text}
function scan(el){
 if (el.matches(SKIP)) return;
 let run = []; const end = () => { const s = norm(run.map(n => n.textContent).join('')); if (/[A-Za-z]{2}/.test(s) && !AR.test(s)) runs.push({p:el, n:run, s}); run = []; };
 for (const n of [...el.childNodes]) { if (n.nodeType === 8) continue; if (inlineOnly(n)) { run.push(n); continue; } end(); if (n.nodeType === 1) scan(n); }
 end();
}
function apply(){
 if (HTML.lang !== 'en' || !D || !document.body) return; busy = true;
 runs.length = 0; scan(document.body);
 for (const {p, n, s} of runs) {
  const last = n[n.length-1], next = last.nextSibling; if (next && next.nodeType === 1 && next.matches('.sub-ar')) continue;
  if (/^H\d$/.test(p.tagName) && p.nextElementSibling?.matches('.ua')) continue; // its Arabic is already there
  const a = tr(s); if (!a || !AR.test(a)) continue;
  const m = document.createElement('small'); m.className = getComputedStyle(p).textAlign === 'center' ? 'sub-ar mid' : 'sub-ar'; m.lang = 'ar'; m.dir = 'rtl'; m.textContent = a;
  if (/flex|grid/.test(getComputedStyle(p).display)) { const w = document.createElement('span'); w.className = 'sub-w'; last.after(w); w.append(...n, m); } else last.after(m);
 }
 mo.takeRecords(); busy = false;
}
let t = 0; const later = () => { if (!t) t = requestAnimationFrame(() => { t = 0; apply(); }); };
const mo = new MutationObserver(later);
const clear = () => document.querySelectorAll('.sub-ar').forEach(x => x.remove());
async function go(){
 if (HTML.lang !== 'en') { mo.disconnect(); clear(); return; }
 if (D) start();
 if (full) return; full = true;
 try { D = {...D, ...await (await fetch(URL_)).json()}; } catch (e) { full = false; return; }
 if (HTML.lang === 'en') start();
}
function start(){ // a pattern that starts with a gap ("{n} of {t}") is for numbers only: it used to catch sentences like "the opposites of these words"
  P = Object.entries(D).filter(([k]) => /\{\w+\}/.test(k)).map(([k, a]) => [new RegExp('^' + k.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{\w+\}/g, k[0] === '{' ? '([\\d.]+)' : '(.+?)') + '$'), a]);
 mo.observe(HTML, {childList:true, subtree:true, characterData:true}); apply();
}
new MutationObserver(go).observe(HTML, {attributes:true, attributeFilter:['lang']});
window.MD_SUBS = {missing(){ runs.length = 0; scan(document.body); return runs.filter(r => { const x = tr(r.s); return !x || !AR.test(x); }).map(r => [r.s, r.p.className || r.p.tagName, !!(r.p.closest('.ans')), !!(r.n[r.n.length-1].nextElementSibling?.matches('.ua,.tr,[lang=ar]') || r.p.nextElementSibling?.matches('.ua,.tr,[lang=ar]'))]); }, ready:() => !!D};
go();
})();
