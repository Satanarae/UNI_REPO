/* =========================================================
   Electronic Components · exercises/diodes.js
   Diodes: Zener, LED, Schottky, clippers: C03 P4, C03 P5, C03 P6, C03 P7.
   Each exercise: g = problem text, fx = formulas, c = controls,
   run(values, ctx) = redraws the graphs and returns the readouts, s = worked answers.
   ========================================================= */
EXERCISES.push(
  {
    id: 'c3p4',
    cat: 'dio',
    tag: 'C03 P4',
    t: 'Zener diode voltage regulator',
    src: 'C03 Problem 4 · 1N4739A datasheet',
    g: `<p>V<sub>in</sub> = 20 V, R1 in series, 1N4739A (9.1 V) in parallel with R<sub>L</sub> = 120 Ω. Datasheet: I<sub>ZT</sub> 28 mA, Z<sub>ZT</sub> 5 Ω, Z<sub>ZK</sub> 700 Ω at 0.5 mA, I<sub>ZM</sub> 100 mA, P<sub>tot</sub> 1.3 W, R<sub>thJA</sub> 110 K/W, T<sub>j,max</sub> 175 °C.</p>`,
    fx: [
      'I = (V<sub>in</sub> − V<sub>Z</sub>)/R<sub>1</sub> = I<sub>Z</sub> + I<sub>L</sub>',
      'R<sub>1</sub> = ' + F('V<sub>in</sub> − V<sub>Z</sub>', 'I<sub>L</sub> + I<sub>Z</sub>'),
      'ΔV<sub>Z</sub> ≈ ΔI<sub>Z</sub>·Z<sub>ZT</sub>',
      'T<sub>j</sub> = T<sub>a</sub> + P<sub>Z</sub>·R<sub>thJA</sub>'
    ],
    c: [
      { k: 'vin', l: 'V<sub>in</sub>', min: 16, max: 24, st: 0.1, v: 20, u: 'V' },
      { k: 'r', l: 'R1', e: [47, 330], v: 110, u: 'Ω' },
      { k: 'ta', l: 'Ambient', min: 25, max: 50, st: 1, v: 25, f: x => x + ' °C' },
      { k: 'ld', l: 'Load connected', chk: 1, v: 1 }
    ],
    np: 1,
    run(v, c) {
      const sol = (vin, ld) => {
        let vz = 9.1;
        for (let k = 0; k < 30; k++) {
          const il = ld ? vz / 120 : 0,
            iz = (vin - vz) / v.r - il;
          if (iz <= 0)
            return { vz: ld ? (vin * 120) / (v.r + 120) : vin, iz: 0, i: ld ? vin / (v.r + 120) : 0 };
          vz = 9.1 + (iz - 0.028) * 5;
        }
        const il = ld ? vz / 120 : 0;
        return { vz, iz: (vin - vz) / v.r - il, i: (vin - vz) / v.r };
      };
      const s = sol(v.vin, v.ld),
        pz = s.vz * s.iz,
        tj = v.ta + pz * 110;
      plot(c.p[0], {
        x: [16, 24],
        y: [0, 130],
        s: [
          { f: x => sol(x, 1).iz * 1e3, c: A, n: 'with load' },
          { f: x => sol(x, 0).iz * 1e3, c: B, n: 'no load' }
        ],
        leg: 1,
        hl: [
          [100, 'IZM 100 mA', W],
          [20, '20 mA target', M]
        ],
        dt: [[v.vin, s.iz * 1e3, v.ld ? A : B]],
        xl: 'Vin (V)',
        yl: 'IZ (mA)',
        h: 210
      });
      return [
        ['Vout', fe(s.vz, 'V')],
        ['I total', fe(s.i, 'A')],
        ['IZ', fe(s.iz, 'A'), s.iz > 0.1 || s.iz < 5e-3 ? 'bad' : 'hi'],
        ['PZ', fe(pz, 'W')],
        ['P in R1', fe(s.i * s.i * v.r, 'W')],
        ['Tj', tj.toFixed(0) + ' °C', tj > 175 ? 'bad' : 'ok']
      ];
    },
    s: [
      [
        'R1 for I<sub>Z</sub> ≈ 20 mA',
        `<p><span class=r>I<sub>L</sub> = 9.1/120 = 75.8 mA</span>, so I = 95.8 mA → R1 = 10.9 V/95.8 mA = 114 Ω → E24 <b>110 Ω</b>. Then <span class=r>I = 99 mA, I<sub>Z</sub> = 23 mA</span>, <span class=r>P<sub>R1</sub> = 10.9·0.099 = 1.08 W</span> (use a 2 W resistor), <span class=r>P<sub>Z</sub> = 9.1·0.023 = 0.21 W</span>.</p>`
      ],
      [
        'Load disconnected',
        `<p>V<sub>out</sub> <b>stays</b> about the same: it rises only by ΔI·Z<sub>ZT</sub> ≈ 0.38 V. All 99 mA now goes into the Zener: <span class=r>P<sub>Z</sub> ≈ 0.9 W</span>, <span class=r>T<sub>j</sub> = 25 + 0.9·110 ≈ 124 °C</span>, and about 149 °C at 50 °C ambient. That is below 175 °C and 1.3 W, but I<sub>Z</sub> is right at I<sub>ZM</sub> = 100 mA. Safe, with no margin.</p>`
      ],
      [
        '±10 % input',
        `<p>18 V with load: I = 8.9/110 = 81 mA → <span class=r>I<sub>Z</sub> ≈ 5 mA</span>, still above the knee but regulation gets soft. 22 V no load: <span class=r>I<sub>Z</sub> = 12.9/110 = 117 mA</span> &gt; I<sub>ZM</sub> ✗, P<sub>Z</sub> ≈ 1.07 W, T<sub>j</sub> ≈ 168 °C at 50 °C. Fixes: a 5 W Zener, a transistor (emitter follower) that carries the current, or a regulator IC.</p>`
      ],
      ['ΔV<sub>out</sub> from 23 to 28 mA', `<p><span class=r>ΔV = 5 mA·5 Ω = 25 mV</span>.</p>`],
      [
        'Slow drift after disconnecting',
        `<p>P<sub>Z</sub> jumps from 0.2 to 0.9 W, and the junction heats up over seconds (thermal time constant). A 9.1 V Zener (avalanche type) has a <b>positive temperature coefficient</b>, so V<sub>Z</sub> creeps up until the temperature settles.</p>`
      ],
      [
        'Why not I<sub>Z</sub> = 0.1 mA',
        `<p>(1) That is below the knee: Z<sub>ZK</sub> is already 700 Ω at 0.5 mA, so V<sub>Z</sub> is poorly defined and barely regulates. (2) Avalanche noise is much higher at low current. And there is no current reserve for load changes.</p>`
      ]
    ]
  },

  {
    id: 'c3p5',
    cat: 'dio',
    tag: 'C03 P5',
    t: 'Series resistor for LEDs',
    src: 'C03 Problem 5',
    g: `<p>Green LED, V<sub>F</sub> = 2.1 V at I<sub>F</sub> = 20 mA. (a) 9 V supply, (b) 12 V, (c) three LEDs in series from 12 V.</p>`,
    fx: [
      'R = ' + F('V<sub>S</sub> − n·V<sub>F</sub>', 'I<sub>F</sub>') + ' → next E24 up',
      'P<sub>R</sub> = I²R',
      'η = n·V<sub>F</sub> / V<sub>S</sub>'
    ],
    c: [
      {
        k: 'vs',
        l: 'Supply',
        o: [
          [5, '5 V'],
          [9, '9 V'],
          [12, '12 V']
        ],
        v: 9
      },
      { k: 'n', l: 'LEDs in series', min: 1, max: 4, st: 1, v: 1, f: x => x },
      { k: 'vf', l: 'V<sub>F</sub>', min: 1.8, max: 3.3, st: 0.1, v: 2.1, u: 'V' },
      { k: 'if', l: 'I<sub>F</sub> target', min: 5, max: 30, st: 1, v: 20, u: 'A', m: 1e-3 }
    ],
    np: 0,
    x: 1,
    run(v, c) {
      const head = v.vs - v.n * v.vf,
        I0 = v.if / 1e3;
      if (head <= 0) {
        c.x.innerHTML = '';
        return [['status', 'supply too low', 'bad']];
      }
      const Rx = head / I0,
        R = eVals(1, 1e7).find(x => x >= Rx * 0.999),
        I = head / R,
        pr = I * I * R,
        pl = v.n * v.vf * I,
        eta = (v.n * v.vf) / v.vs;
      c.x.innerHTML = `<div style="display:flex;height:34px;border-radius:8px;overflow:hidden;margin:4px 0 6px;font:12.5px JetBrains Mono"><div style="width:${eta * 100}%;background:#e8875b;color:#000;padding:8px">LEDs ${(eta * 100).toFixed(0)}%</div><div style="flex:1;background:#1f1f23;padding:8px">resistor heat</div></div>`;
      return [
        ['R exact', fe(Rx, 'Ω')],
        ['R (E24)', fe(R, 'Ω'), 'hi'],
        ['actual I', fe(I, 'A')],
        ['P resistor', fe(pr, 'W'), pr > 0.125 ? 'bad' : 'ok'],
        ['P LEDs', fe(pl, 'W')],
        ['efficiency', (eta * 100).toFixed(1) + ' %']
      ];
    },
    s: [
      [
        '9 V supply',
        `<p><span class=r>R = (9 − 2.1)/20 mA = 345 Ω → 360 Ω</span> (rounding up keeps I ≤ 20 mA). I = 6.9/360 = <b>19.2 mA</b>, P<sub>R</sub> = 0.13 W.</p>`
      ],
      [
        '12 V supply',
        `<p><span class=r>R = 9.9/20 mA = 495 Ω → 510 Ω</span>, I = 19.4 mA, <span class=r>P<sub>R</sub> = 0.19 W</span>. A 0.25 W resistor technically works at 77 % of rating, but it runs hot. Rule: ≤ 50–60 % → use 0.5 W.</p>`
      ],
      [
        'Three in series from 12 V',
        `<p><span class=r>R = (12 − 6.3)/20 mA = 285 Ω → 300 Ω</span>, I = 19 mA. <span class=r>η = 6.3/12 = 52.5 %</span>. Three separate LED + resistor branches: each is only 2.1/12 = 17.5 % efficient and together they draw 3× the current (≈ 58 mA). Series strings win as long as the supply leaves enough headroom for the resistor to control the current.</p>`
      ]
    ]
  },

  {
    id: 'c3p6',
    cat: 'dio',
    tag: 'C03 P6',
    t: '1N4001 vs Schottky 1N5817: losses',
    src: 'C03 Problem 6 · Vishay datasheets',
    g: `<p>The diode conducts 1 A for fraction D of the period and blocks 12 V otherwise. R<sub>θJA</sub> = 50 °C/W, T<sub>a</sub> = 50 °C.<br>1N4001: V<sub>F</sub> 1.1 V, I<sub>R</sub> 50 µA hot, t<sub>rr</sub> &gt; 500 ns. 1N5817: V<sub>F</sub> 0.45 V, I<sub>R</sub> 10 mA hot, no recovery.</p>`,
    fx: [
      'P = D·I<sub>F</sub>·V<sub>F</sub> + (1 − D)·V<sub>R</sub>·I<sub>R</sub>',
      'T<sub>j</sub> = T<sub>a</sub> + P·R<sub>θJA</sub>',
      'Equal loss: D = ' +
        F(
          'V<sub>R</sub>(I<sub>R2</sub> − I<sub>R1</sub>)',
          'I<sub>F</sub>(V<sub>F1</sub> − V<sub>F2</sub>) + V<sub>R</sub>(I<sub>R2</sub> − I<sub>R1</sub>)'
        )
    ],
    c: [{ k: 'd', l: 'Duty cycle D', min: 0, max: 1, st: 0.01, v: 0.5, f: x => (x * 100).toFixed(0) + ' %' }],
    np: 1,
    run(v, c) {
      const p1 = D => D * 1.1 + (1 - D) * 12 * 50e-6,
        p2 = D => D * 0.45 + (1 - D) * 0.12,
        D0 = 0.1194 / 0.7694;
      plot(c.p[0], {
        x: [0, 1],
        y: [0, 1.2],
        s: [
          { f: p1, c: B, n: '1N4001' },
          { f: p2, c: A, n: '1N5817' }
        ],
        leg: 1,
        vl: [[D0, 'D = 0.155']],
        dt: [
          [v.d, p1(v.d), B],
          [v.d, p2(v.d), A]
        ],
        xl: 'D',
        yl: 'P (W)',
        h: 210
      });
      return [
        ['1N4001 loss', fe(p1(v.d), 'W')],
        ['1N4001 Tj', (50 + p1(v.d) * 50).toFixed(1) + ' °C'],
        ['1N5817 loss', fe(p2(v.d), 'W')],
        ['1N5817 Tj', (50 + p2(v.d) * 50).toFixed(1) + ' °C'],
        ['better', p1(v.d) < p2(v.d) ? '1N4001' : '1N5817', 'hi']
      ];
    },
    s: [
      [
        'Losses at D = 0.5',
        `<p>1N4001: forward 0.5·1·1.1 = 0.55 W, leakage 0.5·12·50 µA = 0.3 mW → <span class=r>0.55 W, T<sub>j</sub> = 77.5 °C</span>.<br>1N5817: forward 0.5·0.45 = 0.225 W, leakage 0.5·12·10 mA = 0.06 W → <span class=r>0.285 W, T<sub>j</sub> = 64 °C</span>.</p>`
      ],
      [
        'Break-even duty cycle',
        `<p>D·1.1 + (1−D)·0.0006 = D·0.45 + (1−D)·0.12 → <span class=r>D ≈ 0.155</span>. Below about 15 % the diode spends most of the time blocking, and the Schottky's large hot leakage (0.12 W while blocking) outweighs its lower V<sub>F</sub>, so the <b>1N4001 is better</b>. Above that, the Schottky wins.</p>`
      ],
      [
        'Why the 1N4001 fails at 100 kHz',
        `<p>Period 10 µs. After every turn-off the 1N4001 keeps conducting <b>backwards</b> for over 500 ns while its stored charge is removed. That causes a reverse current spike at 12 V every cycle, which means switching loss and EMI that (a) ignored. It is ≥10 % of each half-period. The Schottky has no minority-carrier storage.</p>`
      ],
      [
        'Schottky near T<sub>j,max</sub>',
        `<p>Schottky leakage grows roughly exponentially with temperature (about doubling every ~10 °C). More heat gives more leakage, which gives more heat: <b>thermal runaway</b>, especially at high V<sub>R</sub>. Its T<sub>j,max</sub> (125 °C) is also lower than silicon's, so keep a generous margin.</p>`
      ]
    ]
  },

  {
    id: 'c3p7',
    cat: 'dio',
    tag: 'C03 P7',
    t: 'Diode clipper with bias voltages',
    src: 'C03 Problem 7',
    g: `<p>Sine 10 V amplitude through R1. D1 (anode at output) goes to a 4 V battery with + on the diode side. D2 (cathode at output) goes to a 6 V battery with + at ground, so its top sits at −6 V. Silicon V<sub>F</sub> = 0.7 V.</p>`,
    fx: [
      'D1 conducts when v<sub>out</sub> &gt; 4 + 0.7 = 4.7 V',
      'D2 conducts when v<sub>out</sub> &lt; −6 − 0.7 = −6.7 V',
      'between: v<sub>out</sub> = v<sub>in</sub> (no current in R1)'
    ],
    c: [
      { k: 'a', l: 'Input amplitude', min: 2, max: 15, st: 0.5, v: 10, u: 'V' },
      { k: 'b1', l: 'Battery 1', min: 0, max: 9, st: 0.5, v: 4, u: 'V' },
      { k: 'b2', l: 'Battery 2', min: 0, max: 9, st: 0.5, v: 6, u: 'V' }
    ],
    np: 1,
    run(v, c) {
      const hi = v.b1 + 0.7,
        lo = -v.b2 - 0.7;
      plot(c.p[0], {
        x: [0, 2],
        y: [-16, 16],
        s: [
          { f: t => v.a * Math.sin(2 * Math.PI * t), c: M, d: 1, n: 'vin' },
          { f: t => clamp(v.a * Math.sin(2 * Math.PI * t), lo, hi), c: A, n: 'vout' }
        ],
        leg: 1,
        hl: [
          [hi, '+' + hi.toFixed(1) + ' V', A],
          [lo, lo.toFixed(1) + ' V', A]
        ],
        xl: 'time (periods)',
        h: 210
      });
      return [
        ['upper clip', fe(hi, 'V'), 'hi'],
        ['lower clip', fe(lo, 'V'), 'hi'],
        ['max drop on R1', fe(Math.max(v.a - hi, -lo - v.a, 0), 'V')]
      ];
    },
    s: [
      [
        'Clipping levels',
        `<p>D1's cathode sits at +4 V, so it starts conducting at <span class=r>+4.7 V</span> and holds the output there. D2's anode sits at −6 V, so it conducts at <span class=r>−6.7 V</span>. Between those levels both diodes are off and v<sub>out</sub> = v<sub>in</sub>. The sine is flattened at +4.7 V and −6.7 V (an asymmetric clip).</p>`
      ],
      [
        'Purpose of R1',
        `<p>R1 <b>limits the current</b> when a diode conducts and takes up the difference v<sub>in</sub> − v<sub>clip</sub> (up to 5.3 V here). Without it, the conducting diode and battery would short the source directly.</p>`
      ]
    ]
  }
);
