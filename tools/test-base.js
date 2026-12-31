// scripts/base.js が、土台の決まりに反したページと、実在の範囲から外れたページを見つけ、正しいページを鳴らさないこと。
const { base } = require(require('path').join(__dirname, '../plugins/site-skills/skills/site-skills/scripts/base.js'));
const { chromium } = (() => { try { return require('playwright'); } catch { return require(require('path').join(require('child_process').execSync('npm root -g').toString().trim(), 'playwright')); } })();
const T = '本文の文です。これは三十字を超える長さの、ふつうの大きさで組んだ文章の見本になります。';
const px = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const page = b => 'data:text/html;charset=utf-8,' + encodeURIComponent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;font-size:16px}img{display:block;width:1200px;height:600px}</style>${b}`);
const good = page(`<h1 style="font-size:48px">題</h1>` + `<p>${T}</p><img src="${px}">`.repeat(4));
const big = page(`<h1 style="font-size:230px">題</h1>` + `<p>${T}</p><img src="${px}">`.repeat(4));
const nums = page(['42℃', '16.5', '92'].map(x => `<b style="font-size:120px;display:block">${x}</b><p>${T}</p>`).join('') + '<div style="height:1500px"></div>');
(async () => {
  const b = await chromium.launch(), bad = []; let n = 0; const ok = (k, c, g) => { n++; if (!c) bad.push(`${k}（${JSON.stringify(g)}）`); };
  const [g, l, m] = await Promise.all([good, big, nums].map(u => base(b, u)));
  ok('範囲の中は鳴らない', g.out.length === 0 && !g.fail, g); ok('大きい字だけなら2つで、FAIL にしない', l.out.length === 2 && !l.fail, l);
  ok('大きい数字と写真なしは FAIL', m.fail && m.m.num40 === 3 && m.m.imgPer === 0, m); ok('写真を数える', g.m.imgPer >= .7 && g.m.imgShare > 15, g.m);
  const S = {
    grid: ['<div style="height:900px;background:repeating-linear-gradient(90deg,#ccc 0 1px,#0000 1px 54px),repeating-linear-gradient(0deg,#ccc 0 1px,#0000 1px 54px)">題</div>', '<div style="height:900px;background:linear-gradient(#fff,#eee)">題</div>'],
    nums: ['<table><tr><td>あ<td>1,180円<tr><td>い<td>980円<tr><td>う<td>12,000円</table>', '<table><tr><td>あ<td align=right style="text-align:right">1,180円<tr><td>い<td style="text-align:right">980円<tr><td>う<td style="text-align:right">12,000円</table>'],
    arrow: ['<button style="background:#123;color:#fff;padding:12px 20px">予約する →</button>', '<button style="background:#123;color:#fff;padding:12px 20px">予約する</button><a href="/x">一覧 ›</a>'],
    radius: ['<div style="border-radius:24px;padding:8px;background:#ddd;width:300px"><div style="border-radius:24px;height:120px;background:#fff"></div></div>', '<div style="border-radius:24px;padding:8px;background:#ddd;width:300px"><div style="border-radius:16px;height:120px;background:#fff"></div></div>'],
    price: ['<p>1,180円</p><p>¥2,400</p>', '<p>1,180円</p><p>2,400円</p>'],
    greet: ['<h1>こんにちは、さくらさん</h1>', '<h1>きょうの修理 5件</h1>'],
    sep: ['<p>2部屋・64㎡・3階</p><p>3部屋・92㎡・1階</p><p>1部屋 | 41㎡</p>', '<p>本・雑貨</p><p>1番・6番・10番は、持ち帰れます。</p><p>64㎡</p>'],
    offset: ['<p style="margin:0 0 8px 20px">左の端はここです</p><p style="margin:0 0 8px 23px">少しずれています</p>', '<p style="margin:0 0 8px 20px">左の端はここです</p><p style="margin:0 0 8px 20px">そろっています</p>'],
    squeeze: ['<p style="width:90px">この文は、とても狭い所に押し込まれていて、何行にも折れてしまっています。</p>', `<p>${T}</p>`],
    fade: ['<div style="height:1200px"></div>' + '<p style="opacity:0">下の章の文がここに入ります</p>'.repeat(12), '<div style="height:1200px"></div>' + '<p>下の章の文がここに入ります</p>'.repeat(12)],
  };
  await Promise.all(Object.entries(S).map(async ([k, [x, y]]) => { const [a, c] = await Promise.all([base(b, page(x)), base(b, page(y))]); ok(k + ' を見つける', a.hits.some(h => h.id === k), a.hits); ok(k + ' の正しい形は鳴らない', !c.hits.some(h => h.id === k), c.hits); }));
  await b.close(); console.log(bad.length ? '✗ ' + bad.join('\n✗ ') : `✓ ${n}`); process.exit(bad.length ? 1 : 0);
})();
