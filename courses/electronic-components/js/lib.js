/* =========================================================
   Electronic Components · lib.js
   Shared helpers for every workbook page:
   - number formatting (fe: 4700 -> "4.7 k"), E24/E12 values
   - plot(svg, options): the small line-graph engine
   - ctlHTML / readCtl: sliders and segmented buttons for each exercise
   ========================================================= */
const $ = (s, e = document) => e.querySelector(s),
  $$ = (s, e = document) => [...e.querySelectorAll(s)];

/* graph colours: accent, blue, violet, white, muted */
const A = '#e8875b',
  B = '#6fa8ff',
  C3 = '#b9a4ff',
  W = '#ededee',
  M = '#8d8d95';

/* ---------- E-series resistor values ---------- */
const E24 = [
  1, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2, 2.2, 2.4, 2.7, 3, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2,
  9.1
];
const E12 = E24.filter((_, i) => i % 2 == 0);
const eVals = (lo, hi, s = E24) => {
  const o = [];
  for (let d = -1; d < 8; d++)
    for (const m of s) {
      const v = +(m * 10 ** d).toPrecision(3);
      if (v >= lo * 0.999 && v <= hi * 1.001) o.push(v);
    }
  return o;
};

/* ---------- small maths and formatting helpers ---------- */
const par = (a, b) => (!isFinite(a) ? b : !isFinite(b) ? a : (a * b) / (a + b));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function fe(x, u = '', p = 3) {
  if (x == null || isNaN(x)) return '—';
  if (!isFinite(x)) return '∞ ' + u;
  if (x === 0) return '0 ' + u;
  const a = Math.abs(x);
  for (const [m, s] of [
    [1e9, 'G'],
    [1e6, 'M'],
    [1e3, 'k'],
    [1, ''],
    [1e-3, 'm'],
    [1e-6, 'µ'],
    [1e-9, 'n'],
    [1e-12, 'p']
  ])
    if (a >= m * 0.9995) return +(x / m).toPrecision(p) + ' ' + s + u;
  return +(x / 1e-12).toPrecision(p) + ' p' + u;
}
const F = (n, d) => `<span class=fr><span>${n}</span><span>${d}</span></span>`;
const pc = x => (x >= 0 ? '+' : '') + (x * 100).toFixed(1) + ' %';

/* ---------- plotting ---------- */
function ticks(a, b, n) {
  let st = 10 ** Math.floor(Math.log10((b - a) / n));
  const e = (b - a) / n / st;
  if (e >= 7.5) st *= 10;
  else if (e >= 3.5) st *= 5;
  else if (e >= 1.5) st *= 2;
  const o = [];
  for (let t = Math.ceil(a / st - 1e-9) * st; t <= b + st * 1e-6; t += st) o.push(+t.toPrecision(10));
  return o;
}
const logT = (a, b) => {
  const o = [];
  for (let k = Math.ceil(Math.log10(a) - 1e-9); k <= Math.log10(b) + 1e-9; k++) o.push(10 ** k);
  return o;
};
const sn = t => {
  const a = Math.abs(t);
  if (a >= 1e3 || (a && a < 1e-2)) return fe(t, '', 3).replace(' ', '');
  return String(+t.toFixed(3));
};
let cid = 0;
function plot(svg, o) {
  const Wd = svg.clientWidth;
  if (!Wd) return;
  const H = o.h || 220,
    m = { l: 50, r: 14, t: o.leg ? 26 : 12, b: 36 };
  svg.setAttribute('viewBox', `0 0 ${Wd} ${H}`);
  svg.style.height = H + 'px';
  const [x0, x1] = o.x,
    [y0, y1] = o.y,
    tx = v => (o.lx ? Math.log10(v) : v),
    ty = v => (o.ly ? Math.log10(v) : v),
    a0 = tx(x0),
    a1 = tx(x1),
    b0 = ty(y0),
    b1 = ty(y1);
  const X = v => m.l + ((tx(v) - a0) / (a1 - a0)) * (Wd - m.l - m.r),
    Y = v => m.t + (1 - (ty(v) - b0) / (b1 - b0)) * (H - m.t - m.b);
  const id = 'c' + ++cid;
  let s = `<defs><clipPath id=${id}><rect x=${m.l} y=${m.t - 1} width=${Wd - m.l - m.r} height=${H - m.t - m.b + 2} /></clipPath></defs>`;
  (o.band || []).forEach(([k, p, q, c]) => {
    s +=
      k == 'y'
        ? `<rect x=${m.l} width=${Wd - m.l - m.r} y=${Y(q)} height=${Y(p) - Y(q)} fill=${c} opacity=.12 />`
        : `<rect y=${m.t} height=${H - m.t - m.b} x=${X(p)} width=${X(q) - X(p)} fill=${c} opacity=.12 />`;
  });
  const xt = o.lx ? logT(x0, x1) : ticks(x0, x1, Math.max(3, Math.floor(Wd / 80))),
    yt = o.ly ? logT(y0, y1) : ticks(y0, y1, o.yn || 5);
  xt.forEach(
    t =>
      (s += `<line class=g x1=${X(t)} x2=${X(t)} y1=${m.t} y2=${H - m.b} /><text x=${X(t)} y=${H - m.b + 15} text-anchor=middle>${(o.fx || sn)(t)}</text>`)
  );
  yt.forEach(
    t =>
      (s += `<line class=g y1=${Y(t)} y2=${Y(t)} x1=${m.l} x2=${Wd - m.r} /><text x=${m.l - 6} y=${Y(t) + 4} text-anchor=end>${(o.fy || sn)(t)}</text>`)
  );
  s += `<line class=ax x1=${m.l} x2=${m.l} y1=${m.t} y2=${H - m.b} /><line class=ax x1=${m.l} x2=${Wd - m.r} y1=${H - m.b} y2=${H - m.b} />`;
  (o.hl || []).forEach(([y, l, c]) => {
    if (y < y0 || y > y1) return;
    s += `<line x1=${m.l} x2=${Wd - m.r} y1=${Y(y)} y2=${Y(y)} stroke=${c || M} stroke-dasharray="4 4" /><text x=${Wd - m.r - 4} y=${Y(y) - 5} text-anchor=end fill=${c || M}>${l || ''}</text>`;
  });
  (o.vl || []).forEach(([x, l, c]) => {
    if (x < x0 || x > x1) return;
    s += `<line y1=${m.t} y2=${H - m.b} x1=${X(x)} x2=${X(x)} stroke=${c || M} stroke-dasharray="4 4" /><text x=${X(x) + 4} y=${m.t + 12} fill=${c || M}>${l || ''}</text>`;
  });
  let g = '';
  (o.s || []).forEach(se => {
    let pts = se.p;
    if (se.f) {
      pts = [];
      const N = 300;
      for (let i = 0; i <= N; i++) {
        const u = a0 + ((a1 - a0) * i) / N,
          x = o.lx ? 10 ** u : u;
        pts.push([x, se.f(x)]);
      }
    }
    let d = '',
      pen = 0;
    pts.forEach(([x, y]) => {
      if (!isFinite(y) || (o.ly && y <= 0)) {
        pen = 0;
        return;
      }
      const yy = o.ly ? y : clamp(y, y0 - (y1 - y0), y1 + (y1 - y0));
      d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(yy).toFixed(1);
      pen = 1;
    });
    g += `<path d="${d}" fill=none stroke=${se.c || A} stroke-width=${se.w ?? 2} ${se.d ? 'stroke-dasharray="5 4"' : ''} stroke-linejoin=round />`;
  });
  s += `<g clip-path=url(#${id})>${g}</g>`;
  (o.dt || []).forEach(([x, y, c, l]) => {
    if (!isFinite(y) || x < x0 || x > x1) return;
    const yy = clamp(y, y0, y1);
    s += `<circle cx=${X(x)} cy=${Y(yy)} r=5 fill=${c || A} stroke=#050506 stroke-width=2 />${l ? `<text class=lb x=${X(x) + 8} y=${Y(yy) - 8}>${l}</text>` : ''}`;
  });
  if (o.leg) {
    let lx = m.l;
    o.s.forEach(se => {
      if (!se.n) return;
      s += `<line x1=${lx} x2=${lx + 16} y1=10 y2=10 stroke=${se.c || A} stroke-width=2 ${se.d ? 'stroke-dasharray="4 3"' : ''} /><text class=lb x=${lx + 21} y=14>${se.n}</text>`;
      lx += se.n.length * 7 + 40;
    });
  }
  if (o.xl) s += `<text x=${Wd - m.r} y=${H - 3} text-anchor=end>${o.xl}</text>`;
  if (o.yl) s += `<text x=${m.l + 6} y=${m.t + 12} class=lb>${o.yl}</text>`;
  svg.innerHTML = s;
}

