# Kor İzi

*English:* free browser game, [play it here](https://furkiozknn.github.io/kor-izi/). The menu has a Türkçe/English button.

Gece çölünde arabayla hayatta kalma: kay, arkanda kor izi bırak, sürüyü yak, şafağa kadar dayan.
Tek kişi ya da aynı klavyede iki kişi.

A top-down car survival game for the browser: drift to leave a trail of embers that burns the horde,
but the hot trail also pulls the horde toward you, and staying on your own trail blows a tyre.
Hold out for eight minutes until dawn. Solo or two players on one keyboard. One HTML file, three.js.

**Oyna / Play:** https://furkiozknn.github.io/kor-izi/ · [itch.io](https://furkiozknn.itch.io/kor-izi)

![Kor İzi](yayin-gorsel/afis.png)

## Kural

- Kayarken (Boşluk ya da sert dönüş) arka tekerlerden **kor izi** düşer. Kor, üstünden geçen düşmanı yakar ve birkaç saniyede söner.
- Sıcak iz yakındaki sürüyü kendine çeker.
- **Kor çemberi:** kayarak sürünün çevresini dolan ve izini kapat. Çemberin içi tutuşur, dışa yayılan alev dalgası yakındakileri savurur. Külyutan etkilenmez.
- Kendi sıcak izinde kalırsan lastik ısınır, dolunca patlar: tutuş düşer ve hasar alırsın. İzi dik kesmek güvenlidir.
- Hızlıyken çarparak ezersin; yavaşken düşmanlar tutunup pençeler.

## İçerik

- Dört düşman: Yürüyen, Koşucu, İri ve 3. ile 6. dakikada gelen Dev. Her dakika başı sürü dalgası.
- Hurda topla, seviye atla, üç karttan birini seç (10 yükseltme).
- Market: koşular arası atölye (gövde, kor, motor, mıknatıs; beşer seviye) ve üç araç (Kum Tilkisi, Çakal, Balyoz).
- 8 dakika dayanırsan şafak söker.

## Market

Topladığın hurda ve kor özüyle atölye kademeleri, erken yükseltme, tamir takımı, kor bombası, renkli kor izi ve boya
alınır. Kor özü Dev yakınca, kor çemberine sürü kapatınca ve şafağı görünce gelir. Ürünlerin seviye kilidi ve sınırı
vardır. Gerçek parayla satış yoktur.
Ürünler standart, nadir, altın ve efsane diye ayrılır; efsane parayla alınmaz, yalnız oyundaki bir başarıyla açılır.

## Kontroller

| Eylem | 1. oyuncu | 2. oyuncu |
|---|---|---|
| Gaz, fren, direksiyon | W A S D (tek kişide oklar da olur) | Ok tuşları |
| Kayma (el freni) | Boşluk ya da Sol Shift | Sağ Shift ya da Enter |
| Yükseltme seç | 1 / 2 / 3 | |
| Müzik | M | |
| Kor bombası (marketten alındıysa) | F | F |
| Duraklat | Esc | |

Dokunmatik düğmeler ve oyun kolu da var; oyun kolu gerçek cihazla denenmedi.

## Yerelde çalıştırma

```
python -m http.server 8104 --bind 127.0.0.1
```

Sonra tarayıcıda `http://127.0.0.1:8104/` adresini aç. three.js `three/` klasöründedir, internet gerekmez.
Testler: `node test/core.test.mjs`

## Yapı

- `index.html`: oyunun tamamı (çekirdek mantık ayrı bir betik bloğunda, görünüm ve ses ayrı)
- `test/`: çekirdek testleri, oyuncu profili benzetimi, tarayıcıda gerçek girdiyle oynatma araçları
- `DURUM.md`: durum

## Bilinen eksikler

Prototip. Tek arena var. Atölye yaklaşık 45 dakikada doluyor, sonrası için hedef yok. Tuş atama ve çevrimiçi yok.
Kalabalık sürüde (150+ düşman) kare hızı düşebilir; oyun o zaman çözünürlüğü kendiliğinden azaltır.
Android tablette denendi (Galaxy Tab A7). Gerçek oyuncuyla, oyun koluyla ve telefonda denenmedi.

## Sürüm

- `v0.1.0`: ilk sürüm. Kor izi kuralı, 4 düşman ve Dev, 10 yükseltme, atölye, 3 araç, aynı klavyede iki kişi.
- `v0.1.1`: iki kişi menüsü 960x540 ve 640x360 pencereye sığıyor (başlık kırpılıyor, tuş satırı görünmüyordu).
- `v0.2.0`: şafaktan sonra açılan 5 kor kademesi (her kademede sürü daha dayanıklı, hurda daha bol); kalabalık sürüde daha az takılma, zayıf cihazda otomatik düşük kalite.
- `v0.3.0`: yeni düşman Külyutan (240. saniyeden sonra): kora dayanıklı, izini söndürür; ancak ezilerek ölür.
- `v0.4.0`: kor çemberi, hurda araba modelleri ve müzik.
- `v0.5.0`: İngilizce arayüz (menüdeki düğme), genel ses seviyesi ve oyun sonunda skor paylaşma.
- `v0.5.1`: itch.io tam ekran düğmesi sağ alttaki ses ve paylaş düğmelerini örtmüyor.
- `v0.6.0`: ikinci saha Petrol Sahası: kaygan birikintiler kor değince zincirleme tutuşur. Ayrıca telefonda dokunmatik anlatım ve yerleşim, İngilizce arayüzde kalan Türkçeler, ses düzeyi dengesi.
- `v0.6.1`: İngilizcede kademe düğmesi ve yeni araç adları çevrildi.
- `v0.6.2`: dokunmatikte duraklat düğmesi. Android geri tuşu oyunu duraklatır, sayfadan çıkarmaz; duraklatınca dil ve ses düğmeleri skoru örtmez, menüde sürüm yazar.
- `v0.7.0`: çölde saguaro kaktüsleri, yuka ağaçları ve kaya kemerleri. Menüdeki sürüm yazısına dokununca hazır varlıkların kaynakları açılır.
- `v0.7.1`: dar telefon ekranında sağa dönüş ile KAY düğmesi üst üste binmez.
- `v0.7.2`: dar telefon ekranında uzun yazılar kesilmez, iki satıra iner. three.js oyunun kendi klasöründen yüklenir; oyun başka bir siteye bağlı kalmadan açılır.
- `v0.8.0`: kısa ara sahneler: ilk oyunda giriş, ilk Dev gelişi, şafak ve düşüş kapanışı. Dokunuş ya da tuş hemen geçer; girişi menüdeki Hikâye düğmesi yeniden oynatır.
- `v0.9.0`: çölün kayaları ve sınır duvarı yeni modellerle çizilir; kumda kuru ot öbekleri var. Şafak kapanışında da görünürler.
- `v0.10.0`: gerçek kayıt sesler: motor, lastik kayması, çarpma ve arkanda yanan kor izinin çıtırtısı.
- `v0.11.0`: çölde telgraf hattı, çadırlı kamplar ve yanan ateşler, enkaz diplerinde variller, rüzgârla yuvarlanan otlar. Arena kenarında zeminin kararması düzeldi.
- `v0.12.0`: market açıldı: atölye buraya taşındı; erken yükseltme, tamir takımı, kor bombası, mavi, yeşil ve mor kor izi, dört araç boyası eklendi. Yeni kaynak kor özü; ürünlerin seviye kilidi ve sınırı var.
- `v0.12.1`: market kilit yazıları çöl seviyesini kendi adıyla söyler; İngilizcede tekil para adı düzeldi.
- `v0.13.0`: market ürünleri standart, nadir, altın ve efsane diye ayrıldı; her kademenin kendi rozeti ve çerçevesi var. Mor kor şafağı görünce, Kademe laciverti kor kademesi 2 açılınca parasız alınır.
- `v0.14.0`: telefon ve tablet için yeni düzen: tuşlar büyük, FREN tuşu eklendi, iki parmak birden çalışır, devam edince üçten geri sayar. Yarıda bırakılan gecenin hurdası, kor özü ve rekoru kaydedilir. Müzik dosyası küçüldü, zayıf cihazda görüntü çözünürlüğü kendini ayarlar, İngilizcede kalan yazılar çevrildi.
- `v0.14.1`: oyun uzun süre arkada bekleyip dönünce araba gölgesi ve far ışığı silinmez; en büyük yazı boyunda market başlığındaki sayı kapatma düğmesinin altında kalmaz.
- `v0.15.0`: araç düşünce nedeni ve ne yapman gerektiği yazar. İlk gece bir yükseltmeye ve bir kor özüne yeter. Markette ürün alınca düğme yerinden oynamaz.
- `v0.15.1`: duraklatınca, seviye seçerken ve gece bitince ipucu yazısı başlığın üstüne binmez; yan tutulan küçük telefonda duraklat düğmesinin altına girmez.
- `v0.16.0`: marketteki her ürünün artık oyunun içinden çekilmiş resmi var. Atölye, gece çantası, kor renkleri ve boyaların ne yaptığı okumadan anlaşılır; kilit, kademe ve stok resmin üstünde görünür.
- `v0.16.1`: gece bitince kapanış sahnesi sürerken oyun kapansa da kazanılan hurda, kor özü ve şafak yazılır. Sönen bir iz parçası eski izlerin sürüyü yakmasını artık kesmez. Bütün yükseltmeler doluyken oyun boş seçim ekranında kilitlenmez; İngilizcede kalan metinler çevrildi.
- `v0.16.2`: ilk gecede rehber adım adım gider: önce gaz, sonra dönerken kayma, korun ne yaptığı ve mavi hurda. Yapmadan sıradaki yazıya geçmez, telefonda ekrandaki düğmenin adını söyler. İlk yükseltme kartı daha erken gelir. Daha önce oynamış oyuncuda hiçbir şey değişmez.

## Lisans

Kod MIT. Bkz. [LICENSE](LICENSE).

three.js 0.160.0 (`three/`): three.js yazarları, MIT. Bkz. `three/LICENSE`.

Müzik: "Sketchbook 2024-08-21", Abstraction (Tallbeard Studios), [FREE Music Loop Bundle](https://tallbeard.itch.io/music-loop-bundle), CC0. Ayrıntı: `muzik/KAYNAK.txt`.

Enkaz modelleri: Kenney, [Car Kit](https://kenney-assets.itch.io/car-kit), CC0. Ayrıntı: `model/KAYNAK.txt`.

Çöl modelleri: LowBitLab, [PSX Desert Canyon Sampler](https://lowbitlab.itch.io/free-psx-desert-canyon-sampler), CC0. Ayrıntı: `model/KAYNAK.txt`.

Kaya ve kuru otlar: BOOM, [Poly Forest](https://boomstudio.itch.io/poly-forest), CC0. Ayrıntı: `model/KAYNAK.txt`.

Varil, telgraf direği ve yuvarlanan otlar: Kayque Rotondo, [Race Track & Street Props](https://kkyqr.itch.io/race-track-street-props-low-poly-3d); çadır ve kamp ateşi: Kenney, [Survival Kit](https://kenney-assets.itch.io/survival-kit), CC0. Ayrıntı: `model/KAYNAK.txt`.

Motor ve ateş sesi: NOX SOUND, [Essentials Series](https://nox-sound-design.itch.io/essentials-series-sfx-nox-sound); lastik kayması (Landeplage) ve çarpma: Kenney, [Starter Kit Racing](https://github.com/KenneyNL/Starter-Kit-Racing), CC0. Ayrıntı: `ses/KAYNAK.txt`.
