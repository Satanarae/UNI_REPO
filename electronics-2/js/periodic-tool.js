/* =========================================================
   Electronics 2 · periodic-tool.js
   A square wave ±E through an RC filter, solved the way the
   syllabus asks: split the input into harmonics, pass each one
   through H(jnω₀), add the outputs back in the time domain.
   ========================================================= */
(function () {
  const $ = id => document.getElementById(id);
  const PI = Math.PI,
    N = 151; // odd harmonics up to 151 are plenty for the drawing

  function update() {
    const k = Math.pow(10, +$('pe-k').value); // k = ω₀τ, set on a log slider
    const hp = $('pe-type').value === 'hp';
    $('pe-k-v').textContent = k < 1 ? k.toFixed(2) : k.toFixed(1);

    // H(jnω₀) for the chosen filter, as [magnitude, phase]
    const H = n => {
      const x = n * k;
      const mag = hp ? x / Math.sqrt(1 + x * x) : 1 / Math.sqrt(1 + x * x);
      const ph = hp ? PI / 2 - Math.atan(x) : -Math.atan(x);
      return [mag, ph];
    };
    const harm = [];
    for (let n = 1; n <= N; n += 2) {
      const [m, p] = H(n);
      harm.push({ n, bin: 4 / (n * PI), m, p });
    }

    const uin = t => (t - Math.floor(t) < 0.5 ? 1 : -1);
    const uout = t => harm.reduce((s, h) => s + h.bin * h.m * Math.sin(2 * PI * h.n * t + h.p), 0);

    $('pe-plot').innerHTML = plot({
      x: [0, 2],
      y: [-1.5, 1.5],
      xt: [0.5, 1, 1.5, 2],
      yt: [-1, 1],
      xf: v => v + 'T',
      yf: v => v + 'E',
      xlabel: 't',
      lines: [
        { f: uin, color: COL.muted, dash: '5 4', width: 1.4, n: 800, label: 'input u₁' },
        { f: uout, color: COL.accent, n: 700, label: 'output u₂' }
      ]
    });

    // table of the first harmonics
    $('pe-table').innerHTML =
      '<tr><th>n</th><th>U₁ₙ (peak)</th><th>|H(jnω₀)|</th><th>arg H</th><th>U₂ₙ (peak)</th></tr>' +
      harm
        .slice(0, 5)
        .map(
          h =>
            `<tr><td>${h.n}</td><td>${h.bin.toFixed(4)}E</td><td>${h.m.toFixed(4)}</td><td>${((h.p * 180) / PI).toFixed(1)}°</td><td>${(h.bin * h.m).toFixed(4)}E</td></tr>`
        )
        .join('');

    // Parseval: rms² = Σ (U_n/√2)²;  THD = √(Σ_{n≥3} U_n²) / U_1
    const rms = Math.sqrt(harm.reduce((s, h) => s + (h.bin * h.m) ** 2 / 2, 0));
    const u1 = harm[0].bin * harm[0].m;
    const thd = Math.sqrt(harm.slice(1).reduce((s, h) => s + (h.bin * h.m) ** 2, 0)) / u1;
    $('pe-out').innerHTML = [
      ['ω₀τ', k.toFixed(3)],
      ['output rms', rms.toFixed(4) + ' E'],
      ['input rms', '1.0000 E'],
      ['THD of output', (100 * thd).toFixed(1) + ' %'],
      ['THD of input', '48.3 %']
    ]
      .map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`)
      .join('');
  }

  ['pe-k', 'pe-type'].forEach(id => $(id).addEventListener('input', update));
  update();
})();
