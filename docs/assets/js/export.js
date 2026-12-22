/* The data of a session in one JSON file: every answer and the statistics behind the screens.
   Names and nicknames stay out. A random code, k, links the answers of one participant across the activities. */
(function (root) {
  'use strict';
  const H = root.HP, C = H.C, X = H.X, S = H.S, A = H.A, Hunt = H.Hunt, L = C.L;
  const LEVELS = ['undergraduate', 'graduate', 'academic staff', 'other'], SMALL = 5;
  const NAME = { ilk: 'firstEstimate', sayi: 'randomNumber', oyun: 'letterGame', bilmem: 'dontKnow', av: 'signalHunt', atlas: 'portraits', gokada: 'galaxies', son: 'finalEstimate' };
  const E = {};

  /* ---------- small helpers ---------- */
  const r6 = function (x) { return x == null || !isFinite(x) ? null : Number(Number(x).toPrecision(6)); };
  const ci = function (c) { return c && isFinite(c.lo) && isFinite(c.hi) ? [r6(c.lo), r6(c.hi)] : null; };
  const by = function (rows) { return rows.sort(function (a, b) { return a.k < b.k ? -1 : a.k > b.k ? 1 : (a.generation || 0) - (b.generation || 0); }); };
  const two = function (n) { return String(Math.floor(Math.abs(n))).padStart(2, '0'); };
  E.iso = function (t) {
    const d = new Date(t), z = -d.getTimezoneOffset();
    return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()) + 'T' + two(d.getHours()) + ':' + two(d.getMinutes()) + ':' + two(d.getSeconds()) + (z < 0 ? '-' : '+') + two(z / 60) + ':' + two(z % 60);
  };
  /* The level of every participant who has answered something. It travels with the answers. */
  function levels(P) {
    const o = {}, n = [0, 0, 0, 0];
    Object.keys(P.act).forEach(function (q) {
      const a = P.act[q];
      if (a.status !== 'done' || (a.sample && !P.sample)) return;
      (a.list || [a.rows || []]).forEach(function (rows) { rows.forEach(function (r) { if (P.people[r.id] && LEVELS[r.lvl]) o[r.id] = r.lvl; }); });
    });
    Object.keys(o).forEach(function (id) { n[o[id]]++; });
    return { of: o, n: n };
  }
  /* Codes that cannot be traced back to a nickname without the secret key of the room. */
  function codes(P) {
    const used = {}, o = {};
    P.order.forEach(function (id) {
      let n = 0, k;
      do k = S.hash('kod|' + (P.key || 'ornek') + '|' + id + '|' + n++).toString(36).padStart(7, '0'); while (used[k]);
      used[k] = 1; o[id] = k;
    });
    return o;
  }
  const spec = function (o) { const q = C.HUNT.rows; return { band: X.t(q[0].o[o[0]]), outliers: X.t(q[1].o[o[1]]), hours: X.t(q[2].o[o[2]]), observations: X.t(q[3].o[o[3]]) }; };

  /* ---------- the activities ---------- */
  const F = {};
  F.ilk = F.son = function (a) {
    const r = a.res;
    return { unit: 'percent', n: r.n, mean: r6(r.mean.mean), ci95: ci(r.mean), median: r6(r.median), quartiles: [r6(r.q1), r6(r.q3)], meanBrierScore: r6(r.brier),
      answers: function (k) { return a.rows.map(function (x) { return { k: k[x.id], value: x.v.v[0] }; }); } };
  };
  F.sayi = function (a) {
    const r = a.res, c = {};
    r.c.forEach(function (n, i) { c[i + 1] = n; });
    return { n: r.n, counts: c, chiSquare: r.n ? { statistic: r6(r.x2), df: 9, p: r6(r.p), method: r.mc ? 'Monte Carlo, 9999 replications' : 'chi-square approximation' } : null,
      shareOf7: r.n ? { value: r6(r.seven.p), ci95: ci(r.seven) } : null, answers: function (k) { return a.rows.map(function (x) { return { k: k[x.id], value: x.v.v[0] }; }); } };
  };
  F.oyun = function (a) {
    const r = a.res, msg = C.MSG[a.lang], al = H.Markov.ALPHA[a.lang], per = {};
    a.list.forEach(function (rows, i) { rows.forEach(function (x) { (per[x.id] = per[x.id] || new Array(msg.length - 1).fill(null))[i] = al[x.v.v[0]] == null ? null : al[x.v.v[0]]; }); });
    return { n: r.n, message: msg, bitsPerLetter: { participants: r6(r.room), markovModel: r6(r.model) }, correctFirstGuess: { participants: r.roomOk, markovModel: r.modelOk, letters: r.k },
      letters: r.letters.map(function (l, i) {
        const c = {};
        (a.list[i] || []).forEach(function (x) { const ch = al[x.v.v[0]]; if (ch != null) c[ch] = (c[ch] || 0) + 1; });
        return { context: msg.slice(0, i + 1), letter: l.ch, n: l.n, correct: l.hit, bitsParticipants: r6(l.room), bitsMarkovModel: r6(l.model), guesses: c };
      }),
      answers: function (k) { return Object.keys(per).map(function (id) { return { k: k[id], guesses: per[id], correct: r.hits[id] || 0 }; }); } };
  };
  F.bilmem = function (a, P) {
    const r = a.res, eff = function (e) { return e ? { difference: r6(e.est), ci95: ci(e), p: r6(e.p), df: r6(e.df) } : null; }, rule = function (t) { return { answers: t.n, correct: t.ok, dontKnow: t.idk, wrong: t.bad }; };
    const pen = function (tm, i) { return A.rule(tm, i) ? 'penalty' : 'no penalty'; };
    return { n: r.n, scoring: { correct: 10, dontKnow: 0, wrongWithoutPenalty: 0, wrongWithPenalty: -A.PENALTY },
      questions: C.QUIZ.map(function (q, i) { return { text: X.t(q.q), options: q.o.map(X.t), correct: X.t(q.o[q.a]), ruleNorth: pen('m', i), ruleSouth: pen('s', i), counts: { correct: r.items[i].ok, dontKnow: r.items[i].idk, wrong: r.items[i].bad } }; }),
      withoutPenalty: rule(r.tot[0]), withPenalty: rule(r.tot[1]), effectOfPenalty: { dontKnow: eff(r.idk), wrong: eff(r.bad), participantsNorth: r.nm, participantsSouth: r.ns },
      answers: function (k) { return a.rows.map(function (x) { return { k: k[x.id], team: P.team(x.id) === 's' ? 'south' : 'north', choices: C.QUIZ.map(function (q, i) { const o = x.v['q' + i] ? x.v['q' + i][0] : 5; return o < 4 ? X.t(q.o[o]) : o === 4 ? 'don\'t know' : null; }) }; }); } };
  };
  F.av = function (a) {
    const r = a.res;
    return { n: r.n, recordings: 'random numbers, no signal in any of them', analysesPerRecording: Hunt.ALL.length, decided: r.decided, announced: r.yes, falseAlarmRate: r.decided ? { value: r6(r.rate.p), ci95: ci(r.rate) } : null,
      analysesTried: r.tries, plannedAnalysisBelow005: r.plan.filter(function (p) { return p < 0.05; }).length, anyAnalysisBelow005: { recordings: r.any, share: r.n ? r6(r.any / r.n) : null, ci95: ci(r.anyCI) }, belowBonferroni: r.bonf,
      answers: function (k) { return r.list.map(function (x, i) { return { k: k[x.id], decision: x.d === 1 ? 'signal' : x.d === 2 ? 'no signal' : null, tried: x.tries, pOfDecision: x.d ? r6(x.p) : null, analysis: x.d ? spec(x.spec) : null, smallestP: r6(x.best), plannedP: r6(r.plan[i]) }; }); } };
  };
  F.atlas = function (a) {
    const sd = function (x) { return { value: r6(x.sd), ci95: ci(x) }; };
    return { scale: 'colour and shape from 0 to 100', generations: a.res.gens.map(function (g, i) { return { generation: i, portraits: g.n, sdColour: sd(g.hue), sdShape: sd(g.shape) }; }), archive: a.gens[0],
      answers: function (k) { return a.rows.map(function (x) { return { k: k[x.id], generation: x.v.g[0], colour: x.v.v[0], shape: x.v.v[1] }; }); } };
  };
  F.gokada = function (a, P) {
    const r = a.res, cat = P.cat, votes = {}, kind = function (b) { return b ? 'spiral' : 'elliptical'; }, est = function (c) { return { estimate: r6(c.est), ci95: ci(c) }; };
    a.rows.forEach(function (x) {
      A.eight(a.pool, P.room || '0', x.id).forEach(function (g, i) { const q = x.v['g' + Math.floor(i / 2)], v = q ? q[i % 2] : 2; if (v < 2) { votes[g] = votes[g] || [0, 0]; votes[g][v]++; } });
    });
    return { n: r.n, catalogue: cat.N, labels: r.labels, labelledGalaxies: r.distinct, accuracyOfLabels: r6(r.human), trueShareOfSpirals: r6(r.truth), yanki: { accuracy: r6(r.ai.acc), spiralsSeenFromTheSideRecognised: r6(r.ai.edge) },
      shareOfSpirals: r.ci ? { participants: est(r.ci.labels), yanki: est(r.ci.ai), predictionPowered: est(r.ci.ppi), correction: r6(r.ci.rect) } : null,
      galaxies: Object.keys(votes).map(Number).sort(function (x, y) { return x - y; }).map(function (g) { return { galaxy: g, truth: kind(cat.truth[g]), yanki: kind(cat.ai[g]), votesSpiral: votes[g][1], votesElliptical: votes[g][0] }; }),
      answers: function (k) { return a.rows.map(function (x) { return { k: k[x.id], correct: r.right[x.id] || 0 }; }); } };
  };

  /* ---------- the whole file ---------- */
  /* An activity counts when the participants of this session answered it. Sample data that filled a skipped activity stay out. */
  E.done = function (P, id) { const a = P.act[id]; return !!(a && a.status === 'done' && a.res && (P.sample || !a.sample)); };
  E.any = function (P) { return Object.keys(NAME).some(function (id) { return E.done(P, id); }); };
  E.build = function (P) {
    const k = codes(P), ids = P.scenes.filter(function (s) { return s.act; }).map(function (s) { return s.id; }), lv = levels(P), shown = {};
    lv.n.forEach(function (x, i) { if (x >= SMALL) shown[LEVELS[i]] = x; });
    const out = { app: 'margin-of-error', version: C.APP.version, format: 1,
      about: X.t(L('Bu dosyada ad, takma ad ya da iletişim bilgisi bulunmamaktadır. k, bir katılımcının farklı etkinliklerdeki yanıtlarını birbirine bağlayan rastgele bir koddur. Düzey bilgisi yalnızca en az 5 katılımcının seçtiği düzeyler için verilmektedir. Örnek verilerle doldurulan etkinlikler dosyaya alınmamaktadır.',
        'This file holds no names, nicknames or contact details. k is a random code that links the answers of one participant across the activities. The level is given only for levels chosen by at least 5 participants. Activities that were filled with sample data are left out.')),
      title: X.t(C.APP.title), host: X.t(C.APP.host), presenter: C.APP.presenter, room: P.sample ? null : P.room, simulated: !!P.sample, language: X.lang, started: P.t0 ? E.iso(P.t0) : null, exported: E.iso(Date.now()), ended: !!P.ended,
      participants: { n: P.order.length, teams: { north: P.order.filter(function (id) { return P.team(id) === 'm'; }).length, south: P.order.filter(function (id) { return P.team(id) === 's'; }).length }, levels: shown,
        list: by(P.order.map(function (id) { const o = { k: k[id], team: P.team(id) === 's' ? 'south' : 'north' }; if (shown[LEVELS[lv.of[id]]]) o.level = LEVELS[lv.of[id]]; return o; })) },
      activitiesWithoutAnswers: [], activities: {} };
    ids.forEach(function (id) {
      if (!E.done(P, id)) { out.activitiesWithoutAnswers.push(NAME[id]); return; }
      const d = F[id](P.act[id], P), sc = P.scenes.filter(function (s) { return s.id === id; })[0], ans = by(d.answers(k));
      delete d.answers;
      out.activities[NAME[id]] = Object.assign({ title: X.t(sc.t), question: id === 'av' ? X.t(C.HUNT.q) : C.ASK[id] ? X.t(C.ASK[id]) : undefined }, d, { answers: ans });
    });
    if (E.done(P, 'ilk') && E.done(P, 'son')) {
      const m = {};
      P.act.ilk.rows.forEach(function (x) { m[x.id] = x.v.v[0]; });
      const d = P.act.son.rows.filter(function (x) { return m[x.id] != null; }).map(function (x) { return x.v.v[0] - m[x.id]; }), c = S.meanCI(d);
      out.changeOfEstimate = { unit: 'percentage points', n: d.length, mean: r6(c.mean), ci95: ci(c) };
    }
    const cards = P.finals();
    out.scores = by(P.board().map(function (x) {
      const o = { k: k[x.id], points: x.pts, rank: x.rank, byActivity: {}, badges: cards[x.id][6].map(function (b) { return X.t(C.BADGES[b]); }) };
      Object.keys(P.pts).forEach(function (q) { if (P.pts[q][x.id] != null) o.byActivity[NAME[q]] = P.pts[q][x.id]; });
      return o;
    }));
    return out;
  };
  /* Short parts stay on one line, so that the file can be read by eye. */
  function pretty(v, pad) {
    const flat = JSON.stringify(v), next = pad + '  ';
    if (v === null || typeof v !== 'object' || flat.length < 240) return flat;
    if (Array.isArray(v)) return '[\n' + v.map(function (x) { return next + pretty(x, next); }).join(',\n') + '\n' + pad + ']';
    return '{\n' + Object.keys(v).filter(function (q) { return v[q] !== undefined; }).map(function (q) { return next + JSON.stringify(q) + ': ' + pretty(v[q], next); }).join(',\n') + '\n' + pad + '}';
  }
  E.file = function (P) {
    const what = P.sample ? X.t(L('prova', 'rehearsal')) : X.t(L('oda-', 'room-')) + P.room;
    return { name: X.t(L('hata-payi-', 'margin-of-error-')) + what + '-' + E.iso(Date.now()).slice(0, 10) + '.json', text: pretty(E.build(P), '') + '\n' };
  };

  H.Export = E;
})(window);
