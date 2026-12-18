/* =========================================================
   Electronics 2 · graphs.js
   A small SVG plotter and the static graphs on the pages.
   In the HTML a graph is a placeholder:
     <div class="graph" data-graph="rc-step"></div>
   and its drawing lives in the GRAPHS table below.
   The interactive tools (converter, Fourier synthesiser, …)
   use the same plot() function.
   ========================================================= */

const COL = {
  accent: '#e8875b',
  blue: '#6fa8ff',
  violet: '#b9a4ff',
  ink: '#ededee',
  muted: '#8d8d95',
  grid: '#18181c',
  axis: '#3a3a42'
};

/* plot(options) -> SVG string
   x, y           [min, max] of each axis
   xt, yt         tick positions;  xf, yf  tick label formatters
   xlabel, ylabel axis names
   lines          [{ f: x => y  or  pts: [[x,y],…],  color, width, dash, label }]
   stems          [{ pts: [[x,y],…], color }]   vertical bars (spectra)
   dots           [[x, y, label, color]]
   hl, vl         dashed horizontal / vertical guide lines [[value, label]]
   text           [[x, y, label, color, anchor]] */
function plot(o) {
  const W = o.w || 560,
    H = o.h || 300,
    P = { l: 44, r: 16, t: 16, b: 34 };
  const X = x => P.l + ((x - o.x[0]) / (o.x[1] - o.x[0])) * (W - P.l - P.r);
  const Y = y => H - P.b - ((y - o.y[0]) / (o.y[1] - o.y[0])) * (H - P.t - P.b);
  const fx = o.xf || (v => +v.toFixed(3)),
    fy = o.yf || (v => +v.toFixed(3));
  const clip = 'c' + Math.random().toString(36).slice(2, 8);
  let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="JetBrains Mono, monospace" font-size="11">`;
  s += `<defs><clipPath id="${clip}"><rect x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/></clipPath></defs>`;

  // grid and tick labels
  const y0 = Y(Math.max(o.y[0], Math.min(0, o.y[1])));
  for (const t of o.xt || []) {
    s += `<line x1="${X(t)}" x2="${X(t)}" y1="${P.t}" y2="${H - P.b}" stroke="${COL.grid}"/>`;
    s += `<text x="${X(t)}" y="${H - P.b + 16}" fill="${COL.muted}" text-anchor="middle">${fx(t)}</text>`;
  }
  for (const t of o.yt || []) {
    s += `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="${COL.grid}"/>`;
    s += `<text x="${P.l - 6}" y="${Y(t) + 4}" fill="${COL.muted}" text-anchor="end">${fy(t)}</text>`;
  }
  // axes through zero when zero is in range
  s += `<line x1="${P.l}" x2="${W - P.r}" y1="${y0}" y2="${y0}" stroke="${COL.axis}"/>`;
  const x0 = X(Math.max(o.x[0], Math.min(0, o.x[1])));
  s += `<line x1="${x0}" x2="${x0}" y1="${P.t}" y2="${H - P.b}" stroke="${COL.axis}"/>`;
  if (o.xlabel)
    s += `<text x="${W - P.r}" y="${H - 4}" fill="${COL.muted}" text-anchor="end">${o.xlabel}</text>`;
  if (o.ylabel) s += `<text x="${P.l + 4}" y="${P.t + 10}" fill="${COL.muted}">${o.ylabel}</text>`;

  s += `<g clip-path="url(#${clip})">`;
  for (const [v, label] of o.hl || []) {
    s += `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${COL.muted}" stroke-dasharray="4 4"/>`;
    if (label)
      s += `<text x="${W - P.r - 4}" y="${Y(v) - 5}" fill="${COL.muted}" text-anchor="end">${label}</text>`;
  }
  for (const [v, label] of o.vl || []) {
    s += `<line x1="${X(v)}" x2="${X(v)}" y1="${P.t}" y2="${H - P.b}" stroke="${COL.muted}" stroke-dasharray="4 4"/>`;
    if (label) s += `<text x="${X(v) + 4}" y="${P.t + 12}" fill="${COL.muted}">${label}</text>`;
  }
  for (const st of o.stems || []) {
    for (const [x, y] of st.pts) {
      s += `<line x1="${X(x)}" x2="${X(x)}" y1="${y0}" y2="${Y(y)}" stroke="${st.color || COL.accent}" stroke-width="3"/>`;
      s += `<circle cx="${X(x)}" cy="${Y(y)}" r="3" fill="${st.color || COL.accent}"/>`;
    }
  }
  for (const ln of o.lines || []) {
    let pts = ln.pts;
    if (!pts) {
      const a = ln.a ?? o.x[0],
        b = ln.b ?? o.x[1],
        n = ln.n || 400;
      pts = Array.from({ length: n + 1 }, (_, k) => {
        const x = a + ((b - a) * k) / n;
        return [x, ln.f(x)];
      });
    }
    const d = pts.map(([x, y], k) => (k ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(y).toFixed(1)).join('');
    s += `<path d="${d}" fill="none" stroke="${ln.color || COL.ink}" stroke-width="${ln.width || 2}"${ln.dash ? ` stroke-dasharray="${ln.dash}"` : ''} stroke-linejoin="round"/>`;
  }
  s += '</g>';
  for (const [x, y, label, color] of o.dots || []) {
    s += `<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="${color || COL.accent}" stroke="#000" stroke-width="1.5"/>`;
    if (label) s += `<text x="${X(x) + 8}" y="${Y(y) - 8}" fill="${COL.ink}">${label}</text>`;
  }
  for (const [x, y, label, color, anchor] of o.text || []) {
    s += `<text x="${X(x)}" y="${Y(y)}" fill="${color || COL.ink}" text-anchor="${anchor || 'start'}">${label}</text>`;
  }
  // legend
  const named = (o.lines || []).filter(l => l.label);
  let lx = P.l + 12;
  named.forEach(l => {
    s += `<line x1="${lx}" x2="${lx + 18}" y1="${P.t + 8}" y2="${P.t + 8}" stroke="${l.color || COL.ink}" stroke-width="2"${l.dash ? ` stroke-dasharray="${l.dash}"` : ''}/>`;
    s += `<text x="${lx + 24}" y="${P.t + 12}" fill="${COL.ink}">${l.label}</text>`;
    lx += 40 + l.label.length * 6.8; // next entry starts after this label
  });
  return s + '</svg>';
}

