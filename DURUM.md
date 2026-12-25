# Kor İzi (18. Drift Kaçış) — durum (25 Ara 2026, v0.16.2)

Tek `index.html`, three.js 0.160 (`three/` klasörü). Üstten görünümlü araçla hayatta kalma: kay, arkanda kor izi bırak, sürüyü yak, şafağa (8 dakika) kadar dayan.

## Kural
- Kayarken (Boşluk ya da sert dönüş) arka tekerlerden **kor izi** düşer. Kor, üstündeki düşmanı yakar ve 4,5 sn'de söner (yükseltmeyle uzar).
- Sıcak iz yakındaki **sürüyü kendine çeker**.
- **Kendi sıcak izinde kalırsan** lastik ısınır, dolunca patlar: 3 sn tutuş düşer ve hasar alırsın. İzi dik kesmek güvenli.
- **Kor çemberi (v0.7.0):** kayma izi 26 m'den uzun olup kendine 4 m yaklaşınca kapanır (`CEMBER`, `ringTick`, olay `ring`). İçerideki küçükler yanar, iri canının %60'ını, dev %12'sini yitirir. 9 m içindekiler savrulur ve yarı can yitirir. Bekleme 1,5 sn; Külyutan etkilenmez.
- **Ezme:** hızlıyken çarparak ezersin; yavaşken düşmanlar tutunup pençeler.

## Özellikler
- **Düşmanlar:** Yürüyen, Koşucu (50 sn'den), İri (120 sn'den), Dev patronu (3. ve 6. dakika). Her dakika başı sürü dalgası; dakikanın son 12 saniyesi sakin.
- **Koşu içi ilerleme:** hurda topla, seviye atla, 3 karttan biri (10 yükseltme).
- **Koşular arası:**
  - Atölye: gövde, kor, motor, mıknatıs; 5'er seviye, cüzdandaki hurdayla.
  - Araçlar toplam hurdayla açılır: Kum Tilkisi, Çakal 1200, Balyoz 3000.
- **İki kişi:** aynı klavyede iki araç, ortak seviye, ortak kamera (yakınlaşır/uzaklaşır), ekran dışı ok.
- **Kontroller:**
  - 1. oyuncu: WASD + Boşluk/Sol Shift.
  - 2. oyuncu: oklar + Sağ Shift/Enter.
  - Yükseltme 1/2/3; Esc duraklat; M müzik.
  - Oyun kolu ve dokunmatik düğmeler var.
- **Görünüş:** "Kor gecesi". Low-poly toon, gece çölü, far ışığı, toz bulutu, kor parıltısı, son iki dakikada şafak. Palet görünüm kodunda tek yerde (`PAL`).
- **Ara sahneler:** `sahne.js` (bant, alt yazı, geçme; "bir kez" kaydı tarayıcıda `fo_sahne_kor-izi_*`) ve `index.html`deki "ara sahneler" bölümü. Giriş ilk BAŞLA'da bir kez, menüde Hikâye ile yeniden; ilk Dev (3. dakika) yalnız tek kişide bir kez; şafak her kazanışta, düşüş ilk seferde. Hepsi oyunun kendi modelleriyle canlı çizilir, dokunuş ya da tuş hemen geçer. Deneme kancası `window.__sahne`.
- **Ses:** kodla motor, lastik, kor çıtırtısı, çarpma, patlak; sürü kalabalıklaştıkça katmanlanan müzik.

## Testler
- `node test/core.test.mjs`: araç ve iz, iz hasarı ve sönme, sürü çekimi, lastik ısınması, pençe/ezme, 8 dk bot koşusu, belirlenimcilik, iki oyuncu, yükseltme seçimi. Yaklaşık 1 dk sürer.
- `node test/profil-sim.mjs [profil dakika]`: 8 klavye oyuncusu profili; sonuçlar `test/sonuc/profil-*.txt`.
- **Tarayıcı:**
  - `test/tarayici.mjs` ile adım dosyaları: `test/adim-ilk.json` duman testi, `adim-ekran.json` ekranlar, `adim-uzun.json` kare hızı, `adim-gorsel.json` yayın görselleri.
  - `test/gercek-girdi.mjs --driver test/surucu-klavye.js` gerçek tuş olaylarıyla sürüş yapar.
  - Hepsi `sh test/kilitli.sh "<komut>"` ile ortak kilit altında; yerel sunucu `python -m http.server 8104 --bind 127.0.0.1`.
