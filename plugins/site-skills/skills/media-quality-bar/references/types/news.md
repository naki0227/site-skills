# ニュース（新聞・ニュースサイト）

## この下位タイプで特に見ること
速報と一覧の密度、更新日時、写真のキャプション

## 見本の実測
### ProPublica（https://www.propublica.org/ ・2026-10-25 計測、同日に測り直し）
PC 1440×900 / SP 390×844。見たページ：トップ、連載（/series/life-of-the-mother）、ふつうの記事（/article/enid-oklahoma-oil-disposal-well-plugged・高さ 8,012px）、長い記事（Machine Bias・高さ 21,446px・2016年の旧テンプレート）。選んだ理由：ProPublica の告知に SND Best of Digital Design の Awards of Excellence 35件の回があり、対象にサイトの作り直しが入る（年は未確認）。
- **本文（記事）**：箱 PC 754px（1行 約55字）・SP 332px（左右29px・約37字）。PC 20px / 32px（1.6）、SP 16px / 25.6px。段落の間 PC 32px・SP 24px、字下げ無し。本文色 #31302d（13.20:1）。本文中のリンクは同じ色で下線だけ、ホバーでも変わらない。書体は Tiempos Text、題は Feature Headline（可変・wght/wdth/opsz、257KB）、UI は Brut Grotesque。
- **本文（長い記事・旧）**：地 #222・文字 #bbb（8.29:1）。箱 PC 810px。21.25px / 35.06px、冒頭の段落 27.5px / 41.25px。見出しは jaf-bernina-sans-condensed（Typekit）。
- **題の幅の軸**：記事の題 PC 48px/48px・500・字間 -0.48px・`"wdth" 70`、SP 28px/33.6px・`"wdth" 100`。CSS 全体で "wdth" 100 が 85回、70 が 22回（48px 以上の見出しと数字だけ詰める）。
- **記事の頭**：分類（20px/28px・700・下線）→ 題 → リード（20px/28px・#5f5e59・6.50:1）→ 写真（キャプション 14px/19.6px、クレジット 10px/14px 大文字）→ 著者（14px・700「by 名前, 共同発行元」）→ 日時（October 5, 2026, 5:00 am）→ Listen 05:39 と Change Appearance（Auto／Light／Dark）。SP はリードを写真の下へ回す（`.p-opener__dek{order:4}`）。画面に更新日は出ない。
- **ヘッダー**：トップは 278px（ロゴ SVG 952×163）。スクロールで 57px の固定帯（下に 1px #e3e2dd・`transform .3s`）が出る。記事は最初から 57px、SP は 144px（2段）。メニューは全面 #111110・`opacity .2s`。
- **目次**：無い（長い記事 21,446px でも）。
- **部品**：図は本文幅・上下 64px・キャプション上 12px。Read More 枠は上下 1px 罫・内 24px・題＋写真 456×304。広告枠は全幅・#f7f7f7・外 64px・内 40px・`::before` に「Advertisement」10px／字間 1px。広告枠は min-height 0 で、計測時 170px → 中身が届くと約 330px。記事 PC の CLS 0.0885。
- **記事の終わり**：Contributors＋無料転載（159×32）→ More in 分類（6本）→ Most Read（9本・2列・`grid-auto-flow:column`・5行、番号は CSS カウンターの `::before` 48px・wdth 70・#006eb7、SP 32px）→ 支援の帯（#bcd9ed・上下 64px・見出し 120px/120px wdth 70、2行目だけ #006eb7 で 210px 字下げ・ボタン 38px 黒／白）→ フッター #111110。シェア・著者紹介・「次の記事」の大きな導線は無い。
- **一覧（トップ）**：主役の組 2列 555：754・すき間 32/40px、題 32px/38.4px・700、リード 16px/22.4px。関連は縦罫の右に1行の題、先頭に太字の言葉。Our Biggest Stories は 357px 角（SP 240px）・角 8px・`scroll-snap-type:x mandatory`。Browse Topics は札 67枚が2段で逆向きに `90s linear infinite`（reduced-motion で `animation:none`＋横スクロール）。
- **連載ページ**：683px の暗い写真に中央寄せで 分類 → 縦罫 → 題 80px/96px → 副題 24px → 縦罫 → 導入 20px/28px。注目5本は写真 654 と文 282 を左右交互。川24本は 日付 141px｜158×106｜題 20px/24px。次のページへのリンクはページ内に見つからなかった。
- **広告と同意**：同意バナーは出ない（日本から）。下に固定の購読の帯（PC 135px・SP 217px・#f2f1ed・×40px で閉じる・`transform .2s ease-out, opacity .1s ease-out`）。SP は入力とボタンを1本の丸い棒につなぐ。広告は記事に1枠、トップ・連載は 0。
- **色**：役割名のトークン（text-hed／text-dek／text-body／divider）を灰6段（#e3e2dd〜#22221f）に割り当て、`light-dark()` で明暗を一組に持つ（73回）。ダークは地 #000・本文 #c8c6c0・題 #dddbd4。色は Donate の #ff4c3c（白文字 3.31:1・16px 太字）と青 #006eb7 だけ。
- **動き**：opacity と transform だけ・keyword のイージング（cubic-bezier 0回）。ホバーは題・ナビが下線、ボタンが opacity .5。`:hover` 159か所、`(hover:hover)` 0。
- **データと重さ**：JSON-LD は Article・Person・BreadcrumbList・WebSite（連載は CollectionPage）。重さ（解析・広告を除く）PC top 10.25MB / list 9.65MB / article 12.66MB / long 10.94MB（SP 9.65 / 9.24 / 10.68 / 10.13MB）。全部込みの記事 PC は 15.41MB・626リクエスト・148ホスト（広告の同期で 400件以上増える）。4ページとも上位は WordPress の編集用 JS（block-editor 1,031KB・editor 1,022KB・components 786KB）と reCAPTCHA 834KB×3。
- **画像**：記事の写真は webp・srcset・width/height あり。長い記事は元 300px を 810px に拡大・width 無し。

### The Markup（https://themarkup.org/ ・2026-10-31 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、連載（/series/privacy）、ふつうの記事（/privacy/2026/10/14/…・高さ 4,596px）、長い調査記事（/pixel-hunt/2026/09/14/…・10,243px）、調べ方の記事（/show-your-work/2026/01/21/…・19,491px）。選んだ理由：記事の頭の点の枠・重ね紙のボタン・寄付への手描きの矢印。/awards に SND の Awards of Excellence 6件・Best of News Design 2件の見出し（年は未確認）。
- **本文**：箱 PC 620px・SP 351px（左右 20px）。Ivar Text 18px / 30.6px（1.7）を PC・SP 同じ値で。段落の間 30px、字下げ無し。本文色 #242a49（白地 13.98:1）。h2 は Messina 700 32px / 38.4px（SP 22px / 26.4px）で、上に幅25%・高さ12px の点の帯。本文のリンクは #ff335f・下線の代わりに桃の点（3px の SVG を repeat-x）。
- **記事の頭**：灰の面 #f3f2f1 に 分類（16px 700 桃）→ 題 h1 Ivar Display 38px / 41.8px（SP 32px / 35.2px）→ リード 18px / 25.2px #66615b（SP 16px）→ By＋名前 → 日時「October 14, 2026 8:00 a.m. UTC」。題の箱の右と下に 12px の点の帯。写真 620×349 は灰の面からはみ出し、面は写真の途中で白に変わる。更新日は無い。同じ題の h1 がもう1つ 0×0 で入る。
- **目次**：無い。調べ方の記事（h2 5・h3 11）も無いが、見出しの id は define-task のような読める言葉。
- **部品**：引用は 1px #cac7c3 の枠・内 15px・幅50% を float、PC は margin-left -180px で本文の列の外へ。本文中の関連カード（写真 308×174＋題 28px）を左右交互に浮かせる。手順は ol。図表は Datawrapper の iframe（620×336・620×601、loading 指定無し）。
- **記事の終わり**：寄付の箱 → You just read（題をもう一度 32px）＋シリーズ＋共有（Copy Link・Republish）｜桃の点線｜Credits（顔 58×58・肩書・Editing の2人）→ 中央の札 The Latest＋3枚。次の1本の大きな導線は無い。Republish は全画面の紺で CC BY-NC-ND の条件と貼るだけの HTML。
- **一覧**：横長カード 1140×256（写真 360×202、SP 97×55、題 28px / 30.8px）を 1px #cac7c3 で区切り、下に「Page 1 of 7」と Newer／Older の重ね紙ボタン。Older は /series/privacy/page/2 の href。rel="next" 無し、無効の Newer に /page/0 の href。
- **トップ**：使命の一文 h1 36px（SP 30px）を点の地に → This Just In（写真 798×449・題 30px、脇2本は 282×159・21px、桃の点線）→ 棚（Investigations・Impact・Blueprints・Tools・Inside）。ロゴの脇の言葉は開くたびに替わる。
- **広告と同意**：広告 0枠、同意バナーは出ない（日本から）。外のホストは解析 static.trueanthem.com 27KB だけ。寄付をヘッダー・トップの矢印（stroke-dashoffset の keyframes dash）・本文の後・フッターの4か所で頼む。
- **色**：#fff 160・#ff335f 149・#242a49 129・#66615b 85・#f3f2f1 73・#cac7c3 23・#fbd7de 17（main.css の回数）。変数は点の模様3つと --color-mid-tan だけ。桃の文字は白地 3.56:1・灰地 3.19:1、白文字／桃の Donate Now も 3.56:1。ダークモード無し。
- **文字**：自社の woff2（Ivar Display 32KB・Ivar Text 38KB・Messina 30KB ほか）。大きさの変数 --size-5〜--size07（calc((n/16)*1rem)）と行間 --lh-4 1.1〜--lh01 1.6 を持つが、16px 63回・14px 52回と直書きが多い。
- **動き**：transform を動かす宣言は 21か所すべて `@media (prefers-reduced-motion: no-preference)` の中。値は .2s linear（cubic-bezier 0回）。重ね紙のボタン：label＋::before（3px）＋::after（6px）の 1px 紺の線、ホバーで -3／-2／-1px、線は #ff335f・#d3315b・#922f54。カードは PC 690px 以上でホバーすると写真と文字の面が translate(-12px,-12px) し、下の点の地が見える。:hover 104か所に (hover:hover) 4。メニューは max-height .4s。:focus-visible 0。
- **データと重さ**：JSON-LD は5ページとも 0件。og: 4つ・twitter: 6つ、article:published_time だけ。`<time datetime="2026-10-14T08:00:00">` に時差無し。画像は width/height・srcset・lazy 無し。重さ PC top 3.63MB / list 2.24MB / article 2.38MB（17件・3ホスト、CLS 0）/ long 1.89MB / method 19.82MB（下まで送って 43.10MB・175件：Datawrapper 13枚が main.js 415KB を枚ごと、動画9本）。全ページで video.js 入りの main.js 1,041KB。トップ SP の CLS 0.1134。
- **キーボード**：Skip navigation あり。Menu は href も tabindex も無い `<a role="button">` で、Tab は閉じたメニュー（max-height 0）の中のリンクに入る。Esc でメニューは閉じる。

### Grist（https://grist.org/ ・2026-11-02 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類の一覧（/energy/）、ふつうの記事（/extreme-heat/as-extreme-heat-worsens-…/・高さ 10,380px）、長い調査記事（/culture/hidden-history-american-dream-…/・38,482px）、データ記事（/energy/power-bills-electricity-prices-…/・22,882px）。選んだ理由：記事の終わりの Next Article・本文の長さで割る進み具合の線・ライムの丸の繰り返し。事例集・受賞歴は確かめられなかった。
- **本文**：列 PC 600px（英語で約57字）・SP 351px。GT Super Text Book（300）22px／35.2px（1.6）を **SP でも同じ大きさで**。段落は上 18px・字下げ無し。本文色 #3c3830（地 #f0f0f0 で 10.23:1）。本文のリンクは同じ色で border-bottom 1px、ホバーは border-bottom .1s cubic-bezier(.645,.045,.355,1)。h2（long）PolySans 500 40px／48px・上 60px・下 12px（SP 24px／28.8px）。データ記事の頭の段落は PolySans 90px の飾り文字（float）。
- **引用符のぶら下げ**：段落が “ " ‹ „ で始まると text-indent -0.35em、‘ ' ‚ は -0.175em、« は -0.45em（hang-punctuation.js 2KB がクラスを付ける。見出しは header- の別の値）。
- **記事の頭**：題 PolySans 500 60px／66px・字間 -1.2px・中央（SP 40px／44px）→ リード GT Super 300 24px／33.6px・中央（SP 20px／28px。h2 で組む）→ 写真 850×478（width 1600 height 900）＋クレジット Basis 13px 斜体 → 本文の左 300px の欄に書き手（顔 26×33・角 13px＋名前 14px 700）と `dl`（Published｜Oct 27, 2026、Topic｜Climate + Extreme Heat、Share/Republish｜3つ）。dt 14px 700・dd 14px 400 右寄せ・行ごとに罫。欄は absolute で sticky ではない。SP は写真の下に全幅。`<time>` 0・画面に更新日無し（JSON-LD の dateModified は 2026-10-28T22:29）。
- **目次**：無い（long 38,482px・SP 53,769px・h2 4・見出しの id 無し）。代わりに画面の上に 2px の進み具合の線（fixed・z-index 99999999）。割る数は「本文の高さ＋記事の頭の高さ − 画面の高さ＋100」で、本文の終わりで 100%。ただし scroll のたびに style.width を書き、100% を超えても書き続ける（article の最後で 2,016px）。色はライム → 読み始めの帯が出ると #3c3830。
- **ヘッダー**：PC 70px（中央にロゴ、左に「25 Years on the Climate Beat」、右に Follow・Donate・3本線）。600px 送ると、ライム #e6ffa0 の帯（fixed・71px・下に 1px の点線）が top -75px → 0（transition top .3s）で下りる。帯にはロゴ・Donate・「Sign up for The Weekly」（SVG の線が縁を 4s linear infinite で回る）。メニューは幅 700px のライムの引き出し（transform .2s cubic-bezier(.645,.045,.355,1)・遅れ .25s、Esc で閉じる、分類は PolySans 60px 級）。
- **部品**：本文の中に広告 600×250 ×2（下に「Grist thanks its sponsors. Become one.」13px）とラベンダー #d3c8ff のニュースレターの囲み（7.48:1）。右の欄に 300×300 と 300×600（上下 1px の罫・sticky top 43.2px）。広告枠は min-height 0 だが、記事 PC の CLS 0.0062。データ記事の図は d3 7.8.5（cdnjs）の SVG で、select 2つ（州・需要家）と押して出し入れできる凡例、枠 2px #9e9c98・角 4px。
- **記事の終わり**：点線 → 「The climate news you need, right in your inbox. Always free.」と白いカード2枚（内 24/24/24/36px・題 32px／38.4px）→ **Next Article**（ラベル 14px 700 → 写真 706×397〔2000×1125〕→ 題 PolySans 50px／60px・字間 -1px〔SP 32px／38.4px〕→ 書き手・分類）→ 同じ分類（大1＋小3）｜Latest（大1＋小3）、小見出し 14px 700＋下 1px 点線 → 寄付の1段落と赤いボタン → 3列のフッター → 大きな G（306×298）。書き手の紹介・コメントは無い。本文の終わり近くで Wisepops の丸いポップアップ（直径 約346px）がページを暗くする。
- **一覧**：h1「Climate + Energy」PolySans 500 90px／90px・字間 -1.8px（SP 50px）、後ろにライムの大きな丸（太陽）がヘッダーごと重なる。Featured 1本（写真＋本文の頭を2段・飾り文字 90px）→ All Stories 10本（題 40px／48px・リード GT Super 18px・顔＋名前＋分類 13px 700｜写真 322×181、SP は写真を出さず題を GT Super 22px／30.8px に）→ ページ送り「Previous｜1 2 3 … 196｜Next」（/energy/page/2/ の href・`<link rel="next">`・いまのページは 30px の丸 #3c3830 に #f0f0f0、SP は「1 of 196」）。
- **トップ**：h1 0（主役の題も h3 の 50px／60px）。日付「Sunday, November 1st」と4分類の帯 → 主役（写真 795px）｜Latest 6本（GT Super 18px）｜連載3本 → Newsletters → Recent（行）→ 暗い帯（#3c3830 にライムの題）→ Energy｜Solutions → Staff Picks → 白い角丸の特集の面 → Watch This（ライムの再生の丸）。題にマウスを載せると 30px のライムの丸が GSAP で5倍に広がって付いてくる（.3s、離すと .1s）。
- **広告と同意**：Cookiebot の枠（画面の下の中央 864×約215、cc.js 443KB）。UserWay（上掛け）482KB、Wisepops 565KB、Google の広告（ufs_web_display.js 240KB を複数回）。広告は記事 4枠・トップ 5枠・一覧 2枠。
- **色**：変数はほぼ無く直書き（single.css で #3c3830 251回・#fff 91・#e6ffa0 60・#000 38・#f0f0f0 26・#f5515b 20・#ff6d72 18・#d3c8ff 14）。文字と罫は #3c3830 の1色で、面だけを替える（ライム 10.65:1・ラベンダー 7.48:1・長い記事の地 #ffd1df 8.57:1。長い記事は body の style に地の色を書く）。白／#f5515b の Donate 3.38:1、#9e9c98 の薄い文字 2.40:1。ダークモード無し。
- **文字**：PolySans Median（題・見出し）、GT Super Text Book 300（本文・リード・一覧の小さな題）、Basis Grotesque Pro（ラベル・日付・ボタン）。自社の woff2 10本・約459KB・font-display swap。題の字間は大きさの -2%（60px で -1.2px、90px で -1.8px）。段は 90／60／50／40／32／24／22／18／14／13。
- **動き**：ボタンは白・1px #3c3830・影 1px 1px（ぼかし無し）、押すと ::after のライムの丸が中心から width と padding-bottom 0→150%（.2s cubic-bezier(.06,.43,.98,.09)）。single.css で :hover 191 に (hover:hover) 0、:focus-visible 2（js-focus-visible の補い）、prefers-reduced-motion 0、keyframes 16、cubic-bezier 72回。
- **データと重さ**：記事に Yoast の Article（wordCount・articleSection）と別の NewsArticle の JSON-LD を両方。日付は ISO（+00:00）。一覧は CollectionPage。og: 10・twitter: 6。データ記事は図の題も h1 で h1 9つ、全ページの頭に空の h2 が4つ。重さ（解析・広告を除く）PC top 10.34MB / list 6.48MB / article 6.20MB / long 10.14MB / data 10.98MB（SP 7.98 / 5.88 / 5.88 / 7.05 / 10.92MB）。全部込みで下まで送ると article PC 8.88MB・177件・37ホスト、top 14.97MB・229件。CLS PC 0.0049〜0.0709、SP top 0.3450（書き手の行）・list 0.2403・article 0.1134。自社の JS は小さく（app.js 127KB・vendor.js 163KB）、部品の JS は `querySelector(…) && import()` でその部品があるページだけで読む。一覧の顔は表示 26×33 なのに元の jpg を CSS の背景で配る（1,329KB・651KB）。画像の width/height 無しは article 57枚中 45。

