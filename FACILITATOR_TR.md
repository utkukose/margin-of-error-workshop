# Anlatım rehberi

*Hata Payı oturumunun ekran ekran akışı. 23 Aralık 2026 tarihli seminer için hazırlanmıştır, başka ders ve seminerlerde de kullanılabilir.*

**Bu rehber, alandaki güncel gelişmelere göre güncellenmektedir. İlk sürüm: Aralık 2026.**

Rehber öykünün sonunu da içerir. Katılımcılarla oturumdan önce paylaşılmamalıdır.

## Oturumdan önce

1. Sunum bilgisayarında [hatapayi.utkukose.com/present.html](https://hatapayi.utkukose.com/present.html) açılır, "Canlı oturum başlat" düğmesine basılır ve `F` ile tam ekrana geçilir.
2. İki telefonla odaya katılım denenir. Telefonlardan biri mobil veri, biri salonun kablosuz ağını kullanmalıdır.
3. Deneme bittikten sonra `X` tuşu odayı sıfırlar. Yeni bir oturum açmak da mümkündür.
4. İnternet bağlantısı kesilirse oturum "Örnek veriyle prova" düğmesiyle sürdürülebilir. Ekranlar aynıdır, veriler simülasyondur ve ekranda böyle işaretlenir.

## Temel tuşlar

| Tuş | İşlevi |
|---|---|
| `→`, `Space`, `PageDown` | İlerletir, etkinliği başlatır, açık etkinliği erken bitirir |
| `←`, `PageUp` | Bir adım geri döner |
| `Shift` + `→` | Sonraki sahneye atlar |
| `D` | Derin katmanı açar ve kapatır |
| `+` | Süreye 15 saniye ekler |
| `Q` | Geç gelenler için karekodu gösterir |
| `G` | Etkinliği örnek veriyle doldurur |
| `A` | Uygunsuz bir ad yazılırsa bütün adları takma adlara çevirir |
| `K`, `H` | Kaynaklar ve bütün kısayollar |
| `E` | Oturumu sonlandırır |

Fare hareket ettirildiğinde ekranın kenarlarında geri ve ileri düğmeleri görünür.

## Akış

### Açılış, 14 dakika

**Kapak, 2 dk.** Katılımcılar yerleşirken ekranda kalır.

**Katılım, 4 dk.** Karekod okutulur. Herkesin katılması beklenmez, sonradan gelenler oturumun her anında katılabilir.

**Bir sinyal, 3 dk.** İlk `→` Yankı'yı konuşturur, ikincisi salonun rolünü, üçüncüsü gerçek "Wow!" sinyalini gösterir. Ana fikir: Elde tek bir gözlem ve tek bir kesin yanıt vardır. İkisinden de hata payı çıkmaz.

**İlk tahmin, 2 dk.** `→` ile 35 saniyelik süre başlar. Sonuç ekranında noktalar salonun dağılımını, kırmızı çizgi ortalamanın güven aralığını gösterir. Aynı sorunun sonda yeniden sorulacağı hatırlatılır.

**Rastgele sayı, 3 dk.** Süre 20 saniyedir. Salon büyük olasılıkla 7 sayısına yığılır. Son adımda aynı eğilimin LLM'lerde de görüldüğü anlatılır. Ana fikir: Üretilen yanıt, örneklem değildir.

### Mesajı okumak, 16 dakika

**Sıradaki harf, 4 dk.** Markov, Shannon ve bugünün dil modelleri aynı koşullu olasılığı tahmin eder. Fark, bağlamın uzunluğu ve parametre sayısıdır. Derin katmanda zincir kuralı ve Markov'un kendi sayımı bulunur.

**Shannon'un oyunu, 3 dk.** On bir harf vardır, her harf için 9 saniye verilir. Herkes yanıtladıysa `→` süreyi erken bitirir. Harfler arasında salonun tahminleri görünür ve sonraki harf kendiliğinden açılır.

**Salon ile model, 3 dk.** Salonun ve harf sayan modelin harf başına şaşkınlığı bit olarak karşılaştırılır. Yankı mesajı uzay gemisine yorar. Derin katmanda çapraz entropi ve perplexity vardır.

**Sayarak yazmak, 4 dk.** Her `→` bağlamı bir harf uzatır ve metin Türkçeye benzemeye başlar. `1` ile `9` arasındaki tuşlar yeni metin üretir. Son adım, hiç görülmemiş metindeki hatayı gösterir: Bağlam uzadıkça hata önce düşer, sonra artar.

**Dört soru, 2 dk.** Oturumun kalanı bu dört sorunun çevresinde kurulmuştur.

### Ne kadar emin?, 15 dakika

**Bilmiyorum deneyi, 5 dk.** Altı soru 100 saniyede yanıtlanır. Kuzey ekibi ilk üç soruyu cezasız, son üçünü cezalı yanıtlar. Güney ekibinde sıra terstir. Sonuç ekranı cezanın etkisini güven aralığıyla verir, sonraki adım doğru yanıtları gösterir. Aralık sıfırı içeriyorsa ekrandaki cümle kendiliğinden değişir.

**LLM neden uydurur?, 5 dk.** Yanlışın cezası `1` ile `4` arasındaki tuşlarla değiştirilebilir. Eşik, ceza c iken c / (1 + c) olur. Ana fikir: Yalnızca doğruların sayıldığı sınavda uydurmak hiçbir zaman zarar vermez.

**Emin olmanın ölçüsü, 4 dk.** Kalibrasyon tek yanıtla ölçülemez. Brier puanında en iyi strateji, inanılan olasılığı söylemektir. Derin katmanda ayrıştırma bulunur.

**Sıralama, 1 dk.** Kısa bir nefes payıdır.

### Kaç kez denedi?, 15 dakika

**Sinyal avı, 3 dk.** Süre 90 saniyedir. Kayıtların yalnızca gürültü içerdiği bu ekranda söylenmemelidir. Ekrandaki noktalar, arama sürdükçe 0,05'in altına kayar.

**Avın sonucu, 5 dk.** İlk ekranda duyurulan sinyaller okunur ve kısa bir süre beklenir. `→` ile "Hepsi gürültüydü" yazısı gelir. Ardından planlanan tek analiz ile bulunan en küçük p değerleri yan yana görünür. Son adım, 120 analizin tamamı denendiğinde kayıtların kaçında "anlamlı" sonuç çıktığını gösterir. Bu oran beklenen değerde %70 dolayındadır.

**Çatallanan yollar, 4 dk.** Aynı sorun araştırmacılarda, 29 ekipte ve LLM'lerde görülür. Üçüncü grafik şemadır, sayısal değer taşımaz.

**Analizi YZ'ye vermeden önce, 3 dk.** Dört önlem vardır: Plan, deneme sayısı, eşik düzeltmesi, bütün yollar.

### Veriyi kim üretti?, 10 dakika

**Uzaylı portresi, 3 dk.** Üç nesil arka arkaya 24'er saniye sürer ve kendiliğinden ilerler.

**Kaybolan çeşitlilik, 4 dk.** Standart sapmanın nesilden nesile nasıl düştüğü gösterilir. Son adımda kesikli çizgi, gerçek veri havuzda kalsaydı ne olacağını simülasyonla verir.

**Bir milyon üretilmiş yanıt, 3 dk.** Örneklem büyüdükçe aralık daralır ama yanlış yerde durur.

### Yanlılık nerede?, 15 dakika

**Gökada sayımı, 3 dk.** Süre 60 saniyedir. Yandan görünen sarmalların da sarmal olduğu, başlamadan önce vurgulanmalıdır.

**Üç aralık, 5 dk.** Her `→` bir aralık ekler. Dördüncü adımda gerçek oran görünür. Son adım, Yankı'nın neyi kaçırdığını gösterir: Eğitim verisinde yalnızca önden görünen gökadalar vardır.

**Az etiket, çok tahmin, 3 dk.** Aynı fikir Science dergisinde gerçek gökada verileriyle sınanmıştır.

**İstatistikçinin masası, 4 dk.** YZ'nin hızlandırdığı işler ile istatistikçinin üstlendiği işler yan yana verilir.

### Sinyalin kaynağı, 14 dakika

**Bir ipucu, 3 dk.** Yirmi beş eski sinyalin hepsi mesai saatlerindedir. Kaynak burada açıklanmamalıdır.

**Son tahmin, 2 dk.** Süre 30 saniyedir. Değişim, iki soruyu da yanıtlayan kişiler içinde hesaplanır.

**Sinyalin kaynağı, 4 dk.** `→` ile görüntü mutfağa yaklaşır ve mikrodalga fırın görünür. Sonraki adım gerçek olayı, son adım Brier puanlarını verir.

**Kontrol listesi, 2 dk.** Bir YZ sonucuna sorulacak altı soru vardır.

**Sonuçlar, 2 dk.** Telefonlarda kişisel karne açılır. Karne yazdırılabilir ya da PDF olarak kaydedilebilir.

**Teşekkürler, 1 dk.** Karekod depoya götürür. Sorulardan sonra `E` tuşu oturumu sonlandırır.

## Süre kısalırsa

Bir ekran `Shift` + `→` ile atlanabilir. En az kayıpla atlanabilecek ekranlar, "Bir milyon üretilmiş yanıt", "Az etiket, çok tahmin" ve "Çatallanan yollar" ekranlarıdır (10 dakika). Portre oyunu ile sonucu da atlanırsa 7 dakika daha kazanılır. Atlanan bir etkinliğin sonuç ekranı açılırsa yerini örnek veri alır.

## Beklenmedik durumlar

| Durum | Yapılacak |
|---|---|
| Sunum sayfası kapandı ya da yenilendi | Aynı bilgisayarda sayfa yeniden açılır ve "Açık oturuma dön" düğmesine basılır. Yanıtlar ve puanlar korunur |
| Bir telefonun bağlantısı koptu | Telefon kendiliğinden yeniden bağlanır, yanıtları korunur |
| Bir telefon karekodu okuyamadı | `Q` ile açılan adres yazılır ve oda kodu girilir |
| Canlı sunucuya ulaşılamadı | "Örnek veriyle prova" ile devam edilir |

## Sorulabilecek sorular

**Yankı gerçek bir LLM midir?** Hayır, kurgu bir karakterdir. Gökadaları etiketleyen program ise gerçektir: Yalnızca önden görünen gökadalarla eğitilmiş küçük bir sınıflandırıcıdır ve tarayıcıda çalışır.

**Yüz yirmi analiz bağımsız mıdır?** Hayır, aynı veriyi paylaşırlar. Bu yüzden en az bir yanlış alarm olasılığı %99,8 değil, simülasyonla %70 dolayındadır. Avın sonucu ekranındaki derin katman bunu açıklar.

**Ekiplere atama rastgele midir?** Tam rastgele değildir, minimizasyona benzer: Atamada düzeylerin iki ekipte dengeli olması gözetilir, eşitlik durumunda kura çekilir.

**Çapraz düzende taşıma etkisi var mıdır?** Kural her sorunun üstünde yeniden yazıldığı için küçük olması beklenir, ancak bu oturumda sınanmamıştır. Ekip ortalamalarının ortalaması yalnızca dönem etkisini giderir.

**Tahmin destekli çıkarım ne zaman işe yaramaz?** Etiketlenen kayıtlar rastgele seçilmediyse yöntem geçerliliğini yitirir. YZ tahminleri etiketlerle ilişkili değilse aralık, yalnız etiketlerden kurulan aralıktan daha geniş olabilir.

**Portre oyunu model çöküşüyle aynı şey midir?** Bir benzetimdir. Oyunda çeşitlilik ortalama alındığı için azalır. LLM eğitiminde çöküş, sonlu örneklemden ve yaklaşım hatasından doğar.

**Neden 25 sinyal?** Parkes teleskobunda o güne kadar yayımlanan peryton sayısı da 25'tir. Yayına göre hepsi mesai saatlerinde, çoğu hafta içinde gelmiştir.

---

Prof. Dr. Utku Kose | [utkukose@sdu.edu.tr](mailto:utkukose@sdu.edu.tr) | [ORCID 0000-0002-9652-6415](https://orcid.org/0000-0002-9652-6415) | İçerik CC BY 4.0
