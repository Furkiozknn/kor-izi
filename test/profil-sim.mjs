// 8 oyuncu profili: klavye insanı modeli (tepki gecikmesi, dijital direksiyon, kısa hatalar, kayma becerisi, yükseltme seçimi).
// Her profil verilen oyun dakikası boyunca art arda koşu oynar; hurda birikir, araç açılınca ona geçer.
// node test/profil-sim.mjs [profil] [dakika]   → sonuç test/sonuc/profil-<ad>.txt (profil verilmezse hepsi sırayla)
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const C = globalThis.Core, DT = C.DT;
const PROFILES = {
  sıradan: { gec: 0.28, esik: 0.3, hata: 0.06, kay: 0.5, akil: 0.5, dk: 40 },
  acemi: { gec: 0.4, esik: 0.4, hata: 0.14, kay: 0.2, akil: 0.2, dk: 25 },
  hırslı: { gec: 0.2, esik: 0.2, hata: 0.03, kay: 0.8, akil: 0.9, dk: 60 },
  hikâye: { gec: 0.45, esik: 0.45, hata: 0.18, kay: 0.1, akil: 0.3, dk: 20 },
  keşifçi: { gec: 0.3, esik: 0.3, hata: 0.08, kay: 0.5, akil: 0.0, dk: 35, rastgeleArac: true },
  yoğun: { gec: 0.22, esik: 0.22, hata: 0.04, kay: 0.7, akil: 0.8, dk: 90 },
  telefon: { gec: 0.38, esik: 0.35, hata: 0.1, kay: 0.4, akil: 0.4, dk: 15 },
  yayıncı: { gec: 0.25, esik: 0.25, hata: 0.05, kay: 0.7, akil: 0.6, dk: 45 },
};
// akıllı seçim sırası: kor izini güçlendiren ve hayatta tutanlar önce
const PREF = ['izisi', 'izsure', 'zirh', 'tamir', 'motor', 'izgen', 'tampon', 'tutus', 'soguk', 'miknatis'];
function human(P, rnd) {
  let q = [], cur = { t: 0, b: 0, s: 0, h: 0 }, steer = 0, errT = 0, errDir = 0;
  return (g, c) => {
    const want = C.botInput(g, c, { drift: P.kay, orbit: 12 + rnd() * 6 });
    q.push({ at: g.t + P.gec * (0.7 + rnd() * 0.6), w: want });
    while (q.length && q[0].at <= g.t) cur = q.shift().w;
    if (errT > 0) errT -= DT; else if (rnd() < P.hata * DT * 10) { errT = 0.15 + rnd() * 0.3; errDir = rnd() < 0.5 ? -1 : 1; }
    const dir = errT > 0 ? errDir : Math.abs(cur.s) > P.esik ? Math.sign(cur.s) : 0;
    steer = C.keySteer(steer, dir);
    return { t: cur.t > 0.5 ? 1 : 0, b: cur.b > 0.5 ? 1 : 0, s: steer, h: cur.h && rnd() < 0.5 + P.kay * 0.5 ? 1 : 0 };
  };
}
function playProfile(name) {
  const P = PROFILES[name], rnd = C.mulberry32(name.length * 977 + 13);
  const minutes = +process.argv[3] || P.dk; let played = 0, hurda = 0, cuzdan = 0, run = 0; const at = { govde: 0, kor: 0, motor: 0, miknatis: 0 }; const out = [], unlock = {}, kadT = {}; let firstWin = null, best = 0, kad = 0;
  while (played < minutes * 60) {
    run++;
    const owned = C.CARS.map((c, i) => i).filter(i => hurda >= C.CARS[i].acil);
    const ci = P.rastgeleArac ? owned[Math.floor(rnd() * owned.length)] : owned.includes(2) ? 2 : (rnd() < 0.5 ? owned[owned.length - 1] : 0);
    const g = new C.Game({ cars: [ci], seed: 1000 + run * 31 + name.length, atolye: at, kademe: kad }), drive = human(P, rnd), by = { iz: 0, ezme: 0 };
    let burst = 0;
    while (!g.over) {
      g.step([drive(g, g.cars[0])]);
      for (const e of g.events) { if (e.t === 'kill') by[e.by]++; if (e.t === 'burst') burst++; }
      if (g.choice) { let k = 0; if (rnd() < P.akil) { let bi = 99; g.choice.forEach((id, j) => { const r = PREF.indexOf(id); if (r < bi) { bi = r; k = j; } }); } else k = Math.floor(rnd() * g.choice.length); g.choose(k); }
    }
    played += g.t; const earned = Math.round(g.scrap) + (g.won ? 300 : 0); hurda += earned; cuzdan += earned;
    // atölye: akıllı profil gövde ve koru önce, diğerleri en ucuzu alır
    for (;;) { const opts = C.ATOLYE.filter(a => at[a.id] < a.max && C.atolyeCost(at[a.id]) <= cuzdan); if (!opts.length) break; const pickA = rnd() < P.akil ? opts.sort((a, b) => ['govde', 'kor', 'motor', 'miknatis'].indexOf(a.id) - ['govde', 'kor', 'motor', 'miknatis'].indexOf(b.id) + (at[a.id] - at[b.id]) * 2)[0] : opts.sort((a, b) => C.atolyeCost(at[a.id]) - C.atolyeCost(at[b.id]))[0]; cuzdan -= C.atolyeCost(at[pickA.id]); at[pickA.id]++; } best = Math.max(best, g.t);
    if (g.won && firstWin == null) firstWin = played / 60;
    const kNow = kad; if (g.won && kad === g.kad && kad < C.KADEME_MAX) { kad++; kadT[kad] = (played / 60).toFixed(1); }
    C.CARS.forEach((c, i) => { if (i && unlock[c.ad] == null && hurda >= c.acil) unlock[c.ad] = (played / 60).toFixed(1); });
    out.push(`  koşu ${run} (${C.CARS[ci].ad}, k${kNow}): ${C.fmtTime(g.t)} ${g.won ? 'ŞAFAK' : 'düştü'}, yakılan ${g.kills} (kor ${by.iz}, ezme ${by.ezme}), seviye ${g.level}, patlak ${burst}, +${earned} hurda → ${hurda}, atölye ${Object.values(at).join('/')}`);
  }
  const head = `${name}: ${run} koşu, ${(played / 60).toFixed(1)} dk; en uzun ${C.fmtTime(best)}; ilk şafak ${firstWin == null ? 'yok' : firstWin.toFixed(1) + '. dk'}; araç açılışı ${Object.entries(unlock).map(([k, v]) => k + ' ' + v + '. dk').join(', ') || 'yok'}; kademe ${kad} (açılış ${Object.entries(kadT).map(([k, v]) => k + ':' + v).join(' ') || 'yok'})`;
  return head + '\n' + out.join('\n');
}
const names = process.argv[2] ? [process.argv[2]] : Object.keys(PROFILES);
fs.mkdirSync(new URL('./sonuc/', import.meta.url), { recursive: true });
for (const n of names) { const r = playProfile(n); console.log(r); fs.writeFileSync(new URL('./sonuc/profil-' + n + '.txt', import.meta.url), r + '\n'); }
