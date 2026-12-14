/* =========================================================
   Electronic Technology · colour-code.js
   Resistor colour code: build 4- and 5-band resistors, or drill reading them.
   ========================================================= */
(function () {
  /* ---------- resistor ---------- */
  const COL = [
    ['Black', '#141414', 0, 1, null],
    ['Brown', '#7a3f1e', 1, 10, 1],
    ['Red', '#d62a2a', 2, 100, 2],
    ['Orange', '#f07a12', 3, 1e3, null],
    ['Yellow', '#f2d01b', 4, 1e4, null],
    ['Green', '#2e9e48', 5, 1e5, 0.5],
    ['Blue', '#2d5fd6', 6, 1e6, 0.25],
    ['Violet', '#8b3fc9', 7, 1e7, 0.1],
    ['Grey', '#8c8c92', 8, 1e8, 0.05],
    ['White', '#f2f2f2', 9, 1e9, null],
    ['Gold', '#c9a43b', null, 0.1, 5],
    ['Silver', '#c4c4cc', null, 0.01, 10]
  ];
  let RB = { n: 4, b: [4, 7, 2, 10], b5: [6, 3, 4, 2, 7], drill: null };
  const fmtR = v => {
    const u = [
      [1e9, 'G'],
      [1e6, 'M'],
      [1e3, 'k'],
      [1, '']
    ];
    for (const [d, s] of u)
      if (v >= d || d === 1) {
        let x = +(v / d).toPrecision(4);
        return {
          v: x + ' ' + s + 'Ω',
          code: String(x).replace('.', s || 'R') + (Number.isInteger(x) ? s || 'R' : '')
        };
      }
  };
  function rCalc(b, n) {
    const dg = b.slice(0, n - 2).map(i => COL[i][2]);
    const base = +dg.join('');
    return { v: base * COL[b[n - 2]][3], t: COL[b[n - 1]][4], dg };
  }
  function rCode(v) {
    const f = fmtR(v);
    let c = f.code;
    if (/[RkMG]$/.test(c) && !c.slice(0, -1).match(/[RkMG]/)) c = c;
    return c;
  }
  function rSvg(b, n) {
    const W = 600,
      xs = n === 4 ? [200, 250, 300, 400] : [185, 228, 271, 314, 410];
    return `<defs><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d2ab"/><stop offset=".5" stop-color="#c9a77a"/><stop offset="1" stop-color="#9c7c55"/></linearGradient><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient><linearGradient id="wr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8d8de"/><stop offset="1" stop-color="#7d7d86"/></linearGradient><clipPath id="cl"><path d="M150 60 Q150 40 175 40 H205 Q225 40 235 52 H365 Q375 40 395 40 H425 Q450 40 450 60 V130 Q450 150 425 150 H395 Q375 150 365 138 H235 Q225 150 205 150 H175 Q150 150 150 130Z"/></clipPath></defs>
 <rect x="20" y="91" width="140" height="8" rx="4" fill="url(#wr)"/><rect x="440" y="91" width="140" height="8" rx="4" fill="url(#wr)"/>
 <ellipse cx="300" cy="168" rx="150" ry="8" fill="#000" opacity=".5"/>
 <g clip-path="url(#cl)"><rect x="140" y="30" width="320" height="130" fill="url(#bd)"/>${b
   .slice(0, n)
   .map(
     (c, i) =>
       `<rect x="${xs[i] - (i === n - 1 ? 14 : 12)}" y="30" width="${i === n - 1 ? 28 : 24}" height="130" fill="${COL[c][1]}"/>`
   )
   .join('')}<rect x="140" y="30" width="320" height="130" fill="url(#sh)"/></g>`;
  }
  function rBands() {
    const n = RB.n,
      b = n === 4 ? RB.b : RB.b5;
    const names =
      n === 4
        ? ['1st digit', '2nd digit', 'Multiplier', 'Tolerance']
        : ['1st digit', '2nd digit', '3rd digit', 'Multiplier', 'Tolerance'];
    $('#bands').innerHTML = names
      .map((nm, k) => {
        const kind = k < n - 2 ? 'd' : k === n - 2 ? 'm' : 't';
        return `<div class="bandrow"><label>${nm}: <b style="color:var(--ink)">${COL[b[k]][0]}</b></label><div class="sw">${COL.map(
          (c, i) => {
            const ok =
              kind === 'd'
                ? c[2] != null
                : kind === 'm'
                  ? c[3] != null && !(i === 8 || i === 9)
                  : c[4] != null;
            return `<button style="background:${c[1]}${i === 0 ? ';box-shadow:inset 0 0 0 1px #444' : ''}" data-k="${k}" data-c="${i}" title="${c[0]}" aria-label="${nm} ${c[0]}"${ok ? '' : ' disabled'} class="${b[k] === i ? 'on' : ''}"></button>`;
          }
        ).join('')}</div></div>`;
      })
      .join('');
  }
  function rDraw() {
    const n = RB.n,
      b = RB.drill ? RB.drill.b : n === 4 ? RB.b : RB.b5;
    $('#rsvg').innerHTML = rSvg(b, n);
    if (RB.drill) {
      $('#rv').textContent = '?';
      $('#rsub').textContent = 'What is this resistor?';
      return;
    }
    const r = rCalc(b, n);
    $('#rv').textContent = fmtR(r.v).v + ' ±' + r.t + '%';
    $('#rsub').textContent =
      `${r.dg.join('')} × ${COL[b[n - 2]][3] >= 1 ? COL[b[n - 2]][3].toLocaleString('en') : COL[b[n - 2]][3]} = ${+r.v.toPrecision(6)} Ω, written ${rCode(r.v)}`;
  }
  function rDrillNew() {
    const n = RB.n,
      dig = () => 1 + Math.floor(Math.random() * 9),
      d0 = () => Math.floor(Math.random() * 10);
    const b =
      n === 4
        ? [dig(), d0(), Math.floor(Math.random() * 7), shuf([1, 2, 10, 11])[0]]
        : [dig(), d0(), d0(), Math.floor(Math.random() * 5), shuf([1, 2, 5, 6, 7])[0]];
    RB.drill = { b, ok: 0, tot: RB.drill ? RB.drill.tot : 0, sc: RB.drill ? RB.drill.sc : 0 };
    $('#drill').innerHTML =
      `<div class="row" style="margin-top:6px"><input type="text" id="dv" placeholder="Value in ohms, e.g. 4.7k or 4700" aria-label="Your reading" style="flex:1;min-width:180px"><input type="text" id="dt" placeholder="Tol. %" aria-label="Tolerance percent" style="width:100px"><button class="btn accent" id="dchk">Check</button></div><p class="small" id="dres" style="margin:10px 0 0">Score ${RB.drill.sc}/${RB.drill.tot}</p>`;
    rDraw();
  }
  const parseR = s => {
    s = s
      .trim()
      .toLowerCase()
      .replace(/ω|ohms?|\s/g, '')
      .replace(',', '.');
    const m = s.match(/^(\d*\.?\d*)([rkmg]?)(\d*)$/);
    if (!m || !(m[1] || m[3])) return NaN;
    const mul = { '': 1, r: 1, k: 1e3, m: 1e6, g: 1e9 }[m[2]];
    return parseFloat((m[1] || '0') + (m[3] ? '.' + m[3] : '')) * mul;
  };
  $('#bands').addEventListener('click', e => {
    const b = e.target.closest('button[data-k]');
    if (!b || RB.drill) return;
    (RB.n === 4 ? RB.b : RB.b5)[+b.dataset.k] = +b.dataset.c;
    rBands();
    rDraw();
  });
  const setMode = n => {
    RB.n = n;
    $('#m4').classList.toggle('on', n === 4);
    $('#m5').classList.toggle('on', n === 5);
    if (RB.drill) rDrillNew();
    else {
      rBands();
      rDraw();
    }
  };
  $('#m4').onclick = () => setMode(4);
  $('#m5').onclick = () => setMode(5);
  $('#mdrill').onclick = () => {
    if (RB.drill) {
      RB.drill = null;
      $('#drill').innerHTML = '';
      $('#mdrill').classList.remove('on');
      $('#bands').style.opacity = 1;
      rBands();
      rDraw();
    } else {
      $('#mdrill').classList.add('on');
      $('#bands').style.opacity = 0.35;
      rDrillNew();
    }
  };
  $('#drill').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'dchk') {
      const D = RB.drill,
        r = rCalc(D.b, RB.n),
        v = parseR($('#dv').value),
        t = parseFloat($('#dt').value);
      const okv = Math.abs(v - r.v) <= r.v * 1e-6,
        okt = t === r.t;
      D.tot++;
      if (okv && okt) D.sc++;
      $('#dres').innerHTML =
        `<span style="color:${okv && okt ? 'var(--ok)' : 'var(--bad)'}">${okv && okt ? 'Correct' : 'Not quite'}</span>: ${D.b
          .slice(0, RB.n)
          .map(i => COL[i][0])
          .join(
            ', '
          )} = <b>${fmtR(r.v).v} ±${r.t}%</b>. Score ${D.sc}/${D.tot} <button class="btn" id="dnext" style="margin-left:8px">Next resistor</button>`;
      $('#rv').textContent = fmtR(r.v).v + ' ±' + r.t + '%';
    }
    if (b.id === 'dnext') rDrillNew();
  });
  $('#drill').addEventListener('keydown', e => {
    if (e.key === 'Enter' && $('#dchk')) $('#dchk').click();
  });
  $('#rhow').innerHTML = Q[16].a;

  rBands();
  rDraw();
})();