- Çekirdekte s > 0 sağa döndürür. Klavye ve oyun kolunda sol = negatif; gerçek A tuşuyla sola dönüş doğrulandı.

## Sürüm önerisi
**v0.4.0** (2026-12-22): kor çemberi, enkaz modelleri (`model/`, Kenney CC0; yüklenmezse kutu enkaz), müzik (`muzik/`, CC0; açılamazsa eski üretilen müzik).

Önceki: v0.1.0 — ilk sürüm; v0.1.1 — iki kişi menüsü küçük pencereye sığıyor; v0.2.0 — 5 kor kademesi, kalabalıkta daha az takılma, zayıf cihazda otomatik düşük kalite.

## Bilinen eksikler
- Tek arena.
- Atölye ~45. dakikada doluyor; ardından 5 kor kademesi 40–80 dk hedef veriyor (benzetim). 5. kademeden sonra yeni hedef yok.
- Taret kipi yok.
- Tuş atama yok.
- Ses kulakla denenmedi.

## Çevrimiçi (sonra)
- Oyun durumu `Game` içinde, girdiler `step(inputs)` ile ayrı; adım ve tohum belirlenimci.
- Eşler arası (WebRTC veri kanalı) yalnız girdiler ve yükseltme seçimi adım numarasıyla gönderilir, iki tarafta aynı oyun oynatılır. Sinyal sunucusu gerektiği için ilk sürümde yok.

## Yedek
`_yedek\drift-kacis_20261219-000424_ilk-surum.zip`

## Kor kademesi ve kare hızı (19.12.2026)
- **Kor kademesi:** şafak görülünce bir sonraki kademe açılır (en çok 5). Her kademede sürü canı +%20, doğma hızı +%10, hurda +%25; şafak ödülü de artar.
  - Menüde "Kademe" düğmesi yalnız şafak görülünce çıkar ve açık kademeler arasında döner.
  - Sonuç ekranında kademe satırı var; yeni kademe açılınca ayrıca yazılır. Kayıtta `kadAcik`, `kad`, `enKad`.
  - Eski kayıtta şafak görülmüşse 1. kademe açık gelir.
- **Profil benzetimi** (kademe ilerlemesiyle):
  - hırslı 152 dk'da kademe 5; açılışlar 16/30/38/53/87. dk.
  - yoğun 158 dk'da kademe 5; açılışlar 30/57/65/90/122. dk.
  - yayıncı 120 dk'da kademe 5; açılışlar 26/34/54/75/83. dk.
  - Diğer profillerin kademe 0'daki sonuçları değişmedi.
- **Çekirdek testi 9:** kademe canı, doğma hızı ve üst sınır doğru. Tam atölyeli bot: k1'de 7:22'de düştü, k3'te 3:20, k5'te 4:46 (tek tohum, bot zayıf sürücü).
- **Kare hızı işleri:**
  - Tehlike kenarı artık her karede yeniden boyanan `inset box-shadow` değil, yalnız saydamlığı değişen bir katman.
  - Tam ekran gren katmanındaki `mix-blend-mode: overlay` kaldırıldı.
  - Arayüz yazımları yalnız değer değişince yapılıyor.
  - Düşük kalite basamağı: çözünürlük 0,6'ya inip kare hızı 3 sn daha 45'in altında kalırsa iz parıltı geçişi ve tam ekran katmanlar kapanıyor, parçacıklar yarıya iniyor.
