# 技術ブログ（開発者のブログ・技術記事）

## この下位タイプで特に見ること
コードの組み方、目次、長い記事の読みやすさ

## 見本の実測

### メルカリエンジニアリング（https://engineering.mercari.com/ ・2026-10-24 計測）
PC 1440×900 / SP 390×844、ja-JP。見たページ：トップ、カテゴリ一覧（/blog/category/backend/）、ふつうの記事、長い記事（コード8・表2、高さ15,659px）。
- **本文**：箱 PC 780px（1行 約43字）・SP 348px（左右21px、約21字）。PC 18px / 行間36px（2.0）、SP 16.64px / 29.12px（1.75）。段落の間 PC 35px・SP 31.2px。Webフォントは読まず、Avenir/Arial → 游ゴシック体のシステム書体。
- **見出し**：h1 PC 40px/64px、SP 29.12px/32px。h2 PC 36px、上に margin 120px＋padding 60px と赤い短い線。h3 PC 28px、上 padding 80px。節の切れ目を大きな余白で見せる。
- **記事の頭**：灰色の帯に 日付 → 題 → カテゴリ1つ → 「Author: 名前, 日付」。更新日・リード枠・パンくずは無い。アイキャッチは本文より広い 1044px（PC）。
- **目次**：無い（長い記事でも）。固定表示は右下の「上へ戻る」だけ。
- **コード**：左に灰色の太線（PC 27px・SP 12px）、等幅 16.2px、行間1.2。`white-space: pre-wrap` で SP でも折り返す。言語ラベル・コピーボタン無し。色づけは highlight.js の自動判定（194言語を登録した 1.2MB の JS を記事ごとに読む。疑似コードを inform7 と誤判定）。
- **表**：SP では表そのものを `overflow-x: scroll; white-space: nowrap` にして 470px を 348px の中で横に送る。続きの手がかりは右端で切れて見えることだけ。
- **記事の終わり**：シェア（X・Facebook・LinkedIn・はてブ件数つき）→ タグ → 色を変えた帯に関連記事3件。関連は「同じカテゴリの新しい順から自分を除いた3本」。著者紹介・次の記事・購読の誘いは無い（RSS はヘッダーのアイコン）。
- **一覧**：10件＋「もっと見る」で +10件（API取得）。URL は変わらず、2ページ目以降に URL が無い。カードは 日付 → サムネ → 題 → カテゴリ → 著者。検索とカテゴリ別件数を横（SP は下）に置く。
- **広告と同意**：広告・同意バナーとも無し。PC の CLS 0.064（width/height の無いアイキャッチが本文を押し下げる）、SP は 0。
- **データと重さ**：JSON-LD 無し、記事でも `og:type` website、hreflang en が日本語記事と同じ URL。ダークモード無し。重さ（解析タグを除く・展開後）top 0.82MB、list 2.34MB、記事 3.90MB、長い記事 3.35MB（PC/SP ほぼ同じ＝画像の出し分け無し）。本文画像・サムネは 2,560px を 196〜780px で表示。

### LINEヤフー Tech Blog（https://techblog.lycorp.co.jp/ja ・2026-10-28 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/ja）、分類「Frontend」の一覧（/ja/tag/Frontend・12本×5ページ）、ふつうの記事（/ja/20261027a・図6枚・高さ 9,347px）、長い記事（/ja/20261019a・コード18・表1・h2 6・h3 14・高さ 14,750px／SP 21,153px）。Gatsby 5.16.1。選んだ理由：題も本文も自社書体 LINE Seed JP（2023年度グッドデザイン賞）、色を灰17段の変数に絞り、区切りを太い罫1本に任せる。サイトの受賞は確かめられなかった。
- **本文**：箱 PC 790px（1行 約49字）・SP 350px（左右20px・約21字）。16px／28px（1.75）・字間 -0.4px、段落の間 20px、字下げ無し。本文 #616161（6.19:1）、題・見出し #1f1f1f（16.48:1）。太字は本文と同じ色。リンク #4270ed（4.40:1）・下線。書体は Google Fonts の LINE Seed JP 400・700（CSS 224KB・@font-face 278個、記事で woff2 1.04〜1.09MB）。
- **見出し**：h1 PC 42px／64px（右 86px あけて改行を早める）・SP **20px**／26px。h2 32px／51.2px・上 40px・下 14px（SP も 32px のままで h1 より大きい）。h3 26px／41.6px・上 20px。見出しの id は日本語を落として ""・"-1"・"-2"…。
- **共通の帯**：会社のヘッダー（sticky・PC 100px／SP 70px・白 95%・下 1px #efefef）→ ブログ名（トップ・一覧 54px／記事 32px・400）＋説明 18px（SP 12px）＋下に 8px #1f1f1f の罫（SP 6px）。区切りの太い線はこれ1本だけ。
- **記事の頭**：翻訳の案内（English・Korean、#949494 3.03:1）→ h1 → 日付「2026-10-19」18px #616161 とシェア5つ（40×40・#777）を1行 → 下に 1px #e8e8e8・内 53px・外 80px。著者・分類・アイキャッチ・リード・更新日は無い。日付は配られる HTML では `<time dateTime="">` が空で、JS が入れる。
- **目次**：無い（long 14,750px でも）。CSS に .mce-toc（地 #f9f9f9・内 50px・項目 18px／22px の下線）があるが、日本語の記事 667本から40本を見て使用 0。
- **コード**：Prism。言語は class="language-swift" で書き手が指定（自動判定しない）。地 #272822・14px／21px（SP 12px／18px）・内 14px・角 4.2px・上下 20px・折り返さず横送り。ツールバーの div は空（言語名・コピー無し）。キーワード #f92672 は 3.93:1。インラインは 13.6px・地 #eeeff1・0 6px・角 4px。
- **表**：th 地 #fcfcfc・#111・700、td #444・内 10px、罫 1px #e1e1e1。SP は 490px の表を 350px の .table_area（overflow auto）で横送り、手がかり無し。
- **図**：width="1000" height="auto"・lazy 無し、1600px の PNG（179〜240KB）を PC 790px・SP 350px で出す。キャプション無し（alt だけ）、拡大も無い。
- **記事の終わり**：著者（写真 80px の丸・名前 #777・一言）→ シェア5つ → Related Post（h3 20px）3本 380×276（写真 380×200・題 20px／30px・500・2行）。次の記事・この人の記事・タグは無い。
- **一覧・トップ**：トップは「最新記事」3本を日付 16px＋題 18px の行（1px #e8e8e8 で区切る・写真無し）→ 分類ごとに h2 32px・カード3枚・「〇〇の記事をさらに見る」18px 太字 → 技術カテゴリの札（380×130・#f5f5f5・角 4px）。カードは写真 760×400 を 380×200 で、padding-bottom 52.6316% の箱に absolute（img に寸法無しでも CLS PC 0.0012・SP 0）。題 20px／26px・500・2行、日付「2026.10.13」を下に。ホバーは写真に hsla(0,0%,100%,.4) を .2s。ページ送りは /ja/tag/Frontend/page/2 の本物の a（32px 角・いまは #111）、ただし前後の矢印はいつも aria-disabled・href="#"。トップに h1 無し。
- **広告と同意**：他社の広告 0、同意バナー無し。解析は gtag（540KB）・Yahoo（97KB）・Sentry。サイト内検索は search.yahoo.co.jp へ移る。
- **データ**：記事の JSON-LD は Article（datePublished "2026-10-19T02:00:00Z"・author Person・publisher）、dateModified 無し。トップと一覧にも Article（datePublished ""）。og:type article。RSS あり。ダーク 0。
- **動き**：a・button のホバーとフォーカスで opacity .6。ナビの下線 scaleX .4s cubic-bezier(.645,.045,.355,1)。SP のメニューは3本線を keyframes で×に。:hover 26か所に (hover:hover) 0、reduced-motion 0、:focus-visible 0。
- **重さ**：解析を除く PC top 2.78MB／list 3.02MB／article 4.37MB／long 3.47MB（SP 2.86／3.03／4.35／3.45MB）。全部込み article PC 4.96MB・105リクエスト・9ホスト。HTML ごとに同じ 237KB の CSS を埋め込む。PC のカードのホバーで次のページのデータ 318KB を先読み。

### DeNA Engineering（https://engineering.dena.com/blog/ ・2026-11-01 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/blog/・20本×39ページ）、分類「技術記事」（/blog/categories/technology/・20本×16ページ）、ふつうの記事（/blog/2026/10/gce-e2-memory-rightsizing/・h2 7・コード3・高さ 10,843px）、長い記事（/blog/2026/09/bigquery-editions-migration/・h2 8・h3 10・コード13・表6・高さ 25,036px／SP 33,478px）。Hugo＋Tailwind。選んだ理由：日本語の見出し id で作った追いかける目次、黒い帯に食い込む白い紙、青 #0e00de 1色。受賞・事例集は確かめられなかった。
- **組み**：外の地 #e7edff → 黒 #222 の帯（PC 上 110・下 120px）→ 帯に -50px 食い込む白い紙（1330px・内 PC 100px/55px、SP 40px/20px）→ 本文の列＋右 280px。ヘッダーは白・sticky・PC 80px／SP 60px。
- **本文**：箱 PC 870px（1行 約51字）・SP 310px（約20字）。17px／34px（line-height 2）、SP 15px／30px。段落の間 30px／20px。本文 #222（15.91:1）。html 62.5%（1rem＝10px）。Google Fonts の Montserrat → Noto Sans JP。
- **見出し**：h1 43px／64.5px・700・#0e00de（SP 33px、記事の題は SP で7行）。h2 33px・700・青・span に左 4px の線＋10px・上 100px（SP 28px・上 60px）。h3 も **33px**（400）で、h2 と太さと線だけが違う。
- **記事の頭**：日付「2026.10.02」15px（time 要素無し・更新日無し）＋分類の札（12px・2px 青の線・丸）→ 題 → 「by 名前」17px（著者の記事一覧へ）→ タグ 15px／30px。アイキャッチ・リード無し。
- **目次**：ある。見出しの id は Hugo が日本語のまま（#はじめに）。PC は右 280px・sticky top 90px・上下 2px #222 の罫・「Contents」24px・項目 15px #666（5.74:1）・nowrap で省略・h3 は左 20px・いまの節は 700 #0e00de。scroll.js（約3KB）が本文の全要素を IntersectionObserver（rootMargin "-10% 0px -90%"）で見る。押すと見出しを上から 100px（ヘッダー＋20px）へ smooth・pushState。監視の線（90px）が飛び先（100px）より上なので、押した節の1つ前が太字のまま残る。smooth は reduced-motion を見ない。SP は題と本文の間に置き固定しない（long で 655px）。
- **コード**：Hugo の Chroma が inline style（long の HTML 137KB、ふつうの記事 48KB）。言語は書き手が指定（language-sql）だが画面に言語名・コピー無し。pre に tabindex="0"。行間は本文の 2.0 を継いで 17px／34px（26行で 924px）。地 #f0f0f0 でコメント #60a0b0 2.58:1・数 #40a070 2.84:1・キーワード #007020 5.52:1。SP は long の13本すべてが横送りで、手がかり無し。
- **表・部品**：表は上 1px #666・見出しの下 2px・セル 5px 10px・縦罫無し。SP は 310px に押し込む（6つのうち1つだけ 332px）。外部リンクはカード（2px #dbdbdb・地 #f8f8f8・写真 40:21・題 17px 青 2行）。脚注は doc-endnotes で、h2「脚注」として目次にも出る。図に寸法・キャプション無し。
- **記事の終わり**：#f3f6ff の面（内 35px）に「最後まで読んでいただき…」とシェア4つ（60px）→ Related Articles 3本（タグで選ぶ。article では 2022・2020・2019年）→ 右に分類・連載 → 黒い採用の帯（白 5px の罫＋See more →、矢印は .15s で 10px）。次の記事・著者紹介無し。
- **一覧**：写真 320×168（aspect-ratio 40/21・object-fit cover・1200×628 の PNG）＋日付 15px・札・題 28px／35px 400・タグ。行の間 30px（SP 縦積み 60px・題 24px）。img に寸法無しでも CLS top 0.0022・list 0.0005・SP 0。右 330px に Category（8分類と件数）・Series（4）を checkbox で開閉（＋の印が開いても変わらない）。ページ送りは上 5px の青い罫・60px の丸（SP 40px）・いまは塗り、前後の位置を invisible で保持、href は /blog/page/2/、rel="next" 無し。
- **広告と同意**：広告 0・同意バナー無し。GTM 313KB・GA 18〜20KB（転送）。
- **データ**：JSON-LD 0件（4ページ）・html に lang 無し・記事の h1 4つ（ロゴ・BLOG の画像・題・recruit の画像）・og:type article・description は本文の頭（「はじめに こんにちは。…」）。RSS あり。ダーク無し。
- **動き**：keyframes 0。transition は See more の矢印（.15s cubic-bezier(.4,0,.2,1)）だけ。ホバーは時間なしの反転と opacity .5。:hover 20か所のうち本文のリンクと目次の2つは (pointer:fine) の中で、(pointer:coarse) には :active。:focus-visible 0・reduced-motion 0。
- **重さ**：解析を除く・展開後 top 3.40MB／list 2.36MB／article 2.37MB／long 2.45MB（PC=SP）。記事の中で MathJax 3.0.1 780KB（数式 0 でも全記事・$ を区切りに）と Noto Sans JP 884KB（long 1,046KB）、Google Fonts の CSS 244KB。サイトの JS は scroll.js だけ・CSS 43KB。全部込みの転送 article 2,146KB・83件・8ホスト。トップの cover PNG は最大 877KB。

