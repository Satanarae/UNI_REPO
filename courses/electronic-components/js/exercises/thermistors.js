/* =========================================================
   Electronic Components · exercises/thermistors.js
   Thermistor sensing: Ex 4.
   Each exercise: g = problem text, fx = formulas, c = controls,
   run(values, ctx) = redraws the graphs and returns the readouts, s = worked answers.
   ========================================================= */
EXERCISES.push({
  id: 'ex4',
  cat: 'ntc',
  tag: 'Ex 4',
  t: 'Divider with an NTC thermistor',
  src: 'Exercise 4 + Vishay NTCLE203E3 datasheet',
  g: `<p>R1 on top, NTC (R<sub>0</sub> = 10 kΩ at 25 °C) at the bottom, V<sub>in</sub> = 12 V. β comes from the datasheet: part NTCLE203E3103 (10 kΩ) has <b>B<sub>25/85</sub> = 3977 K</b>.</p><ul><li>Choose R1 so that V<sub>out</sub> = 3 V at 50 °C.</li><li>How does a thermistor work?</li><li>What happens to V<sub>out</sub> at 60 °C?</li></ul>`,
  fx: [
    'R(T) = R<sub>0</sub>·exp[β(' +
      F('1', 'T') +
      ' − ' +
      F('1', 'T<sub>0</sub>') +
      ')] <em>T, T<sub>0</sub> in kelvin, T<sub>0</sub> = 298.15 K</em>',
    'V<sub>out</sub> = V<sub>in</sub>·' + F('R<sub>TH</sub>', 'R<sub>1</sub>+R<sub>TH</sub>'),
    'R<sub>1</sub> = R<sub>TH</sub>·' +
      F('V<sub>in</sub>−V<sub>out</sub>', 'V<sub>out</sub>') +
      ' = 3·R<sub>TH</sub> <em>for 12 V → 3 V</em>'
  ],
  c: [
    { k: 't', l: 'Temperature', min: -20, max: 120, st: 1, v: 50, f: x => x + ' °C' },
    { k: 'r1', l: 'R1', e: [1e3, 1e5], v: 11e3, u: 'Ω' },
    { k: 'b', l: 'β', min: 3500, max: 4500, st: 1, v: 3977, f: x => x + ' K' }
  ],
  sch: 1,
  np: 2,
  run(v, c) {
    const R = T => 1e4 * Math.exp(v.b * (1 / (T + 273.15) - 1 / 298.15)),
      rt = R(v.t),
      vo = (12 * rt) / (v.r1 + rt);
    const DS = [
      32554, 25339, 19872, 15698, 12488, 10000, 8059, 6535, 5330, 4372, 3605, 2989, 2490, 2084, 1753, 1481,
      1256, 1070, 915.4, 786, 677.3
    ];
    c.sch.innerHTML = divSVG({
      vin: '12 V',
      r1: fe(v.r1, 'Ω'),
      n2: 'R_TH',
      r2: fe(rt, 'Ω'),
      vo: fe(vo, 'V'),
      h2: 1
    });
    plot(c.p[0], {
      x: [0, 100],
      y: [0, 35e3],
      s: [
        { f: R, c: A, n: 'β model' },
        { p: DS.map((r, i) => [i * 5, r]), c: B, w: 0, n: 'datasheet ●' }
      ],
      leg: 1,
      dt: [...DS.map((r, i) => [i * 5, r, B]), [v.t, rt, A, fe(rt, 'Ω')]],
      xl: 'T (°C)',
      yl: 'R_TH (Ω)',
      h: 200
    });
    plot(c.p[1], {
      x: [-20, 120],
      y: [0, 12],
      s: [{ f: T => (12 * R(T)) / (v.r1 + R(T)), c: A }],
      hl: [[3, '3 V', B]],
      vl: [
        [50, '50 °C'],
        [60, '60 °C']
      ],
      dt: [[v.t, vo, A]],
      xl: 'T (°C)',
      yl: 'Vout (V)',
      h: 190
    });
    const ds = v.t >= 0 && v.t <= 100 && v.t % 5 == 0 ? fe(DS[v.t / 5], 'Ω') : '(table every 5 °C)';
    return [
      ['R_TH model', fe(rt, 'Ω'), 'hi'],
      ['R_TH datasheet', ds],
      ['Vout', fe(vo, 'V'), 'hi'],
      ['R1 for 3 V here', fe(3 * rt, 'Ω')],
      ['sensitivity', ((-v.b / (v.t + 273.15) ** 2) * 100).toFixed(2) + ' %/K']
    ];
  },
  s: [
    [
      'R1 for V<sub>out</sub> = 3 V at 50 °C',
      `<p>Convert to kelvin: T = 323.15 K. <span class=r>R(50 °C) = 10 k·exp[3977·(1/323.15 − 1/298.15)] = 10 k·e<sup>−1.032</sup> = 3.56 kΩ</span>. The datasheet table gives 3.605 kΩ. The β model is an approximation because B is defined between 25 and 85 °C.</p><p>3 V of 12 V means the NTC takes ¼ of the voltage and R1 takes ¾, so <span class=r>R1 = 3·R<sub>TH</sub> = 10.7 kΩ</span> → E24 <b>11 kΩ</b> (V<sub>out</sub> = 2.94 V) or 10 kΩ (3.15 V).</p>`
    ],
    [
      'How a thermistor works',
      `<p>An NTC is a sintered semiconductor ceramic made of metal oxides (Mn, Ni, Co…). Heat frees more charge carriers, so <b>resistance falls exponentially</b> with temperature. From the datasheet it falls about −4.4 %/K at 25 °C and −3.8 %/K at 50 °C, which is far more sensitive than a metal RTD (+0.39 %/K).</p><p>The curve is strongly non-linear and most sensitive at low temperatures. The measuring current heats the part itself (self-heating), so keep it small. A PTC does the opposite.</p>`
    ],
    [
      'V<sub>out</sub> at 60 °C',
      `<p>Hotter means a smaller R<sub>TH</sub> (≈2.46 kΩ; table 2.49 kΩ). Its share of the divider shrinks, so <b>V<sub>out</sub> decreases</b>, to about 2.2 V with R1 = 11 kΩ. If you want a voltage that rises with temperature, swap R1 and the NTC.</p>`
    ]
  ]
});
