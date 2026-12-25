// 使い方: node scripts/audit.js <html のパス か URL> [--widths 320,390,768,1024,1440] [--links] [--allow id,id] [--out フォルダ] [--json]
// 種類を問わず、ページが「壊れていないか・だれでも使えるか」を、実際に描いた画面で測る（CSS の記述だけでは判断しない）。
// 結果は FAIL／WARN／未確認 の3つ。測れなかったものは合格にせず、必ず「未確認」に出す。FAIL が残っていれば終了コード 1。
// しきい値は WCAG 2.2 の A・AA（達成基準の番号を msg に書く）。出典は references/standards.md。
// 見た目の AI っぽさは site-skills の inspect.js、検索と AI からの読みやすさは findable.js が受け持つ。
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const loadPw = () => { try { return require('playwright'); } catch (e) { return require(execSync('npm root -g').toString().trim() + '/playwright'); } };

// 画面の中で測る。w＝画面の幅
function probe(w) {
  const rgb = c => { const m = (c.match(/[\d.]+/g) || []).map(Number); if (/^color\(srgb/.test(c)) for (let i = 0; i < 3; i++) m[i] *= 255; else if (!/^rgba?\(/.test(c)) return null; return [m[0], m[1], m[2], m.length > 3 ? m[3] : 1]; };
  const over = (f, b) => [0, 1, 2].map(i => f[i] * f[3] + b[i] * (1 - f[3])).concat(1);
  const lum = c => { const [r, g, b] = c.slice(0, 3).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const fades = el => { let o = 1; for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; };
  const vis = el => { const s = getComputedStyle(el), r = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility === 'visible' && r.width > 1 && r.height > 1 && (!el.checkVisibility || el.checkVisibility()) && fades(el) > .05; }; // checkVisibility：閉じた details の中身を除く
  // 読み上げだけの文字（1px に切り抜く）や、切り抜かれて見えない文字は、見た目の検査では数えない
  const clipped = el => { const r = el.getBoundingClientRect(), z = getComputedStyle(el); if (r.right + scrollX <= 0 || r.bottom + scrollY <= 0 || (z.overflow !== 'visible' && r.height < parseFloat(z.fontSize) * .6)) return true; for (let a = el; a; a = a.parentElement) { const s = getComputedStyle(a); if (/inset\(50%|inset\(100%/.test(s.clipPath) || s.clip === 'rect(0px, 0px, 0px, 0px)') return true; if (a !== el && s.overflow !== 'visible') { const q = a.getBoundingClientRect(); if (r.right <= q.left + 1 || r.left >= q.right - 1 || r.bottom <= q.top + 1 || r.top >= q.bottom - 1 || q.width < 3 || q.height < 3) return true; } } return false; };
  const own = el => [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').replace(/\s+/g, ' ').trim();
  const tag = el => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '');
  const q = (el, n = 16) => `${tag(el)}「${(el.innerText || el.alt || '').replace(/\s+/g, ' ').trim().slice(0, n)}」`;
  // 文字の下の地の色。写真・グラデーションの上なら null（計算では決まらない＝未確認）
  const ground = el => {
    const layers = []; let base = null;
    for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundImage !== 'none' || ['::before', '::after'].some(k => { const z = getComputedStyle(e, k); return z.content !== 'none' && z.position === 'absolute' && (z.backgroundImage !== 'none' || (rgb(z.backgroundColor) || [0, 0, 0, 0])[3] > 0) && parseFloat(z.width) * parseFloat(z.height) > 2000; })) return null; const c = rgb(s.backgroundColor); if (!c) return null; if (c[3] > 0) layers.push(c); if (c[3] === 1) { base = e; break; } if (s.backdropFilter && s.backdropFilter !== 'none') return null; }
    let c = [255, 255, 255, 1]; for (const l of layers.reverse()) c = over(l, c); return { c, base };
  };
  const out = { w, overflow: 0, stick: [], overlap: [], lowContrast: [], unknownContrast: 0, hiddenLow: 0, textEls: 0, colorLink: [], smallTarget: [], broken: [], badAlt: [], skips: [], bigText: [], noMain: false, zoom: null, deadHash: [] };
  const root = document.scrollingElement || document.documentElement;
  // elementsFromPoint は pointer-events:none の写真を返さないので、測る間だけ外す
  const pe = document.createElement('style'); pe.textContent = '*{pointer-events:auto!important}'; document.head.append(pe);
  const text = [...document.body.querySelectorAll('*')].filter(el => !/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION)$/.test(el.tagName) && !el.closest('svg') && own(el) && vis(el) && !clipped(el));
  out.textEls = text.length;

  // 横のはみ出し（1.4.10 は 320px で2方向のスクロールが要らないこと）
  out.overflow = Math.max(0, root.scrollWidth - document.documentElement.clientWidth);
  // 途中の箱で切られている物は、はみ出しの原因ではない
  const cut = e => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) if (getComputedStyle(a).overflowX !== 'visible') return true; return false; };
  if (out.overflow > 1) out.stick = [...document.body.querySelectorAll('*')].filter(e => { if (!vis(e) || clipped(e)) return false; const r = e.getBoundingClientRect(); return r.right + scrollX > document.documentElement.clientWidth + 1 && getComputedStyle(e).position !== 'fixed' && !cut(e); }).filter((e, i, a) => !a.some(x => x !== e && e.contains(x))).slice(0, 5).map(e => q(e));

  // 文字どうしの重なり。行の箱を比べる（固定の帯は、動かせば外れるので数えない）
  const fixed = el => { for (let e = el; e; e = e.parentElement) if (/fixed|sticky/.test(getComputedStyle(e).position)) return true; return false; };
  const lines = []; const rg = document.createRange();
  // 箱で切られて見えない所（「…」で省いた字など）は重なりに数えない
  const frame = el => { let l = -1e9, r = 1e9, t = -1e9, b = 1e9; for (let a = el; a && a !== document.body; a = a.parentElement) { const s = getComputedStyle(a); if (s.overflowX === 'visible' && s.overflowY === 'visible') continue; const q = a.getBoundingClientRect(); l = Math.max(l, q.left); r = Math.min(r, q.right); t = Math.max(t, q.top); b = Math.min(b, q.bottom); } return { l, r, t, b }; };
  for (const el of text) { if (fixed(el) || el.closest('[aria-hidden="true"],rt,ruby')) continue; const F = frame(el), fs = parseFloat(getComputedStyle(el).fontSize); for (const n of el.childNodes) { if (n.nodeType !== 3 || !n.textContent.trim()) continue; rg.selectNodeContents(n); for (const r of rg.getClientRects()) if (r.width > 4 && r.height > 4) { const cut = Math.max(0, (r.height - fs) / 2); { const g = { el, x: Math.max(F.l, r.left), X: Math.min(F.r, r.right), y: Math.max(F.t, r.top + cut) + scrollY, Y: Math.min(F.b, r.bottom - cut) + scrollY }; if (g.X - g.x > 2 && g.Y - g.y > 2) lines.push(g); } } } }
  lines.sort((a, b) => a.y - b.y);
  for (let i = 0; i < lines.length && out.overlap.length < 6; i++) for (let j = i + 1; j < lines.length && lines[j].y < lines[i].Y; j++) {
    const a = lines[i], b = lines[j]; if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
    const ix = Math.min(a.X, b.X) - Math.max(a.x, b.x), iy = Math.min(a.Y, b.Y) - Math.max(a.y, b.y); if (ix <= 2 || iy <= 2) continue;
    if (ix * iy > .25 * Math.min((a.X - a.x) * (a.Y - a.y), (b.X - b.x) * (b.Y - b.y))) { out.overlap.push(`${q(a.el, 10)} と ${q(b.el, 10)}`); break; }
  }

  // 文字と地の明るさの差（1.4.3：4.5:1、大きな文字 3:1）
  for (const el of text) {
    const s = getComputedStyle(el); if (el.closest('[disabled],[aria-disabled="true"],[inert]')) continue;
    if (!/[\p{L}\p{N}]/u.test(own(el))) continue;
    const g = ground(el), f = rgb(s.color); if (!g || !f || s.webkitTextFillColor !== s.color || s.mixBlendMode !== 'normal') { out.unknownContrast++; continue; }
    f[3] *= fades(el); const px = parseFloat(s.fontSize), large = px >= 24 || (px >= 18.66 && +s.fontWeight >= 700); const r = ratio(over(f, g.c), g.c);
    if (r >= (large ? 3 : 4.5)) continue;
    // 足りないと出たものだけ、画面に出して下に写真や別の面が無いかを見る（重ねた写真の上なら計算が合わない）
    el.scrollIntoView({ block: 'center', inline: 'nearest' }); const b = el.getBoundingClientRect(); const st = document.elementsFromPoint(Math.min(innerWidth - 1, Math.max(0, b.left + b.width / 2)), Math.min(innerHeight - 1, Math.max(0, b.top + b.height / 2))); const me = st.findIndex(x => x === el || el.contains(x));
    const under = me < 0 ? null : st.slice(me + 1).find(x => !x.contains(el) && (/^(IMG|VIDEO|CANVAS|PICTURE|IFRAME)$/i.test(x.tagName) || x.closest('svg') || getComputedStyle(x).backgroundImage !== 'none' || (rgb(getComputedStyle(x).backgroundColor) || [0, 0, 0, 1])[3] > 0));
    if (me < 0 || (under && !(g.base && under.contains(g.base)))) { out.unknownContrast++; continue; }
    if (el.closest('[aria-hidden="true"]')) { out.hiddenLow++; continue; } // 飾りの字は 1.4.3 の対象外。飾りかどうかは見て決める
    out.lowContrast.push({ t: q(el), r: +(Math.floor(r * 100) / 100).toFixed(2), need: large ? 3 : 4.5, px: Math.round(px) });
  }

  // 文の中のリンクが色だけで示されていないか（1.4.1。まわりの文字との差が 3:1 あれば WARN、無ければ FAIL）
  for (const a of document.querySelectorAll('p a[href],li a[href],dd a[href]')) {
    if (!vis(a) || clipped(a) || a.closest('nav,header,footer')) continue; const p = a.closest('p,li,dd'); if ((p.innerText.length - a.innerText.length) < 15 || !own(a)) continue;
    const s = getComputedStyle(a), t = getComputedStyle(p); if (s.display !== 'inline') continue;
    const cue = s.textDecorationLine !== 'none' || parseFloat(s.borderBottomWidth) > 0 || Math.abs(+s.fontWeight - +t.fontWeight) >= 200 || s.fontStyle !== t.fontStyle || s.backgroundImage !== 'none' || s.backgroundColor !== 'rgba(0, 0, 0, 0)' || a.querySelector('svg,img') || /[→›»↗]/.test(a.innerText) || ['::before', '::after'].some(k => !/^(none|normal)$/.test(getComputedStyle(a, k).content)) || [...a.children].some(c => getComputedStyle(c).textDecorationLine !== 'none');
    if (cue) continue; const c1 = rgb(s.color), c2 = rgb(t.color); if (c1 && c2) out.colorLink.push({ t: q(a), r: +ratio(c1, c2).toFixed(2) });
  }

  // 押す所の大きさ（2.5.8：24×24px。文の中のリンクと、まわりが空いている物は例外）
  const acts = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,summary,[role=button],[role=tab]')].filter(e => vis(e) && !clipped(e) && !e.closest('[aria-hidden="true"]'));
  const box = acts.map(e => { const r = e.getBoundingClientRect(); return { e, r, cx: r.left + r.width / 2, cy: r.top + r.height / 2, small: r.width < 23.5 || r.height < 23.5 }; });
  for (const b of box) { if (!b.small) continue; const s = getComputedStyle(b.e); if (s.display === 'inline' && b.e.parentElement && own(b.e.parentElement)) continue; if (/^(checkbox|radio)$/.test(b.e.type) && s.appearance !== 'none') continue; if (b.e.labels && [...b.e.labels].some(l => { const r = l.getBoundingClientRect(); return r.width >= 24 && r.height >= 24; })) continue;
    const hit = box.some(o => { if (o === b || o.e.contains(b.e) || b.e.contains(o.e)) return false; if (o.small) return Math.hypot(o.cx - b.cx, o.cy - b.cy) < 24; const dx = Math.max(o.r.left - b.cx, 0, b.cx - o.r.right), dy = Math.max(o.r.top - b.cy, 0, b.cy - o.r.bottom); return Math.hypot(dx, dy) < 12; });
    if (hit) out.smallTarget.push(`${q(b.e, 10)} ${Math.round(b.r.width)}×${Math.round(b.r.height)}`); }

  // 画像：読めない画像・ファイル名や「画像」だけの alt
  for (const i of document.images) { if (i.currentSrc && i.complete && !i.naturalWidth) out.broken.push(i.currentSrc.split('/').pop().slice(0, 40)); const a = i.getAttribute('alt'); if (a && /\.(jpe?g|png|webp|gif|avif|svg)$|^(image|img|photo|picture|画像|写真|イメージ|サムネイル)[\s_-]*\d*$/i.test(a.trim())) out.badAlt.push(a.trim().slice(0, 30)); }

  // 見出しの順番・見た目だけの見出しの候補・main・拡大を止めていないか
  const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(vis); let prev = 0; for (const h of hs) { const n = +h.tagName[1]; if (prev && n > prev + 1) out.skips.push(`h${prev}→h${n} ${q(h, 12)}`); prev = n; }
  out.headings = hs.length;
  const sizes = {}; for (const e of text) { const k = own(e).length; if (k >= 20) { const s = Math.round(parseFloat(getComputedStyle(e).fontSize)); sizes[s] = (sizes[s] || 0) + k; } } const body = +(Object.entries(sizes).sort((a, b) => b[1] - a[1])[0] || [16])[0];
  // 写真や塗りの下に隠れた字：字の上の点を調べ、いちばん手前が別の写真か、塗りのある箱なら隠れている。透ける画像（png・webp・svg）と、固定の帯は数えない
  out.covered = []; { const inst = y => scrollTo({ top: y, behavior: 'instant' }); const cover = (h, e) => { if (!h || h === e || e.contains(h) || h.contains(e)) return false; for (let a = h; a && !a.contains(e); a = a.parentElement) { const s = getComputedStyle(a); if (/fixed|sticky/.test(s.position)) return false; if (+s.opacity < .9) return false; } for (let a = h; a && !a.contains(e); a = a.parentElement) { if (/^(IMG|VIDEO)$/.test(a.tagName)) return !/\.(png|webp|svg|gif|avif)(\?|$)|^data:|^blob:/i.test(a.currentSrc || a.src || ''); const m = getComputedStyle(a).backgroundColor.match(/[\d.]+/g); if (m && (m[3] === undefined || +m[3] > .9)) return true; } return false; };
    for (const e of text) { if (out.covered.length >= 5) break; if (fixed(e) || e.closest('[aria-hidden=true]')) continue; const r0 = e.getBoundingClientRect(); if (r0.top < 90 || r0.bottom > innerHeight * .9) inst(r0.top + scrollY - innerHeight * .4);
      let n = 0, c = 0; for (const x of e.childNodes) { if (x.nodeType !== 3 || !x.data.trim()) continue; const g = document.createRange(), L = x.data.length, st = Math.max(1, Math.floor(L / 24)); for (let i = 0; i < L; i += st) { if (/\s/.test(x.data[i])) continue; g.setStart(x, i); g.setEnd(x, i + 1); const b = g.getBoundingClientRect(); if (!b.width) continue; const X = b.left + b.width / 2, Y = b.top + b.height / 2; if (X < 0 || Y < 0 || X >= innerWidth || Y >= innerHeight) continue; n++; if (cover(document.elementFromPoint(X, Y), e)) c++; } }
      if (c && c / n >= .1 && !clipped(e)) out.covered.push(`${q(e)} ${Math.round(c / n * 100)}%`); } inst(0); }
  // 切られて押せない所：横に送れない箱か画面の端で、幅の3割より多く切れたボタン・リンク・入力欄
  out.cutCtl = acts.filter(e => { if (fixed(e)) return false; const r = e.getBoundingClientRect(); let L = 0, R = document.documentElement.clientWidth; for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll') return false; if (o !== 'visible') { const q = a.getBoundingClientRect(); L = Math.max(L, q.left); R = Math.min(R, q.right); } } const seen = Math.min(R, r.right) - Math.max(L, r.left); return seen > 0 && seen < r.width * .7; }).slice(0, 5).map(e => q(e));
  out.bigText = text.filter(e => { const t = own(e), s = parseFloat(getComputedStyle(e).fontSize); return s >= body * 1.5 && t.length >= 4 && t.length <= 40 && !/^[\d,.¥￥$%円〜~:\-/\s年月日]+$/.test(t) && !e.closest('h1,h2,h3,h4,h5,h6,a,button,th,summary,label,blockquote,[role=heading],[aria-hidden="true"]'); }).slice(0, 4).map(e => q(e));
  out.noMain = !document.querySelector('main,[role=main]');
  const vp = document.querySelector('meta[name=viewport]')?.content || ''; const mx = vp.match(/maximum-scale\s*=\s*([\d.]+)/); out.zoom = !vp ? 'none' : /user-scalable\s*=\s*(no|0)\b/i.test(vp) || (mx && +mx[1] < 2) ? vp : null;
  for (const a of document.querySelectorAll('a[href^="#"]')) { const id = decodeURIComponent(a.getAttribute('href').slice(1)); if (id && id !== 'top' && !/^[!/]/.test(id) && !document.getElementById(id) && !document.getElementsByName(id).length) out.deadHash.push('#' + id); }
  pe.remove(); scrollTo(0, 0); return out;
}

// Tab で順に移り、印が見えるか（2.4.7）、固定の帯などに全部隠れていないか（2.4.11）、抜けられるか（2.1.2）を見る
async function keyboard(p, max = 30) {
  // 印の出方：本人・疑似要素・親の、輪・影・線・色のどれか1つでも変われば「見える」とする
  const sig = () => { const e = document.querySelector('[data-audit-focus]'); if (!e) return ''; const g = (x, k) => { const s = getComputedStyle(x, k); return [s.outlineStyle === 'none' || s.outlineWidth === '0px' ? 'none' : s.outlineStyle + s.outlineWidth + s.outlineColor, s.boxShadow, s.border, s.backgroundColor, s.backgroundImage, s.color, s.textDecoration, s.opacity, s.transform, s.content, s.filter].join('|'); }; return [g(e), g(e, '::before'), g(e, '::after'), e.parentElement ? g(e.parentElement) : '', ...[...e.children].slice(0, 3).map(c => g(c))].join('~'); };
  const r = { tried: 0, noRing: [], hidden: [], redrawn: [], trap: null, end: false }; let last = null, same = 0;
  await p.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation-play-state:paused!important}' }).catch(() => {});
  for (let i = 0; i < max; i++) {
    await p.keyboard.press('Tab');
    const c = await p.evaluate(() => { document.querySelector('[data-audit-focus]')?.removeAttribute('data-audit-focus'); const e = document.activeElement; if (!e || e === document.body || e === document.documentElement) return null; if (!window.__auditId) window.__auditId = 0; if (!e.__auditId) e.__auditId = ++window.__auditId; e.setAttribute('data-audit-focus', ''); const b = e.getBoundingClientRect(); const pts = [[.5, .5], [.1, .1], [.9, .1], [.1, .9], [.9, .9]].map(([x, y]) => [b.left + b.width * x, b.top + b.height * y]).filter(([x, y]) => x >= 0 && y >= 0 && x < innerWidth && y < innerHeight); const seen = pts.some(([x, y]) => { const t = document.elementFromPoint(x, y); return t && (t === e || e.contains(t) || t.contains(e) || [...(e.labels || [])].some(l => l.contains(t))); }); return { id: e.__auditId, n: `${e.tagName.toLowerCase()}「${(e.innerText || e.getAttribute('aria-label') || e.name || e.querySelector?.('img')?.alt || '').replace(/\s+/g, ' ').trim().slice(0, 14)}」`, size: b.width * b.height, inView: pts.length > 0, seen, frame: e.tagName === 'IFRAME', parts: /^(date|time|datetime-local|month|week)$/.test(e.type) || /^(VIDEO|AUDIO)$/.test(e.tagName) }; });
    if (!c) { r.end = i > 0; break; }
    if (c.id === last) { if (++same >= (c.parts ? 8 : 3)) { r.trap = c.n; break; } } else same = 0; last = c.id;
    if (c.id === 1 && i > 0) { r.end = true; break; }
    r.tried++; if (c.frame || c.size < 4) continue;
    if (c.inView && !c.seen) r.hidden.push(c.n);
    const on = await p.evaluate(sig); await p.evaluate(() => { const e = document.querySelector('[data-audit-focus]'); e.blur(); }); const off = await p.evaluate(sig);
    if (!on || !off) r.redrawn.push(c.n); // フォーカスで描き直される部品は、同じ要素で比べられない
    else if (on === off && !same) r.noRing.push(c.n); // 日付の欄の中の2つめから先は、ブラウザが描く印なので見えない
    // 日付の欄や動画は、中に止まる所が何個もあり、戻すと先頭からになって抜けられない。戻さずに次へ進む
    if (!c.parts) await p.evaluate(() => document.querySelector('[data-audit-focus]')?.focus({ focusVisible: true, preventScroll: true }));
  }
  return r;
}

async function links(ctx, target, hrefs, limit = 40) {
  const isUrl = /^https?:/.test(target), dead = [], unknown = []; const base = isUrl ? new URL(target) : null; const list = [...new Set(hrefs.map(h => h.split('#')[0]))].filter(h => h && (isUrl ? h.startsWith(base.origin) : true));
  const local = list.filter(h => h.startsWith('file://')), web = list.filter(h => /^https?:/.test(h)).slice(0, limit);
  for (const h of local) if (!fs.existsSync(decodeURIComponent(new URL(h).pathname))) dead.push(path.basename(h));
  let i = 0; await Promise.all([0, 1, 2, 3].map(async () => { while (i < web.length) { const h = web[i++]; try { const x = await ctx.request.get(h, { timeout: 15000 }); if ([404, 410].includes(x.status())) dead.push(`${x.status()} ${h.slice(0, 70)}`); else if (!x.ok()) unknown.push(`${x.status()} ${h.slice(0, 70)}`); } catch (e) { unknown.push(`つながらない ${h.slice(0, 70)}`); } } }));
  return { checked: local.length + web.length, skipped: list.length - local.length - web.length, dead, unknown };
}

async function run(browser, target, { widths = [320, 390, 768, 1024, 1440], checkLinks = false, out = null } = {}) {
  const isUrl = /^https?:/.test(target), url = isUrl ? target : 'file://' + path.resolve(target); const res = { target, pages: [], errors: [], consoleErrors: [], failed: [] };
  if (out) fs.mkdirSync(out, { recursive: true });
  await Promise.all(widths.map(async w => {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 }, locale: 'ja-JP' }); const p = await ctx.newPage(); const main = w === widths[widths.length - 1];
    if (main) { p.on('pageerror', e => res.errors.push(String(e.message).slice(0, 120))); p.on('console', m => { if (m.type() === 'error') res.consoleErrors.push(m.text().slice(0, 120)); }); p.on('response', x => { if (x.status() >= 400) res.failed.push(`${x.status()} ${x.url().slice(0, 80)}`); }); }
    try {
      const x = await p.goto(url, { waitUntil: 'load', timeout: 40000 }).catch(e => { if (!/Timeout/.test(e.message)) throw e; return null; }); if (x && x.status() >= 400) throw new Error(`HTTP ${x.status()}`);
      // 遅れて読む画像を出すために、下まで送って戻る
      await p.evaluate(async () => { for (let y = 0, n = 0; y < document.documentElement.scrollHeight && n < 40; y += innerHeight * .8, n++) { scrollTo(0, y); await new Promise(z => setTimeout(z, 60)); } scrollTo(0, 0); }); await p.waitForTimeout(700);
      if (out) await p.screenshot({ path: path.join(out, `${w}.png`), fullPage: true }).catch(() => {});
      const m = await p.evaluate(probe, w); res.pages.push(m);
      if (main) { const hrefs = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => a.href)); if (checkLinks) res.links = await links(ctx, target, hrefs); await p.evaluate(() => scrollTo(0, 0)); res.keys = await keyboard(p).catch(e => ({ error: e.message.slice(0, 80) })); }
    } catch (e) { res.pages.push({ w, error: String(e.message).split('\n')[0].slice(0, 120) }); } finally { await ctx.close(); }
  }));
  res.pages.sort((a, b) => a.w - b.w); return res;
}

