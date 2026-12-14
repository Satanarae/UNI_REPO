/* =========================================================
   Scientific & Engineering Programming · reference.js
   Renders the command cards from reference-data.js and
   filters them by search text and category.
   ========================================================= */
(function () {
  const { CATEGORIES, COMMANDS, STEPS } = window.MATLAB_REFERENCE;
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // light MATLAB highlighting: everything after an unquoted % is a comment
  const highlight = t =>
    t
      .split('\n')
      .map(line => {
        let quote = null,
          prev = '';
        for (let i = 0; i < line.length; i++) {
          const ch = line[i];
          if (quote) {
            if (ch === quote) {
              quote = null;
              prev = ch;
            }
            continue;
          }
          if (ch === '"') {
            quote = '"';
            continue;
          }
          if (ch === "'") {
            if (/[\w)\]}.']/.test(prev)) {
              prev = ch;
              continue;
            }
            quote = "'";
            continue;
          }
          if (ch === '%') return esc(line.slice(0, i)) + '<span class="cm">' + esc(line.slice(i)) + '</span>';
          if (ch !== ' ') prev = ch;
        }
        return esc(line);
      })
      .join('\n');

  const card =
    c => `<article class="ref-card" data-cat="${c.cat}" data-text="${esc((c.name + ' ' + c.what + ' ' + c.syntax + ' ' + c.example).toLowerCase())}">
    <h3>${esc(c.name)}</h3>
    <p class="what">${esc(c.what)}</p>
    <div class="syntax">${esc(c.syntax)}</div>
    <div class="k">Example</div><pre><code>${highlight(c.example)}</code></pre>
    ${c.output ? `<div class="k">Output</div><pre class="output"><code>${highlight(c.output)}</code></pre>` : ''}
    ${c.watch ? `<div class="k">Watch out</div><p class="watch">${esc(c.watch)}</p>` : ''}
    <div class="used">Used in ${c.steps.map(id => `<a href="lab-2.html#${id}">${id.slice(1)}. ${esc(STEPS[id])}</a>`).join('')}</div>
  </article>`;

  const body = document.getElementById('ref-body');
  body.innerHTML =
    CATEGORIES.map(
      (name, i) =>
        `<div class="ref-cat" data-cat="${i}"><h2>${name}</h2><div class="ref-cards">${COMMANDS.filter(
          c => c.cat === i
        )
          .map(card)
          .join('')}</div></div>`
    ).join('') + '<p class="ref-empty" id="ref-empty" hidden>Nothing matches. Try a shorter word.</p>';

  const chips = document.getElementById('ref-chips');
  chips.innerHTML = ['All', ...CATEGORIES]
    .map(
      (name, i) =>
        `<button type="button" class="chip" data-cat="${i - 1}" aria-pressed="${i === 0}">${name}</button>`
    )
    .join('');

  let cat = -1;
  const input = document.getElementById('ref-search');
  const filter = () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    for (const group of body.querySelectorAll('.ref-cat')) {
      let any = 0;
      for (const c of group.querySelectorAll('.ref-card')) {
        const ok = (cat < 0 || +c.dataset.cat === cat) && (!q || c.dataset.text.includes(q));
        c.hidden = !ok;
        if (ok) any++;
      }
      group.hidden = !any;
      shown += any;
    }
    document.getElementById('ref-empty').hidden = shown > 0;
  };
  input.addEventListener('input', filter);
  for (const b of chips.querySelectorAll('button')) {
    b.addEventListener('click', () => {
      cat = +b.dataset.cat;
      for (const x of chips.querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b));
      filter();
    });
  }
})();
