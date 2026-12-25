// 使い方: node scripts/motion.js <html か URL> [--on load,scroll,hover,click] [--target セレクタ] [--interrupt ms] [--width 1440] [--video フォルダ] [--json]
// ページの動きを1フレームずつ記録し、長さ・遅れ・曲線・移動距離・きっかけ・操作からの反応・行き過ぎ・割り込み・動きを減らす設定での残りを出す。
// 「実測」＝ブラウザが持つ値（Web Animations API）か、フレームごとに読んだ位置。「推定」＝読んだ位置から当てはめた曲線・ばね。混ぜて書かない。
// canvas・WebGL・video の中の動きは測れないので「未確認」に出す（--video で録画を残して目で見る）。
const path = require('path'), fs = require('fs'); const { execSync } = require('child_process');
const loadPw = () => { try { return require('playwright'); } catch (e) { return require(execSync('npm root -g').toString().trim() + '/playwright'); } };

// ページの最初から動かす記録係
function recorder() {
  const R = window.__motion = { tracks: [], frames: [], phase: 'load', t0: performance.now(), on: true, dropped: 0, marks: [], el: 0 }; const eid = new WeakMap(); const ids = new WeakMap(), seen = new WeakMap(), js = new Map(); let last = 0;
  const name = e => { const c = typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0].slice(0, 28) : ''; return e.tagName.toLowerCase() + (e.id ? '#' + e.id.slice(0, 20) : c); };
  const read = (e, ps) => { const s = getComputedStyle(e, ps || undefined); let tx = 0, ty = 0, sx = 1, rot = 0; try { const m = new DOMMatrixReadOnly(s.transform === 'none' ? '' : s.transform); tx = m.m41; ty = m.m42; sx = Math.hypot(m.m11, m.m12); rot = Math.atan2(m.m12, m.m11) * 180 / Math.PI; } catch (x) {} if (s.translate && s.translate !== 'none') { const v = s.translate.split(' ').map(parseFloat); tx += v[0] || 0; ty += v[1] || 0; } if (s.scale && s.scale !== 'none') sx *= parseFloat(s.scale); return [tx, ty, sx, rot, +s.opacity, parseFloat(s.width) || 0, parseFloat(s.height) || 0, parseFloat(s.top) || 0, parseFloat(s.left) || 0]; };
  const inView = e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && r.width * r.height > 0; };
  const add = (e, o) => { if (R.tracks.length >= 160) { R.dropped++; return null; } const r = e.getBoundingClientRect(); const t = { n: name(e) + (o.pseudo || ''), text: (e.innerText || e.alt || '').replace(/\s+/g, ' ').trim().slice(0, 16), w: Math.round(r.width), h: Math.round(r.height), phase: R.phase, trig: R.trig, start: performance.now(), s: [], el: eid.get(e) || (eid.set(e, ++R.el), R.el), react: R.mark ? +(performance.now() - R.mark).toFixed(0) : null, ...o }; R.tracks.push(t); return t; };
  addEventListener('scroll', () => { R.scroll = performance.now(); }, { passive: true, capture: true });
  const tick = now => {
    if (!R.on) return; if (last) R.frames.push([+(now - last).toFixed(1), R.phase]); last = now;
    for (const a of document.getAnimations ? document.getAnimations() : []) {
      const e = a.effect && a.effect.target; if (!e) continue; let k = ids.get(a);
      if (!k) { if (seen.has(a) || (!inView(e) && R.phase !== 'load')) continue; const tm = a.effect.getComputedTiming(), kf = a.effect.getKeyframes(); const props = [...new Set(kf.flatMap(f => Object.keys(f)))].filter(p => !['offset', 'computedOffset', 'easing', 'composite'].includes(p));
        const eas = a.constructor.name === 'CSSAnimation' || a.constructor.name === 'Animation' ? (kf[0] && kf[0].easing !== 'linear' ? kf[0].easing : tm.easing) : tm.easing;
        k = add(e, { src: a.constructor.name, pseudo: a.effect.pseudoElement || '', props, dur: tm.duration, delay: tm.delay, iter: tm.iterations === Infinity ? -1 : tm.iterations, easing: eas, timeline: a.timeline && a.timeline.constructor.name, from: props.slice(0, 3).map(p => String(kf[0][p] ?? '').slice(0, 44)), to: props.slice(0, 3).map(p => String(kf[kf.length - 1][p] ?? '').slice(0, 44)) }); seen.set(a, 1); if (!k) continue; ids.set(a, k); k.e = e; }
      if (k.s.length < 400) k.s.push([+(now - R.t0).toFixed(1), ...read(e, k.pseudo)]);
    }
    for (const [e, k] of js) { if (!e.isConnected) { js.delete(e); continue; } if (k.s.length < 600) k.s.push([+(now - R.t0).toFixed(1), ...read(e)]); if (now - k.hit > 400) { js.delete(e); } }
    requestAnimationFrame(tick);
  };
  // GSAP などスクリプトの動き：style 属性の transform・opacity が書き換わる要素を追う
  // 気づいたときには1フレーム動いているので、書き換わる前の style に一瞬戻して、始まりの位置も読む
  const before = (e, old) => { if (/[1-9]/.test(getComputedStyle(e).transitionDuration)) return null; const now = e.getAttribute('style'); if (old === null) e.removeAttribute('style'); else e.setAttribute('style', old); const v = read(e); if (now === null) e.removeAttribute('style'); else e.setAttribute('style', now); mo.takeRecords(); return v; };
  const mo = new MutationObserver(l => { const now = performance.now(); for (const m of l) { const e = m.target; if (!e.style || !/transform|translate|opacity|scale|width|height|top|left/.test(e.getAttribute('style') || '')) continue; const k = js.get(e); if (k) { k.hit = now; k.n2++; } else if (js.size < 60 && inView(e)) { const t = add(e, { src: 'script', props: [], hit: now, n2: 1 }); if (t) { const v = before(e, m.oldValue); if (v && last) t.s.push([+(last - R.t0 - .1).toFixed(1), ...v]); js.set(e, t); } } } }); mo.observe(document, { subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['style'] });
  R.set = (p, trig) => { R.phase = p; R.trig = trig || ''; R.mark = performance.now(); R.marks.push([p, +(R.mark - R.t0).toFixed(1)]); };
  R.dump = () => { R.on = false; return { frames: R.frames, dropped: R.dropped, marks: R.marks, tracks: R.tracks.map(({ e, ...t }) => ({ ...t, start: t.start - R.t0 })), canvas: [...document.querySelectorAll('canvas')].filter(c => c.getBoundingClientRect().width > 100).length, video: [...document.querySelectorAll('video')].filter(v => v.autoplay || !v.paused).length, scrollLib: ['lenis', 'locomotive', 'smooth-scroll', 'has-scroll-smooth'].filter(k => document.documentElement.className.toString().includes(k) || document.querySelector(`[class*="${k}"],[data-${k}]`)) }; };
  requestAnimationFrame(tick);
}

