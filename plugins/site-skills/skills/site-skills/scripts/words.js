// 言葉の見直し：ページの文だけを役目ごとに抜き出し、同じ業種の本物のサイトで使われている言葉かを見る（作る順番の③）。
// 使い方：node scripts/words.js <index.html か URL> [本物のサイトの URL]...
// 見出し・表の項目・ボタンのように短い言葉は、本物の何件に出てくるかを付ける（かっこの中の補いは外して探す）。0件が悪いとは限らない（店の名前・地名・品名）。言い換えて作った言葉でないかを見る目印。
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const flat = s => s.normalize('NFKC').replace(/\s+/g, '');
const take = () => {
  const vis = e => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden'; }, seen = new Set(), out = [];
  for (const e of document.querySelectorAll('h1,h2,h3,h4,nav a,button,label,dt,th,p,li,dd,figcaption,a')) {
    if (!vis(e) || e.closest('footer details') || e.querySelector('h1,h2,h3,h4,p,li,dd,button,label')) continue;
    const t = (e.innerText || '').replace(/\s+/g, ' ').trim(); if (!t || seen.has(t)) continue; seen.add(t);
    out.push([/^H/.test(e.tagName) ? '見出し' : e.closest('nav') ? 'ナビ' : e.tagName === 'BUTTON' ? 'ボタン' : /^(LABEL|DT|TH)$/.test(e.tagName) ? '項目' : '文', t]);
  } return out;
};
(async () => {
  const [me, ...real] = process.argv.slice(2); if (!me) { console.log('使い方：node scripts/words.js <index.html か URL> [本物のサイトの URL]...'); process.exit(2); }
  const b = await chromium.launch(), url = u => /^https?:/.test(u) ? u : 'file://' + path.resolve(u);
  const open = async (u, f) => { const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); try { await p.goto(url(u), { timeout: 20000, waitUntil: 'domcontentloaded' }); await p.waitForTimeout(2000); return await p.evaluate(f); } catch (e) { console.log(`開けない：${u}`); return null; } finally { await p.close(); } };
  const [mine, ...R] = await Promise.all([open(me, take), ...real.map(u => open(u, () => document.body.innerText))]); if (!mine) process.exit(1);
  const T = R.filter(Boolean).map(flat); if (real.length) console.log(`本物 ${T.length}/${real.length} 件を読めた`);
  for (const k of ['見出し', 'ナビ', '項目', 'ボタン', '文']) { console.log(`\n■ ${k}`); for (const [r, t] of mine) if (r === k) console.log(k !== '文' && T.length ? `${T.filter(x => x.includes(flat(t.replace(/（[^）]*）/g, '')))).length}件\t${t}` : `\t${t}`); }
  await b.close();
})();
