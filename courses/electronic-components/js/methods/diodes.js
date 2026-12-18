/* =========================================================
   Electronic Components · methods/diodes.js
   How to solve the diode exercises (C03 P4, P5, P6, P7).
   Methods only; the numbers are in the worked solutions.
   ========================================================= */
addMethods('dio', {
  topic: {
    title: 'How to approach a diode problem',
    steps: [
      'Model each diode as either off (open circuit) or on (a fixed voltage: V<sub>F</sub> forward, V<sub>Z</sub> for a Zener in breakdown).',
      'Guess a state, solve the circuit, then check the guess: a diode that is “on” must carry current in its forward direction; one that is “off” must not have enough voltage to conduct.',
      'A series resistor sets the current: R = (V<sub>supply</sub> − V<sub>diode</sub>)/I. Round in the safe direction.',
      'Then check power in every part, ratings, and temperature, at the worst case of supply and load.'
    ]
  },

  c3p4: {
    idea: 'The Zener holds V<sub>Z</sub> as long as it carries enough current. R1 sets the total current, which splits between the Zener and the load.',
    steps: [
      'Load current: I<sub>L</sub> = V<sub>Z</sub>/R<sub>L</sub>.',
      'Total current = I<sub>L</sub> + target I<sub>Z</sub>. R1 = (V<sub>in</sub> − V<sub>Z</sub>)/I. Round to E24, then recompute I and I<sub>Z</sub>.',
      'Powers: P<sub>R1</sub> = (V<sub>in</sub> − V<sub>Z</sub>)·I and P<sub>Z</sub> = V<sub>Z</sub>·I<sub>Z</sub>. Choose ratings with margin.',
      'Load removed: all the current goes into the Zener. Compare I<sub>Z</sub> with I<sub>ZM</sub>, P<sub>Z</sub> with P<sub>tot</sub>, and T<sub>j</sub> = T<sub>a</sub> + P·R<sub>thJA</sub> with T<sub>j,max</sub>.',
      'Input ±10 %: low input with load gives the minimum I<sub>Z</sub> (is it still above the knee?); high input with no load gives the maximum.',
      'Regulation: ΔV ≈ ΔI<sub>Z</sub>·Z<sub>ZT</sub>. Then explain the slow drift (self-heating, temperature coefficient) and why very low current is a bad idea (knee, noise).'
    ],
    check: ['I = I<sub>Z</sub> + I<sub>L</sub> at every step (KCL).'],
    traps: ['Forgetting the load current when sizing R1.', 'Checking only the nominal case.']
  },

  c3p5: {
    idea: 'The resistor takes whatever voltage is left over, at the current you want.',
    steps: [
      'Left-over voltage = V<sub>S</sub> − n·V<sub>F</sub> (n LEDs in series).',
      'R = left-over voltage / I<sub>F</sub>. Round up to the next E24 value, so the current stays at or below I<sub>F</sub>.',
      'Recompute the real current with the chosen R.',
      'Resistor power: P = I²·R. Choose a rating about twice that.',
      'Efficiency η = n·V<sub>F</sub>/V<sub>S</sub>. Compare one series string with separate LED-plus-resistor branches, looking at the total current drawn.'
    ],
    check: ['The real current must come out slightly below 20 mA.'],
    traps: [
      'Rounding R down.',
      'Putting so many LEDs in series that the resistor has almost no voltage left to control the current.'
    ]
  },

  c3p6: {
    idea: 'Total diode loss = conduction loss while on + leakage loss while off, each weighted by its share of the period.',
    steps: [
      'For each diode: P = D·I<sub>F</sub>·V<sub>F</sub> + (1 − D)·V<sub>R</sub>·I<sub>R</sub>. Use the hot leakage value.',
      'Junction temperature: T<sub>j</sub> = T<sub>a</sub> + P·R<sub>θJA</sub>.',
      'Break-even duty cycle: set the two loss expressions equal and solve for D. Explain which diode wins on each side.',
      'At 100 kHz, compare the 1N4001’s reverse recovery time with the period and describe the extra loss each cycle.',
      'Near T<sub>j,max</sub>: explain how Schottky leakage rises with temperature and why that can run away.'
    ],
    check: ['At D = 1 (always on), only V<sub>F</sub> matters and the Schottky must win.'],
    traps: ['Using the cold (25 °C) leakage.', 'Forgetting the (1 − D) factor.']
  },

  c3p7: {
    idea: 'Each biased diode is a switch that turns on at a fixed output level. Between those levels, neither conducts.',
    steps: [
      'For each diode, find the voltage on the side not connected to the output (set by the battery and its polarity).',
      'Turn-on level: the anode must be V<sub>F</sub> above the cathode. D1 (anode at the output) conducts when v<sub>out</sub> > battery + V<sub>F</sub>. D2 (cathode at the output) conducts when v<sub>out</sub> < battery − V<sub>F</sub>.',
      'Between the two levels no current flows in R1, so v<sub>out</sub> = v<sub>in</sub>.',
      'Sketch the output: a sine flattened at both levels (not symmetric).',
      'Role of R1: it takes up v<sub>in</sub> − v<sub>clip</sub> and limits the current when a diode conducts.'
    ],
    check: ['Both clip levels must lie inside ±10 V, otherwise that diode never conducts.'],
    traps: ['Getting the battery polarity sign wrong.', 'Forgetting V<sub>F</sub>.']
  }
});
