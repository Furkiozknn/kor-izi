# Kor İzi (18. Drift Kaçış) — rakip ve yorum incelemesi (18 Ara 2026)

Çalışma adı "Drift Kaçış"tı; son ad **Kor İzi**. Ad yoklaması: "Kor İzi" / "Kor Izi" adıyla oyun bulunamadı. Yalnız adı "Kor" olan ayrı bir piksel RPG çıktı (itch.io ve Steam); farklı tür ve farklı ad.

## 1. Kaynak ve sınırlar
- Araştırmayı bir alt ajan yaptı: yalnız web araması ve sayfa okuma. Hesap, indirme ve form yok.
- **Kapsam:** 10 rakip, 93 Steam yorumu (topluluk yorum sayfası, en yararlı ve en yeni sıralamaları).
- **Açılamayan ya da eksik kalanlar:**
  - Steam yorum API'si mağaza sayfasına yönlendirdi; yorumlar topluluk sayfasından okundu.
  - Sayfa başına en çok 10 yorum geldi, "daha fazla" yüklenmedi; örneklem küçük.
  - CrazyGames ve itch.io oyunlarında yorum metni okunmadı, yalnız puan ve oy sayısı alındı.
  - Oturum süresini açıkça yazan kaynak yok.
  - Kamera ve toz/iz efekti hakkında hiçbir yorum bulunmadı (0 anma).
- Rakip oyunların hiçbiri oynanmadı. Aşağıdaki bilgiler mağaza sayfası ve yorumlardan.

## 2. Rakipler
| Ad | Platform, fiyat | Döngü / içerik | İlerleme | Puan / yorum |
|---|---|---|---|---|
| Zombie Driver HD | Steam, 5,79 $ | Üstten şehir; görev, yarış, sonsuz dalga arenası | 13 araç, silah ve yükseltme | %84 / 1.054 |
| Zombie Derby | Steam, 3,29 $ | Yandan yol, yakıtlı sürüş | 5 araç × 15 yükseltme | %84 / 105 |
| Road Redemption | Steam, 19,99 $; 4 kişi bölünmüş ekran | Motosiklet savaşı, roguelite | Kalıcı yükseltme ağacı | %83 / 10.943 |
| Death Road to Canada | Steam, 14,99 $; 4 kişi yerel | Rastgele yol macerası, yavaş zombi sürüsü | Karakter ve eşya | %95 / 6.465 |
| Drift Survivors | Steam, 1,99 $ | Üstten arena, drift hem hareket hem silah, patron | 6 araç, 5 pist | 7 yorum, puan yok |
| Drift Survivor (2023) | Steam, 1,99 $ | 2D piksel drift, mermi yağmuru, skor | belirtilmemiş | %95 / 24 |
| Zombie Drive Survivor | CrazyGames, ücretsiz | Ez, deneyim topla, 1/2/3 ile yükseltme seç | Para ile araç, 8 silah | 8,5 / 35.817 oy |
| Cars vs Zombies | CrazyGames, ücretsiz | Arena, dalga, çevre yıkımı | Garajda zırh, güç | 9,3 / 3.612 oy |
| Earn to Die: Zombie Ride | CrazyGames, ücretsiz | Ez, para kazan, aracı geliştir | Aşama aşama büyük araç | 9,0 / 18.988 oy |
| Drift Apocalypse | itch.io HTML5, kendi fiyatını ver | Üstten piksel çöl drifti, zombi ez, skor | belirtilmemiş | 4,4/5, 19 oy |

- Aynı ekranda iki kişi yalnız Road Redemption ve Death Road to Canada'da var.
- "Kor izi silah, ama sürüyü çeker ve kendi izin lastiği yakar" kuralına benzeyen bir oyun bulunamadı. Drift Survivors'ta drift silahtır; iz çekim ve risk kuralı yok.

