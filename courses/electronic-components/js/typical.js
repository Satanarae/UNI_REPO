/* =========================================================
   Electronic Components · typical.js
   "Typical in work" page: E24 divider finder, rules of thumb, E24 table.
   ========================================================= */
(function () {
  /* ---------- divider finder ---------- */
  const PRE = [
    ['×1/10 (10 V → 1 V)', 10, 1],
    ['×1/2 mid-rail (3.3 → 1.65)', 3.3, 1.65],
    ['12 V → 3.3 V ADC', 12, 3.3],
    ['5 V → 3.3 V logic', 5, 3.3],
    ['24 V → 3.3 V ADC', 24, 3.3],
    ['×1/11 (0–33 V → 3 V)', 33, 3],
    ['Li-ion 4.2 V → 1.1 V ref', 4.2, 1.1]
  ];
  $('#dPre').innerHTML = PRE.map(
    (p, i) => `<button type=button class=chip data-i=${i}>${p[0]}</button>`
  ).join('');
  $('#dPre').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const p = PRE[b.dataset.i];
    $('#dVin').value = p[1];
    $('#dVout').value = p[2];
    finder();
  });
  function finder() {
    const vin = +$('#dVin').value,
      vo = +$('#dVout').value,
      [lo, hi] = $('#dRng').value.split(',').map(Number),
      RL = +$('#dRL').value * 1e3 || Infinity,
      ser = $('#dSer').value == '12' ? E12 : E24;
    const tab = $('#dTab');
    if (!(vin > 0 && vo > 0 && vo < vin)) {
      tab.innerHTML = '<tr><td>Need 0 &lt; Vout &lt; Vin</td></tr>';
      $('#dSch').innerHTML = divSVG({});
      return;
    }
    const vals = eVals(lo / 20, hi, ser),
      res = [];
    for (const r2 of vals)
      for (const r1 of vals) {
        const t = r1 + r2;
        if (t < lo || t > hi) continue;
        const v = (vin * par(r2, RL)) / (r1 + par(r2, RL));
        res.push({ r1, r2, v, e: v / vo - 1 });
      }
    res.sort((a, b) => Math.abs(a.e) - Math.abs(b.e) || a.r1 + a.r2 - (b.r1 + b.r2));
    const seen = new Set(),
      top = [];
    for (const r of res) {
      const k = r.e.toFixed(4);
      if (seen.has(k)) continue;
      seen.add(k);
      top.push(r);
      if (top.length == 6) break;
    }
    if (!top.length) {
      tab.innerHTML = '<tr><td>No pair in this range</td></tr>';
      return;
    }
    tab.innerHTML = `<thead><tr><th>R1 (top)</th><th>R2 (bottom)</th><th>Vout</th><th>error</th><th>current</th><th>Rout</th></tr></thead><tbody>${top.map((r, i) => `<tr class="${i ? '' : 'best'}"><td>${fe(r.r1, 'Ω')}</td><td>${fe(r.r2, 'Ω')}</td><td>${r.v.toFixed(3)} V</td><td>${pc(r.e)}</td><td>${fe(vin / (r.r1 + par(r.r2, RL)), 'A')}</td><td>${fe(par(r.r1, par(r.r2, RL)), 'Ω')}</td></tr>`).join('')}</tbody>`;
    const b = top[0];
    $('#dSch').innerHTML = divSVG({
      vin: fe(vin, 'V'),
      r1: fe(b.r1, 'Ω'),
      r2: fe(b.r2, 'Ω'),
      vo: b.v.toFixed(3) + ' V',
      load: isFinite(RL) ? 'r' : null,
      rl: fe(RL, 'Ω')
    });
  }
  ['dVin', 'dVout', 'dRng', 'dRL', 'dSer'].forEach(i => $('#' + i).addEventListener('input', finder));
  finder();

  /* ---------- rules of thumb ---------- */
  const RULES = [
    [
      'Dividers that behave',
      'Vout = Vin·R2/(R1+R2)',
      [
        'Bleeder (divider) current ≥ 10× the load current, or the load sags Vout.',
        'Output resistance = R1∥R2. Each mA drawn costs R1∥R2 × 1 mA volts.',
        'ADC input: 10–100 kΩ total, plus 100 nF from Vout to GND so the ADC sampling cap sees a stiff source.',
        'Battery monitors: 100 k–1 MΩ to keep the drain in µA. Add the capacitor.',
        'Need real current? Use a regulator or op-amp buffer, not a divider (Ex 3).'
      ]
    ],
    [
      'Common ratios from E24',
      '',
      [
        '×1/2 → 10 k / 10 k',
        '×1/3 → 20 k / 10 k',
        '×1/10 → 18 k / 2.0 k (exact) or 91 k / 10 k (0.99 %)',
        '×1/11 → 100 k / 10 k',
        '5 V → 3.3 V → 10 k / 20 k (3.33 V)',
        '12 V → 3.3 V → 27 k / 10 k (3.24 V)'
      ]
    ],
    [
      'Temperature & tolerance',
      'ΔR = R·TCR·ΔT',
      [
        'Thick film: 100–200 ppm/°C. Metal/thin film: 25–50 ppm. Precision: 5–10 ppm.',
        'In a ratio, matched TCR cancels. Mismatch is what drifts (Ex 6).',
        'Tolerance: 1 % parts are standard and cost the same as 5 %.'
      ]
    ],
    [
      'Resistor power',
      'P = I²R = V²/R',
      [
        'Use ≤ 50 % of the rating for long life.',
        '0603 ≈ 0.1 W, 0805 ≈ 0.125 W, 1206 ≈ 0.25 W, THT 0.25–0.6 W.',
        'Check the no-load or worst-case condition, e.g. Zener feed resistors (C03 P4).'
      ]
    ],
    [
      'LEDs',
      'R = (VS − n·VF)/IF',
      [
        'VF: red 1.8–2.0 V, yellow/green (GaP) 2.0–2.2 V, blue/white/true green 2.8–3.3 V.',
        'Indicator: 2–5 mA is plenty with modern LEDs; 20 mA is the classic maximum.',
        'Round R up. Series strings are more efficient than parallel branches.'
      ]
    ],
    [
      'Pull-ups & open collector',
      'RP,min = (Vpull − VOL)/IOL',
      [
        'Open-collector/drain output: R sets the HIGH level, so it doubles as a level shifter.',
        'tr ≈ 2.2·RP·C. 10 k is the slow default; I²C uses 4.7 k (100 kHz) or 2.2 k (400 kHz).',
        'Buttons/reset pins: 10 k–47 k.'
      ]
    ],
    [
      'Comparators',
      'ΔVhyst = VCC·R1/R2',
      [
        'Always add hysteresis for slow or noisy signals (C02 P2), a few % of full scale.',
        'Respect the common-mode range: LM393 inputs only up to VCC − 1.5 V.',
        "Don't use an op-amp as a comparator: slow, ±rail output, no open collector."
      ]
    ],
    [
      'Op-amps',
      'G = −Rf/R1 · G = 1 + R2/R1',
      [
        'Classic parts (741) need ~2 V headroom per rail; choose rail-to-rail for 3.3–5 V.',
        'Single supply: bias IN+ at mid-rail, AC-couple.',
        'Full-power bandwidth: fmax = SR/(2π·Vp).',
        'Feedback resistors 1 k–100 k; decouple supply pins with 100 nF.'
      ]
    ],
    [
      'RC & timing',
      'τ = RC · kΩ×µF = ms',
      [
        '63 % at 1τ, 86 % at 2τ, 95 % at 3τ, 98 % at 3.9τ, 99.3 % at 5τ.',
        'Time between levels: t = τ·ln(gap at start / gap at end).',
        'Use the Thévenin resistance the capacitor sees (C02 P5).',
        'f0 = 1/(2πRC): 1 k + 1 µF → 159 Hz, 10 k + 100 n → 159 Hz.',
        '555: f = 1.44/((RA+2RB)C).'
      ]
    ],
    [
      'Capacitors in practice',
      'XC = 1/(2πfC)',
      [
        '100 nF ceramic at every IC supply pin, plus 10–100 µF bulk per board.',
        'Above ~10 kHz an electrolytic is ESR, not capacitance: parallel several (C02 P6).',
        'Voltage rating ≥ 1.5–2× working voltage. Ceramics (X7R/X5R) lose capacitance under DC bias.',
        'Ripple current heats via ESR: P = Irms²·ESR.'
      ]
    ],
    [
      'Mains & rectifiers',
      'Vpk = √2·Vrms − n·0.7',
      [
        'Bridge: two diode drops. Half-wave: one, but avoid it.',
        'Full-wave ripple ΔV ≈ I/(2fC): 1 A, 1 V ripple, 50 Hz → 10 000 µF.',
        'Small transformers read ~10 % high with no load: size the capacitor voltage for that plus +10 % mains.',
        'Inrush ≈ Vpk/Rwinding: check IFSM, add an NTC.',
        'On mains: 1N4007 (1000 V). Diode avg current = I/2 in a bridge.'
      ]
    ],
    [
      'Diodes',
      'Si 0.7 · Schottky 0.3–0.45 · Ge 0.3',
      [
        'Schottky: low VF and no recovery, but leakage explodes when hot. Avoid at low duty or high temperature.',
        'Standard 1N400x: trr > 500 ns, only for 50/60 Hz.',
        'Zener: run IZ well above the knee (5–20 mA). Check PZ with no load and max Vin.',
        'Zeners above ~5.6 V drift up with temperature; ~5.1–5.6 V is the most stable.'
      ]
    ],
    [
      'Thermal',
      'Tj = Ta + P·Σθ',
      [
        'Thermal resistances add in series: θJC + θCS + θSA.',
        'Derating: allowed P drops by 1/θ watts per °C of ambient.',
        'Linear regulator: P = (Vin − Vout)·I; dropout 2 V (78xx) or 0.1–0.5 V (LDO).',
        'Short circuit is the worst case: use foldback or a fuse.'
      ]
    ],
    [
      'Sensors: NTC',
      'R(T) = R0·e^{β(1/T − 1/T0)}',
      [
        'Workhorse: 10 k NTC, β ≈ 3950–3977 K, with a 10 k fixed resistor → mid-scale at 25 °C.',
        'Best linearity around T where R1 = R(T).',
        'Kelvin in the formula! Keep the current low (self-heating).',
        'The β model drifts a few % from datasheet tables far from 25 °C; use the table or Steinhart–Hart for accuracy.'
      ]
    ],
    [
      'Sources & batteries',
      'Rint = ΔV/ΔI',
      [
        'Thévenin: Voc, then short the sources and look in. Or Rth = Voc/Isc.',
        "Car battery: a few mΩ when healthy (Ex 7). AA alkaline: ~0.1–0.3 Ω. Coin cell: ~10–20 Ω, so it can't deliver bursts.",
        'Max power to a load at RL = Rth (efficiency is then only 50 %).'
      ]
    ]
  ];
  $('#rules').innerHTML = RULES.map(
    ([h, e, l]) =>
      `<div class=rule-card><h4>${h}</h4>${e ? `<div class=eqs>${e}</div>` : ''}<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>`
  ).join('');

  /* ---------- E24 table ---------- */
  $('#e24').innerHTML = E24.map((x, i) => `<span class="${i % 2 ? '' : 'e12'}">${x.toFixed(1)}</span>`).join(
    ''
  );
})();
