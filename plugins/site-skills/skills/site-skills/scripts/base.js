// 土台の検査：AIっぽさを消す決まり（references/principles.md）と、実在のサイトの範囲（references/numbers.md）。題材らしさを足す前に通す。
// 使い方：node scripts/base.js <index.html か URL>...   PC 1440×900 で開く。FAIL があれば終了コード 1。
// FAIL は「実在138件で 0〜2% しか無い形」と「6つの数のうち3つ以上が実在の範囲の外」。理由を書いて残すことはしない。WARN は画面で見て決める。
const fs = require('fs'), path = require('path');
const loadPw = () => { try { return require('playwright'); } catch { return require(path.join(require('child_process').execSync('npm root -g').toString().trim(), 'playwright')); } };

// [名前, 値, 外れる条件, 実在の中央値, 線の外にある実在の割合, 直し方]
const RULES = [
  ['いちばん大きい字', m => m.max, v => v > 100, '48px', '9%', '100px まで。まず 48px から始める'],
  ['いちばん大きい字 ÷ 本文', m => m.ratio, v => v > 6.6, '3.1倍', '10%', '6.6倍まで。まず 3倍から'],
  ['40px以上の、数字だけの字', m => m.num40, v => v >= 3, '0個', '6%', '2個まで。見せる物が無い所を数字で埋めない'],
  ['字の大きさの段', m => m.sizes, v => v > 14, '9段', '10%', '14段まで。似た大きさをまとめる'],
  ['画面1枚あたりの写真', m => m.imgPer, v => v < .7, '2.5枚', '9%', '写真を足すか、写真の無い章を減らす'],
  ['写真の面積', m => m.imgShare, v => v < 15, '51%', '10%', '写真を大きくするか、色だけの面を減らす'],
];

// [id, 決まりの番号, FAIL にするか, 何個から, 言うこと, 直し方]
const SLOP = [
  ['grid', 37, 1, 1, '背景に格子の線がある（実在138件で0件）', '消す。タイル・方眼紙・図面が題材でも、文の後ろの地には敷かない'],
  ['nums', 34, 1, 1, '数字の列が右にそろっていない', 'text-align:right と font-variant-numeric:tabular-nums'],
  ['arrow', 35, 1, 1, 'ボタンの言葉に矢印が付いている', '消す。外のサイトへ出るリンクの ↗ と、一覧の行の › は残してよい'],
  ['radius', 40, 1, 1, '角丸の中の角丸が、外側と合っていない', '内側の半径 = 外側の半径 − すき間'],
  ['price', 23, 1, 1, '値段の書き方が混ざっている', '円か¥の、どちらか1つ'],
  ['greet', 47, 1, 1, '見出しが挨拶で始まる', 'その人がいま知りたいこと（きょうの件数・空き）を見出しにする'],
  ['sep', 44, 0, 3, '記号（・ | •）で区切った細かい情報', '列か行に分ける'],
  ['date', 23, 0, 1, '日付の書き方が混ざっている', '1つにする'],
  ['primary', 26, 0, 1, '濃く塗ったボタンが、同じ画面に3種類以上', '主なボタン1つだけを塗る'],
  ['offset', 30, 0, 1, '左の端が少しだけずれている', '同じ線にそろえるか、はっきり離す'],
  ['squeeze', 45, 0, 1, '狭い所に押し込んだ文', '文に幅を譲り、横の部品を小さくする'],
  ['fade', 38, 0, 1, '下の章の文が、送るまで見えない', '文は初めから見せる'],
  ['drawn', 21, 0, 1, '絵で描いた面が、写真より広い', '商品・場所・人は写真にする。絵は、絵であることに意味がある所だけ'],
];

