<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/img/aiarc-logo-dark.png">
  <img src="docs/assets/img/aiarc-logo.png" alt="SDÜ AIARC / YAZEM" height="72">
</picture>

# Hata Payı (Margin of Error)

**"Üretken Yapay Zeka Çağında İstatistik ve Veri Bilimi" semineri**

**Etkinlik yeri: Süleyman Demirel Üniversitesi, İstatistik Bölümü, Isparta, Türkiye**

*Katılımcıların telefonlarıyla katıldığı canlı ve oyunlaştırılmış bir seminer: Bir yapay zeka aracı, gizemli bir sinyalin kaynağını %99,9 emin olduğunu söyleyerek açıklar. Katılımcılar da bu yanıttaki hata payını kendi verileriyle araştırır.*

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

**[Uygulamayı aç](https://hatapayi.utkukose.com/)** | [Örnek verilerle prova](https://hatapayi.utkukose.com/present.html?demo=42&lang=tr) | [Telefon ekranlarını dene](https://hatapayi.utkukose.com/join.html?try=av&lang=tr) | [Anlatım rehberi](FACILITATOR_TR.md) | [English README](README.md)

![Hata Payı](screenshots/tr/cover.jpg)

</div>

## Seminer hakkında

Hata Payı, lisans ve lisansüstü öğrencileri için hazırlanmış, yaklaşık iki saat süren yüz yüze bir seminerdir. Seminerde üretken yapay zekanın (ÜYZ) istatistik ve veri bilimi çalışmalarında neleri değiştirdiği ve hangi işlerin istatistikçinin sorumluluğunda kaldığı ele alınmaktadır. İlk oturum, 23 Aralık 2026 tarihinde Süleyman Demirel Üniversitesi İstatistik Bölümünde gerçekleştirilmektedir.

Konu anlatımı ile oyunlar aynı uygulama üzerinden yürütülmektedir. Katılımcılar karekodu telefonlarıyla okutarak oturuma katılır, düzeylerini ve bir gezegen seçer. Ardından Kuzey ya da Güney ekibine yerleştirilirler. Telefonlardan gelen yanıtlar sunum ekranında bir veri setine dönüşür ve istatistik yöntemleri bu veri seti üzerinden anlatılır.

**Hikâye.** Ufuk Gözlemevi'nde Yankı adlı bir yapay zeka (YZ) aracı kullanılmaktadır. Yankı, üretken yapay zeka tabanlı bir araçtır ve kendisine yöneltilen soruları birkaç saniye içinde yanıtlar. Gözlemevindeki radyo teleskop, saat 13.14'te beklenmedik bir sinyal kaydeder. Yankı, sinyalin kaynağını hemen açıklar: "Dünya dışı bir uygarlık. Bundan %99,9 eminim." Katılımcılar da gözlemevinin istatistik ekibi olarak bu yanıta ne kadar güvenilebileceğini araştırır. Gözlemevi, Yankı ve kayıtlar kurgusaldır.

**Mesajın çözülmesi.** Sinyalin içinde bir mesaj bulunmaktadır ve katılımcılar bu mesajı harf harf tahmin eder. Etkinlik, Shannon'un tahmin deneyine dayanmaktadır [5]. Aynı harfleri küçük bir model de tahmin eder. Bu model, Markov'un 1913 yılında yaptığı gibi yalnızca harfler sayılarak eğitilmiştir [4]. Bu sayede harf saymaktan günümüzdeki dil modellerine nasıl geçildiği adım adım gösterilmektedir.

**Yanıtın güvenilirliği.** Katılımcılar, astronomiyle ilgili altı soruyu iki farklı puanlama kuralıyla yanıtlar. Yanlış yanıtın cezası olduğunda "Bilmiyorum" diyenlerin oranı değişebilmektedir. Dil modellerinin bilgi uydurmasının nedenlerinden biri de testlerde kullanılan puanlama kurallarıdır [7]. Ardından kalibrasyon ve Brier puanı [9] anlatılır ve "%99,9 eminim" gibi bir sözün nasıl sınanabileceği gösterilir.

**Deneme sayısı.** Önce p değerinin nasıl yorumlandığı örnek bir kayıt üzerinde açıklanır. Ardından her telefona farklı bir gözlem kaydı gönderilir. Katılımcılar bu kayıt üzerinde 120 farklı analiz deneyebilir ve kayıtta sinyal olup olmadığına karar verir. Elde edilen sonuçlar üzerinden analiz esnekliği [10, 11], yüzlerce analizi kısa sürede deneyebilen YZ etmenleri [12] ve alınabilecek önlemler [13, 14] tartışılır.

**Verinin kaynağı.** Uzaylı portreleri, üç nesil boyunca bir önceki neslin portrelerine bakılarak yeniden hazırlanır ve portrelerdeki çeşitlilik her nesilde biraz daha azalır. Model çöküşü de buna benzer bir süreçtir [15]. Eğitimde gerçek veriler kullanılmaya devam edildiğinde bu çöküş önlenebilmektedir [16]. İkinci bir örnekte ise bir milyon sentetik yanıttan elde edilen dar güven aralığının gerçek değeri neden içermediği anlatılmaktadır.

**Yanlılık.** Yankı, 2.000 galaksiyi bir saniyede etiketler. Katılımcılar bu galaksilerin bir bölümünü yeniden etiketler. Ardından üç güven aralığı karşılaştırılır: Birincisi yalnızca katılımcıların etiketlerine, ikincisi yalnızca Yankı'nın etiketlerine, üçüncüsü ise tahmin destekli çıkarım (prediction-powered inference) yöntemiyle ikisine birden dayanmaktadır [17].

**Sinyalin kaynağı.** Katılımcılar, daha önce kaydedilen sinyallerin geliş saatlerini inceler ve olasılığı yeniden tahmin eder. Son bölümde sinyalin kaynağı açıklanır. Hikâyenin sonu gerçek bir olaya dayanmaktadır.

<details>
<summary>Hikâyenin sonu (sürprizi bozar)</summary>

Sinyaller mutfaktan gelmektedir: Yemeğini ısıtan biri, mikrodalga fırının kapağını süre dolmadan açmıştır. Aynı olay Avustralya'daki Parkes radyo teleskobunda da yaşanmış ve "peryton" adı verilen bu sinyallerin kaynağı yıllarca bulunamamıştır [20]. Kaynağı bulanlar, sinyallerin hangi saatlerde geldiğini inceleyen ve başka bir açıklamayı deneyle sınayan araştırmacılardır.

</details>

## Başka derslerde kullanım

Uygulama ve içeriği, kaynak gösterilerek her düzeyde, her derste ve her seminerde kullanılabilir. Hata ve önerilerinizi deponun issues bölümünden iletebilirsiniz.

## Ekranlardan örnekler

Aşağıdaki ekranlar, 42 sanal katılımcıyla yapılan bir provadan alınmıştır. Örnek veriler ekranda her zaman "simülasyon" olarak belirtilmektedir.

| | |
|---|---|
| ![Yapay zeka aracı Yankı](screenshots/tr/ai-tool.jpg) **Yapay zeka aracı Yankı.** Etkinliğin başında ÜYZ tabanlı bir yapay zeka aracı olan Yankı tanıtılır. | ![Gizemli sinyal](screenshots/tr/signal.jpg) **Gizemli sinyal.** Yankı kesin bir yanıt verir. Elde ise tek bir gözlem vardır. |
| ![Rastgele sayılar](screenshots/tr/random-numbers.jpg) **Rastgele sayılar.** İnsanların ve dil modellerinin en sık söylediği sayı aynıdır. | ![Katılımcılar ve model](screenshots/tr/room-and-model.jpg) **Katılımcılar ve model.** Katılımcıların ve Markov modelinin tahminleri harf harf karşılaştırılır. |
| ![Metin üretimi](screenshots/tr/writing-by-counting.jpg) **Metin üretimi.** Yalnızca harfler sayılarak eğitilen modelin ürettiği metinler ve modelin görmediği bir metindeki hatası gösterilir. | !["Bilmiyorum" deneyi](screenshots/tr/dont-know-experiment.jpg) **"Bilmiyorum" deneyi.** Yanlış yanıta verilen cezanın etkisi, çapraz düzenle tahmin edilir. |
| ![LLM'ler neden bilgi uydurur?](screenshots/tr/why-llms-make-things-up.jpg) **LLM'ler neden bilgi uydurur?** Puanlama kuralı değiştikçe yanıt vermek için gereken güven eşiği de değişir. | ![Tahminin güvenilirliği](screenshots/tr/measuring-sureness.jpg) **Tahminin güvenilirliği.** Söylenen olasılıkların ne kadar güvenilir olduğu, kalibrasyon ve Brier puanı ile değerlendirilir. |
| ![p değeri](screenshots/tr/p-value.jpg) **p değeri.** Sinyal avından önce örnek bir kaydın analizi sunum ekranında açıklanır. | ![Sinyal avı](screenshots/tr/signal-hunt.jpg) **Sinyal avı.** Denemeler sürdükçe her telefonda bulunan en küçük p değeri sola doğru kayar. |
| ![Analiz tercihleri](screenshots/tr/forking-paths.jpg) **Analiz tercihleri.** Bir araştırmacı, 29 ekip ve 14 dil modeli aynı sorunla karşılaşır. | ![Azalan çeşitlilik](screenshots/tr/lost-variety.jpg) **Azalan çeşitlilik.** Üç nesil boyunca hazırlanan portrelerde standart sapma küçülür. |
| ![Üç güven aralığı](screenshots/tr/three-intervals.jpg) **Üç güven aralığı.** Az sayıda güvenilir etiket ile çok sayıda yanlı tahmin bir arada kullanılır. | ![Galaksi sayımı](screenshots/tr/galaxies.jpg) **Galaksi sayımı.** Her telefonda sekiz galaksi, katalogda ise 2.000 galaksi bulunur. |
| ![İstatistikçinin rolü](screenshots/tr/statisticians-desk.jpg) **İstatistikçinin rolü.** YZ araçlarının ve istatistikçinin üstlendiği işler aşama aşama verilir. | ![Ayrıntılı bilgi](screenshots/tr/deep-layer.jpg) **Ayrıntılı bilgi.** D tuşuyla formül, varsayımlar ve katılımcıların verileriyle yapılan hesaplama açılır. |
| ![Sonuçlar](screenshots/tr/results.jpg) **Sonuçlar.** Sıralama, ekip ortalamaları ve rozetler gösterilir. | ![Oturumun sonu](screenshots/tr/session-end.jpg) **Oturumun sonu.** Oturum bitirilir ve toplanan veriler JSON dosyası olarak indirilir. |

| | | |
|---|---|---|
| ![Harf tahmini](screenshots/tr/phone-harf.jpg) | ![Soru](screenshots/tr/phone-bilmem.jpg) | ![Sinyal avı](screenshots/tr/phone-av.jpg) |
| Sıradaki harfin tahmin edilmesi | Bir soru ve puanlama kuralı | Gözlem kaydında sinyal aranması |
| ![Portre](screenshots/tr/phone-portre.jpg) | ![Galaksi](screenshots/tr/phone-gokada.jpg) | ![Karne](screenshots/tr/phone-kart.jpg) |
| Yeni bir portre hazırlanması | Bir galaksinin etiketlenmesi | Oturum sonunda verilen karne |

## Hedef kitle

Seminer; istatistik, veri bilimi ve yakın alanlarda öğrenim gören lisans ve lisansüstü öğrencileri için hazırlanmıştır. Ana anlatımı takip edebilmek için istatistiğe giriş dersi düzeyinde bilgi yeterlidir. Lisansüstü düzey için hemen her ekranda ayrıntılı bilgi bölümü bulunmaktadır. Programlama bilgisi gerekmez. Oturuma katılmak için kamerası ve internet tarayıcısı olan bir telefon yeterlidir.

## Öğrenme çıktıları

Seminerin sonunda katılımcıların, dil modellerinin veriden tahmin edilen birer koşullu olasılık modeli olduğunu açıklaması beklenmektedir. Katılımcılar, YZ yanıtlarında belirsizliğin neden belirtilmesi gerektiğini ve belirtilen güven düzeyinin nasıl sınanacağını ifade edebilmelidir. Analiz esnekliğini hem kendi kararlarında hem de YZ etmenlerinin çalışmalarında fark edebilmelidir. Son olarak örnekleme hatası ile yanlılığı birbirinden ayırabilmeli ve az sayıda güvenilir etiketin çok sayıda yanlı tahmini nasıl düzelttiğini açıklayabilmelidir.

## Oturumun akışı

| Bölüm | Etkinlik | İstatistik konuları | Dakika |
|---|---|---|---|
| Açılış | Katılım, Yankı'nın tanıtılması, sinyalle ilgili ilk tahmin, rastgele sayı seçimi | Dağılım, güven aralığı, ki-kare uyum iyiliği testi | 16 |
| Mesajın çözülmesi | Harf tahmini | Koşullu olasılık, Markov zinciri, entropi, en çok olabilirlik, aşırı öğrenme | 16 |
| Yanıtın güvenilirliği | İki puanlama kuralıyla altı soru | Çapraz düzen, beklenen puan, kalibrasyon, Brier puanı | 15 |
| Deneme sayısı | Sinyal avı | p değeri, çoklu test, analiz esnekliği, ön kayıt, Bonferroni düzeltmesi | 18 |
| Verinin kaynağı | Üç nesil boyunca hazırlanan uzaylı portreleri | Sentetik veri, varyans kaybı, model çöküşü, yanlılık ve örneklem büyüklüğü | 10 |
| Yanlılık | Galaksi etiketleme | Sınıflandırıcı yanlılığı, rastgele örnekleme, tahmin destekli çıkarım | 15 |
| Sinyalin kaynağı | İpucu, son tahmin ve sinyalin kaynağının açıklanması | Olabilirlik oranı, kanıtlarla güncelleme, başka açıklamaların sınanması | 14 |

Oturum yaklaşık 105 dakika sürmekte ve sorular için zaman kalmaktadır. Bir etkinlik atlandığında anlatım kesintiye uğramaz: Sonuç ekranında örnek veriler kullanılır ve bu durum ekranda belirtilir. Bütün ekranlar [anlatım rehberinde](FACILITATOR_TR.md) tek tek açıklanmaktadır.

## Puanlar ve rozetler

| Etkinlik | Puan | Rozet |
|---|---|---|
| Olasılık tahminleri | Brier puanına göre ilk tahmin için en çok 10, son tahmin için en çok 20 puan verilir | Açık fikirli: Kanıtları gördükten sonra tahminini düşürenlere verilir. İsabetli tahmin: Son tahmini %10 ya da daha düşük olanlara verilir |
| Rastgele sayı | En az seçilen sayıyı işaretleyenlere 5 puan verilir | |
| Harf tahmini | Her doğru tahmin için 3 puan verilir | Şifre çözücü: En az 6 harfi doğru tahmin edenlere verilir |
| "Bilmiyorum" deneyi | Doğru yanıt için 10 puan verilir, cezalı sorularda yanlış yanıt için 10 puan düşülür | Temkinli: Cezalı sorularda yanlış yapmayıp "Bilmiyorum" diyenlere verilir |
| Sinyal avı | Doğru karar için 20 puan verilir | Soğukkanlı: Gürültüyü sinyal sanmayanlara verilir |
| Uzaylı portresi | Her nesilde en çok 10 puan verilir | |
| Galaksi etiketleme | Her doğru etiket için 3 puan verilir | Keskin göz: Bütün galaksileri doğru etiketleyenlere verilir |

Bir sorunun yanıtını önceden belli edebilecek puanlar, yanıt ekranda açıklanana kadar telefonlarda gösterilmez.

## İstatistik hesaplamaları

- İstatistik fonksiyonları JavaScript ile yazılmıştır. Testler, kantiller ve güven aralıkları SciPy sonuçlarıyla karşılaştırılmış, farkların 10⁻¹² düzeyinde kaldığı görülmüştür.
- `node tools/simulate.mjs` komutuyla etkinliklerdeki simülasyonlar yeniden yapılabilir. Yalnızca gürültü içeren 4.000 kayıtta, önceden planlanan tek analiz için yanlış alarm oranı %5,0 çıkmaktadır. 120 analizin hepsi denendiğinde ise kayıtların %69'unda en az bir "anlamlı" sonuç bulunmaktadır.
- Galaksi sayımında, simüle edilen 4.000 oturumun hiçbirinde yalnızca YZ etiketlerine dayanan güven aralığı gerçek oranı kapsamamıştır. Tahmin destekli çıkarımla elde edilen aralıkların kapsama oranı ise %94 ile %97 arasındadır.
- "Bilmiyorum" deneyinde iki dönemli çapraz düzen kullanılmaktadır. Etki, iki ekibin ortalamaları birlikte değerlendirilerek hesaplanır. Bu sayede soru sırasının etkisi sonuca yansımaz.
- Katılımcı sayısı az olduğunda ki-kare testi yerine 9.999 tekrarlı Monte Carlo simülasyonu kullanılır. Bir etki gösterilemediğinde ekrandaki açıklamalar da buna göre değişir.
- Harf modeli, katılımcıların önünde tarayıcıda eğitilir. Türkçe model için Ömer Seyfettin'in 18 öyküsünden, İngilizce model için H. G. Wells'in *The War of the Worlds* adlı romanından yararlanılmıştır.

## Oturum verileri

Etkinliğin sonunda "Oturumu bitir" düğmesine basıldığında oda kapatılır ve toplanan veriler JSON dosyası olarak indirilebilir. Oturum devam ederken de `J` tuşuyla ya da ekranın üst kısmındaki "JSON" düğmesiyle veriler indirilebilmektedir. Dosyada bütün etkinliklere verilen yanıtlar, ekranlarda gösterilen istatistikler ve puanlar yer almaktadır.

Dosyada ad ya da takma ad bulunmaz. Aynı katılımcının farklı etkinliklerdeki yanıtları, rastgele oluşturulan bir kodla (`k`) birbirine bağlanır. Düzey bilgisi yalnızca en az beş katılımcının seçtiği düzeyler için verilir. Örnek verilerle doldurulan etkinlikler dosyaya alınmaz. İndirme işleminin unutulması ihtimaline karşı dosyanın bir kopyası sunum bilgisayarındaki tarayıcıda saklanır ve başlangıç ekranından yeniden indirilebilir.

## Teknik yapı ve gizlilik

- `docs/` klasöründe web uygulaması bulunmaktadır. Uygulama yalnızca HTML, CSS ve JavaScript ile yazılmıştır ve derleme gerektirmez. Bu nedenle GitHub Pages üzerinden de yayımlanabilir.
- `server/` klasöründe canlı sunucu bulunmaktadır. Küçük bir FastAPI uygulaması olan sunucu, sayfaları yayımlar ve telefonlar ile sunum ekranı arasındaki bağlantıyı kurar. Oturumlar [hatapayi.utkukose.com](https://hatapayi.utkukose.com) adresinde yapılmaktadır.
- Analizler sunum ekranında yapılır, sunucu yalnızca yanıtları iletir.
- Katılım için e-posta adresi ya da parola istenmez. İsteyen katılımcılar ad yerine takma ad kullanabilir. Bu alan boş bırakıldığında *Meraklı Kuasar 42* gibi rastgele bir takma ad verilir. `A` tuşuyla katılımcıların yazdığı adların tamamı gizlenebilir.
- Yanıtlar sunucuda yalnızca bellekte tutulur ve oda, açıldıktan on saat sonra silinir.
- Etkinlik sırasında hiçbir YZ hizmetine bağlanılmaz ve oturum verileri başka bir yere gönderilmez. Yankı kurgusal bir karakterdir. Galaksileri etiketleyen program ise tarayıcıda çalışan küçük bir sınıflandırıcıdır.
- Sunucuya ulaşılamadığında oturum örnek verilerle yürütülebilir.

## Kullanım

- **Canlı oturum:** Sunum bilgisayarında [present.html](https://hatapayi.utkukose.com/present.html) sayfasını açınız ve "Canlı oturumu başlat" düğmesine basınız. İkinci ekranda karekod ve oda kodu yer almaktadır. `→`, `Space` ya da `PageDown` tuşuyla ilerleyebilir ve etkinlikleri başlatabilirsiniz. Bu nedenle sunum kumandası da kullanılabilir. `←` tuşu bir adım geri götürür. Fareyle çalışırken ekranın kenarlarındaki düğmelerden yararlanabilirsiniz.
- **Tuşlar:** `D` ayrıntılı bilgiyi, `K` kaynakları, `Q` karekodu, `H` ise bütün kısayolları açar. `+` süreyi 15 saniye uzatır, `G` etkinliği örnek verilerle doldurur, `L` dili değiştirir, `F` tam ekranı açar, `J` verileri indirir ve `E` oturumu bitirir.
- **Dil:** Sunumun her aşamasında, üst kısımdaki dil düğmesiyle ya da `L` tuşuyla diğer dile geçilebilir. Dil değiştiğinde aynı ekranda kalınır, açık etkinlik ve toplanan yanıtlar korunur. Telefonların dili bundan etkilenmez, her katılımcı kendi dilini sağ üst köşedeki düğmeyle seçebilir.
- **Prova:** [present.html?demo=42](https://hatapayi.utkukose.com/present.html?demo=42&lang=tr) sayfasında sunucuya ve telefona gerek kalmadan prova yapılabilir. Prova, kapaktaki düğmeyle ya da `→` tuşuyla başlar.
- **Telefon ekranları:** [join.html?try=av](https://hatapayi.utkukose.com/join.html?try=av&lang=tr) sayfasında bütün etkinlikler oda açılmadan denenebilir.
- **Sanal telefonlarla prova:** `node tools/rehearsal.mjs https://hatapayi.utkukose.com <oda kodu> 40` komutu, açık bir odaya 40 sanal telefon ekler. Sanal katılımcıların yanıtları hiçbir zaman gerçek veri gibi sunulmamalıdır.
- **Başka bir sunucuda kurulum:** Uygulamanın başka bir adreste nasıl çalıştırılacağı [deploy/DEPLOY.md](deploy/DEPLOY.md) dosyasında anlatılmaktadır. Nginx kullanılan sunucularda kurulumun tamamı `deploy/install.sh` ile yapılabilir.
- **Tek bilgisayarda kullanım:** `pip install -r server/requirements.txt` komutuyla gerekli paketleri yükleyiniz, ardından `python -m uvicorn server.app:app --port 8095` komutuyla sunucuyu başlatınız. Uygulama `http://localhost:8095` adresinde açılır.

## Atıf

Kose, U. (2026). *Margin of Error (Hata Payı): A live, gamified workshop on statistics and data science in the age of generative AI* [Workshop materials and software]. GitHub. https://github.com/utkukose/margin-of-error-workshop

## Lisans

Kodlar MIT lisansıyla (`LICENSE`), atölye içeriği ise Creative Commons Atıf 4.0 Uluslararası lisansıyla (`LICENSE-CONTENT`) yayımlanmaktadır. Üçüncü taraf bileşenler, metinler ve bunların lisansları `THIRD_PARTY_NOTICES.md` dosyasında listelenmiştir. SDÜ YAZEM / AIARC logosu merkeze aittir ve bu lisansların kapsamı dışındadır.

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

## İnsan-yapay zeka işbirliği

Bu atölye, insan-yapay zeka işbirliğiyle geliştirilmiştir. Atölyenin temel çıkış noktası insan entelektüel birikimi ve uzmanlığıdır. Atölyenin yazarı, geliştirme sürecinin her aşamasını yönlendirmekte ve denetlemektedir. Nihai sürüm, yalnızca yazarın incelemesi ve onayından sonra sunulmaktadır.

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

Bu atölye ve uygulama, 23 Aralık 2026 tarihinde Süleyman Demirel Üniversitesi İstatistik Bölümünde gerçekleştirilen "Üretken Yapay Zeka Çağında İstatistik ve Veri Bilimi" semineri için hazırlanmıştır. Yazar, seminere ev sahipliği yapan bölüme ve yanıtlarıyla etkinliğe katkı sağlayan katılımcılara teşekkür etmektedir.
