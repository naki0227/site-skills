# メモ帳・文具の通販・素材の床と線だけの格子、号の番号と刷った数の札
Field Notes（fieldnotesbrand.com、2026-12-25 に解剖。シカゴのメモ帳ブランドの通販のトップと `/limited-editions`。制作は One Design Company。Awwwards などの掲載は確かめられなかった）の実測。商品の表紙の紙（クラフト紙）をページの床にし、白いページを読み終えると紙が持ち上がって床が出る。売り場は線だけの格子で、季刊の限定版を「番号・季節・名前・刷った数」の記録の1行で並べる。

- 構成：ヘッダー 127px（上端に 4px のクラフト紙の線）→ お知らせの帯 52px（#222・明朝 13px）→ 表紙 554px（1300×500 の比の写真・明朝 46px の題・斜体 24px・赤いボタン1つ）→ 特集2つ 360px（2:1）→ 絞り込み → 商品の格子 約5,850px（4列×約11段・札 38枚に広告とメール登録の札が混ざる）→ 足 672px。PC 7,704px・SP 8,003px（特集の1つを `appendAround` で格子の中へ移す）。
- **素材の床**：`.l-footer` を 1220px 以上で `position:fixed; bottom:0; z-index:-99`、地は `kraft-bg.jpg`（AVIF 147KB）。白い本体が上を流れ、最後に床が出る。JS なしなら床に `position:sticky; bottom:0`、本体に `position:relative; z-index:1` と不透明の地。床は画面より低く（本家 672px）。
- **素材の線**：ヘッダーの `:after` に高さ 4px の `kraft-strip.jpg`（`background-size:100% auto`）。
- **線だけの格子**：札は `padding-top:145.833333%`（360×525、1:1.458）。横の線は行頭の `:after` の `width:9999px; height:1px; #EDEDED`、縦は `border-right`、`4n+4` で消す。箱・影・角丸なし。SP は2列で同じ比。
- **札の乗り**（1024px 以上）：写真2枚を重ねて opacity を入れ替え、どちらも `translateY(-1.2rem)`、名前と値段 `-1rem`、上 7% に VIEW DETAILS（12px・#BAB09A）、下 7% に買う箱。全部 `.5s cubic-bezier(.19,1,.22,1)`。値段は錆色 17px・$ は `.8em` を上に。
- **買う箱**：196×46px・2px の枠。左 54px が数の欄で、`label` を `top:-8px; left:9px`・白い地で枠の線に載せる。押すと 12px の点3つ（`twinkle 1s linear`・.333s ずらし）→ `.btn__top` を −300%、`top:150%` の `.btn__bottom` を上げる。売り切れは #76736D の枠と字（4.73:1）。
- **残りの印**：65px の丸・`rotate(18deg)`・数 24px＋LEFT 10.8px。在庫の少ない札だけ（トップで1枚）。
- **号の記録の1行**：「FNC-71: SUMMER 2026 EDITION／PALETAS／EDITION SIZE: 36,000 PACKS」。76号を同じ3行で。刷った数は 25,000〜36,000。欄の名（3-PACK・SUBSCRIPTION）は 1px の枠の上辺に載せる。
- 色：UI は墨 #302E2A（162回）と錆色 #9C3E14（99回）、線 #EDEDED、カーキ #AEA288（いまでない案内）。表紙のボタンの赤 #C41215 は HTML の `style`（号ごとに替える）。
- 文字：Futura W01（Bold・Heavy・Medium）＋ New Century Schoolbook W01（fonts.com、トップで woff2 78KB）。押す物・数・札は Futura の大文字に字間 1〜2.1px、題・一言・説明は明朝。代わりは Jost と Old Standard TT。
- 動き：jQuery＋lazysizes。`transition` 140 のうち 96 が (.19,1,.22,1)。表紙は `shrink 8s`（1.075→1）、字 `fade-in-up 2s` を 1s 後・ボタン 1.75s 後。画像は 1.5s で出る。戻すと出るヘッダー `translateY(-6.8rem)`→0 を .25s。
- 重さ：PC 3.58MB（141件、解析を除く）・SP 3.10MB。画像は imgix の AVIF（q40〜55・srcset）。reCAPTCHA 866KB を開いてすぐ読む。特集と床の写真3枚 476KB は原寸。
- **反面教師**：カーキの案内 13px が 2.52:1／本文 13px（帯）／床の上の錆色 1.89:1・墨 4.40:1／表紙の 8秒と画像の 1.5秒が reduced-motion で止まらない（止めるのはかごの演出だけ）／札の乗りがキーボードで出ない（`:focus-within` が無い）／inspect：FAIL body-size・borders、WARN contrast・dense-first（727字）など。
- 訳し方：メモ帳・文具・紙もの・道具・布の通販、季節ごとの限定や号のある物（季刊の手帳・限定の豆・季節の茶）。素材（紙・布・革・木）の写真か絵をページの床と上端の 4px にし、売り場は線だけの格子に。限定の号は番号と刷った数（作った数）を同じ行の形で全部並べる。作例は釧路の漁具店の耐水の野帳で、柿渋の表紙を床に、浜の呼び名の号を目録にした。
- 部品：`LPA.rollLabel(btn,{next,wait,hold,onDone})`（字が上へ抜けて次の状態が下から、その前に点3つ）。床は CSS だけ（`position:sticky; bottom:0`）。
- **AIっぽさとの線引き**：床は題材の素材だけ（汎用の木目や紙の質感を飾りに敷かない）。号の番号と刷った数は本物の通し番号と数だけ（「限定」「残りわずか」を飾りで付けない）。残りの印は本当に少ない物だけに付ける。