function slop() {
  const vis = e => { const c = getComputedStyle(e), r = e.getBoundingClientRect(); return c.display !== 'none' && c.visibility !== 'hidden' && r.width > 1 && r.height > 1; };
  const all = [...document.body.querySelectorAll('*')].slice(0, 4000).filter(vis), W = innerWidth, V = innerHeight;
  const cs = new Map(all.map(e => [e, getComputedStyle(e)])), box = new Map(all.map(e => [e, e.getBoundingClientRect()]));
  const rgb = c => { const a = (c.match(/[\d.]+/g) || []).map(Number); return a.length < 3 ? [0, 0, 0, 0] : [a[0], a[1], a[2], a[3] === undefined ? 1 : a[3]]; };
  const lum = c => { const f = c.slice(0, 3).map(x => (x /= 255) <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  const say = e => (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 16) || e.tagName.toLowerCase();
  const own = e => [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.data).join('').replace(/\s+/g, ' ').trim();
  const T = all.map(e => [e, own(e)]).filter(x => x[1]);
  const out = {};
  // 背景の格子
  out.grid = all.filter(e => { const s = cs.get(e), b = s.backgroundImage, r = box.get(e); if (r.width * r.height < W * V * .25 || !/gradient/.test(b)) return false;
    const lines = (b.match(/repeating-linear-gradient/g) || []).length, z = s.backgroundSize.split(',').map(x => x.trim().split(/\s+/).map(parseFloat)), small = z.some(q => q[0] > 3 && q[0] <= 140 && (q[1] || q[0]) <= 140);
    return lines >= 2 || (!lines && small && (b.match(/linear-gradient/g) || []).length >= 2 && /px/.test(b)); }).map(say);
  // 押す物と、その中の矢印
  const btn = all.filter(e => { if (!e.matches('a[href],button,[role=button],input[type=submit]')) return false; const s = cs.get(e), r = box.get(e); return r.height >= 28 && r.height <= 110 && r.width >= 60 && r.width < 520 && (rgb(s.backgroundColor)[3] > .5 || parseFloat(s.borderTopWidth) >= 1 && rgb(s.borderTopColor)[3] > .2) && (e.innerText || '').trim().length > 1 && (e.innerText || '').trim().length < 30; });
  out.arrow = btn.filter(e => /[→➔➜⟶›»＞]\s*$/.test(e.innerText.trim()) || ['::before', '::after'].some(q => /[→➔➜⟶›»＞]/.test(getComputedStyle(e, q).content))).map(say);
  // 同じ画面に、濃く塗ったボタンが2種類以上
  const fill = btn.filter(e => { const c = rgb(cs.get(e).backgroundColor); if (c[3] < .9) return false; let p = e.parentElement, g = [255, 255, 255, 1]; for (; p; p = p.parentElement) { const q = rgb(getComputedStyle(p).backgroundColor); if (q[3] > .9) { g = q; break; } } const a = lum(c), b = lum(g); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05) >= 3 && !e.matches('[aria-pressed],[aria-selected],[role=tab],[aria-current]'); });
  let most = []; fill.forEach(e => { const y = box.get(e).top, k = [...new Set(fill.filter(o => { const t = box.get(o).top; return t >= y && t < y + V * .7; }).map(say))]; if (k.length > most.length) most = k; }); out.primary = most.length >= 3 ? most : [];
  // 記号で区切った細かい情報
  out.sep = T.filter(([e, t]) => t.length < 60 && /[\d０-９]/.test(t) && ((t.match(/\s?[|｜•·]\s?/g) || []).length >= 1 && /\S\s?[|｜•·]\s?\S/.test(t) || (t.match(/・/g) || []).length >= 2) && !/[。、]/.test(t)).map(x => x[1].slice(0, 26));
  // 数字の列：右にそろえ、桁の幅をそろえる
  out.nums = []; document.querySelectorAll('table').forEach(t => { if (!vis(t)) return; const R = [...t.rows]; const n = Math.max(0, ...R.map(r => r.cells.length)); for (let i = 1; i < n; i++) { const c = R.map(r => r.cells[i]).filter(x => x && /^[¥￥$+＋\-−–]?\s?[\d,.]+\s?(円|%|％|点|名|個|本|kg|g|km|m)?$/.test(x.innerText.trim())); if (c.length >= 3 && c.some(x => !/right|end/.test(getComputedStyle(x).textAlign))) out.nums.push(say(c[0])); } });
  // 角丸の入れ子
  out.radius = all.filter(e => { const r = parseFloat(cs.get(e).borderTopLeftRadius), b = box.get(e); if (!(r >= 4) || r > b.height / 2 - 1 || b.width < 60 || b.height < 40) return false; let p = e.parentElement; for (let i = 0; p && i < 3; i++, p = p.parentElement) { const q = box.get(p), s = cs.get(p); if (!q) return false; const R = parseFloat(s.borderTopLeftRadius); if (R >= 6 && R < q.height / 2 - 1 && (rgb(s.backgroundColor)[3] > .5 || parseFloat(s.borderTopWidth) >= 1)) { const g = Math.max(b.left - q.left, b.top - q.top); return Math.abs(b.left - q.left - (b.top - q.top)) < 6 && g >= 2 && g < R && Math.abs(r - (R - g)) > 4; } } return false; }).map(say);
  // 左の端が、少しだけずれている（1〜7px）
  const L = T.filter(([e, t]) => t.length > 3 && box.get(e).width > 40 && cs.get(e).position === 'static' && !e.closest('nav,header,footer,table,svg') && cs.get(e).textAlign !== 'center' && cs.get(e).writingMode === 'horizontal-tb').map(([e]) => [e, box.get(e)]);
  out.offset = []; for (let i = 1; i < L.length; i++) { const [a, p] = L[i - 1], [b, q] = L[i], d = Math.abs(p.left - q.left); if (d >= 1.5 && d <= 7 && q.top >= p.bottom - 2 && q.top - p.bottom < 60) out.offset.push(`${say(b)} ${d.toFixed(0)}px`); }
  // 狭い所に押し込んだ文
  out.squeeze = T.filter(([e, t]) => { const s = cs.get(e), r = box.get(e), f = parseFloat(s.fontSize); return t.length >= 20 && s.writingMode === 'horizontal-tb' && r.width < f * 8 && r.height > f * 4 && !e.closest('svg'); }).map(x => x[1].slice(0, 16));
  // 挨拶
  out.greet = T.filter(([e, t]) => /^H[12]$/.test(e.tagName) && /^(おはよう|こんにち|こんばん|ようこそ|いらっしゃい|welcome|good (morning|evening)|hello|hi[ ,!])/i.test(t)).map(x => x[1].slice(0, 20));
  // 日付・値段の書き方が混ざる
  const txt = T.filter(([e]) => !e.closest('footer')).map(x => x[1]).join('\n'), D = { '1月2日': /\d{1,2}月\d{1,2}日/, '1/2': /(^|[^\d/])\d{1,2}\/\d{1,2}([^\d/]|$)/m, '2027.01.02': /20\d\d\.\d{1,2}\.\d{1,2}/, '2027/01/02': /20\d\d\/\d{1,2}\/\d{1,2}/, '2027-01-02': /20\d\d-\d\d-\d\d/, 'Jan 2': /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? \d/ };
  const dk = Object.keys(D).filter(k => D[k].test(txt)); out.date = dk.length >= 2 ? dk : []; const pk = [/[\d,]{3,}\s?円/, /[¥￥]\s?[\d,]{3,}/].filter(r => r.test(txt)); out.price = pk.length > 1 ? ['円 と ¥'] : [];
  // 下の章の文が、送るまで見えない
  const eff = e => { let o = 1; for (; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; }; const low = T.filter(([e, t]) => t.length > 6 && box.get(e).top > V * 1.1); const hid = low.filter(([e]) => eff(e) < .1); out.fade = low.length > 10 && hid.length / low.length > .5 ? [`${Math.round(100 * hid.length / low.length)}%`] : [];
  // 絵で描いた物が、写真より広い
  let dr = 0, ph = 0; all.forEach(e => { const r = box.get(e), a = Math.min(r.width, W) * r.height; if (r.width < 150 || r.height < 100) return; if (/^(svg|canvas)$/i.test(e.tagName) && !e.parentElement.closest('svg')) dr += a; else if (/^(IMG|VIDEO)$/.test(e.tagName)) (/svg/.test((e.currentSrc || '').slice(0, 60) + (e.currentSrc || '').slice(-5)) ? dr += a : ph += a); else { const u = (cs.get(e).backgroundImage.match(/url\("?([^")]+)/) || [])[1]; if (u && !/svg/.test(u.slice(0, 40) + u.slice(-5))) ph += a; } });
  const pg = W * document.documentElement.scrollHeight; out.drawn = dr / pg > .08 && dr > ph ? [`絵 ${Math.round(100 * dr / pg)}%・写真 ${Math.round(100 * ph / pg)}%`] : [];
  return out;
}

