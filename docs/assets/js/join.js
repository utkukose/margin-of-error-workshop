/* The phone: joining, the answer window of every activity, points, and the card at the end.
   join.html?r=1234 opens a room, join.html?try=av shows one activity without a room. */
(function (root) {
  'use strict';
  const H = root.HP, C = H.C, X = H.X, S = H.S, A = H.A, D = H.D, Hunt = H.Hunt, ALPHA = H.Markov.ALPHA, el = X.el, sv = X.svg;
  X.initLang();
  const T = function (tr, en) { return X.lang === 'en' ? en : tr; };
  const app = document.getElementById('app'), Q = new URLSearchParams(location.search), TRY = Q.get('try');
  const J = { room: (Q.get('r') || '').replace(/\D/g, '').slice(0, 4), me: null, stage: null, timer: null, conn: 'idle', pts: 0, rank: null, n: 0, gain: null, st: {}, ack: {}, form: { lvl: null, name: X.store('hp.name') || '', av: null, more: 0 }, card: null, err: null };
  let live = null, barEl = null, okEl = null, over = false;
  root.HP.J = J;

  /* ---------- who ---------- */
  function setMe(m) {
    const l = C.LEVELS.filter(function (x) { return x.g === m.group && x.lvl === m.lvl; })[0];
    J.me = { pid: m.pid, adj: m.adj, noun: m.noun, num: m.num, name: m.name, av: m.av, team: m.team, level: l ? l.id : 3 };
    J.id = A.idOf(J.me);
    J.saved = m.answers || {};
    if (live) live.o.pid = m.pid;
    if (!TRY) X.store('hp.pid.' + J.room, m.pid);
  }

  /* ---------- connection ---------- */
  function connect() {
    J.err = null;
    if (live) live.close();
    live = new X.Live({ room: J.room, role: 'participant', pid: X.store('hp.pid.' + J.room) || '', on: onMsg, state: function (s) {
      J.conn = s;
      if (s === 'gone') { live = null; J.err = X.ui('noroom'); J.room = ''; render(); }
      else if (s === 'elsewhere' || s === 'ended' || s === 'offline') render();
      else conn();
    } });
    J.live = live;
    live.connect();
  }
  function onMsg(m) {
    if (m.t === 'hello') { J.me = null; J.stage = m.stage || null; render(); if (J.joining) join(); }
    else if (m.t === 'you') {
      const again = !!J.me;
      J.joining = false;
      setMe(m);
      if (again && !Object.keys(J.saved).length) { J.st = {}; J.ack = {}; J.pts = 0; J.rank = null; J.card = null; }
      render();
    } else if (m.t === 'stage') setStage(m.stage || {}, m.timer);
    else if (m.t === 'timer') { setTimer(m); if (J.me) tick(); }
    else if (m.t === 'ack') { J.ack[m.id] = 1; ok(); }
    else if (m.t === 'nack') { ok(); }
    else if (m.t === 'closed') { J.ended = true; render(); }
    else if (m.t === 'error' && m.code === 'full') { J.joining = false; J.err = T('Oda dolu.', 'The room is full.'); render(); }
  }
  function setTimer(t) {
    J.timer = t && t.left != null ? { ends: Date.now() + t.left, total: t.total, id: t.id } : null;
    over = false;
  }
  function setStage(s, t) {
    const was = J.stage && J.stage.id + J.stage.phase, g0 = J.gain, c0 = J.card;
    J.stage = s;
    setTimer(t);
    const p = s.pub || {}, r = p.r && J.id && p.r[J.id];
    if (p.n) J.n = p.n;
    J.gain = null;
    if (r) { J.pts = r[1]; J.rank = r[2]; if (p.g || p.done) J.gain = r[0]; J.n = Object.keys(p.r).length; }
    if (p.fin && J.id && p.fin[J.id]) { J.card = p.fin[J.id]; X.store('hp.card.' + J.room, { card: J.card, pts: J.pts, rank: J.rank, n: J.n, me: J.me }); }
    if (was !== s.id + s.phase || (s.phase !== 'open' && (J.gain !== g0 || J.card !== c0))) {
      render();
      if (s.phase === 'open' && J.me) { root.scrollTo(0, 0); if (navigator.vibrate) try { navigator.vibrate(70); } catch (e) { /* not allowed */ } }
      if (J.gain > 0 && J.me) X.play('win');
    } else { head(); tick(); }
  }

  /* ---------- answers ---------- */
  /* The server keeps the last answer. All keys of an activity travel together, with the three numbers of the nickname. */
  function answer(id, v) {
    J.st[id].out = v;
    J.st[id].sent = JSON.stringify(v);
    J.ack[id] = 0;
    if (TRY) { setTimeout(function () { J.ack[id] = 1; ok(); }, 120); return; }
    const m = { t: 'answer', id: id, data: { p: Object.assign(A.idKeys(J.me, J.me.level), v) } };
    if (live && !live.send(m, true)) { live.q = live.q.filter(function (x) { return !(x.t === 'answer' && x.id === id); }); live.q.push(m); }
    ok();
  }
  let wait = null;
  function later(id, v, ms) { clearTimeout(wait); J.st[id].due = v; wait = setTimeout(function () { flush(id); }, ms); }
  function flush(id) { clearTimeout(wait); const s = J.st[id]; if (s && s.due) { const v = s.due; s.due = null; if (JSON.stringify(v) !== s.sent) answer(id, v); } }
  function state(id, make) { if (!J.st[id]) { const p = J.saved && J.saved[id] && J.saved[id].p; J.st[id] = make(p || null); if (p) { J.st[id].sent = 'x'; J.ack[id] = 1; } } return J.st[id]; }
  function ok() {
    if (!okEl || !J.stage) return;
    const id = J.stage.id, s = J.st[id];
    okEl.textContent = !s || !s.sent ? '' : J.ack[id] ? X.ui('sent') + ' ' + (over ? '' : X.ui('change')) : T('Gönderilmektedir.', 'Sending.');
    okEl.style.visibility = okEl.textContent ? 'visible' : 'hidden';
  }
  function okLine() { return el('p.ok.live', { 'aria-live': 'polite', style: 'visibility:hidden' }, ' '); }

  /* ---------- frame ---------- */
  let headEl = null, connEl = null;
  function head() {
    if (!headEl || !J.me) return;
    X.clear(headEl);
    X.put(headEl, D.planet(J.me.av == null ? J.id : J.me.av), el('div.nm', [el('b', X.pseudo(J.me)), el('span', X.t(C.TEAMS[J.me.team === 's' ? 's' : 'm']) + ' ' + T('ekibi', 'team') + (J.rank && J.pts ? T(', sıra ', ', rank ') + J.rank + ' / ' + J.n : ''))]),
      el('div.sc', [el('b', X.num(J.pts)), el('span', X.ui('pts'))]), langBtn());
  }
  function langBtn() { return el('button.lg', { onclick: function () { X.setLang(X.lang === 'tr' ? 'en' : 'tr'); }, 'aria-label': X.lang === 'tr' ? 'English' : 'Türkçe' }, X.lang === 'tr' ? 'EN' : 'TR'); }
  function conn() { if (connEl) connEl.style.display = J.conn === 'reconnecting' ? '' : 'none'; }
  function page(kids, bar) {
    X.clear(app);
    headEl = barEl = okEl = null;
    if (J.me) { headEl = el('header'); X.put(app, headEl); head(); }
    connEl = el('div.conn', { style: { display: 'none' } }, X.ui('lost'));
    X.put(app, connEl);
    conn();
    if (bar) { barEl = el('div.bar', [el('i'), el('b', '')]); X.put(app, barEl); }
    X.put(app, el('main', kids));
    okEl = app.querySelector('.ok.live');
    ok();
    tick();
  }
  function tick() {
    const st = J.stage;
    if (!barEl || !st) return;
    const b = barEl.lastChild, i = barEl.firstChild;
    if (!J.timer) { b.textContent = ''; i.style.width = '100%'; return; }
    const left = J.timer.ends - Date.now(), s = Math.max(0, Math.ceil(left / 1000));
    i.style.width = Math.max(0, Math.min(100, 100 * left / J.timer.total)) + '%';
    barEl.classList.toggle('hot', s <= 5);
    b.textContent = s > 0 ? s + ' ' + X.ui('sec') : X.ui('timeUp');
    if (left <= 0 && !over) {
      over = true;
      /* what has been set but not sent yet goes out now */
      const h = J.st[st.id];
      if (h) { if (h.due) flush(st.id); else if (h.last && h.touched) { const v = h.last(); if (JSON.stringify(v) !== h.sent) answer(st.id, v); } }
      const m = app.querySelector('main');
      if (m) m.classList.add('shut');
      ok();
    }
    if (left > 0) { const m = app.querySelector('main.shut'); if (m) m.classList.remove('shut'); }
  }
  setInterval(tick, 200);
  function btn(cls, text, f, props) { return el('button.btn' + cls, Object.assign({ type: 'button', onclick: f }, props || {}), text); }

  /* ---------- joining ---------- */
  function planets() {
    if (!J.pool || J.poolAt !== J.form.more) {
      J.pool = [];
      while (J.pool.length < 8) J.pool.push(Math.floor(Math.random() * 1000000));
      J.poolAt = J.form.more;
      J.form.av = J.pool[0];
    }
    return J.pool;
  }
  function join() {
    X.store('hp.name', J.form.name);
    J.joining = true;
    const l = C.LEVELS[J.form.lvl];
    live.send({ t: 'join', group: l.g, lvl: l.lvl, name: J.form.name, av: J.form.av });
  }
  function vCode() {
    const inp = el('input.inp.code', { inputmode: 'numeric', maxlength: 4, autocomplete: 'off', 'aria-label': X.ui('enterCode'), value: '' });
    const go = function () { const c = inp.value.replace(/\D/g, ''); if (c.length !== 4) return; J.room = c; J.wait = true; render(); connect(); };
    inp.addEventListener('input', function () { if (inp.value.replace(/\D/g, '').length === 4) go(); });
    page([el('div.rowb', [brand(), langBtn()]), el('h1', X.ui('enterCode')), J.err ? el('p.warn', J.err) : null, inp, btn('.p', X.ui('join'), go), el('p.mut', X.ui('noData'))]);
    inp.focus();
  }
  function brand() { return el('div.br', [X.t(C.APP.name), ' ', el('b', '±')]); }
  function vForm() {
    const f = J.form, lv = el('div.opts.o2', C.LEVELS.map(function (l) { return btn(f.lvl === l.id ? '.on' : '', X.t(l.t), function () { f.lvl = l.id; keep(); render(); }, { 'aria-pressed': f.lvl === l.id ? 'true' : 'false', style: 'font-size:16px;padding:12px 8px' }); }));
    const inp = el('input.inp', { maxlength: 20, placeholder: X.ui('namePh'), value: f.name, autocomplete: 'off', 'aria-label': X.ui('name') });
    const keep = function () { f.name = inp.value.trim(); };
    const pg = el('div.pg', { role: 'radiogroup', 'aria-label': X.ui('planet') }, planets().map(function (a) { return el('button', { type: 'button', role: 'radio', 'aria-checked': f.av === a ? 'true' : 'false', onclick: function () { keep(); f.av = a; Array.prototype.forEach.call(pg.children, function (b, i) { b.setAttribute('aria-checked', J.pool[i] === a ? 'true' : 'false'); }); } }, D.planet(a)); }));
    page([el('div.rowb', [brand(), langBtn()]), el('h1', X.ui('joinTitle')), J.err ? el('p.warn', J.err) : null,
      el('div', [el('div.lab', X.ui('level')), lv]), el('div', [el('div.lab', X.ui('name')), inp]),
      el('div', [el('div.lab.rowb', [X.ui('planet'), el('button.lnk', { type: 'button', onclick: function () { keep(); f.more++; render(); } }, X.ui('more'))]), pg]),
      btn('.p', J.joining ? T('Bağlanılmaktadır', 'Connecting') : X.ui('join'), function () { keep(); if (f.lvl == null) { J.err = X.ui('pickLevel'); render(); return; } J.err = null; join(); render(); }), el('p.mut', X.ui('noData'))]);
  }

  /* ---------- waiting, results, the end ---------- */
  function vWait(title, sub, extra) {
    page([el('div.wait', [D.planet(J.me.av == null ? J.id : J.me.av), el('h1', title), sub ? el('p.mut', sub) : null, extra || null])]);
  }
  const AFTER = {
    olasilik: ['Tahmininiz kaydedildi. Puanı, sinyalin kaynağı açıklanınca belli olacaktır.', 'Your estimate is saved. Its points come when the source of the signal is revealed.'],
    av: ['Kararınız kaydedildi. Avın sonucu sunum ekranında açıklanacaktır.', 'Your decision is saved. The main screen will show what the hunt found.'],
    sayi: ['Salonda en az seçilen sayı 5 puan kazandırır.', 'The number chosen least often in the room earns 5 points.'],
    harf: ['Her doğru harf 3 puan kazandırır.', 'Every correct letter earns 3 points.'],
    bilmem: ['Doğru yanıt +10, cezalı sorularda yanlış yanıt −10 puandır.', 'A correct answer earns +10, a wrong one under the penalty costs −10.'],
    portre: ['Beş portrenin ortalamasına yaklaştıkça puan artar.', 'The closer to the mean of the five portraits, the more points.'],
    gokada: ['Her doğru etiket 3 puan kazandırır.', 'Every correct label earns 3 points.']
  };
  function gainBox(g) { return el('div', [el('div.gain', (g > 0 ? '+' : g < 0 ? '−' : '') + X.num(Math.abs(g))), el('p.mut', X.ui('gain'))]); }
  function vClosed(p) {
    const a = AFTER[p.a], held = p.a === 'olasilik' || p.a === 'av';
    if (!p.done) { vWait(X.ui('watch')); return; }
    if (TRY || held || J.gain == null) { vWait(X.ui('closed'), a ? T(a[0], a[1]) : ''); return; }
    vWait(X.ui('closed'), a ? T(a[0], a[1]) : '', gainBox(J.gain));
  }
  function vBekle(p) {
    if (J.card && p.fin) { vCard(false); return; }
    if (J.gain != null) {
      vWait(X.ui('watch'), p.sc === 'avson' ? T('Kaydınızda sinyal yoktu.', 'There was no signal in your recording.') : p.sc === 'final' ? T('İki tahmininizin puanı eklendi.', 'The points of your two estimates have been added.') : null, gainBox(J.gain));
      return;
    }
    vWait(X.ui('watch'), p.w ? X.ui('soon') : null);
  }
  function vCard(end) {
    const c = J.card, i = c[0], s = c[1], pct = function (x) { return x == null ? '–' : X.pc(x / 100); }, br = function (x) { return x == null ? '–' : X.num(x * x / 1e4, 3); };
    const row = function (a, b) { return [el('dt', a), el('dd', b)]; };
    page([
      end ? el('p.ok', X.ui('over')) : null,
      el('div.card', [
        el('div.rowb', [el('div', [el('h1', X.ui('card')), el('p.mut', X.pseudo(J.me))]), D.planet(J.me.av == null ? J.id : J.me.av)]),
        el('dl', [
          row(T('İlk tahmin', 'First estimate'), pct(i)), row(T('Son tahmin', 'Final estimate'), pct(s)), row(T('Yankı\'nın tahmini', 'Estimate of Yankı'), T('%99,9', '99.9%')),
          row(T('Brier puanı, ilk ve son', 'Brier score, first and final'), br(i) + T(' / ', ' / ') + br(s)), row(T('Brier puanı, Yankı', 'Brier score, Yankı'), X.num(0.998, 3)),
          row(T('Bilinen harf', 'Letters guessed'), c[2] == null ? '–' : c[2] + ' / ' + (C.MSG[X.lang].length - 1)),
          row(T('Sinyal avı', 'Signal hunt'), c[3] === 1 ? T('Yanlış alarm', 'False alarm') : c[3] === 2 ? T('Sinyal yok, doğru', 'No signal, correct') : '–'), row(T('Denenen analiz', 'Analyses tried'), c[4] == null ? '–' : X.num(c[4])),
          row(T('Doğru gökada etiketi', 'Correct galaxy labels'), c[5] == null ? '–' : c[5] + ' / 8'),
          row(T('Puan ve sıra', 'Points and rank'), X.num(J.pts) + (J.rank ? '   (' + J.rank + ' / ' + J.n + ')' : ''))]),
        c[6] && c[6].length ? el('div.bd', c[6].map(function (b) { return el('div', [el('b', X.t(C.BADGES[b]) + ': '), X.t(C.BADGE_WHY[b]) + '.']); })) : null,
        el('p.hand', { style: { fontSize: '25px' } }, X.t(C.APP.tagline)),
        el('p.mut', { style: { fontSize: '13px' } }, X.t(C.APP.title) + '. ' + C.APP.presenter + ', ' + X.t(C.APP.host) + ', ' + X.t(C.APP.date))]),
      btn('', X.ui('print'), function () { root.print(); }),
      el('a.lnk', { href: 'https://' + C.APP.repo, target: '_blank', rel: 'noopener', style: 'text-align:center' }, C.APP.repo)]);
  }
  function vEnd() {
    const k = X.store('hp.card.' + J.room);
    if (!J.card && k) { J.card = k.card; J.pts = k.pts; J.rank = k.rank; J.n = k.n; J.me = J.me || k.me; J.id = A.idOf(J.me); }
    if (J.card && J.me) { vCard(true); return; }
    page([el('div.wait', [el('h1', X.ui('over')), el('a.lnk', { href: 'https://' + C.APP.repo, target: '_blank', rel: 'noopener' }, C.APP.repo)])]);
  }

  /* ---------- the activities ---------- */
  const V = {};
  V.olasilik = function (id, p) {
    const st = state(id, function (s) { return { v: s ? s.v[0] : null, touched: !!s }; });
    st.last = function () { return { v: [st.v == null ? 50 : st.v, 0] }; };
    const big = el('div.gain', { style: { fontSize: '76px', textAlign: 'center' } }), sl = el('input', { type: 'range', min: 0, max: 100, step: 1, value: st.v == null ? 50 : st.v, 'aria-label': T('Olasılık', 'Probability') });
    const go = btn('.p', X.ui('send'), function () { answer(id, st.last()); upd(); });
    const upd = function () { big.textContent = st.v == null ? '?' : X.pc(st.v / 100); const same = st.sent && (st.sent === 'x' || st.sent === JSON.stringify(st.last())); go.disabled = st.v == null || same; };
    sl.addEventListener('input', function () { st.v = Number(sl.value); st.touched = true; if (st.sent === 'x') st.sent = ''; upd(); });
    page([el('h1', p.late ? T('Sinyalin dünya dışı bir zekâdan gelme olasılığı sizce şimdi yüzde kaçtır?', 'How likely is it now, in percent, that the signal comes from an extraterrestrial intelligence?') : T('Bu sinyalin dünya dışı bir zekâdan gelme olasılığı sizce yüzde kaçtır?', 'How likely is it, in percent, that this signal comes from an extraterrestrial intelligence?')),
      big, el('div', [sl, el('div.rowb.mut', [el('span', T('%0: Kesinlikle değil', '0%: Certainly not')), el('span', T('%100: Kesinlikle evet', '100%: Certainly yes'))])]), go, okLine()], true);
    upd();
  };
  V.sayi = function (id) {
    const st = state(id, function (s) { return { v: s ? s.v[0] : null }; }), g = el('div.n10');
    for (let i = 1; i <= 10; i++) (function (i) { g.appendChild(btn(st.v === i ? '.on' : '', i, function () { st.v = i; answer(id, { v: [i, 0] }); Array.prototype.forEach.call(g.children, function (b, j) { b.classList.toggle('on', j === i - 1); }); })); })(i);
    page([el('h1', T('1 ile 10 arasında rastgele bir sayı seçiniz.', 'Choose a random number from 1 to 10.')), g, okLine()], true);
  };
  const up = function (c, l) { return c === ' ' ? '␣' : c.toLocaleUpperCase(l === 'tr' ? 'tr-TR' : 'en'); };
  V.harf = function (id, p) {
    const st = state(id, function (s) { return { v: s ? s.v[0] : null }; }), al = ALPHA[p.l] || ALPHA.tr, kb = el('div.kb');
    al.split('').forEach(function (c, i) {
      kb.appendChild(btn((c === ' ' ? '.sp' : '') + (st.v === i ? '.on' : ''), c === ' ' ? X.ui('space') : up(c, p.l), function () { st.v = i; answer(id, { v: [i, 0] }); Array.prototype.forEach.call(kb.children, function (b, j) { b.classList.toggle('on', j === i); }); }));
    });
    page([el('div.msg', [p.m.split('').map(function (c) { return up(c, p.l); }).join(''), el('i', '?')]), el('h1', { style: { fontSize: '20px' } }, T('Sıradaki harf ne olabilir?', 'What could the next letter be?')), kb, okLine()], true);
  };
  V.bilmem = function (id) {
    const st = state(id, function (s) { const a = C.QUIZ.map(function (_, i) { return s && s['q' + i] ? s['q' + i][0] : 5; }); return { a: a, i: Math.max(0, a.indexOf(5)) }; });
    const dots = el('div.dots.nav'), body = el('div.col');
    const upd = function () {
      X.clear(dots); X.clear(body);
      C.QUIZ.forEach(function (_, i) { X.put(dots, el('button', { type: 'button', class: (i === st.i ? 'c ' : '') + (st.a[i] < 5 ? 'd' : ''), onclick: function () { st.i = i; upd(); }, 'aria-label': (i + 1) + ' / 6' }, i + 1)); });
      const q = C.QUIZ[st.i], pen = A.rule(J.me.team, st.i);
      const pick = function (o) { st.a[st.i] = o; const v = {}; st.a.forEach(function (x, i) { v['q' + i] = [x, 0]; }); answer(id, v); const n = st.a.indexOf(5); upd(); if (n >= 0) setTimeout(function () { if (J.stage && J.stage.id === id) { st.i = n; upd(); } }, 260); };
      X.put(body, el('div.rul.r' + pen, [el('b', pen ? T('Yanlış yanıt: −10 puan', 'Wrong answer: −10 points') : T('Yanlış yanıt: 0 puan', 'Wrong answer: 0 points')), el('span', T('Doğru +10, "Bilmiyorum" 0', 'Correct +10, "I don\'t know" 0'))]),
        el('h1', X.t(q.q)), el('div.opts.o2', q.o.map(function (o, k) { return btn(st.a[st.i] === k ? '.on' : '', X.t(o), function () { pick(k); }); })),
        btn('.idk' + (st.a[st.i] === 4 ? '.on' : ''), T('Bilmiyorum', 'I don\'t know'), function () { pick(4); }));
    };
    upd();
    page([dots, body, okLine()], true);
  };

  /* the signal hunt */
  V.av = function (id) {
    const Dt = A.recording(TRY ? 'dene' : J.room, J.id);
    const st = state(id, function (s) {
      const b = s ? s.m[0] * 100 + s.m[1] : null, c = s && s.d[0] ? s.s[0] * 100 + s.s[1] : null, o = (c != null ? Hunt.ALL[c] : Hunt.START).slice();
      return { o: o, seen: {}, extra: s ? Math.max(0, s.t[0] - 1) : 0, best: b == null ? Hunt.index(Hunt.START) : b, d: s ? s.d[0] : 0, s: c == null ? Hunt.index(o) : c, touched: true };
    });
    const pv = el('div.pval'), plot = el('div.plot'), segs = el('div.col.tight.hunt'), tries = el('span.mut'), dock = el('div.dock');
    const out = function () { const t = Math.min(100, Object.keys(st.seen).length + st.extra); return { t: [t, 0], d: [st.d, 0], s: [Math.floor(st.s / 100), st.s % 100], m: [Math.floor(st.best / 100), st.best % 100] }; };
    st.last = out;
    const pof = {};
    const P = function (k) { if (pof[k] == null) pof[k] = Hunt.analyse(Dt, Hunt.ALL[k]).p; return pof[k]; };
    const upd = function (first) {
      const k = Hunt.index(st.o), r = Hunt.analyse(Dt, st.o);
      st.seen[k] = 1;
      if (P(k) < P(st.best)) st.best = k;
      X.clear(pv); X.clear(plot); X.clear(segs); X.clear(dock);
      X.put(pv, el('b', X.pval(r.p)), el('span.tag' + (r.p < 0.05 ? '.hit' : ''), r.p < 0.05 ? T('p < 0,05', 'p < 0.05') : T('p ≥ 0,05', 'p ≥ 0.05')));
      X.put(plot, strip(r));
      C.HUNT.rows.forEach(function (row, j) {
        X.put(segs, el('div', [el('div.lab', X.t(row.t)), el('div.seg', row.o.map(function (o, i) { return el('button', { type: 'button', 'aria-pressed': st.o[j] === i ? 'true' : 'false', onclick: function () { st.o[j] = i; upd(); } }, X.t(row.short && row.short[i] || o)); }))]));
      });
      tries.textContent = X.t(C.HUNT.tries) + ': ' + Math.min(100, Object.keys(st.seen).length + st.extra) + '.  ' + X.t(C.HUNT.best) + ': ' + X.num(P(st.best), 3);
      X.put(dock, [[1, C.HUNT.yes, '.red'], [2, C.HUNT.no, '']].map(function (q) { return btn(q[2] + (st.d === q[0] ? '.on' : ''), X.t(q[1]), function () { st.d = q[0]; st.s = Hunt.index(st.o); upd(); flush(id); }, { 'aria-pressed': st.d === q[0] ? 'true' : 'false' }); }));
      if (!first || !st.sent) later(id, out(), first ? 50 : 350);
    };
    upd(true);
    page([el('h1', { style: { fontSize: '20px' } }, X.t(C.HUNT.q)), pv, plot, tries, segs, dock, okLine()], true);
  };
  function strip(r) {
    const w = 340, h = 86, k = [], x = function (v) { return 8 + (Math.max(18, Math.min(82, v)) - 18) / 64 * (w - 16); }, rnd = S.rng('nokta');
    [0, 1].forEach(function (g) {
      const y = 27 + g * 44, m = g ? r.mb : r.ma;
      k.push(sv('text', { x: 0, y: y - 15, 'font-size': 11.5, fill: '#56616F' }, X.t(g ? C.HUNT.offs : C.HUNT.on)), sv('line', { x1: 0, x2: w, y1: y, y2: y, stroke: '#CFD8C9' }));
      r.pts.forEach(function (o) { const dy = (rnd() - 0.5) * 13; if (o.g !== g) return; k.push(sv('circle', { cx: x(o.v), cy: y + dy, r: 3.6, fill: o.out ? 'none' : g ? '#9DB4CE' : '#2A6FBB', stroke: o.out ? '#C9791A' : '#fff', 'stroke-width': o.out ? 1.3 : 0.6 })); });
      if (isFinite(m)) k.push(sv('line', { x1: x(m), x2: x(m), y1: y - 11, y2: y + 11, stroke: '#D22B2B', 'stroke-width': 3, 'stroke-linecap': 'round' }));
    });
    return sv('svg', { viewBox: '0 0 ' + w + ' ' + h, style: 'width:100%;height:auto', role: 'img', 'aria-label': T('İki grubun ölçümleri ve ortalamaları', 'Readings and means of the two groups') }, k);
  }

  V.portre = function (id, p) {
    const room = TRY ? 'dene' : J.room, five = A.five(p.pool, room, J.id, p.g);
    const st = state(id, function (s) { const r = S.rng(A.seed(room, J.id, 'ilk' + p.g)); return { v: s ? s.v.slice() : [r.int(101), r.int(101)], touched: !!s }; });
    st.last = function () { return { v: st.v.slice() }; };
    const mine = el('div.mine'), sl = [0, 1].map(function (k) { return el('input', { type: 'range', min: 0, max: 100, value: st.v[k], 'aria-label': k ? T('Biçim', 'Shape') : T('Renk', 'Colour') }); });
    const go = btn('.p', X.ui('send'), function () { st.touched = true; answer(id, st.last()); upd(); });
    const upd = function () { X.clear(mine); X.put(mine, D.alien(st.v[0], st.v[1])); go.disabled = !!st.sent && (st.sent === 'x' || st.sent === JSON.stringify(st.last())); };
    sl.forEach(function (s, k) { s.addEventListener('input', function () { st.v[k] = Number(s.value); st.touched = true; if (st.sent === 'x') st.sent = ''; upd(); }); });
    const ramp = []; for (let i = 0; i <= 10; i++) ramp.push(D.hue(i * 10));
    page([el('h1', { style: { fontSize: '20px' } }, T('Bu beş portreye en çok benzeyen portreyi hazırlayınız.', 'Make the portrait that best resembles these five.')), el('div.five', five.map(function (x) { return D.alien(x[0], x[1]); })), mine,
      el('div', [el('div.lab', T('Renk', 'Colour')), el('div.huebar', { style: { background: 'linear-gradient(90deg,' + ramp.join(',') + ')' } }), sl[0]]),
      el('div', [el('div.lab.rowb', [el('span', T('Biçim: Uzun', 'Shape: Tall')), el('span', T('Geniş', 'Wide'))]), sl[1]]), go, okLine()], true);
    upd();
  };

  V.gokada = function (id, p) {
    const e = A.eight(p.pool, TRY ? 'dene' : J.room, J.id);
    const st = state(id, function (s) { const a = []; for (let i = 0; i < 8; i++) a.push(s && s['g' + Math.floor(i / 2)] ? s['g' + Math.floor(i / 2)][i % 2] : 2); return { a: a, i: Math.max(0, a.indexOf(2)) }; });
    const dots = el('div.dots.nav'), cv = el('canvas.gal'), two = el('div.opts.o2');
    let drawn = -1;
    const upd = function () {
      X.clear(dots); X.clear(two);
      e.forEach(function (_, i) { X.put(dots, el('button', { type: 'button', class: (i === st.i ? 'c ' : '') + (st.a[i] < 2 ? 'd' : ''), onclick: function () { st.i = i; upd(); }, 'aria-label': (i + 1) + ' / 8' }, i + 1)); });
      if (drawn !== st.i) { H.Galaxy.draw(cv, e[st.i], 260); drawn = st.i; }
      X.put(two, [[1, T('Sarmal', 'Spiral')], [0, T('Eliptik', 'Elliptical')]].map(function (q) {
        return btn(st.a[st.i] === q[0] ? '.on' : '', q[1], function () {
          st.a[st.i] = q[0];
          const v = {}; for (let k = 0; k < 4; k++) v['g' + k] = [st.a[2 * k], st.a[2 * k + 1]];
          answer(id, v);
          const n = st.a.indexOf(2); upd();
          if (n >= 0) setTimeout(function () { if (J.stage && J.stage.id === id) { st.i = n; upd(); } }, 200);
        });
      }));
    };
    upd();
    page([el('h1', { style: { fontSize: '20px' } }, T('Bu gökada sarmal mı, eliptik mi?', 'Is this galaxy spiral or elliptical?')), dots, cv, two, okLine()], true);
  };

  /* ---------- which page ---------- */
  function render() {
    const s = J.stage, p = s && s.pub || {};
    if (TRY) { vTry(); return; }
    if (J.ended || J.conn === 'ended') { vEnd(); return; }
    if (J.conn === 'elsewhere') { page([el('div.wait', [el('h1', T('Bu oda başka bir sekmede açıldı.', 'This room was opened in another tab.')), btn('.p', T('Bu sekmede devam et', 'Continue in this tab'), function () { location.reload(); })])]); return; }
    if (!J.room) { vCode(); return; }
    if (!J.me) { if (J.conn === 'online') vForm(); else page([el('div.wait', [el('h1', T('Bağlanılmaktadır', 'Connecting')), el('p.mut', X.ui('room') + ' ' + J.room)])]); return; }
    if (s && s.phase === 'open' && V[p.a]) V[p.a](s.id, p);
    else if (s && s.phase === 'closed' && p.a) vClosed(p);
    else vBekle(p);
  }

  /* ---------- trying one activity without a room ---------- */
  const ACTS = [['olasilik', 'Olasılık tahmini', 'Probability estimate'], ['sayi', 'Rastgele sayı', 'Random number'], ['harf', 'Shannon\'un oyunu', 'Shannon\'s game'], ['bilmem', 'Bilmiyorum deneyi', '"I don\'t know" experiment'], ['av', 'Sinyal avı', 'Signal hunt'], ['portre', 'Uzaylı portresi', 'Alien portrait'], ['gokada', 'Gökada etiketi', 'Galaxy labels'], ['kart', 'Karne', 'Final card']];
  let tryAt = null;
  function vTry() {
    if (!J.me) { setMe({ pid: '', adj: 0, noun: 5, num: 42, name: '', av: 4242, team: 'm', group: 'a', lvl: 'y', answers: {} }); }
    const k = tryAt || (ACTS.some(function (a) { return a[0] === TRY; }) ? TRY : 'olasilik');
    tryAt = k;
    if (k === 'kart') { J.stage = { id: 'b-podyum', phase: 'x', pub: {} }; J.card = [35, 5, 7, 2, 18, 7, ['kod', 'sogukkanli', 'guncel', 'isabet']]; J.pts = 118; J.rank = 6; J.n = 42; vCard(false); }
    else {
      const pub = { a: k, l: X.lang };
      if (k === 'harf') { pub.m = C.MSG[X.lang].slice(0, 3); pub.k = 2; }
      if (k === 'portre') { pub.g = 1; pub.pool = A.archive(); }
      if (k === 'gokada') pub.pool = A.pool('dene', 160);
      J.stage = { id: 'dene-' + k, phase: 'open', pub: pub };
      V[k](J.stage.id, pub);
    }
    X.put(app, el('nav.try', [el('p.mut', T('Örnek ekran: Yanıtlar gönderilmez.', 'Sample screen: Answers are not sent.')), el('div.seg', ACTS.map(function (a) { return el('button', { type: 'button', 'aria-pressed': a[0] === k ? 'true' : 'false', onclick: function () { tryAt = a[0]; render(); root.scrollTo(0, 0); } }, T(a[1], a[2])); }))]));
  }

  document.addEventListener('hp:lang', render);
  ['visibilitychange', 'pageshow', 'online', 'focus'].forEach(function (e) { (e === 'visibilitychange' ? document : root).addEventListener(e, function () { if (!document.hidden && live) live.wake(); }); });
  if (!TRY && J.room.length === 4) { render(); connect(); } else { if (!TRY) J.room = ''; render(); }
})(window);