const CH = ['横 px', '縦 px', '倍率', '回転 度', '不透明度', '幅 px', '高さ px', '上 px', '左 px'];
const bez = (x1, y1, x2, y2) => x => { let a = 0, b = 1, t = x; const f = (p, q, u) => 3 * p * u * (1 - u) ** 2 + 3 * q * u * u * (1 - u) + u ** 3; for (let i = 0; i < 24; i++) { t = (a + b) / 2; if (f(x1, x2, t) < x) a = t; else b = t; } return f(y1, y2, t); };
const NAMED = { linear: [0, 0, 1, 1], 'ease': [.25, .1, .25, 1], 'ease-in': [.42, 0, 1, 1], 'ease-out（弱）power1.out': [.25, .46, .45, .94], 'power2.out': [.215, .61, .355, 1], 'power3.out': [.165, .84, .44, 1], 'power4.out': [.23, 1, .32, 1], 'expo.out': [.19, 1, .22, 1], 'ease-in-out': [.42, 0, .58, 1], 'power2.inOut': [.645, .045, .355, 1], 'power4.inOut': [.86, 0, .07, 1] };
// 1つの動きを、いちばん大きく変わった量で読む
function analyse(t) {
  const s = t.s; if (s.length < 3) return null; const norm = [1, 1, 200, 2, 100, 1, 1, 1, 1]; const useBox = /width|height|top|left|inset|margin|padding|flex|grid|max/i.test(t.props.join()) || t.src === 'script'; let best = -1, amp = 0;
  for (let c = 0; c < (useBox ? 9 : 5); c++) { const v = s.map(r => r[c + 1]), d = (Math.max(...v) - Math.min(...v)) * norm[c]; if (d > amp) { amp = d; best = c; } } if (best < 0 || amp < .5) return null;
  // スクリプトは、始まりの位置を1フレームで置いてから動かすことが多い。その1フレームは動きに数えない
  if (t.src === 'script' && !t.cut && s.length > 5) { const w = s.slice(1).map(r => r[best + 1]), a = Math.max(...w) - Math.min(...w); if (a > .5 / norm[best] && Math.abs(s[1][best + 1] - s[0][best + 1]) > a * .4) return analyse({ ...t, s: s.slice(1), cut: true }); }
  const v = s.map(r => r[best + 1]), tm = s.map(r => r[0]); const step = (Math.max(...v) - Math.min(...v)) * .001; let i0 = 0; while (i0 < v.length - 2 && Math.abs(v[i0 + 1] - v[0]) <= step) i0++; let i1 = v.length - 1; while (i1 > i0 + 1 && Math.abs(v[i1 - 1] - v[v.length - 1]) <= step) i1--;
  if (best === 3) for (let i = 1; i < v.length; i++) { while (v[i] - v[i - 1] > 180) v[i] -= 360; while (v[i] - v[i - 1] < -180) v[i] += 360; } // 回転は ±180 度で折り返すので、つなぎ直す
  const from = v[i0], to = v[i1], D = to - from; const o = { ch: CH[best], from: +from.toFixed(2), to: +to.toFixed(2), travel: +(Math.max(...v) - Math.min(...v)).toFixed(2), ms: Math.round(tm[i1] - tm[i0]), t0: tm[i0], n: i1 - i0 }; let pk = 0; for (let i = i0 + 1; i <= i1; i++) { const dt = tm[i] - tm[i - 1]; if (dt > 0) pk = Math.max(pk, Math.abs(v[i] - v[i - 1]) / dt * 1000); } o.peak = +pk.toFixed(1);
  if (Math.abs(D) > step * 20 && o.n >= 6 && t.iter !== -1) { const q = []; for (let i = i0; i <= i1; i++) q.push([(tm[i] - tm[i0]) / (tm[i1] - tm[i0]), (v[i] - from) / D]); o.over = +(Math.max(0, Math.max(...q.map(x => x[1])) - 1) * 100).toFixed(1); let e0 = 9; for (const [k, b] of Object.entries(NAMED)) { const f = bez(...b), e = Math.sqrt(q.reduce((a, [x, y]) => a + (f(x) - y) ** 2, 0) / q.length); if (e < e0) { e0 = e; o.fit = k; } } o.fitErr = +e0.toFixed(3); if (o.over > 1) { const L = Math.log(o.over / 100); o.zeta = +(-L / Math.sqrt(Math.PI ** 2 + L * L)).toFixed(2); } }
  return o;
}

