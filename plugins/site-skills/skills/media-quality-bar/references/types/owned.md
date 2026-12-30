# オウンドメディア（企業・ブランドの読みもの）

## この下位タイプで特に見ること
本文の美しさ、ブランドとの距離、製品への導線

## 見本の実測
### 北欧、暮らしの道具店（https://hokuohkurashi.com/note ・2026-10-26 計測）
PC 1440×900 / SP 390×844。見たページ：読みもののトップ（/note・日付の川60本）、カテゴリ「レシピ」（/note/tag/recipe）、取材記事（/note/1000001003・高さ 16,318px）、レシピ記事（/note/1000001022・写真15枚）、ストアのトップ（/）。本文は Storyblok、画面は Rails（Turbo＋Stimulus）。選んだ理由：運営のクラシコムがカラーミーショップ大賞2014の大賞（読みものとブランディングが評価されたと報道）、MarkeZine が「コンテンツマーケティングのお手本」と紹介。
- **本文**：箱 PC max-width 518px（1行 約32字）・SP 358px（左右16px）。16px / 28px（1.75）、段落の間 PC 32px・SP 16px、字下げ無し。本文 #444（9.74:1）。書体は端末の Yu Gothic Medium → ヒラギノ → Noto Sans JP → メイリオ。題と見出しだけ先頭に YakuHanJPs（かっこ18字・`unicode-range`）で、フォントの通信は 6KB。iOS では `@supports (font:-apple-system-subheadline)` で本文に `font:-apple-system-subheadline` を当て、端末の文字サイズに追従させる。
- **記事の頭**：連載名（15px）→ 題（PC 20px/32px・700・#000、SP 18px/28.8px）→ 書き手（15px「編集スタッフ 山本」）の3つだけ。PC はアイキャッチを `display:none` にして本文の写真から始め、SP だけ 100px の正方形を題の左に置く。日付は頭に無く、記事の終わり（編集部のおすすめの下）に 12px 右寄せ。
- **見出し**：h2 18px/29px・700。左 43px に 35px のアイコンを置き、アイコンは15種（家・食・葉・服・本など）から記事ごとに1つ選んでその記事の h2 にそろえる。レシピ記事は上下を hr で挟んだ中央寄せの2行の h2 も使う。
- **目次**：本文の見出しの目次は無い（16,318px・h2 5つ）。本文の最後に連載のもくじ（「第1話（10月21日）」＋題の2行を1組）。いま読んでいる話の印は無い。
- **部品**：写真は本文幅いっぱい・imgix の w=1130・avif・下 5px。キャプションは写真の直後に「▲」で始まる 12px/21.6px・#808080（3.95:1）。話者は「**岩佐さん**：」＋改行。区切りは「＊＊＊」。ルビ rt 8px。材料は `<p>` に「焼き海苔…4枚」を `<br>` で並べ、手順は「1.」と文字で書いた段落（ol を使わない）。表・引用・コードは出てこなかった。
- **記事の終わり**：連載のもくじ → 取材相手の profile（写真 160px・名前・紹介）→ 感想を送る（Google フォームに記事の URL と題を差し込む・461×58）→ 本日の編集部recommends！（4件：商品の特集3＋動画1、帯 1504×702）→ 日付 → 同じ分類の最新4本 → 新着4本（各「もっと見る」200×50）。シェアのボタンと書き手の紹介は無い。
- **一覧**：トップは日付の川。「10月26日(月)」24px 太字（単位の字だけ16px）→ カード（写真 180px 角・分類の札 12px #f7f7f7 角24px・題 16px/25.6px・日付 13px #888・抜粋 13px 3行）。SP は写真 87px・題 14px と日付だけ。サムネイルは srcset 180w／360w・`sizes="(min-width: 965px) 180px, 87px"`。次のページは「次へ」で `/note/page/2`（rel="next"）。種類のタブ（すべて／記事／ビデオ／ラジオ／特集）はいまの種類だけ #444 の丸い札、切り替えはページ移動（PC 4.4秒）。
- **ブランドとの距離**：記事もストアも同じヘッダー（買いもの／コンテンツ／カート／メニュー）。記事の終わりの4件が商品の特集。新商品の記事は「こんにちは、商品プランナーの〇〇です」で始め、着用レビュー記事と対で出す。スポンサー記事は分類の札と題の前に「SPONSORED」。
- **広告と同意**：他社の広告は 0。ヘッダー下にお知らせの帯（PC 46px）、SP でキャンペーンの札（下に固定 362×99・× 30px）、記事の SP で「アプリで見る」（138×38・角 20px）。同意バナーは出なかった。
- **色**：灰の役割名の変数（--color-text-muted #444 が 242回、#000・#f7f7f7・枠 #aaa）。オレンジ #f39800 はカートだけ。ダークモード無し。
- **動き**：transition 50個のうち `opacity .2s linear` 17個。メニューは scaleY .28s cubic-bezier(.22,.61,.36,1)＋中身 .25s を .28s 遅れて、閉じるのは transition:none。ヘッダーは PC 100px → 70px。reduced-motion はメニューだけ、`:hover` 166・`(hover:hover)` 0。
- **データと重さ**：JSON-LD 0件（Recipe も無い）、canonical 無し、OGP あり。viewport に `user-scalable=no, maximum-scale=1.0`。重さ（解析の外部ホストを除く）PC top 4.23MB / list 4.61MB / article 5.25MB / long 5.80MB / home 9.52MB（SP 4.42 / 4.69 / 5.33 / 6.57 / 9.31MB）。全部込みの記事 PC 6.30MB・99リクエスト・31ホスト。GTM と gtag 3本（2.28MB）を自社ドメインの /scripts/ から配る。CSS 1,326KB のうち 886KB が埋め込みソースマップ。本文の写真に width/height・lazy が無く PC の CLS 0.0642（article）・0.0766（long）、SP 0。

### Quanta Magazine（https://www.quantamagazine.org/ ・2026-10-29 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/）、数学の一覧（/mathematics/・71ページ）、ふつうの記事（マラリア原虫・671語・高さ 12,051px）、図の多い記事（投票とクラインの壺・1,015語・12,366px）。シモンズ財団が支える科学の読みもの、WordPress（テーマ quanta2024）。選んだ理由：記事ごとの描き下ろしの絵、PC 用と SP 用を描き分けた図、読み始めると入れ替わる読書帯。サイトのデザインの事例集・賞は確かめられなかった（about に書き手の 2022 Pulitzer Prize for Explanatory Reporting）。
- **本文**：列 PC 560px（1行 約65字、右に補足があると約50字）・SP 350px（左右20px）。Merriweather 16px/30px（1.875）、段落の間 30px、本文 #1a1a1a（17.40:1）。h2 は本文書体 22px/30.8px・700（SP 18px/25.2px）。列の左 160px に書き手、右 64px あけて 300px に補足（ポッドキャスト・人物写真・RELATED）を置き、本文の幅は変えない。
- **記事の頭**：札（Pangram 10px・600・字間 3px・大文字・下に記事の色の線）→ 題 Noe Display 40px/46px（SP 24.96px/28.7px）→ リード Merriweather italic 16.8px/29.4px・opacity .65 → 操作の列（コメント数・保存）→ 主役の絵 1300×731。書き手と日付は PC では本文の左の列（写真 100px の丸・日付 10px）、SP は題の下。画面に更新日は無い（JSON-LD は dateModified 2026-10-27、画面は October 23 だけ）。
- **目次**：無い。本文の h2 は2〜3個で id も無い。代わりに読書帯：読み始めると全体ナビ（80px）が上に抜け、60px の帯（ロゴの印・ポッドキャストの再生・題・コメント数・保存・SHARE）に替わる（transform .5s cubic-bezier(.09,.47,.18,.99)、隠すとき translateY(-105%)）。帯の下端に進み具合の線（PC 4px・SP 2px・記事の色・translateX・transform .2s）。値は scroll のたびに jQuery で style を書く。
- **記事ごとの色**：記事の要素の style に --theme-accent／--theme-background／--theme-text の3つを置き、線・点・進み具合・下線を全部それで塗る（3記事とも #ff8600／#FFFFFF／#1a1a1a）。CSS の色は #1a1a1a 74回・#fff 72回・#ff8600 61回・#efefef 26回でほぼ全部。橙は白地で 2.42:1 なので文字には使わず、暗い地（メニュー・フッター）でだけ文字にする（7.18:1）。
- **部品**：図は本文幅 560px と列外 920px の2段。図1枚ごとに Desktop と Mobile の SVG を描き分ける（投票の記事は Fig1〜6）が、両方を img で読み片方を隠す（SVG 合計 1,207KB）。キャプションは本文書体 13px/21.45px → 幅 12px・opacity .2 の罫 → クレジット Pangram 10px。本文中の動画は autoplay muted loop（記事 SP で 2本 15,987KB）。表・引用・コードは無い。
- **記事の終わり**：最後の段落の後ろに記事の色の点（.tombstone::after 10px・右 −18px）→ 編集注記（財団の資金と編集の独立）→ ニュースレター（#efefef・288px）→ Also in 分類（3本・画像 360×202）→ コメント（#efefef・閉じた状態で「Show comments」）→ 全幅の NEXT ARTICLE（高さ PC 400px・SP 323px・題は白の Noe Display）→ フッター。著者紹介とシェアは終わりに無い。
- **一覧**：頭は淡い地に「WHAT'S UP IN」10px と h1 45px/47.25px。カードは「画像 360×202｜文 360px」の横組みを縦に積む（題 Noe Display 22px/30.8px・ホバーで #767676 へ .2s、日付 9px・大文字・字間 1.8px）。右に 260px の列。ページ送りは /mathematics/page/2 と rel="next"、SP では番号の ul に hide が付き NEXT だけ。
- **ブランドとの距離**：財団の名前はフッターと記事の終わりの編集注記にだけ出る（「editorially independent」）。製品への導線は無く、自社の告知はポッドキャストとニュースレター。
- **広告と同意**：広告 0。CookieYes の下の帯（PC 1440×117・SP 390×290＝画面の34%）、文は「We do not sell data」、ボタンは「Do Not Share My Personal Information」と ×。隠れた設定の箱が SP で横幅 395px にはみ出す。
- **動き**：keyframes 0。color .2s ease-in-out 13回・opacity .2s 10回、大きな出入りは .5s。メニューは全画面 #1a1a1a・opacity .5s cubic-bezier(.4,0,.2,1)、Esc で閉じない。:hover 136 に (hover:hover) 2。prefers-reduced-motion 0（動画も止まらない）。
- **データと重さ**：JSON-LD は Yoast の @graph で、記事は WebPage（datePublished・dateModified・author Person）。Article は無い。og:image は記事ごとに 1200×630＋alt。ダーク無し、印刷用の組み（VIEW PDF/PRINT MODE・@media print 7）。重さ（解析を除く）PC top 27.74MB / list 8.48MB / article 14.14MB / long 7.77MB（SP 27.00 / 8.48 / 21.05 / 5.87MB）。全部込みの記事 PC 15.43MB・110リクエスト・19ホスト。重い理由は自動再生の mp4（トップ 8.7MB）、トップの YouTube 4本（16.5MB）、閉じたコメントの Disqus（2.42MB）。CLS は記事 0.0013 以下。

### YAMAP MAGAZINE（https://yamap.com/magazine ・2026-11-03 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/magazine）、分類「登る」（/magazine/categories/2）、スポンサー記事（/magazine/76697・福岡の六ヶ岳・写真29枚・高さ 20,883px）、編集部の長い記事（/magazine/41571・涸沢の紅葉・19,708px）。登山アプリ YAMAP を運営するヤマップのオウンドメディア。本文は WordPress、画面は Next.js（記事の HTML に本文まで入れて配る）。選んだ理由：写真の説明からアプリの地図・活動日記へつなぐ、記事の頭の目次、本文の途中から出す自社の保険の帯、フッターのダーク切り替え。親の yamap.com が SANKOU! に載る（MAGAZINE 単独の事例集・受賞は確かめられなかった）。
- **本文**：PC 728px（1行 約38字）・18px／36px（2.0）・字間 1px（.1rem）・段落の間 60px。SP 358px（左右 16px・約21字）・16px／32px・段落の間 32px。文字 #222（白地 15.91:1）。リードも本文と同じ組み。h1 28px／45px（SP 20px／35px）、h2 24px／36px・上下 40px（SP 20px／30px）、h3 18px／27px（**SP 15px で本文より小さい**）。書体は Helvetica Neue → Arial → ヒラギノ角ゴ → Hiragino Sans → メイリオ、@font-face 0。太さは 400 と 700 だけ。
- **記事の頭**：アイキャッチ 728×485（元 1500×1000・width/height あり）→ パンくず 14px 700 →「投稿日 2026.10.27（#545454）　更新日 2026.10.29（#222）」14px・右端に「Sponsored」→ 分類 16px 700 #545454 → 題 → リード → 目次。書き手は本文の左 100px の欄（丸 100px・肩書・名前 14px 700）。共有は PC の右 45px の欄に丸 45px が3つ（ついてこない）、SP は左下に固定。
- **目次**：リードの直後、#fafafa・内 40px（SP 20px）の箱に h2 だけ（long は h2 3・h3 8 のうち3項目）。項目は `<button>` 14px 700・palt・間に 1px #ddd。見出しに id が無く、押すと見出しを上 100px の位置へ 0ms で飛ばす。URL は変わらない。固定・いまの節は無い。フォーカスの印は outline none。
- **部品**：写真は本文幅・元 850px の1種類（srcset 0）・lazy。説明は `<p><img><span style="color:dimgray;font-size:small">`（5.49:1）で figure 0、alt は article 29枚中23が空。説明の終わりに「YAMAPの地図はこちら」「モデルコースはこちら」「〇〇さんの活動日記より」（article 2・long 20、うち活動日記 15）。特典の箱は本文に style を直書き（#f6f6f6・1px #e0e0e0・角 8px、説明 12px・10px）。表・引用・番号の手順・コードは無い。
- **記事の終わり**：クレジット（撮影・編集協力・協力）→ 書き手の箱 728×293（紹介 14px／28px・「この筆者の記事をもっと読む」）→ タグ（12px 700・#ececec・角 15px）→ 公式SNS 5つ → 関連記事3（372×445・写真 360×240）→ 編集部おすすめ4（横組み 384×130）→ アプリの帯 729×340 → ストア。**関連記事のカードに Sponsored の場所が無く、long の関連3本はどれもスポンサー記事**。スポンサー記事の終わりには関連もおすすめも無い。
- **一覧**：パンくず → h1 28px／42px → 説明 14px／28px → 下の分類13 → 横組みのカード（写真 344×229 の div 背景｜文 390px、分類 12px と右端に Sponsored、題 h5 18px／27px、日付 12px、書き手 30px の丸）17本 →「もっと見る」215×43・角 30px（17 → 27本、URL は変わらない、PC +617KB）。題は配る HTML で約40字に切って「...」。右の欄 310px に広告 310×220（自社の配信 r.yamap.com）。トップには h1 が無い。
- **ブランドとの距離**：スポンサー記事が多い（トップの新着 17本中9、一覧「登る」17本中7）。本文の途中（PC y 7,349px の高さ 0 の印）を越えると、自社の登山保険の帯を下から出す（PC 1440×186・SP 390×147＝画面の17%、transform .5s cubic-bezier(.2,0,0,1)、× で戻す）。SP ではそのとき共有の丸が opacity 0 に（.3s・.5s 遅れ）。終わりにアプリとストア。
- **広告と同意**：本文に他社の広告 0。右の欄に4〜5枠。同意の帯は出ない（GTM・Clarity・LINE のタグは最初から）。
- **色**：変数 --color-white 25・--color-text #222 18・--color-black-lighter #545454 12・--color-meta #adadad 9・--color-whisper #fafafa 8。赤 #e60012 はロゴの印だけ、ストアへのリンクに #cf0010（5.74:1）。検索の placeholder #adadad は 2.24:1。
- **ダーク**：フッターのつまみで .dark（地 #1a1a1a・面 #222・本文 #d1d1d1 11.40:1・罫 #404040）、再読み込みでも残る。prefers-color-scheme 0。ロゴは img の SVG のまま黒（#000／#1a1a1a 1.20:1）、ナビの端に白の面が残る。
- **動き**：ほぼ opacity .1s ease-in。帯だけ .5s。SP のメニューは display の切り替えで動かず、Esc で閉じない。ヘッダーは absolute で固定しない。:hover 44 に (hover:hover) 19、reduced-motion 1か所。
- **データと重さ**：JSON-LD 0（4ページとも）、記事に meta description・og:description 無し、time 無し。重さ（解析を除く）PC top 4.65MB／list 5.38MB／article 3.10MB／long 3.69MB（SP 4.59／5.40／3.82／4.34MB）。全部込みの article PC（下まで読む）5.84MB・64件・15ホスト（写真 3,836KB・GTM 1,193KB・Next.js 515KB）。CSS 33KB が1本、フォント 0。読み込みの CLS は list PC 0.0234 のほかは 0。一気に最後まで飛ばすと long PC 0.0840・SP 0.1654。

