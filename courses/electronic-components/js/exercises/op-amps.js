/* =========================================================
   Electronic Components · exercises/op-amps.js
   Operational amplifiers: C02 P3, C02 P4.
   Each exercise: g = problem text, fx = formulas, c = controls,
   run(values, ctx) = redraws the graphs and returns the readouts, s = worked answers.
   ========================================================= */
EXERCISES.push(
  {
    id: 'c2p3',
    cat: 'opa',
    tag: 'C02 P3',
    t: 'Inverting and non-inverting LM741',
    src: 'C02 Problem 3 · LM741 datasheet',
    g: `<p>±15 V supply, R1 = 10 kΩ, R<sub>f</sub> = R2 = 47 kΩ. Output swing ±13 V, SR = 0.5 V/µs.</p>`,
    fx: [
      'Inverting: G = −R<sub>f</sub>/R<sub>1</sub> , R<sub>in</sub> = R<sub>1</sub>',
      'Non-inverting: G = 1 + R<sub>2</sub>/R<sub>1</sub>',
      'V<sub>out</sub> limited to ±13 V',
      'f<sub>max</sub> = ' + F('SR', '2π·V<sub>p,out</sub>')
    ],
    c: [
      {
        k: 'm',
        l: 'Circuit',
        o: [
          ['n', 'Non-inverting'],
          ['i', 'Inverting']
        ],
        v: 'n'
      },
      { k: 'vin', l: 'V<sub>in</sub> (DC)', min: -4, max: 4, st: 0.05, v: 0.5, u: 'V' },
      { k: 'f', l: 'Sine frequency (1 V amplitude in)', lg: 1, min: 1e3, max: 5e4, v: 1e4, u: 'Hz' }
    ],
    np: 2,
    run(v, c) {
      const G = v.m == 'n' ? 5.7 : -4.7,
        vo = clamp(G * v.vin, -13, 13),
        Vp = Math.abs(G),
        fm = 0.5e6 / (2 * Math.PI * Vp);
      plot(c.p[0], {
        x: [-4, 4],
        y: [-15, 15],
        s: [
          { f: x => G * x, c: M, d: 1, n: 'ideal' },
          { f: x => clamp(G * x, -13, 13), c: A, n: 'LM741' }
        ],
        leg: 1,
        hl: [
          [13, '+13 V'],
          [-13, '−13 V']
        ],
        dt: [[v.vin, vo, A]],
        xl: 'Vin (V)',
        yl: '',
        h: 190
      });
      const T = 1 / v.f,
        N = 1200,
        pi = [],
        po = [];
      let y = 0;
      const dt = (2 * T) / N,
        smax = 0.5e6 * dt;
      for (let i = 0; i <= N * 1.5; i++) {
        const t = i * dt,
          tg = G * Math.sin((2 * Math.PI * t) / T);
        y += clamp(tg - y, -smax, smax);
        if (i >= N / 2) {
          pi.push([(t - T) * 1e6, tg]);
          po.push([(t - T) * 1e6, y]);
        }
      }
      plot(c.p[1], {
        x: [0, 2 * T * 1e6],
        y: [-7, 7],
        s: [
          { p: pi, c: M, d: 1, n: 'ideal G·vin' },
          { p: po, c: A, n: 'slew-limited' }
        ],
        leg: 1,
        xl: 't (µs)',
        h: 190
      });
      return [
        ['gain G', G.toFixed(1)],
        ['Vout', fe(vo, 'V'), 'hi'],
        ['saturated?', Math.abs(G * v.vin) > 13 ? 'yes' : 'no', Math.abs(G * v.vin) > 13 ? 'bad' : 'ok'],
        ['input R', v.m == 'i' ? '10 kΩ' : 'very high'],
        ['fmax (1 V in)', fe(fm, 'Hz')]
      ];
    },
    s: [
      [
        'Inverting amplifier',
        `<p><span class=r>G = −47/10 = −4.7</span>, <span class=r>V<sub>out</sub> = −4.7·0.5 = −2.35 V</span>. IN− is a virtual ground, so the source sees just <b>R<sub>in</sub> = R1 = 10 kΩ</b>.</p>`
      ],
      [
        'Non-inverting amplifier',
        `<p><span class=r>G = 1 + 47/10 = 5.7</span>. 0.5 V → <b>2.85 V</b>. 3 V → 17.1 V in theory, but the output can't exceed about +13 V, so it is <b>clipped at ≈ 13 V</b>.</p>`
      ],
      [
        'Slew-rate limit for a 1 V sine',
        `<p>Output peak V<sub>p</sub> = 5.7 V. <span class=r>f<sub>max</sub> = 0.5 V/µs / (2π·5.7 V) ≈ 14 kHz</span>. Above that the output can't follow the steepest part of the sine and turns into a triangle. Push the frequency slider past 14 kHz to see it.</p>`
      ]
    ]
  },

  {
    id: 'c2p4',
    cat: 'opa',
    tag: 'C02 P4',
    t: 'Op-amp on a single supply',
    src: 'C02 Problem 4',
    g: `<p>LM741 on +12 V / 0 V, non-inverting with R1 = R2 = 10 kΩ (G = 2). Assume about 2 V headroom from each rail for inputs and output, so the usable window is 2…10 V.</p>`,
    fx: [
      'G = 1 + R<sub>2</sub>/R<sub>1</sub> = 2',
      'valid: 2 V ≤ V<sub>in</sub>, V<sub>out</sub> ≤ 10 V',
      'Inverting with IN+ = V<sub>bias</sub>: V<sub>out</sub> = V<sub>bias</sub> − (R<sub>2</sub>/R<sub>1</sub>)(V<sub>in</sub> − V<sub>bias</sub>)'
    ],
    c: [
      {
        k: 'm',
        l: 'Circuit',
        o: [
          ['n', 'Non-inverting'],
          ['i', 'Inverting, IN+ = 0 V'],
          ['b', 'Inverting, IN+ = 6 V']
        ],
        v: 'n'
      },
      { k: 'vin', l: 'V<sub>in</sub>', min: 0, max: 8, st: 0.05, v: 4, u: 'V' }
    ],
    np: 1,
    run(v, c) {
      const id = x => (v.m == 'n' ? 2 * x : v.m == 'i' ? -x : 12 - x),
        re = x => clamp(id(x), 2, 10),
        vp = v.m == 'n' ? v.vin : v.m == 'i' ? 0 : 6,
        ok = vp >= 2 && vp <= 10 && id(v.vin) >= 2 && id(v.vin) <= 10;
      plot(c.p[0], {
        x: [0, 8],
        y: [-8, 14],
        band: [['y', 2, 10, '#5fcf8f']],
        s: [
          { f: id, c: M, d: 1, n: 'ideal' },
          { f: re, c: A, n: 'LM741 on 12 V' }
        ],
        leg: 1,
        hl: [
          [12, '+12 V'],
          [0, '0 V']
        ],
        dt: [[v.vin, re(v.vin), A]],
        xl: 'Vin (V)',
        yl: '',
        h: 220
      });
      return [
        ['ideal Vout', fe(id(v.vin), 'V')],
        ['real Vout', ok ? fe(re(v.vin), 'V') : '≈ ' + fe(re(v.vin), 'V') + ' (stuck)', 'hi'],
        ['IN+ voltage', fe(vp, 'V'), vp >= 2 && vp <= 10 ? 'ok' : 'bad'],
        ['status', ok ? 'OK' : 'outside window', ok ? 'ok' : 'bad']
      ];
    },
    s: [
      [
        'V<sub>in</sub> = 4 V',
        `<p><span class=r>V<sub>out</sub> = 2·4 = 8 V</span>. Input and output are both inside the 2…10 V window ✓.</p>`
      ],
      [
        'V<sub>in</sub> = 6 V and 0.5 V',
        `<p>6 V → 12 V ideally, but the output tops out around <b>10 V</b>, so it clips. 0.5 V is below the 2 V input limit, and the ideal 1 V output is below the 2 V output floor. The output sits at <b>≈ 2 V</b> and is not valid. The 741 is not a single-supply part.</p>`
      ],
      [
        'Inverting at V<sub>in</sub> = 4 V',
        `<p><span class=r>V<sub>out</sub> = −(10k/10k)·4 = −4 V</span>, which is impossible with no negative rail. The output sticks at the bottom (≈ 2 V). IN+ at 0 V is also outside the input range.</p><p>Fix: bias IN+ to mid-supply (6 V from a divider with a decoupling capacitor) and AC-couple the input, so V<sub>out</sub> = 6 − (V<sub>in</sub> − 6). Or use a dual supply, or a single-supply/rail-to-rail op-amp (LM358, MCP6002).</p>`
      ]
    ]
  }
);
