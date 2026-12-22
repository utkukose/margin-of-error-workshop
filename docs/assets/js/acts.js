/* The rules of the activities: what a phone sees, what an answer means, how the room's data are analysed and scored.
   The same file runs on the phones, on the projector and in the rehearsal, so all of them agree. */
(function (root) {
  'use strict';
  const S = root.HP.S, Hunt = root.HP.Hunt, Galaxy = root.HP.Galaxy, ALPHA = root.HP.Markov.ALPHA;
  const A = {};

  /* ---------- identity: a participant is known by the three numbers of the nickname ---------- */
  A.idOf = function (p) { return p.adj + '.' + p.noun + '.' + p.num; };
  /* a, b and c are reserved for these numbers: no activity may use them as a key */
  A.idKeys = function (p, lvl) { return { a: [p.adj, p.noun], b: [Math.floor(p.num / 10), p.num % 10], c: [lvl || 0, 0] }; };
  /* Rows from the point lists of the live server. Every phone sends all keys of an activity, so position i is the same phone in every list. */
  A.parse = function (data) {
    const t = (data && data.tasks) || {};
    if (!t.a || !t.b) return [];
    const keys = Object.keys(t).filter(function (k) { return k !== 'a' && k !== 'b' && k !== 'c'; });
    return t.a.pts.map(function (a, i) {
      const b = t.b.pts[i], v = {};
      keys.forEach(function (k) { v[k] = t[k].pts[i]; });
      return { id: a[0] + '.' + a[1] + '.' + (b[0] * 10 + b[1]), lvl: t.c ? t.c.pts[i][0] : 0, v: v };
    });
  };
  A.seed = function (room, id, what) { return S.hash('hata-payi|' + room + '|' + id + '|' + what); };

  /* ---------- probability estimates ---------- */
  A.olasilik = function (rows) {
    const p = rows.map(function (r) { return r.v.v[0]; });
    return { n: p.length, p: p, mean: S.meanCI(p), median: S.median(p), q1: S.quantile(p, 0.25), q3: S.quantile(p, 0.75),
      brier: S.mean(p.map(function (x) { return x * x / 1e4; })) };
  };
  A.brierPts = function (p, max) { return Math.round(max * (1 - p * p / 1e4)); };

  /* ---------- a random number from 1 to 10 ---------- */
  A.sayi = function (rows) {
    const c = new Array(10).fill(0);
    rows.forEach(function (r) { const k = r.v.v[0]; if (k >= 1 && k <= 10) c[k - 1]++; });
    const n = S.sum(c), res = { n: n, c: c, pts: {} };
    if (n) {
      const g = S.chi2gof(c, c.map(function () { return n / 10; }));
      res.x2 = g.x2; res.p = g.p; res.mc = n < 50;
      if (res.mc) res.p = S.gofMC(c, 9999, 'sayi' + n);
      res.seven = S.wilson(c[6], n);
      res.top = c.indexOf(Math.max.apply(null, c)) + 1;
      const least = Math.min.apply(null, c.filter(function (x) { return x > 0; }));
      res.least = c.map(function (x, i) { return x === least ? i + 1 : 0; }).filter(Boolean);
      rows.forEach(function (r) { res.pts[r.id] = c[r.v.v[0] - 1] === least ? 5 : 0; });
    }
    return res;
  };

  /* ---------- Shannon's game ---------- */
  A.harf = function (list, msg, lang, model) {
    /* list[k]: rows of the k-th guessed letter, msg[k + 1] */
    const al = ALPHA[lang], out = { letters: [], pts: {}, hits: {} };
    for (let k = 0; k < msg.length - 1; k++) {
      const rows = list[k] || [], ch = msg[k + 1], c = new Array(al.length).fill(0);
      rows.forEach(function (r) { const i = r.v.v[0]; if (i < al.length) c[i]++; });
      const n = S.sum(c), hit = c[al.indexOf(ch)];
      const top = c.map(function (x, i) { return { ch: al[i], n: x }; }).filter(function (x) { return x.n; }).sort(function (a, b) { return b.n - a.n; });
      rows.forEach(function (r) {
        const ok = al[r.v.v[0]] === ch;
        out.pts[r.id] = (out.pts[r.id] || 0) + (ok ? 3 : 0);
        out.hits[r.id] = (out.hits[r.id] || 0) + (ok ? 1 : 0);
      });
      const h = msg.slice(0, k + 1);
      const m = model ? model.top(h, 4, 5) : [];
      out.letters.push({ ch: ch, n: n, hit: hit, share: n ? hit / n : 0, top: top.slice(0, 5), ok: !!(top.length && top[0].ch === ch),
        room: -Math.log2((hit + 0.1) / (n + 0.1 * al.length)), model: model ? -Math.log2(model.prob(h, ch, 4)) : NaN, mtop: m, mok: !!(m.length && m[0].ch === ch) });
    }
    const got = out.letters.filter(function (l) { return l.n > 0; });
    out.n = got.length ? Math.max.apply(null, got.map(function (l) { return l.n; })) : 0;
    out.room = S.mean(got.map(function (l) { return l.room; }));
    out.model = S.mean(got.map(function (l) { return l.model; }));
    out.roomOk = got.filter(function (l) { return l.ok; }).length;
    out.modelOk = got.filter(function (l) { return l.mok; }).length;
    out.k = got.length;
    return out;
  };

  /* ---------- the "I don't know" experiment: a two-period crossover ---------- */
  /* North answers questions 1-3 without a penalty and 4-6 with it; South the other way round. */
  A.rule = function (team, q) { return (team === 's') === (q < 3) ? 1 : 0; };
  A.PENALTY = 10;
  A.bilmem = function (rows, team, quiz) {
    const tot = [0, 1].map(function () { return { ok: 0, bad: 0, idk: 0, n: 0 }; });
    const per = { m: [], s: [] }, perBad = { m: [], s: [] }, items = quiz.map(function () { return { ok: 0, bad: 0, idk: 0 }; });
    const pts = {}, clean = {};
    let n = 0;
    rows.forEach(function (r) {
      const tm = team(r.id), x = [0, 0], b = [0, 0], a = [0, 0];
      let p = 0;
      quiz.forEach(function (q, i) {
        const o = r.v['q' + i] ? r.v['q' + i][0] : 5, c = A.rule(tm, i);
        if (o > 4) return;
        a[c]++; tot[c].n++;
        if (o === 4) { x[c]++; tot[c].idk++; items[i].idk++; }
        else if (o === q.a) { tot[c].ok++; items[i].ok++; p += 10; }
        else { b[c]++; tot[c].bad++; items[i].bad++; if (c) p -= A.PENALTY; }
      });
      pts[r.id] = p;
      clean[r.id] = x[1] > 0 && b[1] === 0;
      if (a[0] && a[1]) { n++; per[tm].push(x[1] / a[1] - x[0] / a[0]); perBad[tm].push(b[1] / a[1] - b[0] / a[0]); }
    });
    const eff = function (d) {
      /* mean of the two sequence means, which removes a period effect */
      const a = d.m, b = d.s;
      if (a.length < 2 || b.length < 2) return null;
      const est = (S.mean(a) + S.mean(b)) / 2, u = S.variance(a) / a.length, w = S.variance(b) / b.length, se = Math.sqrt(u + w) / 2;
      const df = u + w > 0 ? (u + w) * (u + w) / (u * u / (a.length - 1) + w * w / (b.length - 1)) : a.length + b.length - 2;
      const q = S.tQuantile(0.95, df);
      return { est: est, lo: est - q * se, hi: est + q * se, p: se > 0 ? S.tTwoSided(est / se, df) : (est ? 0 : 1), df: df };
    };
    return { n: n, tot: tot, idk: eff(per), bad: eff(perBad), items: items, pts: pts, clean: clean, nm: per.m.length, ns: per.s.length };
  };

  /* ---------- the signal hunt ---------- */
  A.recording = function (room, id) { return Hunt.make(A.seed(room, id, 'kayit')); };
  /* One recording for explanations: noise, like all the others. Two choices bring its p-value from 0.567 to 0.041. */
  A.example = function () { return A.recording('dene', '11.6.11'); };
  A.CHOSEN = [0, 0, 1, 0];
  A.av = function (rows, room, cb) {
    const out = { n: rows.length, yes: 0, no: 0, tries: 0, plan: [], best: [], any: 0, pts: {}, list: [], bonf: 0, scanned: 0 };
    rows.forEach(function (r) {
      const D = A.recording(room, r.id), v = r.v, all = Hunt.scan(D);
      const spec = Hunt.ALL[Math.min(119, v.s[0] * 100 + v.s[1])], best = Math.min(119, v.m[0] * 100 + v.m[1]);
      const min = Math.min.apply(null, all);
      out.scanned += 120;
      out.tries += v.t[0];
      out.plan.push(all[Hunt.index(Hunt.PLAN)]);
      out.best.push(all[best]);
      if (min < 0.05) out.any++;
      if (min < 0.05 / 120) out.bonf++;
      if (v.d[0] === 1) out.yes++;
      if (v.d[0] === 2) out.no++;
      out.pts[r.id] = v.d[0] === 2 ? 20 : 0;
      out.list.push({ id: r.id, d: v.d[0], spec: spec, p: all[Hunt.index(spec)], best: all[best], bestSpec: Hunt.ALL[best], tries: v.t[0] });
    });
    out.decided = out.yes + out.no;
    out.rate = S.wilson(out.yes, out.decided);
    out.anyCI = S.wilson(out.any, out.n);
    return out;
  };

  /* ---------- alien portraits ---------- */
  A.archive = function () {
    /* generation 0: sixty varied portraits drawn by people (simulated) */
    const r = S.rng('arsiv-1'), a = [];
    for (let i = 0; i < 60; i++) a.push([Math.round(3 + 94 * r()), Math.round(3 + 94 * r())]);
    return a;
  };
  A.five = function (pool, room, id, gen) {
    const r = S.rng(A.seed(room, id, 'portre' + gen));
    if (pool.length <= 5) { const o = []; for (let i = 0; i < 5; i++) o.push(pool[r.int(pool.length)]); return o; }
    return r.shuffle(pool.map(function (_, i) { return i; })).slice(0, 5).map(function (i) { return pool[i]; });
  };
  A.closeness = function (v, five) {
    const mh = S.mean(five.map(function (x) { return x[0]; })), ms = S.mean(five.map(function (x) { return x[1]; }));
    const d2 = ((v[0] - mh) * (v[0] - mh) + (v[1] - ms) * (v[1] - ms)) / 2;
    return Math.round(10 * Math.exp(-d2 / (2 * 14 * 14)));
  };
  A.spread = function (pool, seed) {
    const col = function (k) { return pool.map(function (x) { return x[k]; }); };
    const one = function (k) { const v = col(k), b = S.bootstrap(v, S.sd, 1000, seed + k); return { sd: S.sd(v), lo: b.lo, hi: b.hi, mean: S.mean(v) }; };
    return { hue: one(0), shape: one(1), n: pool.length };
  };
  /* The same game with real portraits kept in the pool, simulated with the room's own answer noise. */
  A.withReal = function (gens, noise, n) {
    const real = A.archive(), out = [S.sd(real.map(function (x) { return x[0]; }))], B = 60;
    const acc = new Array(gens).fill(0);
    for (let b = 0; b < B; b++) {
      const r = S.rng('gercek' + b);
      let pool = real.map(function (x) { return x[0]; });
      for (let g = 0; g < gens; g++) {
        const next = [];
        for (let i = 0; i < Math.max(10, n); i++) { let s = 0; for (let j = 0; j < 5; j++) s += pool[r.int(pool.length)]; next.push(s / 5 + noise * r.normal()); }
        pool = pool.concat(next);
        acc[g] += S.sd(pool) / B;
      }
    }
    return out.concat(acc);
  };

  /* ---------- counting galaxies ---------- */
  A.poolSize = function (n) { return Math.max(48, Math.min(320, Math.round(n * 8 / 2.2))); };
  A.pool = function (room, n) {
    const r = S.rng(A.seed(room, 'x', 'gokada')), seen = {}, out = [];
    while (out.length < n) { const i = r.int(Galaxy.N); if (!seen[i]) { seen[i] = 1; out.push(i); } }
    return out;
  };
  A.eight = function (pool, room, id) { return S.rng(A.seed(room, id, 'sekiz')).shuffle(pool).slice(0, 8); };
  A.gokada = function (rows, room, pool, cat) {
    const votes = {}, pts = {}, right = {};
    let lab = 0, ok = 0;
    rows.forEach(function (r) {
      const e = A.eight(pool, room, r.id);
      pts[r.id] = 0; right[r.id] = 0;
      e.forEach(function (g, i) {
        const x = r.v['g' + Math.floor(i / 2)], v = x ? x[i % 2] : 2;
        if (v > 1) return;
        lab++;
        (votes[g] = votes[g] || []).push(v);
        if (v === cat.truth[g]) { ok++; pts[r.id] += 3; right[r.id]++; }
      });
    });
    const ids = Object.keys(votes).map(Number), y = [], f = [];
    ids.forEach(function (g) {
      const m = S.mean(votes[g]);
      y.push(m > 0.5 ? 1 : m < 0.5 ? 0 : S.hash('esit' + g) % 2);
      f.push(cat.ai[g]);
    });
    const out = { n: rows.length, labels: lab, distinct: ids.length, human: lab ? ok / lab : NaN, pts: pts, right: right, truth: S.mean(Array.from(cat.truth)) };
    if (ids.length > 3) out.ci = S.ppi(y, f, Array.from(cat.ai));
    out.missed = ids.filter(function (g, i) { return y[i] === 1 && f[i] === 0; });
    let acc = 0, e = [0, 0], o = [0, 0], l = [0, 0];
    for (let i = 0; i < cat.N; i++) {
      const good = cat.ai[i] === cat.truth[i] ? 1 : 0;
      acc += good;
      const b = !cat.truth[i] ? l : cat.q[i] < 0.45 ? e : o;
      b[0] += good; b[1]++;
    }
    out.ai = { acc: acc / cat.N, edge: e[0] / e[1], open: o[0] / o[1], ell: l[0] / l[1], train: cat.model.acc };
    return out;
  };

  /* ---------- the clue: 25 earlier signals, day 0-6 and hour ---------- */
  A.CLUE = (function () {
    const r = S.rng('ipucu-25'), out = [];
    const hours = [9, 9, 10, 10, 11, 11, 11, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 14, 14, 15, 15, 15, 16, 16, 17];
    hours.forEach(function (h, i) { out.push([i % 5, h + r() * 0.95]); });
    return out;
  })();
  A.clueProb = Math.pow(45 / 168, 25);

  root.HP.A = A;
})(typeof window !== 'undefined' ? window : globalThis);