### ほぼ日（https://www.1101.com/ ・2026-11-07 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/home.html）、読みもの一覧（/article.html）、記事（/n/s/amuhito/2026-11-06.html・編む人。後編・写真13枚）、長い記事（/n/s/5080/tsukamotoshinya/2026-11-06.html・対談 3,068字）、写真の多い記事（/n/s/josetu/shozokan/2026-11-06.html・鼎談）。糸井重里さんの会社ほぼ日が 1998年から毎日更新する読みもの。記事は WordPress のテーマ ns_2018、トップと一覧は 2025年の作り（Alpine.js・Splide）。選んだ理由：連載ごとに書体・地・話し手の色を替える作り込みを、1つのテーマと属性で回している。事例集・受賞は確かめられなかった。
- **連載の意匠**：`#wrap` の data 属性（`data-c_bgc` 地・`data-c_bgi`／`data-c_bgs` 固定の背景写真と敷き方・`data-c_link` リンク・`data-c_bdc` 罫・`data-t_color` 話し手の色・`data-share_color`）を common.js が読んで当てる。書体と幅は連載ごとの CSS（patternA.css 1,288B＋index.css 1,425B、custom.css 2,846〜3,519B）。3本で本文の書体が全部ちがう：Toppan Bunkyu Mincho R JIS2004（編む人。）・Yu Gothic Pr6N M（50/80）・TBGothic M（常設展へ行こう!）。50/80 は固定の写真の上に 740px の面 rgba(35,24,21,.9)。
- **本文**：3本とも 16px／32px（2.0）、dd の間 32px。字間 明朝 .05em（0.8px）・ゴシック .02em。dd の幅 PC 490〜700px、SP 330〜358px・14.4px／25.92px・間 28.8px。PC は編集の人が `<br>` で1行 20〜26字に区切り、SP ではその br を全部 display:none（article 75・long 138・photo 120 → SP で 0）。行頭の括弧は AutoIndent が span で包んで margin-left:-.5em（10〜14か所）。文字 #000／#fff 21:1、50/80 は #fff／#231815 90% 17.71:1。
- **記事の頭**：連載の写真（h1、alt 空。PC 1000×664〜1440×810）→ 連載の紹介（毎回同じ文・幅 359〜438px）→ 前へ・目次ページへ・次へ の丸 67px（SP 42px、上下 1px #000、ul の左右 50px、字 12px・.15em）→ 回の題の GIF／PNG（PC 480〜560px、alt に題）→ 話し手。日付・聞き手・読む時間は頭に無い。
- **対談**：dl＞dt（話し手）＋dd。dt は PC 175〜250px の列・700・16px、SP は dd の上の行。「──」の dt に JS が t_h を付ける（ほぼ日の聞き手）。話し手の色：田中 #9e3204（#f2f2f2 で 6.44:1）・山田 #0a8a93（3.70:1）・上嶋 #022d77（11.41:1）。
- **目次・部品**：見出し 0・目次 0（高さ PC 17,059〜21,572px）。部品は写真と説明だけ：写真 1280px を srcset 無しで、PC 1000px（列いっぱい）か 600〜620px、SP は画面の端まで。説明 13px／20.8px #666（SP 12px、50/80 の濃い面で 3.08:1）。img に width・height 無しで CLS PC 0.25〜0.34・SP 0.46〜0.99。
- **記事の終わり**：結びの1行（「（伊藤さん、ありがとうございました。）」「（つづきます）」16px 中央）→ 撮影者 14px 左寄せ → 日付「2026-11-06-FRI」→ 丸い3つ（最新回は次へを visibility:hidden・href="#"）→ 自社の本・イベントの告知（1,292〜2,260px）→ SHARE と「感想をおくる」（mailto・13px）。ほかの連載・関連は無い。連載の目次ページは題の画像・話し手・日付 13px（.1em・#666）を 1px #000 の罫で区切るだけ（記事から PC 4,291ms・+594KB）。
- **トップ**：ヒーロー 720px（SP 672px）に今日の12本。スライドの data-bg-color（#1c0c00・#b4bbbb・#c1ab53 など12色）を background-color .3s で、data-text-color（白8・黒4）で文字を替える。自動送り 8秒、Splide に reducedMotion:{autoplay:"pause",speed:0}。縮小写真 40px×5 を縦に。次に糸井さんの毎日のコラム（1,472px）、読むもの・観るもの、お買いもの…の 12区画。区画見出し 20px・600、本文 Noto Sans JP 16px／24px #3e3e3e（SP 15px）。ヘッダー 60px に「11/7」30px・600 と「土」15px、横に日替わりのトマトの絵（date_261107.png 2363px・482KB を 36px）。
- **一覧**：/article.html の最初の 3,978px（SP 4,277px）が今日の「3分コラム」の本文そのもの（地 #fbd2d5）。その下に50本：大 2（478×251）＋4列 48（228×120・間 20px）、aspect-ratio 1200/630 で CLS 0.014。題 15px／22.5px・600（手で改行）、説明 12.7px／19.05px #939393（3.07:1）。ページ送り無し・canonical 無し、最後に著者名・タイトル別・年代別。
- **ブランドとの距離**：他社の広告 0。告知はすべて自社（ほぼ日手帳の帯 980×90、記事の終わりの本・イベント）。トップに自社の商品枠（rmn.1101.com 215KB）。
- **広告と同意**：Cookiebot uc.js 118KB を全ページで読むが、同意の画面は出なかった。トップ・一覧で検索候補の popfind.min.js（展開 835KB）。
- **データと重さ**：記事は Article＋BreadcrumbList（author は Organization、datePublished＝dateModified、long の description は空）、トップ・一覧は 0。ダーク 0、記事のテーマの reduced-motion 0。書体は webfont-2.0.js（69KB・2,213書体の名前）がページの字だけを API に送り、base64 の CSS を JSON で受ける：article 473字 119KB・long 585字 702KB・photo 547字 71KB。重さ（measure.js）PC top 8.02MB／list 5.93MB／article 4.52MB／long 2.39MB／photo 3.19MB（SP 6.63／5.65／4.52／2.19／2.53MB）。全部込みの転送 article 7,006KB・107件、top 7,263KB・339件。重い理由は srcset の無い写真、告知の GIF 599KB、書体の API、トップの検索候補の JS。

