/* =========================================================
   Electronics 2 · logic-tool.js
   1. Gate tester: toggle inputs A and B, read every gate.
   2. Karnaugh map minimiser for 2, 3 or 4 variables.
      Click a cell to cycle 0 → 1 → X (don't care) → 0, or type
      minterms. Prime implicants come from Quine–McCluskey;
      the smallest cover is found by trying every combination
      (at most 4 variables, so this is instant).
   ========================================================= */
(function () {
  const $ = id => document.getElementById(id);

  /* ---------- 1. gate tester ---------- */
  const inp = { A: 0, B: 0 };
  const GATES = [
    ['NOT A', a => 1 - a],
    ['AND', (a, b) => a & b],
    ['OR', (a, b) => a | b],
    ['NAND', (a, b) => 1 - (a & b)],
    ['NOR', (a, b) => 1 - (a | b)],
    ['XOR', (a, b) => a ^ b],
    ['XNOR', (a, b) => 1 - (a ^ b)]
  ];
  function gates() {
    for (const k of ['A', 'B']) {
      const b = $('g-' + k);
      b.textContent = `${k} = ${inp[k]}`;
      b.setAttribute('aria-pressed', String(!!inp[k]));
    }
    $('g-out').innerHTML = GATES.map(([n, f]) => {
      const v = f(inp.A, inp.B);
      return `<div class="${v ? 'hi' : ''}"><span>${n}</span><b>${v}</b></div>`;
    }).join('');
  }
  ['A', 'B'].forEach(k =>
    $('g-' + k).addEventListener('click', () => {
      inp[k] ^= 1;
      gates();
    })
  );
  gates();

  /* ---------- 2. Karnaugh map ---------- */
  const GRAY = { 1: [0, 1], 2: [0, 1, 3, 2] };
  const NAMES = ['A', 'B', 'C', 'D'];
  let nv = 4,
    cells = new Array(16).fill(0); // 0, 1 or 2 (= don't care)

  // layout: rows use the first half of the variables, columns the rest
  const layout = () => {
    const rv = Math.floor(nv / 2),
      cv = nv - rv;
    return { rv, cv, rows: GRAY[rv] || [0], cols: GRAY[cv] };
  };
  const bits = (v, n) => v.toString(2).padStart(n, '0');

  function drawMap() {
    const { rv, cv, rows, cols } = layout();
    const rl = NAMES.slice(0, rv).join(''),
      cl = NAMES.slice(rv, nv).join('');
    let h = `<table class="kmap"><tr><th class="corner">${rl}\\${cl}</th>${cols.map(c => `<th>${bits(c, cv)}</th>`).join('')}</tr>`;
    for (const r of rows) {
      h += `<tr><th>${rv ? bits(r, rv) : ''}</th>`;
      for (const c of cols) {
        const m = (r << cv) | c;
        const v = cells[m];
        h += `<td><button type="button" data-m="${m}" class="v${v}" aria-label="minterm ${m}">${v === 2 ? 'X' : v}<small>m${m}</small></button></td>`;
      }
      h += '</tr>';
    }
    $('km-map').innerHTML = h + '</table>';
  }

  /* Quine–McCluskey: implicants as [value, mask] where mask bits are "don't matter" */
  function primes(terms) {
    let groups = terms.map(t => [t, 0]);
    const result = [];
    while (groups.length) {
      const next = new Map(),
        used = new Set();
      for (let i = 0; i < groups.length; i++) {
        for (let j = i + 1; j < groups.length; j++) {
          const [v1, m1] = groups[i],
            [v2, m2] = groups[j];
          if (m1 !== m2) continue;
          const d = v1 ^ v2;
          if (d && !(d & (d - 1))) {
            // differ in exactly one bit
            const key = (v1 & ~d) + ',' + (m1 | d);
            next.set(key, [v1 & ~d, m1 | d]);
            used.add(i);
            used.add(j);
          }
        }
      }
      groups.forEach((g, i) => {
        if (!used.has(i)) result.push(g);
      });
      groups = [...next.values()];
    }
    const seen = new Set();
    return result.filter(([v, m]) => {
      const k = v + ',' + m;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }
  const covers = ([v, m], t) => (t & ~m) === v;
  const literals = ([, m]) => nv - m.toString(2).split('1').length + 1;
  const term = ([v, m], comp) => {
    let s = '';
    for (let i = 0; i < nv; i++) {
      const bit = 1 << (nv - 1 - i);
      if (m & bit) continue;
      const one = !!(v & bit);
      s += comp ? (s ? ' + ' : '') + NAMES[i] + (one ? '′' : '') : NAMES[i] + (one ? '' : '′');
    }
    return comp ? '(' + (s || '0') + ')' : s || '1';
  };

  // smallest set of primes covering every required term; ties: fewest literals
  function minimise(ones, dcs) {
    if (!ones.length) return [];
    const P = primes([...ones, ...dcs]);
    let best = null;
    const k = P.length;
    for (let size = 1; size <= k && !best; size++) {
      const idx = [...Array(size).keys()];
      while (true) {
        const pick = idx.map(i => P[i]);
        if (ones.every(t => pick.some(p => covers(p, t)))) {
          const cost = pick.reduce((s, p) => s + literals(p), 0);
          if (!best || cost < best.cost) best = { pick, cost };
        }
        let i = size - 1;
        while (i >= 0 && idx[i] === k - size + i) i--;
        if (i < 0) break;
        idx[i]++;
        for (let j = i + 1; j < size; j++) idx[j] = idx[j - 1] + 1;
      }
    }
    return best.pick;
  }

  // f = ( (P1)′ · (P2)′ · … )′ : one NAND per product term, then one NAND to combine
  function nand(ones, dcs, n) {
    if (!ones.length || ones.length + dcs.length === n) return '–';
    return (
      'f = ( ' +
      minimise(ones, dcs)
        .map(p => '(' + term(p) + ')′')
        .join(' · ') +
      ' )′'
    );
  }

  function solve() {
    const n = 1 << nv,
      all = [...Array(n).keys()];
    const ones = all.filter(m => cells[m] === 1),
      dcs = all.filter(m => cells[m] === 2),
      zeros = all.filter(m => cells[m] === 0);
    const sop =
      ones.length === 0
        ? '0'
        : ones.length + dcs.length === n
          ? '1'
          : minimise(ones, dcs)
              .map(p => term(p))
              .join(' + ');
    const pos =
      zeros.length === 0
        ? '1'
        : zeros.length + dcs.length === n
          ? '0'
          : minimise(zeros, dcs)
              .map(p => term(p, true))
              .join('');
    const vars = NAMES.slice(0, nv).join(', ');
    $('km-out').innerHTML = [
      [
        'Minterms',
        `f(${vars}) = Σm(${ones.join(', ') || '–'})${dcs.length ? ` + d(${dcs.join(', ')})` : ''}`
      ],
      ['Minimal SOP (groups of 1s)', `f = ${sop}`],
      ['Minimal POS (groups of 0s)', `f = ${pos}`],
      ['NAND–NAND form', nand(ones, dcs, n)]
    ]
      .map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`)
      .join('');
  }

  function refresh() {
    drawMap();
    solve();
  }

  $('km-map').addEventListener('click', e => {
    const b = e.target.closest('button[data-m]');
    if (!b) return;
    const m = +b.dataset.m;
    cells[m] = (cells[m] + 1) % 3;
    refresh();
  });
  document.querySelectorAll('#km-vars button').forEach(btn =>
    btn.addEventListener('click', () => {
      nv = +btn.dataset.n;
      cells = new Array(16).fill(0);
      document
        .querySelectorAll('#km-vars button')
        .forEach(x => x.setAttribute('aria-pressed', String(x === btn)));
      $('km-list').value = '';
      refresh();
    })
  );
  $('km-list').addEventListener('input', () => {
    cells = new Array(16).fill(0);
    for (const s of $('km-list').value.split(/[^0-9]+/)) {
      const m = parseInt(s, 10);
      if (!isNaN(m) && m < 1 << nv) cells[m] = 1;
    }
    refresh();
  });
  $('km-clear').addEventListener('click', () => {
    cells = new Array(16).fill(0);
    $('km-list').value = '';
    refresh();
  });

  // start with an example: the 4-variable function Σm(0,2,5,7,8,10,13,15) = B′D′ + BD
  [0, 2, 5, 7, 8, 10, 13, 15].forEach(m => {
    cells[m] = 1;
  });
  $('km-list').value = '0, 2, 5, 7, 8, 10, 13, 15';
  refresh();
})();
