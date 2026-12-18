/* =========================================================
   Electronic Components · methods/thermistors.js
   How to solve the thermistor exercise (Ex 4).
   Methods only; the numbers are in the worked solutions.
   ========================================================= */
addMethods('ntc', {
  topic: {
    title: 'How to approach a thermistor problem',
    steps: [
      'Convert every temperature to kelvin (T = °C + 273.15). The β equation only works in kelvin.',
      'Find the thermistor’s resistance at the temperature you need: R(T) = R<sub>0</sub>·exp[β(1/T − 1/T<sub>0</sub>)]. If the datasheet has a resistance table, compare with it.',
      'From then on it is just a resistor: put that value into the divider formula.',
      'Note which way the output moves with temperature. That depends on whether the NTC is the top or the bottom resistor.'
    ]
  },

  ex4: {
    idea: 'The NTC is a temperature-dependent resistor in a divider: find its resistance at 50 °C, then solve the divider for R1.',
    steps: [
      'Convert 50 °C and 25 °C (T<sub>0</sub>) to kelvin.',
      'Compute R<sub>TH</sub>(50 °C) with the β formula using β = B<sub>25/85</sub> from the datasheet. The exponent should come out negative, because the part is hotter than T<sub>0</sub>.',
      'The NTC is at the bottom: V<sub>out</sub> = V<sub>in</sub>·R<sub>TH</sub>/(R1 + R<sub>TH</sub>). Solve for R1 = R<sub>TH</sub>·(V<sub>in</sub> − V<sub>out</sub>)/V<sub>out</sub>.',
      'Round R1 to E24 and recompute V<sub>out</sub> for both neighbouring values. Pick the one closer to 3 V, or the one that suits the error direction you prefer.',
      '“How does it work”: describe the material (sintered metal-oxide ceramic), the mechanism (more charge carriers when hot), the sign and size of the coefficient (about −4 %/K), the non-linearity and self-heating.',
      'For 60 °C: recompute R<sub>TH</sub>, then V<sub>out</sub> with the R1 you chose. State the direction of change and why.'
    ],
    check: [
      'NTC means hotter gives lower resistance: R(50 °C) must be below 10 kΩ, and R(60 °C) lower still.',
      'A quarter of 12 V is 3 V, so the NTC must be one third of R1.'
    ],
    traps: [
      'Putting °C into the exponent.',
      'Mixing up which resistor is at the bottom; that decides whether V<sub>out</sub> rises or falls with temperature.'
    ]
  }
});