- **Ölçüm [başsız Edge, 1280x720, sabit çözünürlük, tam atölye, oyun saati 330 sn'den başlatıldı]:**
  - Eski sürüm: 296–481 düşmanda 57 kare/sn; görünüm hazırlığı 0,55–0,73 ms/kare.
  - Yeni sürüm: 328–510 düşmanda 56–57 kare/sn; görünüm hazırlığı 0,36–0,48 ms/kare.
  - Ana oturumun Chrome'da ölçtüğü 21–30 kare/sn bu makinede başsız tarayıcıda oluşmadı (dikey eşzamanla 57'de kilitli). Gerçek Chrome penceresinde ve Intel UHD'de yeniden ölçülmedi.

- **Tarayıcı denemesi [başsız Edge]:** kademe düğmesi şafak sonrası görünüyor ve tıklayınca "Kademe: 1 (sürü +%20)" oluyor. Oyun kademe 1 ile başladı. İki kişi menüsü 960x540 ve 640x360'ta kademe düğmesiyle birlikte sığıyor. CPU 12 kat yavaşlatılınca çözünürlük 0,6'ya indi ve düşük kalite basamağı açıldı. Konsol hatası 0.
- Yedek: `_yedek\drift-kacis_20261219-030527_kademe-karehizi.zip`.

## Yeni düşman: Külyutan (19.12.2026)
- Neden: REKABET'te içerik çeşitliliği en zayıf kalemdi; tüm düşmanlar aynı cevaba (iz çiz, yak) bağlıydı. Külyutan oyuncuyu ezmeye zorlar.
- Kural: 240. sn'den sonra çıkar, payı en çok %2 (400. sn'de ~%1). Kora dayanıklı; değdiği kor izini söndürür. 20 parça söndürünce ya da 45 sn sonra kendiliğinden çöker. Can 18, pençe 4, ezme hızı eşiği 7 (Balyoz gibi ağır çarpmaz, arabayı yavaşlatmaz). İlk görüşte uyarı: "KÜLYUTAN: kora dayanıklı, izini söndürür — EZ!".
- Görünüm: kül rengi zırh, mavi gözler, 1,45 kat boy, yürürken kül tozu. Söndürülen iz anında kararır.
- Denge (12 tohum, tam atölyeli bot, Külyutan'lı / Külyutan'sız): ortalama 5:41 / 6:07, şafak 2/12 / 3/12. İlk sürümü (can 26, pay %4, sınırsız söndürme) 0/12 şafakla çok sertti, yumuşatıldı.
- Profil benzetimi (ilk şafak dakikası, önce → sonra; rastgelelik yüksek): sıradan 45 → 47, hırslı 16,2 → 34,2, yoğun 29,6 → 21,0, yayıncı 26,3 → 38,9, keşifçi yok → 29,9; acemi, hikâye, telefon şafaksız (önceden de).
- Test: `node test/core.test.mjs` geçti (test 10: kora bağışıklık, uyarı olayı, söndürme, ezilme, 240. sn öncesi yok). "Tam atölye daha uzun dayanır" sınaması tek tohumdan 3 tohum ortalamasına çevrildi (4:01 → 6:22); tek tohum gürültüye çok duyarlıydı.
- Tarayıcı (başsız Edge, 1280x720): 8 Külyutan izi söndürdü (20 parça), 56 kare/sn, konsol hatası 0. Ekran görüntüsünde zırhlı siluet diğerlerinden ayrışıyor.
- Test edilemeyen: gerçek oyuncunun Külyutan'ı ezmeyi ne kadar çabuk öğrendiği; benzetim botu onu özellikle hedeflemiyor, yalnız yakındaysa yöneliyor.
- Yedek: `_yedek\drift-kacis_20261219-042640_kulyutan.zip`.

## Dil, ses, paylaşma (v0.5.0, 22.12.2026)
- `ortak.js` + `ceviri.js`. Kodda Türkçe metin anahtardır; yeni metin ekleyince `ceviri` tablosuna İngilizcesi de eklenir (`#` sayı, `{}` herhangi metin, sıra aynı kalmalı).
- Çevrilmemiş metinler: konsolda `Ortak.eksik`.

