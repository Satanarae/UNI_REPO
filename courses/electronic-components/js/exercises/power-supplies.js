/* =========================================================
   Electronic Components · exercises/power-supplies.js
   Transformers & rectifiers: C03 P1, C03 P2, C03 P3, C03 P8.
   Each exercise: g = problem text, fx = formulas, c = controls,
   run(values, ctx) = redraws the graphs and returns the readouts, s = worked answers.
   ========================================================= */
EXERCISES.push(
  {
    id: 'c3p1',
    cat: 'pwr',
    tag: 'C03 P1',
    t: 'Mains transformer: ratio, currents, turns',
    src: 'C03 Problem 1',
    g: `<p>20 VA, 230 V / 12 V, 50 Hz. Core A = 4 cm², B<sub>max</sub> = 1.2 T. No-load secondary voltage is 10 % above the loaded value.</p>`,
    fx: [
      'n = V<sub>1</sub>/V<sub>2</sub> = N<sub>1</sub>/N<sub>2</sub> , I<sub>1</sub>/I<sub>2</sub> = 1/n',
      'V<sub>rms</sub> = 4.44·f·N·B<sub>max</sub>·A → turns per volt = 1/(4.44 f B A)',
      'I = S / V'
    ],
    c: [
      { k: 's', l: 'Rating S', min: 5, max: 100, st: 1, v: 20, u: 'VA' },
      { k: 'v2', l: 'Secondary V<sub>2</sub>', min: 5, max: 48, st: 1, v: 12, u: 'V' },
      { k: 'a', l: 'Core area A', min: 1, max: 20, st: 0.5, v: 4, f: x => x + ' cm²' },
      { k: 'b', l: 'B<sub>max</sub>', min: 0.8, max: 1.6, st: 0.05, v: 1.2, u: 'T' }
    ],
    np: 0,
    run(v) {
      const tpv = 1 / (4.44 * 50 * v.b * v.a * 1e-4);
      return [
        ['turns ratio n', (230 / v.v2).toFixed(2)],
        ['V2 peak', fe(v.v2 * Math.SQRT2, 'V')],
        ['I2 rated', fe(v.s / v.v2, 'A')],
        ['I1 rated', fe(v.s / 230, 'A')],
        ['turns per volt', tpv.toFixed(2)],
        ['N1', Math.round(230 * tpv), 'hi'],
        ['N2', Math.round(v.v2 * tpv), 'hi'],
        ['N2 (+10 % no-load)', Math.round(1.1 * v.v2 * tpv), 'hi']
      ];
    },
    s: [
      [
        'Ratio, peak, currents',
        `<p><span class=r>n = 230/12 = 19.2</span>, <span class=r>V<sub>2p</sub> = √2·12 = 17.0 V</span>, <span class=r>I<sub>2</sub> = 20 VA/12 V = 1.67 A</span>, <span class=r>I<sub>1</sub> = 20/230 = 87 mA</span>. Current scales opposite to voltage because power is conserved.</p>`
      ],
      [
        'N1 and N2',
        `<p>One turn carries <span class=r>4.44·50·1.2·4·10<sup>−4</sup> = 0.107 V</span>, i.e. 9.38 turns per volt. <b>N1 = 230·9.38 ≈ 2158</b>, <b>N2 = 12·9.38 ≈ 113</b>.</p>`
      ],
      [
        'Compensating winding resistance',
        `<p>For 12 V under load, the no-load voltage must be 13.2 V: <span class=r>N2 = 13.2·9.38 ≈ 124 turns</span>. The no-load voltage is then 13.2 V, which is 18.7 V peak. That figure matters for capacitor ratings in P3.</p>`
      ]
    ]
  },

  {
    id: 'c3p2',
    cat: 'pwr',
    tag: 'C03 P2',
    t: 'Half-wave rectifier',
    src: 'C03 Problem 2',
    g: `<p>Secondary 12 V rms, R<sub>L</sub> = 100 Ω, silicon diode V<sub>F</sub> = 0.7 V, no capacitor.</p>`,
    fx: [
      'V<sub>p,out</sub> = √2·V<sub>rms</sub> − V<sub>F</sub>',
      'V<sub>DC</sub> = V<sub>p,out</sub>/π , V<sub>rms,out</sub> = V<sub>p,out</sub>/2',
      'PIV = V<sub>p</sub> (secondary peak)'
    ],
    c: [
      { k: 'rl', l: 'R<sub>L</sub>', e: [10, 1e3], v: 100, u: 'Ω' },
      { k: 'vf', l: 'V<sub>F</sub>', min: 0, max: 1, st: 0.05, v: 0.7, u: 'V' }
    ],
    np: 1,
    run(v, c) {
      const vp = 12 * Math.SQRT2,
        vo = vp - v.vf,
        vdc = vo / Math.PI;
      plot(c.p[0], {
        x: [0, 40],
        y: [-18, 18],
        s: [
          { f: t => vp * Math.sin((2 * Math.PI * t) / 20), c: M, d: 1, n: 'v2' },
          { f: t => Math.max(0, vp * Math.sin((2 * Math.PI * t) / 20) - v.vf), c: A, n: 'vout' }
        ],
        leg: 1,
        hl: [[vdc, 'VDC', B]],
        xl: 't (ms)',
        h: 190
      });
      return [
        ['Vp,out', fe(vo, 'V')],
        ['VDC', fe(vdc, 'V'), 'hi'],
        ['IDC', fe(vdc / v.rl, 'A')],
        ['P load', fe((vo / 2) ** 2 / v.rl, 'W')],
        ['PIV', fe(vp, 'V')]
      ];
    },
    s: [
      [
        'Peak, DC voltage and current',
        `<p><span class=r>V<sub>p,out</sub> = 17.0 − 0.7 = 16.3 V</span>, <span class=r>V<sub>DC</sub> = 16.3/π = 5.18 V</span>, <span class=r>I<sub>DC</sub> = 51.8 mA</span>.</p>`
      ],
      [
        'Power and PIV',
        `<p><span class=r>V<sub>rms,out</sub> = 8.14 V → P = 8.14²/100 = 0.66 W</span>. In the negative half-cycle the load carries no current, so the diode blocks the whole secondary peak: <b>PIV = 17.0 V</b>.</p>`
      ],
      [
        'Compared with 0.45·V<sub>rms</sub>',
        `<p>Ideal: 0.45·12 = 5.4 V. The real value of 5.18 V is lower because every peak loses 0.7 V. Half-wave is rarely used directly: the output is zero half the time (huge 50 Hz ripple), and the transformer carries a DC component that pushes the core towards saturation. Only half the cycles do any work.</p>`
      ]
    ]
  },

  {
    id: 'c3p3',
    cat: 'pwr',
    tag: 'C03 P3',
    t: 'Bridge rectifier with smoothing capacitor',
    src: 'C03 Problem 3 · 1N4001 datasheet',
    g: `<p>12 V rms secondary, bridge of four 1N4001, load 0.5 A, ripple ≤ 1 V p-p. 1N4001: V<sub>RRM</sub> 50 V, I<sub>F(AV)</sub> 1 A, I<sub>FSM</sub> 30 A, V<sub>F</sub> max 1.1 V, R<sub>θJA</sub> 50 °C/W.</p>`,
    fx: [
      'V<sub>pk</sub> = √2·V<sub>rms</sub> − 2·V<sub>F</sub> <em>two diodes conduct</em>',
      'C<sub>min</sub> = ' + F('I', '2f·ΔV') + ' , ΔV = ' + F('I', '2fC'),
      'I<sub>diode,avg</sub> = I/2 , P ≈ I<sub>avg</sub>·V<sub>F</sub>',
      'I<sub>inrush</sub> ≈ V<sub>p</sub>/R<sub>winding</sub>'
    ],
    c: [
      { k: 'c', l: 'C', min: 1e3, max: 1e4, st: 100, v: 6800, f: x => x + ' µF' },
      { k: 'i', l: 'Load current', min: 0.1, max: 1, st: 0.05, v: 0.5, u: 'A' }
    ],
    np: 1,
    run(v, c) {
      const vp = 12 * Math.SQRT2 - 1.4,
        C = v.c * 1e-6,
        dv = v.i / (100 * C),
        pts = [],
        rect = [];
      let x = 0;
      const N = 800,
        dt = 0.04 / N;
      for (let k = 0; k <= N; k++) {
        const t = k * dt,
          r = Math.abs(12 * Math.SQRT2 * Math.sin(2 * Math.PI * 50 * t)) - 1.4;
        x = Math.max(r, x - (v.i / C) * dt);
        rect.push([t * 1e3, r]);
        pts.push([t * 1e3, x]);
      }
      plot(c.p[0], {
        x: [0, 40],
        y: [0, 18],
        s: [
          { p: rect, c: M, d: 1, n: 'rectified' },
          { p: pts, c: A, n: 'capacitor' }
        ],
        leg: 1,
        hl: [
          [vp, 'Vpk'],
          [vp - dv, 'Vmin', B]
        ],
        xl: 't (ms)',
        h: 200
      });
      const pd = (v.i / 2) * 1.1;
      return [
        ['Vpk', fe(vp, 'V')],
        ['ΔV', fe(dv, 'V'), dv > 1 ? 'bad' : 'ok'],
        ['Vmin / Vavg', (vp - dv).toFixed(2) + ' / ' + (vp - dv / 2).toFixed(2) + ' V'],
        ['C for 1 V', fe(v.i / 100, 'F')],
        ['diode avg I', fe(v.i / 2, 'A')],
        ['diode loss / rise', fe(pd, 'W') + ' / ' + (pd * 50).toFixed(0) + ' °C']
      ];
    },
    s: [
      [
        'Peak capacitor voltage',
        `<p>In a bridge, two diodes conduct at a time: <span class=r>V<sub>pk</sub> = 17.0 − 2·0.7 = 15.6 V</span>.</p>`
      ],
      [
        'Capacitance, ripple, rating',
        `<p><span class=r>C<sub>min</sub> = 0.5/(2·50·1) = 5000 µF</span> → choose <b>6800 µF</b>: ΔV = 0.5/(100·6800 µ) = 0.74 V, V<sub>min</sub> = 14.8 V, V<sub>avg</sub> ≈ 15.2 V.</p><p>Rating: at no load the secondary is 10 % higher (13.2 V → 18.7 V peak), so the capacitor sees about 17.3 V, and about 19 V at +10 % mains. Use a <b>25 V</b> capacitor.</p>`
      ],
      [
        'Diode loss and temperature',
        `<p>Each diode conducts every other half-cycle: <span class=r>I<sub>avg</sub> = 0.25 A</span>. Worst case <span class=r>P ≈ 0.25·1.1 = 0.28 W → ΔT = 0.28·50 ≈ 14 °C</span>. 0.25 A ≪ 1 A ✓. The peaks are several amps, though, because C only recharges near the top of each sine.</p>`
      ],
      [
        'Inrush at switch-on',
        `<p>The empty capacitor looks like a short: <span class=r>I<sub>pk</sub> ≈ 17 V/0.4 Ω ≈ 40 A</span> &gt; I<sub>FSM</sub> = 30 A ✗. Fixes: an NTC inrush limiter or series resistor, soft start, or bigger diodes (1N5400 series: 3 A, I<sub>FSM</sub> 200 A).</p>`
      ],
      [
        'Straight from 230 V mains',
        `<p>Peak 230·√2 = 325 V, about 358 V at +10 %. 1N4004 (400 V) has no margin. Minimum <b>1N4005 (600 V)</b>; in practice <b>1N4007 (1000 V)</b> is used to survive mains transients, and it costs the same.</p>`
      ]
    ]
  },

  {
    id: 'c3p8',
    cat: 'pwr',
    tag: 'C03 P8',
    t: 'Unregulated supply + heat sink for a 5 V / 2 A regulator',
    src: 'C03 Problem 8',
    g: `<p>10 V rms transformer + bridge + C → linear regulator (dropout 2 V) → 5 V, 2 A. C peaks at 12 V at nominal mains. Mains ±10 %, C tolerance −20 %. θ<sub>JC</sub> 1.5, θ<sub>CS</sub> 0.3, θ<sub>SA</sub> 2.3 °C/W; T<sub>A</sub> ≤ 50 °C, T<sub>J</sub> ≤ 150 °C.</p>`,
    fx: [
      'V<sub>in,min</sub> = V<sub>out</sub> + dropout = 7 V',
      'ΔV ≈ I·T/C , T = 10 ms',
      'P = (V<sub>in,avg</sub> − V<sub>out</sub>)·I',
      'T<sub>J</sub> = T<sub>A</sub> + P(θ<sub>JC</sub>+θ<sub>CS</sub>+θ<sub>SA</sub>) <em>heat flow like current through series resistors</em>'
    ],
    c: [
      { k: 'mn', l: 'Mains', min: -10, max: 10, st: 1, v: 10, f: x => (x > 0 ? '+' : '') + x + ' %' },
      {
        k: 'c',
        l: 'C (nominal)',
        o: [
          [1e4, '10 000 µF'],
          [15e3, '15 000 µF'],
          [22e3, '22 000 µF']
        ],
        v: 15e3
      },
      { k: 'tol', l: 'C at −20 %', chk: 1, v: 0 },
      { k: 'i', l: 'Load current', min: 0.1, max: 2, st: 0.1, v: 2, u: 'A' },
      { k: 'ta', l: 'Ambient', min: 25, max: 50, st: 1, v: 50, f: x => x + ' °C' },
      { k: 'sc', l: 'Output short-circuited', chk: 1, v: 0 }
    ],
    np: 1,
    run(v, c) {
      const vp = 12 * (1 + v.mn / 100),
        C = v.c * 1e-6 * (v.tol ? 0.8 : 1),
        dv = (v.i * 0.01) / C,
        va = vp - dv / 2,
        P = (va - (v.sc ? 0 : 5)) * v.i,
        tj = v.ta + P * 4.1,
        vm = vp - dv;
      const pts = [];
      let x = 0;
      const N = 800,
        dt = 0.04 / N;
      for (let k = 0; k <= N; k++) {
        const t = k * dt,
          r = Math.abs(vp * Math.sin(2 * Math.PI * 50 * t));
        x = Math.max(r, x - (v.i / C) * dt);
        pts.push([t * 1e3, x]);
      }
      plot(c.p[0], {
        x: [0, 40],
        y: [0, 14],
        s: [{ p: pts, c: A, n: 'Vin of regulator' }],
        leg: 1,
        band: [['y', 0, 7, '#ff6b6b']],
        hl: [
          [7, '7 V min', W],
          [5, 'Vout 5 V', B]
        ],
        xl: 't (ms)',
        h: 200
      });
      return [
        ['Vin peak', fe(vp, 'V')],
        ['ripple ΔV', fe(dv, 'V')],
        ['Vin min', fe(vm, 'V'), vm < 7 ? 'bad' : 'ok'],
        ['P transistor', fe(P, 'W')],
        ['TJ', tj.toFixed(0) + ' °C', tj > 150 ? 'bad' : 'hi'],
        ['Pmax at this TA', fe((150 - v.ta) / 4.1, 'W')]
      ];
    },
    s: [
      [
        'Minimum V<sub>in</sub> and ripple budget',
        `<p><span class=r>V<sub>in,min</sub> = 5 + 2 = 7 V</span>. At low mains the peak is 12·0.9 = 10.8 V, so in theory 3.8 V of ripple would fit. Designers still aim for ΔV ≤ 2 V to leave margin for transformer sag under load, larger diode drops, capacitor ageing (C falls, ESR rises), a ripple that isn't a perfect ramp, and mains dips.</p>`
      ],
      [
        'Choosing C',
        `<p><span class=r>C = 2 A·10 ms/2 V = 10 000 µF</span>. With −20 % tolerance you need 12 500 µF nominal → <b>15 000 µF</b>. Worst case (low mains, C = 12 000 µF): ΔV = 1.67 V, V<sub>min</sub> = 10.8 − 1.67 = 9.1 V &gt; 7 V ✓.</p>`
      ],
      [
        'Diode current, oversized C',
        `<p>Each diode carries <span class=r>2 A/2 = 1 A</span> on average, which is right at the 1N4001's rating (at 75 °C) with much higher peaks. Use a <b>3 A type</b> (1N5400). A bigger C makes the charging pulses shorter and taller, which raises the RMS current. That heats the transformer (needs more VA), stresses the diodes and raises inrush.</p>`
      ],
      [
        'Dissipation at high mains',
        `<p>Peak 13.2 V, ΔV with 15 000 µF = 1.33 V → <span class=r>V<sub>in,avg</sub> ≈ 12.5 V</span>. <span class=r>P = (12.5 − 5)·2 = 15.1 W</span>. θ total = 4.1 °C/W → <span class=r>T<sub>J</sub> = 50 + 15.1·4.1 ≈ 112 °C</span> ✓.</p>`
      ],
      [
        'Short circuit and foldback',
        `<p>The output at 0 V puts the whole V<sub>in</sub> across the transistor: <span class=r>P = 12.5·2 = 25 W → T<sub>J</sub> ≈ 153 °C</span> ✗, over the limit. With foldback to 0.5 A: V<sub>in</sub> ≈ 13 V, <span class=r>P ≈ 6.5 W → T<sub>J</sub> ≈ 77 °C</span> ✓. This is why regulators fold back.</p>`
      ],
      [
        'Derating',
        `<p><span class=r>P<sub>max</sub> = (150 − 25)/4.1 = 30.5 W</span> at 25 °C. Every 1 °C of ambient rise removes <b>1/4.1 = 0.24 W</b>.</p>`
      ]
    ]
  }
);