// 途中で向きを変えたときに、位置と速さが続いているか。前後2フレームの速さ（単位/秒）を比べる
function handoff(r) {
  const out = []; for (const [ph, at] of r.marks || []) { if (ph !== 'interrupt') continue; const by = new Map(); for (const t of r.tracks) for (const x of t.s) if (Math.abs(x[0] - at) < 160) { if (!by.has(t.el)) by.set(t.el, { n: t.n, s: new Map() }); by.get(t.el).s.set(x[0], x); }
    for (const { n, s } of by.values()) { const q = [...s.values()].sort((a, b) => a[0] - b[0]), pre = q.filter(x => x[0] <= at + 8), post = q.filter(x => x[0] > at + 8); if (pre.length < 3 || post.length < 4) continue; for (const c of [1, 2, 3, 5]) { const vel = (a, b) => (b[c] - a[c]) / (b[0] - a[0]) * 1000, before = vel(pre[pre.length - 3], pre[pre.length - 1]); const lim = c === 3 || c === 5 ? .3 : 20; if (Math.abs(before) < lim) continue; const k = post.findIndex((x, i) => i && Math.abs(vel(post[i - 1], x) - before) > Math.abs(before) * .25); const i = k < 0 ? post.length - 1 : k; out.push({ n, ch: CH[c - 1], before: Math.round(before * 10) / 10, after: Math.round(vel(post[Math.max(0, i - 1)], post[i]) * 10) / 10, jump: +Math.max(...post.slice(0, 3).map((x, j) => Math.abs(x[c] - (j ? post[j - 1] : pre[pre.length - 1])[c]))).toFixed(1), frames: Math.max(0, i) }); break; } } }
  return out;
}

