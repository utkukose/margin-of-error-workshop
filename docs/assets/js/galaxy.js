/* A simulated catalogue of galaxies, their pictures, and a simple image classifier with a real weakness:
   it is trained only on bright, face-on galaxies and then applied to the whole catalogue. */
(function (root) {
  'use strict';
  const S = root.HP.S;
  const N = 2000, SEED = 'ufuk-katalog-2026', THETA = 0.6;

  /* i: catalogue number; train: a face-on, bright example */
  function params(i, train) {
    const r = S.rng(SEED + (train ? ':t' : ':') + i);
    const spiral = r() < (train ? 0.5 : THETA);
    const pa = r() * Math.PI;
    let q;
    if (spiral) { const ci = train ? 0.8 + 0.2 * r() : 0.04 + 0.96 * r(); q = Math.sqrt(ci * ci + 0.02 * (1 - ci * ci)); }
    else q = 0.62 + 0.38 * r();
    return {
      i: i, spiral: spiral, pa: pa, q: q, phase: r() * 2 * Math.PI, hand: r() < 0.5 ? 1 : -1,
      pitch: 0.24 + 0.12 * r(), arm: 0.75 + 0.2 * r(), size: spiral ? 0.27 + 0.06 * r() : 0.20 + 0.07 * r(),
      noise: train ? 0.02 : 0.015 + 0.02 * r(), hue: r(), seed: Math.floor(r() * 1e9),
      zoom: train ? 1 : 0.86 + 0.14 * r(), bright: train ? 1 : 0.7 + 0.3 * r()
    };
  }
  /* Light at (x, y), both in [-1, 1]. */
  function light(g, x, y) {
    x /= g.zoom; y /= g.zoom;
    const c = Math.cos(g.pa), s = Math.sin(g.pa);
    const u = x * c + y * s, v = (-x * s + y * c) / g.q;
    const rad = Math.sqrt(u * u + v * v) + 1e-6;
    if (!g.spiral) return 1.15 * g.bright * Math.exp(-3.2 * Math.pow(rad / g.size, 0.62) + 1.1);
    const th = Math.atan2(v, u) * g.hand;
    const wave = Math.cos(2 * (th - Math.log(rad / 0.08) / Math.tan(g.pitch)) + g.phase);
    const gate = 1 / (1 + Math.exp(-(rad - 0.13) * 28));
    const disk = Math.exp(-rad / g.size) * (1 + g.arm * gate * wave);
    const b2 = x * x + y * y;
    let L = 0.95 * disk + 1.0 * Math.exp(-b2 / (2 * 0.055 * 0.055));
    if (g.q < 0.32) { const w = -x * s + y * c; L *= 1 - 0.55 * Math.exp(-(w * w) / (2 * 0.012 * 0.012)) * Math.exp(-Math.pow(u / 0.42, 2)); }
    return L * g.bright;
  }
  function image(g, n) {
    const r = S.rng(g.seed), I = new Float64Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) I[j * n + i] = Math.max(0, light(g, (i + 0.5) / n * 2 - 1, (j + 0.5) / n * 2 - 1) + g.noise * r.normal());
    return I;
  }
  /* One number per picture: how strongly the two-armed pattern winds. The picture is aligned with its own long axis and
     deprojected; a pattern that winds around the centre leaves a sine component on the rings, a straight streak does not. */
  function armFeature(I, n) {
    let s = 0, xx = 0, yy = 0, xy = 0;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = (i + 0.5) / n * 2 - 1, y = (j + 0.5) / n * 2 - 1, w = I[j * n + i] * Math.exp(-(x * x + y * y) / 0.5);
      s += w; xx += w * x * x; yy += w * y * y; xy += w * x * y;
    }
    xx /= s; yy /= s; xy /= s;
    const t = 0.5 * Math.atan2(2 * xy, xx - yy), d = Math.sqrt((xx - yy) * (xx - yy) / 4 + xy * xy), m = (xx + yy) / 2;
    const q = Math.max(0.2, Math.sqrt(Math.max(1e-4, (m - d) / (m + d)))), c = Math.cos(t), sn = Math.sin(t);
    const R = 7, im = new Float64Array(R), tot = new Float64Array(R);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = (i + 0.5) / n * 2 - 1, y = (j + 0.5) / n * 2 - 1;
      const u = x * c + y * sn, v = (-x * sn + y * c) / q, r = Math.sqrt(u * u + v * v);
      const k = Math.floor((r - 0.14) / 0.07);
      if (k < 0 || k >= R) continue;
      const w = I[j * n + i];
      im[k] += w * Math.sin(2 * Math.atan2(v, u)); tot[k] += w;
    }
    let f = 0;
    for (let k = 0; k < R; k++) if (tot[k] > 0) f += Math.pow(im[k] / tot[k], 2);
    return Math.sqrt(f / R);
  }
  const GRID = 40;
  function feature(g) { return armFeature(image(g, GRID), GRID); }

  /* Training: the threshold that classifies the face-on training pictures best. */
  function train(m) {
    const set = [];
    for (let i = 0; i < (m || 300); i++) { const g = params(i, true); set.push({ f: feature(g), y: g.spiral }); }
    set.sort(function (a, b) { return a.f - b.f; });
    let best = { acc: 0, cut: 0 };
    for (let k = 1; k < set.length; k++) {
      const cut = (set[k - 1].f + set[k].f) / 2;
      let ok = 0;
      for (let j = 0; j < set.length; j++) if ((set[j].f > cut) === set[j].y) ok++;
      if (ok / set.length > best.acc) best = { acc: ok / set.length, cut: cut };
    }
    best.n = set.length;
    return best;
  }

  /* Drawing: a colour picture on a canvas. */
  function draw(cv, i, px) {
    const g = typeof i === 'number' ? params(i) : i, n = px || cv.width;
    cv.width = n; cv.height = n;
    const cx = cv.getContext('2d'), im = cx.createImageData(n, n), r = S.rng(g.seed), d = im.data;
    const warm = [255, 220, 176], blue = [186, 206, 250], red = [250, 208, 176];
    const stars = [];
    for (let k = 0; k < 7; k++) stars.push([r() * n, r() * n, 0.4 + r() * 0.8]);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const a = (x + 0.5) / n * 2 - 1, b = (y + 0.5) / n * 2 - 1;
      const L = light(g, a, b), v = 1 - Math.exp(-1.9 * Math.max(0, L));
      const core = Math.exp(-(a * a + b * b) / 0.02);
      const col = g.spiral ? blue : red;
      const grain = (r() - 0.5) * 9;
      const o = 4 * (y * n + x);
      for (let k = 0; k < 3; k++) {
        const c = col[k] * (1 - core) + warm[k] * core;
        d[o + k] = Math.min(255, [9, 14, 34][k] + c * v + grain);
      }
      d[o + 3] = 255;
    }
    cx.putImageData(im, 0, 0);
    cx.fillStyle = 'rgba(255,255,255,.8)';
    stars.forEach(function (s) { cx.globalAlpha = 0.25 + 0.5 * s[2] / 1.2; cx.beginPath(); cx.arc(s[0], s[1], s[2] * n / 260, 0, 7); cx.fill(); });
    cx.globalAlpha = 1;
  }

  /* The whole catalogue, classified once and kept. Runs in small slices so that the screen stays responsive. */
  let cat = null, job = null;
  function catalogue(done) {
    if (cat) { done && done(cat); return cat; }
    if (job) { done && job.push(done); return null; }
    job = done ? [done] : [];
    const model = train(300), truth = new Uint8Array(N), ai = new Uint8Array(N), q = new Float32Array(N);
    let i = 0;
    const slice = function () {
      const t0 = Date.now();
      while (i < N && Date.now() - t0 < 14) { const g = params(i); truth[i] = g.spiral ? 1 : 0; q[i] = g.q; ai[i] = feature(g) > model.cut ? 1 : 0; i++; }
      if (i < N) { setTimeout(slice, 0); return; }
      cat = { N: N, truth: truth, ai: ai, q: q, model: model };
      const l = job; job = null;
      l.forEach(function (f) { f(cat); });
    };
    if (typeof setTimeout === 'undefined') { while (i < N) slice(); } else slice();
    return null;
  }
  root.HP.Galaxy = { N: N, THETA: THETA, params: params, feature: feature, image: image, train: train, draw: draw, catalogue: catalogue };
})(typeof window !== 'undefined' ? window : globalThis);
