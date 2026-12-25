// 使い方: node scripts/findable.js <html のパス か URL> [--allow id,id] [--json]
// 検索エンジンと AI（検索のボット・画面を操作するエージェント）が、ページを読めて・引用できて・押せるかを測る。
// FAIL が1つでも残っていれば終了コード 1。しきい値の出典は references/search.md。
// URL のときだけ robots.txt・sitemap・llms.txt も見る（トップの robots.txt が * に許していないページは開かない）。
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const loadPw = () => { try { return require('playwright'); } catch (e) { return require(execSync('npm root -g').toString().trim() + '/playwright'); } };

const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const asJson = args.includes('--json');
const allow = (opt('allow') || '').split(',').filter(Boolean);
const target = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--allow');

// 検索・回答に出るためのボットと、学習のためのボットは別（OpenAI・Anthropic・Google の公式の説明）
const SEARCH_BOTS = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot'];
const TRAIN_BOTS = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot'];

// robots.txt：User-agent の組を読み、いちばん長く当たる規則で決める（同じ長さなら Allow が勝つ。RFC 9309）
function parseRobots(txt) {
  const groups = []; let g = null, open = false;
  for (const line of txt.split(/\r?\n/)) {
    const m = line.replace(/#.*/, '').match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/); if (!m) continue;
    const k = m[1].toLowerCase(), v = m[2];
    if (k === 'user-agent') { if (!open) { g = { ua: [], rules: [] }; groups.push(g); open = true; } g.ua.push(v.toLowerCase()); }
    else if (k === 'allow' || k === 'disallow') { open = false; if (g && v) g.rules.push([k, v]); }
    else if (k !== 'sitemap') open = false;
  }
  return (bot, p) => {
    const b = bot.toLowerCase();
    let gs = groups.filter(x => x.ua.includes(b)); if (!gs.length) gs = groups.filter(x => x.ua.includes('*'));
    let best = null;
    for (const [k, v] of gs.flatMap(x => x.rules)) {
      const re = new RegExp('^' + v.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\?\$$/, '$'));
      if (re.test(p) && (!best || v.length > best[1].length || (v.length === best[1].length && k === 'allow'))) best = [k, v];
    }
    return !best || best[0] === 'allow';
  };
}