## 3. Oyuncu yorumları (93 yorum, kaba sayım)
| Madde | Sayı | Kaynak |
|---|---|---|
| Övülen: kolay kontrol, hızlı eğlence, ucuz | ~22 | Zombie Driver HD, Zombie Derby, Death Road, Road Redemption |
| Övülen: yükseltme ve araç çeşidi, sürüyü ezmenin tatmini | ~15 | aynı oyunlar, Drift Survivors |
| Övülen: kaos, mizah, yerel ko-op | ~14 | Death Road (8), Road Redemption (4+) |
| Şikâyet: tekrar, sıkılma (özellikle tek kişi) | ~16 | Zombie Driver HD, Road Redemption, Zombie Derby, Death Road |
| Şikâyet: sürüş hissi ve fizik (drift sezgisel değil, takılma) | ~12 | Drift Survivors (3), Road Redemption (4), Zombie Driver HD (3) |
| Şikâyet: grind, kilitli araç, belirsiz zorluk | ~10 | Zombie Derby (7), Road Redemption |
| Çevrimiçi yok ya da gecikme | ~6 | Death Road, Road Redemption, Zombie Driver HD |
| İstenen: daha çok patron, araç, drift görevi | ~6 | Drift Survivors |
| Bırakma: 1-2 saatte "bitti" | ~8 | Zombie Derby, Zombie Driver HD |
| Bırakma: ilk patrondan sonra yoğunluk aşırı, arena kenarı belirsiz | 1 | Drift Survivor |
| Bırakma: ilk bölüm aşırı zor | ~3 | Zombie Derby |

Kısa alıntı (Death Road to Canada yorumu): "Online Multiplayer, when?"

## 4. Tasarım kararları (dersten karara)
1. **Sürüş hissi önce.** Kızıl Viraj'ın bisiklet modeli fiziği taşındı. Bu oyuna özel iki ekleme yapıldı:
   - Hafif el freni: kayarken hız korunuyor.
   - Kayma tutucu: kayma açısı ~0,55 radyanı geçince dönüş frenleniyor. Böylece Boşluk basılı tutulunca araç fırıl dönmüyor, uzun ve kontrollü kayıyor (test 4b).
