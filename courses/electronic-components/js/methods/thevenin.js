/* =========================================================
   Electronic Components · methods/thevenin.js
   How to solve the Thévenin and real-source exercises (Ex 5, 7).
   Methods only; the numbers are in the worked solutions.
   ========================================================= */
addMethods('thev', {
  topic: {
    title: 'How to approach a Thévenin problem',
    steps: [
      'Mark the two terminals (A and B) and remove whatever is connected between them.',
      'V<sub>OC</sub>: analyse the circuit with A–B open, usually with series/parallel reduction and a divider.',
      'R<sub>TH</sub>: switch the sources off (an ideal voltage source becomes a wire, an ideal current source becomes an open circuit), then find the resistance seen looking into A–B.',
      'Check by a second route: short A–B, find I<sub>SC</sub>, and confirm R<sub>TH</sub> = V<sub>OC</sub>/I<sub>SC</sub>.',
      'For a real source such as a battery, do the same from measurements: the open-circuit voltage gives E, and the voltage at a known current gives R<sub>int</sub>.'
    ]
  },

  ex5: {
    idea: 'Seen from A–B, any linear network is one voltage source in series with one resistor. Find each of them separately.',
    steps: [
      'Mark A and B; nothing is connected between them.',
      'V<sub>OC</sub>: with A–B open, the 2 kΩ and 4 kΩ between A and B are simply in parallel. Combine them, then use the divider formula with the 4 kΩ series resistor.',
      'R<sub>TH</sub>: replace the 12 V source by a wire. Redraw: the series 4 kΩ now also connects A to B. Combine everything you see between A and B.',
      'Check: short A–B, which bypasses both shunt resistors. Find I<sub>SC</sub> from the 12 V and the series resistor; V<sub>OC</sub>/I<sub>SC</sub> must equal R<sub>TH</sub>.',
      'Draw the equivalent: V<sub>OC</sub> in series with R<sub>TH</sub> between A and B.'
    ],
    check: [
      'Use the slider: the original circuit and the equivalent must give the same load voltage for every R<sub>L</sub>.'
    ],
    traps: [
      'Leaving the source in place when finding R<sub>TH</sub>.',
      'Treating the 4 kΩ as being in series with A–B after the source is shorted; it is actually in parallel.'
    ]
  },

  ex7: {
    idea: 'A real source is an ideal EMF E in series with an internal resistance R<sub>int</sub>. Two measurements give both values.',
    steps: [
      'Model: V<sub>terminal</sub> = E − I·R<sub>int</sub>.',
      'No load means I = 0, so the no-load voltage is E itself.',
      'With a known current, the missing voltage (E − V<sub>loaded</sub>) is dropped inside the battery.',
      'R<sub>int</sub> = (V<sub>no load</sub> − V<sub>loaded</sub>)/I. Expect milliohms.',
      'Interpret: the power lost inside is I²·R<sub>int</sub>. Name what makes R<sub>int</sub> rise (cold, ageing).'
    ],
    check: ['Order of magnitude: a healthy car battery is a few mΩ.'],
    traps: ['Dividing 9.5 V by 500 A. That is the starter motor’s resistance, not the battery’s.']
  }
});
