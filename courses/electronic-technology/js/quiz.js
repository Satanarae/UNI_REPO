/* =========================================================
   Electronic Technology · quiz.js
   Multiple-choice quiz: setup, one question at a time, result and review.
   ========================================================= */
(function () {
  /* ---------- quiz ---------- */
  let QS = { f: 'all', n: 15, run: null };
  function quizSetup() {
    const cnt = l => QZ.filter(x => l === 'all' || x[0] === l).length;
    $('#quizbox').innerHTML =
      `<h1>Quiz</h1><p class="lede">${QZ.length} multiple-choice questions written from the lectures. Each explanation names the sample question it supports.</p>
 <div class="panel" style="margin-top:18px"><h3>Lecture</h3><div class="row" id="qzf">${['all', 'L1', 'L3', 'L4', 'L5'].map(l => `<button class="chip${QS.f === l ? ' on' : ''}" data-f="${l}">${l === 'all' ? 'All' : LS[l]} (${cnt(l)})</button>`).join('')}</div>
 <h3 style="margin-top:18px">Length</h3><div class="row" id="qzn">${[10, 15, 25, 0].map(n => `<button class="chip${QS.n === n ? ' on' : ''}" data-n="${n}">${n ? n + ' questions' : 'All'}</button>`).join('')}</div>
 <div class="row" style="margin-top:22px"><button class="btn primary" id="qzgo">Start quiz</button>${S.best.quiz != null ? `<span class="small">Best so far: ${S.best.quiz}%</span>` : ''}</div></div>`;
  }
  function quizQ() {
    const R = QS.run,
      x = R.items[R.i];
    const opts = R.order[R.i];
    $('#quizbox').innerHTML =
      `<div class="prog"><span>Question ${R.i + 1} of ${R.items.length}</span><span>${R.score} correct</span></div><div class="bar" style="margin-bottom:22px"><i style="width:${(R.i / R.items.length) * 100}%"></i></div>
 <span class="tag outline">${LS[x[0]]}</span> <span class="tag accent">Sample Q${x[5]}</span>
 <h2 style="font-size:clamp(21px,3vw,26px);margin:12px 0 18px;line-height:1.25">${x[1]}</h2>
 <div id="opts">${opts.map((o, i) => `<button class="opt" data-i="${o}"><span class="k">${'ABCD'[i]}</span><span>${x[2][o]}</span></button>`).join('')}</div><div id="qzexp"></div>`;
  }
  function quizEnd() {
    const R = QS.run,
      p = Math.round((R.score / R.items.length) * 100);
    if (S.best.quiz == null || p > S.best.quiz) {
      S.best.quiz = p;
      save();
    }
    const wrong = R.wrong;
    $('#quizbox').innerHTML =
      `<h1>Result</h1><div class="big" style="margin:8px 0">${p}%</div><p class="lede">${R.score} of ${R.items.length} correct.${wrong.length ? ' Review the ones you missed below, then open the linked sample question.' : ' Clean sheet.'}</p>
 <div class="row" style="margin:16px 0 24px"><button class="btn primary" id="qzagain">New quiz</button>${wrong.length ? `<button class="btn" id="qzretry">Retry missed (${wrong.length})</button>` : ''}</div>
 ${wrong.map(x => `<div class="panel" style="margin-bottom:10px"><p style="margin-bottom:6px"><b>${x[1]}</b></p><p style="color:var(--ok);margin-bottom:6px">${x[2][x[3]]}</p><p class="small" style="margin:0">${x[4]} <a href="questions.html#q${x[5]}" style="color:var(--accent-2)">Open Q${x[5]}</a></p></div>`).join('')}`;
  }
  function startQuiz(items) {
    QS.run = { items, i: 0, score: 0, wrong: [], order: items.map(x => shuf([0, 1, 2, 3])) };
    quizQ();
  }
  $('#quizbox').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.f) {
      QS.f = b.dataset.f;
      quizSetup();
    } else if (b.dataset.n != null && b.classList.contains('chip')) {
      QS.n = +b.dataset.n;
      quizSetup();
    } else if (b.id === 'qzgo') {
      let p = shuf(QZ.filter(x => QS.f === 'all' || x[0] === QS.f));
      if (QS.n) p = p.slice(0, QS.n);
      startQuiz(p);
    } else if (b.classList.contains('opt') && !b.disabled) {
      const R = QS.run,
        x = R.items[R.i],
        i = +b.dataset.i,
        ok = i === x[3];
      if (ok) R.score++;
      else R.wrong.push(x);
      document.querySelectorAll('.opt').forEach(o => {
        o.disabled = true;
        if (+o.dataset.i === x[3]) o.classList.add('ok');
      });
      if (!ok) b.classList.add('no');
      $('#qzexp').innerHTML =
        `<div class="exp">${ok ? "<b style='color:var(--ok)'>Correct.</b> " : "<b style='color:var(--bad)'>Not quite.</b> "}${x[4]}</div><button class="btn primary" id="qznext">${R.i + 1 < R.items.length ? 'Next question →' : 'See result'}</button>`;
      $('#qznext').focus();
    } else if (b.id === 'qznext') {
      QS.run.i++;
      QS.run.i < QS.run.items.length ? quizQ() : quizEnd();
    } else if (b.id === 'qzagain') {
      QS.run = null;
      quizSetup();
    } else if (b.id === 'qzretry') {
      startQuiz(shuf(QS.run.wrong));
    }
  });

  quizSetup();
})();
