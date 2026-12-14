/* =========================================================
   Electronic Technology · glossary.js
   Flashcards: [term, definition, lecture].
   ========================================================= */
const G = [
  [
    'CE',
    'Concurrent Engineering: integrated, parallel design of product and processes, considering the whole life cycle from the outset.',
    'L1'
  ],
  [
    'DPD',
    'Digital Product Development: use of computers in all activities from design to manufacture.',
    'L1'
  ],
  [
    'CAD',
    'Computer-Aided Design: computers assist creation, modification, analysis and optimisation of a design.',
    'L1'
  ],
  [
    'CAE',
    'Computer-Aided Engineering: analysing CAD geometry to simulate behaviour, validate and optimise the design.',
    'L1'
  ],
  [
    'CAM',
    'Computer-Aided Manufacturing: computers plan, manage and control manufacturing; produce instructions for CNC machines.',
    'L1'
  ],
  ['EDA / ECAD', 'Electronic Design Automation: software for designing PCBs and ICs in a design flow.', 'L1'],
  ['PDM', 'Product Data Management: document management and revision control.', 'L1'],
  ['JIT', 'Just-In-Time manufacturing.', 'L1'],
  ['FMS', 'Flexible Manufacturing System.', 'L1'],
  ['CAPP', 'Computer-Aided Process Planning.', 'L1'],
  ['NRE cost', 'Non-Recurring Engineering cost: the one-time cost of designing a system.', 'L1'],
  [
    'Industry 4.0',
    'Digital manufacturing: cyber-physical systems, automation and data exchange (IoT, cloud, AI, edge, cybersecurity).',
    'L3'
  ],
  [
    'Industry 5.0',
    'EU-promoted correction to 4.0: IoT + AI, personalised production, worker safety and ergonomics, ecology.',
    'L3'
  ],
  ['CNC', 'Computer Numerical Control: a machine tool driven by a program (G-code).', 'L3'],
  ['Voxel', '3D pixel: the small chunk of material a 3D printer adds.', 'L3'],
  [
    'SLA',
    'Stereolithography: laser cures photopolymer resin in a vat; first 3D process, most accurate.',
    'L3'
  ],
  ['DLP', 'Digital Light Processing: projector or LCD cures a whole resin layer at once; shallow vat.', 'L3'],
  ['MJP', 'MultiJet Printing: droplets of photopolymer cured by UV; full colour, multi-material.', 'L3'],
  [
    'SLS',
    'Selective Laser Sintering: laser sinters polymer or metal powder in a heated bed; strong, no supports.',
    'L3'
  ],
  [
    'SLM / DMLS',
    'Selective Laser Melting / Direct Metal Laser Sintering: metal powder fused with CO₂ or fibre laser; supports needed.',
    'L3'
  ],
  [
    'EBM',
    'Electron Beam Melting: metal powder melted by electron beam in vacuum; 5–10× more efficient; titanium.',
    'L3'
  ],
  [
    'Binder jetting',
    'Binder sprayed into a powder bed; no supports, colour, ceramics or food; weaker than SLS.',
    'L3'
  ],
  [
    'Material jetting',
    'Liquid photopolymer build material jetted and UV-cured; very precise, smooth, multi-material.',
    'L3'
  ],
  ['CJP', 'Color Jet Printing: core powder spread by roller, colour binder jetted from inkjet heads.', 'L3'],
  [
    'FDM / FFF',
    'Fused Deposition Modelling / Fused Filament Fabrication: thermoplastic filament extruded through a heated nozzle.',
    'L3'
  ],
  ['LOM', 'Laminated Object Manufacturing: layers of paper, metal foil or plastic film.', 'L3'],
  [
    'Injection moulding',
    'Molten material injected into a mould; high volume, low cost, high precision plastic parts.',
    'L3'
  ],
  [
    'Pressure die casting',
    'Molten metal (Zn, Cu, Al, Mg) injected under high pressure into a steel mould.',
    'L3'
  ],
  ['Coining', 'Sheet formed between tools with clearance less than its thickness; reduces springback.', 'L3'],
  ['Lancing', 'Stamping that cuts a slit without removing metal.', 'L3'],
  [
    'Stainless steel',
    'Steel with over 10.5% chromium and nickel; strong, hard, poor conductor, usually non-magnetic.',
    'L4'
  ],
  ['Tool steel', '0.8–1.2% C: very hard, low toughness, hard to machine; chisels, drills, dies.', 'L4'],
  ['Brass', 'Copper–zinc alloy: decoration, low-friction parts, plumbing and electrical uses.', 'L4'],
  ['Bronze', 'Copper with tin, aluminium, silicon or beryllium.', 'L4'],
  [
    'IADS',
    'International Alloy Designation System: 4-digit aluminium alloy numbers; first digit = main alloying element.',
    'L4'
  ],
  ['Turning', 'Machining on a lathe: the workpiece rotates against a fed tool.', 'L4'],
  ['Milling', 'Rotating multi-tooth cutter, axis perpendicular to feed; peripheral or face milling.', 'L4'],
  ['G-code', 'Geometric code: CNC language from 1950s MIT; header, spindle/tool setup, path, end.', 'L4'],
  ['Anodising', 'Electrolytic oxide film on Al or Ti; porous, dyeable, prevents corrosion.', 'L4'],
  ['Hot-dip galvanising', 'Dipping steel in molten zinc for corrosion resistance.', 'L4'],
  ['PTFE', 'Teflon: polymer with excellent dielectric properties, used for wire insulation.', 'L4'],
  ['Varistor', 'Voltage-dependent resistor used for surge protection.', 'L5'],
  ['Ferrite bead', 'Lossy inductor that suppresses high-frequency noise.', 'L5'],
  ['ESR', 'Equivalent Series Resistance of a capacitor.', 'L5'],
  ['ESL', 'Equivalent Series Inductance of a capacitor.', 'L5'],
  [
    'SRF',
    'Self-Resonant Frequency: f = 1/(2π√LC) where the parasitic resonates with the main element.',
    'L5'
  ],
  ['IWC', 'Inter-Winding Capacitance: the parasitic capacitance of an inductor.', 'L5'],
  ['MLCC', 'Multilayer ceramic capacitor: ceramic dielectric with interleaved electrodes.', 'L5'],
  ['C0G / NP0', 'Class 1 ceramic dielectric, ±30 ppm/°C, very stable.', 'L5'],
  ['X7R', 'Ceramic dielectric, ±15% from −55 to +125 °C.', 'L5'],
  ['TVS', 'Transient Voltage Suppression diode: clamps voltage spikes.', 'L5'],
  ['BJT', 'Bipolar Junction Transistor: current-controlled, NPN or PNP.', 'L5'],
  ['MOSFET', 'Metal-oxide-semiconductor FET: voltage-controlled with insulated gate.', 'L5'],
  ['JFET', 'Junction FET: voltage-controlled via reverse-biased junction gate, normally on.', 'L5'],
  [
    'EECA / Pro Electron',
    'European numbering: material letter + function letter + digits + gain suffix, e.g. BC107A.',
    'L5'
  ],
  ['JEDEC', 'US numbering: junction count + N + serial, e.g. 1N4001.', 'L5'],
  ['JIS', 'Japanese numbering: digit + S + type letter + serial, e.g. 2SC1815.', 'L5'],
  ['QFP', 'Quad Flat Package: gull-wing leads on four sides.', 'L5'],
  ['QFN', 'Quad Flat No-lead: pads under the edges, exposed thermal pad.', 'L5'],
  ['BGA', 'Ball Grid Array: solder balls in a grid under the package.', 'L5'],
  [
    'CSP / WL-CSP',
    'Chip Scale Package: about the size of the die; wafer-level version built on the wafer.',
    'L5'
  ],
  ['PLCC', 'Plastic Leaded Chip Carrier: J-leads on four sides.', 'L5'],
  ['DIP', 'Dual In-line Package: through-hole, two rows of pins.', 'L5'],
  ['MELF', 'Metal Electrode Leadless Face: cylindrical SMD resistor or diode.', 'L5']
];