### Works in Progress（https://worksinprogress.co/ ・2026-11-16 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/・号の区画 72・高さ 42,870px）、分類 Cities（/topic/cities/・59本を1ページ）、記事（How Amsterdam invented the fire department・2,050語・9,876px）、長い記事（The housing theory of everything・27 Mins・17,664px）。2020年創刊、いまは Stripe の一部（About の文）。Astro＋WordPress（headless）を Netlify で。選んだ理由：罫 1px と等幅の小さな英字で雑誌の号と欄を組み、分類ごとに地と字の色の対を持つ。受賞歴は確かめられなかった。
- **本文**：3列 330｜728｜252（間 25px）。本文 728px（1行 約65字）・Editor-Regular 18px／27px（1.5）・段落の間 20px・#000（地 #fff7f4 で 19.86:1）。SP 358px でも 18px／27px。h2 24px／36px Editor-Bold・上 50px。リンクは #000 の下線・offset 3px、ホバーで下線を消す。
- **記事の頭**：全幅の絵（PC 1440×960・SP 390×260、fetchpriority="high"）→「Words by ＋名前」（Mono 18px／23px、ラベル側に 1px の下線）と右に日付「1st July 2026」→ 題 48px／62.4px（SP 30／36）と右に共有4つ → 1360px の罫 →「11 Mins」→ リード 32px／40px（h2）。本文の始まりは PC y=1,437・SP y=949。
- **目次**：左 330px の柱（.single-article__toc）を取ってあるのに中身 0（long で 16,630px の空）。long の h2 には読める id があるのに使っていない。
- **トップの帯**：罫で挟んだ 30px の段が、スクロールした先の号の区画（.issue-section 72個）に合わせて「Issue 24 ｜ June 2026」に替わる（React の島）。押すと号の一覧、選ぶと scrollIntoView、Esc で閉じ Tab は一覧の中を回る。日付の span を3つ入れて2つを CSS で隠すので、文字としては月が2回並ぶ。
- **部品**：図は本文幅 728px・上下 30px・width/height と lazy。キャプションは「説明｜239px の Image＋クレジット」の2列で Mono 10px／15px（PC・SP とも）。欄外の注の部品（ReferenceSidebar：注の行の offsetTop から grid-template-rows を作り、ResizeObserver で並べ直す。並べ終わるまで opacity 0 → .15s）は CSS と JS があるが4本で使用 0。引用を選んで共有する部品は JS を読むのに CSS が display:none!important。
- **本文の中の購読**：2段落目の後ろに 728×188（#fff0ea・1px・Editor-Bold 20px の題・入力 399×40・#f4d06f の Sign up 91×40）。入力に label が無い。
- **記事の終わり**：区切り → 書き手の紹介（Mono 14px／18px）→ 印刷版の誘い（728×259・$100 で6冊・枠全体が a）→ Related Articles（左 330px に題 24px、右に罫のカード3枚 318×288、server island）→ フッター。次の1本・同じ号の他の記事の線は無い。
- **一覧**：h1 36px／46px → 分類の色の大きなカード2枚（670×694）→ 罫のカード 59枚を3列（440×288・間 20px・grid-template-rows 120px 140px auto、題 20px 2行・抜粋 Editor 12px／18px 4行で line-clamp）。ページ送り無し・rel=next 無し（PC 7,667px・SP 20,172px）。
- **色**：#121212 121回・#fff7f4 73・#f4d06f 64・#363b8f 37・#e20a39 37。分類の色の対を変数に：科学 #363b8f／#d8d9f1、経済 #e20a39／#f8e6ea、文化 #cee0dc／#073429、政治 #f4d06f／#4c3906。トップの特集カード 31枚をこの4色で塗る（白／#e20a39 は 4.84:1）。ダーク 0。
- **文字**：Editor（Regular・Bold・Italic の別ファイル）と GT America Mono（Light・Bold）。太さは別ファイルで持ち font-weight 400 のまま。字間は全部 normal。題 48・リード 32・h2 24・カード 20・本文 18・ラベル 14〜18・カードの抜粋 12・キャプション 10。
- **動き**：ボタンとナビは background／color／border-color .15s、黄のボタンのホバーは color-mix(in oklab,#f4d06f,10% #121212)、Read more の矢印は transform .5s ease で 5px。reduced-motion は3か所で、どれも別のページの scroll-behavior だけ。
- **広告と同意**：他社の広告 0。Cookiebot の窓は PC 下の帯 1440×89（9.8%）、SP 374×379（43%）。文は「Cookie banners are ugly, annoying…」。Accept all・Manage・Deny を同じ幅で最初の面に。cc.js 415KB＋uc.js 118KB、同意の前から GTM 916KB（展開後）。
- **データと重さ**：Yoast の @graph で ["Article","WebPage"]（datePublished・dateModified・wordCount・articleSection・Person）。画面は公開日だけで time 0、リードを h2 に、トップは h1（1×1px に隠す）の次が h3。重さ（解析を除く）PC top 3.58MB / list 1.54MB / article 2.72MB / long 3.01MB（SP 2.62 / 1.51 / 1.78 / 2.83MB）。下まで読むと article 3.61MB・long 6.54MB（2022年の記事の図を WordPress の元から直に：fig_3.png 2,489KB・alt 空）。article の hero 475KB を2回読む。CLS 0〜0.004。

### Linear Now（https://linear.app/now ・2026-11-20 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/now・6,812px）、分類 From the team（/now/team・6本）、記事（/now/output-isn-t-design・7段落・2,818px）、図の多い記事（/now/behind-the-latest-design-refresh・図4・動画1・9,135px）。開発の道具の会社の読みもの。製品の更新（Changelog）・新機能・社員の文章・顧客の話・報道を1つの入口に。Next.js。選んだ理由：製品と同じ色と文字の変数（定義 1,184）を読みものに使い、図を PC と SP で別に切る。事例集・受賞歴は確かめられなかった。
- **本文**：列 624px（--prose-max-width）。Inter Variable 17px／27.2px（1.6）・字間 0・#d0d6e0（地 #08090a で 13.64:1）、SP 15px／24px・-.011em。段落の間 20px（行の高さより狭い）。h3 24px／31.92px・590・上 56px（SP 20px）、h4 17px／23.8px・上 28px。h2 は 0（h1 → h3）、見出しの id 0。リンクは字 #f7f8f8・下線 #62666d・位置 clamp(2px,.175em,4px)。font-feature-settings "cv01","ss03"。
- **記事の頭**：中央に「Now / From the team」13px → 題 48px／48px・590・-.022em（SP 32／36）→ 線画の絵 → 書き手（/now/author/ へのリンク）· 日付 15px #8a8f98。本文だけ左寄せ。time の datetime は ISO、更新日とリードは無い。
- **目次**：無い。固定のヘッダー 73px（SP 65px）・backdrop-filter blur(20px)・下に 1px rgba(255,255,255,.08) だけが残る。
- **部品**：図は figure[data-wide] 976px（列の 1.56倍）・上下 48px・角 8px、動画は 1,328px。キャプション 12px／16.8px #8a8f98 を 624px の列に戻して上 13px。PNG 3904×2720（q=95・dpr=2）を 976px に表示、srcset 無し。SP 用に縦に切り直した別の図（2352×2720 ほか）を .show-mobile に。図全体が button（aria-label="Zoom image"）→ role=dialog・aria-modal の窓（暗幕 #08090a .75・図 1223×852、フォーカスを窓へ、Esc で押したボタンへ）。動画は自前のプレーヤー・preload=metadata・自動再生無し・k／m／p／f。
- **記事の終わり**：1px #23252a の線 → 書き手・日付と右に Copy link（button 56×40）。押すと「Share link copied to your clipboard.」を aria-live の札で右下に。写す URL は /blog/<slug>（canonical は /now/<slug>）、SP では button が幅 0。関連・次の記事・購読は無い。
- **一覧**：h1「Now」48px・510 の下に絞り込み6（16px #8a8f98、いまの分類だけ #f7f8f8・aria-current 無し、どれも URL、押して 83ms）・検索（280×40・角 100px の button → コマンドメニュー 720×452）・RSS。カードは 384｜64｜384｜64｜384 の格子で 64px の真ん中に 1px #18191a の縦線、絵 aspect-ratio 400/225・角 5px、題 20px／26.6px・510、説明 15px／24px #8a8f98 を line-clamp 3、メタ 13px #62666d（3.45:1）。ホバーでメタの末尾の「→」を opacity と translate 2px で .1s。トップは カード6 → Changelog（横の線に点・最新だけ赤 #eb5757・題 15px・説明2行・日付 Berkeley Mono 12px 大文字）→ Press → カード → Archive（1行 56px・題 14px 510＋書き手・日付、Load more）→ 72px の帯。
- **色**：変数を [data-theme=dark／light] の対で。文字は4段：primary #f7f8f8（18.73）・secondary #d0d6e0（13.64）・tertiary #8a8f98（6.13）・quaternary #62666d（3.45）、ライトは #282a30・#3c4149・#6f6e77・#86848d。色はリンク #828fff・フォーカス #5e6ad2（1px・offset 2px）・Changelog の赤だけ。テーマはフッターの Dark／Light（aria-pressed・localStorage）、ライトでも本文の図は暗いまま。
- **文字**：Inter Variable（345KB）・Italic（380KB）・Berkeley Mono（159KB）を自社から。段は title-1〜9（17〜72px、行間 1.4〜1、字間 -.012〜-.022em）と text-tiny〜large（10〜17px）、太さ 300・400・510・590・680。
- **動き**：--speed-quick .1s・regular .25s、--ease-out-quad cubic-bezier(.25,.46,.45,.94)。引き出しは transform .5s cubic-bezier(.32,.72,0,1)。拡大の窓は width・height .4s ease-out。reduced-motion 22 か所、:hover 157 に (hover:hover) 2、:focus-visible 33。
- **広告と同意**：広告 0、同意の窓はこの環境では出ない。計測は e.・constellation.・api.linear.app に 4件 5KB。CLS は4ページ×PC・SP で 0（width/height と aspect-ratio）。
- **データと重さ**：JSON-LD 0、記事に meta description 無し、og:title・og:image は記事ごと。記事の転送 3,376KB・402件（static.linear.app の JS・CSS・フォント 386件 2,671KB）、下まで送ると先読みの ?_rsc= 39本が増えて 5,953KB・590件。トップは展開後 PC 22.63MB（text/x-component 13,484KB）。検索の索引 223KB（展開後 1,146KB）を全ページで。

### Google Design（https://design.google/ ・2026-11-24 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/・6,014px）、分類 Guides（/category/guides・10本＋送ると10本）、記事（/library/code-is-a-design-material・h2 3・8,503px）、長い対談（/library/the-next-interface-gemini・16,916px）、図の多い記事（/library/google-sans-flex-font・13,621px）。Google のデザインの読みもの。Next.js（pages）。選んだ理由：色を「種の1色＋調子の表」から区画ごとに作り、区画が画面の中央を越えるとページの地と字を塗り替える。事例集・受賞歴はサイトそのものについては確かめられなかった。
- **本文**：Roboto 400 18px／29.25px を PC・SP とも。列は PC 1100px（1行 約135字）・SP 326px。段落の間 24px。区画の間（段落の塊・写真・図・見出しのどの間も）PC 120px・SP 32px。リンクは字と同じ色・下線の位置 .3em。
- **記事の頭**：中央に題 Roboto Flex 48.33px／58px・800・font-stretch 120%・-.5px（SP 32／38.4）→ リード 16／24（SP 14.4）→ 60px → 全幅の絵 1320×743。日付・書き手・分類は頭に無い（書き手は最初の段落の斜体の紹介と最後の Contributors）。
- **目次**：無い。h2 は中央 29.33px／35.2px（SP 20／24）で上下 120px、id 0。long2 の h2 は「直した問題」を1文で（6つとも同じ形）。
- **部品**：写真2枚は正方形 450px を 60px あけて（全体 960px）、図1枚は本文の幅 1100px、頭の絵と動画だけ 1320px。キャプションは上 16px・中央・14px／21px・.15px に「Source:」の行（figure・figcaption は使わず div）。動画は autoplay・muted・loop・preload=metadata、画面から出ると止め（IntersectionObserver .25）、reduce の端末では止めたまま、右下に円の線の進み具合つき 33px の一時停止。GIF は /_next/image?w=1920 を通っても 22〜24MB のまま。
- **記事の終わり**：Contributors（23.83px・下 60px、丸 64px・名前・肩書き・LinkedIn）→ Related 10本（新しい順で、記事と関係が薄いものも）。共有・次の記事・購読は無い。
- **一覧**：題「Guides」48.33px（h2、h1 0）。カードは文 360px＋正方形 210px を1組に1行2組、題 20／28・800 → 24px → 説明 16／24 → 札。札は高さ 36px・枠 2px・角 100px・14px・左右 30px、分類の札は data-is-category。ホバーで地と字を入れ替え .25s cubic-bezier(0,.4,.2,1)。送ると 10本足す（URL・件数無し）。10本中 4本は外のサイトへ 308（印無し）。全体ナビ（右半分 720px のメニュー）に分類の入口が無い。
- **色**：CSS に色はほぼ無い（#000 10・#fff 6）。JS の表で、テーマ4種（neutral・primary・secondary・tertiary）×明暗に「どのパレットの何番の調子」を割り当て、Material Color Utilities で種の色から9つの変数（--theme-background・surface・foreground・accent・accent-active・analogous-0〜2・bright）を作って style に入れる。neutral の明は地 99・面 95・字 5・強調 primary 40、暗は地 5・面 20・字 100・強調 primary 90。記事は #12110c／#fff（18.90:1）・面 #32302a・強調 #fae366。区画の頭の印を ScrollTrigger（"top center"）で見て、越えたら onLeave でテーマを積み、戻ったら onLeaveBack で外す（トップ：特集2で #fdfdf5／#10120e）。カードの写真にホバーすると、写真の主な色（colors.dominant）のテーマを積む。地と字は .4s cubic-bezier(0,0,.25,1)。
- **文字**：Roboto Flex（opsz・wdth 64〜150・wght 500〜900）を見出しに font-stretch 120%・800（51回）、全画面メニューだけ 60%・600（61.67px）。本文は Roboto。大きさは 61.67・48.33・29.33・23.83・20・18・16・14px。
- **動き**：カーソルは pointer:fine だけ 26px の白い丸・exclusion、.js-cursor-target に乗るとその要素の大きさ（札なら 111×36）に伸びる（transform .15s ease-in・大きさ .1s）。メニューは translateX .165s cubic-bezier(0,0,.2,1)・Esc で閉じる。動きは (prefers-reduced-motion:no-preference) の中に 31か所、:focus-visible 0（既定の outline）。メニューと検索の入口は div tabindex=0。
- **広告と同意**：広告 0。同意は下の帯 PC 66px・SP 166px（19.7%）で「OK, got it」だけ。CLS は PC 0.095〜0.47・SP 0.18〜1.82（img が fill で寸法無し、送りの部品が後から高さを持つ）。
- **データと重さ**：JSON-LD はトップの Organization だけ、記事 0。og:type は記事も website。日付は画面・HTML・JSON-LD のどこにも無い。記事の転送 2,376KB・87件（自社 1,715KB・GTM 320KB・フォント 282KB）、長い対談 90,989KB（GIF 4枚 77,390KB）。Next の Link の先読みで article PC の JSON 1,607KB（SP 219KB）。JS は全ページ 1,202KB。

### Emergence Magazine（https://emergencemagazine.org/ ・2026-11-28 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/・6,486px）、一覧＝上の帯の「Stories」で開く引き出し（URL の一覧 /media_type/read/ は飾りの無い題の羅列・900px）、エッセイ（/essay/new-life-for-the-ezo-spruce/・11,564px）、動画5本の長いエッセイ（/essay/protecting-bahsahwahbee/・25,167px）、音の特集（/feature/50-seasonal-meditations/）。Kalliopeia Foundation の読みもの。WordPress。選んだ理由：記事ごとに地と頭の組みを替え、本文を見出しなしの大きなセリフ体で流し、朗読と読む・聴く・観るの引き出しを持つ。Webby の Crafted with Code に載り、Features & Design の People's Voice（検索で確かめた。年は確かめられなかった）。
- **本文**：Bradford 500 22.8px／32px（1.40）・字間 .4px・684px、1行 61〜69字（平均 65.4）。SP 17px／22px・362px・約46字。段落の間＝行の高さ（32px・SP 22px）。本文の中に h2・h3 は 0。地 #f9f9f7（記事ごとに style で）に #000（19.92:1）。
- **記事の頭**：絵か動画（中央 1011×738／全幅 1440×810、出典は右下 11px）→ 題 Bradford 500 34px／40px・字間 1px・大文字・中央（SP 25／28）→ by の行 斜体 22.8px／32px（訳者も同じ大きさで続ける）→ 日付 GT America 12px に黒 1px の下線 → リード Bradford 700 22.8px／32px・684px。題の上には何も無い。見えている題は div で、h1 は隠れている。
- **目次**：無い。代わりに上の帯（63px・送ると隠れ戻すと出る transform .3s ease-out）に「ESSAY｜題 | by 著者」12px 700 と、下端の 2px の進み棒（地 rgba(0,0,0,.1)・進み #000・width を書き換え）。SP は題を出さない。
- **部品**：章の頭は最初の数語を大文字（.new-section-drop「THEY LEAD ME FIRST」、大きさは本文と同じ）。引用は GT America 900 32px／40px・中央・幅 1253px（SP 24／30）。動画は全幅 1440×810・muted・loop・preload none・poster 無し（long に5本）。写真の組は 625×417 を2枚。表・コード・注・番号つきの手順は 0。
- **朗読と寄稿者**：本文の左の余白（幅 378px）に 53px の丸の再生＋「Listen to this Story／Narrated by …」と「CONTRIBUTOR BIOS ▸」（12px 700・rgba(0,0,0,.3)）。開くと幅 318px の紹介。再生すると画面下に 64px・#fcfcfc の帯（10秒戻し・再生・10秒送り・00:00／27:40・音量・Subscribe to our podcast）。再生器は Plyr。
- **記事の終わり**：出典の行 → READ MORE ESSAYS（14px／23px・字間 1.4px・← →）に 272×363 の縦長カード7枚（Swiper）。写真の上に種類の札（Courier 13px・白・角 2px）、題 18px と著者を1行に続けて著者だけ rgba(0,0,0,.3)、「April 20, 2026 ｜ 57 min」。シェアは左下 fixed 175×88、購読は右下 90px の黒い丸（押すと 520×429 の窓）。次の記事は無い。
- **一覧**：どのページからでも「Stories」で右から幅 1105px の引き出し（SP は全面・transform .6s ease-in-out .3s）。タブ All stories／Read／Listen／Watch（12px、選んだ方に ●・ほかは rgba(0,0,0,.3)、下に黒 1px）。行 117px・写真 115×76・種類 Courier 12px → 題 GT America 500 18px → 著者 400 18px 灰 → 日付 10px 右下。右に検索 276×42 と種類の札 11（Courier 11px・字と線 rgba(0,0,0,.2)＝1.61:1・選ぶと黒・フォーカス #079861）。開くと admin-ajax.php?action=search から 739,876B を読み 419行を一度に作る（DOM 40,942px）。絞り込み 759ms・追加の通信 0。意味の無い語で検索しても0件の文が無く、別の記事が並ぶ。
- **トップ**：号の動画 1652px（右下に号の札 $40.00）→ 特集の動画 811px（白い題 24px／30px 大文字）→ EDITORIAL STATEMENT（24px／28px）→ SELECTED STORIES を「Read: / Listen: / Watch:」の段に、左に段の名前・右に 199×279 のカード3枚。写真は opacity .6s linear で出る。
- **色**：#fff 108・#000 95 と黒の透明度 .1・.2・.3 だけ。緑 #079861・#00a95d はフォーカスとフォームのホバーだけ。灰 rgba(0,0,0,.3)＝2.12:1 を著者・日付・タブに。
- **文字**：Bradford（読む所）・GT America（それ以外）・Courier Prime Sans（種類の札）・WindsorD（ロゴ）。html 10px で rem、font-size の上位 1.2rem 64回・1.6rem 24回・1.8rem 20回。
- **動き**：自前の keyframes 0（Plyr の3つだけ）。opacity .3s（27か所）、写真 .6s linear、帯 transform .3s ease-out。prefers-reduced-motion 0。
- **広告と同意**：広告 0・同意のバナー 0。固定は帯・シェア・購読の丸・再生の帯だけ。
- **データと重さ**：Article・BreadcrumbList（Yoast）。author.name が "by Aya Kōda"、wordCount 6。og:image 2000×1047。alt はすべて空。記事 2.37MB（main.js 1,170KB が全ページ共通・Bradford 4ファイル 407KB）、長いエッセイ PC 21.93MB・SP 5.33MB（mp4 19,819KB）、トップ PC 83.33MB・SP 54.61MB（mp4 82,590KB、送らなくても読み続ける）。

### サイボウズ式（https://cybozushiki.cybozu.co.jp/ ・2026-12-03 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/・7,563px）、分類「働き方・生き方」（/category/work-life.html・15本）、寄稿のコラム（/articles/m006339.html・9,924px）、社長と社員の対談（/articles/m006340.html・24,893px・吹き出し66）。サイボウズ株式会社の読みもの。Movable Type の静的 HTML＋自前の app.js（478KB）＋jQuery。選んだ理由：話し手の顔と色で組む対談、一文を拾うマーカー、白い紙と青灰の地の2段、ヘッダーと共有の帯の出し入れを全記事で同じ型に揃えている。事例集には見つからず、「Owned Media Recruiting AWARD 2019」グランプリ（Indeed の取材記事による）。
- **本文**：白い紙 960px（外の地 #e6eef1）の中に列 640px、1行 約38〜40字。16px／27.2px（1.7）・字間 .8px（.05em）・段落の間 35px（SP 列 320px・字間 .6px・段落 20px）。端末の書体（ヒラギノ角ゴ ProN W3 → メイリオ → 游ゴシック）、#19292d（白で 15.04:1）。h2 22px／33px・700、左に 6px の #3dadd6 の棒（角 3px）・下 2px rgba(0,0,0,.1)・上 60 下 35（SP 18px・棒 4px）。
- **マーカー**：span.markBl に #bef1fb の地（字との差 12.29:1）。記事1本に 17か所（article・long とも）、段落の1文全部か後ろ半分。
- **記事の頭**：分類のピル（M PLUS Rounded 1c・#3e7794 の 1px 枠・角 15px）と右寄せの日付「2026年9月 8日 08:00」14px（SP 11px）→ 題 25px／37.5px・700（SP 20／30）→ アイキャッチ 640×400（16:10・角 10px）→ 目次。書き手・リードは頭に無い。更新日は画面に無い。
- **目次**：本文の前に1つ。白・1px #000・角 8px・内 21px、15.2px／30.4px・700、水色の丸の矢印。h2 だけ（jquery.toc.js のコメント「対象はh2まででいい」）。押すと 0ms で #chapterN へ、id は JS で後付け、scroll-margin 0、いまの節の印は無い。
- **対談**：div.balloon.left／right。顔 70×70 の丸（元は 60×60 の JPEG 約 10KB）＋名前 11px 700、吹き出し 460px・内 25px・角 10px・しっぽ 15px、話していない側を 90px 空ける（SP は空けず内 15px）。地は blue #edf3f5・pink #f1e8e6・green #e6f1e8・yellow #f1f0e6 の4つから話し手ごとに（long は社長が左の blue、聞き手の社員が右の yellow）。
- **写真**：1280×853 の JPEG 72〜92KB に width/height、640×426 で表示。キャプションは div.caption（地 #edf3f5・角 0 0 10px 10px）に 14px／23.8px・内 25px、写真の説明でなく対談の外の一言。srcset・loading="lazy" は 0。
- **記事の終わり**：本文の中の横カード（枠 2px #cfd6d8・角 10px・写真 35%＋日付 11px＋題 15px）3枚 → タグ5つ → 各社の共有の部品 → 「執筆」「撮影・イラスト」「編集」の帯（640×80・地 #e6eef1・角 10px・19px 700）ごとに 160px の丸の顔・役・名前 19px・紹介・「この人が書いた記事をもっと読む」→ 紙の外に Follow us・特集・イベント。次の記事は無い（rel="prev" は HTML だけ）。
- **一覧とトップ**：トップは大1（写真 532×333＋題 23px／34.5px・右上 50px の NEW #bc441a）＋縦のカード 3列×2。縦のカードは 293px・写真 16:10（届く前は #d5e2e7）→ ピル 10px → 題 16／24 700 → 日付 12px（SP 1列・題 15px）。一覧は15本ごとに /category/work-life_2.html。ホバーで題の色 #3e7794 と影（.3s）。
- **ヘッダーと帯**：fixed の白いヘッダー PC 135px・SP 70px と、下端の共有の帯 PC 75px・SP 65px（rgba(61,173,214,.8)）を、下へ送ると両方隠し戻すと両方出す（transform .3s cubic-bezier(.39,.575,.565,1)）。トップと一覧は 97px の水色の分類の帯（6項目・28px のアイコン＋12px の白字）。
- **動き**：案内役の吹き出し「ぜひ、気になる記事を読んでみてね！」を 200ms ごとに1字ずつ（650ms で始まり 3,850ms で出そろい、5秒置いて繰り返す）、NEW の scale(1.3)・札の rotate(-20deg)・お知らせの ±20deg を 5s で無限に。遷移は transform .3s cubic-bezier(.175,.885,.32,1.275) が 47か所。prefers-reduced-motion 0。
- **色**：#fff 99回・#3dadd6 50・#3e7794 38・#19292d 29。白字／#3dadd6 2.58:1（帯・ボタン・タグ・共有の帯）、#3e7794／白 4.92:1。
- **データ**：BlogPosting（headline・image・datePublished「2026-09-08T08:00:00」時差なし・dateModified・publisher は name だけ・articleSection）。author・BreadcrumbList は無い。トップ・一覧は JSON-LD 0、トップの h1 は空。ダーク・文字の大きさは無い。
- **重さ**（measure.js・PC／SP）：記事 4.02／3.92MB（75件）・対談 5.42／5.45MB・一覧 9.29MB・トップ 18.29MB（PNG 8,598KB）。全部込み・展開後は記事 7.29MB（GTM 2,612KB・Facebook 885KB・X 514KB・Marketo 436KB）。広告枠と同意のバナーは無い。

### Noema Magazine（https://www.noemamag.com/ ・2026-12-06 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/・7,025px）、分類「Technology & the Human」（/article-topic/technology-and-the-human/・269本を12本ずつ）、エッセイ（/the-sounds-of-invisible-worlds/・3,128語・14,882px）、特集（/the-mars-delusion/・7,258語・30,820px）。Berggruen Institute の雑誌。WordPress（親 twentytwenty＋自前テーマ EOS）。選んだ理由：題の半分＋動く絵の半分の扉、題と引用に同じ表示用セリフ、棚ごとの淡い地。運営は 2025年の LA Press Club の賞で24（部門の内訳は確かめられなかった）。
- **本文**：IvarText 21px／30.996px（1.476）・649px・#000、1行 約58〜64字。段落の間 35px。SP 18／25.2（1.4）・350px・約36字。h2 は Inter var 700 24px／30px・字間 −0.9975px（SP も 24px）、前に hr 580px・1px #6d6d6d（article の5つ全部）。リンク #190000＋下線。文字の大きさ・ダークは無い。
- **記事の頭**：左の半分の縦の中央に題 EksellDisplay 61.75px／70.33px・字間 1.25px・#333・中央とリード IvarText 21／31.5 #333、右の半分に絵の mp4 649×813（autoplay・loop・poster 無し）。SP は絵が先（367×460）・題 30px。その下の中央に 種類｜分類 14px → BY 著者 20px → 日付 15px（いずれも Unica77 大文字）→ 共有の丸 5つ。書き手の紹介は右の欄外 x=1105・320px・18／27（SP は「CREDITS」13px #999 で畳む）。
- **目次**：無い。読む時間・進み具合も無い。h2 の id は article で5つ中1つ、long は8つとも（エディタの自動）。
- **部品**：引用は EksellDisplay 25px／31.25px・字間 1.25px・中央・649px、下に Facebook・X・メールの丸 35px（article 5・long 5）。写真は本文の列から全幅 1440px へ、2枚組は半分ずつ・説明は1つに。キャプション Unica77 13.62px #999（2.85:1）。朗読は Noa の iframe 580×110。表・コード・注は 0。
- **記事の終わり**：最後の段落の ::after に錬金術の「土」の記号 20px（.remove-symbol で消せる）→ 上下に黒 1px の罫で挟んだ斜体 21px「Enjoy the read? Subscribe…」→ 80px あけて上下 #c3c3c3 の罫で「MORE FROM NOEMA MAGAZINE」16px 大文字・中央、カード3枚 352×235（3:2）。3枚は新しい順で記事と関係が無く、次の記事は無い。
- **一覧**：罫で挟んだ絞り込みの帯（SEARCH・SORT BY DATE・SORT BY TOPIC〔select2〕・SORT BY TYPE、札 11px、入力欄 #f2f2f2・角 4px・171×45）→ 分類名 24px・説明 24px #999 → 「SHOWING 12 OF 269 RESULTS」→ 3列 352px・間 22px → 四角 50×50 のページ番号（いまは黒地、ほか #7c7c7c 4.17:1）。/page/2/ はあるが rel=next 無し。h1 0。カードは札の行 10px・字間 .75px（種類を左・分類を右）→ 題 IvarText 24／28 → 著者 16px 大文字。
- **トップ**：扉（最新の1本）→ 3枚の段 ×8 の間に MOST READ（#e5f3fc）・EDITORS’ PICKS（#f9f0f0）・BEST OF THE ARCHIVE（#fafae8）の横送り（slick）、棚の名前は 18px 大文字・中央 → ニュースレター #ebebeb。見出しは扉の h2 1つ。カードの題だけ Ivar が当たらず端末のセリフ（inspect：Liberation Serif 38%）。
- **ヘッダー**：sticky 129px（77px＋#8b0000 の帯 50px・画面の 14%）、送っても隠れない。三本線は label（tabIndex −1）で Tab が届かない。押すとヘッダーが下へ伸びて本文を押し下げる（PC 231px・SP 413px）。帯を閉じても覚えない。
- **色**：CSS の上位は #fff 86・#000 79・#6d6d6d 20、親テーマの #cd2653・#dcd7ca が使われずに残る。灰は #333（12.63:1）・#6d6d6d（5.17）・#7c7c7c（4.17）・#999（2.85）。記事の色の選択 eos-text-blue #006eb5（5.39:1）を38か所に用意。
- **文字**：EksellDisplayWeb-Large（.woff 29KB）・IvarText-Regular（.otf 100KB）・Unica77LL-Regular（.otf 67KB）・Inter var（.woff2 219KB、h2 と入力欄だけ）。html 10px の rem。題は calc(4.5rem + 1.1*(100vw − 45rem)/65) を @media (min-width:110rem) で 5.6rem に替えるが、@media の rem は 16px なので 1759px の 67.2px から 1760px で 56px に落ちる。
- **動き**：GSAP 3.12.5＋ScrollTrigger・ScrollSmoother・MorphSVG・ScrollTo を全ページで読み、見た4ページでは使っていない（ScrollTrigger 0）。transition は all .1s ease-out（16）・メニュー .3s。自前の keyframes は spin だけ。prefers-reduced-motion は main.min.css に 0、mp4 は reduce でも再生を続け、止めるボタンも無い。
- **広告と同意**：広告の枠 0・同意のバナー 0。帯と終わりの1行が紙の雑誌の販売。GTM・X の広告タグ・Parse.ly・Mixpanel を最初から読む。CLS PC 0.032・SP 0.054。
- **データと重さ**：Yoast の @graph（WebPage・BreadcrumbList ほか）と別の NewsArticle（url が http://、articleSection "Uncategorized"、dateModified 2026-05-28 は画面に無い）。measure.js で記事 PC 18.81／SP 18.84MB（mp4 10,258KB・JS 7,667KB）、特集 25.55／22.81MB、一覧 13.94MB、トップ 38.84／69.64MB（SP の mp4 57,977KB）。外部 JS 73本のうち 51本が wp-includes/js/dist（editor 1,538KB・block-editor 1,378KB・components 817KB ほかエディタの部品）。「もっと読む」の1枚目に最新の記事の mp4 5,108KB を毎ページ。

### MUBI Notebook（https://mubi.com/en/notebook ・2026-12-10 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/en/notebook・4,920px）、タグ Interviews（/posts/tag/Interviews・24本ずつ・29ページ）、記事（/posts/letter-from-tokyo・2,713語・12,821px）、座談会（/posts/persona-non-grata-a-roundtable-on-you-can-see-everything・24,575px）、紙の雑誌（/notebook/magazine）。映画配信の MUBI の読みもの。Next.js＋emotion。選んだ理由：細い 300 の Riforma 17px／1.8 の本文、記事に出る映画を右の欄に並べる、写真を白い幕に拡大。紙の『Notebook』Issue 4 が D&AD 2024 の Wood Pencil（ウェブの受賞は確かめられなかった）。計測の途中でサイトがこの環境のブラウザを止めたので、値は止められる前の measure.js・保存した HTML と CSS から。
- **本文**：Riforma 300 17px／30.6px（1.8）・#323232（12.82:1）。列は 768px〜 75%、1148px〜 58.33%＋左 16.66%、1528px〜 43.75%＋左 25%（1440px で 659px・1行 約86字、SP 360px・約43字）。段落の間 21px（行の高さより狭い）。CMS が段落ごとに style="text-align: justify;" を付け（article 34段落中32）、座談会は左そろえ。hyphens 無し。本文の中に見出し 0（h1〜h6 の規則は 34px）。リンク #001489 下線なし・ホバー #001aaf。文字の大きさ・ダーク無し。
- **記事の頭**：分類 h2 24px／24px 500 中央（「Notebook」#9b9b9b 字間 −0.7px＋「Festival」黒）→ 題 h1 41／50（SP 36／42）500 −0.6px #000 → リード 17／25（SP 15／20）#9b9b9b（2.78:1）→ 書き手 14px 500 黒「•」日付 12／18 字間 .4px 大文字 #9b9b9b → header の下 1px #eaeaea・下 40px → 扉の写真 659×461（本文の最初の段落の img、lazy・寸法なし）→ キャプション 14／25.2 #9b9b9b 上 −12px。右に検索 188×38 と Related Films（静止画 188×105・題 14px 大文字・監督 12px、article 3・long 4）。書き手7人の long では「•」と日付が次の行の頭に落ちる。更新日・読む時間なし。
- **目次**：無い（article・long とも）。ヘッダー 50px は固定、右の欄は固定しない。
- **部品**：写真 100%・上下 26px・cursor:zoom-in、押すと白い幕（opacity .3s）に transform .3s cubic-bezier(.2,0,.2,1) で拡大、reduced-motion で transition:none。img を押すだけでキーボードでは開けない。引用は padding-left 23px・斜体・1.6・::after の 4px #323232 の縦棒。座談会は段落の頭に「KATIE KADUE:」（strong・大文字）。表・コード・注の規則は 0。
- **記事の終わり**：ニュースレター（#f6f6f6・最低 224px・18px 600 大文字・紺の JOIN）→ Tags 8（14px 300 #9b9b9b）→ Facebook・X とコメント数 → コメント（書くのは会員）→ PREVIOUS FEATURES 4（新しい順・記事と関係なし）→ 足（編集方針・寄稿の案内 pitching guidelines・編集部のメール）。書き手の紹介・次の1本は無い。
- **一覧**：白い帯に「Notebook Interviews」24px → #eaeaea の地に白いカード 366×177、写真 183×177 を左半分に「Interview」の札を白で → 3列・間 16px（768px〜 2列、1528px〜 4列）→ ‹ 1〜6 … 29 ›。HTML は空で、API（630KB）から JS で描く。
- **トップ**：「Notebook」42／45 → 一行 13px #9b9b9b → 検索 500px → 扉 1130×450（題 30／38 白・大文字を明るい絵にじかに。幕なし）→ 紙の雑誌の帯 1130×183 → 新着 33.3% のカード（写真に種類の札、題 24／28・説明 14／19.6・書き手 12px 500・日付 12px 大文字）→ ニュースレター → SHOW MORE（枠 1px #666・ホバー opacity .6）→ FEATURED → POPULAR TAGS。
- **色**：#323232 55・#C8C8C8 50・#9B9B9B 34・#001489 28・#EAEAEA 27・#666 21・#7D7D7D 18・#F6F6F6 11（HTML と CSS の出現）。色は紺1つと灰の段。
- **文字**：Riforma LL（Regular・Medium・Bold・Heavy 850・Italic・MediumItalic）、KCompress、Tiempos Text・Headline。使うのは Riforma の 300 と 500。フォールバックを寸法合わせ（Riforma Fallback＝local(Arial)・size-adjust 106.70%・ascent 90.91%・descent 25.30%）。
- **動き**：ナビの項目 opacity 400ms（reduce でも止めない）、写真の拡大 .3s、SHOW MORE opacity .6。スクロールで起きることは無い。
- **広告と同意**：広告 0。配信の誘いの小窓 347×110 を左下に固定し、本文の列（x=343〜）に 34px 重なる（SP は本文5行を覆う）。同意の帯は出ない（足に Your Privacy Choices）。
- **データと重さ**：JSON-LD 0（5ページ）。og:url が相対（/notebook/posts/…・/en/ なし）。time は公開日だけ（ISO・Z）。measure.js で記事 PC 12.52／SP 10.92MB（JS 7,552KB・60%）、long 13.08／11.93、一覧 11.65／9.12、トップ 10.38／11.40、雑誌 16.60／14.63（mp4 1,997KB）。読むだけのページで reCAPTCHA の同じファイル 846KB を3回・Stripe 1,216KB・映画の再生器 castlabs 589KB・回線の測定 blip/1MB.data 1,024KB・登録後の絵 newsletter-success.png 305KB を読む。

### IDEO（https://www.ideo.com/thinking ・2026-12-14 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/・7,558px）、Thinking（/thinking・7,708px）、記事（/journal/its-time-to-tame-the-monsters-of-healthcare・読む時間 5分・12,215px／SP 17,331px）、おもちゃ18選（/journal/our-toy-inventors-top-18-toy-picks-for-2026・18,428px）、論考（/journal/the-ai-dividend・読む時間 9分・14,214px）。デザイン会社 IDEO の読みもの。Webflow＋Finsweet＋Swiper 12＋HubSpot。選んだ理由：暗い地に白い紙を敷き、左の列に記事の一文を貼りつけたまま本文を流す作り。Webflow Awards の Customer Website Experience of the Year に IDEO が載る（年は確かめられなかった）。
- **本文**：Manrope 400 18px／25.2px（1.4）・字間 .18px・#151f27（16.7:1）。列 670px・1行 66〜76字（SP 310px・30〜35字）。段落の間 40px（SP 32px）。節は h3 Manrope 300 40px／40px #536575（6.02:1・SP 32px）・下 32px。リンクは本文の色に下線。紙は .section-rich：#fff を外の #151f27 の上に左右 20px 内側（幅 1400px）・内 50px 20px。
- **記事の頭**：.line-global の枠 1px #536575・内 20px の箱を左右に割る → 左に h1 FH Oscar 300 120px／125px #d9ff00（SP 60／62.5）、右にリード 28／31.5 300 白（SP 30／33.75 と PC より大きい）と「Read time: 5 minutes」「Published: June 4, 2026」20／24 500 #d9ff00 → 全幅の扉の絵 1400px（lazy・寸法なし・元 3840px）→ Spotify の再生器。書き手・更新日・分類は画面に無い。
- **目次**：無い（3本とも）。代わりに左の列 656px に記事の一文（引用か問い）を FH Oscar 300 43.2px／43.2px で .block-sticky（CSS は top:6.25rem、計算値は 192px）。SP は static で本文の上に1回。
- **部品**：figure 670×377（下 40px）、figcaption 14／20 中央。論考の扉に「Art by …, with the help of OpenStudio, ChatGPT, and Gemini」。おもちゃ18選は見出しを使わず「番号. 名前（リンク） by 作り手」→「Who will love it:」→「What’s great about it:」→「—署名」を18品そろえる（署名は社員10人、6品に (IDEO invention)）。表・コード・注・blockquote は 0。
- **記事の終わり**：暗い地に戻って関連2本（h2 FH Oscar 300 40px #d9ff00）→ ニュースレター（#7b92a5 の地に HubSpot の7欄、規約のリンク #d9ff00 で 2.81:1）。書き手の紹介・共有・前後の記事は無い。
- **一覧**：h1 60／57 白に「Our thinking」「IDEO Edges」「The emerging wave」の3つの棚へのリンクを #d9ff00 で、間の「or」は白。カード a.line-global.is-hover：枠 1px #536575・内 20px、絵 360px → 左に題 40px 白・右に説明 20／23.2 500 #7b92a5 → 「Read →」と種類（Article・Interactive experience）を両端。ホバーで枠 #7b92a5（.3s）。Latest stories は Swiper の横送り。Finsweet cmsload（load-under）が ?7d907fb1_page=2〜45 を44回読む（7,626KB・6.8秒）。
- **トップ**：h1「Human-centered」（#d9ff00）の横で白い語10個（最後に先頭の design を重ねてつなぐ）が 108px ずつ約2秒ごとに上へ → Latest 3 → Featured Work（Swiper 6）→ 創業者の言葉と取引先の声 → よくある質問 5（FAQPage）→ ニュースレター。
- **色**：外の地 --ideo-darkest #151f27、線 --ideo-darker #536575、説明 --ideo-dark #7b92a5（暗い地で 5.17:1）、差し色 --ideo-alchemy #d9ff00（暗い地で 14.52:1、白で 1.15:1 なので白地では使わない）。ほかに --tim-brown・--optimistic-orange・--post-it など名前に遊びのある変数が20。CSS の出現は #fff 45・#76879d 17・#151f27 8・#a6b1bf 7・#7b92a5 5・#d9ff00 5。
- **文字**：FH Oscar（Regular・Bold・Light・Medium の OTF 4本 236KB・swap）と Manrope（webfont.js 経由で Google Fonts）。主に 300 を使い、太さでなく大きさと色で段を作る。試用版の名前の FHPhemisterDisplayTest の @font-face が残る。
- **動き**：ロゴは I・D・E・O の SVG 4枚（34×34）を段に置き、送ると I を +32px・E を −32px で一列に（SP 30×30・28px）、ヘッダー 160→130px（SP 136→80px）。リンクのホバーは box-shadow 0 2px 0 -1px #d9ff00（.3s）、ボタンは地 #d9ff00→#fff（.1s）。メニューは全画面に blur(14px) で5列＋検索、いまのページを #d9ff00。transition は all .3s が15。prefers-reduced-motion 0か所、IX2 の動きも reduce で止まらない。
- **広告と同意**：広告 0。Ethyca Fides の下の帯：PC 232px（26%）、SP 488px（58%）。「Accept only strictly necessary」と「Accept all」は同じ見た目。fides.js 190KB。CLS article PC 0.0063・SP 0.0561。
- **データと重さ**：Article（@id と mainEntityOfPage に「SLUG」が残る・headline に &#39;・author は Organization・dateModified 2026-11-18）・BreadcrumbList、一覧に CollectionPage・Blog・BlogPosting、トップに FAQPage。og:type website。measure.js でトップ PC 5.18／SP 2.53MB、一覧 13.64／12.33（HTML 7,888KB）、記事 7.51／3.29（Spotify の再生器 約800KB は PC だけ）、18選 6.28〜6.35、論考 14.40／9.20（節の絵 7枚 11,909KB・1枚 1,275〜3,058KB）。記事の転送は下まで 4,828KB・92件、Webflow の CDN が 67%。

### AIGA Eye on Design（https://eyeondesign.aiga.org/ ・2026-12-18 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/・5,849px）、Typography の一覧（/category/design/typography/・3,191px）、記事（/do-gender-neutral-pronouns-need-their-own-glyphs/・12,462px／SP 16,399px・段落12・図11）、長い記事（/women-of-psychedelic-design/・31,728px・段落58・図10・引用7）。米国のデザイン団体 AIGA の読みもの。
- **本文**：Suisse Neue Light（セリフ）22px／33px（1.5）、SP 18／27。段の幅 650px（.post-column max-width 724px − 左右 37px）、1行 50〜58字。段落の間 35px。リンクは文字 #000 のまま下線だけ #ff8c8c。本文に小見出し 0（2本とも）。前書き（再掲の断り）は同じ大きさの斜体の段落。
- **記事の頭**：中央に4段。分類 Chapeau Black 12px・字間 1px・大文字・#ff8c8c → 題 Chapeau Medium 45／56.25・字間 1px・幅 660px（SP 30／37.5）→ リード Maison Neue Medium 22／27.5・#524b48・幅 440px → 「Words by／Published on」の2列（12／18 #ff8c8c・間 38px）。更新日は出さない。その下の最初の図だけ 1292px（左右 74px）。題の要素は h3.post-title で、h1 は帯の中の 16px（ページに2つ）。
- **目次**：無い。下へ動かして帯の高さ（95px）を越えると body.post-is-scrolled で帯が #ff8c8c に替わり、白い目 44px・題 16／24（3行まで）・「SHARE: TWITTER FACEBOOK PINTEREST EMAIL」を載せる（元の帯の部品は top:-95px へ .3s）。上へ 300px 戻すか帯より上で外す。帯の下端に 2px の #000 の進み棒、width を「位置 ÷ 関連記事の上端」の % でスクロールのたびに書く。
- **部品**：図・図の列・引用だけ段を出る（margin −800px・width 100vw、左右 74px）。図の説明は Maison Neue Bold 12／18 #ff8c8c を図の左下に absolute、先頭に2桁の番号（01〜11）を 37px の幅で。図の列は slick で高さ 350px（SP 210px）、端で切れて見せ、← → のキーで送る。引用は Maison Neue Demi 40／50 #ff8c8c・左揃え・幅 1292px・上下 74px（長い記事に7つ）。alt 無し 記事 46／56・長い記事 49／58。
- **記事の終わり**：最後の段落の文末に目のマーク → 「SHARE:」＋4つ（12px 大文字）と分類 → 1px #ff8c8c の罫 → 「Related Articles」24px #ff8c8c 中央 → 3列のカード12本 → フッター（#ece2e2 → 黒の帯 © 2024）→ 後ろに fixed（z-index −1）で置いた #ff8c8c の幕にニュースレターと大きな目。著者紹介・次の記事は無い。右端 74px に縦書き（rotate 90°）の「RELATED ARTICLES」、押すと画面の右 984px に #ece2e2 の幕と2列のカード、タブは「CLOSE」に。ホバーで文字が1字ずつ 50ms ずれて −15px 跳ねる。
- **一覧**：分類名 24px #ff8c8c 中央 → 3列のカード（381px・列の間 74px・写真 381×259）12本。カード：分類 12px → 題 Chapeau Bold 18／22.5 字間 1px → 抜粋 14／21 #524b48。ホバーで3つとも #ff8c8c に .3s（写真は動かない）。読み込みの目印が下から 2,000px 以内で admin-ajax.php に POST して次の12本、URL を #2 に、カードを押すと #2:post_ID を replaceState で残し、戻ると2ページ目まで読み直してそのカードへ。このセッションの Chromium からは POST が 403 で12本から増えず、画面には何も出ない（エラー処理はコメントアウト）。/page/2/ と rel=next は無い。右端のタブは「SOMETHING DIFFERENT」（別の1本へ）。
- **トップ**：大1（1292×804、ホバーで hsla(0,100%,77%,.7) の幕と文字）→ 中2（609×414）→ 小3×2段 → 「Editors’ Picks」→ 横に流れる14本（382×260）→ 小3×2段 → 「Design History」→ 横に流れる14本 → 小3。SP は大1を別の組（320×218）に替え、下に 50px の3つのボタン（SEARCH・MENU・SOCIAL、地 #ece2e2・罫 1px #ff8c8c・押すと黒地）、上の帯は最初から #ff8c8c の 70px。
- **色**：main.css の16進の色 383個・72種。#fff 96・#ff8c8c 66・#000 40・#333 10・#337ab7 8 ほか Bootstrap 3 の名残、#ece2e2 6（帯の地）、#524b48 3（リード）。#ff8c8c は白地 2.24:1（分類・署名・図の説明・引用 40px・一覧の題 24px が全部これ）、#000／#ff8c8c 9.38:1、#524b48／白 8.54:1。
- **文字**：自前の Chapeau（Medium・Bold・Black）・Maison Neue（Medium・Demi・Bold）・Suisse Neue（Light・Regular・Medium）の16個の @font-face。どれも woff を woff2 より先に書いていて woff を落とす（記事 8本 331KB・長い記事 10本 418KB）。大きさは 12・14・16・18・22・24・40・45 の8段。
- **動き**：keyframes 0。all .3s ease-in-out が27か所、.15s が17か所。帯は top、進み棒は width を動かす。マウスが 120秒動かないと 100×100 の目をランダムな位置に出し、30秒ごとに足す。読み込み中は #ece2e2 の全面に 50px の GIF（.6s・.3s 遅れで消える）。三本線と縦タブは outline:none。prefers-reduced-motion 0件。
- **広告と同意**：広告 0・同意のバナー 0。GTM 2件 897KB（展開後）と GA。CLS PC 0〜0.019・SP 0.007〜0.047。
- **データと重さ**：JSON-LD 0（4ページ）。og:url・og:image が相対パス、トップの og:description が「TKTK」、記事の modified_time（2022-11-21）が published_time（2022-12-01）より前。measure.js でトップ PC 7.03／SP 5.97MB、一覧 2.44／2.44、記事 3.57／3.57（最初の図の GIF 1,351KB を SP にも）、長い記事 9.35／9.35（最初の画面から2秒で 10,477KB・45件）。ホストは自前・GTM・GA・cdnjs の4つ。jQuery 3.7.1・slick・lazysizes・Waypoints・Modernizr 2.8.3、main.css 224KB の多くが Bootstrap 3。

### SSENSE Editorial（https://www.ssense.com/en-us/editorial ・2026-12-22 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/en-us/editorial・3,513px）、Culture の一覧（/en-us/editorial/culture・3,643px）、聞き書きの記事（/culture/chris-black-hanover-profile・17,982px・問答 33組・写真 11）、論の長い記事（/fashion/anti-surveillance-clothing・9,168px・2,122語・引用 2）。通販 SSENSE の編集部の読みもの。
- **本文**：JHA Times Now SemiLight 20px／26px（1.3）・字間 −0.05px・#333、SP 18／24。文の列 625px（.ed-BodyText 705px の左右 40px）、1行 68〜77字（SP 約40字）。段落の間 0、1行目を text-indent 56px（SP 28px）。小見出し 0（2本とも）。本文前のリード 40／44・字間 −1px・幅 1000px（SP は本文と同じ 18／24）。
- **記事の頭**：左右半分（.ed-HeaderAlpha、高さ 1,080px）。左に題 Favorit SSENSE Inter1 95／94・字間 −4.5px・大文字・幅 640px → 70px 空けてリード Times Now 70／72・字間 −2.8px → 役割 14.25px サンセリフ＋名前 15px セリフのクレジット → 共有 3（20px）。右半分に写真 720×1080（2:3、帯の真下から）。SP は題 38／44 → リード 40／44 → クレジット → 写真 342×513。日付・分類・読む時間は画面に無い。
- **目次**：無い。帯は fixed 55px（SP 50px）で形が変わらない。区切りは写真だけ。
- **部品**：写真の置き方は4つ：頭の半分 720×1080・全幅 1440×960（3:2、SP 390×260）・本文幅 625×938（2:3）・2枚並び 660×990×2（間 40px、SP は縦に）。全部 .ed-LoadImage の padding-bottom で高さを先に取り、lazysizes の data-sizes="auto" と Cloudinary の w_480〜2048・f_auto（avif）。figcaption 0、写真の担当は頭と終わりのクレジットに。問答：問いは Favorit Regular 20／26・左 56px（padding）、答えは Times Now 20／26・1行目 56px 下げ。聞き手と相手の名前は問答の前に1回だけ。引用は本文の列のまま Favorit 38／44・字間 −1.25px・大文字・上下 40px（SP 20／26・左右さらに 35px）。本文のリンクは #979797（2.92:1）・下線・Favorit Regular 19px。
- **記事の終わり**：書き手紹介 1段落 → 中央のクレジット（Written by／Photographed by）→ 罫 1px #979797 の上の小見出し 14.25px 大文字で、左半分に RELATED STORIES 2本（310×222）、右半分に NEXT STORY 1本（660 幅）。共有・購読・コメントは無い。カードのホバーの変化 0。
- **一覧**：左 102px の列（STORIES・CATEGORIES 11、いまの分類に underline）＋「CULTURE／2026」66.5／72・字間 −2px ＋3列のカード（350px・写真 350×250・題 19／26 大文字 → 分類｜日付 15／18 の time datetime → 抜粋 20／26）18本 → NEXT（a href="…/page/2"・40px・最小幅 160px・1px #979797・角丸 10px）。SP は列を「Currently Displaying: CULTURE」の引き出しに替え、その箱が右端 413px まで出て横スクロール。トップも同じ組み（「STORIES 2026」）。
- **色**：top の CSS（HTML の中に 257KB）の上位は #000 74・#fff 68・#ccc 25・#888 21・rgba(0,0,0,.75) 21・#b6b6b6 14。読む字は計算値で全部 #333（12.63:1）、罫と NEXT の枠とリンクが #979797（2.92:1）、#c00・#ff2b00 はセールだけ。
- **文字**：Favorit SSENSE（Inter 40,976B・Regular 39,976B の woff2）と JHA Times Now SemiLight（16,200B）を res.cloudinary.com から。指定の太さは全部 100、段は 95・70・66.5・40・38・20・19・15・14.25・11 の10段で、太さで段を作らない。lang(ja)・(zh) に別の書体の積み重ね。
- **動き**：keyframes 3（読み込み中の点）。all .2s ×8、.2s ease left ×5、.25s ease top ×5、.35s ease transform ×3（SP のメニュー）。reduced-motion 0、暗い表示 0。
- **広告と同意**：広告の枠 0。OneTrust の帯が PC 1440×131（画面の 14.6%）・SP 390×158（18.7%）、otBannerSdk 480KB。Zendesk のチャット 2本 1,107KB・自前のチャット 844KB・Braze 197KB を読みものにも。
- **データと重さ**：記事は NewsArticle（headline・url・datePublished「2026-09-10T09:45:17」時差無し・articleSection・creator ["83"]、author・image・dateModified 無し）と OGP 一式。top・list は JSON-LD 0・OGP 0・title が通販の総称「Luxury fashion & independent designers | SSENSE」。measure.js で top PC 8.39／SP 8.59MB、list 8.38／8.57、記事 9.70／9.03（JS 7.3MB・76%、写真 1,123KB）、長い記事 8.70／8.73。タグ込みで記事 12,518KB・29ホスト。HTML に INITIAL_STATE（top 699KB）と CSS（記事 362KB）。

### Ableton Blog（https://www.ableton.com/en/blog/ ・2026-12-26 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/en/blog/・4,458px）、Artists の一覧（/categories/artists/・4,590px）、インタビュー（/lusine-melting-into-the-moment/・10,776px・問い 29・動画 4）、8回の連載（/create-your-first-track-in-ableton-live/・2,361px）。音楽ソフトの会社 Ableton の読みもの。トップ・一覧は古い作り（Django）、記事・連載は新しい作り（Umbraco のサイトビルダー）。
- **本文**：Futura PT 20px／28px・400・#000、地 #eee（body は #f3f3f3）。前書き x=278・幅 884px で1行 104〜117字（SP 16／22.4・325px・約50字）。段落の間 20px。記事は段落・問い・答え・動画を1つずつ別の section（usn_cmp_pods）にし、Lusine の記事で35区画、区画の上 60px。
- **記事の頭**：灰の帯（上下 60px）に札 2（span.cat-tag 16／20・縁 1px #000・内 2px 10px 3px）＋日付「Nov 09, 2026」（span、更新日無し）→ h1 90／108・700（SP 30／36）→ 帯の外に全幅の写真 1440×721。著者は頭に無く、本文の最後に「Text and interview: …」。リード無し。
- **目次**：無い（29の問いが h5）。右下に Back to top 60×60・rgba(0,0,0,.5)。連載は話のタブ：PC は左 300px に縦 8つ（20／26・500・内 5px 10px・間 8px・選ぶと黒地に白・background-color .15s）、SP は 325×39 のボタン（字 #dd4312）を押すと下に開く。回を替えても URL は変わらない。
- **部品**：問い 24／36・700（h5 の strong）x=241、答え 20／28 x=303（push-left、前書きより 25px・問いより 62px 右）。動画 957×539 は lazyframe（押すまで iframe 無し）・説明 div 14／16.8・600。引用は記事に1回、全幅の帯 #b6ffc0・字 60／78・400・8行・上下 60px（SP 24／36）。配りものは h3 45／63・700 の青 #0000ff のリンクと斜体の注「*Requires Live 12 Suite」。表・コード・番号の手順 0。
- **記事の終わり**：配りもの → 問答 → 「Follow … on Bandcamp and Instagram」と聞き手・写真の担当 → 空の section.meta-author-comments 60px → パンくず 14px。関連・次の記事・シェア・タグ 0。
- **一覧**：h1 60／78。3列 360px・x=120／540／960（間 60px）、写真 360×203（600×340・loading=lazy・幅と高さあり）→ 札（14／21・700・内 2px 12px・角0、地 Tutorials #00d2be・Downloads #ff8389・Artists #fed134・News #d5b3ff、黒の字と 8.86〜14.38:1）→ 題 h2 24／36 → 要約 18／27 → 「Tags:」と青 14px 700 のタグ。日付無し。ホバーで題・写真・札の何も変わらない。18本＋Load More（青 #0000ff・20px 700・6.5px 30px、PC +784KB・25件、URL 変わらず）。
- **色**：古い CSS の上位は #000 46・#fff 38・#eee 26・#ff00c2 12・#666 10、いまの所 #d34312（白で 4.58:1）。新しい CSS は区画ごとに色の組 --c1〜--c15（c4＝地 #eee・字 #000・リンク #0000ff、c15＝地 #b6ffc0）をクラスで選ぶ。リンク #0000ff は #eee で 7.41:1。
- **文字**：Futura PT の Book・Book Oblique・Medium の woff2 3本（90・98・83KB）。@font-face で bold に Medium を当て、700 の指定で Medium を描く。段は 90・60・45・24・20・18・16・14 の8段、字間は全部 normal。ナビは2段（上 20px 700・下 16px 700、いまの所 #d34312）。
- **動き**：区画ごとに fadeIn 1.2s（data-os-animation 36か所・jQuery Waypoints）、reduced-motion で .animated を 1ms。リンクは opacity・color .3s ease-in-out（40か所の transition に top・width・height まで並ぶ）。animate.css の keyframes 64個を読んで fadeIn だけ使う。
- **広告と同意**：広告 0。同意の黒い箱が左下に固定（PC 460px 幅・文 216px＋ボタン 104px、SP は y=477〜834 で画面の約42%）。Accept は青の全幅、Close・More info は縁 2px 白。
- **データと重さ**：JSON-LD 0（4ページ）。og:type website、canonical と og:url が http://、トップの description が空。measure.js（展開後）で top 2.52MB・list 2.57／SP 1.95・記事 6.94・連載 6.81（PC=SP）。転送は top 1,286KB／SP 902KB、記事 2,625KB、連載 2,505KB。記事の CSS 9本は link で読んだあと JS が XHR で同じ URL をもう一度取る（10件）。頭の写真は width=2500・q=100 の webp 1,154KB を SP にも、連載は見えない回の YouTube サムネイルまで i3.ytimg.com 1,377KB。

### Notion Blog — Tools & Craft（https://www.notion.com/blog ・2026-12-30 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/blog・3,123px）、分類 Inspiration（/blog/topic/inspiration・3,351px）、インタビュー（/blog/how-kim-shui-used-notion-for-nyfw・5,382px）、図の多い調査（/blog/research-on-the-shape-of-ai-at-work・9,525px）、CEO の論考（/blog/steam-steel-and-infinite-minds-ai・13,677px）。ソフトウェアの会社 Notion の読みもの（Next.js・画像は Contentful）。
- **本文**：Lyon Text 20px／31px（1.55）・rgba(0,0,0,.898)・oldstyle-nums を 700px（英語 約75〜80字）。SP も 20px／31px のまま 342px。段落を1つずつ `style="--rich-text-limit-max-width:700px"` の箱に入れ（essay で 49個）、段落の間 13px（.65em）。和文の明朝まで font-family に並べる。
- **記事の頭**：「Published 日付 in 分類」16px（分類は 15px の下線リンク rgba(0,0,0,.6)）→ h1 NotionInter 700 54/56・字間 -1.875px・840px（SP 32/40）→ 顔 48px＋By 名前 15/20＋役職 12/16 #a39e98（2.66:1）。アイキャッチは頭に出さず、題から本文まで 120px。日付は HTML の time を JS が読む人の時刻で書き直し、Asia/Tokyo では1日進む（HTML October 2 → 表示 October 3）。更新日は画面に無く、dateModified＝公開日。
- **目次**：無い。h2（32/40）に id 0・permalink 0（CSS に .GleVCa_permalink だけ残る）。左 200px の列に「← All posts」と SHARE THIS POST（11px・字間 .66px）を absolute で置き、送ると消える。
- **部品**：抜き出しの引用は 940px（本文から左右 120px）・NotionInter 600 32/40・rgba(0,0,0,.54)・中央・出典は役割だけ 16px（SP 500 22/28）。注記は #f2f9ff・角 12px・内 16px・左に 48px の絵・題 16/24 600・本文 16/24 #31302e。キャプション 15/22.5 .54 lining-nums の右に拡大（div role=button・tabIndex -1）。グラフは PNG（題・凡例・目盛りまで絵の中、alt は題だけ、?w=3840 を 700px に）。問答は太字の「Niki Frias:」→ 2回目から「NF:」。
- **記事の終わり**：（long のみ斜体の注と2回目の共有）→ 全幅 630px の営業の区画「Get pricing help, demos, use-cases, and more.」42/48＋Request a demo → フッター。次の1本・関連・同じ分類 0。
- **一覧**：トップと分類は同じ型。左 219×431px の柱を sticky top 122px（ロゴの h1 157×93・一言 15px・罫 40px・分類7つ 15px／行 30px、いまは .898／500）、右 987px に 464px×2 列のカード（絵 aspect-ratio 1200/630・角 6px／札 12/16 .54／題 h3 22/28 -0.25px／要約 16/24 .6／顔 36px）。カードに日付 0、ホバーで値が変わらない。1ページ10本、/blog/page/2・/blog/topic/inspiration/page/2 に aria-current。分類とページの遷移は 66〜112KB（flow.js）。SP は柱を上に置き分類を横一列にし、右端で切れる。絵の alt が「Background=Purple 200 (1)」「kim-shui-nyfw-2」。
- **色**：全部 tatami の変数。字 rgba(0,0,0,.898)（17.4:1）・補足 .54（4.61:1）・.6（5.74:1）・役職 gray-400 #a39e98（2.66:1）・青 blue-600 #0075de（白字 4.57:1）・注記の面 blue-100 #f2f9ff。カードの絵の地が淡い紫・桃・水色。
- **文字**：NotionInter（Inter 系）400〜700 と Lyon Text 400・italic・600 の2つ。段は 54・42・32・22・20・16・15・12・11。見出しの字間は負（54px -1.875・42px -1.5・32px -0.75・22px -0.25）。使わない Die Grotesk 143KB を preload。
- **動き**：色の .15s がほとんど。動画は preload=none で、画面に入ると JS が再生（3,108KB）。reduce でも再生し、画面の外へ送っても止めない・controls 無し。
- **広告と同意**：広告 0。同意（Transcend）は PC 右下 約400×380、SP は下 358×360 で画面の約43%。ja-JP のとき上に 44px の言語の帯。
- **データと重さ**：記事は BreadcrumbList＋Article（author は Person の名前だけ・image が「//images…」）、トップ・一覧は 0。og:type website・hreflang 13。measure.js（展開後）で top 5.72／SP 5.67MB・list 5.77・article 9.96／7.03・long 7.24／6.66・essay 9.33／8.99。毎ページ CSS 41本 1,986KB（転送 268KB）・実験の設定 JSON 927KB（転送 194KB）。転送は article 5,111KB（mp4 2,990）・essay 5,080KB（写真 3,124。2161×3386 の組織図を ?w=3840 で 1,181KB）。CLS は long PC 0.1096 のほか 0。

## 真似る型
見本16（北欧、暮らしの道具店・Quanta Magazine・YAMAP MAGAZINE・ほぼ日・Works in Progress・Linear Now・Google Design・Emergence Magazine・サイボウズ式・Noema Magazine・MUBI Notebook・IDEO・AIGA Eye on Design・SSENSE Editorial・Ableton Blog・Notion Blog）から。
1. **本文は細い列に、行間 1.75〜2.0**：518px・16/28（北欧）、560px・16/30（Quanta）、728px・18/36・字間 1px（YAMAP）、490〜700px・16/32・字間 .05em（ほぼ日、PC は手で 20〜26字に改行）。段落の間は行の高さ以上（北欧 PC 32px、Quanta 30px、YAMAP 60px、ほぼ日 32px、Emergence 32px＝行の高さ）。英文のセリフ体で大きく組むなら Emergence の 22.8/32（1.40）・684px・1行約65字（SP 17/22・約46字）。補足は列の外に出し、本文の幅を変えない（Quanta：右 64px あけて 300px、YAMAP：書き手は左 100px・共有は右 45px）。
2. **色は墨と灰に、ブランドの色を1つだけ**：北欧は灰の変数 #444 が 242回で橙 #f39800 はカートだけ、Quanta は #1a1a1a・#fff と橙 #ff8600 を線と点にだけ、YAMAP は #222・#545454・#fafafa で、赤はロゴの印とストアへのリンクだけ。ブランドの色を白地の小さな文字に使わない（Quanta の橙は 2.42:1）。
3. **運営の関わりを札と本文の外で言う**：北欧は「SPONSORED」の札、Quanta は記事の終わりの編集注記、YAMAP は記事の頭と一覧のカードの右端に「Sponsored」とタグ「PR」。札はすべてのカードに（YAMAP は関連のカードで抜けた）。
4. **一覧の次のページに URL を持たせる**：/note/page/2（北欧）、/mathematics/page/2（Quanta）、どちらも rel="next"。YAMAP は「もっと見る」で URL が変わらない（真似しない）。
5. **記事の終わりに「同じ分類の続き」を置く**：同じ分類の最新4本（北欧）、Also in 分類 3本＋全幅の NEXT ARTICLE（Quanta）、関連3本＋おすすめ4本（YAMAP）。全幅の次の1本まで置くのは Quanta だけ。
6. **記事とサービスをつなぐ場所を決める**：北欧は記事の終わりの商品の特集4件、YAMAP は写真の説明の終わりにアプリの地図・活動日記へのリンクと、本文の途中から出す自社の帯。Quanta は製品への導線を置かない。
7. **連載ごとの意匠は、骨組み1つと属性で**：ほぼ日は地・リンク・罫・話し手の色を #wrap の data 属性に、書体と幅を連載ごとの 0.5〜3.5KB の CSS に置き、dl の組みと終わりの型は全連載で同じ。北欧も連載名を記事の頭に置き、題材アイコン15種で記事ごとの印を替える（骨組みは同じ）。
8. **聞き書き・対談の組み**：話し手を dl の dt にして名前で色を替え、聞き手は「──」（ほぼ日）。北欧は「**岩佐さん**：」＋改行で、話し手を組みで区別しない。SP では名前を上の行に回す（ほぼ日）。名前を出さない問答なら、問いと答えで左の位置と太さを変える（Ableton Blog：問い 24／36・700 x=241、答え 20／28 x=303。SSENSE Editorial：問いは Favorit 20／26・左 56px）。
9. **記事の終わりを毎回同じ順に**：結びの1行（「（つづきます）」）→ 写真の担当 → 日付 → 前へ・目次・次へ（ほぼ日）。北欧は連載のもくじ → 取材相手 → 感想を送る。どちらも、ほかの連載の1本は Quanta の NEXT ARTICLE を足す。

10. **分類ごとに「地の色と字の色」の対を変数で持つ**：Works in Progress は --color--science #363b8f／#d8d9f1 など4組を、トップの特集カード 31枚と一覧の大きなカードの地に大きく使う。Quanta は記事ごとに --theme-accent など3つ、ほぼ日は連載ごとに #wrap の data 属性。どれも骨組みは1つで、色だけを差し替える。
11. **号・連載の区画を、上の帯で「いまどこ」と示す**：Works in Progress はトップの 72 の号の区画をスクロールで拾い、罫で挟んだ帯を「Issue 24 ｜ June 2026」に替え、押すと号の一覧から区画へ飛べる。記事なら同じ帯を「いまの節」に使える。
12. **欄外の注を本文の行の横にそろえる**：Works in Progress の ReferenceSidebar（注の行の offsetTop − それまでの注の高さ、最小 20px を grid-template-rows に。ResizeObserver で並べ直し、並べ終わるまで opacity 0）。SP は本文の下に積む。

13. **図だけ本文より広く出し、キャプションは本文の列へ戻す**：Linear Now は本文 624px に図 976px（1.56倍）・動画 1,328px、キャプション 12px を 624px に戻す。Quanta は補足を列の外に置いて本文の幅を変えない。本文の列は細いまま、画面の写しや図だけを大きく見せられる。
14. **図を押すと拡大の窓、SP には縦に切り直した図**：Linear Now は図全体を button（aria-label）にし、role=dialog・aria-modal の窓でフォーカスを移し、Esc で押した図へ戻す。SP には 2352×2720 などの縦の版を別に用意する（出し分けは rules.md 36 のとおり picture か lazy で）。
15. **文字の灰を段の変数にし、ダークとライトを対で持つ**：Linear Now は primary・secondary・tertiary・quaternary の4段を [data-theme] で対に（本文 secondary 13.64:1）。ほかの見本も墨と灰の段（北欧 #444、YAMAP #222・#545454）。一番薄い段（Linear の 3.45:1）は線・点だけにし、メタの文字は tertiary（6.13:1）までにする。
16. **製品の更新の記録は、横の線に点、新しい1件だけ色**：Linear Now の Changelog（4件・題 15px・説明2行・最新の点だけ赤）。古い記事は1行 56px の Archive に切り替える（題と書き手・日付だけ）。

17. **テーマは「種の1色＋調子の表」から作る**：Google Design は neutral の明に地 99・面 95・字 5・強調 primary 40、暗に地 5・面 20・字 100・強調 primary 90 を当て、Material Color Utilities で種から9つの変数を作る。Works in Progress の分類ごとの対（型10）、Linear Now の文字の灰4段（型15）を、手で選ばず表で作る形。調子の差を大きく取るので、種を替えても字と地は 13:1 以上（記事 18.90:1）。
18. **区画の印が画面の中央を越えたら、ページ全体の地と字を替える。戻ったら1つ戻す**：Google Design は ScrollTrigger の "top center" で onLeave にテーマを積み、onLeaveBack で外す。.4s cubic-bezier(0,0,.25,1)。トップの特集2で #12110c → #fdfdf5。Works in Progress の上の帯（型11）が「いまどこ」を文字で言うのに対し、地の色で言う。
19. **カードにホバーしたら、その写真の主な色でページを染める**：Google Design は写真ごとに主な色（colors.dominant）を持ち、ホバーでそのテーマを積み、離れると外す。マウスのある端末だけ。
20. **札は2種（分類・話題）を同じピルで**：Google Design は高さ 36px・枠 2px・角 100px・14px、分類の札に data-is-category、ホバーで地と字を入れ替え .25s cubic-bezier(0,.4,.2,1)。一覧・トップ・Related のカードで同じ部品。
21. **可変書体の幅の軸で、題とナビの声を分ける**：Google Design は Roboto Flex を題・カードの題に font-stretch 120%・800、全画面メニューに 60%・600（同じ 61.67px）。書体を増やさずに2つの役を持たせる。
22. **区画の間を1つの値にそろえる**：Google Design は段落の塊・写真・図・見出しのどの間も PC 120px・SP 32px。YAMAP の段落の間 60px のように、本文の中の間とは別に「区画の間」を1つ決める。
23. **一覧と棚を媒体（読む・聴く・観る）で分ける**：Emergence Magazine は引き出しのタブ All stories／Read／Listen／Watch と、トップの「Read: / Listen: / Watch:」の段（左に段の名前、右に 199×279 の縦長3枚）。朗読や映像を持つ読みものは、分類（随筆・詩・対談）とは別の軸として媒体を先に選ばせる。
24. **朗読と寄稿者の紹介は、本文の左の余白に畳み、再生は画面下の帯で続ける**：Emergence Magazine は幅 378px の余白に 53px の再生の丸と「Narrated by」、「CONTRIBUTOR BIOS ▸」で 318px の紹介。再生すると下に 64px の帯（10秒戻し・送り・時刻・購読）。読みながら聴け、記事を移っても帯が残る。
25. **見出しで区切らない読みものは、章の頭の数語と、上の帯の題と進み棒で位置を言う**：Emergence Magazine は最初の数語を大文字に（本文と同じ大きさ）、帯 63px に題と著者、下端 2px の進み棒。Works in Progress の帯（型11）と同じ「いまどこ」を、目次を置かずに示す形。長い記事（Emergence の long は約4,600語）では章の頭に id も振る（振っていないのは反面教師）。
26. **記事の頭は「絵 → 題 → by → 日付 → リード」の5段で、題の上に何も置かない**：Emergence Magazine は題 34px 大文字・by 22.8px 斜体・日付 12px の下線・リード 700 を本文と同じ幅と大きさで。リードは太さだけを変えて本文へつなぐ。
27. **引用は本文と書体を替えて全幅に**：Emergence Magazine は本文のセリフ体に対して GT America 900 32px／40px・中央・幅 1253px（SP 24／30）、上下に地の余白。本文と同じ書体の斜体にすると段落と見分けにくい。
28. **本文の紙を地に載せる2段**：サイボウズ式は外の地 #e6eef1 に白い紙 960px、中の列 640px（16／27.2・字間 .05em・段落 35px）。紙の外に区画（Follow us・特集・イベント）を置き、記事と回遊の境を地の色の1段で言う。
29. **対談は顔の左右と吹き出しの地で話し手を分ける**：サイボウズ式は顔 70px＋名前 11px 700、吹き出し 460px・内 25px・角 10px、4色（#edf3f5・#f1e8e6・#e6f1e8・#f1f0e6）から話し手ごとに選び、話していない側を 90px 空ける。ほぼ日の dt の名前の色（型8）より、名前を読まずに追える。
30. **一文を拾うマーカーは地だけ塗る**：サイボウズ式は #bef1fb（12.29:1）を span に。ただし記事1本 17か所は多く、拾う意味が薄れる。節に1〜2か所。
31. **作った人を役ごとの帯で毎回**：サイボウズ式は「執筆」「撮影・イラスト」「編集」の帯 80px ごとに 160px の顔・名前 19px・紹介・その人の記事へのリンク。編集者まで顔を出し、会社の読みものの書き手を見せる。
32. **ヘッダーと下の共有の帯を対で出し入れ**：サイボウズ式は下へ送ると上 135px（SP 70px）と下 75px（SP 65px）を両方隠し、戻すと両方出す（transform .3s）。戻したときだけ共有を出すので、読む間は画面を覆わない。

33. **記事の頭は「題の半分＋絵の半分」、SP は絵が先**：Noema Magazine は左の半分の縦の中央に題 61.75px・中央とリード、右の半分に縦長の絵 649×813（0.798）。題の上に何も置かない点は Emergence Magazine（型26）と同じで、絵を題の上でなく横に置く形。
34. **メタは題の下の中央に縦の列で、書き手の紹介は本文の右の欄外へ**：Noema Magazine は 種類｜分類 14px → BY 著者 20px → 日付 15px → 共有の丸、紹介は x=1105・320px を本文の1段落目と同じ高さに（SP は「CREDITS」で畳む）。Emergence Magazine（型24）が左の余白に畳むのと逆の側。
35. **見出しの前に細い罫を1本、見出しは本文と別のサンセリフ**：Noema Magazine は hr 580px・1px #6d6d6d → Inter 700 24px（本文は IvarText 21px）。セリフの本文の中で、節の始まりを罫と書体の2つで言う。
36. **最後の段落に終わりの印を打ち、罫で挟んだ1行、罫で挟んだ「もっと読む」**：Noema Magazine は ::after に 20px の記号（.remove-symbol で消せる）→ 黒 1px の罫で挟んだ購読の1行 → 80px あけて #c3c3c3 の罫に3枚。ほぼ日の「（つづきます）」（型9）と同じ「ここで終わり」を印で言う。3枚は記事と関係のある続きにする（Noema は新しい順で、真似しない）。
37. **カードの札の行は種類を左・分類を右に両端そろえ、同じ部品を一覧・トップ・記事の終わりで**：Noema Magazine は 10px・字間 .75px・大文字 → 題 24／28 → 著者 16px 大文字。
38. **メニューは重ねずにヘッダーを伸ばして押し下げる**：Noema Magazine は PC 231px・SP 413px。閉じれば読んでいた位置に戻る。ただし開く部品は button にする（Noema は label で Tab が届かない）。

39. **段落の間を行の高さより狭くし、見出し無しの長い文を続けて読ませる**：MUBI Notebook は 17px／30.6px に段落の間 21px（行の 0.69 倍）。北欧・Quanta・Emergence（型1）の「段落の間＝行の高さ以上」と逆の選び方で、手紙や批評のように段落が続いて1つの論になる文に。
40. **本文の列を画面幅の割合で段ごとに**：MUBI Notebook は 768px〜 75%、1148px〜 58.33%＋左 16.66%、1528px〜 43.75%＋左 25%（1440px で 659px）。広い画面ほど割合を下げて、行が伸びすぎないようにし、空いた右に 188px の欄を置く。
41. **区画の名前は「灰のサイト名＋黒の分類名」の1部品を、記事の頭と一覧の頭で共有**：MUBI Notebook の「Notebook Festival」「Notebook Interviews」（24px 500・中央）。パンくずを置かずに、どの棚にいるかを1行で言う。
42. **記事に出る物（映画・商品・場所）を右の欄に並べる**：MUBI Notebook の Related Films（188×105・題 14px 大文字・監督 12px、3〜4本）。運営のサービスにある物へ、記事の途中で寄り道できる。YAMAP の写真の説明の終わりのリンク（型6）より目立ち、本文を割らない。
43. **写真を押すと、地と同じ白の幕に拡大し、reduce では動かさない**：MUBI Notebook は幕 opacity .3s・写真 transform .3s cubic-bezier(.2,0,.2,1)・z-index 10／11。Linear Now（型14）の窓と同じく、押すものは button にして Esc で戻す（MUBI は img で、キーボードで開けない）。
44. **一覧のカードは、灰の地に白いカードで写真を左半分に**：MUBI Notebook は #eaeaea に 366×177、写真 183×177・札を写真の左上に白で。3列でもカードの中は横組みなので、題が4行まで入る。
45. **座談会は話し手の名前を太い大文字で段落の頭に**：MUBI Notebook の「KATIE KADUE:」（7人）。ほぼ日の dt の色（型8）・サイボウズ式の吹き出し（型29）より小さな仕掛けで、人数が多いときに向く。

46. **記事の論を一文にして左の列に貼りつけ、右に本文を流す**：IDEO は左 656px に引用か問いを 43.2px／1.0・300 で sticky（計算値 top 192px）、右 670px に本文 18／25.2。目次の代わりに「何を言う記事か」を出し続ける。SP は static で本文の上に1回。節の多い記事では、一文の下に目次を足して一緒に貼りつける（IDEO は高さ 1万px を超える記事でも目次を置かない。rules.md 1）。
47. **記事の頭は、線の箱を左右に割り、題とリード＋メタに分ける**：IDEO は枠 1px #536575・内 20px、左に題 120／125・300、右にリード 28／31.5 と「Read time」「Published」を差し色 20px 500。Noema（型33）の「題の半分＋絵の半分」に対して、絵は箱の下に全幅で出す。書き手と更新日もこの右の半分に入れる（IDEO は入れていない）。
48. **ロゴを部品に分け、送るとそろえてヘッダーを細くする**：IDEO は I・D・E・O の4枚のタイルを段に置き、送ると I を +32px・E を −32px で一列に（ヘッダー 160→130px、SP 136→80px）。transform だけで、ロゴの形がそのまま「読み始めた」合図になる。reduce では最初から一列にする（IDEO は止めない）。
49. **カードは題と説明を左右の半分に、下の端に「読む →」と種類**：IDEO は絵 → 左に題 40px 白・右に説明 20px #7b92a5 → 「Read →」差し色と種類「Article」「Interactive experience」を両端。ホバーは枠の色だけ（#536575→#7b92a5・.3s）と 1px の下線。
50. **蛍光の差し色は、暗い地の上の字と大きなボタンの地にだけ**：IDEO の #d9ff00 は #151f27 で 14.52:1、白で 1.15:1。白い紙の中では一度も使わない。読みもので使う色の変数は5つ（darkest・darker・dark・alchemy・bright）。
51. **一覧の題を、棚の名前を「or」でつないだリンクにする**：IDEO の「Our thinking or IDEO Edges or The emerging wave」60px（棚名が差し色のリンク、「or」は白）。MUBI（型41）の「サイト名＋分類名」より一歩進めて、題そのものを棚の入口にする。
52. **品を並べる記事は、同じラベル2つと署名で全品をそろえる**：IDEO のおもちゃ18選は「番号. 名前（リンク） by 作り手」→「Who will love it:」→「What’s great about it:」→「—署名」を18品とも。選んだ人の名前が品ごとに付き、会社の読みものの「誰が選んだか」を見せる。
53. **絵の作り手と使った道具をキャプションに**：IDEO の論考の扉「Art by Mark del Lima, with the help of OpenStudio, ChatGPT, and Gemini」（14／20・中央）。生成の道具を使った絵は、そのことも書く。
54. **記事の頭は中央に4段（分類 → 題 → リード → 署名の2列）を積み、最初の図だけ全幅に**：分類 12px・題 45／56.25（SP 30）・リード 22／27.5 の灰 #524b48・署名 12px を2列（AIGA Eye on Design）。題の上に分類だけ置くのは #26（Noema の5段）と同じ考えで、メタを題の下の中央に置くのは #34 と同じ。分類と署名の色は白地 4.5:1 以上で（Eye on Design の #ff8c8c は 2.24:1）。
55. **余白を1つの単位と、その半分で決める**：Eye on Design は 74px（図の左右・引用の上下・カードの列の間）と 37px／35px（段の内側・段落の間）。#22（区画の間を1つの値に）を、区画の中の余白まで広げたもの。
56. **図の説明に2桁の通し番号を付け、番号の幅を決めておく**：01〜11 を 37px の幅で、説明 12／18 を図の左下へ（Eye on Design）。図の列（高さ 350px・← → で送る）でも番号は続ける。
57. **下へ読むと帯を差し色に替え、題・共有・進み棒を載せる。上へ 300px 戻すと元の帯**：帯 95px（SP 70px）、題 16／24 を3行まで、進み棒 2px の黒は関連記事の上端で 100%（Eye on Design）。#25（Emergence の帯と進み棒）・#32（ヘッダーと共有の帯を対で）と同じ組。進み棒は transform で（Eye on Design は width）。
58. **関連の入口を2つ：記事の下の一覧と、読みながら押せる端のタブ**：右端 74px の縦書きのタブを押すと、画面の右 68% に幕（地 #ece2e2・2列）、タブは「CLOSE」に。ホバーで1字ずつ 50ms ずつ跳ねる（Eye on Design）。タブにフォーカスの輪を残す。
59. **カードのホバーは写真を動かさず、文字（分類・題・抜粋）を全部差し色に .3s**：Eye on Design の一覧・関連・トップで同じ。#19（写真の色で染める）より軽い。
60. **一覧から記事へ行くとき、戻り先（ページ:カード）を URL に残す**：Eye on Design は #2:post_ID を replaceState で残し、戻ると2ページ目まで読み直してそのカードへスクロールする。続きは #4 のとおり URL のあるページでも読めるようにする（Eye on Design は /page/2/ が無く、読み込みが 403 でも無言）。

61. **書体を2つ、細さを1つにして、段は大きさと大文字で作る**：SSENSE Editorial は題 95 大文字サンセリフ → 頭のリード 70 セリフ → 本文前のリード 40 → 本文 20 で、指定の太さは全部 100。太字を使わないので写真に字が負けない。日本語に移すなら細いゴシックの題＋明朝の本文、行の高さは 1.3 のままにせず 1.8 以上。
62. **聞き書きは、問いと答えを書体で分け、名前は最初の1回だけ**：SSENSE は問いをサンセリフ 20／26・左 56px、答えをセリフの1行目 56px 下げ、段落の間 0（33問）。ほぼ日の「名前を dt にして色を替える」と並ぶ、もう1つの組み方（#8）。
63. **長い記事の拍を、写真の4つの幅で作る**：頭の半分 720×1080・全幅 1440×960（3:2）・本文幅 625×938（2:3）・2枚並び 660×990×2 を順に替える（SSENSE の聞き書き 17,982px に写真 11）。比率は 3:2 と 2:3 だけ。全部比率の箱で先に高さを取る。小見出しが無いなら、写真の前に節の見出しを足して目次につなぐ（SSENSE は 0）。
64. **記事の頭を左右に半分ずつ**：左に題・リード・クレジット、右に縦長の写真を帯の真下から画面の下まで（SSENSE 720＋720）。SP は題 → リード → クレジット → 写真の縦の順。#54（中央に4段）と並ぶ、写真の強い記事の頭。
65. **記事の終わりは、関連2本と次の1本を罫の上の小見出しで左右に**：SSENSE は RELATED STORIES 2本（310×222）＋NEXT STORY 1本（660 幅）、その前に中央のクレジット。Quanta の全幅の NEXT ARTICLE（#5）を、関連と同じ段に収める形。

66. **連載の回は、PC で縦のタブ・SP で同じ物の開閉に**：Ableton Blog の8回の連載（左 300px に 20／26・500 の回を縦に、選んだ回は黒地に白・background-color .15s。SP は 325×39 のボタンで下に開く）。回の番号を URL に持たせる（Ableton は持たない）。
67. **記事の真ん中に1回だけ、全幅の色の帯で大きな引用**：Ableton Blog（#b6ffc0・60／78・上下 60px、SP 24／36）。色は区画の色の組（c15）として持ち、本文の地 #eee と1段で切り替える。

68. **一覧は sticky の柱と2列のカード、本文は段落ごとの幅の箱**：219px の柱（top 122px）にロゴ・一言・罫・分類を置き、右に 464px×2 の 1200:630 のカード（Notion Blog）。本文は段落・引用・図を別の箱にし、幅を変数で部品ごとに替える（Notion Blog：本文 700px・引用 940px）。本文の数字は oldstyle-nums・キャプションは lining-nums。
## 反面教師
- 日付を記事の最後に置く。頭では「いつの話か」が分からない（北欧、暮らしの道具店：編集部のおすすめの下に 12px）。
- 本文の写真に width/height も lazy も無い（北欧、暮らしの道具店：PC CLS 0.0642・long の SP で写真 1.68MB）。
- 解析タグを自社ドメイン経由で 2.28MB 配る、CSS にソースマップを 886KB 埋め込む（北欧、暮らしの道具店）。
- 読みもののページで決済のトークン JS を読む（北欧、暮らしの道具店：mul-pay 79KB）。
- 材料を p＋br、手順を文字の「1.」で書き、Recipe の構造化データも無い（北欧、暮らしの道具店のレシピ記事）。
- 補足の文字を薄い灰にする（北欧、暮らしの道具店：キャプション #808080 3.95:1・日付 #888 3.54:1・#999 2.85:1）。
- ピンチでの拡大を止める（北欧、暮らしの道具店：user-scalable=no）。
- 画面に更新日を出さない（Quanta Magazine：dateModified 2026-10-27・画面は公開日だけ）。
- 本文の動画を自動再生で読み、reduced-motion でも止めない（Quanta Magazine：記事 SP 15,987KB・prefers-reduced-motion 0か所）。
- 閉じたコメント欄の部品を最初から読む（Quanta Magazine：Disqus 2.42MB）。
- PC 用と SP 用の図を両方読み、片方を隠す（Quanta Magazine：SVG 合計 1,207KB）。
- 全幅の「次の記事」に小さい画像を引き伸ばす（Quanta Magazine：520×292 を 1440×600）。
- 全画面メニューが Esc で閉じない（Quanta Magazine：PC・SP とも）。
- 目次を button で作り、見出しに id を付けない。h2 だけで、押すと 0ms で飛び、URL もいまの節も無い（YAMAP MAGAZINE）。
- 写真の説明を p の中の span に style で書き、figure を使わない。alt をほぼ空にする（YAMAP MAGAZINE：article 29枚中23）。
- SP の h3 を本文より小さくする（YAMAP MAGAZINE：15px と 16px）。
- 関連記事のカードだけ Sponsored の札が抜ける（YAMAP MAGAZINE：long の関連3本がすべてスポンサー記事）。
- 「もっと見る」で URL を変えない（YAMAP MAGAZINE）。カードの題を HTML で約40字に切る。
- SP で自社の帯が画面の17%を覆い続ける（YAMAP MAGAZINE：390×147）。
- ダークでロゴが黒のまま残り（1.20:1）、端末の設定を見ない（YAMAP MAGAZINE）。
- JSON-LD 0・記事の meta description 無し・トップの h1 0（YAMAP MAGAZINE）。
- 題を GIF にし、h1 に alt の空の写真を入れる（ほぼ日：h1 の文字が空、回の題は alt にだけ）。
- 記事の頭に日付も聞き手も置かず、終わりに英字の曜日つき「2026-11-06-FRI」だけ（ほぼ日）。
- 書体を毎回 API で作り、body の字を丸ごと送る（ほぼ日：long 585字で 702KB）。
- 話し手の色・カードの説明・ヒーローの白字を地で計算しない（ほぼ日：#0a8a93 3.70:1・#939393 3.07:1・白／#c1ab53 2.28:1）。
- SP の本文を 14.4px にする（ほぼ日：PC 16px を SP で 0.9倍）。
- 目次の柱を 330px 取ったまま空にする。見出しの id はあるのにつながない（Works in Progress：long 16,630px）。
- キャプションを 10px、カードの抜粋を 12px にする（Works in Progress：inspect の FAIL 7 の元）。
- 古い記事の図を元のサイズの PNG のまま読む・alt を空にする（Works in Progress：fig_3.png 2,489KB）。hero を preload と img で2回読む（475KB ×2）。
- SP の同意の窓を画面の 43% にする（Works in Progress：374×379。PC は 89px の帯なのに）。
- 部品の JS を読んでおいて CSS で消す（Works in Progress：引用の共有 10KB・固定の印刷版の札）。押せる枠全体を a にして中に閉じる button を入れる。
- 画面に入ったリンクを全部先読みする（Linear Now：記事を下まで送ると ?_rsc= が 39本・1,155KB、フッターのリンクまで。トップは展開後 13,484KB）。先読みは絞り込みの札と本文のカードに絞る。
- 図の PNG を表示の4倍の幅で、srcset 無しで配る（Linear Now：3904px を 976px に、q=95）。
- 見出しを h1 → h3 にし、id も目次も付けない（Linear Now：long 9,135px）。JSON-LD 0・記事の meta description 無し。
- 共有で写す URL が canonical と違う（Linear Now：/blog/<slug>、canonical は /now/<slug>）。SP では共有のボタンが消える。
- 斜体を本の題1か所のために 380KB 読む（Linear Now：InterVariable-Italic）。
- ライトに切り替えても本文の図が暗いまま（Linear Now）。カードのメタを 3.45:1 の灰に、SP の本文を 15px に（Linear Now）。
- 本文を 1100px・18px にして1行 約135字にする（Google Design：article・long・long2）。英語は 65〜75字、日本語は 38〜45字に。
- 記事に日付・更新日がどこにも無い（Google Design：画面・HTML・JSON-LD とも 0）。
- 16,916px の対談に目次も見出しの id も無い（Google Design：h2 の id 0）。
- アニメーション GIF を画像の変換に通しても縮まない（Google Design：/_next/image?w=1920 で 24.3MB・23.7MB・22.7MB、長い対談の転送 91MB）。動画にして poster を付ける。reduce でも止まらない。
- 一覧のカードの一部が外のサイトへ飛ぶのに印が無い（Google Design：Guides 10本中 4本が 308）。全体ナビに分類の入口が無い。
- 一覧に h1 が無く、送ると足すだけで URL・件数が無い（Google Design：/category/guides）。
- メニューと検索の入口を div tabindex=0 にし、:focus-visible を書かない（Google Design）。
- Related を新しい順の 10本にし、記事と関係の薄いものが並ぶ。次の1本・共有が無い（Google Design：article）。
- img を fill（absolute）で寸法無しにし、SP の CLS が 1.82（Google Design：long2）。
- 著者・日付・選ばれていないタブを黒の透明度で薄くする（Emergence Magazine：rgba(0,0,0,.3)＝2.12:1、種類の札 .2＝1.61:1）。
- 一覧を JS の引き出しだけにし、URL のある一覧を作らない（Emergence Magazine：/media_type/read/ は題をつないだ1段落、引き出しは開くたびに 723KB・419行）。
- 検索で0件のときに0件と言わない（Emergence Magazine：意味の無い語でも別の記事が並ぶ）。
- トップの全面の動画を画面の外でも読み続ける（Emergence Magazine：3本で 82,590KB、reduced-motion でも止まらない）。
- author.name に「by」を入れ、wordCount を 6 のまま出す（Emergence Magazine）。
- 白字をブランドの水色の地に置く（サイボウズ式：#fff／#3dadd6 2.58:1、分類の帯 12px・ボタン・タグ・共有の帯）。
- 題を描き込んだアイキャッチを 1280×800 の PNG・1.4〜1.7MB のまま 293px のカードに（サイボウズ式：トップの PNG 8,598KB・18.29MB）。
- 案内役の1字ずつの吹き出し・NEW・札・お知らせを無限に動かし、reduced-motion 0（サイボウズ式）。
- 目次の id を JS で後付けし、0ms で飛んでヘッダーは隠れたまま、いまの節の印も無い（サイボウズ式：long 24,893px）。
- メニューを a href="#" にし、名前も開閉の状態も無く Esc で閉じない（サイボウズ式）。
- 執筆・編集の帯は画面にあるのに JSON-LD に author が無い。日付に時差が無い。更新日は画面に出さない（サイボウズ式）。
- 共有を各社の公式の部品で全記事に読む（サイボウズ式：fbcdn 544KB・platform.twitter.com 453KB ほか）。同意の窓なしで広告のタグを読む。
- 長い特集（7,258語・30,820px）に目次・読む時間・進み具合が無く、h2 の id も記事によって無い（Noema Magazine：article は5つ中4つ無し）。
- 三本線のメニューを label で作り、Tab が届かない（Noema Magazine：tabIndex −1・名前無し）。
- 扉と「もっと読む」の mp4 を poster も preload も無く autoplay し、reduced-motion でも止めず、止めるボタンも無い（Noema Magazine：SP のトップ mp4 57,977KB、もっと読むの1枚目に最新の記事の 5,108KB を毎ページ）。
- 公開の画面にブロックエディタの JS を 51本配り、GSAP の5つも使わずに読む（Noema Magazine：editor 1,538KB・block-editor 1,378KB）。
- 流れる大きさの式を rem で書き、@media の rem（16px）と html の rem（10px）が食い違って、1760px で題が 67.2px → 56px に落ちる（Noema Magazine）。
- トップのカードの題だけ書体の指定が抜け、端末のセリフで描く（Noema Magazine：Linux で Liberation Serif が画面の字の 38%）。
- 薄い灰の補足（Noema Magazine：写真の作者と一覧の説明 #999 2.85:1、ページ番号 #7c7c7c 4.17:1、Go 2.37:1）。NewsArticle の url が http://・articleSection "Uncategorized"・更新日は画面に無い。
- 読む文字（リード・日付・キャプション・タグ）を #9b9b9b（2.78:1）に（MUBI Notebook）。
- 配信の誘いの小窓 347×110 を左下に固定し、本文の列に 34px 重なる。SP では本文5行を覆う（MUBI Notebook）。
- 両端そろえを CMS が段落ごとに inline で付け、記事ごとに揃え方が変わる。hyphens 無しで SP 43字の行に穴（MUBI Notebook）。
- 扉の写真まで loading="lazy"・寸法無し。白い題を明るい絵の扉にじかに重ねる（MUBI Notebook）。
- 読むだけのページで reCAPTCHA を3回（2,538KB）・Stripe・映画の再生器・1MB の回線測定を読む。一覧を JS だけで描き HTML は空。JSON-LD 0・og:url が相対（MUBI Notebook）。
- 一覧の全ページの HTML を先に読む（IDEO：Finsweet cmsload の load-under で44回・7,626KB・6.8秒、SP も同じ）。
- JSON-LD にテンプレートの「SLUG」を残す・書き手を Organization にする・画面に書き手と更新日が無い（IDEO：3本とも）。
- 本文の節を h3 にして h2 を飛ばし、関連の題を h2 にする（IDEO：article・essay）。
- 節の絵 1枚 1,275〜3,058KB を srcset なしで 670px に、扉まで lazy（IDEO：essay 14.40MB）。
- 回る語とロゴの動きを reduce でも止めず、CSS に reduced-motion 0か所（IDEO）。SP の同意の帯が画面の 58%（IDEO）。
- 差し色 #ff8c8c を分類・署名・図の説明（12px）と引用 40px に使い、白地で 2.24:1（AIGA Eye on Design）。
- 31,728px の長い記事に小見出し 0・目次 0、題は h3 で h1 は帯の中（AIGA Eye on Design）。
- 次の12本の読み込みが 403 でも画面に何も出ず、/page/2/ も無い（AIGA Eye on Design の一覧）。
- woff を woff2 より先に書いて woff を落とす、SP にも元の GIF 1,351KB、長い記事は最初の画面から2秒で 10,477KB（AIGA Eye on Design）。
- 記事の画面に公開日が無い（頭にも終わりにも）。JSON-LD は datePublished が時差無し、creator が "83"（番号）で author 無し（SSENSE Editorial）。
- トップと一覧の title が通販全体の総称のまま、OGP・JSON-LD 0（SSENSE Editorial）。
- 本文のリンクを #979797（2.92:1）にし、セリフの文中で 19px のサンセリフに替える（SSENSE Editorial）。
- SP の一覧の分類の引き出しが右端 413px まで出て横スクロール（SSENSE Editorial の top・list）。
- 読みものに通販の本体 2.4MB・記事用 1.06MB・チャット 1.95MB・同意 480KB（SSENSE Editorial：記事 PC 9.70MB のうち JS 76%、タグ込み 12.5MB・29ホスト）。
- 英文の本文を 884px・20px で組み、1行 104〜117字（Ableton Blog）。
- 問い 29 のインタビューに目次が無く、問いを h5 にして h1 から飛ぶ。記事の終わりに関連・次の記事が無く、空の区画 60px でフッターへ（Ableton Blog）。
- 動画の facade の alt「Blank placeholder image」。canonical・og:url が http://、JSON-LD 0、og:type website（Ableton Blog）。
- CSS 9本を link で読んだあと、JS が XHR で同じ9本をもう一度取る。animate.css の keyframes 64個を読み fadeIn だけ使う（Ableton Blog）。
- 読み終えると全幅 630px の営業の区画だけで、次の1本・関連・同じ分類が 0（Notion Blog：5本とも）。
- 日付を読む人の時刻で JS が書き直し、日本では公開日が1日進む。カードに日付 0・更新日 0（Notion Blog）。
- グラフを PNG にして文字も絵の中・alt は題だけ・?w=3840 を 700px に（Notion Blog の調査記事）。カードの絵の alt にデザインの部品名やファイル名（「Background=Purple 200 (1)」）。
- 動画を reduce でも再生し、画面の外でも止めない・controls 無し（Notion Blog）。拡大の入口が div role=button tabIndex -1（Notion Blog）。
- 使わない書体 143KB を preload・CSS 41本 1,986KB・実験の設定 JSON 927KB を全ページで（Notion Blog）。
