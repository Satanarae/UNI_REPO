/* =========================================================
   Electronic Components · methods/rc-timing.js
   How to solve the capacitor and RC exercises (C02 P5, P6, P8).
   Methods only; the numbers are in the worked solutions.
   ========================================================= */
addMethods('rc', {
  topic: {
    title: 'How to approach an RC problem',
    steps: [
      'Time domain: reduce everything the capacitor sees to a Thévenin source V<sub>th</sub>, R<sub>th</sub>. Then τ = R<sub>th</sub>·C.',
      'Every first-order transient has the same shape: u(t) = U<sub>final</sub> + (U<sub>start</sub> − U<sub>final</sub>)·e<sup>−t/τ</sup>. Fill in the start and final values.',
      'To find a time, solve with ln: t = τ·ln[(U<sub>final</sub> − U<sub>start</sub>)/(U<sub>final</sub> − U<sub>end</sub>)].',
      'Frequency domain: one number describes a first-order filter, f<sub>0</sub> = 1/(2πRC). For a real capacitor, compare X<sub>C</sub> with ESR; the larger one sets the behaviour.'
    ]
  },

  c2p5: {
    idea: 'However complicated the network, the capacitor only sees a Thévenin equivalent. After that it is a single RC charge.',
    steps: [
      'Take C out and mark its two terminals.',
      'Reduce step by step from the source: 12 V with R1/R2 is a divider, giving a Thévenin voltage behind R1∥R2. Add R3 in series. R4 is in parallel with the terminals, so it forms one more divider. The result is V<sub>th</sub> and R<sub>th</sub>.',
      'τ = R<sub>th</sub>·C. C starts empty: u<sub>C</sub>(t) = V<sub>th</sub>(1 − e<sup>−t/τ</sup>).',
      'Maximum current is at t = 0, when C acts as a short: I = V<sub>th</sub>/R<sub>th</sub>. Time to reach x % of full charge: t = τ·ln(1/(1 − x)).',
      'Value at 0.1 s: substitute t.',
      'Discharge: same network, same τ, but V<sub>th</sub> = 0, so u<sub>C</sub> = U<sub>0</sub>·e<sup>−t/τ</sup>. Solve for t with ln. Energy is ½·C·U².'
    ],
    check: [
      'The final voltage must be well below 12 V because the network divides it.',
      'After 5τ the capacitor should be over 99 % charged.'
    ],
    traps: ['Using 12 V as the final voltage.', 'Adding all four resistors to get R.']
  },

  c2p6: {
    idea: 'A first-order low-pass is described by f<sub>0</sub>. The ESR part compares two impedances at the ripple frequency.',
    steps: [
      'f<sub>0</sub> = 1/(2πRC). At f<sub>0</sub> the gain is 0.707 (−3 dB) and the phase is −45°.',
      'At 1 kHz: |H| = 1/√(1 + (f/f<sub>0</sub>)²), then dB = 20·log<sub>10</sub>|H|.',
      'For the electrolytic at 100 kHz, compute X<sub>C</sub> = 1/(2πfC) and compare it with the ESR. The larger one dominates the impedance.',
      'Ripple voltage ≈ ΔI<sub>p-p</sub>·ESR. Heat uses the rms current: P = I<sub>rms</sub>²·ESR.',
      'n capacitors in parallel: ESR/n in total, and each carries I/n. Recompute the ripple, the total loss and the loss per capacitor.'
    ],
    check: ['Above f<sub>0</sub> the gain should fall by about 20 dB per decade.'],
    traps: ['Using the peak-to-peak current for power.', 'Forgetting the 2π.']
  },

  c2p8: {
    idea: 'A relaxation oscillator is a capacitor charging exponentially between two thresholds. Each half-period is RC·ln(gap at the start ÷ gap at the end).',
    steps: [
      'Find the thresholds from the positive-feedback divider: ±V<sub>out</sub>·R2/(R1+R2).',
      'Take one half-cycle: the output is at +V<sub>s</sub>, and C starts at the lower threshold heading towards +V<sub>s</sub>. Write v<sub>C</sub>(t) = V<sub>final</sub> + (V<sub>start</sub> − V<sub>final</sub>)·e<sup>−t/RC</sup>.',
      'Solve for the time to reach the upper threshold. The other half is symmetric, so T is twice that.',
      'Fill in the numbers for T, f and duty cycle.',
      'LM741: the thresholds change but their ratio to the rail doesn’t, so the formula still holds. Add the slewing time ΔV/SR at every edge.',
      '555: C runs between ⅓ and ⅔ V<sub>CC</sub>, which gives ln 2. It charges through R<sub>A</sub> + R<sub>B</sub> and discharges through R<sub>B</sub> only. For a target frequency, solve f = 1.44/((R<sub>A</sub>+2R<sub>B</sub>)C) for C and round to E6.'
    ],
    check: ['The supply voltage should cancel out of T. If it doesn’t, recheck the thresholds.'],
    traps: ['Using R<sub>A</sub> + R<sub>B</sub> for the 555 discharge time.']
  }
});
