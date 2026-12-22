/* The projector: navigation, the live room, the answer windows, scoring and the stage frame. The scenes are in scenes.js. */
(function (root) {
  'use strict';
  const H = root.HP, C = H.C, X = H.X, S = H.S, A = H.A, B = H.Bots, D = H.D, L = C.L, el = X.el;
  if (!document.documentElement.classList.contains('pres')) return;
  X.initLang();

  const P = { i: 0, step: 0, fwd: true, room: null, key: null, live: null, conn: 'idle', sample: false, people: {}, order: [], act: {}, pts: {}, cur: null, timer: null, model: null, bits: null, cat: null, t0: null };
  H.P = P;
  const SC = H.SC = {};
  const app = document.getElementById('app');
  P.scenes = C.SCENES;

  /* ---------- people ---------- */
  function person(p) { const id = A.idOf(p); if (!P.people[id]) P.order.push(id); P.people[id] = p; }
  P.team = function (id) { return (P.people[id] || {}).team === 's' ? 's' : 'm'; };
  P.count = function () { return P.order.length; };

  /* ---------- scores ---------- */
  P.total = function (id) { let t = 0; Object.keys(P.pts).forEach(function (k) { t += P.pts[k][id] || 0; }); return t; };
  P.board = function () {
    const at = {};
    P.order.forEach(function (id, i) { at[id] = i; });
    const l = P.order.map(function (id) { return { id: id, p: P.people[id], pts: P.total(id) }; }).sort(function (a, b) { return b.pts - a.pts || at[a.id] - at[b.id]; });
    l.forEach(function (x, i) { x.rank = i && l[i - 1].pts === x.pts ? l[i - 1].rank : i + 1; });
    return l;
  };
  function results(gain) {
    const o = {};
    P.board().forEach(function (x) { o[x.id] = [gain && gain[x.id] != null ? gain[x.id] : 0, x.pts, x.rank]; });
    return o;
  }

  /* Points that would give the answer away are held back until the screen has shown it. */
  const HOLD = { av: ['avson', 1], ilk: ['final', 1], son: ['final', 1] };
  function release(silent) {
    if (P.run) return;
    const gain = {};
    let any = false;
    Object.keys(HOLD).forEach(function (k) {
      const a = P.act[k], h = HOLD[k], at = P.scenes.findIndex(function (s) { return s.id === h[0]; });
      if (!a || a.status !== 'done' || !a.res || (a.sample && !P.sample) || P.pts[k] || P.i < at || (P.i === at && P.step < h[1])) return;
      let o = a.res.pts;
      if (!o) { o = {}; a.rows.forEach(function (r) { o[r.id] = A.brierPts(r.v.v[0], k === 'son' ? 20 : 10); }); }
      P.pts[k] = o;
      any = true;
      Object.keys(o).forEach(function (id) { gain[id] = (gain[id] || 0) + o[id]; });
    });
    if (any && !silent) waiting(gain);
  }
  /* What the phones show between the activities: points, rank and, at the end, the card. */
  function waiting(gain) {
    push('b-' + cur().id, 'x', { a: 'bekle', sc: cur().id, w: cur().act && P.step === 0 ? 1 : 0, r: P.sample ? {} : results(gain), g: gain ? 1 : 0, fin: !P.sample && ending() ? finals() : null });
  }
  function ending() { return cur().id === 'podyum' || cur().id === 'tesekkur'; }

  /* ---------- live room ---------- */
  function push(id, phase, pub, secs) {
    P.cur = { id: id, phase: phase };
    pub.n = P.count();
    if (P.live) P.live.send({ t: 'stage', stage: { id: id, type: phase === 'x' ? 'bekle' : 'map', phase: phase, pub: pub } });
    if (secs) {
      P.timer = { ends: Date.now() + secs * 1000, total: secs * 1000, id: id };
      if (P.live) P.live.send({ t: 'timer', id: id, phase: 'open', left: secs, total: secs });
    } else P.timer = null;
  }
  P.push = push;
  function onMsg(m) {
    if (m.t === 'welcome') {
      (m.people || []).forEach(person);
      if (m.saved && !P.restored) restore(m.saved);
      P.restored = true;
      render();
      if (P.askEnd) { P.askEnd = false; endSession(); }
    } else if (m.t === 'joined') { person(m); if (cur().id === 'katil') { X.play('pop'); render(true); } top(); }
    else if (m.t === 'roster') { P.online = m.online; top(); }
    else if (m.t === 'agg' && P.cur && m.id === P.cur.id && P.run) incoming(A.parse(m.data));
    else if (m.t === 'closed') {
      P.ended = true;
      X.store('hp.session', null);
      if (!P.restored) { P.ended = false; P.live = null; P.msg = X.ui('gone'); goScreen(); } else render();
    }
  }
  function connect(room, key) {
    P.room = room; P.key = key;
    X.store('hp.session', { room: room, key: key, at: Date.now() });
    P.live = new X.Live({ room: room, role: 'presenter', key: key, on: onMsg, state: function (s) {
      P.conn = s;
      if (s === 'gone') { X.store('hp.session', null); P.live = null; P.msg = X.ui('gone'); goScreen(); return; }
      if (s === 'online' && P.cur && P.again) P.again();
      top();
    } });
    P.live.connect();
  }
  P.again = null;

  /* ---------- saving, so that a reload of the projector loses nothing ---------- */
  function pack(rows) { return rows.map(function (r) { return [r.id, r.lvl, r.v]; }); }
  function unpack(rows) { return (rows || []).map(function (r) { return { id: r[0], lvl: r[1], v: r[2] }; }); }
  function save() {
    if (!P.live || P.sample) return;
    const act = {};
    Object.keys(P.act).forEach(function (k) {
      const a = P.act[k];
      if (a.status === 'done') act[k] = { sample: a.sample, lang: a.lang, rows: a.rows && pack(a.rows), list: a.list && a.list.map(pack), gens: a.gens, pool: a.pool };
    });
    P.live.send({ t: 'save', blob: { i: P.i, step: P.step, t0: P.t0, act: act } });
  }
  function restore(b) {
    Object.keys(b.act || {}).forEach(function (k) {
      const a = b.act[k];
      P.act[k] = { status: 'done', sample: a.sample, lang: a.lang, rows: a.rows && unpack(a.rows), list: a.list && a.list.map(unpack), gens: a.gens, pool: a.pool };
      compute(k);
    });
    if (b.t0) P.t0 = b.t0;
    P.i = Math.min(P.scenes.length - 1, b.i || 0);
    P.step = b.step || 0;
    if (cur().act && P.step >= 1 && !(P.act[cur().id] && P.act[cur().id].status === 'done')) P.step = 0;
    release(true);
    waiting();
  }

  /* ---------- activities ---------- */
  function cur() { return P.scenes[P.i]; }
  P.scene = cur;
  function ctxFor(sc, k) {
    const a = P.act[sc.id];
    return { room: P.room || '0', lang: a.lang, model: P.model, msg: C.MSG[a.lang], quiz: C.QUIZ, pool: sc.id === 'atlas' ? a.gens[a.gens.length - 1] : a.pool, gen: sc.id === 'atlas' ? a.gens.length : 0, k: k, late: sc.id === 'son' };
  }
  /* A run is one opening of the answer window; the letter game and the portraits open several windows one after another. */
  function open(sc) {
    const a = P.act[sc.id] = { status: 'open', rows: [], sample: P.sample, lang: X.lang };
    if (sc.act === 'harf') { a.list = []; }
    if (sc.act === 'portre') { a.gens = [A.archive()]; }
    if (sc.act === 'gokada') { a.pool = A.pool(P.room || '0', A.poolSize(P.count() || 42)); }
    delete P.pts[sc.id];
    windowOpen(sc);
  }
  function windowOpen(sc) {
    const a = P.act[sc.id], sub = sc.act === 'harf' ? a.list.length : sc.act === 'portre' ? a.gens.length : null;
    const id = sub == null ? sc.id : sc.id + '-' + sub, pub = { a: sc.act, l: a.lang };
    if (sc.act === 'harf') { pub.k = sub; pub.m = C.MSG[a.lang].slice(0, sub + 1); }
    if (sc.act === 'portre') { pub.g = sub; pub.pool = a.gens[a.gens.length - 1]; }
    if (sc.act === 'gokada') pub.pool = a.pool;
    if (sc.id === 'son') pub.late = 1;
    a.now = [];
    P.run = { sc: sc, id: id, sub: sub };
    P.again = function () { if (P.run && P.run.id === id && P.timer) { const left = (P.timer.ends - Date.now()) / 1000; if (left > 1) { const t = P.timer.total / 1000; push(id, 'open', pub); P.timer = { ends: Date.now() + left * 1000, total: t * 1000, id: id }; P.live.send({ t: 'timer', id: id, phase: 'open', left: left, total: t }); } } };
    push(id, 'open', pub, sc.secs);
    X.play('show');
    if (P.sample) botRun(sc, id, sub);
  }
  function botRun(sc, id, sub) {
    const c = ctxFor(sc, sub), T = sc.secs * 1000 / (P.speed || 1), a = P.act[sc.id];
    P.order.forEach(function (pid, i) {
      const wait = T * (0.12 + 0.72 * ((i * 0.618 + 0.11) % 1));
      setTimeout(function () {
        if (!P.run || P.run.id !== id) return;
        a.now = a.now.concat([B.row(sc.act, P.people[pid], c)]);
        incoming(a.now);
        if (a.now.length === P.order.length && P.speed) windowClose();
      }, wait);
    });
  }
  /* During the signal hunt every phone reports its search, so only the decisions count as answers. */
  function answered(rows) { return cur().act === 'av' ? rows.filter(function (r) { return r.v.d[0]; }).length : rows.length; }
  function incoming(rows) {
    const a = P.act[P.run.sc.id];
    rows = rows.filter(function (r) { return P.people[r.id]; });
    a.now = rows;
    if (cur() !== P.run.sc) return;
    const f = SC[cur().id];
    if (f && f.live) f.live(rows, a);
    const c = document.getElementById('cnt');
    if (c) c.textContent = X.num(answered(rows));
  }
  /* The presenter closes a window early: the phones send what is set, and the window shuts a moment later. */
  function finish() {
    if (!P.timer || P.timer.ends <= Date.now()) return;
    P.timer.ends = Date.now();
    if (P.live) P.live.send({ t: 'timer', id: P.run.id, phase: 'open', left: 0, total: P.timer.total / 1000 });
  }
  function windowClose() {
    if (!P.run) return;
    const r = P.run, sc = r.sc, a = P.act[sc.id];
    P.run = null; P.timer = null; P.again = null;
    X.play('end');
    if (sc.act === 'harf') a.list.push(a.now);
    else if (sc.act === 'portre') a.gens.push(a.now.length ? a.now.map(function (x) { return x.v.v; }) : a.gens[a.gens.length - 1]), (a.rowsAll = a.rowsAll || []).push(a.now);
    else a.rows = a.now;
    const more = (sc.act === 'harf' && a.list.length < C.MSG[a.lang].length - 1) || (sc.act === 'portre' && a.gens.length < 4);
    if (more) {
      push(r.id, 'closed', { a: sc.act, l: a.lang });
      if (cur() === sc) render(true);
      a.pause = setTimeout(function () { if (cur() === sc && a.status === 'open') { windowOpen(sc); render(true); } }, (sc.act === 'harf' ? 2300 : 3200) / (P.speed || 1));
      return;
    }
    a.status = 'done';
    if (sc.act === 'portre') a.rows = [].concat.apply([], a.rowsAll.map(function (g, i) { return g.map(function (x) { return { id: x.id, lvl: x.lvl, v: { v: x.v.v, g: [i + 1, 0] } }; }); }));
    compute(sc.id);
    push(r.id, 'closed', { a: sc.act, l: a.lang, r: P.sample ? {} : results(P.pts[sc.id]), done: 1 });
    save();
    keep();
    if (cur() === sc) render(true);
  }
  function compute(id) {
    const a = P.act[id], sc = P.scenes.filter(function (x) { return x.id === id; })[0], room = P.room || '0';
    let r = null;
    if (sc.act === 'olasilik') r = A.olasilik(a.rows);
    if (sc.act === 'sayi') r = A.sayi(a.rows);
    if (sc.act === 'harf') r = A.harf(a.list, C.MSG[a.lang], a.lang, P.modelFor(a.lang));
    if (sc.act === 'bilmem') r = A.bilmem(a.rows, a.teams ? function (x) { return a.teams[x]; } : P.team, C.QUIZ);
    if (sc.act === 'av') r = A.av(a.rows, room);
    if (sc.act === 'portre') {
      r = { gens: a.gens.map(function (g, i) { return A.spread(g, 'nesil' + i); }), pts: {} };
      a.rows.forEach(function (x) { const g = x.v.g[0]; r.pts[x.id] = (r.pts[x.id] || 0) + A.closeness(x.v.v, A.five(a.gens[g - 1], room, x.id, g)); });
    }
    if (sc.act === 'gokada') {
      if (!P.cat) {
        H.Galaxy.catalogue(function (c) {
          P.cat = c; compute(id); render(true);
          if (P.run || !P.live || P.sample) return;
          if (P.cur && P.cur.phase === 'closed') push(P.cur.id, 'closed', { a: sc.act, l: a.lang, r: results(P.pts[id]), done: 1 }); else waiting();
        });
        return;
      }
      r = A.gokada(a.rows, room, a.pool, P.cat);
    }
    a.res = r;
    if (r && r.pts && !HOLD[id] && !(a.sample && !P.sample)) P.pts[id] = r.pts;
  }
  P.compute = compute;
  /* Results of an activity; when it was skipped, sample data take its place and the screen says so. */
  P.res = function (id) {
    const a = P.act[id];
    if (a && a.status === 'done' && a.res && (a.rows && a.rows.length || a.list && a.list.some(function (l) { return l.length; }))) return a.res;
    if (a && a.status === 'done' && !a.res) return null;
    fill(id);
    return P.act[id].res;
  };
  function fill(id) {
    const sc = P.scenes.filter(function (x) { return x.id === id; })[0], bots = P.sample ? P.order.map(function (k) { return P.people[k]; }) : B.people(42, 'ornek');
    const a = P.act[id] = { status: 'done', sample: true, lang: X.lang, rows: [], teams: {} };
    bots.forEach(function (b) { a.teams[A.idOf(b)] = b.team; });
    if (sc.act === 'harf') { a.list = []; for (let k = 0; k < C.MSG[a.lang].length - 1; k++) { const c = ctxFor(sc, k); c.model = P.modelFor(a.lang); a.list.push(bots.map(function (b) { return B.row('harf', b, c); })); } }
    else if (sc.act === 'portre') {
      a.gens = [A.archive()];
      for (let g = 1; g < 4; g++) { const rows = bots.map(function (b) { return B.row('portre', b, ctxFor(sc)); }); a.gens.push(rows.map(function (r) { return r.v.v; })); rows.forEach(function (r) { a.rows.push({ id: r.id, lvl: r.lvl, v: { v: r.v.v, g: [g, 0] } }); }); }
    } else {
      if (sc.act === 'gokada') a.pool = A.pool(P.room || '0', A.poolSize(42));
      a.rows = bots.map(function (b) { return B.row(sc.act, b, ctxFor(sc)); });
    }
    compute(id);
  }
  P.isSample = function (id) { return !!(P.act[id] && P.act[id].sample); };

  /* ---------- letter model ---------- */
  const models = {};
  P.modelFor = function (lang) {
    if (!models[lang]) models[lang] = new H.Markov.Model(root.HP_CORPUS[lang], lang, 5);
    P.model = models[lang];
    return models[lang];
  };
  const held = {};
  P.heldFor = function (lang) {
    if (!held[lang]) {
      const t = root.HP_CORPUS[lang], c = Math.floor(t.length * 0.95), m = new H.Markov.Model(t.slice(0, c), lang, 5), x = t.slice(c, c + 6000);
      held[lang] = [0, 1, 2, 3, 4, 5].map(function (k) { return m.bits(x, k); });
    }
    return held[lang];
  };

  /* ---------- navigation ---------- */
  function go(i, step) {
    if (i < 0 || i >= P.scenes.length) return;
    const old = cur(), a = P.act[old.id];
    if (P.run && P.run.sc === old) { clearTimeout(a.pause); P.run = null; P.timer = null; a.status = 'idle'; }
    else if (a && a.status === 'open') { clearTimeout(a.pause); a.status = 'idle'; }
    P.fwd = i >= P.i;
    P.i = i;
    P.step = step == null ? 0 : step;
    P.deepOpen = false;
    const sc = cur();
    if (sc.act && P.step > 0 && !(P.act[sc.id] && P.act[sc.id].status === 'done')) P.step = 0;
    if (!(sc.act && P.act[sc.id] && P.act[sc.id].status === 'done' && P.step > 0)) waiting();
    save();
    render();
  }
  function next() {
    if (P.over) { closeOver(); return; }
    if (P.deepOpen) { P.deepOpen = false; render(true); return; }
    const sc = cur(), a = P.act[sc.id];
    P.fwd = true;
    if (sc.act) {
      if (P.step === 0) { P.step = 1; if (!(a && a.status === 'done')) { if (P.ended) fill(sc.id); else open(sc); } render(); return; }
      if (P.step === 1 && a && a.status === 'open') { if (P.run) finish(); else if (a.pause) { clearTimeout(a.pause); windowOpen(sc); render(true); } return; }
    }
    if (P.step < sc.steps) { P.step++; save(); render(); X.play('tick'); } else go(P.i + 1);
  }
  function prev() {
    if (P.over) { closeOver(); return; }
    if (P.deepOpen) { P.deepOpen = false; render(true); return; }
    P.fwd = false;
    if (P.step > 0 && !P.run) { P.step--; render(); } else if (P.i > 0) { const t = P.scenes[P.i - 1]; go(P.i - 1, t.act && !(P.act[t.id] && P.act[t.id].status === 'done') ? 0 : t.steps); }
  }

  /* ---------- final cards for the phones ---------- */
  function finals() {
    const o = {}, g = function (k) { const a = P.act[k]; return a && a.status === 'done' && (P.sample || !a.sample) ? a : null; };
    const by = function (a) { const m = {}; if (a) a.rows.forEach(function (r) { m[r.id] = r.v; }); return m; };
    const ilk = by(g('ilk')), son = by(g('son')), av = by(g('av')), h = g('oyun') && g('oyun').res, b = g('bilmem') && g('bilmem').res, gk = g('gokada') && g('gokada').res;
    P.order.forEach(function (id) {
      const bd = [];
      const v = { i: ilk[id] ? ilk[id].v[0] : null, s: son[id] ? son[id].v[0] : null, h: h && h.hits[id] != null ? h.hits[id] : null, d: av[id] ? av[id].d[0] : null, t: av[id] ? av[id].t[0] : null, g: gk && gk.right[id] != null ? gk.right[id] : null };
      if (v.h >= 6) bd.push('kod');
      if (b && b.clean[id]) bd.push('olcu');
      if (v.d === 2) bd.push('sogukkanli');
      if (v.g === 8) bd.push('goz');
      if (v.i != null && v.s != null && v.s < v.i) bd.push('guncel');
      if (v.s != null && v.s <= 10) bd.push('isabet');
      o[id] = [v.i, v.s, v.h, v.d, v.t, v.g, bd, h ? C.MSG[P.act.oyun.lang].length - 1 : null];
    });
    P.finalCards = o;
    return o;
  }
  P.finals = finals;

  /* ---------- frame ---------- */
  let topEl, infEl, langEls = [], saveEl, endEl, progEl, viewEl, stageEl, backEl, nextEl, still = null;
  /* The other language on the same screen: scene, step, open activity and answers stay as they are. */
  function flip() { closeOver(); X.setLang(X.lang === 'tr' ? 'en' : 'tr'); }
  function langButton(cls) { return el('button.' + cls, { type: 'button', onclick: function () { this.blur(); flip(); } }); }
  function edge(cls, d, f) {
    return el('button.edge.' + cls, { type: 'button', tabindex: -1, onclick: function () { this.blur(); f(); } }, X.svg('svg', { viewBox: '0 0 10 16', 'aria-hidden': 'true' }, X.svg('path', { d: d })));
  }
  function frame() {
    X.clear(app);
    saveEl = el('button.tb', { type: 'button', onclick: function () { this.blur(); saveFile(); } }, [X.svg('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' }, X.svg('path', { d: 'M8 2v8M4.5 7 8 10.5 11.5 7M2.5 13.5h11' })), 'JSON']);
    endEl = el('button.tb', { type: 'button', onclick: function () { this.blur(); endSession(); } });
    langEls = [langButton('tb'), langButton('lgf')];
    topEl = el('div.top', [infEl = el('div.inf'), langEls[0], saveEl, endEl]); progEl = el('nav.prog'); viewEl = el('main.view');
    backEl = edge('l', 'M8 1 2 8l6 7', prev); nextEl = edge('r', 'M2 1l6 7-6 7', next);
    stageEl = el('div.stage' + (P.sample ? '.smp' : ''), [topEl, viewEl, progEl, backEl, nextEl, langEls[1]]);
    app.appendChild(stageEl);
    mouse(8000);
  }
  /* The buttons for the mouse: always there in a rehearsal, and for a few seconds after a movement in a live session. */
  function mouse(ms) {
    if (!stageEl) return;
    stageEl.classList.add('mv');
    clearTimeout(still);
    still = setTimeout(function () { stageEl.classList.remove('mv'); }, ms);
  }
  document.addEventListener('pointermove', function (e) { if (P.started && e.pointerType !== 'touch') mouse(2500); });
  const TOUCH = matchMedia('(pointer:coarse)').matches;
  P.coverHint = function () { return el('button.go1', { type: 'button', onclick: next }, X.ui(TOUCH ? 'goTap' : 'go')); };
  function top() {
    if (!topEl) return;
    X.clear(infEl);
    langEls.forEach(function (b) { b.textContent = X.lang === 'tr' ? 'EN' : 'TR'; b.title = X.ui('other') + ' (L)'; b.setAttribute('aria-label', X.ui('other')); });
    saveEl.title = X.ui('data') + ' (J)'; saveEl.setAttribute('aria-label', X.ui('data'));
    endEl.textContent = X.ui(P.ended ? 'endView' : P.sample ? 'endDemo' : 'end'); endEl.title = endEl.textContent + ' (E)';
    const sc = cur(), s = P.ended ? ['done', X.ui('ended')] : P.sample ? ['sample', X.ui('sample')] : P.conn === 'online' ? ['', X.ui('live')] : P.conn === 'reconnecting' ? ['off', X.ui('re')] : ['off', X.ui('off')];
    const mins = P.t0 ? Math.floor((Date.now() - P.t0) / 60000) : 0, plan = P.scenes.slice(0, P.i + 1).reduce(function (a, x) { return a + x.min; }, 0);
    const d = new Date();
    X.put(infEl,
      el('span.brand', [X.t(C.APP.name), ' ', el('b', '±')]),
      el('span.where', [el('b', X.t(C.SECTIONS[sc.sec])), X.t(sc.t)]),
      el('span.sp'),
      el('span.st' + (s[0] ? '.' + s[0] : ''), [el('i'), s[1]]),
      el('span.st', [el('b', X.num(P.count())), X.ui('people')]),
      P.room && !P.sample ? el('span.st', [X.ui('room'), el('b', P.room)]) : null,
      el('span.st', { title: X.t(L('Saat ve geçen süre / planlanan süre', 'Clock, time used / time planned')) }, [el('span', String(d.getHours()).padStart(2, '0') + X.t(L('.', ':')) + String(d.getMinutes()).padStart(2, '0')), el('span', mins + ' / ' + plan + ' ' + X.t(L('dk', 'min')))])
    );
  }
  function prog() {
    X.clear(progEl);
    progEl.setAttribute('aria-label', X.t(L('Akış', 'Flow')));
    [[backEl, 'prev', '←'], [nextEl, 'next', '→']].forEach(function (b) { const t = X.ui(b[1]) + ' (' + b[2] + ')'; b[0].title = t; b[0].setAttribute('aria-label', t); });
    backEl.hidden = P.i === 0;
    nextEl.hidden = P.i === P.scenes.length - 1 && P.step >= cur().steps;
    Object.keys(C.SECTIONS).forEach(function (k) {
      const l = P.scenes.map(function (s, i) { return [s, i]; }).filter(function (x) { return x[0].sec === k; });
      progEl.appendChild(el('div.g' + (cur().sec === k ? '.on' : ''), { style: { flex: String(l.length) } }, [el('span', X.t(C.SECTIONS[k])),
        el('div', l.map(function (x) { return el('i' + (x[1] < P.i ? '.d' : x[1] === P.i ? '.c' : ''), { title: X.t(x[0].t), onclick: function () { go(x[1]); } }); }))]));
    });
  }
  function render(soft) {
    if (!P.started) return;
    const sc = cur(), f = SC[sc.id];
    if (!viewEl) frame();
    X.clear(viewEl);
    viewEl.className = 'view' + (f.bleed ? ' bleed' : '');
    stageEl.classList.toggle('full', !!f.bleed);
    P.soft = !!soft;
    release();
    top(); prog();
    f.view(viewEl, P.step);
    const dep = (f.uses || (sc.act && P.step > 0 ? [sc.id] : [])).some(P.isSample);
    if (dep) viewEl.appendChild(el('div.stamp', X.ui('simulated')));
    if (P.deepOpen && f.deep) {
      const d = f.deep(P.step);
      viewEl.appendChild(el('section.deep', [el('h3', X.ui('deep'))].concat(d)));
    }
    if (f.after) f.after(viewEl, P.step);
    fit(!f.bleed);
    clock();
  }
  /* A screen that does not fit (longer text, another aspect ratio) is drawn slightly smaller. */
  function fit(on) {
    viewEl.style.zoom = '';
    if (!on) return;
    for (let z = 0.98; z > 0.7 && viewEl.scrollHeight > viewEl.clientHeight + 1; z -= 0.02) viewEl.style.zoom = z.toFixed(2);
  }
  root.addEventListener('resize', function () { if (P.started && viewEl) fit(!SC[cur().id].bleed); });
  P.render = render;
  /* A node that belongs to step n: hidden before it, animated when it is new. */
  P.at = function (n, node) {
    if (P.step < n) return null;
    if (P.step === n && P.fwd && !P.soft && n > 0) node.classList.add('in', 'now');
    return node;
  };
  P.formula = function (k) { return el('div.f', { html: H.F[k][X.lang] }); };

  /* The timer block of an open activity. */
  P.timerBox = function () {
    return el('div.stack', [el('div.clock', [el('b', { id: 'clk' }, ''), el('span', [el('span', { id: 'cnt' }, X.num(answered(P.act[cur().id] && P.act[cur().id].now || []))), ' / ' + X.num(P.count()) + ' ' + X.ui(cur().act === 'av' ? 'decisions' : 'answers')])]), el('div.tm', { id: 'tm' }, el('i'))]);
  };
  P.startHint = function () { return el('button.start', { type: 'button', onclick: next }, X.ui(TOUCH ? 'beginTap' : 'begin')); };
  let lastSec = null;
  function clock() {
    const c = document.getElementById('clk'), b = document.getElementById('tm');
    if (!P.timer) { if (c) c.textContent = X.ui('timeUp'); if (b) { b.firstChild.style.width = '0'; } return; }
    const left = P.timer.ends - Date.now(), sec = Math.max(0, Math.ceil(left / 1000));
    if (c) c.textContent = sec + ' ' + X.ui('sec');
    if (b) { b.firstChild.style.width = Math.max(0, 100 * left / P.timer.total) + '%'; b.classList.toggle('hot', sec <= 5); }
    if (sec !== lastSec && sec <= 5 && sec > 0 && P.run) X.play('tick');
    lastSec = sec;
    if (left <= -900 && P.run) windowClose();   /* the last answers are still on their way */
  }
  setInterval(clock, 100);
  setInterval(top, 20000);

  /* ---------- overlays ---------- */
  function over(kids) { closeOver(); P.over = el('div.ov', { onclick: function (e) { if (e.target === P.over) closeOver(); } }, el('div.box', kids)); document.body.appendChild(P.over); }
  function closeOver() { if (P.over) { P.over.remove(); P.over = null; } }
  function mark(s) { const out = []; s.split('*').forEach(function (x, i) { if (x) out.push(i % 2 ? el('em', x) : x); }); return out; }
  P.refList = function () {
    return el('ol.refs', Object.keys(C.REFS).map(function (k) { const r = C.REFS[k]; return el('li', [r.a + ' ' + r.t + ' '].concat(mark(r.s), [' ', el('a', { href: r.u, target: '_blank', rel: 'noopener' }, r.u)])); }));
  };
  function qrOver() {
    over([el('div', { style: { width: P.room && !P.sample ? '36rem' : '30rem', textAlign: 'center' } }, P.room && !P.sample ? P.joinCard() : el('p', X.ui('demoHint')))]);
  }
  P.joinCard = function () {
    if (P.ended) return el('div.qrc', el('p.body', X.ui('ended')));
    const u = X.joinUrl(P.room);
    return el('div.qrc', [X.qr(u), el('b', P.room), el('span', u.replace(/^https?:\/\//, '').replace(/\?.*$/, ''))]);
  };
  /* A question with its buttons: [text, action]. The first one is the main one. */
  function ask(title, text, buttons) {
    over([el('h2', title), text ? el('p.ask', text) : null, el('div.rowx', buttons.map(function (b, i) { return el('button.btn' + (i || buttons.length < 2 ? '' : '.p'), { type: 'button', onclick: function () { closeOver(); if (b[1]) b[1](); } }, b[0]); }))]);
  }
  function confirmBox(q, yes, f) { ask(q, null, [[yes, f], [X.ui('no')]]); }

  /* ---------- the end of a session and its data ---------- */
  /* The galaxy count needs the catalogue, which is still being computed in the first seconds after a reload. */
  function whenReady(f) {
    const a = P.act.gokada;
    if (a && a.status === 'done' && !a.res && (P.sample || !a.sample)) H.Galaxy.catalogue(function (c) { P.cat = c; if (!a.res) compute('gokada'); f(); });
    else f();
  }
  function saveFile() {
    whenReady(function () {
      if (!H.Export.any(P)) { ask(X.ui('data'), X.ui('dataNone'), [[X.ui('close')]]); return; }
      const f = H.Export.file(P);
      X.download(f.name, f.text);
    });
  }
  /* The same file, kept in this browser in case the page is closed before the download. */
  function keep() {
    if (P.sample || !P.room) return;
    whenReady(function () {
      if (!H.Export.any(P)) return;
      const f = H.Export.file(P);
      X.store('hp.last', { room: P.room, at: Date.now(), name: f.name, text: f.text });
    });
  }
  function endSession() {
    if (P.ended) { endScreen(); return; }
    if (P.sample) { ask(X.ui('endDemoQ'), X.ui('endDemoText'), [[X.ui('endDemo'), toStart], [X.ui('data'), saveFile], [X.ui('no')]]); return; }
    const end = function (file) {
      if (P.run) { const a = P.act[P.run.sc.id]; clearTimeout(a.pause); a.status = 'idle'; P.run = null; P.timer = null; }
      if (P.live) P.live.send({ t: 'close' });
      P.ended = true;
      X.store('hp.session', null);
      keep();
      endScreen();
      if (file) saveFile();
    };
    ask(X.ui('endQ'), X.ui('endText'), H.Export.any(P) ? [[X.ui('endSave'), function () { end(true); }], [X.ui('endOnly'), function () { end(false); }], [X.ui('no')]] : [[X.ui('end'), function () { end(false); }], [X.ui('no')]]);
  }
  function endScreen() {
    P.started = false; P.page = 'end';
    closeOver();
    X.clear(app);
    topEl = progEl = viewEl = stageEl = null;
    const has = H.Export.any(P), late = P.i >= P.scenes.findIndex(function (s) { return s.id === 'final'; });
    app.appendChild(el('div.cover', [D.night({ open: late }), el('div.tx', { style: { top: '9rem', width: '62rem' } }, [
      el('h1', { style: { fontSize: '7.4rem' } }, X.ui('ended')), el('p.sub', { style: { fontSize: '1.9rem', maxWidth: '54rem', textWrap: 'pretty' } }, X.ui('endedText').replace('{r}', P.room)),
      el('div.go', { style: { position: 'static', padding: '2.6rem 0 0', color: '#17233A' } }, [
        has ? el('button.btn.p', { id: 'data', type: 'button', onclick: saveFile }, X.ui('data')) : null,
        el('p.small', { style: { color: '#C9D2EE', maxWidth: '44rem' } }, X.ui(has ? 'dataNote' : 'dataNone')),
        el('button.btn', { id: 'screens', type: 'button', onclick: function () { P.started = true; P.page = 'run'; frame(); render(true); } }, X.ui('toScreens')),
        el('button.btn', { id: 'home', type: 'button', onclick: toStart }, X.ui('toStart')),
        el('button.btn', { type: 'button', onclick: flip }, X.ui('other'))
      ])])]));
  }
  /* The last screen has no top bar, so it carries the button itself. */
  P.endButton = function () { return el('button.go1', { type: 'button', onclick: P.ended ? saveFile : endSession }, X.ui(P.ended ? 'data' : P.sample ? 'endDemo' : 'end')); };
  /* A fresh page, so that nothing of the old session stays behind. */
  function toStart() {
    const s = new URLSearchParams(location.search).get('server');
    location.href = location.pathname + '?lang=' + X.lang + (s ? '&server=' + encodeURIComponent(s) : '');
  }
  function resetSession() {
    confirmBox(X.ui('resetQ'), X.ui('reset'), function () { P.act = {}; P.pts = {}; P.run = null; P.timer = null; if (P.live) P.live.send({ t: 'reset' }); go(1); });
  }

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (!P.started) { if (k === 'l' || k === 'L') flip(); return; }
    if (k === 'Escape') { closeOver(); if (P.deepOpen) { P.deepOpen = false; render(true); } return; }
    if (k === 'ArrowRight' && e.shiftKey) { go(P.i + 1); e.preventDefault(); return; }
    if (k === 'ArrowLeft' && e.shiftKey) { go(P.i - 1); e.preventDefault(); return; }
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter') { next(); e.preventDefault(); return; }
    if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') { prev(); e.preventDefault(); return; }
    if (/^[0-9]$/.test(k) && SC[cur().id].digit) { SC[cur().id].digit(Number(k)); return; }
    const c = k.toLowerCase();
    if (c === 'd') { if (SC[cur().id].deep) { P.deepOpen = !P.deepOpen; render(true); } }
    else if (c === 'k') { if (P.over) closeOver(); else over([el('h2', X.ui('refs')), P.refList()]); }
    else if (c === 'h' || k === '?') { if (P.over) closeOver(); else over([el('h2', X.ui('helpTitle')), el('table.t.keys', C.HELP.map(function (h) { return el('tr', [el('td.mono', h[0]), el('td', X.t(h[1]))]); }))]); }
    else if (c === 'q') { if (P.over) closeOver(); else qrOver(); }
    else if (c === '+' || c === '=') { if (P.timer && P.run) { P.timer.ends += 15000; P.timer.total += 15000; if (P.live) P.live.send({ t: 'timer', id: P.run.id, phase: 'open', left: (P.timer.ends - Date.now()) / 1000, total: P.timer.total / 1000 }); } }
    else if (c === 'g') { const sc = cur(); if (sc.act) { if (P.run) { P.run = null; P.timer = null; push('b-' + sc.id, 'x', { a: 'bekle' }); } fill(sc.id); P.step = Math.max(P.step, Math.min(2, sc.steps)); render(); } }
    else if (c === 'a') { X.hideNames = !X.hideNames; render(true); }
    else if (c === 'l') flip();
    else if (c === 'm') X.mute();
    else if (c === 'f') { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); }
    else if (c === 'e') endSession();
    else if (c === 'j') saveFile();
    else if (c === 'x') resetSession();
  });
  document.addEventListener('click', function (e) {
    if (!P.started || P.over || e.target.closest('button,a,input,.prog,.deep,.nav')) return;
    if (TOUCH) { if (e.clientX < innerWidth * 0.25) prev(); else next(); }
  });
  document.addEventListener('hp:lang', function () { if (P.started) render(true); else if (P.page === 'end') endScreen(); else goScreen(); if (P.page !== 'start') warm(); });

  /* ---------- start ---------- */
  function begin() {
    P.started = true; P.page = 'run'; P.t0 = Date.now();
    frame();
    warm();
    setTimeout(function () { H.Galaxy.catalogue(function (c) { P.cat = c; }); }, 900);
  }
  /* The letter models of the language on the screen are prepared before they are needed. */
  function warm() {
    setTimeout(function () { P.modelFor(X.lang); }, 300);
    setTimeout(function () { P.heldFor(X.lang); }, 1600);
  }
  P.demo = function (n) {
    P.sample = true; P.room = '0000';
    B.people(n || 42, 'prova').forEach(person);
    begin(); go(0);
  };
  function startLive() {
    X.api('/api/rooms', 'POST').then(function (r) { P.restored = true; begin(); connect(r.room, r.key); go(0); }).catch(function () { P.msg = X.ui('noServer'); goScreen(); });
  }
  function goScreen() {
    P.started = false;
    X.clear(app);
    topEl = progEl = viewEl = null;
    P.page = 'start';
    const s = X.store('hp.session'), ok = s && Date.now() - s.at < 9 * 3600e3, z = X.store('hp.last');
    const back = function () { begin(); connect(s.room, s.key); render(); };
    app.appendChild(el('div.cover', [D.night({}), el('div.tx', { style: { top: '9rem' } }, [
      el('h1', { style: { fontSize: '7.4rem' } }, X.t(C.APP.name)), el('p.sub', { style: { fontSize: '2rem' } }, X.t(C.APP.title)),
      el('div.go', { style: { position: 'static', padding: '2.6rem 0 0', color: '#17233A' } }, [
        P.msg ? el('p.note', P.msg) : null,
        el('button.btn.p', { id: 'live', onclick: startLive }, X.ui('start')),
        ok ? el('div.rowx', [el('button.btn', { id: 'back', onclick: back }, X.ui('back') + ': ' + X.ui('room') + ' ' + s.room), el('button.btn', { id: 'endopen', onclick: function () { P.askEnd = true; back(); } }, X.ui('endOpen'))]) : null,
        z && z.text && !(ok && s.room === z.room) ? el('button.btn', { id: 'last', onclick: function () { X.download(z.name, z.text); } }, X.ui('last') + ': ' + X.ui('room') + ' ' + z.room) : null,
        el('button.btn', { id: 'demo', onclick: function () { P.demo(); } }, X.ui('demo')),
        el('p.small', { style: { color: '#C9D2EE', maxWidth: '44rem' } }, X.ui('demoHint')),
        el('button.btn', { type: 'button', onclick: flip }, X.ui('other'))
      ])])]));
  }
  H.boot = function () {
    const q = new URLSearchParams(location.search);
    if (q.get('demo') != null) { P.speed = Number(q.get('speed')) || 0; P.demo(Number(q.get('demo')) || 42); if (q.get('sc')) { const i = P.scenes.findIndex(function (s) { return s.id === q.get('sc'); }); if (i >= 0) go(i, 0); for (let k = 0; k < (Number(q.get('st')) || 0); k++) { if (P.step === 0 && cur().act) { fill(cur().id); P.step = 1; } else P.step = Math.min(cur().steps, P.step + 1); } if (q.get('deep')) P.deepOpen = true; render(); } return; }
    goScreen();
  };
  P.go = go; P.next = next; P.prev = prev; P.fill = fill;
})(window);
