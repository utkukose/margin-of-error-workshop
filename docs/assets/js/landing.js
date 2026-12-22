/* The landing page. */
(function (root) {
  'use strict';
  const H = root.HP, C = H.C, X = H.X, D = H.D, el = X.el;
  X.initLang();
  const T = function (tr, en) { return X.lang === 'en' ? en : tr; };
  const PLAN = [
    ['giris', ['Sinyal için bir olasılık söylenir, 1 ile 10 arasında "rastgele" bir sayı seçilir.', 'The room states a probability for the signal and picks a "random" number from 1 to 10.'], ['Dağılım, güven aralığı, ki-kare uyum testi', 'Distribution, confidence interval, chi-square goodness of fit']],
    ['mesaj', ['Sinyaldeki mesaj harf harf tahmin edilir. Salon, harfleri sayarak öğrenen bir modelle yarışır.', 'The message in the signal is guessed letter by letter. The room competes with a model that learns by counting letters.'], ['Koşullu olasılık, Markov zinciri, çapraz entropi, en çok olabilirlik, aşırı öğrenme', 'Conditional probability, Markov chain, cross-entropy, maximum likelihood, overfitting']],
    ['emin', ['Altı soru iki ayrı puanlama kuralıyla yanıtlanır. Yanlışın cezası, "Bilmiyorum" yanıtını değiştirir mi?', 'Six questions are answered under two scoring rules. Does a penalty change how often people say "I don\'t know"?'], ['Rastgeleleştirilmiş çapraz düzen, beklenen puan, kalibrasyon, Brier puanı', 'Randomised crossover design, expected score, calibration, Brier score']],
    ['av', ['Her telefon kendi gece kaydında sinyal arar ve kararını verir.', 'Every phone looks for a signal in its own recording and makes a decision.'], ['p değeri, çoklu test, analiz esnekliği, ön kayıt, Bonferroni düzeltmesi', 'p-value, multiple testing, analytic flexibility, preregistration, Bonferroni correction']],
    ['uret', ['Uzaylı portreleri üç nesil boyunca kopyalanarak yeniden üretilir.', 'Alien portraits are generated anew from earlier ones for three generations.'], ['Sentetik veri, varyans kaybı, model çöküşü, yanlılık ve örneklem büyüklüğü', 'Synthetic data, loss of variance, model collapse, bias and sample size']],
    ['sayim', ['Salon, bir YZ sınıflandırıcısının etiketlediği gökadalardan bir bölümünü yeniden etiketler.', 'The room labels again some of the galaxies that an AI classifier has labelled.'], ['Etiket yanlılığı, tahmin destekli çıkarım (prediction-powered inference), üç güven aralığı', 'Label bias, prediction-powered inference, three confidence intervals']],
    ['karar', ['Eski sinyallerin geliş saatleri incelenir, olasılık yeniden söylenir ve kaynak açıklanır.', 'The arrival times of earlier signals are examined, the probability is stated again and the source is revealed.'], ['Kanıtla güncelleme, olabilirlik oranı, başka açıklamaların sınanması', 'Updating with evidence, likelihood ratio, testing other explanations']]
  ];
  function render() {
    const app = X.clear(document.getElementById('app'));
    X.put(app, el('header.hero', [D.night({ fit: root.innerWidth < 700 ? 'xMaxYMax slice' : 'xMidYMax slice' }), el('button.lgs', { type: 'button', onclick: function () { X.setLang(X.lang === 'tr' ? 'en' : 'tr'); } }, X.lang === 'tr' ? 'English' : 'Türkçe'),
      el('div.tx', [el('h1', X.t(C.APP.name)), el('div.un', D.under('')), el('p.sub', X.t(C.APP.title)), el('p.hand.tag', X.t(C.APP.tagline)),
        el('div.acts', [el('a.p', { href: 'present.html' }, T('Sunum ekranını aç', 'Open the main screen')), el('a', { href: 'join.html' }, T('Telefonla katıl', 'Join with a phone')), el('a', { href: 'present.html?demo=42' }, X.ui('demo')), el('a', { href: 'join.html?try=olasilik' }, T('Telefon ekranlarını dene', 'Try the phone screens'))])])]),
      el('main', [
        el('section', [el('h2', T('Bir sinyal, bir YZ aracı ve bir salon dolusu istatistikçi', 'A signal, an AI tool and a room full of statisticians')),
          el('p', T('Ufuk Gözlemevi gizemli bir sinyal kaydeder. Gözlemevinin YZ aracı Yankı kaynağı hemen bulur: "Dünya dışı zekâ, %99,9 eminim." Katılımcılar gözlemevinin istatistik ekibidir ve Yankı\'nın söylemediği şeyi, hata payını araştırır.', 'Ufuk Observatory records a mysterious signal. Yankı, the AI tool of the observatory, finds the source at once: "Extraterrestrial intelligence, I am 99.9% sure." The participants are the statistics team of the observatory. They look for what Yankı left out: The margin of error.')),
          el('p', T('Konu anlatımı ile oyunlar iç içe ilerler. Telefonlardan gelen her yanıt sunum ekranında gerçek veriye dönüşür ve istatistik yöntemleri bu verinin üzerinde anlatılır. Gözlemevi, Yankı ve kayıtlar kurgudur.', 'The lecture and the games move together. Every answer from the phones becomes real data on the main screen, and the statistical methods are explained on these data. The observatory, Yankı and the recordings are fictional.'))]),
        el('section', [el('h2', T('Akış', 'Programme')), el('table', [el('thead', el('tr', [el('th', T('Bölüm', 'Part')), el('th', T('Salonun etkinliği', 'What the room does')), el('th', T('İstatistik konusu', 'Statistical topic'))])), el('tbody', PLAN.map(function (p) { return el('tr', [el('td', X.t(C.SECTIONS[p[0]])), el('td', T(p[1][0], p[1][1])), el('td', T(p[2][0], p[2][1]))]); }))]),
          el('p', { style: { marginTop: '18px' } }, T('Planlanan süre 100 dakikadır. Lisans düzeyi ana anlatımı izler, lisansüstü düzey için hemen her ekranda D tuşuyla açılan bir derin katman bulunur: Formül, varsayımlar ve salonun kendi sayıları.', 'The planned time is 100 minutes. The main lecture is for undergraduate students. For graduate students, the D key opens a deep layer on almost every screen: The formula, its assumptions and the numbers of the room.'))]),
        el('section', [el('h2', T('Kullanım', 'How to run it')), el('ol', [
          el('li', T('Sunum ekranı açılır ve "Canlı oturum başlat" düğmesine basılır.', 'Open the main screen and press "Start a live session".')),
          el('li', T('Katılımcılar ikinci ekrandaki karekodu okutur. Hesap, e-posta ya da kurulum gerekmez.', 'The participants scan the code on the second screen. No account, e-mail address or installation is needed.')),
          el('li', T('Sağ ok tuşu akışı ilerletir ve etkinlikleri başlatır. H tuşu bütün kısayolları gösterir.', 'The right arrow key moves the session forward and opens the activities. The H key shows all shortcuts.')),
          el('li', T('İnternet yoksa oturum örnek veriyle yürütülebilir. Örnek veriler ekranda her zaman "Simülasyon" olarak işaretlenir.', 'Without a connection, the session can run on sample data. Sample data are always marked as "Simulation" on the screen.'))])])]),
      el('footer', el('div.in2', [el('div', [el('b', C.APP.presenter), X.t(C.APP.position), el('br'), el('a', { href: 'mailto:' + C.APP.email }, C.APP.email), '  |  ', el('a', { href: 'https://orcid.org/' + C.APP.orcid }, 'ORCID ' + C.APP.orcid), '  |  ', el('a', { href: 'https://www.utkukose.com' }, C.APP.web), '  |  ', el('a', { href: 'https://' + C.APP.repo }, 'GitHub'),
        el('br'), T('İlk sürüm: Aralık 2026. İçerik CC BY 4.0, kod MIT lisanslıdır.', 'First version: December 2026. Content: CC BY 4.0. Code: MIT.')]), el('img', { src: 'assets/img/aiarc-logo.png', alt: 'SDÜ AIARC / YAZEM' })])));
  }
  document.addEventListener('hp:lang', render);
  render();
})(window);
