/* =========================================================
   Electronic Technology · questions.js
   Sample questions: list, model answer, practice box with key-term check,
   and the "how well do you know it" buttons.
   ========================================================= */
(function () {
  /* ---------- questions ---------- */
  let cur = 1,
    qtab = 'answer';
  function qlist() {
    $('#qlist').innerHTML = ['L1', 'L3', 'L4', 'L5']
      .map(
        l =>
          `<div class="small" style="padding:10px 10px 4px">${LEC[l]}</div>` +
          Q.filter(q => q.l === l)
            .map(
              q =>
                `<button class="qli${q.n === cur ? ' on' : ''}" data-q="${q.n}" data-s="${S.st[q.n] || ''}"><span class="num">${q.n}</span><span>${q.s}</span><span class="d"></span></button>`
            )
            .join('')
      )
      .join('');
    $('#qsel').innerHTML = Q.map(
      q => `<option value="${q.n}"${q.n === cur ? ' selected' : ''}>Q${q.n}. ${q.s}</option>`
    ).join('');
  }
  function qdetail() {
    const q = Q[cur - 1];
    const st = S.st[q.n] || '';
    const draft = (S.draft || {})[q.n] || '';
    $('#qdetail').innerHTML =
      `<div class="qhead"><div><span class="tag accent">Sample question ${q.n}</span> <span class="tag outline">${LS[q.l]}</span><h2>${q.q}</h2></div></div>
 <div class="tabs" role="tablist"><button class="tab${qtab === 'answer' ? ' on' : ''}" data-t="answer">Model answer</button><button class="tab${qtab === 'practice' ? ' on' : ''}" data-t="practice">Practice</button></div>
 <div id="qbody">${
   qtab === 'answer'
     ? `<div class="model-answer">${q.a}</div><h3 style="margin-top:16px">Key points examiners look for</h3><div class="kw">${q.k.map(w => `<span>${esc(w.split('|')[0])}</span>`).join('')}</div>`
     : `<p class="small">Write your answer from memory, then check. The checker looks for ${q.k.length} key terms; it is a guide, not a grade.</p><textarea id="qta" aria-label="Your answer" placeholder="Type your answer...">${esc(draft)}</textarea><div class="row" style="margin-top:10px"><button class="btn accent" id="qchk">Check my answer</button><button class="btn" id="qclr">Clear</button></div><div id="qres"></div>`
 }</div>
 <div class="self"><span class="small" style="margin-right:4px">How well do you know it?</span>${[
   ['good', 'Got it'],
   ['mid', 'Shaky'],
   ['bad', 'Not yet']
 ]
   .map(([v, t]) => `<button class="btn${st === v ? ' on' : ''}" data-v="${v}">${t}</button>`)
   .join('')}</div>
 <div class="qnav"><button class="btn" id="qprev"${cur === 1 ? ' disabled' : ''}>← Previous</button><button class="btn" id="qnext"${cur === 23 ? ' disabled' : ''}>Next →</button></div>`;
  }
  function qrender() {
    qlist();
    qdetail();
  }
  $('#qlist').addEventListener('click', e => {
    const b = e.target.closest('.qli');
    if (b) {
      cur = +b.dataset.q;
      qrender();
      window.scrollTo({ top: 0 });
    }
  });
  $('#qsel').addEventListener('change', e => {
    cur = +e.target.value;
    qrender();
  });
  $('#qdetail').addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t) return;
    if (t.dataset.t) {
      qtab = t.dataset.t;
      qdetail();
    } else if (t.dataset.v) {
      S.st[cur] = S.st[cur] === t.dataset.v ? '' : t.dataset.v;
      save();
      qrender();
    } else if (t.id === 'qprev' && cur > 1) {
      cur--;
      qrender();
    } else if (t.id === 'qnext' && cur < 23) {
      cur++;
      qrender();
    } else if (t.id === 'qclr') {
      $('#qta').value = '';
      S.draft = S.draft || {};
      S.draft[cur] = '';
      save();
      $('#qres').innerHTML = '';
    } else if (t.id === 'qchk') {
      const q = Q[cur - 1],
        r = kwCheck($('#qta').value, q.k),
        h = r.filter(x => x.hit).length,
        p = Math.round((h / r.length) * 100);
      $('#qres').innerHTML =
        `<div class="panel" style="margin-top:16px;background:var(--bg)"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${h} of ${r.length} key points (${p}%)</h3><span class="small">${p >= 75 ? 'Strong answer' : p >= 45 ? 'Partly there' : 'Revise the model answer'}</span></div><div class="bar" style="margin:10px 0"><i style="width:${p}%"></i></div><div class="kw">${r.map(x => `<span class="${x.hit ? 'hit' : 'miss'}">${x.hit ? '✓' : '✗'} ${esc(x.w)}</span>`).join('')}</div><details><summary style="cursor:pointer;color:var(--accent-2)">Show model answer</summary><div class="model-answer" style="margin-top:12px">${q.a}</div></details></div>`;
    }
  });
  $('#qdetail').addEventListener('input', e => {
    if (e.target.id === 'qta') {
      S.draft = S.draft || {};
      S.draft[cur] = e.target.value;
      save();
    }
  });

  /* open the question named in the address, e.g. questions.html#q7 */
  const fromHash = () => {
    const m = /^#q(\d+)$/.exec(location.hash);
    if (m && +m[1] >= 1 && +m[1] <= Q.length) cur = +m[1];
    qrender();
  };
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