### Tansa（https://tansajp.org/ ・2026-11-05 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、連載の一覧（/investigativejournal_category/union/）、ふつうの記事（/investigativejournal/15477/・高さ 8,501px）、長い記事（/investigativejournal/13400/・13,224px）。東京の非営利の探査報道。選んだ理由：連載のページ（写真の扉・部の帯・並べ替え）と、記事の終わりの寄付の欄。デザインの事例集・受賞歴は確かめられなかった。
- **本文**：列 PC 720px（1行 約42字）・SP 360px（左右 15px）。游ゴシック体（Web フォント無し）16px／25.6px（1.6）・字間 .06em・#000、地 #f5f5f5（19.26:1）。段落の下 30px・字下げ無し。h2 PC 30px／48px・SP 20px／32px、`::after` に 2px #0095b4 の線、下 35px。キャプション 11.9px／19.04px。html は 10px（62.5%）。
- **記事の頭**：連載名（17px 700 #0095b4・3.23:1）→ 題（**h2**・PC 38px／53.2px・SP 24px／33.6px・700・字間 .06em）→「2026年10月23日 17時26分　書き手」12px #333（`<time>` 無し・更新日無し）→ 共有6つ（32×32）→ 写真 720×480（srcset・width/height あり）。h1 はヘッダーとフッターのロゴ。
- **目次**：無い（long 13,224px・h2 6・id はどれも空）。
- **部品**：引用は白い面・文字 #0095b4（3.52:1）・内 25px 40px。long では出席者の名前と肩書の名簿に使う。開閉の箱（Easy Accordion：#eee・1px #e2e2e2・見出し 58px）に 44団体の一覧（開くと PC 2,286px）を畳む。写真 14枚中 alt="" 8。
- **連載の扉（list）**：写真 PC 1440×828（ヘッダーの下端から画面の下端まで JS で実測）・SP 390×520（3:4）。文字の側だけに暗い帯（0→.88、SP は上から下へ 0→.94）。「シリーズ」12.15px・字間 .48em → 題 h1 Noto Serif JP 400 76.42px／91.7px・字間 .08em（SP 52.26px）→ 副題 28.81px・.1em → 写真の右下に撮影者 12.96px。明朝はこの4か所だけ（series.css のコメント）。大きさは `--u: min(1vw,.6vh)` に連載ごとの倍率。
- **連載の帯**：扉の下に #14110f の帯「このシリーズの連載」。PC は1行 92px（部の名前 19px 700＋記事数 12.5px、縦の罫 白 .18）、SP は 54px の行。押すと `scrollIntoView`（reduced-motion なら auto）＋`pushState` で #id。
- **部の束**：部の名前 30px（SP 24px）＋「29記事　最終更新 2026年10月4日」13px＋説明の全文 15px／28.5px → 先頭1本（題 23px・写真 520×347・関連2本）｜行（題 15px／23.25px 700＋日付 12px｜写真 124×83）。「初回から／最新から」75×36 は記事の日付で並べ替え（全ての記事は最新から、部は初回から）。class="on" だけで aria-pressed 無し。「もっと見る」+4（行は全部 HTML に入っていて通信無し）、「閉じる」で頭へ戻る。
- **記事の終わり**：共有6つ → 前後の帯（上下 2px #d7d7d7、「次の記事へ」は1つ古い記事・rel="next" も古い方）→「（連載名）一覧へ」→ もっと読む（同じ連載の6本、PC 220px×3列・SP 写真 88×59 の行、連載名 12.5px #0095b4）→ 広告を取らない理由の白い面 → 寄付の欄。本文の終わりから下まで PC 3,151px（ページの37%）。本文の最後の段落に次の裁判の日。
- **寄付の欄**：マンスリー（500〜10,000円の6つ）・ワンタイム（3,000〜50,000円の5つ）・年間（10,000〜300,000円の6つ）で金額の組が替わり、毎月の 2,000円に「いちばん多い金額」の札（11px・#0095b4）。「決済手数料を負担する」（3.6%）。Stripe Elements。フォームだけで PC 1,783px・SP 2,336px。送るボタン #ffd905 19px 700。
- **広告と同意**：広告 0枠。Cookie Notice の帯（SP 390×116）。最初の h2 を過ぎると、画面の下の中央に誘いの画像（PC 540×323・SP 351×210、z-index 9999997、opacity .3s）。文字もボタンも PNG 1枚（PC も SP 用の 244KB）、行き先はメルマガ、外を押すとその回だけ消え、× で localStorage。Tab の最初が名前の無い ×。
- **色**：#fff 39・#0095b4 23・#000 16・#d7d7d7 8・#ffd905 4・#f5f5f5 3（CSS 4本の回数）。連載のページは変数（--accent #5080a8 4.03:1／--accent-text #31566e 7.48:1／--text #16181c／--bg #f9fafc）。ダークモード無し。
- **動き**：連載のページは opacity と transform だけ（扉の文字 1.1〜1.3s・遅れ .35〜1.3s、セクション translateY(24px) .65s を IntersectionObserver）で reduced-motion で止める。記事のテーマは reduced-motion 0、:focus-visible 0。
- **データと重さ**：記事の JSON-LD は WebPage（ISO・+09:00）、description は写真のキャプションから始まり2つ。連載の一覧は JSON-LD 0・datetime の無い time 131個。CLS 0.0001〜0.0118。転送（解析込み・PC）：article 2,970KB／85件（SP 2,326KB）・long 2,835KB・list 20,068KB／284件（Stripe 1,978KB・hCaptcha 1,581KB・YouTube のサムネイル 1,526KB・Donorbox 1,141KB）・top 20,867KB（カードの PNG 2160×1440 を 341×227 で、最大 5,555KB）。jQuery 2本・Swiper 2組・GA 3つ。

### The 19th（https://19thnews.org/ ・2026-11-14 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類の一覧（/topics/election-2026/）、ふつうの記事（/2026/11/caregivers-disability-midterms-hope/・PC 8,065px・SP 10,957px）、Q&A の長い記事（/2026/10/voluntary-intoxication-laws-assault-cornell-seven/・PC 8,079px・SP 11,051px）、世論調査の記事（/2026/09/polling-2026/）。選んだ理由：紺の額縁と右の固定の柱、Georgia の本文を7段で大きくする階段、引用符のぶら下げ、水色の下線、転載の窓。事例集・受賞歴は確かめられなかった（広告タグのコメントに「The 19th Upstatement Test」）。
- **額縁と柱**：地 #1c1542 が上と左に 10px の額縁。PC 1020px 以上は右に `clamp(290px, 290px + (100vw - 1020px) * .555556, 390px)` の固定の柱（ロゴ・1px の縦線・使命の一文 16px／24px・購読）、紙は `calc(100% - 柱 - 10px)`。トップだけ柱の地が #f8f8fc でロゴが黒。メニューは柱の中に Topics（Berlingske Condensed）を開き、紙を暗くする。SP は柱が上の帯 144px（300px 送ると 64px、height .2s）。
- **本文**：Georgia（端末の書体）PC 19.86px／29.79px（1.5）・680px（英語で1行 83〜85字）、1024px で 19.57px・618px、SP 19px／28.5px・350px（約42字）。段落の上 18px・字下げ無し。h2 は Berlingske Serif Condensed 600 34.86px／41.83px・上 60px（SP 28px・上 36px）。
- **大きさの階段**：clamp でなく 400／600／768／1020／1070／1200／1500px の区切りで段を書く。body 17 → 20px を 3/7px ずつ、題 28 → 60px を 16/3px ずつ、引用 28 → 65.71px を 44/7px ずつ。
- **記事の頭**：#f8f8fc の面に 分類（Messina 700 17px・#0093c1）→ 題 Berlingske Serif 600 54.67px／60.13px（SP 28px／30.8px）→ 要約 Berlingske 24px／33px（SP 20px）→ 写真 792px＋説明 14px／19.25px #555・撮影者は大文字 13.36px。本文の右に 295px の箱（書き手 16px 700・肩書・顔 60×80｜Published「November 12, 2026, 9:11 a.m. CT」｜Republish）、行ごとに 1px #e9e9e9。SP は箱を本文の前に全幅。更新日は画面に無い。日付は HTML で空、moment-timezone の JS が書く。datetime="2026-11-12 9:11-06:00" は ISO でない。
- **引用符のぶら下げ**：“ で始まる段落に text-indent -.35em、‘ -.175em、« -.45em（.js-hang-punc があるページだけ JS を読む）。Grist と同じ値。
- **リンク**：文字 #000 のまま下線 1px #00c6f3（白地 2.02:1 だが線）・text-underline-position:under、ホバーとフォーカスで下線 #f9135c（.2s ease-in-out、254回）。
- **部品**：引用は Berlingske Condensed 700 65.71px（SP 28px）・桃の引用符の絵・cite の「— 」を桃。3つとも直後の段落が同じ文で始まる。本文の途中に Read Next 1本（680×164・写真 170×113、SP は #f8f8fc で端まで）を article 2・long 1。表・コード・iframe の図は5ページとも無い。
- **目次**：無い。Q&A の long は問いの h2 5つで SP 11,051px。id は自動で付くが「h-which-states-have-these-laws-nbsp」と &nbsp; が残る。
- **記事の終わり**：Republish・Share → Recommended for you 4本（Parse.ly・2列・100×80）→ 連載 From the Collection（題 60px 級＋絵 320 角＋3本）→ Explore more coverage（#f8f8fc の帯）→ 寄付（Give $19／$50／$100 #4729ae・角 8.75px、Any amount）。書き手の紹介・次の記事は無い。
- **共有と転載**：PC は 1,200px 送ると左下に共有の柱（fixed・46×188、opacity と translateY 18px → 0 を .4s ease-out、scroll を 200ms 間引き）。転載の窓は role=dialog に CC BY-NC-ND 4.0 の条件・題・日付・書き手・読み取り専用の HTML・Copy HTML（#73e0f8 に黒 13.75:1）。窓の題が空の h1 で、記事の h1 が2つ。
- **一覧**：#f8f8fc の面に「Topic」＋桃の線・h1・説明。On This Topic 10本（題 Berlingske 400 26.86px・要約 17px・書き手 #555｜写真 200×133、SP 20px と 94×63）。ページ送りは無効の Previous（aria-disabled の button）｜1 2 3 … 19（いまは #f9135c）｜Next（#73e0f8・/page/2/ の a）、`<link rel="next">`・canonical は自分。
- **広告と同意**：記事の頭の上と3段落目の後に広告（「The 19th thanks our sponsors. Become one.」）、枠は padding-top 25.773% で比率を取る（記事 CLS PC 0.04）。同意バナーは出ない（日本から）。SP は購読の札が top 90vh・高さ 7vh・左右 16%（#00c6f3）に浮く。
- **色**：#000 241・#fff 212・#f9135c 147・#00c6f3 122・#e9e9e9 122・#1c1542 63・#555 51・#f8f8fc 46（app.css の回数）。変数1つ・ダーク無し。分類 #0093c1 は #f8f8fc で 3.34:1、桃の「1」と Subscribe は 3.98:1。
- **文字**：Berlingske Serif・Condensed・ExtraCondensed と Messina Sans の自社 woff2（@font-face 13、記事で 138KB、font-display:auto）、本文だけ Georgia。
- **動き**：.2s 708・.4s 40。:hover 425 に (hover:hover) 0、:focus-visible 23、reduced-motion 0、keyframes 5。
- **データと重さ**：JSON-LD は Yoast の Article（datePublished・dateModified ISO・wordCount）・BreadcrumbList ほか、一覧は CollectionPage。重さ（展開・解析と広告を除く）PC top 5.48 / list 5.04 / article 5.56 / long 5.47 / data 5.63MB（SP 5.03〜5.17MB）。全部込み・下まで送った転送は article PC 2,410KB・68件・13ホスト、うち FundraiseUp 891KB（37%）を全ページで。app.css は全テンプレートの 3,632 規則で展開 516KB。部品の JS は `querySelector(".js-…") && import()` でページごとに。画像の width・height は 0枚（article 8／8・list 10／10）、SP 記事 CLS 0.10。

### 東洋経済オンライン（https://toyokeizai.net/ ・2026-11-17 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類（/list/genre/business）、ティーザー（/articles/-/963826）、ふつうの記事（同 ?display=b・7ページ・下まで 16,694px）、長い記事（/articles/-/964970?display=b・11ページのランキング）。選んだ理由：記事を ?page=N に割ったまま、続きを先読みして1本の面に見せる作り（pages.prod.js 12KB）。事例集・受賞歴は確かめられなかった。日本の新聞・出版の多くが robots.txt で anthropic-ai・ClaudeBot を断っていて（東京新聞・朝日・時事・47NEWS ほか、2026-11-17）、断っていない出版社から選んだ。
- **本文**：箱 PC 870px（1行 約48字）・SP 362px（左右 14px・約22字）。PC 18px／28.8px（1.6）・SP 16px／24px、どちらも html から受け継ぐ font-weight 300、字間は 62.5% の上の .01em なので 0.1px。段落の上 24px。#222 を地 #f5f5f5 に直接（14.59:1）。h2 24px／1.3・600・#0f9cc4・下に 2px #0f9cc4（SP 19px）。書体は Hiragino Sans〜Meiryo の端末書体、@font-face 0。
- **記事の頭**：分類の丸札（135×30・1px #222・角 30px）＋連載のタグ（13px #0f9cc4）＋前後の記事 → 題 h1（510px・26px／36.4px・600・左に 5px #c1c1c1、SP 18px／23.4px）｜写真 330×185（loading="lazy"、SP では LCP の要素 1,584ms）→「11分で読める　公開日時：2026/11/14 06:15」12px #707070 → 顔 30px・名前 14px 600 #0f9cc4・肩書・フォロー・ブックマークと印刷の丸 42px。題の ｢ ｣ ､ ･ は半角。更新日は画面に無く、JSON-LD は公開＝更新。
- **ティーザー**：記事の URL（/articles/-/963826）は題・写真・要約（PC 16px／SP 14px）と「続きを読む」（PC 270×50・SP 362×50・#6c7883 に白 4.51:1）だけ。本文は ?display=b。両方とも canonical が自分を指す。
- **ページ送り**：HTML には1ページ目だけ。2〜7ページは `div.pagemark[data-page][data-pjaxurl]` と区切り「2/7 PAGES」（13px #6c7883・数字 16px 600・後ろに 1px の線を flex:1・高さ 54px）。IntersectionObserver の rootMargin "800px 0px 400px 0px" で印が近づくと JSON（{html, video}、文章のページで 8.6KB）を fetch して差し込み、2つ目の監視（rootMargin 0）で画面の中のページを決めて history.replaceState で ?page=N に、canonical の href も書き換える。?page=5 を直に開くと前のページを上に足す間 ResizeObserver で scrollTop を足し戻し、5秒か送るまで（scrollRestoration manual）。各ページの終わりに「次ページが続きます：【次の見出し】」（中央 16px #0f9cc4、href はあるが cursor:default）。flow.js SP で 2,500px 送ると ?page=3 になり 382KB・70件増えた（差し込んだページの広告の分）。
- **目次**：本文の頭に「INDEX」の箱（870×58・1px #d7d7d7・角 4px・閉じている）。開くと他のページの h2 へ `?page=2#toc1-963826`（ページと id の両方）。固定しない・いまの見出しを示さない・開閉は div（aria-expanded 無し）で display の切り替え。ランキングの記事は INDEX 無し。
- **部品**：囲み 青 #d7f0fa・灰 #eaeaea（内 20px・16px／25.6px・角 4px）、引用は上下 1px #d7d7d7・中は 14px／1.7、ol は decimal-leading-zero の「01.」、表の CSS（th #6c7883・1列目 #eaeaea・（出所）（注）を ::before）がある。写真 570px 幅・キャプション 12px #707070、「【写真を見る】題（8枚）」の枠 870×81。ランキング 50位×10ページは表の画像（550×1469・alt=""）。
- **記事の終わり**：関連キーワード5・業界4（文字＋フォロー）→ 連載の箱（フォロー・前の記事）→ 関連記事6本「本文の内容に基づいた記事をピックアップしています」（2列 423px、間に広告2）→ 著者（顔 50px・紹介は開閉・「この著者の記事一覧」）→「この記事はいかがでしたか？」button 125×90 ×3「仕事に役立つ／新たな気づき／もっと知りたい」（aria-pressed・数つき）→ ブックマーク・印刷・共有4 → コメント（ログイン後）。最新回の「次の記事」は span。
- **一覧**：縦のカード3本（384×372・題 18px／23.4px）→ 横長カード 870×120（題左・写真 200px 右・すき間 8px 16px）を 1px #c1c1c1 で20本、間に「AD 東洋経済ブランドスタジオ」のカード。写真のホバーは scale(1.05) .5s を `:hover:not(:has(.c-btn-bookmark:hover))` で（:has 75か所）。ページ送り 36×36 の 1・2・3・999（最後が ?page=999・rel=next 無し）。SP の題 17px／22.1px・写真 134×75。
- **帯とトップ**：白 72px の段（ロゴ・9項目・橙の有料会員登録 2.93:1）＋灰の帯 #6c7883・43px・白 13px・字間 .16em（いまは #354556・9.83:1）。トップは h1 0・h2 12本の棚、おすすめは大 467×263（題 20px／26px）＋右 130×73 の3枠（1枠は AD）、右 300px に人気記事（総合／有料会員限定のタブ・番号 18px 青）。「タブを編集」はログインの小窓。
- **広告と同意**：枠は高さを書いた div（PC 300×250・522×76、SP min-height 73px）、右の柱の sticky 枠は `:has(.is-sticky){min-height:1000px}`。8秒の CLS 記事 PC 0.0041・SP 0.0001。同意のバナーは日本から出ない。広告を止めると「コンテンツブロックが有効であることを検知しました。」の h3 が全ページの最初の見出しに。
- **色**：#fff 202・#0f9cc4 155・#6c7883 94・#707070 91・#c1c1c1 77・#eaeaea 46・#222 42・#d7d7d7 41・#f5f5f5 27・#f56f15 17、順位の金銀銅 #dbab27・#a8a9a8・#af7a47（PC の CSS 4本）。青の文字は白地 3.19:1・#f5f5f5 で 2.93:1・#d7f0fa で 2.70:1。ダーク無し。
- **文字と動き**：rem で 14px 108回・13px 107回・12px 89回・16px 73回、600 が 173回。動きは写真の transform .5s（30）・色 .2〜.3s、cubic-bezier 0・reduced-motion 0・:focus-visible 0。
- **データと重さ**：JSON-LD は WebSite＋BreadcrumbList＋NewsArticle（author に jobTitle・image・identifier、日付 +09:00）。重さ（measure.js、下まで送った後）PC top 7.49MB / list 7.43 / teaser 8.30 / article 11.53 / long 13.15MB（SP 6.58 / 7.97 / 7.76 / 7.78 / 8.88MB）。記事 PC は 200ホスト・720件で、自社（tk.ismcdn.jp 733KB＋toyokeizai.net 197KB）は 12,097KB の 7.7%。googletagmanager 7件 3,550KB、ufs_web_display.js 242KB を広告枠ごと。PC と SP の CSS を media 属性の link で分けているが両方通信する。

