/* =========================================================
   Scientific & Engineering Programming · lab.js
   - builds the sticky row of step links
   - remembers which steps you ticked "Done" (this browser only)
   - adds a header with a Copy button to every code block
   - labels table cells so the command table stacks on phones
   ========================================================= */
(function () {
  const KEY = 'unihub-matlab-lab2-progress';
  const steps = [...document.querySelectorAll('section.lab-step')];
  const nav = document.getElementById('step-nav');

  /* ---------- step links ---------- */
  nav.innerHTML =
    steps.map((s, i) => `<a href="#${s.id}" data-id="${s.id}">${i}. ${s.dataset.title}</a>`).join('') +
    '<span class="progress" id="progress"></span>';

  /* ---------- progress ticks ---------- */
  let state = {};
  try {
    state = JSON.parse(localStorage.getItem(KEY) || '{}');
  } catch (e) {
    state = {};
  }
  const boxes = [...document.querySelectorAll('input[data-step]')];
  const render = () => {
    let done = 0;
    for (const b of boxes) {
      const on = !!state[b.dataset.step];
      b.checked = on;
      if (on) done++;
      const link = nav.querySelector(`a[data-id="${b.dataset.step}"]`);
      if (link) link.classList.toggle('done', on);
    }
    document.getElementById('progress').textContent = `${done} / ${boxes.length} done`;
  };
  for (const b of boxes) {
    b.addEventListener('change', () => {
      state[b.dataset.step] = b.checked;
      try {
        localStorage.setItem(KEY, JSON.stringify(state));
      } catch (e) {}
      render();
    });
  }
  render();

  /* ---------- code block header + copy ---------- */
  for (const wrap of document.querySelectorAll('.code')) {
    const head = document.createElement('div');
    head.className = 'code-head';
    head.innerHTML = '<span>MATLAB</span><button type="button" class="copy">Copy</button>';
    wrap.prepend(head);
    const btn = head.querySelector('.copy');
    const code = wrap.querySelector('code');
    btn.addEventListener('click', () => {
      const done = () => {
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = 'Copy';
        }, 1400);
      };
      const fallback = () => {
        const r = document.createRange();
        r.selectNodeContents(code);
        const sel = getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
        btn.textContent = 'Selected, press Ctrl+C';
      };
      try {
        navigator.clipboard.writeText(code.innerText).then(done, fallback);
      } catch (e) {
        fallback();
      }
    });
  }

  /* ---------- stacked table labels ---------- */
  for (const table of document.querySelectorAll('table.commands')) {
    const heads = [...table.querySelectorAll('thead th')].map(th => th.textContent);
    for (const row of table.querySelectorAll('tbody tr')) {
      [...row.cells].forEach((td, i) => {
        td.dataset.label = heads[i] || '';
      });
    }
  }
})();