2. **İki katlı ilerleme:**
   - Koşu içinde deneyim, seviye ve 3 karttan yükseltme (10 tür).
   - Koşular arasında **Atölye** (4 kalıcı geliştirme, 5'er seviye) ve toplam hurdayla açılan araçlar (Çakal 1200, Balyoz 3000).
   - Profil benzetiminde Atölye olmadan beceri fark etmiyordu: her profil 4-5. dakikada düşüyordu. Atölye eklenince sıradan profil ilk şafağı 45. dakikada gördü.
3. **İlk dakikalar yumuşak, zorluk okunur.**
   - Sürü ilk dakikada seyrek; koşucu 50 sn'den, iri 120 sn'den sonra geliyor; Dev 3. ve 6. dakikada.
   - Her dakikanın son 12 saniyesi "nefes" (doğma ¼).
   - Arena kenarı kalın kaya duvarı ve koyu zeminle belli.
4. **Tekrara karşı:**
   - Yenilikler: her dakika başı sürü dalgası, iki Dev patronu, yükseltme kartları, son iki dakikada şafak ışığı.
   - Aynı klavyede iki kişi: iki araç, ortak seviye; iki kişi düşünce oyun biter.
5. **Kendi kuralımız (BESINCI-GRUP §18):**
   - İz hem silah hem tehlike: kayarken arka tekerlerden kor izi düşer. Kor üstündeki düşmanı yakar (yaşla söner).
   - Sıcak iz yakındaki sürüyü kendine çeker (düşman hedefi izdir; araç 7 m'den yakınsa araç).
   - Kendi sıcak izinde kalan aracın lastiği ısınır. Isı dolunca lastik patlar: 3 sn tutuş %40 düşer ve 8 hasar alınır.
   - Dik geçmek güvenli (test: ısı 0,00); iz boyunca gitmek 2 sn'de patlatır (test).
6. **Efekt bütçesi toz ve ize** (BESINCI-GRUP dersi 4):
   - Kayarken iki tekerden büyük toz bulutu.
   - Kor izi: titreyen çekirdek ve toplamalı parıltı katmanı; sönünce 30 sn kalan kömür izi.
   - Izden yükselen kor parçacıkları.

## 5. Sanat yönü: "Kor gecesi"
- Gece çölü, alçak açılı mor ay ışığı ve soğuk dolgu. Sıcak tek renk korun turuncusu: oyunun dili "sıcak = tehlike ve güç".
- **Görünüş:**
  - Low-poly toon (3 basamaklı gölgeleme), kalın siluet çizgili araçlar.
  - Düşmanlar örneklenmiş, gözleri parlıyor (tür başına renk).
  - Far ışığı yere düşen demet ve zemin gölgelendiricisinde ışık havuzu.
  - Kum dalgası gölgelendiricisi, gren, kenar karartması.
  - Şafakta sis ve zemin pembeleşir.
- **Palet:** görünüm kodunda tek yer (`PAL`); CSS `:root` aynı tonlar. Gece #140f1f, kum #3b2d42 / #54404f, kor #ffb347 / #ff5a1f, hurda #6de0ff, metin #fff1e0.
- **Ölçülen kontrast (WCAG oranı):**
  - Gece zemin üstünde: metin 16,9; ikinci metin 10,2; kor 10,5; hurda 12,3; kırmızı 5,7.
  - Kum zemin üstünde: metin 8,5; ikinci metin 6,9.
  - Düğme yazısı: 8,4.

## 6. Ölçümler
- **Çekirdek testleri:** `node test/core.test.mjs` geçti.
  - Araç 2 sn'de 56 km/s; kayma izi oluşuyor ve kayma bitince duruyor.
  - Sönmüş iz yakmıyor; sıcak iz düşmanı çekiyor.
  - Kendi izinde 2 sn'de patlak; dik geçişte patlak yok.
  - Duran araca sürü zarar veriyor; hızlı araç yürüyeni eziyor, yavaş araç iriyi tek vuruşta ezemiyor.
  - Belirlenimcilik; iki oyuncu; yükseltme seçimi.
  - Atölyesi tam bot şafağı gördü; atölyesiz bot 6:10'da düştü.
  - Kaymayan bot kayan bottan az öldürüyor (947'ye 3894).
- **Tarayıcı (başsız Edge, 960x540):**
  - Konsol hatası 0. Menü, oyun, iki kişi, seviye seçimi ve sonuç ekranları görüntüyle denetlendi.
  - Kare hızı: menü ve erken oyun 60. 150-380 düşmanda 40-60 (ölçüm sırasında makine başka oturumlarla %77 yüklüydü; tekrarlanan ölçümler 40 ile 60 arasında değişti).
  - Kare başına JS: benzetim ~1,1 ms, görünüm ~1 ms, çizim gönderimi ~2 ms.
  - 3 sn 45'in altında kalınca çözünürlük kendiliğinden düşüyor.
- **Çekirdek hızı:** 360 düşmanda adım 0,3-0,5 ms. Kaya ızgarası, seyrek iz parçaları ve yarı sıklıkta yanma denetimi sayesinde başlangıçtaki 3 ms'den 5 kat hızlandı.
- **8 profil:** sonuçlar DEGERLENDIRME.md'de.

## 7. Yapılmayanlar
- Çevrimiçi yok.
- Taret / ikinci koltuk kipi yok; iki kişi iki ayrı araçla oynanıyor.
- Tuş atama yok; tek arena.

## 8. Test edilemeyenler
- Gerçek insan oyuncu.
- Ses: başsız tarayıcıda sesler kapalı, kulakla denenmedi.
- Oyun kolu ve dokunmatik düğmeler.
- Intel UHD'de kare hızı; ölçümler bu makinede.
- Rakip oyunlar oynanmadı.
