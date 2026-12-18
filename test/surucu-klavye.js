// Klavye oyuncusu modeli: menüde Enter; oyunda botun istediğini dijital tuşlara çevirir (eşikli direksiyon, %8 geç tepki),
// kayma isteğinde Boşluk; yükseltme ekranında 1/2/3; sonuç ekranında R. Oyunun __inp kancası kullanılmaz, tuşlar gerçek CDP olayı.
// Çekirdekte s > 0 sağa döner: s > 0 → D, s < 0 → A.
(() => { const st = window.__stats || {}, g = window.__game, w = window;
  w.__kt = (w.__kt || 0) + 1;
  if (st.state === 'menu' || !g) return w.__kt % 20 === 2 ? { a: 'key', k: 'Enter' } : { now: true };
  if (st.state === 'choice') return { a: 'key', k: 'Digit' + (1 + (w.__kt % 3)) };
  if (st.state === 'result') return w.__kt % 30 === 0 ? { a: 'key', k: 'KeyR' } : { a: 'hold', down: [] };
  if (Math.random() < 0.08) return { a: 'hold', down: w.__last || [] };
  const c = g.cars[0], ai = Core.botInput(g, c, { drift: 0.6 }), d = [];
  if (ai.t > 0.5) d.push('KeyW'); else if (ai.b > 0.5) d.push('KeyS');
  if (ai.s > 0.25) d.push('KeyD'); else if (ai.s < -0.25) d.push('KeyA');
  if (ai.h) d.push('Space');
  w.__last = d; return { a: 'hold', down: d }; })()