## v0.6.0 (22.12.2026)
- Ikinci saha Petrol Sahası: kaygan birikintiler kor değince zincirleme tutuşur. Ayrıca telefonda dokunmatik anlatım ve yerleşim, İngilizce arayüzde kalan Türkçeler, ses düzeyi dengesi.
- Petrol Sahası: `SAHALAR`, `PETROL`, `buildPools`, `poolTick`; testi core.test.mjs 11. madde.
- Dokunmatikte ayrı metin: çeviri tablosunda `DOKUNMA`. Paylaşma düğmesi tıklanarak denendi.

## v0.6.1 (22.12.2026)
- İngilizcede kademe düğmesi ve yeni araç adları çevrildi.

## v0.6.2 (23.12.2026)
- Dokunmatikte duraklat düğmesi. Android geri tuşu oyunu duraklatır, sayfadan çıkarmaz; duraklatınca dil ve ses düğmeleri skoru örtmez, menüde sürüm yazar.

## v0.7.0 (23.12.2026)
- Çölde saguaro kaktüsleri, yuka ağaçları ve kaya kemerleri. Menüdeki sürüm yazısına dokununca hazır varlıkların kaynakları açılır.

## v0.7.1 (23.12.2026)
- Dar telefon ekranında sağa dönüş ile KAY düğmesi üst üste binmez.

## v0.7.2 (23.12.2026)
- Dar telefon ekranında uzun yazılar kesilmez, iki satıra iner. three.js oyunun kendi klasöründen yüklenir; oyun başka bir siteye bağlı kalmadan açılır.

## v0.8.0 (23.12.2026)
- Kısa ara sahneler: ilk oyunda giriş, ilk Dev gelişi, şafak ve düşüş kapanışı. Dokunuş ya da tuş hemen geçer; girişi menüdeki Hikâye düğmesi yeniden oynatır.

## Kaya ve ot modelleri (v0.9.0, 23.12.2026)
- `model/doga/` (BOOM, Poly Forest, CC0): rock-large, rock-small, grass-patch. `placeDoga` düz kayaların geometrisini değiştirir; kutu aynı kaldığı için yerler ve çarpışma değişmez. Yüklenmezse eski kayalar kalır.
- Sınır duvarı 110 m'lik parçalara bölündü, görünmeyen parça çizilmez. Ölçüm (PC): 108 bin üçgen, 49 çizim, 60 kare/sn; öncesi 96 bin üçgen.

## v0.9.0 (23.12.2026)
- Çölün kayaları ve sınır duvarı yeni modellerle çizilir; kumda kuru ot öbekleri var. Şafak kapanışında da görünürler.

## v0.10.0 (23.12.2026)
- Gerçek kayıt sesler: motor, lastik kayması, çarpma ve arkanda yanan kor izinin çıtırtısı.

## Çöl nesneleri
- `model/col.glb` (70 KB). Kod: `ESYA`, `esyaYeri`, `placeEsya`, `topYuvarla`, `kampAtesi`. Variller ve lastikler enkazların dibinde, kamplar ve telgraf hattı kaya duvarının dışında; hiçbiri çarpışmaya girmez.
- Uzak tepeler arenanın kenarına taşıp zemini karartıyordu, dışarı itildi.
- Ölçüm (PC): 69-110 bin üçgen, 50 çizim, 56 kare/sn.

## v0.11.0 (23.12.2026)
- Çölde telgraf hattı, çadırlı kamplar ve yanan ateşler, enkaz diplerinde variller, rüzgârla yuvarlanan otlar. Arena kenarında zeminin kararması düzeldi.

## Market
- Kurallar ve ekran `market.js` (yedi web oyununda aynı dosya, asıl testi `yaris/test/market.test.mjs`). Ürünler ve cüzdan oyunun kendi kodunda, `market` başlığı altında.
- Kademe: üründe `kd` (yoksa standart, `n` nadir, `a` altın, `e` efsane). Efsanenin fiyatı `[{}]`, koşulu `kosul()`.
- Para: `save.cuzdan` (hurda), `save.oz` (kor özü). Seviye toplam hurdadan (`save.hurda`), eşik 100·n·(n−1)/2. Atölye markete taşındı; kademeler yine `save.at` içinde, eski kayıt aynen açılır.
- Kor özü: Dev +3, en az 5 düşmanlı kor çemberi +1 (gecede en çok 6), şafak +5 + kor kademesi.
- Gece çantası çekirdekte: `opts.erken`, `opts.kurtar`, `opts.bomba` (`bombaAt` sıradaki adımda patlar). İki kişide de açık, çünkü oyun ortaklaşa. İz rengi `IZ.m` kanal matrisi (`uR`).

