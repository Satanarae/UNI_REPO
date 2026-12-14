/* =========================================================
   Electronic Technology · flashcards.js
   Flashcards: flip with a click or Space, sort with the arrow keys.
   ========================================================= */
(function () {
  /* ---------- flashcards ---------- */
  let FC = { f: 'all', deck: [], i: 0, flip: false, again: 0, know: 0 };
  function fcDeal() {
    FC.deck = shuf(G.filter(g => FC.f === 'all' || g[2] === FC.f));
    FC.i = 0;
    FC.flip = false;
    FC.again = 0;
    FC.know = 0;
    fcRender();
  }
  function fcRender() {
    const done = FC.i >= FC.deck.length,
      c = FC.deck[FC.i];
    $('#fcbox').innerHTML =
      `<h1>Flashcards</h1><p class="lede">${G.length} terms. Tap the card or press space to flip; arrows to sort.</p>
 <div class="row" style="margin:14px 0" id="fcf">${['all', 'L1', 'L3', 'L4', 'L5'].map(l => `<button class="chip${FC.f === l ? ' on' : ''}" data-f="${l}">${l === 'all' ? 'All' : LS[l]}</button>`).join('')}</div>
 <div class="prog"><span>${done ? FC.deck.length : FC.i + 1} / ${FC.deck.length}</span><span><span style="color:var(--ok)">${FC.know} known</span> · <span style="color:var(--bad)">${FC.again} again</span></span></div><div class="bar"><i style="width:${(FC.i / FC.deck.length) * 100}%"></i></div>
 ${
   done
     ? `<div class="panel" style="margin-top:18px;text-align:center"><div class="big">${FC.know}/${FC.deck.length}</div><p class="lede" style="margin:10px auto">known this round.</p><button class="btn primary" id="fcre">Shuffle again</button></div>`
     : `<div class="flashcard${FC.flip ? ' f' : ''}" id="card" tabindex="0" role="button" aria-label="Flip card"><div class="ci"><div class="face"><div class="term">${esc(c[0])}</div><small>${LEC[c[2]]}</small></div><div class="face back"><div class="def">${esc(c[1])}</div><small>${esc(c[0])}</small></div></div></div>
 <div class="row" style="justify-content:center"><button class="btn" id="fcagain">← Again</button><button class="btn" id="fcflip">Flip</button><button class="btn primary" id="fcknow">Know it →</button></div>`
 }`;
  }
  function fcNext(k) {
    if (FC.i >= FC.deck.length) return;
    k ? FC.know++ : FC.again++;
    if (!k) FC.deck.push(FC.deck[FC.i]);
    FC.i++;
    FC.flip = false;
    fcRender();
  }
  $('#fcbox').addEventListener('click', e => {
    const b = e.target.closest('button,#card');
    if (!b) return;
    if (b.dataset.f) {
      FC.f = b.dataset.f;
      fcDeal();
    } else if (b.id === 'card' || b.id === 'fcflip') {
      FC.flip = !FC.flip;
      $('#card').classList.toggle('f', FC.flip);
    } else if (b.id === 'fcagain') fcNext(false);
    else if (b.id === 'fcknow') fcNext(true);
    else if (b.id === 'fcre') fcDeal();
  });
  document.addEventListener('keydown', e => {
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.key === ' ') {
      e.preventDefault();
      const c = $('#card');
      if (c) {
        FC.flip = !FC.flip;
        c.classList.toggle('f', FC.flip);
      }
    }
    if (e.key === 'ArrowRight') fcNext(true);
    if (e.key === 'ArrowLeft') fcNext(false);
  });

  fcDeal();
})();
