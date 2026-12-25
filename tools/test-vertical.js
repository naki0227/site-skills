// scripts/vertical.js が、縦スクロールで左右に動く物と止まり続ける章を見つけ、正しい物を鳴らさないこと。
// scripts/live-material.js の部品（垂れる・波・塗り変え・再生）が、書いてあるとおりに動くことを確かめる。
const fs = require('fs'), os = require('os'), path = require('path');
const D = path.join(__dirname, '../plugins/site-skills/skills/motion-design/scripts/');
const { check, loadPw } = require(D + 'vertical.js');
const LIB = fs.readFileSync(D + 'live-material.js', 'utf8');
const bad = []; let n = 0;
const ok = (name, c, got = '') => { n++; if (!c) bad.push(`${name}（${got}）`); };
const page = (css, body, js = '') => `<!DOCTYPE html><html lang="ja"><meta charset="utf-8"><style>body{margin:0}.s{height:900px}.b{width:200px;height:80px;background:#345}${css}</style><body>${body}<script>${js}</script></body></html>`;
const S = '<div class="s"></div>';
const onScroll = f => `const e=document.querySelector('.b');addEventListener('scroll',()=>{${f}})`;
const T = [
  ['左右に動く物を見つける', page('', S + '<div class="b"></div>' + S + S, onScroll("e.style.transform='translateX('+scrollY*.3+'px)'")), r => r.side.length > 0 && !r.hold.length],
  ['傾く物を見つける', page('.b{width:900px;height:300px}', S + '<div class="b"></div>' + S + S, onScroll("e.style.transform='rotate('+scrollY*.05+'deg)'")), r => r.side.length > 0],
  ['縦だけに動く物は鳴らない', page('', S + '<div class="b"></div>' + S + S, onScroll("e.style.transform='translateY('+scrollY*.2+'px)'")), r => !r.side.length && !r.hold.length],
  ['はじめから左右に揺れている物は鳴らない', page('.b{margin-left:200px;animation:k 1s ease-in-out infinite alternate}@keyframes k{to{transform:translateX(60px)}}', S + '<div class="b"></div>' + S + S), r => !r.side.length],
  ['画面に止まり続ける章を見つける', page('.p{height:3600px}.k{position:sticky;top:0;height:100vh;background:#def}', S + '<div class="p"><div class="k"></div></div>' + S), r => r.hold.length === 1 && r.hold[0].name === 'div.k'],
  ['上に残る細い帯は鳴らない', page('.k{position:sticky;top:0;height:60px;background:#def}', '<div class="k"></div>' + S + S + S + S), r => !r.hold.length],
];
const demo = page('.d{position:relative;height:300px;background:#639}.d svg{position:absolute;left:0;top:0;width:100%;height:200px}.w{display:block;width:100%;height:60px}.x{position:relative;height:200px}.x div{position:absolute;inset:0}', `<div class="d"><svg><path fill="#fff" d="M0 0H9V9Z"/></svg></div><svg class="w" viewBox="0 0 1440 60" preserveAspectRatio="none"><path fill="#a00" d="M0 60H1440"/></svg><div class="x"><div id="old"></div></div><div class="st"><button>再生</button><input type="range" min="0" max="1000" value="0"></div>${S}${S}${S}`,
  `${LIB};const $=q=>document.querySelector(q);window.m=liveMaterial();window.draws=[];if(m){m.drip($('.d svg'));m.wave($('.w path'));window.pl=m.player({stage:$('.st'),buttons:[$('button')],range:$('input'),length:1.2,draw:p=>draws.push(p)})}`);

(async () => {
  const b = await loadPw().chromium.launch(), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vertical-'));
  const save = (k, html) => { const f = path.join(dir, k + '.html'); fs.writeFileSync(f, html); return f; };
  await Promise.all(T.map(async ([name, html, want], i) => { const r = await check(b, save('t' + i, html), 1440); ok(name, want(r), JSON.stringify(r)); }));
  const f = 'file://' + save('demo', demo);
  {
    const p = await b.newPage({ viewport: { width: 1000, height: 900 } }), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(f);
    const d = q => p.evaluate(s => document.querySelector(s).getAttribute('d'), q);
    await p.waitForTimeout(1500); const a = await d('.d path'); await p.waitForTimeout(400);
    ok('垂れが伸びる', a !== await d('.d path')); ok('垂れの形に数でない物が混ざらない', !/NaN|undefined|Infinity/.test(await d('.d path') + await d('.w path')));
    ok('押すまで再生しない', await p.evaluate(() => pl.at === 0 && !pl.playing));
    await p.click('button'); await p.waitForTimeout(400); const at = await p.evaluate(() => pl.at); ok('押すと進む', at > .1 && at < .9, at);
    await p.click('button'); const q1 = await p.evaluate(() => pl.at); await p.waitForTimeout(300); ok('もう一度押すと止まる', Math.abs(q1 - await p.evaluate(() => pl.at)) < .03);
    await p.click('button'); await p.waitForTimeout(1800); ok('終わりで止まり、もう一度見られる', await p.evaluate(() => pl.at === 1 && !pl.playing && document.querySelector('button').getAttribute('aria-label') === 'もう一度再生する'));
    await p.evaluate(() => { const e = document.createElement('div'); e.id = 'new'; m.flood(document.querySelector('.x'), e, 50, 50, { duration: 200 }); }); await p.waitForTimeout(500);
    ok('塗り変えのあと、前の背景が消える', await p.evaluate(() => !document.querySelector('#old') && !!document.querySelector('#new')));
    await p.evaluate(() => m.stop(true)); const z = await d('.d path'); await p.waitForTimeout(400); ok('止めると、垂れが止まる', z === await d('.d path'));
    ok('エラーが無い', !errs.length, errs.join()); await p.close();
  }
  { const c = await b.newContext({ reducedMotion: 'reduce' }), p = await c.newPage(); await p.goto(f); ok('減らす設定では動かさない', await p.evaluate(() => m === null && document.querySelector('.d path').getAttribute('d') === 'M0 0H9V9Z')); await c.close(); }
  await b.close();
  if (bad.length) { console.error(bad.map(x => '✗ ' + x).join('\n')); process.exit(1); }
  console.log(`✓ ${n} 件`);
})();
