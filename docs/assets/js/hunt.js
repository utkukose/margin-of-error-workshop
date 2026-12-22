/* The significance hunt. Every phone gets its own recording of pure noise: 60 paired-time observations,
   half with the antenna on the star and half with the antenna off it, in three bands. 120 analyses are possible. */
(function (root) {
  'use strict';
  const S = root.HP.S;
  /* choices: band (3 bands and their mean), outlier rule, subset of the night, number of observations */
  const SIZE = [4, 3, 5, 2];

  function make(seed) {
    const r = S.rng(seed), D = [];
    for (let i = 0; i < 60; i++) {
      const b = r.normal();
      const y = [0, 0, 0].map(function () { return 50 + 10 * Math.SQRT1_2 * (b + r.normal()); });
      y.push((y[0] + y[1] + y[2]) / 3);
      D.push({ g: i % 2, y: y, w: r() < 0.5 ? 0 : 1, m: r() < 0.5 ? 0 : 1 });
    }
    return D;
  }
  function select(D, o) {
    const d = D.filter(function (x, i) {
      return (o[3] || i < 40) && (o[2] === 0 || (o[2] === 1 && x.w === 0) || (o[2] === 2 && x.w === 1) ||
        (o[2] === 3 && x.m === 0) || (o[2] === 4 && x.m === 1));
    }).map(function (x) { return { g: x.g, v: x.y[o[0]], out: false }; });
    const v = d.map(function (x) { return x.v; });
    let lo = -Infinity, hi = Infinity;
    if (o[1] === 1) { const m = S.mean(v), q = 2 * S.sd(v); lo = m - q; hi = m + q; }
    if (o[1] === 2) { const a = S.quantile(v, 0.25), c = S.quantile(v, 0.75); lo = a - 1.5 * (c - a); hi = c + 1.5 * (c - a); }
    d.forEach(function (x) { x.out = x.v < lo || x.v > hi; });
    return d;
  }
  function analyse(D, o) {
    const d = select(D, o), k = d.filter(function (x) { return !x.out; });
    const a = k.filter(function (x) { return x.g === 0; }).map(function (x) { return x.v; });
    const b = k.filter(function (x) { return x.g === 1; }).map(function (x) { return x.v; });
    const t = S.welch(a, b);
    return { p: t.p, t: t.t, diff: t.diff, na: a.length, nb: b.length, pts: d, ma: S.mean(a), mb: S.mean(b) };
  }
  const ALL = [];
  for (let a = 0; a < SIZE[0]; a++) for (let b = 0; b < SIZE[1]; b++) for (let c = 0; c < SIZE[2]; c++) for (let d = 0; d < SIZE[3]; d++) ALL.push([a, b, c, d]);
  function index(o) { return o[0] * 30 + o[1] * 10 + o[2] * 2 + o[3]; }
  function scan(D) { return ALL.map(function (o) { return analyse(D, o).p; }); }

  /* The analysis that would be written down before looking at the data: mean of the bands, no exclusion, whole night, all observations. */
  root.HP.Hunt = { SIZE: SIZE, ALL: ALL, PLAN: [3, 0, 0, 1], START: [3, 0, 0, 0], make: make, analyse: analyse, index: index, scan: scan };
})(typeof window !== 'undefined' ? window : globalThis);
