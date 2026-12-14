/* =========================================================
   Electronic Technology · overview.js
   Overview: progress stats and the board of 23 question pads.
   ========================================================= */
(function () {
  /* ---------- overview ---------- */
  function home() {
    const by = k => Q.filter(q => S.st[q.n] === k).length;
    const g = by('good'),
      m = by('mid');
    $('#hstats').innerHTML =
      `<div class="stat"><b>${g}/23</b><span>questions learned</span></div><div class="stat"><b>${m}</b><span>shaky</span></div><div class="stat"><b>${S.best.quiz != null ? S.best.quiz + '%' : '–'}</b><span>best quiz</span></div>`;
    $('#board').innerHTML = ['L1', 'L3', 'L4', 'L5']
      .map(
        l =>
          `<div class="bgrp"><h3>${LEC[l]}</h3><div class="pads">${Q.filter(q => q.l === l)
            .map(
              q =>
                `<button class="pad" data-q="${q.n}" data-s="${S.st[q.n] || ''}"><span class="num">Q${q.n}</span><span class="t">${q.s}</span><span class="led"></span></button>`
            )
            .join('')}</div></div>`
      )
      .join('');
  }
  $('#board').addEventListener('click', e => {
    const b = e.target.closest('.pad');
    if (b) location.href = 'questions.html#q' + b.dataset.q;
  });

  $('#tq').textContent = QZ.length + ' multiple-choice questions with explanations, filtered by lecture.';
  home();
})();