### Canary Media（https://www.canarymedia.com/ ・2026-11-22 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類の一覧（/articles/batteries）、図の記事（/articles/batteries/us-grid-batteries-fire-risk・PC 5,462px・SP 6,542px）、長い記事（/articles/food-and-farms/wheres-the-beef-solar-panels・PC 12,248px・SP 14,093px）、連載の一覧（/articles/columns/chart-of-the-week）。米国の非営利のクリーンエネルギー報道（Craft CMS＋Tailwind＋Alpine）。選んだ理由：型の段をギリシャ文字の名前で持つ組み、点で描いた地域の地図のナビ、SP で縮むヘッダーと黄の線、図だけ本文の外に広げる記事の頭。事例集・受賞歴は確かめられなかった。
- **本文**：列 PC 584px（.prose の 65ch）・SP 362px（左右 14px）。PublicoText 20px／30.4px（1.52）・SP 17px／25.84px、#484848（白地 9.15:1）、段落の前後 30px（SP 28px）。段落ごとに div で包む。h2 は ABCFavorit 700 28px／36.12px・字間 -.03em・#212121・上 40px。本文のリンクは字の色のまま 500・下線 1px。
- **型の段**：type-alpha（Publico 700・1.08）32 → 640px で 44 → 1280px で 55px、beta 28 → 38 → 44px（-.02em）、gamma 16 → 18 → 22px（1.15）、delta 16 → 18px、zeta（Favorit 700 大文字 .02em）14 → 18px、theta 13px／1.29。本文 .prose 17px・xl:prose-lg 20px、.prose-sans-xl 22px／1.35。
- **記事の頭**：題 h1 type-beta 44px／47.52px（SP 28px）→ リード Publico 20px／30.4px #484848（long は ABCFavorit 22px／29.7px）→ 顔 50px（SP 32px）＋「By」13px #a1a1a1（2.58:1）・名前 700・日付 13px #7a7a7a（4.29:1）｜共有の丸 24px ×5。分類の札は記事の頭に出さない。更新日は画面にも JSON-LD にも無い。連載の記事は題の上に丸い絵 96px＋「This article is part of the series “…” Read more.」18px／24.3px。
- **図**：Chart of the week の記事は Flourish の図を記事の頭に。2xl で本文の列の外へ -mx-60（左右 240px）＝1064×645、狭いと列の中 362×446。入れ物に高さが無く、iframe の高さが届くと本文を押し下げて CLS PC 0.1799・SP 0.3556。long の写真は Flickity の入れ物（498px）に1枚だけ。本文を2つの section に割り、間に全幅 #ededed・394px の広告の帯（970×250）。
- **ヘッダー**：PC 167px → 15px 送ると 90px（height .15s cubic-bezier(.4,0,.2,1)）、トップは黒で 248 → 89px。SP 108 → 41px で、ロゴの丸 16px と題を1行（省略）にし、下に 2px #f9d448 の線。線は SP だけで、割る数が文書全体の高さ（本文の終わりで半分ほど）、Alpine の @scroll.window が width を書く。目次は無い（long・h2 3・id 無し）。
- **ナビ**：PublicoText 15px #555 の8項目。U.S. regions はかざすと全幅 125px の帯に、点の地図 65×43（123×81 の SVG に rect 326個、他の地域は fill-opacity .12）＋地名 Publico 700 24px を4つ、かざすと黄 #FFDC01 の別の SVG に替える（8枚・280KB を全ページの HTML に、HTML 490KB の57%）。3本線の button に名前も aria-expanded も無い・スキップリンク無し。
- **一覧**：h1 type-alpha 55px 中央 → 先頭1本（左に中央寄せの分類 18px 700 大文字・題 44px・リード ABCFavorit 22px #484848・By と日付｜右に画面の端まで伸ばした図の絵 約712×428）→ 行のカード（写真 285×165｜分類 15px 700 #7a7a7a・題 Publico 22px／25.3px 700・リード ABCFavorit 16px／21.6px #7a7a7a・「By 名前 . 日付」13px、行の間 1px #ededed）。SP は写真 362×210 が上・題 16px。ページ送り「1 2 3 … 41 / Next」に /articles/batteries/p2 の href、rel="next" 無し。
- **カードのホバー**：題に下線を常に引き、色だけ transparent → currentColor（transition-colors .15s cubic-bezier(.4,0,.2,1)・text-underline-position from-font）。:hover 155 に (hover:hover) 4。
- **トップ**：黒い面 898px（左 269px に主役の題 Publico 35px／40.25px 白・中央に写真・右に脇4本＝分類 #ffd301・題 15px）→ 白地に行のカード（日付無し）＋右に広告と購読の欄（#fffae9）→ Chart of the week（ABCFavorit 22px の見出し＋MORE IN THIS COLUMN →、図の絵 592px＋題 44px、下に題 16px と図の小さな絵 80×46 の4本）。h1 0。
- **記事の終わり**：タグ（角 9999px・2px #ededed・13px #7a7a7a）→ 書き手の紹介（上に 1px・ABCFavorit 16px／20.64px の2行・顔無し）→ READ NEXT（18px 700 大文字・4本、写真 284×165・題 22px）→ 黒いフッター（Publico 20px の項目）。共有・寄付は本文の後に無い。次の1本の大きな導線と、同じ連載の次の回は無い。
- **広告と固定の帯**：右の柱 300×250、本文の全幅の帯、トップ 300×600。OptinMonster の帯が下に固定：PC は California Wire 1440×230（25.6%）とスポンサーの窓 350×402（10.8%）を重ね、ヘッダー 10% と合わせて画面の46%、SP は購読の帯 390×295（34.9%）。フッターが半分見えると消える（x-intersect.half）。日本からは同意の窓が出ない。
- **色**：黒・白・本文 #484848・h2 #212121・灰 #7a7a7a／#333／#a1a1a1・線 #ededed、黄 #ffd301（DONATE・黒地の分類・14.57:1）と #f9d448（ロゴの丸・線）。トップだけ黒地に反転。ダークモード無し。
- **文字**：自社の woff2 4本 207KB（PublicoText Roman 51・Bold 56、ABCFavorit Book 50・Bold 50）、font-display swap。HTML に Typogrify の印（span.caps・pull-double・a&amp;nbsp;）があるが、main.css に規則が無く効いていない。
- **動き**：ロゴの丸だけ Lottie 5.12.2（cdnjs・298KB）で6秒・loop:false。ヘッダーの高さ .15s、下線の色 .15s、コピーの吹き出し opacity .5s。自前の keyframes 0、prefers-reduced-motion 0。Alpine を unpkg の @3.x.x（版を固定しない）から。
- **データと重さ**：記事の JSON-LD は NewsArticle の5項目（headline・url・thumbnailUrl・datePublished ISO・articleSection・creator の文字列）で author・image・dateModified 無し。og:type は記事でも website、og:image:alt はロゴの説明のまま。画像は imgix の WebP・srcset・width/height 全部あり。転送（全部込み）PC top 5,741KB／234件・list 4,186KB・article 4,690KB／181件・54ホスト（自社 545KB＝12%）・long 4,789KB・column 3,866KB。大きいのは FundraiseUp の寄付の窓（static.fundraiseup.com 821KB を全ページ）、reCAPTCHA 352KB（HubSpot の購読フォーム）、Flourish 272KB、広告の PNG。measure.js（展開後）は reCAPTCHA をフォームの数だけ数えて top 17.20MB・article 16.02MB。

### nippon.com（https://www.nippon.com/ja/ ・2026-11-25 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類の一覧（/ja/data）、ふつうの記事（/ja/articles/-/56882・PC 10,542px）、データ記事（/ja/articles/-/56427・表1・グラフの PNG 2）、対談（/ja/articles/-/57508）。選んだ理由：公益財団法人ニッポンドットコムが8つの言語で出すニュースと読みもので、言語ごとの文字の組みとアラビア語の右から左の組みを1つの CSS で書き分けている（2026-10-28 に全面リニューアル）。事例集・受賞歴は確かめられなかった。
- **多言語の組み**：shared.css の先頭で言語の属性ごとに1行ずつ。ja：Zen Kaku Gothic New・body 16/28・記事 17/30・palt。en・es・fr：Noto Sans・body 14/24。zh-Hans：Noto Sans SC・17/32・palt を切り、見出しの 700 を 500 に、h2 の行 40。zh-Hant：Noto Sans TC・題 32px。ar：Noto Kufi Arabic 18/38・斜体を全部 normal。ru：IBM Plex Sans 16/26。部品ごとに書いた書体を `html[lang=ja] [class]{font-family:…}` で言語ごとに上書きする。
- **右から左への備え**：inset-inline 20・margin／padding-inline 47・border-start-start-radius などの論理の角、[dir=rtl] は矢印の scaleX(-1) など 34、left: の直書き 7。
- **言語の窓**：記事の右端の縦の帯（30×148・Share／Languages）から 460×139 の窓（角 10px・地 #0006）。8言語を「|」で並べ、その記事がある言語だけリンク、無い言語は span の silver（#c0c0c0・1.82:1）。記事の head に hreflang は無い（トップだけ8つ）。
- **本文**：列 PC 619px（1行 約36字）・SP 354px（左右 18px・約20字）。17px／30px・#000・段落の間 24px（SP 20px）・字下げ無し。h2 24px／32px 700 字間 -0.24px・上 48 下 24（SP 20px・上 40 下 20）、h3 18px／25.2px。リンクは字の色のまま下線だけ。
- **記事の頭**：PC は左 508px に 分類の札（#0095d9 に白 14px 700・3.33:1）→ 題 36px／44px 700 -0.36px → 分類の行（12px 700 #0095d9 を「|」で5つ）→「筆者： 名前 ＋ 公開日: 2026. 11. 13」14px 斜体 #888787、右に写真 544×306。SP は題 24px／28px（1.17）。リードは本文の列の最初に #f0efef・内 20px・16px／28px の箱。更新日は画面に無い（JSON-LD は dateModified あり）。
- **部品**：写真は列いっぱい 619px・下 36px、キャプション 14px／22px #000 の右に 18×18 の印。写真もキャプションの印も /ja/articles/photo/56882?pn=2 の写真ごとのページへ。グラフは PNG（400m／800m）を 500px の箱に。表は div.scroll（overflow-x:auto）に th #efeeee・1列目 #f8f8f8・罫 1px #ebebeb・内 10px 12px・16px／24px・数を右寄せ（tabular-nums 無し）。
- **目次**：無い。右の列（254px・static）は人気記事ランキング5本で、記事 10,542px のうち上の約 900px しか埋まらない。
- **記事の終わり**：罫 → タグ（12px #0095d9・枠 1px #dcdbdb）＋印刷 35×35 → 特集・シリーズ → 関連記事（4列 254px・写真 16:9）→ あなたへのおすすめ（cxense）。次の1本・筆者の紹介（頭の「＋」の窓だけ）・購読の誘いは無い。
- **一覧**：h1 英字「JAPAN DATA」→ 3列 250px で 18本（題 16px／20px 700、メタ 12px 600 斜体 #888787）＋ランキング5 → ?page=2…158 の a と rel="next"（36×36・角 8px）。SP は写真 120px を右に置いた行。
- **トップ**：話題の帯（日本語教育｜ジブリ｜紅葉）→ 新着（544×306 の大1・題 24px・リード4行）＋ランキング → 分類ごとの区画8つ（区画の見出しは上 2px #192f60＋青い札 14px 700）→ 特集 → おすすめ → PHOTOS（紺の地）→ VIDEO → 全記事ランキング。高さ PC 9,689px。
- **ヘッダー**：上の帯 30px #192f60（13px）＋本体 60px #0095d9（SP 52px）。下へ送ると隠れ、上へ戻すと出る：rAF で間引き、差 6px 未満は無視、ヘッダーの高さより下で .is-hidden（transform .3s ease）。メニューを開いている間・ページ内リンクの後 400ms・注へ送る 1500ms・ヘッダーにフォーカスがある間は隠さない。高さは ResizeObserver で --gnb-h に書き scroll-padding-top に。reduced-motion で transition:none。
- **広告と同意**：本文中の広告枠は 0。DataSign の同意の窓が PC 左下 360×366（面積 10%）・SP 351×366（高さ 43%）で、「個人情報を販売または共有しない」「閉じる」を同じ 322×40 で。SP は下に ShareThis の共有の帯 390×48 も固定。窓の部品 external_services.json 788KB（展開後）を全ページで。
- **色**：#000（89回）・#0095d9（59）・#fff（42）・#d2d2d2（28）・#f0efef（22）・#192f60（20）・#888787（18）。小さな字の #888787 3.58:1・#0095d9 3.33:1・#0095d9／#f0efef 2.90:1。ダークモード無し。
- **文字**：Zen Kaku Gothic New 400／500／700（Google Fonts）で、記事1本 woff2 91本・923KB。日付・メタ・筆者・順位の数字を font-style:italic にして、和文が機械的に傾く。
- **動き**：a・button に color／background-color／opacity .2s ease を @media (hover:hover) の中で（31ブロック）、写真は opacity .7。上へ戻るは smooth で reduced-motion を見ない。:focus-visible 0。
- **データと重さ**：NewsArticle（datePublished・dateModified・author Person＋url・image 1200wm）・BreadcrumbList（2つ目の item が記事自身の URL）・WebSite。重さ（解析を除く）PC top 7.20MB / list 2.54MB / article 5.64MB / long 9.90MB / essay 13.85MB（SP 6.47 / 2.54 / 5.25 / 15.63 / 12.68MB）。全部込みの記事 PC は転送 4,939KB・193件・24ホスト。long の SP は、JS で入れるおすすめのカード 120×68 に元の大きさの JPEG（URL の /-/）6,064KB など8枚で JPEG 12,951KB。本文の写真は 619m／1238m の srcset・width／height・lazy で正しい。