### Smashing Magazine（https://www.smashingmagazine.com/ ・2026-11-06 計測）
PC 1440×900 / SP 390×844、lang="en"。見たページ：トップ、分類「CSS」の一覧（/category/css/・500本を10本ずつ）、記事（/2026/05/building-self-correcting-color-systems-contrast-color/・15 min read・コード9・表1・h2 7・h3 9・高さ 17,647px）、長い記事（/2026/11/modern-css-might-make-your-front-end-more-complex/・コード8・表1・引用6・プルクオート2・CodePen 7枚・h2 10・h3 6・PC 28,255px／SP 34,620px）。選んだ理由：赤 #d33a2c の帯と猫の絵、Mija と Elena の2書体、写真の枠・上へ戻る・引用の印に繰り返す −11° の傾き。事例集・受賞歴は確かめられなかった。
- **本文**：基準を `body{font-size:calc(.35842vw + .95296em)}`（1440px で 20.41px・390px で 18px）にし、本文はその 1.1倍。PC 700px の列（英文 約54字）・Elena 22.45px／34.80px（1.55）・#333（12.63:1）・段落の下 31.43px。SP 345px・19.8px／30.69px。`font-feature-settings:"onum" 1` で本文の数字も旧体。リンク #006fc6（5.14:1）・下線 1px。インラインのコードは Fira Code・地 #fff2ea。
- **見出し**：h1 Mija 700・49.04px／58.85px（SP 32.24px）、幅 1176px で本文より広い。h2 Elena 700・27.6／41.4・上 41.4・capitalize（SP 24.98）。h3 Elena 700・21.6／32.4・uppercase・字間 1px（SP 18.98）。ol は ol のまま、CSS の counter で「01」を赤 0.7em。
- **記事の頭**：書き手（Mija 18.37px・赤）/ 日付（small-caps 風・字間 1px・#585858）/ コメント数 → h1 → 灰の箱（#f6f6f6・角 11px・max-content）に「15 min read」・分類3つ・共有 → Quick summary（斜体 23.47px・#666・頭に赤 16px・字間 2px の「QUICK SUMMARY ↬」・下に 3px #e5e5e5）。右の列 336px（本文との間 140px）に書き手の写真 192px：赤 8px の枠を scale(.84) translateX(15%) rotate(−11deg)、中の写真を scale(1.2) rotate(11deg) で戻す。アイキャッチと画面の更新日は無い。
- **目次**：無い（long 28,255px でも）。見出しの id は読める英語のスラッグで、題の後ろに `<a class="anchor">#</a>`（#767676・4.54:1）。`h2:target` に .4s の `fadeOut-headings`（#ffde95 → #fff1d2、左に 10px 張り出す影）と `scroll-margin-top:2rem`。いまの節・進み具合の線は無い。
- **コード**：Fira Code 20.41／30.61（SP 18／27）。地 linear-gradient(#f5f2f0 → #fff)・1px #eee・角 11px・影3重。`resize:both` で読む人が広げられる。折り返さず横送り。break-out で 798px（本文 700px）。Prism のツールバーの Copy は `opacity:0` で `.code-toolbar:hover` のときだけ出る（SP・キーボードでは見えない）。言語名は出さない。Prism 30KB はコードのある記事だけで読む。色づけは #f5f2f0 に対して selector 3.20・keyword 3.94・comment 3.13・operator 3.25:1。
- **表と引用**：表は th Mija 700・下 4px #ddd、偶数行 #f7f7f7。767px 以下で thead を消し、tr を 1px #eee・角 11px の箱に積み、td::before に data-label（4列×5行が SP で 345×1,968px・横送り無し）。引用は斜体 21.43／35.36・左 11px #e6e4e1・角 11px。プルクオートは Mija 700・32／48・字間 −.75px・左 80px に赤い引用符の札で、文全体が Twitter で共有するリンク。
- **記事の終わり**：署名（赤いロゴ 35×46＋編集者の頭文字「(gg, yk)」#c0c0c0・1.82:1）→「Explore more on」と緑の札3つ（#137d54／#d6f3e7・4.36:1）→ 灰 8px の線 →「Our friends and supporters」の協賛 → 自社の宣伝3つ → コメントの欄（右 5/12、左 7/12 は空）。関連記事・次の記事・同じ書き手の記事は無い。
- **一覧**：「CATEGORY」→ h1 → 関連の分類8つの緑の札 →「500 ARTICLES」。カードは写真 71px（赤い枠・−11°）＋「名前 wrote」→ 題 Mija 32.4／38.88 → 日付＋要約 20.4／33.5 → Read more…。間 81.63px（SP 45px）。写真10枚とも loading=eager・fetchpriority=high。ページ送りのリンクは `/categories/css/page/2/` → 301 → `/category/css/page/2/`、2ページ目の canonical は1ページ目（それ自体 301）、rel="next" 無し。
- **右の列と広告**：書き手 → ニュースレター → 自社の宣伝3枚（336×797・412・849）。列ごと position:sticky・top −71px。SP は書き手の箱が本文の3画面ほど後に出て、宣伝は本文の途中 345×57 と終わり 381×93。配信タグの広告は無い。同意の窓は PC 右下 402×176、SP 下に全幅 390×168（20%）、「It’s okay.」は緑に白 2.75:1。gtag.js 166KB は同意の前に読む。
- **データと重さ**：JSON-LD 0件（4ページとも）。article:published_time は `2026-11-03 10:00:00 +0000 UTC`（ISO でない）、modified_time は頭に空白で公開日と同じ。ダークモードは記事だけ（article-dark-mode-v3.css 11KB を media で読み、50の変数・地 #162c35・本文 #e5e5e5 11.53:1・h1 は虹のグラデーション）。展開後・解析除く：top 2.20MB、list 1.99MB、記事 PC 2.11MB／SP 1.80MB、long 1.89／1.80MB。JS 1,209KB（app.js 492KB・formik などの vendors 108KB・会員と決済の部品）。HTML 248KB（br 51KB）のうち `window.PRODUCTS` 128,756字を、同じ商品データ 129KB を API からもう一度。app.js は `<script delay>` で最初の操作か5秒後まで読まない。Web フォントはサブセット 15〜18KB×5 を FontFace で全部読み終えてから html に class を付けて切り替え、sessionStorage で2回目は最初から（saveData なら読まない）。それでも差し替えで article PC の CLS 0.1171。reduced-motion・(hover:hover)・:focus-visible はどれも 0件。メニューは aria-expanded と矢印キーに応じるが Esc で閉じない。

### SmartHR Tech Blog（https://tech.smarthr.jp/ ・2026-11-09 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類の一覧（/archive/category/フロントエンド・30本）、ふつうの記事（/entry/2026/05/12/153901・17,428px）、図と表の記事（/entry/2025/07/22/175455・11,600px）。はてなブログの公式テーマ Block Memo の後ろに、自前の CSS 4,817 バイトを足しただけの技術ブログ。選んだ理由：小さな CSS でデザインシステムの色を持ち込み、地の色と枠の紙で会社の見え方にしている。事例集・受賞歴は確かめられなかった。
- **地と紙**：body の地 rgb(0,196,204)（--smarthr-blue）、記事も一覧のカードも同じ紙：白・5px solid #4e4c49・角 15px・内 0 80px 80px・下 48px、日付は紙の上から 80px。#container 1,120px。ブログ名の画像は上 156px・下 48px。
- **本文**：930px（18px で1行 約51字）。18px（calc(18 / 16 * 1rem)）／行間 1.8・字間 .01em・#23221f（15.91:1）、段落の後 2em（36px）。p + ul は上 -1.5em（段落とリストの間 9px）。リスト 18px／30.6px。リンク #0f7f85（4.78:1）・text-underline-position: under。hanging-punctuation: last allow-end。書体は端末の游ゴシック体・メイリオ・ヒラギノ（Web フォント 0）。
- **見出し**：題 32px／38.4px・700・palt・字間 .02em・#4e4c49。h2 28.8px／36px・palt・.02em・上 64px 下 16px・下罫 1px #aaa69f。h3 23.148px・上 48px。見出しが続くとき（h2 + h3 など）は上を 1rem。id は はてなが見出しの文字から作る日本語（「実装1-Navigation-APIによるシンプルな実装」、重なりは「コードの解説-1」「-2」）。
- **記事の頭**：公開日（14px 700・2px #ff9900 の下線）→ 回る矢印と更新日（#00aa8c）→ 題 → 分類（13.02px #8c8c8c・3.36:1）。書き手は頭に無く、本文1行目で名乗る。記事の下は共用アカウント「smarthr_dev 180日前」。
- **目次**：無い（article h2 8・h3 7、long h2 6・h3 4）。
- **コード**：地 --stone-04 #4e4c49・白字（8.56:1）・16.74px／28.458px・内 10px・角 2px。はてなの色づけの class（Vim の構文名）7つに、デザインシステムの -02／-03 の段：synIdentifier sky-02 5.89・synComment grass-02 5.66・synSpecial sakura-02 5.07・synConstant momiji-02 4.33・synType grass-03 4.08・synStatement orange 4.00・synPreProc galaxy-02 3.12（:1、計算値）。Ruby だけ synSpecial を momiji-02 に。本文中のコード #f5f5f5・1px #dcdcdc・角 3px。
- **図と表**：図は Mermaid 10 の sequenceDiagram をブラウザで SVG に（pre.code.mermaid の地と枠を消す）。表はテーマのまま：セル 18px・内 5px 10px・1px #dcdcdc・見出しの行 #f5f5f5。
- **記事の終わり**：「We Are Hiring!」の h2（本文の見出しと同じ段）→ 書き手と相対時刻 → 共有（X・Mastodon 40px）→ 関連記事5本（100×100・日付 11px 700・要約1行、5本とも同じブログの古い記事）→ 紙の外に前後の記事（« 新しい／古い »、題を約20字で切る）→ サイドバー6箱 2,752px（カテゴリーだけで 2,174px）。article では埋め込みの記法が崩れ「[https://hello-world.smarthr.co.jp/:embed:cite]」と文字のまま。
- **一覧**：トップ 7枚・分類 30枚（14,027px）。カード 約432px：日付 → 題 32px → 分類 → 120×120 の写真（background-image・cover・alt 無し）と要約 14px。?page=2・`<link rel="next">`。h1 は一覧で 31。
- **SP**：iPhone の UA には touch/theme/normal/normal.css（88,410B）だけを配り、自前の CSS を読まない。地は白・本文 16px／28px #3d4245・h2 26px・コードは白地 1px #ddd で色づけ無し。上に 56px の はてなの帯。読み進むと題の帯（.article-bar-inner：opacity 0・translateY(20%) → .25s）。article の高さ 21,333px。
- **広告と同意**：広告 0・同意のバナー 0・本文の途中の差し込み 0。GTM 521KB・GA・moshimo を読む。CLS 0（4ページ×PC・SP）。
- **色**：:root に 44 色（smarthr-blue・white・black・orange と、stone・aqua・sakura・momiji・sunlight・grass・sky・marine・galaxy・earth の4段）。var() は 14種・19か所で、地・枠・文字の3つと差し色 orange、残りはコードの色づけ。
- **動き**：自前の CSS に transition・keyframes 0。はてなの部品だけ（.3s ease・background-color .2s・skeleton-flash）。prefers-reduced-motion・:focus-visible・(hover:hover)・prefers-color-scheme はどの CSS にも 0。
- **データと重さ**：記事の JSON-LD は Article（datePublished・dateModified とも ISO・+09:00、author と publisher 無し）。画面の更新日と dateModified がそろう。一覧は BreadcrumbList。転送（解析込み・PC）：top 1,391KB／38件・list 1,396KB・article 1,449KB／47件・long 1,435KB。measure.js の展開後は PC 2.56〜2.71MB で JS が 2.37MB：Font Awesome 5.0.8 all.js 665KB（HTML に fa- の class 0）・Mermaid 327KB（図の無いページでも）・hatenablog.js 316KB・vendors.js 303KB（帯の iframe でもう一度）。

### The Fly Blog（https://fly.io/blog/ ・2026-11-18 計測）
PC 1440×900 / SP 390×844、en-US。見たページ：トップ（/blog/・213本）、分類（/phoenix-files/・97本）、ふつうの記事（/blog/youre-all-nuts/・3,040語・h3 13）、長い記事（/blog/sqlite-internals-btree/・コード10・h2 3・h3 9）。静的 HTML＋Tailwind、自社の JS は application.js 11.9KB だけ。選んだ理由：全記事の頭に手描きの絵（クレジット「Annie Ruygt」）、題 Mackinac・本文 Fricolage Grotesque・等幅 Fragment Mono を自前で配る。事例集・受賞は確かめられなかった。
- **本文**：704px（英文で約80字）に 19px／30.4px・325・#4c4e67（白地 8.10:1）、段落の後 24px。SP 358px・16px／26px。リード .lead 20.5px／32.8px・500・#22183c。
- **見出し**：Mackinac 500。h1 PC 44px／55px・-1.1px、SP 30px。h2 30px／39.75px、h3 24px／31.8px・-0.6px（SP 20.5px）。上 64px（SP 56px）・下 28px。article は h2 0・h3 13（h1 の次が h3）。id は全部読める英語、# のリンク 24×24 を左の余白に opacity 0 → 見出しにかざすと .5。
- **本文より広い物**：コードと囲みは左右 32px（768px）、カバーの絵は 64px（832px・角 16px）。
- **注**：.right-sidenote。1280px 以上は left:100%・幅 240px・14.5px／23.2px・#676b89（5.20:1）、1024〜1279px は 160px、1024px 未満は「Sidenote: 」を頭に付けた角 16px・1px の線・内 24px の枠。article に5つ。
- **囲み**：#f5f3ff → #eef2ff の地、0 0 0 1px #8b5cf633 の線と淡い影、内 32px、16px／24px・rgba(40,25,80,.7)（5.70:1）、上下 48px。.note・.warning・.important も同じ型で色だけ替える。
- **記事の頭**：「READING TIME • 16 MIN」12px 600 と共有3つ（X・HN・Reddit）を 1px の罫でつなぐ → 題 → 絵（fetchpriority=high・width/height 無し）と右下のクレジット 12px #73739c → リード。PC は左の列に著者（40px の顔・名前・@）、右の列に「Next post ↑」「Previous post ↓」（17px・#8b5cf6 4.23:1）。日付は頭に無い。
- **コード**：地 #121226・角 16px・内 32px、Fragment Mono 16px／25.6px・白（18.42:1）。はじめから pre-wrap。右上 6px に 28×28 の「Wrap/Unwrap text」と「Copy to clipboard」、色は transparent でホバーで #9698b6。コピーの後 2秒「Copied!」。色づけは無し（long は SQL と16進）。
- **記事の終わり**：「PUBLISHED • JUN 2, 2025」12px 700・#9698b6（2.81:1）と共有 → 著者 64px（SP）→ 前後の2本。関連・購読の誘い・コメントは無い。
- **一覧**：地 #f5f3ff に白い紙 3列 432px・角 16px・内 32px・影 0 1px 4px rgba(52,20,169,.15)。絵 416×256 を -24px で紙の縁 8px まで出す・lazy・alt 空。BY の行 11px 600・大文字 → 題 22.4px／30.8px → 要約 17px line-clamp 3 → Read more（aria-hidden）。透明の a を inset:0 で全体リンク、名前は sr-only の「Read more」。ホバーで影 0 2px 8px #3414a959、focus-within で ring。カードに日付無し。トップ 213本・分類 97本を1ページ、トップの SP は 444px にはみ出す。主役はかざすと blur(64px) の紫の丸が scale .75 → 1・opacity 0 → .5（.15s）。
- **広告と同意**：広告0。/api/consent-scope に聞き、EEA・英国の入口なら帯と Consent Mode v2 denied、ログイン中は計測0、届かなければ何も読まない（posthog-consent.js のコメント「Fail CLOSED」）。CLS：article SP 0.1132、ほかは 0〜0.0456。
- **データと重さ**：記事は @graph の BlogPosting（wordCount・dateModified あり、日付は日だけ）・Person・BreadcrumbList。トップと分類は JSON-LD 0。ダークモード無し。重さ article 1.88MB（PC・SP 同じ・18件、うち計測 analytics.fly.io の gtag 585KB・gtm 327KB と posthog 246KB）、long 2.47MB、list PC 5.79MB・SP 3.14MB、top PC 9.80MB・SP 5.68MB。動きは .15s cubic-bezier(.4,0,.2,1) が 29回、reduced-motion は1規則。

### CyberAgent Developers Blog（https://developers.cyberagent.co.jp/blog/ ・2026-11-21 計測）
PC 1440×900 / SP 390×844、ja。見たページ：トップ（/blog/・14本×107ページ）、分類（/archives/category/engineer/）、ふつうの記事（/archives/67518/・h2 5・コード 0）、長い記事（/archives/67216/・Swift のコード5・図10・14,281px）。WordPress の OnePress に子テーマ onepress-child-20220324（child.css 2,480行）。選んだ理由：地の模様の帯に白い紙を重ねる記事と、大きいカード＋3列のリズム。事例集・受賞歴は確かめられなかった。
- **本文**：白い紙 960px の中に 800px（約47字）。16px／28.8px・字間 .05em・#333（白地 12.63:1）・段落の後 13.125px。根は html 14px で、本文だけ 1.1428rem。SP は紙の外と内で左右 40px ずつ取り 310px（約18字）。
- **見出し**：題 h1 PC 38px／57px・600・字間 .1em（SP 25px）。h2 24px・h3 20px・h4 18px・600（SP は h2 16px＝本文と同じ・h3 17.5px）。見出しの id 0、目次無し。
- **記事の頭**：題 → 「NOV 19,2026 WRITER: INTERNSHIP」12px・字間 1.5px・大文字（time に +09:00 付きの datetime）→ 分類 12px #2d8c3c 下線 → はてなブックマーク・X。SP は .byline を display:none で書き手が消える。アイキャッチは記事に出さず、更新日は無い。
- **コード**：pre は地 #e9e9e9・上下 20px、code.hljs は地 #000・#eaeaea（17.46:1）・12.25px／20.8px・内 12.25px・margin -20px。PC は左の 7.75px が切れて1字目が欠ける。white-space: pre-wrap で SP は折り返す。色づけは highlight.js 11.6.0 の Tomorrow Night Bright（6色とも黒地で 5.04〜11.61:1）、言語は class="language-swift" を書き手が付ける。コピー・言語名の帯は無い。行内のコードは 14px・#d81354 on #f2f2f2（4.53:1）・1px #ddd。
- **図**：figure 800px、figcaption 13px／17.55px。原寸 1746〜2560px の PNG（1枚 918〜1,519KB）、16枚中 7枚 lazy、width/height あり。
- **記事の終わり**：タグ（16px #2d8c3c）→ 書き手の箱（上 1px #a0a0a0・上下 40px・顔 100px・名前 22px）→ 前後の札（最大 730px に2つ・96px・記事の絵に rgba(0,0,0,.75)・角 10px）。片方が空で、「次の記事」の文字を display:none。関連・購読は無い。
- **一覧**：大きいカード 961×322（写真 633：文 328・題 24px／31.2px 700・3行）＋カード 305px 3列×2段（すき間 23／20px・写真 305×160・題 18px／23.4px）を2回で14本。サムネは 1024px の PNG を div の background-image（lazy・srcset 無し）。transform .6s を書いて :hover が無く、ホバーで何も変わらない。SP は2列 168px で題 12px・日付と分類と名前 10px。分類の白い札 186×48・角 10px、ページ送りは 40px の丸（いまは #2d8c3c）・/blog/all/page/2/。分類の一覧の h1 は文字を描いた PNG。
- **ヘッダーと動き**：白 96px（SP 52px）で固定しない。タグ・月別・カテゴリは Bootstrap 4 の button・aria-expanded、タグは「エンジニア / 142件」の3列 30件・Esc で閉じる・矢印 rotate 45→225deg・all .3s。窓の字は font-family: auto で明朝に落ちる。右下に固定の TOP（70×35・角 25px）。reduced-motion 0、:focus-visible 0。
- **広告と同意**：広告0・同意の窓なし。計測は gtag 2本（295KB）、記事だけ X・Facebook・はてなの部品（254KB）。CLS article PC 0.0196、long 0.0235。
- **データと重さ**：JSON-LD 0（4ページ）。og:image が 404（古い子テーマの道）、twitter:image は記事の絵。重さ PC top 5.89MB / list 5.69MB / article 2.02MB（全部込み 1,623KB・64件・14ホスト）/ long 8.91MB（SP 6.43MB）。全記事で MathJax 2.7.9・highlight.js 193KB、アイコンフォントは FontAwesome 4.4.0 と 4.7.0・ionicons の3つ。

### Josh W. Comeau（https://www.joshwcomeau.com/ ・2026-11-26 計測）
PC 1440×900 / SP 390×844、lang="en"、Next.js（App Router）。見たページ：トップ、分類 CSS（/css/・31本を1ページ）、ふつうの記事（/css/header-blockers/・h2 4・動画6・ライブエディタ2・高さ 10,681px）、長い記事（/css/interactive-guide-to-flexbox/・h2 10・h3 6・img 30・コード7・注記9・対話の部品24・高さ 37,293px／SP 45,986px）、分類 General（/blog/）。個人の技術ブログ。選んだ理由：本文の中で押して試す図・CSS だけのヘッダーの遮り・音の出るボタン・約70個の色の変数のダークモード。事例集・受賞歴は確かめられなかった。
- **組み**：article に grid 162.5｜686｜350｜162.5px（左右 32px）、SP 0｜358｜0。記事の頭は html の地 #c5eafc の空に題、雲の SVG で白の本文へ。
- **本文**：Wotfard 18px／27px（1.5）・#0a0c10（19.57:1）・段落の下 22.5px。1行 英語約70字。SP も 18px のまま。h2 32px／48px・700・#2c0b8e（13.59:1）・上 48 下 32。h3 24px／36px・#262d40。
- **リンク**：文字は本文の色・500・text-decoration なし。`box-shadow:0 1.5px 0 #4242fa`（primary・6.19:1）を下線に、ホバーで .2s で消す。box-decoration-break:clone。em は斜体にせず手書きの Sriracha。行内のコードは 0.9375em・地 #e8f1fc・角 3px。
- **記事の頭**：題 36px／54px・500（PC=SP）→「Filed under CSS on March 23rd, 2026. Last updated on May 5th, 2026.」16px、ラベルだけ斜体 #5a6072（空で 4.94:1）。SP は2行で「Mar 2026」と日を落とす。書き手・写真・リード・読む時間なし。`<time>` 0。
- **目次**：右 250px・sticky top 160px。題「Table of Contents」16px 大文字・字間 2px、h2 の項目 16px／24px・上 12px、h3 の項目 14px／21px・左 12px・上 4px。いまの節は style に color:var(--color-primary)（aria-current なし）。下に「いいね」のハート 48×40 と数。SP では幅 0 で消える。見出しは h2 id＝"the-core-concept"・中の a に "-1" つきの id、scroll-margin-top 112px、「#」の SVG を opacity .4s 遅れ .25s で出す。
- **ヘッダーの遮り**：ヘッダーは透明のまま、入れ物ごとに sticky top 0・z 2 の板（空の頭は #c5eafc の 92.5%→100% のグラデーション、本文は白）。板は入れ物の終わりで一緒に抜ける。JS なし。
- **部品**：コードは Shiki（--shiki-light／--shiki-dark を span ごと）・地 #e8f1fc・角 6px・左右 −32px で 750px・16px／25.6px。コピー 44×44 は sticky top 88px で付いてくるが opacity:0、箱のホバーか :focus-visible で 1（消えるのは 1秒後）。色 #DA0079 4.33:1・#AA00FF 4.43:1。注記は info #e8f1fc・warning #fbf4d0・success #ecf8f4、左右 −32px・内 24 32 24 29・左上を地の色の SVG で抜いた切り欠き、題 18px 600・本文 16px／24px。ライブエディタは Sandpack（article）と iframe lazy の4つ（long）。
- **記事の終わり**：「Last updated on」（h3・等幅 13px 斜体 #6c7693）と「# of hits」の7セグの数だけ。関連・次・前・書き手の紹介・共有は 0。足は雲の地にニュースレター（罠の checkbox つき）と日替わりのあいさつ。下まで送ると fixed 328×192 のマスコットの窓がニュースレターを勧める。
- **一覧**：地 #ebf4fa、h1 38px と「31 Articles」、白いカード 31（PC 2列 534px・SP 1列 343px・角 8px・内 25 32 27）。題は見出しでなく a 22px／33px・600、副題 17px #5a6072、抜粋 16px。Read more（tabindex -1・隠した「: 題」）の中の div でカード全体を押せる。写真・日付・ページ送り・`<main>` なし。トップは12本＋Show more（URL 変わらず、PC +576KB・SP +1,710KB）。
- **広告と同意**：他社の広告・同意の窓 0。解析は Fathom 4KB。セールの帯 44px #ffdf80（sticky・閉じられる）。CLS PC 0〜0.0021、SP 0。
- **データ**：JSON-LD 0（5ページ）、記事も og:type website、og:image 1280×675。RSS あり。ダークは html の data-color-mode と style の約70個の変数、cookie「saved-color-theme」でサーバーが書く。入れ替え 350ms cubic-bezier(.41,.1,.13,1)。地 #0d0f12・本文 15.31:1。最初から音あり（mp3 11種 268KB を押す前に読む）。
- **動き**：keyframes 76、reduced-motion no-preference 27・reduce 26。:hover 61 に (hover:hover) 8。:focus-visible 42。Wotfard-fallback に size-adjust 90%・ascent 93%・descent 18%、font-display:fallback。
- **重さ**：measure.js 展開後 PC top 5.27／list 6.07／article 24.48／long 12.57／all 3.00MB。転送（下まで）top 1,426KB・list 1,532KB・article 9,892KB（mp4 6本 7,077KB＝72%・autoplay・width/height なし）・long 2,326KB（unpkg の @babel/standalone 545KB）。トップと一覧は見えたリンクの ?_rsc= を先読み（トップを 2,200px 送ると +653KB）。

### Visional Engineering Blog（https://engineering.visional.inc/blog/ ・2026-11-29 計測）
PC 1440×900 / SP 390×844、ja-JP。見たページ：トップ（/blog/）、タグ一覧（/tags/backend/）、ふつうの記事（7,499字・コード3）、長い記事（16,411字・図12・表5・コード3、PC 21,760px）、コードの多い記事（コード6・表2）。Hugo＋Bootstrap 4.6.2、自前の CSS は main.css 209KB の後ろの約 24KB。
- **本文**：列 800px（中 768px）・16px／28px（1.75）・字間 .05em・palt（body に）で1行約45字。SP は 358px で約21字。段落の間 24px。地は記事の面 #1a1a1a に本文 #d9d9d9（12.33:1）・見出し #f2f2f2、ページは #000。書体は端末（Helvetica Neue → 游ゴシック）、日付・札・著者・目次の題・ページ送り・コードは Roboto Mono（Google Fonts）。
- **見出し**：h1 32px／48px（SP も同じ・3行）、h2 24px／36px・上 56px・下 28px・下線 1px #404040、h3 18px／27px・上 48px・下 8px。飛び先の余白は h2〜h4 の ::before に高さ 6rem・margin-top -6rem。
- **記事の頭**：アイキャッチを background-image にして、上に 日付（Mono 14px）→ 題 → 著者（顔 40px・Mono 16px）→ 札（右寄せ・点 10px）を白で。暗くする層が無く、SP で題が写真の明るい所にかかる。背景の写真は display:none の img（alt="dummy"・eager）で先に読ませる。更新日は無い。
- **目次**：本文の列の右 left:100%＋32px に 210px・sticky top 51px・高さ calc(100vh - 107px)。項目 13px／19.5px #808080・内 5px 0 5px 16px・左線 2px、いまは #f2f2f2＋線。題「目次」（Mono 12px・.1em）を押すと先頭へ。scroll を rAF でまとめ、箱の上端が 130px を越えた最後の見出しを active に、押すと scrollIntoView（reduced-motion で auto）＋replaceState。**1316px 未満では出ない**（SP・1280px とも目次 0）。::before の 6rem で箱の上端が字より 96px 上にあるため、押した節の次の項目が光る（3回中3回）。
- **コード**：Chroma の行番号つきの表、地 #404040・枠 1px #808080・角 3px・内 16px、Roboto Mono 14px／24.5px。色は Solarized のままで地に 1.93（コメント・行番号）〜3.28:1（文字列）、7色とも 4.5 未満。言語名・コピー無し、pre に tabindex=0。SP は lntable の中だけ横に送る。言語を書かないディレクトリの木が gdscript3 と推測された。行内コード #f2f2f2／#404040 9.26:1。
- **図・表**：図は padding-top の比率の箱に入れ、箱の max-width を min(1232px, calc(100vh / 比 * 0.8)) にして図の高さを画面の 80% までに（CLS 0）。図は元の PNG へのリンク・lazy・alt は図の中身を文で。キャプション 14px 中央 #808080（4.41:1）。表は Bootstrap .table で包む箱が無く、SP で文書の幅が 584px（long）・415px（code）に広がる。
- **記事の終わり**：共有（PC は目次の下に 26px のアイコン4つを縦に、SP は本文の後に横に。a の中が空で名前無し・コピーの「copied」は Mono 12px・1.3s cubic-bezier(.19,1,.22,1)）→ 著者の箱（内 32px・地 #404040・顔 70px・一言 12px）→「Related articles」（Mono 500＋右へ伸びる 1px）に記事ごとに違う関連3本 → 採用と X の2枚 → 白い帯にサービスのロゴ18個。次・前の記事は無い。
- **一覧**：12本ずつ・3列のカード（349×496）。画像 1000×525（題を焼き込んだ写真）を scale(1.2) で常に拡大、日付 Mono 14px、題 h6 16px／24px、要約 14px 3行、著者 40px、札 12px を右寄せ（事業の札12種は塗った点、ほかは 1px の輪）。ホバーは枠 #404040→#808080 .2s。ページ送りは /blog/page/2/ の本物の URL で 15ページ。トップは h1〜h5 が無く、題は alt の無い SVG。/tags/*/ は noindex。
- **動き**：トップと一覧の頭に p5.js（1,038KB）で150本（SP 125）×350点（SP 200）の線を毎フレーム、色相 0→360・明るさ 0→35%・t = Date.now()/80000。止めるのは document.hidden だけで、reduced-motion でも描き続ける。ヘッダーは題の間 top -60px（transition top .3s）。ほかは .2s ease-in-out の色と枠。
- **広告と同意**：広告・同意バナーとも0。CLS は記事 0、一覧 PC 0.0757（カードの img に寸法無し）。LCP は記事の頭の div で 632ms。
- **データと重さ**：JSON-LD 0（5ページとも）、og:image 600×314。ライトのテーマの CSS 約40規則と theme-toggle.js を全記事で読むのに、切り替えのボタンが HTML に無い（prefers-color-scheme も 0）。英語版のある記事だけ A／あ のつまみ。重さ：記事 1.91MB（SP 1.81）・long 2.53MB・code 1.73MB・トップ 3.23MB。全ページで MathJax 2.7.9（展開後 337KB、数式 0）・jQuery slim・bootstrap.min.js・X のアイコン1つのための Font Awesome（woff2 75KB）。

### Increment（https://increment.com/ ・2026-12-02 計測）
PC 1440×900 / SP 390×844。見たページ：号のトップ（/・第19号 Planning）、号の一覧（/frontend/・第13号の17本）、ふつうの記事（Planning for change with RFCs・h2 9・PC 10,121px）、コードの多い長い記事（A user’s guide to CSS variables・コード20・h2 12・PC 18,033px）、分野の一覧（/topics/）。Stripe が 2017年4月〜2021年11月に19号を出した技術誌。静的な書き出し（CSS 1本 40KB・JS 8KB・CloudFront）、絵は Contentful。選んだ理由：号ごとに色を1つ替える作りと、印刷の雑誌の組みを Web に移した本文。事例集・受賞歴は確かめられなかった。
- **号の色**：号ごとの CSS は 163B だけ（`body{--issueColor:#4c70b1;color:var(--issueColor)}` と ::selection を同じ色の 40%）。body の color を号の色にするので、currentColor を使う部品（記事の頭の下の 5px の罫・号の札の 1.5px の線・カードの線）が全部その色になる。19号で19色。#f2f2f2 で 4.5:1 に届くのは4色・3:1 は8色、Continue Reading の暗い地 #262626 では #29386a が 1.35:1。
- **本文**：列は 6列の格子の4列ぶん 64.44%（PC 818.8px・1行約81字）、Tiempos Text 18px／31.5px・#000 on #f2f2f2（18.76:1）、段落の間 20px。SP 344px・16px／28px・約40字。h2 Baton Turbo 400・34px／40.8px（SP 30px）・上 80px、h3 600・19px・大文字・字間 .1em、h4 14px .125em。本文の太字だけ Baton Turbo 600・103%。リンクは box-shadow 0 1.5px #989898、かざすと 3px #767676（.15s）。
- **左右に振る節**：本文の節（.ArticleLayout）を1つおきに .flipped にして本文の4列を右へ寄せ、h2 も margin-left 35.56% で一緒に動く（article 6節中3節）。空いた側 28.89%（367px）に、大きい引用（Baton 26〜30px／1.35・号の色・上下 inset 1.5px・内 40px）か、本文の中の札を float で置く。
- **本文の中の札（CrossReference）**：白い面 367×465・絵 16:9（sizes 300px）・「ALSO IN THIS ISSUE」14px 600 .125em・題 24px／28.8px 500・説明 15px #767676。article に4枚、同じ号か近い号の記事。img に alt が無い。
- **記事の頭**：全幅の絵（max-height 70vh、PC は w=2000 の PNG 1,656KB）→ 書き手（18px 600・字間 .15em・大文字・下 1.5px、押すと #authors へ smooth＋pushState、PC 85ms）→ 題 Tiempos Headline 700・50px／55px（SP 40px／44px）→ リード 22px／36.3px #595959｜右2列に「PART OF」と号の札 → 上下 100px の余白と 5px の号の色。**日付は画面に無い**（time 0、JSON-LD だけ "Tue, 09 Nov 2021 10:00:00 GMT"）。
- **目次**：無い。h2 の id も 0（long 18,033px・h2 12）。text-balancer（JS の二分探索で max-width を詰める）で題と h2 の行をそろえる。
- **コード**：白い箱・内 20px 30px 20px 60px、Input Mono Condensed 16.2px（90%）／1.65（SP 14.4px）。行番号は `pre:before{content:"1\A 2\A …50"}` の固定の文字を箱の高さで切るだけで #ccc（1.61:1）。色づけ（hljs の名前）#cd8bad 2.66・#8faf58 2.49・#e3934c 2.46・#6772e5 4.11（白地）。SP で 20本中14本が横送り、手がかり・コピー・言語名は無い。
- **記事の終わり**：灰 5px の罫 → About the author（写真 100×75・15px／24.75px #767676）→ Artwork by（絵の作者）｜Topics → 印刷版の帯（号の色の面・雑誌の切り抜きを canvas でマスク合成）→ メール → 暗い #262626 の Continue Reading（3列×3段＝9本、各カードに号の札）→ 19号の札。シェアは無い。
- **一覧**：号のページが一覧。大（絵 2列｜文 1列、左右交互）1 → 半分 2 → 3分の1 3 の6本の拍で19本、カードごとに上下 101px／100px と 1.5px #ccc の線。カードの上の 5px の線を scaleX(.25) で置き、かざすと .2s で 1 へ伸びて黒、離すと .4s で戻る。ページ送りは無い（号が単位）。
- **先読み**：`a.j-Preload` に mouseenter したときだけ link rel=prefetch を1本足し、URL を覚えて2度足さない（list で3本目にかざして1件）。下まで送っても通信は増えない。
- **広告と同意**：広告・同意の窓・外のタグとも 0。ホストは increment.com と images.ctfassets.net の2つ。絵は .u-Art の padding-top 56.25% の箱に absolute で入れ、CLS は PC top 0.0032・list 0.0039・記事 0（SP 0）。絵は 250ms 以内に届けば動かさず、遅れたものだけ opacity＋blur(10px) を .5s ease-out で外す。
- **データと重さ**：Article の JSON-LD（author 無し・日付が ISO でない・image の先頭に空白と &#x3D;）、canonical・og:url・mainEntityOfPage が http://localhost:3000、publisher の logo.png が 403、lang 無し、h1 が1ページに 20〜21（フッターの号の名前まで）。reduced-motion 0、:hover 33 に (hover:hover) 0。重さ PC top 9.39MB / list 2.71MB / article 4.04MB / long 1.98MB / topics 1.69MB（SP 3.64 / 2.04 / 2.60 / 1.94 / 1.69MB）、19〜24件。印刷版の帯の切り抜き 1,303KB＋マスク 123KB を全ページで読む（topics の 84%）。書体 woff2 は記事 232KB（4本 preload）。

### pixiv inside（https://inside.pixiv.blog/ ・2026-12-07 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類「技術」の一覧（/archive/category/技術・50本／ページ）、ふつうの記事（/2026/04/13/170000・BigQuery の ARRAY・h3 6・コード3・表3・PC 13,353px）、長い記事（/2026/05/11/170000・Self-Hosted Sentry・h3 11・コード7・PC 15,884px）。はてなブログ（Pro）の上に自前のテーマ（CSS 82KB・JS 54KB）を被せた技術・社内ブログ。
- **分類の色**：分類4つを色で固定し、頭のナビ（絵文字 24px ＋ 14px 800）・カードの [分類]（14px 700。[ ] は rgba(0,0,0,.08)）・記事の頭で繰り返す。技術 #0096fa・ビジネス #7056db・カルチャー・制度 #ffaf0f・イベント #ff7076。白地で 3.11・5.19・1.84・2.68:1。ナビのアイコンは文字の絵文字（工具・ネクタイ・星・旗）。
- **本文**：640px（約35字）、p 18px／36px・400、段落の間 32px。SP も 18px／36px（359px・約20字）。.entry-content を 16px・700 にして p だけ 18px・400 に戻すので、**箇条書き・目次・表が 16px（表 14.4px）の太字**になり、本文より強く見える。h2 を使わず h3 24px／36px（SP 22px）から、左に 4px #0096fa（角丸 2px）。見出しの前は 40px で同じ、後ろだけ h3+* 24px・h4+* 16px・h5/h6+* 8px。Noto Sans JP（Google Fonts 4太さ・CSS 448KB）、font-family の2番目に YakuHanJPs。
- **記事の頭**：パンくず 14px #0096fa → [技術]（左）と日付 12px #858585（右）→ 題 28px／44.8px（SP 24px／38.4px）→ 顔 28px ＋「Article by 名前」→ 64px あけてアイキャッチ 800×420・角丸 16px・影 0 0 12px rgba(0,0,0,.1)（SP は全幅・角丸なし）。更新日・リードは画面に無い。はてなの h1 は display:none にし、テーマの JS が DOMContentLoaded で分類・日付・書き手を並べ直す。
- **アイキャッチ**：記事ごとに作る題入りのテンプレート（青・桃・橙・緑・紺の地に道具の線画の模様、白い太字の題、透かしのロゴ）。一覧の枠は aspect-ratio:360/189・角丸 8px・上に rgba(0,0,0,.04) を重ねる。写真の記事と図の記事が同じ顔になる。
- **目次**：書き手が [:contents] を置いた記事だけ（article は有り・long は h3 11 でも無し）。枠 1px #dfe5e7・内 16px 16px 16px 32px・16px／32px 700 の下線つき。固定もいまの位置も無い。SP では高さ 642px（画面の76%）。
- **コード**：Monokai（#272822／#f8f8f2・13.94:1）14px／21px・内 14px 16px・角丸 8px・pre-wrap・class="code lang-sql"。**幅 672px で本文より左右 16px はみ出し、SP は画面の端から端まで（391px）**。言語ラベル・コピー無し。文中のコードは 14.4px 700 の赤 #f00・地 #f7f8f9（3.76:1）。
- **表**：14.4px／32px 700・枠 #dfe5e7・見出しの地 #f7f8f9。SP は 359px に押し込んで折り返す（横に送らない）。
- **記事の終わり**：書き手の札（本文に HTML で書き手が置く。顔は Slack の 512px の画像・紹介 12px・リンク先はトップ）→「関連記事 Related Articles」10枚。**10枚は技術の一覧の先頭10本と同じ記事・同じ順**。→ 採用の帯3枚 → フッター。次の記事・購読は無い。PC は右下（right 40・bottom 40）に縦書きのタグのピル 32×94 と X・Facebook 32px を固定、SP は記事の終わりに横並び。
- **節の見出し**：新着・関連・分類の頭で同じ形。和文 40px／64px 700（白い地で点線の背景画像を切る）・上に放射線の画像 112×48・下に Caveat 700 24px #0096fa の英字（New Articles・Related Articles・Tech Articles。CSS の content）。SP は 24px・18px。分類の頭には説明の1文 18px 500 を content で足す。
- **一覧**：12列の grid に span 3（4列）・列の間 32px・行の間 64px・左右 64px、SP 1列。カードはアイキャッチ → [分類] → 題 18px／28px 500 → 日付 12px #9aa5ab（2.52:1）→ タグのピル 12px。50本／ページ・次は ?page=2（rel="next"）。カードの題が h1 で、一覧に h1 が50個。公開30日以内（2592e6 ms）のカードに JS が赤い斜めの「NEW」の帯（64×64 の SVG）を付ける（トップと関連記事）。
- **一覧の画像**：HTML は 500×500 の切り抜き（cdn.image.st-hatena.com）だが、JS（replaceThumbToOriginalImageOnArchive）が style の URL から元の画像の URL を取り出して差し替える。50枚で 28.6MB、**一覧 30.93MB**（PC・SP 同じ）。トップの「もっと見る」（/archive）は PC +14.0MB・SP +18.9MB。
- **トップ**：分類「ManualArticle」の3本を、大1枚（976×563）と右2枚（304×160）に。JS が Fisher–Yates で並べ替え、順番と時刻を localStorage に残して24時間は同じ順で出す。新着12枚 → #333・640px・角丸 32px・16px／48px の「もっと見る」→ タグの雲 26個（件数つき）→ 採用の帯 → フッター（#f5f5f5）。
- **頭と動き**：頭は position:fixed の 110px（SP 40px）。下へ送ると .is-hide-header で top:-110px（transition .3s・scroll の listener）、上へ戻すと出る。**#content を opacity:0 にして DOMContentLoaded で 1 にする（.5s）ので、JS を切ると本文が出ず、FCP が DOMContentLoaded とほぼ同じ**（article PC 2,000／2,067ms）。keyframes・prefers-reduced-motion は 0。
- **広告と同意**：広告・同意の窓とも無い。GTM・GA は同意を待たずに読む（解析タグ込みの記事 10.70MB のうち GTM 4.16MB）。
- **データと重さ**：Article の JSON-LD に author が無く、description が本文の頭（目次の文字の羅列）。og:type が article と website の2つ。h1 が2つ（1つは非表示）・h2 を飛ばして h3。ダークモード無し。重さ（解析タグを除く・展開後）top PC 10.48MB／SP 9.88MB、list 30.93MB、記事 5.54MB／4.85MB、長い記事 4.45MB。LCP 記事 2.57秒（アイキャッチ）、CLS PC 0.005・SP 記事 0.124。

### Zenn（https://zenn.dev/ ・2026-12-11 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、トピック「TypeScript」の一覧（/topics/typescript）、Publication の記事（Progate Tech Blog・h2 10・h3 11・リンクカード 28・mermaid 2・PC 13,723px）、コードの多い長い記事（DRESS CODE TECH BLOG・コード8・表1・図3・PC 20,983px／SP 28,088px）。書き手は多いが、記事のページは場が1つの CSS（.znc）で組む。
- **記事のアイコン**：書き手が記事ごとに絵文字を1つ選び、一覧は 92×92px・角 14px・白の枠に 42px、記事の頭は 75px。Twemoji の画像と端末の絵文字を `body[data-use-twemoji=true]` で切り替える。写真の無い技術記事でも一覧に目印ができる。
- **本文**：白い紙の内側 708px（SP 360px）、16px／30.4px（1.9）・#000000d1（13.58:1）、段落の間 `p+p{margin-top:1.5em}`、見出しの直後だけ `h2+p{margin-top:.3em}`。h2 24px（1.5em・SP 1.4em）に 1px #d6e3ed の下線・上 2.3em、h3 20.8px（1.3em・SP 1.2em）、li 1.7。1行 約44字。書体は端末の書体、英字のタブだけ Inter 600/700（35KB）。
- **記事の頭**：地 #edf2f7 に中央で 絵文字 → 題 33px／49.5px 700（SP 24px、最大 780px・左そろえ）→「2026/12/09に公開」14px #65717b。書き手・トピックは頭に置かず、トピックの札は紙の一行目、書き手は右の柱。time は ISO＋時差。
- **目次**：右の柱 300px（sticky top 24px）。h2 12px・h3 8px の点を 2px #e0efff の線でつなぎ、いまの節の点を #0f83fd（h3 にいるときは親の h2 も）。見出しの上端が画面の上 0〜60px に来ると切り替わる。押すと一気に飛び、見出しは上から 62px に止まる。SP は帯の右「目次」から 350px の窓、一番上に「↑ ページトップへ」。
- **コード**：shiki github-dark（地 #151e2c、#e1e4e8 で 13.13:1）、.9em・内 1.1rem、SP .85em。ファイル名の札 #323e52・12px・内 6px 12px 20px・角 4px 4px 0 0 を margin-bottom −16px で潜らせ、pre の左上の角だけ 0。コピー（19px）と「右端で折り返す」は opacity 0 で、箱にホバーしたときだけ 1（:focus の規則なし）。
- **部品**：`:::message` は地 #fff6e4・角 4px・左に 1.4rem の丸、alert は #fff0f0。`:::details` は 1px の枠・角 14px、開くと #f1f5f9。画像の直後の `*文*` をキャプション（中央・.92em・#65717b）。表は table 自身を `display:block;overflow:auto`（包む div 無し）、15.2px／1.5・セル 8px。
- **一覧**：カード＝絵文字の枠 92px＋題 16.8px／1.5 700 を `-webkit-line-clamp:3; max-height:4.55em` で3行まで＋書き手 24px の顔・名前 12px・日付といいね 11.5px Arial #8f9faa（2.72:1）。題は :visited で #4b4f52。2列の間 52px／32px、SP 1列。並べ替え Trending／Alltime／Recent、ページ送りは「次のページへ→」で `?order=daily&page=2`。
- **記事の終わり**：Publication の固定文（#ecf5ff）→ いいね・ブックマーク 50px → 「この記事の著者に直接聞けます」（質問・Web会議、非公開）→ 書き手（顔 80px）→ Publication → バッジを贈る → Discussion → 関連性が高い記事 → 人気の記事。次の1本まで本文の終わりから約 1,900px（long・PC）。
- **テーマ**：ライト／ダーク（`data-theme="dark-blue"`、地 #081d35・本文 #ecf5ff 15.41:1）／システムの3択を localStorage に。prefers-color-scheme の CSS は 0。
- **広告と同意**：どちらも 0。外のタグは GTM・GA4 の 396KB。
- **データと重さ**：JSON-LD 0（4ページ）。og:image は Cloudinary の URL に題・書き手・顔を書いて焼く。記事の転送 2,690KB（mermaid 848KB を図のある記事だけ unpkg から）、long 2,165KB。リンクカードは 1枚ずつ iframe（Next.js の JS 235KB を毎回展開、measure.js の展開後 11.1MB）で、150px で置いて SP で 122px に縮み、article の SP CLS 0.368。トップに h1 無し・記事の題が h2・区画が h3。reduced-motion 0。

### ICS MEDIA（https://ics.media/ ・2026-12-15 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類「フロントエンジニア」の一覧（/entry/category/frontend/）、記事（CSS border-shape 入門・デモの iframe 6・コード 13・PC 18,350px）、コードの長い記事（Jotai・コード 15・図 PNG 4・PC 18,666px）。株式会社ICS の自社メディア。Nuxt を S3＋CloudFront で配る（HTML も max-age=600）。
- **本文**：幅 720px（SP 358px）、16px／32px（`.article:lang(ja){line-height:200%}`）・#404040 を地 #eff2f5 の上で 9.23:1、段落の上下 16px。1行 約45字。節 h3 は 32px／40px・400・字間 .025em・上 3em（96px）・下に `::after` の 1px 罫（SP 24px／30px・上 72px）、小節 h4 24px／32px。題は h2（記事の頭）で、本文の節は h3 から。本文に h1・h6 を書くと赤地に「(この見出しレベルはサポートされてません)」と出す CSS がある。太字は下 .46em の #fff996（ダーク #7a0099）。本文の p は `word-break:normal`（目次・札・関連は auto-phrase）。
- **記事の頭**：アイキャッチ 1280:512 を中央 1080×432、左右は同じ画像を幅 2160 で `filter:brightness(1.25) blur(64px)` にして延ばす（SP は 1280:720）→ 題 32px／48px 700・中央・palt・字間 .005em（SP `font-size:5vw`）→ 日付と著者 12.8px #606060「12月4日 公開 / 株式会社 ICS 岩間 日菜」（今年は年を省き、去年より前は「2025年4月10日 更新」）→ タグ 12px・枠 1px・角 6px → 共有 44×44 の4つ。PC は左に 64px の丸を3つ sticky。リードの部品は無く、目次の最初が「冒頭」。
- **目次**：PC は右 328px・sticky top 64px・白・角 8px・12px／18px 700 #606060。1px の線路に 6px の点、いまの節に主の色 #3223b3 の点を `scroll-target-group:auto`＋`a:target-current{anchor-name:--current-headline}`＋`top:anchor(50%)`（transition top .25s）で CSS だけで置く。SP は帯のボタンからダイアログ（幅 min(100vw−16px,460px)・14px・点 10px）、translate 0 −48px → 0 を 1s の `linear()` のばね。開くまで 718ms・0KB（flow）。
- **コード**：白地（ダーク #282c34）・角 5px・14.4px／21.6px（SP 12.8px・左右 −1rem で端まで）・内 36px 20px 20px。言語の札は `code::before{content:"HTML"}` 10px・#404040 地・角 999px・top 10px left 12px。右上にいつもコピー 32×32・角 6px、押すと緑 #2e7d32 のチェック。highlight.js、ライト #a626a4／#2f612f、ダークは One Dark。
- **部品**：図の代わりに ics-creative.github.io の動くサンプルを iframe 720×630・720×405（lazy）で埋め、下に「サンプルを別ウインドウで開く」「コードを確認する」。画像 720×405 は PC で zoom-in → ダイアログで拡大（View Transition popup-image .3s）、SP は 100vw。内部リンクに触れると `interestfor`＋`popover="hint"` で 362×362 の記事の札（絵・題 16px／32px・説明 3行）。別窓のリンクに矢印の SVG。
- **記事の終わり**：Google の「優先するソース」の誘い → ＼SNSでシェアしよう／（64px の丸 3つ・tooltip は @starting-style）→ 著者（丸 64px・名前 20px／35px・「この担当の記事一覧」）→ 採用の札 → 関連記事 9本を 3列（339×135）。
- **一覧**：3列 339px・間 48／32（SP 2列 171px・間 16）。サムネイル 1280:512 の __480（320×128）・角 6px・ホバーで内側 2px の主の色の枠と `eyecatch_preview.mp4`（preload none）。題 18px／27px（SP 14px／21px）、添え書き 12px #606060（日付・著者・♥）。新着／人気の二つ割り（58×37）と「もっと見る（あと97記事）」。人気へ切り替え +240KB（PC）。
- **ダークモード**：OS に合わせる（lightningcss の light-dark）。地 #202020・本文 #d0d0d0・リンク #90caf9・主 #7e70fe。theme-color 2つ。手で切り替えるボタンは無い。
- **広告と同意**：広告 0、同意バナー 0。GTM・GA4 が記事の転送の 17%（496KB）。
- **データと重さ**：BlogPosting（author は Organization「株式会社ICS」、image は相対 URL、日付だけ）、og:type website、og:video にプレビュー動画。`<link rel="alternate" type="text/markdown" href="/entry/261204/index.md">`（16,582 バイト）と llms.txt、robots.txt に `Content-Signal: ai-train=no`。記事の転送 下まで 2,904KB・153件（SP 2,965KB）、long 2,350KB、一覧 1,901KB、トップ 4,199KB（展開後 26.32MB・YouTube の iframe 5本で JS 18.6MB）。本文に Web フォントを読まない（端末の書体の並び＋BIZ UDPGothic）。AMP の v0.js 278KB を AMP でないページで読む。
- **inspect（記事）**：FAIL 0／WARN 12。本文のリンク #1976d2 が地の上で 4.10:1、本文の途中折り返し SP 52か所、SP の分類の帯 10px。

### GMO Developers（https://developers.gmo.jp/ ・2026-12-19 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類「フロントエンド」の一覧（/category/technology/front_end/・26本を10本ずつ）、記事（AI対応のビジュアルエディターを作る・図 10・動画 2・PC 12,729px）、長い記事（WebSocket と SSE・コード 3・Speaker Deck 1・18,585px）。GMOインターネットグループの技術・デザインの発信サイト。WordPress の自作テーマ（Theme Name: developers）、目次は Easy Table of Contents、コードは Highlighting Code Block。
- **本文**：列 707px（右の列 280px・間 53px）、18px／36px・weight 300・#333（12.63:1）、段落 上 30px・下 18px。1行 約39字。SP は 13px／26px（PC の 72%）。h2 24px／36px 700・上 80px 下 60px、下に 2px #ebebeb と主の色 #005bab の 60px（SP 18px）。h3 22px／33px・左に 2px×30px の #005bab（SP 16px）。リンク #0087d5・下線なし（3.87:1）。Web フォント 0（ヒラギノ・メイリオの並び）。
- **記事の頭**：上 80px → 分類 20px 700 #666 と右寄せの公開日・更新日 14px → 題 h1 34px／57.8px（SP 20px）→ 札 7（12px・枠 1px #ccc、分類はフォルダ・タグは札の印）→ アイキャッチ 1040×585。Advent Calendar 2026 の記事は同じ模様の枠と題のアイキャッチ。著者は頭に無い。本文の列の先頭に共有 30px の丸 4つ。
- **リード**：括弧の枠。`border:4px solid #ebebeb; padding:40px 46px` に、`::before`・`::after` で白の 4px の帯を左右 46px 残して上下に重ね、四隅だけを残す。16px／24px（SP の p 12px）。同じ作りをトップのスライドの札（#333 の 4px）にも使う。
- **目次**：リードの後・本文の列の中。題 24px、下に 2px #ebebeb と 60px の主の色。項目 16px／19px（SP 12px）・頭に #005bab の 15px の丸と白い矢印。固定しない・いまの節なし・題を押しても畳まれない。押すと 0ms で飛び、h2 の上端が −4px で PC の固定の帯 29px の下に字が隠れる。
- **部品**：図の説明 14px／21px・頭に CSS の三角。図はホバーで opacity .7、押すと rgba(0,0,0,.7) の窓（.25s ease-out・max 80%）、地を押すと閉じ、Esc では閉じない。コードは 14px／21px・地 #f8f6f6・角 3px・行番号 #999・左 48.25px、言語の札は出さず、コピー 31.5px は opacity 0 でホバーのときだけ。
- **記事の終わり**：（グループ内の記事のブログカード）→ ブログの著者欄（枠 1px #ebebeb・内 40px・名前 18px・紹介 16px／32px）→ 採用情報 → 関連記事 6本（212px の3列×2・題 16px／24px）。次の記事・連載の前後は無い。
- **一覧**：題「フロントエンド の記事一覧」34px #005bab、右に「縦並び／格子」の切り替え 25×22（PC だけ、80ms・0KB）。縦並びは写真 312×175＋題 22px／33px 300＋説明 3行＋札＋日付 12px #999。ページ送りは本物の URL（/page/2/）、いまの 14px #005bab・ほかは 13px #ccc（1.61:1）。トップは 580px のスライド（中央 936×528・背景は同じ画像の blur 20px・5秒）→ NEW 6本 → グループ各社のブログの新着 → EVENT → CATEGORY（件数つき）。
- **動き**：札の写真 scale(1.2) を `transition:1s all`（14か所）、ボタン all .2s。:hover 61 に (hover:hover) 0、keyframes 0、reduced-motion 0。`transition:opaity`（2）と `@media(min-width: 767px 1)`（12）の書き損じ。
- **広告と同意**：他社の広告 0・同意バナー 0。採用の札とグループのセキュリティの案内。PC はグループ共通の帯 29px を固定。CLS PC 0.020・SP 0.004〜0.012。
- **データと重さ**：JSON-LD 0（4ページ）、og:type website、一覧の title に分類名なし、メガメニューに空の h2 が7つ（h1 より前）。記事 7.39MB（解析を除く・93件、全部込み 10.4MB）の 86% が JPEG・PNG（webp 0・srcset 3／23）、long 6.14MB、一覧 3.87MB、トップ 5.96MB。HTML 323KB。トップで JS のエラー（exports is not defined）。
- **inspect（トップ）**：FAIL 1（pageerror）／WARN 10。#999 の日付 2.85:1、単語の途中の折り返し PC 14か所。

### KINTO Tech Blog（https://blog.kinto-technologies.com/ ・2026-12-23 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（記事件数：604件）、2ページ目の一覧（/page/2/）、記事（AIポン出しPR・h3 7・PC 11,267px）、長い記事（tomono のモノレポ化・h3＋h4 34・表・コード・PC 20,145px）。KINTOテクノロジーズの技術ブログ。Next.js の自前、Tailwind、本文は zenn-content-css（.znc）。
- **本文**：列 902〜973px（右の目次 lg:w-1/4 で記事ごとに変わる）、18px／34.2px（1.9）・#2c353b（12.5:1）、段落の下 24px。1行 約50〜54字（SP 358px で約19字）。本文の節は h3 27.9px／45.3px 700（1.55em）、小節 h4 24.3px（1.35em）で、本文に h2 が無い。リンク #0f83fd・下線なし（3.69:1、Zenn と同じ）。インラインコード 15.3px・#edf2f7。Web フォント 0（ui-sans-serif, system-ui）。
- **記事の頭**：パンくず 14px → 日付「December 22, 2026」16px と「約8分で読めます」→ 札 1（#e5e7eb の丸）→ 題 h1 36px／40px 700（SP 24px／36px）→ 顔 28px＋名前 14px → 表紙の絵 16:9（cover.png 599KB）→ 要約の箱。更新日は画面に無く、dateModified＝datePublished。
- **要約の箱**：地 #f9fafb・1px #e5e7eb・角 8px・内 12px。「要約を聴く」（Web Speech API・ja-JP、要約を文に切って順に話す）・再生速度 遅い 1／普通 1.2／速い 1.4（aria-pressed、localStorage「listen-summary-rate」、既定 1.2）・「AI が生成した要約です。正確な内容は本文をご確認ください。」12px・details「要約を読む」14px。一覧のカードにも高さ 24px の「要約」（aria-label「「題」の要約を聴く」→「…読み上げを停止」）で、/page-data/summaries/{slug}.json を押したときに読む。
- **目次**：右の aside の div が sticky top 128px、「目次 / Index」24px 600、項目 14px／20px・下 16px。long は h3・h4 の 34項目を字下げなしで1列（max-height 75vh）。いまの節は最初の項目が太字のまま動かない。飛ぶと smooth 約1秒・scroll-padding-top 80px で、帯 96px の下に 16px 隠れる。1024px 未満は SP 用の開閉ごと aside が hidden で、目次 0。
- **進み具合と帯**：帯 sticky・PC 96px／SP 62px・drop-shadow-xl。SP は下へ送ると translateY(−62px)、戻すと出る（300ms）。帯の下に .progress-bar 8px・#00708d（5.67:1）・scaleX（transition 0s）で、ページ全体の高さで割る。
- **部品**：shiki github-dark・地 #151e2c（13.13:1）・角 4px・16.2px／30.78px（SP 15.3px）・内 17.6px。表 17.1px・th 地 #f3f4f6・1px #e5e7eb・内 8px。脚注は section.footnotes「脚注」＋↩︎。図は PNG（figcaption 0）と SVG 242KB。
- **記事の終わり**：脚注 → 共有 4（32px）→ 関連記事 | Related Posts 6枚（一覧と同じカード、2022〜2026年と英語の記事が混ざる）→ We are hiring! 2 → Follow Us。著者の紹介・前後の記事は無い。
- **一覧**：カード 293×367px・3列・間 24px。上に顔 28px＋名前＋札＋「要約」、絵 1280×720、文字の箱 156px 固定（題 16px／24px 700 を2行・説明 14px #4b5563 を3行・日付 12px 右）。9本ずつ 68ページ（48px の四角）。右の列にイベント（Swiper・reduced-motion で止まる）・検索欄 256×53・札 24。札は button・aria-pressed で /?category=Frontend（26件）、「記事件数：○件」。言葉は「Kotlin」で 40件、札と重ねて 0件なら「検索結果がありません」。
- **テーマ**：hidden の `<select id="theme-selector">` と `:root:has(#theme-selector [value=dark]:checked)` で --primary-color・--color-50〜900 を差し替え（System は prefers-color-scheme、localStorage「theme-current」）。Dark 地 #0a0a0a・本文 #a3a3a3（7.85:1）、ロゴは filter: invert(var(--blog-header-logo-invert))。Sakura は地 #fdf2f8・本文 #db2777（4.21:1）・題 #f472b6（2.43:1）と花びら 46枚（top・left の keyframes・reduced-motion で止まらない）。
- **広告と同意**：どちらも 0。GTM・GA4 890KB。SP の article の CLS 0。
- **データと重さ**：BlogPosting（author は Person の name と /authors/{uuid}/、inLanguage ja）＋BreadcrumbList（2段目 /?category=）。og:image 960×540 PNG。トップ 11.06MB（PC＝SP・78件）の 70% が /search-index/ja.json（展開 7.98MB・転送 2.21MB・max-age=0）を一覧の度に。list 11.10MB、article 2.28MB（SP 2.06MB）、long 1.82MB（SP 1.55MB）。画面に入ったカードの _next/data を先読み。
- **inspect（トップ）**：FAIL 1（最初の3画面の枠線 43）／WARN 14。単語の途中の折り返し PC 21・SP 12か所、SP の説明 14px、書体の指定なし。

### PFN Blog（https://www.preferred.jp/ja/blog ・2026-12-27 計測）
PC 1440×900 / SP 390×844。見たページ：ブログのトップ（3つの棚）、テクノロジーの一覧（/ja/blog/tech、61ページ）、記事（DRANET の IPAM・h2 5・h3 12・h4 5・図10・コード4・表2・PC 19,516px）、図の記事（train loss と翻訳スコア・h2 6・h3 7・図3・表3・PC 10,103px）。Preferred Networks の会社のサイトの中のブログ。Next.js（App Router）・CMS は Kuroco・Tailwind v4・Splide・Mantine。
- **本文**：.wysiwyg-body.blog-body が記事の列 1000px いっぱい（x=220）。16px／32px（2.0）・字間 .05em（.8px）・#333（12.63:1）・palt。1行 約59字（SP 358px・15px／30px で約20字）。段落の後 36px。h2 28px／42px 700・上 40px・下 20px、h3 24px・上 32px、h4 20px・上 26px（SP は 24・21・18px）。SP は題 h1 24px と h2 24px が同じ大きさ。リンクは #333 のまま下線 1px・offset 2px、かざすと #1a4aff で下線が消える .2s、:focus は outline:none。リストの li の下 21px。
- **記事の頭**：パンくず 12px #90a1b9（2.63:1）→ 日付 time 16px（不透明度 .7）→ 分類の札（16px #1a4aff・1px の輪・全丸・内 4px 10px）＋#タグ3（16px #1a4aff・線なし）→ 題 h1 30px／45px 500・字間 1.5px（SP 24px／36px）→ 著者名 18px 500（顔なし）。間 16px、本文の前 40px。アイキャッチ・リード・読む時間・更新日は画面に無い。
- **目次**：無い。h2・h3 の id は全部 ""（記事 17・図の記事 13）。進み具合の線も無い。頭は fixed 84px（SP 88px）で隠れない。
- **部品**：コードは CMS が `<pre><pre><code class="hljs language-yaml">` と2重に書き出し、地 #1e293b・字 #e2e8f0（11.87:1）・角 8px・余白 13px＋13px。Courier New 14px／22.4px（SP 13px・内 16px・white-space:pre-wrap で YAML の字下げが折り返しで崩れる）。highlight.js の GitHub Dark の色（attr #79c0ff 7.52:1・string #a5d6ff・bullet #f2cc60）。コピー・言語名は無い。文中のコード #dc2626／#f1f5f9（4.41:1）・1px #e2e8f0。図は figure 上下 21px・img に width／height（元の大きさ）・縦長は 600px、figcaption 14px／25.2px #64748b（4.76:1）で「図1: …」を書き手が書く。alt は図の言っていることを文で（alt 無し 0）。図の凡例は色と線種の両方。表は .table-scroll で包み、上の罫と行の下だけ 1px rgba(0,0,0,.2)、th 500、768px 以下で tbody に min-width 600px。
- **記事の終わり**：上 80px に「‹ テクノロジー一覧へ」20px（255×48px）1つだけ → 会社共通の採用の帯（写真＋紺のグラデーション、角 16px）→ 問い合わせの帯 → 足 927px。著者紹介・関連・前後・共有・購読は無い。
- **一覧**：灰の面（#f7f7f8・1px rgba(0,0,0,.1)・角 16px）に、分類18個を四角の印（18px の SVG・#45556c／選択 #1a4aff）で並べ、下にキーワード欄（270px・下線 1px #90a1b9・placeholder を #000 で・label 無し）。四角なのに1つしか選べず、押すと URL が /ja/blog/tech/compiler に（84ms で反応・+144KB）、2つ目で /robotics に替わる。言葉は ?s=LLM（14ページ、ページ送りは /page/2?s=LLM で持ち越す）、当たらないと「該当する記事が見つかりませんでした。」の1文。SP は「絞り込む」356×72px（紺のグラデーション）の中に畳む。カード 373px・3列・間 40px・9本ずつ・61ページ（544本）。絵の箱 aspect-ratio 373/240・角 8px・地 #e9e9eb・cover・lazy、絵の無い記事は会社のロゴの絵。日付と札「tech」→ 題 18px／27px 500 → 顔 56px＋名前 18px。絵と題が別々の a。ページ送り 32×32px・角 4px。
- **トップ**：題「PFN Blog」60px／78px 400 を linear-gradient(160deg,#010947,#0043af 51%,#0046ff) で文字に切り抜く（SP 48px）→ 説明1行 → 棚の切り替え3つ（同じ灰の面・内 40px 60px、button で URL を変えずにその棚へスクロール）→ 棚ごとに 題 48px・説明・「…をもっと見る ›」288×56px #1a4aff・Splide のカルーセル（PC 3枚ずつ・点 10px・自動で送らない・transform .4s cubic-bezier(.25,1,.5,1)）。ビジネス・カルチャー8本・テクノロジー9本・ランチタイムトーク（代表の紹介とメールマガジン、Vol.84〜82）。
- **広告と同意**：広告 0。自前の cookie-consent（cdn.preferred.tech）の白い帯が下に重なる。PC 1440×212px（24%）、SP 390×446px（53%）。ボタン 30px の高さ・「拒否」無し（× で閉じる）。CLS：トップ PC 0.0017・SP 0.0561、記事 PC 0.0029・SP 0.0127。
- **データと重さ**：記事は @graph に WebSite・ImageObject・WebPage・BlogPosting・Person・Organization（author は Person の配列と worksFor）。BreadcrumbList 無し。og:image と ImageObject の url が S3 の署名つき URL（X-Amz-Expires=604800・7日で切れる）。og:description は全記事共通。トップ・一覧の JSON-LD 0。HTML は no-store。重さ：トップ 10.25MB（SP 10.34）・一覧 9.92MB の 66% はカード1枚の動く GIF 6,766KB（_next/image を通すが GIF は変換されない）。記事 4.02MB・図の記事 4.12MB。全ページの CSS 1,002KB のうち約931KB は Mantine の CSS に base64 で埋め込んだ Inter 4本・JetBrains Mono 3本で、ブログでは描かない。図の記事の HTML 1,260KB は図3枚を base64 で入れ、RSC の payload にもう一度入る（約827KB）。Noto Sans JP は next/font で 400・500・700 を各124の unicode-range に分け、記事で 951KB。
- **inspect（トップ）**：FAIL 2（グラデーションの文字 5か所、PC・SP）／WARN 15。パンくず 2.63:1、変な所の折り返し PC 10・SP 11か所、最初の画面の説明 83字。本文 18px（PC）・13px 未満 0%。

### LIGブログ（テクノロジー）（https://liginc.co.jp/blog ・2026-12-31 計測）
PC 1440×900 / SP 390×844。見たページ：ブログのトップ（/blog）、テクノロジーの一覧（/technology、48ページ）、記事（新卒の WordPress→microCMS 移行・h2 5・h3 7・PC 17,378px）、長い記事（Cloudflare OS の検証・h2 4・h3 11・コード 11・画像 40・表 3・PC 33,430px）。Web制作会社 LIG のブログ。WordPress（テーマ ligblog2022）・Tailwind・jQuery・Barba.js・highlight.js・Table of Contents Plus。
- **本文**：.single-page-content 768px（x=336）。18.432px／36.864px（2.0）・#424242（#f7f7f7 で 9.38:1）・字間なし・段落の後 18.432px。1行 約41字。根の字を画面の幅の 1/60 にしていて（1440px で 24px）、列も伸び縮みする（1920px 1,024px・1280px 683px）。1024px では本文が 12.288px まで下がる。h2 40.919px／53.19px 700・字間 1.64px・上 88px 下 24px（題 45.6px の 90%）、h3 32.809px・上 67.6px。見出しに罫も帯も無い。SP は本文 15px／30px・h2 27px・h3 24px。強調は strong の中の span.marker-yellow：linear-gradient(transparent 60%, #ffff8e 0)（字の下 40% が黄色、9.55:1）。リンク a.link #44b0b0（2.43:1）・下線 offset 2px・かざすと下線が消える。
- **記事の頭**：パンくず 14px 700 #bbb（1.79:1）→ 題 h1 45.6px／59.28px 600・字間 .96px・上 62px → 顔 30px＋名前と日付 13px #7e7e7e（3.79:1）→ 小分類の札（40px の高さ・15px 700・#ececec・角 4px）と右に大分類「Technology ●」（1px の枠・#44b0b0 の点）→ アイキャッチ 768×512・角 8px。SP だけアイキャッチを題の上に置く（y=106）。更新日・読む時間は画面に無い。
- **目次**：本文の頭（最初の2段落の後）に #ececec・角 8px・内 27px 40px の面。題「目次 [閉じる]」24px 700（「閉じる」#44b0b0 2.20:1・p に cursor:pointer で button でない）、h2 18.432px #424242・h3 は左 20px #6e6e6e（4.32:1）、h2 の組ごとに 1px の罫。閉じると 774px → 102px。押すと JS で約1.2秒なめらかに送り（100ms ごと 1,733→3,719→5,814→6,789→7,061）、見出しは PC で画面の上から 269px に止まる。URL に # を残さない。id は h2 の中の span に「i」「i-2」。固定しない・いまの節を示さない。
- **部品**：コードは div.codeBlock-snippet（角 10px）＝帯 header #2a2a2a（内 16px 38.4px・左にラベル span.language 16px #919191 4.55:1、右に button.copy-btn「Copy」→「Copied!」約2.5秒）＋ section（内 38px 38.4px 32px・地 #1d1f21）。pre 14.93px／22.39px・ui-monospace・#c5c8c6（9.80:1）・white-space:pre-wrap（SP 12.15px）。ラベルは書き手が書く（「プロンプト」「bash」）が、色づけは highlight.js（tomorrow-night）の自動判定で、長い記事の11箱は bash 1・nginx 3・makefile 1・sql 1・applescript 3・判定なし 2（make の出力が nginx、日本語のプロンプトが applescript）。表は th #f3f3f3 700・内 22px 20.3px、列の間に左の 1px #e1e1e1 だけ（SP th 14px・表 12.45px）。本文の画像は19枚とも width・height、4枚目から lazy、alt は中身の言葉。本文の途中に h4「AD」＋自社講座の絵。
- **記事の終わり**：本文の最後に新卒採用の箱（橙の帯のボタン）→ 札 → 共有の数（はてな・feedly・Pinterest）→ 著者の面（#ececec・角 8px・内 38px 38.4px 32px・顔 60px・「Engineer / 名前」・「このメンバーの記事をもっと読む」・紹介文）→ 連載名「LIG新卒ブログ【2026】 | 18 articles」15px → 前後の2本（1px の枠・角 4px・← →）→ h3「Recommend」40px／60px 700・字間 -1.2px＋「おすすめ記事」＋4本（同じ連載）→ 写真の入口3つ → 「Contact Us」の大きな字 → 足。送ると下に fixed の相談の帯（PC 1440×83px 白・SP #393939）が出て最後まで残る。
- **一覧**：行 a 936×281・上 1px rgba(47,47,47,.1)・上 30px。絵の箱 360×240（padding-bottom 66.67%・角 4px）、題 20px／32px 500・字間 .8px、顔 30px＋名前と日付 13px。1ページ20本。SP は2列の格子（172px・絵 110px・題 13px／19.5px・名前は消える）。かざすと絵 scale(1.1) .6s cubic-bezier(0,.55,.45,1)。右の列 336px（x=1,056）sticky top 147px：検索（label 無し・placeholder 20px 700）→ 札17（#ececec・角 4px・内 9.5px 15px）→ 自社の案内の絵 336×176。ページ送りは 50px の丸（いまは #2f2f2f の塗り）。一覧の頭は「Results for :」20px 700＋分類名と点。
- **トップ**：Pickup 2本（456×304・角 8px・写真に brightness(.5)＋黒 20%・白い題 18px）→ Latest 20本の行 → ページ送り（1〜288）→ Most Popular 4本。英字の大見出し（Pickup・Latest・Most Popular、40px 700・字間 -1.2px・acumin-pro）に日本語 16px 700 を横に添える。トップと一覧に h1・h2 が無い（h3 の Most Popular だけ）。頭 68px・左右 48px・下に 1px #2f2f2f、送るとロゴが「LIFE IS GOOD」245×48 → 「LIG」58×48。メニューは三本線の div（button でない）→ 全面の #2f2f2f に英字の大きな語5つ。
- **広告と同意**：外の広告 0。本文の「AD」1つ・右の列の自社の絵・相談の帯。同意の窓は出なかった。計測と共有の JS（GTM・Facebook・X・Pinterest・はてな・note・HubSpot・Clarity・IM-DMP・Floodlight・もしもアフィリエイト）。CLS：記事・トップとも PC・SP 0。
- **データと重さ**：記事は BlogPosting（author は Person の url と jobTitle）と BreadcrumbList。画像のキーが大文字の "Image"、dateModified＝datePublished。トップ・一覧の JSON-LD 0。og:type article・og:image 1200×630。重さ：記事 8.33MB（SP 8.22）・長い記事 8.72MB・トップ 14.52MB・一覧 16.96MB（SP 14.39）。全ページで Noto Sans JP の3つの太さを丸ごと 1,988KB（unicode-range 無し・content-type application/octet-stream）とテーマの index.js 1,106KB を読む。一覧の絵は 768×512 の PNG（330〜440KB）。ホスト別（記事・展開後）：自社 6,996KB・GTM 4,899KB・connect.facebook.net 2,219KB。prefers-reduced-motion は開閉の1か所だけ。
- **inspect（トップ）**：FAIL 1（SP の本文 13px）／WARN 9。パンくず「Home」1.79:1、変な所の折り返し PC 12・SP 24か所、最初の画面の説明 191字。描かれた書体 Noto Sans JP 55%・acumin-pro 43%。

## 真似る型
見本17（メルカリエンジニアリング・LINEヤフー Tech Blog・DeNA Engineering・Smashing Magazine・SmartHR Tech Blog・The Fly Blog・CyberAgent Developers Blog・Josh W. Comeau・Visional Engineering Blog・Increment・pixiv inside・Zenn・ICS MEDIA・GMO Developers・KINTO Tech Blog・PFN Blog・LIGブログ）から。作るときの出発点。
- 本文の箱は 780〜790px、16〜18px、行間 1.75〜2.0、段落の間は 20〜35px。1行は約43〜49字（メルカリエンジニアリング 780px・18px／36px、LINEヤフー Tech Blog 790px・16px／28px・字間 -0.4px）。DeNA Engineering の 870px・17px は約51字で長い。
- 本文の色は題より1段薄い灰にし、比は 6:1 以上を保つ（LINEヤフー Tech Blog：本文 #616161 6.19:1・題 #1f1f1f 16.48:1）。
- 節の切れ目は罫でなく上の余白で見せる（メルカリエンジニアリング：h2 の上 120px＋60px、DeNA Engineering：h2 の上 100px＋左 4px の線、LINEヤフー Tech Blog：h2 の上 40px）。h3 は h2 より一段小さく（DeNA Engineering は h2 と同じ 33px で崩れる）。SP でも h1 を一番大きく。
- 長い記事には、読める言葉の見出し id で目次を作り、PC は右 280px 前後で sticky にして、いまの節を色と太さで示す（DeNA Engineering：top 90px・上下 2px の罫・項目 15px・IntersectionObserver）。監視の線は、目次を押したときの飛び先より下に置く（本家は 90px と 100px で前の節が残る）。
- コードの言語は書き手が書き、色づけは使う言語だけ読む（LINEヤフー Tech Blog：Prism、DeNA Engineering：Chroma で JS 0）。行間は本文と切り離して 1.5〜1.6（DeNA Engineering は本文の 2.0 を継いで 34px）。言語名とコピーを帯に出す（3サイトとも無い）。pre に tabindex="0"（DeNA Engineering）。
- 一覧のカードの写真は比率の箱に入れて CLS を 0 にし、表示の2倍で出す（LINEヤフー Tech Blog：padding-bottom 52.6316%、DeNA Engineering：aspect-ratio 40/21 で CLS 0.0005〜0.0022。どちらも元画像は大きすぎる）。
- ブログ全体の区切りは太い罫1本か、帯と紙の重なりで（LINEヤフー Tech Blog：ブログ名の下 8px、DeNA Engineering：黒い帯に白い紙を 50px 食い込ませ、ページ送りの上に 5px の青い罫）。
- アクセント色を濃くして、文字に使える1色にする（DeNA Engineering：#0e00de が白地で 10.13:1。題・リンク・札・いまの節・いまのページを同じ色で）。
- ページ送りは本物の URL を持ち、前後の位置を invisible で取っておく（DeNA Engineering：60px の丸・いまは塗り、/page/2/）。
- 記事の終わりに著者の顔（80px の丸・名前・一言）を置き、そのあと関連3本（LINEヤフー Tech Blog）。メルカリエンジニアリング・DeNA Engineering は著者紹介無し。

- 本文を1本の式で伸び縮みさせ、行間は PC と SP で同じ比にする（Smashing Magazine：基準 calc(.35842vw + .95296em) の 1.1倍で PC 22.45px・SP 19.8px、行間 1.55。英文の 700px は約54字）。日本語なら 680px 前後で約36〜40字。
- 本文より広く出すものを決める（Smashing Magazine：本文 700px、題 1176px、コード・図・表は break-out で 798px）。右の列がある組みでは、列との間に食い込ませる幅までにする。
- 見出しの id と「#」を全部の h2・h3 に付け、飛んだ先を :target で一瞬だけ光らせる（Smashing Magazine：.4s・#ffde95 → #fff1d2・scroll-margin-top 2rem）。目次と組み合わせる。
- コードの箱は読む人が広げられるようにし（Smashing Magazine：resize:both）、コピーはいつも見せる（Smashing Magazine はホバーでだけ出し、SP とキーボードで見えない）。
- SP の表は1行を1つの箱に積み、td::before に列の名前を出す（Smashing Magazine：767px 以下で thead を消し data-label）。
- リードに名前を付けて本文と分ける（Smashing Magazine：「QUICK SUMMARY ↬」赤 16px・字間 2px、斜体 23.47px、下に 3px の線）。読む時間は記事の頭の灰の箱に1行で（「15 min read」・分類・共有）。

- 会社の色の地に、太い枠の紙を1枚置き、一覧のカードも記事も同じ紙にする（SmartHR Tech Blog：地 rgb(0,196,204)、白・5px #4e4c49・角 15px・内 0 80px 80px）。貸しブログのテーマでも、自前の CSS 約 5KB でここまで変えられる。
- 段落の後を 2em にするなら、段落に続くリストは p + ul で -1.5em 引き上げる（SmartHR Tech Blog：36px → 9px）。見出しが続くときは上の余白を 1rem に詰める（h2 + h3）。
- 公開日の横に更新日を並べ、JSON-LD の dateModified と同じ日にする（SmartHR Tech Blog：「2026-05-12 ↻ 2026-10-02」と "2026-10-02T15:35:20+09:00"）。
- コードの色づけは、会社のデザインシステムの色の段から選ぶと、ブログの色と揃う（SmartHR Tech Blog：Vim の構文名7つに sky・grass・sakura・momiji・galaxy・orange の -02／-03）。ただし地で 4.5:1 を計算する（7色中4色が 3.12〜4.33:1）。
- 差し色は日付の 2px の下線だけに使う（SmartHR Tech Blog：orange は日付とコードの1色だけ）。文字に使わないので比の問題が出ない。

- 本文の外の余白を列として使う：左に著者（顔 40px）、右に前後の記事と注（240px）。注は 1024px 未満で「注：」を頭に付けた面に変える（The Fly Blog）。目次を足すなら注と重ならない左の列に。
- 本文より広く出す物を2段で決める：コード・囲みは左右 32px、絵は 64px（The Fly Blog：704 → 768 → 832px。Smashing Magazine の break-out 798px と同じ考え）。
- 囲みは地の色の差で：淡い2色の地・本文より小さい 16px／24px・上下 48px（The Fly Blog）。
- コードの箱の折り返しとコピーは小さな JS で足りる（The Fly Blog：Copy・WrapToggle・メニューで 11.9KB）。ただしボタンはいつも見せる（横断ルール34）。
- 記事の頭の1行に、読む時間・共有を罫でつなぐ（The Fly Blog）。日付も同じ行に入れる（本家は入れていない）。
- カードは紙の内に写真を 8px の縁で置き、カード全体を1つのリンクに。リンクの名前は題に（The Fly Blog は「Read more」で全部同じ）。
- 絵や写真のクレジットを、絵の右下に 12〜13px で（The Fly Blog：カメラの印と描き手の名前、読み上げは「Image by」）。

- 地に白い紙を重ね、模様や写真の帯はページの頭の 362px だけに敷く。本文は紙の中の 800px に 16px／28.8px・字間 .05em（CyberAgent Developers Blog）。字間 .05em は LINEヤフー Tech Blog の -0.4px と逆向きで、和文を少し開いて読む。
- 一覧を「大きいカード1枚（写真 633：文 328）＋3列×2段」の繰り返しにすると、14本でも単調にならない（CyberAgent Developers Blog）。ただし写真は img と srcset・lazy で、SP は1列にして題 16px 以上。
- コードの色づけの既定のテーマを選ぶなら、地での比を先に計算する。Tomorrow Night Bright は黒地で6色とも 5.04:1 以上（CyberAgent Developers Blog）。LINEヤフー Tech Blog の Prism・DeNA Engineering の Chroma の既定は届かなかった。
- タグの一覧は開閉の button に入れ、各タグに件数を付ける（CyberAgent Developers Blog：「エンジニア / 142件」の3列・aria-expanded・Esc）。

- ヘッダーを透明のまま読ませるなら、入れ物（空の頭・本文）ごとに sticky top 0 の板をヘッダーの後ろへ入れる。板は入れ物の終わりで抜けるので、地の色が変わる所でも JS 無しで済む（Josh W. Comeau：板の高さ 124px・z 2、空の板は 92.5%→100%）。
- 本文のリンクは文字を本文の色・500 にし、下線だけをアクセントにする（Josh W. Comeau：box-shadow 0 1.5px 0 #4242fa・ホバーで .2s で消す・box-decoration-break:clone）。横断ルール30 の形。
- 押して試す図は、ボタンの組で状態を切り替え、選んだ側に太い下線（Josh W. Comeau：display block／flex、#ffd500 の 3px）。長い記事でも1節に1つまでにし、本文の言葉で何を見るかを先に言う。
- 注記は3色（info・warning・success）に限り、左右 −32px で本文から張り出し、文字の頭は本文とそろえる。題 18px 600・本文 16px／24px（Josh W. Comeau：#e8f1fc・#fbf4d0・#ecf8f4、長い記事に9つ）。
- テーマの色を html の変数に全部置き（コードの色づけの --syntax-* も）、選んだテーマを cookie に覚えてサーバーで書く。ちらつかない（Josh W. Comeau：約70個・350ms）。
- 代わりの書体を size-adjust・ascent-override で寸法合わせする（Josh W. Comeau：90%・93%・18%、CLS 0.0021 以下。Smashing Magazine は合わせずに 0.1171）。

- 図の高さを画面の 80% までに抑える：図の箱の max-width を min(元の幅, calc(100vh / 比 * 0.8)) にし、中は padding-top の比率の箱（Visional Engineering Blog：long の図12枚で CLS 0、動画も max-height 80vh）。縦長の図でも上下が一度に見え、JS は要らない。
- 本文 768px・16px／28px・字間 .05em・palt で1行約45字（Visional Engineering Blog）。CyberAgent Developers Blog の 800px・.05em と同じく、和文の字間を開いて約物は palt で詰める。
- 右の余白の目次は、本文の列の外に left:100%＋32px・幅 210px・sticky で置き、題「目次」を押すと先頭へ、項目は replaceState で URL に節を残す（Visional Engineering Blog）。判定は見出しの字の上端で取り、飛び先の余白は ::before でなく scroll-margin-top で（本家は ::before 6rem で押した節の次が光る）。広い画面だけにせず、狭い画面には下の帯か開閉で出す（本家は 1316px 未満で 0）。
- 事業や分類の札は、名前の前に塗った点（8〜10px）を置き、分類でない札は 1px の輪にする（Visional Engineering Blog：事業12色）。暗い面では点の色を明るくする（本家の紺3色は #1a1a1a に 1.47〜1.94:1）。
- 日付・札・著者・目次の題・ページ送りを1つの等幅の書体でそろえ、本文と見出しは端末の書体のまま（Visional Engineering Blog：Roboto Mono 12〜16px・字間 -.01em）。
- 灰の6段（#000・#1a1a1a・#404040・#808080・#d9d9d9・#f2f2f2）だけで面を作り、色は札の点と絵に任せる。ホバーは枠の色を .2s で1段明るく（Visional Engineering Blog）。

- 号や特集ごとの色を変数1本で回す：号の CSS は body に色を1つ置くだけにし、罫・引用・カードの線・選んだ文字の地を currentColor か変数で塗る（Increment：163B・19号で19色）。文字に使う色は明るい地用と暗い地用の2値を持つ（本家は1値で、明るい地で 4.5:1 は 19色中4色）。
- 本文の節を1つおきに左右へ振り、空いた約3割に引用か「同じ号の別の1本」の札を置く。本文の幅は変えない（Increment：64.44% と 28.89%、article 6節中3節、札は4枚）。日本語なら本文の列は 38〜45字に収める。
- 一覧は 大1・半分2・3分の1 3 の6本の拍にし、大の絵を左右交互に（Increment：19本）。カードの上の 5px の線を scaleX(.25) で置き、かざすと .2s で伸ばし、離すと .4s で戻す（transform だけ）。
- 先読みはかざした時だけ1本、同じ URL は2度足さない（Increment：mouseenter で link rel=prefetch、`preloadedLinks` で覚える）。横断ルール45 の守れている見本。
- 記事の終わりは 紹介 → 分野 → 自社の誘い1回 → 暗い地の続き9本（Increment：#262626・3列×3段・各カードに号の札）。
- 絵は比率の箱に入れて場所を先に取り、250ms 以内に届いた絵は動かさず、遅れたものだけ .5s で出す（Increment：.fadeArt を 250ms 後に付ける）。

- 分類を4つまでにして色を固定し、頭のナビ・カードの [分類]・記事の頭の3か所で同じ色を繰り返す（pixiv inside：#0096fa・#7056db・#ffaf0f・#ff7076、14px 700〜800）。字に使う色は白地で 4.5:1 まで濃くし、本家の明るい色は帯や点に回す（本家は 1.84〜3.11:1 が3色）。
- 写真の記事も図の記事も、アイキャッチを「地の色＋白い太字の題」のテンプレートと 360:189 の枠にそろえる。一覧の見た目がそろい、枠を先に取るので CLS も出ない（pixiv inside：aspect-ratio:360/189・角丸 8px、CLS 0.005）。題材に写真が無い会社なら、テンプレートの地を分類の色にしてもよい。
- 節の見出し（新着・関連・分類の頭）を1つの形にして使い回す（pixiv inside：和文 40px 700 ＋ 英字の副題 24px ＋ 飾り ＋ 点線、SP 24px／18px）。分類の頭には「何が書いてあるか」の1文を置く（18px 500）。
- 見出しの前の余白は段で同じにし、後ろの余白を段ごとに変えて、見出しを下の段落に付ける（pixiv inside：前 40px、後ろ h3 24px・h4 16px・h5 8px）。
- コードの塊だけ本文より左右 16px はみ出させ、SP は画面の端から端まで広げる（pixiv inside：640px に対して 672px、SP 391px）。Smashing Magazine の break-out・The Fly Blog の 32px と同じ考えの小さい版。
- NEW の札は公開日から自動で付けて自動で外す（pixiv inside：30日＝2592e6 ms）。手で外し忘れない。
- 大きく見せたい記事が3本あるなら、訪問者ごとに並べ替えて24時間は同じ順にする（pixiv inside：Fisher–Yates・localStorage）。

- 写真の無い記事には、書き手が選ぶ記号1つを決まった大きさの枠に入れて記事のアイコンにする。枠の大きさを全部同じにすると一覧の列がそろう（Zenn：一覧 92px 角・角 14px・中 42px、記事の頭 75px）。pixiv inside のテンプレートのアイキャッチと同じ役目を、画像を作らずに果たす。
- 段落の間を 1.5em にし、見出しのすぐ後ろの段落だけ .3em に詰めて見出しを下の段落に付ける（Zenn：p+p 24px・h2+p 4.8px）。pixiv inside の「前は同じ・後ろを段ごとに」と同じ考え。
- 目次の点を段で大きさを変え（h2 12px・h3 8px）、2px の線でつなぎ、いまの節の点だけ色を変える。h3 にいるときは親の h2 も色を付ける（Zenn）。SP は帯の「目次」から窓を開き、窓の頭に「ページトップへ」。
- コードの頭にファイル名の札を付け、札の下 16px をコードの裏へ潜らせて、pre の左上の角だけ 0 にする（Zenn：#323e52・12px・内 6px 12px 20px）。言語名より役に立つ（どのファイルの話かが分かる）。
- 表は table 自身を display:block; overflow:auto にすると、包む div 無しで表だけ横に送れる（Zenn）。
- 一覧の題は3行で止め（line-clamp 3）、読んだ題は :visited で色を変える（Zenn：#4b4f52）。
- 記事の終わりに、公開のコメントと別に「書いた人に直接聞く」（非公開の質問・Web会議）を置く（Zenn の Publication の記事）。
- 図の道具（mermaid・数式）は、その要素がある記事だけで読む（Zenn：mermaid は図のある article だけ、long は 0KB）。DeNA Engineering・Visional Engineering Blog の MathJax を全記事で読む形の逆。

- 目次の「いまの節」は、JS を書かずに CSS の `scroll-target-group` と `:target-current`、`anchor()` で点を動かせる。対応しないブラウザでは点が出ないだけにする（ICS MEDIA：`@supports selector(:target-current)`・点 6px・top .25s）。対応の広さが要るなら IntersectionObserver で同じ見た目を作る。
- アイキャッチを本文の列より広い 1080px に置き、さらに左右を同じ画像のぼかし（blur 64px・brightness 1.25）で画面の端まで延ばすと、どの記事の絵でも頭の帯が切れない（ICS MEDIA）。
- コードの言語は `code::before{content:…}` の札で左上に、コピーは右上にいつも 32px で出す。押したら緑のチェックに替える（ICS MEDIA）。
- 内部リンクには、触れたら行き先の記事の札（絵・題・説明3行）を出す（ICS MEDIA：interestfor と popover="hint"、362px）。
- 動くサンプルは iframe で埋め、下に「別ウインドウで開く」「コードを確認する」の2行を置く（ICS MEDIA：github.io のサンプル 6 枚、lazy）。
- 記事ごとに Markdown 版を `rel="alternate" type="text/markdown"` で知らせ、llms.txt に入口を書く（ICS MEDIA）。
- 日付は今年なら年を省き、「公開」と「更新」を書き分ける（ICS MEDIA の一覧と記事の頭）。
- リードを括弧の枠で囲む：4px の淡い罫の箱に、地の色の 4px の帯を左右 46px 残して上下に重ね、四隅だけ残す。同じ作りをトップのスライドの札にも使うとサイトの印になる（GMO Developers：#ebebeb と #333）。
- h2 も区画の見出しも、全幅の淡い 2px の罫に主の色の 60px を重ねる形にそろえ、h3 は左の 2px の縦線だけにする（GMO Developers：#ebebeb＋#005bab）。
- 一覧に「縦並び（説明つき）／格子（説明なし3列）」の切り替えを置く（GMO Developers：25×22 のボタン2つ・0KB）。
- 企画の記事（Advent Calendar など）は、枠の模様と題の決まった型でアイキャッチを作り、一覧で企画の記事と分かるようにする（GMO Developers）。
- 本文の前に要約の箱を置き、「聴く」「速さ」「読む」を1つにまとめる（KINTO Tech Blog：地 #f9fafb・1px #e5e7eb・角 8px、Web Speech API の ja-JP、速さ 1／1.2／1.4 を localStorage に、文字の要約は details で畳む。誰が書いた要約かを 12px で1行）。一覧のカードからも、題を入れた aria-label のボタンで開かずに聴ける。要約のデータは押したときに読む。
- テーマは CSS の `:has()` で、変数の段（--color-50〜900・--primary-color）だけを差し替える（KINTO Tech Blog：hidden の select の :checked）。テーマを足すたびに題・本文・リンクの比を計算する（Sakura の題 2.43:1 で落ちる）。
- カードの文字の箱の高さを固定し、題 2行・説明 3行で切ると、3列のカードの高さがそろう（KINTO Tech Blog：絵 16:9＋箱 156px・カード 293×367px）。
- カテゴリの札をそのまま絞り込みのボタン（aria-pressed）にし、URL の ?category= と「記事件数：○件」を変える。記事の BreadcrumbList の2段目も同じ URL に（KINTO Tech Blog）。

- 絞り込みと棚の切り替えを、同じ灰の面1つの形にする（PFN Blog：#f7f7f8・1px rgba(0,0,0,.1)・角 16px・内 40px 60px）。罫は rgba の .1 と .2 の2段にして、灰の16進を増やさない。
- 分類を URL の道にし（/ja/blog/tech/compiler・/compiler/page/2）、言葉は ?s= でページ送りに持ち越す（PFN Blog）。1つしか選べないなら、印は四角でなく丸か aria-pressed の札に（本家は四角の印で、押すと前の印が外れる）。KINTO Tech Blog の ?category= の札と同じ考え。
- 研究の図は、凡例を色と線種（実線・破線・一点鎖線・点線）の両方で分け、figcaption 14px に「図1: …」の番号を書き、本文から「（図1）」で指す。alt は図が言っていることを文で（PFN Blog の図の記事：alt の無い画像 0）。
- 図の img に元の大きさの width・height を書き、CSS は max-width:100%・height:auto、縦長の図は 600px に抑える（PFN Blog：図10枚で記事の CLS 0.0029）。Visional Engineering Blog の「図の高さを画面の 80% まで」と組み合わせる。
- 段落の後を 36px と広く取り、見出しの上は h2 40px・h3 32px・h4 26px と段で減らす（PFN Blog の .blog-body）。ただし本文の幅は 680〜790px に（本家 1000px は約59字）。
- SP の表は tbody に min-width 600px、包む箱で横に送り、罫は上と行の下の 1px だけ（PFN Blog）。Smashing Magazine の「1行を1つの箱に積む」と、列の数で選ぶ（4列までなら積む、5列以上は送る）。

- 強調は太字＋字の下 40% の黄色のマーカー（LIGブログ：linear-gradient(transparent 60%, #ffff8e 0)・#424242 と 9.55:1）。1段落に1か所までにし、リンクと色で混ざらないようにする。
- コードの箱に帯を付け、左に書き手が書くラベル（「プロンプト」「bash」「mosquitto.conf」）、右にいつも見える Copy → Copied!（約2.5秒）を置く（LIGブログ：角 10px・帯 #2a2a2a・中 #1d1f21）。ラベルと同じ言語を class にも書き、色づけを自動判定に任せない（本家は make の出力を nginx で色づけ）。
- 記事の終わりに「連載名＋前後の2本」を置き、連載の中で前にも次にも進めるようにする（LIGブログ：「LIG新卒ブログ【2026】 | 18 articles」→ 1px の枠の2列・← →、その後に同じ連載の4本）。まだ出ていない次の回は、押せない見た目で予定日を書く。
- 英字の太い大見出しに日本語の小さな添えを横に組み、一覧の節を名前で覚えさせる（LIGブログ：Pickup・Latest・Most Popular・Recommend を 40px 700・字間 -1.2px＋日本語 16px 700）。ただし h2 の要素にする（本家はトップに h1・h2 が無い）。
- 共有は本文の左に縦に立てた列を sticky にし（LIGブログ：top 147px・縦書きの Share と印6つ）、SP は題と札の下に横一列にする。

## 反面教師
- コードの言語を書かずに自動判定させ、全言語分の色づけ JS を全記事で読む（メルカリエンジニアリング：1.2MB、判定も外れる）。言語は書き手が指定し、使う言語だけ読む。
- 長い技術記事に目次が無い（メルカリエンジニアリング：本文の h2 8・h3 8、高さ15,659px でも無し）。
- アイキャッチに width/height も aspect-ratio も無い（メルカリエンジニアリング：PC CLS 0.064）。
- 「もっと見る」で増やした分に URL が無い（メルカリエンジニアリング：`/page/2/` は404、`?page=2` は1ページ目と同じ）。
- 長い記事に目次が無い（LINEヤフー Tech Blog：PC 14,750px・SP 21,153px。CSS に目次の箱があるのに40本で使用 0）。
- 見出しの id が日本語を落とした ""・"-1"・"-2"（LINEヤフー Tech Blog）。節へのリンクを共有できない。
- SP で h1（20px）が h2（32px）より小さい（LINEヤフー Tech Blog）。
- 日付を JS で入れ、配られる HTML の `<time>` が空。一覧「2026.10.27」と記事「2026-10-19」で形が違い、更新日も dateModified も無い（LINEヤフー Tech Blog）。
- 本文の図を 1600px の PNG・width="1000" height="auto"・lazy 無しで出し、SP では図が 0.22倍に縮んで字が読めない（LINEヤフー Tech Blog：1枚 179〜240KB×6）。
- 日本語の Web フォントで記事1本 1.26MB（LINEヤフー Tech Blog：CSS 224KB＋woff2 1.04MB）、全ページ同じ 237KB の CSS を HTML に埋め込む。
- ページ送りの前後の矢印がいつも aria-disabled・href="#"（LINEヤフー Tech Blog）。
- コードの帯（Prism のツールバー）を出しているのに中身が空（LINEヤフー Tech Blog）。
- 数式の無い記事でも MathJax 780KB を読み、$ を行内の数式の区切りにする（DeNA Engineering）。数式のある記事だけで読む。
- 目次を押すと、監視の線（上から 90px）が飛び先（100px）より上にあり、押した節の1つ前が太字のまま残る（DeNA Engineering）。
- コードが本文の行間 2.0 を継ぎ、コメント 2.58:1・数 2.84:1（DeNA Engineering の Chroma）。
- h3 が h2 と同じ 33px（DeNA Engineering）。
- 関連が古い3本（2019〜2022年）だけで、次の記事・著者紹介が無い（DeNA Engineering）。
- 開閉を checkbox と label で作り、＋の印が開いても変わらない。:focus-visible 0（DeNA Engineering）。
- JSON-LD 0件・html に lang 無し・記事に h1 が4つ・time 要素も更新日も無い（DeNA Engineering）。
- コピーのボタンを opacity:0 にしてホバーでだけ出す。SP とキーボードでは見えない（Smashing Magazine）。
- 目次も関連も次の記事も無く、記事の終わりは分類の札3つと宣伝・コメントだけ（Smashing Magazine：long 28,255px・h2 10）。
- 一覧の2ページ目の canonical が1ページ目（しかも 301 する URL）、ページ送りのリンクも 301（Smashing Magazine）。
- 記事を読むだけで会員・決済・カートの JS（formik・yup・Checkout）と、商品データを HTML の中と API の2回（Smashing Magazine：128,756字＋129KB）。
- Web フォントの差し替えで記事 PC の CLS 0.1171（Smashing Magazine）。size-adjust・ascent-override で端末の書体の寸法を合わせる。
- 押す緑のボタンの白文字 2.75:1、署名 #c0c0c0 1.82:1（Smashing Magazine）。
- 自前の CSS が SP に当たらず、貸しブログの標準の見た目に戻る（SmartHR Tech Blog：SP は normal.css だけ。地・紙・本文 18px・コードの色が消える）。
- 17,428px の記事に目次が無い。見出しの id はあるのに使わない（SmartHR Tech Blog：h2 8・h3 7）。
- 書き手が記事の頭に無く、記事の下も共用アカウント名、JSON-LD に author が無い（SmartHR Tech Blog：本文1行目で名乗るだけ）。
- 使っていないアイコンの JS（Font Awesome all.js 665KB・fa- の class 0）と、図の無いページの Mermaid 327KB を全ページで読む（SmartHR Tech Blog）。
- 採用の案内を本文と同じ h2 にし、埋め込みの記法が崩れて文字のまま出る（SmartHR Tech Blog：「We Are Hiring!」と「[…:embed:cite]」）。
- 一覧のカードの題が h1 で、一覧に h1 が 31（SmartHR Tech Blog）。
- 公開日が記事の最後の 2.81:1 の灰の行だけで、一覧のカード 213本にも日付が無い（The Fly Blog）。2025年の記事が今日の記事と並んで見える。
- コードのボタンを color:transparent にしてホバーでだけ見せ、SP では見えない（The Fly Blog）。
- 全記事 213本を1ページのカードに並べ、SP で 124,005px。ページ送り・年の区切り・分類の札が無い（The Fly Blog）。
- 記事の見出しが全部 h3 で h2 が無い（The Fly Blog の article）。
- 計測の JS（gtag 585KB を long で2回・gtm 327KB・posthog 246KB）が記事の通信の半分以上（The Fly Blog）。
- CSS に font-size:[object Object] が書き出されたまま（The Fly Blog の tailwind.css）。
- PC でコードの1字目が切れる。code を margin -20px で外へ出し、内側は 12.25px（CyberAgent Developers Blog：「public」が「ublic」）。
- SP で本文 310px（約18字）・h2 が本文と同じ 16px・書き手を display:none（CyberAgent Developers Blog）。
- og:image が 404、JSON-LD 0、更新日なし、分類の一覧の h1 が文字の画像（CyberAgent Developers Blog）。
- サムネを 1024px の PNG にして CSS の背景で出し、トップで14枚 4.4MB（CyberAgent Developers Blog）。
- タグの窓の書体を font-family: auto にして明朝に落ちる。カードの transform .6s に :hover が無い（CyberAgent Developers Blog）。
- 記事の終わりが更新日と「# of hits」の数だけで、関連・次の記事・書き手の紹介が 0。代わりにマスコットの窓がニュースレターを勧める（Josh W. Comeau）。
- 自動再生の mp4 6本を開いた時に全部読み、記事の転送の 72%（7,077KB）。width/height も無い（Josh W. Comeau：header-blockers）。
- 画面に入ったリンクの先（?_rsc=）を全部先読みし、トップを送るだけで +653KB、Show more で SP +1,710KB（Josh W. Comeau）。
- SP で目次を幅 0 にして消す。長い記事は SP 45,986px（Josh W. Comeau）。
- 一覧 31本を1ページ・カードの題が見出しでなく日付も無い・一覧に `<main>` が無い（Josh W. Comeau）。
- JSON-LD 0・記事も og:type website・`<time>` 0。コードの色 #DA0079 4.33:1・#AA00FF 4.43:1。コピーは箱のホバーか :focus-visible のときだけ（Josh W. Comeau）。
- 最初から音を出す設定で、mp3 11種 268KB を押す前に読む（Josh W. Comeau）。
- コードの色づけを Solarized のまま暗い灰の地 #404040 に置き、7色とも 1.93〜3.28:1（Visional Engineering Blog）。地を暗くし、色を明るくして計算し直す。
- 目次が 1316px 以上でしか出ず、SP の 16,232px の記事にも 1280px のノートにも目次が無い（Visional Engineering Blog）。
- 見出しの ::before に高さ 6rem・margin-top -6rem で飛び先の余白を取り、目次の判定（箱の上端 130px）がずれて、押した節の次の項目が光る（Visional Engineering Blog）。
- SP で表を包む箱が無く、ページごと横にはみ出す（Visional Engineering Blog：文書の幅 584px・415px）。
- 写真の背景に白い題を置き、暗くする層が無い（Visional Engineering Blog の記事の頭、SP で読みにくい）。
- ライトのテーマの CSS と切り替えの JS を全記事で読むのに、ボタンが HTML に無い（Visional Engineering Blog）。
- トップに h1〜h5 が無く、題は alt の無い SVG、カードの題は h6（Visional Engineering Blog）。
- 数式の無い全ページで MathJax 2.7.9（Visional Engineering Blog、DeNA Engineering・CyberAgent Developers Blog に続き3サイト目）。
- 記事の日付が画面に無く、JSON-LD だけ RFC 2822 の形（Increment："Tue, 09 Nov 2021 10:00:00 GMT"、time 0）。
- canonical・og:url・mainEntityOfPage が http://localhost:3000 のまま、publisher の logo が 403（Increment）。書き出しの設定で本番の URL を入れ、公開後に開いて確かめる。
- コードの行番号を pre:before の固定の文字「1〜50」で描き、行と結び付けない。番号の色 #ccc 1.61:1、色づけ 2.46〜2.66:1、SP で 20本中14本が横送り（Increment）。
- 号の色1値を明るい地と暗い地の両方に使い、Continue Reading の号の札が 1.35:1（Increment：#29386a on #262626）。
- 印刷版の帯の雑誌の切り抜き PNG 1,303KB とマスク 123KB を全ページで読み canvas で合成する（Increment：topics では 1.69MB の 84%）。
- フッターの号の名前まで h1 にして、1ページに h1 が 20〜21（Increment）。lang も無い。
- 一覧で、プラットフォームが出す縮小版を JS で元の画像に差し替える（pixiv inside：50枚で 28.6MB・一覧 30.93MB）。切り抜きが嫌なら、縮小の指定（横長・幅 720px）を変える。
- JS が終わるまで本文を opacity:0 にする（pixiv inside：JS を切ると本文が出ない・FCP≒DOMContentLoaded）。並べ替えはテンプレートで済ませる。
- 箇条書き・目次・表を、本文の入れ物の font-weight:700 から受け継いで太字にする（pixiv inside：li 16px 700・表 14.4px 700、段落 18px 400）。
- 「関連記事」の中身が分類の新着（pixiv inside：10本が一覧の先頭10本と同じ順）。名前どおりに選ぶか、名前を変える。
- リンクカードを1枚ずつ iframe にし、150px で置いてから中の高さ 122px に縮める。28枚の記事で SP の CLS 0.368、各 iframe が Next.js の JS 235KB を展開（Zenn）。カードはサーバーで HTML に描くか、幅ごとの最後の高さで先に取る。
- mermaid を図2つのために unpkg から 3.09MB（転送 848KB）読む（Zenn）。図は書いたときに SVG にして保存する。
- 主のボタン 白／#3ea8ff 2.55:1（Log in・バッジを贈る）、日付・いいね #8f9faa 2.72:1（11.5px）、本文のリンク #0f83fd 3.69:1（Zenn）。
- コピーと折り返しのボタンを opacity 0 にしてホバーでだけ出す（Zenn：:focus の規則なし。横断ルール34 の3サイト目）。
- トップに h1 が無く、記事の題が h2・区画の名前が h3（Zenn）。JSON-LD 0（4ページ）、alt は書き手まかせ（long 41枚中 23枚が空）、reduced-motion 0（keyframes 13）。
- 本文の p に `word-break:auto-phrase` が無く、単語の途中で折り返す（ICS MEDIA：SP 52か所。目次と札には付けている）。
- 本文のリンクの青を地の色の上で測っていない（ICS MEDIA：#1976d2 が #eff2f5 の上で 4.10:1、白の上なら 4.60:1）。
- トップに YouTube の iframe を5本そのまま置く（ICS MEDIA：40件・JS 展開後 18.6MB）。サムネイルと再生ボタンにし、押したら iframe を入れる。
- SP の分類の帯を 10px にする（ICS MEDIA：.625rem）。帯は横に送れるので 13px にできる。
- 画面に書き手の名前があるのに JSON-LD の author を会社にする（ICS MEDIA：Organization「株式会社ICS」、og:type も website）。
- SP の本文を 13px／26px に下げる（GMO Developers：PC 18px の 72%、リード・目次 12px）。
- 目次で飛んだ見出しが固定の帯 29px の下に隠れる（GMO Developers：上端 −4px・0ms、scroll-margin 無し）。図の拡大の窓が Esc で閉じない。
- ページ送りの数字を #ccc（1.61:1）、日付を #999（2.85:1）の 10〜12px にする（GMO Developers）。
- 一覧を開くたびに全文検索の索引 7.98MB（転送 2.21MB・max-age=0）を読み、トップの 70% になる（KINTO Tech Blog）。検索欄に触れたときに読む。
- SP 用の目次の開閉を作りながら、広い画面の aside の中に入れて一緒に隠し、1024px 未満で目次 0。いまの節の印も最初の項目のまま動かない（KINTO Tech Blog）。
- 進み具合の線をページ全体の高さで割り、関連記事と採用の札の下で端に届く（KINTO Tech Blog）。本文の終わりで1にする。
- 日本語の記事の日付を「December 22, 2026」と英語の月名で出し、更新日が無い（KINTO Tech Blog）。
- 一覧のカードの絵に、動く GIF をそのまま出す（PFN Blog：6,766KB の GIF 1枚がトップと一覧の重さの 66%。next/image は GIF を変換しない）。一覧は止まった webp にし、動く絵は記事の中で video に。
- 使わない書体を CSS に base64 で埋め込み、全ページで読む（PFN Blog：Mantine の CSS 1,002KB のうち Inter・JetBrains Mono の約931KB）。
- 図を base64 で HTML に入れる（PFN Blog の図の記事：HTML 1,260KB、RSC の payload にもう一度入って約827KB）。図はファイルにして lazy で。
- コードの pre を2重に書き出し、SP で pre-wrap にして字下げを崩す（PFN Blog：余白 13px＋13px、YAML が折り返す）。コピー・言語名も無い。
- og:image を期限つきの署名 URL にする（PFN Blog：S3 の X-Amz-Expires=604800、7日で切れる）。
- 本文の箱を記事の列いっぱいの 1000px にする（PFN Blog：1行 約59字）。目次も見出しの id も無い（19,516px・22見出し）。
- 本文のリンクを地 #f7f7f7 の上で 2.43:1 の #44b0b0 にし、目次の「閉じる」も 2.20:1、パンくず #bbb は 1.79:1（LIGブログ）。同じ色相を #1f6666 まで濃くし、点や枠の飾りだけ明るい色に。
- 目次を本文の頭に1つだけ置き、いまの節を示さず、飛んでも URL に # を残さない（LIGブログ：17,378px・33,430px の記事、id は「i」「i-2」）。
- 根の字の大きさを画面の幅に比例させ、1024px で本文を 12.288px に下げる（LIGブログ：html の font-size が幅の 1/60）。本文は clamp で 16px の下限を持たせる。
- メニューの三本線を div にして Tab で届かない（LIGブログ：#jsHeaderMenuButton）。
- JSON-LD の画像のキーを大文字の "Image" にする（LIGブログ：BlogPosting）。schema.org のキーは小文字で書く。