async function record(browser, target, { on = ['load', 'scroll', 'hover'], width = 1440, reduce = false, sel = null, interrupt = 0, video = null } = {}) {
  const isUrl = /^https?:/.test(target); const ctx = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 900 }, locale: 'ja-JP', reducedMotion: reduce ? 'reduce' : 'no-preference', ...(video ? { recordVideo: { dir: video, size: { width, height: width < 600 ? 844 : 900 } } } : {}) }); const p = await ctx.newPage(); await p.addInitScript(recorder);
  const set = (k, t) => p.evaluate(([k, t]) => window.__motion && window.__motion.set(k, t), [k, t]); const out = {};
  try {
    await p.goto(isUrl ? target : 'file://' + path.resolve(target), { waitUntil: 'load', timeout: 30000 }).catch(e => { if (!/Timeout/.test(e.message)) throw e; }); await p.waitForTimeout(2500);
    const pick = async n => { const h = await p.evaluateHandle(([sel, n]) => { const a = [...document.querySelectorAll(sel || 'button,a[href],[role=button],summary')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 20 && r.height > 14 && r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth && document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2).slice(0, 3).some(x => e.contains(x)); }); const seen = new Set(), o = []; for (const e of a) { const k = e.tagName + (typeof e.className === 'string' ? e.className : ''); if (seen.has(k)) continue; seen.add(k); o.push(e); if (o.length >= n) break; } return o; }, [sel, n]); const m = await h.getProperties(); return [...m.values()].map(x => x.asElement()).filter(Boolean); };
    if (on.includes('hover')) for (const e of await pick(6)) { const b = await e.boundingBox(); if (!b) continue; await p.mouse.move(2, 2); await p.waitForTimeout(60); await set('hover', await e.evaluate(x => (x.innerText || x.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 14))); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); if (interrupt) { await p.waitForTimeout(interrupt); await set('interrupt'); await p.mouse.move(2, 2); } await p.waitForTimeout(500); }
    if (on.includes('click')) for (const e of await pick(sel ? 1 : 3)) { if (!sel && await e.evaluate(x => x.tagName === 'A' && !/^#/.test(x.getAttribute('href')))) continue; await set('click', await e.evaluate(x => (x.innerText || x.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 14))); await e.click({ timeout: 2000 }).catch(() => {}); if (interrupt) { await p.waitForTimeout(interrupt); await set('interrupt'); await e.click({ timeout: 2000, force: true }).catch(() => {}); } await p.waitForTimeout(900); }
    if (on.includes('scroll')) { await set('scroll'); await p.mouse.move(width / 2, 400); const y = []; for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, 120); await p.waitForTimeout(50); } const a = await p.evaluate(() => scrollY); for (let i = 0; i < 12; i++) { await p.waitForTimeout(50); y.push(await p.evaluate(() => scrollY)); } out.glide = Math.round(y[y.length - 1] - a); }
    Object.assign(out, await p.evaluate(() => window.__motion.dump()));
  } catch (e) { out.error = String(e.message).split('\n')[0].slice(0, 100); } finally { await ctx.close(); }
  return out;
}

