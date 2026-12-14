/* =========================================================
   Electronic Technology · questions.js
   The 23 sample questions.
   n = number, l = lecture, s = short title, q = question,
   a = model answer (HTML), k = key terms the answer checker looks for
       ("a|b" means either word counts).
   ========================================================= */
const Q = [
  {
    n: 1,
    l: 'L1',
    s: 'Traditional engineering design',
    q: 'Elements of Traditional Engineering Design',
    a: `<p><b>Traditional (sequential) engineering design</b> is a serial process: each stage finishes before the next starts, and manufacturing, test, quality and service are only considered after the design is done.</p>
<ul><li><b>Design engineering phase:</b> Design → Verify → Prototype → Review</li>
<li><b>Manufacturing, test, quality, service phase:</b> Redesign (for manufacturing, for test, for quality, for service) → Reverify → Produce → Test</li></ul>
<p>Weakness: problems found late force a <b>redesign loop</b>, which is slow and expensive ("over the wall" engineering).</p>
<p><b>Tradeoffs in product development</b> link four goals that pull against each other: time to market, production cost, development cost, delivering customer benefits.</p>
<p>The modern answer is <b>Concurrent Engineering (CE)</b>: integrated, parallel design of the product and its processes, considering the whole life cycle (quality, cost, schedule, user requirements, from conception to disposal) from the start. Reported gains: development time up to 60% shorter, field failures up to 83% fewer, engineering changes per drawing up to 15× fewer, early production changes 15% fewer, inventory up to 60% smaller, lower cost overall.</p>`,
    k: [
      'design',
      'verify',
      'prototype',
      'review',
      'redesign',
      'reverify',
      'produce',
      'test',
      'sequential|serial',
      'manufactur',
      'concurrent'
    ]
  },
  {
    n: 2,
    l: 'L1',
    s: 'Digital Product Development',
    q: 'What is Digital Product Development (DPD)?',
    a: `<p><b>DPD</b> is the use of computers in all activities from the design to the manufacture of a product. It is at the forefront of IT and vital for automotive, aerospace, oil, defence, finance and health industries.</p>
<p><b>Core technologies:</b></p><ul><li>CAD (Computer-Aided Design)</li><li>CAE (Computer-Aided Engineering)</li><li>CAM (Computer-Aided Manufacturing)</li></ul>
<p><b>Concepts that belong to DPD:</b></p><ul><li>Concurrent Engineering (CE)</li><li>Just-In-Time manufacturing (JIT)</li><li>Flexible Manufacturing Systems (FMS)</li><li>Quality Engineering</li><li>Computer-Aided Process Planning (CAPP)</li><li>Manufacturing planning and control</li><li>E-business, e-engineering</li></ul>
<p>Also linked: PDM (Product Data Management) for document and revision control, photorealistic rendering.</p>`,
    k: [
      'computer',
      'design',
      'manufactur',
      'CAD',
      'CAE',
      'CAM',
      'concurrent',
      'JIT|just-in-time',
      'FMS|flexible',
      'CAPP|process planning'
    ]
  },
  {
    n: 3,
    l: 'L1',
    s: 'CAD, CAE, CAM, EDA',
    q: 'What is CAD, CAE, CAM, EDA?',
    a: `<ul><li><b>CAD, Computer-Aided Design:</b> use of computer systems to assist in the creation, modification, analysis and optimisation of a design. It does not change the basic nature of design. Benefits: engineer productivity, design quality, communication through documentation, a database for manufacturing. Output: vector or raster files for print or machining. Tools: SolidWorks, Inventor, CATIA, Siemens NX.</li>
<li><b>CAE, Computer-Aided Engineering:</b> use of computers to <b>analyse CAD geometry</b> and simulate how the product will behave so the design can be validated, refined and optimised. Inputs: temperature, pressure, component interactions, applied forces. Areas: stress analysis, thermal and fluid flow, multibody dynamics and kinematics, process simulation, safety analysis.</li>
<li><b>CAM, Computer-Aided Manufacturing:</b> use of computers to plan, manage and control manufacturing operations through direct or indirect interface with production resources. It is the code behind the machines: it gives step-by-step instructions (G-code) to <b>CNC</b> mills, lathes, engravers, grinders, welders, EDM.</li>
<li><b>EDA, Electronic Design Automation (ECAD):</b> software for designing electronic systems such as PCBs and integrated circuits, working together in a design flow: schematic, simulation, PCB and IC design, programmable logic. Tools: KiCad, Eagle, Altium, OrCAD, LTspice, PSpice, Cadence, Synopsys, Vivado. Design objectives: unit cost, NRE cost, size, performance, power, testability, flexibility.</li></ul>`,
    k: [
      'design',
      'analy|simulat',
      'manufactur',
      'CNC',
      'electronic',
      'PCB|printed circuit',
      'integrated circuit|IC',
      'G-code|instructions',
      'validat|optimi'
    ]
  },
  {
    n: 4,
    l: 'L3',
    s: 'Digital mfg & Industry 1.0–4.0',
    q: 'Describe the idea of Digital Manufacturing. Differences between Industry 1.0, 2.0, 3.0 and 4.0',
    a: `<p><b>Digital manufacturing</b> is an integrated approach to manufacturing centred on a computer system; known also as <b>Industry 4.0</b>, the current trend of automation and data exchange in manufacturing.</p>
<p><b>Advantages:</b> rapid deployment (on demand, faster to market), low capital expenditure (no tooling), unlimited complexity (layers), freedom to redesign, part consolidation, short-run manufacturing, innovation. Goals: smart factory, visibility of operations, cost savings, less waste, better uptime.</p>
<div class="tw"><table><tr><th>Revolution</th><th>When</th><th>Driver</th><th>Milestone</th></tr>
<tr><td><b>Industry 1.0</b></td><td>End of 18th c.</td><td>Mechanisation with water and steam power</td><td>Mechanical weaving loom, 1784</td></tr>
<tr><td><b>Industry 2.0</b></td><td>Start of 20th c.</td><td>Mass production, assembly line, electrical energy</td><td>First assembly line, 1870</td></tr>
<tr><td><b>Industry 3.0</b></td><td>1970s</td><td>Electronics and IT automate production</td><td>First PLC, 1969</td></tr>
<tr><td><b>Industry 4.0</b></td><td>Today</td><td>Cyber-physical systems, merging real and virtual worlds</td><td>IoT, cloud, AI/ML, edge computing, cybersecurity</td></tr></table></div>
<p>Each step raises the degree of complexity. <b>Industry 5.0</b> (EU idea, in development): IoT + AI, personalised production, worker safety and ergonomics, ecology.</p>`,
    k: [
      'computer',
      'industry 4.0|4.0',
      'steam|water',
      'mass production|assembly line',
      'electric',
      'electronics|IT|automation',
      'PLC',
      'cyber-physical|cyber physical',
      'IoT|internet of things',
      'cloud'
    ]
  },
  {
    n: 5,
    l: 'L3',
    s: 'Material processing techniques',
    q: 'Main techniques of material processing for electronic devices',
    a: `<p>Many techniques exist; the choice depends on material, quantity, cost and quality. Each can run on a manual or <b>CNC</b> (computer numerical control) machine.</p>
<ul><li><b>Subtractive</b>: material is removed. Cheaper in large series, better quality parts. Turning, boring, drilling (circular shapes); milling, planing, shaping, broaching, sawing, filing, gear forming (various shapes). Non-traditional: EDM, ECM, laser beam, water jet, abrasive jet, plasma, ultrasonic machining.</li>
<li><b>Additive</b>: material is added layer by layer (3D printing). Excellent for prototyping.</li>
<li><b>Castings and injections</b>: first add material, then subtract; combine the advantages of both. Injection moulding (high volume plastic parts), pressure die casting (zinc, copper, aluminium, magnesium alloys into a steel mould), vacuum casting (up to about 20 polyurethane prototypes).</li>
<li><b>Stamping</b> (sheet metal): blanking, piercing (punching), lancing, coining, drawing, bending, embossing.</li>
<li><b>Laser processing</b>: welding, cutting, marking, engraving, paint removal.</li></ul>`,
    k: [
      'subtractive',
      'additive',
      'casting',
      'CNC',
      'milling',
      'turning|lathe',
      'drilling',
      'injection',
      'stamping',
      '3D print'
    ]
  },
  {
    n: 6,
    l: 'L3',
    s: '3D printing vs CNC',
    q: 'Adding (3D) vs Removing material (CNC)',
    a: `<p>CNC machining is the exact opposite of 3D printing:</p>
<ul><li>A <b>3D printer</b> starts with empty space and keeps adding small chunks of material (<b>voxels</b>, 3D pixels) until the part exists.</li>
<li>A <b>CNC mill</b> starts with a solid block and keeps removing small chunks (<b>chips</b>) until the part exists.</li></ul>
<div class="tw"><table><tr><th>Advantages of 3D printing</th><th>Advantages of CNC machining</th></tr>
<tr><td>Easy to use, few preparations</td><td>Free choice of material</td></tr>
<tr><td>Price independent of part complexity</td><td>Free choice of resolution</td></tr>
<tr><td>No limit on part complexity</td><td>High surface quality</td></tr>
<tr><td>Price per part independent of batch size</td><td>High accuracy</td></tr>
<tr><td>Easy to switch to the next part (flexible)</td><td>Price independent of size and volume</td></tr>
<tr><td>Ideal for prototypes</td><td>Low cost of ownership (machine and supplies); cheaper in large series</td></tr></table></div>`,
    k: ['voxel|layer', 'chip', 'block', 'complexity', 'batch', 'material', 'surface', 'accura', 'prototyp']
  },
  {
    n: 7,
    l: 'L3',
    s: '3D printing process types',
    q: '3D printing – types of processes. Compare',
    a: `<p>3D printing builds parts <b>layer by layer</b>: 3D model → slice into layers (printer file) → material laid down layer by layer.</p>
<ul><li><b>Light-cured resins (vat / photopolymer):</b> <b>SLA</b> (laser cures resin; first 3D process, most accurate, excellent surface; needs supports, cleaning and post-cure; parts get brittle), <b>DLP</b> (projector or LCD cures a whole layer; shallow vat, less waste, cheaper to run), <b>MJP</b> (MultiJet: droplets cured by UV, full colour, multi-material).</li>
<li><b>Thermoplastic line:</b> <b>FDM/FFF</b>, filament extruded through a heated nozzle. Cheapest and most common; needs supports; slow; weaker layer adhesion.</li>
<li><b>Powder bed:</b> <b>SLS</b> (laser sinters polymer or metal powder; strong parts, no supports, rougher surface), <b>SLM/DMLS</b> (metal only, needs supports), <b>EBM</b> (electron beam in vacuum, 5–10× more energy efficient, titanium), <b>Binder Jetting</b> and <b>CJP</b> (binder sprayed onto powder, colour, weaker parts).</li>
<li><b>Material jetting:</b> liquid photopolymer jetted and UV-cured; very precise, smooth, multi-material.</li>
<li>Also: laminated (LOM: paper, metal foil, plastic film).</li></ul>
<p><b>Compare:</b> accuracy and surface: SLA/DLP/material jetting best; strength: SLS/DMLS/EBM best; cost and ease: FDM; colour: MJP, binder jetting, CJP; supports needed: SLA, FDM, DMLS; not needed: SLS, binder jetting (powder supports the part).</p>`,
    k: [
      'layer',
      'SLA|stereolith',
      'DLP',
      'FDM|FFF|extrusion',
      'SLS|sinter',
      'powder',
      'resin|photopolymer',
      'binder',
      'jetting',
      'EBM|DMLS|SLM',
      'support'
    ]
  },
  {
    n: 8,
    l: 'L3',
    s: 'Laser sintering SLS',
    q: 'Describe Laser Sintering / Melting SLS',
    a: `<ul><li>A laser-based 3D printing process working with <b>powdered materials</b>.</li>
<li>The laser is traced across a <b>powder bed</b> of tightly compacted powder and sinters (fuses) particles along each cross-section; the bed drops and a new powder layer is spread.</li>
<li><b>Precise temperature</b> must be held during the process; <b>cooling times are considerable</b>.</li>
<li>Processes <b>plastic and metal</b> materials (thermoplastics, metal and ceramic powders).</li>
<li>Parts are <b>much stronger</b> than SLA or DLP, but surface finish and accuracy are generally worse.</li>
<li>Unsintered powder supports the part, so <b>no support structures</b> are needed.</li></ul>
<p><b>Melting variants:</b> <b>SLM / DMLS</b> sinter or melt metal or metal-alloy powder with a high-power laser (CO₂ or fibre); similar to SLS but only metals and supports are necessary. <b>EBM</b> uses an electron beam in vacuum, 5–10× more energy efficient, very suitable for titanium alloys.</p>`,
    k: [
      'laser',
      'powder',
      'bed',
      'sinter|fuse|melt',
      'temperature',
      'cool',
      'plastic|polymer',
      'metal',
      'strong',
      'support',
      'surface|accura'
    ]
  },
  {
    n: 9,
    l: 'L3',
    s: 'Extrusion FDM/FFF',
    q: 'Describe Extrusion FDM / FFF',
    a: `<ul><li>Extrusion of thermoplastic is the most common and recognisable 3D printing process. <b>FDM</b> = Fused Deposition Modelling; <b>FFF</b> = Fused Filament (Freeform) Fabrication.</li>
<li>Plastic <b>filament</b> is melted in a <b>heated extruder</b> (nozzle) and deposited one layer at a time onto a build platform.</li>
<li>Common materials: <b>PLA</b> (easy, no heated bed, brittle, deforms at 60 °C), <b>ABS</b> (impact and heat resistant, shrinks and warps), <b>PETG</b> (tough, moisture and chemical resistant), <b>ASA</b> (like ABS but UV and weather resistant).</li>
<li>Needs <b>support structures</b> for overhangs; in FDM often a second, water-soluble material that washes away.</li>
<li>Pros: accurate, reliable, office friendly, cheap.</li>
<li>Cons: extensive post-processing may be needed; slow for some geometries; <b>layer-to-layer adhesion</b> can be poor, so parts may not be watertight; visible layer lines.</li></ul>`,
    k: [
      'filament',
      'thermoplastic|plastic',
      'heated|melt',
      'extru|nozzle',
      'layer',
      'PLA',
      'ABS',
      'support',
      'adhesion|watertight',
      'platform|bed'
    ]
  },
  {
    n: 10,
    l: 'L3',
    s: 'Inkjet: material jetting',
    q: 'Describe Inkjet: Material Jetting',
    a: `<ul><li>The actual <b>build materials</b> (liquid or molten) are selectively jetted through <b>multiple jet heads</b>, like a 2D inkjet printer.</li>
<li>Materials are usually <b>liquid photopolymers</b>, cured by a pass of <b>UV light</b> as each layer is deposited.</li>
<li>One part can be made of <b>multiple materials</b> with different properties (and colours).</li>
<li>Very <b>precise</b>, accurate parts with a <b>very smooth finish</b>.</li>
<li>Downsides: expensive materials, photopolymers less durable over time, supports needed.</li></ul>
<p><b>Do not confuse with Binder Jetting</b>: there the jetted liquid is only a <b>binder</b>, sprayed into a powder bed to glue the part material. Powder supports the part, any colour can be added, ceramics and even food can be printed, but parts are weaker than SLS. MJP (MultiJet Printing) is the 3D Systems name for material jetting.</p>`,
    k: [
      'jet|head',
      'build material',
      'liquid|molten',
      'photopolymer',
      'UV',
      'layer',
      'multi',
      'precise|accura',
      'smooth',
      'binder'
    ]
  },
  {
    n: 11,
    l: 'L4',
    s: 'Engineering materials',
    q: 'What are main materials used in engineering. Compare metal, ceramic and polymer materials',
    a: `<p>Main groups: <b>metals and alloys, ceramics, polymers</b>, plus composites (combinations of these), foams, rubbers, wood and porous ceramics. On a stiffness (Young's modulus) vs density chart, metals and ceramics are stiff and heavy, polymers and foams flexible and light.</p>
<div class="tw"><table><tr><th>Metals</th><th>Ceramics</th><th>Polymers</th></tr>
<tr><td>Lustre, hardness</td><td>Hard but brittle</td><td>Ductile, soft</td></tr>
<tr><td>Good thermal and electrical conductors</td><td>High thermal and electrical resistance (insulators)</td><td>Poor conductors (except e.g. PPV)</td></tr>
<tr><td>Malleable, easy to form and weld</td><td>High corrosion resistance, opaque</td><td>Lightweight, often translucent</td></tr>
<tr><td>Heavy, stiff</td><td>High temperature stability</td><td>Low thermal stability</td></tr>
<tr><td>Cu tracks and wires, Sn solder, Au plating, Ag paste, Ni barrier, Pd in MLCCs, Pt contacts; steel and Al for frames and cases</td><td>Al₂O₃, AlN, BeO substrates and packages, insulators, capacitor dielectrics, heat management</td><td>PTFE wire insulation, PC housings, PPS and PEI for high-temp parts and boards; cheap to mould</td></tr></table></div>
<p><b>Composites</b> combine properties; in electronics mostly cases, packages and supporting structures (PCB laminate FR-4 is a glass-epoxy composite).</p>`,
    k: [
      'metal',
      'ceramic',
      'polymer',
      'composite',
      'conduct',
      'insulat',
      'brittle',
      'lightweight|light',
      'corrosion',
      'temperature'
    ]
  },
  {
    n: 12,
    l: 'L4',
    s: 'Steel vs copper vs aluminium',
    q: 'Compare properties of Steel, Copper and Aluminium',
    a: `<div class="tw"><table><tr><th></th><th>Steel</th><th>Aluminium</th><th>Copper</th></tr>
<tr><td>Usage</td><td>Most used, most important metal</td><td>Second to steel; most important non-ferrous</td><td>Most common metal in electronics (PCBs)</td></tr>
<tr><td>Electrical and thermal conductivity</td><td>Mediocre</td><td>Good</td><td>Very high, second only to silver</td></tr>
<tr><td>Weight and stiffness</td><td>Heavy, high stiffness</td><td>Lightweight, low stiffness</td><td>Heavy, reasonable tensile strength</td></tr>
<tr><td>Corrosion</td><td>Bad to good (stainless: good)</td><td>Good</td><td>High resistance</td></tr>
<tr><td>Processing</td><td>Easily cast, machined, formed, welded</td><td>Easily cast, machined, formed; <b>not easily welded</b></td><td>Very ductile and malleable</td></tr>
<tr><td>Magnetic</td><td>Yes (stainless usually not)</td><td>No</td><td>No</td></tr>
<tr><td>Cost</td><td>Cheap</td><td>Moderate</td><td>Expensive</td></tr>
<tr><td>Alloys</td><td>Low/mid/high-carbon, tool steel, stainless (&gt;10.5% Cr)</td><td>4-digit series, e.g. 6082, 7075, 5083</td><td>Brass (Cu–Zn), bronze (Cu–Sn, Al, Si, Be)</td></tr>
<tr><td>Uses</td><td>Frames, screws, shields, structures</td><td>Enclosures, heat sinks, frames</td><td>Wires, cables, PCB tracks, transformers, motors, heat sinks and pipes</td></tr></table></div>
<p class="note">Typical reference values (not from the slides): density steel 7.85, Al 2.70, Cu 8.96 g/cm³; thermal conductivity about 50, 237, 400 W/m·K.</p>`,
    k: [
      'conduct',
      'stiff',
      'light|weight',
      'corrosion',
      'weld',
      'magnetic',
      'cheap|cost',
      'silver',
      'alloy',
      'heavy'
    ]
  },
  {
    n: 13,
    l: 'L4',
    s: 'Milling vs drilling vs turning',
    q: 'What is the difference between milling, drilling and turning?',
    a: `<p>All three are subtractive <b>machining</b>: geometry comes from the relative motion of tool and workpiece (generating) and from the tool shape (forming).</p>
<ul><li><b>Turning</b> (on a <b>lathe</b>): the <b>workpiece rotates</b>, a single-point stationary tool is fed along it. For rotational, cylindrical, symmetrical parts. Operations: facing, taper and contour turning, chamfering, cutoff (parting), threading, grooving, boring. Workholding: chuck, collet, face plate, between centres.</li>
<li><b>Milling</b>: a <b>rotating multi-tooth cutter</b> (teeth) removes material from a usually stationary, non-rotational workpiece that is fed past it; the axis of tool rotation is <b>perpendicular to feed</b>. Peripheral milling (cutter axis parallel to surface) and face milling (axis perpendicular to surface). The tool can approach from many directions, so complex prismatic shapes, pockets and slots are possible; CNC mills range from 2D to 5D.</li>
<li><b>Drilling</b>: a <b>rotating drill fed along its own axis</b> makes round holes. Done on a drill press, a mill or a lathe (there the part spins and the drill is stationary). Related: reaming, boring, tapping.</li></ul>
<p>In short: turning spins the part; milling spins the tool and moves it sideways; drilling spins the tool and plunges it axially.</p>`,
    k: [
      'lathe',
      'rotat',
      'workpiece|part',
      'tool',
      'cylindric',
      'cutter|teeth',
      'hole',
      'axis|axial',
      'feed',
      'perpendicular'
    ]
  },
  {
    n: 14,
    l: 'L5',
    s: 'Passive components',
    q: 'Name main passive categories of electronic components',
    a: `<p>Passive components cannot amplify or control power with an electrical signal; they only consume, store or release energy.</p>
<ul><li><b>Resistors</b>: potentiometers, rheostats</li>
<li><b>Capacitors</b>: trimmers</li>
<li><b>Inductors</b>: ferrite beads</li>
<li><b>Optical</b>: photoresistors</li>
<li><b>Antennas</b></li>
<li><b>Passive filters</b></li>
<li><b>Surge protection</b>: varistors</li>
<li><b>Audio</b>: microphones, buzzers, speakers</li>
<li><b>Crystals</b>: oscillators, resonators</li>
<li><b>Thermistors</b>: NTC, PTC</li>
<li>Also: transformers, switches and relays, connectors</li></ul>`,
    k: [
      'resistor',
      'capacitor',
      'inductor',
      'potentiometer',
      'ferrite',
      'antenna',
      'filter',
      'varistor',
      'crystal|resonator',
      'thermistor|NTC|PTC'
    ]
  },
  {
    n: 15,
    l: 'L5',
    s: 'Active components',
    q: 'Name main active categories of electronic components',
    a: `<p>Active components can control current or amplify a signal and need a power source.</p>
<ul><li><b>Semiconductors, diodes</b>: rectifiers, Zener, TVS (transient voltage suppression), switching, photodetectors, LEDs</li>
<li><b>Semiconductors, transistors</b>: BJT; FET (MOSFET, JFET)</li>
<li><b>Integrated circuits</b>: analog (op-amps, audio and power amplifiers, generators); mixed signal (ADC, DAC); digital (microcontrollers, programmable logic, transceivers)</li>
<li><b>Optoelectronics and displays</b>: displays, fibre optic products, lasers, optocouplers</li>
<li><b>Sensors</b>: current, temperature, pressure, light, motion, proximity, flow, force, ultrasonic</li>
<li><b>Modules</b>: development boards, power supply modules, communication and RF modules</li></ul>`,
    k: [
      'diode',
      'transistor',
      'BJT',
      'FET|MOSFET',
      'integrated circuit|IC',
      'LED',
      'op-amp|amplifier',
      'microcontroller|digital',
      'sensor',
      'optocoupler|opto'
    ]
  },
  {
    n: 16,
    l: 'L5',
    s: 'Resistor model & types',
    q: 'Describe model and main types of resistors',
    a: `<p><b>Model (unsoldered element):</b></p>
<ul><li><b>Ideal</b>: just R.</li><li><b>Better</b>: R in series with lead inductance L<sub>lead</sub>, both shunted by package capacitance C<sub>package</sub>.</li><li><b>Best</b>: R also depends on temperature, R(T).</li></ul>
<ul><li>SMT parts minimise lead inductance (PCB traces become the limit) and lead-to-lead capacitance.</li><li>Resistor packs can have significant lead inductance and resistor-to-resistor capacitance.</li><li>Temperature coefficient: 200 ppm/°C common, better available.</li><li>Avoid wire-wound and leaded resistors at high speed: large inductance.</li></ul>
<p><b>SMD construction:</b> ceramic substrate, resistive layer, Ag electrode, barrier layer (Ni) against silver leaching, SnPb finish, protective glaze. Sizes 0402 to 2512 (0.0625 W to 1 W); MELF cylinders.</p>
<div class="tw"><table><tr><th>Type</th><th>Advantages</th><th>Disadvantages</th></tr>
<tr><td>Carbon composition</td><td>Lowest cost, high power in small case, wide range</td><td>Poor tolerance (5%), poor TC (1500 ppm/°C)</td></tr>
<tr><td>Wire-wound</td><td>Excellent tolerance (0.01%), TC 1 ppm/°C, high power</td><td>Reactance (inductive), large, most expensive</td></tr>
<tr><td>Metal film</td><td>Good tolerance (0.1%), TC 1–100 ppm/°C, moderate cost, wide range, low voltage coefficient</td><td>Needs burn-in stabilisation, low power</td></tr>
<tr><td>Bulk metal / metal foil</td><td>Excellent tolerance (0.005%), TC &lt;1 ppm/°C, low reactance</td><td>Low power, very expensive</td></tr>
<tr><td>High megohm</td><td>Very high values (10⁸–10¹⁴ Ω)</td><td>High voltage coefficient, fragile glass case, expensive</td></tr></table></div>`,
    k: [
      'ideal',
      'inductance',
      'capacitance',
      'temperature|TC',
      'carbon',
      'wire',
      'metal film',
      'foil',
      'tolerance',
      'SMD|substrate'
    ]
  },
  {
    n: 17,
    l: 'L5',
    s: 'Resistor colour code',
    q: 'Explain colour code used for marking THT resistors',
    a: `<p>Through-hole resistors are marked with colour bands read from the end with bands closest to the edge (tolerance band is wider spaced, often gold or silver).</p>
<ul><li><b>Digits:</b> black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9.</li>
<li><b>Multiplier:</b> the same colours give ×10<sup>n</sup>; gold ×0.1, silver ×0.01.</li>
<li><b>Tolerance:</b> brown 1%, red 2%, green 0.5%, blue 0.25%, violet 0.1%, grey 0.05%, gold 5%, silver 10%.</li>
<li><b>4-band</b> (2%, 5%, 10%): digit, digit, multiplier, tolerance. Yellow-violet-red-gold = 47 × 100 = <b>4k7 ±5%</b>.</li>
<li><b>5-band</b> precision (0.1–1%): digit, digit, digit, multiplier, tolerance. Blue-orange-yellow-red-violet = 634 × 100 = <b>63k4 ±0.1%</b>.</li>
<li>Mnemonic order: Black Brown Red Orange Yellow Green Blue Violet Grey White.</li></ul>
<p>SMD resistors use a printed number instead: <b>203</b> = 20 × 10³ = 20 kΩ; 4R7 = 4.7 Ω.</p>`,
    k: [
      'black',
      'brown',
      'red',
      'orange',
      'yellow',
      'green',
      'blue',
      'violet',
      'multiplier',
      'tolerance',
      'gold',
      '4-band|4 band|four'
    ]
  },
  {
    n: 18,
    l: 'L5',
    s: 'Capacitor model & types',
    q: 'Describe model and main types of capacitors',
    a: `<p><b>Model (unsoldered element):</b></p>
<ul><li><b>Ideal</b>: C.</li><li><b>Better</b>: C in series with <b>ESR</b> (equivalent series resistance) and <b>ESL</b> (equivalent series inductance).</li><li><b>Best</b>: adds R<sub>PAR</sub> (leakage) and C<sub>PAR</sub>, R<sub>DA</sub>/C<sub>DA</sub> for dielectric absorption, all depending on temperature, frequency and voltage.</li></ul>
<p>Z = √(ESR² + (X<sub>ESL</sub> − X<sub>C</sub>)²), X<sub>L</sub> = 2πfL, X<sub>C</sub> = 1/(2πfC), f<sub>RES</sub> = 1/(2π√LC). The <b>soldered</b> model adds pad capacitances C<sub>p</sub> to ground and series L<sub>s</sub>, R<sub>s</sub> of the connection.</p>
<p>Ceramic MLCC construction: ceramic dielectric, Ag internal electrodes, termination, Ni layer, SnPb.</p>
<div class="tw"><table><tr><th>Type</th><th>Pros</th><th>Cons</th></tr>
<tr><td>NP0 / C0G ceramic</td><td>Small, cheap, stable (±30 ppm/°C), low inductance</td><td>Low maximum value (≤10 nF)</td></tr>
<tr><td>High-K ceramic (X7R, Z5U, Y5V)</td><td>Low inductance, wide range</td><td>Poor stability, high voltage coefficient</td></tr>
<tr><td>Film: polystyrene, polypropylene, Teflon, polycarbonate, polyester</td><td>Low dielectric absorption, stable</td><td>Large, temperature limits, higher inductance</td></tr>
<tr><td>Mica</td><td>Low loss at HF, stable, 1% values</td><td>Large, low max value, expensive</td></tr>
<tr><td>Aluminium electrolytic</td><td>Large values, high current and voltage, small size</td><td>High leakage, polarised, poor accuracy, inductive</td></tr>
<tr><td>Tantalum electrolytic</td><td>Small size, large values, medium inductance</td><td>High leakage, polarised, expensive</td></tr></table></div>
<p>Polarity: tantalum stripe = <b>+</b>; aluminium SMD can strap = <b>−</b>, cut corner on base = <b>+</b>.</p>`,
    k: [
      'ideal',
      'ESR',
      'ESL',
      'leakage|dielectric absorption',
      'ceramic',
      'electrolytic',
      'tantalum',
      'film',
      'polari',
      'SRF|resonan'
    ]
  },
  {
    n: 19,
    l: 'L5',
    s: 'SRF of L and C',
    q: 'What is SRF of inductors and capacitors?',
    a: `<p><b>SRF, self-resonant frequency</b>: the frequency at which a component's parasitic element resonates with its main element. f<sub>SRF</sub> = 1 / (2π√(LC)).</p>
<ul><li><b>Capacitor:</b> C resonates with its parasitic series inductance <b>ESL</b> (series resonance). Below SRF it behaves as a capacitor (|Z| falls as 1/2πfC); at SRF |Z| is minimum and equals ESR; <b>above SRF it behaves as an inductor</b> (|Z| rises as 2πfL).</li>
<li><b>Inductor:</b> L resonates with its parasitic inter-winding capacitance <b>IWC</b> (parallel resonance). Below SRF it is inductive; at SRF |Z| is maximum (limited by R); <b>above SRF it behaves as a capacitor</b>.</li></ul>
<p>Consequences: use components well below their SRF; a decoupling capacitor is most effective near its SRF, so smaller packages (lower ESL, higher SRF) and several values in parallel are used; ferrite beads and RF inductors are chosen by SRF.</p>`,
    k: [
      'self-resonant|self resonant',
      'frequency',
      'parasitic',
      'ESL|inductance',
      'IWC|winding|capacitance',
      '1/(2π|2pi|√LC|sqrt',
      'above',
      'inductor',
      'capacitor',
      'minimum|maximum'
    ]
  },
  {
    n: 20,
    l: 'L5',
    s: 'Diode types',
    q: 'Main types of diodes',
    a: `<ul><li><b>Rectifier diodes</b>: convert AC to DC, high current and reverse voltage.</li>
<li><b>Zener diodes</b>: work in reverse breakdown to give a reference or regulated voltage.</li>
<li><b>TVS</b> (transient voltage suppression): clamp voltage spikes and ESD.</li>
<li><b>Switching / signal diodes</b>: fast, small, for logic and signal circuits.</li>
<li><b>Photodetectors</b> (photodiodes): convert light to current.</li>
<li><b>LEDs</b>: emit light.</li>
<li>Also: <b>Schottky</b> (low forward voltage, fast), <b>varactor / varicap</b> (voltage-variable capacitance), tunnel diodes, avalanche diodes.</li></ul>
<p><b>Packages:</b> SMD DO-214 (SMA, SMB, SMC), SOD-123 / SOD-323, cylindrical MELF and MiniMELF (DO-213AA/AB), SOT-23; THT DO-41 and similar.</p>`,
    k: [
      'rectifier',
      'zener',
      'TVS|transient',
      'switching|signal',
      'photo',
      'LED',
      'schottky',
      'varactor|varicap',
      'DO-214|SOD|MELF'
    ]
  },
  {
    n: 21,
    l: 'L5',
    s: 'Transistor types',
    q: 'Explain differences between main types of transistors',
    a: `<p>The lecture divides transistors into <b>BJT</b> and <b>FET</b> (MOSFET, JFET). The differences below go beyond the slides.</p>
<div class="tw"><table><tr><th></th><th>BJT</th><th>JFET</th><th>MOSFET</th></tr>
<tr><td>Control</td><td><b>Current</b>-controlled: base current controls collector current (I<sub>C</sub> = β·I<sub>B</sub>)</td><td><b>Voltage</b>-controlled by a reverse-biased PN gate junction</td><td><b>Voltage</b>-controlled through an insulated (oxide) gate</td></tr>
<tr><td>Carriers</td><td>Bipolar: electrons and holes</td><td>Unipolar</td><td>Unipolar</td></tr>
<tr><td>Types</td><td>NPN, PNP</td><td>N-channel, P-channel; depletion mode (normally on)</td><td>N/P-channel; enhancement (normally off) or depletion</td></tr>
<tr><td>Terminals</td><td>Base, collector, emitter</td><td>Gate, drain, source</td><td>Gate, drain, source</td></tr>
<tr><td>Input impedance</td><td>Low</td><td>High</td><td>Very high, gate draws almost no DC current</td></tr>
<tr><td>Strengths</td><td>Linear amplifiers, good gain, low noise, cheap</td><td>Low-noise analog inputs, simple</td><td>Fast switching, low R<sub>DS(on)</sub>, power and digital logic (CMOS)</td></tr>
<tr><td>Weak points</td><td>Needs base drive current, V<sub>CE(sat)</sub> losses</td><td>Limited current</td><td>ESD-sensitive gate, gate capacitance</td></tr></table></div>
<p>Also IGBT: MOSFET input with BJT output, for high-power switching. Typical packages: SOT-23, SOT-89, SOT-223, DPAK, D2PAK, TO-220.</p>`,
    k: ['BJT|bipolar', 'FET', 'MOSFET', 'JFET', 'current', 'voltage', 'gate', 'base', 'NPN|PNP', 'impedance']
  },
  {
    n: 22,
    l: 'L5',
    s: 'EECA vs JEDEC vs JIS',
    q: 'What is the difference between EECA, JEDEC and JIS numbering systems',
    a: `<p>Three schemes for numbering discrete semiconductors (plus manufacturers' own codes):</p>
<ul><li><b>EECA / Pro Electron (Europe)</b>, e.g. <span class="mono">BC107A</span>. 1st letter = <b>material</b> (A germanium, B silicon, C gallium arsenide, R compound). 2nd letter = <b>function</b> (A small-signal diode, C AF low-power transistor, D AF power transistor, F HF low-power transistor, L HF power transistor, S switching transistor, Y rectifier, Z Zener...). Then 2–3 digits serial. Suffix = <b>gain group</b> (A low, B medium, C high). So BC107A = silicon, AF low-power transistor, low gain.</li>
<li><b>JEDEC (USA)</b>, e.g. <span class="mono">1N4001</span>. First digit = number of junctions: 1 diode, 2 bipolar or single-gate FET, 3 dual-gate FET. Then the letter <b>N</b>, then serial number. Carries no information about material or use.</li>
<li><b>JIS (Japan)</b>, e.g. <span class="mono">2SC1815</span>. Digit as JEDEC, then <b>S</b> + letter for type: SA PNP HF, SB PNP AF, SC NPN HF, SD NPN AF, SE diode, SF thyristor, SJ P-channel FET, SK N-channel FET, SM triac, SQ LED, SR rectifier, SS signal diode, SV varactor, SZ Zener. Serial 10–9999, optional suffix. The "2S" is often left off the case print (C1815).</li></ul>
<p><b>Key difference:</b> EECA encodes material, function and gain; JEDEC only junction count and a registration number; JIS encodes device type and polarity (PNP/NPN, HF/AF) but not material.</p>`,
    k: [
      'europe|pro electron',
      'USA|america',
      'japan',
      'material',
      'silicon',
      'BC107|BC',
      '1N4001|1N',
      '2SC|2S',
      'junction',
      'gain',
      'NPN|PNP|polarity'
    ]
  },
  {
    n: 23,
    l: 'L5',
    s: 'BGA vs CSP vs QFP',
    q: 'What is a difference between BGA, CSP and QFP cases?',
    a: `<p>All three are surface-mount IC packages; they differ in where the connections are and how big the package is compared to the die.</p>
<div class="tw"><table><tr><th></th><th>QFP</th><th>BGA</th><th>CSP / WL-CSP</th></tr>
<tr><td>Name</td><td>Quad Flat Package</td><td>Ball Grid Array</td><td>Chip Scale Package (Wafer Level CSP)</td></tr>
<tr><td>Connections</td><td>Gull-wing <b>leads on all four sides</b></td><td>Array of <b>solder balls under</b> the package</td><td>Balls or bumps under a package <b>about the size of the die</b> (≤1.2× die); WL-CSP made directly on the wafer</td></tr>
<tr><td>Pin count and size</td><td>Up to a few hundred; large footprint</td><td>Hundreds to thousands in a small area</td><td>Smallest possible footprint</td></tr>
<tr><td>Pitch</td><td>About 0.4–1.0 mm</td><td>About 0.5–1.27 mm</td><td>About 0.3–0.5 mm</td></tr>
<tr><td>Inspection, rework</td><td>Joints visible, easy hand solder and repair; leads can bend</td><td>Hidden joints need X-ray; hard rework; self-aligns in reflow</td><td>Hidden joints, fragile, often underfill; needs HDI PCB</td></tr>
<tr><td>Electrical and thermal</td><td>Longer leads, more inductance</td><td>Short paths, good thermal and electrical performance</td><td>Shortest paths, best electrical; little thermal mass</td></tr></table></div>
<p>Related packages: QFN (no leads, pads under edges and exposed thermal pad), LGA (flat lands instead of balls), PLCC (J-leads), SOP/TSOP/SSOP (leads on two sides), DIP and PGA (through-hole).</p>`,
    k: [
      'quad|four sides',
      'lead',
      'ball',
      'grid',
      'under|bottom',
      'chip scale|die',
      'wafer',
      'pitch',
      'X-ray|inspect',
      'pin count|I/O'
    ]
  }
];
