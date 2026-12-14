/* =========================================================
   Electronic Components · schematics.js
   SVG circuit drawings used by the exercises and the divider finder.
   ========================================================= */
/* ---------- schematics ---------- */
function divSVG(o) {
  const L = o.load;
  let s = `<svg viewBox="0 0 300 200">`;
  s += `<path class=w d="M40 84V20H150V30M150 80V120M150 170V185H40V116M150 100H262M262 185H150"/>`;
  s += `<circle class=r cx=40 cy=100 r=16 /><text x=34 y=96>+</text><text x=35 y=112>−</text>`;
  s += `<rect class="r ${o.h1 ? 'hot' : ''}" x=142 y=30 width=16 height=50 rx=2 /><rect class="r ${o.h2 ? 'hot' : ''}" x=142 y=120 width=16 height=50 rx=2 />`;
  s += `<circle cx=150 cy=100 r=3 fill=#ededee /><circle class=r cx=266 cy=100 r=4 /><circle class=r cx=266 cy=185 r=4 />`;
  s += `<text x=64 y=96>${o.vin || 'Vin'}</text><text x=64 y=112 class=m>source</text>`;
  s += `<text x=166 y=52>${o.n1 || 'R1'}</text><text x=166 y=68 class=a>${o.r1 || ''}</text>`;
  s += `<text x=166 y=142>${o.n2 || 'R2'}</text><text x=166 y=158 class=a>${o.r2 || ''}</text>`;
  if (L == 'r')
    s += `<path class=w d="M226 100V120M226 170V185"/><rect class=r x=218 y=120 width=16 height=50 rx=2 /><circle cx=226 cy=100 r=3 fill=#ededee /><circle cx=226 cy=185 r=3 fill=#ededee /><text x=238 y=142 text-anchor=start>RL</text><text x=238 y=158 class=a>${o.rl || ''}</text>`;
  if (L == 'i')
    s += `<path d="M214 94L224 100L214 106Z" fill=#e8875b /><text x=204 y=88>iL ${o.il || ''}</text>`;
  s += `<text x=292 y=136 text-anchor=end>Vout</text><text x=292 y=152 text-anchor=end class=a>${o.vo || ''}</text>`;
  return s + '</svg>';
}
function ex5SVG(rl, v) {
  return `<svg viewBox="0 0 420 190">
<path class=w d="M30 80V30H70M110 30H170V60M170 120V160H30V112M170 30H230V60M230 120V160H170M230 30H262M230 160H262"/>
<circle class=r cx=30 cy=96 r=16 /><text x=24 y=92>+</text><rect class=r x=70 y=22 width=40 height=16 rx=2 /><rect class=r x=162 y=60 width=16 height=60 rx=2 /><rect class=r x=222 y=60 width=16 height=60 rx=2 />
<circle class=r cx=266 cy=30 r=4 /><circle class=r cx=266 cy=160 r=4 /><text x=74 y=16>4 kΩ</text><text x=128 y=94>2 kΩ</text><text x=188 y=94 class=m>4 kΩ</text><text x=52 y=100>12 V</text><text x=274 y=34>A</text><text x=274 y=164>B</text>
<path class=w d="M300 95H312"/><path d="M312 90L320 95L312 100Z" fill=#8d8d95 />
<path class=w d="M340 80V30H362M392 30H410V60M410 120V160H340V112"/><circle class="r hot" cx=340 cy=96 r=14 /><text x=334 y=92>+</text><rect class="r hot" x=362 y=22 width=30 height=16 rx=2 /><rect class=r x=402 y=60 width=16 height=60 rx=2 />
<text x=362 y=16 class=a>1 kΩ</text><text x=322 y=140 class=a>3 V</text><text x=396 y=178 class=m>RL ${rl}</text><text x=300 y=180 class=m>V_AB = ${v}</text></svg>`;
}