function summarise(r) {
  const ts = (r.tracks || []).map(t => ({ ...t, a: analyse(t), s: undefined })); const moving = t => t.a && /px|倍率|回転/.test(t.a.ch) && (t.a.ch === '倍率' ? t.a.travel > .02 : t.a.travel > 3);
  const key = t => [t.phase, t.src, t.n, t.props.join(), t.dur, t.easing].join('|'); const g = new Map(); for (const t of ts) { const k = key(t); if (g.has(k)) { const o = g.get(k); o.count++; o.starts.push(t.start); } else g.set(k, { ...t, count: 1, starts: [t.start] }); }
  const fr = (r.frames || []).map(x => x[0]).slice(5).sort((a, b) => a - b); return { groups: [...g.values()], moving: ts.filter(moving), handoff: handoff(r), frames: { n: fr.length, median: fr[fr.length >> 1], p95: fr[Math.floor(fr.length * .95)], long: fr.filter(x => x > 50).length } };
}

function judge(a, b) {
  const f = [], add = (lv, id, msg, fix) => f.push({ lv, id, msg, fix }), S = summarise(a), top = (l, n = 3) => [...new Set(l)].slice(0, n).join('、');
  const lay = S.groups.filter(t => t.src !== 'script' && t.props.some(p => /^(width|height|top|left|right|bottom|inset|margin|padding|maxHeight|maxWidth|gridTemplate)/.test(p))); if (lay.length) add('WARN', 'layout-prop', `配置を計算し直す性質を動かしている：${top(lay.map(t => `${t.n}（${t.props.filter(p => /width|height|top|left|right|bottom|inset|margin|padding|grid/i.test(p)).slice(0, 2).join('・')}）`))}`, 'transform と opacity で同じ見え方にできないか見る（web.dev）');
  const slow = S.groups.filter(t => t.phase === 'hover' && t.src === 'CSSTransition' && (t.dur > 400 || t.delay > 100)); if (slow.length) add('WARN', 'slow-hover', `指を乗せた反応が遅い：${top(slow.map(t => `${t.n} ${Math.round(t.dur)}ms${t.delay > 0 ? `・遅れ ${Math.round(t.delay)}ms` : ''}`))}`, '何度も触る所の反応は 100〜200ms。400ms は大きな移動のための上限（NN/g）');
  const loop = S.groups.filter(t => t.iter === -1 && t.timeline !== 'ScrollTimeline' && t.timeline !== 'ViewTimeline' && t.a); if (loop.length) add('未確認', 'loop', `止まらずに動き続ける物が ${loop.length} 種：${top(loop.map(t => `${t.n} ${(t.dur / 1000).toFixed(1)}秒`))}［WCAG 2.2.2］`, '5秒より長く自動で動くなら、止めるボタンが要る。画面を見て確かめる');
  if (b && !b.error) { const R = summarise(b); if (R.moving.length) add('WARN', 'reduce', `「動きを減らす」設定でも動く物が ${R.moving.length}（ふだん ${S.moving.length}）：${top(R.moving.map(t => `${t.n} ${t.a.ch.split(' ')[0]} ${t.a.travel}`))}［WCAG 2.3.3］`, '移動・拡大・回転・視差を、200ms 以下の不透明度の変化に替えるか、止める'); } else if (b) add('未確認', 'reduce', `「動きを減らす」設定で測れなかった（${b.error}）`, '手で確かめる');
  if (a.canvas || a.video) add('未確認', 'canvas', `canvas ${a.canvas}・自動再生の動画 ${a.video}：中の動きは測れない`, '--video で録画して目で見る');
  if (S.frames.p95 > 34) add('未確認', 'frames', `フレームの間隔が長い（中央 ${S.frames.median}ms・上位5% ${S.frames.p95}ms）`, 'この環境は画面の描画が遅い。実機の開発者ツール（Performance）で確かめる'); if (a.dropped) add('未確認', 'dropped', `動きが多く、${a.dropped} 個は記録していない`, '--target で絞る'); return f;
}