function judge(r, allow = []) {
  const f = []; const add = (lv, id, msg, fix) => { if (!allow.includes(id)) f.push({ lv, id, msg, fix }); }; const top = (a, n = 3) => [...new Set(a)].slice(0, n).join('、'); const U = '未確認';
  const ok = r.pages.filter(p => !p.error), at = k => ok.filter(k).map(p => p.w + 'px').join('・');
  for (const p of r.pages.filter(p => p.error)) add(U, 'open', `${p.w}px で開けなかった（${p.error}）`, 'この幅は何も確かめていない');
  if (!ok.length) return f; const wide = ok[ok.length - 1], narrow = ok.find(p => p.w >= 360) || ok[0];
  const ov = ok.filter(p => p.overflow > 1); if (ov.length) add('FAIL', 'overflow', `横にはみ出す：${ov.map(p => `${p.w}px で +${p.overflow}px`).join('、')}（${top(ov[0].stick)}）［1.4.10］`, '幅の固定・長い英数字・大きな表を見る。表と地図は、その箱の中だけ横に送る。縦書きで横へ送る設計なら --allow overflow');
  const lap = ok.filter(p => p.overlap.length); if (lap.length) add('WARN', 'overlap', `文字が重なっている（${at(p => p.overlap.length)}）：${top(lap[0].overlap)}`, '画面を見て、読めないなら直す');
  const cv = ok.filter(p => (p.covered || []).length); if (cv.length) add('WARN', 'covered-text', `字が写真や塗りの下に隠れている（${cv.map(p => p.w + 'px').join('・')}）：${top(cv[0].covered)}`, 'その幅で、字を小さくするか、写真をずらす。画面を見て決める');
  const cc = ok.filter(p => p.cutCtl.length); if (cc.length) add('WARN', 'cut-control', `押す所が画面や箱の端で切れている（${cc.map(p => p.w + 'px').join('・')}）：${top(cc[0].cutCtl)}`, '並びを1列にするか、その箱の中だけ横に送れるようにする。横に流す飾りなら残してよい');
  const lc = new Map(); for (const p of ok) for (const x of p.lowContrast) if (!lc.has(x.t)) lc.set(x.t, x); if (lc.size) add('FAIL', 'contrast', `文字と地の差が足りない所が ${lc.size}：${[...lc.values()].sort((a, b) => a.r - b.r).slice(0, 4).map(x => `${x.t} ${x.r}:1（要 ${x.need}）`).join('、')}［1.4.3］`, '文字を濃くするか地を替える。大きな文字（24px 以上・太字 18.66px 以上）だけ 3:1');
  if (wide.hiddenLow) add(U, 'contrast-decor', `読み上げから外した（aria-hidden）薄い字が ${wide.hiddenLow} か所`, '飾りなら対象外。読ませたい字なら、aria-hidden を外して濃くする');
  if (wide.unknownContrast) add(U, 'contrast-photo', `写真・グラデーション・重ねた面の上の文字 ${wide.unknownContrast} か所は、差を計算できない`, 'スクリーンショットで、文字のすぐ下のいちばん近い色を拾って測る');
  const cl = wide.colorLink; const bad = cl.filter(x => x.r < 3); if (bad.length) add('FAIL', 'color-link', `文の中のリンクが色だけで、まわりの文字との差も 3:1 未満：${top(bad.map(x => `${x.t} ${x.r}:1`))}［1.4.1］`, '下線を付ける'); else if (cl.length) add('WARN', 'color-link', `文の中のリンクの印が色だけ：${top(cl.map(x => x.t))}`, '下線を付ける。付けないなら、指を乗せたとき・フォーカスで下線を出す');
  if (narrow.smallTarget.length) add('WARN', 'target-size', `24×24px より小さく、隣とも近い押す所が ${narrow.smallTarget.length}（${narrow.w}px）：${top(narrow.smallTarget)}［2.5.8］`, '余白で押せる範囲を広げる。同じ働きの大きい部品が別にあれば例外');
  if (wide.broken.length) add('FAIL', 'broken-image', `読めない画像が ${wide.broken.length}：${top(wide.broken)}`, 'パスと拡張子を直す');
  if (wide.badAlt.length) add('FAIL', 'bad-alt', `中身を言っていない alt：${top(wide.badAlt)}［1.1.1］`, '何が写っているかを書く。飾りなら alt=""');
  if (!wide.headings) add('WARN', 'no-heading', '見出し（h1〜h6）が1つも無い', '題と章の題を見出しの要素にする'); else if (wide.skips.length) add('WARN', 'heading-skip', `見出しの段が飛んでいる：${top(wide.skips)}`, '大きさは CSS で決め、段は中身の親子で決める');
  if (wide.bigText.length) add(U, 'visual-heading', `見出しのように大きいが見出しの要素でない文字：${top(wide.bigText)}`, '章の題なら h2〜h4 に。飾りの言葉ならそのままでよい［1.3.1］');
  if (wide.noMain) add('WARN', 'main', '<main> が無い', '本文を <main> で包む'); 
  if (narrow.zoom === 'none') add('FAIL', 'viewport', 'viewport の指定が無い（スマホで縮んで見える）', '<meta name="viewport" content="width=device-width,initial-scale=1">'); else if (narrow.zoom) add('FAIL', 'zoom', `拡大を止めている（${narrow.zoom}）［1.4.4］`, 'user-scalable=no と maximum-scale を外す');
  if (wide.deadHash.length) add('FAIL', 'dead-anchor', `飛び先の無いページ内リンク：${top(wide.deadHash)}`, 'id を付けるか、リンクを直す');
  if (r.errors.length) add('FAIL', 'js-error', `スクリプトのエラー ${r.errors.length}：${top(r.errors, 2)}`, 'コンソールで場所を見て直す');
  const ce = r.consoleErrors.filter(x => !/Failed to load resource/.test(x)); if (ce.length) add('WARN', 'console', `コンソールのエラー ${ce.length}：${top(ce, 2)}`, '自分の側の物なら直す'); if (r.failed.length) add('WARN', 'request', `読めないファイル ${r.failed.length}：${top(r.failed, 2)}`, 'パスを直すか、要らない読み込みを消す');
  const k = r.keys; if (!k || k.error) add(U, 'keyboard', `キーボードの確認が終わらなかった${k ? '（' + k.error + '）' : ''}`, '手で Tab を押して確かめる'); else {
    if (!k.tried) add(U, 'keyboard', 'Tab で移れる物が見つからない', '押せる物があるページなら、<a href>・<button> になっているか見る');
    if (k.noRing.length) add('FAIL', 'focus', `フォーカスの印が見えない：${k.noRing.length}/${k.tried}（${top(k.noRing)}）［2.4.7］`, ':focus-visible に、地との差が 3:1 以上の輪を付ける。outline:none だけにしない');
    if (k.redrawn.length) add(U, 'focus-redrawn', `フォーカスで描き直されて、印を比べられない：${top(k.redrawn)}`, '手で Tab を押して見る');
    if (k.hidden.length) add('WARN', 'focus-hidden', `フォーカスした物が別の物に隠れている：${top(k.hidden)}［2.4.11］`, '固定の帯の高さを scroll-padding-top に書く。閉じたメニューの中は visibility:hidden か inert');
    if (k.trap) add('WARN', 'focus-trap', `Tab で抜けられない：${k.trap}［2.1.2］`, 'Esc か Tab で出られるようにする');
    if (!k.end && !k.trap && k.tried) add(U, 'keyboard-rest', `キーボードは先頭の ${k.tried} 個だけ確かめた`, '残りと、開閉・暦・絞り込みなどの操作は手で確かめる');
  }
  if (r.links) { if (r.links.dead.length) add('FAIL', 'dead-link', `切れたリンク ${r.links.dead.length}/${r.links.checked}：${top(r.links.dead)}`, '行き先を直す'); if (r.links.unknown.length || r.links.skipped) add(U, 'link-rest', `リンク：返事がはっきりしない ${r.links.unknown.length}（${top(r.links.unknown, 2) || 'なし'}）・見ていない ${r.links.skipped}`, '手で開く'); } else add(U, 'links', 'リンク切れは見ていない', '--links を付ける');
  return f;
}

