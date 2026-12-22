/* Shared helpers: language, page elements, numbers, QR code, sound and the live connection. */
(function (root) {
  'use strict';
  const H = root.HP, C = H.C, L = C.L;
  const X = {};

  /* ---------- language ---------- */
  X.lang = 'tr';
  X.t = function (v) { return v == null ? '' : typeof v === 'object' && !Array.isArray(v) && 'tr' in v ? v[X.lang] : String(v); };
  X.ui = function (k) { return X.t(C.UI[k]); };
  X.setLang = function (l) {
    X.lang = l === 'en' ? 'en' : 'tr';
    X.store('hp.lang', X.lang);
    document.documentElement.lang = X.lang;
    document.title = X.t(C.APP.name);
    document.dispatchEvent(new CustomEvent('hp:lang'));
  };
  X.initLang = function () {
    const q = new URLSearchParams(location.search).get('lang'), s = X.store('hp.lang');
    X.lang = (q || s) === 'en' ? 'en' : 'tr';
    document.documentElement.lang = X.lang;
    document.title = X.t(C.APP.name);
  };

  /* ---------- page elements ---------- */
  function add(e, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(e, x); }); return; }
    e.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
  /* el('p.lead', {props}, children) */
  X.el = function (tag, props, kids) {
    const m = tag.split('.'), e = document.createElement(m[0] || 'div');
    if (m.length > 1) e.className = m.slice(1).join(' ');
    if (props && (typeof props !== 'object' || Array.isArray(props) || props.nodeType)) { kids = props; props = null; }
    if (props) Object.keys(props).forEach(function (k) {
      const v = props[k];
      if (v == null || v === false) return;
      if (k === 'html') e.innerHTML = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'style' && typeof v === 'object') Object.keys(v).forEach(function (s) { if (s.slice(0, 2) === '--') e.style.setProperty(s, v[s]); else e.style[s] = v[s]; });
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else if (k === 'class') e.className = (e.className ? e.className + ' ' : '') + v;
      else e.setAttribute(k, v === true ? '' : v);
    });
    add(e, kids);
    return e;
  };
  /* append that skips null and flattens lists */
  X.put = function (n) { add(n, Array.prototype.slice.call(arguments, 1)); return n; };
  X.clear = function (n) { while (n && n.firstChild) n.removeChild(n.firstChild); return n; };
  X.svg = function (tag, attrs, kids) {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] != null) e.setAttribute(k, attrs[k]); });
    add(e, kids);
    return e;
  };
  X.still = function () { return root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  /* ---------- numbers ---------- */
  X.num = function (v, d) {
    if (v == null || !isFinite(v)) return '–';
    const s = Math.abs(v).toFixed(d || 0).split('.');
    s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, X.lang === 'tr' ? '.' : ',');
    return (v < 0 && Number(Math.abs(v).toFixed(d || 0)) !== 0 ? '−' : '') + s.join(X.lang === 'tr' ? ',' : '.');
  };
  X.pc = function (v, d) { const s = X.num(100 * v, d || 0); return X.lang === 'tr' ? (s[0] === '−' ? '−%' + s.slice(1) : '%' + s) : s + '%'; };
  X.pval = function (p) { return p < 0.001 ? (X.lang === 'tr' ? 'p < 0,001' : 'p < 0.001') : 'p = ' + X.num(p, 3); };
  X.ref = function () {
    const a = Array.prototype.slice.call(arguments).map(function (k) { return C.REF_NO[k]; }).sort(function (x, y) { return x - y; });
    return X.el('span.ref', { title: X.ui('refs') }, '[' + a.join(', ') + ']');
  };
  X.pseudo = function (p) {
    if (!p) return '';
    if (p.name && !X.hideNames) return p.name;
    return X.t(C.PSEUDO.adj[p.adj % 16]) + ' ' + X.t(C.PSEUDO.noun[p.noun % 16]) + ' ' + p.num;
  };

  /* ---------- storage ---------- */
  X.store = function (key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || 'null');
      if (val === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
    return val;
  };

  /* ---------- addresses and QR ---------- */
  const CFG = root.HP_CONFIG || {};
  /* The pages use the server that they come from. Pages opened from GitHub Pages or from a folder use the address in config.js. */
  X.liveBase = function () {
    const q = new URLSearchParams(location.search).get('server'), away = location.protocol === 'file:' || /\.github\.io$/.test(location.hostname);
    return (q || (away ? CFG.liveServer : location.origin) || '').replace(/\/$/, '');
  };
  X.appBase = function () { return location.origin + location.pathname.replace(/[^/]*$/, ''); };
  X.joinUrl = function (room) {
    const q = new URLSearchParams(location.search).get('server');
    return X.appBase() + 'join.html?r=' + room + (X.lang === 'en' ? '&lang=en' : '') + (q ? '&server=' + encodeURIComponent(q) : '');
  };
  X.qr = function (text) {
    const q = root.qrcode(0, 'M');
    q.addData(text); q.make();
    const n = q.getModuleCount();
    let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += 'M' + c + ' ' + r + 'h1v1h-1z';
    return X.svg('svg', { viewBox: '-2 -2 ' + (n + 4) + ' ' + (n + 4), class: 'qr', role: 'img', 'aria-label': text, 'shape-rendering': 'crispEdges' },
      [X.svg('rect', { x: -2, y: -2, width: n + 4, height: n + 4, fill: '#fff' }), X.svg('path', { d: d, fill: '#101733' })]);
  };

  /* One analysis of the signal hunt: two rows of dots with their means. The phones and the projector draw it the same way. */
  X.strip = function (r) {
    const w = 340, h = 86, k = [], x = function (v) { return 8 + (Math.max(18, Math.min(82, v)) - 18) / 64 * (w - 16); }, rnd = H.S.rng('nokta');
    [0, 1].forEach(function (g) {
      const y = 27 + g * 44, m = g ? r.mb : r.ma;
      k.push(X.svg('text', { x: 0, y: y - 15, 'font-size': 11.5, fill: '#56616F' }, X.t(g ? C.HUNT.offs : C.HUNT.on)), X.svg('line', { x1: 0, x2: w, y1: y, y2: y, stroke: '#CFD8C9' }));
      r.pts.forEach(function (o) { const dy = (rnd() - 0.5) * 13; if (o.g !== g) return; k.push(X.svg('circle', { cx: x(o.v), cy: y + dy, r: 3.6, fill: o.out ? 'none' : g ? '#9DB4CE' : '#2A6FBB', stroke: o.out ? '#C9791A' : '#fff', 'stroke-width': o.out ? 1.3 : 0.6 })); });
      if (isFinite(m)) k.push(X.svg('line', { x1: x(m), x2: x(m), y1: y - 11, y2: y + 11, stroke: '#D22B2B', 'stroke-width': 3, 'stroke-linecap': 'round' }));
    });
    return X.svg('svg', { viewBox: '0 0 ' + w + ' ' + h, style: 'width:100%;height:auto', role: 'img', 'aria-label': X.lang === 'en' ? 'Readings and means of the two groups' : 'İki grubun ölçümleri ve ortalamaları' }, k);
  };
  X.download = function (name, text) {
    const a = X.el('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
  };

  /* ---------- live connection ---------- */
  function Live(o) { this.o = o; this.tries = 0; this.q = []; this.state = 'idle'; }
  Live.prototype.connect = function () {
    const self = this, o = this.o, base = X.liveBase();
    if (!base) { this.set('offline'); return; }
    const url = base.replace(/^http/, 'ws') + '/ws?room=' + encodeURIComponent(o.room) + '&role=' + o.role + (o.key ? '&key=' + encodeURIComponent(o.key) : '') + (o.pid ? '&pid=' + encodeURIComponent(o.pid) : '');
    let ws;
    try { ws = new WebSocket(url); } catch (e) { this.retry(); return; }
    this.ws = ws;
    ws.onopen = function () { if (self.ws !== ws) return; self.tries = 0; self.heard = Date.now(); self.set('online'); self.q.splice(0).forEach(function (m) { self.send(m); }); };
    ws.onmessage = function (ev) {
      let m;
      try { m = JSON.parse(ev.data); } catch (e) { return; }
      self.heard = Date.now();
      if (m.t === 'pong') return;
      if (m.t === 'error' && (m.code === 'noroom' || m.code === 'badkey')) self.stop = 'gone';
      if (m.t === 'closed') self.stop = 'ended';
      o.on(m);
    };
    ws.onclose = function (ev) {
      if (self.ws !== ws) return;
      self.ws = null;
      if (ev && ev.code === 4000) self.stop = 'elsewhere';   /* the same phone opened the room in another tab */
      if (self.stop) { self.set(self.stop); return; }
      self.set('reconnecting'); self.retry();
    };
    if (!this.ping) this.ping = setInterval(function () { if (self.ws && self.ws.readyState === 1 && Date.now() - self.heard > 50000) self.renew(); else self.send({ t: 'ping' }, true); }, 20000);
  };
  Live.prototype.retry = function () {
    const self = this;
    this.tries++;
    clearTimeout(this.again);
    this.again = setTimeout(function () { if (!self.stop && !self.ws) self.connect(); }, Math.min(7000, 500 * Math.pow(1.7, this.tries)));
  };
  /* The line looks open but nothing comes through: start again. */
  Live.prototype.renew = function () {
    const old = this.ws;
    clearTimeout(this.again); clearTimeout(this.check);
    this.ws = null; this.tries = 0;
    if (old) try { old.close(); } catch (e) { /* already gone */ }
    if (this.stop) return;
    this.set('reconnecting'); this.connect();
  };
  /* A phone that wakes up reconnects at once, and asks for a sign of life when the line still looks open. */
  Live.prototype.wake = function () {
    const self = this, ws = this.ws, t = Date.now();
    if (this.stop) return;
    if (!ws) { this.renew(); return; }
    if (ws.readyState !== 1) return;
    this.send({ t: 'ping' }, true);
    clearTimeout(this.check);
    this.check = setTimeout(function () { if (self.ws === ws && self.heard < t) self.renew(); }, 2500);
  };
  Live.prototype.set = function (s) { this.state = s; if (this.o.state) this.o.state(s); };
  Live.prototype.send = function (m, drop) {
    if (this.ws && this.ws.readyState === 1) { this.ws.send(JSON.stringify(m)); return true; }
    if (!drop) this.q.push(m);
    return false;
  };
  Live.prototype.close = function () { this.stop = 'ended'; clearInterval(this.ping); if (this.ws) this.ws.close(); };
  X.Live = Live;
  X.api = function (path, method) {
    const base = X.liveBase();
    if (!base) return Promise.reject(new Error('no server'));
    const ctl = new AbortController(), tm = setTimeout(function () { ctl.abort(); }, 7000);
    return fetch(base + path, { method: method || 'GET', signal: ctl.signal }).then(function (r) { clearTimeout(tm); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  };

  /* ---------- sound: synthesised, no files ---------- */
  let ac = null, out = null, mute = X.store('hp.mute') === 1;
  function ctx() {
    if (!ac) { const K = root.AudioContext || root.webkitAudioContext; if (!K) return null; ac = new K(); out = ac.createGain(); out.gain.value = 0.42; out.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function tone(f, t, d, type, g, f2) {
    const o = ac.createOscillator(), v = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g, t + 0.012); v.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(v); v.connect(out); o.start(t); o.stop(t + d + 0.03);
  }
  const SND = {
    pop: function (t) { tone(520, t, 0.1, 'sine', 0.2, 880); },
    tick: function (t) { tone(1500, t, 0.03, 'square', 0.035); },
    end: function (t) { tone(300, t, 0.35, 'triangle', 0.2, 200); },
    show: function (t) { tone(740, t, 0.3, 'sine', 0.16); tone(1110, t + 0.08, 0.4, 'sine', 0.12); },
    signal: function (t) { [0, 0.16, 0.32].forEach(function (d) { tone(1420, t + d, 0.1, 'sine', 0.12, 980); }); },
    ding: function (t) { tone(1760, t, 1.1, 'sine', 0.24); tone(3520, t, 0.7, 'sine', 0.07); },
    win: function (t) { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, t + i * 0.12, i === 3 ? 0.7 : 0.16, 'triangle', 0.16); }); }
  };
  X.play = function (n) { if (mute) return; const c = ctx(); if (!c) return; try { SND[n](c.currentTime + 0.01); } catch (e) { /* no audio */ } };
  X.mute = function () { mute = !mute; X.store('hp.mute', mute ? 1 : 0); if (!mute) X.play('show'); return mute; };
  X.muted = function () { return mute; };
  ['pointerdown', 'keydown'].forEach(function (e) { root.addEventListener(e, function () { if (!mute) ctx(); }, { passive: true, once: true }); });

  H.X = X;
})(window);
