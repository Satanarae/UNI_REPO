/* =========================================================
   Electronic Components · methods/op-amps.js
   How to solve the op-amp exercises (C02 P3, P4).
   Methods only; the numbers are in the worked solutions.
   ========================================================= */
addMethods('opa', {
  topic: {
    title: 'How to approach an op-amp problem',
    steps: [
      'Look for negative feedback (output connected back to IN−). If it is there, use the two golden rules: V<sub>+</sub> = V<sub>−</sub>, and no current flows into the inputs.',
      'Identify the configuration and write its gain: inverting −R<sub>f</sub>/R1, non-inverting 1 + R2/R1.',
      'Compute the ideal output, then compare it with what the op-amp can actually do: output swing, input range, and on a single supply the window between the rails.',
      'For signals that change fast, check the slew rate: the steepest slope of a sine is 2πf·V<sub>p</sub> at the output.'
    ]
  },

  c2p3: {
    idea: 'With negative feedback, the golden rules give the gain formulas. Then check the output against its limits.',
    steps: [
      'Identify each circuit: input into IN− through R1 is inverting; input into IN+ is non-inverting.',
      'Write the gain (−R<sub>f</sub>/R1 or 1 + R2/R1) and compute V<sub>out</sub> = G·V<sub>in</sub>.',
      'Compare |V<sub>out</sub>| with the output swing (±13 V). If the ideal value is larger, the output clips at the swing limit.',
      'Input resistance: inverting means the source sees R1, because IN− is a virtual ground. Non-inverting means very high.',
      'Slew rate: the steepest slope of the output sine is 2πf·V<sub>p,out</sub>. Set it equal to SR and solve for f<sub>max</sub>.'
    ],
    check: ['The inverting output has the opposite sign to the input.'],
    traps: ['Using the input amplitude instead of the output peak in f<sub>max</sub>.']
  },

  c2p4: {
    idea: 'On a single supply, the ideal answer is valid only if both the input and the output stay inside the usable window.',
    steps: [
      'Compute the ideal V<sub>out</sub> from the gain.',
      'Check the input is inside the input window (2 … 10 V here).',
      'Check the output is inside the output window. If not, it sits at the nearest limit.',
      'Inverting with IN+ at 0 V: the ideal output is negative, which is impossible with no negative rail, and IN+ is outside the input range too.',
      'Propose a fix: bias IN+ to mid-supply and AC-couple the input, so V<sub>out</sub> = V<sub>bias</sub> − (R2/R1)(V<sub>in</sub> − V<sub>bias</sub>); or use a dual supply or a rail-to-rail op-amp.'
    ],
    check: [
      'Every number you report should lie between 2 V and 10 V. If one doesn’t, say what the output really does.'
    ],
    traps: ['Reporting the ideal value without checking the limits.']
  }
});
