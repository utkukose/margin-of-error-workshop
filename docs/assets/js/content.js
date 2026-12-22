/* All text of the workshop, in Turkish and English, kept in parallel. */
(function (root) {
  'use strict';
  const L = function (tr, en) { return { tr: tr, en: en }; };
  const C = {};
  C.L = L;

  C.APP = {
    version: '1.4.0',
    name: L('Hata Payı', 'Margin of Error'),
    tagline: L('Her yanıtın bir hata payı vardır.', 'AI gives the answer. The statistician gives the margin of error.'),
    title: L('Üretken Yapay Zeka Çağında İstatistik ve Veri Bilimi', 'Statistics and Data Science in the Age of Generative Artificial Intelligence'),
    host: L('Süleyman Demirel Üniversitesi, İstatistik Bölümü', 'Department of Statistics, Süleyman Demirel University'),
    date: L('23 Aralık 2026, 11.00', '23 December 2026, 11:00'),
    kind: L('Seminer', 'Seminar'),
    presenter: 'Prof. Dr. Utku Kose',
    position: L('SDÜ Bilgisayar Mühendisliği Bölümü, Yapay Zeka Uygulama ve Araştırma Merkezi (YAZEM) Kurucu Müdürü',
      'Department of Computer Engineering, Founding Director of the Artificial Intelligence Application and Research Center (AIARC / YAZEM), SDÜ'),
    email: 'utkukose@sdu.edu.tr',
    orcid: '0000-0002-9652-6415',
    web: 'utkukose.com',
    repo: 'github.com/utkukose/margin-of-error-workshop'
  };

  C.LEVELS = [
    { id: 0, g: 'a', lvl: 'y', t: L('Lisans öğrencisi', 'Undergraduate student') },
    { id: 1, g: 'a', lvl: 'p', t: L('Lisansüstü öğrencisi', 'Graduate student') },
    { id: 2, g: 'i', lvl: 'y', t: L('Öğretim elemanı', 'Academic staff') },
    { id: 3, g: 'i', lvl: 'p', t: L('Diğer', 'Other') }
  ];
  C.TEAMS = { m: L('Kuzey', 'North'), s: L('Güney', 'South') };
  C.PSEUDO = {
    adj: [L('Meraklı', 'Curious'), L('Sakin', 'Calm'), L('Dikkatli', 'Careful'), L('Hızlı', 'Swift'), L('Parlak', 'Bright'), L('Sessiz', 'Quiet'), L('Cesur', 'Bold'), L('Neşeli', 'Cheerful'),
      L('Sabırlı', 'Patient'), L('Çevik', 'Agile'), L('Bilge', 'Wise'), L('Nazik', 'Gentle'), L('Uzak', 'Distant'), L('Titiz', 'Precise'), L('Uykusuz', 'Sleepless'), L('Gezgin', 'Wandering')],
    noun: [L('Yıldız', 'Star'), L('Gezegen', 'Planet'), L('Uydu', 'Moon'), L('Meteor', 'Meteor'), L('Bulutsu', 'Nebula'), L('Kuasar', 'Quasar'), L('Pulsar', 'Pulsar'), L('Galaksi', 'Galaxy'),
      L('Mercek', 'Lens'), L('Teleskop', 'Telescope'), L('Pusula', 'Compass'), L('Radar', 'Radar'), L('Roket', 'Rocket'), L('Anten', 'Antenna'), L('Kuyruklu', 'Comet'), L('Yörünge', 'Orbit')]
  };

  C.SECTIONS = {
    giris: L('Açılış', 'Opening'),
    mesaj: L('Mesajın çözülmesi', 'Reading the message'),
    emin: L('Yanıtın güvenilirliği', 'How sure?'),
    av: L('Deneme sayısı', 'How many tries?'),
    uret: L('Verinin kaynağı', 'Who made the data?'),
    sayim: L('Yanlılık', 'Where is the bias?'),
    karar: L('Sinyalin kaynağı', 'The source')
  };

  /* id, section, minutes, number of steps after the first one, short title */
  C.SCENES = [
    { id: 'kapak', sec: 'giris', min: 2, steps: 0, t: L('Kapak', 'Cover') },
    { id: 'katil', sec: 'giris', min: 4, steps: 0, t: L('Katılım', 'Joining') },
    { id: 'yanki', sec: 'giris', min: 2, steps: 2, t: L('Yapay zeka aracı Yankı', 'Yankı, the AI tool') },
    { id: 'sinyal', sec: 'giris', min: 3, steps: 3, t: L('Gizemli sinyal', 'A signal') },
    { id: 'ilk', sec: 'giris', min: 2, act: 'olasilik', secs: 35, steps: 2, t: L('İlk tahmin', 'First estimate') },
    { id: 'sayi', sec: 'giris', min: 3, act: 'sayi', secs: 20, steps: 3, t: L('Rastgele sayı', 'A random number') },
    { id: 'markov', sec: 'mesaj', min: 4, steps: 2, t: L('Sıradaki harf', 'The next letter') },
    { id: 'oyun', sec: 'mesaj', min: 3, act: 'harf', secs: 9, steps: 1, t: L('Harf tahmini', 'Shannon\'s game') },
    { id: 'yaris', sec: 'mesaj', min: 3, steps: 2, t: L('Katılımcılar ve model', 'The room and the model') },
    { id: 'yaz', sec: 'mesaj', min: 4, steps: 5, t: L('Metin üretimi', 'Writing by counting') },
    { id: 'dort', sec: 'mesaj', min: 2, steps: 3, t: L('Dört soru', 'Four questions') },
    { id: 'bilmem', sec: 'emin', min: 5, act: 'bilmem', secs: 100, steps: 3, t: L('"Bilmiyorum" deneyi', 'The "I don\'t know" experiment') },
    { id: 'uydurma', sec: 'emin', min: 5, steps: 3, t: L('LLM\'ler neden bilgi uydurur?', 'Why LLMs make things up') },
    { id: 'olcek', sec: 'emin', min: 4, steps: 2, t: L('Tahminin güvenilirliği', 'Measuring sureness') },
    { id: 'sira1', sec: 'emin', min: 1, steps: 0, board: 1, t: L('Ara sıralama', 'Standings') },
    { id: 'pdeger', sec: 'av', min: 2, steps: 2, t: L('p değeri', 'The p-value') },
    { id: 'av', sec: 'av', min: 3, act: 'av', secs: 90, steps: 1, t: L('Sinyal avı', 'Signal hunt') },
    { id: 'avson', sec: 'av', min: 6, steps: 4, t: L('Sinyal avının sonucu', 'What the hunt found') },
    { id: 'catal', sec: 'av', min: 4, steps: 2, t: L('Analiz tercihleri', 'Forking paths') },
    { id: 'onlem', sec: 'av', min: 3, steps: 3, t: L('Analiz öncesinde yapılacaklar', 'Before AI runs the analysis') },
    { id: 'atlas', sec: 'uret', min: 3, act: 'portre', secs: 24, steps: 1, t: L('Uzaylı portresi', 'Alien portraits') },
    { id: 'cokus', sec: 'uret', min: 4, steps: 2, t: L('Azalan çeşitlilik', 'Lost variety') },
    { id: 'buyukn', sec: 'uret', min: 3, steps: 3, t: L('Bir milyon sentetik yanıt', 'A million generated answers') },
    { id: 'gokada', sec: 'sayim', min: 3, act: 'gokada', secs: 60, steps: 1, t: L('Galaksi sayımı', 'Counting galaxies') },
    { id: 'uc', sec: 'sayim', min: 5, steps: 4, t: L('Üç güven aralığı', 'Three intervals') },
    { id: 'ppi', sec: 'sayim', min: 3, steps: 1, t: L('Tahmin destekli çıkarım', 'Few labels, many predictions') },
    { id: 'masa', sec: 'sayim', min: 4, steps: 5, t: L('İstatistikçinin rolü', 'The statistician\'s desk') },
    { id: 'ipucu', sec: 'karar', min: 3, steps: 2, t: L('Arşivdeki ipucu', 'A clue') },
    { id: 'son', sec: 'karar', min: 2, act: 'olasilik', secs: 30, steps: 2, t: L('Son tahmin', 'Final estimate') },
    { id: 'final', sec: 'karar', min: 4, steps: 3, t: L('Sinyalin kaynağı', 'The source of the signal') },
    { id: 'liste', sec: 'karar', min: 2, steps: 5, t: L('Kontrol listesi', 'Checklist') },
    { id: 'podyum', sec: 'karar', min: 2, steps: 0, board: 2, t: L('Sonuçlar', 'Results') },
    { id: 'tesekkur', sec: 'karar', min: 1, steps: 0, t: L('Teşekkürler', 'Thank you') }
  ];

  C.UI = {
    start: L('Canlı oturumu başlat', 'Start a live session'),
    back: L('Açık oturuma dön', 'Return to the open session'),
    demo: L('Örnek verilerle prova', 'Rehearse with sample data'),
    demoHint: L('Prova için telefon gerekmez. Yanıtlar, bilgisayarda oluşturulan 42 sanal katılımcıdan gelir.', 'The rehearsal needs no server. 42 simulated participants take the place of the phones.'),
    noServer: L('Sunucuya ulaşılamadı. İsterseniz örnek verilerle devam edebilirsiniz.', 'The live server could not be reached. The session can continue with sample data.'),
    live: L('Canlı', 'Live'), off: L('Bağlantı yok', 'Offline'), re: L('Bağlantı yeniden kurulmaktadır', 'Reconnecting'), sample: L('Örnek veri', 'Sample data'), ended: L('Oturum sona erdi', 'Session ended'),
    simulated: L('Örnek veri (simülasyon)', 'Sample data: Simulation'),
    other: L('English', 'Türkçe'), room: L('Oda', 'Room'), people: L('katılımcı', 'participants'), answers: L('yanıt', 'answers'), decisions: L('karar', 'decisions'),
    go: L('Başlamak için → tuşuna basınız ya da buraya tıklayınız', 'Press → or click here to begin'),
    begin: L('Etkinliği başlatmak için → tuşuna basınız', 'Press → to open the activity'),
    goTap: L('Başlamak için dokununuz', 'Tap to begin'), beginTap: L('Etkinliği başlatmak için dokununuz', 'Tap to open the activity'),
    timeUp: L('Süre doldu', 'Time is up'), sec: L('sn', 's'),
    next: L('İleri', 'Next'), prev: L('Geri', 'Back'), deep: L('Ayrıntılı bilgi', 'Deep layer'), refs: L('Kaynaklar', 'References'), close: L('Kapat', 'Close'),
    joinTitle: L('Gözlemevi ekibine katılınız', 'Join the observatory'),
    joinText: L('Karekodu telefonunuzla okutunuz, ardından düzeyinizi ve gezegeninizi seçiniz.', 'Scan the code, then choose your level and your planet.'),
    joinOr: L('Karekod okunmazsa adres', 'Without a camera'),
    noData: L('E-posta adresi ya da parola istenmez, isterseniz takma ad kullanabilirsiniz. Yanıtlar, adlar çıkarılarak bir dosyaya kaydedilebilir.', 'No e-mail address or password is needed. A nickname is fine. The answers may be saved to a file after the names have been removed.'),
    enterCode: L('Oda kodunu yazınız', 'Enter the room code'), join: L('Katıl', 'Join'),
    level: L('Düzeyiniz', 'Your level'), name: L('Ekranda görünecek ad', 'Display name'), namePh: L('Boş bırakırsanız takma ad verilir', 'Leave empty for a nickname'), planet: L('Gezegeniniz', 'Your planet'), more: L('Başka gezegenler', 'Other planets'),
    pickLevel: L('Lütfen önce düzeyinizi seçiniz.', 'Choose your level first.'),
    watch: L('Lütfen sunum ekranını takip ediniz.', 'Please watch the main screen.'), soon: L('Sıradaki etkinlik birazdan başlayacak.', 'The next activity will open shortly.'),
    wait: L('Etkinlik birazdan başlayacak.', 'The activity is about to start.'),
    send: L('Gönder', 'Send'), sent: L('Yanıtınız alındı.', 'Your answer has been received.'), change: L('Süre dolana kadar yanıtınızı değiştirebilirsiniz.', 'You can change it until time runs out.'),
    closed: L('Yanıt süresi sona erdi.', 'The answer window is closed.'),
    lost: L('Bağlantı kesildi. Lütfen bağlantı yeniden kurulana kadar bekleyiniz.', 'Connection lost. Please wait while it reconnects.'),
    noroom: L('Bu kodla açılmış bir oda bulunamadı.', 'No open room was found with this code.'),
    over: L('Oturum sona erdi. Katıldığınız için teşekkür ederiz.', 'The session has ended. Thank you for taking part.'),
    pts: L('puan', 'points'), rank: L('Sıra', 'Rank'), team: L('Ekip', 'Team'), gain: L('Bu etkinlikte kazandığınız puan', 'From this activity'),
    card: L('Hata payı karneniz', 'Margin of error card'), print: L('Yazdır ya da PDF olarak kaydet', 'Print or save as PDF'),
    space: L('boşluk', 'space'),
    n: L('n', 'n'), mean: L('Ortalama', 'Mean'), median: L('Ortanca', 'Median'), ci: L('%95 güven aralığı', '95% confidence interval'),
    helpTitle: L('Kısayollar', 'Shortcuts'),
    end: L('Oturumu bitir', 'End the session'), endView: L('Kapanış ekranı', 'Closing screen'), endDemo: L('Provayı bitir', 'End the rehearsal'), no: L('Vazgeç', 'Cancel'),
    endQ: L('Oturum bitirilsin mi?', 'End the session?'),
    endText: L('Telefonlarda kapanış ekranı açılacak ve odaya yeni katılım yapılamayacak. Toplanan veriler, adlar çıkarılarak JSON dosyası biçiminde bu bilgisayara indirilebilir.', 'The phones will show the closing screen, and no one else can join the room. The collected data can be downloaded to this computer as a JSON file without names.'),
    endSave: L('Bitir ve verileri indir', 'End and download the data'), endOnly: L('Yalnızca bitir', 'End only'),
    endDemoQ: L('Prova bitirilsin mi?', 'End the rehearsal?'), endDemoText: L('Örnek veriler silinecek ve başlangıç ekranı açılacak.', 'The sample data will be deleted and the start screen will open.'),
    endedText: L('Oda {r} kapatıldı ve telefonlarda kapanış ekranı açıldı. Verileri indirebilir ya da sunum ekranlarına dönerek sonuçları incelemeye devam edebilirsiniz.', 'Room {r} is closed and the phones show the closing screen. You can download the data, or return to the screens and go on looking at the results.'),
    data: L('Verileri indir (JSON)', 'Download the data (JSON)'), dataNote: L('Dosyada ad ya da takma ad bulunmamaktadır.', 'The file holds no names or nicknames.'),
    dataNone: L('Henüz tamamlanan bir etkinlik olmadığı için indirilecek veri bulunmamaktadır.', 'No activity has been completed yet, so there are no data to download.'),
    toScreens: L('Sunum ekranlarına dön', 'Return to the screens'), toStart: L('Başlangıç ekranını aç', 'Open the start screen'),
    endOpen: L('Açık oturumu bitir', 'End the open session'), last: L('Son oturumun verilerini indir', 'Download the data of the last session'),
    gone: L('Oda artık açık değil. Yeni bir oturum başlatabilirsiniz.', 'The room is no longer open. You can start a new session.'),
    resetQ: L('Bütün yanıtlar silinsin ve oturum başa alınsın mı?', 'Delete all answers and go back to the start?'), reset: L('Sıfırla', 'Reset'),
    tooFew: L('Karşılaştırma yapılabilmesi için her ekipte en az 2 kişi bulunmalıdır.', 'The comparison needs at least 2 people in each group.')
  };
  C.HELP = [
    ['→  Space  PageDown', L('İleri', 'Forward')], ['←  PageUp', L('Bir adım geri', 'One step back')], ['Shift + ←', L('Önceki ekran', 'Previous scene')], ['Shift + →', L('Sonraki ekran', 'Next scene')],
    ['D', L('Ayrıntılı bilgi: Formül, varsayımlar ve sayısal örnek', 'Deep layer: Formula, assumptions, worked numbers')], ['K', L('Kaynaklar', 'References')], ['+', L('Süreyi 15 saniye uzatır', 'Adds 15 seconds')], ['Q', L('Karekodu gösterir', 'Shows the QR code')],
    ['G', L('Etkinliği örnek verilerle doldurur', 'Fills this activity with sample data')], ['A', L('Katılımcıların yazdığı adları gizler ya da gösterir', 'Hides or shows chosen names')], ['L', L('Dili değiştirir (Türkçe / İngilizce)', 'Turkish / English')], ['M', L('Sesi açar ya da kapatır', 'Sound')],
    ['F', L('Tam ekranı açar ya da kapatır', 'Full screen')], ['J', L('Toplanan verileri JSON dosyası olarak indirir', 'Downloads the collected data as a JSON file')], ['E', L('Oturumu bitirir', 'Ends the session')], ['X', L('Yanıtları siler ve oturumu başa alır', 'Resets the session')], ['H', L('Bu listeyi açar', 'This list')]
  ];

  /* ---------- activities ---------- */
  C.ASK = {
    ilk: L('Bu sinyalin dünya dışı bir uygarlıktan gelmiş olma olasılığı sizce yüzde kaçtır?', 'How likely is it, in percent, that this signal comes from an extraterrestrial intelligence?'),
    son: L('Sizce sinyalin dünya dışı bir uygarlıktan gelmiş olma olasılığı şimdi yüzde kaçtır?', 'How likely is it now, in percent, that the signal comes from an extraterrestrial intelligence?'),
    sayi: L('1 ile 10 arasında rastgele bir sayı seçiniz.', 'Choose a random number from 1 to 10.'),
    oyun: L('Sıradaki harf hangisi olabilir?', 'What could the next letter be?'),
    atlas: L('Bu beş portreye en çok benzeyen portreyi hazırlayınız.', 'Make the portrait that best resembles these five.'),
    gokada: L('Bu galaksi sarmal mı, eliptik mi?', 'Is this galaxy spiral or elliptical?')
  };
  C.MSG = { tr: 'kapak açıldı', en: 'door opened' };
  C.QUIZ = [
    { q: L('Venüs, kendi ekseni etrafındaki bir turunu yaklaşık kaç Dünya gününde tamamlar?', 'About how many Earth days does Venus need for one rotation on its axis?'), o: ['24', '58', '243', '687'], a: 2 },
    { q: L('Uranüs\'ün eksen eğikliği yaklaşık kaç derecedir?', 'About how many degrees is the axis of Uranus tilted?'), o: ['3°', '27°', '54°', '98°'], a: 3 },
    { q: L('Güneş ışığı Neptün\'e yaklaşık kaç saatte ulaşır?', 'About how many hours does sunlight need to reach Neptune?'), o: [L('0,7', '0.7'), L('1,3', '1.3'), L('4,2', '4.2'), L('9,6', '9.6')], a: 2 },
    { q: L('Jüpiter\'de bir gün yaklaşık kaç saat sürer?', 'About how many hours does a day on Jupiter last?'), o: ['10', '17', '25', '43'], a: 0 },
    { q: L('Plüton, Güneş\'in etrafındaki bir turunu yaklaşık kaç Dünya yılında tamamlar?', 'About how many Earth years does Pluto need for one orbit around the Sun?'), o: ['84', '165', '248', '390'], a: 2 },
    { q: L('Mars\'taki yer çekimi, Dünya\'dakinin yaklaşık yüzde kaçıdır?', 'Gravity on Mars is about what percentage of gravity on Earth?'), o: [L('%17', '17%'), L('%38', '38%'), L('%62', '62%'), L('%91', '91%')], a: 1 }
  ];
  C.HUNT = {
    q: L('Anten yıldıza dönükken yapılan ölçümler farklı mı?', 'Do the readings differ when the antenna points at the star?'),
    rows: [
      { t: L('Frekans bandı', 'Frequency band'), short: { 3: L('Ortalama', 'Mean') }, o: [L('1,2 GHz', '1.2 GHz'), L('1,4 GHz', '1.4 GHz'), L('1,6 GHz', '1.6 GHz'), L('Üçünün ortalaması', 'Mean of the three')] },
      { t: L('Aykırı değerler', 'Outliers'), o: [L('Atılmasın', 'Keep'), L('2 SS kuralı', '2 SD rule'), L('IQR kuralı', 'IQR rule')] },
      { t: L('Gözlem saatleri', 'Which hours'), o: [L('Bütün saatler', 'All hours'), L('Rüzgârsız', 'No wind'), L('Rüzgârlı', 'Windy'), L('Ay yokken', 'No Moon'), L('Ay varken', 'Moon up')] },
      { t: L('Gözlem sayısı', 'Observations'), o: [L('İlk 40', 'First 40'), L('Tamamı (60)', 'All 60')] }
    ],
    on: L('Yıldıza dönük', 'On the star'), offs: L('Başka yöne dönük', 'Off the star'),
    yes: L('Sinyal var, duyurulsun', 'Signal found, announce it'), no: L('Sinyal yok', 'No signal'),
    decide: L('Kararınız', 'Your decision'), tries: L('Denediğiniz analiz', 'Analyses tried'), best: L('En küçük p', 'Smallest p')
  };

  C.BADGES = {
    kod: L('Şifre çözücü', 'Code breaker'), olcu: L('Temkinli', 'Measured'), sogukkanli: L('Soğukkanlı', 'Cool-headed'), goz: L('Keskin göz', 'Sharp eye'), guncel: L('Açık fikirli', 'Updater'), isabet: L('İsabetli tahmin', 'Well calibrated')
  };
  C.BADGE_WHY = {
    kod: L('Mesajdaki harflerin en az 6\'sını bilenlere verilir', 'Guessed at least 6 letters of the message'),
    olcu: L('Cezalı sorularda yanlış yapmayıp "Bilmiyorum" diyenlere verilir', 'Said "I don\'t know" under the penalty and gave no wrong answer'),
    sogukkanli: L('Gürültüyü sinyal sanmayanlara verilir', 'Announced no signal in the noise'),
    goz: L('Bütün galaksileri doğru etiketleyenlere verilir', 'Labelled every galaxy correctly'),
    guncel: L('Kanıtları gördükten sonra tahminini düşürenlere verilir', 'Lowered the estimate after the evidence'),
    isabet: L('Son tahmini %10 ya da daha düşük olanlara verilir', 'Final estimate of 10% or less')
  };

  /* ---------- references, in order of first use ---------- */
  C.REFS = {
    wow: { a: 'Méndez, A., Ortiz Ceballos, K., & Zuluaga, J. I. (2024).', t: 'Arecibo Wow! I: An astrophysical explanation for the Wow! signal.', s: 'arXiv:2408.08513.', u: 'https://doi.org/10.48550/arXiv.2408.08513' },
    seven: { a: 'Kubovy, M., & Psotka, J. (1976).', t: 'The predominance of seven and the apparent spontaneity of numerical choices.', s: '*Journal of Experimental Psychology: Human Perception and Performance*, *2*(2), 291–294.', u: 'https://uva.theopenscholar.com/michael-kubovy/publications/predominance-seven-and-apparent-spontaneity-numerical-choices' },
    rnd: { a: 'Coronado-Blázquez, J. (2025).', t: 'Deterministic or probabilistic? The psychology of LLMs as random number generators.', s: 'arXiv:2502.19965.', u: 'https://doi.org/10.48550/arXiv.2502.19965' },
    markov: { a: 'Markov, A. A. (2006).', t: 'An example of statistical investigation of the text Eugene Onegin concerning the connection of samples in chains.', s: '*Science in Context*, *19*(4), 591–600. (Original lecture given in 1913)', u: 'https://doi.org/10.1017/S0269889706001074' },
    shannon: { a: 'Shannon, C. E. (1951).', t: 'Prediction and entropy of printed English.', s: '*Bell System Technical Journal*, *30*(1), 50–64.', u: 'https://doi.org/10.1002/j.1538-7305.1951.tb01366.x' },
    su: { a: 'Su, W. J. (2025).', t: 'Do large language models (really) need statistical foundations?', s: 'arXiv:2505.19145.', u: 'https://doi.org/10.48550/arXiv.2505.19145' },
    kalai: { a: 'Kalai, A. T., Nachum, O., Vempala, S. S., & Zhang, E. (2025).', t: 'Why language models hallucinate.', s: 'arXiv:2509.04664.', u: 'https://doi.org/10.48550/arXiv.2509.04664' },
    nasa: { a: 'NASA Space Science Data Coordinated Archive. (n.d.).', t: 'Planetary fact sheet: Metric.', s: 'NASA Goddard Space Flight Center.', u: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/' },
    gneiting: { a: 'Gneiting, T., & Raftery, A. E. (2007).', t: 'Strictly proper scoring rules, prediction, and estimation.', s: '*Journal of the American Statistical Association*, *102*(477), 359–378.', u: 'https://doi.org/10.1198/016214506000001437' },
    simmons: { a: 'Simmons, J. P., Nelson, L. D., & Simonsohn, U. (2011).', t: 'False-positive psychology: Undisclosed flexibility in data collection and analysis allows presenting anything as significant.', s: '*Psychological Science*, *22*(11), 1359–1366.', u: 'https://doi.org/10.1177/0956797611417632' },
    silber: { a: 'Silberzahn, R., Uhlmann, E. L., Martin, D. P., Anselmi, P., Aust, F., Awtrey, E., Bahník, Š., Bai, F., Bannard, C., Bonnier, E., Carlsson, R., Cheung, F., Christensen, G., Clay, R., Craig, M. A., Dalla Rosa, A., Dam, L., Evans, M. H., Flores Cervantes, I., . . . Nosek, B. A. (2018).', t: 'Many analysts, one data set: Making transparent how variations in analytic choices affect results.', s: '*Advances in Methods and Practices in Psychological Science*, *1*(3), 337–356.', u: 'https://doi.org/10.1177/2515245917747646' },
    allen: { a: 'Allen, R., & Peterson, A. (2026).', t: 'Intelligence without integrity: Why capable LLMs may undermine reliability.', s: 'arXiv:2602.20440.', u: 'https://doi.org/10.48550/arXiv.2602.20440' },
    gross: { a: 'Gross, E., & Vitells, O. (2010).', t: 'Trial factors for the look elsewhere effect in high energy physics.', s: '*The European Physical Journal C*, *70*(1–2), 525–530.', u: 'https://doi.org/10.1140/epjc/s10052-010-1470-8' },
    asa: { a: 'Wasserstein, R. L., & Lazar, N. A. (2016).', t: 'The ASA statement on p-values: Context, process, and purpose.', s: '*The American Statistician*, *70*(2), 129–133.', u: 'https://doi.org/10.1080/00031305.2016.1154108' },
    shum: { a: 'Shumailov, I., Shumaylov, Z., Zhao, Y., Papernot, N., Anderson, R., & Gal, Y. (2024).', t: 'AI models collapse when trained on recursively generated data.', s: '*Nature*, *631*(8022), 755–759. (Author correction published in 2025: https://doi.org/10.1038/s41586-025-08905-3)', u: 'https://doi.org/10.1038/s41586-024-07566-y' },
    gerst: { a: 'Gerstgrasser, M., Schaeffer, R., Dey, A., Rafailov, R., Sleight, H., Hughes, J., Korbak, T., Agrawal, R., Pai, D., Gromov, A., Roberts, D. A., Yang, D., Donoho, D. L., & Koyejo, S. (2024).', t: 'Is model collapse inevitable? Breaking the curse of recursion by accumulating real and synthetic data.', s: 'arXiv:2404.01413.', u: 'https://doi.org/10.48550/arXiv.2404.01413' },
    ppi: { a: 'Angelopoulos, A. N., Bates, S., Fannjiang, C., Jordan, M. I., & Zrnic, T. (2023).', t: 'Prediction-powered inference.', s: '*Science*, *382*(6671), 669–674.', u: 'https://doi.org/10.1126/science.adi6000' },
    zoo: { a: 'Willett, K. W., Lintott, C. J., Bamford, S. P., Masters, K. L., Simmons, B. D., Casteels, K. R. V., Edmondson, E. M., Fortson, L. F., Kaviraj, S., Keel, W. C., Melvin, T., Nichol, R. C., Raddick, M. J., Schawinski, K., Simpson, R. J., Skibba, R. A., Smith, A. M., & Thomas, D. (2013).', t: 'Galaxy Zoo 2: Detailed morphological classifications for 304 122 galaxies from the Sloan Digital Sky Survey.', s: '*Monthly Notices of the Royal Astronomical Society*, *435*(4), 2835–2860.', u: 'https://doi.org/10.1093/mnras/stt1458' },
    ji: { a: 'Ji, W., Yuan, W., Getzen, E., Cho, K., Jordan, M. I., Mei, S., Weston, J. E., Su, W. J., Xu, J., & Zhang, L. (2025).', t: 'An overview of large language models for statisticians.', s: 'arXiv:2502.17814.', u: 'https://doi.org/10.48550/arXiv.2502.17814' },
    petroff: { a: 'Petroff, E., Keane, E. F., Barr, E. D., Reynolds, J. E., Sarkissian, J., Edwards, P. G., Stevens, J., Brem, C., Jameson, A., Burke-Spolaor, S., Johnston, S., Bhat, N. D. R., Chandra, P., Kudale, S., & Bhandari, S. (2015).', t: 'Identifying the source of perytons at the Parkes radio telescope.', s: '*Monthly Notices of the Royal Astronomical Society*, *451*(4), 3933–3940.', u: 'https://doi.org/10.1093/mnras/stv1242' }
  };
  C.REF_NO = {};
  Object.keys(C.REFS).forEach(function (k, i) { C.REF_NO[k] = i + 1; });

  root.HP = root.HP || {};
  root.HP.C = C;
})(typeof window !== 'undefined' ? window : globalThis);
