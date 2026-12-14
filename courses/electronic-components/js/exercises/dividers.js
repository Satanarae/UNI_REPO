/* =========================================================
   Electronic Components · exercises/dividers.js
   Voltage dividers: Ex 1, Ex 2, Ex 3, Ex 6.
   Each exercise: g = problem text, fx = formulas, c = controls,
   run(values, ctx) = redraws the graphs and returns the readouts, s = worked answers.
   ========================================================= */
EXERCISES.push(
  {
    id: 'ex1',
    cat: 'div',
    tag: 'Ex 1',
    t: 'Voltage divider analysis',
    src: 'Exercise 1',
    g: `<p>Two resistors R1 and R2 in series across an ideal source V<sub>in</sub>; V<sub>out</sub> is taken across R2. No load.</p><ul><li>Derive U<sub>R1</sub> and U<sub>R2</sub>.</li><li>What happens to U<sub>R2</sub> if R2 → 2·R2?</li></ul>`,
    fx: [
      'i = ' +
        F('V<sub>in</sub>', 'R<sub>1</sub>+R<sub>2</sub>') +
        ' <em>one current through both (series)</em>',
      'U<sub>R1</sub> = V<sub>in</sub>·' + F('R<sub>1</sub>', 'R<sub>1</sub>+R<sub>2</sub>'),
      'U<sub>R2</sub> = V<sub>in</sub>·' + F('R<sub>2</sub>', 'R<sub>1</sub>+R<sub>2</sub>'),
      'U<sub>R1</sub> + U<sub>R2</sub> = V<sub>in</sub> <em>Kirchhoff voltage law – always check this</em>'
    ],
    c: [
      { k: 'vin', l: 'V<sub>in</sub>', min: 1, max: 24, st: 0.5, v: 12, u: 'V' },
      { k: 'r1', l: 'R1', e: [100, 1e5], v: 1e4, u: 'Ω' },
      { k: 'r2', l: 'R2', e: [100, 1e5], v: 1e4, u: 'Ω' }
    ],
    sch: 1,
    np: 1,
    run(v, c) {
      const i = v.vin / (v.r1 + v.r2),
        u1 = i * v.r1,
        u2 = i * v.r2,
        u2b = (v.vin * 2 * v.r2) / (v.r1 + 2 * v.r2),
        k = v.r2 / v.r1,
        xm = clamp(Math.ceil(2.4 * k), 4, 20);
      c.sch.innerHTML = divSVG({
        vin: fe(v.vin, 'V'),
        r1: fe(v.r1, 'Ω'),
        r2: fe(v.r2, 'Ω'),
        vo: fe(u2, 'V')
      });
      plot(c.p[0], {
        x: [0, xm],
        y: [0, 1],
        s: [{ f: x => x / (1 + x), c: A }],
        dt: [
          [k, u2 / v.vin, B, 'R2'],
          [2 * k, u2b / v.vin, A, '2·R2']
        ],
        xl: 'R2 / R1',
        yl: 'U_R2 / Vin'
      });
      return [
        ['current i', fe(i, 'A')],
        ['U_R1', fe(u1, 'V')],
        ['U_R2', fe(u2, 'V'), 'hi'],
        ['U_R2 with 2·R2', fe(u2b, 'V')],
        ['change', pc(u2b / u2 - 1)]
      ];
    },
    s: [
      [
        'Formula for U<sub>R1</sub>',
        `<p>With no load the same current flows through both resistors: <span class=r>i = V<sub>in</sub>/(R1+R2)</span>. Ohm's law on R1 gives <span class=r>U<sub>R1</sub> = i·R1 = V<sub>in</sub>·R1/(R1+R2)</span>.</p>`
      ],
      [
        'Formula for U<sub>R2</sub>',
        `<p>Same reasoning: <span class=r>U<sub>R2</sub> = V<sub>in</sub>·R2/(R1+R2)</span>. Each resistor takes the fraction of V<sub>in</sub> equal to its share of the total resistance. The two add up to V<sub>in</sub>.</p>`
      ],
      [
        'Effect of replacing R2 with 2·R2',
        `<p><span class=r>U'<sub>R2</sub> = V<sub>in</sub>·2R2/(R1+2R2)</span>. The voltage <b>rises, but less than double</b>, because the total resistance also grows. For R1 = R2 it goes from V<sub>in</sub>/2 to 2V<sub>in</sub>/3 (+33 %). If R2 ≪ R1 it nearly doubles; if R2 ≫ R1 it is already close to V<sub>in</sub> and barely moves. The curve on the right is this saturation.</p>`
      ]
    ]
  },

  {
    id: 'ex2',
    cat: 'div',
    tag: 'Ex 2',
    t: 'Designing a divider for a known load',
    src: 'Exercise 2',
    g: `<p>V<sub>in</sub> = 10 V, load R<sub>L</sub> = 50 kΩ across R2, required V<sub>out</sub> = 5 V across R<sub>L</sub>. Use E24 resistors.</p><ul><li>Choose R1, R2.</li><li>Find i<sub>L</sub>.</li><li>What if R<sub>L</sub> is halved?</li></ul>`,
    fx: [
      'R<sub>2</sub>∥R<sub>L</sub> = ' +
        F('R<sub>2</sub>·R<sub>L</sub>', 'R<sub>2</sub>+R<sub>L</sub>') +
        ' <em>load sits in parallel with R2</em>',
      'V<sub>out</sub> = V<sub>in</sub>·' +
        F('R<sub>2</sub>∥R<sub>L</sub>', 'R<sub>1</sub> + R<sub>2</sub>∥R<sub>L</sub>'),
      'V<sub>out</sub> = V<sub>in</sub>/2 ⇔ R<sub>1</sub> = R<sub>2</sub>∥R<sub>L</sub>',
      'i<sub>L</sub> = V<sub>out</sub>/R<sub>L</sub>'
    ],
    c: [
      { k: 'r1', l: 'R1', e: [1e3, 1e5], v: 8200, u: 'Ω' },
      { k: 'r2', l: 'R2', e: [1e3, 1e5], v: 1e4, u: 'Ω' },
      { k: 'rl', l: 'R<sub>L</sub>', min: 5e3, max: 2e5, st: 1e3, v: 5e4, u: 'Ω' }
    ],
    sch: 1,
    np: 1,
    run(v, c) {
      const f = RL => (10 * par(v.r2, RL)) / (v.r1 + par(v.r2, RL)),
        vo = f(v.rl),
        vh = f(v.rl / 2),
        nl = (10 * v.r2) / (v.r1 + v.r2);
      c.sch.innerHTML = divSVG({
        load: 'r',
        vin: '10 V',
        r1: fe(v.r1, 'Ω'),
        r2: fe(v.r2, 'Ω'),
        rl: fe(v.rl, 'Ω'),
        vo: fe(vo, 'V')
      });
      plot(c.p[0], {
        lx: 1,
        x: [1e3, 1e6],
        y: [0, 10],
        s: [
          { f, c: A, n: 'Vout vs RL' },
          { f: () => nl, c: M, d: 1, n: 'no load' }
        ],
        leg: 1,
        hl: [[5, 'target 5 V', B]],
        dt: [
          [v.rl, vo, A, 'RL'],
          [v.rl / 2, vh, B, 'RL/2']
        ],
        xl: 'RL (Ω)'
      });
      return [
        ['R2 ∥ RL', fe(par(v.r2, v.rl), 'Ω')],
        ['Vout', fe(vo, 'V'), 'hi'],
        ['error vs 5 V', pc(vo / 5 - 1)],
        ['iL', fe(vo / v.rl, 'A')],
        ['divider current i1', fe((10 - vo) / v.r1, 'A')],
        ['Vout at RL/2', fe(vh, 'V')]
      ];
    },
    s: [
      [
        'Choose R1 and R2',
        `<p>The load is in parallel with R2, so the lower leg is <b>R2∥R<sub>L</sub></b>. For exactly half of V<sub>in</sub> the top must equal it: <span class=r>R1 = R2∥R<sub>L</sub></span>.</p><p>Pick R2 several times smaller than R<sub>L</sub> so the load has less influence: R2 = 10 kΩ → R2∥R<sub>L</sub> = 8.33 kΩ → nearest E24 <b>R1 = 8.2 kΩ</b>. Result: <span class=r>V<sub>out</sub> = 10·8.33/(8.2+8.33) = 5.04 V</span> (+0.8 %).</p><p>Compare with the naive choice 10 k / 10 k that ignores the load: 4.55 V (−9 %).</p>`
      ],
      [
        'Load current',
        `<p><span class=r>i<sub>L</sub> = V<sub>out</sub>/R<sub>L</sub> = 5.04 V / 50 kΩ ≈ 0.10 mA</span>. The divider itself carries about 0.6 mA through R1, so the load takes roughly one sixth.</p>`
      ],
      [
        'R<sub>L</sub> halved to 25 kΩ',
        `<p>R2∥R<sub>L</sub> drops to 7.14 kΩ, so <span class=r>V<sub>out</sub> = 10·7.14/(8.2+7.14) = 4.66 V</span> (−7.6 %). A heavier load (smaller R<sub>L</sub>) always pulls V<sub>out</sub> down. To make the divider "stiffer", use smaller R1 and R2 (more current, more loss) or buffer the output with a voltage follower.</p>`
      ]
    ]
  },

  {
    id: 'ex3',
    cat: 'div',
    tag: 'Ex 3',
    t: 'Divider with a known load current',
    src: 'Exercise 3',
    g: `<p>V<sub>in</sub> = 12 V, required V<sub>out</sub> = 3 V while the load draws i<sub>L</sub> = 1 mA. Use E24.</p><ul><li>Choose R1, R2.</li><li>Find i<sub>L</sub>.</li><li>What if i<sub>L</sub> doubles?</li></ul>`,
    fx: [
      'i<sub>1</sub> = i<sub>2</sub> + i<sub>L</sub> <em>current into the output node splits</em>',
      'Rule: i<sub>2</sub> ≈ 10·i<sub>L</sub>',
      'V<sub>out</sub> = V<sub>th</sub> − i<sub>L</sub>·R<sub>th</sub> <em>divider seen as a Thévenin source</em>',
      'V<sub>th</sub> = V<sub>in</sub>·' +
        F('R<sub>2</sub>', 'R<sub>1</sub>+R<sub>2</sub>') +
        ' , R<sub>th</sub> = R<sub>1</sub>∥R<sub>2</sub>'
    ],
    c: [
      { k: 'r1', l: 'R1', e: [100, 1e4], v: 820, u: 'Ω' },
      { k: 'r2', l: 'R2', e: [100, 1e4], v: 300, u: 'Ω' },
      { k: 'il', l: 'i<sub>L</sub>', min: 0, max: 3, st: 0.05, v: 1, u: 'A', m: 1e-3 }
    ],
    sch: 1,
    np: 1,
    run(v, c) {
      const vth = (12 * v.r2) / (v.r1 + v.r2),
        rth = par(v.r1, v.r2),
        il = v.il / 1e3,
        vo = vth - il * rth,
        v2 = vth - 2 * il * rth;
      c.sch.innerHTML = divSVG({
        load: 'i',
        vin: '12 V',
        r1: fe(v.r1, 'Ω'),
        r2: fe(v.r2, 'Ω'),
        il: fe(il, 'A'),
        vo: fe(vo, 'V')
      });
      plot(c.p[0], {
        x: [0, 3],
        y: [0, Math.max(4, Math.ceil(vth))],
        s: [{ f: x => vth - (x / 1e3) * rth, c: A }],
        hl: [[3, 'target 3 V', B]],
        dt: [
          [v.il, vo, A, 'iL'],
          [2 * v.il, v2, B, '2·iL']
        ],
        xl: 'iL (mA)',
        yl: 'Vout (V)'
      });
      return [
        ['Vth (no load)', fe(vth, 'V')],
        ['Rth = R1∥R2', fe(rth, 'Ω')],
        ['Vout', fe(vo, 'V'), 'hi'],
        ['Vout at 2·iL', fe(v2, 'V')],
        ['i2 / iL', il ? (vo / v.r2 / il).toFixed(1) + ' ×' : '—'],
        ['P in R1', fe((12 - vo) ** 2 / v.r1, 'W')]
      ];
    },
    s: [
      [
        'Choose R1 and R2',
        `<p>If the divider current is small, 1 mA drawn out will drag the output down. Rule of thumb: let R2 carry about 10× the load current, i<sub>2</sub> = 10 mA.</p><p><span class=r>R2 = 3 V / 10 mA = 300 Ω</span> (E24 ✓). R1 carries i<sub>2</sub> + i<sub>L</sub> = 11 mA and drops 9 V: <span class=r>R1 = 9 V/11 mA = 818 Ω → 820 Ω</span>.</p><p>Check with Thévenin: V<sub>th</sub> = 12·300/1120 = 3.214 V, R<sub>th</sub> = 820∥300 = 220 Ω → V<sub>out</sub> = 3.214 − 1 mA·220 Ω = <b>2.995 V</b> ✓. The cost: R1 dissipates about 0.1 W, so use a 0.25 W part or larger.</p>`
      ],
      [
        'Load current',
        `<p>It is given: <b>i<sub>L</sub> = 1 mA</b>. That is equivalent to a load of 3 V/1 mA = 3 kΩ. The source supplies 11 mA in total.</p>`
      ],
      [
        'i<sub>L</sub> doubled',
        `<p>Every extra milliamp costs R<sub>th</sub>·Δi = 0.22 V: <span class=r>V<sub>out</sub> = 3.214 − 2 mA·220 Ω = 2.78 V</span> (−7.5 %). A divider is a weak voltage source. For a real load use a regulator, a voltage reference, or a buffer amplifier.</p>`
      ]
    ]
  },

  {
    id: 'ex6',
    cat: 'div',
    tag: 'Ex 6',
    t: 'Temperature effects on a divider',
    src: 'Exercise 6',
    g: `<p>R1 = 10 kΩ, R2 = 5 kΩ, V<sub>in</sub> = 20 V, TCR = 200 ppm/°C. Find V<sub>out</sub> at 25 °C and after a 50 °C rise. Then think about how to choose resistors.</p>`,
    fx: [
      'ΔR = R·TCR·ΔT',
      'R(T) = R<sub>25</sub>·(1 + TCR·ΔT)',
      'V<sub>out</sub> = V<sub>in</sub>·' +
        F(
          'R<sub>2</sub>(1+α<sub>2</sub>ΔT)',
          'R<sub>1</sub>(1+α<sub>1</sub>ΔT) + R<sub>2</sub>(1+α<sub>2</sub>ΔT)'
        ),
      '1 ppm = 10<sup>−6</sup> , 200 ppm·50 °C = 1 %'
    ],
    c: [
      { k: 'a1', l: 'TCR of R1', min: -300, max: 300, st: 25, v: 200, f: x => x + ' ppm/°C' },
      { k: 'a2', l: 'TCR of R2', min: -300, max: 300, st: 25, v: 200, f: x => x + ' ppm/°C' },
      { k: 'dt', l: 'ΔT', min: 0, max: 100, st: 5, v: 50, f: x => '+' + x + ' °C' }
    ],
    np: 1,
    run(v, c) {
      const f = (T, a1, a2) => {
          const d = T - 25,
            R1 = 1e4 * (1 + a1 * 1e-6 * d),
            R2 = 5e3 * (1 + a2 * 1e-6 * d);
          return (20 * R2) / (R1 + R2);
        },
        vo = f(25 + v.dt, v.a1, v.a2),
        v0 = 20 / 3;
      plot(c.p[0], {
        x: [0, 125],
        y: [6.4, 6.95],
        s: [
          { f: T => f(T, v.a1, v.a2), c: A, n: 'your TCRs' },
          { f: T => f(T, 200, -200), c: B, d: 1, n: 'worst: +200 / −200' }
        ],
        leg: 1,
        hl: [[v0, '6.667 V', M]],
        dt: [[25 + v.dt, vo, A]],
        xl: 'T (°C)',
        yl: '',
        fy: x => x.toFixed(2)
      });
      return [
        ['R1 at T', fe(1e4 * (1 + v.a1 * 1e-6 * v.dt), 'Ω', 4)],
        ['R2 at T', fe(5e3 * (1 + v.a2 * 1e-6 * v.dt), 'Ω', 4)],
        ['Vout at 25 °C', '6.667 V'],
        ['Vout at T', vo.toFixed(3) + ' V', 'hi'],
        ['drift', fe(vo - v0, 'V')]
      ];
    },
    s: [
      ['V<sub>out</sub> at 25 °C', `<p><span class=r>V<sub>out</sub> = 20·5/(10+5) = 6.667 V</span>.</p>`],
      [
        'V<sub>out</sub> after +50 °C',
        `<p>Each resistor changes by TCR·ΔT = 200·10<sup>−6</sup>·50 = 1 %: R1 = 10.1 kΩ, R2 = 5.05 kΩ. <span class=r>V<sub>out</sub> = 20·5.05/15.15 = 6.667 V</span>, <b>unchanged</b>. Both resistors are multiplied by the same factor (1+TCR·ΔT), and it cancels in the ratio.</p>`
      ],
      [
        'How to choose resistors',
        `<p>A divider drifts only when its resistors drift <b>differently</b>. That happens with different TCRs, or different temperatures (for example one resistor self-heating from its own power). Worst case for ±200 ppm parts (one +, one −): 10.1 k and 4.95 k give 6.578 V, which is −1.3 %.</p><p>Use low-TCR parts (metal film, 25–50 ppm) or a <b>matched resistor network</b>. Those are specified by "TCR tracking" of a few ppm, which is what really matters for a ratio. Try setting the two TCRs to opposite signs on the slider.</p>`
      ]
    ]
  }
);