function measure() {
  const vis = e => { const c = getComputedStyle(e), r = e.getBoundingClientRect(); return c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > .05 && r.width > 1 && r.height > 1; };
  const T = [], w = document.createTreeWalker(document.body, 4); let n;
  while (n = w.nextNode()) {
    const t = n.data.trim(), e = n.parentElement;
    if (!t || !e || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(e.tagName) || !vis(e)) continue;
    T.push({ s: Math.round(parseFloat(getComputedStyle(e).fontSize) * 2) / 2, n: t.length, t });
  }
  const long = {}; T.filter(x => x.n >= 30).forEach(x => long[x.s] = (long[x.s] || 0) + x.n);
  const body = +(Object.entries(long).sort((a, b) => b[1] - a[1])[0] || [0])[0], max = Math.max(0, ...T.map(x => x.s));
  const W = innerWidth, H = document.documentElement.scrollHeight, seen = new Set(); let area = 0;
  document.querySelectorAll('img,video,div,section,a,figure,span').forEach(e => {
    const r = e.getBoundingClientRect(); if (r.width < 200 || r.height < 120 || !vis(e)) return;
    const u = /^(IMG|VIDEO)$/.test(e.tagName) ? (e.currentSrc || e.src || 'v') : (getComputedStyle(e).backgroundImage.match(/url\("?([^")]+)/) || [])[1];
    if (!u || /svg/.test(u.slice(0, 40)) || /\.svg/.test(u)) return;
    const k = u.slice(0, 300) + Math.round(r.top + scrollY); if (seen.has(k)) return; seen.add(k); area += Math.min(r.width, W) * r.height;
  });
  return { body, max, ratio: body ? +(max / body).toFixed(1) : 0, sizes: new Set(T.map(x => x.s)).size,
    num40: T.filter(x => x.s >= 40 && /^[\d.,:–—\-+%℃°円¥$年月日時分]+$/.test(x.t)).length,
    imgPer: +(seen.size / (H / 900)).toFixed(1), imgShare: Math.round(100 * area / (W * H)) };
}

