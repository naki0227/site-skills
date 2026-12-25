// 使い方: node tools/test-audit.js   （Playwright が要る）
// web-quality-audit の検査が、わざと壊したページで必ず鳴り、正しいページで鳴らないことを確かめる。
const fs = require('fs'), os = require('os'), path = require('path');
const D = '../plugins/site-skills/skills/web-quality-audit/scripts/';
const { run, judge } = require(D + 'audit.js'); const { measure, judge: judgeF, parseRobots, rawText } = require(D + 'findable.js');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright'); }
const page = (body, head = '', css = '') => `<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>試し</title><meta name="description" content="試し">${head}<style>body{margin:16px;font:16px/1.7 sans-serif;color:#222}${css}</style></head><body><main><h1>試しのページ</h1>${body}</main></body></html>`;
const P = '<p>これは本文です。長さが二十字を超えるように書いてあります。</p>';
// [名前, HTML, 鳴るべき id（先頭が ! なら鳴ってはいけない）]
const A = [
  ['正しいページ', page(`${P}<h2>章</h2><p>本文の中の<a href="#a">下線のあるリンク</a>は、色だけに頼らない書き方です。</p><button id="a">送る</button><div style="overflow-x:auto"><table style="width:900px"><tr><td>広い表</td></tr></table></div>`), ['!overflow', '!contrast', '!color-link', '!focus', '!dead-anchor', '!heading-skip', '!overlap', '!target-size', '!zoom', '!js-error', '!main', '!keyboard-rest']],
  ['はみ出し', page(`${P}<div style="width:700px;background:#eee">広い箱</div>`), ['overflow']],
  ['4.5:1 の境目：#767676 は通る', page('<p style="color:#767676">白の地に、ちょうど通る灰色の文字を置いた段落です。</p>'), ['!contrast']],
  ['4.5:1 の境目：#777777 は落ちる', page('<p style="color:#777777">白の地に、わずかに足りない灰色の文字を置いた段落です。</p>'), ['contrast']],
  ['大きな文字は 3:1', page('<p style="color:#949494;font-size:24px">大きな文字なら通る灰色</p>'), ['!contrast']],
  ['薄くした文字（opacity）', page('<div style="opacity:.4"><p>親ごと薄くして、読みにくくなった段落の文字です。</p></div>'), ['contrast']],
  ['写真の上の文字は未確認', page('<div style="background:linear-gradient(#000,#fff)"><p style="color:#888">グラデーションの上の文字です。</p></div>'), ['contrast-photo', '!contrast']],
  ['色だけのリンク', page('<p>この文の中には、<a href="#a" style="color:#333;text-decoration:none">色だけのリンク</a>が混ざっているので見つけにくいです。</p><i id="a"></i>'), ['color-link']],
  ['印を消したフォーカス', page('<button>押す</button><a href="#a">読む</a><i id="a"></i>', '', '*:focus{outline:none}'), ['focus']],
  ['影で出したフォーカス', page('<button>押す</button>', '', 'button:focus{outline:none}button:focus-visible{box-shadow:0 0 0 3px #000}'), ['!focus']],
  ['見出しの飛び', page('<h2>章</h2><h4>節</h4>'), ['heading-skip']],
  ['切れた先と画像', page('<a href="#nai">無い章へ</a><img src="nai.png" alt="写真1">'), ['dead-anchor', 'broken-image', 'bad-alt']],
  ['文字の重なり', page('<div style="position:relative;height:60px"><p style="position:absolute;margin:0">ここに文字があります</p><p style="position:absolute;margin:0;top:3px">上にも文字があります</p></div>'), ['overlap']],
  ['閉じた開閉の中身は重なりに数えない', page('<details><summary>送料はいくらですか</summary><p>全国一律で五百円です</p></details><details><summary>いつ届きますか</summary><p>三日ほどで届きます</p></details>'), ['!overlap']],
  ['擬似要素の面の上の文字は未確認', page('<div style="position:relative" class="f"><p style="position:relative;color:#fff">擬似要素で塗った面の上に置いた白い文字です。</p></div>', '', '.f::before{content:"";position:absolute;inset:0;background:#123}'), ['contrast-photo', '!contrast']],
  ['押せない写真の上の文字は未確認', page('<div style="position:relative;height:120px"><img style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none" alt="夜の海" src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%224%22 height=%224%22%3E%3Crect width=%224%22 height=%224%22/%3E%3C/svg%3E"><p style="position:absolute;color:#fff">押せない写真の上の文字です。</p></div>'), ['contrast-photo', '!contrast']],
  ['塗りの下に隠れた字', page('<div style="position:relative;height:80px"><h2 style="margin:0;font-size:30px">写真に隠れる見出し</h2><div style="position:absolute;left:60px;top:0;width:150px;height:80px;background:#234"></div></div>'), ['covered-text']],
  ['透ける塗りの下の字は数えない', page('<div style="position:relative;height:80px"><h2 style="margin:0;font-size:30px">写真に隠れる見出し</h2><div style="position:absolute;left:60px;top:0;width:150px;height:80px;background:rgba(20,30,40,.1)"></div></div>'), ['!covered-text']],
  ['切れて押せないボタン', page('<div style="overflow:hidden"><div style="width:4000px"><button style="margin-left:300px;width:90px">買う</button></div></div>'), ['cut-control']],
  ['横に送れる箱のボタンは数えない', page('<div style="overflow-x:auto" tabindex="0"><div style="width:4000px"><button style="margin-left:300px;width:90px">買う</button></div></div>'), ['!cut-control']],
  ['飾りの大きな字は不合格にしない', page('<p aria-hidden="true" style="color:#ddd;font-size:120px">FRI</p><p>読むための文字は濃い色です。</p>'), ['contrast-decor', '!contrast']],
  ['切られた物でなく、はみ出した物を名指しする', page('<div style="width:120vw;overflow:hidden;height:20px"><i style="display:block;width:900px;height:9px">中</i></div><div class="big" style="width:600px;background:#eee">広すぎる箱</div>'), ['overflow']],
  ['初めの日付と時刻の欄も抜けられる', page('<label>日付<input type="date" value="2026-11-20" min="2026-11-10" max="2027-01-31"></label><label>時刻<input type="time" value="10:00"></label><button>送る</button>'), ['!focus-trap', '!keyboard-rest']],
  ['日付の欄は閉じ込めではない', page('<label>日付<input type="date"></label><button>送る</button>'), ['!focus-trap', '!keyboard-rest']],
  ['見えないラジオと、押せるラベル', page('<label style="position:relative;display:inline-block;padding:10px"><input type="radio" name="a" style="position:absolute;opacity:0">大きい箱</label>', '', 'input:focus-visible{outline:3px solid}'), ['!focus-hidden']],
  ['小さく近いボタン', page('<style>.s{width:14px;height:14px;padding:0;border:0;display:inline-block;background:#333}</style><button class="s" aria-label="一"></button><button class="s" aria-label="二"></button>'), ['target-size']],
  ['拡大を止める', page(P).replace('initial-scale=1', 'initial-scale=1,user-scalable=no'), ['zoom']],
  ['スクリプトのエラー', page(`${P}<script>nai()</script>`), ['js-error']],
  ['切れたファイル', page('<a href="nai.html">無いページ</a>'), ['dead-link']],
];
const F = [
  ['本文がスクリプトの中', page(`<div id="x"></div><script>document.getElementById('x').textContent='あ'.repeat(500)</script>`), ['js-only']],
  ['本文が最初の HTML', page(`<p>${'あ'.repeat(500)}</p>`), ['!js-only', '!fake-button', '!no-name', '!no-label', '!title', '!h1', '!noindex']],
  ['名前・ラベル・偽のボタン', page('<button></button><input name="q" placeholder="検索"><div style="cursor:pointer">開く</div>'), ['no-name', 'no-label', 'fake-button']],
  ['noindex と壊れた JSON-LD', page(P, '<meta name="robots" content="noindex"><script type="application/ld+json">{"@type":</script>'), ['noindex', 'jsonld-broken']],
];
(async () => {
  const bad = []; const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'audit-')); const b = await pw.chromium.launch(); let n = 0;
  const ck = (name, ids, want) => { for (const w of want) { n++; const no = w[0] === '!', id = no ? w.slice(1) : w; if (ids.includes(id) === no) bad.push(`${name}: ${id} が${no ? '鳴った' : '鳴らない'}（出たもの ${ids.join(' ') || 'なし'}）`); } };
  const jobs = [...A.map(x => ['a', ...x]), ...F.map(x => ['f', ...x])]; let i = 0;
  await Promise.all([0, 1, 2, 3].map(async () => { while (i < jobs.length) { const k = i++, [t, name, html, want] = jobs[k]; const f = path.join(dir, k + '.html'); fs.writeFileSync(f, html); const ids = t === 'a' ? judge(await run(b, f, { widths: [390, 1440], checkLinks: true })).map(x => x.id) : judgeF(await measure(b, f)).map(x => x.id); ck(name, ids, want); } }));
  await b.close(); fs.rmSync(dir, { recursive: true });
  const eq = (name, a, e) => { n++; if (a !== e) bad.push(`${name}: ${a}（期待 ${e}）`); };
  const rb = parseRobots('User-agent: GPTBot\nDisallow: /\n\nUser-agent: *\nDisallow: /a\nAllow: /a/b\nDisallow: /*.pdf$');
  eq('robots 学習だけ止める', rb('GPTBot', '/'), false); eq('robots 検索は通る', rb('OAI-SearchBot', '/'), true); eq('robots 長い規則が勝つ', rb('Googlebot', '/a/b'), true); eq('robots 短い規則', rb('Googlebot', '/a/c'), false); eq('robots 末尾の $', rb('Googlebot', '/x.pdf?1'), true);
  eq('rawText はスクリプトと noscript を除く', rawText('<html><body><p>あい</p><script>x</script><noscript>う</noscript></body>'), 'あい');
  if (bad.length) { console.error(bad.map(x => '✗ ' + x).join('\n')); process.exit(1); } console.log(`✓ ${n} 件`);
})();
