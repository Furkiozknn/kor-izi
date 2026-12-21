# Kor İzi — Değerlendirme (18 Aralık 2026, ilk prototip)

[ölçüm] koşturulmuş testin ya da benzetimin sonucudur. [yargı] benim değerlendirmemdir. [model] insan oyuncu yerine klavye modeli kullanıldığını gösterir. Rakip oyunlar oynanmadı; karşılaştırma mağaza sayfası ve yorumlara dayanır (REKABET.md).

## 0. Gerçekten çalıştırınca görülen davranış [ölçüm]
- **Tarayıcı (başsız Edge, 960x540):** konsol hatası 0.
  - Menü, tek kişi, iki kişi, seviye seçimi ve sonuç ekranı görüntüyle denetlendi. Yazılar okunuyor, menü 540 piksel yüksekliğe sığıyor.
- **Kare hızı:** menü ve erken oyun 60.
  - 150-380 düşmanda 40-60 arasında değişti. Ölçüm sırasında makine başka oturumlarla %77 yüklüydü.
  - Kare başına JS ~4 ms (benzetim ~1,1, görünüm ~1, çizim gönderimi ~2).
  - Düşük kare hızında çözünürlük kendiliğinden düşüyor.
- **Bot** (mükemmel girdi): atölyesi tamken şafağı gördü. Atölyesiz 6:10'da düştü; 3894 yakılan (3488 korla, 406 ezmeyle).
- **Kural etkisi:** aynı bot kaymadan oynayınca 3:11'de düştü, 947 yakılan. Kor izi gerçekten güç veriyor.
- **Risk:** kendi izi boyunca gitmek 2 sn'de lastiği patlatıyor; izi dik kesmek güvenli.
  - Profil benzetiminde patlak seyrek (koşu başına 0-2), çünkü model sürüye göre dönüyor, izine geri dönmüyor.
  - Gerçek oyuncunun ne sıklıkla patlatacağı bilinmiyor.
- **Direksiyon yönü:** gerçek A tuşu olayıyla araç sola döndü (h −0,43).
- **Gerçek klavye olaylarıyla model sürüş (150 sn):** 2:21 dayandı, 498 yakılan, seviye 5, gövde 73/100, konsol hatası 0. Oyun dışı kanca kullanılmadı; seviye kartları 1/2/3 tuşlarıyla seçildi.

## 1. Rakipler
Zombie Driver HD, Zombie Derby, Road Redemption, Death Road to Canada, Drift Survivors, Drift Survivor, Zombie Drive Survivor, Cars vs Zombies, Earn to Die: Zombie Ride, Drift Apocalypse. Ayrıntı REKABET.md §2-3.

## 2. Rakiplerle karşılaştırma (10 üzerinden) [yargı]
| Ölçüt | Kor İzi | Tarayıcı ortalaması (Zombie Drive Survivor, Cars vs Zombies, Drift Apocalypse) | Steam küçük (Zombie Driver HD, Drift Survivors) |
|---|---|---|---|
| Sürüş ve kayma hissi | 7 | 5 | 6 |
| Özgün kural (iz silah + tehlike) | 8 | 3 | 5 |
| İçerik (araç, düşman, arena) | 4 | 7 | 7 |
| İlerleme (koşu içi + atölye) | 6 | 7 | 7 |
| Görsel kimlik (kor gecesi, toz, iz) | 7 | 5 | 6 |
| Ses ve müzik | 5 | 5 | 6 |
| Aynı ekranda iki kişi | 7 | 1 | 2 |
| Patron ve olay çeşidi | 4 | 5 | 6 |
| Erişim (kurulumsuz, hafif, Türkçe) | 9 | 8 | 4 |

Genel: **6,3**. Güçlü yanları kural, iki kişi ve erişim. Zayıf yanları içerik genişliği: tek arena, 4 düşman, 2 patron.

## 3. Oynanış benzetimi: 8 profil [ölçüm, model]
Model: botun istediğini tepki gecikmesiyle dijital tuşa çevirir; kısa hatalar, kayma becerisi ve akıllı ya da rastgele seçim yapar. Atölyeyi kendisi alır. Komut: `node test/profil-sim.mjs`; sonuçlar `test/sonuc/profil-*.txt`.

| Profil | Oynanan | Koşu | İlk 3 koşu ort. | Şafak | İlk şafak | Atölye tam | Araç açılışı |
|---|---|---|---|---|---|---|---|
| Sıradan | 45 dk | 10 | 2,6 dk | 1 | 45. dk | 45. dk | Çakal 17,5 · Balyoz 25,2 |
| Acemi | 26 dk | 7 | 3,5 dk | 0 | — | — | Çakal 19,0 |
| Hırslı | 68 dk | 11 | 5,4 dk | 5 | 16. dk | 44. dk | Çakal 16,2 · Balyoz 21,1 |
| Hikâye | 22 dk | 6 | 2,6 dk | 0 | — | — | Çakal 14,1 · Balyoz 22,4 |
| Keşifçi (rastgele araç ve seçim) | 36 dk | 9 | 4,2 dk | 0 | — | — | Çakal 9,1 · Balyoz 17,1 |
| Yoğun | 93 dk | 16 | 4,5 dk | 5 | 30. dk | 38. dk | Çakal 8,5 · Balyoz 21,6 |
| Telefon | 16 dk | 5 | 2,7 dk | 0 | — | — | Çakal 13,6 |
| Yayıncı | 47 dk | 9 | 4,6 dk | 2 | 26. dk | 47. dk | Çakal 13,8 · Balyoz 26,3 |