### The Pudding（https://pudding.cool/ ・2026-11-30 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、書き手のページ（/author/jan-diehm/・カテゴリ一覧は無い）、ふつうの記事（/2026/11/wnba-politics/・PC 55,611px）、受賞した図の多い記事（/2026/02/womens-sizing/・61,968px）、文字の多い記事（/2026/11/pi/・約8,700語）。データと絵で読ませる報道。選んだ理由：記事ごとに手で作る絵と動き、色の額縁のカード、左上のセレクトの目次。/about の受賞の表に SND Best in Show（2024・2025）、World's Best Designed Finalist（2019・2023）、Data Journalism Awards の Website of the Year（2019）。
- **作り**：記事ごとに別の SvelteKit のアプリ。共通なのはトップのカード・フッター・書体4つ（Gooper SemiCondensed・Atlas Grotesk・Atlas Typewriter・Tiempos Text、自前の woff2／woff・swap）と CSS の変数だけ。
- **本文**：記事ごとに違う。article は Tiempos Text 18px／29.7px（1.65）・700px（約67字）・段落の下 18px・#171717 on #fcfaf7（17.21:1）、SP 16px／26.4px。long は Atlas Grotesk 18px／29.7px・720px（カードの中は 460px）。timeline は端末の Times New Roman 32px／48px・800px（約50字）、SP 20px／30px。
- **記事の頭**：article は一文（That That New Pixel 斜体 64px／80px・100svh、SP 33.24px）を1字ずつ打つ画面から始まり、題（h1 45.44px、SP 27.15px）は 6,480px 下。題を2つに割り、間に縦長の切り抜きの写真。書き手「By …, with …」16px＋丸の↓。日付は3本とも画面・time・meta・JSON-LD に無く、URL の /2026/11/ だけ。
- **目次**：article は左上に固定のセレクト1つ（10rem×2.5rem、SP 5.5rem・z-index 1002）。&lt;nav aria-label="Sections"&gt;&lt;select aria-label="Jump to a section"&gt;、h2 と「•」付きの h3 で 20項目。いまの節は「見出しの上端が画面の高さの 35% より上にあるもののうち一番下」で、箱の字がその名前になる。選ぶと #id と scrollIntoView（instant）、見出しに scroll-margin-top 5rem。見出しが増えると MutationObserver で作り直す。long は目次無し、timeline は左上の素の CONTENTS ボタン。
- **部品**：図の頭は札（Atlas Grotesk 700・10px／14px・大文字・内 6px・#b91c1c に #fcfaf7 で 6.21:1）＋問いの形の h3（斜体 32px／39.04px、SP 24〜28px）。章の h2 は 80px／112px（SP 48px）の上に ::before で 100×10px の #b91c1c。スクロールの場面は sticky の面（1440×900）の上を白いカード（460px・1px #e6dcc3・角 4px・内 14px 18px・18px／27px）が通る。表は thead を sticky。動画 21本は muted・loop・poster、1本目だけ preload auto＋autoplay、音は右上の 40px の丸のボタンで。
- **切り抜き文字（long）**：p role="img" aria-label の中に字ごとの PNG（300×450・1枚 126〜262KB・43種）。字ごとに rotate(-2〜2deg)、opacity 0 → 1 を 0.1s、200ms ずつ遅らせ、.animate-in で running。reduced-motion で animation none。上の行は大文字と小文字を混ぜた等幅。h1 は 0。
- **記事の終わり**：「Further Reading」「Data &amp; Methods」の開閉2つ（button aria-expanded・aria-controls、山形 rotate(45deg) → rotate(-135deg)・.2s）→ フッター（Patreon・ニュースレター・リンク）。次の記事・関連・共有・書き手の紹介は無い。
- **トップ**：告知の帯 54px → 名前の帯（「A digital publication that…」＋8つの言い方から1つ）→ 探す欄と6つの絞り込み（sticky 80px・Atlas Typewriter 12.8px 大文字・押すと opacity .33 → 1 の .1s・aria-pressed 無し。960px 以下は select）→ カード 3列（394px・すき間 32px）。229本のデータは HTML に入っていて、最初は 27本（const r=27）、「LOAD MORE STORIES」で全部。7・15・26番目に購読・おすすめ・グッズを splice。探すは search.csv（45KB）を入力後に読み、42語の止め言葉を除いた全語一致。0件の文は出ない。
- **カード**：「#229」Atlas Typewriter 14px・1px の輪・幅 4em・角 2em ＋「NOV 2026」→ 記事ごとの hsl() の正方形の額縁（aspect-ratio 1）の中に、画面の切り抜き（6:7・幅 calc(100% − clamp(16px,12vw,36px)×2)・bottom 0）→ 題 Gooper SemiCondensed clamp(24px,2.75vw,32px)／1・字間 -.8px（小文字の短い名前）→ 一言 16px／22.4px #6d6d6d（5.17:1）。ホバーは番号の行 -4px と画像 scale(1.05) だけ。
- **書き手のページ**：h1 名前 57.6px、紹介に記事の数（「36 stories」）、カード 36枚を全部。記事の書き手名からリンク。
- **広告と同意**：広告 0・同意バナー 0。外のホストは GoatCounter（5KB＋1KB）だけ。ニュースレターのロボットよけは「What is 1+1?」の入力。CLS（最初の画面）0〜0.0125、list 0.0439。
- **色**：灰13段＋白黒＋名前の6色（#a239ca・#3ae660・#4717f6・#ff533d・#e5e338）。トップは --color-fg #262626（22回）・--color-bg #fff（21）・--color-secondary-gray #6d6d6d（12）。ダークは prefers-color-scheme で地 #191919・字 #efefef（15.29:1）だが記事3本は dark の CSS 0。フォーカスは 2px #3ae660（白地 1.66:1）。article は変数だけで 60色超（--wnba-tan-dark #7c7060 52回・--color-rule #e6dcc3 33回）。
- **動き**：:root{--1s:1ms} を既定にし、@media (prefers-reduced-motion:no-preference){:root{--1s:1s}}。時間は全部 calc(var(--1s)*.25) で、動きを減らす設定の人には全部 0.25ms になる。ステッカーとアイコンは普段 rotate(±2deg)、ホバーで rotate(-4deg) scale(1.05)。article は keyframes 28・cubic-bezier(.22,.8,.3,1) 19回・@media reduce 22か所。重い図の JS は IntersectionObserver（rootMargin 200%）で import()。
- **データと重さ**：JSON-LD は5ページとも 0。article の canonical が「…/wnba-politics//」、og:site_name が記事の題。転送 top 4,054KB（下まで 4,423KB）／list 2,589KB／article 最初 21,455KB・下まで 37,795KB（230件）／long 13,973KB（png 13,454KB）／timeline 3,717KB。article の 13,797KB は図のデータを埋め込んだ chunks/DN3DsPJs.js が圧縮されずに届いたもの（content-length 14,127,640・CloudFront の Hit。同じ記事の nodes/2 は 4,411KB → 1,143KB に圧縮）。最初の動画 8,307KB。画像の width/height 無しは top 60枚中 60・long 866枚中 866。

### Bellingcat（https://www.bellingcat.com/ ・2026-12-04 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、調査の一覧（/category/news/）、ふつうの記事（AI の Super PAC の広告・3,287語・図17）、地図の多い長い記事（米軍基地と地図サービス・h2 5節）。オランダの公開情報の調査報道。自前の WordPress のテーマ。選んだ理由：書き手の列・本文から浮かせる箱・調べ方の開閉の作り込み。Online Journalism Award General Excellence（Small Newsroom、2026）。
- **本文**：列 725px（左の書き手の列 348px と合わせ 1,160px を中央）・Atlas Grotesk Regular 16.96px／27.98px（1.65）・段落の下 16px・#1a1918 on #fefefe（17.41:1）。1行 71〜89字、SP は 330px で 34〜38字・字は縮めない。h2 は 24px／30.48px・400・上 24px 下 7.2px（SP 20px）。斜体は font-style でなく別の family「Atlas Grotesk Italic」。
- **記事の頭**：題 h1 40px／48px・400（SP 24px／28.8px）→ 日付 10.88px Bold・タグ 10.88px Bold → 斜体の登録の誘いの段落 → 本文。アイキャッチは記事に出さず og:image（2560×1707）だけ。更新日は画面に無く JSON-LD に。書き手は左の列（写真 104px の丸・名前 Bold 16px・紹介 Bold 14px）で、SP では本文の後ろ（y 19,588）に落ち、記事の頭から名前が消える。
- **目次**：無い（long 12,798px・h2 5節に id も無い）。
- **部品**：資料の写し（広告の画面の GIF）は 426×240 を中央・斜体中央の「Source:」14px／21.98px。地図・衛星写真は列いっぱい 725px・左寄せ正体 14px、「Left: … Right: …」で左右を言葉で指す。データの図は Flourish（725×343）と自前の Plotly（725×699）。X 550px・Instagram 540px の埋め込み。
- **本文から浮かせる箱**：関連・寄付・ニュースレターの3種を float:left・margin:51px 55px 66px -348px・max-width 428px・内 43px 38px・#fff1ce（字 15.65:1）。左の空いた列に出て本文の列へ 80px 食い込む。SP は float を外し左右 -30px で端まで。
- **記事の終わり**：本文の最後に details「About the Data」（#f8f8f8・1px #ccc・内 5px、閉 58px → 開 1,325px）→ hr 3px rgba(0,0,0,.2)・上下 32px → 資金と協力者の斜体の注 → Share（丸 36px×4）→ Related 3列（357×200・題 20px／24px 400）→ フッター。次の記事は無い。
- **一覧・トップ**：list は左 233px に FacetWP の分類7・タグ8（□ #f88905）、右に写真 270×162・タグ 10.88px Bold・題 24px／30.48px 400、Load more（165×48・#ffca8e 9.65:1）。SP は「Open filter」で左から引き出す。top は特集4本（909×400 ほか）に題 32・24・18px を白で重ね、linear-gradient(0deg,transparent 0,rgba(0,0,0,.4) 60%,rgba(0,0,0,.6) 80%)。区画は15で見出しが全部 h1。
- **ヘッダー**：sticky 65px・#1a1918、ナビ Bold 16px 字間 1px、Donate 98×45・#fbb400 に #1a1918（9.72:1）・角 27px・hover #ffd15b。SP のメニューは li の中の SVG（button でない・aria-expanded 無し・Esc で閉じない）、.25s。
- **広告と同意**：他社の広告・同意バナーは無い。Advanced Ads で自社の告知だけ（top 1380×190、記事の左の列 348×607）。解析 Plausible 2KB。CLS article 0.002・long 0.0573・top 0.0589。
- **動き**：all .3s ease が16か所、タグの下線を translate3d(-100%) → 0 の .3s。テーマに reduced-motion 0。記事の GIF 16枚が止まらない。
- **データと重さ**：Article（wordCount・keywords・articleSection・author の @id）・BreadcrumbList・Person。twitter:label に読む時間 18 minutes。ダークモード無し。転送 top 11.39MB／list 1.72MB／article 51.69MB（SP 46.05MB・GIF 16枚で 45,573KB＝86%、1枚 3〜5.7MB、表示 426×240）／long 9.16MB（Instagram・X で 15ホスト）。フッターの GIJN のロゴ SVG 824KB を全ページで読む（SP は display:none でも取得）。

### Kontinentalist（https://kontinentalist.com/ ・2026-12-08 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、話題の一覧（/topics/culture）、ふつうの記事（What's in an Asian name?・1,382語・13,718px）、長い記事（Thirsty, Tired, Wired・22,891px・地図と Flourish）、特製の記事（Bollywood falls out of love・全体が iframe 1枚）。シンガポールのアジアのデータ報道（Nuxt 2＋Vuetify）。選んだ理由：記事ごとに描いた絵の表紙、本文 760／図 1156／全幅 1440 の3段、名前の探索や「1 of 3 case studies」の作り込み。Sigma Awards 2025 の最終候補と検索で出たが、元のページは開けず確かめられなかった。
- **本文**：760px（x340）・LL Akkurat Pro 20px／32px（SP 16px／28px・358px）。段落の間 24px、図の前 48px。#2a2929 on #fbf9f7（#f9f5f2 の 60% を白に重ねた地）13.81:1。強調は strong 700。
- **節の見出し**：Gordita 700 34px／48px #13402f（11.10:1）を 1156px の箱の左端 x142 に置き、本文より 198px 左へ出す。上 96px 下 64px（SP 30px／44px・上 48px）。小見出し 20px／32px #245a4a。どちらも div で id 無し。
- **記事の頭**：絵（記事ごとに依頼）の全面 1440×749 に #2a2929 の 50% の幕 → 中央に 題 60px／68px（SP 48px／56px）→ 副題 34px／48px 400 → by（address 700 16px）→ 日付（time・datetime 無し）→ 罫＋共有4つ → デック 24px／32px 500 → Read story ↓（1px 白の枠）。更新日・読む時間は無い。
- **目次**：無い。頭が送ると「Reading＋題」に入れ替わるだけ（scrollY 100・translate3d(0,-76px,0)・.35s ease、上へ戻すとナビ）。PC は左右の端に縦書きの Previous／Next（fixed・18px／28px 700）。
- **部品**：自前の探索・図は S3 の iframe を全幅 1440px（高さ 602〜877）、Flourish は 1156×800 か 760×648、本文幅の地図画像 760×478。figcaption 0件・blockquote 0件。事例の箱は #ebe3d6・角 16px・「1 of 3 case studies」と 40×40 の前後ボタン。
- **記事の終わり**：資料5本 → Disclaimer → Methodology and references（#eeece2・開閉・#ff5b28 で 2.62:1）→ #タグ8つ（1px #ff5b28 の枠・12px）→ 書いた人（名前／肩書・紹介）→ Credits（Research／Interactive design／Illustration／Code／Editing）→ RECOMMENDED（#374529・9本・左に縦の流れる札 2.5s）→ LATEST（4本）。おすすめに、いまの記事と重なり2本が入る。
- **一覧・カード**：正方形の絵 265×265（中央の大 562）＋ skew(-20deg) の話題の札（#e0c6ec・12px 700・9.30:1）＋題 24px／32px 700 に #ff845e の 2px 下線、副題 400 #8c8a88（3.13:1）を同じ行に続ける。ホバーで絵に #13402f 80% の幕と「Read」の線を描く（stroke-dash 3s linear＋塗り .6s）。話題の頁は #13402f の頭にタブ7つ・h1 96px／88px、4列×3段の12本と「You've viewed 12 out of 44 stories」＋ Load more（PC 反応 65ms・+920KB、骨組み無し）。同じ記事の札が場所で違う（トップで Culture、おすすめで People）。
- **トップ**：Lottie のロゴ → Latest Stories（265・562・265 の3列）→ ランダムの箱（#e9daf0・Randomize! を押すと1本入れ替わり Randomized! に、75ms・+438KB）→ Editor's Choice（#374529・縦の送り 1px で横に 1px、最大 -438px・白抜きの線の題10段・回る円の文字 8s）→ Kawan と Studio → Get in touch。
- **広告と同意**：広告 0。同意の帯は「見続けたら同意」と OK だけ（PC 72px・SP 176px＝21%）。googletagmanager 987KB・Hotjar・Twitter の広告タグを帯の前から読む。
- **色**：アジアの物の名の8族（kontiorange・nyonyapurple・bluepea・ecru・jade・orchidpink・pandangreen・sand）に lighten／darken／neon。頭の字 #ff5b28 は #f6ecdf で 2.65:1。フッターはページで色を替える（トップ #13402f・記事 #ba531c）。
- **動き**：リンクの下線は 2枚の linear-gradient の background-size を入れ替え .5s ease-in-out。カーソルを 8px の円（2px #ff845e）に替え .15s で追う。prefers-reduced-motion 0回。
- **データと重さ**：JSON-LD 0件・og:type website・lang 無し・alt 無し top 14／17。どのページも CSS 643KB を HTML に埋め込み、JS a0c7b80.js 5,117KB（gzip 1,319KB・mapbox／lottie／vuetify 入り）。展開後 PC top 13.83MB／list 11.78MB／article 13.21MB／long 25.19MB／project 29.30MB（SP 14.38／11.80／12.48／24.60／39.26MB）。

