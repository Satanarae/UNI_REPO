/* =========================================================
   Math for Electronics · plots.js
   Draws the small SVG graphs. In the HTML a graph is a placeholder:
     <div class="plot" data-plot="cubic5"></div>
   and its settings live in the PLOTS table below.
   ========================================================= */
(function () {
  /* ---------- generic SVG plotter ---------- */
  function plot(o) {
    const W = o.w || 520,
      H = o.h || 300,
      pad = { l: 36, r: 16, t: 14, b: 28 };
    const X = x => pad.l + ((x - o.x[0]) / (o.x[1] - o.x[0])) * (W - pad.l - pad.r);
    const Y = y => H - pad.b - ((y - o.y[0]) / (o.y[1] - o.y[0])) * (H - pad.t - pad.b);
    let s =
      '<svg viewBox="0 0 ' +
      W +
      ' ' +
      H +
      '" xmlns="http://www.w3.org/2000/svg" font-family="JetBrains Mono,monospace" font-size="10">';
    s +=
      '<defs><clipPath id="c' +
      o.id +
      '"><rect x="' +
      pad.l +
      '" y="' +
      pad.t +
      '" width="' +
      (W - pad.l - pad.r) +
      '" height="' +
      (H - pad.t - pad.b) +
      '"/></clipPath></defs>';
    (o.xt || []).forEach(t => {
      s +=
        '<line x1="' +
        X(t) +
        '" x2="' +
        X(t) +
        '" y1="' +
        pad.t +
        '" y2="' +
        (H - pad.b) +
        '" stroke="#161616"/>';
      s +=
        '<text x="' +
        X(t) +
        '" y="' +
        Math.min(H - 6, Y(Math.max(o.y[0], Math.min(0, o.y[1]))) + 14) +
        '" fill="#666" text-anchor="middle">' +
        (o.xl ? o.xl(t) : t) +
        '</text>';
    });
    (o.yt || []).forEach(t => {
      s +=
        '<line x1="' +
        pad.l +
        '" x2="' +
        (W - pad.r) +
        '" y1="' +
        Y(t) +
        '" y2="' +
        Y(t) +
        '" stroke="#161616"/>';
      s +=
        '<text x="' +
        (X(o.x[0] < 0 ? 0 : o.x[0]) - 6) +
        '" y="' +
        (Y(t) + 3.5) +
        '" fill="#666" text-anchor="end">' +
        (o.yl ? o.yl(t) : t) +
        '</text>';
    });
    const ax0 = Math.max(o.x[0], Math.min(0, o.x[1])),
      ay0 = Math.max(o.y[0], Math.min(0, o.y[1]));
    s +=
      '<line x1="' +
      pad.l +
      '" x2="' +
      (W - pad.r) +
      '" y1="' +
      Y(ay0) +
      '" y2="' +
      Y(ay0) +
      '" stroke="#555"/>';
    s +=
      '<line x1="' +
      X(ax0) +
      '" x2="' +
      X(ax0) +
      '" y1="' +
      pad.t +
      '" y2="' +
      (H - pad.b) +
      '" stroke="#555"/>';
    s += '<g clip-path="url(#c' + o.id + ')">';
    (o.fill || []).forEach(pts => {
      s +=
        '<polygon points="' +
        pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ') +
        '" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-opacity=".5"/>';
    });
    (o.hl || []).forEach(h => {
      s +=
        '<line x1="' +
        pad.l +
        '" x2="' +
        (W - pad.r) +
        '" y1="' +
        Y(h) +
        '" y2="' +
        Y(h) +
        '" stroke="#888" stroke-dasharray="4 4"/>';
    });
    (o.fns || []).forEach(fn => {
      let d = '';
      const a = fn.a ?? o.x[0],
        b = fn.b ?? o.x[1];
      for (let k = 0; k <= 300; k++) {
        const x = a + ((b - a) * k) / 300;
        d += (k ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(fn.f(x)).toFixed(1);
      }
      s += '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="2"/>';
    });
    (o.segs || []).forEach(g => {
      s +=
        '<line x1="' +
        X(g[0]) +
        '" y1="' +
        Y(g[1]) +
        '" x2="' +
        X(g[2]) +
        '" y2="' +
        Y(g[3]) +
        '" stroke="#fff" stroke-width="2"/>';
    });
    s += '</g>';
    (o.dots || []).forEach(d => {
      s +=
        '<circle cx="' +
        X(d[0]) +
        '" cy="' +
        Y(d[1]) +
        '" r="3.6" fill="' +
        (d[2] ? '#000' : '#fff') +
        '" stroke="#fff" stroke-width="1.6"/>';
      if (d[3])
        s +=
          '<text x="' +
          (X(d[0]) + (d[4] || 8)) +
          '" y="' +
          (Y(d[1]) - 8) +
          '" fill="#bbb" text-anchor="' +
          ((d[4] || 8) < 0 ? 'end' : 'start') +
          '">' +
          d[3] +
          '</text>';
    });
    if (o.lab)
      o.lab.forEach(l => {
        s += '<text x="' + X(l[0]) + '" y="' + Y(l[1]) + '" fill="#999" font-size="11">' + l[2] + '</text>';
      });
    return s + '</svg>';
  }
  const PLOTS = {
    graph3: {
      x: [-4.4, 4.4],
      y: [-3.6, 5.4],
      xt: [-4, -3, -2, -1, 1, 2, 3, 4],
      yt: [-3, -2, -1, 1, 2, 3, 4, 5],
      fns: [{ f: x => -(x ** 3) / 4 + 1.5 * x + 1 }],
      lab: [
        [3.6, 0.35, 'x'],
        [0.15, 5.0, 'f(x)']
      ]
    },
    cubic5: {
      x: [-3.2, 5.2],
      y: [-28, 16],
      xt: [-2, -1, 1, 2, 3, 4, 5],
      yt: [-20, -10, 10],
      fns: [{ f: x => x ** 3 - 3 * x * x - 9 * x + 5 }],
      dots: [
        [-1, 10, 0, 'max (−1, 10)'],
        [3, -22, 0, 'min (3, −22)'],
        [0, 5, 0, '5']
      ]
    },
    xex: {
      x: [-0.2, 6],
      y: [-0.05, 0.45],
      xt: [1, 2, 3, 4, 5, 6],
      yt: [0.1, 0.2, 0.3, 0.4],
      fns: [{ f: x => x * Math.exp(-x), a: 0 }],
      fill: [
        [[0, 0], ...Array.from({ length: 41 }, (_, k) => [k / 40, (k / 40) * Math.exp(-k / 40)]), [1, 0]]
      ],
      dots: [[1, Math.exp(-1), 0, 'max (1, 1/e)']],
      lab: [[0.25, 0.04, '∫₀¹']]
    },
    regionD: {
      w: 300,
      h: 280,
      x: [-0.2, 1.3],
      y: [-0.2, 1.3],
      xt: [1],
      yt: [1],
      fill: [
        [
          [0, 0],
          [1, 0],
          [1, 1]
        ]
      ],
      segs: [[-0.2, -0.2, 1.3, 1.3]],
      lab: [
        [0.6, 0.25, 'D'],
        [1.02, 1.18, 'y = x']
      ]
    },
    tri: {
      x: [-0.5, 4.5],
      y: [-0.05, 0.6],
      xt: [1, 2, 3, 4],
      yt: [0.25, 0.5],
      fns: [{ f: x => (x < 0 || x > 4 ? 0 : x <= 2 ? x / 4 : (4 - x) / 4) }],
      fill: [
        [
          [0, 0],
          [1, 0],
          [1, 0.25]
        ],
        [
          [3, 0],
          [4, 0],
          [3, 0.25]
        ]
      ],
      lab: [
        [0.3, 0.08, '1/8'],
        [3.35, 0.08, '1/8'],
        [1.75, 0.2, '3/4']
      ]
    },
    lin10: {
      x: [-0.4, 3.6],
      y: [-0.08, 0.8],
      xt: [1, 2, 3],
      yt: [0.2, 0.4, 0.6],
      fns: [{ f: x => (x < 0 || x > 3 ? 0 : (2 * x) / 9) }],
      fill: [
        [
          [2, 0],
          [2, 4 / 9],
          [3, 2 / 3],
          [3, 0]
        ]
      ],
      dots: [[2, 2 / 9, 0, 'E[X] = 2']],
      lab: [[2.25, 0.08, '5/9']]
    },
    norm17: {
      x: [465, 535],
      y: [-0.003, 0.046],
      xt: [470, 480, 490, 500, 510, 520, 530],
      yt: [],
      fns: [{ f: x => Math.exp(-((x - 500) ** 2) / 200) / (10 * Math.sqrt(2 * Math.PI)) }],
      fill: [
        [
          [490, 0],
          ...Array.from({ length: 41 }, (_, k) => {
            const x = 490 + k / 2;
            return [x, Math.exp(-((x - 500) ** 2) / 200) / (10 * Math.sqrt(2 * Math.PI))];
          }),
          [510, 0]
        ]
      ],
      lab: [[496, 0.012, '68%']]
    },
    exp18: {
      x: [-300, 8000],
      y: [-0.00004, 0.00055],
      xt: [1000, 2000, 3000, 4000, 5000, 6000, 7000],
      xl: t => t / 1000 + 'k',
      yt: [],
      fns: [{ f: x => (x < 0 ? 0 : Math.exp(-x / 2000) / 2000), a: 0 }],
      fill: [
        [
          [0, 0],
          ...Array.from({ length: 41 }, (_, k) => {
            const x = k * 25;
            return [x, Math.exp(-x / 2000) / 2000];
          }),
          [1000, 0]
        ]
      ],
      lab: [[150, 0.00008, '0.39']]
    },
    tri6: {
      w: 300,
      h: 280,
      x: [-0.2, 1.3],
      y: [-0.2, 1.3],
      xt: [0.5, 1],
      yt: [0.5, 1],
      fill: [
        [
          [0, 0],
          [1, 0],
          [1, 1]
        ],
        [
          [0, 0],
          [1, 0],
          [0.5, 0.5]
        ]
      ],
      segs: [[0, 1, 1, 0]],
      lab: [
        [0.42, 0.12, 'x+y &lt; 1'],
        [0.62, 0.85, 'y = x']
      ]
    },
    cdf14: {
      x: [-1, 4],
      y: [-0.08, 1.15],
      xt: [0, 1, 2, 3],
      yt: [0.2, 0.5, 0.9, 1],
      segs: [
        [-1, 0, 0, 0],
        [0, 0.2, 1, 0.2],
        [1, 0.5, 2, 0.5],
        [2, 0.9, 3, 0.9],
        [3, 1, 4, 1]
      ],
      dots: [
        [0, 0, 1],
        [0, 0.2],
        [1, 0.2, 1],
        [1, 0.5],
        [2, 0.5, 1],
        [2, 0.9],
        [3, 0.9, 1],
        [3, 1]
      ]
    },
    cdf15: {
      x: [-1, 4.2],
      y: [-0.08, 1.15],
      xt: [1, 2, 3, 4],
      yt: [0.25, 0.5, 1],
      segs: [
        [-1, 0, 0, 0],
        [0, 0, 2, 0.5],
        [2, 0.5, 3, 0.5],
        [3, 1, 4.2, 1]
      ],
      dots: [
        [3, 0.5, 1],
        [3, 1, 0, 'jump ½', -10]
      ]
    },
    cdf16: {
      x: [-1, 5.2],
      y: [-0.08, 1.15],
      xt: [1, 2, 3, 4, 5],
      yt: [0.25, 0.5, 0.75, 1],
      segs: [
        [-1, 0, 0, 0],
        [0, 0, 4, 1],
        [4, 1, 5.2, 1]
      ],
      hl: [0.75],
      dots: [[3, 0.75, 0, 'a = 3']]
    },
    cdf17: {
      x: [-1, 5.2],
      y: [-0.08, 1.15],
      xt: [1, 2, 3, 4, 5],
      yt: [0.25, 0.5, 0.75, 1],
      segs: [
        [-1, 0, 0, 0],
        [0, 0, 2, 0.5],
        [2, 0.75, 4, 0.75],
        [4, 1, 5.2, 1]
      ],
      dots: [
        [2, 0.5, 1],
        [2, 0.75, 0, 'jump ¼', -10],
        [4, 0.75, 1],
        [4, 1, 0, 'jump ¼', -10]
      ]
    }
  };

  /* ---------- draw every placeholder on the page ---------- */
  document.querySelectorAll('[data-plot]').forEach((el, k) => {
    const o = PLOTS[el.dataset.plot];
    if (o) {
      o.id = k;
      el.innerHTML = plot(o);
    }
  });

  /* ---------- Venn diagram for L1·14 ---------- */
  document.querySelectorAll('[data-plot="venn"]').forEach(el => {
    el.innerHTML =
      '<svg viewBox="0 0 420 330" xmlns="http://www.w3.org/2000/svg" font-family="JetBrains Mono,monospace">' +
      '<rect x="1" y="1" width="418" height="328" fill="none" stroke="#333"/>' +
      '<circle cx="160" cy="130" r="95" fill="#fff" fill-opacity=".05" stroke="#fff" stroke-width="1.5"/>' +
      '<circle cx="260" cy="130" r="95" fill="#fff" fill-opacity=".05" stroke="#fff" stroke-width="1.5"/>' +
      '<circle cx="210" cy="215" r="95" fill="#fff" fill-opacity=".05" stroke="#fff" stroke-width="1.5"/>' +
      '<g fill="#fff" font-size="15" text-anchor="middle">' +
      '<text x="120" y="110">0</text><text x="300" y="110">0.1</text><text x="210" y="285">0</text>' +
      '<text x="210" y="95">0.2</text><text x="160" y="200">0.1</text><text x="262" y="200">0.3</text><text x="210" y="165">0.1</text></g>' +
      '<g fill="#888" font-size="12"><text x="70" y="45">A</text><text x="345" y="45">B</text><text x="300" y="315">C</text><text x="22" y="312">outside 0.2</text></g></svg>';
  });
})();
