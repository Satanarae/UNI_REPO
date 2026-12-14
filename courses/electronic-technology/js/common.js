/* =========================================================
   Electronic Technology · common.js
   Saved progress (this browser only) and small helpers shared by every page.
   S.st[n]   = "good" | "mid" | "bad" for sample question n
   S.best    = best quiz score,  S.draft = practice answers
   ========================================================= */
/* ---------- storage ---------- */
const KEY = 'unihub-electronic-technology';
let S = { st: {}, best: {}, known: {} };
try {
  const x = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (x) S = Object.assign(S, x);
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
};
const $ = s => document.querySelector(s);
const shuf = a => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const esc = s =>
  String(s).replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

/* which key terms does an answer mention? */
function kwCheck(txt, k) {
  const t = txt.toLowerCase();
  return k.map(w => ({ w: w.split('|')[0], hit: w.split('|').some(a => t.includes(a.toLowerCase())) }));
}