### The Spinoff（https://thespinoff.co.nz/ ・2026-12-12 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類の一覧（/society）、ふつうの記事（/society/11-12-2026/a-short-history-of-the-new-zealand-santa-parade・PC 21,844px 次の記事込み）、長い記事（/society/25-11-2026/the-teacher-the-teenagers-and-the-trial・28,501px）。選んだ理由：分類の色のトークン7つを四角と帯だけに使う配色、AD BREAK の枠、記事の間の Keep going の帯。Voyager Media Awards 2019 の Website of the Year。React（TanStack）＋Tailwind の自前の組み。
- **本文**：PC 827px（x=148）・Söhne 400 20px / 32px・段落 margin-bottom 24px・字下げ無し。SP 366px（左右 12px）・17px / 26px。リンクは 500＋下線・色 oklch(.21 .034 264.665)。小見出し h2 Söhne 600 24/32（SP 18/26）。長い記事のリード Domaine Display 500 28/36・下 40px。写真の説明 14/20 #717171（4.88:1）・上 12px。
- **大きさのトークン**：--textsize-xs〜7xl と article を SP/PC の2組（article 17/26 → 20/32、5xl 28/36 → 48/56、6xl 32/40 → 60/68）。字間は全部 normal。
- **記事の頭**：ふつうの記事は 題 48/56 左 → 28px 角の顔写真＋名前｜日付（縦 1px #d0d0d0）＋右端に分類の四角と 600 13px の大文字 → 写真 1143px → Share・Comment・Save・Prefer us on Google（14px 600）→ リード。長い記事は分類 → 題 60/68 中央 → 著者 → 写真 1440px（全幅）。日付は「11 Dec 2026」の文字だけで time 要素も更新日の表示も無い（JSON-LD に dateModified はある）。
- **目次**：無い。長い記事の本文 13,814px で h2 は最後の Helplines 1つ、見出しに id 無し。節の切り替えは記事ごとに描いた横長の絵（figure・PC 827×101・元 720px、SP 366×45、高さ指定なし）。
- **記事の終わり**：Read more（#f6f4ef・角 10px・3本）→ Tags → Back to top 104×24 / Share 85×36 → 著者紹介（写真 225px 角・名前 20/28 700・ボタン 192×48 #1dbf66 に黒い字 7.76:1）→ View all comments（828×40）→ Keep going の帯（#1dbf66・min-height 136px・Domaine 48px、黒い丸 136px が animation-timeline:view() で translateX(136px) rotate(360deg) → translateX(-100vw) rotate(-360deg)、range cover〜cover 70%、motion-reduce:hidden）→ 次の記事を丸ごと足す（DOM の article は最大2本）。下まで行くと URL は次の記事に替わるが document.title は前のまま残った。
- **一覧**：分類の帯 1440×96・section の色・H1 Domaine 48/56 → 広告 728×90 → 主役（612px・左 #f6f4ef の文の面＋右の写真）→ 3列（間 32px・写真 3:2・題 18/26 600・著者｜日付 12px）を2行ずつ、間に会員の誘い 360px とニュースレター 400px → More（写真を右に置いた行）→ Load more 101×48 #1dbf66。H1「Society」が2つある。トップは h1 が無く、区画（Popular 等）も題も h3。
- **ヘッダー**：PC 174px → 読み進めると 114px（padding .3s cubic-bezier(0,0,.2,1)）。ロゴ 408×60 → 327×48、分類のナビ Domaine 24px → 18px、四角 16px（角 4px）→ 12px（角 2px）。SP は 109px の sticky で DONATE を隠す。
- **広告と同意**：枠は淡い緑の切り絵の柄（ad_bg.svg を -35°）＋左右に縦書きの「AD BREAK」11px #1dbf66（白で 2.41:1）。data-is-empty=true で hidden、届くと grid 16px auto 16px で開く。本文の中は 827×250 に 300×250。記事 PC で Google の vignette（全面の広告）がヘッダーの操作を奪った。同意バナーは日本から出ない。CLS（下まで）PC top 0.1477・article 0.1360・long 0.2145、SP article 0.7556・long 1.4444（段落ごとの 0.24 が4回とフッター 0.38）。
- **色**：白・#121212・#f6f4ef（warm-white）の3つに、分類7色（politics #65b3d7・culture #6ecabf・society #bda0b6・kai #ffbd3a・ātea #f76668・business #eb8621・sport #7abb8f、黒字と 6.29〜8.01:1）を四角・札・帯・申し込みの面だけに。主のボタン #1dbf66（黒い字）、DONATE #f8a155、動画の帯 #fae76c、podcast の帯 #b1d4db。HTML 4ページのクラス：bg-black 671・bg-black-100 228・bg-warm-white-500 182・bg-section-society 115。ダークモード無し。
- **動き**：keyframes 18・prefers-reduced-motion 11か所・(hover:hover) 19。DONATE のハートは heartbeat（scale 1→1.4 を2回）、リンクの矢印は @property の変数を 1→.6→1.15→1（.3s ease-out .1s）、フッターも view timeline で translateY と opacity。既定の transition は .15s cubic-bezier(.4,0,.2,1)、ばねは cubic-bezier(.34,1.56,.64,1)。
- **データと重さ**：JSON-LD は NewsMediaOrganization・WebSite（SearchAction）・NewsArticle（datePublished・dateModified・articleSection・author）・BreadcrumbList。og:image はトップと一覧が icon-512.png。measure.js PC top 7.23MB / list 6.33MB / article 10.17MB / long 3.85MB（SP 6.57 / 5.13 / 9.56 / 3.82MB）。記事 PC の転送は下まで 4,713KB・230件・35ホスト、自社2ホストで 1,728KB（37%）、youtube-nocookie 1,178KB。上位は YouTube の player（1,949KB＋938KB＋549KB＋468KB）、自前の index.js 784KB、kargo の広告 503KB。書体は woff2 3本で 87KB。画像は webp・srcset・lazy（23/25）だが、元 720px を 827px に引き伸ばす。

### The Trace（https://www.thetrace.org/ ・2026-12-16 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類の一覧（/category/domestic-violence/）、ふつうの記事（/2026/12/supreme-court-assault-weapons-ban-arguments/）、データ記事（/2026/12/ar15s-rifles-mass-shootings-data/）、長い特集（/2026/12/domestic-violence-gun-ownership-katie-delmar-death/）。選んだ理由：暗い帯の頭から写真だけ白へはみ出す組み、見出しの代わりのドロップキャップ、記事ごとに位置を決めるニュースレターの枠、Up Next のカード。About に「Upstatement が 2015・2020 年に設計」と書かれている。受賞のページは 403 で確かめられなかった。WordPress＋Yoast。
- **本文**：PC 680px（x=380、左 340px はロゴの列）・Tiempos 400 19.6px / 31.36px（1.6）・段落の間 18px・字下げ無し。大きさは calc(16px + .25vw)（1600px 以上 20px）で SP 17px / 27.2px。リンクは字の色のまま下線だけ #678def・offset 2px、ホバーで字も青。本文の小見出しは h3（Aktiv Grotesk 800 23.73 / 27.29・字間 −.356px・上 40px、SP 22px・上 24px）で h2 を飛ばす。見出しの段は h1 calc(21.33px + 1.667vw)・h2 calc(20px + 1.25vw)・h3 calc(18.67px + .833vw) を 400〜1599px の間だけ。
- **記事の頭**：地 #1b1d23 の帯に 分類（Aktiv 800 19.47px・左に 20px の #678def の丸）→ 題（Aktiv 800 44 / 48.4・字間 −.66px、特集 54 / 59.4、SP 28 / 30.8）→ リード（Tiempos 19.47 / 29.2・幅 600px）→「By 名前」（Tiempos 700 16px・名前に下線）・灰の点・日付（白 60%・6.29:1）→ 写真 800×533（特集 1020×574）の上半分を帯に、下半分を白に重ねる → 説明は Spezia Mono 500 12 / 16.8・#1b1d23 61%（4.60:1）。日付は「Dec 2, 2026」だけで time 要素も時刻も更新日も無い（dateModified 12-07 は JSON-LD だけ）。共有は本文の右 x=1360 に 40px の丸4つ（SP は隠す）。
- **目次**：無い。ヘッダーも固定しない（position:absolute）。長い特集（本文 約 11,000px）は見出し 0 で、節の最初の段落を has-drop-cap にする：::first-letter が float・3.2em・line-height .73em・800・#678def・margin .11em .05em 0 0、::first-line が 700。特集で5回（y=3094〜9992）。本文の最初の段落は必ずドロップキャップ。
- **部品**：引用符で始まる段落は JS（1.0KB）が hang-punc-medium を付け text-indent −.35em（‘ −.175em・« −.45em、見出しは header- の別の組）。図は記事ごとに別の Netlify のサイトから div[data-trace-graphic] に差し込む：地図は alignwide 1101px（上に 2px の罫・凡例4つに件数のバッジ 11・1・1・38・「View as table」・出典と画像の保存、Svelte 218KB、Apple News 向けに data-apple-news-image の PNG 219KB）。点の図は 1.4KB の読み込み役が rootMargin 800px で本体 81KB を読み、sticky top:100px の図の上を白 95%・角 10px・影 5px 5px 10px のカードが 450px 間隔で流れる。失敗したら「Retry loading the graphic」のボタン。関連記事は本文の右 340px に3本（札は等幅 12px、題は Tiempos 19.6px）。ニュースレターの枠（#1b1d23・680×339・題 Aktiv 800 38px・入力 600×52）は 1200px 以上で右の列、未満（か article--inline-sidebar）で本文の N 段落目の後へ JS が移す。N は記事ごとの data-mobile-position（article 8・feature 5・無ければ 3）。
- **記事の終わり**：Republish の青い丸ボタン（中央）→ 著者（名前 19.47px＋青いメールのアイコン、略歴は Spezia Mono 12 / 19.2 で 100 語ほど）→ 寄付の面（#f5f4f1・680px・余白 40px・題 Reckless Neue 32 / 36.8・「Make a monthly gift」209×44 #678def 角 100px と文字のリンク「Make a one-time gift →」）→ article は連載の束（左に連載名 45.33px・右に大 36px＋小3本・上下 90px）、long と feature は Up Next（#1b1d23 の帯 1440×630・余白 40px に白いカード 1360px：「● Up Next ───」・題 38 / 43.7・説明 15.73 / 23.6・等幅の著者・右に写真 533×470）→ フッター（列の頭「● Sites ───」等幅 12px）。次の記事を丸ごと足す仕組みは無い。
- **一覧**：暗い頭 265px（H1 Aktiv 800 73.07 / 80.37・字間 −1.1px、SP 28px）→ 1列 15本（幅 1020px・上に 1px の罫＋40px・間 40px：分類の点＋15.73px 700・題 30.67 / 35.27 幅 750px・説明 15.73 / 23.6 幅 600px・著者 61%・右に 243×162 の写真、SP は写真が上 360×240）→ ページ送り（Previous・1 を #678def の丸 35px・2・3・…・6・Next、/page/N/ の href と link rel=next）。トップは束の名前 45.33px の左に黄 #f9d133 の半円、大カード 題 36 / 41.4＋写真 322×215・小カード 19.47 / 22.39・説明 80%・著者は等幅 12px。題の下線はふだん #1b1d23 30%。
- **広告と同意**：広告 0。全ページの一番上に寄付の帯（PC 98px・SP 140px＝画面の 17%、#f6d1a2・題 Reckless 26.93px、× で cookie banner_hidden を 30 日）。トップは OptinMonster の寄付の窓（556×407・全面の幕、a.omappapi.com 241KB＋Open Sans 100KB）、SP では中身が描かれず白い帯と × だけが出た。同意バナーは日本から出ない。
- **色**：変数 210。--c-bg #f5f4f1・--c-base #1b1d23・--c-spot #678def・--c-spot-secondary #f9d133・--c-body #fff と、--c-base-tint-5/10/20/30/40/50/60/80 を #1b1d23 の透明度で、暗い面は --c-reverse-* の組に替える。app.css の出現：#fff 49・#1b1d23 44・#f6d1a2 16・#678def 12・#f9d133 10・#1b1d231a 10。コントラスト：本文 16.85:1、青いボタンの字 #1b1d23 on #678def 5.32:1、トップの分類の札 #678def の文字 on 白 3.17:1（inspect で WARN）。ダークモード無し（記事ごとの theme--dark はある）。
- **文字**：Aktiv Grotesk（Adobe Fonts・400/400i/700/800）・Tiempos Text（自前 woff2 4本 約 50KB ずつ）・Reckless Neue（Light を 400、SemiBold を 700 に割り当て、トップの特集の題 600 72 / 72・字間 −1.08px と寄付の題だけ）・Spezia Mono 500（説明・略歴・札）。inspect の描かれた字：Aktiv 89%・Spezia 8%・Reckless 3%。font-display:swap 13 か所。
- **動き**：transition .2s cubic-bezier(.645,.045,.355,1) が 115 か所。メニューは fixed・幅 550px・translate(100%) → 0 と visibility .2s、後ろに #678def の幕 opacity .5、Esc で閉じ Tab を中で回す。右の列のニュースレターは本文の下端が画面に入ると sidebar-in .5s（translateY 20px、2つ目は .05s 遅れ、scroll のたびに getBoundingClientRect）。keyframes 9。特集の写真に 10 段の階段状のグラデ。prefers-reduced-motion 0・(hover:hover) 0。
- **データと重さ**：JSON-LD は Yoast のグラフ：Article（author Person ×2 の @id・datePublished・dateModified・wordCount 1453・articleSection・keywords）・WebPage・BreadcrumbList・WebSite・Organization。NewsArticle ではない。一覧は CollectionPage なのに og:type article、トップは h1 無し。measure.js PC top 3.66MB / list 1.20 / article 1.80 / long 3.47 / feature 1.42（SP 1.16 / 1.19 / 1.61 / 3.32 / 1.19）。long の 2,204KB は元 8667×5768 の写真を 800px に（srcset 無し・sizes だけ）、トップ PC にも同じ写真。解析込みの転送：article 1,503KB・75件・21ホスト（自社 404・GTM 329・地図 294・OptinMonster 241・Open Sans 100・Typekit 74）、トップ 4,606KB。自前の app.js は 6.5KB で、部品の JS（ぶら下げ 1.0KB・右の列 3.3KB・寄付の帯 0.5KB・リンクのコピー 1.2KB）は要素があるときだけ webpack の分割で読む。CLS（下まで）PC article 0.0009・long 0.2835、SP long 1.4327（点の図の読み込み役が min-height:100vh を置き、本体が届くと外す）・feature 0.0799。

### Mother Jones（https://www.motherjones.com/ ・2026-12-20 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類の一覧（/environment/）、ふつうの記事（/politics/2026/12/national-parks-guns-restrictions-rules-loosened-trump-administration/・12段落）、写真の記事（/politics/2026/12/ice-missouri-dhs-deportations-st-louis-photo-photoessay-constantine-bertha/・写真25枚・音声6本）、図の多い調査記事（/politics/2026/12/trump-sent-military-lawyers-to-immigration-courts-theyve-ordered-more-than-10000-deportations/）。選んだ理由：12px の黒い棒の繰り返し・分類と日付の黒い旗・書き手の橙の字間・1×1 の PNG の下線・data URI の2段のフォント。事例集・受賞歴は確かめられなかった。WordPress（VIP）＋Freestar の広告。robots.txt は Claude-User に Allow: /。
- **本文**：Calluna 400 19px／28.5px（1.5）・幅 650px（x=287）・段落の下 16px。SP も 19px のまま 358px。写真の記事と調査記事は 634px。リンクは字を #000 のまま、orange-border.png（1×1・82バイト）を background-position 0 90%・repeat-x で敷き、text-shadow で白い縁を8方向 1px（字の下がりをよける）。ホバーで線を消し字を #ff6900。h2 は本文に無く、調査記事の小見出しは h3.subheader（Mallory 700 22.5px／28.125px）が2つ、写真の記事（42,211px）は見出し 0・hr 7本。
- **記事の頭**：旗 .mj-top-flag（枠 2px #000・252×32：分類は黒地に白・日付は白地に黒、Mallory 700 12px／15.6px・字間 2.4px・大文字）→ 題 Mallory 700 31.5px／39.375px（SP 28／31.5）→ デック Calluna 斜体 19px／23.75px（h2）→ 書き手 Mallory 700 12px 字間 2.4px #ff6900（h3）＋「Bio」→ 写真 650×366・左の列に共有の丸 48px ×5。長い記事は body.title-portrait で旗・題・デック・書き手・日付（#6c757d）を中央にし、写真を 1268px。日付は「DECEMBER 18, 2026」だけ（time 0・時刻なし・更新日なし）。
- **目次**：無い（5ページとも）。固定の帯 #navbar 60px は pageYOffset が main#main の上端を過ぎたら .lower（top −60 → −5px・.5s cubic-bezier(.5,-.5,.5,1.5)・jQuery の scroll）。記事では帯に共有の丸5つ。
- **部品**：抜き出しは上 12px の黒・Mallory 700 斜体 22.5px／28.125px・字間 −1px・幅 273px で本文の左へ回り込む（SP は全幅）。写真の記事は alignwide 1268×844・説明 Mallory 13px／16.25px＋撮影者は灰の太字、wp-block-audio 6本（取材した人の声 mp3＋1文の説明）。調査記事に Flourish の流れ図（PC で右の数字「17,140 deci」が切れる）と 860px の blockquote。本文の途中に Connatix の動画広告を #f2f3ef の帯で。
- **記事の終わり**：More about のタグ（12px #6c757d）→ ニュースレター → 金額3段の寄付 → RELATED 4本（区画の頭：上 12px の黒・Mallory 700 12px 字間 2.4px、題 18px／22.5px 400・書き手 #ff6900）→ 広告 300×250（#f2f3ef の帯）→ WE RECOMMEND 4本（Sponsored が1本混ざる）→ 広告 → MOST RECENT 4本 → 雑誌の誘い → Coral のコメント。次の1本を大きく見せる場所は無い。
- **一覧**：H1「ENVIRONMENT」28px 字間 5.6px（SP 20px・上に 12px の黒）→ 1本目を 1px #b6babe の枠で 699×474 → 19行（写真 205×115・題 Mallory 400 18px／22.5px・書き手の1行・下に 1px #b6babe。日付・デック無し）→ 「Next」の文字のリンクだけ（番号・rel=next 無し）。トップは h1 が4つ（Sponsored Post も h1）、カードの題 15.75px、区画の頭 20。
- **広告と同意**：寄付の黄色い帯（#fec00f・PC 1268×193・SP 390×442＝画面の 52%、Donate Now #db3700）を全ページのナビの下、下に固定の寄付の帯（題字＋「Please chip in to support this work.」19px＋Donate＋Not Today）、記事の終わりに金額の段。SP は開いた直後に全面の広告 #overlay-ad-bg（390×844・rgba(0,0,0,.7)・Close X）。本文の広告はテーマの JS が「90字を超える段落」を数え、頭の 632px を過ぎてから4段落ごとに incontent-ad-container を足す（992px 以上 970×250・未満 300×250）。SP の枠は article 2・long 4・feature 7（383px ずつ）で、feature の高さが PC 18,611px → SP 28,753px。同意は Sourcepoint（585KB）を読むが日本からは帯が出ない。CLS PC 0.033・SP 0.004。
- **色**：CSS の出現 #fff 227・#b6babe 88・#000 82・#ff6900 76・#6c757d 26・#f2f3ef 20・#db3700 11。書き手の #ff6900 は白で 2.89:1・#f2f3ef で 2.59:1、日付 #6c757d 4.69:1、白／#db3700 4.61:1、#db3700 のボタンの地と黄の帯 2.80:1。ダークモード無し。
- **文字**：Mallory（light・bold と斜体、woff2 27〜31KB）と Calluna（regular・black・italic・bold-italic、31〜35KB）を自前で、src は woff2 → woff の順。HTML の頭のスクリプトが fonts-stage-1（CSS に base64 で埋めた MallorySubset）→ FontFaceObserver で2書体が読めたら fonts-stage-2、sessionStorage の criticalFoftDataUriFontsLoaded で2ページ目から最初から stage-2（CSS の .fonts-stage-2 の規則 38）。inspect の描かれた字：Mallory 82%・Calluna 17%。
- **動き**：テーマの CSS に keyframes 0・transition 3（top .5s の跳ね・transform .2s ease・height 333ms linear）。ナビのホバーは下 3px #ff6900。帯・下の寄付の帯・右の列の広告はどれも scroll のたびに計算（IntersectionObserver 0）。prefers-reduced-motion 0。
- **データと重さ**：JSON-LD は5ページとも 0。meta は article:published／article:modified（published_time ではなく、modified 2026-12-17T21:11 が公開 12-18T07:30 より前）と Parse.ly。measure.js PC top 29.21MB / list 25.76 / article 35.75 / long 25.13 / feature 41.33（SP 22.36 / 20.67 / 35.11 / 32.40 / 36.75）。全部込みの article PC 34,641KB・1,587件・315ホスト（SP 38,935KB・269ホスト）。reCAPTCHA の api.js を HTML に4回書き recaptcha__ja.js 862KB を9回、編集用の wp-includes/js/dist を29本（block-editor 2,404KB・components 1,763KB）。feature の頭の絵は PNG 2,878KB。

