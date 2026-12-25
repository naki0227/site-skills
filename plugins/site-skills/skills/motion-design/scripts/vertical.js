// 使い方: node scripts/vertical.js <html か URL> [--width 1440] [--json]
// 縦にスクロールしたとき、縦以外に動く物と、画面に止まったまま中身だけ進む章を見つける。
// 出典：ユーザーの言葉（2026-12-25）「縦スクロールで縦意外に動くにやめて欲しい」「普通に再生マークつけて再生でいいじゃん」。
// やり方：①止まっている間の左右の揺れ（はじめから動いている物）を測り、②同じ長さだけスクロールして、揺れより大きく左右に動いた物を出す。
//         ③画面の高さの1.5倍を超えて、画面に止まり続ける物（sticky・fixed の章）を出す。小さな帯（高さが画面の3割まで）は数えない。
const path = require('path');
const fs = require('fs');
function loadPw() { for (const m of ['playwright', 'playwright-core', '/opt/node22/lib/node_modules/playwright']) { try { return require(m); } catch (e) { /* 次を試す */ } } throw new Error('playwright が見つからない'); }

// 時間で動く飾り（揺れる葉など）は、測る間だけ止める。スクロールに結びつけた動き（scroll()・view()）と、スクロールで新しく始まる動きは止めない
const collect = () => {
  window.__p = document.getAnimations().filter(a => a.playState === 'running' && a.timeline === document.timeline);
  window.__p.forEach(a => a.pause());
  const seen = [];
  document.querySelectorAll('body *').forEach(e => {
    if (seen.length > 2500 || e.closest('template,defs')) return;
    const b = e.getBoundingClientRect();
    if (b.width < 8 || b.height < 8 || b.bottom < -innerHeight || b.top > innerHeight * 2) return;
    seen.push(e);
  });
  window.__v = seen.map(e => ({ e, a: 1e9, b: -1e9, c: 1e9, d: -1e9 }));
};
// ms の間、左端と右端の動いた幅を取る。dy があれば、その間に dy だけスクロールする
const watch = ([ms, dy]) => new Promise(done => {
  const t0 = performance.now(), y0 = scrollY;
  window.__v.forEach(o => { o.a = o.c = 1e9; o.b = o.d = -1e9; });
  const f = () => {
    const u = Math.min(1, (performance.now() - t0) / ms);
    if (dy) scrollTo({ top: y0 + dy * u, behavior: 'instant' });
    window.__v.forEach(o => { const r = o.e.getBoundingClientRect(); o.a = Math.min(o.a, r.left); o.b = Math.max(o.b, r.left); o.c = Math.min(o.c, r.right); o.d = Math.max(o.d, r.right); });
    if (u < 1) requestAnimationFrame(f); else done(window.__v.map(o => Math.max(o.b - o.a, o.d - o.c)));
  };
  requestAnimationFrame(f);
});
const resume = () => window.__p.forEach(a => a.play());
const names = idx => idx.map(i => { const e = window.__v[i].e; const c = typeof e.className === 'string' ? e.className : (e.className && e.className.baseVal) || ''; return e.tagName.toLowerCase() + (e.id ? '#' + e.id : c ? '.' + c.trim().split(/\s+/)[0] : ''); });

