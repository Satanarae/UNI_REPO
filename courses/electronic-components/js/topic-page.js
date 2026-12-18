/* =========================================================
   Electronic Components · topic-page.js
   Builds the topic method and the exercise cards for the topic named on the page:
     <div id="exercises" data-topic="div"></div>
   then keeps graphs and readouts in step with the sliders.
   ========================================================= */
(function () {
  const box = document.getElementById('exercises');
  const topic = box.dataset.topic;
  const list = EXERCISES.filter(e => e.cat === topic);

  /* ---------- general method for the topic ---------- */
  const tm = METHODS.topics[topic];
  if (tm) {
    document.getElementById('topic-method').innerHTML = `<section class="method-card">
      <div class="method-label">Method</div>
      <h2>${tm.title}</h2>
      <ol>${tm.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    </section>`;
  }

  /* "How to solve it" for one exercise: the approach, without the numbers */
  const howTo = m =>
    !m
      ? ''
      : `<details class="how-to">
      <summary><span>How to solve it</span><small>method only, no answers</small></summary>
      <div class="how-to-body">
        <p class="idea">${m.idea}</p>
        <h5>Steps</h5><ol>${m.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        ${m.check ? `<h5>Check your answer</h5><ul>${m.check.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}
        ${m.traps ? `<h5>Common mistakes</h5><ul class="traps-list">${m.traps.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}
      </div>
    </details>`;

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
      ${howTo(METHODS.exercises[e.id])}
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