### Inside Climate News（https://insideclimatenews.org/ ・2026-12-24 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分野の一覧（/category/science/）、ふつうの記事（/news/22122026/florida-utility-will-continue-burning-coal/・30段落）、長い調査記事（/news/23122026/a-mining-company-wanted-a-law-passed-…/・58段落・15,203px）、連載のページ（/project/unprotected/）。選んだ理由：記事の終わりの署名入りの手紙＋開いたままの寄付の形と、連載の写真を灰＋薄緑の multiply でそろえる見せ方。帯に「Pulitzer Prize-winning」（2013年 National Reporting）。デザインの事例集・賞への掲載は確かめられなかった。
- **本文**：Tiempos Text 400 20px／28px（1.4）・#000・箱 684px を x=378 に（左に 330px の空いた列＋すき間 24px）、1行 約68字（英字）。段落の下 12px・字下げ無し。SP 18px／23.994px・342px。リンク #058740・下線なし（地 #f7f7f7 で 4.31:1）。小見出しは article 0・long 0（58段落）、引用・表 0。
- **記事の頭**：分類 Garnett 16px 500 #06a950 → 題 Doyle 400 42px／47.88px（SP 28／36）→ リード h2.entry-subtitle Garnett 24px／31.92px・792px（SP 20／28）→ 顔 48px の丸＋「By 名前」と日付「December 22, 2026」16px／24px → 写真 1032px（srcset 1536w、sizes「(max-width: 4200px) 100vw」）・キャプション Garnett 16px／24px #666 にクレジットを続ける。更新日は画面に無い（meta だけ）。
- **目次**：無い（長い記事も）。article-meter の JS が本文の 25・50・75・100% を localStorage と dataLayer に書くが、読み手には見せない。
- **部品**：本文3段落目の後に Newsletters の6枚（1038px・label 338×232・1px #666・角 4px・下に #024420 の帯と checkbox。SP は横に送る）、半ばに寄付の箱 684×244（内 24px・ふちに影・題 24px 500・Donate Now 130×48 #df3e34）。本文の写真 684px・lazy・width/height あり。
- **記事の終わり**：About This Story（上 4px の緑・薄緑の面・創業者と編集長の署名の5段落の手紙）→ 開いたままの寄付の形（One-time／Monthly・$40・$60・$100・Other）→ 共有5つ＋Republish → 著者（顔・肩書・経歴・メール）→ 左 330px に sticky のニュースレター（615px）｜Related 3 → Most Popular 3 → 最新の主役 → 寄付の帯。次の1本の導線は無い。
- **読書メーター**：本文の 50% で、その年にこの端末で読んだ本数＋1 が 5 の倍数なら、寄付の箱を「You have read N articles this year on this device.」に替え、ボタンを毎月 $15 に向ける。
- **ポップアップ**：data-popup の JSON（audience new＝pageviews 0 か最初から30分・scrollPercent 15・dismissDays 1・seenDays 1・engageDays 365）。全画面の窓に「To continue reading, please enter your email address.」、実際は Esc・外側・「I'm already a subscriber」で閉じて読める。Tab を窓の中で回し、閉じたら元のフォーカスへ。opacity・transform .22s cubic-bezier(.2,.8,.2,1)、サイトで唯一の reduced-motion。
- **一覧**：h1 Garnett 28px／35.84px 500（上 1px #666）→ 一文 18px／27px → 先頭1本は題 Doyle 24px（437px）｜写真 553×368 → 3列×6行（330px・題 Doyle 18px／23.94px）→ 1 2 … 125 Next（18px 500・内 12px・角 4px・いまのページ #cdeedc）・rel="next"。
- **トップと連載**：Top Stories（684＋330×2）→ Latest 4列×2 → ICN Local（州の札）→ Newsletters 6枚 → Projects 4枚（地 #cdeedc に写真を grayscale(100)＋mix-blend-mode:multiply、題の帯 #ffc24d、ホバー・フォーカスで scale(1.05) .25s と grayscale(0)）→ 分野の棚5つ＋右に Most Popular 5本（薄緑の丸の番号）→ 寄付の帯。連載のページは黒の面に #ffc24d の連載名＋灰＋薄緑の写真。
- **広告と同意**：広告 0。同意は下に固定の黒い帯（PC 72px・SP 120px）「By continuing to use this site, you accept this policy.」と Accept だけ。
- **色**：CSS の出現 #000 58・#fff 47・#666 31・#06a950 21・#024420 12・#cdeedc 12・#df3e34 10・#046530 9。地 #f7f7f7。カテゴリ #06a950 は 2.88:1、白／#df3e34 は 4.31:1、#000／#ffc24d 13.08:1。ダークモード無し。
- **文字**：自前の woff2 5つ（Doyle 400・Garnett 400／500／Semibold・Tiempos 400／斜体／semibold、転送 293KB）。font-display の指定なし。トップの題は Doyle に weight 500 を指定（面は 400 だけなので合成の太字）。
- **動き**：小さな帯は scrollY>200 を scroll の listener で見て .active、CSS は top -200px→0 を transition:all .5s ease-in-out。連載のカード transform .25s、ボタン background .15s。keyframes 0・:hover 70・:focus-visible 2・reduced-motion はポップアップだけ。
- **データと重さ**：JSON-LD は Yoast の @graph（Article・WebPage・ImageObject・BreadcrumbList・WebSite）。Article の author が画面の署名と別の人（article：Caroline Jones／By Amy Green、long：Jamie Hopkins／By Jake Bolster, Alex Mitchell）。measure.js PC top 4.32MB / list 2.70 / article 4.14 / long 4.43 / project 4.74（SP 5.09 / 3.71 / 3.79 / 4.15 / 5.00）。転送 article PC 2.64MB のうち challenges.cloudflare.com 928KB（35%）：ニュースレターの form ごとの Turnstile の iframe（記事 3つ・各 830〜846KB 展開後＝2.5MB、展開後の 61%）。使っていない SoundCite（4ページとも class 0）と Four Corners 230KB も全ページで読む。

### Coda Story（https://www.codastory.com/ ・2026-12-28 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、Current（連載の流れ）の一覧（/authoritarian-tech/）、ふつうの記事（/polarization/two-years-on-georgians-…/・12,910px）、長い特集（/polarization/ping-pivot-and-pray/・12,718px）。権威主義の手口を追う非営利（寄付は税控除と記事に書く）。選んだ理由：記事ごとの描き起こしの絵と、Current の色の箱。事例集・受賞歴は確かめられなかった。
- **本文**：段落1つずつが max-width 800px・左右 auto・内 32px（文字 736px）。Vesterbro 300 22px／31.9px（1.45）・#2c2c2c（13.97:1）、1行 58〜70字（英語）。SP 16px／23.2px・内 16.29px・39〜44字。段落の間 clamp(1rem, .545rem + 1.94vw, 2rem)（PC 32px・SP 16.29px）。本文のリンクは同じ色に下線。
- **飾り文字**：本文の中に h2 を置かず、`.has-drop-cap:first-letter{font-size:7rem}` で場面を替える（long 37段落中 6・article 44段落中 5、2〜14段落ごと）。
- **記事の頭**：表紙の絵（long 1376×774・article は全幅、クレジットは右下 10px 600 大文字）の下端に、幅 800・内 48px・中央寄せの色の箱を margin -45px で重ねる。色は Current の class（`.colour-plum` → `--color-current:#634060`、白で 8.63:1）。中は 分類 13px 600 大文字・字間 1px → 題 Vesterbro 800 46px／50.6px・字間 -1.15px（SP 28px）→ 説明 NeueHaasUnica 22px（SP 16px）→「BY 名前 ・ 23 DECEMBER 2026 ・ ☆ FEATURE」13px → 共有3つ。更新日は screen-reader-text の time に隠す。
- **目次**：無い。ヘッダー 68px の下端に 4px #1d1d1d の進み具合の線。式は (scrollY − article.offsetTop) ÷ (article.clientHeight − innerHeight/2) で、記事の終わりが画面の真ん中で 100%。scroll を 100ms で間引く関数と止まって 200ms 後の関数で width を書き、transition width .25s。
- **部品**：ニュースレターの黒い箱（#1f1f1f・328px・本文の左に浮かせる、入力 232×44 に丸い黒ボタンを -20px 食い込ませる）と関連3本の黒い箱（360px・右に浮かせる・丸い絵 72px）。写真は 2〜3枚を全幅に並べ、キャプション 16px #828282 中央。blockquote・table・ol は 0。
- **記事の終わり**：支援（全幅 #f6f6f6・文 22px・「Support Coda」#2c2c2c on #f8ef63 11.65:1・角 384px）→ 著者（丸い顔 144px・紹介 22px が #aca9a0 で 2.35:1）→ タグのピル（13px・1px #d4d4d4）→ What to read next（#f6f6f6、252px のカード6本を横に・同じ Current・日付無し）→ フッター #2c2c2c（sticky）。
- **一覧**：扉＝四角の絵 208×208 ＋ 題 46px を Current の色（#3a3c96）＋説明 22px。カードは 800px の中に 絵 252×142｜題 24px／26.4px 700・抜粋 16px・種類と著者 13px #aca9a0、間 90px（SP は絵を上に）。3本ごとに全幅の色の帯（地 #3a3c96・上下 70px・絵 699×393｜題 36px 白）。1ページ 15本・全15ページ。ページ番号 32×32 #aca9a0 on #f6f6f6（2.17:1）で、いまのページも同じ見た目。
- **トップ**：h1 0。Current ごとの同じ形の棚8つ：左 289（四角の絵 289×289・CURRENT・名前 36px・説明 16px）｜中 687（絵 687×386・題 46px）｜右 289（2本・題 24px）。棚の間に告知・The Atlas（縦長の動画カード 271×481 の Swiper）・特別企画。
- **メニュー**：3本線で白い引き出しを max-height .45s で開き、Current 8枚（絵 72px・名前 36px）を opacity と translateY(25px) を .3s、遅れ .3〜.65s（.05s 刻み）で出す。絵はホバーで scale(1.1) .5s。Esc で閉じる。reduced-motion の分岐は無い。
- **広告と同意**：広告 0・同意バナー無し（日本から）。記事を開くと、ニュースレターの欄の Cloudflare Turnstile を challenges.cloudflare.com から 2,433〜2,504KB 読む（トップ・一覧は 0）。
- **色**：変数で 灰8段（#2c2c2c・#828282・#aca9a0・#d4d4d4・#f6f6f6 ほか）と Current 用12色（plum #634060・violet #3a3c96・ruby #a80b1e・indigo #162a42 …）。front.css の出現 #fff 41・#aca9a0 24・#2c2c2c 22・#828282 21・#d4d4d4 21。Donate 白／#d54118 4.57:1。ダークモード無し。
- **文字**：自社の woff（woff2 でない）：Vesterbro 300・300i・500・800、NeueHaasUnica 400・400i・600・700、Molot。大きさの変数が 1050px を境に base 16→22・x-large 24→36・xx-large 28→46 に替わる。
- **データと重さ**：記事は Yoast の Article（datePublished・dateModified ISO +00:00）・BreadcrumbList・Person、一覧は CollectionPage。og: 10。画像は全部 width/height あり。重さ（解析を除く）PC top 25.81MB（GIF 17,935KB）/ list 11.88MB / article 18.55MB（表紙 GIF 6,709KB・動画 5,995KB）/ long 7.15MB、SP 18.89 / 11.85 / 11.67 / 6.77MB。CLS：記事 0〜0.024、トップ PC 0.5622・SP 0.3601（Swiper の初期化でカルーセルの高さ 552→0）。

### The Texas Tribune（https://www.texastribune.org/ ・2027-01-01 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、トピックの一覧（/topics/environment/）、ふつうの記事（/2026/12/30/texas-chip-roy-congress-exit-legacy/・段落30・10,388px）、図表の多い記事（/2026/12/29/texas-data-visuals-charts-maps-top-stories-2026/・11,591px）。テキサス州の非営利・無党派の報道。WordPress＋Newspack。ONA の Online Journalism Awards で General Excellence（2010・2013・2016）。偽の UA（Mac の Chrome 130）で開くと WordPress VIP の確かめ画面（/__challenge/）が出て、ブラウザのままの UA では開けた（`MEASURE_NATIVE_UA=1`）。
- **本文**：.entry-content 664px（x=388）。PT Serif 400 20px／28px（1.4）#000、1行 72〜78字（英語）。段落の間 32px。SP 18px／25.2px・364px（左右 13px）。中見出し h2 PT Serif 700 22px／24.2px、上下 32px、罫も色も無し（SP 19.8px）。本文のリンクは #222 に下線。SP のほぼ全部の大きさが PC の 0.9 倍（20→18・16→14.4・14→12.6）。
- **記事の頭**：札（Open Sans 700 15px 大文字・青緑、隠れた「Posted in」）→ 題 PT Serif 700 40px／44px・幅 845px（SP 28.8px）→ リード Open Sans 16px／22.4px、左に 5px の #ffc200・左 22px → BY 著者（14px 大文字、名前だけ 700 #348094）と日時「DEC. 30, 2026, 5:00 A.M. CENTRAL」、右に REPUBLISH ↗（転載の窓）と SHARE → アイキャッチ 845×563（3:2、本文より 181px 広い）→ 説明 14px #797979（4.35:1）。PC の本文の頭は y=1,457px（頭の広告の枠 122px を含む）。
- **目次**：無い（long は h2 6つ）。固定は masthead だけ（PC 61px・SP 91px、トップだけ 104px で始まり送ると 61px）。本文の頭に Everlit の読み上げ 664×136 と「Audio recording is automated for accessibility. Humans wrote and edited the story.」。JSON-LD に AudioObject（accessMode auditory）を Article と結ぶ。
- **部品**：RELATED STORY（左に黄の縦線・サムネイル・題 19px／20.9px）。図は iframe：Datawrapper 664×575、自前の graphics.texastribune.org 664×675・664×600、地図だけ 1,052×600（本文より広い）。SP でも iframe の高さは同じ。blockquote・table 0、発言は段落の中。
- **記事の終わり**：TAGGED（#f3f3f3 の札）→ 著者紹介 664×214（本文の終わりから 203px）→ 会員の誘い（h3 15px 大文字＋h2 20px）→ 関連4本（題 21px）→ LATEST FROM OUR REPORTERS → 足元 #151412（リンク #a1d2df）。
- **広告と寄付**：頭 728×90。本文の中に scaip-1〜6 の5枠、はじめ 132px・埋まると 282px（970×250＋上下16px、#eee を画面の端まで、SP 300×250）。30段落に5つ。CLS 0.042（PC）。寄付の窓（lightbox）は data-delay="2500"・data-frequency="0,0,1,day"、4ページすべてで2.5秒後に全面を覆う。本文の頭に寄付の一言（#fbf9f4 の斜体）、途中に黄の枠の寄付の箱、トップに黄の帯の $5／$10／$15／$20。同意のバナーは日本からは出ず、Transcend を 1,140KB 読む。
- **一覧**：「TOPICS」20px 700 大文字・字間 1px・#767676 を左右の罫で挟む → 名前 → 説明1文。特集 779px（写真 3:2・題 24px）＋右 389px に写真なしの TRENDING 3本（21px）＋ RECENT NEWS の4列（題 18px／19.8px、クレジット→題→著者→日付、リード無し）。SP は写真 137×91 を左に置いた行・題 15px。続きは黄の LOAD MORE POSTS（番号無し）。
- **トップ**：h1 無し（隠れた h2「About」「Corrections and Clarifications」が先）。題字の頭 → ナビ2段（話題の帯 #fbf9f4）→ 写真9枚の格子の主役 779px＋右2本 → 広告 → 3列 → 寄付の黄の帯 → 記事＋右の列 EXPLORE OUR DATA（学校・給与・議員の道具3つ）→ ニュースレター → LOAD MORE。
- **色**：画面の computed を数えた（CSS は WordPress の管理部品の色が上位に混ざる）。#000 97・#fff 49・#222 47・#348094 39（白で 4.51:1、#fbf9f4 で 4.28:1）・#797979 21・#fcc200／#ffc200 14（白で 1.62:1、面と線だけ）・#6b6560 7・#e5e0d6 5（罫）・#151412（足元）。ダークモード無し。
- **文字**：PT Serif 400・700、Open Sans 300〜800 可変、Inter（Newspack の窓）。題字は PP Right Serif。
- **動き**：ナビ color .11s、黄のボタン filter .15s、足元 opacity .11s、本文の写真 show-content-image .4s と lightbox は `@media not (prefers-reduced-motion)` の中だけ。
- **データと重さ**：Yoast の @graph（Article で NewsArticle ではない、SpeakableSpecification、Person）。twitter:label2「Est. reading time」。重さ PC top 34.08MB / list 8.18MB / article 28.25MB / long 50.75MB、SP 23.84 / 6.64 / 24.48 / 44.32MB。article のホスト別：classy.org 7,465KB・js.stripe.com 4,183KB・gstatic（reCAPTCHA ×4）2,658KB・本体 1,836KB・GTM 1,796KB・doubleclick 1,452KB・gofundme 1,228KB。寄付の3つの仕組みで約 12.9MB。long は図のデータ（trails.json 2,599KB・roads.json 1,843KB）で 50MB 超。