## v0.12.0 (23.12.2026)
- Market açıldı: atölye buraya taşındı; erken yükseltme, tamir takımı, kor bombası, mavi, yeşil ve mor kor izi, dört araç boyası eklendi. Yeni kaynak kor özü; ürünlerin seviye kilidi ve sınırı var.

## v0.12.1 (23.12.2026)
- Market kilit yazıları çöl seviyesini kendi adıyla söyler; İngilizcede tekil para adı düzeldi.

## v0.13.0 (23.12.2026)
- Market ürünleri standart, nadir, altın ve efsane diye ayrıldı; her kademenin kendi rozeti ve çerçevesi var. Mor kor şafağı görünce, Kademe laciverti kor kademesi 2 açılınca parasız alınır.

## v0.14.0 (23.12.2026)
- Telefon ve tablet için yeni düzen: tuşlar büyük, FREN tuşu eklendi, iki parmak birden çalışır, devam edince üçten geri sayar. Yarıda bırakılan gecenin hurdası, kor özü ve rekoru kaydedilir. Müzik dosyası küçüldü, zayıf cihazda görüntü çözünürlüğü kendini ayarlar, İngilizcede kalan yazılar çevrildi.

## Android paketi (23.12.2026)
- Paket adı `io.github.furkiozknn.korizi`, v0.16.0, sürüm kodu 1. Kaynak bu deponun dışında, `D:\Claude Code\android` klasöründe; oyun dosyaları buradan kopyalanır. Kancalar: `Ortak.geri()`, `Ortak.oyunda`, `window.GIZLILIK`, `__durum()`, `__ses()`.
- v0.16.0 paketi (24.12.2026): 0.15.1 üstüne yalnız market resimleri. Paketin içi depodaki dosyalarla aynı; yalnız kaynaklar listesine paketteki iki kütüphanenin lisans satırı eklenir. İzin yok, imza anahtarı aynı; APK 2,8 MB, AAB 3,4 MB. Bilgisayarda 0.15.1 paketinden güncelleme denendi: alınan ürünler duruyor, bütün resimler geliyor. Tablette 0.15.1 üstüne kuruldu: açılıyor, kayıt duruyor, market resimleri geliyor; bu paketle tur oynanmadı.
- Google Play'e yüklenecekler tek klasörde: `D:\Claude Code\android\kor-izi\yukleme` (AAB, ikon, kapak, ekran görüntüleri, mağaza metni, form cevapları, gizlilik metni). `python -X utf8 yukleme.py kor-izi` klasörü yeniden kurar ve Google'ın koşullarına göre denetler. Hedef yaş 13 ve üstü; gizlilik metni de öyle der, aynı metin oyunun içinde var, biri değişirse öteki de değişmeli. Gizlilik sayfası yayında (24.12.2026): `furkiozknn.github.io/kor-izi/gizlilik.html`; aynı metin Android paketinin içinde de var, biri değişirse öteki de değişmeli.
- Tablet (Galaxy Tab A7, Android 12) denemesi v0.14.0 ile 37/37, v0.15.1 ile 38/38; imzalı paket aynı tablette kuruldu, hatasız açıldı. 20 dakikada 54-60 kare, 29 derece, bellek 130 MB, dışarı giden istek yok.
- Hız: `#gren` katmanı `#vin` içine alındı, ikisi ayrı katmanken tablette 3 kare gidiyordu.
- Boyut (v0.15.1): APK 2,6 MB, AAB 3,2 MB, kurulu 2,7 MB. Web paketi 2,9 MB'den 1,7 MB'ye indi (`muzik` yeniden sıkıştırıldı).
- Hedef yaş 13: yanan sürü yüzünden çocuk kümesine alınmadı.
- Elde denenemeyen: gelen arama, dar ve çentikli gerçek telefon, kulaklık çıkınca ses.

