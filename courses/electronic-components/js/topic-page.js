/* =========================================================
   Electronic Components · topic-page.js
   Builds the exercise cards for the topic named on the page:
     <div id="exercises" data-topic="div"></div>
   then keeps graphs and readouts in step with the sliders.
   ========================================================= */
(function () {
  const box = document.getElementById('exercises');
  const topic = box.dataset.topic;
  const list = EXERCISES.filter(e => e.cat === topic);

  /* ---------- cards ---------- */
  box.innerHTML = list
    .map(e => {
      e.c.forEach(q => {
        q.id = e.id + '_' + q.k;
      });
      return `<article class="ex" id="${e.id}">
      <header><span class="tag accent">${e.tag}</span><h3>${e.t}</h3><span class="src">${e.src}</span></header>
      <div class="ex-grid">
        <div class="lhs">
          <div class="given"><h4>Problem</h4>${e.g}</div>
          <div class="fx"><h4>Formulas</h4>${e.fx.map(x => `<div class="eq">${x}</div>`).join('')}</div>
        </div>
        <div class="simw">
          ${e.sch ? '<div class="sch"></div>' : ''}
          <div class="ctl">${ctlHTML(e.c)}</div>
          ${e.x ? '<div class="xx"></div>' : ''}
          ${Array.from({ length: e.np }, () => '<svg class="pl"></svg>').join('')}
          <div class="ro"></div>
        </div>
      </div>
      <div class="ex-solutions"><h4>Solutions</h4>${e.s
        .map(
          ([q, a], i) =>
            `<details><summary><span>${i + 1}. ${q}</span></summary><div class="ans">${a}</div></details>`
        )
        .join('')}</div>
    </article>`;
    })
    .join('');

  /* ---------- live update ---------- */
  list.forEach(e => {
    const card = $('#' + e.id);
    const ctx = { p: $$('svg.pl', card), sch: $('.sch', card), x: $('.xx', card) };
    const ro = $('.ro', card);
    const update = () => {
      const v = readCtl(card, e.c);
      const rows = e.run(v, ctx) || [];
      ro.innerHTML = rows
        .map(([label, val, cls]) => `<div class="${cls || ''}">${label}<b>${val}</b></div>`)
        .join('');
    };
    card.addEventListener('input', update);
    card.addEventListener('click', ev => {
      const b = ev.target.closest('.seg button');
      if (!b) return;
      $$('button', b.parentNode).forEach(x => x.classList.toggle('on', x === b));
      update();
    });
    new ResizeObserver(update).observe($('.simw', card)); // graphs redraw at the new width
  });
})();