module.exports = { handoff, record, analyse, summarise, judge, bez };
if (require.main === module) (async () => {
  const args = process.argv.slice(2), V = ['--on', '--target', '--interrupt', '--width', '--video'], opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; }; const target = args.find((a, i) => !a.startsWith('--') && !V.includes(args[i - 1])); if (!target) { console.error('usage: node scripts/motion.js <file.html|url> [--on load,scroll,hover,click] [--target selector] [--interrupt ms] [--width 1440] [--video dir] [--json]'); process.exit(2); }
  const o = { on: (opt('on') || 'load,scroll,hover').split(','), width: +(opt('width') || 1440), sel: opt('target'), interrupt: +(opt('interrupt') || 0) }; const b = await loadPw().chromium.launch({ proxy: /^https?:/.test(target) && process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined }); const [r, q] = await Promise.all([record(b, target, { ...o, video: opt('video') }), record(b, target, { ...o, reduce: true })]); await b.close(); if (r.error) { console.error('測れない：' + r.error); process.exit(2); }
  const S = summarise(r), f = judge(r, q); if (args.includes('--json')) { console.log(JSON.stringify({ target, ...S, reduceMoving: summarise(q).moving.length, glide: r.glide, scrollLib: r.scrollLib, findings: f }, null, 1)); return; }
  console.log(`${target}\nフレーム ${S.frames.n}（中央 ${S.frames.median}ms・上位5% ${S.frames.p95}ms）・動く物 ${S.moving.length}・設定で減らすと ${summarise(q).moving.length}${r.glide > 240 ? `・スクロールは指を離した後も ${r.glide}px 流れる` : ''}\n`); const N = { load: '読み込み', scroll: 'スクロール', hover: '乗せる', click: '押す', interrupt: '途中で戻す' };
  for (const t of S.groups.filter(t => t.a).sort((x, y) => (y.a.travel || 0) - (x.a.travel || 0)).slice(0, 24)) { const st = t.starts.sort((x, y) => x - y), gap = st.length > 2 ? Math.round((st[st.length - 1] - st[0]) / (st.length - 1)) : null; console.log(`${N[t.phase]}${t.trig ? `「${t.trig}」` : ''} ${t.n}${t.count > 1 ? `×${t.count}${gap ? `（${gap}ms ずつずれる）` : ''}` : ''}\n   実測 ${t.a.ch.split(' ')[0]} ${t.a.from}→${t.a.to}${t.src === 'script' ? `・${t.a.ms}ms（スクリプト）` : `・${Math.round(t.dur)}ms${t.delay ? `・遅れ ${Math.round(t.delay)}ms` : ''}${t.react !== null && t.phase !== 'load' && t.phase !== 'scroll' ? `・操作から ${t.react}ms で動き出す` : ''}・${/^linear\(.{60,}/.test(t.easing) ? 'ばねなどを書き出した linear()' : t.easing}${t.iter === -1 ? '・くり返し' : ''}`}・いちばん速い所 ${t.a.peak}/秒${t.a.over > 1 ? `・行き過ぎ ${t.a.over}%` : ''}${t.src === 'script' && t.a.fit && t.a.fitErr <= .08 ? `\n   推定 曲線 ${t.a.fit}（ずれ ${t.a.fitErr}）` : ''}${t.a.zeta && t.a.n > 15 && t.a.over < 60 ? `\n   推定 減衰比 ${t.a.zeta}` : ''}`); } for (const h of S.handoff) console.log(`途中で戻す ${h.n}\n   実測 ${h.ch.split(' ')[0]} の速さ ${h.before}/秒 → ${h.after}/秒（${h.before * h.after > 0 && Math.abs(h.after) > Math.abs(h.before) * .4 ? '続いている' : '途切れる'}）`); console.log(''); for (const x of f) console.log(`${x.lv} ${x.id}: ${x.msg}\n      → ${x.fix}`);
})();
