# Kor İzi (18. Drift Kaçış) — durum (18 Ara 2026)

Tek `index.html`, three.js 0.160 (CDN). Üstten görünümlü araçla hayatta kalma: kay, arkanda kor izi bırak, sürüyü yak, şafağa (8 dakika) kadar dayan.

## Kural
- Kayarken (Boşluk ya da sert dönüş) arka tekerlerden **kor izi** düşer. Kor, üstündeki düşmanı yakar ve 4,5 sn'de söner (yükseltmeyle uzar).
- Sıcak iz yakındaki **sürüyü kendine çeker**.
- **Kendi sıcak izinde kalırsan** lastik ısınır, dolunca patlar: 3 sn tutuş düşer ve hasar alırsın. İzi dik kesmek güvenli.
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
**v0.1.0**. README satırı: "v0.1.0: ilk sürüm — kor izi kuralı, 4 düşman ve Dev patronu, 10 yükseltme, atölye, 3 araç, aynı klavyede iki kişi."

## Bilinen eksikler
- Tek arena.
- Atölye ~45. dakikada doluyor, sonrası için hedef yok.
- Taret kipi yok.
- Tuş atama yok.
- Ses kulakla denenmedi.

## Çevrimiçi (sonra)
- Oyun durumu `Game` içinde, girdiler `step(inputs)` ile ayrı; adım ve tohum belirlenimci.
- Eşler arası (WebRTC veri kanalı) yalnız girdiler ve yükseltme seçimi adım numarasıyla gönderilir, iki tarafta aynı oyun oynatılır. Sinyal sunucusu gerektiği için ilk sürümde yok.

## Yedek
`_yedek\drift-kacis_20261219-000424_ilk-surum.zip`
