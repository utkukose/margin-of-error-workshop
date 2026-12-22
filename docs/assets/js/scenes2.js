/* The scenes of the projector, second half: tries, generated data, bias, the source of the signal. */
(function (root) {
  'use strict';
  const H = root.HP, P = H.P, SC = H.SC;
  if (!P) return;
  const C = H.C, X = H.X, S = H.S, A = H.A, D = H.D, el = X.el, sv = X.svg, at = P.at, U = H.U, Hunt = H.Hunt;
  const T = function (tr, en) { return X.lang === 'en' ? en : tr; };
  const R = X.ref, ch = U.ch, tx = U.tx, ln = U.ln, rc = U.rc;
  const BLUE = U.col.BLUE, OCH = U.col.OCH, GRN = U.col.GRN, RED = U.col.RED, INK = U.col.INK, GR = U.col.GR;

  /* ================= how many tries ================= */
  U.spec = function (o) {
    const q = C.HUNT.rows;
    return [X.t(q[0].o[o[0]]), X.t(q[2].o[o[2]]), o[1] ? X.t(q[1].o[o[1]]) : null, o[3] ? null : X.t(q[3].o[0])].filter(Boolean).join(', ');
  };
  /* the readings of one recording: two rows of dots, on and off the star */
  U.recording = function (seed, w, h) {
    const D = Hunt.make(seed), k = [], x = function (z) { return 160 + (Math.max(20, Math.min(80, z)) - 20) / 60 * (w - 172); }, r = S.rng(seed + 'y');
    [0, 1].forEach(function (g) {
      const y = 40 + g * 62, m = [];
      k.push(tx(0, y + 5, X.t(g ? C.HUNT.offs : C.HUNT.on), { class: 'v', 'font-size': 15 }), ln(160, y, w - 6, y, { stroke: '#CFD8C9' }));
      D.forEach(function (o) { if (o.g === g) { m.push(o.y[1]); k.push(sv('circle', { cx: x(o.y[1]), cy: y + (r() - 0.5) * 22, r: 5, fill: g ? '#9DB4CE' : BLUE, 'fill-opacity': 0.85, stroke: '#FBFCF8' })); } });
      k.push(ln(x(S.mean(m)), y - 22, x(S.mean(m)), y + 22, { stroke: RED, 'stroke-width': 3, 'stroke-linecap': 'round' }));
    });
    k.push(tx(160, h - 18, T('Zayıf', 'Weak'), {}), tx(w - 6, h - 18, T('Güçlü', 'Strong'), { 'text-anchor': 'end' }), tx((160 + w) / 2, h - 18, T('Ölçülen güç (kırmızı çizgi ortalamadır)', 'Measured power, the red line is the mean'), { 'text-anchor': 'middle' }));
    return ch(w / 10, h / 10, k, T('Örnek kayıt: Anten yıldıza ve başka yöne dönükken ölçülen değerler', 'Sample recording: Readings on and off the star'));
  };
  /* The phone screen of the hunt on the projector: one recording and one set of options. press(row, option) makes the options work. */
  U.phone = function (o, opt) {
    const r = Hunt.analyse(A.example(), o);
    return el('div.phone', { style: { fontSize: opt.size + 'rem' } }, [
      opt.q ? el('p.q', X.t(C.HUNT.q)) : null,
      el('div.pv', [el('b', X.pval(r.p)), el('span.tag' + (r.p < 0.05 ? '.hit' : ''), r.p < 0.05 ? T('p < 0,05', 'p < 0.05') : T('p ≥ 0,05', 'p ≥ 0.05'))]),
      X.strip(r),
      C.HUNT.rows.map(function (row, j) {
        return [el('span.l', X.t(row.t)), el('div.sg', row.o.map(function (q, i) {
          return el('button' + (opt.mark && o[j] === i && o[j] !== Hunt.START[j] ? '.new' : ''), { type: 'button', tabindex: -1, 'aria-pressed': o[j] === i ? 'true' : 'false', disabled: !opt.press, onclick: function () { this.blur(); opt.press(j, i); } }, X.t(row.short && row.short[i] || q));
        }))];
      })]);
  };
  let ex = null;   /* the options that are set on the screen */
  SC.pdeger = { view: function (v, s) {
    if (!P.soft || !ex || ex.s !== s) ex = { s: s, o: (s < 2 ? Hunt.START : A.CHOSEN).slice() };
    X.put(v, el('h1', T('p değeri nasıl yorumlanır?', 'How to read a p-value')),
      el('div.cols', { style: { gridTemplateColumns: '31rem minmax(0,1fr)', gap: '3.6rem', marginTop: '1.6rem', alignItems: 'start' } }, [
        U.phone(ex.o, { size: 1, q: true, mark: s === 2, press: function (j, i) { ex.o[j] = i; P.render(true); } }),
        el('div.stack', [
          U.part(T('Kayıtta neler var?', 'What is in the recording?'), T('Gözlemevindeki her kayıtta 60 ölçüm bulunmaktadır. Mavi noktalar anten yıldıza dönükken, açık renkli noktalar başka bir yöne dönükken yapılan ölçümlerdir. Kırmızı çizgiler iki grubun ortalamasını göstermektedir. Kayıtta sinyal varsa bu iki ortalamanın farklı olması beklenir.', 'Each recording of the observatory has 60 readings. The blue dots were measured with the antenna on the star, the light ones with the antenna pointing elsewhere. The red lines are the means of the two groups. If there is a signal, the two means are expected to differ.')),
          at(1, U.part(T('p değeri neyi göstermektedir?', 'What does the p-value show?'), T('p değeri, gerçekte hiçbir fark yokken en az bu kadar büyük bir farkın şans eseri ortaya çıkma olasılığıdır. p\u00a0=\u00a00,567 ise sinyal bulunmayan 100 kaydın yaklaşık 57\'sinde böyle bir fark görülür. 0,05\'in altındaki değerler genellikle istatistiksel olarak anlamlı kabul edilmektedir.', 'It is the probability that a difference at least this large appears by chance when there is no real difference. When p\u00a0=\u00a00.567, about 57 of 100 recordings without a signal would show such a difference. Values below 0.05 are commonly called statistically significant.'))),
          at(2, U.part(T('Seçenekler değiştirildiğinde ne olur?', 'What happens when the options change?'), T('Seçenekler değiştirildiğinde aynı kayıt yeniden analiz edilir. Bu örnekte "1,2\u00a0GHz" ve "Rüzgârsız" seçildiğinde p\u00a0=\u00a00,041 olmuştur. Sizce bu kayıtta sinyal var mıdır?', 'The same recording is analysed again. In this example, "1.2\u00a0GHz" and "No wind" give p\u00a0=\u00a00.041. Is there a signal in this recording?')))])]));
  } };
  const pc1 = {};
  function bestP(id, k) { const q = P.room + id + ':' + k; if (pc1[q] == null) pc1[q] = Hunt.analyse(A.recording(P.room || '0', id), Hunt.ALL[k]).p; return pc1[q]; }
  SC.av = { view: function (v, s) {
    X.put(v, el('h1', T('Sinyal avı', 'Signal hunt')));
    if (s === 0) {
      X.put(v, el('p.lead', { style: { margin: '1rem 0 2.2rem', maxWidth: '88rem' } }, T('Her telefona farklı bir gözlem kaydı gönderilecek. Kayıttaki 60 gözlemin yarısında anten yıldıza, diğer yarısında başka bir yöne dönüktür. İki grup arasında fark varsa kayıtta sinyal olabilir.', 'Each phone receives its own recording: In half of the 60 observations the antenna points at the star, in the other half it points elsewhere. A difference between the two groups may mean a signal.')),
        el('div.cols', { style: { gridTemplateColumns: 'repeat(3,minmax(0,1fr))' } }, [
          el('div.rule', [el('h2', T('Kaydı analiz ediniz', 'Analyse')), el('p.body', T('Frekans bandını, aykırı değer kuralını, gözlem saatlerini ve gözlem sayısını seçtiğinizde p değeri hemen hesaplanır.', 'Choose the band, the outlier rule, the hours and the number of observations. The p-value appears at once.'))]),
          el('div.rule', [el('h2', T('Kararınızı veriniz', 'Decide')), el('p.body', T('Süre dolmadan "Sinyal var" ya da "Sinyal yok" seçeneğini işaretleyiniz.', 'Mark your decision before time runs out: Signal or no signal.'))]),
          el('div.rule', [el('h2', T('Puanlama', 'Score')), el('p.body', T('Doğru karar 20 puan kazandırır. Gürültüyü sinyal sanıp duyurmak ise gözlemevinin itibarını zedeler.', 'A correct decision earns 20 points. A false alarm costs the observatory its reputation.'))])]),
        el('div.cols', { style: { gridTemplateColumns: '56rem minmax(0,1fr)', marginTop: '1.8rem', alignItems: 'end' } }, [U.recording('ornek-kayit', 600, 172), el('div', P.startHint())]));
      return;
    }
    X.put(v, el('div.cols.c2', { style: { marginTop: '1.4rem' } }, [el('div', { style: { paddingTop: '1rem' } }, P.timerBox()), el('div.cols.c2', [
      el('div.rule', [el('div.big', { id: 'tries' }, '0'), el('p.unit', T('analiz denendi', 'analyses tried'))]),
      el('div.rule', [el('div.big', { id: 'hits' }, '0'), el('p.unit', T('telefonda p < 0,05 bulundu', 'phones have seen p < 0.05'))])])]),
      el('div', { style: { marginTop: '1.8rem' } }, U.say(T('Aramayı bırakmayınız! Yeterince denerseniz mutlaka bir şey bulursunuz.', 'Keep searching. If you search long enough, you will always find something.'))),
      el('div', { id: 'chase', style: { marginTop: '1.6rem' } }));
    const a = P.act.av; SC.av.live(a && (a.now || a.rows) || []);
  }, live: function (rows) {
    /* the smallest p-value of every phone on a log scale, drifting to the left as the search goes on */
    const box = document.getElementById('chase');
    if (box) {
      const w = 890, h = 168, x = function (p) { return 30 + (w - 60) * (Math.log10(Math.max(0.001, p)) + 3) / 3; }, pile = {}, k = [rc(x(0.001), 24, x(0.05) - x(0.001), h - 58, '#F9E3E0')];
      const ps = rows.map(function (r) { return bestP(r.id, Math.min(119, r.v.m[0] * 100 + r.v.m[1])); }), bw = 17, mx = {};
      ps.forEach(function (p) { const b = Math.round(x(p) / bw); mx[b] = (mx[b] || 0) + 1; });
      const st = Math.min(15, (h - 62) / Math.max.apply(null, Object.keys(mx).map(function (b) { return mx[b]; }).concat([1])));
      ps.forEach(function (p) { const b = Math.round(x(p) / bw), n = pile[b] = (pile[b] || 0) + 1; k.push(sv('circle', { cx: b * bw, cy: h - 34 - n * st + st / 2, r: Math.min(6.4, st * 0.46), fill: p < 0.05 ? RED : BLUE })); });
      k.push(ln(20, h - 34, w - 20, h - 34, { stroke: INK, 'stroke-width': 1.5 }));
      [0.001, 0.01, 0.05, 0.1, 0.5, 1].forEach(function (p) { k.push(ln(x(p), h - 34, x(p), h - 28, { stroke: INK }), tx(x(p), h - 12, X.num(p, p >= 1 ? 0 : p === 0.5 || p === 0.1 ? 1 : p === 0.001 ? 3 : 2), { 'text-anchor': 'middle', 'font-size': 14, class: p === 0.05 ? 'v' : '' })); });
      k.push(tx(30, 14, T('Her telefonda şu ana kadar bulunan en küçük p değeri', 'Smallest p found so far on each phone'), { class: 'v', 'font-size': 15 }));
      X.put(X.clear(box), ch(89, 16.8, k, T('Bulunan en küçük p değerleri', 'Smallest p-values found')));
    }
    const t = document.getElementById('tries'), h = document.getElementById('hits');
    if (!t) return;
    t.textContent = X.num(S.sum(rows.map(function (r) { return r.v.t[0]; })));
    h.textContent = X.num(rows.filter(function (r) { return bestP(r.id, Math.min(119, r.v.m[0] * 100 + r.v.m[1])) < 0.05; }).length);
  } };

  function hist(ps, w, h, col, lab) {
    const b = new Array(20).fill(0), k = [];
    ps.forEach(function (p) { b[Math.min(19, Math.floor(p * 20))]++; });
    const m = Math.max.apply(null, b.concat([4])), y = function (c) { return h - 26 - (h - 52) * c / m; }, bw = (w - 10) / 20;
    b.forEach(function (c, i) { k.push(rc(5 + i * bw + 1, y(c), bw - 2, h - 26 - y(c), i === 0 ? RED : col, { rx: 2 })); });
    k.push(ln(5, h - 26, w - 5, h - 26, { stroke: INK, 'stroke-width': 1.5 }));
    [0, 0.25, 0.5, 0.75, 1].forEach(function (p) { k.push(tx(5 + p * (w - 10), h - 8, X.num(p, p % 0.5 ? 2 : p === 0.5 ? 1 : 0), { 'text-anchor': p === 0 ? 'start' : p === 1 ? 'end' : 'middle' })); });
    k.push(tx(5 + bw / 2, y(b[0]) - 6, b[0], { 'text-anchor': 'middle', class: 'v', 'font-size': 15 }));
    return ch(w / 10, h / 10, k, lab);
  }
  SC.avson = { uses: ['av'], view: function (v, s) {
    const r = P.res('av'), ann = r.list.filter(function (x) { return x.d === 1; }).sort(function (a, b) { return a.p - b.p; });
    const wh = function (id) { const p = P.people[id]; return p ? X.pseudo(p) : null; };
    if (s === 0) {
      X.put(v, el('h1', r.yes ? T('Toplam ', 'The room announced ') + X.num(r.yes) + T(' sinyal duyurdunuz', r.yes === 1 ? ' signal' : ' signals') : T('Hiç sinyal duyurmadınız', 'The room announced no signal')),
        el('p.lead', { style: { margin: '.9rem 0 1.6rem', maxWidth: '88rem' } }, T('Kararını bildiren ', 'Of the ') + X.num(r.decided) + T(' kişi arasında "Sinyal var" diyenlerin oranı ', ' people who decided, ') + X.pc(r.rate.p) + T(' oldu. Bu süre içinde toplam ', ' said "Signal". The room tried ') + X.num(r.tries) + T(' analiz denendi.', ' analyses.')),
        el('table.t', ann.slice(0, 6).map(function (x) { return el('tr.in', [wh(x.id) ? el('td', { style: { width: '24rem' } }, wh(x.id)) : null, el('td', { style: { fontWeight: 400 } }, U.spec(x.spec)), el('td', { style: { width: '13rem', textAlign: 'right', fontWeight: 600 } }, X.pval(x.p))]); })),
        ann.length ? el('div', { style: { marginTop: '1.6rem' } }, U.say(T('Haber başlığını hazırladım: "Yıldızdan ', 'The headline is ready: "') + X.num(ann.length) + T(' ayrı sinyal geldi!"', ' separate signals from the star!"'))) : null);
      return;
    }
    if (s === 1) {
      X.put(v, el('div.now', { style: { position: 'relative', padding: '2.6rem 0 1rem' } }, [el('p.hand', { style: { fontSize: '9.6rem' } }, T('Hepsi gürültüydü.', 'It was all noise.')), el('div', { style: { width: '56rem' } }, D.under('now'))]),
        el('p.lead', { style: { margin: '1.4rem 0 2.2rem', maxWidth: '84rem' } }, T('Telefonlarınıza gönderilen kayıtlar rastgele sayılardan oluşturulmuştu. Hiçbirinde gerçek bir sinyal yoktu.', 'Every recording was made of random numbers. None of them contained a signal.')),
        el('div.cols.c2', [el('div.rule', [el('div.big', X.pc(0.05)), el('p.unit', T('önceden planlanmış tek bir testte beklenen yanlış alarm oranı', 'false alarm rate expected from a single planned test'))]),
          el('div.rule', [el('div.big', { style: { color: RED } }, X.pc(r.rate.p)), el('p.unit', [T('sizin yanlış alarm oranınız', 'false alarm rate of the room'), el('br'), T('%95 GA: ', '95% CI: ') + X.pc(r.rate.lo) + T(' ile ', ' to ') + X.pc(r.rate.hi)])])]));
      return;
    }
    if (s === 2) {
      const n = Hunt.scan(A.example()).filter(function (p) { return p < 0.05; }).length;
      const col = function (t, sub, o) { return el('div', [el('h2', t), el('p.small', { style: { margin: '.1rem 0 .8rem' } }, sub), U.phone(o, { size: 0.8 })]); };
      X.put(v, el('h1', T('Aynı kayıt, üç farklı p değeri', 'The same recording, three p-values')), el('div.cols', { style: { gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '2.4rem', marginTop: '1.1rem' } }, [
        col(T('İlk analiz', 'The first analysis'), T('Üç bandın ortalaması, bütün saatler, ilk 40 gözlem', 'Mean of the bands, all hours, first 40'), Hunt.START),
        col(T('İki seçim sonra', 'Two choices later'), T('1,2 GHz bandı ve yalnızca rüzgârsız saatler', '1.2 GHz and only the hours without wind'), A.CHOSEN),
        col(T('Önceden planlanan analiz', 'The planned analysis'), T('Hiçbir seçim yapılmadan 60 gözlemin tamamı', 'All 60 observations without any choice'), Hunt.PLAN)]),
        el('p.lead', { style: { marginTop: '1.1rem', maxWidth: '89rem' } }, [el('b', T('Örnek kayıtta da sinyal yoktu. ', 'There was no signal in the sample recording either. ')), T('Üç ekranda da aynı kayıt kullanılmış, sadece analiz seçenekleri değiştirilmiştir. Bu kayıtla yapılabilecek 120 analizin ' + n + '\'ünde p değeri 0,05\'in altındadır. Raporda yalnızca ortadaki ekrana yer verilirse okuyucu bir sinyal bulunduğunu düşünür.', 'All three screens show the same recording, and only the options differ. Of its 120 possible analyses, ' + n + ' give a p-value below 0.05. A reader who is shown only the middle screen will believe in a signal.')]));
      return;
    }
    X.put(v, el('h1', T('Aynı kayıtlardan iki farklı sonuç', 'The same noise, two different p')), el('div.cols.c2', { style: { marginTop: '1.4rem' } }, [
      el('div.stack', [el('h2', T('Önceden planlanan tek analiz', 'The one planned analysis')), hist(r.plan, 420, 190, '#9DB4CE', T('Planlanan analizin p değerleri', 'p-values of the planned analysis')), el('p.body', T('Analiz, veriye bakılmadan önce seçildiğinde p değerleri 0 ile 1 arasına dengeli biçimde dağılmaktadır. 0,05\'in altında kalan kayıt sayısı: ', 'With the analysis chosen before seeing the data, p-values spread between 0 and 1. Below 0.05: ') + r.plan.filter(function (p) { return p < 0.05; }).length + ' / ' + r.n)]),
      el('div.stack', [el('h2', T('Denemelerde bulunan en küçük p', 'The smallest p found by searching')), hist(r.best, 420, 190, '#9DB4CE', T('Bulunan en küçük p değerleri', 'Smallest p-values found')), el('p.body', T('Aynı kayıtlarda farklı analizler denendiğinde p değerleri sıfıra doğru yığılmaktadır. 0,05\'in altında kalan kayıt sayısı: ', 'On the same recordings, the p-values reached by trying pile up on the left. Below 0.05: ') + r.best.filter(function (p) { return p < 0.05; }).length + ' / ' + r.n)])]),
      at(4, el('div.cols', { style: { gridTemplateColumns: '22rem minmax(0,1fr)', marginTop: '1.4rem', alignItems: 'center' } }, [el('div.big', { style: { color: RED } }, X.pc(r.any / r.n)), el('p.lead', [T('Bir YZ etmeni de aynı işi yapabilir. Bu ekranda toplam ', 'As an AI agent could do, '), el('b', X.num(r.scanned) + T(' analiz', ' analyses')), T(' bir saniyeden kısa sürede tarandı. En az bir "anlamlı" sonuç bulunan kayıtların oranı ' + X.pc(r.any / r.n) + ' oldu. Raporda yalnızca o sonuç yer alırsa okuyucu diğer 119 denemeden haberdar olamaz.', ' were scanned on this screen in less than a second. This share of the recordings gave at least one "significant" result. If only that result is reported, the reader never sees the other 119 tries.')])])));
  }, deep: function () {
    const r = P.res('av');
    return [P.formula('fwer'), el('p', T('α tek bir testteki yanlış alarm oranını, k ise test sayısını göstermektedir. Formül, testlerin birbirinden bağımsız olduğu durum için geçerlidir. Buradaki 120 analiz aynı veriye dayandığı için birbiriyle ilişkilidir. Bu nedenle oran 1 - 0,95¹²⁰ ≈ 0,998 yerine, simülasyona göre yaklaşık 0,70 olmaktadır. Bu oturumda elde edilen oran: ', 'α is the false alarm rate of one test and k the number of tests. The formula holds for independent tests. The 120 analyses share the same data and are correlated, so the rate is not 1 - 0.95¹²⁰ ≈ 0.998 but about 0.70 by simulation. In the room it was ') + X.pc(r.anyCI.p) + T(' (%95 GA: ', ' (95% CI: ') + X.pc(r.anyCI.lo) + T(' ile ', ' to ') + X.pc(r.anyCI.hi) + ').')];
  } };

  SC.catal = { view: function (v, s) {
    const a = [[T('Tek analiz', 'One rule'), 5, ''], [T('İki ölçüm', 'Two outcomes'), 9.5, ''], [T('Ek gözlem', 'Extra data'), 7.7, ''], [T('Ek değişken', 'Covariate'), 11.7, ''], [T('Koşul seçimi', 'Condition choice'), 12.6, ''], [T('Hepsi birlikte', 'All together'), 60.7, '']];
    const g1 = [];
    a.forEach(function (r, i) { const y = 4 + i * 29, W = r[1] * 1.75; g1.push(tx(100, y + 16, r[0], { 'text-anchor': 'end', 'font-size': 13.5 }), rc(108, y, W, 21, i === 5 ? RED : i ? '#9DB4CE' : GR, { rx: 3 }), tx(114 + W, y + 16, X.pc(r[1] / 100, r[1] % 1 ? 1 : 0), { class: 'v', 'font-size': 14.5 })); });
    const x = function (o) { return 14 + (o - 0.5) / 2.6 * 236; }, g2 = [ln(10, 110, 262, 110, { stroke: INK, 'stroke-width': 1.5 })];
    [1, 2, 3].forEach(function (o) { g2.push(ln(x(o), 110, x(o), 116, { stroke: INK }), tx(x(o), 134, o, { 'text-anchor': 'middle', 'font-size': 14 })); });
    g2.push(ln(x(1), 20, x(1), 110, { stroke: '#56616F', 'stroke-dasharray': '6 4', 'stroke-width': 1.5 }), rc(x(0.89), 58, x(2.93) - x(0.89), 16, '#9DB4CE', { rx: 3 }), sv('circle', { cx: x(1.31), cy: 66, r: 9, fill: BLUE, stroke: '#FBFCF8', 'stroke-width': 2 }), tx(x(0.89) - 6, 71, X.num(0.89, 2), { class: 'v', 'text-anchor': 'end' }), tx(x(2.93), 48, X.num(2.93, 2), { class: 'v', 'text-anchor': 'end' }), tx(x(1.31) + 6, 94, T('ortanca ', 'median ') + X.num(1.31, 2), { class: 'v' }), tx(136, 156, T('Odds oranı', 'Odds ratio'), { 'text-anchor': 'middle', 'font-size': 14 }));
    const g3 = [ln(136, 10, 136, 140, { stroke: '#56616F', 'stroke-dasharray': '6 4', 'stroke-width': 1.5 }), tx(136, 158, T('Tarafsız prompt', 'Neutral prompt'), { 'text-anchor': 'middle', 'font-size': 14 })];
    [[T('"Etki yok"', '"Find no effect"'), -1], [T('"Etki var"', '"Find an effect"'), 1]].forEach(function (q, i) {
      const y = 44 + i * 58, d = q[1] * 88;
      g3.push(ln(136, y + 14, 136 + d, y + 14, { stroke: i ? BLUE : RED, 'stroke-width': 5, 'stroke-linecap': 'round' }), sv('path', { d: 'M' + (136 + d - q[1] * 13) + ' ' + (y + 4) + 'L' + (136 + d) + ' ' + (y + 14) + 'L' + (136 + d - q[1] * 13) + ' ' + (y + 24), fill: 'none', stroke: i ? BLUE : RED, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }), tx(i ? 262 : 10, y - 6, q[0], { 'text-anchor': i ? 'end' : 'start', class: 'v', 'font-size': 14 }));
    });
    const col = function (t, sub, g, txt) { return el('div.stack', [el('h2', t), el('p.small', sub), ch(27.2, 18, g, t), el('p.body', txt)]); };
    X.put(v, el('h1', T('Analiz tercihleri sonucu ne kadar etkiler?', 'Forking paths')), el('p.lead', { style: { margin: '.7rem 0 1.3rem', maxWidth: '88rem' } }, T('Az önce yaşadığınız durum, araştırmacıların ve YZ etmenlerinin de karşısına çıkmaktadır. Kötü niyet olmasa bile seçeneklerin çokluğu yanlış sonuçlara yol açabilir.', 'What happened in the room also happens to researchers and AI agents. It takes no bad intent, only many options.')),
      el('div.cols.tight', { style: { gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '3.2rem' } }, [
        col(T('Tek araştırmacı', 'One researcher'), T('Yanlış pozitif oranı (simülasyon)', 'False-positive rate, simulation'), g1, [T('Dört küçük esneklik bir araya geldiğinde yanlış pozitif oranı %5\'ten %60,7\'ye çıkmaktadır. ', 'Four small freedoms together raise the false-positive rate from 5% to 60.7%. '), R('simmons')]),
        at(1, col(T('29 ekip, aynı veri', '29 teams, one data set'), T('Aynı soru için elde edilen tahminler', 'Estimates for the same question'), g2, [T('Aynı veriyi inceleyen 29 ekip, 0,89 ile 2,93 arasında değişen sonuçlar bulmuştur. Ekiplerin 20\'si etkiyi anlamlı bulmuş, 9\'u bulmamıştır. ', '29 teams found results from 0.89 to 2.93 in the same data. 20 found a significant effect and 9 did not. '), R('silber')])),
        at(2, col(T('14 LLM, aynı veri', '14 LLMs, one data set'), T('Prompttaki beklentiye göre tahminler (şema)', 'Estimates that move with the prompt (schematic)'), g3, [T('Prompta beklenen sonuç yazıldığında LLM\'lerin hesapladığı etki o yöne kaymaktadır. En isabetli modeller, çoğu zaman bu durumdan en çok etkilenen modeller arasındadır. ', 'When the prompt states the wanted result, the effect that LLMs compute moves in that direction. The most accurate models are often among the most affected. '), R('allen')]))]));
  }, deep: function () { return [el('p', T('Fizikte aynı soruna "başka yere bakma etkisi" (look-elsewhere effect) denmektedir: Tepe, taranan aralığın herhangi bir yerinde de çıkabilirdi. Bu nedenle yerel p değeri, deneme sayısını hesaba katan bir çarpanla büyütülerek genel p değerine dönüştürülür [' + C.REF_NO.gross + '].', 'Physics calls the same problem the look-elsewhere effect: A peak could have appeared anywhere in the range searched. The local p-value is multiplied by a trial factor to obtain the global p-value [' + C.REF_NO.gross + '].')), P.formula('bonf')]; } };

  SC.onlem = { uses: ['av'], view: function (v, s) {
    const r = P.res('av');
    const rows = [
      [T('Analiz planı önceden yazılmalıdır.', 'The plan comes first.'), T('Araştırma sorusu, ölçütler ve analiz yöntemi veriye bakılmadan önce kaydedilir. YZ aracına yazılacak prompt da bu plana eklenir.', 'Question, outcome and analysis are recorded before the data are seen. The prompt given to AI is part of the plan.')],
      [T('Bütün denemeler kaydedilmelidir.', 'The tries are counted.'), T('Denenen analizlerin hepsi raporda belirtilir. Amerikan İstatistik Derneği (ASA) de doğru bir çıkarım için eksiksiz raporlamanın ve şeffaflığın gerekli olduğunu vurgulamaktadır.', 'Every analysis tried is reported. The ASA statement asks for full reporting and transparency as a condition of proper inference.')],
      [T('Anlamlılık eşiği düzeltilmelidir.', 'The threshold is adjusted.'), T('Çoklu test düzeltmesi uygulanır ya da bulgu, analizde hiç kullanılmamış yeni bir veriyle sınanır.', 'The threshold is corrected for multiple testing, or the finding is tested on new data that were never used.')],
      [T('Makul analizlerin tümü sunulmalıdır.', 'All paths are shown.'), T('Tek bir p değeri vermek yerine, makul görülen bütün analizlerin sonuçları bir arada gösterilir.', 'The results of all reasonable analyses are presented together, not a single p-value.')]
    ];
    X.put(v, el('h1', T('Analizi YZ\'ye yaptırmadan önce', 'Before AI runs the analysis')), el('div.cols', { style: { gridTemplateColumns: 'minmax(0,1fr) 30rem', marginTop: '1.6rem' } }, [
      el('table.t', rows.map(function (q, i) { return at(i, el('tr', [el('td', { style: { width: '20rem' } }, q[0]), el('td', { style: { fontWeight: 400 } }, [q[1], i === 1 ? [' ', R('asa')] : null])])); })),
      at(2, el('div.stack', [el('h2', T('Sizin kayıtlarınızda', 'In the room\'s recordings')),
        el('div.rule', [el('div.mid', { style: { color: RED } }, X.pc(r.any / r.n)), el('p.unit', T('p < 0,05 eşiğiyle "sinyal" bulunan kayıtların oranı', 'recordings with a "signal" at p < 0.05'))]),
        el('div.rule', [el('div.mid', { style: { color: GRN } }, X.pc(r.bonf / r.n)), el('p.unit', T('Bonferroni düzeltmesinden sonra (0,05 / 120 ≈ 0,0004) kalan kayıtların oranı', 'left with the Bonferroni threshold (0.05 / 120 ≈ 0.0004)'))])]))]));
  }, deep: function () { return [P.formula('bonf'), el('p', T('Bonferroni düzeltmesi, testler ilişkili olsa bile aile düzeyindeki hata oranını α\'nın altında tutar. Ancak testler ilişkili olduğunda gereğinden katı bir eşik ortaya çıkar. Güç kaybı önemliyse Holm yöntemi ya da yanlış keşif oranının denetlenmesi düşünülebilir.', 'Bonferroni keeps the family-wise error rate below α even when the tests are correlated, but it is stricter than needed in that case. When the loss of power matters, the Holm method or control of the false discovery rate can be considered.'))]; } };

  /* ================= generated data ================= */
  function strip(pool, n, size, lines) {
    const l = pool.slice(0, n);
    return el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '.1rem', height: size * 1.27 * (lines || 1) + 0.1 * ((lines || 1) - 1) + 'rem', overflow: 'hidden' } }, l.map(function (x) { const a = D.alien(x[0], x[1]); a.style.width = size + 'rem'; return a; }));
  }
  const GEN = function (g) { return g ? g + '. ' + T('nesil', 'generation').toString() : T('Arşiv', 'Archive'); };
  const genName = function (g) { return X.lang === 'tr' ? (g ? g + '. nesil' : 'Arşiv') : (g ? 'Generation ' + g : 'Archive'); };
  U.rows = function (gens, size, n, lines) {
    return el('div', gens.map(function (p, g) { return el('div.sky' + (g === gens.length - 1 && P.fwd ? '.in' : ''), { style: { display: 'grid', gridTemplateColumns: '9.5rem minmax(0,1fr)', alignItems: 'center', padding: '.45rem 1.2rem', marginBottom: '.6rem' } }, [el('b', { style: { color: '#fff', fontSize: '1.4rem' } }, genName(g)), strip(p, n, size, lines)]); }));
  };
  SC.atlas = { view: function (v, s) {
    X.put(v, el('h1', T('Uzaylı portresi', 'Alien portraits')));
    const a = P.act.atlas;
    if (s === 0) {
      X.put(v, el('p.lead', { style: { margin: '.9rem 0 1.8rem', maxWidth: '88rem' } }, T('Sinyali gönderenler neye benzer? Gözlemevinin arşivinde, farklı kişilerin çizdiği 60 portre bulunmaktadır. Bu etkinlikte Yankı\'nın yerine siz geçeceksiniz: Telefonunuzda göreceğiniz beş portreye en çok benzeyen yeni bir portre hazırlayınız.', 'What does the sender look like? The archive of the observatory holds 60 portraits drawn by different people. This time you are Yankı: Make the new portrait that best resembles the five on your phone.')),
        U.rows([A.archive()], 3.62, 60, 3), el('p.body', { style: { marginTop: '1.4rem', maxWidth: '88rem' } }, T('Her nesilde yalnızca bir önceki neslin portreleri gösterilecek. Etkinlik üç nesil sürecek ve en benzer portreler 10 puana kadar kazandıracak.', 'Each generation sees only the portraits of the previous one. The game lasts three generations, and a close match earns up to 10 points.')), P.startHint());
      return;
    }
    X.put(v, el('div', { style: { margin: '1.2rem 0' } }, U.rows(a.gens, 5.1, 15)));
    if (P.run) X.put(v, el('div', { style: { maxWidth: '56rem' } }, [el('p.body', { style: { marginBottom: '.6rem' } }, genName(a.gens.length) + T(' hazırlanmaktadır.', ' is being drawn.')), P.timerBox()]));
    else if (a.status === 'done') X.put(v, el('p.lead', T('Üç nesil tamamlandı. Sizce arşivdeki çeşitliliğe ne oldu?', 'Three generations are complete. What happened to the variety in the archive?')));
  } };

  SC.cokus = { uses: ['atlas'], view: function (v, s) {
    const r = P.res('atlas'), a = P.act.atlas, w = 430, h = 270, n = r.gens.length;
    const x = function (g) { return 50 + g * 112; }, y = function (q) { return h - 40 - (h - 66) * Math.min(36, q) / 36; };
    const k = [0, 10, 20, 30].map(function (q) { return [ln(36, y(q), w - 6, y(q), { stroke: '#DDE4D8' }), tx(28, y(q) + 5, q, { 'text-anchor': 'end' })]; });
    r.gens.forEach(function (g, i) { k.push(tx(x(i), h - 14, genName(i), { 'text-anchor': 'middle', 'font-size': 14 })); });
    if (s >= 2) {
      const real = A.withReal(3, 6, a.gens[1].length);
      k.push(sv('path', { d: U.path(real.map(function (q, i) { return [x(i), y(q)]; })), fill: 'none', stroke: GRN, 'stroke-width': 3, 'stroke-dasharray': '12 7' }), tx(x(3) + 24, y(Math.max(real[1], real[2])) - 20, T('Gerçek veriler korunsaydı (simülasyon)', 'If real data had stayed (simulation)'), { 'text-anchor': 'end', class: 'v', 'font-size': 14 }));
    }
    [['shape', OCH], ['hue', BLUE]].forEach(function (q, j) {
      const d = r.gens.map(function (g) { return g[q[0]]; }), o = j ? -5 : 5;
      k.push(sv('path', { d: U.path(d.map(function (g, i) { return [x(i) + o, y(g.sd)]; })), fill: 'none', stroke: q[1], 'stroke-width': 2.6 }));
      d.forEach(function (g, i) { k.push(ln(x(i) + o, y(g.lo), x(i) + o, y(g.hi), { stroke: q[1], 'stroke-width': 2 }), sv('circle', { cx: x(i) + o, cy: y(g.sd), r: 6, fill: q[1], stroke: '#FBFCF8', 'stroke-width': 2 })); });
    });
    const d0 = r.gens[0].hue.sd, d3 = r.gens[n - 1].hue.sd;
    X.put(v, el('h1', T('Üç nesil sonra çeşitlilik azaldı mı?', 'Lost variety')), el('div.cols', { style: { gridTemplateColumns: 'minmax(0,1fr) 43rem', marginTop: '1.3rem', gap: '2.6rem' } }, [
      el('div', [U.rows(a.gens, 4.2, 7)]),
      el('div.stack', [el('div.key', [[BLUE, T('Renk', 'Colour')], [OCH, T('Biçim', 'Shape')]].map(function (q) { return el('span', [el('i', { style: { '--k': q[0] } }), q[1]]); }).concat([el('span', T('Standart sapma ve %95 güven aralığı', 'Standard deviation with 95% interval'))])), ch(43, 27.4, k, T('Nesillere göre standart sapma', 'Standard deviation by generation'))])]),
      el('p.lead', { style: { marginTop: '.6rem', maxWidth: '88rem' } }, [el('b', T('Renkteki standart sapma arşivde ', 'The standard deviation of colour was ') + X.num(d0, 1) + T(' iken 3. nesilde ', ' in the archive and ') + X.num(d3, 1) + T(' oldu. ', ' in generation 3. ')), d3 < 0.8 * d0 ? T('Hiçbiriniz çeşitliliği azaltmaya çalışmadınız, ancak herkes gördüğü portrelerin ortalamasına yaklaştığı için alışılmadık portreler kayboldu.', 'Nobody tried to erase variety. Everyone drew the "most typical" one, and the unusual portraits vanished.') : T('Bu oturumda çeşitlilik belirgin biçimde azalmadı. Herkes gördüğü portrelerin ortalamasını çizseydi alışılmadık portreler zamanla kaybolurdu.', 'Variety did not fall clearly in this room. If everyone had drawn the "most typical" one, the unusual portraits would have vanished.')]),
      at(1, el('p.body', { style: { marginTop: '.9rem', maxWidth: '88rem' } }, [el('b', T('Model çöküşü: ', 'Model collapse. ')), T('Kendi ürettikleri verilerle tekrar tekrar eğitilen modellerde de gerçek dağılımın uç kısımları kaybolmaktadır. ', 'Models trained again and again on data they generated also lose the tails of the original distribution. '), R('shum'), s >= 2 ? [' ', T('Eğitimde gerçek veriler korunur ve sentetik veriler bunlara eklenirse çöküş önlenebilmektedir. ', 'Collapse can be avoided when real data stay in training and synthetic data are added to them. '), R('gerst')] : null])));
  }, deep: function () { return [P.formula('varm'), el('p', T('Herkes gördüğü m = 5 portrenin ortalamasını çizseydi standart sapma her nesilde √5 ≈ 2,24 kat küçülürdü. Kişiler arasındaki farklar nedeniyle sizin portrelerinizdeki düşüş daha yavaştır. Bu etkinlik, model çöküşünü anlatmak için hazırlanmış bir benzetmedir. LLM eğitimindeki çöküş ise sonlu örneklemden ve yaklaşım hatasından kaynaklanmaktadır.', 'If every player drew the mean of m = 5 portraits, the standard deviation would shrink by a factor of √5 ≈ 2.24 in each generation. The curve of the room falls more slowly because people differ. The game is an analogy: In LLM training, collapse comes from finite samples and approximation error.'))]; } };

  SC.buyukn = { view: function (v, s) {
    const N = [100, 10000, 1000000], w = 860, h = 218, x = function (q) { return 40 + (q - 0.36) / 0.32 * (w - 80); }, k = [];
    k.push(ln(20, h - 40, w - 20, h - 40, { stroke: INK, 'stroke-width': 1.5 }));
    [0.4, 0.45, 0.5, 0.55, 0.6, 0.65].forEach(function (q) { k.push(ln(x(q), h - 40, x(q), h - 34, { stroke: INK }), tx(x(q), h - 16, X.pc(q), { 'text-anchor': 'middle', 'font-size': 14 })); });
    k.push(ln(x(0.5), 6, x(0.5), h - 40, { stroke: GRN, 'stroke-width': 3 }), tx(x(0.5) - 10, 20, T('Gerçek değer', 'True value'), { 'text-anchor': 'end', class: 'v', 'font-size': 16 }));
    N.slice(0, s + 1).forEach(function (n, i) {
      const e = 0.56, m = 1.96 * Math.sqrt(e * (1 - e) / n), y = 50 + i * 48, a = Math.max(20, x(e - m)), b = Math.min(w - 20, x(e + m));
      k.push(sv('g', { class: i === s && P.fwd ? 'fadein' : '' }, [ln(a, y, b, y, { stroke: RED, 'stroke-width': 5, 'stroke-linecap': 'round' }), sv('circle', { cx: x(e), cy: y, r: 8, fill: RED }), tx(Math.max(b, x(e) + 14) + 16, y + 6, 'n = ' + X.num(n) + ',  ±' + X.num(100 * m, n > 5000 ? (n > 5e5 ? 2 : 1) : 0), { class: 'v', 'font-size': 18 })]));
    });
    X.put(v, el('h1', T('Bir milyon sentetik yanıt yeterli mi?', 'A million generated answers')), el('p.lead', { style: { margin: '.7rem 0 1.1rem', maxWidth: '88rem' } }, T('Bir ankete verilen yanıtları YZ ile oluşturduğumuzu düşünelim. Gerçekte "evet" diyenlerin oranı %50 olsun. Model ise bu gruptaki görüşleri biraz yanlış öğrendiği için %56 oranında "evet" yanıtı üretsin.', 'Suppose AI generates the answers to a survey. The true share is 50%, but the model has learned the view of this group slightly wrong and generates 56%.')),
      ch(86, 21.8, k, T('Örneklem büyüdükçe daralan, ancak gerçek değerin dışında kalan güven aralıkları', 'Intervals that narrow in the wrong place as n grows')),
      at(2, el('p.lead', { style: { marginTop: '.8rem', maxWidth: '88rem' } }, el('b', T('Örneklem büyüdükçe aralık daraldı, ancak gerçek değere yaklaşmadı.', 'The interval narrowed as n grew, but it did not move closer to the truth.')))),
      at(3, el('p.lead', { style: { marginTop: '.5rem', maxWidth: '88rem' } }, [T('İstatistik derslerinden bilinen hata payı formülü yalnızca örneklemeden kaynaklanan değişkenliği hesaba katar, yanlılığı ise göstermez. Sentetik veriler kod denemelerinde, eğitimde ve simülasyonlarda işe yarar, ancak popülasyon hakkında yeni bir bilgi sağlamaz. ', 'The familiar margin of error sees only sampling variability and not bias. Synthetic data are useful for testing code, for teaching and for simulation. They add no new information about the population. '), el('span.hand', { style: { fontSize: '2.7rem' } }, T('Çok veri her zaman doğru sonuç vermez.', 'More data are not better data.'))])));
  }, deep: function () { return [P.formula('mse'), P.formula('marj'), el('p', T('Bu örnekteki yanlılık 6 puandır. n = 100 iken hata payı ±10 puan olduğu için yanlılık fark edilmez. n = 1.000.000 iken hata payı ±0,1 puana iner ve aralığın gerçek değeri kapsama olasılığı sıfıra yaklaşır.', 'In the example, the bias is 6 points. At n = 100 the margin of error is ±10 points and hides the bias. At n = 1,000,000 it falls to ±0.1 points, and the probability that the interval covers the true value goes to zero.'))]; } };

  /* ================= bias ================= */
  function gal(i, size, px) { const c = document.createElement('canvas'); H.Galaxy.draw(c, i, px || 200); c.style.cssText = 'width:' + size + 'rem;height:' + size + 'rem;border-radius:.6rem;display:block'; return c; }
  const EX = [3, 26, 14];
  SC.gokada = { view: function (v, s) {
    X.put(v, el('h1', T('2.000 galaksinin yüzde kaçı sarmaldır?', 'What share of 2,000 galaxies is spiral?')));
    if (s === 0) {
      X.put(v, el('p.lead', { style: { margin: '.9rem 0 1.8rem', maxWidth: '88rem' } }, T('Gözlemevinin kataloğunda 2.000 galaksi bulunmaktadır. Yankı bunların hepsini bir saniyede etiketledi. Siz de sekizer galaksi etiketleyeceksiniz. Her doğru etiket 3 puan kazandırır.', 'The catalogue of the observatory holds 2,000 galaxies. Yankı labelled all of them in a second. You will label eight each. Every correct label earns 3 points.')),
        el('div', { style: { display: 'flex', gap: '2.4rem' } }, [[EX[0], T('Önden görünen sarmal', 'Spiral, seen from above'), T('Kolları açıkça seçilir.', 'The arms are clearly visible.')], [EX[1], T('Yandan görünen sarmal', 'Spiral, seen from the side'), T('İnce bir disk gibi görünür.', 'It looks like a thin disk.')], [EX[2], T('Eliptik', 'Elliptical'), T('Kolları yoktur, yuvarlak bir ışık topuna benzer.', 'It looks like a smooth, round light.')]].map(function (q) { return el('div', { style: { width: '19rem' } }, [gal(q[0], 19, 300), el('h2', { style: { marginTop: '.8rem', fontSize: '1.8rem' } }, q[1]), el('p.body', q[2])]); }).concat([el('div', { style: { flex: 1, alignSelf: 'center', minWidth: 0 } }, U.say(T('Ben hepsini etiketledim, size gerek kalmadı.', 'I labelled them all. You are no longer needed.')))])), P.startHint());
      return;
    }
    const a = P.act.gokada;
    X.put(v, el('div.cols', { style: { gridTemplateColumns: 'minmax(0,1fr) 30rem', marginTop: '1.6rem' } }, [el('div.sky', { style: { padding: '.8rem', display: 'grid', gridTemplateColumns: 'repeat(8,1fr)', gap: '.5rem', height: '36rem', overflow: 'hidden' } }, a.pool.slice(0, 40).map(function (i) { return gal(i, 6.2, 90); })), el('div', P.run ? P.timerBox() : el('p.lead', T('Etiketleme tamamlandı.', 'Labelling is complete.')))]));
  } };

  SC.uc = { uses: ['gokada'], view: function (v, s) {
    const r = P.res('gokada');
    X.put(v, el('h1', T('Üç farklı güven aralığı', 'Three intervals')));
    if (!r || !r.ci) { X.put(v, el('p.lead', { style: { marginTop: '2rem' } }, T('Katalog hazırlanmaktadır.', 'The catalogue is being computed.'))); return; }
    const w = 880, h = 270, lo = 0.3, hi = 0.9, x = function (q) { return 250 + (q - lo) / (hi - lo) * (w - 280); }, k = [ln(250, h - 40, w - 30, h - 40, { stroke: INK, 'stroke-width': 1.5 })];
    [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].forEach(function (q) { k.push(ln(x(q), h - 40, x(q), h - 34, { stroke: INK }), tx(x(q), h - 16, X.pc(q), { 'text-anchor': 'middle', 'font-size': 14 })); });
    if (s >= 3) k.push(sv('g', { class: s === 3 && P.fwd ? 'fadein' : '' }, [ln(x(r.truth), 4, x(r.truth), h - 40, { stroke: GRN, 'stroke-width': 3 }), tx(x(r.truth) + 10, 14, T('Gerçek oran ', 'True share ') + X.pc(r.truth, 1), { class: 'v', 'font-size': 16 })]));
    [[T('Yalnızca siz', 'Only the room'), X.num(r.distinct) + T(' galaksi', ' galaxies'), r.ci.labels, BLUE], [T('Yalnızca Yankı', 'Only Yankı'), X.num(2000) + T(' galaksi', ' galaxies'), r.ci.ai, OCH], [T('Yankı + düzeltmeniz', 'Yankı + correction'), X.num(2000) + ' + ' + X.num(r.distinct), r.ci.ppi, RED]].slice(0, Math.min(3, s + 1)).forEach(function (q, i) {
      const y = 52 + i * 64, c = q[2];
      k.push(sv('g', { class: i === s && P.fwd ? 'fadein' : '' }, [tx(0, y - 2, q[0], { class: 'v', 'font-size': 18 }), tx(0, y + 18, q[1], { 'font-size': 14 }), ln(x(Math.max(lo, c.lo)), y, x(Math.min(hi, c.hi)), y, { stroke: q[3], 'stroke-width': 6, 'stroke-linecap': 'round' }), sv('circle', { cx: x(c.est), cy: y, r: 9, fill: q[3], stroke: '#FBFCF8', 'stroke-width': 2 }), tx(x(Math.min(hi, c.hi)) + 14, y + 6, X.pc(c.est, 1) + ' ± ' + X.num(50 * (c.hi - c.lo), 1), { class: 'v', 'font-size': 18 })]));
    });
    X.put(v, el('div', { style: { marginTop: '1rem' } }, ch(88, 27, k, T('Sarmal galaksi oranı için üç güven aralığı', 'Three confidence intervals for the share of spirals'))));
    const inside = function (c) { return c.lo <= r.truth && r.truth <= c.hi; }, gain = 1 - (r.ci.ppi.hi - r.ci.ppi.lo) / (r.ci.labels.hi - r.ci.labels.lo);
    const say = [T('Verdiğiniz etiketler güvenilirdir, ancak sayıca azdır. Bu nedenle güven aralığı geniş çıkmıştır.', 'The labels of the room are reliable but few: The interval is wide.'),
      T('Yankı\'nın etiketlerinden elde edilen aralık çok dardır. Peki, dar bir aralık her zaman doğru mudur?', 'The interval of Yankı is very narrow. Does narrow mean right?'),
      T('Etiketlediğiniz galaksilerde Yankı\'nın ne kadar yanıldığı ölçülür. Bu hata, 2.000 galaksi için yapılan tahmine düzeltme olarak eklenir.', 'The error of Yankı is measured on the galaxies labelled by the room and added to the 2,000 predictions as a correction.'),
      (inside(r.ci.ai) ? T('Yankı\'nın tahmini bu kez gerçeğe yakın çıktı. ', 'Yankı is close to the truth this time. ') : T('Yankı\'nın dar aralığı gerçek değeri içermemektedir. ', 'The narrow interval of Yankı missed the truth. ')) + (inside(r.ci.ppi) ? T(inside(r.ci.ai) ? 'Düzeltilmiş aralık da gerçek değeri kapsamaktadır' : 'Düzeltilmiş aralık ise gerçek değeri kapsamaktadır', 'The corrected interval covers the truth') : T('Düzeltilmiş aralık da bu kez gerçek değeri içermemektedir. %95 güven aralıklarının yaklaşık 20\'de 1\'inde bu durumla karşılaşılır', 'The corrected interval also missed it this time: About 1 in 20 of 95% intervals do')) + (gain > 0.02 && inside(r.ci.ppi) ? T(' ve yalnızca sizin etiketlerinizle kurulan aralıktan ', ' and is ') + X.pc(gain) + T(' daha dardır.', ' narrower than the interval of the room alone.') : '.')];
    if (s < 4) X.put(v, el('p.lead', { style: { marginTop: '1rem', maxWidth: '88rem' } }, say[s]));
    if (s >= 4) {
      const miss = (r.missed.length ? r.missed : [26, 30]).slice(0, 6);
      X.put(v, el('div.cols', { style: { gridTemplateColumns: '43rem minmax(0,1fr)', marginTop: '.6rem', alignItems: 'center' } }, [el('div', { style: { display: 'flex', gap: '.5rem' } }, miss.map(function (i) { return gal(i, 6.7, 110); })),
        el('p.body', [el('b', T('Yankı nerede yanıldı? ', 'What did Yankı miss? ')), T('Yankı yalnızca önden görünen galaksilerle eğitilmişti. Bu nedenle yandan görünen sarmalları doğru tanıma oranı ', 'Its training data had only galaxies seen from above. It recognised only ') + X.pc(r.ai.edge) + T(' düzeyinde kaldı. Genel doğruluk oranı ', ' of the spirals seen from the side. Its overall accuracy is ') + X.pc(r.ai.acc) + T(' olsa da hatalar rastgele dağılmamış, neredeyse tamamı aynı yönde olmuştur.', ', but its errors are not random: Almost all of them go in the same direction.')])]));
    }
  }, deep: function () {
    const r = P.res('gokada');
    if (!r || !r.ci) return [];
    return [P.formula('ppi'), P.formula('ppise'), el('p', T('f(X) Yankı\'nın verdiği etiketi, Y ise sizin verdiğiniz etiketi göstermektedir. Bu oturumda n = ', 'f(X) is the label of Yankı and Y that of the room. In the room n = ') + X.num(r.distinct) + T(' ve N = 2.000 alınmıştır. Yankı\'nın etiketlerinin ortalaması ', ', N = 2,000. The mean of Yankı is ') + X.num(r.ci.ai.est, 3) + T(', düzeltme ', ', the correction is ') + X.num(r.ci.rect, 3) + T(', ikisinin toplamı ise ', ', the sum is ') + X.num(r.ci.ppi.est, 3) + T(' olarak hesaplanmıştır. Yöntem, modelin doğru çalıştığını varsaymaz. Buna karşılık etiketlenen galaksilerin katalogdan rastgele seçilmiş olması gerekir.', '. The method needs no assumption about the accuracy of the model. It needs the labelled galaxies to be a random sample of the catalogue.'))];
  } };

  SC.ppi = { view: function (v, s) {
    const box = function (t, n, sub, c) { return el('div', { style: { borderTop: '.5rem solid ' + c, paddingTop: '.8rem' } }, [el('div.mid', { style: { fontSize: '2.75rem', lineHeight: 1.15 } }, n), el('h2', { style: { margin: '.4rem 0', fontSize: '1.9rem' } }, t), el('p.body', sub)]); };
    const k = [], b = [[T('Klasik yöntem', 'Classical method'), 449, '#9DB4CE'], [T('Tahmin destekli çıkarım', 'Prediction-powered inference'), 189, RED]];
    b.forEach(function (q, i) { const y = 14 + i * 62; k.push(tx(0, y + 2, q[0], { class: 'v', 'font-size': 16 }), rc(0, y + 10, q[1] * 1.0, 26, q[2], { rx: 3 }), tx(q[1] + 10, y + 30, X.num(q[1]), { class: 'v', 'font-size': 20 })); });
    X.put(v, el('h1', T('Tahmin destekli çıkarım', 'Few labels, many predictions')), el('p.lead', { style: { margin: '.8rem 0 2rem', maxWidth: '88rem' } }, T('Bir YZ aracı yanılsa bile hatası ölçülebildiği sürece istatistik yardımıyla doğru sonuçlara ulaşılabilir. Az önce kullanılan yöntem, literatürde "prediction-powered inference" adıyla yer almaktadır.', 'Even when an AI tool makes errors, statistics can lead to correct results as long as the error is measured. The method used a moment ago is called prediction-powered inference.')),
      el('div.cols', { style: { gridTemplateColumns: 'repeat(3,minmax(0,1fr))' } }, [box(T('YZ tahminleri', 'AI prediction'), T('Çok ama yanlı', 'Many, cheap, biased'), T('Ucuzdur ve bütün kayıtlar için elde edilebilir.', 'Available for every record.'), OCH), box(T('İnsan etiketleri', 'Human label'), T('Az ama güvenilir', 'Few, costly, reliable'), T('Pahalıdır, bu yüzden yalnızca rastgele seçilen kayıtlar için elde edilir.', 'Available for randomly chosen records.'), BLUE), box(T('Düzeltilmiş tahmin', 'Corrected result'), T('Dar ve geçerli', 'Narrow and valid'), T('YZ tahminlerinin ortalamasına, insan etiketleriyle ölçülen ortalama hata eklenir.', 'The measured mean error is added to the mean of the predictions.'), RED)]),
      at(1, el('div.cols', { style: { gridTemplateColumns: '50rem minmax(0,1fr)', marginTop: '2.4rem', alignItems: 'center' } }, [el('div.stack', [el('h2', T('Aynı sonuca ulaşmak için gereken insan etiketi sayısı', 'Human labels needed for the same conclusion')), ch(50, 13, k, T('Gereken etiket sayısı', 'Labels needed'))]),
        el('p.body', [el('b', T('2023 yılında Science dergisinde yayımlanan çalışmada ', 'Science, 2023. ')), T('bu yöntem, gönüllülerin etiketlediği gerçek galaksi görüntüleri üzerinde de denenmiştir. Sarmal galaksi oranıyla ilgili bir hipotezin reddedilmesi için klasik yöntemde 449, bu yöntemde 189 etiket gerekmiştir. Yalnızca YZ tahminlerine dayanan aralık ise gerçek değeri kapsamamıştır. ', 'The method was also tested on real galaxy images labelled by volunteers. Rejecting a hypothesis about the share of spirals takes 449 labels with the classical method and 189 with this one. The interval that used only AI predictions did not cover the truth. '), R('zoo', 'ppi')])])));
  } };

  SC.masa = { view: function (v, s) {
    const rows = [
      [T('Soru', 'Question'), T('Literatürü tarar ve seçenekler önerir.', 'Scans the literature, offers options.'), T('Neyin hangi amaçla ölçüleceğine karar verir.', 'Decides what is measured and for whom.')],
      [T('Veri', 'Data'), T('Veriyi temizler, etiketler ve sentetik veri üretir.', 'Cleans, labels, generates synthetic data.'), T('Örneklemin neyi temsil ettiğini sorgular.', 'Checks what the sample represents.')],
      [T('Model', 'Model'), T('Kod yazar ve çok sayıda model dener.', 'Writes code, tries many models.'), T('Varsayımları sınar ve bütün denemeleri kaydeder.', 'Tests the assumptions, counts the tries.')],
      [T('Çıkarım', 'Inference'), T('Sonuçları akıcı bir dille özetler.', 'Summarises the result fluently.'), T('Belirsizliği ve yanlılığı ölçer.', 'Measures uncertainty and bias.')],
      [T('Karar', 'Decision'), T('Rapor taslağı hazırlar.', 'Drafts the report.'), T('Başka açıklamaları araştırır ve sonucun sorumluluğunu üstlenir.', 'Looks for other explanations, takes responsibility.')]
    ];
    X.put(v, el('h1', T('YZ araçları ile istatistikçi arasındaki iş bölümü', 'The statistician\'s desk')), el('p.lead', { style: { margin: '.7rem 0 1.5rem', maxWidth: '88rem' } }, [T('YZ araçları istatistik çalışmalarını hızlandırmaktadır. Bu araçların ne kadar güvenilir olduğunu ölçmek için de istatistiğe ihtiyaç duyulmaktadır. ', 'AI speeds up statistical work. Statistics measures the uncertainty and the reliability of AI. '), R('ji')]),
      el('table.t', { style: { fontSize: '1.8rem' } }, [el('tr', [el('th', { style: { width: '13rem' } }, T('Aşama', 'Stage')), el('th', T('YZ aracı', 'AI speeds up')), el('th', T('İstatistikçi', 'The statistician takes on'))]), rows.map(function (r, i) { return at(i, el('tr', [el('td', r[0]), el('td', { style: { fontWeight: 400 } }, r[1]), el('td', { style: { fontWeight: 600 } }, r[2])])); })]),
      at(5, el('p.hand', { style: { fontSize: '3rem', marginTop: '1.4rem' } }, T('Yanıtlar hızlandıkça hata payını sorgulayan istatistikçilere daha çok ihtiyaç duyulacak.', 'The faster the answer, the more its margin of error matters.'))));
  } };

  /* ================= the source ================= */
  SC.ipucu = { view: function (v, s) {
    const w = 880, h = 236, days = X.lang === 'tr' ? ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], k = [], cw = (w - 60) / 24, rh = 27;
    for (let d = 0; d < 7; d++) { k.push(rc(56, 6 + d * rh, w - 60, rh - 4, d % 2 ? '#FBFCF8' : '#EAF2E4'), tx(44, 23 + d * rh, days[d], { 'text-anchor': 'end', class: 'v', 'font-size': 15 })); }
    if (s >= 1) k.push(rc(56 + 9 * cw, 3, 9 * cw, 5 * rh, 'none', { stroke: RED, 'stroke-width': 3, rx: 6 }), tx(56 + 18 * cw + 12, 32, T('mesai saatleri', 'office hours'), { class: 'hand', 'font-size': 28 }));
    A.CLUE.forEach(function (c) { k.push(sv('circle', { cx: 56 + c[1] * cw, cy: 17.5 + c[0] * rh, r: 7, fill: '#0F1A3D', stroke: '#fff', 'stroke-width': 1.5 })); });
    [0, 3, 6, 9, 12, 15, 18, 21, 24].forEach(function (q) { k.push(tx(56 + q * cw, h - 26, q, { 'text-anchor': 'middle', 'font-size': 14 })); });
    k.push(tx(56 + 12 * cw, h - 4, T('Saat', 'Hour'), { 'text-anchor': 'middle', 'font-size': 14 }));
    X.put(v, el('h1', T('Arşivden çıkan ipucu', 'A clue from the archive')), el('p.lead', { style: { margin: '.7rem 0 1.3rem', maxWidth: '88rem' } }, T('Bu tür sinyaller gözlemevinde daha önce de kaydedilmiştir. Arşivde aynı türden 25 sinyal daha bulundu. Noktalar, bu sinyallerin hangi gün ve saatte geldiğini göstermektedir.', 'This signal was not the first. The archive of Ufuk Observatory holds 25 more of the same kind. The dots show the day and the hour of each.')), ch(88, 23.6, k, T('25 sinyalin haftanın günlerine ve saatlerine dağılımı', 'The 25 signals over the week')),
      el('div.cols.c2', { style: { marginTop: '1.1rem' } }, [
        at(1, el('div.rule', [el('p.body', [el('b', T('Sinyallerin 25\'i de hafta içinde, saat 9 ile 18 arasında gelmiştir. ', 'All 25 came on weekdays between 9 and 18. ')), T('Kaynak gökyüzünde olsaydı sinyallerin haftanın bütün günlerine ve saatlerine yayılması beklenirdi. O durumda böyle bir tablonun ortaya çıkma olasılığı yaklaşık 5\u00a0×\u00a010⁻¹⁵ olurdu.', 'With a source in the sky, the signals would spread over the week. Such a pattern would then have a probability of about 5\u00a0×\u00a010⁻¹⁵.')])])),
        at(2, U.say(T('Belki uzaylıların da hafta sonu tatili vardır.', 'Extraterrestrial intelligence may also rest at weekends.'), 'flat'))]));
  }, deep: function () { return [P.formula('saat'), P.formula('bayes'), el('p', T('Bir haftada 168 saat, mesaide ise 9 × 5 = 45 saat vardır. H₁ kaynağın yeryüzünde, H₀ ise gökyüzünde olduğunu ifade etmektedir. Kaynak bir insan etkinliğiyse sinyallerin mesai saatlerinde gelmesi beklenir ve P(D | H₁) 1\'e yakın olur. Bu nedenle hangi makul önsel olasılıkla başlanırsa başlansın kanıtlar yeryüzünü göstermektedir.', 'A week has 168 hours, office time has 9 × 5 = 45. H₁ places the source on Earth, H₀ in the sky. If people cause the signals, they are expected in office hours and P(D | H₁) is close to 1. The evidence points to Earth for any reasonable prior.'))]; } };

  SC.son = { view: function (v, s) {
    if (s < 2) {
      X.put(v, el('h1', { style: { maxWidth: '80rem' } }, T('Kanıtları gördünüz. Sizce sinyalin dünya dışı bir uygarlıktan gelmiş olma olasılığı şimdi yüzde kaçtır?', 'You have seen the evidence. How likely is it now, in percent, that the signal comes from an extraterrestrial intelligence?')),
        el('div', { style: { marginTop: '3.4rem', maxWidth: '56rem' } }, s === 0 ? P.startHint() : P.timerBox()));
      return;
    }
    const b = P.res('son'), a = P.res('ilk'), w = 890, k = U.dots(a.p, w, 116, '#9DB4CE', 128, T('İlk tahmin', 'First estimate')).concat([ln(20, 128, w - 20, 128, { stroke: '#CFD8C9' })], U.dots(b.p, w, 116, BLUE, 262, T('Son tahmin', 'Final estimate')), U.axis(w, 262));
    const m = {}; P.act.ilk.rows.forEach(function (r) { m[r.id] = r.v.v[0]; });
    const d = P.act.son.rows.filter(function (r) { return m[r.id] != null; }).map(function (r) { return r.v.v[0] - m[r.id]; }), c = S.meanCI(d);
    X.put(v, el('h1', T('Kanıtlar tahminlerinizi nasıl değiştirdi?', 'The room updated its estimate')), el('div', { style: { marginTop: '1.4rem' } }, ch(89, 29, k, T('İlk ve son tahminler', 'First and final estimates'))),
      el('div.cols.c2', { style: { marginTop: '1.4rem' } }, [
        el('p.lead', [el('b', T('Tahminlerin ortancası ', 'The median went from ') + U.pcs(a.median) + T(' iken ', ' to ') + U.pcs(b.median) + T(' oldu.', '.'))]),
        d.length > 1 ? el('p.lead', [T('İki soruyu da yanıtlayan ', 'Among the ') + X.num(d.length) + T(' kişinin tahminleri ortalama ', ' people who answered both, the mean change is '), el('b', X.num(c.mean) + ' ± ' + X.num((c.hi - c.lo) / 2)), T(' puan değişmiştir (%95 GA).', ' points (95% CI).')]) : null]));
  }, uses: null, deep: function () {
    return [el('p', T('Karşılaştırmada yalnızca iki soruyu da yanıtlayan kişiler yer almaktadır. Her katılımcının son tahmininden ilk tahmini çıkarılmış ve farkların ortalaması için t dağılımına dayalı bir güven aralığı hesaplanmıştır. Kontrol grubu bulunmadığı için değişimin yalnızca kanıtlardan kaynaklandığı söylenemez.', 'The comparison is made within the same people: The difference between the final and the first estimate of each participant is taken, and a t interval is built for the mean difference. There is no control group, so the change cannot be attributed to the evidence alone.'))];
  } };

  const ZOOM = [1397, 682.8, 84, 47.2];
  SC.final = { bleed: true, uses: ['ilk', 'son'], view: function (v, s) {
    const open = s >= 1, box = s >= 1 ? ZOOM : [0, 0, 1600, 900], n = D.night({ open: true, vb: box.join(' ') });
    if (s === 1 && P.fwd && !P.soft && !X.still()) {
      const t0 = performance.now(), a = [0, 0, 1600, 900], T0 = 3200;
      n.setAttribute('viewBox', a.join(' '));
      const f = function (t) {
        const u = Math.min(1, (t - t0) / T0), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, w = 1600 * Math.pow(ZOOM[2] / 1600, e), hh = w * 9 / 16, q = (1600 - w) / (1600 - ZOOM[2]);
        n.setAttribute('viewBox', [ZOOM[0] * q, ZOOM[1] * q, w, hh].join(' '));
        if (u < 1 && n.isConnected) requestAnimationFrame(f); else if (u >= 1) X.play('ding');
      };
      requestAnimationFrame(f);
    }
    const c = el('div.cover', [n]);
    if (s === 0) X.put(c, el('div.tx', { style: { width: '74rem' } }, [el('h1', { style: { fontSize: '7.6rem' } }, T('Kaynak gökyüzünde olmayabilir', 'Before looking at the sky')), el('p.sub', T('Ekipten biri farklı bir soru sordu: Sinyaller gelmeden hemen önce gözlemevinde ne olmuştu?', 'Someone on the team asks another question: What happened at the observatory just before each signal?'))]));
    if (s === 1) X.put(c, el('div.fadein', { style: { position: 'absolute', left: '6.5rem', right: '6.5rem', bottom: '3rem', color: '#fff', animationDelay: X.still() ? '0s' : '3s', background: 'rgba(15,26,61,.93)', padding: '1.6rem 2.2rem', borderRadius: '.8rem' } }, [el('h1', { style: { fontSize: '4.4rem', letterSpacing: '-.02em' } }, T('Açılan kapak, mikrodalga fırının kapağıydı', 'Door opened: The microwave oven')), el('p.lead', { style: { color: '#DDE4F7', maxWidth: '84rem', marginTop: '.6rem' } }, T('Öğle arasında yemeğini ısıtan biri, süre dolmadan fırının kapağını açmıştı. Sinyal, teleskoba 40 metre uzaklıktaki mutfaktan gelmişti.', 'Someone heating lunch opened the door too early. The signal came from 40 metres away.'))]));
    if (s >= 2) {
      const first = P.res('ilk'), last = P.res('son');
      const card = el('div.paper.in');
      if (s === 2) X.put(card, el('h1', T('Hikâye kurguydu, sonu ise gerçekti', 'The story was fiction, the ending is real')), el('div.cols', { style: { gridTemplateColumns: 'minmax(0,1fr) 31rem', marginTop: '2rem' } }, [el('div.stack.large', [
        el('p.lead', [T('Avustralya\'daki Parkes radyo teleskobunda yıllarca "peryton" adı verilen gizemli sinyaller kaydedilmiştir. O güne kadar yayımlanan 25 sinyalin tamamı mesai saatlerinde, çoğu da hafta içinde gelmiştir.', 'Over the years, the Parkes radio telescope in Australia recorded mysterious signals called perytons. All 25 signals published until then came during office hours, most of them on weekdays.')]),
        el('p.lead', [T('2015 yılında bir araştırma ekibi sinyallerin kaynağını bulmuştur: Çalışırken kapağı açılan bir mikrodalga fırın. ', 'In 2015 a team found the source: A microwave oven whose door was opened while it was running. '), R('petroff')]),
        el('p.lead', [el('b', T('Kaynağı bulanlar, veriyi sorgulayan insanlardı. ', 'It was not a bigger model that found the source. ')), T('Araştırmacılar sinyallerin hangi saatlerde geldiğini incelemiş ve başka bir açıklamayı deneyle sınamıştır.', 'It was people who looked at when the signals came and tested another explanation with an experiment.')])]),
        el('div.sky', { style: { padding: '2rem 1.4rem', display: 'grid', placeItems: 'center', background: '#33447F' } }, D.micro(true))]));
      if (s === 3) {
        const g = [], q = [['Yankı', 0.998, OCH, T('%99,9 demişti', 'said 99.9%')], [T('İlk tahminleriniz', 'Room, first estimate'), first.brier, '#9DB4CE', T('ortalama Brier puanı', 'mean penalty')], [T('Son tahminleriniz', 'Room, final estimate'), last.brier, BLUE, T('ortalama Brier puanı', 'mean penalty')]];
        q.forEach(function (z, i) { const y = 10 + i * 74; g.push(tx(0, y + 14, z[0], { class: 'v', 'font-size': 20 }), tx(0, y + 34, z[3], { 'font-size': 14 }), rc(230, y, Math.max(3, 480 * z[1]), 30, z[2], { rx: 3 }), tx(230 + Math.max(3, 480 * z[1]) + 12, y + 23, X.num(z[1], 3), { class: 'v', 'font-size': 22 })); });
        X.put(card, el('h1', T('Kim daha az yanıldı?', 'Whose error is smaller?')), el('p.lead', { style: { margin: '.9rem 0 2rem' } }, T('Brier puanı, bir tahminin gerçeğe ne kadar uzak kaldığını ölçmektedir. En iyi puan 0, en kötü puan 1\'dir. Sinyal, dünya dışı bir uygarlıktan gelmemiştir.', 'The Brier score measures the distance between a forecast and the truth, from 0 (best) to 1 (worst). The true answer: Not extraterrestrial.')), ch(80, 23, g, T('Brier puanları', 'Brier scores')), el('p.lead', { style: { marginTop: '1.6rem' } }, last.brier < first.brier ? T('En emin konuşan Yankı\'ydı, en çok yanılan da o oldu. Siz ise kanıtları gördükçe tahmininizi düzelttiniz.', 'Yankı was the most certain and the most wrong. The room corrected its estimate as evidence came in.') : T('En emin konuşan Yankı\'ydı, en çok yanılan da o oldu.', 'Yankı was the most certain and the most wrong.')));
      }
      X.put(c, card);
    }
    X.put(v, c);
  } };

  SC.liste = { view: function (v, s) {
    const q = [T('Araştırma sorusu ve analiz planı, veriye bakılmadan önce yazıldı mı?', 'Were the question and the plan written before the data were seen?'), T('Kaç analiz denendi ve bunların kaçı raporda yer aldı?', 'How many analyses were tried, and how many were reported?'), T('Verilerin ne kadarı gerçek ölçümlerden, ne kadarı sentetik verilerden oluşmaktadır?', 'How much of the data was measured, and how much was generated?'), T('Modelin sürekli gözden kaçırdığı bir grup ya da durum var mı?', 'What or whom does the model keep missing?'), T('Belirsizlik ölçüldü mü ve belirtilen güven düzeyi gerçeği yansıtmakta mıdır?', 'Was the uncertainty measured, and does the stated confidence hold?'), T('Daha basit bir açıklama olabilir mi? Mutfağa bakıldı mı?', 'Is there a simpler explanation? Has anyone checked the kitchen?')];
    X.put(v, el('h1', T('YZ sonuçları için altı kontrol sorusu', 'Six questions for any AI result')), el('ol', { style: { listStyle: 'none', padding: 0, margin: '1.8rem 0 0' } }, q.map(function (t, i) { return at(i, el('li', { style: { display: 'grid', gridTemplateColumns: '5rem minmax(0,1fr)', alignItems: 'center', fontSize: '2.35rem', lineHeight: 1.25, padding: '1.02rem 1.2rem', background: i % 2 ? 'transparent' : 'var(--bar)', fontWeight: i === 5 ? 700 : 400 } }, [el('span.hand', { style: { fontSize: '3.6rem' } }, i + 1), t])); })));
  } };

  SC.podyum = { view: function (v) {
    const f = P.finals(), n = {};
    Object.keys(f).forEach(function (id) { f[id][6].forEach(function (b) { n[b] = (n[b] || 0) + 1; }); });
    U.board(v, T('En yüksek puanı alanlar', 'Those with the smallest error'), 10, Object.keys(n).length ? el('div.stack', [el('h2', T('Rozetler', 'Badges')), el('table.t', { style: { fontSize: '1.35rem', lineHeight: 1.2 } }, Object.keys(C.BADGES).filter(function (b) { return n[b]; }).map(function (b) { return el('tr', [el('td', { style: { padding: '.38rem .9rem' } }, [X.t(C.BADGES[b]), el('div.small', { style: { fontWeight: 400, fontSize: '1.08rem', lineHeight: 1.25 } }, X.t(C.BADGE_WHY[b]))]), el('td', { style: { textAlign: 'right', padding: '.38rem .9rem', fontWeight: 700, fontSize: '1.7rem', verticalAlign: 'middle' } }, n[b])]); }))]) : null);
    if (P.step === 0 && P.fwd && !P.soft) X.play('win');
  } };

  SC.tesekkur = { bleed: true, view: function (v) {
    const u = 'https://' + C.APP.repo;
    X.put(v, el('div.cover', [D.night({ open: true }), el('div.tx', [el('h1', { style: { fontSize: '8.4rem' } }, T('Teşekkürler', 'Thank you')), el('p.hand.tag', X.t(C.APP.tagline)), el('p.sub', { style: { fontSize: '1.9rem', maxWidth: '46rem' } }, T('Uygulamaya, kaynaklara ve kodlara bu adresten ulaşabilirsiniz. Sorularınızı yanıtlamaktan memnuniyet duyarım.', 'The application, the references and the code are open. Questions are welcome.')), P.endButton()]),
      el('div', { style: { position: 'absolute', right: '4rem', top: '3.6rem', width: '20rem', background: '#fff', padding: '1rem', borderRadius: '.6rem', textAlign: 'center', color: INK } }, [X.qr(u), el('span', { style: { fontSize: '1.15rem', lineHeight: 1.25, display: 'block', wordBreak: 'normal' } }, [C.APP.repo.split('/').slice(0, 2).join('/') + '/', el('br'), C.APP.repo.split('/')[2]])]),
      el('div.who', [el('b', C.APP.presenter), X.t(C.APP.position), el('br'), U.idLine()]),
      el('div.logo', el('img', { src: 'assets/img/aiarc-logo.png', alt: 'SDÜ AIARC / YAZEM' }))]));
  } };
})(window);
