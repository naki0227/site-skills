// ページに入れて使う、「物が材質らしく動く」部品（ブラウザ用。ほかに何も要らない）。手本：examples/parfait-stand/index.html
//   const m = liveMaterial();                                    // 「動きを減らす」設定では null を返す。null なら止まった絵のまま見せる
//   m.drip(svg, { limit: 1 });                                   // <svg><path fill="色" d="止まった形"/></svg> の上の縁から、ねばる物が垂れてしずくが落ちる
//   m.wave(path, { points: 9, amount: .34 });                    // 層の上の縁。スクロールの勢いで縦に波打ち、行き過ぎて戻る（viewBox は 0 0 1440 高さ）
//   m.flood(box, node, x, y);                                    // box の背景を、(x, y) から広がる円で node に塗り変える（押した所・物が当たった所から）
//   const p = m.player({ stage, buttons: [大きなボタン, 帯のボタン], range, length: 15, draw(p, dt) {} });   // 物語は再生ボタンで見せる。p は 0〜1
//   m.kick(.8);                                                  // 物が当たったときに、波とクリームを揺らす
//   m.stop(true);                                                // 全部止める（動き続ける物がある画面には、止めるボタンを必ず置く）
// 決まり：縦のスクロールで動かすのは縦だけ（ユーザーの言葉、2026-12-25）。左右・傾き・章の固定は、スクロールに結びつけない。確かめるのは scripts/vertical.js。
function liveMaterial() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), rnd = (a, b) => a + Math.random() * (b - a);
  const slosh = { x: 0, v: 0 }, seen = new Set(), jobs = [];
  let still = false, time = 0, last = performance.now(), lastY = scrollY;
  // 見えている物だけ動かす
  const io = new IntersectionObserver(es => es.forEach(e => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))), { rootMargin: '60px' });
  const add = (el, run) => { io.observe(el); jobs.push({ el, run }); };
  const frame = now => {
    requestAnimationFrame(frame);
    const dt = Math.min(.033, (now - last) / 1000), dy = scrollY - lastY; last = now; lastY = scrollY;
    if (!still) time += dt;
    slosh.v += clamp(dy, -90, 90) * .055;
    for (let i = 0; i < 2; i++) { slosh.v += (-78 * slosh.x - 3.4 * slosh.v) * dt / 2; slosh.x += slosh.v * dt / 2; }   // 約1.4Hz、減衰比 .19
    slosh.x = clamp(slosh.x, -1, 1);
    jobs.forEach(j => { if (seen.has(j.el)) j.run(dt); });
  };
  requestAnimationFrame(frame);

  function wave(path, { points = 9, amount = .34, idle = .07 } = {}) {
    const svg = path.ownerSVGElement, h = svg.viewBox.baseVal.height, base = Array.from({ length: points + 1 }, () => rnd(.3, .7)), seed = rnd(0, 6), st = 1440 / points;
    add(svg, () => {
      const f = i => clamp(h * (base[i] + slosh.x * amount * Math.sin(i * 1.25 + seed) + idle * Math.sin(time * 1.3 + i * 1.7 + seed)), 2, h - 2).toFixed(1);
      let y = f(0), d = `M0 ${h + 2} V${y}`;
      for (let i = 1; i <= points; i++) { const z = f(i), m = ((i - .5) * st).toFixed(0); d += ` C${m} ${y} ${m} ${z} ${(i * st).toFixed(0)} ${z}`; y = z; }
      path.setAttribute('d', `${d} V${h + 2} Z`);
    });
  }

  // ゆっくり伸び、重くなると首が細り、しずくが離れて縮む。1滴のあとは 2.4 秒あける（続けて出すと、棒のようにつながって見える）
  function drip(svg, { limit = 1, edge, count } = {}) {
    const path = svg.querySelector('path'); let w = 0, h = 0, e = 0, ds = [], drops = [];
    const goal = long => h * limit * (long ? rnd(.65, .95) : rnd(.16, .5));
    const setup = () => {
      w = svg.clientWidth; h = svg.clientHeight; if (!w || !h) return; svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('preserveAspectRatio', 'none'); e = edge || (w < 600 ? 16 : 30);
      const n = count || (w < 600 ? 5 : 8), k = w < 600 ? 26 : Math.max(34, w * .03);
      ds = Array.from({ length: n }, (_, i) => ({ x: (i + .5 + rnd(-.24, .24)) * w / n, w: k * rnd(.5, 1.5), l: 0, v: 0, to: goal(i % 3 === 1), sp: rnd(.35, .9), wait: rnd(0, 1.4), cut: -9 })); drops = [];
    };
    add(svg, dt => {
      if (still) return; if (w !== svg.clientWidth) setup(); if (!w || !h) return;
      let d = `M-4 -4 V${e}`; const p = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
      ds.forEach(q => {
        if (q.wait > 0) q.wait -= dt; else { q.v += ((q.to - q.l) * q.sp * 1.6 - q.v * 1.9 + Math.max(0, slosh.v) * 6) * dt; q.l += q.v * dt; }
        if (q.l > q.to * .93 && q.v >= 0 && q.wait <= 0 && time - q.cut > 2.4) { q.cut = time; drops.push({ x: q.x, y: e + q.l - q.w * .45, v: 40, r: q.w * .4 }); q.v = -q.l * 2.1; q.to = goal(Math.random() < .35); q.sp = rnd(.25, .7); if (q.to > q.l * .7) q.to *= .7; }
        q.l = Math.max(0, q.l);
        const a = q.w, L = q.l, s = Math.min(1, L / (a * 1.6)), b = a * .5 * s, k = b * (1 - .38 * clamp((L - a) / (h * .6), 0, 1)), y = e + L, m = e + Math.min(L * .5, a * .9), x = q.x;
        d += ` C${p(x - a * 1.5, e)} ${p(x - a * 1.2, e)} ${p(x - a * .95, e)} C${p(x - a * .6, e)} ${p(x - k, e + a * .2 * s)} ${p(x - k, m)} C${p(x - k, y - b * 1.9)} ${p(x - b, y - b * 1.5)} ${p(x - b, y - b * .8)} C${p(x - b, y + b * .35)} ${p(x + b, y + b * .35)} ${p(x + b, y - b * .8)} C${p(x + b, y - b * 1.5)} ${p(x + k, y - b * 1.9)} ${p(x + k, m)} C${p(x + k, e + a * .2 * s)} ${p(x + a * .6, e)} ${p(x + a * .95, e)}`;
      });
      d += ` L${w + 4} ${e} V-4 Z`;
      drops = drops.filter(o => { o.v += 1500 * dt; o.y += o.v * dt; const r = o.r, z = r * (1.1 + Math.min(.5, o.v / 1600)), { x, y } = o; d += ` M${p(x, y - z * 2.1)} C${p(x + r * .16, y - z * 1.2)} ${p(x + r, y - r * .85)} ${p(x + r, y)} A${r} ${r} 0 0 1 ${p(x - r, y)} C${p(x - r, y - r * .85)} ${p(x - r * .16, y - z * 1.2)} ${p(x, y - z * 2.1)}Z`; return y < h * 1.7; });
      path.setAttribute('d', d);
    });
  }

  function flood(box, node, x, y, { duration = 900 } = {}) {
    box.appendChild(node); while (box.children.length > 3) box.firstElementChild.remove();
    const old = [...box.children].slice(0, -1), end = () => old.forEach(o => o.remove()); if (still) return end();
    const r = Math.hypot(Math.max(x, box.offsetWidth - x), Math.max(y, box.offsetHeight - y));
    node.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${r}px at ${x}px ${y}px)` }], { duration, easing: 'cubic-bezier(.3,0,.1,1)' }).onfinish = end;
  }

  // 押す前は止まっている。画面の外では待つ。終わったら、もう一度見られる。止めたい人・飛ばしたい人のために、つまみ（input type=range、0〜1000）を渡す
  function player({ stage, buttons, range, length = 15, draw, labels = ['再生する', '一時停止', 'もう一度再生する'] }) {
    let p = 0, on = false;
    const set = v => { if (v && p >= 1) p = 0; on = v; stage.classList.toggle('playing', v); stage.classList.toggle('again', !v && p >= 1); buttons.forEach(b => b.setAttribute('aria-label', labels[v ? 1 : p >= 1 ? 2 : 0])); };
    buttons.forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); set(!on); }));
    if (range) range.addEventListener('input', () => { p = range.value / 1000; set(on && p < 1); });
    add(stage, dt => { if (on) { p += dt / length; if (p >= 1) { p = 1; set(false); } if (range) range.value = p * 1000; } draw(p, dt); });
    set(false);
    return { play: () => set(true), pause: () => set(false), get at() { return p; }, get playing() { return on; } };
  }

  return { wave, drip, flood, player, kick: n => { slosh.v += n * 9; }, stop: v => { still = v; }, get slosh() { return slosh.x; } };
}
if (typeof module !== 'undefined') module.exports = { liveMaterial };