## v0.14.1 (23.12.2026)
- Oyun uzun süre arkada bekleyip dönünce araba gölgesi ve far ışığı silinmez; en büyük yazı boyunda market başlığındaki sayı kapatma düğmesinin altında kalmaz.

## v0.15.0 (23.12.2026)
- Araç düşünce nedeni ve ne yapman gerektiği yazar. İlk gece bir yükseltmeye ve bir kor özüne yeter. Markette ürün alınca düğme yerinden oynamaz.

## v0.15.1 (23.12.2026)
- Duraklatınca, seviye seçerken ve gece bitince ipucu yazısı başlığın üstüne binmez; yan tutulan küçük telefonda duraklat düğmesinin altına girmez.

## v0.16.0 (24.12.2026)
- Marketteki her ürünün artık oyunun içinden çekilmiş resmi var. Atölye, gece çantası, kor renkleri ve boyaların ne yaptığı okumadan anlaşılır; kilit, kademe ve stok resmin üstünde görünür.
- GitHub ve itch.io'da yayında (24.12.2026), Google Play'e yüklenmedi. Resimler `market/`; üreten: `D:\Claude Code\yayin\araclar\market-gorsel.mjs`. Ürün, fiyat ve kural aynı.

## v0.16.1 (25.12.2026)
- Gece bitince kapanış sahnesi sürerken oyun kapansa da kazanılan hurda, kor özü ve şafak yazılır. Sönen bir iz parçası eski izlerin sürüyü yakmasını artık kesmez. Bütün yükseltmeler doluyken oyun boş seçim ekranında kilitlenmez; İngilizcede kalan metinler çevrildi.

## v0.16.2 (25.12.2026)
- İlk gecede rehber adım adım gider: önce gaz, sonra dönerken kayma, korun ne yaptığı ve mavi hurda. Yapmadan sıradaki yazıya geçmez, telefonda ekrandaki düğmenin adını söyler. İlk yükseltme kartı daha erken gelir. Daha önce oynamış oyuncuda hiçbir şey değişmez.

## Sonraki güncelleme (liste, 24.12.2026)

23.12.2026 karakter testi ve telefon boyu denemesinden kalanlar. Hiçbiri oyunu bozmuyor; işe başlarken önce hâlâ geçerli mi bak.

- Kısa telefonda sonuç listesinin son satırları düğmelerin altında yarım (kaydırınca görünüyor).
- Gaz bırakılınca belirgin motor freni yok; atölye kademeleri araçta görünmüyor.
- Araç kilidine "topladığın sayılır, harcaman saymaz" ve ilerleme (518 / 1200) yazısı; kor özünün nasıl kazanıldığı gece içinde de söylensin.
- İlk seviye 30. saniyeye çekilsin; mavi hurdanın toplanacağı ilk düşüşte gösterilsin.
- 2., 4. ve 6. dakikaya küçük ödüllü ara hedef; en üst kademenin şafağına ayrı kapanış ve unvan. Bozuk kayıtta alan denetimi.

## İlk dakika düzeltmeleri (25.12.2026, taslak PR, yayınlanmadı)
- İlk gece rehberi (`rehber`): gaz, dönerken kayma, korun ne yaptığı, mavi hurda. Sıradaki yazıya ancak yapınca geçer; 10 düşman yakmış oyuncuya ve iki kişilik kipe çıkmaz. Önceden tek ipucu 3,5 saniye duruyor, hangi düğmeye basılacağını söylemiyordu; hiçbir şey yapmayan oyuncu 20. saniyede düşüyordu.
- Rehberli gecede ilk seviye 11 yerine 6 parça ister. Benzetilen acemiyle ilk yükseltme kartı 42-60. saniyeden 35-49. saniyeye geldi. Öteki geceler ve `xpNeed` aynı.
- 844x390 ve 390x844'te dokunma benzetimiyle, 1280x720'de tuşla, Türkçe ve İngilizce denendi; gerçek telefonda denenmedi.