## 真似る型
ProPublica・The Markup・Grist・The 19th・Canary Media（米国の非営利の報道）と Tansa（日本の非営利の探査報道）、東洋経済オンライン（日本の出版社の経済ニュース・広告あり）、nippon.com（日本の財団の8言語のニュース）、Bellingcat（オランダの公開情報の調査報道）、The Pudding（米国のデータと絵の報道）、Mother Jones（米国の非営利の雑誌・広告と寄付あり）、Inside Climate News（米国の非営利の気候報道・広告なし）から。
1. **本文は 600〜754px・18〜22px・行間 1.6〜1.7・段落の間を取り、SP で縮めすぎない**。字下げ無し。SP は The Markup が 18px、Grist が 22px のまま、ProPublica は 16px。段落の間は 18〜32px（Grist は上 18px＝行間の半分）。
2. **色は役割の少ない組で持つ**：本文・題の濃い色、リード・日時の灰1段、罫の灰1段、アクセント1色。ProPublica は灰6段＋青＋赤、The Markup は紺・灰・桃の3つ、Grist は文字と罫を #3c3830 の1色にして面（ライム・ラベンダー・桃）だけを替える。アクセントを文字の地に使うなら 4.5:1 まで濃くする（3サイトとも Donate が 3.3〜3.6:1）。
3. **記事の頭は 分類 → 題 → リード → 書き手 → 日時（タイムゾーンか時刻まで）**。Tansa は「2026年10月23日 17時26分」と日本語で時分まで。日時は「October 5, 2026, 5:00 am」（ProPublica）「8:00 a.m. UTC」（The Markup）のように時刻まで書く。Grist は日付・分類・共有を本文の左 300px の `dl` にまとめる。更新日は3サイトとも画面に無いので、足す。
4. **題の書体で個性を出し、本文と UI は読みやすい組に任せる**：ProPublica は可変フォントの幅の軸（wdth 70）、The Markup は Ivar Display と点の帯、Grist は PolySans の題を大きさの -2% の字間で詰める。本文はセリフ、ラベルと日付はサンセリフで3書体まで。
5. **広告を置かないなら、外のホストを1つ2つに抑える**：The Markup は記事 2.38MB・3ホスト。ProPublica は記事 12.66MB・148ホスト、Grist は全部込み 8.88MB・37ホスト（同意・上掛け・ポップアップ・広告で 1.5MB 超）。
6. **動きは transform と opacity だけ・keyword か linear のイージング・reduced-motion で止める**：ProPublica は reduced-motion で animation:none、The Markup は no-preference の中にだけ書く（21か所）。Grist は reduced-motion 0 で、回り続ける線や付いてくる丸が止まらない。
7. **記事の終わりで、本文と同じ幅の「次の1本」に渡す**：Grist の Next Article（写真 706×397・題 50px、SP 32px）。その前にニュースレター、その後に同じ分類と最新。書き手と編集者を見せるなら The Markup の Credits。
8. **転載の条件を記事から1押しで出す**：ProPublica は無料転載のボタン、The Markup は CC BY-NC-ND の条件と HTML をその場でコピー、Grist は dl の Share/Republish に。The 19th は記事の頭（1070px 以上）と終わりの2か所に置き、窓に条件・題・日付・書き手・HTML・Copy HTML。
9. **引用の多い本文は引用符をぶら下げる**：Grist と The 19th はどちらも “ を -0.35em、‘ を -0.175em、« を -0.45em（段落の最初の字を見て JS がクラスを付ける）。
10. **ページ送りに URL と rel="next"**：Grist は /energy/page/2/・`<link rel="next">`、SP は「1 of 196」と前後だけ。
11. **連載は扉と部の帯と部の束で見せる**：Tansa は写真だけで1画面の扉（題だけ明朝 400・76px）→「この連載の部」の帯（部の名前と記事数、押すと #id）→ 部ごとに記事数・最終更新・説明の全文・先頭1本・行、「初回から／最新から」は記事の日付で並べ替え。
12. **寄付の欄は種類で金額の組を替え、手数料の負担を選ばせ、広告を取らない理由を前に置く**（Tansa：毎月 500〜10,000円・1回 3,000〜50,000円・年間 10,000〜300,000円、手数料 3.6%）。決済の JS はこの欄に触れてから読む。
13. **長い名簿・一覧は開閉の箱1行に畳む**（Tansa：44団体 2,286px を 58px に）。
14. **メディアの看板を右の固定の柱にする**（The 19th：地の色の 10px の額縁＋幅 clamp(290px,…,390px) の柱に名前・使命の一文・購読。ヘッダーの帯が要らない。SP は上の帯 144 → 64px）。
15. **文字の大きさを幅の区切りごとの段で書く**（The 19th：7つの区切りで本文 17 → 20px を 3/7px ずつ、題 28 → 60px）。
16. **アクセントの色は文字でなく線に使う**（The 19th：リンクは文字 #000 のまま下線だけ #00c6f3、ホバーで #f9135c）。
17. **日付と書き手は本文の右の箱に行ごとの罫で**（The 19th：295px に 書き手・肩書・顔 60×80｜Published｜転載）。本文の途中には Read Next を1〜2本だけ（680×164）。
18. **長い記事をページに割るなら、読む側には1本の面に見せる**（東洋経済：HTML は1ページ目だけ、続きは data-page と取得先を持つ印。rootMargin 下 800px で先読み、画面の中のページを replaceState で ?page=N に、canonical も。ページの境目に「2/7 PAGES」と「次ページが続きます：【次の見出し】」）。目次のリンクはページと id の両方を持たせ、まだ読み込んでいないページにも飛べるようにする。
19. **広告枠は高さを書いた箱で先に取る**（東洋経済：PC 300×250・522×76、SP min-height 73px を style に、CLS 記事 PC 0.0041。The 19th は padding-top 25.773% の比率で 0.04、ProPublica は min-height 0 で 0.0885）。
20. **カードの中に別の押せるものがあるとき、ホバーの動きをそこで止める**（東洋経済：`.m-article:hover:not(:has(.c-btn-bookmark:hover)) img{transform:scale(1.05)}`）。
21. **読み終えたところで、何が良かったかを3つの言葉で聞く**（東洋経済：button 125×90 ×3「仕事に役立つ／新たな気づき／もっと知りたい」・aria-pressed・数つき）。
22. **本文の列は狭く、図だけ広げる。高さは先に取る**（Canary Media：本文 584px・20/30.4、Flourish の図は左右 -240px で 1064px。入れ物に高さが無く SP の CLS 0.36。aspect-ratio を書く）。
23. **型の段を名前で持ち、幅の区切りごとの値を並べる**（Canary Media：type-alpha 32/44/55・beta 28/38/44・gamma 16/18/22・theta 13 を 640px と 1280px で）。
24. **SP で送ったらヘッダーを題1行に縮め、下に線を引く**（Canary Media：108 → 41px・ロゴの丸 16px＋題を省略で1行・2px の黄の線）。線は本文の箱で割り transform で動かす（本家は文書全体・width）。
25. **週1の図の連載をトップに「図の大きな組＋図つきの4本」で置く**（Canary Media の Chart of the week：図 592px＋題 44px、4本は題 16px と 80×46 の絵）。

26. **多言語なら、言語の属性ごとに本文の書体・大きさ・行の高さ・字間・約物の詰めを1行ずつ書く**（nippon.com：ja 17/30・palt、zh-Hans 17/32・palt を切り見出し 500、ar 18/38、en body 14/24）。左右は論理プロパティで書き、矢印だけ [dir=rtl] で裏返す（論理 67か所・[dir=rtl] 34）。
27. **記事の言語の窓は、ある言語をリンク、無い言語を押せない字で並べる**（nippon.com：8言語・460×139）。無い言語の字も 4.5:1 に（本家の silver は 1.82:1）。訳のある言語は head の hreflang にも出す（本家は記事に 0）。
28. **ヘッダーは下へ送ると隠し、上へ戻すと出す**（nippon.com：rAF・差 6px 未満は無視・transform .3s ease・メニューを開いている間とヘッダーにフォーカスがある間は隠さない・高さを ResizeObserver で --gnb-h に書き scroll-padding-top に）。
29. **写真ごとに URL のある写真のページを持つ**（nippon.com：キャプションの右の 18×18 の印から /articles/photo/56882?pn=2）。

30. **動きの時間を1つの変数で書き、既定を止めた側にする**（The Pudding：:root{--1s:1ms}、no-preference のときだけ 1s。transition は全部 calc(var(--1s)*.25)）。The Markup の「no-preference の中にだけ書く」と同じ考えを2行で済ませる。
31. **一覧のカードは記事ごとの色の正方形の額縁に、記事の画面の縦長の切り抜き（6:7）を下に付けて置く**（The Pudding：394px×3列・すき間 32px、ホバーは番号の行 -4px と画像 scale(1.05) の .25s だけ）。記事に通し番号を振り、等幅の輪の札（14px・幅 4em・角 2em）で見せる。
32. **目次は左上に固定の小さなセレクト1つ。いまの節の名前を箱の字にし、SP でも出す**（The Pudding：10rem×2.5rem・SP 5.5rem、h2 と「•」付きの h3、画面の 35% の線で判定）。
33. **図の頭は「色の札」＋「見出し」の2段、章の h2 は大きな斜体の上に色の棒**（The Pudding：札 10px 700・#b91c1c で 6.21:1、h2 80px／SP 48px の上に 100×10px）。
34. **一覧のデータはページに全部入れ、絞り込みは通信なしで、最初は少なく描く**（The Pudding：229本中 27本、探すための語の CSV 45KB は入力してから読む）。列の途中（7・15・26番目）に購読・おすすめ・グッズを差し込む。
35. **重い図の JS は近づいてから import() し、圧縮されて届くかを確かめる**（The Pudding：rootMargin 200% で読むが、データ入りの 14.1MB が無圧縮）。
36. **調べ方とさらに読むものは本文の後に開閉で畳む**（The Pudding：Further Reading・Data &amp; Methods、button aria-expanded、山形 45deg → -135deg・.2s）。

37. **題を本文と同じ書体の 400 で大きくし、強さは大きさと黒の量で出す**（Bellingcat：記事の題 40px・一覧 24px・関連 20px がすべて 400）。
38. **本文の途中の案内（関連・寄付・ニュースレター）は、本文の横の空いた列へ浮かせる**（Bellingcat：float:left・margin-left:-348px・最大 428px・内 43px 38px・#fff1ce、上 51px 下 66px。SP は端まで広げて本文の中へ）。書き手の列や目次と同じ列に置くなら、重ならない位置か z-index を決める。
39. **図は2つの幅に決める：資料の写しは細く中央に、地図・写真は列いっぱい**（Bellingcat：426px 中央・斜体の出典／725px・左寄せ 14px で「Left: … Right: …」）。
40. **書き手を横の列に置くなら、SP では題の下に名前を1行残す**（Bellingcat は SP で書き手が本文の後ろへ落ち、記事の頭に名前が無い。直す側の型）。

41. **記事ごとに描いた絵（か記事の図）を全面の表紙にし、幕を敷いて中央に 題 → 副題 → 書き手 → 日付 → 一言 → 本文へ を並べる**（Kontinentalist：1440×749・#2a2929 50%・題 60px／68px・副題 34px／48px・デック 24px／32px。絵を描いた人を Credits に書く）。
42. **幅を3段（本文・図・全幅）に決め、節の見出しを図の幅の左端に出す**（Kontinentalist：760／1156／1440、見出し x142 と本文 x340。Canary Media の「本文の列は狭く図だけ広げる」と同じ考え）。見出しは h2 にして id を付ける（本家は div）。
43. **記事の終わりで、作った人を役割ごとに並べる**（Kontinentalist：Research／Interactive design／Illustration／Code／Editing。その前に Disclaimer と Methodology の開閉）。
44. **トップに「迷ったら1本引く」箱を置く**（Kontinentalist：#e9daf0・xs のカード1本・押すと入れ替わり、ボタンの字が Randomized! に。新着でも人気でもない入り口）。
45. **カードは題と副題を1行に続け、題にだけ色の下線を引く**（Kontinentalist：題 24px／32px 700＋#ff845e 2px、副題 400 灰。話題の札は skew(-20deg) で、字だけ逆に傾けて戻す）。
46. **一覧の Load more の前に「何本のうち何本見たか」を出す**（Kontinentalist：「You've viewed 12 out of 44 stories」）。足す間は骨組みを出す（本家は無く、+920KB の間並びが空く）。

47. **分類の色は四角と帯と札にだけ使い、題・本文・リンクは黒のまま**（The Spinoff：7色を 12〜16px の四角・カードの札・一覧の帯 96px・申し込みの面に。7色とも #121212 の字と 6.29〜8.01:1 の明るさにそろえ、帯の上に黒い題を載せられる）。
48. **節の区切りを、その記事のために描いた横長の絵にする**（The Spinoff：PC 827×101・SP 366×45。Santa の記事は焼き菓子の星、裁判の記事は五線紙と手書きの言葉）。高さを先に取る（本家は指定なし）。
49. **記事と記事の間に、区切りと分かる色の帯を置いてから次の1本を丸ごと続ける**（The Spinoff：#1dbf66・136px・Domaine 48px の Keep going、印がスクロールに結んで転がり、reduced-motion で消す）。URL と題は同じ時に替える（本家は title が遅れた）。
50. **広告の枠に縦書きの札と柄を付け、本文と取り違えない**（The Spinoff：AD BREAK 11px を左右の 16px の列に・淡い緑の柄）。札の字は 4.5:1 にする（本家は 2.41:1）。空のときも閉じない。

51. **長い特集は見出しを立てず、節の最初の段落を色のドロップキャップ＋太い1行目にする**（The Trace：::first-letter 3.2em・行の高さ .73em・800・#678def、::first-line 700、特集で5回）。目次を付けるなら、その節を目次の点にする（The Trace には目次が無い）。
52. **記事の頭は暗い帯にし、写真だけ帯から白い紙へはみ出させる**（The Trace：#1b1d23 の帯・写真 800×533 の上半分が帯の上。分類は 20px の色の丸＋800 の字）。
53. **本文の途中に挟む購読の枠は、位置を記事ごとに編集者が決める**（The Trace：1200px 以上は右の列、未満は data-mobile-position の N 段落目の後。article 8・feature 5・無ければ 3）。決まった段落数で機械的に挟まない。
54. **図は記事ごとの小さなアプリとして別に作り、本文には差し込み口と静止画を置く**（The Trace：div[data-trace-graphic] に別の Netlify のサイトの JS、Apple News 向けに PNG。凡例に件数のバッジ・「View as table」・出典と画像の保存）。読み込みは 800px 手前から、失敗したら再読み込みのボタン。
55. **灰を別の色として増やさず、文字の色の透明度の段で持ち、暗い面は reverse の組に替える**（The Trace：#1b1d23 の 5・10・20・30・40・50・60・80%、変数 210）。

