// Kor İzi çekirdek testleri: node test/core.test.mjs
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const C = globalThis.Core, DT = C.DT, t0 = Date.now();
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('HATA: ' + m); } };
const run = (g, sec, inpFn, pick) => { const by = { iz: 0, ezme: 0 }; for (let i = 0; i < sec * 60 && !g.over; i++) { g.step(g.cars.map(c => inpFn(g, c))); for (const e of g.events) if (e.t === 'kill') by[e.by]++; if (g.choice) g.choose(pick ? pick(g) : 0); } return by; };

// 1) Araç: düz yolda hızlanır, el freniyle kayar ve iz bırakır, kayma bitince iz durur
{
  const g = new C.Game({ cars: [0], seed: 1 }); g.spawnRate = () => 0; g.bosses = [];
  for (let i = 0; i < 120; i++) g.step([{ t: 1, b: 0, s: 0, h: 0 }]);
  const v = g.cars[0].speed(); ok(v > 15, 'araç hızlanmıyor (' + v.toFixed(1) + ')'); ok(g.tHead === 0, 'düz giderken iz bıraktı');
  for (let i = 0; i < 50; i++) g.step([{ t: 0.7, b: 0, s: 1, h: 1 }]);
  ok(g.tHead > 8, 'kayarken iz yok (' + g.tHead + ')');
  const n = g.tHead; for (let i = 0; i < 60; i++) g.step([{ t: 0.5, b: 0, s: 0, h: 0 }]); const n2 = g.tHead; for (let i = 0; i < 60; i++) g.step([{ t: 0.5, b: 0, s: 0, h: 0 }]); ok(g.tHead === n2, 'kayma bitince iz sürüyor');
  console.log(`araç: 2 sn'de ${(v * 3.6).toFixed(0)} km/s, kayma izi ${n} parça`);
}
// 2) İz hasar verir ve yaşlanınca söner
{
  const g = new C.Game({ cars: [0], seed: 2 }); g.spawnRate = () => 0; g.bosses = []; g.rocks = [];
  g.addTrail(20, -5, 20, 5, 0); const i = g.spawn(0, 20, 0); g.cars[0].x = -100;
  for (let k = 0; k < 60; k++) g.step([{ t: 0, b: 1, s: 0, h: 0 }]);
  ok(!g.f.alive[i], 'kor izi düşmanı öldürmedi');
  const g2 = new C.Game({ cars: [0], seed: 2 }); g2.spawnRate = () => 0; g2.bosses = []; g2.rocks = []; g2.cars[0].x = -100;
  g2.addTrail(20, -5, 20, 5, 0); for (let k = 0; k < 60 * 6; k++) g2.step([{ t: 0, b: 1, s: 0, h: 0 }]);
  const j = g2.spawn(0, 20, 0); for (let k = 0; k < 60; k++) g2.step([{ t: 0, b: 1, s: 0, h: 0 }]);
  ok(g2.f.alive[j], 'sönmüş iz hâlâ yakıyor');
}
// 3) Sıcak iz sürüyü çeker: araç uzaktayken düşman ize yürür
{
  const g = new C.Game({ cars: [0], seed: 3 }); g.spawnRate = () => 0; g.bosses = []; g.rocks = [];
  g.cars[0].x = 0; g.cars[0].z = 0; const i = g.spawn(0, 40, 0); for (let k = 0; k < 30; k++) g.addTrail(30, -6 + k * 0.4, 30, -5.6 + k * 0.4, 0);
  const d0 = Math.hypot(g.f.x[i] - 30, g.f.z[i]); for (let k = 0; k < 60 * 1.5; k++) g.step([{ t: 0, b: 1, s: 0, h: 0 }]);
  ok(!g.f.alive[i] || Math.hypot(g.f.x[i] - 30, g.f.z[i]) < d0 - 3, 'düşman ize çekilmedi');
}
// 4) Kendi sıcak izinde kalmak lastiği ısıtır ve patlatır; kısa geçiş patlatmaz
{
  const mk = () => { const g = new C.Game({ cars: [0], seed: 4 }); g.spawnRate = () => 0; g.bosses = []; g.rocks = []; for (let k = 0; k < 150; k++) g.addTrail(k * 0.8, 0, k * 0.8 + 0.8, 0, 0); for (let k = 0; k < 40; k++) g.step([{ t: 0, b: 1, s: 0, h: 0 }]); const c = g.cars[0]; c.x = 2; c.z = 0; c.h = 0; c.vf = 10; return g; };
  const g = mk(); let burst = 0; for (let k = 0; k < 60 * 4 && !burst; k++) { g.step([{ t: 0.15, b: 0, s: 0, h: 0 }]); for (const e of g.events) if (e.t === "burst") burst++; }
  ok(burst > 0, 'kendi izinde gitmek lastiği patlatmadı (ısı ' + g.cars[0].heat.toFixed(2) + ')');
  const g2 = mk(); g2.cars[0].h = Math.PI / 2; g2.cars[0].x = 30; g2.cars[0].z = -10; let b2 = 0; for (let k = 0; k < 90; k++) { g2.step([{ t: 1, b: 0, s: 0, h: 0 }]); for (const e of g2.events) if (e.t === 'burst') b2++; }
  ok(b2 === 0 && g2.cars[0].heat < 0.3, 'izi dik kesmek patlattı');
  console.log(`kendi izi: ${(g.t - 40 / 60).toFixed(1)} sn'de patlak; dik geçiş ısısı ${g2.cars[0].heat.toFixed(2)}`);
}
// 4b) Sürekli el freniyle daire: kayma tutucu dönmeyi engeller, hız korunur
{
  const g = new C.Game({ cars: [0], seed: 4 }); g.spawnRate = () => 0; g.bosses = []; g.rocks = [];
  for (let k = 0; k < 90; k++) g.step([{ t: 1, b: 0, s: 0, h: 0 }]); for (let k = 0; k < 300; k++) g.step([{ t: 1, b: 0, s: 1, h: 1 }]);
  ok(g.cars[0].speed() > 9 && Math.abs(g.cars[0].slipR) < 0.8, 'uzun kayma sürdürülemiyor');
}
// 4c) Kor çemberi: kayarak kapanan iz içindeki sürüyü yakar, dışındakine ve külyutana dokunmaz
{
  const g = new C.Game({ cars: [0], seed: 4 }); g.spawnRate = () => 0; g.bosses = []; g.rocks = []; const c = g.cars[0]; let n = 0, ic = -1, dis = -1, kul = -1, iri = -1;
  for (let k = 0; k < 60 * 14 && !n; k++) { g.step([{ t: 1, b: 0, s: k > 60 ? 1 : 0, h: 0 }]);
    if (k === 60 * 3) { const P = c.ring; ok(P.length > 10, 'çember çizgisi tutulmadı'); }
    for (const e of g.events) if (e.t === 'ring') n++;
    if (ic < 0 && c.ring && c.ring.length > 40) { let x = 0, z = 0; for (const p of c.ring) { x += p[0] / c.ring.length; z += p[1] / c.ring.length; } ic = g.spawn(0, x, z); iri = g.spawn(2, x + 1, z + 1); kul = g.spawn(4, x - 1, z); dis = g.spawn(0, x + 60, z); g.f.v0 = g.f.hp[iri]; } }
  ok(n === 1, 'kor çemberi kapanmadı'); ok(!g.f.alive[ic] || g.f.hp[ic] <= 0, 'çemberin içi yanmadı'); ok(g.f.alive[dis] && g.f.hp[dis] > 0, 'çemberin dışı yandı'); ok(g.f.alive[kul], 'külyutan çemberde öldü'); ok(g.f.hp[iri] < g.f.v0, 'iri zarar görmedi');
  console.log(`kor çemberi: ${g.t.toFixed(1)}. sn'de kapandı`);
}
// 5) Yavaşken pençe hasarı, hızlıyken ezme
{
  const g = new C.Game({ cars: [0], seed: 5 }); g.spawnRate = () => 0; g.bosses = []; g.rocks = [];
  for (let k = 0; k < 8; k++) g.spawn(0, -4 + 1.6 * Math.cos(k * 0.8), 1.6 * Math.sin(k * 0.8));
  const hp0 = g.cars[0].hp; for (let k = 0; k < 120; k++) g.step([{ t: 0, b: 1, s: 0, h: 0 }]);
  ok(g.cars[0].hp < hp0 - 5, 'duran araca sürü zarar vermiyor');
  const g2 = new C.Game({ cars: [0], seed: 5 }); g2.spawnRate = () => 0; g2.bosses = []; g2.rocks = [];
  g2.cars[0].h = 0; g2.cars[0].vf = 25; const i = g2.spawn(0, 12, 0); for (let k = 0; k < 40; k++) g2.step([{ t: 1, b: 0, s: 0, h: 0 }]);
  ok(!g2.f.alive[i], 'hızlı araç yürüyeni ezmedi');
  const g3 = new C.Game({ cars: [0], seed: 5 }); g3.spawnRate = () => 0; g3.bosses = []; g3.rocks = [];
  g3.cars[0].h = 0; g3.cars[0].vf = 9; const j = g3.spawn(2, 8, 0); for (let k = 0; k < 40; k++) g3.step([{ t: 0, b: 0, s: 0, h: 0 }]);
  ok(g3.f.alive[j], 'yavaş araç iriyi tek vuruşta ezdi');
}
// 6) Tam koşu: botla 8 dk; ölüm kaynakları (iz ve ezme ikisi de önemli), seviye, belirlenimcilik
{
  const mk = () => new C.Game({ cars: [0], seed: 11 }), mkF = () => new C.Game({ cars: [0], seed: 11, atolye: { govde: 5, kor: 5, motor: 5, miknatis: 5 } });
  const a = mk(), byA = run(a, C.WIN_T + 2, (g, c) => C.botInput(g, c, { drift: 0.6 }));
  const b = mk(), byB = run(b, C.WIN_T + 2, (g, c) => C.botInput(g, c, { drift: 0.6 }));
  ok(a.kills === b.kills && a.t === b.t, 'oyun belirlenimci değil');
  ok(byA.iz > 0.25 * a.kills, 'kor izi öldürmelerin çeyreğinden az (' + byA.iz + '/' + a.kills + ')');
  ok(byA.ezme > 0.05 * a.kills, 'ezme çok az');
  const f = mkF(); run(f, C.WIN_T + 2, (g, c) => C.botInput(g, c, { drift: 0.6 }));
  // tek tohum rastgeleliğe çok duyarlı: atölyenin etkisi 3 tohumun ortalamasıyla sınanır
  { let tA = 0, tF = 0; for (const sd of [31, 41, 51]) { const g0 = new C.Game({ cars: [0], seed: sd }), g5 = new C.Game({ cars: [0], seed: sd, atolye: { govde: 5, kor: 5, motor: 5, miknatis: 5 } });
      run(g0, C.WIN_T + 2, (g, c) => C.botInput(g, c, { drift: 0.6 })); run(g5, C.WIN_T + 2, (g, c) => C.botInput(g, c, { drift: 0.6 })); tA += g0.t; tF += g5.t; }
    ok(tF > tA, 'tam atölye ortalamada uzun dayanma kazandırmadı'); console.log(`3 tohum ortalaması: atölye yok ${C.fmtTime(tA / 3)}, tam ${C.fmtTime(tF / 3)}`); }
  console.log(`bot, atölye tam: ${f.won ? 'ŞAFAK' : 'düştü ' + C.fmtTime(f.t)}, öldürme ${f.kills}, seviye ${f.level}`);
  console.log(`bot 8 dk (atölye yok): süre ${C.fmtTime(a.t)}, ${a.won ? 'ŞAFAK (kazandı)' : 'düştü'}, can ${a.cars[0].hp.toFixed(0)}, öldürme ${a.kills} (iz ${byA.iz}, ezme ${byA.ezme}), seviye ${a.level}, en çok canlı düşman ${a.NF}`);
  // izsiz (el freni yok) bot: iz kuralının etkisi
  const c = mk(), byC = run(c, C.WIN_T + 2, (g, k) => C.botInput(g, k, { drift: 0 }));
  console.log(`izsiz bot: süre ${C.fmtTime(c.t)}, ${c.won ? 'kazandı' : 'düştü'}, öldürme ${c.kills} (iz ${byC.iz}, ezme ${byC.ezme}), seviye ${c.level}`);
  ok(a.kills > c.kills, 'kayan bot kaymayan bottan az öldürüyor');
}
// 7) İki oyuncu: iki araç, ortak seviye, ikisi de düşünce oyun biter
{
  const g = new C.Game({ cars: [0, 2], seed: 12 }); const by = run(g, 120, (gg, c) => C.botInput(gg, c, { drift: 0.5, dir: c.idx ? -1 : 1 }));
  ok(g.cars.length === 2 && g.level > 1, 'iki oyunculu oyun ilerlemiyor');
  console.log(`iki oyuncu 2 dk: öldürme ${g.kills}, seviye ${g.level}, can ${g.cars.map(c => c.hp.toFixed(0)).join('/')}`);
}
// 8) Yükseltme seçimi tutarlı
{
  const g = new C.Game({ cars: [0], seed: 13 }); g.choice = g.offer(); ok(g.choice.length === 3 && new Set(g.choice).size === 3, 'yükseltme önerisi bozuk');
  const id = g.choice[0]; g.choose(0); ok(id === 'tamir' || g.up[id] === 1, 'seçim uygulanmadı');
}
// 9) Kor kademesi: sürü canı ve hızı artar, hurda artar; tam atölyeli bot kademelerde nereye kadar dayanıyor
{
  const g0 = new C.Game({ cars: [0], seed: 14 }), g3 = new C.Game({ cars: [0], seed: 14, kademe: 3 }), g9 = new C.Game({ cars: [0], seed: 14, kademe: 9 });
  ok(g9.kad === C.KADEME_MAX, 'kademe üst sınırı yok');
  const i0 = g0.spawn(0, 50, 50), i3 = g3.spawn(0, 50, 50);
  ok(Math.abs(g3.f.hp[i3] / g0.f.hp[i0] - C.kademeHp(3)) < 1e-6, 'kademe canı uygulanmadı');
  ok(g3.spawnRate() > g0.spawnRate() * 1.25, 'kademe doğma hızı uygulanmadı');
  const res = [];
  for (const k of [1, 3, 5]) { const f = new C.Game({ cars: [0], seed: 11, kademe: k, atolye: { govde: 5, kor: 5, motor: 5, miknatis: 5 } }); run(f, C.WIN_T + 2, (gg, c) => C.botInput(gg, c, { drift: 0.6 })); res.push(`k${k} ${f.won ? 'ŞAFAK' : C.fmtTime(f.t)} hurda ${Math.round(f.scrap)}`); }
  console.log('tam atölyeli bot, kademeler: ' + res.join(' · '));
}
// 10) Külyutan: kor izinde yanmaz, izi söndürür, ezilerek ölür; 150 sn'den sonra gelir
{
  const g = new C.Game({ cars: [0], seed: 15 }); g.spawnRate = () => 0; g.bosses = []; g.rocks = []; g.cars[0].x = -100;
  for (let z = -10; z < 10; z += 1) g.addTrail(20, z, 20, z + 1, 0);
  const i = g.spawn(4, 20, -12); let ev = g.events.some(e => e.t === 'kulyutan');
  for (let k = 0; k < 60 * 3; k++) { g.step([{ t: 0, b: 1, s: 0, h: 0 }]); if (g.events.some(e => e.t === 'kulyutan')) ev = true; }
  ok(g.f.alive[i], 'külyutan kor izinde yandı'); ok(ev, 'külyutan ilk görünüş olayı yok');
  let hot = 0; for (let k = 0; k < g.tHead; k++) if (g.heatAt(k) > 0) hot++;
  ok(g.doused > 0, 'külyutan izi söndürmedi'); console.log(`külyutan: 3 sn'de ${g.doused} parça söndürdü, ${hot} sıcak parça kaldı`);
  const g2 = new C.Game({ cars: [0], seed: 16 }); g2.spawnRate = () => 0; g2.bosses = []; g2.rocks = [];
  g2.cars[0].h = 0; g2.cars[0].vf = 30; const j = g2.spawn(4, 8, 0); for (let k = 0; k < 40; k++) g2.step([{ t: 1, b: 0, s: 0, h: 0 }]);
  ok(!g2.f.alive[j], 'hızlı araç külyutanı ezmedi');
  const g3 = new C.Game({ cars: [0], seed: 17 }); let n4 = 0, nAll = 0; g3.t = 170; for (let k = 0; k < 3000; k++) { const ty = g3.waveType(); nAll++; if (ty === 4) n4++; } ok(n4 === 0, '180 sn öncesi külyutan geldi');
  g3.t = 400; n4 = 0; for (let k = 0; k < 3000; k++) if (g3.waveType() === 4) n4++; ok(n4 > 15, 'geç oyunda külyutan yok'); console.log(`külyutan payı 400. sn: %${(n4 / 30).toFixed(1)}`);
}
// 11) Petrol Sahası: birikintiler oluşur, sıcak iz tutuşturur, içindeki yanar, sonra kurur; düz sahada birikinti yok
{
  ok(new C.Game({ cars: [0], seed: 18 }).pools.length === 0, 'çöl sahasında birikinti var');
  const g = new C.Game({ cars: [0], seed: 18, saha: 1 }); g.spawnRate = () => 0; g.bosses = []; g.rocks = [];
  ok(g.pools.length > 60, 'birikinti az: ' + g.pools.length);
  g.pools = g.pools.slice(0, 2); const [p, q] = g.pools; q.x = p.x + 60; q.z = p.z; g.cars[0].x = p.x - 40; g.cars[0].z = p.z;
  const i = g.spawn(0, p.x, p.z), wait = n => { for (let k = 0; k < n * 60; k++) { g.f.x[i] = p.x; g.f.z[i] = p.z; g.step([{ t: 0, b: 1, s: 0, h: 0 }]); } };
  wait(1); ok(p.st === 0 && g.f.alive[i], 'iz yokken tutuştu');
  g.addTrail(p.x - 1, p.z, p.x + 1, p.z, 0); wait(1.2); ok(p.st === 2, 'sıcak iz tutuşturmadı, durum ' + p.st); ok(q.st === 0, 'uzak birikinti de tutuştu');
  wait(C.PETROL.yan - 1); ok(!g.f.alive[i], 'içindeki düşman yanmadı'); wait(2); ok(p.st === 3, 'yanınca kurumadı, durum ' + p.st);
  wait(C.PETROL.kuru + 1); ok(p.st === 0, 'kuruyan birikinti dolmadı, durum ' + p.st); console.log('petrol: tutuştu, yaktı, kurudu, yeniden doldu');
}
// market: kurtarma bir kez, kor bombası yakındakini yakar, erken yükseltme geceyi seçimle açar
{
  const g = new C.Game({ cars: [0], seed: 5, kurtar: 1, bomba: 1, erken: true }), c = g.cars[0]; ok(g.choice && g.choice.length === 3 && g.level === 1, 'erken yükseltme gelmedi'); ok(g.choose(0) && !g.choice, 'erken seçim');
  const i = g.spawn(0, c.x + 6, c.z), u = g.spawn(0, c.x + 60, c.z); ok(g.bombaAt(0) && !g.bombaAt(0), 'bomba bir kez atılmalı'); g.step([]); ok(g.events.some(e => e.bomba), 'bomba olayı gelmedi'); ok(!g.f.alive[i] && g.f.hp[u] > 0, 'bomba alanı yanlış');
  g.hitCar(c, 1e4, 'iz'); ok(c.alive && Math.abs(c.hp - c.maxHp * 0.4) < 1e-6 && g.events.some(e => e.t === 'kurtar'), 'tamir takımı kurtarmadı'); g.hitCar(c, 1e4, 'iz'); ok(g.neden === 'iz', 'ölüm nedeni tutulmadı: ' + g.neden); ok(!c.alive, 'ikinci kez kurtardı');
  ok(new C.Game({ cars: [0], seed: 5 }).bombaAt(0) === false, 'marketsiz bomba'); console.log('market: kurtarma, bomba, erken yükseltme');
}
console.log(`${fails === 0 ? 'TÜM TESTLER GEÇTİ' : fails + ' HATA'}  (${((Date.now() - t0) / 1000).toFixed(1)} sn)`);
process.exitCode = fails ? 1 : 0;
