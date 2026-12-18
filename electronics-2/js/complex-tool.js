/* =========================================================
   Electronics 2 · complex-tool.js
   Rectangular ⇄ polar converter with a live complex plane.
   Type into either side; the other side and the drawing follow.
   ========================================================= */
(function () {
  const $ = id => document.getElementById(id);
  const fmt = v => (Math.abs(v) < 1e-12 ? 0 : +v.toPrecision(6)).toString();
  let unit = 'deg';

  function draw(a, b) {
    const r = Math.hypot(a, b),
      m = Math.max(1, Math.abs(a), Math.abs(b)) * 1.3;
    const ticks = [-m, -m / 2, m / 2, m].map(v => +v.toPrecision(2));
    const phi = Math.atan2(b, a);
    // arc for the angle, drawn as a short polyline
    const arc = Array.from({ length: 31 }, (_, k) => {
      const t = (phi * k) / 30,
        rr = Math.min(r, m) * 0.28;
      return [rr * Math.cos(t), rr * Math.sin(t)];
    });
    $('cx-plane').innerHTML = plot({
      w: 420,
      h: 420,
      x: [-m, m],
      y: [-m, m],
      xt: ticks,
      yt: ticks,
      xlabel: 'Re',
      ylabel: 'Im',
      lines: [
        {
          pts: [
            [0, 0],
            [a, b]
          ],
          color: COL.accent,
          width: 2.6
        },
        {
          pts: [
            [a, 0],
            [a, b]
          ],
          color: COL.blue,
          dash: '4 3',
          width: 1.4
        },
        {
          pts: [
            [0, b],
            [a, b]
          ],
          color: COL.blue,
          dash: '4 3',
          width: 1.4
        },
        {
          pts: [
            [0, 0],
            [a, -b]
          ],
          color: COL.muted,
          dash: '2 4',
          width: 1.2
        },
        { pts: arc, color: COL.ink, width: 1.2 }
      ],
      dots: [
        [a, b, 'z'],
        [a, -b, 'z*', COL.muted]
      ]
    });
  }

  function fromRect() {
    const a = parseFloat($('cx-a').value) || 0,
      b = parseFloat($('cx-b').value) || 0;
    const r = Math.hypot(a, b),
      phi = Math.atan2(b, a);
    $('cx-r').value = fmt(r);
    $('cx-phi').value = fmt(unit === 'deg' ? (phi * 180) / Math.PI : phi);
    show(a, b);
  }
  function fromPolar() {
    const r = parseFloat($('cx-r').value) || 0,
      p = parseFloat($('cx-phi').value) || 0;
    const phi = unit === 'deg' ? (p * Math.PI) / 180 : p;
    const a = r * Math.cos(phi),
      b = r * Math.sin(phi);
    $('cx-a').value = fmt(a);
    $('cx-b').value = fmt(b);
    show(a, b);
  }
  function show(a, b) {
    const r = Math.hypot(a, b),
      phi = Math.atan2(b, a),
      deg = (phi * 180) / Math.PI;
    const q =
      a === 0 && b === 0
        ? 'origin'
        : a > 0
          ? 'a > 0: φ = arctan(b/a)'
          : a < 0 && b >= 0
            ? 'a < 0, b ≥ 0: φ = arctan(b/a) + 180°'
            : a < 0
              ? 'a < 0, b < 0: φ = arctan(b/a) − 180°'
              : b > 0
                ? 'a = 0, b > 0: φ = +90°'
                : 'a = 0, b < 0: φ = −90°';
    const inv = r ? `${fmt(a / (r * r))} ${b > 0 ? '−' : '+'} j${fmt(Math.abs(b) / (r * r))}` : '∞';
    $('cx-out').innerHTML = [
      ['Rectangular', `${fmt(a)} ${b < 0 ? '−' : '+'} j${fmt(Math.abs(b))}`],
      ['Polar', `${fmt(r)} ∠ ${fmt(deg)}°`],
      ['Exponential', `${fmt(r)}·e<sup>j${fmt(phi)}</sup>  (φ in rad)`],
      ['Angle rule used', q],
      ['Conjugate z*', `${fmt(a)} ${b > 0 ? '−' : '+'} j${fmt(Math.abs(b))}  =  ${fmt(r)} ∠ ${fmt(-deg)}°`],
      ['1 / z', `${inv}  =  ${r ? fmt(1 / r) : '∞'} ∠ ${fmt(-deg)}°`]
    ]
      .map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`)
      .join('');
    draw(a, b);
  }

  $('cx-a').addEventListener('input', fromRect);
  $('cx-b').addEventListener('input', fromRect);
  $('cx-r').addEventListener('input', fromPolar);
  $('cx-phi').addEventListener('input', fromPolar);
  document.querySelectorAll('#cx-unit button').forEach(btn =>
    btn.addEventListener('click', () => {
      unit = btn.dataset.unit;
      document
        .querySelectorAll('#cx-unit button')
        .forEach(x => x.setAttribute('aria-pressed', String(x === btn)));
      $('cx-phi-label').textContent = unit === 'deg' ? 'φ (degrees)' : 'φ (radians)';
      fromRect();
    })
  );
  fromRect();
})();
