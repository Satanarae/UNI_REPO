/* =========================================================
   Electronic Components · exercises/comparators.js
   Comparators: C02 P1, C02 P2, C02 P7.
   Each exercise: g = problem text, fx = formulas, c = controls,
   run(values, ctx) = redraws the graphs and returns the readouts, s = worked answers.
   ========================================================= */
EXERCISES.push(
  {
    id: 'c2p1',
    cat: 'cmp',
    tag: 'C02 P1',
    t: 'LM393: open-collector output & pull-up',
    src: 'C02 Problem 1 · LM393 datasheet',
    g: `<p>V<sub>REF</sub> = 2.5 V (10k/10k from 5 V) on IN−, sensor V<sub>in</sub> on IN+. LM393 on 5 V, output pulled up by R<sub>P</sub> to 3.3 V into an MCU, C<sub>L</sub> = 50 pF.</p><p>Datasheet: V<sub>OL</sub> ≤ 0.4 V at 4 mA, common-mode range 0…V<sub>CC</sub>−1.5 V, response 1.3 µs.</p>`,
    fx: [
      'V<sub>in</sub> &gt; V<sub>REF</sub> → transistor off → V = 3.3 V',
      'R<sub>P,min</sub> = ' + F('3.3 − 0.4', '4 mA'),
      'I<sub>sink</sub> = (3.3 − V<sub>OL</sub>)/R<sub>P</sub>',
      't<sub>r</sub> ≈ 2.2·R<sub>P</sub>·C<sub>L</sub> <em>10–90 % rise</em>'
    ],
    c: [
      { k: 'vin', l: 'V<sub>in</sub> (sensor)', min: 0, max: 5, st: 0.05, v: 3, u: 'V' },
      {
        k: 'vr',
        l: 'V<sub>REF</sub>',
        o: [
          [2.5, '2.5 V'],
          [4, '4 V']
        ],
        v: 2.5
      },
      { k: 'rp', l: 'R<sub>P</sub>', e: [100, 47e3], v: 750, u: 'Ω' }
    ],
    np: 1,
    run(v, c) {
      const hi = v.vin > v.vr,
        cm = v.vr <= 3.5,
        is = (3.3 - 0.4) / v.rp,
        tr = 2.2 * v.rp * 50e-12;
      const ed = R => t => 3.3 * (1 - Math.exp((-t * 1e-6) / (R * 50e-12)));
      plot(c.p[0], {
        x: [0, 3],
        y: [0, 3.6],
        s: [
          { f: ed(750), c: B, d: 1, n: '750 Ω' },
          { f: ed(1e4), c: C3, d: 1, n: '10 kΩ' },
          { f: ed(v.rp), c: A, n: 'your RP' }
        ],
        leg: 1,
        hl: [
          [2.97, '90 %'],
          [0.33, '10 %']
        ],
        xl: 't (µs)',
        yl: '',
        h: 200
      });
      return [
        ['output state', cm ? (hi ? 'HIGH (off)' : 'LOW (on)') : 'undefined', 'hi'],
        ['MCU pin', cm ? (hi ? '3.3 V' : '≤ 0.4 V') : '?'],
        ['sink current', fe(is, 'A'), is > 4e-3 ? 'bad' : 'ok'],
        ['rise time', fe(tr, 's')],
        ['VREF in CM range?', cm ? 'yes (≤ 3.5 V)' : 'NO (> 3.5 V)', cm ? 'ok' : 'bad']
      ];
    },
    s: [
      [
        'Output for V<sub>in</sub> = 3 V and 2 V',
        `<p>3 V &gt; 2.5 V → the output transistor is <b>off</b>, so R<sub>P</sub> pulls the pin to <b>3.3 V (HIGH)</b>. At 2 V &lt; 2.5 V the transistor is <b>on</b> and the pin is ≈ 0 V (≤ 0.4 V, LOW).</p><p>Open collector means the output is only a switch to ground. The HIGH level comes from wherever R<sub>P</sub> is connected, not from V<sub>CC</sub>, so it works as a free level shifter (up to the pin's 36 V maximum).</p>`
      ],
      [
        'Minimum R<sub>P</sub>',
        `<p>In the LOW state the whole pull-up current flows into the transistor. <span class=r>R<sub>P</sub> ≥ (3.3 − 0.4)/4 mA = 725 Ω → 750 Ω</span>. Round <b>up</b>: a smaller value would exceed 4 mA.</p>`
      ],
      [
        '750 Ω vs 10 kΩ',
        `<p>750 Ω: I ≈ 3.9 mA, <span class=r>t<sub>r</sub> = 2.2·750·50 p = 83 ns</span>.<br>10 kΩ: I ≈ 0.29 mA, <span class=r>t<sub>r</sub> = 1.1 µs</span>.</p><p>For a slow sensor choose <b>10 kΩ</b>. It uses 13× less current, and 1.1 µs doesn't matter for a signal that changes over milliseconds (it is no slower than the comparator's own 1.3 µs).</p>`
      ],
      [
        'V<sub>REF</sub> = 4 V?',
        `<p>No. The inputs only work up to V<sub>CC</sub> − 1.5 V = 3.5 V at 25 °C, or 3.0 V over the full temperature range. 4 V is outside the common-mode range, so the output is not guaranteed. Scale both signals below 3.5 V, for example with a divider.</p>`
      ]
    ]
  },

  {
    id: 'c2p2',
    cat: 'cmp',
    tag: 'C02 P2',
    t: 'Comparator with hysteresis',
    src: 'C02 Problem 2',
    g: `<p>Non-inverting comparator, V<sub>CC</sub> = 5 V: switches HIGH above V<sub>H</sub> = 2.0 V, LOW below V<sub>L</sub> = 1.6 V. V<sub>in</sub> goes through R1 = 10 kΩ to IN+, R2 is fed back from the output, V<sub>REF</sub> on IN−.</p>`,
    fx: [
      'V<sub>+</sub> = ' +
        F('V<sub>in</sub>R<sub>2</sub> + V<sub>out</sub>R<sub>1</sub>', 'R<sub>1</sub>+R<sub>2</sub>') +
        ' <em>superposition</em>',
      'V<sub>H</sub> = V<sub>REF</sub>·' +
        F('R<sub>1</sub>+R<sub>2</sub>', 'R<sub>2</sub>') +
        ' <em>output LOW (0 V)</em>',
      'V<sub>L</sub> = ' +
        F('V<sub>REF</sub>(R<sub>1</sub>+R<sub>2</sub>) − V<sub>CC</sub>R<sub>1</sub>', 'R<sub>2</sub>') +
        ' <em>output HIGH</em>',
      'V<sub>H</sub> − V<sub>L</sub> = V<sub>CC</sub>·R<sub>1</sub>/R<sub>2</sub>'
    ],
    c: [
      { k: 'r2', l: 'R2', e: [2e4, 1e6], v: 12e4, u: 'Ω' },
      { k: 'vr', l: 'V<sub>REF</sub>', min: 1, max: 3, st: 0.005, v: 1.86, f: x => x.toFixed(3) + ' V' },
      { k: 'n', l: 'Input noise', min: 0, max: 0.3, st: 0.01, v: 0.12, u: 'V' },
      { k: 'rp', l: 'Include R<sub>P</sub> = 10 kΩ', chk: 1, v: 0 }
    ],
    np: 2,
    run(v, c) {
      const R1 = 1e4,
        R2e = v.r2 + (v.rp ? 1e4 : 0),
        VH = (v.vr * (R1 + v.r2)) / v.r2,
        VL = (v.vr * (R1 + R2e) - 5 * R1) / R2e;
      plot(c.p[0], {
        x: [0, 3],
        y: [-0.3, 5.6],
        s: [
          {
            p: [
              [0, 0],
              [VH, 0],
              [VH, 5]
            ],
            c: B,
            n: 'rising'
          },
          {
            p: [
              [3, 5],
              [VL, 5],
              [VL, 0]
            ],
            c: A,
            n: 'falling'
          }
        ],
        leg: 1,
        vl: [
          [VL, 'VL'],
          [VH, 'VH']
        ],
        xl: 'Vin (V)',
        yl: '',
        h: 190
      });
      const N = 900,
        pts = [],
        o1 = [],
        o2 = [];
      let st = 0;
      const mid = (VH + VL) / 2;
      for (let i = 0; i <= N; i++) {
        const t = (i / N) * 2,
          x =
            1.8 +
            0.45 * Math.sin(2 * Math.PI * t) +
            (v.n * (Math.sin(t * 197.3) + Math.sin(t * 331.7 + 1) + Math.sin(t * 523.1 + 2))) / 2;
        if (x > VH) st = 1;
        if (x < VL) st = 0;
        pts.push([t, x]);
        o1.push([t, st ? 5 : 0]);
        o2.push([t, x > mid ? 4.6 : 0.4]);
      }
      plot(c.p[1], {
        x: [0, 2],
        y: [-0.3, 5.6],
        s: [
          { p: o2, c: M, w: 1, n: 'no hysteresis' },
          { p: o1, c: A, n: 'with hysteresis' },
          { p: pts, c: B, w: 1.2, n: 'Vin' }
        ],
        leg: 1,
        hl: [
          [VH, '', B],
          [VL, '', A]
        ],
        xl: 'time (periods)',
        h: 190
      });
      return [
        ['VH', VH.toFixed(3) + ' V', 'hi'],
        ['VL', VL.toFixed(3) + ' V', 'hi'],
        ['width', (VH - VL).toFixed(3) + ' V'],
        ['R2/R1', (v.r2 / R1).toFixed(1)]
      ];
    },
    s: [
      [
        'V<sub>+</sub> and the thresholds',
        `<p>IN+ sits between V<sub>in</sub> (through R1) and V<sub>out</sub> (through R2). Superposition gives <span class=r>V<sub>+</sub> = (V<sub>in</sub>R2 + V<sub>out</sub>R1)/(R1+R2)</span>. Switching happens when V<sub>+</sub> = V<sub>REF</sub>.</p><p>While rising, the output is LOW (0) → <span class=r>V<sub>H</sub> = V<sub>REF</sub>(R1+R2)/R2</span>. While falling, it is HIGH (V<sub>CC</sub>) → <span class=r>V<sub>L</sub> = [V<sub>REF</sub>(R1+R2) − V<sub>CC</sub>R1]/R2</span>. Subtract: <b>V<sub>H</sub> − V<sub>L</sub> = V<sub>CC</sub>R1/R2</b>.</p>`
      ],
      [
        'R2/R1 and V<sub>REF</sub>',
        `<p>0.4 V = 5·R1/R2 → R2/R1 = 12.5 → R2 = 125 kΩ → E24 <b>120 kΩ</b> (width 0.417 V). Then <span class=r>V<sub>REF</sub> = V<sub>H</sub>·R2/(R1+R2) = 2.0·120/130 = 1.846 V</span>.</p>`
      ],
      [
        'V<sub>REF</sub> from 27 k / 16 k',
        `<p>V<sub>REF</sub> = 5·16/43 = 1.860 V. <span class=r>V<sub>H</sub> = 1.860·130/120 = 2.015 V</span>, <span class=r>V<sub>L</sub> = (1.860·130 − 50)/120 = 1.599 V</span>. Very close to the target.</p>`
      ],
      [
        'Effect of R<sub>P</sub> = 10 kΩ',
        `<p>When the output is HIGH, the 5 V reaches R2 only through R<sub>P</sub>, so effectively R2 becomes R2 + R<sub>P</sub> = 130 kΩ: <span class=r>V<sub>L</sub> = (1.860·140 − 50)/130 = 1.618 V</span>. <b>V<sub>H</sub> doesn't change</b>: when the output is LOW, the transistor pins it to 0 V whatever R<sub>P</sub> is. Tick the checkbox to see V<sub>L</sub> move.</p>`
      ]
    ]
  },

  {
    id: 'c2p7',
    cat: 'cmp',
    tag: 'C02 P7',
    t: 'Why not use an op-amp as a comparator?',
    src: 'C02 Problem 7',
    g: `<p>The input steps across the threshold at t = 0. Compare an LM393 (pull-up to 5 V) with an LM741 running open-loop on ±15 V (SR = 0.5 V/µs, swing ±13 V).</p>`,
    fx: ['t<sub>swing</sub> = ΔV / SR = 26 V / (0.5 V/µs)', 'LM393 response ≈ 1.3 µs'],
    c: [{ k: 'sr', l: 'Slew rate', min: 0.1, max: 2, st: 0.1, v: 0.5, u: 'V/µs' }],
    np: 1,
    run(v, c) {
      const ts = 26 / v.sr;
      plot(c.p[0], {
        x: [0, 60],
        y: [-14, 14],
        s: [
          { f: t => (t < 1.3 ? 0 : 5), c: B, n: 'LM393 (pull-up 5 V)' },
          { f: t => clamp(-13 + v.sr * t, -13, 13), c: A, n: 'LM741' }
        ],
        leg: 1,
        hl: [
          [5, '5 V logic', M],
          [0, '', M]
        ],
        xl: 't (µs)',
        yl: '',
        h: 200
      });
      return [
        ['741 swing time', fe(ts * 1e-6, 's'), 'hi'],
        ['vs LM393', (ts / 1.3).toFixed(0) + ' × slower']
      ];
    },
    s: [
      [
        'Swing time',
        `<p><span class=r>26 V / 0.5 V/µs = 52 µs</span> against 1.3 µs for the LM393, which is about <b>40× slower</b>. An op-amp is built to be stable with feedback, not fast open-loop.</p>`
      ],
      [
        'Two more reasons',
        `<p>(1) The output swings to <b>±13 V</b>. −13 V and +13 V would destroy a 3.3/5 V logic input, and the output never reaches clean logic levels or 0 V. (2) There is <b>no open-collector</b> output, so it can't be pulled to the logic rail. A slow edge also sits in the undefined logic zone for tens of µs and can cause multiple toggles. Op-amps also recover slowly from saturation.</p>`
      ]
    ]
  }
);
