/* =========================================================
   Electronic Components · methods/comparators.js
   How to solve the comparator exercises (C02 P1, P2, P7).
   Methods only; the numbers are in the worked solutions.
   ========================================================= */
addMethods('cmp', {
  topic: {
    title: 'How to approach a comparator problem',
    steps: [
      'Find which signal goes to IN+ and which to IN−. The output is HIGH when V<sub>+</sub> > V<sub>−</sub>, LOW otherwise (no feedback, no virtual ground).',
      'Check the output type. An open-collector output can only pull down; its HIGH level comes from the pull-up resistor’s rail.',
      'Check the datasheet limits before trusting any answer: input common-mode range, output sink current at V<sub>OL</sub>, response time.',
      'With positive feedback (hysteresis), V<sub>+</sub> depends on the output, so work out the threshold twice: once with the output LOW, once with it HIGH.'
    ]
  },

  c2p1: {
    idea: 'Decide the output state by comparing the two inputs. The open-collector output only switches to ground; the HIGH level comes from the pull-up.',
    steps: [
      'Note the inputs: V<sub>REF</sub> on IN−, the sensor on IN+. The output transistor is off (pin HIGH) when V<sub>in</sub> > V<sub>REF</sub>.',
      'For each V<sub>in</sub>, decide the state. HIGH = the pull-up rail (3.3 V), LOW = at most V<sub>OL</sub>.',
      'Minimum R<sub>P</sub>: in the LOW state all pull-up current flows into the output transistor and must not exceed the datasheet sink current at V<sub>OL</sub>. So R<sub>P</sub> ≥ (V<sub>pull</sub> − V<sub>OL</sub>)/I<sub>sink</sub>. Round up to E24.',
      'Compare two R<sub>P</sub> values on current (V<sub>pull</sub>/R<sub>P</sub>) and rise time (t<sub>r</sub> ≈ 2.2·R<sub>P</sub>·C<sub>L</sub>). Then decide which matters for a slow sensor.',
      'For a new V<sub>REF</sub>, check it against the input common-mode range (0 … V<sub>CC</sub> − 1.5 V) before anything else.'
    ],
    check: [
      'Compare the rise time with the comparator’s own response time: if it is not slower, it is not the bottleneck.'
    ],
    traps: [
      'Assuming the HIGH level is V<sub>CC</sub>.',
      'Rounding R<sub>P</sub> down, which pushes the sink current over the limit.'
    ]
  },

  c2p2: {
    idea: 'Positive feedback makes the threshold depend on the output state. Write V<sub>+</sub> by superposition for each state.',
    steps: [
      'Write V<sub>+</sub> as a function of V<sub>in</sub> and V<sub>out</sub> by superposition: each source alone, with the other set to 0 V, then add.',
      'Switching happens when V<sub>+</sub> = V<sub>REF</sub>. On a rising input the output is still LOW (0 V): solve for V<sub>H</sub>. On a falling input it is still HIGH (V<sub>CC</sub>): solve for V<sub>L</sub>.',
      'Subtract the two equations to get the hysteresis width V<sub>H</sub> − V<sub>L</sub> = V<sub>CC</sub>·R1/R2. Solve for R2/R1, then R2, and round to E24.',
      'Put the chosen R2 back into the V<sub>H</sub> equation and solve for V<sub>REF</sub>.',
      'With the real V<sub>REF</sub> divider, recompute both thresholds. With an open-collector output, the HIGH state reaches R2 through R<sub>P</sub>, so use R2 + R<sub>P</sub> there.'
    ],
    check: [
      'V<sub>H</sub> must come out above V<sub>L</sub>, and both should be within a few tens of mV of the targets.'
    ],
    traps: ['Using the same output state for both thresholds.', 'Forgetting R<sub>P</sub> in the HIGH state.']
  },

  c2p7: {
    idea: 'Compare how long each device needs to move its output across its full swing.',
    steps: [
      'Find the op-amp’s full output swing ΔV (from one saturation level to the other).',
      'Time to swing = ΔV/SR. Watch the units (V/µs).',
      'Compare with the comparator’s datasheet response time and give the ratio.',
      'Then list the output-level problems: the voltages a logic input would see, no open-collector output, a slow edge crossing the undefined logic zone, and saturation recovery.'
    ],
    check: ['The answer should come out in tens of µs against about 1 µs for the comparator.'],
    traps: ['Using 13 V instead of the full 26 V swing.']
  }
});