async function check(browser, target, width = 1440) {
  const url = /^(https?|file):/.test(target) ? target : 'file://' + path.resolve(target);
  const height = width < 760 ? 844 : 900;
  const p = await browser.newPage({ viewport: { width, height } });
  const side = new Map(), hold = [];
  try {
    await p.goto(url, { waitUntil: 'load' });
    await p.waitForTimeout(1500);
    const total = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const step = Math.max(height * .8, total / 24);
    // 止まり続ける章：上から順に、画面の真ん中にいる大きな物の位置を取る
    const pins = new Map();
    for (let y = 0; y <= total; y += height / 4) {
      const r = await p.evaluate(t => { scrollTo({ top: t, behavior: 'instant' }); return new Promise(ok => requestAnimationFrame(() => ok([...document.querySelectorAll('body *')].filter(e => /sticky|fixed/.test(getComputedStyle(e).position)).map((e, i) => { const b = e.getBoundingClientRect(), c = typeof e.className === 'string' ? e.className : ''; return { k: i + ':' + e.tagName.toLowerCase() + (e.id ? '#' + e.id : c ? '.' + c.trim().split(/\s+/)[0] : ''), top: Math.round(b.top), big: b.height > innerHeight * .3 && b.width > innerWidth * .5 && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > .05 }; }).filter(o => o.big)))); }, y);
      r.forEach(o => { const l = pins.get(o.k) || { top: null, run: 0, max: 0 }; if (l.top !== null && Math.abs(l.top - o.top) < 3) l.run += height / 4; else l.run = 0; l.max = Math.max(l.max, l.run); l.top = o.top; pins.set(o.k, l); });
    }
    pins.forEach((l, k) => { if (l.max > height * 1.5) hold.push({ name: k.replace(/^\d+:/, ''), screens: +(l.max / height).toFixed(1) }); });
    for (let y = 0; y < total; y += step) {
      await p.evaluate(t => scrollTo({ top: t, behavior: 'instant' }), y);
      await p.waitForTimeout(700);
      const dy = Math.min(300, total - y);
      if (dy < 40) continue;
      await p.evaluate(collect);
      const idle = await p.evaluate(watch, [350, 0]);
      const mv = await p.evaluate(watch, [350, dy]);
      const bad = mv.map((v, i) => [i, v]).filter(([i, v]) => v > 4 && v > idle[i] * 2 + 3);
      if (!bad.length) { await p.evaluate(resume); continue; }
      // もう一度同じ所で確かめる（たまたま始まった登場の動きを除く）
      await p.evaluate(t => scrollTo({ top: t, behavior: 'instant' }), y);
      await p.waitForTimeout(700);
      const i2 = await p.evaluate(watch, [350, 0]), m2 = await p.evaluate(watch, [350, dy]);
      const sure = bad.filter(([i]) => m2[i] > 4 && m2[i] > i2[i] * 2 + 3);
      const nm = await p.evaluate(names, sure.map(b => b[0]));
      await p.evaluate(resume);
      sure.forEach(([i, v], j) => { const k = nm[j], o = side.get(k) || { name: k, px: 0, n: 0 }; o.px = Math.max(o.px, Math.round(Math.min(v, m2[i]))); o.n++; side.set(k, o); });
    }
  } finally { await p.close(); }
  return { side: [...side.values()].sort((a, b) => b.px - a.px), hold };
}

async function main() {
  const args = process.argv.slice(2), i = args.indexOf('--width'), target = args.find((a, k) => !a.startsWith('--') && args[k - 1] !== '--width');
  if (!target) { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(0, 6).join('\n')); process.exit(1); }
  const b = await loadPw().chromium.launch();
  try {
    const widths = i >= 0 ? [+args[i + 1]] : [1440, 390];
    const rs = await Promise.all(widths.map(w => check(b, target, w)));
    if (args.includes('--json')) { console.log(JSON.stringify(rs.map((r, k) => ({ width: widths[k], ...r })))); return; }
    let n = 0;
    rs.forEach((r, k) => {
      r.side.slice(0, 12).forEach(o => { n++; console.log(`FAIL scroll-sideways（${widths[k]}px）: ${o.name} が、縦のスクロールで左右に ${o.px}px 動く（${o.n}か所）`); });
      r.hold.forEach(o => { n++; console.log(`FAIL scroll-hold（${widths[k]}px）: ${o.name} が、画面 ${o.screens} 枚ぶんスクロールしても止まったまま。物語は再生ボタンで見せる`); });
    });
    console.log(n ? `FAIL ${n}` : `縦スクロールで縦だけに動く（${widths.join('・')}px）`);
    process.exitCode = n ? 1 : 0;
  } finally { await b.close(); }
}
module.exports = { check, loadPw };
if (require.main === module) main();
