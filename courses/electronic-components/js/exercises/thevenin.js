/* =========================================================
   Electronic Components · exercises/thevenin.js
   Thévenin & real sources: Ex 5, Ex 7.
   Each exercise: g = problem text, fx = formulas, c = controls,
   run(values, ctx) = redraws the graphs and returns the readouts, s = worked answers.
   ========================================================= */
EXERCISES.push(
  {
    id: 'ex5',
    cat: 'thev',
    tag: 'Ex 5',
    t: 'Thévenin equivalent',
    src: 'Exercise 5',
    g: `<p>A 12 V source feeds a 4 kΩ series resistor to node A. Between A and B there are 2 kΩ and 4 kΩ in parallel. Find V<sub>OC</sub>, R<sub>TH</sub> and draw the equivalent.</p>`,
    fx: [
      'V<sub>OC</sub> = 12·' + F('2k∥4k', '4k + 2k∥4k') + ' = 12·' + F('1.333', '5.333'),
      'R<sub>TH</sub> = 4k ∥ 2k ∥ 4k <em>12 V source replaced by a short</em>',
      'check: I<sub>SC</sub> = 12 V/4 kΩ , R<sub>TH</sub> = V<sub>OC</sub>/I<sub>SC</sub>'
    ],
    c: [{ k: 'rl', l: 'Test load R<sub>L</sub> on A–B', lg: 1, min: 100, max: 1e5, v: 1e3, u: 'Ω' }],
    sch: 1,
    np: 2,
    run(v, c) {
      const va = 12 / 4e3 / (1 / 4e3 + 1 / 2e3 + 1 / 4e3 + 1 / v.rl),
        vt = (3 * v.rl) / (1e3 + v.rl),
        il = vt / v.rl;
      c.sch.innerHTML = ex5SVG(fe(v.rl, 'Ω'), fe(vt, 'V'));
      plot(c.p[0], {
        x: [0, 3],
        y: [0, 3.2],
        s: [{ f: i => 3 - i, c: A }],
        dt: [[il * 1e3, vt, A, 'RL']],
        xl: 'I (mA)',
        yl: 'V_AB (V)',
        h: 180
      });
      plot(c.p[1], {
        lx: 1,
        x: [100, 1e5],
        y: [0, 2.5],
        s: [{ f: R => (3 / (1e3 + R)) ** 2 * R * 1e3, c: B }],
        vl: [[1e3, 'RL = Rth']],
        dt: [[v.rl, il * il * v.rl * 1e3, B]],
        xl: 'RL (Ω)',
        yl: 'P_L (mW)',
        h: 180
      });
      return [
        ['V_AB original', fe(va, 'V')],
        ['V_AB Thévenin', fe(vt, 'V'), 'hi'],
        ['load current', fe(il, 'A')],
        ['load power', fe(il * il * v.rl, 'W')]
      ];
    },
    s: [
      [
        'Open-circuit voltage',
        `<p>With A–B open, the 2 kΩ and 4 kΩ are simply in parallel: 2∥4 = 1.333 kΩ. That forms a divider with the 4 kΩ series resistor: <span class=r>V<sub>OC</sub> = 12·1.333/(4+1.333) = 3.0 V</span>.</p>`
      ],
      [
        'Thévenin resistance',
        `<p>Turn the source off. An ideal voltage source becomes a short, so the left 4 kΩ now also hangs from A to B. You see three resistors in parallel: <span class=r>1/(1/4 + 1/2 + 1/4) = 1 kΩ</span>.</p><p>Check: shorting A–B kills both shunt resistors, I<sub>SC</sub> = 12/4k = 3 mA, and 3 V/3 mA = 1 kΩ ✓.</p>`
      ],
      [
        'Equivalent circuit',
        `<p><b>3 V source in series with 1 kΩ</b> between A and B. Any load behaves identically on the original and on the equivalent: the slider shows both values matching. Maximum power goes to R<sub>L</sub> = R<sub>TH</sub> = 1 kΩ (1.5 V, 2.25 mW).</p>`
      ]
    ]
  },

  {
    id: 'ex7',
    cat: 'thev',
    tag: 'Ex 7',
    t: 'Internal resistance of a car battery',
    src: 'Exercise 7',
    g: `<p>No load: 12.2 V. Drawing 500 A (starter motor): 9.5 V. Assuming the drop is due to internal resistance, find R<sub>int</sub>.</p>`,
    fx: [
      'V<sub>terminal</sub> = E − I·R<sub>int</sub>',
      'R<sub>int</sub> = ' + F('V<sub>no load</sub> − V<sub>loaded</sub>', 'I'),
      'P<sub>inside</sub> = I²·R<sub>int</sub>'
    ],
    c: [
      { k: 'i', l: 'Current drawn', min: 0, max: 800, st: 10, v: 500, u: 'A' },
      { k: 'r', l: 'R<sub>int</sub>', min: 1, max: 20, st: 0.1, v: 5.4, u: 'Ω', m: 1e-3 }
    ],
    np: 1,
    run(v, c) {
      const r = v.r / 1e3,
        vt = 12.2 - v.i * r;
      plot(c.p[0], {
        x: [0, 800],
        y: [0, 13],
        s: [{ f: i => 12.2 - i * r, c: A }],
        dt: [
          [500, 9.5, B, 'measured'],
          [v.i, vt, A]
        ],
        hl: [[12.2, 'E = 12.2 V', M]],
        xl: 'I (A)',
        yl: 'V (V)'
      });
      return [
        ['terminal voltage', fe(vt, 'V'), 'hi'],
        ['drop inside', fe(v.i * r, 'V')],
        ['power lost inside', fe(v.i * v.i * r, 'W')]
      ];
    },
    s: [
      [
        'Internal resistance',
        `<p>Model: ideal EMF E = 12.2 V behind R<sub>int</sub>. With no load there is no current, so the terminal shows E. At 500 A the missing 2.7 V is dropped inside: <span class=r>R<sub>int</sub> = (12.2 − 9.5)/500 = 5.4 mΩ</span>.</p>`
      ],
      [
        'Why it matters',
        `<p>At 500 A the battery itself dissipates I²R = <b>1.35 kW</b>, which is why cranking is kept short. Cold and ageing (sulfation) raise R<sub>int</sub>. Battery testers measure exactly this number. The same method works for any source: measure the open-circuit voltage, then the voltage at a known current.</p>`
      ]
    ]
  }
);