/* ---------- controls ---------- */
function ctlHTML(c) {
  return c
    .map(q => {
      if (q.o)
        return `<div><label>${q.l}</label><div class=seg data-k=${q.k}>${q.o.map(([v, t]) => `<button type=button data-v="${v}" class="${v == q.v ? 'on' : ''}">${t}</button>`).join('')}</div></div>`;
      if (q.chk)
        return `<div><label class=chk><input type=checkbox data-k=${q.k} ${q.v ? 'checked' : ''}> ${q.l}</label></div>`;
      let mn = q.min,
        mx = q.max,
        st = q.st || 'any',
        val = q.v;
      if (q.e) {
        q.arr = eVals(q.e[0], q.e[1]);
        mn = 0;
        mx = q.arr.length - 1;
        st = 1;
        val = q.arr.reduce(
          (bi, x, i) => (Math.abs(Math.log(x / q.v)) < Math.abs(Math.log(q.arr[bi] / q.v)) ? i : bi),
          0
        );
      } else if (q.lg) {
        mn = 0;
        mx = 1000;
        st = 1;
        val = Math.round((Math.log(q.v / q.min) / Math.log(q.max / q.min)) * 1000);
      }
      return `<div><div class=row><label for=${q.id}>${q.l}</label><span class=v id=${q.id}v></span></div><input type=range id=${q.id} data-k=${q.k} min=${mn} max=${mx} step=${st} value=${val}></div>`;
    })
    .join('');
}
function readCtl(card, c) {
  const v = {};
  c.forEach(q => {
    if (q.o) {
      v[q.k] = $(`.seg[data-k=${q.k}] .on`, card).dataset.v;
      if (!isNaN(+v[q.k])) v[q.k] = +v[q.k];
      return;
    }
    const el = $(`[data-k=${q.k}]`, card);
    if (q.chk) {
      v[q.k] = el.checked;
      return;
    }
    let x = +el.value;
    if (q.e) x = q.arr[x];
    else if (q.lg) x = q.min * (q.max / q.min) ** (x / 1000);
    v[q.k] = x;
    $('#' + q.id + 'v', card).textContent = q.f ? q.f(x) : fe(x * (q.m || 1), q.u || '');
  });
  return v;
}

/* every topic file adds its exercises to this list */
const EXERCISES = [];

/* every methods/<topic>.js file adds its "how to solve it" guides here:
   METHODS.topics[cat] = general approach, METHODS.exercises[id] = one exercise */
const METHODS = { topics: {}, exercises: {} };
function addMethods(cat, data) {
  const { topic, ...exercises } = data;
  if (topic) METHODS.topics[cat] = topic;
  Object.assign(METHODS.exercises, exercises);
}
