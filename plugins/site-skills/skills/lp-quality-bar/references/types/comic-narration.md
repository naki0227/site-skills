# 一品ブランドの物語の特設・白黒のコマ割りの漫画を、止まると語る声で読ませる
Santioni Spirits（santionispirits.com、2026-12-19 に解剖）の実測。瓶詰めのカクテル3種を、商品の写真でなく白黒の漫画1本（13場面・PC 26,843px）で見せる。自前の WebGL の仕組み Hydra（HTML に `CREATED_WITH_HYDRAX = "1.1.20"`）、足の欄に「Made by Active Theory and Plan8」。Awwwards の 2026年10月の Site of the Month。

- 色：UI は白・墨 `#121212`・赤 `#c82924` の3つ（CSS の出現 #fff 20・#121212 14・#c82924 11）。絵の地は紙 `#f3f1e9`（UIL に15回）と赤 `#be261e` 系。人物の衣は土色 `#ae9c74`。**瓶の3色（`#63C4F4`・`#97f3ad`・`#fbeb7f`）は選ぶまで画面に出ず、選ぶと `Global/selectedBottle` で衣・液体・粒のシェーダの `uColor` に入り、その後のコマはその色で描かれる。**
- 線と箱：コマは少し台形（`BorderShader` の uSkewCorrection・uPadX/Y）で縁は墨 3px 相当。字幕の箱は白・縁 3px。押す所は白い丸 120px・縁 3px #000・`cursor:grab`、中に「Hold & Move」「Hold & Pour」。年齢確認のボタン 96×48・縁 3px。
- 文字：自前の woff2 3本。Charles Rosie（題、.heading1 70→`calc(38.8889vw - 81.6667px)`→217px、.heading2 70→200px、.heading3 40→82px、1.2・.005em・大文字）、PP Nikkei Maru Ultrabold（.body-bold 12→15px・大文字・800）、GT Era Text Light（.body-regular 15px／1.5・300）。字幕は WebGL の 3D の字で、PC で約 10〜11px 相当。
- 構成：ローダー → 年齢確認（「ARE YOU OF / LEGAL AGE?」を上下に 159px で割り、間に YES・NO）→ 題 → Wander 2.5 → Profile 1.25 → Approach 1.9 → Near 2.77 → Hand 1.5 → Target 1.6 → Transition 1.93 → Cathedral 4 → DrinkSelection 2.5 → DrinkPour 4 → AntiGravity 1.97 → PillarCrumble 1.25 → Colosseum 3.25（数字は画面の高さの何倍か）→ Taste → Collection → Products → Retail → Footer。合計 30,825px（1440×900）。SP は同じ場面を縦に組み直し、字幕の箱をコマの縁に 40px ほどかぶせる。
- **止まると語る**：語り 16本＋味の版 2本（計 175.0 秒、108〜169 語／分）。`all_timestamps.json` に語ごとの start／end。`IDLE_DELAY_MS = 100`・`SCROLL_THRESHOLD = .6`：スクロールが止まって 100ms たち、キューに待ちがあれば次の1本。終えたら 400ms 空ける。字幕の箱の今の語を赤に塗る。
- **陰影**：線の画像 `lines.jpg` をくり返し（uLinesTile 2.25〜5）、明るさのしきい `uThreshold (.4, .7)` で白・線・黒に分ける。3D の人物と建物が手で描いた絵に見える。
- 動き：tween は 400ms easeOutCubic 12・600ms 10・1200ms easeInOutCubic 10・500ms 9・300ms 6。CSS は .1s（年齢確認のボタンの縁と字）・.2s・.3s＋遅れ .1s（足の下線の入れ替え）・.4s ease-out（ヘッダーの語 opacity .5→1）。スクロールは自前 `lerpDelta = Device.mobile ? .9 : .08`。音は YES のタップで鳴り始め、字幕の箱 6・足音 7／6・回転台 3・瓶に乗る 3 通りを順に回す。
- 重さ：PC 18.87MB・219件（SP 18.86MB）。音 8.83MB（ogg 6.76MB・語りの mp3 2.07MB）・png 2.97MB・js 2.45MB（app.js 2.04MB）・3D の形 2.04MB（Draco）。年齢確認のボタンが出る前に 17.33MB を全部読む。
- **反面教師**：WebGL2 が無いか GPU がブロックの一覧に当たると `unsupported.html`（ロゴと1行だけ）へ移し、中身が何も無い。字幕 16＋2本が DOM に無く（h2 は1つ・`.GLA11y` は「Toggle audio」だけ）、読み上げでは物語が0。prefers-reduced-motion・saveData は0か所、rAF は回り続ける。`user-scalable=no`。ヘッダーの語は div で opacity .5（3.54:1）。
- 訳し方：一品（酒・茶・菓子・香り・花火）の「使うと何が起きるか」を物語で見せたい特設。物語は白黒（＋地の1色）で描き、色は商品の中身の色だけにする。字幕の箱と語りを1対1にし、止まったときだけ語らせて今の語を塗る。押す所は白い丸に動詞2行。作例（野々宮煙火、架空の線香花火の工房）では、火の橙だけを色にし、丸を押し続けるあいだだけ火が牡丹 → 松葉 → 柳 → 散り菊と進み、字幕の今の語を橙に塗り、離すと火玉が落ちてどの段で落ちたかを出した。
- 部品：`LPA.voiceCaption(el,{times,idle})`（語ごとの時刻で字を塗り、スクロールが止まって 100ms たってから進める。reduce なら全部塗ったまま）と、押し続けるあいだだけ進む `LPA.holdProgress(btn,{duration,onStep,onRelease})`。
- **AIっぽさとの線引き**：白黒の物語は、絵（か写真）を手で描いたように見せる作り（しきいの陰影・網・墨の線のむら）があるときだけ。平たい SVG の人物を並べると絵で分かる。語りの文は物語の文（字幕）で、キャッチコピーにしない。
