/* =========================================================
   Electronic Technology · tables.js
   Database tables from the lectures.
   t = title, l = lecture, q = sample questions it helps with, h = header, r = rows,
   rl = (optional) lecture of each row
   ========================================================= */
const DB = [
  {
    t: 'Traditional engineering design',
    l: 'L1',
    q: [1],
    h: ['Phase', 'Steps', 'Notes'],
    r: [
      ['Design engineering', 'Design → Verify → Prototype → Review', 'Done first, in sequence'],
      [
        'Manufacturing, test, quality, service',
        'Redesign → Reverify → Produce → Test',
        'Redesign for manufacturing, test, quality and service'
      ],
      ['Weakness', 'Serial hand-over between departments', 'Late problems force costly redesign loops']
    ]
  },
  {
    t: 'Tradeoffs in product development',
    l: 'L1',
    q: [1],
    h: ['Goal', 'Pulls against'],
    r: [
      ['Time to market', 'Development cost, production cost, customer benefits'],
      ['Production cost', 'Time to market, customer benefits'],
      ['Development cost', 'Time to market, customer benefits'],
      ['Delivering customer benefits', 'Development cost, production cost, time to market']
    ]
  },
  {
    t: 'Concurrent Engineering benefits',
    l: 'L1',
    q: [1],
    h: ['Measure', 'Improvement'],
    r: [
      ['Product development time', 'Reduced up to 60%'],
      ['Field failure rates', 'Reduced up to 83%'],
      ['Engineering changes per drawing', 'Reduced up to 15×'],
      ['Early production engineering changes', 'Reduced by 15%'],
      ['Inventory items stocked', 'Reduced up to 60%'],
      ['Overall', 'Cost reduction']
    ]
  },
  {
    t: 'Digital Product Development',
    l: 'L1',
    q: [2],
    h: ['Element', 'Kind', 'Meaning'],
    r: [
      ['CAD', 'Technology', 'Computer-Aided Design'],
      ['CAE', 'Technology', 'Computer-Aided Engineering'],
      ['CAM', 'Technology', 'Computer-Aided Manufacturing'],
      ['CE', 'Concept', 'Concurrent Engineering'],
      ['JIT', 'Concept', 'Just-In-Time manufacturing'],
      ['FMS', 'Concept', 'Flexible Manufacturing Systems'],
      ['Quality Engineering', 'Concept', 'Designing quality into product and process'],
      ['CAPP', 'Concept', 'Computer-Aided Process Planning'],
      ['Manufacturing planning and control', 'Concept', 'Scheduling and controlling production'],
      ['E-business, e-engineering', 'Concept', 'Online collaboration and trade'],
      ['Industries', 'Where used', 'Automotive, aerospace, oil, defence, finance, health']
    ]
  },
  {
    t: 'CAD, CAE, CAM, EDA compared',
    l: 'L1',
    q: [3],
    h: ['Tool', 'Definition', 'What it gives you', 'Example software'],
    r: [
      [
        'CAD',
        'Computers assist creation, modification, analysis and optimisation of a design',
        'Productivity, design quality, documentation, a database for manufacturing; vector or raster output files',
        'SolidWorks, Autodesk Inventor, CATIA, Siemens NX (Unigraphics)'
      ],
      [
        'CAE',
        'Computers analyse CAD geometry and simulate product behaviour',
        'Validation, refinement and optimisation before building',
        'Simulation modules, ANSYS'
      ],
      [
        'CAM',
        'Computers plan, manage and control manufacturing operations',
        'Step-by-step instructions (G-code) for CNC machines',
        'CAM modules of CAD suites'
      ],
      [
        'EDA / ECAD',
        'Software for designing electronic systems: PCBs and ICs',
        'Schematic, simulation, PCB and IC design, programmable logic',
        'KiCad, Eagle, Altium, OrCAD, DipTrace, LTspice'
      ],
      ['PDM', 'Product Data Management', 'Document management and revision control', 'Used alongside CAD']
    ]
  },
  {
    t: 'CAE inputs and areas',
    l: 'L1',
    q: [3],
    h: ['Type', 'Items'],
    r: [
      ['Simulation parameters', 'Temperature, pressure, component interactions, applied forces'],
      [
        'Analysis areas',
        'Stress analysis on assemblies, thermal and fluid flow, multibody dynamics and kinematics, manufacturing process simulation'
      ],
      [
        'Optimisation',
        'Process documentation, product development, smart nonconformity verification, safety analysis of assemblies'
      ]
    ]
  },
  {
    t: 'CNC machines driven by CAM',
    l: 'L1',
    q: [3],
    h: ['Machine'],
    r: [
      ['Mills'],
      ['Lathes'],
      ['Engravers'],
      ['Surface grinders'],
      ['Welders'],
      ['Electrical discharge machining (EDM)']
    ]
  },
  {
    t: 'EDA design challenges and objectives',
    l: 'L1',
    q: [3],
    h: ['Kind', 'Item', 'Meaning'],
    r: [
      ['Challenge', 'System specification', 'Functional and requirement spec'],
      ['Challenge', 'HW/SW trade-offs, architecture', 'Choosing and exploring architectures'],
      ['Challenge', 'Synthesis, optimisation, implementation', 'Turning the design into hardware'],
      ['Challenge', 'Testing, analysis, verification', 'Design for testability, simulation, validation'],
      ['Challenge', 'Design management', 'Storing design data, tool cooperation, design flow'],
      ['Objective', 'Unit cost', 'Cost of manufacturing each copy, excluding NRE'],
      ['Objective', 'NRE cost', 'One-time cost of designing the system'],
      ['Objective', 'Size', 'Physical space required'],
      ['Objective', 'Performance', 'Execution time or throughput'],
      ['Objective', 'Power', 'Power consumed'],
      ['Objective', 'Testability', 'How easy it is to test'],
      ['Objective', 'Flexibility', 'Changing function without heavy NRE cost'],
      ['Objective', 'Correctness, safety', 'Works correctly and safely']
    ]
  },
  {
    t: 'Design software',
    l: 'L1',
    q: [3],
    h: ['Field', 'Tools'],
    r: [
      ['Electronics (EDA)', 'Autodesk Eagle, DipTrace, Altium Designer, OrCAD, KiCad, CircuitMaker'],
      ['Circuit simulation', 'PSpice, LTspice, TINA, Multisim'],
      ['IC and enterprise EDA', 'Synopsys, Cadence, Siemens EDA, ANSYS, Xilinx Vivado'],
      ['Mechanics (CAD)', 'Unigraphics NX, SolidWorks, Autodesk Inventor, CATIA'],
      ['Electronic device structure', 'Hardware (mechanics, electronics) and software (firmware, HMI)']
    ]
  },
  {
    t: 'Industrial revolutions',
    l: 'L3',
    q: [4],
    h: ['Stage', 'When', 'Driver', 'Milestone'],
    r: [
      [
        'Industry 1.0',
        'End of 18th c.',
        'Mechanisation, water and steam power',
        'Mechanical weaving loom 1784'
      ],
      [
        'Industry 2.0',
        'Early 20th c.',
        'Mass production, assembly line, electricity',
        'First assembly line 1870'
      ],
      ['Industry 3.0', '1970s', 'Electronics and IT automation', 'First PLC 1969'],
      ['Industry 4.0', 'Today', 'Cyber-physical systems', 'IoT, cloud, AI, edge, cybersecurity'],
      ['Industry 5.0', 'In development', 'EU: personalisation, ergonomics, ecology', 'IoT + AI']
    ]
  },
  {
    t: '3D printing processes',
    l: 'L3',
    q: [7, 8, 9, 10],
    h: ['Process', 'Group', 'How it works', 'Materials', 'Strengths', 'Weak points'],
    r: [
      [
        'SLA',
        'Light-cured resin',
        'Laser cures resin surface in a vat, platform drops',
        'Photopolymer',
        'Most accurate, excellent surface',
        'Supports, cleaning and curing; brittle over time'
      ],
      [
        'DLP',
        'Light-cured resin',
        'Projector or LCD cures a whole layer',
        'Liquid resin',
        'Shallow vat, less waste, fast',
        'Resin handling, post-cure'
      ],
      [
        'MJP',
        'Light-cured resin',
        'Photopolymer droplets jetted and UV-cured',
        'Thermoset photopolymer',
        'Full colour, multi-material',
        'Material cost'
      ],
      [
        'Material jetting',
        'Inkjet',
        'Build material jetted through many heads, UV-cured per layer',
        'Liquid photopolymers',
        'Very precise, very smooth, multi-material',
        'Expensive, supports'
      ],
      [
        'Binder jetting',
        'Inkjet / powder',
        'Binder sprayed into powder bed',
        'Plaster, ceramics, food, metals',
        'No supports, colour',
        'Weaker than SLS'
      ],
      [
        'CJP',
        'Inkjet / powder',
        'Core powder rolled, colour binder jetted',
        'Core powder + binder',
        'Full colour models',
        'Fragile'
      ],
      [
        'SLS',
        'Powder bed',
        'Laser sinters compacted powder at precise temperature',
        'Thermoplastics, metal and ceramic powders',
        'Strong parts, no supports',
        'Rougher surface, long cooling'
      ],
      [
        'SLM / DMLS',
        'Powder bed',
        'High-power CO₂ or fibre laser fuses metal powder',
        'Almost any metal alloy',
        'Dense metal parts',
        'Supports needed, metal only'
      ],
      [
        'EBM',
        'Powder bed',
        'Electron beam melts metal powder in vacuum',
        'Titanium alloys',
        '5–10× more energy efficient',
        'Vacuum required'
      ],
      [
        'FDM / FFF',
        'Extrusion',
        'Heated extruder deposits melted filament',
        'PLA, ABS, PETG, ASA, eutectic metals',
        'Cheap, common, office friendly',
        'Supports, slow, layer adhesion, not watertight'
      ],
      [
        'LOM',
        'Laminated',
        'Sheets bonded and cut layer by layer',
        'Paper, metal foil, plastic film',
        'Cheap, large parts',
        'Low detail'
      ]
    ]
  },
  {
    t: '3D printing vs CNC',
    l: 'L3',
    q: [6],
    h: ['3D printing (adding)', 'CNC (removing)'],
    r: [
      ['Starts from empty space, adds voxels', 'Starts from solid block, removes chips'],
      ['Easy to use, few preparations', 'Free choice of material'],
      ['Price independent of complexity', 'Free choice of resolution'],
      ['No limit on complexity', 'High surface quality'],
      ['Price per part independent of batch size', 'High accuracy'],
      ['Easy switch to next part', 'Price independent of size and volume; low cost of ownership']
    ]
  },
  {
    t: 'Casting and stamping',
    l: 'L3',
    q: [5],
    h: ['Technique', 'What it is', 'Key points'],
    r: [
      [
        'Injection moulding',
        'Molten material injected into a mould',
        'High volumes, low cost, high precision, little finishing; thermoplastics and thermosets'
      ],
      [
        'Pressure die casting',
        'Molten metal under high pressure into steel mould',
        'Zn, Cu, Al, Mg, tin alloys; excellent finish; costly tooling, cheap parts in large runs'
      ],
      [
        'Vacuum casting',
        'Polyurethane cast in silicone mould under vacuum',
        'Up to about 20 accurate prototypes; no hard tooling'
      ],
      ['Blanking', 'Punch and die cut a shape', 'Keeps the part inside the contour'],
      ['Piercing (punching)', 'Punch holes in sheet', 'Keeps the part outside the contour; slug discarded'],
      ['Lancing', 'Slit cut', 'No metal removed'],
      ['Coining', 'Squeezing with clearance below sheet thickness', 'Less springback, better accuracy'],
      ['Drawing', 'Punch pushes held sheet into a die', 'Shapes sheet to die cross-section'],
      ['Embossing', 'Raised patterns', 'Decorative or stiffening'],
      ['Bending', 'Folding sheet along a line', 'Brackets, enclosures']
    ]
  },
  {
    t: 'FDM filaments',
    l: 'L3',
    q: [9],
    h: ['Material', 'Properties', 'Applications'],
    r: [
      [
        'PLA',
        'Easy, no heated bed, low warping, smooth finish; deforms at 60 °C, brittle',
        'Prototypes, models, figurines, education'
      ],
      [
        'ABS',
        'Impact and heat resistant; shrinks and warps',
        'Electronics enclosures, automotive parts, handles'
      ],
      [
        'PETG',
        'Tougher than PLA, easier than ABS; moisture and chemical resistant, good layer bonding',
        'Functional parts, liquid containers, machine parts'
      ],
      [
        'ASA',
        'Like ABS plus UV and weather resistant; harder for beginners',
        'Car parts, outdoor enclosures, garden elements'
      ]
    ]
  },
  {
    t: 'Material families',
    l: 'L4',
    q: [11],
    h: ['Family', 'Typical properties', 'Use in electronics'],
    r: [
      [
        'Metals',
        'Lustre, hardness, conductive, malleable, heavy',
        'Cu tracks, Sn solder, Au plating, Ag paste, Ni barrier, Pd MLCC, Pt contacts'
      ],
      [
        'Ceramics',
        'Brittle, insulating, corrosion resistant, opaque, high-temperature stable, good thermal conductivity',
        'Al₂O₃, AlN, BeO substrates; insulators; capacitor dielectrics'
      ],
      [
        'Polymers',
        'Ductile, soft, translucent, lightweight, low thermal stability, insulating',
        'PTFE wire insulation, PC housings, PPS/PEI high-temp parts'
      ],
      [
        'Composites',
        'Combine two or more families',
        'Cases, packages, supporting structures; polymer composites'
      ],
      [
        'Porous ceramics',
        'Stable like ceramics but lighter',
        'E-cigarette elements, atomisers, sensor membranes'
      ],
      [
        'Foams',
        'PE (firm, closed-cell), PU (soft, open-cell), polystyrene (rigid, cheap)',
        'Anti-static packaging, insulation, impact protection'
      ],
      [
        'Rubbers',
        'Silicone, EPDM, NBR, neoprene, conductive elastomers',
        'Keypads, seals, cable jackets, EMI gaskets'
      ],
      ['Wood', 'No direct electronic use', 'Cases, packages, supports']
    ]
  },
  {
    t: 'Steel, aluminium, copper',
    l: 'L4',
    q: [12],
    h: ['Property', 'Steel', 'Aluminium', 'Copper'],
    r: [
      ['Conductivity', 'Mediocre', 'Good', 'Very high (2nd to silver)'],
      ['Weight / stiffness', 'Heavy, stiff', 'Light, low stiffness', 'Heavy'],
      ['Corrosion', 'Bad to good', 'Good', 'High'],
      ['Welding', 'Easy', 'Not easy', 'Good'],
      ['Magnetic', 'Yes', 'No', 'No'],
      ['Cost', 'Cheap', 'Moderate', 'Expensive']
    ]
  },
  {
    t: 'Steel grades',
    l: 'L4',
    q: [12],
    h: ['Grade', 'Carbon', 'Properties', 'Uses'],
    r: [
      [
        'Low-carbon (mild)',
        '0.1–0.25%',
        'Ductile (~30% elongation), yield 250–400 MPa, very weldable, cold-worked',
        'Pipes, panels, sheets, wires'
      ],
      [
        'Medium-carbon',
        '0.25–0.55%',
        'Yield 300–600 MPa, tensile 400–800 MPa, heat-treatable, weldable',
        'Crankshafts, bolts, gears, cranes'
      ],
      ['High-carbon (spring)', '0.6–0.8%', 'Heat treated, high strength, moderate toughness', 'Springs'],
      [
        'Tool steel',
        '0.8–1.2%',
        'Very hard, low toughness, hard to machine',
        'Chisels, knives, drills, dies, punches'
      ],
      [
        'Stainless',
        'Cr over 10.5% + Ni',
        '3× stronger, 2× harder than steel, poor conductor, usually non-magnetic',
        'Corrosion-resistant parts'
      ]
    ]
  },
  {
    t: 'Aluminium alloys',
    l: 'L4',
    q: [12],
    h: ['Alloy', 'Hardness', 'Thermal cond.', 'Notes'],
    r: [
      ['1xxx', 'Low', 'High', '≥99.00% Al, excellent corrosion resistance and workability'],
      ['2xxx', 'High', 'Medium', 'Al–Cu–Mg, high strength-to-weight; truck and aircraft parts'],
      ['PA4 / 6082', '90 HB', '185 W/m·K', 'Strong, corrosion and impact resistant, machinable'],
      ['PA9 / 7075', '190 HB', '134 W/m·K', 'Strength like structural steel, very high fatigue strength'],
      ['PA13 / 5083', '110 HB', '117 W/m·K', 'Weldable, seawater-resistant, anodisable']
    ]
  },
  {
    t: 'Machining',
    l: 'L4',
    q: [13],
    h: ['Process', 'Motion', 'Parts / operations'],
    r: [
      [
        'Turning (lathe)',
        'Workpiece rotates, tool fed',
        'Cylindrical parts; facing, contour turning, chamfering, cutoff, threading'
      ],
      [
        'Milling',
        'Multi-tooth cutter rotates, axis ⟂ feed',
        'Complex prismatic parts; peripheral and face milling; 2D–5D'
      ],
      ['Drilling', 'Drill rotates and plunges axially', 'Round holes; also reaming, boring, tapping'],
      ['Non-traditional', 'Chemical, electrical, thermal, jet', 'EDM, ECM, LBM, WJM, AJM, PBM, USM']
    ]
  },
  {
    t: 'Lasers and surface treatment',
    l: 'L4',
    q: [5],
    h: ['Technique', 'Notes'],
    r: [
      ['Laser welding', 'E.g. welding electronic components'],
      ['Laser cutting', 'More accurate but pricier than water jet; not all materials'],
      ['Laser marking', 'No ink, permanent, limited materials and colours'],
      ['Laser engraving', 'Non-contact subtractive; PCB prototyping'],
      ['Chemical treatment', 'Sulfide and oxide films: colouring, corrosion protection, priming'],
      ['Anodic oxidation', 'Al and Ti; porous dyeable oxide'],
      ['Electroplating', 'Cd, Cr, Cu, Au, Ni, Ag, Sn, Zn coatings'],
      ['Hot dipping', 'Molten Zn (galvanising), Sn, Pb, Al, solder'],
      ['Vacuum plating', 'E.g. TiN coating on cutting tools'],
      ['Painting', 'Spray, electrostatic, dipping, brushing, powder coat']
    ]
  },
  {
    t: 'Passive and active categories',
    l: 'L5',
    q: [14, 15],
    h: ['Category', 'Kind', 'Examples'],
    r: [
      ['Resistors', 'Passive', 'Potentiometers, rheostats'],
      ['Capacitors', 'Passive', 'Trimmers'],
      ['Inductors', 'Passive', 'Ferrite beads'],
      ['Optical', 'Passive', 'Photoresistors'],
      ['Surge protection', 'Passive', 'Varistors'],
      ['Audio', 'Passive', 'Microphones, buzzers, speakers'],
      ['Crystals', 'Passive', 'Oscillators, resonators'],
      ['Thermistors', 'Passive', 'NTC, PTC'],
      ['Antennas, passive filters', 'Passive', ''],
      ['Diodes', 'Active', 'Rectifier, Zener, TVS, switching, photodetector, LED'],
      ['Transistors', 'Active', 'BJT, MOSFET, JFET'],
      ['Integrated circuits', 'Active', 'Op-amps, ADC/DAC, microcontrollers, programmable logic'],
      ['Optoelectronics', 'Active', 'Displays, lasers, optocouplers'],
      ['Sensors', 'Active', 'Current, temperature, pressure, light, motion'],
      ['Modules', 'Active', 'Dev boards, power supply, RF modules']
    ]
  },
  {
    t: 'Resistor types',
    l: 'L5',
    q: [16],
    h: ['Type', 'Advantages', 'Disadvantages'],
    r: [
      ['Carbon composition', 'Lowest cost, high power/small case, wide range', '5% tolerance, 1500 ppm/°C'],
      ['Wire-wound', '0.01%, 1 ppm/°C, high power', 'Reactance, large, most expensive'],
      ['Metal film', '0.1%, 1–100 ppm/°C, moderate cost', 'Needs burn-in, low power'],
      ['Bulk metal / foil', '0.005%, <1 ppm/°C, low reactance', 'Low power, very expensive'],
      ['High megohm', '10⁸–10¹⁴ Ω', 'High voltage coefficient, fragile glass']
    ]
  },
  {
    t: 'SMD chip sizes',
    l: 'L5',
    q: [16],
    h: ['EIA (inch)', 'Metric', 'L × W mm', 'Pmax at 70 °C'],
    r: [
      ['0402', '1005', '1.0 × 0.5', '0.0625 W'],
      ['0603', '1608', '1.55 × 0.85', '0.1 W'],
      ['0805', '2012', '2.0 × 1.25', '0.125 W'],
      ['1206', '3216', '3.2 × 1.6', '0.25 W'],
      ['1210', '3225', '3.2 × 2.5', '0.5 W'],
      ['1812', '4232', '4.5 × 3.2', '0.5 W'],
      ['2010', '5025', '5.0 × 2.5', '0.75 W'],
      ['2512', '6332', '6.3 × 3.15', '1.0 W']
    ]
  },
  {
    t: 'Resistor colour code',
    l: 'L5',
    q: [17],
    h: ['Colour', 'Digit', 'Multiplier', 'Tolerance'],
    r: [
      ['Black', '0', '×1', ''],
      ['Brown', '1', '×10', '±1%'],
      ['Red', '2', '×100', '±2%'],
      ['Orange', '3', '×1k', ''],
      ['Yellow', '4', '×10k', ''],
      ['Green', '5', '×100k', '±0.5%'],
      ['Blue', '6', '×1M', '±0.25%'],
      ['Violet', '7', '×10M', '±0.1%'],
      ['Grey', '8', '', '±0.05%'],
      ['White', '9', '', ''],
      ['Gold', '', '×0.1', '±5%'],
      ['Silver', '', '×0.01', '±10%']
    ]
  },
  {
    t: 'Capacitor types',
    l: 'L5',
    q: [18],
    h: ['Type', 'Dielectric absorption', 'Pros', 'Cons'],
    r: [
      ['Polystyrene', '0.001–0.02%', 'Cheap, low DA, ±120 ppm/°C', 'Damaged above 85 °C, large, high L'],
      ['Polypropylene', '0.001–0.02%', 'Cheap, low DA, −200 ppm/°C', 'Damaged above 105 °C, large'],
      ['Teflon', '0.003–0.02%', 'Low DA, works above 125 °C', 'Expensive, large'],
      ['Polycarbonate', '0.1%', 'Stable, wide temperature range', 'Large, high L'],
      ['Polyester', '0.3–0.5%', 'Moderate stability, low cost', 'Large, high L'],
      ['NP0 ceramic', '<0.1%', 'Small, cheap, ±30 ppm/°C, low L', '≤10 nF'],
      ['High-K ceramic', '>0.2%', 'Low L, wide range', 'Poor stability, high voltage coefficient'],
      ['Mica', '>0.003%', 'Low HF loss, stable, 1%', 'Large, ≤10 nF, expensive'],
      [
        'Aluminium electrolytic',
        'Very high',
        'Large values, high current and voltage',
        'Leakage, polarised, inductive'
      ],
      ['Tantalum electrolytic', 'Very high', 'Small, large values', 'Leakage, polarised, expensive']
    ]
  },
  {
    t: 'Ceramic dielectrics',
    l: 'L5',
    q: [18],
    h: ['Code', 'Tolerance over temperature', 'Range'],
    r: [
      ['C0G (NP0)', '±30 ppm/°C', '−55 to +125 °C'],
      ['X7R', '±15%', '−55 to +125 °C'],
      ['Z5U', '+22% / −56%', '+10 to +85 °C'],
      ['Y5V', '+22% / −82%', '−30 to +85 °C']
    ]
  },
  {
    t: 'Component models',
    l: 'L5',
    q: [16, 18, 19],
    h: ['Component', 'Ideal', 'Better', 'Best'],
    r: [
      ['Resistor', 'R', 'R + series L_lead, parallel C_package', 'R(T) temperature dependent'],
      [
        'Capacitor',
        'C',
        'C + ESR + ESL in series',
        '+ R_PAR leakage, dielectric absorption, T/f/V dependence'
      ],
      ['Inductor', 'L', 'L + DCR, parallel IWC', '+ frequency and temperature dependent R'],
      ['SRF', '—', 'f = 1/(2π√LC)', 'C: inductive above SRF; L: capacitive above SRF']
    ]
  },
  {
    t: 'EECA (Pro Electron) letters',
    l: 'L5',
    q: [22],
    h: ['Position', 'Code', 'Meaning'],
    r: [
      ['1st', 'A / B / C / R', 'Germanium / Silicon / GaAs / Compound'],
      ['2nd', 'A', 'Diode, low power or signal'],
      ['2nd', 'B', 'Diode, variable capacitance'],
      ['2nd', 'C', 'Transistor, AF, low power'],
      ['2nd', 'D', 'Transistor, AF, power'],
      ['2nd', 'E', 'Tunnel diode'],
      ['2nd', 'F', 'Transistor, HF, low power'],
      ['2nd', 'G', 'Miscellaneous'],
      ['2nd', 'H', 'Diode, magnetism-sensitive'],
      ['2nd', 'L', 'Transistor, HF, power'],
      ['2nd', 'N', 'Photocoupler'],
      ['2nd', 'P / Q', 'Light detector / emitter'],
      ['2nd', 'R / T', 'Switching device low power (thyristor, diac / triac)'],
      ['2nd', 'S / U', 'Transistor switching low power / power'],
      ['2nd', 'W', 'Surface acoustic wave device'],
      ['2nd', 'X / Y / Z', 'Multiplier diode / Rectifier / Voltage reference'],
      ['Suffix', 'A / B / C', 'Low / medium / high gain']
    ]
  },
  {
    t: 'JEDEC and JIS codes',
    l: 'L5',
    q: [22],
    h: ['Scheme', 'Code', 'Meaning'],
    r: [
      ['JEDEC / JIS', '1 / 2 / 3', 'Diode / bipolar or single-gate FET / dual-gate FET'],
      ['JEDEC', 'N', 'Fixed letter, then serial (1N4001)'],
      ['JIS', 'SA / SB', 'PNP HF / PNP AF bipolar'],
      ['JIS', 'SC / SD', 'NPN HF / NPN AF bipolar'],
      ['JIS', 'SE / SF / SG / SH', 'Diode / thyristor / Gunn / UJT'],
      ['JIS', 'SJ / SK', 'P-channel / N-channel FET'],
      ['JIS', 'SM / SQ / SR / SS', 'Triac / LED / rectifier / signal diode'],
      ['JIS', 'ST / SV / SZ', 'Avalanche / varactor / Zener'],
      ['JIS', 'Serial', '10–9999, optional suffix']
    ]
  },
  {
    t: 'Packages',
    l: 'L5',
    q: [20, 21, 23],
    h: ['Package', 'Mount', 'Description'],
    r: [
      ['DIP', 'THT', 'Dual in-line, two rows of pins'],
      ['PGA', 'THT', 'Pin grid array'],
      ['SO / SOP / SSOP / TSSOP / TSOP', 'SMT', 'Gull-wing leads on two sides'],
      ['PLCC', 'SMT', 'J-leads on four sides'],
      ['QFP', 'SMT', 'Gull-wing leads on four sides'],
      ['QFN', 'SMT', 'No leads, pads under edges, exposed pad'],
      ['BGA', 'SMT', 'Solder balls in grid underneath'],
      ['LGA', 'SMT', 'Flat lands underneath'],
      ['CSP / WL-CSP', 'SMT', 'Die-sized, wafer-level'],
      ['SOT-23 / 323 / 25 / 89 / 223', 'SMT', 'Small-outline transistor packages'],
      ['DPAK / D2PAK', 'SMT', 'Power transistor packages with tab'],
      ['TO-220', 'THT', 'Power package with heatsink tab'],
      ['DO-214 (SMA/SMB/SMC)', 'SMT', 'Diode packages'],
      ['SOD-123 / SOD-323', 'SMT', 'Small diode packages'],
      ['MELF / MiniMELF (DO-213)', 'SMT', 'Cylindrical resistors and diodes']
    ]
  },
  {
    t: 'Glossary',
    l: 'all',
    q: [],
    h: ['Term', 'Meaning'],
    r: G.map(g => [g[0], g[1]]),
    rl: G.map(g => g[2])
  }
];
