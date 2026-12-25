// ページに入れて使う、途中で行き先を変えられるばね（ブラウザ用。ほかに何も要らない）。
//   const x = liveSpring({ duration: .35, bounce: 0, onChange: v => { el.style.transform = `translateX(${v}px)`; } });
//   x.to(240);                 // 動かす。動いている途中に呼んでも、今の位置と速さから続く
//   x.to(0, 1200);             // 指を離したときの速さ（単位/秒）を渡して始める
//   x.jump(120);               // 指に付いてくる間は、ばねを通さずそのまま置く
//   x.to(0, landing.velocity)  // 離した速さから行き先を決めるときは project() と組む
// 「動きを減らす」設定では、途中を見せずに行き先へ置く（不透明度の変化が要るなら、CSS 側で 200ms 以下に）。
function liveSpring({ duration = .35, bounce = 0, value = 0, rest = .01, onChange, onRest } = {}) {
  const w = 2 * Math.PI / duration, z = bounce >= 0 ? 1 - bounce : 1 / (1 + bounce), k = w * w, c = 2 * z * w;
  const calm = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  let x = value, v = 0, goal = value, last = 0, raf = 0;
  const tick = now => {
    // 画面の更新の間隔が変わっても同じ動きになるよう、1ms ずつ進める。裏に回っていた間の分は飛ばす
    let left = Math.min(64, now - (last || now - 16)); last = now; for (; left > 0; left -= 1) { const h = Math.min(1, left) / 1000; v += (-k * (x - goal) - c * v) * h; x += v * h; }
    if (Math.abs(x - goal) < rest && Math.abs(v) < rest * 10) { x = goal; v = 0; raf = 0; onChange(x); if (onRest) onRest(); return; }
    onChange(x); raf = requestAnimationFrame(tick);
  };
  return {
    get value() { return x; }, get velocity() { return v; },
    to(next, velocity) { goal = next; if (velocity !== undefined) v = velocity; if (calm.matches) { cancelAnimationFrame(raf); raf = 0; x = goal; v = 0; onChange(x); if (onRest) onRest(); return; } if (!raf) { last = 0; raf = requestAnimationFrame(tick); } },
    jump(next) { cancelAnimationFrame(raf); raf = 0; x = goal = next; v = 0; onChange(x); },
  };
}
// 離した速さのまま滑ったら、どこまで行くか（Apple WWDC18 803。rate は 1ms ごとに速さが何倍になるか。ふつう .998、早く止めるなら .99）
const project = (velocity, rate = .998) => velocity / 1000 * rate / (1 - rate);
// 端を越えた分を、だんだん重くして返す（over＝越えた長さ、size＝その向きの箱の長さ。c＝.55 は UIScrollView の値。astryx の計測）
const rubberBand = (over, size, c = .55) => Math.sign(over) * (1 - 1 / (Math.abs(over) * c / size + 1)) * size;
if (typeof module !== 'undefined') module.exports = { liveSpring, project, rubberBand };
