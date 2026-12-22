/* A letter-level Markov model. Training is counting: maximum likelihood with Witten-Bell smoothing. */
(function (root) {
  'use strict';
  const S = root.HP.S;
  const ALPHA = { tr: 'abcçdefgğhıijklmnoöprsştuüvyz ', en: 'abcdefghijklmnopqrstuvwxyz ' };

  function Model(text, lang, K) {
    this.alpha = ALPHA[lang];
    this.K = K;
    this.size = this.alpha.length;
    this.n = text.length;
    this.tab = [];
    const idx = {};
    for (let i = 0; i < this.alpha.length; i++) idx[this.alpha[i]] = i;
    this.idx = idx;
    const t0 = (root.performance || Date).now();
    for (let k = 0; k <= K; k++) {
      const m = new Map();
      for (let i = k; i < text.length; i++) {
        const h = k ? text.slice(i - k, i) : '';
        let row = m.get(h);
        if (!row) { row = { n: 0, c: {} }; m.set(h, row); }
        const ch = text[i];
        row.c[ch] = (row.c[ch] || 0) + 1;
        row.n++;
      }
      this.tab.push(m);
    }
    this.ms = (root.performance || Date).now() - t0;
  }
  /* Next-letter distribution after the history h, using at most k letters of it. */
  Model.prototype.dist = function (h, k) {
    k = Math.min(k == null ? this.K : k, this.K, h.length);
    let p = new Array(this.size).fill(1 / this.size);
    for (let j = 0; j <= k; j++) {
      const row = this.tab[j].get(j ? h.slice(h.length - j) : '');
      if (!row) break;
      const types = Object.keys(row.c).length, z = row.n + types;
      const q = p.map(function (v) { return types * v / z; });
      for (const ch in row.c) q[this.idx[ch]] += row.c[ch] / z;
      p = q;
    }
    return p;
  };
  Model.prototype.prob = function (h, ch, k) { return this.dist(h, k)[this.idx[ch]]; };
  Model.prototype.top = function (h, k, m) {
    const a = this.alpha;
    return this.dist(h, k).map(function (p, i) { return { ch: a[i], p: p }; }).sort(function (x, y) { return y.p - x.p; }).slice(0, m || 5);
  };
  /* Generated text: draws one letter at a time; the temperature reshapes the distribution. */
  Model.prototype.generate = function (k, len, seed, temp) {
    const r = S.rng(seed), a = this.alpha;
    let out = ' ';
    while (out.length < len + 1) {
      let p = this.dist(out, k);
      if (temp && temp !== 1) p = p.map(function (v) { return Math.pow(v, 1 / temp); });
      let u = r() * S.sum(p), i = 0;
      while (i < p.length - 1 && (u -= p[i]) > 0) i++;
      if (a[i] === ' ' && out[out.length - 1] === ' ') continue;
      out += a[i];
    }
    return out.slice(1);
  };
  /* Average surprise in bits per letter on a held-out text. */
  Model.prototype.bits = function (text, k) {
    let s = 0;
    for (let i = 1; i < text.length; i++) s -= Math.log2(this.prob(text.slice(Math.max(0, i - this.K), i), text[i], k));
    return s / (text.length - 1);
  };
  root.HP.Markov = { Model: Model, ALPHA: ALPHA };
})(typeof window !== 'undefined' ? window : globalThis);