/* ---------- static graphs ---------- */
const PI = Math.PI;
const GRAPHS = {
  /* Euler: e^{jφ} on the unit circle, cos and sin as projections */
  euler: () => {
    const W = 560,
      H = 300,
      cx = 150,
      cy = 150,
      R = 110,
      phi = 0.9;
    const px = cx + R * Math.cos(phi),
      py = cy - R * Math.sin(phi);
    let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="JetBrains Mono, monospace" font-size="12">`;
    s += `<line x1="20" x2="290" y1="${cy}" y2="${cy}" stroke="${COL.axis}"/><line x1="${cx}" x2="${cx}" y1="20" y2="280" stroke="${COL.axis}"/>`;
    s += `<text x="286" y="${cy - 6}" fill="${COL.muted}" text-anchor="end">Re</text><text x="${cx + 6}" y="30" fill="${COL.muted}">Im</text>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${COL.axis}" stroke-dasharray="3 4"/>`;
    s += `<line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="${COL.accent}" stroke-width="2.5"/>`;
    s += `<line x1="${px}" y1="${py}" x2="${px}" y2="${cy}" stroke="${COL.blue}" stroke-dasharray="4 3"/>`;
    s += `<line x1="${cx}" y1="${cy}" x2="${px}" y2="${cy}" stroke="${COL.ink}" stroke-width="2"/>`;
    s += `<path d="M${cx + 34},${cy} A34,34 0 0 0 ${cx + 34 * Math.cos(phi)},${cy - 34 * Math.sin(phi)}" fill="none" stroke="${COL.muted}"/>`;
    s += `<text x="${cx + 40}" y="${cy - 12}" fill="${COL.muted}">φ</text>`;
    s += `<circle cx="${px}" cy="${py}" r="4.5" fill="${COL.accent}"/><text x="${px + 8}" y="${py - 8}" fill="${COL.ink}">e^{jφ}</text>`;
    s += `<text x="${(cx + px) / 2}" y="${cy + 18}" fill="${COL.ink}" text-anchor="middle">cos φ</text>`;
    s += `<text x="${px + 6}" y="${(cy + py) / 2 + 4}" fill="${COL.blue}">sin φ</text>`;
    // right side: rotating phasor gives a cosine in time
    const ox = 320,
      ow = 220;
    s += `<line x1="${ox}" x2="${ox + ow}" y1="${cy}" y2="${cy}" stroke="${COL.axis}"/><line x1="${ox}" x2="${ox}" y1="30" y2="270" stroke="${COL.axis}"/>`;
    let d = '';
    for (let k = 0; k <= 200; k++) {
      const t = (k / 200) * 4 * PI;
      d += (k ? 'L' : 'M') + (ox + (k / 200) * ow).toFixed(1) + ',' + (cy - R * Math.cos(t)).toFixed(1);
    }
    s += `<path d="${d}" fill="none" stroke="${COL.ink}" stroke-width="2"/>`;
    s += `<text x="${ox + ow}" y="${cy + 18}" fill="${COL.muted}" text-anchor="end">ωt</text>`;
    s += `<text x="${ox + 8}" y="28" fill="${COL.muted}">Re{Ue^{jωt}} = U cos ωt</text>`;
    return s + '</svg>';
  },

  /* first-order step response: charging and discharging */
  'rc-step': () =>
    plot({
      x: [0, 5],
      y: [0, 1.25],
      xt: [1, 2, 3, 4, 5],
      yt: [0.37, 0.63, 0.86, 1],
      xf: v => v + 'τ',
      yf: v => v.toFixed(2),
      xlabel: 't',
      ylabel: 'u / E',
      lines: [
        { f: t => 1 - Math.exp(-t), color: COL.accent, label: 'charge 1 − e^(−t/τ)' },
        { f: t => Math.exp(-t), color: COL.blue, label: 'discharge e^(−t/τ)' },
        {
          pts: [
            [0, 0],
            [1, 1]
          ],
          color: COL.muted,
          dash: '3 4',
          width: 1.2
        }
      ],
      dots: [
        [1, 1 - Math.exp(-1), '63 %'],
        [1, Math.exp(-1), '37 %', COL.blue]
      ]
    }),

  /* second-order series RLC: step response of u_C for three damping ratios */
  'rlc-step': () => {
    const w0 = 1;
    const resp = z => t => {
      if (z < 1) {
        const wd = w0 * Math.sqrt(1 - z * z),
          a = z * w0;
        return 1 - Math.exp(-a * t) * (Math.cos(wd * t) + (a / wd) * Math.sin(wd * t));
      }
      if (z === 1) return 1 - (1 + w0 * t) * Math.exp(-w0 * t);
      const r = Math.sqrt(z * z - 1),
        s1 = -w0 * (z - r),
        s2 = -w0 * (z + r);
      return 1 - (s2 * Math.exp(s1 * t) - s1 * Math.exp(s2 * t)) / (s2 - s1);
    };
    return plot({
      x: [0, 16],
      y: [0, 1.75],
      xt: [2, 4, 6, 8, 10, 12, 14, 16],
      yt: [0.5, 1, 1.5],
      xlabel: 'ω₀t',
      ylabel: 'u_C / E',
      lines: [
        { f: resp(0.2), color: COL.accent, label: 'ζ = 0.2 under' },
        { f: resp(1), color: COL.ink, label: 'ζ = 1 critical' },
        { f: resp(2.5), color: COL.blue, label: 'ζ = 2.5 over' }
      ],
      hl: [[1, '']]
    });
  },

  /* pole positions and the time response each one gives */
  's-plane': () => {
    const W = 560,
      H = 320,
      cx = 280,
      cy = 160;
    let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="JetBrains Mono, monospace" font-size="11">`;
    s += `<rect x="20" y="16" width="${cx - 20}" height="${H - 32}" fill="rgba(95,207,143,.06)"/>`;
    s += `<rect x="${cx}" y="16" width="${W - 20 - cx}" height="${H - 32}" fill="rgba(255,107,107,.06)"/>`;
    s += `<line x1="20" x2="${W - 20}" y1="${cy}" y2="${cy}" stroke="${COL.axis}"/><line x1="${cx}" x2="${cx}" y1="16" y2="${H - 16}" stroke="${COL.axis}"/>`;
    s += `<text x="${W - 24}" y="${cy - 6}" fill="${COL.muted}" text-anchor="end">σ</text><text x="${cx + 6}" y="28" fill="${COL.muted}">jω</text>`;
    s += `<text x="30" y="34" fill="#5fcf8f">stable (decays)</text><text x="${W - 30}" y="34" fill="#ff6b6b" text-anchor="end">unstable (grows)</text>`;
    // mini response sketch next to each pole
    const mini = (x, y, f) => {
      let d = '';
      for (let k = 0; k <= 40; k++) {
        const t = k / 40;
        d += (k ? 'L' : 'M') + (x + 14 + t * 54).toFixed(1) + ',' + (y - 14 * f(t)).toFixed(1);
      }
      return `<path d="${d}" fill="none" stroke="${COL.ink}" stroke-width="1.4"/>`;
    };
    const pole = (x, y) =>
      `<path d="M${x - 5},${y - 5}L${x + 5},${y + 5}M${x - 5},${y + 5}L${x + 5},${y - 5}" stroke="${COL.accent}" stroke-width="2.2"/>`;
    const P = [
      [cx - 150, cy, t => Math.exp(-4 * t)], // real negative
      [cx - 100, cy - 70, t => Math.exp(-3 * t) * Math.cos(18 * t)], // complex, LHP
      [cx, cy - 90, t => Math.cos(14 * t) * 0.8], // on jω axis
      [cx + 120, cy, t => (Math.exp(2 * t) - 1) / 6.4], // real positive
      [cx + 110, cy - 80, t => (Math.exp(1.6 * t) * Math.cos(18 * t)) / 5]
    ];
    for (const [x, y, f] of P) s += pole(x, y) + mini(x, y, f);
    s += pole(cx - 100, cy + 70) + pole(cx, cy + 90) + pole(cx + 110, cy + 80);
    s += `<text x="30" y="${H - 24}" fill="${COL.muted}">complex poles come in conjugate pairs · |σ| = decay rate · height = ω_d</text>`;
    return s + '</svg>';
  },

  /* full-wave and half-wave rectified sine (for the series table) */
  rectified: () =>
    plot({
      x: [0, 2],
      y: [-0.2, 1.15],
      xt: [0.5, 1, 1.5, 2],
      yt: [1],
      xf: v => v + 'T',
      xlabel: 't',
      lines: [
        { f: t => Math.abs(Math.sin(2 * PI * t)), color: COL.accent, label: 'full-wave |sin|' },
        { f: t => Math.max(0, Math.sin(2 * PI * t)), color: COL.blue, dash: '5 4', label: 'half-wave' }
      ],
      hl: [
        [2 / PI, '2/π'],
        [1 / PI, '1/π']
      ]
    }),

  /* symmetry: even, odd and half-wave symmetric examples */
  symmetry: () =>
    plot({
      x: [-1, 1],
      y: [-1.3, 1.3],
      xt: [-1, -0.5, 0.5, 1],
      yt: [-1, 1],
      xf: v => v + 'T',
      xlabel: 't',
      lines: [
        {
          f: t => Math.cos(2 * PI * t) * 0.6 + 0.4 * Math.cos(6 * PI * t),
          color: COL.accent,
          label: 'even: f(−t)=f(t)'
        },
        {
          f: t => Math.sin(2 * PI * t) * 0.8 + 0.3 * Math.sin(4 * PI * t),
          color: COL.blue,
          label: 'odd: f(−t)=−f(t)'
        }
      ]
    }),

  /* two-port: image attenuation of an LC low-pass T section (L/2 – C – L/2), ω₀ = 1/√(LC) */
  'image-atten': () => {
    // symmetric T section: series jωL/2 each side, shunt C; cosh g = A = 1 − ω²LC/2
    const att = w => {
      const A = 1 - (w * w) / 2;
      return Math.abs(A) <= 1 ? 0 : 8.686 * Math.acosh(Math.abs(A));
    };
    return plot({
      x: [0, 4],
      y: [0, 40],
      xt: [1, 2, 3, 4],
      yt: [10, 20, 30, 40],
      xf: v => v + 'ω₀',
      yf: v => v + ' dB',
      xlabel: 'ω',
      ylabel: 'a (image attenuation)',
      lines: [{ f: att, color: COL.accent, label: 'LC low-pass T section, ω_c = 2ω₀' }],
      vl: [[2, 'cut-off ω_c']]
    });
  }
};

/* draw every placeholder */
document.querySelectorAll('[data-graph]').forEach(el => {
  const g = GRAPHS[el.dataset.graph];
  if (g) el.innerHTML = g();
});
