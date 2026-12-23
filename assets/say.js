// Reads an English sentence with the phone's own voice (nothing is downloaded or sent). MD_SAY(text, slow, onProblem)
(() => { const S = window.speechSynthesis; const voices = () => S ? S.getVoices() : []; if (S) voices();
window.MD_SAY = (text, slow, fail) => { if (!S || !window.SpeechSynthesisUtterance) { fail && fail(); return; } S.cancel();
 const u = new SpeechSynthesisUtterance(text), V = voices(), v = V.find(x => /^en[-_]GB/i.test(x.lang)) || V.find(x => /^en/i.test(x.lang)); let ok = false;
 u.lang = v ? v.lang : 'en-GB'; if (v) u.voice = v; u.rate = slow ? .6 : .9; u.onstart = () => { ok = true; }; u.onerror = e => { if (e.error !== 'canceled' && e.error !== 'interrupted') fail && fail(); };
 if (V.length && !v) { fail && fail(); return; } S.speak(u); setTimeout(() => { if (!ok && fail) fail(); }, 4000); };
addEventListener('pagehide', () => S && S.cancel()); })();
