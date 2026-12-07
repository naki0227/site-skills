# 出版社・表紙の決まりが顔（色1つ・書体1つ・同じ台）
Fitzcarraldo Editions（fitzcarraldoeditions.com、ロンドンの出版社。WordPress＋Bulma＋jQuery 3.7.1・Velocity・lazysizes・Max Mega Menu。2026-12-07 実測。本のデザインは Ray O'Meara で雑誌や Fonts In Use に載るが、サイトそのものの受賞歴・事例集は確かめられなかった）の型。商品（本）の表紙のシリーズの決まりを、サイトの色・書体・格子・乗ったときの幕まで崩さずに通す。

- **表紙の決まりが種類の記号**：小説＝青い地に白の大文字、エッセイ＝白い地に青の字、詩＝白い地に青い太枠（著者が上・題が中ほど）、古典＝白い地に小さな大文字。書体はどれも同じキャスロンで字間を広く。タグや色の札は足さず、地の置き方だけで分ける（画像のファイル名 `FITZ-PREMIUM-E-COVERS-FICTION/ESSAY`・`FITZ-POETRY`・`FITZ-CLASSIC`）。
- **UI の色は表紙の青 1つ**：`#0033a0` を CSS で 99 回（告知の帯・幕の字・ボタンの枠・かごの数の丸・リンク）。白の上 10.6:1、白い字を載せても 10.6:1。ほかは白・`#151b23`（本文 17.31:1・フッターの地）・灰の段。
- **書体 1 家族・太さ 400 のまま**：Adobe Caslon Pro（Typekit 2キット）が描かれた字の 92%、値段の数字だけ Kings Caslon の `oldstyle-nums`。本文 16/24px・ナビ 18px・ボタン 15px の3段。強弱はイタリック（題・注）と大文字（本の題は 1.5em・字間 .1em＝表紙と同じ組み方）だけ。ロゴは PNG 250×42。
- **部品は「画像＋下に1行」の1種類、列の数だけ段ごとに変える**（PC 4,711px）：告知の帯 58 → ヘッダー 121（中央に鐘の印と名前、下りると印を消した 80px）→ 告知の写真 1344×756＋説明1行（806）→ 近刊 3列 437×545（595）→ 場面写真 2列 664×885（935）→ 新刊 4列 324（468）→ お知らせ 3列（511）→ 最近の小説・エッセイ 2×2列（476）→ フッター（584）。SP は 3・2列が1列、4列だけ 2×2。
- **物撮りは同じ台、場面写真は別の段**：表紙は `#fbfbfb` の台（縦横 0.8）に、紙の厚みの影を画像の中に描いて置く。2列の段だけ、黒い地で斜めの光の場面写真。下の1行は「Publishes 14 January」だけで、題と著者は表紙に任せる（場面写真の段だけ「*題* by 著者 publishes …, now available for pre-order」）。
- **乗ると 93% の白い幕**：`rgba(251,251,251,.93)`・中央に縦に、題（イタリック 18px）・著者・値段（古風な数字）・Add to basket（15px の枠）・*Read more...*。Velocity で opacity 200ms で出し 300ms で消す。
- **告知は青い帯1行と写真1枚**：帯は閉じたら `sessionStorage` に書いてセッションの間は出さない。開くときは高さを測って `--banner-reveal-max` に入れ、`max-height .5s cubic-bezier(.22,1,.36,1)`・`opacity .45s`（reduced-motion では rAF を飛ばして即）。
- **知らせを条件で変える**：かごに足すと、英国なら「free standard UK shipping on all orders over £35」を足して 6000ms、ほかは「Item added to basket」を 3000ms。
- 動き：スクロールで起きることは無い（IO・視差なし）。keyframes は読み込み中の輪 `spinAround` 500ms だけ。
- 重さ：PC 1.94MB（65 件）・SP 1.63MB。画像は imgproxy で枠の幅（`rs:fit:437`・664・310・1344）と 150・300・2倍を作り、`<picture>` で AVIF→WebP→JPEG（表紙 13 枚＋写真 5 枚で 339KB）。CSS 764KB が画像の倍：テーマの style.css 248KB（Bulma まるごと）・メニューの CSS 101KB を `<link>` と `@import` で2回・アイコン書体の CSS 5種 270KB と woff2 147KB。解析タグ 2.23MB（Facebook 1.26MB・GTM 0.90MB）がサイト自身 1.70MB より重い。
- **反面教師**：幕が `mouseenter` だけでフォーカスでは出ない／「Add to basket」が `<a>` の中の `<div class="button">` でキーボードで押せず、`.button:focus{outline:none}`／表紙の img 18 枚の alt が空／SP 用の写真（166KB）を `display:none` の img で PC でも読む／使わない howler.js・select2／フッターの placeholder 3.76:1（inspect FAIL 0・WARN 2：sparse-first・explain-first）。
- **作例で確かめた翻訳**（みすず種苗店・長野 伊那の架空の種苗店、2026-12-07）：表紙の決まり→種袋の決まり（藍の地＝根もの、生成りに藍の字＝葉もの、生成りに藍の太枠＝実もの、品種名は明朝 600 の縦書き・字間 .2em）。表紙は左 42% を藍の面、右を種の写真にし、境目に SVG の袋3枚を大きさと傾きを変えて重ねる。触れる1つは「月と地域（寒冷地・中間地）を選ぶと、今蒔ける袋だけが前に出る」（12月は空の状態で「2月を見る」）。格子は根もの 3列→実もの 4列→葉もの 3列→畑 2列→升 4列。幕は `:focus-within` でも出し、ボタンはリンクと兄弟。知らせは育苗の袋だけ長い文で 6 秒。inspect FAIL 0・WARN 2（袋の一覧の dense-screen）。部品は patterns の `.lpa-veil`・`.lpa-plate`。