// スクリプトを動かさずに読める文字（多くの AI のボットはスクリプトを動かさない）
const rawText = html => html.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, ' ').replace(/^[\s\S]*?<body[^>]*>/i, '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, '');
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')); return m ? (m[2] ?? m[3] ?? m[4] ?? '').trim() : null; };

function head(html) {
  const metas = html.match(/<meta\b[^>]*>/gi) || [], links = html.match(/<link\b[^>]*>/gi) || [];
  const meta = n => { const t = metas.find(x => (attr(x, 'name') || attr(x, 'property') || '').toLowerCase() === n); return t ? attr(t, 'content') : null; };
  const ld = { types: [], broken: 0, blocks: 0 };
  for (const [, body] of html.matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    ld.blocks++;
    try { const walk = o => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (o['@type']) ld.types.push(...[].concat(o['@type'])); Object.values(o).forEach(walk); } }; walk(JSON.parse(body)); } catch (e) { ld.broken++; }
  }
  ld.types = [...new Set(ld.types)];
  const canon = links.find(x => /\bcanonical\b/i.test(attr(x, 'rel') || ''));
  return { title: ((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim(), description: meta('description'), robots: [meta('robots'), meta('googlebot')].filter(Boolean).join(','), ogImage: meta('og:image'), canonical: canon ? attr(canon, 'href') : null, lang: attr((html.match(/<html\b[^>]*>/i) || [''])[0], 'lang'), h1Raw: (html.match(/<h1\b/gi) || []).length, ld };
}

function probe() {
  const vis = e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0 && r.right + scrollX > 0 && r.bottom + scrollY > 0; }; // 画面の外へ逃がした読み上げ用の物は数えない
  const label = e => `<${e.tagName.toLowerCase()}${e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/)[0] : ''}>`;
  // 読み上げの名前：aria-label → aria-labelledby → 中の文字 → 中の画像の alt・SVG の title → title
  const name = e => { const by = e.getAttribute('aria-labelledby'); return (e.getAttribute('aria-label') || (by && by.split(/\s+/).map(i => document.getElementById(i)?.textContent || '').join('')) || e.textContent || e.value || [...e.querySelectorAll('img[alt]')].map(i => i.alt).join('') || e.querySelector('svg title')?.textContent || e.title || '').trim(); };
  const acts = [...document.querySelectorAll('a[href],button,[role=button],[role=link],[role=tab],summary')].filter(e => vis(e) && !e.closest('[aria-hidden="true"]'));
  const noName = acts.filter(e => !name(e)).map(label);
  // 見た目だけのボタン：指の形のカーソルなのに、押せる役割が無い（親から受け継いだカーソルは数えない）
  const native = 'a,button,input,select,textarea,label,summary,option,video,audio,[role],[tabindex],[contenteditable]';
  const fake = [...document.querySelectorAll('div,span,li,p,img,svg')].filter(e => vis(e) && getComputedStyle(e).cursor === 'pointer' && !e.closest(native) && !e.querySelector('a,button,input,[role]') && getComputedStyle(e.parentElement).cursor !== 'pointer').map(label);
  const fields = [...document.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=reset]):not([type=image]),select,textarea')].filter(vis);
  const noLabel = fields.filter(e => !(e.labels && e.labels.length) && !e.getAttribute('aria-label') && !e.getAttribute('aria-labelledby') && !e.title).map(e => `<${e.tagName.toLowerCase()} ${e.name || e.type || ''}>`);
  const imgs = [...document.querySelectorAll('img')];
  return { text: (document.body.innerText || '').replace(/\s+/g, '').length, h1: document.querySelectorAll('h1').length, main: !!document.querySelector('main,[role=main]'), acts: acts.length, noName, fake, noLabel, fields: fields.length, tiny: acts.filter(e => { const r = e.getBoundingClientRect(); return r.width * r.height < 64 && !/sr-only|visually-hidden|screen-reader/.test(e.className) && !/^#/.test(e.getAttribute('href') || ''); }).length, imgs: imgs.length, noAlt: imgs.filter(i => !i.hasAttribute('alt')).length, noSize: imgs.filter(i => vis(i) && !(i.getAttribute('width') && i.getAttribute('height')) && getComputedStyle(i).aspectRatio === 'auto' && getComputedStyle(i).position !== 'absolute').length, cls: +(window.__cls || 0).toFixed(3) };
}

async function measure(browser, target) {
  const isUrl = /^https?:/.test(target), r = { target };
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'ja-JP' });
  try {
    await ctx.addInitScript(() => { window.__cls = 0; try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch (e) {} });
    let html;
    if (isUrl) {
      const u = new URL(target), get = async p => { try { const x = await ctx.request.get(new URL(p, u.origin).href, { timeout: 20000 }); const t = await x.text(); return { ok: x.ok(), type: x.headers()['content-type'] || '', text: t }; } catch (e) { return { ok: false, text: '', type: '', err: String(e.message).slice(0, 80) }; } };
      const rb = await get('/robots.txt'), isTxt = rb.ok && !/^\s*</.test(rb.text);
      const can = parseRobots(isTxt ? rb.text : '');
      r.robotsTxt = isTxt; r.sitemap = isTxt && /^\s*sitemap\s*:/im.test(rb.text);
      r.blockedSearch = SEARCH_BOTS.filter(b => !can(b, u.pathname)); r.blockedTrain = TRAIN_BOTS.filter(b => !can(b, u.pathname));
      if (!can('*', u.pathname)) { r.error = 'robots.txt が * に許していない'; return r; }
      const ll = await get('/llms.txt'); r.llmsTxt = ll.ok && !/^\s*</.test(ll.text) && !/html/.test(ll.type);
      const pg = await ctx.request.get(target, { timeout: 30000 }); r.status = pg.status();
      if (!pg.ok()) { r.error = `HTTP ${pg.status()}`; return r; }
      r.xRobots = pg.headers()['x-robots-tag'] || ''; html = await pg.text();
    } else html = fs.readFileSync(target, 'utf8');
    Object.assign(r, head(html)); r.rawChars = rawText(html).length;
    const p = await ctx.newPage();
    await p.goto(isUrl ? target : 'file://' + path.resolve(target), { waitUntil: 'load', timeout: 45000 }).catch(e => { r.loadError = e.message.slice(0, 80); });
    await p.waitForTimeout(2500);
    r.dom = await p.evaluate(probe);
  } catch (e) { r.error = String(e.message || e).slice(0, 120); } finally { await ctx.close(); }
  return r;
}

