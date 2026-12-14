/* =========================================================
   Electronic Components · exercises/rc-timing.js
   Capacitors & RC timing: C02 P5, C02 P6, C02 P8.
   Each exercise: g = problem text, fx = formulas, c = controls,
   run(values, ctx) = redraws the graphs and returns the readouts, s = worked answers.
   ========================================================= */
EXERCISES.push(
  {
    id: 'c2p5',
    cat: 'rc',
    tag: 'C02 P5',
    t: 'Charging C through a resistor network',
    src: 'C02 Problem 5',
    g: `<p>12 V → switch → R1 = 10 k → node; R2 = 10 k to ground; R3 = 4.7 k → node 2; R4 = 15 k to ground; C = 22 µF across R4. C starts empty, switch closes at t = 0.</p>`,
    fx: [
      'Step 1: 12 V, R1, R2 → 6 V behind 5 kΩ',
      'Step 2: + R3 in series → 6 V behind 9.7 kΩ',
      'Step 3: ∥ R4 → V<sub>th</sub> = 6·' + F('15', '9.7+15') + ' , R<sub>th</sub> = 9.7k∥15k',
      'u<sub>C</sub>(t) = V<sub>th</sub>(1 − e<sup>−t/τ</sup>) , τ = R<sub>th</sub>C',
      't<sub>98%</sub> = τ·ln 50 ≈ 3.9τ , W = ½CU²'
    ],
    c: [{ k: 't', l: 'Time t', min: 0, max: 1, st: 0.005, v: 0.1, f: x => x.toFixed(3) + ' s' }],
    np: 1,
    run(v, c) {
      const vt = (6 * 15) / 24.7,
        rt = (9.7e3 * 15e3) / 24.7e3,
        tau = rt * 22e-6,
        uc = vt * (1 - Math.exp(-v.t / tau)),
        ud = vt * Math.exp(-v.t / tau);
      plot(c.p[0], {
        x: [0, 1],
        y: [0, 4],
        s: [
          { f: t => vt * (1 - Math.exp(-t / tau)), c: A, n: 'charging' },
          { f: t => vt * Math.exp(-t / tau), c: B, d: 1, n: 'discharging (source shorted)' }
        ],
        leg: 1,
        hl: [
          [vt, 'Vth 3.64 V'],
          [1, '1 V', B]
        ],
        vl: [
          [tau, 'τ'],
          [tau * Math.log(50), '98 %']
        ],
        dt: [
          [v.t, uc, A],
          [v.t, ud, B]
        ],
        xl: 't (s)',
        yl: '',
        h: 220
      });
      return [
        ['Vth', fe(vt, 'V')],
        ['Rth', fe(rt, 'Ω')],
        ['τ', fe(tau, 's')],
        ['uC charging', fe(uc, 'V'), 'hi'],
        ['charging current', fe((vt - uc) / rt, 'A')],
        ['uC discharging', fe(ud, 'V')]
      ];
    },
    s: [
      [
        'Thévenin equivalent',
        `<p>Reduce from the source towards C. 12 V with R1/R2 → 6 V behind 10∥10 = 5 kΩ. Add R3 in series → 9.7 kΩ. R4 is in parallel with the output: <span class=r>V<sub>th</sub> = 6·15/24.7 = 3.64 V</span>, <span class=r>R<sub>th</sub> = 9.7∥15 = 5.89 kΩ</span>. Equivalent: 3.64 V — 5.89 kΩ — 22 µF.</p>`
      ],
      [
        'u<sub>C</sub>(t) and its parameters',
        `<p><span class=r>u<sub>C</sub>(t) = 3.64(1 − e<sup>−t/τ</sup>)</span>, <span class=r>τ = 5.89 k·22 µ = 0.130 s</span>. Final voltage 3.64 V, not 12 V, because the network divides. The current is largest at t = 0, when C acts as a short: <span class=r>I<sub>max</sub> = 3.64/5.89 k = 0.62 mA</span>. It is >98 % charged after <span class=r>τ·ln 50 = 0.51 s</span> (≈ 4τ).</p>`
      ],
      ['u<sub>C</sub> at 0.1 s', `<p><span class=r>3.64·(1 − e<sup>−0.1/0.130</sup>) = 1.96 V</span>.</p>`],
      [
        'Discharge and energy',
        `<p>With the source shorted, C sees the same network, so the same R<sub>th</sub> and τ, but V<sub>th</sub> = 0: u<sub>C</sub> = 3.64·e<sup>−t/τ</sup>. It reaches 1 V at <span class=r>t = τ·ln(3.64/1) = 0.168 s</span>. Stored energy <span class=r>W = ½·22 µF·3.64² = 146 µJ</span>.</p>`
      ]
    ]
  },

  {
    id: 'c2p6',
    cat: 'rc',
    tag: 'C02 P6',
    t: 'RC low-pass filter and capacitor ESR',
    src: 'C02 Problem 6',
    g: `<p>(a–b) R = 1 kΩ, C = 1 µF low-pass. (c–d) 470 µF electrolytic, ESR = 0.1 Ω, filtering a 100 kHz converter with a 2 A p-p triangular ripple current (1 A rms).</p>`,
    fx: [
      'f<sub>0</sub> = 1/(2πRC)',
      '|H| = 1/√(1 + (f/f<sub>0</sub>)²) , dB = 20·log<sub>10</sub>|H|',
      'X<sub>C</sub> = 1/(2πfC)',
      'ΔV ≈ ΔI·ESR , P = I<sub>rms</sub>²·ESR'
    ],
    c: [
      { k: 'r', l: 'R', e: [100, 1e5], v: 1e3, u: 'Ω' },
      {
        k: 'c',
        l: 'C',
        o: [
          [0.1, '0.1 µF'],
          [0.47, '0.47 µF'],
          [1, '1 µF'],
          [4.7, '4.7 µF']
        ],
        v: 1
      },
      { k: 'f', l: 'Signal f', lg: 1, min: 10, max: 1e5, v: 1e3, u: 'Hz' },
      {
        k: 'n',
        l: 'Capacitors in parallel (c–d)',
        o: [
          [1, '1'],
          [2, '2'],
          [3, '3']
        ],
        v: 1
      }
    ],
    np: 2,
    run(v, c) {
      const C = v.c * 1e-6,
        f0 = 1 / (2 * Math.PI * v.r * C),
        H = f => 1 / Math.sqrt(1 + (f / f0) ** 2),
        db = 20 * Math.log10(H(v.f)),
        esr = 0.1 / v.n,
        Ce = 470e-6 * v.n;
      plot(c.p[0], {
        lx: 1,
        x: [10, 1e5],
        y: [-60, 5],
        s: [{ f: f => 20 * Math.log10(H(f)), c: A }],
        vl: [[f0, 'f0']],
        hl: [[-3, '−3 dB']],
        dt: [[v.f, db, A, db.toFixed(1) + ' dB']],
        xl: 'f (Hz)',
        yl: '|H| (dB)',
        h: 190
      });
      const xc = f => 1 / (2 * Math.PI * f * Ce);
      plot(c.p[1], {
        lx: 1,
        ly: 1,
        x: [10, 1e6],
        y: [1e-3, 100],
        s: [
          { f: xc, c: B, d: 1, n: 'XC' },
          { f: () => esr, c: C3, d: 1, n: 'ESR' },
          { f: f => Math.hypot(xc(f), esr), c: A, n: '|Z|' }
        ],
        leg: 1,
        vl: [[1e5, '100 kHz']],
        xl: 'f (Hz)',
        yl: '',
        fy: x => fe(x, 'Ω', 1).replace(' ', ''),
        h: 190
      });
      return [
        ['f0', fe(f0, 'Hz'), 'hi'],
        ['|H| at f', H(v.f).toFixed(3)],
        ['gain', db.toFixed(1) + ' dB'],
        ['XC at 100 kHz', fe(xc(1e5), 'Ω')],
        ['ripple ≈ 2 A·ESR', fe(2 * esr, 'V')],
        ['loss total', fe((1 * 1 * 0.1) / v.n, 'W')]
      ];
    },
    s: [
      [
        'Cut-off frequency',
        `<p><span class=r>f<sub>0</sub> = 1/(2π·1 k·1 µ) = 159 Hz</span>. Here |H| = 0.707 (−3 dB) and the phase is −45°.</p>`
      ],
      [
        'Response at 1 kHz',
        `<p><span class=r>|H| = 1/√(1 + (1000/159)²) = 0.157 → −16.1 dB</span>. Above f<sub>0</sub> the gain falls <b>−20 dB per decade</b> (10× the frequency gives 1/10 the amplitude) and the phase approaches −90°.</p>`
      ],
      [
        'X<sub>C</sub> vs ESR at 100 kHz',
        `<p><span class=r>X<sub>C</sub> = 1/(2π·100 k·470 µ) = 3.4 mΩ</span>, far below ESR = 100 mΩ. At 100 kHz the capacitor behaves like a resistor, so <b>ESR sets the ripple</b>. Higher still, ESL (inductance) would dominate.</p>`
      ],
      [
        'Ripple, loss, three in parallel',
        `<p><span class=r>ΔV ≈ 2 A·0.1 Ω = 0.2 V p-p</span>, <span class=r>P = 1²·0.1 = 0.1 W</span> of heat inside the capacitor. With three in parallel, ESR/3 = 33 mΩ gives <b>67 mV</b> ripple. Each capacitor carries 1/3 A, so the total loss is <b>33 mW</b> (11 mW each). That runs cooler and lasts longer, which is why converters use several capacitors in parallel.</p>`
      ]
    ]
  },

  {
    id: 'c2p8',
    cat: 'rc',
    tag: 'C02 P8',
    t: 'RC relaxation oscillators: Schmitt trigger and 555',
    src: 'C02 Problem 8',
    g: `<p>Op-amp oscillator: rail-to-rail op-amp on ±5 V, R from the output charges C on IN−; R1 = R2 = 10 kΩ divide the output to IN+. R = 10 kΩ, C = 47 nF.<br>555 astable: V<sub>CC</sub> = 10 V, R<sub>A</sub> = R<sub>B</sub> = 10 kΩ, C = 0.1 µF.</p>`,
    fx: [
      'Thresholds: ±V<sub>out</sub>·' + F('R<sub>2</sub>', 'R<sub>1</sub>+R<sub>2</sub>') + ' = ±2.5 V',
      'v<sub>C</sub>(t) = 5 − 7.5·e<sup>−t/RC</sup> → t<sub>½</sub> = RC·ln 3',
      'T = 2RC·ln 3 ≈ 2.2RC',
      '555: t<sub>H</sub> = (R<sub>A</sub>+R<sub>B</sub>)C ln 2 , t<sub>L</sub> = R<sub>B</sub>C ln 2',
      'f = 1.44 / ((R<sub>A</sub>+2R<sub>B</sub>)C)'
    ],
    c: [
      { k: 'r', l: 'Oscillator R', e: [1e3, 1e5], v: 1e4, u: 'Ω' },
      {
        k: 'c',
        l: 'Oscillator C',
        o: [
          [10, '10 nF'],
          [22, '22 nF'],
          [47, '47 nF'],
          [100, '100 nF']
        ],
        v: 47
      },
      { k: 'ra', l: '555 R<sub>A</sub>', e: [1e3, 1e5], v: 1e4, u: 'Ω' },
      { k: 'rb', l: '555 R<sub>B</sub>', e: [1e3, 1e5], v: 1e4, u: 'Ω' },
      {
        k: 'c5',
        l: '555 C',
        o: [
          [22, '22 nF'],
          [47, '47 nF'],
          [100, '100 nF']
        ],
        v: 100
      }
    ],
    np: 2,
    run(v, c) {
      const rc = v.r * v.c * 1e-9,
        T = 2 * rc * Math.log(3),
        N = 900,
        pc_ = [],
        po = [];
      let vc = -2.5,
        o = 5;
      const dt = (3 * T) / N;
      for (let i = 0; i <= N; i++) {
        pc_.push([i * dt * 1e3, vc]);
        po.push([i * dt * 1e3, o]);
        vc += (o - vc) * (1 - Math.exp(-dt / rc));
        if (o > 0 && vc >= 2.5) o = -5;
        else if (o < 0 && vc <= -2.5) o = 5;
      }
      plot(c.p[0], {
        x: [0, 3 * T * 1e3],
        y: [-6, 6],
        s: [
          { p: po, c: B, w: 1.5, n: 'vout' },
          { p: pc_, c: A, n: 'vC' }
        ],
        leg: 1,
        hl: [
          [2.5, '+2.5'],
          [-2.5, '−2.5']
        ],
        xl: 't (ms)',
        h: 180
      });
      const C5 = v.c5 * 1e-9,
        tH = (v.ra + v.rb) * C5 * Math.LN2,
        tL = v.rb * C5 * Math.LN2,
        T5 = tH + tL,
        q = [],
        q2 = [];
      let x = 10 / 3,
        on = 1;
      const d5 = (3 * T5) / N;
      for (let i = 0; i <= N; i++) {
        q.push([i * d5 * 1e3, x]);
        q2.push([i * d5 * 1e3, on ? 10 : 0]);
        x += on
          ? (10 - x) * (1 - Math.exp(-d5 / ((v.ra + v.rb) * C5)))
          : -x * (1 - Math.exp(-d5 / (v.rb * C5)));
        if (on && x >= 20 / 3) on = 0;
        else if (!on && x <= 10 / 3) on = 1;
      }
      plot(c.p[1], {
        x: [0, 3 * T5 * 1e3],
        y: [-0.5, 11],
        s: [
          { p: q2, c: B, w: 1.5, n: '555 out' },
          { p: q, c: A, n: 'vC' }
        ],
        leg: 1,
        hl: [
          [20 / 3, '⅔ VCC'],
          [10 / 3, '⅓ VCC']
        ],
        xl: 't (ms)',
        h: 180
      });
      return [
        ['oscillator T', fe(T, 's')],
        ['oscillator f', fe(1 / T, 'Hz'), 'hi'],
        ['555 tH / tL', fe(tH, 's', 3) + ' / ' + fe(tL, 's', 3)],
        ['555 f', fe(1 / T5, 'Hz'), 'hi'],
        ['555 duty', ((tH / T5) * 100).toFixed(1) + ' %']
      ];
    },
    s: [
      [
        'Which part is the Schmitt trigger?',
        `<p>R1/R2 feed the output back to <b>IN+</b>. That is positive feedback, a comparator with hysteresis like P2. Thresholds: <span class=r>±5·10k/20k = ±2.5 V</span>.</p>`
      ],
      [
        'Deriving T = 2RC ln 3',
        `<p>The output is +5 V and v<sub>C</sub> starts at −2.5 V, heading exponentially towards +5 V: <span class=r>v<sub>C</sub>(t) = 5 − 7.5·e<sup>−t/RC</sup></span>. It reaches +2.5 V when e<sup>−t/RC</sup> = 2.5/7.5 = ⅓ → <b>t = RC ln 3</b>. The second half is symmetric, so T = 2RC ln 3 ≈ 2.2 RC.</p><p>T doesn't depend on the supply because both the target (±V<sub>s</sub>) and the thresholds (±V<sub>s</sub>/2) scale with it. Only the ratio matters.</p>`
      ],
      [
        'T, f, duty',
        `<p>RC = 10 k·47 n = 0.47 ms → <span class=r>T = 1.03 ms, f ≈ 968 Hz</span>, duty 50 % (symmetric outputs).</p>`
      ],
      [
        'LM741 instead',
        `<p>The thresholds become ±6.5 V, but the ratio is the same, so the formula still holds. Each edge now takes 26 V / 0.5 V/µs = <b>52 µs ≈ 5 % of T</b>. The square wave gets sloped edges and the period stretches a little. It is acceptable at 1 kHz, useless at higher frequencies.</p>`
      ],
      [
        '555 timing',
        `<p>C cycles between ⅓ and ⅔ V<sub>CC</sub>. While charging, the remaining gap halves (⅔ → ⅓ of the way to V<sub>CC</sub>), which gives ln 2. <span class=r>t<sub>H</sub> = 20 k·0.1 µ·0.693 = 1.39 ms</span>, <span class=r>t<sub>L</sub> = 10 k·0.1 µ·0.693 = 0.69 ms</span>, <b>T = 2.08 ms, f = 481 Hz, duty 66.7 %</b>. Duty is always >50 % because charging goes through R<sub>A</sub>+R<sub>B</sub> and discharging only through R<sub>B</sub>.</p>`
      ],
      [
        'C for 1 kHz',
        `<p><span class=r>C = 1.44/((10k + 20k)·1000) = 48 nF</span> → E6 <b>47 nF</b> → f ≈ 1.02 kHz.</p>`
      ]
    ]
  }
);