Gözlemler:
- **Erken ilerleme:** her koşudan sonra en az bir atölye seviyesi alınıyor. Yani 2-6 dakikada bir yeni bir şey açılıyor.
- **Tavan:** atölye 38-47. dakikada doluyor. Ondan sonra yeni açılım yok; geriye rekor ve şafak sayısı kalıyor. Bu bir eksik: daha uzun hedef gerekiyor (zor kip, ikinci arena).
- **Acemi ve hikâye** profilleri 20-26 dakikada şafağı göremedi. İlk koşular 2-3,5 dakikada bitiyor.
- **Hikâye profilinin koşuları dalgalı** (1:58 ile 6:06 arası). Benzetimde ölüm, düşük beceriden çok sürünün araca yetişmesine bağlı.
- **Çakal** (ince zırh) açılınca ona geçen profiller kötüleşti. Araç seçiminin bir bedeli var; kart metni bunu söylüyor.

## 4. Profil puanları [yargı]
| Profil | Puan | Neden |
|---|---|---|
| Sıradan | 7 | Her koşu bir atölye adımı; şafak ~45. dakikada |
| Acemi | 5 | İlk koşular kısa; ilerleme var ama şafak uzak |
| Hırslı | 7 | 16. dakikada şafak; sonra hedef azalıyor |
| Hikâye | 4 | Hikâye yok; kısa koşular |
| Keşifçi | 6 | Üç araç ve 10 kart denemesi; tek arena |
| Yoğun | 6 | 38. dakikadan sonra yeni açılım yok |
| Telefon | 5 | Dokunmatik düğmeler var ama denenmedi; koşular kısa |
| Yayıncı | 7 | Kor ve toz görüntüsü, Dev patronu, iki kişi kaos |

## 2b. Varsayımsal harcama senaryosu
Oyunda mağaza yok, eklenmeyecek. Tablo yalnız "parayla hızlandırılsaydı ne değişirdi" sorusunun cevabı.

| | Bedava | Az harcayan (Balyoz'u hemen alır) | Bol harcayan (atölye ve araçlar tam) |
|---|---|---|---|
| İlk açılım | 1. koşu sonunda atölye 1 [ölçüm] | 0. dk Balyoz | 0. dk her şey |
| Tüm içerik | Sıradan profilde atölye ve araçlar 45. dakikada tam [ölçüm] | ~35-40. dk (atölye yine hurdaya bağlı) [yargı] | Hemen |
| Yeni bir şey açılmadan en uzun süre | Atölye dolana kadar bir koşu (2-8 dk) [ölçüm]; sonra sınırsız | Aynı | Baştan sınırsız |
| Oyun bitince kalan | Rekor süre, yakılan sayısı, şafak sayısı | Aynı | Aynı; ilk şafağı ilk koşuda görme ihtimali yüksek [yargı] |

Sonuç [yargı]: Atölye yaklaşık 45 dakikalık bir yol çiziyor. Satın alınsa oyunun bütün hedefi birkaç koşuya iner; bu yüzden ödeme eklenmemesi doğru.

## 5. Bilinen eksikler
- Tek arena; 4 düşman türü, 2 patron.
- Atölye dolunca 5 kor kademesi var (benzetimde 40–80 dk); 5. kademeden sonra hedef yok.
- Taret / ikinci koltuk kipi yok.
- Patlak riskinin gerçek oyuncuda ne sıklıkla yaşandığı bilinmiyor.

## 6. Yapılamayan testler
- Gerçek insan oyuncu.
- Ses (başsız tarayıcıda kapalı).
- Oyun kolu, dokunmatik.
- Intel UHD'de kare hızı.
- Rakip oyunları oynamak.

## Kademe ve kare hızı sonrası not (19.12.2026)
- Güçlü profiller (hırslı, yoğun, yayıncı) atölye dolduktan sonra 40–80 dk daha hedef buluyor; 120–158 dk'da kademe 5'e ulaşıyorlar [ölçüm, model].
- Bölüm 2'deki "İlerleme" puanı 6'dan 7'ye [yargı]; genel puan 6,3 → 6,4 [yargı].
- Kare hızı: başsız ölçümde görünüm maliyeti %35 azaldı; gerçek Chrome'daki düşüş burada yeniden üretilemedi. Zayıf cihaz için düşük kalite basamağı eklendi.

## Külyutan sonrası (19.12.2026)
- Bölüm 2'deki "İçerik" puanı 4 → 5 [yargı]: 5. düşman ve ilk kez iz dışında bir cevap (ezme) isteyen tehdit; tek arena ve 2 patron hâlâ zayıf. Genel puan 6,4 → 6,5 [yargı].
- Profil sonuçları DURUM.md "Yeni düşman: Külyutan" bölümünde.