function judge(r) {
  const f = []; const add = (lv, id, msg, fix) => { if (!allow.includes(id)) f.push({ lv, id, msg, fix }); };
  const list = a => [...new Set(a)].slice(0, 4).join(' '), d = r.dom || {};
  const rob = `${r.robots || ''},${r.xRobots || ''}`.toLowerCase();
  if (/noindex|\bnone\b/.test(rob)) add('FAIL', 'noindex', 'noindex が付いている', '公開するページなら外す');
  if (/nosnippet|max-snippet\s*:\s*0\b/.test(rob)) add('WARN', 'nosnippet', 'nosnippet（max-snippet:0）が付いている', '検索の説明文と、AI による概要・AI モードの両方から外れる。わざとでなければ外す');
  if (r.blockedSearch && r.blockedSearch.length) add('WARN', 'search-bot', `robots.txt が検索・回答のボットを止めている：${r.blockedSearch.join('・')}`, '学習だけ断るなら GPTBot・ClaudeBot・Google-Extended を止め、検索のボットは通す');
  if (!r.title) add('FAIL', 'title', '<title> が無い（スクリプトの前の HTML）', 'ページごとに、何の・どこの・何のページかを書く');
  if (!r.description) add('WARN', 'description', 'meta description が無い', 'そのページの中身を1〜2文で。全ページ同じにしない');
  if (!r.lang) add('FAIL', 'lang', '<html lang> が無い', '<html lang="ja">');
  if (r.canonical === null && /^https?:/.test(r.target)) add('WARN', 'canonical', 'canonical が無い', '同じ中身に複数の URL があるときの正しい1つを書く');
  if (d.h1 !== undefined && d.h1 !== 1) add('WARN', 'h1', `h1 が ${d.h1} 個`, 'ページの題を1つだけ h1 に。画像の題なら alt に題を書く');
  if (d.text > 200 && r.rawChars < d.text * .5) add('FAIL', 'js-only', `スクリプトを動かさないと文字の ${Math.round((1 - r.rawChars / d.text) * 100)}% が読めない（HTML ${r.rawChars}字・表示 ${d.text}字）`, '題・値段・営業時間・本文は最初の HTML に書く（サーバーか書き出しで）');
  if (r.ld && r.ld.broken) add('FAIL', 'jsonld-broken', `読めない JSON-LD が ${r.ld.broken} 個`, 'JSON として読める形に直す（値の中の生の改行が多い）');
  if (r.ld && !r.ld.blocks) add('WARN', 'jsonld', '構造化データ（JSON-LD）が無い', 'ページの種類に合う型を1つ。画面に出ている値だけを書く（search.md の表）');
  if (d.noName && d.noName.length) add('FAIL', 'no-name', `名前の無いリンク・ボタンが ${d.noName.length} 個（${list(d.noName)}）`, '文字を入れるか、印だけなら aria-label');
  if (d.fake && d.fake.length) add('FAIL', 'fake-button', `押せる見た目なのに <button>・<a> でない物が ${d.fake.length} 個（${list(d.fake)}）`, '<button> か <a href> にする');
  if (d.noLabel && d.noLabel.length) add('FAIL', 'no-label', `ラベルの無い入力欄が ${d.noLabel.length} 個（${list(d.noLabel)}）`, '<label for> でつなぐ。placeholder はラベルの代わりにしない');
  if (d.tiny) add('WARN', 'tiny-target', `8×8px より小さい押す所が ${d.tiny} 個`, '画面を見て操作するエージェントに無視される。人の指のためには 44px 前後');
  if (d.noAlt) add('WARN', 'alt', `alt の無い画像が ${d.noAlt}/${d.imgs} 枚`, '何が写っているかを書く。飾りなら alt=""');
  if (d.cls > .1) add('WARN', 'layout-shift', `読み込み中に画面がずれる（CLS ${d.cls}）`, '画像・動画・広告の枠に width と height か aspect-ratio');
  else if (d.noSize) add('WARN', 'img-size', `大きさの決まっていない画像が ${d.noSize} 枚`, 'width と height を書いて、読み込む前から場所を取る');
  return f;
}

module.exports = { parseRobots, rawText, head, measure, judge };
if (require.main === module) (async () => {
  if (!target) { console.error('usage: node scripts/findable.js <file.html|url> [--allow id,id] [--json]'); process.exit(2); }
  const b = await loadPw().chromium.launch({ proxy: /^https?:/.test(target) && process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined });
  const r = await measure(b, target); await b.close();
  if (r.error) { console.error('測れない：' + r.error); process.exit(2); }
  const f = judge(r);
  if (asJson) console.log(JSON.stringify({ ...r, findings: f }, null, 1));
  else {
    console.log(`題「${r.title}」・lang ${r.lang}・h1 ${r.dom?.h1}・HTML だけで読める文字 ${r.rawChars}／表示 ${r.dom?.text}・JSON-LD ${r.ld.types.join(', ') || 'なし'}・押せる物 ${r.dom?.acts}・CLS ${r.dom?.cls}`);
    if (r.robotsTxt !== undefined) console.log(`robots.txt ${r.robotsTxt ? 'あり' : 'なし'}・sitemap の行 ${r.sitemap ? 'あり' : 'なし'}・学習を断っているボット ${r.blockedTrain.join('・') || 'なし'}・llms.txt ${r.llmsTxt ? 'あり' : 'なし'}（無くてよい）`);
    for (const x of f) console.log(`${x.lv.padEnd(4)} ${x.id}: ${x.msg}\n          → ${x.fix}`);
    const n = f.filter(x => x.lv === 'FAIL').length; console.log(`\nFAIL ${n} / WARN ${f.length - n}`);
  }
  process.exit(f.some(x => x.lv === 'FAIL') ? 1 : 0);
})();
