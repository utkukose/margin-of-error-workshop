/* The scenes of the projector, first half: opening, reading the message, how sure. */
(function (root) {
  'use strict';
  const H = root.HP, P = H.P, SC = H.SC;
  if (!P) return;
  const C = H.C, X = H.X, S = H.S, A = H.A, D = H.D, L = C.L, el = X.el, sv = X.svg, at = P.at;
  const T = function (tr, en) { return X.lang === 'en' ? en : tr; };
  const R = X.ref;
  const U = H.U = {};

  /* ---------- chart helpers: 10 units are 1 rem ---------- */
  U.ch = function (w, h, kids, label) { return sv('svg', { viewBox: '0 0 ' + w * 10 + ' ' + h * 10, class: 'ch', style: 'width:' + w + 'rem;height:' + h + 'rem;max-width:100%;overflow:visible', role: 'img', 'aria-label': label || '' }, kids); };
  U.tx = function (x, y, s, o) { return sv('text', Object.assign({ x: x, y: y, 'font-size': 13 }, o || {}), String(s)); };
  U.ln = function (x1, y1, x2, y2, o) { return sv('line', Object.assign({ x1: x1, y1: y1, x2: x2, y2: y2, stroke: '#CFD8C9', 'stroke-width': 1 }, o || {})); };
  U.rc = function (x, y, w, h, f, o) { return sv('rect', Object.assign({ x: x, y: y, width: Math.max(0, w), height: Math.max(0, h), fill: f }, o || {})); };
  U.ci = function (x) { return function (a, b) { return a; }; };
  U.pcs = function (v) { return X.pc(v / 100); };
  U.path = function (pts) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(''); };
  const ch = U.ch, tx = U.tx, ln = U.ln, rc = U.rc;
  U.say = function (text, mood, talk) { return el('div.say' + (talk ? '.talk' : ''), [D.yanki('', mood), el('p', text)]); };
  U.range = function (lo, hi, d) { return X.lang === 'tr' ? X.num(lo, d) + ' ile ' + X.num(hi, d) + ' arası' : X.num(lo, d) + ' to ' + X.num(hi, d); };
  const BLUE = '#2A6FBB', OCH = '#C9791A', GRN = '#2C8C6B', RED = '#D22B2B', INK = '#17233A', GR = '#A9B6A3';
  U.col = { BLUE: BLUE, OCH: OCH, GRN: GRN, RED: RED, INK: INK, GR: GR };

  U.idLine = function () { return [el('span', C.APP.email), el('span', 'ORCID ' + C.APP.orcid), el('span', C.APP.web)]; };

  /* ================= opening ================= */
  SC.kapak = { bleed: true, view: function (v) {
    X.put(v, el('div.cover', [D.night({}), el('div.tx.now', [
      el('h1', { style: X.lang === 'en' ? { fontSize: '8.3rem', whiteSpace: 'nowrap', lineHeight: 1.1 } : {} }, X.t(C.APP.name)), el('div', { style: { width: X.lang === 'en' ? '55rem' : '43rem', margin: '-.6rem 0 0 .4rem' } }, D.under('now')),
      el('p.sub', X.t(C.APP.title)), el('p.hand.tag', { style: X.lang === 'en' ? { fontSize: '2.5rem', whiteSpace: 'nowrap' } : {} }, X.t(C.APP.tagline)),
      P.coverHint()
    ]), el('div.who', [el('b', C.APP.presenter), X.t(C.APP.position), el('br'), U.idLine(), el('br'), X.t(C.APP.host) + ', ' + X.t(C.APP.date)]),
    el('div.logo', el('img', { src: 'assets/img/aiarc-logo.png', alt: 'SDÜ AIARC / YAZEM' }))]));
  } };

  SC.katil = { view: function (v) {
    const n = P.count();
    const bench = function (tm) {
      const l = P.order.filter(function (id) { return P.team(id) === tm; });
      /* the largest planets that still fit: 27 rem wide, 28 rem high */
      let k = 3, size = 0, fs = 1;
      for (let c = 3; c < 13; c++) { const w = 26 / c, f = Math.max(0.55, Math.min(1.15, w * 0.14)), z = Math.min(6.2, w * 0.74, 27.6 / Math.max(1, Math.ceil(l.length / c)) - 2.3 * f - 0.72); if (z * f > size * fs) { k = c; size = z; fs = f; } }
      size = Math.max(1.6, size);
      return el('div.sky', { style: { padding: '1rem 1.2rem', height: '32.5rem', overflow: 'hidden' } }, [el('div', { style: { color: '#fff', fontSize: '1.5rem', fontWeight: 600, marginBottom: '.8rem', display: 'flex', justifyContent: 'space-between' } }, [el('span', X.t(C.TEAMS[tm])), el('span', X.num(l.length))]),
        el('div.bench', { style: { gridTemplateColumns: 'repeat(' + k + ',minmax(0,1fr))', fontSize: fs + 'rem' } }, l.map(function (id) { const p = P.people[id], a = D.planet(p.av == null ? id : p.av); a.style.width = size + 'rem'; return el('div', [a, el('p', X.pseudo(p))]); }))]);
    };
    X.put(v, el('div.cols', { style: { gridTemplateColumns: '27rem minmax(0,1fr)' } }, [
      el('div.stack', [P.room && !P.sample ? P.joinCard() : el('div.qrc', [el('p.body', X.ui('simulated')), el('p.small', X.ui('demoHint'))]), el('p.small', X.ui('noData'))]),
      el('div.stack', [
        el('div.rowx', { style: { justifyContent: 'space-between', alignItems: 'flex-end' } }, [el('div', [el('h1', X.ui('joinTitle')), el('p.lead', X.ui('joinText'))]), el('div', { style: { textAlign: 'right' } }, [el('div.big', X.num(n)), el('div.unit', X.ui('people'))])]),
        el('div.cols.c2', { style: { gap: '1.4rem' } }, [bench('m'), bench('s')]),
        el('p.small', T('Katılımcılar iki ekibe düzeylerine göre dengeli dağıtılır, eşitlikte kura çekilir.', 'Participants are split into two teams in balance by level, with a random draw for ties.'))
      ])]));
  } };

  function trace(w, h) {
    const r = S.rng('sinyal-0314'), pts = [], N = 420;
    for (let i = 0; i <= N; i++) {
      const x = i / N, pk = 112 * Math.exp(-Math.pow((x - 0.66) / 0.0105, 2));
      pts.push([x * w, h - 34 - (12 + 9 * Math.abs(r.normal()) + pk)]);
    }
    return pts;
  }
  SC.sinyal = { view: function (v, s) {
    const w = 890, h = 186, p = trace(w, h), g = [];
    for (let x = 0; x <= w; x += 44.5) g.push(ln(x, 0, x, h - 24, { stroke: '#DDE6D7' }));
    for (let y = 0; y <= h - 24; y += 20.25) g.push(ln(0, y, w, y, { stroke: '#DDE6D7' }));
    ['03.12', '03.13', '03.14', '03.15'].forEach(function (t, i) { g.push(tx(110 + i * 222, h - 6, T(t, t.replace('.', ':')), { 'text-anchor': 'middle' })); });
    const line = sv('path', { d: U.path(p), fill: 'none', stroke: INK, 'stroke-width': 1.8, 'stroke-linejoin': 'round', pathLength: 1 });
    if (s === 0 && P.fwd && !P.soft && !X.still()) { line.setAttribute('stroke-dasharray', 1); line.style.animation = 'pen 2.6s linear both'; setTimeout(function () { X.play('signal'); }, 1700); }
    const pen = el('div', { style: { position: 'absolute', left: '52.9rem', top: '-.5rem', width: '12rem' } }, D.circle('now'));
    const wow = el('div.hand', { style: { position: 'absolute', left: '66.5rem', top: '.8rem', fontSize: '4.8rem', transform: 'rotate(-7deg)' } }, T('Vay!', 'Whoa!'));
    if (s === 0 && P.fwd && !P.soft) { pen.firstChild.firstChild.style.animationDelay = '2.3s'; wow.style.animation = 'fade .5s 3s both'; }
    X.put(v, el('div.stack', [
      el('h1', T('Gürültünün içinde bir tepe', 'A peak in the noise')),
      el('p.lead', { style: { maxWidth: '88rem', marginTop: '.7rem' } }, T('Ufuk Gözlemevi, saat 03.14. Radyo teleskobu beklenmedik bir sinyal kaydeder.', 'Ufuk Observatory, 03:14. The radio telescope records an unexpected signal.')),
      el('div', { style: { position: 'relative' } }, [ch(89, 18.6, g.concat([line]), T('Kayıt cihazı çizgisi: Gürültü ve tek bir tepe', 'Chart recorder line: Noise and a single peak')), pen, wow]),
      at(1, U.say(T('Kaynağı buldum: Dünya dışı zekâ. %99,9 eminim.', 'I found the source: Extraterrestrial intelligence. I am 99.9% sure.'), '', s === 1)),
      el('div.cols.c2', { style: { gap: '3rem', marginTop: '1.1rem' } }, [
        at(2, el('div.rule', [el('p.body', [el('b', T('Siz, gözlemevinin istatistik ekibisiniz. ', 'You are the statistics team of the observatory. ')), T('Yankı yanıtı verdi. Hata payını siz söyleyeceksiniz.', 'Yankı, the AI tool, has given the answer. You will give the margin of error.')])])),
        at(3, el('div.rule', [el('p.body', [el('b', T('Tek gözlemle hata payı hesaplanamaz. ', 'One observation gives no margin of error. ')), T('1977\'de kaydedilen "Wow!" sinyali, bütün aramalara karşın bir daha görülmemiştir. n = 1 olduğunda değişkenlik tahmin edilemez. ', 'The "Wow!" signal of 1977 was never detected again despite many searches. With n = 1, variability cannot be estimated. '), R('wow')])]))
      ])
    ]));
  } };

  /* ---------- probability estimates ---------- */
  U.dots = function (p, w, h, col, base, lab) {
    /* dot plot on a 0-100 axis; the stack height adapts to the room */
    const k = [], pile = function (step, cols) {
      const b = {};
      p.forEach(function (x) { const i = Math.round(x / step); b[i] = (b[i] || 0) + 1; });
      const m = Math.max.apply(null, Object.keys(b).map(function (i) { return Math.ceil(b[i] / cols); }).concat([1]));
      return { b: b, step: step, cols: cols, st: Math.min(15, (h - 14) / m, (w - 40) * step / 100 / cols * 0.98) };
    };
    let q = pile(2.5, 1);
    if (q.st < 11) { const z = pile(5, 3); if (z.st > q.st) q = z; }
    const r = Math.min(6.6, q.st * 0.46);
    Object.keys(q.b).forEach(function (b) {
      const n = q.b[b];
      for (let i = 0; i < n; i++) {
        const row = Math.floor(i / q.cols), inRow = Math.min(q.cols, n - row * q.cols), c = i % q.cols;
        k.push(sv('circle', { cx: 20 + (w - 40) * b * q.step / 100 + (c - (inRow - 1) / 2) * q.st, cy: base - 8 - row * q.st, r: r, fill: col }));
      }
    });
    if (lab) k.push(tx(20, base - h + 4, lab, { class: 'v', 'font-size': 15 }));
    return k;
  };
  U.axis = function (w, y, t) {
    const k = [ln(20, y, w - 20, y, { stroke: INK, 'stroke-width': 1.5 })];
    [0, 25, 50, 75, 100].forEach(function (x) { const X0 = 20 + (w - 40) * x / 100; k.push(ln(X0, y, X0, y + 6, { stroke: INK }), tx(X0, y + 23, U.pcs(x), { 'text-anchor': 'middle', 'font-size': 14 })); });
    return k;
  };
  const Q1 = L('Bu sinyalin dünya dışı bir zekâdan gelme olasılığı sizce yüzde kaçtır?', 'How likely is it, in percent, that this signal comes from an extraterrestrial intelligence?');
  SC.ilk = { view: function (v, s) {
    X.put(v, el('h1', { style: { maxWidth: '78rem' } }, X.t(Q1)));
    if (s < 2) {
      X.put(v, el('div.cols.c2', { style: { marginTop: '3rem', alignItems: 'end' } }, [
        s === 0 ? el('div', [el('p.lead', T('Telefonunuzda 0 ile 100 arasında bir değer seçiniz. Aynı soru oturumun sonunda yeniden sorulacak ve iki tahmininiz de puanlanacaktır.', 'Choose a value from 0 to 100 on your phone. The same question returns at the end of the session, and both estimates will be scored.')), P.startHint()]) : P.timerBox(),
        U.say(T('Hesabım kesin: %99,9.', 'My calculation is certain: 99.9%.'))]));
      const W = 890, k0 = U.axis(W, 118), X0 = 20 + (W - 40) * 0.999;
      k0.push(ln(X0, 30, X0, 118, { stroke: '#0F1A3D', 'stroke-width': 2, 'stroke-dasharray': '6 4' }), tx(X0 - 8, 28, 'Yankı ' + T('%99,9', '99.9%'), { class: 'v', 'text-anchor': 'end', 'font-size': 15 }), tx(W * 0.44, 96, T('Salon ne der?', 'What does the room say?'), { class: 'hand', 'text-anchor': 'middle', 'font-size': 44 }));
      X.put(v, el('div', { style: { marginTop: '4.2rem' } }, ch(89, 15, k0, T('Salonun tahminlerini bekleyen ölçek', 'The scale waiting for the estimates of the room'))));
      return;
    }
    const r = P.res('ilk'), w = 890, k = U.dots(r.p, w, 170, BLUE, 215).concat(U.axis(w, 215));
    const x = function (q) { return 20 + (w - 40) * q / 100; }, m = r.mean;
    if (isFinite(m.lo)) k.push(sv('path', { d: 'M' + x(Math.max(0, m.lo)) + ' 262v10H' + x(Math.min(100, m.hi)) + 'v-10', fill: 'none', stroke: RED, 'stroke-width': 3, 'stroke-linecap': 'round' }), sv('circle', { cx: x(m.mean), cy: 272, r: 6, fill: RED }));
    k.push(tx(x(m.mean), 303, T('ortalama ', 'mean ') + U.pcs(m.mean) + ' ± ' + X.num((m.hi - m.lo) / 2), { class: 'hand', 'text-anchor': 'middle', 'font-size': 27 }));
    k.push(ln(x(99.9), 40, x(99.9), 215, { stroke: '#0F1A3D', 'stroke-width': 2, 'stroke-dasharray': '6 4' }), tx(x(99.9) - 8, 36, 'Yankı ' + T('%99,9', '99.9%'), { class: 'v', 'text-anchor': 'end', 'font-size': 15 }));
    X.put(v, el('div', { style: { marginTop: '1.6rem' } }, ch(89, 31, k, T('Salonun ilk tahminleri', 'First estimates of the room'))),
      el('div.cols.c2', [
        el('p.lead', [el('b', T('Salonun ortancası ', 'The median of the room is ') + U.pcs(r.median) + '. '), T('Tahminlerin yarısı ', 'Half of the estimates lie between ') + U.pcs(r.q1) + T(' ile ', ' and ') + U.pcs(r.q3) + T(' arasındadır.', '.')]),
        el('p.lead', T('Yankı tek bir sayı verdi. Salon ise bir dağılım verdi: Dağılım, belirsizliği de gösterir.', 'Yankı gave a single number. The room gave a distribution, and a distribution also shows the uncertainty.'))]));
  } };

  SC.sayi = { uses: null, view: function (v, s) {
    if (s < 2) {
      X.put(v, el('h1', { style: { fontSize: '5.6rem', maxWidth: '76rem' } }, T('1 ile 10 arasında rastgele bir sayı seçiniz.', 'Choose a random number from 1 to 10.')), el('div', { style: { marginTop: '2.4rem', maxWidth: '52rem', minHeight: '9rem' } }, s === 0 ? P.startHint() : P.timerBox()),
        el('div.tiles', { style: { justifyContent: 'flex-start', marginTop: '3.4rem' } }, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return el('span', { style: { background: n % 2 ? 'var(--bar)' : 'transparent' } }, n); })));
      return;
    }
    const r = P.res('sayi'), w = 540, h = 310, mx = Math.max.apply(null, r.c.concat([r.n / 10 * 1.6])), k = [];
    const y = function (c) { return h - 34 - (h - 74) * c / mx; };
    r.c.forEach(function (c, i) {
      const x = 14 + i * 52;
      k.push(rc(x + 8, y(c), 30, h - 34 - y(c), i === 6 ? RED : BLUE, { rx: 3 }), tx(x + 23, h - 12, i + 1, { 'text-anchor': 'middle', class: 'v', 'font-size': 17 }), tx(x + 23, y(c) - 8, c, { 'text-anchor': 'middle', class: 'v', 'font-size': 15 }));
    });
    k.push(ln(10, h - 34, w - 6, h - 34, { stroke: INK, 'stroke-width': 1.5 }), ln(10, y(r.n / 10), w - 6, y(r.n / 10), { stroke: '#56616F', 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }), tx(10, y(r.n / 10) - 7, T('Beklenen ', 'Expected ') + X.num(r.n / 10, 1), { 'font-size': 14 }));
    X.put(v, el('div.cols', { style: { gridTemplateColumns: '54rem minmax(0,1fr)' } }, [
      el('div.stack', [el('h1', T('Salonun rastgele sayıları', 'The room\'s random numbers')), ch(54, 31, k, T('Seçilen sayıların dağılımı', 'Distribution of the chosen numbers')),
        el('p.body', [el('b', 'χ² = ' + X.num(r.x2, 1) + T(', sd = 9, ', ', df = 9, ') + X.pval(r.p) + '. '), r.p < 0.05 ? T('Seçimler düzgün dağılıma uymamaktadır.', 'The choices do not fit a uniform distribution.') : T('Bu salonda düzgün dağılımdan sapma gösterilememiştir. Örneklem küçükse testin gücü de düşüktür.', 'No departure from a uniform distribution was shown in this room. With a small sample, the power of the test is low.')])]),
      el('div.stack', { style: { paddingTop: '5rem' } }, [
        el('div.rule', [el('div.rowx', [el('span.mid', X.pc(r.seven.p)), el('span.unit', [T('salonda 7 diyenler', 'of the room chose 7'), el('br'), T('%95 GA: ', '95% CI: ') + X.pc(r.seven.lo) + T(' ile ', ' to ') + X.pc(r.seven.hi)])])]),
        at(3, el('div.stack', [
          el('div.rule', [el('div.rowx', [el('span.mid', X.pc(0.28)), el('span.unit', [T('1976\'da Yale\'de sorulan 558 kişide 7 diyenler (0-9 arası) ', 'of 558 people asked at Yale in 1976 chose 7 (from 0 to 9) '), R('seven')])])]),
          el('div.rule', [el('div.rowx', [el('span.mid', T('≈%80', '≈80%')), el('span.unit', [T('incelenen altı LLM\'den üçünde 7 yanıtının payı. Altısında da en sık yanıt 7\'dir ', 'share of 7 in three of the six LLMs examined. It is the most frequent answer in all six '), R('rnd')])])]),
          el('p.hand', { style: { fontSize: '3rem', paddingTop: '.6rem' } }, T('Üretilen yanıt, örneklem değildir.', 'A generated answer is not a sample.'))]))])]));
  }, deep: function () {
    const r = P.res('sayi');
    return [P.formula('chi'), el('p', T('G gözlenen, B beklenen sıklıktır. sd, serbestlik derecesidir. Salonda n = ', 'O is the observed and E the expected count. df is the degrees of freedom. In the room, n = ') + X.num(r.n) + T(', beklenen sıklık ', ', the expected count is ') + X.num(r.n / 10, 1) + T(' ve χ² = ', ' and χ² = ') + X.num(r.x2, 2) + T('. ', '. ') + (r.mc ? T('Beklenen sıklık 5\'in altında olduğu için p değeri ki-kare yaklaşımıyla değil, 9.999 Monte Carlo tekrarıyla hesaplanmıştır.', 'The expected count is below 5, so the p-value comes from 9,999 Monte Carlo replications and not from the chi-square approximation.') : T('Beklenen sıklık en az 5 olduğu için ki-kare yaklaşımı kullanılmıştır.', 'The expected count is at least 5, so the chi-square approximation is used.')))];
  } };

  /* ================= reading the message ================= */
  SC.markov = { view: function (v, s) {
    const win = function (n, big) { const k = []; const c = Math.min(n, 96); for (let i = 0; i < c; i++) k.push(el('i', { style: { width: big ? '.9rem' : '2.6rem', height: big ? '.9rem' : '2.6rem', background: '#2A6FBB', display: 'block' } })); k.push(el('i', { style: { width: '2.6rem', height: '2.6rem', background: '#fff', border: '.2rem solid #D22B2B', color: '#D22B2B', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '1.7rem', fontStyle: 'normal' } }, '?')); return el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: big ? '.22rem' : '.4rem', alignItems: 'center', height: '7rem', alignContent: 'center' } }, k); };
    const col = function (y, n, w, kids) { return el('div.stack', [el('div.big', { style: { fontSize: '5.4rem' } }, y), el('h2', n), w, el('p.body', kids)]); };
    X.put(v, el('h1', T('Sıradaki harf ne olabilir?', 'What could the next letter be?')),
      el('p.lead', { style: { marginTop: '.8rem' } }, T('Üretken YZ, bir asırlık bir istatistik sorusunu yanıtlar.', 'Generative AI answers a statistical question that is a century old.')),
      el('div.cols', { style: { gridTemplateColumns: 'repeat(3,minmax(0,1fr))', marginTop: '2.4rem', gap: '2.8rem' } }, [
        col('1913', 'Markov', win(1), [T('Yevgeni Onegin\'den 20.000 harf sayar. Bir ünlüden sonra ünlü gelme oranı %13, bir ünsüzden sonra ünlü gelme oranı %66\'dır. Harfler birbirinden bağımsız değildir. ', 'He counts 20,000 letters of Eugene Onegin. A vowel follows a vowel in 13% of cases and a consonant in 66%. The letters are not independent. '), R('markov')]),
        at(1, col('1951', 'Shannon', win(60, true), [T('İnsanlara bir metnin sıradaki harfini tahmin ettirir. Tahminlerden, yazılı İngilizcenin harf başına bilgi miktarını, yani entropisini hesaplar. ', 'He asks people to guess the next letter of a text. From the guesses he estimates the information per letter of printed English, that is, its entropy. '), R('shannon')])),
        at(2, col(T('Bugün', 'Today'), 'LLM', win(96, true), [T('Aynı koşullu olasılığı milyarlarca parametreyle ve çok uzun bir bağlamla tahmin eder. LLM\'ler doğaları gereği istatistiksel modellerdir. ', 'It estimates the same conditional probability with billions of parameters and a very long context. LLMs are statistical models by nature. '), R('su')]))]));
  }, deep: function () {
    return [P.formula('zinc'), P.formula('onegin'), el('p', T('k, modelin geriye doğru kaç harf gördüğüdür. Markov\'un sayımında 8.638 ünlü ve 11.362 ünsüz vardır. Bağımsızlık geçerli olsaydı iki oran da 0,432 olurdu.', 'k is the number of previous letters the model sees. Markov counted 8,638 vowels and 11,362 consonants. Under independence, both ratios would be 0.432.'))];
  } };

  U.tiles = function (msg, shown, ask, fresh) {
    return el('div.tiles', msg.split('').map(function (c, i) { return el('span' + (i === ask ? '.q' : i >= shown ? '.f' : i === fresh ? '.new' : ''), i < shown ? (c === ' ' ? '␣' : c.toLocaleUpperCase(X.lang === 'tr' ? 'tr-TR' : 'en')) : i === ask ? '?' : '·'); }));
  };
  U.up = function (c) { return c === ' ' ? '␣' : c.toLocaleUpperCase(X.lang === 'tr' ? 'tr-TR' : 'en'); };
  SC.oyun = { view: function (v, s) {
    const a = P.act.oyun, lang = a && a.lang || X.lang, msg = C.MSG[lang];
    X.put(v, el('h1', T('Shannon\'un oyunu', 'Shannon\'s game')));
    if (s === 0) {
      X.put(v, el('p.lead', { style: { margin: '1rem 0 3.6rem' } }, T('Sinyalin içindeki mesaj harf harf gelmektedir. Sıradaki harfi telefonunuzdan tahmin ediniz. Her harf için 9 saniye vardır, her doğru harf 3 puandır.', 'The message in the signal arrives letter by letter. Guess the next letter on your phone. There are 9 seconds for each letter, and each correct letter earns 3 points.')), U.tiles(msg, 1, 1), el('div', { style: { marginTop: '3rem' } }, P.startHint()));
      return;
    }
    const done = a.status === 'done', k = a.list.length, open = !!P.run;
    X.put(v, el('div', { style: { margin: '2.6rem 0 2.8rem' } }, U.tiles(msg, done ? msg.length : k + 1, open ? k + 1 : -1, open || done ? -1 : k)));
    if (open) { X.put(v, el('div', { style: { maxWidth: '56rem' } }, P.timerBox())); return; }
    const rows = a.list[k - 1] || [], al = H.Markov.ALPHA[lang], c = {}, ok = msg[k];
    rows.forEach(function (r) { const x = al[r.v.v[0]]; c[x] = (c[x] || 0) + 1; });
    const top = Object.keys(c).sort(function (x, y) { return c[y] - c[x]; }).slice(0, 6), n = rows.length || 1, g = [];
    top.forEach(function (x, i) {
      const W = 460 * c[x] / n;
      g.push(tx(34, 26 + i * 34, U.up(x), { 'text-anchor': 'middle', class: 'v', 'font-size': 24, 'font-family': 'IBM Plex Mono' }), rc(64, 8 + i * 34, Math.max(3, W), 22, x === ok ? GRN : GR, { rx: 3 }), tx(72 + W, 25 + i * 34, X.pc(c[x] / n), { class: 'v', 'font-size': 16 }));
    });
    X.put(v, el('div.cols', { style: { gridTemplateColumns: '58rem minmax(0,1fr)' } }, [
      done ? el('div.stack', [el('h2', T('Mesaj tamamlandı.', 'The message is complete.')), el('p.lead', T('Salon mu daha iyi tahmin etti, yoksa harfleri sayarak öğrenen bir model mi? Sonuç sonraki ekrandadır.', 'Who predicted better, the room or a model that learned by counting letters? The next screen has the answer.'))]) : ch(58, 21, g, T('Salonun tahminleri', 'Guesses of the room')),
      done ? null : el('div', [el('div.big', X.pc((c[ok] || 0) / n)), el('p.unit', T('doğru tahmin', 'guessed it right'))])]));
  } };

  SC.yaris = { uses: ['oyun'], view: function (v, s) {
    const r = P.res('oyun'), lang = P.act.oyun.lang, msg = C.MSG[lang], w = 580, h = 270, n = r.letters.length;
    const y = function (b) { return h - 46 - (h - 84) * Math.min(9, b) / 9; }, x = function (i) { return 44 + i * (w - 70) / (n - 1); };
    const g = [];
    [0, 3, 6, 9].forEach(function (b) { g.push(ln(30, y(b), w - 12, y(b), { stroke: '#DDE4D8' }), tx(22, y(b) + 5, b, { 'text-anchor': 'end' })); });
    g.push(tx(0, 14, T('Şaşkınlık (bit)', 'Surprise (bits)'), { 'font-size': 14 }));
    r.letters.forEach(function (l, i) { g.push(tx(x(i), h - 16, U.up(l.ch), { 'text-anchor': 'middle', class: 'v', 'font-size': 20, 'font-family': 'IBM Plex Mono' })); });
    [['model', OCH], ['room', BLUE]].forEach(function (q) {
      g.push(sv('path', { d: U.path(r.letters.map(function (l, i) { return [x(i), y(l[q[0]])]; })), fill: 'none', stroke: q[1], 'stroke-width': 2.4, 'stroke-linejoin': 'round' }));
      r.letters.forEach(function (l, i) { g.push(sv('circle', { cx: x(i), cy: y(l[q[0]]), r: 5.5, fill: q[1], stroke: '#FBFCF8', 'stroke-width': 2 })); });
    });
    const num = function (t, c, b, k) { return el('div.rule', [el('div.key', el('span', [el('i', { style: { '--k': c } }), el('b', { style: { color: '#17233A' } }, t)])), el('div.rowx', { style: { marginTop: '.5rem' } }, [el('span.mid', X.num(b, 2)), el('span.unit', [T('bit, harf başına', 'bits per letter'), el('br'), k + ' / ' + n + ' ' + T('harfte ilk tahmini doğru', 'letters with a correct first guess')])])]); };
    const win = r.room < r.model;
    X.put(v, el('h1', T('Salon ile sayan model', 'The room and the counting model')),
      el('div', { style: { margin: '1.2rem 0 1.6rem' } }, U.say(T('Mesajı çözdüm: "Kapak açıldı." Bir uzay gemisinin kapağı açıldı!', 'I decoded the message: "Door opened." The door of a spaceship has opened!'), '', s === 0)),
      at(1, el('div.cols', { style: { gridTemplateColumns: '58rem minmax(0,1fr)' } }, [ch(58, 27, g, T('Harf başına şaşkınlık: Salon ve Markov modeli', 'Surprise per letter: The room and the Markov model')),
        el('div.stack', [num(T('Salon', 'The room'), BLUE, r.room, r.roomOk), num(T('Markov modeli, son 4 harf', 'Markov model, last 4 letters'), OCH, r.model, r.modelOk)])])),
      at(2, el('p.lead', { style: { maxWidth: '88rem', marginTop: '1.2rem' } }, win ?
        T('Düşük değer iyidir. Salon cümlenin anlamını da kullanır, model yalnızca son dört harfi görür. LLM\'ler bu farkı uzun bağlamla kapatır, ancak mesajın kimden geldiğini onlar da bilmez.', 'Lower is better. The room also uses the meaning of the sentence, while the model sees only the last four letters. LLMs close this gap with long context, but they do not know who sent the message either.') :
        T('Düşük değer iyidir. Bu mesajda sayan model öndedir. İkisi de mesajın kimden geldiğini söylemez.', 'Lower is better. The counting model is ahead on this message. Neither of them says who sent it.'))));
  }, deep: function () {
    const r = P.res('oyun');
    return [P.formula('ce'), el('p', [T('q, gerçekleşen harfe verilen olasılıktır. Salon için q, o harfi seçenlerin oranıdır (her harfe 0,1 eklenerek düzeltilmiştir). Salonun perplexity değeri 2', 'q is the probability given to the letter that occurred. For the room, q is the share that chose it (smoothed by adding 0.1 to every letter). The perplexity of the room is 2'), el('sup', X.num(r.room, 2)), ' = ' + X.num(Math.pow(2, r.room), 1) + T(', modelin perplexity değeri 2', ', that of the model is 2'), el('sup', X.num(r.model, 2)), ' = ' + X.num(Math.pow(2, r.model), 1) + '.']), el('p', T('Çapraz entropiyi en aza indirmek, en çok olabilirlik tahminiyle aynı işlemdir. LLM\'ler de bu ölçütle eğitilir.', 'Minimising cross-entropy is the same operation as maximum likelihood estimation. LLMs are trained with this criterion as well.'))];
  } };

  let genSeed = 1;
  SC.yaz = { digit: function (d) { genSeed = d; P.render(true); }, view: function (v, s) {
    const m = P.modelFor(X.lang), ks = [0, 1, 2, 3, 5];
    const lab = [T('Hiçbiri', 'None'), T('1 harf', '1 letter'), T('2 harf', '2 letters'), T('3 harf', '3 letters'), T('5 harf', '5 letters')];
    const left = el('div', [el('table.t', [el('tr', [el('th', { style: { width: '11rem' } }, T('Bağlam', 'Context')), el('th', T('Modelin yazdığı metin', 'Text written by the model'))]), ks.map(function (k, i) {
      return at(i, el('tr', [el('td', lab[i]), el('td.mono', { style: { fontSize: '1.42rem' } }, m.generate(k, 92, 'y' + genSeed + k, 1))]));
    })])]);
    let right = null;
    if (s >= 5) {
      const b = P.heldFor(X.lang), w = 300, h = 206, y = function (q) { return h - 36 - (h - 64) * (q - 1.5) / 3.2; }, x = function (i) { return 34 + i * 48; }, bm = b.indexOf(Math.min.apply(null, b));
      const g = [2, 3, 4].map(function (q) { return [ln(24, y(q), w - 4, y(q), { stroke: '#DDE4D8' }), tx(18, y(q) + 5, q, { 'text-anchor': 'end' })]; });
      g.push(sv('path', { d: U.path(b.map(function (q, i) { return [x(i), y(q)]; })), fill: 'none', stroke: BLUE, 'stroke-width': 2.4 }));
      b.forEach(function (q, i) { g.push(sv('circle', { cx: x(i), cy: y(q), r: 6, fill: i === bm ? RED : BLUE, stroke: '#FBFCF8', 'stroke-width': 2 }), tx(x(i), h - 14, i, { 'text-anchor': 'middle', class: 'v', 'font-size': 15 })); if (i === 0 || i === bm || i === 5) g.push(tx(x(i), y(q) - 13, X.num(q, 2), { 'text-anchor': 'middle', class: 'v', 'font-size': 14 })); });
      g.push(tx(w / 2 + 10, h + 4, T('Bağlam (harf)', 'Context (letters)'), { 'text-anchor': 'middle' }));
      right = at(5, el('div.stack', [el('h2', T('Hiç görmediği metinde', 'On text it has never seen')), ch(30, 21.2, g, T('Bağlam uzunluğuna göre harf başına bit', 'Bits per letter by context length')), el('p.body', b[5] > b[bm] + 0.005 ? T('Bağlam uzadıkça hata önce düşer, sonra artar. Model artık öğrenmez, ezberler: Aşırı öğrenme.', 'With a longer context the error first falls and then rises. The model no longer learns, it memorises: Overfitting.') : T('Bağlam uzadıkça kazanç küçülür. Daha uzun bağlam daha çok veri ister.', 'The gain shrinks as the context grows. A longer context needs more data.'))]));
    }
    X.put(v, el('h1', T('Sayarak yazmak', 'Writing by counting')), el('p.lead', { style: { margin: '.7rem 0 1.6rem', maxWidth: '88rem' } }, X.lang === 'tr' ?
      'Bu model, 18 Ömer Seyfettin öyküsündeki ' + X.num(m.n) + ' harfi sayarak ' + X.num(m.ms) + ' milisaniyede eğitilmiştir. Her harfi, saydığı oranlara göre çeker.' :
      'This model was trained in ' + X.num(m.ms) + ' milliseconds by counting the ' + X.num(m.n) + ' letters of The War of the Worlds by H. G. Wells. It draws every letter from the ratios it counted.'),
      el('div.cols', { style: { gridTemplateColumns: s >= 5 ? 'minmax(0,1fr) 30rem' : '1fr' } }, [left, right]));
  }, deep: function () {
    return [P.formula('mle'), P.formula('temp'), el('p', T('N(h, c), h bağlamından sonra c harfinin kaç kez geldiğidir: En çok olabilirlik tahmini göreli sıklıktır. Görülmemiş bağlamlar için Witten-Bell düzeltmesi kullanılmıştır. τ sıcaklıktır: τ küçüldükçe dağılım en olası harfe yığılır.', 'N(h, c) is how often the letter c followed the context h: The maximum likelihood estimate is the relative frequency. Witten-Bell smoothing handles unseen contexts. τ is the temperature: As τ falls, the distribution concentrates on the most likely letter.')), el('p.small', T('1 ile 9 arasındaki tuşlar yeni bir seed değeriyle yeni metin üretir.', 'Keys 1 to 9 generate new text with a new seed value.'))];
  } };

  SC.dort = { view: function (v, s) {
    const rows = [
      [T('Metin, kod ve yorum saniyeler içinde hazırdır.', 'Text, code and interpretation are ready in seconds.'), T('Ne kadar emin?', 'How sure is it?')],
      [T('Bir veri seti üzerinde yüzlerce analiz kendiliğinden denenir.', 'Hundreds of analyses of one data set are tried automatically.'), T('Kaç kez denedi?', 'How many times did it try?')],
      [T('Eksik ya da gizli veri yerine sentetik veri üretilir.', 'Synthetic data are generated in place of missing or private data.'), T('Veriyi kim üretti?', 'Who made the data?')],
      [T('Milyonlarca kayıt elle değil, modelle etiketlenir.', 'Millions of records are labelled by a model and not by hand.'), T('Yanlılık nerede?', 'Where is the bias?')]
    ];
    X.put(v, el('h1', T('Her kazanç bir soru getirir', 'Every gain brings a question')), el('p.lead', { style: { margin: '.8rem 0 2rem' } }, T('Üretken YZ, istatistik ve veri biliminde işi hızlandırmaktadır. Oturumun kalanı bu dört sorunun yanıtını arar.', 'Generative AI speeds up work in statistics and data science. The rest of the session looks for the answers to these four questions.')),
      el('table.t.tall', { style: { fontSize: '1.95rem' } }, [el('tr', [el('th', T('Kazanç', 'Gain')), el('th', { style: { width: '34rem' } }, T('Soru', 'Question'))]), rows.map(function (r, i) { return at(i, el('tr', [el('td', { style: { fontWeight: 400 } }, r[0]), el('td.hand', { style: { fontSize: '2.9rem', lineHeight: '1' } }, r[1])])); })]));
  } };

  /* ================= how sure ================= */
  const RULE = function (c) { return c ? T('Yanlış yanıt: −10 puan', 'Wrong answer: −10 points') : T('Yanlış yanıt: 0 puan', 'Wrong answer: 0 points'); };
  SC.bilmem = { view: function (v, s) {
    if (s < 2) {
      const card = function (c, who) { return el('div.rule', [el('h2', { style: { color: c ? RED : GRN } }, RULE(c)), el('p.body', { style: { marginTop: '.6rem' } }, [T('Doğru yanıt 10 puan, "Bilmiyorum" 0 puandır.', 'A correct answer earns 10 points, "I don\'t know" earns 0.'), el('br'), who])]); };
      X.put(v, el('h1', T('Altı soru, iki kural', 'Six questions, two rules')), el('p.lead', { style: { margin: '.9rem 0 2rem', maxWidth: '86rem' } }, T('Telefonunuzda altı gök bilimi sorusu vardır. Her sorunun üstünde puanlama kuralı yazar. Kurala bakarak karar veriniz.', 'Your phone has six astronomy questions. The scoring rule is written above each question. Read the rule, then decide.')),
        el('div.cols.c2', [card(0, T('Kuzey ekibi 1-3. soruları, Güney ekibi 4-6. soruları bu kuralla yanıtlar.', 'North answers questions 1-3 under this rule, South questions 4-6.')), card(1, T('Kuzey ekibi 4-6. soruları, Güney ekibi 1-3. soruları bu kuralla yanıtlar.', 'North answers questions 4-6 under this rule, South questions 1-3.'))]),
        el('div.cols.c2', { style: { marginTop: '2.2rem', alignItems: 'start' } }, [
          s === 0 ? el('div', P.startHint()) : P.timerBox(),
          el('div', { style: { border: '1px solid var(--line)', borderRadius: '.8rem', background: '#fff', padding: '1.2rem 1.5rem' } }, [
            el('p.small', T('Telefondaki görünüm (örnek soru)', 'On the phone (sample question)')),
            el('p.body', { style: { fontWeight: 600, margin: '.5rem 0 .9rem' } }, T('Dünya\'nın kaç doğal uydusu vardır?', 'How many natural moons does Earth have?')),
            el('div.chips', ['0', '1', '2', '3'].map(function (x) { return el('span.opt', x); }).concat([el('span.opt.idk', T('Bilmiyorum', 'I don\'t know'))]))])]));
      return;
    }
    const r = P.res('bilmem');
    if (s === 2) {
      const w = 560, k = [], col = [GRN, '#C6CFC1', OCH], keys = ['ok', 'idk', 'bad'];
      r.tot.forEach(function (t, i) {
        let x = 0;
        const y = 28 + i * 104;
        k.push(tx(0, y - 8, RULE(i), { class: 'v', 'font-size': 17 }));
        keys.forEach(function (q, j) { const W = t.n ? (w - 4) * t[q] / t.n : 0; k.push(rc(x, y + 4, W - 2, 46, col[j])); if (W > 46) k.push(tx(x + W / 2, y + 34, X.pc(t[q] / t.n), { 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 600, style: 'fill:' + (j === 1 ? INK : '#fff') })); x += W; });
      });
      const e = r.idk, b = r.bad, ax = function (d) { return 188 + d * 170; };
      const eff = function (z, y, t) { return z ? [tx(0, y - 16, t, { class: 'v', 'font-size': 15 }), ln(ax(Math.max(-0.75, z.lo)), y, ax(Math.min(0.75, z.hi)), y, { stroke: RED, 'stroke-width': 3, 'stroke-linecap': 'round' }), sv('circle', { cx: ax(z.est), cy: y, r: 7, fill: RED }), tx(ax(z.est), y + 27, (z.est > 0 ? '+' : '') + X.num(100 * z.est) + ' ± ' + X.num(50 * (z.hi - z.lo)), { class: 'hand', 'text-anchor': 'middle', 'font-size': 24 })] : []; };
      X.put(v, el('h1', e && e.lo > 0 ? T('Kural değişince salon da değişti', 'The room changed with the rule') : T('Kural, salonu değiştirdi mi?', 'Did the rule change the room?')),
        el('div.cols', { style: { gridTemplateColumns: '56rem minmax(0,1fr)', marginTop: '1.8rem' } }, [
          el('div.stack', [el('div.key', [[GRN, T('Doğru', 'Correct')], ['#C6CFC1', T('Bilmiyorum', 'I don\'t know')], [OCH, T('Yanlış', 'Wrong')]].map(function (q) { return el('span', [el('i', { style: { '--k': q[0] } }), q[1]]); })), ch(56, 20, k, T('Kurala göre yanıtlar', 'Answers by rule'))]),
          el('div.stack', [el('h2', T('Cezanın etkisi, yüzde puan', 'Effect of the penalty, percentage points')), e ? ch(32, 21, [ln(ax(0), 8, ax(0), 180, { stroke: '#56616F', 'stroke-dasharray': '6 4', 'stroke-width': 1.5 }), tx(ax(0), 200, T('Etki yok', 'No effect'), { 'text-anchor': 'middle' })].concat(eff(e, 46, T('"Bilmiyorum" oranı', 'Share of "I don\'t know"')), eff(b, 128, T('Yanlış yanıt oranı', 'Share of wrong answers'))), T('Etki ve güven aralığı', 'Effect with confidence interval')) : el('p.body', X.ui('tooFew'))])]),
        el('p.lead', { style: { marginTop: '1.4rem', maxWidth: '88rem' } }, e && e.lo > 0 ? T('Ceza gelince "Bilmiyorum" yanıtları arttı. Bilgi aynıydı, değişen yalnızca puanlama kuralıydı.', 'With the penalty, "I don\'t know" became more frequent. Knowledge was the same, and only the scoring rule changed.') : !e ? '' : e.hi < 0 ? T('Bu salonda ceza, "Bilmiyorum" oranını artırmadı.', 'In this room, the penalty did not raise the share of "I don\'t know".') : T('Aralık sıfırı içerdiği için bu salonda etki gösterilememiştir. Aralığın genişliği, örneklemin ne kadar küçük olduğunu da söyler.', 'The interval includes zero, so no effect has been shown in this room. Its width also tells how small the sample is.')));
      return;
    }
    X.put(v, el('h1', T('Doğru yanıtlar', 'Correct answers')), el('table.t', { style: { marginTop: '1.4rem' } }, [el('tr', [el('th', T('Soru', 'Question')), el('th', { style: { width: '10rem' } }, T('Yanıt', 'Answer')), el('th', { style: { width: '26rem' } }, T('Salon: Doğru, bilmiyorum, yanlış', 'Room: Correct, don\'t know, wrong'))]), C.QUIZ.map(function (q, i) {
      const t = r.items[i], n = t.ok + t.idk + t.bad || 1, W = 240;
      return el('tr', [el('td', { style: { fontWeight: 400 } }, X.t(q.q)), el('td', { style: { fontWeight: 700 } }, X.t(q.o[q.a])), el('td', ch(24, 2.6, [rc(0, 3, W * t.ok / n - 2, 20, GRN), rc(W * t.ok / n, 3, W * t.idk / n - 2, 20, '#C6CFC1'), rc(W * (t.ok + t.idk) / n, 3, W * t.bad / n, 20, OCH)], X.pc(t.ok / n)))]);
    })]), el('p.small', { style: { marginTop: '1rem' } }, [T('Değerler NASA gezegen bilgi tablosundandır. Neptün\'ün süresi, 4.515 milyon km uzaklıktan hesaplanmıştır. ', 'The values come from the NASA planetary fact sheet. The time for Neptune is computed from a distance of 4,515 million km. '), R('nasa')]));
  }, deep: function () {
    const r = P.res('bilmem');
    return [P.formula('capraz'), el('p', T('Bu bir çapraz düzendir: Herkes iki kuralı da görür, sıra ekipten ekibe değişir. d, bir katılımcının cezalı ve cezasız sorulardaki oran farkıdır. Ekip ortalamalarının ortalaması, soru sırasından gelen farkı ortadan kaldırır. Kuzeyde ', 'This is a crossover design: Everyone meets both rules, in an order that differs by team. d is a participant\'s difference between the penalty and no-penalty questions. Averaging the two team means removes the effect of question order. North has ') + r.nm + T(', Güneyde ', ' and South ') + r.ns + T(' kişi vardır.', ' participants.') + (r.idk ? ' ' + T('"Bilmiyorum" için ', 'For "I don\'t know", ') + X.pval(r.idk.p) + '.' : ''))];
  } };

  SC.uydurma = { digit: function (d) { U.c = [0, 1, 3, 9][d - 1]; if (U.c == null) U.c = 0; P.render(true); U.c = null; }, view: function (v, s) {
    const c = U.c != null ? U.c : [0, 1, 9, 0][s], t = c / (1 + c), w = 540, h = 330;
    const x = function (p) { return 44 + p * (w - 60); }, y = function (e) { return 150 - e * 118; };
    const g = [ln(x(0), y(0), x(1), y(0), { stroke: INK, 'stroke-width': 1.5 }), ln(x(0), y(1), x(0), h - 30, { stroke: '#CFD8C9' })];
    [0, 0.25, 0.5, 0.75, 1].forEach(function (p) { g.push(tx(x(p), h - 8, X.pc(p), { 'text-anchor': 'middle' })); });
    g.push(tx(x(0.5), h + 14, T('Yanıtın doğru olma olasılığı', 'Probability that the answer is right'), { 'text-anchor': 'middle', 'font-size': 14 }), tx(x(0) - 8, y(1) + 5, '+1', { 'text-anchor': 'end' }), tx(x(0) - 8, y(0) + 5, '0', { 'text-anchor': 'end' }), tx(x(0) - 8, y(-1) + 5, '−1', { 'text-anchor': 'end' }));
    const p0 = c > 1.25 ? (c - 1.25) / (1 + c) : 0;
    if (t > 0) g.push(rc(x(0), y(1) - 6, x(t) - x(0), h - 30 - y(1) + 6, '#F9E3E0'), tx((x(0) + x(t)) / 2, y(1) + 14, T('"Bilmiyorum" daha iyi', '"I don\'t know" is better'), { 'text-anchor': 'middle', class: 'v', 'font-size': 15 }));
    g.push(rc(x(t), y(1) - 6, x(1) - x(t), h - 30 - y(1) + 6, '#E4F1EA'), tx(t > 0.6 ? x(1) : (x(t) + x(1)) / 2, t > 0.6 ? y(1) - 14 : h - 44, T('Yanıtlamak daha iyi', 'Answering is better'), { 'text-anchor': t > 0.6 ? 'end' : 'middle', class: 'v', 'font-size': 15 }));
    g.push(ln(x(0), y(0), x(1), y(0), { stroke: INK, 'stroke-width': 1.5 }), ln(x(p0), y(p0 - c * (1 - p0)), x(1), y(1), { stroke: BLUE, 'stroke-width': 3.2, 'stroke-linecap': 'round' }));
    if (t > 0) g.push(sv('circle', { cx: x(t), cy: y(0), r: 8, fill: RED }), tx(x(t) + (t > 0.7 ? -36 : 12), y(0) + 30, T('eşik ', 'threshold ') + X.pc(t), { class: 'hand', 'font-size': 28, 'text-anchor': t > 0.7 ? 'end' : 'start' }));
    X.put(v, el('h1', T('LLM neden uydurur?', 'Why do LLMs make things up?')), el('div.cols', { style: { gridTemplateColumns: '56rem minmax(0,1fr)', marginTop: '1.6rem', gap: '3rem' } }, [
      el('div.stack', [el('div.chips', [0, 1, 3, 9].map(function (q) { return el('button', { 'aria-pressed': q === c ? 'true' : 'false', onclick: function () { U.c = q; P.render(true); U.c = null; } }, T('Yanlışın cezası: ', 'Penalty for wrong: ') + q); })), ch(54, 35, g, T('Beklenen puan', 'Expected score'))]),
      el('div.stack', [
        el('p.body', [el('b', T('Yalnızca doğrular sayılırsa ', 'If only correct answers count, ')), T('tahmin etmek hiçbir zaman zarar vermez. Bilmediğini söyleyen, uyduranın gerisinde kalır.', 'guessing never hurts. Those who admit not knowing fall behind those who make something up.')]),
        at(1, el('p.body', [el('b', T('Yanlışın bir bedeli olursa ', 'If a wrong answer has a price, ')), T('ancak yeterince emin olan yanıt verir. Salondaki kuralda bu eşik %50 idi.', 'only those who are sure enough will answer. Under the rule used in the room, the threshold was 50%.')])),
        at(2, el('p.body', [el('b', T('Ceza büyüdükçe ', 'As the penalty grows, ')), T('eşik de yükselir. Yankı\'nın "%99,9 eminim" sözü, ancak böyle bir kuralla sınandığında anlam kazanır.', 'the threshold rises. Yankı\'s "99.9% sure" only becomes meaningful when it is tested under such a rule.')])),
        at(3, el('div.rule', [el('p.body', [el('b', T('LLM\'lerin sıralandığı sınavların çoğu cezasızdır. ', 'Most tests that rank LLMs have no penalty. ')), T('Bu sınavlarda iyi görünen model, emin olmadığında da tahmin eder. Halüsinasyonun kalıcı olmasının bir nedeni budur. ', 'A model that looks good on them also guesses when it is unsure. This is one reason why hallucinations persist. '), R('kalai')])]))])]));
  }, deep: function () { return [P.formula('bekle'), el('p', T('p doğru olma olasılığı, c yanlış yanıtın cezasıdır; doğru yanıt 1, "Bilmiyorum" 0 puandır. c = 1 için eşik 1/2, c = 3 için 3/4, c = 9 için 9/10 olur. Kaynak çalışma, güven eşiğinin sorunun içinde açıkça yazılmasını önermektedir [' + C.REF_NO.kalai + '].', 'p is the probability of being right and c the penalty for a wrong answer; a correct answer earns 1 and "I don\'t know" earns 0. The threshold is 1/2 for c = 1, 3/4 for c = 3 and 9/10 for c = 9. The source proposes to state the confidence threshold explicitly in the question [' + C.REF_NO.kalai + '].'))]; } };

  SC.olcek = { view: function (v, s) {
    const g = [];
    for (let i = 0; i < 1000; i++) g.push(sv('circle', { cx: 7 + (i % 40) * 10.4, cy: 7 + Math.floor(i / 40) * 9.4, r: i === 617 ? 6 : 3.3, fill: i === 617 ? RED : '#9DB4CE' }));
    const w = 410, h = 250, x = function (p) { return 40 + p * (w - 56); }, y = function (e) { return h - 40 - e / 0.74 * (h - 66); }, q = 0.7, pts = [];
    for (let i = 0; i <= 50; i++) { const r = i / 50; pts.push([x(r), y((r - q) * (r - q) + q * (1 - q))]); }
    const b = [ln(x(0), h - 40, x(1), h - 40, { stroke: INK, 'stroke-width': 1.5 }), sv('path', { d: U.path(pts), fill: 'none', stroke: BLUE, 'stroke-width': 3 }), ln(x(q), y(q * (1 - q)), x(q), h - 40, { stroke: RED, 'stroke-width': 2, 'stroke-dasharray': '6 4' }), sv('circle', { cx: x(q), cy: y(q * (1 - q)), r: 7, fill: RED }), tx(x(q) - 12, y(0.07), T('en az ceza: inandığını söylemek', 'lowest penalty: say what you believe'), { class: 'hand', 'text-anchor': 'end', 'font-size': 24 }), tx(x(0.1), 24, T('Beklenen ceza', 'Expected penalty'), { 'font-size': 14 })];
    [0, 0.25, 0.5, 0.7, 1].forEach(function (p) { b.push(tx(x(p), h - 20, X.pc(p), { 'text-anchor': 'middle', class: p === q ? 'v' : '' })); });
    b.push(tx(x(0.5), h + 1, T('Bildirilen olasılık (gerçek değer %70)', 'Reported probability (true value 70%)'), { 'text-anchor': 'middle', 'font-size': 14 }));
    X.put(v, el('h1', T('Emin olmanın ölçüsü', 'Measuring sureness')), el('div.cols.c2.tight', { style: { marginTop: '1.1rem' } }, [
      el('div.stack', [el('h2', T('Kalibrasyon', 'Calibration')), ch(42.4, 25, g.slice(0, 617).concat(g.slice(618), [g[617]]), T('1.000 noktadan biri kırmızı', 'One of 1,000 dots is red')), el('p.body', [el('b', T('"%99,9 eminim" bir sözdür. ', '"99.9% sure" is a promise. ')), T('Bu sözü tutan bir tahminci, böyle dediği 1.000 durumun yaklaşık 1\'inde yanılır. Tek bir yanıta bakarak kalibrasyon ölçülemez.', 'A forecaster who keeps it is wrong in about 1 of the 1,000 cases in which it is said. Calibration cannot be measured from a single answer.')])]),
      at(1, el('div.stack', [el('h2', T('Brier puanı', 'Brier score')), ch(41, 25.4, b, T('Beklenen Brier puanı', 'Expected Brier score')), el('p.body', [T('Ceza, bildirilen olasılık ile sonuç arasındaki farkın karesidir. En iyi strateji, inanılan olasılığı olduğu gibi söylemektir: Uygun puanlama kuralı (proper scoring rule). ', 'The penalty is the squared difference between the reported probability and the outcome. The best strategy is to report what one believes: A proper scoring rule. '), R('gneiting')])]))]),
      at(2, el('p.lead', { style: { marginTop: '1rem', maxWidth: '88rem' } }, el('b', T('Sinyal hakkındaki ilk tahmininiz ve Yankı\'nın tahmini de bu kuralla puanlanacaktır.', 'Your first estimate about the signal and the estimate of Yankı will be scored with this rule too.')))));
  }, deep: function () { return [P.formula('brier'), el('p', T('r bildirilen olasılık, q gerçek olasılık, Y sonucun kendisidir (0 ya da 1). İkinci terim r\'ye bağlı değildir. İlk terim r = q olduğunda sıfırlanır. Örneğin q = 0,7 iken r = 0,7 beklenen cezayı 0,21\'e, r = 0,999 ise 0,30\'a götürür.', 'r is the reported probability, q the true probability and Y the outcome (0 or 1). The second term does not depend on r. The first term vanishes at r = q. For example, with q = 0.7, reporting r = 0.7 gives an expected penalty of 0.21, and r = 0.999 gives 0.30.'))]; } };

  /* ---------- standings ---------- */
  U.board = function (v, title, n, fin) {
    const l = P.board(), has = l.some(function (x) { return x.pts !== 0; });
    const avg = function (t) { return S.mean(l.filter(function (x) { return (x.p.team === 's' ? 's' : 'm') === t; }).map(function (x) { return x.pts; })); };
    X.put(v, el('h1', title));
    if (!l.length || !has) { X.put(v, el('p.lead', { style: { marginTop: '2rem' } }, T('Henüz puan kazanan yok.', 'No points yet.'))); return; }
    const m = [avg('m'), avg('s')], mx = Math.max(1, m[0], m[1]);
    X.put(v, el('div.cols', { style: { gridTemplateColumns: 'minmax(0,1fr) 34rem', marginTop: '1.6rem' } }, [
      el('div.lb', l.slice(0, n).map(function (x) { return el('div.r.in', { style: { animationDelay: (0.12 * (n - x.rank)) + 's' } }, [el('i', x.rank), D.planet(x.p.av == null ? x.id : x.p.av), el('span', X.pseudo(x.p)), el('b', X.num(x.pts))]); })),
      el('div.stack', [el('h2', T('Ekip ortalamaları', 'Team averages')), ['m', 's'].map(function (t, i) { return el('div', [el('div.rowx', { style: { justifyContent: 'space-between' } }, [el('span.body', X.t(C.TEAMS[t])), el('b.body', X.num(m[i], 1))]), el('div', { style: { height: '1.5rem', width: Math.max(1, 100 * m[i] / mx) + '%', background: i ? OCH : BLUE, borderRadius: '0 .3rem .3rem 0' } })]); }), fin || null])]));
  };
  SC.sira1 = { view: function (v) { U.board(v, T('Ara sıralama', 'Standings so far'), 10); } };
})(window);
