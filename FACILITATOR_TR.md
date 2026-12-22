# Anlatım rehberi

*Hata Payı seminerinin ekran ekran anlatımı. Rehber, 23 Aralık 2026 tarihli seminer için hazırlanmıştır ve başka ders ya da seminerlerde de kullanılabilir.*

**Bu rehber, alandaki güncel gelişmelere göre güncellenmektedir. İlk sürüm: Aralık 2026.**

Rehberde hikâyenin sonu da anlatılmaktadır. Bu nedenle rehberin oturumdan önce katılımcılarla paylaşılmaması önerilir.

## Oturumdan önce

1. Sunum bilgisayarında [hatapayi.utkukose.com/present.html](https://hatapayi.utkukose.com/present.html) adresini açınız ve "Canlı oturumu başlat" düğmesine basınız. `F` tuşuyla tam ekrana geçebilirsiniz.
2. İki telefonla odaya katılarak bağlantıyı deneyiniz. Telefonlardan birinde mobil veri, diğerinde seminer yapılacak yerdeki kablosuz ağ kullanılmalıdır.
3. Deneme bittikten sonra `X` tuşuyla yanıtları silebilir ya da oturumu bitirip yeni bir oturum başlatabilirsiniz.
4. İnternet bağlantısı kesilirse "Örnek verilerle prova" düğmesiyle devam edebilirsiniz. Bu durumda aynı ekranlar örnek verilerle gösterilir ve verilerin simülasyon olduğu ekranda belirtilir.

## Temel tuşlar

| Tuş | İşlevi |
|---|---|
| `→`, `Space`, `PageDown` | İlerler, etkinliği başlatır, açık olan etkinliği erken bitirir |
| `←`, `PageUp` | Bir adım geri gider |
| `Shift` + `→` | Sonraki ekrana geçer |
| `D` | Ayrıntılı bilgi bölümünü açar ya da kapatır |
| `+` | Süreyi 15 saniye uzatır |
| `Q` | Sonradan gelenler için karekodu gösterir |
| `G` | Etkinliği örnek verilerle doldurur |
| `A` | Uygunsuz bir ad yazılması durumunda bütün adların yerine takma ad gösterir |
| `J` | Toplanan verileri JSON dosyası olarak indirir |
| `E` | Oturumu bitirir |
| `L` | Sunum ekranının dilini değiştirir |
| `K`, `H` | Kaynakları ve bütün kısayolları açar |

Fare hareket ettirildiğinde ekranın kenarlarında geri ve ileri düğmeleri görünür. Ekranın üst kısmında dil, "JSON" ve "Oturumu bitir" düğmeleri yer almaktadır.

Sunumun her aşamasında dil düğmesiyle ya da `L` tuşuyla Türkçe ve İngilizce arasında geçiş yapılabilir. Dil değiştiğinde aynı ekranda kalınır, açık etkinlik ve toplanan yanıtlar korunur. Telefonların dili bundan etkilenmez, her katılımcı kendi dilini sağ üst köşedeki düğmeyle seçebilir. Harf tahmini etkinliğindeki mesaj ise etkinlik hangi dilde başlatıldıysa o dilde tamamlanır.

## Akış

### Açılış (16 dakika)

**Kapak (2 dk).** Katılımcılar yerlerine geçerken bu ekran açık kalabilir.

**Katılım (4 dk).** Katılımcılar karekodu telefonlarıyla okutur, düzeylerini ve gezegenlerini seçer. Herkesin katılmasını beklemek gerekmez, sonradan gelenler oturumun her anında katılabilir.

**Yapay zeka aracı Yankı (2 dk).** Bu ekranda Yankı, üretken yapay zeka (ÜYZ) tabanlı bir yapay zeka aracı olarak tanıtılır ve üretken yapay zekanın ne olduğu açıklanır. İlk `→` ile Yankı'nın hangi işlerde kullanıldığı, ikincisi ile katılımcıların görevi anlatılır. Yankı'nın hava durumu sorusuna verdiği kesin yanıta dikkat çekilebilir, ancak hata payı konusuna burada girilmemesi önerilir.

**Gizemli sinyal (3 dk).** İlk `→` ile Yankı sinyalin kaynağını açıklar. İkinci adımda Yankı'nın hata payından söz etmediği vurgulanır, üçüncü adımda gerçek "Wow!" sinyali anlatılır. Ana fikir: Elde tek bir gözlem ve tek bir kesin yanıt vardır. Bu bilgilerle hata payı hesaplanamaz.

**İlk tahmin (2 dk).** `→` tuşuna basıldığında 35 saniyelik süre başlar. Sonuç ekranındaki noktalar katılımcıların tahminlerini, kırmızı çizgi ise ortalamanın güven aralığını göstermektedir. Aynı sorunun oturumun sonunda yeniden sorulacağını hatırlatınız.

**Rastgele sayı (3 dk).** Süre 20 saniyedir. En çok seçilen sayı büyük olasılıkla 7 olacaktır. Son adımda LLM'lerin de aynı sayıyı seçme eğiliminde olduğu anlatılır. Ana fikir: Bir LLM'den alınan yanıt, rastgele seçilmiş bir örneklem gibi değerlendirilemez.

### Mesajın çözülmesi (16 dakika)

**Sıradaki harf (4 dk).** Markov, Shannon ve günümüzdeki dil modelleri aynı koşullu olasılığı tahmin etmektedir. Aralarındaki fark, kullanılan bağlamın uzunluğu ve parametre sayısıdır. Ayrıntılı bilgi bölümünde zincir kuralı ve Markov'un kendi sayımı yer almaktadır.

**Harf tahmini (3 dk).** Mesajda tahmin edilecek 11 harf vardır ve her harf için 9 saniye verilir. Herkes yanıt verdiyse `→` tuşuyla süre erken bitirilebilir. Her harften sonra katılımcıların tahminleri gösterilir ve sonraki harfe otomatik olarak geçilir.

**Katılımcılar ve model (3 dk).** Katılımcıların ve harf sayan modelin tahminleri, harf başına bit değeriyle karşılaştırılır. Yankı, mesajı bir uzay gemisiyle ilişkilendirir. Ayrıntılı bilgi bölümünde çapraz entropi ve perplexity açıklanmaktadır.

**Metin üretimi (4 dk).** Her adımda bağlam uzar ve üretilen metin Türkçeye daha çok benzer. `1` ile `9` arasındaki tuşlarla yeni metinler üretilebilir. Son adımda modelin görmediği bir metindeki hatası gösterilir: Bağlam uzadıkça hata önce azalır, sonra artar.

**Dört soru (2 dk).** Oturumun bundan sonraki bölümlerinde bu dört soru ele alınmaktadır.

### Yanıtın güvenilirliği (15 dakika)

**"Bilmiyorum" deneyi (5 dk).** Altı soru için toplam 100 saniye verilir. Kuzey ekibi ilk üç soruyu cezasız, son üç soruyu cezalı kuralla yanıtlar. Güney ekibinde sıra tam tersidir. Sonuç ekranında cezanın etkisi güven aralığıyla birlikte verilir, sonraki adımda doğru yanıtlar gösterilir. Güven aralığı sıfırı içeriyorsa ekrandaki açıklama buna göre değişir.

**LLM'ler neden bilgi uydurur? (5 dk).** Yanlış yanıtın cezası `1` ile `4` arasındaki tuşlarla değiştirilebilir. Ceza c olduğunda eşik c / (1 + c) olur. Ana fikir: Yalnızca doğru yanıtların sayıldığı bir testte tahminde bulunmanın hiçbir zararı yoktur.

**Tahminin güvenilirliği (4 dk).** Tek bir yanıta bakılarak kalibrasyon ölçülemez. Brier puanında en iyi sonuç, gerçekten inanılan olasılık söylendiğinde elde edilir. Formülün ayrıntıları ayrıntılı bilgi bölümünde yer almaktadır.

**Ara sıralama (1 dk).** Kısa bir ara vermek için kullanılabilir.

### Deneme sayısı (18 dakika)

**p değeri (2 dk).** Sinyal avında telefonlarda açılacak ekran, örnek bir kayıt üzerinde tanıtılır. İlk olarak mavi ve açık renkli noktaların hangi ölçümleri gösterdiği ve iki ortalamanın neden karşılaştırıldığı anlatılır. İlk `→` ile p değerinin anlamı açıklanır. İkinci `→` ile iki seçenek değiştirilir ve p değeri 0,567'den 0,041'e iner. Ekrandaki telefonda bir seçeneğe tıklandığında p değeri yeniden hesaplanır, böylece başka analizler de gösterilebilir. Son soru katılımcılara yöneltilmelidir, ancak örnek kayıtta sinyal bulunmadığı bu aşamada söylenmemelidir.

**Sinyal avı (3 dk).** Süre 90 saniyedir. Kayıtlarda yalnızca gürültü bulunduğu bu aşamada söylenmemelidir. Denemeler sürdükçe ekrandaki noktalar 0,05'in altına doğru kayar. Sürenin yanındaki sayı, kararını işaretleyen katılımcıları göstermektedir.

**Sinyal avının sonucu (6 dk).** İlk ekranda duyurulan sinyaller okunur ve kısa bir süre beklenir. `→` tuşuna basıldığında "Hepsi gürültüydü" yazısı görünür. Sonraki adımda örnek kayda dönülür ve aynı kayıttan elde edilen üç p değeri yan yana gösterilir: İlk analizde 0,567, iki seçimden sonra 0,041, önceden planlanan analizde 0,950. Ana fikir: Kayıt aynıdır, yalnızca analiz değişmiştir. Ardından bütün kayıtlar için önceden planlanan tek analizin ve denemelerde bulunan en küçük p değerlerinin dağılımı yan yana gösterilir. Son adımda, 120 analizin tamamı denendiğinde kayıtların yüzde kaçında "anlamlı" bir sonuç çıktığı verilir. Bu oranın %70 civarında olması beklenir.

**Analiz tercihleri (4 dk).** Aynı sorunun araştırmacılarda, 29 ekipte ve LLM'lerde nasıl ortaya çıktığı anlatılır. Üçüncü grafik bir şemadır ve sayısal değer içermez.

**Analiz öncesinde yapılacaklar (3 dk).** Alınabilecek dört önlem sırayla açıklanır: Analiz planının önceden yazılması, bütün denemelerin kaydedilmesi, anlamlılık eşiğinin düzeltilmesi ve makul analizlerin tümünün sunulması.

### Verinin kaynağı (10 dakika)

**Uzaylı portresi (3 dk).** Etkinlik üç nesil sürer. Her nesil için 24 saniye verilir ve sonraki nesle otomatik olarak geçilir.

**Azalan çeşitlilik (4 dk).** Standart sapmanın nesilden nesile nasıl küçüldüğü gösterilir. Son adımdaki kesikli çizgi, gerçek veriler korunsaydı nasıl bir sonuç alınacağını göstermektedir. Bu çizgi bir simülasyondan elde edilmiştir.

**Bir milyon sentetik yanıt (3 dk).** Örneklem büyüdükçe güven aralığı daralır, ancak gerçek değere yaklaşmaz.

### Yanlılık (15 dakika)

**Galaksi sayımı (3 dk).** Süre 60 saniyedir. Etkinlik başlamadan önce, yandan görünen sarmalların da sarmal galaksi olduğu mutlaka hatırlatılmalıdır.

**Üç güven aralığı (5 dk).** Her adımda yeni bir güven aralığı eklenir. Dördüncü ekranda gerçek oran gösterilir. Son adımda Yankı'nın nerede yanıldığı açıklanır: Yankı yalnızca önden görünen galaksilerle eğitilmiştir.

**Tahmin destekli çıkarım (3 dk).** Aynı yöntem, Science dergisinde yayımlanan bir çalışmada gerçek galaksi verileri üzerinde denenmiştir.

**İstatistikçinin rolü (4 dk).** YZ araçlarının üstlendiği işler ile istatistikçinin üstlendiği işler yan yana gösterilir.

### Sinyalin kaynağı (14 dakika)

**Arşivdeki ipucu (3 dk).** Daha önce kaydedilen 25 sinyalin hepsi mesai saatlerinde gelmiştir. Sinyalin kaynağı bu ekranda açıklanmamalıdır.

**Son tahmin (2 dk).** Süre 30 saniyedir. Tahminlerdeki değişim, iki soruyu da yanıtlayan kişiler üzerinden hesaplanır.

**Sinyalin kaynağı (4 dk).** `→` tuşuna basıldığında görüntü mutfağa yaklaşır ve mikrodalga fırın görünür. Sonraki adımda gerçekte yaşanan olay anlatılır, son adımda Brier puanları verilir.

**Kontrol listesi (2 dk).** YZ sonuçları için altı kontrol sorusu sırayla açılır.

**Sonuçlar (2 dk).** Bu ekran açıldığında telefonlarda kişisel karneler görünür. Katılımcılar karnelerini yazdırabilir ya da PDF olarak kaydedebilir.

**Teşekkürler (1 dk).** Ekrandaki karekod GitHub deposunu açar. Soru ve yanıtlardan sonra oturum bitirilir.

## Oturumun bitirilmesi ve verilerin indirilmesi

"Oturumu bitir" düğmesine ya da `E` tuşuna basıldığında bir onay penceresi açılır. "Bitir ve verileri indir" seçildiğinde oda kapatılır, telefonlarda kapanış ekranı açılır ve toplanan veriler bilgisayara indirilir. Dosyada ad ya da takma ad bulunmaz.

Oturum bitirilmeden sayfa kapatılırsa aynı bilgisayarda sunum sayfasını yeniden açınız. Başlangıç ekranında "Açık oturuma dön" ve "Açık oturumu bitir" düğmeleri yer almaktadır. Son oturumun verileri de bu ekrandan yeniden indirilebilir.

## Süre kısalırsa

Bir ekran `Shift` + `→` ile atlanabilir. Süre kısaldığında öncelikle "Bir milyon sentetik yanıt", "Tahmin destekli çıkarım" ve "Analiz tercihleri" ekranlarının atlanması önerilir (toplam 10 dakika). "Uzaylı portresi" ile "Azalan çeşitlilik" ekranları da atlanırsa 7 dakika daha kazanılır. Atlanan bir etkinliğin sonuç ekranı açılırsa sonuçlar örnek verilerle gösterilir.

## Beklenmedik durumlar

| Durum | Yapılacak işlem |
|---|---|
| Sunum sayfasının kapanması ya da yenilenmesi | Aynı bilgisayarda sayfayı yeniden açınız ve "Açık oturuma dön" düğmesine basınız. Yanıtlar ve puanlar korunur |
| Bir telefonda bağlantının kesilmesi | Telefon otomatik olarak yeniden bağlanır ve katılımcının yanıtları korunur |
| Bir telefonda karekodun okunamaması | `Q` tuşuyla açılan adresin telefona yazılması ve oda kodunun girilmesi yeterlidir |
| Sunucuya ulaşılamaması | "Örnek verilerle prova" düğmesiyle devam ediniz |

## Sorulabilecek sorular

**Yankı gerçek bir LLM midir?** Hayır, Yankı kurgusal bir karakterdir. Galaksileri etiketleyen program ise gerçektir. Bu program, yalnızca önden görünen galaksilerle eğitilmiş küçük bir sınıflandırıcıdır ve tarayıcıda çalışmaktadır.

**120 analiz birbirinden bağımsız mıdır?** Hayır, analizlerin hepsi aynı veriye dayanmaktadır. Bu nedenle en az bir yanlış alarm bulunma olasılığı %99,8 değil, simülasyona göre yaklaşık %70'tir. Bu konu, "Sinyal avının sonucu" ekranındaki ayrıntılı bilgi bölümünde açıklanmaktadır.

**Katılımcılar ekiplere rastgele mi dağıtılmaktadır?** Dağıtım tam olarak rastgele değildir ve minimizasyon yöntemine benzemektedir. Düzeylerin iki ekipte dengeli olması gözetilir, eşitlik durumunda kura çekilir.

**Çapraz düzende taşıma etkisi var mıdır?** Puanlama kuralı her sorunun üstünde yeniden yazıldığı için bu etkinin küçük olması beklenir. Ancak taşıma etkisi bu oturumda sınanmamıştır. İki ekibin ortalamalarının birlikte değerlendirilmesi yalnızca dönem etkisini ortadan kaldırmaktadır.

**Tahmin destekli çıkarım hangi durumlarda işe yaramaz?** Etiketlenen kayıtlar rastgele seçilmediğinde yöntem geçerliliğini yitirir. YZ tahminleri ile insan etiketleri arasında ilişki yoksa elde edilen güven aralığı, yalnızca insan etiketlerine dayanan aralıktan daha geniş olabilir.

**Portre etkinliği ile model çöküşü aynı şey midir?** Etkinlik, model çöküşünü anlatmak için hazırlanmış bir benzetmedir. Etkinlikte çeşitlilik, katılımcılar gördükleri portrelerin ortalamasına yaklaştığı için azalır. LLM eğitimindeki çöküş ise sonlu örneklemden ve yaklaşım hatasından kaynaklanmaktadır.

**Neden 25 sinyal seçilmiştir?** Parkes teleskobunda o güne kadar yayımlanan peryton sayısı da 25'tir. Kaynak çalışmaya göre bu sinyallerin hepsi mesai saatlerinde, çoğu da hafta içinde gelmiştir.

---

Prof. Dr. Utku Kose | [utkukose@sdu.edu.tr](mailto:utkukose@sdu.edu.tr) | [ORCID 0000-0002-9652-6415](https://orcid.org/0000-0002-9652-6415) | İçerik CC BY 4.0
