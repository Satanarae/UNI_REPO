/* =========================================================
   Electronic Components · methods/dividers.js
   How to solve the voltage divider exercises (Ex 1, 2, 3, 6).
   These are methods, not answers: the numbers are in the
   worked solutions under each exercise.
     topic     the general approach for this kind of problem
     idea      what kind of problem the exercise is, in one line
     steps     the order to work in
     check     how to test your own answer
     traps     the usual mistakes
   ========================================================= */
addMethods('div', {
  topic: {
    title: 'How to approach any divider problem',
    steps: [
      'Draw the circuit and label the output node. Ask first: is anything connected to the output (a load resistor, or a load current)?',
      'No load: R1 and R2 carry the same current, so V<sub>out</sub> = V<sub>in</sub>·R2/(R1+R2).',
      'Load resistor R<sub>L</sub>: it is in parallel with R2, so replace R2 by R2∥R<sub>L</sub> in the same formula.',
      'Load given as a current: use KCL at the output node (current in through R1 = current down R2 + load current), or model the divider as a Thévenin source V<sub>th</sub>, R<sub>th</sub> = R1∥R2.',
      'Designing: pick the divider current (about 10× the load current) or make R2 several times smaller than R<sub>L</sub>, compute R1 and R2, round to E24, then recompute V<sub>out</sub> with the rounded values.',
      'Finish with KVL (the voltages must add up to V<sub>in</sub>) and the power in each resistor.'
    ]
  },

  ex1: {
    idea: 'An unloaded divider is two resistors in series: one current flows through both, and V<sub>in</sub> splits in proportion to resistance.',
    steps: [
      'Confirm nothing is connected to the output, so R1 and R2 carry the same current.',
      'Find that current from the total resistance: i = V<sub>in</sub>/(R1+R2).',
      'Apply Ohm’s law to each resistor (U = i·R) and substitute i. That gives U<sub>R1</sub> and U<sub>R2</sub> in terms of V<sub>in</sub>.',
      'For R2 → 2·R2, put 2R2 into the formula in both the numerator and the denominator. Then compare with the original, either as a ratio or by trying R1 = R2.',
      'Describe the two limits: R2 much smaller than R1, and R2 much larger than R1.'
    ],
    check: [
      'U<sub>R1</sub> + U<sub>R2</sub> must equal V<sub>in</sub> (KVL).',
      'A resistance ratio has no unit, so V<sub>out</sub> is in volts like V<sub>in</sub>.'
    ],
    traps: [
      'Doubling R2 does not double U<sub>R2</sub>: the total resistance, and so the current, changes too.'
    ]
  },

  ex2: {
    idea: 'The load sits in parallel with R2, so the bottom half of the divider is R2∥R<sub>L</sub>, not R2.',
    steps: [
      'Redraw the circuit with R2 and R<sub>L</sub> merged into one resistor, R2∥R<sub>L</sub> = R2·R<sub>L</sub>/(R2+R<sub>L</sub>).',
      'Write V<sub>out</sub> = V<sub>in</sub>·(R2∥R<sub>L</sub>)/(R1 + R2∥R<sub>L</sub>). Getting half of V<sub>in</sub> means both legs are equal: R1 = R2∥R<sub>L</sub>.',
      'Choose R2 first, about 5–10× smaller than R<sub>L</sub>, so the load has little influence. Compute R2∥R<sub>L</sub>.',
      'Set R1 equal to it and pick the nearest E24 value.',
      'Recalculate V<sub>out</sub> with the real E24 values and give the error in %.',
      'Load current: i<sub>L</sub> = V<sub>out</sub>/R<sub>L</sub>. For R<sub>L</sub> halved, keep R1 and R2, recompute R2∥R<sub>L</sub> and then V<sub>out</sub>.'
    ],
    check: [
      'Work out the naive 10 k/10 k design that ignores R<sub>L</sub>. It should miss 5 V clearly; that shows why the load matters.'
    ],
    traps: [
      'Using R2 alone in the divider formula while a load is connected.',
      'Forgetting to recompute V<sub>out</sub> after rounding to E24.'
    ]
  },

  ex3: {
    idea: 'The load is given as a current, so use KCL at the output node and the rule “divider current ≈ 10× load current”.',
    steps: [
      'Label the currents: i<sub>1</sub> through R1 into the node, i<sub>2</sub> through R2 to ground, i<sub>L</sub> out to the load. KCL: i<sub>1</sub> = i<sub>2</sub> + i<sub>L</sub>.',
      'Choose i<sub>2</sub> ≈ 10·i<sub>L</sub> so the load barely disturbs V<sub>out</sub>.',
      'R2 has V<sub>out</sub> across it: R2 = V<sub>out</sub>/i<sub>2</sub>.',
      'R1 carries i<sub>1</sub> = i<sub>2</sub> + i<sub>L</sub> and drops V<sub>in</sub> − V<sub>out</sub>: R1 = (V<sub>in</sub> − V<sub>out</sub>)/i<sub>1</sub>. Round both to E24.',
      'Check with Thévenin: V<sub>th</sub> = V<sub>in</sub>·R2/(R1+R2), R<sub>th</sub> = R1∥R2, V<sub>out</sub> = V<sub>th</sub> − i<sub>L</sub>·R<sub>th</sub>.',
      'For a doubled load current, reuse the same model: the extra drop is R<sub>th</sub>·Δi<sub>L</sub>.'
    ],
    check: [
      'Power in R1: P = i<sub>1</sub>²·R1, compared with the resistor’s rating.',
      'The equivalent load resistance is V<sub>out</sub>/i<sub>L</sub>, which tells you how heavy the load is.'
    ],
    traps: ['Computing R1 from i<sub>2</sub> only: R1 carries the load current as well.']
  },

  ex6: {
    idea: 'Each resistor changes by the same fraction TCR·ΔT. A ratio cancels equal factors, so what matters is how differently the two resistors drift.',
    steps: [
      'Compute V<sub>out</sub> at 25 °C with the plain divider formula.',
      'Turn the TCR into a fraction: ppm means ×10<sup>−6</sup>, so ΔR/R = TCR·ΔT.',
      'New values: R(T) = R<sub>25</sub>·(1 + TCR·ΔT) for each resistor. Recompute V<sub>out</sub>.',
      'Look at the formula to see why the result does or doesn’t move: a common factor appears in the numerator and the denominator.',
      'For choosing resistors, take the case where they drift differently: TCRs of opposite sign, or one resistor hotter than the other (self-heating). Compute that worst case.'
    ],
    check: ['Quick sanity number: 200 ppm/°C × 50 °C = 1 %.'],
    traps: [
      'Assuming a high TCR always shifts V<sub>out</sub>. For a ratio, what counts is the mismatch (TCR tracking).'
    ]
  }
});