async function base(browser, url) {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  try {
    await p.goto(url, { timeout: 20000, waitUntil: 'domcontentloaded' }); await p.waitForTimeout(2500);
    const got = await p.evaluate(slop), hits = SLOP.filter(s => got[s[0]].length >= s[3]).map(s => ({ id: s[0], no: s[1], lv: s[2] ? 'FAIL' : 'WARN', msg: s[4], fix: s[5], ex: got[s[0]] }));
    await p.evaluate(async () => { for (let y = 0; y < Math.min(document.documentElement.scrollHeight, 15000); y += 1200) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
    await p.waitForTimeout(500);
    const m = await p.evaluate(measure), out = RULES.filter(r => r[2](r[1](m)));
    return { m, out, hits, fail: out.length >= 3 || hits.some(h => h.lv === 'FAIL') };
  } finally { await p.close(); }
}
module.exports = { base, RULES, SLOP };

if (require.main === module) (async () => {
  const files = process.argv.slice(2); if (!files.length) { console.log('使い方：node scripts/base.js <index.html か URL>...'); process.exit(2); }
  const b = await loadPw().chromium.launch(); let bad = 0;
  for (const f of files) {
    const { m, out, hits, fail } = await base(b, /^(https?|file):/.test(f) ? f : 'file://' + path.resolve(f)); bad += fail;
    console.log(`\n${f}`);
    for (const r of RULES) { const v = r[1](m), x = r[2](v); console.log(`${x ? '外' : '　'} ${r[0]}：${v}（実在の中央値 ${r[3]}）${x ? ' → ' + r[5] : ''}`); }
    console.log(`${out.length >= 3 ? 'FAIL' : 'OK'} 6つの数のうち${out.length}つが実在の範囲の外（3つ以上は、実在143件で5件だけ）`);
    for (const h of hits) console.log(`${h.lv} ${h.id}（principles ${h.no}）：${h.msg} ${h.ex.length > 1 ? h.ex.length + 'か所 ' : ''}「${h.ex.slice(0, 3).join('」「')}」 → ${h.fix}`);
    console.log(fail ? '土台がまだ。らしさを足す前に直す' : '土台は通った');
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
