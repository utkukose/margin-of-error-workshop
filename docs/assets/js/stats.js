/* Statistics used by the workshop. Every p-value and interval on the screens is computed here, in the browser. */
(function (root) {
  'use strict';
  const S = {};

  /* ---------- seeded random numbers ---------- */
  S.hash = function (str) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    str = String(str);
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    return h1 >>> 0;
  };
  S.rng = function (seed) {
    let a = (typeof seed === 'number' ? seed : S.hash(seed)) | 0;
    const r = function () {
      a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    r.normal = function () { return Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); };
    r.int = function (n) { return Math.floor(r() * n); };
    r.pick = function (arr) { return arr[Math.floor(r() * arr.length)]; };
    r.shuffle = function (arr) {
      const b = arr.slice();
      for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = b[i]; b[i] = b[j]; b[j] = t; }
      return b;
    };
    return r;
  };

  /* ---------- summaries ---------- */
  S.sum = function (v) { let s = 0; for (let i = 0; i < v.length; i++) s += v[i]; return s; };
  S.mean = function (v) { return v.length ? S.sum(v) / v.length : NaN; };
  S.variance = function (v) {
    if (v.length < 2) return NaN;
    const m = S.mean(v);
    let s = 0;
    for (let i = 0; i < v.length; i++) s += (v[i] - m) * (v[i] - m);
    return s / (v.length - 1);
  };
  S.sd = function (v) { return Math.sqrt(S.variance(v)); };
  S.quantile = function (v, p) {
    if (!v.length) return NaN;
    const s = v.slice().sort(function (a, b) { return a - b; });
    const h = (s.length - 1) * p, l = Math.floor(h);
    return s[l] + (h - l) * ((s[l + 1] === undefined ? s[l] : s[l + 1]) - s[l]);
  };
  S.median = function (v) { return S.quantile(v, 0.5); };

  /* ---------- special functions ---------- */
  function lgamma(x) {
    const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.001208650973866179, -0.000005395239384953];
    let y = x, t = x + 5.5, s = 1.000000000190015;
    t -= (x + 0.5) * Math.log(t);
    for (let j = 0; j < 6; j++) s += c[j] / ++y;
    return -t + Math.log(2.5066282746310005 * s / x);
  }
  S.lgamma = lgamma;
  function betacf(x, a, b) {
    const e = 1e-300;
    let c = 1, d = 1 - (a + b) * x / (a + 1);
    if (Math.abs(d) < e) d = e;
    d = 1 / d;
    let h = d;
    for (let m = 1; m < 400; m++) {
      const n = 2 * m;
      let q = m * (b - m) * x / ((a - 1 + n) * (a + n));
      d = 1 + q * d; if (Math.abs(d) < e) d = e;
      c = 1 + q / c; if (Math.abs(c) < e) c = e;
      d = 1 / d; h *= d * c;
      q = -(a + m) * (a + b + m) * x / ((a + n) * (a + 1 + n));
      d = 1 + q * d; if (Math.abs(d) < e) d = e;
      c = 1 + q / c; if (Math.abs(c) < e) c = e;
      d = 1 / d;
      const z = d * c;
      h *= z;
      if (Math.abs(z - 1) < 1e-13) break;
    }
    return h;
  }
  S.betainc = function (x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const f = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x > (a + 1) / (a + b + 2) ? 1 - f * betacf(1 - x, b, a) / b : f * betacf(x, a, b) / a;
  };
  /* Upper regularised incomplete gamma function Q(a, x). */
  S.gammaq = function (a, x) {
    if (x <= 0) return 1;
    if (x < a + 1) {
      let ap = a, sum = 1 / a, del = sum;
      for (let n = 0; n < 1000; n++) { ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-15) break; }
      return 1 - sum * Math.exp(-x + a * Math.log(x) - lgamma(a));
    }
    let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
    for (let i = 1; i < 1000; i++) {
      const an = -i * (i - a);
      b += 2;
      d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300;
      c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300;
      d = 1 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1) < 1e-15) break;
    }
    return Math.exp(-x + a * Math.log(x) - lgamma(a)) * h;
  };
  S.tTwoSided = function (t, df) { return S.betainc(df / (df + t * t), df / 2, 0.5); };
  S.tQuantile = function (p, df) {
    /* p is the two-sided confidence level, for example 0.95 */
    let lo = 0, hi = 1000;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (1 - S.tTwoSided(m, df) < p) lo = m; else hi = m; }
    return (lo + hi) / 2;
  };

  /* ---------- tests and intervals ---------- */
  S.welch = function (a, b) {
    if (a.length < 5 || b.length < 5) return { p: 1, t: 0, df: 1, diff: NaN };
    const u = S.variance(a) / a.length, w = S.variance(b) / b.length;
    const diff = S.mean(a) - S.mean(b), t = diff / Math.sqrt(u + w);
    const df = (u + w) * (u + w) / (u * u / (a.length - 1) + w * w / (b.length - 1));
    return { p: S.tTwoSided(t, df), t: t, df: df, diff: diff };
  };
  /* Mean of paired differences with a t interval. */
  S.meanCI = function (d, level) {
    const n = d.length, m = S.mean(d);
    if (n < 2) return { n: n, mean: m, lo: NaN, hi: NaN, p: NaN };
    const se = S.sd(d) / Math.sqrt(n), q = S.tQuantile(level || 0.95, n - 1);
    return { n: n, mean: m, se: se, lo: m - q * se, hi: m + q * se, p: se > 0 ? S.tTwoSided(m / se, n - 1) : (m === 0 ? 1 : 0) };
  };
  /* Sign-flip randomisation test of a zero mean difference (seeded, two-sided). */
  S.signFlip = function (d, B, seed) {
    const obs = Math.abs(S.sum(d)), r = S.rng(seed || 'flip');
    let k = 1;
    B = B || 9999;
    for (let i = 0; i < B; i++) {
      let s = 0;
      for (let j = 0; j < d.length; j++) s += r() < 0.5 ? d[j] : -d[j];
      if (Math.abs(s) >= obs - 1e-12) k++;
    }
    return k / (B + 1);
  };
  S.chi2gof = function (obs, exp) {
    let x = 0;
    for (let i = 0; i < obs.length; i++) x += (obs[i] - exp[i]) * (obs[i] - exp[i]) / exp[i];
    return { x2: x, df: obs.length - 1, p: S.gammaq((obs.length - 1) / 2, x / 2) };
  };
  /* Monte Carlo p-value of the same statistic, for rooms too small for the chi-square approximation. */
  S.gofMC = function (obs, B, seed) {
    const n = S.sum(obs), k = obs.length, e = n / k, r = S.rng(seed || 'gof');
    const stat = function (o) { let x = 0; for (let i = 0; i < k; i++) x += (o[i] - e) * (o[i] - e) / e; return x; };
    const x0 = stat(obs);
    let c = 1;
    B = B || 9999;
    const o = new Array(k);
    for (let b = 0; b < B; b++) {
      o.fill(0);
      for (let i = 0; i < n; i++) o[r.int(k)]++;
      if (stat(o) >= x0 - 1e-9) c++;
    }
    return c / (B + 1);
  };
  S.wilson = function (k, n) {
    if (!n) return { p: NaN, lo: NaN, hi: NaN };
    const z = 1.959963984540054, p = k / n, d = 1 + z * z / n;
    const c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
    return { p: p, lo: Math.max(0, c - h), hi: Math.min(1, c + h) };
  };
  S.binomUpper = function (k, n, p) { return k <= 0 ? 1 : S.betainc(p, k, n - k + 1); };
  /* Percentile bootstrap interval of a statistic (seeded). */
  S.bootstrap = function (v, stat, B, seed) {
    const r = S.rng(seed || 'boot'), n = v.length, out = [];
    B = B || 2000;
    for (let b = 0; b < B; b++) { const s = new Array(n); for (let i = 0; i < n; i++) s[i] = v[r.int(n)]; out.push(stat(s)); }
    return { lo: S.quantile(out, 0.025), hi: S.quantile(out, 0.975) };
  };
  /* Proportion estimated from labels only, predictions only, and with prediction-powered inference. */
  S.ppi = function (y, f, F) {
    const z = 1.959963984540054, n = y.length, N = F.length;
    const mk = function (est, se) { return { est: est, se: se, lo: est - z * se, hi: est + z * se }; };
    const d = y.map(function (v, i) { return v - f[i]; });
    const se1 = Math.sqrt(S.variance(y) / n), se2 = Math.sqrt(S.variance(F) / N);
    const se3 = Math.sqrt(S.variance(F) / N + S.variance(d) / n);
    return { labels: mk(S.mean(y), se1), ai: mk(S.mean(F), se2), ppi: mk(S.mean(F) + S.mean(d), se3), rect: S.mean(d), n: n, N: N };
  };

  root.HP = root.HP || {};
  root.HP.S = S;
})(typeof window !== 'undefined' ? window : globalThis);