56. **分類と日付を1つの黒い旗にし、題の上に置く**（Mother Jones：2px の黒い枠の中で分類を黒地に白・日付を白地に黒、12px・字間 2.4px）。日付には時刻と更新日を足す（本家は日だけ）。
57. **書き手の名前を、記事の頭とすべてのカードで同じ形（太字・字間 .2em・差し色）にする**（Mother Jones：12px #ff6900、トップ 46・一覧 19・関連 4）。字の色は 4.5:1 まで濃くする（本家は 2.89:1）。
58. **区画の頭・ナビ・抜き出しの上に、同じ太さの黒い棒を繰り返して紙面の骨にする**（Mother Jones：12px の #000 をトップで 20回。抜き出しは棒の下に 22.5px 700・字間 −1px、PC は 273px で本文の左へ回り込む）。
59. **写真の記事は題を中央に寄せ、写真を本文の2倍の幅にし、取材した人の声を音声の枠と1文の説明で挟む**（Mother Jones：本文 634px・写真 1268px・説明 13px＋撮影者は灰の太字・音声6本）。見出しか目次は足す（本家は 42,211px に 0）。
60. **寄付を3か所で違う長さで頼む**：頭の帯は長い文、読み進めたら下の固定の帯に1行＋寄付＋「今回は閉じる」、記事の終わりに金額の段（Mother Jones）。頭の帯は SP の最初の画面の半分を取らない高さに（本家は 442px＝52%）。
61. **題の書体の部分集合を data URI で CSS に入れて先に描き、全体の書体は読めてから切り替え、2ページ目からは最初から**（Mother Jones：fonts-stage-1 → stage-2、FontFaceObserver と sessionStorage）。
62. **本文の左に 330px の列を空けて本文 684px を置き、その列を記事の終わりで使う**（Inside Climate News：本文 x=378、記事の終わりで sticky のニュースレター 615px）。読む間の列には目次を置ける（本家は空のまま）。
63. **記事の終わりに、編集長と創業者の署名の手紙と、開いたままの寄付の形を置く**（Inside Climate News：上 4px の緑・薄緑の面・5段落、One-time／Monthly・$40／$60／$100／Other）。途中は箱1つだけ（684×244）。
64. **連載の写真は灰に落として地の色に multiply で重ね、触れたら色を戻す**（Inside Climate News：grayscale(100)＋multiply で #cdeedc、ホバーで grayscale(0)・scale(1.05) .25s、題の帯 #ffc24d）。写真の調子がばらばらでも棚がそろう。reduced-motion で拡大を止める（本家は止めない）。
65. **端末で読んだ本数を数え、5本ごとにだけ寄付の文を替える**（Inside Climate News：本文 50% で数え「You have read N articles this year on this device.」）。毎回は頼まない。
66. **知らせの窓は、誰に（新しい人・30分）・いつ（15%）・何日あけるか（閉じたら1日・登録で365日）を設定で持ち、Esc・外側・「すでに登録」で閉じて Tab を窓の中で回す**（Inside Climate News：popups/frontend.js）。読む前に止めないなら「To continue reading」とは書かない。

67. **分類の色の箱で記事を始め、表紙の絵の下端に 45px 重ねる**（Coda Story：幅 800・内 48px・中央寄せ、色は `--color-current` を class 1つで替える、白で 8.63:1）。一覧の扉の題と、3本ごとの全幅の帯も同じ色。
68. **段落を1つずつ 800px の箱にし、内 32px で文字の幅を 736px に**（Coda Story：22px／1.45 で 58〜70字）。図や黒い箱を包みの外へ出せる。
69. **場面の替わり目を 7rem の飾り文字で示す**（Coda Story：本文に h2 を置かず、2〜14段落ごと）。和文の作例では、節の題の下の最初の段落の1字に当てた。
70. **トップを分類ごとの同じ形の棚に**（Coda Story：左 289 の四角の絵と名前・中 687 の主役・右 289 の2本）。メニューも分類を絵つきで出し、.05s ずつ遅らせる。
71. **行間を詰め、段落の間で区切る**（The Texas Tribune：本文 20px／28px〔1.4〕を 664px、段落の間 32px、中見出し 22px は罫なしで上下 32px）。段落の短いニュースの文向け。和文では行間 1.8 前後にして、段落の間を1行ぶんに。
72. **「本文の外の文」を黄の縦線1本でまとめる**（The Texas Tribune：リードは書体を Open Sans 16px に替えて左 5px #ffc200・左 22px、本文の中の RELATED STORY にも同じ縦線）。
73. **著者名だけに色をつけ、記事の頭とすべてのカードで同じ形に**（The Texas Tribune：BY と日時は #222 の大文字 14px、名前だけ 700 #348094。カードは クレジット→題→著者→日付でリード無し）。
74. **読み上げは機械だと1行で書く**（The Texas Tribune：再生の直下に「Audio recording is automated for accessibility. Humans wrote and edited the story.」と AI の方針へのリンク、AudioObject を Article に結ぶ）。
75. **記事の横に「調べる道具」を並べる**（The Texas Tribune：トップの右の列 EXPLORE OUR DATA に学校・給与・議員の3つ、記事の地図だけ 1,052px に広げる）。
76. **一覧は 特集1（写真）＋写真なしの3本＋新着の4列**（The Texas Tribune：779px の特集・題 24px｜389px に 21px の3本｜4列 18px。SP は写真 137×91 を左に置いた行）。

## 反面教師
- 編集用 JS（block-editor・editor・components で 2.8MB）を訪問者に配り、1ページ 10〜13MB になる（ProPublica）。
- 長い記事に目次が無い（ProPublica：高さ 21,446px）。
- 長い記事の画像に width/height が無く、元画像を拡大して出す（ProPublica：元 300px を 810px に）。
- 記事の終わりに「次の1本」への大きな導線が無い（ProPublica：Read More の小さな一覧と Most Read）。
- 広告枠の高さを取らない（ProPublica：min-height 0、170px → 約330px、記事 PC の CLS 0.0885）。
- 記事1本で 148ホスト・626リクエスト（ProPublica：広告の入札と同期）。
- reCAPTCHA をフォームの数だけ読む（ProPublica：834KB×3、全ページ）。
- JSON-LD を1件も置かない（The Markup：5ページとも 0件。meta の published_time だけ）。
- 記事に h1 が2つ（The Markup：同じ題の h1 が 0×0 でもう1つ）。
- 調べ方の記事で図表の iframe 13枚と動画9本を最初から読む（The Markup：19.82MB、下まで 43.10MB）。
- 動画の無いページにも動画の再生部品を配る（The Markup：video.js 入りの main.js 1,041KB を全ページで）。
- 360px 表示の写真を 574KB で配り、width/height・srcset・lazy が無い（The Markup）。
- メニューを開くボタンが Tab で届かない `<a role="button">`、閉じたメニューのリンクが Tab に入る（The Markup）。
- アクセントの桃を本文のリンク・分類の文字に使い 3.19〜3.56:1（The Markup：#ff335f）。
- 長い調査記事（38,482px・h2 4）に目次も見出しの id も無い（Grist）。
- 進み具合の線を scroll のたびに style.width で書き、100% を超えても書き続ける（Grist：article の最後で 2,016px）。
- prefers-reduced-motion が 0件で、購読ボタンの縁を回る線（4s linear infinite）と付いてくる丸が止まらない（Grist）。
- 図の題を h1 で組み、記事に h1 が9つ。トップは h1 が0（Grist）。
- Article と NewsArticle の JSON-LD を二重に置く（Grist：Yoast と独自の2組）。
- 表示 26×33 の書き手の顔に、元の jpg（1,329KB）を CSS の背景で配る（Grist のトップ）。
- 本文の終わり近くで、ページを暗くする丸いポップアップを出す（Grist：Wisepops 565KB）。
- 「次の記事へ」が1つ古い記事を指し、rel="next" も古い方（Tansa）。
- 記事の題が h2、h1 はヘッダーとフッターのロゴ（Tansa）。
- 最初の h2 を過ぎると、文字の入った画像の誘いを画面の下に出す（Tansa：SP 25%、同意の帯と合わせて 39%、× に名前無し）。
- 決済の JS を全記事で、連載の一覧で Donorbox・Stripe・hCaptcha を読む（Tansa：一覧の転送 20,068KB）。
- トップのカードの写真を PNG 2160×1440（最大 5,555KB）で 341×227 に（Tansa）。
- 並べ替えのボタンに aria-pressed が無く、選んだ方が読み上げられない（Tansa：class="on" だけ）。
- 寄付の決済（FundraiseUp）を押す前に全ページで読む（The 19th：転送 891KB・記事の 37%）。
- 画面の日付を JS で書き、HTML の time が空・datetime が ISO でない（The 19th：「2026-11-12 9:11-06:00」）。
- 大きな引用の直後の段落が同じ文で始まり、同じ文を2回読ませる（The 19th：3／3）。
- 全テンプレートの CSS を1本で全ページに（The 19th：3,632 規則・展開 516KB）。
- 記事の URL が「要約と続きを読む」だけのティーザーで、本文まで1押し増え、本文の ?display=b も canonical が自分（東洋経済）。
- ランキング 50位×10ページを表の画像（550×1469・alt=""）にする。CSS に表の組みがあるのに使わない（東洋経済）。
- 本文の箱を記事の列と同じ 870px にして、18px で1行 約48字（東洋経済）。
- 最初の画面の写真に loading="lazy"（東洋経済：SP の LCP の要素）。
- 記事1本で 200ホスト・720件、自社の分は 7.7%（東洋経済：googletagmanager 3,550KB、広告枠ごとに ufs_web_display.js 242KB）。続きのページを差し込むたびに広告の入札が走る（382KB・70件）。
- PC と SP の CSS を media 属性の link で分け、合わない方も通信する（東洋経済：記事 PC で smartphone の 88KB＋48KB）。
- 一覧のページ送りの最後を ?page=999 にする（東洋経済）。
- JS が無いときの「次ページへ」のリンクを cursor:default・下線無しで押せない見た目にする（東洋経済）。
- 図の iframe の入れ物に高さを取らず、記事 SP の CLS 0.3556（Canary Media：Flourish の高さが 1.5秒後に届く）。
- SP の下に購読の帯 34.9%、PC はスポンサーの窓と帯を重ねてヘッダーと合わせ 46%（Canary Media：OptinMonster）。
- 進み具合の線を文書全体の高さで割り、本文を読み終えても半分ほど。scroll のたびに width を書く（Canary Media の SP）。
- 寄付の窓（static.fundraiseup.com 821KB）と reCAPTCHA を、押す前・フォームに触れる前から全ページで読む（Canary Media）。
- 点の地図の SVG 8枚・280KB（rect 2,608個）を全ページの HTML に入れる。通常とかざした形を別の SVG で持つ（Canary Media）。
- Typogrify の印（span.caps・pull-double）を入れて CSS が無く、幅 0 の空白だけが残る（Canary Media）。
- NewsArticle に author・image・dateModified が無く、og:type が website、og:image:alt がロゴの説明のまま（Canary Media）。
- 1枚だけの写真を点も矢印も無い Flickity のスライダーに入れる（Canary Media の long：498px ×3）。
- Alpine を unpkg の @3.x.x から版を固定せずに読む（Canary Media：3本）。
- JS で入れるおすすめ・関連のカードに、元の大きさの画像を入れる（nippon.com：long の SP で 120×68 に 6,064KB、8枚で 12MB。本文の写真は正しく縮めている）。
- 和文のメタ・筆者・順位を font-style:italic にして、斜体の無い書体を機械的に傾ける（nippon.com：12px 600・14px）。
- 同意の窓が SP の高さの 43% を覆い、下の共有の帯 48px と同時に出る（nippon.com：DataSign 351×366・ShareThis）。
- 記事の言語の窓で無い言語を silver 1.82:1 にし、記事に hreflang を出さない（nippon.com）。
- 右の列をランキング5本で終わらせ、長い記事の右側 約 7,000px を空ける（nippon.com：position:static・目次無し）。
- パンくずの JSON-LD の2つ目の item を記事自身の URL にする（nippon.com：name は分類「JAPAN LIFE」）。
- データを埋め込んだ JS 1本（14.1MB）が圧縮されずに届き、記事の最初の画面が 21.5MB（The Pudding：自動再生の動画 8.3MB も）。
- 日付が画面・time・meta・JSON-LD のどこにも無く、URL の /2026/11/ だけ（The Pudding：3本とも）。
- 記事の終わりが開閉2つとフッターだけで、次の1本・関連が無い（The Pudding：55,611px の記事の後）。
- 探して0件のとき何も言わず、割り込みのカードだけが残る（The Pudding のトップ）。
- フォーカスの輪が白地で 1.66:1（The Pudding：2px #3ae660）。絞り込みのボタンに aria-pressed が無い。
- 字の画像 1枚 126〜262KB（300×450 を約 100px で表示）を 43種、画像に width/height が無い（The Pudding の long：866枚中 866）。
- canonical の末尾のスラッシュが2つ、og:site_name が記事の題（The Pudding の article）。
- 本文の資料の写しを動く GIF のまま置き、記事1本が 51.69MB になる（Bellingcat：GIF 16枚で 45,573KB、reduced-motion でも止まらない）。動画か要の1コマの静止画に。
- トップの区画の見出しが全部 h1（Bellingcat：15個）。
- 節の見出しを div で作り、h 要素は題と副題だけ。13,718px・22,891px の記事に目次も id も無い（Kontinentalist）。
- おすすめ9本に、いま読んでいる記事と、同じ記事の2回目が入る。同じ記事の話題の札が場所で違う（Kontinentalist：Culture と People）。
- どのページにも CSS 643KB を HTML に埋め込み、地図・Lottie 入りの JS 5,117KB を地図の無いトップでも読む（Kontinentalist）。
- JSON-LD 0件・og:type website・html に lang 無し・トップの絵 17枚中14枚に alt 無し（Kontinentalist）。
- 同意の帯が「見続けたら同意」と OK だけで、計測と広告のタグを帯の前から読む（Kontinentalist：SP で画面の 21%）。
- 頭の字・開閉の見出しを #ff5b28 にして 2.62〜2.65:1、カードの副題 3.13:1（Kontinentalist）。
- 空の広告枠を閉じ、届くと開く（The Spinoff：has-[data-is-empty=true]:hidden。記事 SP の CLS 0.7556・長い記事 SP 1.4444）。
- 記事に全面の vignette 広告を出し、ヘッダーの操作を奪う（The Spinoff：#google_vignette）。
- 長い記事（本文 13,814px）に目次も見出しの id も無く、h2 は最後の Helplines だけ（The Spinoff）。
- 次の記事を足したとき URL だけ替え、document.title を前の記事のまま残す（The Spinoff）。
- 広告の札を主の緑で 11px に書き 2.41:1（The Spinoff：#1dbf66 on #fff）。
- 記事の YouTube 2本の player が転送の 1/4（1,178KB）・展開 3,904KB（The Spinoff）。
- 元 8667×5768・2,204KB の写真を 800px で出し、srcset を出さない（The Trace の long の頭の写真。トップ PC にも同じ写真）。
- 図の読み込み役が仮の高さ（min-height:100vh）を置き、本体が届くと外して本文を動かす（The Trace の long：CLS SP 1.4327・PC 0.2835）。
- 主の青を札の文字に使い白い地で 3.17:1（The Trace のトップの分類の札 15.73px 700）。一覧では札の文字を #1b1d23 にして点だけ青にしている。
- 画面の日付に time 要素も時刻も更新日も無い（The Trace：「Dec 2, 2026」だけ、dateModified 12-07 は JSON-LD だけ）。
- 寄付の帯が SP の最初の画面の 17%（140px）を取り、トップでは寄付の窓が中身の無い白い帯で出る（The Trace）。
- SP で開いた直後に全面の広告が画面を覆う（Mother Jones：#overlay-ad-bg 390×844・黒 70%）。
- reCAPTCHA を欄の数だけ読む（Mother Jones：862KB×9・api.js を HTML に4回）。
- 構造化データが無く、meta の日付の名前が規格と違い、更新が公開より前（Mother Jones：5ページとも JSON-LD 0・article:published／article:modified）。
- トップと一覧のカードに日付が無く、一覧のページ送りが「Next」だけ（Mother Jones）。
- トップに h1 が4つ（Mother Jones：Sponsored Post の題も h1）。
- SP の本文に広告の枠を4段落ごとに挟み、調査記事が PC の 1.55 倍の長さになる（Mother Jones：feature で 383px×7）。
- 固定の帯を top と跳ねるイージングで動かし、scroll を毎回拾い、reduced-motion が無い（Mother Jones：cubic-bezier(.5,-.5,.5,1.5)）。

- フォームの守り（Cloudflare Turnstile）をニュースレターの欄の数だけ最初から読み、記事の転送の 35%・展開後の 61% になる（Inside Climate News：記事 3つ・各 830〜846KB）。
- JSON-LD の author に、画面の署名と別の人（投稿した人）が入る。meta author に「By」まで入る（Inside Climate News：Caroline Jones／By Amy Green）。
- 「To continue reading, please enter your email」と言いながら、閉じれば読める全画面の窓（Inside Climate News）。
- カテゴリの緑 #06a950 が 2.88:1、本文のリンク #058740 が 4.31:1 で下線なし（Inside Climate News）。
- 15,203px・58段落の調査記事に小見出しも目次も無く、左の 330px の列が空いたまま（Inside Climate News）。
- 同意の帯が「使い続ければ同意」と Accept だけで、SP の下 120px を覆う（Inside Climate News）。
- 著者紹介・カードの種類と著者・ページ番号を #aca9a0 で組む（白で 2.35:1、#f6f6f6 で 2.17:1）。いまのページ番号も他と同じ見た目（Coda Story）。
- 表紙と棚の絵を GIF のまま配る（1枚 4,002〜6,709KB、トップ PC 25.81MB の 69%）。記事を開くだけで Turnstile 2.4MB を読む（Coda Story）。
- カルーセルの高さを CSS で決めず、Swiper の初期化でトップの CLS 0.5622（Coda Story）。
- 12,718px の特集に目次も見出しの id も無い。進み具合の線は width を .25s で動かす（Coda Story）。
- 寄付の窓を時間で出し、読み始めて2.5秒で全面を覆う（The Texas Tribune：data-delay="2500"、4ページすべて）。決済の JS（Classy・Stripe・GoFundMe）を記事を開いただけで 12.9MB 読む。
- 本文の中の広告の枠を 132px しか取らず、埋まると 282px に伸びる（The Texas Tribune：30段落に5つ、CLS 0.042）。
- 写真の説明の灰が 4.5:1 に届かず、SP で 13px を切る（The Texas Tribune：#797979 4.35:1・12.6px）。
