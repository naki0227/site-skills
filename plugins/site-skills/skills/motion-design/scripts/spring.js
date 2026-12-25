// 使い方: node scripts/spring.js --duration 0.35 --bounce 0.15            （Apple の決め方：長さと弾み）
//         node scripts/spring.js --stiffness 700 --ratio 0.9 [--mass 1]    （Material の決め方：硬さと減衰比）
//         node scripts/spring.js --stiffness 380 --damping 30 --mass 1 --velocity 1200 --distance 300
// ばねの4つの値を互いに言い換え、行き過ぎ・止まるまでの時間・いちばん速い所を計算し、CSS の linear() を書き出す。
// 運動の式：m·x'' = −k·(x − 目標) − c·x'。ω0 = √(k/m)、減衰比 ζ = c / (2√(k·m))。
// 長さと弾みからの換算は Apple（WWDC23 10158）：m = 1、k = (2π/長さ)²、ζ = 1 − 弾み（弾みが負なら 1/(1+弾み)）。
function params(o) {
  const mass = o.mass || 1; let k = o.stiffness, z = o.ratio;
  if (o.duration) { k = mass * (2 * Math.PI / o.duration) ** 2; const b = o.bounce || 0; z = b >= 0 ? 1 - b : 1 / (1 + b); }
  if (!(k > 0)) throw new Error('duration か stiffness が要る');
  if (z === undefined) z = o.damping !== undefined ? o.damping / (2 * Math.sqrt(k * mass)) : 1;
  if (z < 0) throw new Error('減衰比は 0 以上');
  const w = Math.sqrt(k / mass);
  return { mass, stiffness: k, damping: 2 * z * Math.sqrt(k * mass), ratio: z, omega: w, duration: 2 * Math.PI / w, bounce: z <= 1 ? 1 - z : 1 / z - 1 };
}
// 0→1 へ進むときの位置と速度。v0 は「進む距離の何倍／秒」（1200px/秒で 300px 動くなら 4）
function solve(p, v0 = 0) {
  const { omega: w, ratio: z } = p, x0 = -1; let f, g;
  if (z < 1 - 1e-6) { const d = w * Math.sqrt(1 - z * z), a = x0, b = (v0 + z * w * x0) / d; f = t => Math.exp(-z * w * t) * (a * Math.cos(d * t) + b * Math.sin(d * t)); g = t => Math.exp(-z * w * t) * ((b * d - z * w * a) * Math.cos(d * t) - (a * d + z * w * b) * Math.sin(d * t)); }
  else if (z <= 1 + 1e-6) { const b = v0 + w * x0; f = t => (x0 + b * t) * Math.exp(-w * t); g = t => (b - w * (x0 + b * t)) * Math.exp(-w * t); }
  else { const s = Math.sqrt(z * z - 1), r1 = -w * (z - s), r2 = -w * (z + s), b = (v0 - r1 * x0) / (r2 - r1), a = x0 - b; f = t => a * Math.exp(r1 * t) + b * Math.exp(r2 * t); g = t => a * r1 * Math.exp(r1 * t) + b * r2 * Math.exp(r2 * t); }
  return { value: t => 1 + f(t), velocity: g };
}
function stats(p, v0 = 0, eps = .001) {
  const s = solve(p, v0), dt = p.duration / 400; let end = 0, max = 1, tMax = null, peak = 0, tPeak = 0, t95 = null;
  const lim = 40 * p.duration / Math.max(.05, Math.min(1, p.ratio)); for (let t = 0; t <= lim; t += dt) { const x = s.value(t), v = s.velocity(t); if (x > max) { max = x; tMax = t; } if (Math.abs(v) > peak) { peak = Math.abs(v); tPeak = t; } if (t95 === null && x >= .95) t95 = t; if (Math.abs(x - 1) > eps) end = t; if (t - end > 4 * p.duration) break; }
  return { settle: end + dt, overshoot: Math.max(0, max - 1), tOvershoot: tMax, peakVelocity: peak, tPeak, t95 };
}
// 曲線を折れ線にする。誤差が tol 以下になる点だけ残す
function linear(p, v0 = 0, tol = .002) {
  const s = solve(p, v0), T = stats(p, v0).settle, n = 240, pts = Array.from({ length: n + 1 }, (_, i) => [i / n, i === n ? 1 : s.value(T * i / n)]); const keep = new Set([0, n]);
  const cut = (a, b) => { let m = 0, k = -1; for (let i = a + 1; i < b; i++) { const y = pts[a][1] + (pts[b][1] - pts[a][1]) * (i - a) / (b - a), e = Math.abs(pts[i][1] - y); if (e > m) { m = e; k = i; } } if (m > tol) { keep.add(k); cut(a, k); cut(k, b); } }; cut(0, n);
  const out = [...keep].sort((a, b) => a - b).map(i => { const y = +pts[i][1].toFixed(4); return i === 0 || i === n ? String(y) : `${y} ${+(pts[i][0] * 100).toFixed(1)}%`; }); return { css: `linear(${out.join(', ')})`, ms: Math.round(T * 1000) };
}
module.exports = { params, solve, stats, linear };
if (require.main === module) {
  const a = process.argv.slice(2), o = {}; for (let i = 0; i < a.length; i++) if (a[i].startsWith('--')) o[a[i].slice(2)] = +a[i + 1];
  let p; try { p = params(o); } catch (e) { console.error('usage: node scripts/spring.js --duration 秒 --bounce 0〜1 ｜ --stiffness k --ratio ζ ｜ --stiffness k --damping c --mass m  [--velocity px/秒 --distance px]\n' + e.message); process.exit(2); }
  const v0 = o.velocity && o.distance ? o.velocity / o.distance : 0, s = stats(p, v0), l = linear(p, v0), r = (x, n = 2) => +x.toFixed(n);
  console.log(`質量 ${r(p.mass)}・硬さ ${r(p.stiffness, 1)}・減衰 ${r(p.damping, 1)}（減衰比 ${r(p.ratio)}）＝ 長さ ${Math.round(p.duration * 1000)}ms・弾み ${r(p.bounce)}`);
  console.log(`95% まで ${Math.round(s.t95 * 1000)}ms・止まる（残り 0.1%）まで ${Math.round(s.settle * 1000)}ms・行き過ぎ ${r(s.overshoot * 100, 1)}%${o.distance ? `（${r(s.overshoot * o.distance, 1)}px）・いちばん速い所 ${Math.round(s.peakVelocity * o.distance)}px/秒` : ''}`);
  console.log(`\ntransition-duration: ${l.ms}ms;\ntransition-timing-function: ${l.css};`);
}
