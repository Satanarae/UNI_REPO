/* =========================================================
   Electronics 2 · fourier-tool.js
   Fourier synthesiser: pick a waveform, choose how many
   harmonics to add, and compare the partial sum with the
   ideal waveform and its amplitude spectrum.
   All waveforms have amplitude 1 and period T = 1.
   Each waveform gives:  ideal f(t),  A0 (mean),
   coef(n) -> [a_n, b_n] for a_n cos(nω₀t) + b_n sin(nω₀t),
   rms of the ideal wave (for the Parseval check).
   ========================================================= */
(function () {
  const $ = id => document.getElementById(id);
  const PI = Math.PI,
    frac = t => t - Math.floor(t);
  let duty = 0.25;

  const WAVES = {
    square: {
      name: 'Square ±1 (odd)',
      f: t => (frac(t) < 0.5 ? 1 : -1),
      A0: () => 0,
      coef: n => [0, n % 2 ? 4 / (n * PI) : 0],
      rms: () => 1
    },
    triangle: {
      name: 'Triangle ±1 (even)',
      f: t => {
        const u = frac(t + 0.5) - 0.5;
        return 1 - 4 * Math.abs(u);
      },
      A0: () => 0,
      coef: n => [n % 2 ? 8 / (PI * PI * n * n) : 0, 0],
      rms: () => 1 / Math.sqrt(3)
    },
    sawtooth: {
      name: 'Sawtooth −1…1 (odd)',
      f: t => 2 * (frac(t + 0.5) - 0.5),
      A0: () => 0,
      coef: n => [0, (n % 2 ? 2 : -2) / (n * PI)],
      rms: () => 1 / Math.sqrt(3)
    },
    half: {
      name: 'Half-wave rectified sine',
      f: t => Math.max(0, Math.sin(2 * PI * t)),
      A0: () => 1 / PI,
      coef: n => (n === 1 ? [0, 0.5] : n % 2 ? [0, 0] : [-2 / (PI * (n * n - 1)), 0]),
      rms: () => 0.5
    },
    full: {
      name: 'Full-wave rectified sine',
      f: t => Math.abs(Math.sin(2 * PI * t)),
      A0: () => 2 / PI,
      coef: n => (n % 2 ? [0, 0] : [-4 / (PI * (n * n - 1)), 0]),
      rms: () => 1 / Math.SQRT2
    },
    pulse: {
      name: 'Pulse train 0/1, duty τ/T',
      f: t => (Math.abs(frac(t + 0.5) - 0.5) < duty / 2 ? 1 : 0),
      A0: () => duty,
      coef: n => [(2 / (n * PI)) * Math.sin(n * PI * duty), 0],
      rms: () => Math.sqrt(duty)
    }
  };

  $('fs-wave').innerHTML = Object.entries(WAVES)
    .map(([k, w]) => `<option value="${k}">${w.name}</option>`)
    .join('');

  function update() {
    const w = WAVES[$('fs-wave').value];
    const N = +$('fs-n').value;
    duty = +$('fs-duty').value / 100;
    $('fs-n-v').textContent = N;
    $('fs-duty-v').textContent = Math.round(duty * 100) + ' %';
    $('fs-duty-row').hidden = $('fs-wave').value !== 'pulse';

    const terms = Array.from({ length: N }, (_, k) => [k + 1, ...w.coef(k + 1)]);
    const sum = t =>
      w.A0() +
      terms.reduce((s, [n, a, b]) => s + a * Math.cos(2 * PI * n * t) + b * Math.sin(2 * PI * n * t), 0);

    $('fs-wave-plot').innerHTML = plot({
      x: [-1, 1],
      y: [-1.45, 1.45],
      xt: [-1, -0.5, 0.5, 1],
      yt: [-1, 1],
      xf: v => v + 'T',
      xlabel: 't',
      lines: [
        { f: w.f, color: COL.muted, width: 1.4, dash: '5 4', n: 800, label: 'ideal' },
        { f: sum, color: COL.accent, n: 900, label: `sum of ${N} harmonic${N > 1 ? 's' : ''}` }
      ]
    });

    const amps = [[0, Math.abs(w.A0())], ...terms.map(([n, a, b]) => [n, Math.hypot(a, b)])];
    const maxA = Math.max(...amps.map(x => x[1]), 0.1);
    $('fs-spec-plot').innerHTML = plot({
      h: 230,
      x: [-0.6, N + 0.6],
      y: [0, maxA * 1.15],
      xt: amps.filter(([n]) => n <= 10 || n % 5 === 0).map(x => x[0]),
      yt: [+(maxA / 2).toPrecision(2), +maxA.toPrecision(2)],
      xlabel: 'harmonic n',
      ylabel: 'A_n',
      stems: [{ pts: amps.filter(x => x[1] > 1e-9) }]
    });

    // Parseval: rms² = A0² + ½ ΣA_n²
    const rmsSum = Math.sqrt(w.A0() ** 2 + amps.slice(1).reduce((s, [, A]) => s + (A * A) / 2, 0));
    const rmsIdeal = w.rms();
    $('fs-out').innerHTML = [
      ['A₀ (mean value)', w.A0().toFixed(4)],
      ['A₁ (fundamental)', (amps[1] ? amps[1][1] : 0).toFixed(4)],
      ['rms of ideal wave', rmsIdeal.toFixed(4)],
      ['rms of the partial sum', rmsSum.toFixed(4)],
      ['power captured', ((100 * rmsSum ** 2) / rmsIdeal ** 2).toFixed(2) + ' %']
    ]
      .map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`)
      .join('');
  }

  ['fs-wave', 'fs-n', 'fs-duty'].forEach(id => $(id).addEventListener('input', update));
  update();
})();
