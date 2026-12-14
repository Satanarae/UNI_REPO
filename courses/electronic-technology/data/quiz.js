/* =========================================================
   Electronic Technology · quiz.js
   Multiple-choice questions:
   [lecture, question, [4 options], index of the right option, explanation, sample question it supports]
   ========================================================= */
const QZ = [
  [
    'L1',
    'In Traditional Engineering Design, which step follows Prototype in the design engineering loop?',
    ['Review', 'Produce', 'Reverify', 'Test'],
    0,
    'Design → Verify → Prototype → Review; then Redesign → Reverify → Produce → Test.',
    1
  ],
  [
    'L1',
    'Concurrent Engineering can shorten product development time by up to:',
    ['60%', '15%', '83%', '25%'],
    0,
    '60% shorter development, 83% fewer field failures, 15× fewer changes per drawing.',
    1
  ],
  [
    'L1',
    'Which is NOT one of the four tradeoffs in product development?',
    ['Recycling rate', 'Time to market', 'Development cost', 'Delivering customer benefits'],
    0,
    'The four are time to market, production cost, development cost and customer benefits.',
    1
  ],
  [
    'L1',
    'Digital Product Development covers:',
    [
      'The use of computers in all activities from design to manufacture',
      'Only electronic circuit simulation',
      'Online sales of digital products',
      'Programming CNC machines only'
    ],
    0,
    'DPD = computers across design to manufacture (CAD, CAE, CAM, CE, JIT, FMS, CAPP...).',
    2
  ],
  [
    'L1',
    'What does CAE primarily do?',
    [
      'Analyses CAD geometry to simulate and validate a design',
      'Generates tool paths for CNC machines',
      'Stores drawing revisions',
      'Draws schematics'
    ],
    0,
    'CAE simulates behaviour (stress, thermal, flow, kinematics) to validate, refine and optimise.',
    3
  ],
  [
    'L1',
    'Which of these is an EDA tool?',
    ['KiCad', 'SolidWorks', 'CATIA', 'Autodesk Inventor'],
    0,
    'KiCad, Eagle, Altium, OrCAD, LTspice are EDA; the others are mechanical CAD.',
    3
  ],
  [
    'L1',
    'NRE cost means:',
    [
      'The one-time cost of designing the system',
      'The cost of manufacturing each unit',
      'Annual maintenance cost',
      'Cost of non-reusable components'
    ],
    0,
    'Non-Recurring Engineering cost; unit cost excludes it.',
    3
  ],
  [
    'L1',
    'CAM software mainly produces:',
    [
      'Step-by-step instructions for CNC machines',
      'Stress simulations',
      'Photorealistic renders',
      'Bills of materials only'
    ],
    0,
    'CAM is the code behind the machines (G-code for mills, lathes, EDM...).',
    3
  ],
  [
    'L3',
    'The first programmable logic controller (1969) marks the start of:',
    ['Industry 3.0', 'Industry 2.0', 'Industry 4.0', 'Industry 1.0'],
    0,
    '3.0 = electronics and IT automating production, 1970s.',
    4
  ],
  [
    'L3',
    'Industry 2.0 is associated with:',
    [
      'Mass production, assembly lines and electricity',
      'Steam power and mechanical looms',
      'Cyber-physical systems',
      'PLCs and computers'
    ],
    0,
    'First assembly line 1870; mass production with electrical energy.',
    4
  ],
  [
    'L3',
    'Industry 4.0 is based on:',
    ['Cyber-physical systems', 'Water and steam power', 'Assembly lines', 'Manual craft production'],
    0,
    'Plus IoT, cloud, AI/ML, edge computing and cybersecurity.',
    4
  ],
  [
    'L3',
    'Which is a listed advantage of digital manufacturing?',
    [
      'Part consolidation: combine several components into one',
      'Higher tooling costs',
      'Fixed designs once production starts',
      'Only suited to millions of parts'
    ],
    0,
    'Also rapid deployment, low capex, unlimited complexity, freedom to redesign, short runs.',
    4
  ],
  [
    'L3',
    'Subtractive techniques compared to additive are:',
    [
      'Cheaper in large series with better quality parts',
      'Best for one-off prototypes',
      'Unable to work with metal',
      'Always cheaper for complex shapes'
    ],
    0,
    'Additive is excellent for prototyping; subtractive wins in larger series and quality.',
    5
  ],
  [
    'L3',
    'Castings combine additive and subtractive because:',
    [
      'Material is first added, then removed',
      'They use lasers',
      'They never need a mould',
      'They are 3D printed'
    ],
    0,
    'First add material (pour/inject), then subtract (finish).',
    5
  ],
  [
    'L3',
    'Vacuum casting is typically used for:',
    [
      'Small numbers (up to about 20) of accurate polyurethane prototypes',
      'Millions of zinc parts',
      'Sheet metal punching',
      'Printed circuit boards'
    ],
    0,
    'Fast, cheap prototypes without expensive hard tooling.',
    5
  ],
  [
    'L3',
    'In stamping, blanking differs from piercing because blanking:',
    [
      'Keeps the part inside the closed contour',
      'Keeps the part outside the contour',
      'Creates a slit without removing metal',
      'Raises a pattern on the surface'
    ],
    0,
    'Piercing keeps the outside; lancing makes slits; embossing raises surfaces.',
    5
  ],
  [
    'L3',
    'Which is an advantage of 3D printing over CNC?',
    [
      'Price per part independent of batch size',
      'High surface quality',
      'Free choice of material',
      'High accuracy'
    ],
    0,
    'The other three are CNC advantages.',
    6
  ],
  [
    'L3',
    'A CNC mill removes material in small pieces called:',
    ['Chips', 'Voxels', 'Layers', 'Beads'],
    0,
    'A 3D printer adds voxels; a mill removes chips.',
    6
  ],
  [
    'L3',
    'Which process is widely recognised as the first 3D printing process?',
    ['SLA', 'FDM', 'SLS', 'Binder jetting'],
    0,
    'Stereolithography: laser cures photopolymer resin in a vat.',
    7
  ],
  [
    'L3',
    'Main advantage of DLP over SLA:',
    [
      'Only a shallow vat of resin is needed, so less waste',
      'It prints metal',
      'No post-curing ever',
      'It uses filament'
    ],
    0,
    'DLP cures a whole layer with a projector or LCD; lower running cost.',
    7
  ],
  [
    'L3',
    'Which processes need no support structures because the powder bed supports the part?',
    ['SLS and binder jetting', 'SLA and FDM', 'DMLS and SLA', 'FDM and DLP'],
    0,
    'DMLS/SLM still need supports even though they use powder.',
    7
  ],
  [
    'L3',
    'Which statement about SLS is true?',
    [
      'Parts are stronger than SLA/DLP but surface and accuracy are worse',
      'It uses liquid resin',
      'It needs no temperature control',
      'It works only with metals'
    ],
    0,
    'SLS processes plastics and metals, needs precise temperature and long cooling.',
    8
  ],
  [
    'L3',
    'DMLS typically uses which laser?',
    ['CO₂ or fibre laser', 'UV LED', 'Electron beam', 'Red diode'],
    0,
    'EBM is the one with an electron beam, in vacuum.',
    8
  ],
  [
    'L3',
    'Electron Beam Melting must be carried out:',
    ['Under vacuum', 'In a resin vat', 'At room temperature in open air', 'Underwater'],
    0,
    'It is 5–10× more energy efficient than SLS/DMLS and suits titanium.',
    8
  ],
  [
    'L3',
    'The most common entry-level FDM/FFF materials are:',
    ['PLA and ABS', 'Titanium and steel', 'Photopolymer and wax', 'Plaster and binder'],
    0,
    'Also PETG and ASA.',
    9
  ],
  [
    'L3',
    'A typical weakness of FDM parts:',
    [
      'Poor layer-to-layer adhesion, parts may not be watertight',
      'They require vacuum',
      'Extremely high cost per part',
      'Only metal can be used'
    ],
    0,
    'FDM can also be slow and need post-processing.',
    9
  ],
  [
    'L3',
    'Which filament is like ABS but resistant to UV and weather?',
    ['ASA', 'PLA', 'PETG', 'PVA'],
    0,
    "ASA prints don't fade in the sun.",
    9
  ],
  [
    'L3',
    'PLA begins to deform at about:',
    ['60 °C', '120 °C', '200 °C', '35 °C'],
    0,
    'PLA is easy to print but brittle and heat-sensitive.',
    9
  ],
  [
    'L3',
    'In material jetting the jet heads deposit:',
    [
      'The build material itself, a liquid photopolymer cured by UV',
      'A binder into powder',
      'Molten metal wire',
      'Paper sheets'
    ],
    0,
    'Binder jetting is the one that jets binder into a powder bed.',
    10
  ],
  [
    'L3',
    'Material jetting is known for:',
    [
      'Very precise parts with a very smooth finish and multiple materials',
      'The strongest metal parts',
      'Lowest material cost',
      'Needing a powder bed'
    ],
    0,
    'One part can combine materials with different properties.',
    10
  ],
  [
    'L4',
    'Which property is typical of ceramics?',
    ['Brittleness', 'Malleability', 'Translucency', 'Lustre'],
    0,
    'Malleability and lustre are metal traits; translucency is polymer.',
    11
  ],
  [
    'L4',
    'Which polymer is widely used for wire insulation for its dielectric properties?',
    ['PTFE (Teflon)', 'PLA', 'ABS', 'PETG'],
    0,
    'PC for housings; PPS and PEI for high temperature.',
    11
  ],
  [
    'L4',
    'Ceramic substrates in electronics are commonly made of:',
    ['Al₂O₃, AlN, BeO', 'PTFE, PC, PPS', 'Cu, Sn, Pb', 'FR-4 only'],
    0,
    'Ceramics: thermal and chemical stability, insulation, good thermal conductivity.',
    11
  ],
  [
    'L4',
    'Which metal is used in MLCC capacitors?',
    ['Palladium', 'Platinum', 'Lead', 'Zinc'],
    0,
    'Platinum: high-reliability contacts; nickel: barrier layer; gold: connector plating.',
    11
  ],
  [
    'L4',
    "Copper's electrical conductivity is:",
    ['Second only to silver', 'Lower than aluminium', 'Lower than steel', 'The highest of all metals'],
    0,
    'Silver is first.',
    12
  ],
  [
    'L4',
    'Which statement about aluminium is true?',
    ['It is not easily welded', 'It is magnetic', 'It has mediocre conductivity', 'It is heavier than steel'],
    0,
    'Al: light, good conductivity, good corrosion resistance, easily machined but hard to weld.',
    12
  ],
  [
    'L4',
    'Stainless steel contains more than:',
    ['10.5% chromium', '2% carbon', '50% nickel', '10.5% copper'],
    0,
    'Stainless is usually non-magnetic and a poor conductor.',
    12
  ],
  [
    'L4',
    'Low-carbon (mild) steel contains:',
    ['0.1–0.25% C', '0.6–0.8% C', '0.8–1.2% C', '2–4% C'],
    0,
    'Medium 0.25–0.55%, spring 0.6–0.8%, tool steel 0.8–1.2%.',
    12
  ],
  [
    'L4',
    'Brass is an alloy of copper with:',
    ['Zinc', 'Tin', 'Iron', 'Chromium'],
    0,
    'Bronze is copper with tin (or Al, Si, Be).',
    12
  ],
  [
    'L4',
    'Aluminium alloy series 1xxx means:',
    ['At least 99.00% aluminium', 'Al with copper and magnesium', 'Al with zinc', 'Cast aluminium only'],
    0,
    '2xxx = Al-Cu-Mg, high strength-to-weight.',
    12
  ],
  [
    'L4',
    'Which aluminium alloy is as strong as structural steel (190 HB)?',
    ['PA9 / 7075', 'PA4 / 6082', 'PA13 / 5083', '1050'],
    0,
    '6082 is 90 HB, 5083 is 110 HB with good seawater resistance.',
    12
  ],
  [
    'L4',
    'On a lathe:',
    [
      'The workpiece rotates and the tool is fed along it',
      'The tool rotates and the part stays still',
      'Only holes are made',
      'Material is added'
    ],
    0,
    'Turning is for rotational, cylindrical parts.',
    13
  ],
  [
    'L4',
    'In milling, the axis of tool rotation is:',
    [
      'Perpendicular to the feed direction',
      'Parallel to the feed direction',
      'Always vertical',
      'The same as the workpiece axis'
    ],
    0,
    'Cutter has teeth; peripheral vs face milling.',
    13
  ],
  [
    'L4',
    'Which is a turning operation?',
    ['Facing', 'Face milling', 'Piercing', 'Embossing'],
    0,
    'Facing, contour turning, chamfering, cutoff, threading.',
    13
  ],
  [
    'L4',
    'G-code was developed:',
    ['In the 1950s at MIT', 'In the 1990s by Siemens', 'With Industry 4.0', 'For 3D printers only'],
    0,
    'Geometric code; commands like G01, variables like #500.',
    13
  ],
  [
    'L4',
    'Anodic oxidation is typically used for:',
    ['Aluminium and titanium', 'Copper and gold', 'Plastics', 'Ceramics'],
    0,
    'Porous oxide films that can be dyed; prevents corrosion.',
    11
  ],
  [
    'L5',
    'Which of these is a passive component?',
    ['Varistor', 'MOSFET', 'Op-amp', 'LED'],
    0,
    'Varistors are surge protection passives.',
    14
  ],
  [
    'L5',
    'NTC and PTC are types of:',
    ['Thermistors', 'Transistors', 'Crystals', 'Varistors'],
    0,
    'Listed under passive components.',
    14
  ],
  [
    'L5',
    'Which belongs to active components?',
    ['Optocoupler', 'Ferrite bead', 'Trimmer capacitor', 'Speaker'],
    0,
    'Optoelectronics are active; the rest are passive.',
    15
  ],
  [
    'L5',
    'An ADC is classified as which kind of IC?',
    ['Mixed signal', 'Analog', 'Digital', 'Passive'],
    0,
    'ADCs and DACs are mixed signal.',
    15
  ],
  [
    'L5',
    "The 'better' resistor model adds:",
    [
      'Lead inductance in series and package capacitance in parallel',
      'ESR and ESL',
      'Inter-winding capacitance',
      'Leakage resistance only'
    ],
    0,
    'Best model also adds temperature dependence R(T).',
    16
  ],
  [
    'L5',
    'Which resistor type has the best tolerance and TC?',
    ['Bulk metal / metal foil', 'Carbon composition', 'Metal film', 'High megohm'],
    0,
    '0.005% and below 1 ppm/°C, but low power and very expensive.',
    16
  ],
  [
    'L5',
    'Why avoid wire-wound resistors at high speed?',
    ['Large inductance', 'Too low power', 'Poor tolerance', 'Too cheap'],
    0,
    'Reactance is a problem for wire-wound parts.',
    16
  ],
  [
    'L5',
    'An 0805 SMD resistor in metric is:',
    ['2012', '1608', '3216', '1005'],
    0,
    '2.0 × 1.25 mm, 0.125 W.',
    16
  ],
  [
    'L5',
    'Yellow, violet, red, gold reads as:',
    ['4.7 kΩ ±5%', '47 Ω ±5%', '472 Ω ±10%', '4.7 MΩ ±2%'],
    0,
    '47 × 10² = 4700 Ω; gold tolerance 5%.',
    17
  ],
  [
    'L5',
    'Brown, black, orange, silver reads as:',
    ['10 kΩ ±10%', '1 kΩ ±10%', '100 Ω ±5%', '10 kΩ ±1%'],
    0,
    '10 × 10³; silver = 10%.',
    17
  ],
  [
    'L5',
    'An SMD resistor printed 203 is:',
    ['20 kΩ', '203 Ω', '2.03 kΩ', '200 kΩ'],
    0,
    'Two digits and a power of ten: 20 × 10³.',
    17
  ],
  [
    'L5',
    'The tolerance colour for 1% is:',
    ['Brown', 'Red', 'Gold', 'Violet'],
    0,
    'Red 2%, gold 5%, violet 0.1%.',
    17
  ],
  [
    'L5',
    'Above its self-resonant frequency a capacitor behaves like:',
    ['An inductor', 'A resistor with zero loss', 'A better capacitor', 'An open circuit'],
    0,
    'ESL dominates above SRF.',
    19
  ],
  [
    'L5',
    "At SRF, a capacitor's impedance is:",
    ['Minimum, equal to ESR', 'Maximum', 'Infinite', 'Equal to ESL'],
    0,
    'Series resonance of C and ESL; an inductor has maximum |Z| at its SRF.',
    19
  ],
  [
    'L5',
    'The SRF formula is:',
    ['f = 1 / (2π√(LC))', 'f = 2πLC', 'f = 1 / (2πRC)', 'f = √(L/C)'],
    0,
    'Same form for capacitors and inductors.',
    19
  ],
  [
    'L5',
    "Which parasitic sets an inductor's SRF?",
    ['Inter-winding capacitance', 'ESR', 'Lead resistance only', 'Dielectric absorption'],
    0,
    'IWC resonates in parallel with L; DCR is the series loss.',
    19
  ],
  [
    'L5',
    'ESR and ESL appear in which model?',
    ["The 'better' capacitor model", 'The ideal capacitor', 'The ideal resistor', 'The JEDEC code'],
    0,
    'Best model adds leakage and dielectric absorption.',
    18
  ],
  [
    'L5',
    'On a tantalum capacitor, the stripe marks:',
    ['The positive terminal', 'The negative terminal', 'Its voltage rating', 'Its tolerance'],
    0,
    'Aluminium SMD electrolytics: strap = negative, cut corner = positive.',
    18
  ],
  [
    'L5',
    'C0G (NP0) ceramic dielectric has:',
    ['±30 ppm/°C', '±15%', '+22%/−82%', '+22%/−56%'],
    0,
    'X7R ±15%, Z5U +22/−56%, Y5V +22/−82%.',
    18
  ],
  [
    'L5',
    'Which capacitor gives large values but has high leakage and is polarised?',
    ['Aluminium electrolytic', 'NP0 ceramic', 'Mica', 'Polypropylene'],
    0,
    'Tantalum is similar but smaller and more expensive.',
    18
  ],
  [
    'L5',
    'A TVS diode is used for:',
    ['Clamping transient voltage spikes', 'Emitting light', 'Variable capacitance', 'Rectifying mains'],
    0,
    'TVS = Transient Voltage Suppression.',
    20
  ],
  [
    'L5',
    'A MOSFET is:',
    [
      'Voltage-controlled with an insulated gate',
      'Current-controlled through its base',
      'Bipolar',
      'A passive element'
    ],
    0,
    'BJT is the current-controlled bipolar one.',
    21
  ],
  [
    'L5',
    'In BC107A, the letter B means:',
    ['Silicon', 'Germanium', 'Bipolar', 'Low gain'],
    0,
    'A = Ge, B = Si, C = GaAs, R = compound. Suffix A = low gain.',
    22
  ],
  [
    'L5',
    'In BC107A, the second letter C means:',
    [
      'Audio-frequency low-power transistor',
      'Switching transistor',
      'Zener diode',
      'High-frequency power transistor'
    ],
    0,
    'D = AF power, F = HF low power, L = HF power, S = switching.',
    22
  ],
  [
    'L5',
    'In JEDEC 1N4001, the leading 1 means:',
    ['Diode (one junction)', 'Silicon', 'First generation', 'Single gate FET'],
    0,
    '2 = bipolar or single-gate FET, 3 = dual-gate FET.',
    22
  ],
  [
    'L5',
    'JIS 2SC means:',
    ['NPN high-frequency bipolar transistor', 'PNP audio transistor', 'N-channel MOSFET', 'Zener diode'],
    0,
    'SA PNP HF, SB PNP AF, SC NPN HF, SD NPN AF, SK N-channel FET.',
    22
  ],
  [
    'L5',
    'EECA second letter Z means:',
    ['Voltage reference (Zener) diode', 'Rectifier diode', 'Tunnel diode', 'Light emitter'],
    0,
    'Y = rectifier, E = tunnel, Q = light emitter.',
    22
  ],
  [
    'L5',
    'Which package hides its joints under the body and needs X-ray inspection?',
    ['BGA', 'QFP', 'DIP', 'SOP'],
    0,
    'Solder balls in a grid underneath.',
    23
  ],
  [
    'L5',
    'WL-CSP is:',
    [
      'A package made at wafer level, about the size of the die',
      'A through-hole package',
      'A quad pack with gull-wing leads',
      'A ceramic pin grid'
    ],
    0,
    'Chip scale = package no more than about 1.2× the die.',
    23
  ],
  [
    'L5',
    'QFP has:',
    [
      'Gull-wing leads on all four sides',
      'Balls under the body',
      'No leads, pads underneath',
      'Pins through the board'
    ],
    0,
    'QFN is the leadless version.',
    23
  ]
];