module.exports = { run, judge };
if (require.main === module) (async () => {
  const args = process.argv.slice(2); const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; }; const target = args.find((a, i) => !a.startsWith('--') && !['--widths', '--allow', '--out'].includes(args[i - 1]));
  if (!target) { console.error('usage: node scripts/audit.js <file.html|url> [--widths 320,390,768,1024,1440] [--links] [--allow id,id] [--out dir] [--json]'); process.exit(2); }
  const widths = (opt('widths') || '320,390,768,1024,1440').split(',').map(Number).filter(Boolean).sort((a, b) => a - b);
  const b = await loadPw().chromium.launch({ proxy: /^https?:/.test(target) && process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined });
  const r = await run(b, target, { widths, checkLinks: args.includes('--links'), out: opt('out') }); await b.close(); const f = judge(r, (opt('allow') || '').split(','));
  const n = lv => f.filter(x => x.lv === lv).length;
  if (args.includes('--json')) console.log(JSON.stringify({ ...r, findings: f }, null, 1)); else { console.log(`${target}（${r.pages.map(p => p.w + (p.error ? '×' : '')).join('・')}px、文字のある要素 ${r.pages[r.pages.length - 1].textEls ?? '?'}、Tab で ${r.keys?.tried ?? 0} 個）`); for (const lv of ['FAIL', 'WARN', '未確認']) for (const x of f.filter(x => x.lv === lv)) console.log(`${lv.padEnd(4)} ${x.id}: ${x.msg}\n          → ${x.fix}`); console.log(`\nFAIL ${n('FAIL')} / WARN ${n('WARN')} / 未確認 ${n('未確認')}（未確認は合格ではない）`); }
  process.exit(r.pages.every(p => p.error) ? 2 : n('FAIL') ? 1 : 0);
})();
