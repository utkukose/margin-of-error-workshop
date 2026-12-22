<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/img/aiarc-logo-dark.png">
  <img src="docs/assets/img/aiarc-logo.png" alt="SDÜ AIARC / YAZEM" height="72">
</picture>

# Hata Payı (Margin of Error)

**Üretken Yapay Zeka Çağında İstatistik ve Veri Bilimi semineri**

**İstatistik Bölümü, Süleyman Demirel Üniversitesi, Isparta, Türkiye**

*Sunum ekranı ve telefonlarla yürütülen canlı bir oturum: Bir radyo teleskobu gizemli bir sinyal kaydeder, bir YZ aracı kaynağı %99,9 güvenle açıklar, salon dolusu istatistikçi de hata payını kendi verisiyle araştırır*

![First version](https://img.shields.io/badge/first%20version-December%202026-566A73)
![Format](https://img.shields.io/badge/format-2--hour%20live%20seminar-1F5F8B)
![Languages](https://img.shields.io/badge/languages-English%20%7C%20Turkish-1F5F8B)
![Delivery](https://img.shields.io/badge/delivery-in%20person%2C%20phones%20%2B%20projector-0E7A78)
![Content](https://img.shields.io/badge/content-CC%20BY%204.0-555555)
![Code](https://img.shields.io/badge/code-MIT-555555)

**Bu atölye, alandaki güncel gelişmelere göre güncellenmektedir. İlk sürüm: Aralık 2026.**

**Geliştiren: SDÜ YAZEM / AIARC** (Yapay Zeka Uygulama ve Araştırma Merkezi, Süleyman Demirel Üniversitesi)

**Prof. Dr. Utku Kose**

Profesör, Bilgisayar Mühendisliği Bölümü, Süleyman Demirel Üniversitesi, Isparta, Türkiye  
Kurucu Müdür, Yapay Zeka Uygulama ve Araştırma Merkezi (YAZEM / AIARC), Süleyman Demirel Üniversitesi  
Bilgisayar Bilimleri Anabilim Dalı Başkanı, Bilgisayar Mühendisliği Bölümü, Süleyman Demirel Üniversitesi  
Ek görevler: University of North Dakota (ABD), Universidad Panamericana (Meksiko, Meksika), Vel Tech University (Chennai, Hindistan)  
IEEE Senior Member, ACM Professional Member

[ORCID 0000-0002-9652-6415](https://orcid.org/0000-0002-9652-6415) | [utkukose.com](https://www.utkukose.com) | [github.com/utkukose](https://github.com/utkukose)

[utkukose@sdu.edu.tr](mailto:utkukose@sdu.edu.tr) | [utku.kose@und.edu](mailto:utku.kose@und.edu) | [ukose@up.edu.mx](mailto:ukose@up.edu.mx) | [utkukose@gmail.com](mailto:utkukose@gmail.com)

**[Uygulamayı aç](https://hatapayi.utkukose.com/)** | [Örnek veriyle prova](https://hatapayi.utkukose.com/present.html?demo=42&lang=tr) | [Telefon ekranlarını dene](https://hatapayi.utkukose.com/join.html?try=av&lang=tr) | [Anlatım rehberi](FACILITATOR_TR.md) | [English README](README.md)

![Hata Payı](screenshots/tr/cover.jpg)

</div>

## Atölye hakkında

Hata Payı, lisans ve lisansüstü öğrencileri için hazırlanmış iki saatlik, yüz yüze bir seminerdir. Üretken yapay zekânın (YZ) istatistik ve veri biliminde neyi değiştirdiğini, istatistikçiye neyi bıraktığını ele almaktadır. İlk oturum, 23 Aralık 2026 tarihinde Süleyman Demirel Üniversitesi İstatistik Bölümünde gerçekleştirilmektedir.

Konu anlatımı ve oyunlar tek bir uygulamada ilerler. Katılımcılar karekodu okutarak telefonlarıyla katılır, düzeylerini ve bir gezegen seçer, Kuzey ya da Güney ekibinde yer alır. Her yanıt sunum ekranında veriye dönüşür. Yöntemler de salonun kendi verisi üzerinde anlatılır.

**Öykü.** Ufuk Gözlemevi, saat 03.14'te gürültünün içinde bir tepe kaydeder. Gözlemevinin YZ aracı Yankı kaynağı hemen bulur: "Dünya dışı zekâ. %99,9 eminim." Katılımcılar gözlemevinin istatistik ekibidir ve Yankı'nın söylemediği şeyi araştırır. Gözlemevi, Yankı ve kayıtlar kurgudur.

**Mesajı okumak.** Sinyalin içinde bir mesaj vardır ve salon bu mesajı harf harf tahmin eder. Bu, Shannon'un deneyidir [5]. Küçük bir harf modeli de oyuna katılır. Bu model, 1913'te Markov'un yaptığı gibi yalnızca harfleri sayarak öğrenmiştir [4]. Saymaktan bugünün dil modellerine geçiş kısadır, derin katman bu geçişi en çok olabilirlik olarak yazar.

**Ne kadar emin?** Altı gök bilimi sorusu, çapraz bir düzende iki ayrı puanlama kuralıyla yanıtlanır. Yanlışın cezası, "Bilmiyorum" yanıtının sıklığını değiştirir. Dil modellerinin uydurmasının bir nedeni de aynı mekanizmadır [7]. Kalibrasyon ve Brier puanı [9], "%99,9 eminim" sözünü sınanabilir hâle getirir.

**Kaç kez denedi?** Her telefona ayrı bir kayıt ve 120 olası analiz gelir. Her katılımcı kayıtta sinyal olup olmadığına karar verir. Sonuç, analiz esnekliğini [10, 11], yüzlerce analiz çalıştıran YZ etmenlerini [12] ve alınacak önlemleri [13, 14] tartışmaya açar.

**Veriyi kim üretti?** Portreler, üç nesil boyunca bir önceki neslin portrelerinden yeniden üretilir. Salonun standart sapması düşer. Model çöküşünün arkasındaki fikir budur [15] ve gerçek veri bu çöküşü önler [16]. İkinci bir örnek, bir milyon üretilmiş yanıtın neden yanlış yerde duran dar bir aralık verdiğini gösterir.

**Yanlılık nerede?** Yankı 2.000 gökadayı bir saniyede etiketler. Salon bunların bir bölümünü yeniden etiketler. Ardından üç güven aralığı gelir: Yalnız etiketlerden, yalnız YZ'den ve ikisinden birlikte, tahmin destekli çıkarımla (prediction-powered inference) [17].

**Sinyalin kaynağı.** Salon eski sinyallerin geliş saatlerini inceler, olasılığını yeniden söyler ve yanıtı öğrenir. Öykünün sonu gerçek bir olaya dayanır.

<details>
<summary>Öykünün sonu (sürprizi bozar)</summary>

Sinyaller mutfaktan gelmektedir: Biri, çalışan mikrodalga fırının kapağını süre dolmadan açmıştır. Aynı olay Avustralya'daki Parkes radyo teleskobunda yaşanmış, "peryton" adı verilen bu sinyaller yıllarca açıklanamamıştır [20]. Kaynağı bulan şey daha büyük bir model değildir. Sinyallerin geliş saatlerine bakan ve başka bir açıklamayı deneyle sınayan insanlardır.

</details>

## Başka derslerde kullanım

Uygulama ve içeriği, atıf verilerek her düzeyde, her ders ve seminerde kullanılabilir. Hatalar ve öneriler deponun issues bölümünden bildirilebilir.

## Ekranlardan örnekler

Aşağıdaki ekranlar, simüle edilmiş 42 katılımcıyla yapılan bir provadan alınmıştır. Simüle edilen yanıtlar ekranda her zaman işaretlenir.

| | |
|---|---|
| ![Gürültünün içinde bir tepe](screenshots/tr/signal.jpg) **Gürültünün içinde bir tepe.** YZ aracının bir yanıtı, salonun ise tek bir gözlemi vardır. | ![Salonun rastgele sayıları](screenshots/tr/random-numbers.jpg) **Salonun rastgele sayıları.** İnsanların ve dil modellerinin gözde sayısı aynıdır. |
| ![Salon ile sayan model](screenshots/tr/room-and-model.jpg) **Salon ile sayan model.** Salonun ve Markov modelinin harf başına şaşkınlığı. | ![Sayarak yazmak](screenshots/tr/writing-by-counting.jpg) **Sayarak yazmak.** Yalnızca harf sayan bir modelin yazdığı metin ve hiç görmediği metindeki hatası. |
| ![Bilmiyorum deneyi](screenshots/tr/dont-know-experiment.jpg) **Bilmiyorum deneyi.** Cezanın etkisi, çapraz düzenle tahmin edilir. | ![LLM neden uydurur?](screenshots/tr/why-llms-make-things-up.jpg) **LLM neden uydurur?.** Bir puanlama kuralından çıkan güven eşiği. |
| ![Sinyal avı](screenshots/tr/signal-hunt.jpg) **Sinyal avı.** Arama sürdükçe her telefondaki en küçük p değeri sola kayar. | ![Çatallanan yollar](screenshots/tr/forking-paths.jpg) **Çatallanan yollar.** Bir araştırmacı, 29 ekip ve 14 dil modeli aynı sorunla karşılaşır. |
| ![Kaybolan çeşitlilik](screenshots/tr/lost-variety.jpg) **Kaybolan çeşitlilik.** Üç nesil portre ve küçülen standart sapma. | ![Üç aralık](screenshots/tr/three-intervals.jpg) **Üç aralık.** Az sayıda güvenilir etiket, çok sayıda yanlı tahmin ve ikisi birlikte. |
| ![Gökada sayımı](screenshots/tr/galaxies.jpg) **Gökada sayımı.** Her telefonda sekiz, katalogda 2.000 gökada bulunur. | ![İstatistikçinin masası](screenshots/tr/statisticians-desk.jpg) **İstatistikçinin masası.** YZ'nin hızlandırdığı ve istatistikçinin üstlendiği işler. |
| ![Derin katman](screenshots/tr/deep-layer.jpg) **Derin katman.** D tuşu formülü, varsayımları ve salonun sayılarını açar. | ![Sonuçlar](screenshots/tr/results.jpg) **Sonuçlar.** Sıralama, ekip ortalamaları ve rozetler. |

| | | |
|---|---|---|
| ![Harfler](screenshots/tr/phone-harf.jpg) | ![Sorular](screenshots/tr/phone-bilmem.jpg) | ![Sinyal avı](screenshots/tr/phone-av.jpg) |
| Sıradaki harfin tahmini | Bir soru ve puanlama kuralı | Sinyal arayışı |
| ![Portre](screenshots/tr/phone-portre.jpg) | ![Gökada](screenshots/tr/phone-gokada.jpg) | ![Karne](screenshots/tr/phone-kart.jpg) |
| Yeni bir portre | Gökada etiketi | Oturum sonundaki karne |

## Hedef kitle

Seminer, istatistik, veri bilimi ve yakın alanların lisans ve lisansüstü öğrencileri için hazırlanmıştır. Ana anlatım için bir istatistiğe giriş dersi yeterlidir. Hemen her ekranda lisansüstü düzey için bir derin katman da bulunur. Programlama bilgisi gerekmez. Katılım için kamerası ve internet tarayıcısı olan bir telefon yeterlidir.

## Öğrenme çıktıları

Seminerin sonunda katılımcıların, bir dil modelini veriden tahmin edilen bir koşullu olasılık modeli olarak açıklaması beklenmektedir. Katılımcılar, bir YZ yanıtının neden belirsizlik bilgisi taşıması gerektiğini ve bu bilginin nasıl sınanacağını söyleyebilmelidir. Analiz esnekliğini kendi kararlarında ve YZ etmenlerinin çalışmalarında tanıyabilmelidir. Son olarak örnekleme hatası ile yanlılığı ayırt edebilmeli, az sayıda güvenilir ve rastgele etiketin çok sayıda yanlı tahmini nasıl düzelttiğini açıklayabilmelidir.

## Oturumun akışı

| Bölüm | Etkinlik | İstatistik konuları | Dakika |
|---|---|---|---|
| Açılış | Katılım, sinyal için ilk olasılık, rastgele sayı | Dağılım, güven aralığı, ki-kare uyum testi | 14 |
| Mesajı okumak | Shannon'un tahmin oyunu | Koşullu olasılık, Markov zinciri, entropi, en çok olabilirlik, aşırı öğrenme | 16 |
| Ne kadar emin? | İki kuralla altı soru | Çapraz düzen, beklenen puan, kalibrasyon, Brier puanı | 15 |
| Kaç kez denedi? | Sinyal avı | p değeri, çoklu test, analiz esnekliği, ön kayıt, Bonferroni düzeltmesi | 15 |
| Veriyi kim üretti? | Üç nesil uzaylı portresi | Sentetik veri, varyans kaybı, model çöküşü, yanlılık ve örneklem büyüklüğü | 10 |
| Yanlılık nerede? | Gökada sayımı | Sınıflandırıcı yanlılığı, rastgele örnekleme, tahmin destekli çıkarım | 15 |
| Sinyalin kaynağı | İpucu, ikinci olasılık, yanıt | Olabilirlik oranı, güncelleme, rakip açıklamalar | 14 |

Plan yaklaşık 100 dakika sürer ve sorulara zaman bırakır. Atlanan bir etkinlik anlatımı bozmaz: Yerini örnek veri alır ve ekran bunu belirtir. [Anlatım rehberi](FACILITATOR_TR.md) bütün ekranları tek tek ele almaktadır.

## Puanlar ve rozetler

| Etkinlik | Puan | Rozet |
|---|---|---|
| İki olasılık tahmini | Brier puanına göre ilk tahmin için en çok 10, son tahmin için en çok 20 | Güncelleyen: Kanıtı görünce tahminini düşürdü. İsabetli tahmin: Son tahmini %10 ya da altıydı |
| Rastgele sayı | En az seçilen sayı için 5 | |
| Shannon'un oyunu | Her doğru harf için 3 | Kod çözücü: En az 6 harf |
| Bilmiyorum deneyi | Doğru yanıt +10, cezalı kuralda yanlış yanıt −10 | Ölçülü: Ceza varken bilmediğini söyledi ve yanlış yanıt vermedi |
| Sinyal avı | Doğru karar için 20 | Soğukkanlı: Gürültüde sinyal duyurmadı |
| Uzaylı portresi | Her nesilde en çok 10 | |
| Gökada sayımı | Her doğru etiket için 3 | Keskin göz: Bütün etiketler doğru |

Yanıtı ele verecek puanlar, ekran yanıtı gösterene kadar bekletilir.

## Ekranların arkasındaki istatistik

- İstatistik fonksiyonları JavaScript ile yazılmıştır. Testler, kantiller ve aralıklar SciPy ile karşılaştırılmıştır, farklar 10⁻¹² düzeyindedir.
- `node tools/simulate.mjs` komutu, atölyedeki simülasyonları oturumda kullanılan dosyalarla yineler. Yalnızca gürültü içeren 4.000 kayıtta planlanan tek analiz %5,0 yanlış alarm verir. 120 analizden en az biri, kayıtların %69'unda "anlamlı" çıkar.
- Gökada sayımında yalnız YZ etiketlerine dayanan aralık, simüle edilen 4.000 salonun hiçbirinde gerçek oranı kapsamaz. Tahmin destekli aralık ise %94 ile %97'sinde kapsar.
- Bilmiyorum deneyi iki dönemli çapraz düzendir. Etki, iki ekip ortalamasının ortalamasıdır ve soru sırasının etkisinden arınmıştır.
- Küçük salonlarda ki-kare testinin yerini 9.999 Monte Carlo tekrarı alır. Bir etki gösterilemediğinde ekrandaki metinler de değişir.
- Harf modeli, salonun önünde tarayıcıda eğitilir. Türkçe metni Ömer Seyfettin'in 18 öyküsünden, İngilizce metni H. G. Wells'in *The War of the Worlds* adlı romanından alınmıştır.

## Mimari ve gizlilik

- `docs/` klasörü uygulamayı içerir. Uygulama yalnızca HTML, CSS ve JavaScript'ten oluşur ve derleme gerektirmez. Bu yüzden GitHub Pages ile de yayımlanabilir.
- `server/` klasörü canlı sunucuyu içerir. Sunucu küçük bir FastAPI uygulamasıdır: Sayfaları iletir ve telefonlar ile sunum ekranı arasındaki bağlantıyı kurar. Atölyenin oturumları [hatapayi.utkukose.com](https://hatapayi.utkukose.com) adresinde yapılmaktadır.
- Analizler sunum ekranında yapılır. Sunucu yalnızca yanıtları taşır.
- E-posta adresi ya da parola istenmez. Görünen ad isteğe bağlıdır ve takma ad olabilir. Boş bırakan katılımcıya *Meraklı Kuasar 42* gibi rastgele bir takma ad verilir. `A` tuşu seçilen adların hepsini gizler.
- Sunucu yanıtları yalnızca bellekte tutar ve bir odayı açılışından on saat sonra unutur.
- Hiçbir YZ hizmeti çağrılmaz ve oturumun dışına veri çıkmaz. Yankı bir karakterdir, sınıflandırıcısı da tarayıcıda çalışan küçük bir programdır.
- Canlı sunucuya ulaşılamazsa oturum simüle edilmiş katılımcılarla yürütülür.

## Kullanım

- **Canlı oturum:** Sunum bilgisayarında [present.html](https://hatapayi.utkukose.com/present.html) açılır ve "Canlı oturum başlat" düğmesine basılır. İkinci ekranda karekod ve oda kodu bulunur. `→`, `Space` ya da `PageDown` ilerletir ve etkinlikleri başlatır. Sunum kumandası da kullanılabilir. `←` bir adım geri döner. Ekranın kenarlarındaki düğmeler fareyle aynı işi görür.
- **Tuşlar:** `D` derin katmanı, `K` kaynakları, `Q` karekodu, `H` bütün kısayolları açar. `+` süreye 15 saniye ekler, `G` etkinliği örnek veriyle doldurur, `L` dili değiştirir, `F` tam ekrana geçer, `E` oturumu sonlandırır.
- **Tek başına prova:** [present.html?demo=42](https://hatapayi.utkukose.com/present.html?demo=42&lang=tr) sunucu ve telefon gerektirmez. Prova, kapaktaki düğmeyle ya da `→` tuşuyla başlar.
- **Yalnız telefon ekranları:** [join.html?try=av](https://hatapayi.utkukose.com/join.html?try=av&lang=tr) bütün etkinlikleri oda açmadan gösterir.
- **Simüle edilmiş telefonlarla prova:** `node tools/rehearsal.mjs https://hatapayi.utkukose.com <oda kodu> 40` komutu canlı odaya 40 simüle telefon ekler. Simüle edilen yanıtlar hiçbir zaman gerçek veri gibi sunulmamalıdır.
- **Kendi sunucusu:** Atölyenin başka bir adreste nasıl çalıştırılacağı [deploy/DEPLOY.md](deploy/DEPLOY.md) dosyasında anlatılmaktadır. Nginx bulunan bir sunucuda bütün kurulumu `deploy/install.sh` yapar.
- **Tek bilgisayarda:** `pip install -r server/requirements.txt` ve `python -m uvicorn server.app:app --port 8095` komutları sunucuyu başlatır. Uygulama `http://localhost:8095` adresinde açılır.

## Atıf

Kose, U. (2026). *Margin of Error (Hata Payı): A live, gamified workshop on statistics and data science in the age of generative AI* [Workshop materials and software]. GitHub. https://github.com/utkukose/margin-of-error-workshop

## Lisans

Kod MIT lisansıyla (`LICENSE`), atölye içeriği Creative Commons Atıf 4.0 Uluslararası lisansıyla (`LICENSE-CONTENT`) yayımlanmaktadır. Üçüncü taraf bileşenler, metinler ve lisansları `THIRD_PARTY_NOTICES.md` dosyasındadır. SDÜ YAZEM / AIARC logosu merkeze aittir ve bu lisansların kapsamında değildir.

## Kaynaklar

[1] Méndez, A., Ortiz Ceballos, K., & Zuluaga, J. I. (2024). Arecibo Wow! I: An astrophysical explanation for the Wow! signal. arXiv:2408.08513. https://doi.org/10.48550/arXiv.2408.08513

[2] Kubovy, M., & Psotka, J. (1976). The predominance of seven and the apparent spontaneity of numerical choices. *Journal of Experimental Psychology: Human Perception and Performance*, *2*(2), 291–294. https://uva.theopenscholar.com/michael-kubovy/publications/predominance-seven-and-apparent-spontaneity-numerical-choices

[3] Coronado-Blázquez, J. (2025). Deterministic or probabilistic? The psychology of LLMs as random number generators. arXiv:2502.19965. https://doi.org/10.48550/arXiv.2502.19965

[4] Markov, A. A. (2006). An example of statistical investigation of the text Eugene Onegin concerning the connection of samples in chains. *Science in Context*, *19*(4), 591–600. (Original lecture given in 1913) https://doi.org/10.1017/S0269889706001074

[5] Shannon, C. E. (1951). Prediction and entropy of printed English. *Bell System Technical Journal*, *30*(1), 50–64. https://doi.org/10.1002/j.1538-7305.1951.tb01366.x

[6] Su, W. J. (2025). Do large language models (really) need statistical foundations? arXiv:2505.19145. https://doi.org/10.48550/arXiv.2505.19145

[7] Kalai, A. T., Nachum, O., Vempala, S. S., & Zhang, E. (2025). Why language models hallucinate. arXiv:2509.04664. https://doi.org/10.48550/arXiv.2509.04664

[8] NASA Space Science Data Coordinated Archive. (n.d.). Planetary fact sheet: Metric. NASA Goddard Space Flight Center. https://nssdc.gsfc.nasa.gov/planetary/factsheet/

[9] Gneiting, T., & Raftery, A. E. (2007). Strictly proper scoring rules, prediction, and estimation. *Journal of the American Statistical Association*, *102*(477), 359–378. https://doi.org/10.1198/016214506000001437

[10] Simmons, J. P., Nelson, L. D., & Simonsohn, U. (2011). False-positive psychology: Undisclosed flexibility in data collection and analysis allows presenting anything as significant. *Psychological Science*, *22*(11), 1359–1366. https://doi.org/10.1177/0956797611417632

[11] Silberzahn, R., Uhlmann, E. L., Martin, D. P., Anselmi, P., Aust, F., Awtrey, E., Bahník, Š., Bai, F., Bannard, C., Bonnier, E., Carlsson, R., Cheung, F., Christensen, G., Clay, R., Craig, M. A., Dalla Rosa, A., Dam, L., Evans, M. H., Flores Cervantes, I., . . . Nosek, B. A. (2018). Many analysts, one data set: Making transparent how variations in analytic choices affect results. *Advances in Methods and Practices in Psychological Science*, *1*(3), 337–356. https://doi.org/10.1177/2515245917747646

[12] Allen, R., & Peterson, A. (2026). Intelligence without integrity: Why capable LLMs may undermine reliability. arXiv:2602.20440. https://doi.org/10.48550/arXiv.2602.20440

[13] Gross, E., & Vitells, O. (2010). Trial factors for the look elsewhere effect in high energy physics. *The European Physical Journal C*, *70*(1–2), 525–530. https://doi.org/10.1140/epjc/s10052-010-1470-8

[14] Wasserstein, R. L., & Lazar, N. A. (2016). The ASA statement on p-values: Context, process, and purpose. *The American Statistician*, *70*(2), 129–133. https://doi.org/10.1080/00031305.2016.1154108

[15] Shumailov, I., Shumaylov, Z., Zhao, Y., Papernot, N., Anderson, R., & Gal, Y. (2024). AI models collapse when trained on recursively generated data. *Nature*, *631*(8022), 755–759. (Author correction published in 2025: https://doi.org/10.1038/s41586-025-08905-3) https://doi.org/10.1038/s41586-024-07566-y

[16] Gerstgrasser, M., Schaeffer, R., Dey, A., Rafailov, R., Sleight, H., Hughes, J., Korbak, T., Agrawal, R., Pai, D., Gromov, A., Roberts, D. A., Yang, D., Donoho, D. L., & Koyejo, S. (2024). Is model collapse inevitable? Breaking the curse of recursion by accumulating real and synthetic data. arXiv:2404.01413. https://doi.org/10.48550/arXiv.2404.01413

[17] Angelopoulos, A. N., Bates, S., Fannjiang, C., Jordan, M. I., & Zrnic, T. (2023). Prediction-powered inference. *Science*, *382*(6671), 669–674. https://doi.org/10.1126/science.adi6000

[18] Willett, K. W., Lintott, C. J., Bamford, S. P., Masters, K. L., Simmons, B. D., Casteels, K. R. V., Edmondson, E. M., Fortson, L. F., Kaviraj, S., Keel, W. C., Melvin, T., Nichol, R. C., Raddick, M. J., Schawinski, K., Simpson, R. J., Skibba, R. A., Smith, A. M., & Thomas, D. (2013). Galaxy Zoo 2: Detailed morphological classifications for 304 122 galaxies from the Sloan Digital Sky Survey. *Monthly Notices of the Royal Astronomical Society*, *435*(4), 2835–2860. https://doi.org/10.1093/mnras/stt1458

[19] Ji, W., Yuan, W., Getzen, E., Cho, K., Jordan, M. I., Mei, S., Weston, J. E., Su, W. J., Xu, J., & Zhang, L. (2025). An overview of large language models for statisticians. arXiv:2502.17814. https://doi.org/10.48550/arXiv.2502.17814

[20] Petroff, E., Keane, E. F., Barr, E. D., Reynolds, J. E., Sarkissian, J., Edwards, P. G., Stevens, J., Brem, C., Jameson, A., Burke-Spolaor, S., Johnston, S., Bhat, N. D. R., Chandra, P., Kudale, S., & Bhandari, S. (2015). Identifying the source of perytons at the Parkes radio telescope. *Monthly Notices of the Royal Astronomical Society*, *451*(4), 3933–3940. https://doi.org/10.1093/mnras/stv1242

## İnsan-yapay zekâ işbirliği

Bu atölye, insan-yapay zekâ işbirliğiyle geliştirilmiştir. İnsan entelektüel birikimi ve uzmanlığı, atölyenin temel çıkış noktasıdır. Atölyenin yazarı, geliştirme sürecinin her aşamasını yönlendirmekte ve denetlemektedir. Nihai sürüm, yalnızca atölye yazarının incelemesi ve onayından sonra sunulmaktadır.

<div align="center">

**Prof. Dr. Utku Kose**

Profesör, Bilgisayar Mühendisliği Bölümü, Süleyman Demirel Üniversitesi, Isparta, Türkiye  
Kurucu Müdür, Yapay Zeka Uygulama ve Araştırma Merkezi (YAZEM / AIARC), Süleyman Demirel Üniversitesi  
Bilgisayar Bilimleri Anabilim Dalı Başkanı, Bilgisayar Mühendisliği Bölümü, Süleyman Demirel Üniversitesi  
Ek görevler: University of North Dakota (ABD), Universidad Panamericana (Meksiko, Meksika), Vel Tech University (Chennai, Hindistan)  
IEEE Senior Member, ACM Professional Member

[ORCID 0000-0002-9652-6415](https://orcid.org/0000-0002-9652-6415) | [utkukose.com](https://www.utkukose.com) | [github.com/utkukose](https://github.com/utkukose)

</div>

## Teşekkür

Bu atölye ve uygulaması, 23 Aralık 2026 tarihinde Süleyman Demirel Üniversitesi İstatistik Bölümünde gerçekleştirilen "Üretken Yapay Zeka Çağında İstatistik ve Veri Bilimi" semineri için hazırlanmıştır. Yazar, semineri düzenleyen bölüme ve yanıtlarıyla atölyeye canlı verisini kazandıran katılımcılara teşekkür eder.
