/* =========================================================
   Electronic Components · methods/power-supplies.js
   How to solve the transformer and rectifier exercises
   (C03 P1, P2, P3, P8). Methods only; the numbers are in the
   worked solutions.
   ========================================================= */
addMethods('pwr', {
  topic: {
    title: 'How to approach a power-supply problem',
    steps: [
      'Transformer: voltage scales with the turns ratio, current with its inverse, power is conserved. Peak = √2 × rms.',
      'Rectifier: count the diodes in the conducting path (one for half-wave, two for a bridge). Subtract one V<sub>F</sub> per diode from the peak.',
      'Smoothing capacitor: between peaks it feeds the load alone, so ΔV ≈ I/(f<sub>r</sub>·C). The ripple frequency f<sub>r</sub> is f for half-wave and 2f for a bridge.',
      'Always design for the worst case: mains ±10 %, capacitor tolerance, and the no-load secondary voltage for component ratings.',
      'Heat: P first, then T<sub>J</sub> = T<sub>A</sub> + P·Σθ. Thermal resistances add in series like resistors.'
    ]
  },

  c3p1: {
    idea: 'Ideal transformer: voltage is proportional to turns, current to 1/turns, and power is conserved. The number of turns comes from the EMF equation.',
    steps: [
      'Ratio n = V<sub>1</sub>/V<sub>2</sub>. Secondary peak = √2·V<sub>rms</sub>.',
      'Currents from the VA rating: I = S/V on each side.',
      'Volts per turn = 4.44·f·B<sub>max</sub>·A, with A in m² (1 cm² = 10<sup>−4</sup> m²). Turns per volt is the inverse.',
      'N<sub>1</sub> = V<sub>1</sub> × turns per volt, and the same for N<sub>2</sub>.',
      'Winding resistance: wind the secondary for the no-load voltage (+10 %). Recompute N<sub>2</sub> and the new peak, which you’ll need for later capacitor ratings.'
    ],
    check: ['V<sub>1</sub>·I<sub>1</sub> must equal V<sub>2</sub>·I<sub>2</sub> (both are the VA rating).'],
    traps: ['Leaving the core area in cm².', 'Mixing rms and peak values.']
  },

  c3p2: {
    idea: 'Follow one mains cycle: the positive half passes through minus one diode drop, the negative half is blocked.',
    steps: [
      'Output peak = √2·V<sub>rms</sub> − V<sub>F</sub>.',
      'The average of a half-wave is V<sub>p</sub>/π. DC current = V<sub>DC</sub>/R<sub>L</sub>.',
      'Power needs the rms value of the half-wave, V<sub>p</sub>/2, so P = V<sub>rms</sub>²/R<sub>L</sub>.',
      'PIV: in the blocking half the load carries no current, so the diode sees the full secondary peak.',
      'Compare with the ideal 0.45·V<sub>rms</sub>, then list the practical drawbacks.'
    ],
    check: [
      'V<sub>DC</sub> < V<sub>rms,out</sub> < V<sub>p</sub>; the three values must come in that order.'
    ],
    traps: ['Using the DC voltage to compute power.']
  },

  c3p3: {
    idea: 'The capacitor charges to the peak, then supplies the load alone until the next peak, which in a bridge comes every half-cycle.',
    steps: [
      'Peak: √2·V<sub>rms</sub> − 2·V<sub>F</sub>, because two diodes conduct at a time.',
      'Ripple: C discharges at about constant current for 1/(2f), so ΔV = I/(2f·C). Solve for C<sub>min</sub>, pick the next standard value, then recompute ΔV, V<sub>min</sub> and V<sub>avg</sub>.',
      'Capacitor voltage rating: take the worst case, which is the no-load secondary at high mains, minus the diode drops. Then choose the next standard rating.',
      'Diodes: each one conducts every other half-cycle, so I<sub>avg</sub> = I/2. P ≈ I<sub>avg</sub>·V<sub>F</sub>, ΔT = P·R<sub>θJA</sub>. Compare with I<sub>F(AV)</sub>.',
      'Inrush: an empty C is a short, so I<sub>pk</sub> ≈ V<sub>peak</sub>/R<sub>winding</sub>. Compare with I<sub>FSM</sub>.',
      'Straight from the mains: compute the 230 V peak at +10 % and choose V<sub>RRM</sub> with margin.'
    ],
    check: ['V<sub>min</sub> = V<sub>pk</sub> − ΔV must stay high enough for whatever comes next.'],
    traps: [
      'Using f instead of 2f in the ripple formula.',
      'Rating the capacitor for the nominal voltage only.'
    ]
  },

  c3p8: {
    idea: 'Work backwards from the regulator: required minimum input, then allowed ripple, then C; finally the worst-case heat.',
    steps: [
      'V<sub>in,min</sub> = V<sub>out</sub> + dropout.',
      'Lowest peak = nominal peak × 0.9 (low mains). The ripple budget is that peak minus V<sub>in,min</sub>; aim lower for margin.',
      'C = I·T/ΔV with T = 10 ms (bridge at 50 Hz). Divide by 0.8 for the −20 % tolerance and pick a standard value. Check V<sub>min</sub> at low mains with the smallest C.',
      'Diodes: I<sub>avg</sub> = I/2 each. Check the rating and note what a bigger C does to the peak and rms currents.',
      'Dissipation at high mains: V<sub>in,avg</sub> ≈ peak − ΔV/2, P = (V<sub>in,avg</sub> − V<sub>out</sub>)·I.',
      'Thermal: θ<sub>total</sub> = θ<sub>JC</sub> + θ<sub>CS</sub> + θ<sub>SA</sub>, T<sub>J</sub> = T<sub>A</sub> + P·θ<sub>total</sub>. Short circuit: V<sub>out</sub> = 0, so P = V<sub>in</sub>·I; then repeat with the foldback current. Derating: P<sub>max</sub> = (T<sub>J,max</sub> − T<sub>A</sub>)/θ<sub>total</sub>.'
    ],
    check: [
      'Low mains decides C; high mains decides the heat sink. Each worst case belongs to a different question.'
    ],
    traps: [
      'Using nominal mains for heat.',
      'Forgetting that a shorted output puts the whole V<sub>in</sub> across the regulator.'
    ]
  }
});
