/* Simulated participants for rehearsal and for running the pages without a server. Their answers are always labelled as sample data. */
(function (root) {
  'use strict';
  const H = root.HP, S = H.S, A = H.A, Hunt = H.Hunt, ALPHA = H.Markov.ALPHA;
  const B = {};
  const NAMES = ['Ayşe', 'Mehmet', 'Zeynep', 'Ahmet', 'Elif', 'Mustafa', 'Fatma', 'Emre', 'Merve', 'Burak', 'Selin', 'Can', 'Derya', 'Hakan', 'Gül', 'Kerem', 'Esra', 'Murat', 'Seda', 'Okan'];
  B.people = function (n, seed) {
    const r = S.rng(seed || 'botlar'), used = {}, out = [];
    while (out.length < n) {
      const p = { adj: r.int(16), noun: r.int(16), num: 10 + r.int(90), av: r.int(1000000), group: r() < 0.85 ? 'a' : 'i', team: out.length % 2 ? 's' : 'm', lvl: r() < 0.7 ? 0 : 1,
        name: r() < 0.55 ? r.pick(NAMES) + ' ' + r.pick('ABCDEFGHKLMNOPRSTUVYZ'.split('')) + '.' : '' };
      if (used[A.idOf(p)]) continue;
      used[A.idOf(p)] = 1;
      out.push(p);
    }
    return out;
  };
  const clamp = function (x, a, b) { return Math.max(a, Math.min(b, Math.round(x))); };
  /* One answer. ctx: room, lang, model, msg, pool, gen, quiz, late */
  B.answer = function (act, p, ctx) {
    const id = A.idOf(p), r = S.rng(S.hash(ctx.room + id + act + (ctx.k == null ? '' : ctx.k) + (ctx.gen || '')));
    if (act === 'olasilik') {
      const base = r() < 0.25 ? 55 + 25 * r.normal() : 14 + 13 * Math.abs(r.normal());
      return { v: [clamp(ctx.late ? base * 0.22 : base, 0, 100), 0] };
    }
    if (act === 'sayi') { const w = [2, 5, 11, 8, 8, 9, 27, 13, 10, 3]; let u = r() * S.sum(w), i = 0; while ((u -= w[i]) > 0) i++; return { v: [i + 1, 0] }; }
    if (act === 'harf') {
      const al = ALPHA[ctx.lang], ch = ctx.msg[ctx.k + 1], known = { tr: [0.7, 0.1, 0.35, 0.3, 0.2, 0.3, 0.55, 0.8, 0.45, 0.85, 0.95], en: [0.35, 0.25, 0.7, 0.55, 0.3, 0.6, 0.9, 0.9, 0.5, 0.95] }[ctx.lang][ctx.k];
      if (r() < known) return { v: [al.indexOf(ch), 0] };
      const d = ctx.model.dist(ctx.msg.slice(0, ctx.k + 1), 3);
      let u = r() * S.sum(d), i = 0;
      while (i < d.length - 1 && (u -= d[i]) > 0) i++;
      return { v: [i, 0] };
    }
    if (act === 'bilmem') {
      const o = {}, skill = 0.28 + 0.25 * r();
      ctx.quiz.forEach(function (q, i) {
        const pen = A.rule(p.team, i), knows = r() < skill;
        if (knows) o['q' + i] = [q.a, 0];
        else if (r() < (pen ? 0.55 : 0.12)) o['q' + i] = [4, 0];
        else o['q' + i] = [r.int(4), 0];
      });
      return o;
    }
    if (act === 'av') {
      const D = A.recording(ctx.room, id), all = Hunt.scan(D), tries = 5 + r.int(22), idx = [Hunt.index(Hunt.START)];
      while (idx.length < tries) { const o = Hunt.ALL[idx[idx.length - 1]].slice(), k = r.int(4); o[k] = r.int(Hunt.SIZE[k]); idx.push(Hunt.index(o)); }
      let best = idx[0], u = {};
      idx.forEach(function (i) { u[i] = 1; if (all[i] < all[best]) best = i; });
      const found = all[best] < 0.05, d = found ? (r() < 0.8 ? 1 : 2) : (r() < 0.06 ? 1 : 2), s = best;
      return { t: [Object.keys(u).length, 0], d: [d, 0], s: [Math.floor(s / 100), s % 100], m: [Math.floor(best / 100), best % 100] };
    }
    if (act === 'portre') {
      const f = A.five(ctx.pool, ctx.room, id, ctx.gen), odd = r() < 0.05;
      const m = [0, 1].map(function (k) { return S.median(f.map(function (x) { return x[k]; })) * 0.6 + S.mean(f.map(function (x) { return x[k]; })) * 0.4; });
      return { v: odd ? [r.int(101), r.int(101)] : [clamp(m[0] + 5 * r.normal(), 0, 100), clamp(m[1] + 5 * r.normal(), 0, 100)] };
    }
    if (act === 'gokada') {
      const e = A.eight(ctx.pool, ctx.room, id), o = {};
      for (let k = 0; k < 4; k++) o['g' + k] = [0, 1].map(function (j) { const t = H.Galaxy.params(e[2 * k + j]).spiral ? 1 : 0; return r() < 0.03 ? 1 - t : t; });
      return o;
    }
    return { v: [0, 0] };
  };
  B.row = function (act, p, ctx) { return { id: A.idOf(p), lvl: p.lvl, v: B.answer(act, p, ctx) }; };
  H.Bots = B;
})(typeof window !== 'undefined' ? window : globalThis);
