/* =========================================================
   Electronic Technology · mock-test.js
   Mock test: five random sample questions against the clock, then self-marking.
   ========================================================= */
(function () {
  /* ---------- mock test ---------- */
  let MK = null,
    MT = null;
  function mockSetup() {
    clearInterval(MT);
    $('#mockbox').innerHTML =
      `<h1>Mock test</h1><p class="lede">Five sample questions drawn at random, at least one from each lecture block, with a 25-minute timer. Write full answers, then submit to see the key-point check and model answers side by side.</p>
 <div class="panel" style="margin-top:18px"><h3>Time limit</h3><div class="row" id="mkt">${[15, 25, 40].map(m => `<button class="chip${m === 25 ? ' on' : ''}" data-m="${m}">${m} min</button>`).join('')}</div><div class="row" style="margin-top:20px"><button class="btn primary" id="mkgo">Start mock test</button></div></div>`;
  }
  function mockStart(min) {
    const pick = ['L1', 'L3', 'L4', 'L5'].map(l => shuf(Q.filter(q => q.l === l))[0]);
    const rest = shuf(Q.filter(q => !pick.includes(q)))[0];
    MK = { qs: shuf([...pick, rest]), end: Date.now() + min * 60e3, done: false };
    $('#mockbox').innerHTML =
      `<div class="row mock-bar"><h2 style="margin:0">Mock test</h2><div class="row"><span class="timer" id="mkclock"></span><button class="btn accent" id="mksub">Submit</button></div></div>
 ${MK.qs.map((q, i) => `<div class="mq"><h3><span class="tag accent">${i + 1}</span> ${q.q}</h3><textarea id="mk${i}" aria-label="Answer ${i + 1}" style="min-height:150px"></textarea></div>`).join('')}`;
    const tick = () => {
      const s = Math.max(0, Math.round((MK.end - Date.now()) / 1e3));
      const c = $('#mkclock');
      if (!c) return clearInterval(MT);
      c.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      c.style.color = s < 60 ? 'var(--bad)' : '';
      if (!s) mockSubmit();
    };
    clearInterval(MT);
    MT = setInterval(tick, 1000);
    tick();
  }
  function mockSubmit() {
    clearInterval(MT);
    if (!MK || MK.done) return;
    MK.done = true;
    const res = MK.qs.map((q, i) => {
      const txt = $('#mk' + i).value;
      const r = kwCheck(txt, q.k);
      return { q, txt, r, p: Math.round((r.filter(x => x.hit).length / r.length) * 100) };
    });
    const avg = Math.round(res.reduce((a, b) => a + b.p, 0) / res.length);
    $('#mockbox').innerHTML =
      `<h1>Mock test review</h1><div class="big" style="margin:8px 0">${avg}%</div><p class="lede">Average key-point coverage. Read each model answer against yours and mark the question on the board.</p><div class="row" style="margin:14px 0 26px"><button class="btn primary" id="mkagain">New mock test</button></div>
 ${res
   .map(
     (
       x,
       i
     ) => `<div class="panel" style="margin-bottom:16px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${i + 1}. ${x.q.q}</h3><span class="tag accent">${x.p}%</span></div><div class="kw">${x.r.map(k => `<span class="${k.hit ? 'hit' : 'miss'}">${k.hit ? '✓' : '✗'} ${esc(k.w)}</span>`).join('')}</div>
 <div class="split"><div><p class="small">Your answer</p><div style="white-space:pre-wrap;border:1px solid var(--line);border-radius:10px;padding:12px;min-height:80px;font-size:15px">${esc(x.txt) || "<span class='small'>No answer</span>"}</div></div><div><p class="small">Model answer</p><div class="model-answer" style="font-size:15px">${x.q.a}</div></div></div>
 <div class="self" data-n="${x.q.n}"><span class="small">Mark Q${x.q.n}:</span>${[
   ['good', 'Got it'],
   ['mid', 'Shaky'],
   ['bad', 'Not yet']
 ]
   .map(([v, t]) => `<button class="btn${S.st[x.q.n] === v ? ' on' : ''}" data-mv="${v}">${t}</button>`)
   .join('')}</div></div>`
   )
   .join('')}`;
  }
  let MKMIN = 25;
  $('#mockbox').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.m) {
      MKMIN = +b.dataset.m;
      document.querySelectorAll('#mkt .chip').forEach(c => c.classList.toggle('on', c === b));
    } else if (b.id === 'mkgo') mockStart(MKMIN);
    else if (b.id === 'mksub') mockSubmit();
    else if (b.id === 'mkagain') {
      MK = null;
      mockSetup();
    } else if (b.dataset.mv) {
      const n = +b.closest('.self').dataset.n;
      S.st[n] = b.dataset.mv;
      save();
      b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    }
  });

  mockSetup();
})();
