# スマホゲーム（iOS・Android のゲーム）

## この下位タイプで特に見ること
ストアボタン、事前登録の報酬と人数、運営のお知らせ

## 見本の実測

### ウマ娘 プリティーダービー 公式ポータル（https://umamusume.jp/ ・2026-10-26 解剖、2021年配信の運営中タイトル。歩いた5ページ：/・/about/・/character/specialweek・/news/・/contents/game/、ほかに一覧 /character/）
- **枠**：Nuxt の SPA。全ページ「ローディング（全面・白）→ 固定ヘッダー 48.75px（SP 60px、青 #2a5dfa 系、右端に濃紺 #20283b の WebStore 156px）→ 本文 → 青い帯『ダウンロードはこちら』＋ストア5つ → フッター #efecfb」。文字の大きさは vw（PC は 1920px 幅基準：1.0416667vw ＝ 1440px で 15px、1920px 以上は px 固定。SP は 375px 基準：3.4666667vw ＝ 390px で 13.52px）。
- **ローディング**：HTML に直書きの50人の webp から `Math.random()` で1人（PC 188px／SP 130px の丸）＋蹄鉄の点14個（1.5s 無限）。top PC は 1,148ms で出て 2,630ms で引っ込み、3,833ms で消える。どのページも毎回出る（PC 3.1〜3.8s、一覧 6.6s）。
- **最初の画面（top PC）**：左に幅 199px の青い列（ロゴ2行＋縦メニュー7項目＋SNS3つ）、右にキービジュアル（kv_pc.jpg 924KB、高さ 717px）、タイトルロゴは KV 左下、右上に課金ストアのバナー 213×80、右下に縦書き SCROLL。固定ヘッダーは top だけ隠し、ScrollTrigger `start:"top-=10"` で 0.6s `cubic-bezier(.19,1,.22,1)` で降ろす。発売日・対応機種・ストアボタンは最初の画面に無い（top のストアボタンは y=2,960）。
- **区画の見出し**：skewX(−15deg) の色札（中は +15deg で戻し、英字 Raleway italic 34.5px）＋同じ色の枠 4px の箱。6区画6色：News #ff79d0／About #3cb032／Contents #4caeff／Character #8c83ff／Special #ff712f／Goods #ffc833。札は clip-path inset で 0.4s（0.3s 遅れ）、箱は y 37.5px から 0.5〜0.7s。IntersectionObserver rootMargin −20% で1回だけ。
- **キャラクター詳細**：1人1URL（`/character/specialweek`）。左 57% に立ち絵 510×897（元 1125×1980）と縦書きの台詞、右に英字名 → 名前 48px 700 −.05em（SP 33.28px）→「CV：〇〇」24px＋ボイスの丸 27.8px → プロフィール4行（札 131×18、リボン形 clip-path）→ 紹介文 → 紹介動画のサムネ 420×236。人物色は要素の style の `--color-main`／`--color-sub`（スペシャルウィーク #EE6DCB/#FFDEF9、サイレンススズカ main #29BD70）で、背景の斜めの帯・札・ボイス・枠を塗る。VISUAL CHANGE は丸 99px（SP 91px）×4（制服・勝負服・原案・STARTING FUTURE）、4枚とも最初に取得、切り替え 66〜356ms・通信 0KB。ボイスは押すと mp3（119KB）を `audio.play()`。前後の矢印 34×51（左右端の上下中央、SP は下に 32px の丸）は本物のリンクで端で一周（最初の前は最後の人）。「一覧に戻る」368×68 #8c83ff。JSON-LD Person（url が `undefined/…` と壊れている）。
- **キャラクター一覧**：175人を2グループ（146＋29）、PC 7列、カード 154×248（人物色の地・右端に白い帯の縦書き英字名・下に名前と CV・人物色の影）。並べ替え5種（デフォルト／名前 昇降／身長 昇降）、検索モーダル（フリーワード＋身長 135〜180cm の範囲）。画像 198枚中 175枚 lazy。グループ見出しは画像で、2つ目（その他）の alt も「ウマ娘」。
- **ニュース**：種類は GAME／MEDIA の2つ。タブは本物のリンク（`/news?t=game`、PC 263×40・角 40px、選択中 #ff79d0）、10件ずつ・34ページ（`?p=2`）。カードは白・角 9px、ラベル 187×28.5（GAME #b5d913・MEDIA #ff911c、日付も同色）。後から書き足したお知らせは公開日の上に「[追記] 日時」の #4d4d4d の帯（不具合・脆弱性の連絡など）。SP はタブが選択の部品 346×36 に変わる。
- **世界観（/about/）**：文字入りの動画（74.5MB、`muted loop playsinline preload=metadata`、poster なし、JS で再生）→ `.js-pin` を 10画面ぶんピン留めして4場面を `snap(1/3)` で切り替え、右端に点4つ（今の場面だけ蹄鉄）と SCROLL（+3画面を 0.3s）。場面2 は左の画像の列を y −50% 50s で流す（900px 以上だけ）、場面3 は地 #ff6ecb＋黄 #ffee48 の帯＋蹄鉄の粒（tsParticles 8個）。本文 18px・行間 2.3・字間 .06em。
- **ストア・課金**：ストアボタン5つ（App Store・Google Play・DMM GAMES・Steam・Google Play Games〔PC〕）を全ページのフッター直前の帯（PC 高さ 68px で1行、SP 47〜50px で 2・2・1）と、/contents/game/ の動画の下端（PC 60px）に置く。全部 `target="_blank"`、img に alt なし。課金（Cygames WebStore のジュエル）はヘッダー右端・KV 右上のバナー・SP メニューの3か所。事前登録は無い（配信中）。
- **表記**：年齢区分・価格（基本無料・課金）は歩いたページに無い。権利はフッターの「利用規約・権利表記」リンクだけ。`lang="ja"`、hreflang なし、英語版は別サイト。5ページとも h1 が無い。
- **動き**：GSAP 3.12.3＋ScrollTrigger、Splide（バナー `type:"loop", autoplay:true, perPage:4`、900px 未満 1.5枚 center）、tsParticles。CSS の transition は .5s 79回・.3s 37回、イージングは `cubic-bezier(.19,1,.22,1)` 141回。ボタンは transform .3s `(.175,.885,.32,1.275)` で弾む。`prefers-reduced-motion` はサイトに 0件（Splide の内蔵だけで、reduce ではスライダーだけ止まる）。
- **重さ**（CDP 転送、読み込み後10秒、解析タグ除く）：top PC 8.98MB／SP 6.71MB、world 57.95／58.37MB（動画 44.2／50.4MB、15秒で 104.5MB）、chara 4.61／3.07MB、news 4.17／2.63MB、buy 22.12／22.44MB（動画 16.6／18.5MB）。全ページ HTML に `__NUXT_DATA__` 529KB、背景 bg.jpg 1,347KB。YouTube はサムネだけで押すまで埋め込まない。

### ゼンレスゾーンゼロ 海外公式（https://zenless.hoyoverse.com/en-us/main ・2026-10-29 解剖、2024年配信の運営中タイトル。iOS・Android・PC・PS5・Xbox。歩いた5ページ：/en-us/main・/en-us/world・/en-us/character?id=166651・/en-us/news・/en-us/〔ドメインの / の行き先〕）
- **枠**：Nuxt。`/` は cookie `mi18nLang`（無ければ en-us）で `/en-us/`（Version 3.3 の告知。1440×810 の16:9 の舞台・7画面ホイール・背景動画）へ、本体は `/en-us/main`。SP は iPhone の UA で `/m/en-us/…` の別の作り。html の font-size を JS で決め、1440px で 1rem＝56.25px。ヘッダー固定 56px・黒、章は `<nav>` 要素（リンクでない）。5ページとも h1〜h3 が 0。
- **ローディング**：白地に「NOW LOADING」とバンブーの連番 30コマ（`steps(30)` 0.5s）。PC top は 1.3秒で出て 7.0秒で消える（reduce でも 6.1秒）。その7秒で 118.6MB を取り切る。
- **最初の画面（PC）**：KV 1080×864（Cunning Hares）、左上に大きなロゴ、左に再生ボタン 45px、下端 y=541〜641 に ESRB 153×98（T・内容記述4つ・In-Game Purchases (Includes Random Items)・Users Interact）・QR 94×94・ストア 131×41 を 4＋3（PS5・Xbox・App Store・Google Play／HoYoPlay・Epic・Steam）。右端に縦の章送り（45×200、いまの番号 #d8fa00）。全部 alt 空の img で、ストアはリンクでも button でもない（Tab が届かない）。SP の最初の画面はヘッダーの DOWNLOAD NOW（画像 122×35）だけで ESRB・ストアは無い。
- **入手のモーダル**：全ページのヘッダー右「Download Now」93×25（#d8fa00・角 67.5px・11.25px 700）→ 72ms・120KB で 1035×377 のモーダル（題 28px・QR・ストア 4＋3・外の右下に ESRB 251×160）。Esc では閉じない（× だけ）。SP の DOWNLOAD NOW は新しいタブを開く。
- **章の番号**：トップの章 Characters 02・Videos 03・News & Info 04・Background 05・Game Features 06 の札（Impact 36.56px＋番号 104.6px、地 #d8fa00、文字 #222122）を、下層ページの左上にも同じ番号で出す。
- **キャラクター**：65人を「陣営 22 → 人」の2段。右端に陣営の縦の列（164×730、1枠 148×204、More Factions で 4列の一覧）、下に同じ陣営の人の平行四辺形のサムネ。1人1URL（`?id=166651`）で題も「Robin | Zenless Zone Zero Official Site」。同じ陣営の人へは 488ms・0KB、別の陣営へは約3秒・4,881KB。名前 45px/54px（hongmengti）→ CV の行（マイク 32px・CV 名 11.25px 700・言語の札 EN）→ 属性と特性のアイコン 26px×2 → 台詞 15.75px → 「ほかの人物からの一言」12.375px/22.5px #a6a6a6（Robin 4件、高さを決めてスクロール）。人物の色は `.character-color-block`（15rem 角・skewX(−45deg)・background-color .3s）と章札の地（Robin #b3acf1・Kafka #df267c・Severian #1566b8 ほか）。サムネ・陣営・マイク・言語は全部 div（tabIndex −1）。言語の札は押しても EN のまま。
- **ボイスと BGM**：BGM は Howler の mp3 3,429KB を全ページで読み込み時に取り、loop・音量 0.8。AudioContext が suspended のうちは鳴らないが、ページのどこかを1回クリックすると鳴り始める。BGM のアイコンは鳴っている間 heartbeat 0.8s。KV のトレーラーは押してから YouTube の iframe（720×405、1,268KB）で、開いている間 BGM の volume を 0 に下げる。ボイスは人物ページの読み込み時に取り（約 293KB）、マイクを押すと再生、再生中にもう一度押すと次の台詞（`switchSubCv`）。マイクの中は GSAP の `--progress` を1秒周期で揺らす。
- **ニュース**：種類タブ Latest・News・Notices・Events は本物の a（`?category=295`／296／297）。先頭に「Signal Search Probability Details」（ガチャの提供割合、2024/07/04、URL `/news/public`）を固定。PC は9件・180ページで、ページ送りは href の無い a（2ページ目でも URL が変わらない）。SP は10件＋Load More。種類の札 6.75px。
- **世界観（/en-us/world）**：ぼかした背景の上にカード3枚（Hollow・Bangboo・The City Life、中央 299×545・左右 207×377）の横送り。説明は 9px・#7a7979 on #000。
- **表記**：ESRB は最初の画面・モーダル・フッター・入口の4か所（どれも img・alt 空）。フッターに SIE・Epic の商標の注記と「Copyright © COGNOSPHERE」。言語は地球の丸のボタン。値段は無く、課金は More → Top-Up（`/payment`）。
- **動き**：ヘッダーのピル background・color・transform .5s、人物色 .3s、言語のつまみ left .2s ease-in-out、ニュースの題の流れ wordsLoop 20s linear。`prefers-reduced-motion` は5ページの CSS に 0件。入口の背景動画 9,542KB は reduce でも再生。
- **重さ**（measure.js、解析タグ除く）：top PC 116.06MB（291件）／SP 62.81MB、world 14.88／14.82MB、chara 17.69／14.79MB、news 15.62／15.62MB、入口 /en-us/ 44.62／16.30MB（同じ mp3 6,088KB を2回）。top の PNG 99,094KB のうち、横送りの65人ぶんの絵 149枚が 92.1MB。全ページで hongmengti.woff2 3,747KB（font-display: block）・JS 3,507KB・BGM 3,429KB。

### 学園アイドルマスター 公式（https://gakuen.idolmaster-official.jp/ ・2026-11-01 解剖、2024-05-16 配信の運営中タイトル。App Store・Google Play・DMM GAMES。歩いた5ページ：/・/introduction/・/idol/・/idol/kotone/・レーベル公式 gakuen-label.idolmaster-official.jp/news）
- **枠**：WordPress＋jQuery・Swiper。全ページ「ローディング（load の 500ms 後、上限 4s）→ 固定ヘッダー（#ff7600 の帯・右下だけ角丸）→ 本文 → 下層5つへのカード → フッター（ランダムな生徒1人＋ストア＋仕様表）→ バンダイナムコの共通フッター」。文字は全部 vw（PC 1400px 基準 1vw＝14px、SP 375px 基準 3.2vw＝12px）で、SP の紹介文・動画の題は 10.4px。h1 は全ページでロゴの画像（alt「学園アイドルマスター」）、人名は div。
- **ナビ**：5項目すべてを学園の言葉に、英字で役割：学園長挨拶 / Introduction・プロデューサー科 / Game System・学園名簿 / Idol・学園案内 / Media・在校生のみなさまへ / Road to A+。ヘッダー・下層の下のカード・フッターで同じ5つ。SP は MENU ボタン、文字を 200ms 消して CLOSE に。
- **最初の画面**：角丸の枠（左上だけ大きく丸い）に無音のループ動画（PC 1236×661・mv_pc.mp4 4,447,616B／SP 353×206・mv.mp4 1,786,639B、load の後に幅 750px を境に片方だけ src、poster なし、止めるボタンなし）、左に縦書きのコピー（画像）、中央に校章。配信日・価格は無いが、左下に固定の帯（PC 545×218：WEB SHOP 411×84＋QR＋App Store・Google Play・DMM GAMES／SP 302×180）。帯はフッターが見えたら消す（毎フレームの scroll ハンドラ、transition .4s）。
- **動画**：トップの「初星学園公式動画」は playlist.json の最新4本を YouTube へのリンクにする（埋め込まない、サムネ 829KB）。人物の「紹介PV」「3D view」は `a.js-modal` を押した時に `youtube-nocookie.com/embed` の iframe を作る（PC 85ms・SP 72ms、押す前 0B）。Shorts は縦長のモーダル（PC 337×600）。閉じると 100ms で中身を空に。Esc では閉じず、閉じるは `a`「CLOSE」。
- **キャラクター**：一覧ページは無く、/idol/ が花海咲季の詳細。1人1URL（`/idol/kotone/`、title も人名）。左に立ち絵（黄の帯の縦書きの台詞・丸 82px の 3D view）、右にリング穴の付いた「名簿の紙」：英字名 → 名前（PC 65.83px・200・字間 .06em／SP 41.6px）→ CV（16.46px・.3em）→ 自己紹介1・2 → プロフィール11項目の表 → 紹介文（PC 14.4px・行間 2.93）→ 紹介PV → 「この生徒をシェアする」。ボイスは `a href="#"` を押した時に `new Audio('data/voice/kotone/voice_1.mp3')`（62,868B）、前の音は止める。下に名簿の帯（Swiper loop・loopedSlides 15、カード 174×244、今の人は opacity .3・pointer-events none）。次の人へはページ遷移（flow.js：SP 4,324ms・+662KB／PC 5,173ms・+859KB）。フッターの生徒は13人から `Math.random()` で1人。
- **入手**：買う・登録のページは無い。top 左下の固定の帯と全ページのフッターの QR＋ストア3つ（img の alt あり：「App Storeからダウンロード」「Google Playで手に入れよう」）。フッターの仕様表5項目：タイトル・ジャンル・価格（基本無料 ※一部有料アイテムがございます。）・配信プラットフォーム・配信日。
- **ニュース**：本体の /news/ は 301 でトップへ。運営のお知らせは本体に無い。トップから行けるレーベル公式（Next.js）の NEWS は音楽の発売だけで6件×14ページ、絞り込みなし。
- **表記**：年齢区分は5ページの HTML・JS に0件。権利は「THE IDOLM@STER™& ©Bandai Namco Entertainment Inc.」。JSON-LD 0件、lang="ja" のみ。
- **色と文字**：白・#f39800（126回）・#ff7600（61回）・文字 #535353（白地 7.69）。#f39800 の見出し・日付は白地で 2.26、ヘッダーの白文字は #ff7600 の上で 2.68。IBM Plex Sans JP（html の font-weight 200）・Zen Antique Soft（挨拶文 20.57px・行間 2.4・字間 .3em）・Poppins。Google Fonts の CSS 1本が展開後 1,249KB（転送 325KB）。
- **動き**：transition .4s が88回、keyframes 4つ。区画は `.scroll{opacity:0}` を毎回の scroll ハンドラで点ける。コピーは1字ずつ span。バナーは Swiper autoplay。`prefers-reduced-motion` は全ファイルで0件。`:focus{outline:0}`。
- **重さ**（measure.js）：top PC 10.85MB／SP 10.70MB（PNG 6,083KB。PC の mp4 は別の計測で 10秒に 8,853,632B をループで取り直し）、world 7.02／5.57MB、/idol/ 7.15／6.11MB、/idol/kotone/ 7.14／6.03MB、レーベル news 6.55／6.62MB（woff2 4,086KB）。全ページで three.min.js 400KB（学園案内の3Dの冊子用）・canvas-confetti・OneTrust 492KB を読む。

### 怪獣８号 THE GAME 公式（https://kj8-thegame.com/ ・2026-11-05 解剖、2025年配信の運営中タイトル〔2026-08 に1周年〕。iOS・Android・Steam。歩いた4ページ：/・/1stanniversary・サポート support.kj8-thegame.com/hc/ja・Web Store webstore.kj8-thegame.com/?language=ja。Web Design Clip 掲載）
- **枠**：Vite の1枚のトップに7章（TOP・TRAILER・CONCEPT・STORY・CHARACTER・SYSTEM・CAMPAIGN）＋SPEC・X・フッター。sitemap は /・/privacypolicy/・/terms/ だけで、世界観・人物・ニュースの別ページは無い。main.js 879KB に GSAP＋ScrollTrigger・Lenis・Swiper・keen-slider・three.js。html の font-size は PC `.7320644217vw`（1366px で 10px）／SP `min(2.5445vw,10px)`。768px をまたぐと `location.reload()`。
- **ナビ**：PC は右の固定の列（幅 13.32vw＝1440px で 192px、左 1px #5e625f、項目 8vh＝72px、今の章は #00eee0 の地に黒・比 14.31）に言語・章7つ・ストア3つ・Web Store の帯。横長（1366/620 より）のときは1章1画面の送り（ホイール |Δ|≥20・↑↓キー）。SP はハンバーガー 24.8×15.9（名前なし）で全画面の黒のメニュー。6言語は別 URL（/en/ ほか）。
- **最初の画面**：アニメの絵の KV、h1 はロゴ画像 422×188（KV の下中央、y624）と標語の画像。発売日・リリース日はページのどこにも無い。左下に1周年の札 230×182。SP は下端に「今すぐダウンロード」とボタン 108×40 を固定し、開くたびに Web Store のポップアップ（保存なし、閉じるは名前なし 30×30、Esc 不可）。PC は `?f=app` のときだけ。
- **ストア**：UA で出し分け。iPhone は App Store＋Steam、Android は Google Play＋Steam、PC は3つ（img の alt はストア名、本物のリンク）。トップに値段の文字は無く、SPEC の「価格：基本無料（アイテム課金制）」だけ。
- **Web Store**（Xsolla）：パック5・次元晶17を値段の文字（¥160〜¥30,000）・「あと1回」・「あと25日」・Web Storeボーナス ×150 と並べる。カードを押して 113ms で購入確認（品名・説明・獲得可能アイテム一覧〔数だけ〕・「価格：¥3,000」・Cancel/OK、サインインが要る）。Esc で閉じない。画像106枚とも alt なし。viewport は `user-scalable=no` だけ。Google Fonts の CSS 1本が 881KB（Noto Sans JP・TC・SC・KR・Noto Sans）。
- **動画**：TRAILER の枠は three.js の WebGL（780×439）で mp4 3本（各 1.3〜1.5MB）をテクスチャにしてサムネで切り替える。PLAY で初めて `youtube.com/embed/{id}?autoplay=1&enablejsapi=1`（押す前の YouTube 0件、押して PC 4,658KB）。背景・SYSTEM・人物の動画は `data-src`＋`preload="none"`＋poster。
- **キャラクター**：27人を keen-slider の横送りと全員の格子で切り替え（CHANGE VIEW、27.4×18.9 のボタン2つ・名前なし）。カードは `li`（Tab が届かない）。押して 262〜274ms で詳細のモーダル：左に立ち絵・[ BIRTHDAY ]・CV（Roboto Mono 12.65px の札）・名前（見出ゴ 900・PC 81.17px・#00eee0）・英字、右にゲーム内の動画（PLAY で本編 mp4・音あり）・紹介文（PC 13.70px／SP 12.90px）・[ LIKES ]。前後は PC 左右 40×351、SP 下の PREV/NEXT 146×36。role・aria-modal・フォーカス移動・Esc・URL（`#character` のまま）がどれも無い。次の人へ送ると サムネ mp4 1,954KB。
- **ローディング**：トレーラー3本のテクスチャを読み終えてから演出（ロゴ 1.4s＋blur 1.4s → 文字 .5s → 全体 1s）。この環境で PC 20.9〜22.7s・SP 22.7〜23.3s、その間に PC 19.3MB。reduce でも同じ。
- **表記**：年齢区分は4ページで0件。権利 ©防衛隊第３部隊 ©松本直也／集英社・©Akatsuki Games Inc.／TOHO CO., LTD.／Production I.G。ニュースは公式に無く、サポート（Zendesk）の「重要なお知らせ」1件だけ。1周年の特設（Astro）は lang="jp"、ただし `time datetime`・aria-label「X（別タブで開く）」・言語の aria-current は手本。
- **色と文字**：#000（89回）・#00eee0（82回）・#e6e9e9（53回）。英字の題 Source Sans 3 700（PC 75.90〜84.33px／SP 55.57px）、和文の見出し toppan-bunkyu-midashi-go-std 900（Adobe Fonts、OTF features=ALL 3,067KB）、札は Roboto Mono 12.65px、本文 noto-sans-cjk-jp。
- **動き**：GSAP の power2.out 49回・duration .6 が42回、CSS は .3s ease-out。題の右のカーソル text_flash、PLAY の丸の dotsRotate／frameRotate。`prefers-reduced-motion` は CSS・JS とも0件、SP は animation 850 が動く。Tab の12手とも outline none。
- **重さ**（measure.js、解析・広告を除く）：top PC 22.05MB／SP 16.50MB（webp 9,785KB・mp4 7,923KB・OTF 3,067KB）、/1stanniversary 3.90／3.46MB、サポート 0.90MB、Web Store 3.84MB。広告タグは別に Meta 1,778KB・TikTok 1,232KB・GTM 1,119KB（PC で操作した1回）。

### プロジェクトセカイ カラフルステージ！ feat. 初音ミク 公式（https://pjsekai.sega.jp/ ・2026-11-09 解剖、2020年配信の運営中タイトル。iOS・Android。歩いた5ページ：/・/story/・/character/unite01/・/news/・/webstore、ほかに1人 /character/unite01/ichika/）
- **枠**：jQuery＋Swiper＋magnificPopup＋Lottie の静的 HTML。全ページ「ローディング（Lottie、地 `linear-gradient(90deg,#b3fffd,#e3e6ff,#fde5f5)`）→ 左上のロゴ h1・右上の白い丸のメニュー（PC 64×64／SP 41.6、`<p>` 要素）・PC だけ左の固定 SHARE 57×262 → 本文 → OFFICIAL SNS → 注記・権利」。文字は全部 vw（CSS の vw 2,904か所・rem 0）で 1400px 以上は px に固定。html の文字 #557（白の上 7.11）。
- **ローディング**：window の load を待つ（PC 6,188ms／SP 5,770ms）。セッションの Cookie `visit` があると、load の後さらに 1,200ms 待つ（2回目 2,277ms）。
- **最初の画面**：キービジュアル（`bg_pc.jpg.webp` 791KB、動画なし）・ロゴ h1 の画像 287×107（左上）・キャッチ h1 の画像 637×73（中央上）・右に `position:fixed` の「好評配信中！」の箱 220×409（アイコン・App Store 170×62.5・Google Play 170×63.5・公式ストア）・下にバナー9枚（297×106、5秒で自動送り、9枚とも alt 空）。SP はロゴが絵の下（y338）、箱は白い 265×81 にストア1つ、公式ストアは右の丸 97.5px（fixed）。発売日・価格・年齢区分は無い。
- **ストア**：UA で片方だけ（`DEVICE.isIos` で Google Play を、Android で App Store を `js-hide`）。PC は両方。2つとも同じ `app.adjust.com/2oye363`、img は alt 空でリンクの名前なし。下層ページの本文・フッターにストアボタンは0個（メニューの中に公式ストアのバナーだけ）。「基本無料」「アイテム課金」の文字はどのページにも無い。
- **キャラクター**：一覧 → 6ユニット → 1人の3段。ユニット `/character/unite01/` は5人の立ち絵を並べて1人ずつリンク（PC 260〜380×905〜930、名前と CV は画像の中で、リンクの名前は5つとも空）。1人1URL `/character/unite01/ichika/`（title も人名、名前は h2 56px 700／SP 37.44px、h1 はロゴと CHARACTER）。PROFILE 7項目・紹介文 16px/28px（SP 14.56px）・紹介動画（押して magnificPopup の iframe、サムネは YouTube の maxresdefault 255KB）。ボイスは無い。
- **PAST／NOW**：ユニットと1人のページに2つのボタン（240×45、選んだ方は #446 の地に #0cb 4.57）。立ち絵・縦書きの台詞・プロフィールの値（身長 161cm→162cm、学年 1-C→2-A）・紹介文・紹介動画・前後の矢印を両方 DOM に置き、`.js-change.past/.now` の display で替える。押すと opacity 0・translateY(30px) → 600ms で入れ替え → 800ms で戻す。`?year=past` は開いたときに読むだけで、押しても URL は変わらない。前後の矢印（PC 26×40、名前なし）は本物のリンクでユニットの中を一周（一歌の前は志歩・次は咲希、`#unit_logo`）、PAST 用は `?year=past` つき。flow.js：PAST 118ms・0KB、次の人 PC 5,903ms・+1,191KB／SP 3,303ms・+416KB。
- **人物の色**：ユニットの色 `.unite01`〜`05`＝#45d・#8d4・#e16・#f90・#849（バーチャル・シンガーは白の帯に #0cb）。ユニットのページの縦書きのコピー（51px 600、白文字）の帯を塗る。白文字の比は #45d 5.85・#849 6.30・#e16 4.28・#f90 2.14・#8d4 1.68。
- **ニュース**：`news.js` が `/master-data/json/news/index.json?now=時刻`（毎回キャッシュを外す）から、トップは6件・一覧は409件全部を li の clone で描く。サムネは CSS の background-image（372×210）で lazy 0、409枚を全部取る（最大 2,796KB）。一覧は PC 84.07MB・459件・高さ 54,687px、カードがそろうまで 3,627ms。カードの帯 32px に日付（Montserrat 14px 700）と種類の札（6種6色の gradient、白文字 2.08〜3.63）。絞り込みは右下の丸（`<p>` 64×64）→ 右の板 392px にカテゴリ7・公開時期8（a 155×32）、押して 81ms で hide／show。URL は変わらず、0件の文も無い。公開時期は 2025〜2019 だけで、2026年の52件を年で選べない。1件は `/news/archive/index.html?hash=…`。
- **公式ストア**（`/webstore`、Next.js、Colorful Palette 運営）：タブ3つ（button、URL は変わらない）・クリスタル9（￥160〜￥50,000、初回18〜20%増量の札）・ミッションパス3（[毎月更新]、セット ￥4,000→￥3,500）・エブリデイパス4。button の名前に札・品名・値段まで入る（「初回20%増量 クリスタルA ￥160 購入する」）。画像28枚とも alt あり、特定商取引法・資金決済法のリンクあり、年齢・未成年の文は0件。6.03MB（JS 1,351KB）。
- **表記**：年齢区分は6ページで0件。権利は © SEGA / © Colorful Palette Inc. / © Crypton Future Media, INC.、設定の注記1文、電気通信事業法の外部送信の表示。top の h1 が3つ（どれも画像）、JSON-LD 0件。
- **動き**：transition 110か所（.2s 60・.6s 8・.3s `cubic-bezier(.2,.65,.36,1)` 4）、keyframes 2。全ページの背景の飾りを scroll のたびに3層 translateY(−1.2y／−1y／−0.4y)、`.js-scroll` は毎回 offset を読む。メニューは .3s で opacity、後ろを blur(5px)、Esc で閉じず、閉じたメニューの9リンクに Tab が入る。`:focus{outline:0}`。`prefers-reduced-motion` は CSS・JS とも0件。
- **重さ**（measure.js、解析タグ除く）：top PC 7.37MB／SP 6.74MB、world 3.32／3.18MB、ユニット 6.88／6.11MB、news 84.07／84.01MB、公式ストア 6.03MB。全ページで Google Fonts の CSS 496KB（M PLUS 1・Montserrat・Nanum Gothic）・share.css 385KB・lib.js 302KB・lottie.min.js 298KB。top は `?from=official_store_banner` のときだけ出す窓の絵 411KB も毎回取る。

### ブルーアーカイブ -Blue Archive- 公式（https://bluearchive.jp/ ・2026-11-17 解剖、2021年配信の運営中タイトル。iOS・Android・Windows。歩いた4ページ：/・/system・/character・/news/newsJump。世界観と購入のページは無い）
- **枠**：Vue 2.6 の SPA（vue-router、Vue・vuex・axios は jsDelivr）。どのページも 1440×810 の1画面＋フッター（高さ 1053px、縦に流さない）。`html{font-size}` を幅/64（1440px で 22.5px、390px で 6.09px）にして全部 rem。h1〜h3・main・nav・button は4ページとも0、title も4ページ同じ。
- **最初の画面**：背景の mp4 1本（1,501KB、autoplay・muted・loop、poster なし）＋網点の PNG、中央にロゴ 438×128（画面の 30% の幅）、右に縦書きのコピーの画像 117×374、左下に入手4つ（チャージセンター 240×70・Windows 版 338×100・App Store 165×50・Google Play 165×49 で 337×235 の塊）、右下にバナー3つ。SP は動画を描かず、左下は予告の絵 139×70＋チャージ＋ストア2つ（Windows 版は出さない、Google Play は iPhone でも出す）。
- **予告**：PC はヘッダーの YouTube のリンク（別タブ）だけ。SP は絵を押すと rgba(0,0,0,.6) の幕に YouTube の iframe（幅90%・高さ30%）。押す前の DOM に iframe は無い。閉じるは名前の無い div、Esc なし。
- **キャラクター**：4校（アビドス4・ゲヘナ3・ミレニアム3・トリニティ4＝14人）→ 顔 → カード。左の列 254px の校章 img（opacity .6／今の学園 1）、下の顔 122×122（ホバーで rgba(0,0,0,.3) .3s）、中央のカード 575×320（上に斜めの暗い帯・名前の前に水色の棒、名前と CV 29.25px 600 #7b7b7b、項目 19.5px／行 30px）と右の立ち絵。`slideTo(i,1000)`。14人とも URL は /character。`autoplay:3e3` があるが6秒で送られない。校章を押すと SP は +3,097KB（その学園の絵と wav）、PC は +84KB。
- **ボイス**：カード右下のマイク＋波形の絵、押すと `pause()`→`currentTime=0`→`play()`。`<audio preload="">` を全員ぶん置くので押す前に取る（PC 58KB／SP 416KB）。
- **ニュース**：API `api-web.bluearchive.jp/api/news/list?typeId=&pageNum=&pageIndex=`。すべて 597・お知らせ 318・メンテナンス 168・イベント 111（2026-11-17）。PC 16件＝黒い冊子の見開き 8件×2列（「連邦生徒会」の透かし）、SP 8件。タブ4つ・番号送り « 1〜9 »、どちらも URL は変わらず件数も出ない。札は #fff／#56dbfb（1.63）9px、題 12px 500、日時 8.25px（SP 6.5／7.58／6.14px）。記事は PC だけ `window.open(_blank)`、SP は同じタブで /news/newsJump/712。
- **システム**：Swiper coverflow（PC horizontal・slidesPerView 2・stretch −140・depth 160、SP vertical・3・−38）、16枚のうち複製 10＝6枚。先生の端末の画面の絵の上。
- **入手・表記**：ストアのボタンは top だけで、a の中の alt 空の img（名前なし）。App Store は bit.ly、Google Play は adjust、Windows 版は .exe へ直接。「基本無料」・年齢区分（CERO／IARC）は4ページで0件。© は画像だけ。`lang="ja_JP"`。
- **書体と重さ**（measure.js、解析タグ除く）：top PC 13.29MB／SP 12.55MB、system 12.42／7.13MB、character 15.79／16.48MB、news 20.80／16.83MB。Adobe Fonts のキット2つ（18ファミリー）の字の追加分＋opentype が 9,623〜17,837KB（71〜84%）で、描いている書体は Google Fonts の Noto Sans JP だけ。自社の絵・JS・CSS は 1.3〜2.3MB。keyframes 0・transition は opacity .3s が中心・reduced-motion 0件。inspect.js（top）：390 本文 9px で FAIL 1。

### Arknights: Endfield 海外公式（https://endfield.gryphline.com/en-us ・2026-11-22 解剖、2026年配信の運営中タイトル。iOS・Android・Windows・Steam・Epic・Google Play Games・PS5、14言語。歩いた5ページ：/en-us・/en-us/operator・/en-us/news・/en-us/news/9569・/en-us/video。世界観と入手は top の中だけ）
- **枠**：Next.js（App Router）。top は1枚に8区画（home 900・operator 892・lore 930・Media 810・calendar 2,555・gameplay 943・aic 695・news 767、PC 9,170px）。`html{font-size:min(.625vw,1.111111vh)}`（PC 1440×900 で 9px）・SP `min(1.481481vw,.833333vh)`（390px で 5.78px）の rem で全部組む。`html{user-select:none}`。
- **部品の型**：白 #fff・墨 #191919（88回）・黄 #fffa00（60回、面だけ）。名前の両側の「[ ]」、「01 / 37」の通し番号（Gilroy 9px）、名前の下の三色の線（border-image：#ff00f0 11.25rem／#fffa00 〜22.56rem／#00ffa2）、黒い札「Faction」「Race」＋灰 #f2f2f2 の値（12.375px・行 20.25px）を top・一覧・詳細で同じ寸法に。
- **最初の画面**：静止画 4,274KB のキービジュアル＋版の題の PNG（言語ごと、en-us 2,069KB）、左に固定の縦の列 67.5px（7項目の絵、ホバーで 203px に開いて名前）、右下に Download の箱 505×112（店7つ 110×33）。ローディング PC 6.6〜7.2s・SP 6.8s。Sound: On が初期値で、どこかを1回押すと bgm.mp3 2,765KB を取って鳴る。
- **動画**：Media の背景 mp4 は poster・preload="metadata" で、区画に来たら無音で再生、送りを押すとその予告の短い mp4 に替わる。▶（div 40.5×40.5）を押して初めて `youtube.com/embed/{id}` の iframe（押す前 0件）。Esc で閉じず role なし。gameplay のプレイ動画 `01.mp4`（y=6,379）は preload="auto" で読み込み 3〜6秒に 51,934KB を全部取る（PC・SP・reduce とも）。
- **キャラクター**：37人。top は1人の立ち絵＋左の縦の顔の列（77×77 の丸、12個見える、上下の矢印 42×42）で1人ずつ送る。/operator は 6列の札 171×218、Class（All＋6）・Element（All＋5）の Dropdown（開く札は role=button・tabIndex 0、項目は role=option・tabIndex −1）、札を押すと同じページで詳細（Back to Operator List）。URL・題はどこでも同じで、戻るでトップへ出る。Caster×Physical の0件は白紙。CV は英語版の声優名の文字、ボイスの再生なし。37人×14言語のデータを全ページ共通の layout の JS 1,610KB に JSON で（1,067,485字）。
- **ナビ**：PC の縦の列の今の区画は灰の地＋左の黒い線、SP は全面のメニューで今の項目を黄 #fffa00。下の段（Account・Top-up Center・Creators・Sound）と SP の三本線・音は div で名前なし。top で Tab が止まるのは13か所。
- **入手・表記**：基本無料で値段0件。店7つ（Steam・Epic・GPG・App Store・Google Play・PS5・Windows）は `div` の中の alt つき img で、押すと JS で新しいタブ。iPhone の UA では App Store と課金のページ（topup.gryphline.com）の2つだけ。年齢区分はフッターの ESRB TEEN の画像1つ（内容記述と In-Game Purchases (Includes Random Items) も画像の中）。版の予定表（Version Calendar）は 1850×3146 の jpg 1枚で alt「calendar.content」。
- **ニュース**：API `web-news.gryphline.com/api/bulletin?…&page=&pageSize=9&tabs[]=`。Latest 135・Notices 97・Events 12・News 26（2026-11-22）、sticky の3件が先頭。札は div、日付は文字（time なし）、札も番号送り 01｜02 も URL は変わらない。カードの絵は CMS の原寸 PNG（2MB 前後）。
- **安全と重さ**：CSS 9ファイルに prefers-reduced-motion 0件、framer-motion に `reducedMotion:"never"`。区画に入るたび左の飾りを 1s で3回明滅（0→.5→0）。measure.js：top PC 43.69／SP 41.11MB、operator 10.31、news 17.10、記事 5.62、video 16.44MB。CDP で top を20秒数えると PC 92.88MB・SP 90.18MB（差は 01.mp4）。

### Reverse: 1999 海外公式（https://re1999.bluepoch.com/en/home/ ・2026-11-26 解剖、2023年配信の運営中タイトル〔Ver. 3.9〕。iOS・Android・PC。歩いた6ページ：入口 /en/・/en/home/〔#0〜#4 の5画面〕・detail.html#news・detail.html#newsId?325・/payment/）
- **枠**：jQuery 1.11.3＋Swiper。本体は1つの HTML を縦の Swiper（`speed:300, mousewheel:true`）で HOME・NEWS・CAST・BACKSTORY・GALLERY の5画面に分け、`router.js` は読み込み時に `#0〜#4` を読むだけ（動いても書かない）。PC は `html` の font-size を JS で `innerWidth/1920×16`（1440px で 12px）。版の告知は別の入口 `/en/`（3.9 の題・新しい人物2人・特徴6枚・SNS、右上の OFFICIAL SITE で本体へ）。
- **部品の形**：細い軌道の円（`changeRotate` 60s linear）と、頭の1字だけ #b55829 で大きいセリフ体の題（CAST の名前・BACKSTORY の章・GALLERY の VIDEO／WALLPAPER／MUSIC、どれも画像）と、右上だけ丸めた枠（物語の絵 100px・ニュースのバナー 75px）。地は #131818 系の絵、字は #bba893（7.80:1）・#e9dccd（13.30:1）。
- **最初の画面（PC 1440）**：雨の窓ごしの通りの mp4（1920×1080・14.17s・muted loop、poster あり、止めるボタンなし）。題・告知は置かず、右下に入手の塊：QR 128×125（x814 y730）・PC 100×90（exe を直接）・App Store／Google Play 148×44 の2段・PV の丸 131×125。入口 `/en/` も同じ並び。ストアの img は alt 空、PV は div。
- **カーソル**：`body{cursor:none}`。mousemove で動く div が、ふつう 12px・枠の上 12〜18px・物語の絵の上 50px（`ball2` 0.3s）。絵の上では円の背景に色を反転した版（`p1c.png`）を `background-position:-offsetX -offsetY` で入れ、円の中だけネガが見える。円の左上を点に合わせるので中身は 25px ずれる。
- **人物**：10人。左に顔の札 106×106 を x90／x165 の交互・129.5px おきに積んだ縦のループ（`slidesPerView:5, loop:true`）、選んだ人だけ色・ほかはセピア。押して 515〜539ms で入れ替え（out 左へ／`selfFadeInRight` 0.5s）、1人ごとに 2.7〜4.0MB。名前は画像（alt 空）、台詞は文字 12px／22.5px、ボイス 62×45（押して mp3、4.mp3 353KB）、Live2D 78×45（待機と立ち絵の2本の動きを切り替え）。URL は `#2` のまま。
- **立ち絵の動き**：webm 940×2320 の上半分に色・下半分に白黒の型を積み、`canvas.js` が毎フレーム `getImageData` で下の赤 ≤ 90 を透明、それ以外を不透明（0／255 の2段）にして上の色を移す。CAST 以外の画面では `cancelAnimationFrame`。SP は `5m.gif`（4,146KB）で、この gif を PC でも取る。
- **物語**：本文は文字（Ⅰ The Storm は2段落）。章8つをローマ数字の画像Ⅰ〜Ⅷと前後の矢印で（次へ 21KB）。絵 720×432 を押すと 3000×1385 の拡大（5,329KB、拡大・縮小・保存、Esc で閉じない）。
- **ニュース**：`detail.html#news`。種類 LATEST・NOTICE・EVENTS・NEWS（div、16.47px）、2列×5件・ページ 1〜3、どれも URL に残らない。1件は div の onclick で別タブの `detail.html#newsId?325`（開き直しても同じ記事）。サムネは 1920×1080 を 149×84 に、同じ NOTICE の絵 3,217KB を別 URL で4回。
- **入手・課金**：値段の文字 0件。Official Top-up はヘッダーの唯一の a で、`/payment/info` の Top-up Center（ゲームを選ぶ → ログイン）。SP は最初の画面の下に DOWNLOAD NOW 197×41 と端末の絵 30×25 を3つ。
- **表記**：年齢区分・課金の注記は6ページで0件。© は入口のフッターだけ。英語のページの `lang="zh-cn"`、ロゴの alt「重返未来logo」、入口の h2「游戏特色」「官方社群」。
- **操作**：押せる物 125個（div 52・img 63・a 10）、button 0。Tab はロゴ・Top-up・ストア3つ・物語の前後・cookie の8手。reduce は animate.css の既定だけで、KV・軌道の円・人物の webm は動き続ける。
- **書体と重さ**：SourceHanSerifCN を使う字だけに間引いた Serif.ttf 66,020B の1本。measure.js：入口 PC 13.54／SP 6.08MB、top 38.61／28.64MB、#3 29.20／28.64、#2 32.71／28.71、detail 24.02／15.64、/payment/ 1.00／0.99。KV の mp4 9,887KB と 9,375KB を2回、BGM 3,518KB は鳴らさないのに読み込み 4.3s で取る。PV の YouTube は押してから（1,245KB）。

### Infinity Nikki 海外公式（https://infinitynikki.infoldgames.com/en/home ・2026-11-30 解剖、2024年配信の運営中タイトル〔Version 3.0 は 2026-11-26〕。iOS・Android・Windows・PS5・Epic・Steam・Google Play Games。歩いた4ページ：/en/home〔5区画〕・/en/news・/en/news/647・/charge〔→ /charge/en/login〕。特設 /proj/en/Cicia_a7K9m2.html は about:blank に移り開けず）
- **枠**：Next.js＋縦の Swiper。トップを「動画 → News → Worlds → Outfits → Features＋フッター」の全画面 900px の区画にし、送りは transform 500ms ease。ナビ8つは button で区画を送るだけ、URL は /en/home のまま。SP は /en/m/home・/en/m/news/647 の別のページへ移る。html の font-size 24px（1440px）を rem で使い、ナビ 13.41px・説明 13.51px・駅の一言 11.52px・地域の英名 6.20px、SP の告知の札 7px。
- **最初の画面（PC 1440）**：プレイ画面の mp4 1440×900（10,727KB・autoplay muted loop・preload auto・poster あり、止める button なし、reduce でも再生）。ヘッダー 72px fixed の白の半透明、ナビの間に小さな星・いまの項目の後ろに金の飾り 30×33。下端の左に告知の札3枚、右に再生の丸＋ストア7つ（button 94×30×6＋124×30、中の img は alt 空、href なし）。題・発売日・年齢区分は無い。SP（iPhone の UA）はストア3つ（App Store・Google Play・Steam 102×32）。
- **世界**：区画の下端に金の線 #f1b869 と駅5つ（Nikki & Momo＋地域4つ。駅は button 205×104、引用符つきの一言 11.52px＋地名の札 #66abdb＋丸い印）。押すと額の絵・説明・小さな絵2つが 1s cubic-bezier(.25,.75,.25,1)・遅れ 0〜325ms で入る（+245〜4,753KB、URL・aria-pressed なし）。各駅の「Miracle Outfits of This Region」で衣装の区画へ送り、その地域を選んだ状態で開く（Itzaland → HYMN TO DUSK）。
- **衣装（人物）**：人物のページは無い。左に地域4つの縦の列（button 161×35）、下に衣装の札（195×72、選ぶと 237×88、名前なし）、右下に札・題（h2 34.5px）・再生 38px・説明（白 13.51px を rgba(104,175,215,.78) の上、2.41:1）。札を押すと +6,650KB、再生は全面の動画を無音で流す。見えない区画の video 9本は preload="none"＋動画の CDN で切った1秒目の poster（`x-oss-process=video/snapshot,t_1000`）。声・CV の表記なし。
- **ニュース**：h1「News」Cormorant Garamond 60px #98cbee（1.73:1）。タブ5つ（MUST-SEE UPDATES!・LATEST・NEWS・NOTICES・EVENTS、button）は URL に残らない。2列×2段の4件・164ページ。カードに種類の札と日付（12.75px #66abdb、2.5:1）。ページ送りの番号 #d6cdb3（1.59:1）。記事は題が span 30px（h1 なし）、本文 24px／36px #60574e（6.35:1）を高さ 873px の箱の中で 41,684px スクロール。
- **入手・課金**：値段の文字 0件。TOP-UP CENTER は /charge/en/login のログイン（PC 15.56MB・SP 39.91MB、869.js 5,698KB を PC で2回）。
- **表記**：フッターだけに PEGI 16（aria-label つきのリンク・focus-visible 2px #92a2b4）と ESRB TEEN。言語の切り替えは見つからず、lang="en"。トップの img 64枚のうち59枚が alt なし、h1 0。
- **動き**：cubic-bezier(.25,.75,.25,1) を80か所（重複を除いた CSS）、現れ 1s・遅れ 65ms 前後の刻み、出るとき .55s cubic-bezier(.4,0,.6,1)。`prefers-reduced-motion:reduce` 36か所（現れは animation:none＋opacity 1、ローディング 1ms、ナビの transition:none）、ホバーの拡大は `(hover:hover) and (prefers-reduced-motion:no-preference)` の中。ただし `:focus{outline:0}`。
- **書体と重さ**：英語のページで SourceHanSerifCN-Bold 8,342KB・SourceHanSansCN-Regular 6,005KB（SP は SerifCN-Regular 7,747KB も）と方正の TTF 4〜6本（各 1.8〜2.1MB、圧縮なし）。BGM の mp3 7,406KB を Howler.js が XHR で読み込みの 4.2〜4.7秒後に全ページで取る（AudioContext は suspended）。measure.js：top PC 53.17／SP 58.28MB（書体 23,150KB＝43.5%）、news 32.85／31.88（書体 63%）、記事 16.18／16.13（mp3＋書体 91%）、/charge 14.70／9.14。inspect（本家のトップ）FAIL 7・WARN 17。

### ディズニー ツイステッドワンダーランド 公式（https://twisted-wonderland.aniplex.co.jp/ ・2026-12-05 解剖、運営中タイトル〔2025.03.25 のニュースが5周年〕。iOS・Android。歩いた5ページ：/・/world/・/character/?d=heartslabyul〔寮のモーダル〕・/character/riddle/・/news/。購入のページは無く top の APP INFO）
- **枠**：WordPress の自前のテーマ violet＋Vue・TweenMax・AOS（vendor.js 427KB）。CSS は全ページ1本 common.css 222KB、文字は 1920 幅の vw（本文 PC 12px・SP 12.19〜13.2px、学年の行 10.5px）、`user-scalable=no`。
- **最初の画面**：fixed の背景動画 top_bg_movie.mp4（1,514KB・1280×720・10.18秒・autoplay muted loop・poster なし、PC は 1600×900 に引き伸ばし）の上に、鏡・ロゴ・棺7つの透過 PNG kv2.png 553KB（1920×1337）と、台詞2行の画像（382×21・370×22、alt に文）。発売日・機種・年齢は0。ストアは PC y=1,050（最初の画面の外）、SP y=582（中）。左下に固定の告知の帯（2026.08.26 発売の CD のまま）、右下に五角形の Page Top 55×78。
- **人物**：学校のタブ2つ（button・role="tab"・aria-selected・roving tabindex）→ 紋章10個（Vue の `<a @click>`、href なしで Tab 不可。top の紋章8つは /character/?d=寮 の本物のリンク）→ 寮のモーダル（section、role なし・Esc で閉じない・閉じるは名前なし 30×30、紋章から開いても URL は /character/ のまま、押して 107ms・+258KB）。モーダルの5人は 210×510 の札を1枚おきに逆に傾けた屏風で、白黒と色の2枚の絵を重ね、なぞった1枚だけ平らに色と寮の色の縁。
- **1人のページ**：/character/riddle/（title「リドル・ローズハート（cv: 花江夏樹）｜CHARACTER」、microdata Person）。寮の色を style に直書きし（#f40000・#ebab1c・#8eaaba・#9a1719・#352687・#1675bd・#85c02e、2校目 #05AA6E・#00A9C6）、読み込み後の幕（寮の色 .9s Power2.easeInOut＋黒 .7s Power3）・左右の三角・英字名の上の線・紹介の下の線に塗る。字は色の上に載せない。名前は h2 の中の画像（alt に名前）、台詞は縦書きの画像。衣装4枚を change で 0→1→2→3→0（4枚とも先に取り押して 0KB、opacity .5s・transform .8s）。ボイスは href なしの a で Tab 不可、読み込み時に audio の src を入れ mp3 53,293B を押す前に取る。Prev／Next（53×53、名前は「Prev」「Next」）で24人が2校をまたいで一周。幕が消えるまで PC 4,350ms・SP 2,740ms。
- **世界**：物語の題と本文は画像5枚で alt に文。alt が画像の字と3か所違う（「が／を」「されて／され」「レイブン／イレブン」）。TIPS 12項目は li の click（Tab 不可）、max-height .6s。
- **ニュース**：26件（2019.03.23〜2026.03.29）を12件ずつ ?p=、種類は本物のリンク ?category=（info 21・event 15・game 1・goods 3）。日付は p（time なし）Sorts Mill Goudy 19.5px #b49871 on #f9f9f8 で 2.6:1。1件の絵は 1280×720 の JPEG 1,515,869B を 213×135 に。SP は種類を1つの札に畳む。
- **入手と表記**：APP INFO（ジャンル・iOS/Android・基本無料・ゲーム内課金）＋ストア2つ（alt つき・新しいタブ、iPhone でも2つ）。年齢区分は5ページで0件、Web ストアなし。
- **安全と重さ**：reduce 0件（CSS・JS）で背景動画は reduce でも再生、停止なし。Tab の枠は rgb(16,16,16) で黒の地に 1.1:1。SP の開閉は href なしの a・名前なし・Esc 不可。measure.js：top PC 5.77／SP 5.40MB、world 1.72／1.24、寮のモーダル 1.71／1.82、1人 1.48／1.55、news 2.08／2.08（解析を含めると top PC 8,337KB、GTM・gtag 約 1,788KB）。inspect（本家のトップ）FAIL 5・WARN 9。

### 崩壊：スターレイル 海外公式（https://hsr.hoyoverse.com/en-us/home ・2026-12-08 解剖、2023年配信の運営中タイトル〔Version 4.7〕。PS5・HoYoPlay（PC）・App Store・Google Play・Epic。歩いた7ページ：/en-us/home・/en-us/world・/en-us/world/165242・/en-us/character・/en-us/news・/en-us/news/167427・/payment → sdk.hoyoverse.com/payment/hsr/）
- **枠**：Nuxt の SPA（HTML 8.9KB、中身は getContent の JSON）。html の font-size を幅から決め、PC 1440 で 56.25px（幅÷25.6）、SP 390 で 31.40px（幅÷12.42）。ヘッダー 56px #121212、いまの項目は #307af7（4.69:1）と下線。7ページとも h1〜h3 が 0。書体は "Microsoft YaHei", Arial と Inter で @font-face なし（Windows 以外は Arial などに落ちる）。
- **読み込み**：黒 0〜3.45秒 → three.js のワープ → ナビが出るのが 7.46秒（reduce でも 6.69秒）。
- **最初の画面（PC）**：縦の Swiper 2枚。1枚目は KV 全面、ロゴは左上に小さく、下端 y=718 に QR 114×114・ストア 165×51 の 2＋3（PS5・HoYoPlay／App Store・Google Play・Epic）・ESRB 179×114・再生 80px。右端に Follow と SNS 8つ。全部 alt なしの img で Tab が届かない。2枚目は「Voice of the Galaxy」ニュース5件の横送り（01 / 05）と Characters 4人とフッター。SP は KV の中に黄の Download Now 224×68 だけ。
- **入手のモーダル**：ヘッダー右の金の Download Now 168×54（div）→ 約 796×353 のモーダル（題「Download」金・QR＋ストア 2＋3・外の右下に ESRB・右上に ×）。Esc で閉じない。ゼンレスゾーンゼロと同じ会社の部品（sea-download-layout）。
- **音**：BGM は CMS の8曲（星ごとの world-audio と同じ）を PC の全ページで読み込み 3.45秒に XHR で取る（27,767KB、同じ曲を2回）。ボタンの初期値が on で、ページのどこかを最初に押すと（クッキーの OK でも）124.0秒の曲が鳴る。左上の棒 20×56 は div。SP は取らない。トレーラーは押してから YouTube 750×422（1,277KB、Esc で閉じない）。ボイスは押してから mp3 105,786B・163ms。
- **世界（Worlds）**：three.js の canvas 1872×1170 の星図に星7つ、ドラッグで動かす。星の名は canvas の中だけ（DOM の字は「Worlds」だけ、Tab 0）。星を押すと約 2.2秒の移り変わりで /en-us/world/165242（題も星の名）、48件・37,856KB。星のページは Back（a）・題 22.5px #e6c48f・写真の横送り15枚・場所の文 10.125px #c9c9c9。
- **キャラクター**：89人・11組（22・13・11・9・7・6・5・5・4・4・3）。左に組の縦の Swiper（PC x=149 幅 141、1枠 133×144、選んでいない組の名 #6f6e6e 11.8px）、下に同じ組のサムネ4つと ‹ ›。札は属性・名前 29.8px・マイク 29×29・EN/JP のつまみ 46×16・VA 10.7px・Story 12.375px。つまみで VA の名と声の言語が替わる（Cristina Vee → Sasaki Mikoi）。人を押すと 202ms で ?charIndex=N（組は書かない。読み込み時は worldIndex も読むので、共有すると既定の組の N 人目）。組・サムネ・マイク・つまみは全部 div。SP は立ち絵を全面、名前 31.4px、89人ぶんの SP の立ち絵 PNG 162,467KB を取る。
- **ニュース**：題「Voice of the Galaxy」。Latest・News・Events・Notices は a で ?type=news_all／news／activity／notice。5件ずつ（iPageSize=5）、Read more（div）で +5、URL は変わらない。札は絵 182×102・題 16.875px・文 12.375px #9c9c9c・日付 11.25px #989898（M/D/YYYY）。先頭が 10/30 で2件目が 11/27（固定の印なし）。
- **チャージ**：Top-Up（外へのアイコン）→ sdk.hoyoverse.com のチャージセンター。IP で日本語、lang="en"。1 ログイン → 2 情報確認 → 3 チャージで、最初はログインのボタンだけ。値段0件。4.46MB。
- **表記**：ESRB T（Fantasy Violence・Mild Suggestive Themes・Simulated Gambling／In-Game Purchases (Includes Random Items)・Users Interact）を最初の画面・モーダル・フッターの3か所、どれも画像。フッターに PlayStation・Epic の商標と Copyright © COGNOSPHERE。クッキーの OK は #fefefe on #e2c78f で 1.63:1。
- **動き**：共通の JS 7e0a016.js 11,680KB に three.js・Howler・Spine・Swiper・TweenMax・pdfjs-dist、63a3c6f.js 5,963KB は Spine の動きの数値。CSS は ease-out 48・cubic-bezier(0.15,0.59,0.45,0.89) 44・ease-in-out 39、.3s 14・.05s 10。reduce 0件、:focus-visible 0件、outline none 7件。
- **重さ**（measure.js、解析タグ除く）：top PC 69.75MB／SP 50.27MB、world 65.16／40.83MB、星 72.09MB（PC）、chara 109.25／178.27MB、news 70.72／19.22MB（SP はスピナーで止まった回）、チャージ 4.46／4.46MB。PC は毎ページ mp3 27,767KB と JS 約 19,800KB。SP の読み込みは5回中2回スピナーのまま止まった。inspect（top）FAIL 4 / WARN 8（本文 12px・SP 11px）。

### 鳴潮 Wuthering Waves 海外公式（https://wutheringwaves.kurogames.com/en/main ・2026-12-12 解剖、2024年配信の運営中タイトル〔Version 3.8、4.0 は 2026-12-22 予定〕。Windows・Google Play・Google Play Games・App Store・Epic・PS5、9言語。歩いた5ページ：/en/main・#lore・#resonators・/en/main/news・/en/main/news/detail/5881。世界観・人物はトップの区画の中だけ、購入のページは無い）
- **枠**：Vue＋Swiper の1枚のトップを縦に6区画（HOME・NEWS・RESONATORS・LORE・REGIONS・終わり）に分け、ホイール1回で1区画（speed 300）、hash が #news〜#end と替わる。ただし hash で開いても HOME から。html の font-size は幅÷19.6（PC 73.5px）、SP は UA で別の版 /m/en/main（幅÷7.9＝49.4px）。h1・h2 は0（フッターの h3 2つだけ）。
- **読み込み**：黒 → Lottie の波の線がロゴの字になる（logo-en の JS 1,443KB）→ 2.94秒でナビ。
- **最初の画面（PC）**：黒いヘッダー 80px の下に、ゲームの映像（mp4 1440×900・autoplay・muted・loop・poster なし）を全面に、下 135px に波の動画（3,169KB）を重ねる。題も一言も無く、ロゴは左上 103×40。中央に再生 47px（img、押すと自前の mp4 を 720×332 のモーダルで音あり、Esc で閉じない）。下端に QR 91×91＋ストア 3×2（Windows・Google Play 157×44、Google Play Games 220×44／App Store・Epic 157×44、PS5 220×44）、App Store の下に「Mac version available」。右下に版の告知の札 273×130（金の枠）。ストアは div＋alt 空の img。SP は端末のストア1つの画像ボタン 173×41 だけ。
- **人物**：左に陣営の紋章の縦の列（div.group 66×81・103px おき・12陣営、列だけが流れる overscroll-behavior: contain）、中に陣営の紋章と名前 44.1px、右に札 256×510。31人（4・4・4・4・3・4・2・1・1・2・1・1）。陣営を替えると札の絵を取るまで待つ（6,394ms・+1,391KB の回）。札を押すと 98ms で同じ区画に詳細（BACK・台詞の一行 13.23px・属性の印＋名前 58.8px・紹介 11.76px×2・全身の webp 178KB を押してから・右に札 163×586・衣装の切り替え）。URL は変わらず、ボイス・声優の表記は無い。
- **世界**：LORE は用語 12 の横送り（題 51.45px、説明 9.555px、絵の札 329×578、前後 39×48）。REGIONS は地域 4（題 35.28px、前後 103×26、端で止まる）、MORE で場所の絵の横送りを重ねる。どちらも URL は変わらない。
- **ニュース**：記事 733件を1つの JSON（ArticleMenu.json 202KB）で全ページが取る（Notice 688・News 45、Event のタブは0件で白紙、固定2件）。トップの区画は6件＋横送りの絵（3840×2160 の jpg 8,385KB を 696×418 で）。一覧は左右 6＋6件と前後 103×26 だが DOM に 1,466個（733×2）を描き、書体を読まず Times New Roman。タブ・送りで URL は変わらず、行は div。SP の一覧は 733件を縦に全部、題と日付 9.88px（日付 #6a6a6a、3.59:1）。記事は題 29.4px／行高 58.8px、本文が 1080×10,185〜12,454px の jpg 4枚（alt 空）。
- **入手・課金**：ストアは HOME の区画だけで、ほかの区画・一覧・記事には0（一覧と記事のヘッダーはロゴ・音・共有だけ）。Google Play Games のボタンは Google Play のアプリのページへ。TOP-UP Center は payment.kurogame-service.com へ別タブ（ログインの先）。「基本無料」の字・値段は0件。
- **表記**：年齢区分 0件（HTML に ESRB・PEGI・IARC・CERO の字が無い）。フッターに Copyright と PlayStation・Epic の商標の文。言語9つ（a の本物のリンク）、書体は言語ごとに1本（英 LaguSansBold 145KB・日 MotoyaAporoStd-W5・韓 SUITE-Bold・泰 KanitMedium・中 H7GBKHeavy）。クッキーの帯 720×98 が最初の画面のストアの2段目を隠す。
- **音**：bgm.mp3（80.5秒・loop）を preload="metadata"。開いた直後は止まっていて、どこかを1回押すと 0.8秒で音量 0.6 で鳴る。ヘッダー右の丸 23×23 の棒3本が .6s linear infinite で揺れる。
- **色・字・動き**：黒 #000・#1a1c20、字 #e1e1e1、いまの項目 #c9ac67（9.58:1）＋下に金の波の線（base64 PNG、36px）、題 #dab67d、タブ #b5986a、罫 #d2cab8、札の枠 #bbb4a3。CSS 378KB・keyframes 114（animate.css をほぼ全部）。transition -webkit-transform .4s 108・all .3s 70。reduce は animate.css の1か所、:focus-visible 0、outline none 7。
- **重さ**（measure.js、解析タグ除く）：top PC 20.70MB／SP 15.96MB（jpg 45%・JS 21%・mp4 19%）、#lore 18.82／24.76MB、#resonators 25.51／21.62MB、news 8.65／14.03MB、記事 57.73／58.25MB（jpg 51,978KB）。inspect（top）FAIL 2 / WARN 7（SP 本文 8px・13px 未満 69%）。

### プリンセスコネクト！Re:Dive 公式（https://priconne-redive.jp/ ・2026-12-16 解剖、運営中タイトル〔ニュースの月別は 2017〜2026、第4部の告知中〕。iOS・Android・PC〔DMM GAMES〕。SvelteKit＋microCMS。歩いた6ページ：/・/about/・/character/・/character/pecorine・/news/・/device/〔購入のページは無い〕、ほかに /story/part1）
- 最初の画面：PC 1440×900 を全部キービジュアル（「4部ティザーPV」の動画と「4部KV」の絵の2枚）。字はキャッチの画像 474×53（中央・y672）だけ、ロゴはヘッダー 55px（白 80%・fixed）の左の桃 #f55291 の札 185×51。左に縦の棒 5×39 を2本（間 8px）、いまの棒を #2c94e4 で PV の再生位置どおりに埋める。ストアは右下 x1283 に縦3つ（App Store 116×43・Google Play 116×34・DMM GAMES 116×34）、下にバナー 897×123 の横送り（矢印 47×47・角 9.26px）。SP はストア2つを横に 150×55／186×55、下に WebStore 348×72。音は鳴らない（JS で muted）。
- ローディング：全ページの初回に白い幕（loading.mp4 975KB、幅 616px）。トップは 2.9s に出て 7.3s に消える（opacity .9s）、/device/ は 0.7〜4.9s。SPA の移動と同じ窓の2回目は出ない。reduce でも出る（6.3s）。
- 動画：PV は preload="metadata"・poster なし。トップの人物の区画は開くたびに1人をランダム（Math.random）に選び、その人の動画（12_04_Yukari.mp4 5,664KB／SP は別の人 7,149KB）を autoplay・loop・poster なし。H.264 の無い Chromium では最初の画面が地の色だけ（inspect：明るさ 255・何も無い面 100%）。World Trailer とゲームシステムの3本は poster あり。
- 人物：120人・1人1URL（/character/pecorine、title も人名）。札は DOM に 240枚（アストルム・現実世界の表裏）。世界の切り替え（2つの絵のボタン）で見えている札が rotateY(180deg)・480ms ease-in-out・遅れ 160/3×n ms で裏返る（押して 113ms で始まり +0KB、両面とも先に取る：PC webp 30,089KB）。キャラ／ギルドで見る、キーワード、絞り込みのモーダル（年齢・身長の範囲と −／＋・誕生月・血液型・ギルド・「？？？」を含める）、並べ替え9種。0件は「該当するキャラクターが見つかりませんでした」の1文。世界・表示・検索は URL に残らない。札の縁と1人のページの帯を `--character-color`（120人で 103色）で塗る。1人のページ：帯の上に名前 46.29px・CV 16.46px・「ボイス再生」111×37（audio preload="none"）・一言 18.51px/1.85・プロフィール 13.37px、右上 82×58 で現実世界の姿へ、下に同じギルドの4人。白 / #eb6d58 は 3.06:1。
- ニュース：20件ずつ 329ページ（select）、種類6つは /news/ では `?category=` のリンク・トップでは button。月別 `?ym=2026-01`。追記のたびに 2023/08/31 の記事が上に来る。
- 入手：ストアは KV とフッターの2か所。全ページのフッターに名称・ジャンル・対応機種・価格の4行。推奨端末は iOS/iPadOS 15.0以上・Android OS 12.0以上と機種の表（8,727px）。年齢区分の表記はサイトに無い。
- 書体と重さ：Fontworks の Skip（4,723KB）・Humming 3本（3,489〜3,717KB）を間引かずに全ページで（woff2 12,193〜15,911KB、字の表だけの /device/ でも 12,254KB）。大きさはほぼ vw（PC 1400 基準・SP 375 基準）。CSS に prefers-reduced-motion が0か所、四つ葉 60s・英字 96s・背景 72s が回り続ける。重さ PC／SP：top 40.42／36.26MB・about 33.63／21.66・character 45.43／32.28・1人 約36.9（PC）・news 21.16／21.10・device 15.76／15.71MB。

### Pokémon Trading Card Game Pocket（ポケポケ）日本語公式（https://www.pokemontcgpocket.com/ja/ ・2026-12-20 解剖、2024-10-30 配信の運営中タイトル。iOS・Android。Next.js〔pages〕＋Lenis＋GSAP ScrollTrigger＋OneTrust。歩いた5ページ：/ja/・/ja/about/・/ja/howtoplay/card/・/ja/news/・公式Webストア store.pokemontcgpocket.com/ja-JP〔別の Next.js〕、ほかに /ja/video/ と遊びかた3ページの色）
- **Cookie の同意と最初の画面**：head の OneTrust `OtAutoBlock.js` が、`framework-*.js`（React）と `541-*.js`（GSAP の塊）を `type="text/plain" class="optanon-category-C0002"`（パフォーマンス Cookie）に書き換える。同意しない・拒否すると window.next が false のまま、最初の画面の `data-visible` が来ず、標語・ロゴ・ストアの札が opacity 0 のまま。見えるのは黒い 100vh と右上の丸だけ（8.6秒待っても同じ、拒否して5秒後も同じ）。見えないのに Tab は opacity 0 のロゴと閉じたメニューの7項目に入る。同意して開き直すと 1.3秒で出る。
- **最初の画面（同意あり）**：100vh #000 に mp4 1本（`innerWidth>innerHeight` で PC 1920×1080・8.17秒・1,974KB／SP 1080×1920・1,996KB、poster なし・src は JS）、幕 rgba(0,0,0,.56)。中央に標語 48.89px（5.432vh、SP 34px）700・字間 .1em のグラデーション #00ebff→#3c87ff → ロゴ（h1 の img）487×365（40.6vh）→「好評配信中！」→ ストアの札 2つ（高さ min(6.9vh,72px)＝62px）、右下に公式Webストア 256×60。0／.5／1／1.5／1.8s ずらしで opacity .7s `cubic-bezier(.55,.085,.68,.53)`。配信日は無い（仕様表だけ）。音なし。
- **枠**：トップの本文を `--metalic`（conic-gradient 60°ごとに #a4a6a5／#e7e7e7）の縁 20px・角 40px・影 0 0 32px rgba(0,55,131,.24) の1枚に入れ、最初の画面に −78px 食い込ませる。中は #f0f7fa・角 20px。部品はパネル（2色の縁 14／21／28px・角 24／30／36px）、色のボタン（白→2色の縁、400% 幅のグラデーションを translateX .4s）、丸いボタン（80／64／56px、conic の縁が 3s で回る）の3つだけ。
- **ページの色**：`data-color` 8組（purple #e88dff→#8da1ff・pink #ff81a3→#e88dff・orange #ffa460→#ff81a3・yellow #f4f404→#ffa460・lime #72f22f→#f4f404・aqua #33e5ef→#52ed9a・skyblue #8dc2ff→#33e5ef・gray #dcd6e3→#afc2e2）。隣の組と1色を共有して色相の輪をつなぐ。左上の三角（512:90、clip-path、PC 幅 1024px〜）とタイトルの下の棒 8px だけを塗る。about=purple・howtoplay=pink・card=orange・collection=aqua・battle=skyblue・video=yellow・news=lime。
- **遊びかた（人物の代わり）**：トップに3枚の札が `sticky;top:0;height:100vh`、札の間 80vh で重なって止まる。札全体が1つの a（1136×620）で下層へ。/howtoplay/card/ はカード6枚（PNG 734×1024 を 348px、1枚 993〜1,439KB）を並べるだけで、切り替え・1枚の URL は無い。章の h2 は白 32px を #ffa460→#ff81a3 の帯に（1.96〜2.35:1）。
- **About の写真**：10枚を `translate3d(x,y,-3000px)` → `-500px` 2s・blur 12px→0、過ぎると +500px へ抜ける。`data-ratio` .03〜.2 の視差。
- **ナビ**：右上の丸 80×80（SP 44）が 320×560（SP 382×640）の #4c5c74 の板に広がる（width・height を .48s `cubic-bezier(.165,.84,.44,1)`）。名前・aria-expanded なし、Esc で閉じない、閉じた板は opacity 0 で中の10リンクに Tab が入る。
- **紹介映像**：/about/ は YouTube の iframe（動画 ID なし）を読み込み時に作り 1,215KB。押して 204ms で 884×497 の重ね（div・role なし・Esc で閉じない・閉じる 80×80 と後ろ全面 1440×900 の button が名前なし、フォーカスは動かない）。/video/ は12本の button と YouTube 1,198KB＋サムネ 916KB。
- **お知らせ**：カテゴリー6つ（`?category=1〜4・99`）とページ送り（`?page=2`）は本物の a、24件ずつ、「Latest Updates: 2026.12.2」。日付は div（time 0）、題 13px（SP 14px）、種類の札 10px。絵は PNG 1920×1080 を 325×183 で、1枚 3,030〜4,966KB・lazy なし、一覧 PC 55.14MB。
- **公式Webストア**：ログインの前に12品を4組（Webストア 1・お得な 4・おまけつき 1・ポケゴールド 6）で値段つきで出す。この環境では ja-JP のページで $ 表示（$0.99〜$199.99）。札 228×390（SP 114×210）に「無償+55」「Web+13」と残り日数「39日」「32日」、値段は button 212×44（白／#8da2ff→#31e5ef、2.40〜1.55:1）、品名 18px（SP 11px）、札 14px（SP 10px）。h1 0。注意「待ち時間の短縮は1日に720ポケゴールドまで」。0.53MB。この環境の Chromium では `(store)` を含む JS 2本が 404 で「Application error」（curl では 200）。
- **表記**：仕様表 9行（配信日 2024年10月30日（水）・基本プレイ無料※1・ダウンロード専用・販売／開発・iOS／Android・9言語）に年齢区分の行が無く、CERO・IARC・年齢の語は0件。言語は日本語／繁体字の札。JSON-LD 0。
- **文字と色**：Noto Sans JP 400／700 だけ（書体の CSS 2つ）、本文までほぼ 700。字は #3a4452（#f0f7fa に 9.11）、メニューの板 #4c5c74、フッターの黄 #f8e580→#f7d931（字 7.01）。章題のグラデーションの端 #00ebff は #f0f7fa に 1.35。
- **動き**：keyframes は丸の回転1つ。`prefers-reduced-motion` は CSS・JS とも0件で、reduce でも動画は再生、縁は回り、3D の写真・Lenis も同じ。
- **重さ**（CDP 転送・10秒・解析タグ除く、同意あり）：top PC 20.24／SP 20.26MB（png 16,254KB）、about 7.57／5.73MB（mp4 2本 4,583KB）、card 18.84MB（png 17,680KB）、news 55.14MB（png 51,296KB）、video 3.51MB、Webストア 0.53MB。同意なしの top は 2.01MB（measure.js 2.98MB）。

### 18TRIP（エイトリ）公式（https://18trip.jp/ ・2026-12-24 解剖、Liber Entertainment の運営中タイトル〔「好評配信中」〕。iOS・Android。WordPress＋jQuery 3.7.1＋GSAP 3.11.0・ShuffleText・buzz.js。SANKOU! 掲載〔本体と2周年の特設〕。歩いた5ページ：/・/introduction/・/character/r1ze/kafka-oguro/・/news/・/system/〔購入のページは無い〕）
- **最初の画面**：PC 1440×900 を CSS の背景の絵（PC 5枚／SP 3枚）で全部覆い、4秒ごとに scale 1.1→1・opacity を 1.2s `circ.out`。ロゴの絵は左上 187.5×154.9、題は「EIGHTEEN TRIP」16px だけ、左に縦のナビ8項目（独自書体 20px・55px 間隔）。配信中・機種・ストアは無い。絵ごとに字の色を白／黒で替える（`data-color`）。
- **今日の帯**：下端に高さ 68px（SP 46.8px）のライム #c8ff46 の帯。✈✈✈・今日の日付（JS）・時刻（コロンが 1s で点滅）・気温・天気・[HAMA]・ハッシュタグ2つを 25 秒で流し、右端に KV の送り 40×40 ×3（名前の無い a）。天気と気温は `/hama.json`（気象庁の横浜の予報の形）を同期の XHR で取り、最低・最高から時刻で割るが、データは reportDatetime 2026-02-28（Last-Modified 同日）のまま。12/24 に「19.0℃ ☁」を出していた。
- **お知らせ＝空港の出発案内**：紺 #2b3240 の盤、頭に DATE／TO／REMARKS（12px・字間 .3em・黄 #ffea00）。月日の4桁を i 4つ（39×64・58px、SP 30.16px）で持ち、見えると行を .1s ずつ opacity .4s で出して ShuffleText 2,000ms で回して止める。種類の札 95×20（紺／黄 10.42:1）、題 16px・字間 .2em（白 12.86:1、SP 12.48px）。7件ずつ・/news/page/31/ まで（約210件）、種類7つ（ALL・INFO・GAME・MUSIC・PRODUCTS・EVENT・SPECIAL）は本物のリンク /news/music/page/2/。件数の字は無く、1ページ目の BACK は href="#"。
- **人物**：24人（4ユニット×5＋案内役4人）。1人1URL・title「大黒 可不可｜R1ze｜…」。`/character/` は meta refresh で1人目へ（一覧が無い）。左に人物の色 300px（`.detail--1__2{background-color:#a58cff}`、24人で20色、案内役4人は共通 #f0f0e2）、ナビの字を黒 #231815 に替えて 6.43:1 以上。詳細は旅行ガイドの端末 1008×726 の形で、画面にプロフィールの絵 528×521（名前・CV・紹介・誕生日・年齢・身長が全部絵、alt=""）、横に立ち絵 393×543、下に物理ボタンの形の ZOOM／VOICE／MOVIE 96×108.8。VOICE は押してから mp3（92KB・buzz.js 音量 80）、ZOOM は幕 scaleX・skewX 20→0 .6s `circ.inOut`（Esc で閉じない）。右に同じユニットの顔の列 103×94（名前なし）、押すとページ移動 +554KB。
- **物語**：橙 #ff6601 の地に、文を1行ずつ黒 #323232 の帯に白 15px／30px・字間 .1em（12.82:1）、帯が左から伸びる。題は 110px（トップは 265px の英字の帯を 20 秒で流す）、機内の窓の絵 315×463 を PC 20 秒・SP 15 秒で流す。区の説明は搭乗券の絵 933×206 の中の字。
- **PV**：トップの sticky の区画に YT.Player を `autoplay:1・mute:1・loop:1・controls:0` で読み込み時から（動画 6,905KB）。押すと音ありのモーダル（+6,227KB）、Esc で閉じない。
- **入手と表記**：ストアは top と人物のページの LINK の札（X・YouTube・TikTok・Instagram と同じ列に App Store・Google Play）だけ、world・news・system には0か所。フッターの仕様3行（タイトル・ジャンル「近未来おもてなしアドベンチャー」・価格「無料（一部アイテム課金あり）」12px）。年齢区分の語は5ページで0件。
- **動き**：ページ移動の幕を3色（#c8ff46・#ff8c78・#323232）で scaleX .6s `power3.inOut`・遅れ 0／.05／.1s。ナビをなぞると上下の項目が ±(45+5n)px・±5° を 1s `circ.out`。題は ShuffleText 800ms。`prefers-reduced-motion` は CSS・JS とも0件で、reduce でも帯・KV の送り・PV が動く。`outline:none` 10か所・`outline:0` 5か所。
- **重さ**（PC／SP）：top 38.04／35.67MB（PNG 19,020KB・WebP 7,298KB・YouTube 6,905KB）、introduction 4.62／4.56、人物 4.84／5.44、news 2.11／2.11、system 6.69／8.32MB。ローディングの JS が img の src の PNG を全部先に取るので、picture で WebP を出している絵も2形式で取る。jQuery を CDN と自前の2か所から、使わない Adobe Fonts の kit も全ページ。独自の英字の書体5本は合わせて約 78KB。

### 原神 Genshin Impact 海外公式（https://genshin.hoyoverse.com/en/home ・2026-12-29 解剖、2020-09-28 配信の運営中タイトル〔Version 7.3〕。PS5・Xbox Series X|S・HoYoPlay（PC）・Google Play Games（PC）・App Store・Google Play・Epic。歩いた5ページ：/en/home・/en/map・/en/character/mondstadt・/en/news・/en/game〔ABOUT GAME、購入のページは無い〕）
- **枠**：Nuxt。`/en/` は Version 告知の特設（「The World She Loves」）、本体は `/en/home`。SP は `/m/en/…` の別サイト（html の font-size 52px を基準に rem、スクロールは中の div だけ：.home__wrap 3706px ほか）。書体は Helvetica 1つの指定で Web フォントはアイコンの icomoon だけ。名前・地域の題・ひとことは画像の字。見出しは top h3 1つ、chara 0。
- **導入演出（PC top だけ）**：WebGL の mihoyo-hk4e-concept-animation。白地の印 → 灰色のロゴ（約5秒）→ 午後の机に神の目と英文 → 神の目を押す（eye-click.mp3）→ ぼかしで動画へ → onConceptAnimationEnd でヘッダー・ESRB・音のボタンを fadeIn、body の preventScroll を外す。飛ばすボタン無し（is-skip false）。GPU の無い Chromium では押してからスクロールできるまで 32.2秒・開いてから 96.3秒。2回目は isShownWholeAnimation（expires:24e5）で省く。WebGL が無いと onConceptFail で動画へ。音は musicMuted が既定で切、左上 30×33 のボタン。
- **最初の画面（導入のあと）**：背景の mp4 12,993KB（muted・loop・JS で再生・poster あり）と中央の再生、下に「Released on Multiple Platforms - Download Now!」の帯（QR 114×114・ストア 164〜246×51 の 4＋3・ESRB TEEN 285×114）。右上に特設への入口 151×150。
- **地域の帯（top）**：1440×260 が7本＋Coming Soon（pointer-events:none・字 30%）。乗せると背景 scale(1.05)（transform .4s ease-out）・黒の重ね .4→.2・右に人物と 6px の白の枠（opacity .2s ease-in）。
- **キャラクター**：左に地域8（370px、1行 54px・18px、選ぶと左の余白 70px）、下に顔の列（高さ 190px・1人 110×150・間 34px・6人ずつ・矢印 45×64）。Mondstadt 26人・Liyue 22人、全員の立ち絵を最初に読む（PC 画像 12.0MB）。人物を押すと 222ms・0KB で URL が `/character/mondstadt?char=1`、直接開いてもその人。地域は `/character/liyue?char=0`。VA の欄 370×54（24px、rgb(36,51,60) on rgb(204,165,116) 5.7:1）の横に JP/EN の丸 26×26 とマイク 64×64：EN で VA 名が替わり（IWAMI Manaka → Kelly Baskin）、マイクでその言語の mp3 を1つ読む。紹介文 550×150・16px／26px は中だけスクロール。キーボードの → では替わらない。
- **世界観（/en/map）**：縦の Swiper。TEYVAT（80px／120px・説明 16px／28.8px）→ 7地域（名 41.4px・紋章 12vh・説明 14px／25.2px・View Details の菱形 54px）。ホイール1回で次の地域、URL ?region=1〜7。右に地名の目次（選ぶと白の地）。SP は題 41.6px・説明 12.48px。
- **ナビ**：fixed 66px・rgba(17,17,17,.75)・影 0 3px 7px。項目 14px／66px。いまの項目は text-shadow rgb(105,224,255) の 10・20・40px（光）。右端に黄の Download 200×66（画像）→ 羊皮紙の窓（題・QR＋ストア 4＋3、×）。窓の右下に ESRB の札が重なってはみ出す（/en/news）。右に Follow us の引き出し（SNS 12）。
- **ニュース**：おすすめ3枚 420×450 → タブ4（Latest・Info・Updates・Events、155×36・14px、選ぶと rgb(244,216,168) on rgb(57,59,64) 8.13:1）→ 行 1280×170 が5件 → More 1280×40。分類の色8つ（.news__cate-N、Info rgb(255,192,0) は #fafafa の上で 1.57:1、Events rgb(153,204,51) 1.82:1）。SP は下へ進むとタブが「Latest ⌄」の選択欄（.m-selector）になり top 62.4px に fixed。
- **表記**：ESRB TEEN を最初の画面の帯・窓・フッター。Copyright © COGNOSPHERE と PlayStation・Epic の商標の文。言語はフッターの English ▾（localStorage の lang）。
- **動き**：cubic-bezier(.215,.61,.355,1) を立ち絵 .3s・ひとこと opacity 1s（.3s 遅れ）に。タブ .2s。prefers-reduced-motion は animate.css の .animated だけで、導入の canvas と背景動画は止まらない。
- **重さ**（measure.js、解析タグ除く）：top PC 28.65MB（mp4 13,027KB・mp3 4,989KB〔音は切でも先に読む〕）／SP 7.47MB、world 10.47／15.26MB、chara 19.60／15.18MB、news 8.41／7.31MB、game 23.62／20.17MB（2020年のスクリーンショット JPEG 各 0.9〜1.0MB）。全ページに fd75b4a.js 3,732KB とアカウント SDK 721KB。inspect（top）FAIL 2（SP：横スクロール・13px 未満 20%）/ WARN 13。

### ANANTA 海外公式（NetEase・https://www.anantagame.com/index.html ・2027-01-02 解剖、配信前〔2027-01-15 世界同時〕・事前登録中。PS5・Steam・Google Play Games・Google Play・App Store・NetEase Games。歩いた5ページ：/index.html・/saturnentertainment/〔作中の映画会社〕・/scope/〔作中の SNS〕・/news/・/news/official/20261228/…〔人物と購入のページは無い〕）
- **枠**：Vue 2＋Vuex、GSAP＋ScrollTrigger を束ねた bundle、Lenis（lerp .1）、jQuery 1.11.3。PC は html の font-size 56.25px（1440÷25.6）の rem、SP は UA で /m/index.html（52px）。描画の速さを測って遅い端末は自動で静止の形（is-static-mode）。計測は GPU 無しのヘッドレスで、その静止の形。
- **最初の画面**：左に2人の KV、右に GLOBAL RELEASE（Bebas Neue 19.1px・字間 10.9px）・日付（自前の ANANTA 89.375px）・PRE-REGISTER 242×44（4列×24段のスプライトを steps で送る光）・機種 176×40 を 3×2（aria-label つき）。日付の右に再生 66×66（名前なし）。上端のバー 56.25px・#141414 は position:absolute でスクロールと一緒に消え、下では ≡ だけ。SP はストア 166×41 を 2×3・PRE-REGISTER 198×41。
- **予告**：video の src と poster が空。押してからポスター JPEG 698KB と mp4（493.1秒）を読み、1008×567 の窓で音あり。Esc で閉じて止まる。SP は人物のスクロール用 mp4 6本 38,649KB を開いて3秒以内に取る。
- **人物**：6人を、立ち絵と名前の区画 900px＋カムコーダーの録画画面 900px で送る。録画画面は REC（#6b6b6b・11.7px）・赤い点 #dd353a（1s linear で 29.17% 消える）・時刻（00:00:12:22）・PIC.・目盛り（18.6px ごと、数字 170→20）・カーソル #00a2ff と画面の値。名前 68.625px・太さ 630・字間 −2.745px。1人1URL なし、CV の表記なし、大きな絵のボタンの名前が英語ページでも中国語（「查看大图：队长画面 1」×28）。
- **世界**：世界観の文のページは無く、作中の会社・媒体7つ（映画会社 Saturn・銀行 Aerie Bank・SNS Scope・LSA・Vault Security・Zenith Project・Fubao Food）を別のサイトとして作る。Saturn は縦の Swiper 4枚（映画・音楽の hero、作中の監督の紹介と架空の映画賞、円の軌道の沿革、提携先と購読欄、© 2027 Saturn Entertainment）、色は #d8aa84・#e24f00。Scope は投稿8件・Like／Follow Us・QR。入口はトップ下端の Collaborators の帯で、実在の PlayStation・Steam・Apple・AMD・Google Play と同じ大きさで並べる。
- **事前登録**：PRE-REGISTER は3か所で同じ窓（role="dialog"・302×332）。機種タブ PC／CONSOLE／MOBILE（101×15）は押しても字の色だけで文・欄・ボタンは同じ。メール欄はラベル無し、同意は 11×11 の button 2つ。Esc で閉じる。マイルストーン 15M〜35M の5段＋SNS 7M、登録数 34,690,297（API から）。
- **比べるスライダー**：2都市の絵を clip-path inset で切り、仕切り（61.9px）が role="slider"・tabindex 0・aria-valuenow。誘いの矢印は1s で揺れ、触るか reduce で止まる。aria-label は中国語。
- **ナビ・動き**：サイドのナビに人物6・町5の名前と「Animations — Disable animations for improved performance.」のスイッチ（localStorage の ananta_low_performance_mode_v2 に source:"user"、5言語の文言）。keyframes 12、cubic-bezier(.33,0,.67,1) ×16。CSS の reduced-motion は2か所だけ。
- **ニュース・表記**：種類タブは URL（/news/official/・/update/・/activity/）。一覧に日付が無い（記事を開くと 2026-12-28）。ESRB TEEN 67×102 はフッターだけ。言語は中文（別ドメイン）・English・日本語・한국어。
- **重さ**（measure.js）：top PC 92.68MB（PNG 48,185KB〔録画画面のコマ1枚 2MB 前後〕・書体 14,618KB）／SP 155.73MB（mp4 77,298KB）、Saturn 34.09／25.12MB、Scope 51.06／52.06MB（GIF 7枚 32,131KB・img 27枚 alt なし・lang=""）、news 13.82／15.39MB、記事 17.13／15.39MB。MiSans 1本 4,698〜4,962KB を3〜4本、news は書体が 92%・記事 93%。inspect（top）FAIL 4（SP 横スクロール・13px 未満 42%・グラデーションの文字）/ WARN 13。

## 真似る候補（1サイトだけで見たもの。2つ目で確かめたら「真似る型」へ上げる）
- お知らせは種類2つのタブ（URL つき）と、後から書き足した日時の帯（ウマ娘：[追記]）。
- 区画の見出しを、区画ごとの色の斜めの札にし、下層ページの見出しにも同じ色を使う（ウマ娘：6区画6色）。
- 章に番号を振り、トップの順・ヘッダーの順・下層ページの見出しの札の番号をそろえる。右端に縦の章送り（ZZZ：Characters 02〜Game Features 06、45×200）。
- 紹介文を「ほかの人物からの一言」（引用＋— 名前）で書く（ZZZ：Robin 4件）。
- トレーラーを開いている間、BGM を 0 に下げて閉じたら戻す（ZZZ：Howler 0.8 → 0）。
- ナビの項目を作品の世界の言葉にし、英字で役割を添える。ヘッダー・下層の下のカード・フッターで同じ項目（学マス：学園長挨拶 / Introduction ほか5つ）。
- 人物の詳細を、その世界の紙もの（名簿）の形にする。リング穴の列・英字名 → 名前 → CV → ボイス2つ → プロフィール表 → 紹介 → PV → シェア（学マス）。
- 詳細の下に全員の帯を置き、今の人を opacity .3 にする。一覧ページが無くても全員へ届く（学マス：15人のループ）。
- ページごとにフッターで別の人物を1人出し、その人の詳細へリンク（学マス：13人から1人）。
- 入手の帯を左下に固定し、フッターの仕様表が見えたら消す（学マス：PC 545×218／SP 302×180、.4s。作るときは IntersectionObserver で）。
- 周年の特設は小さな別ページ（Astro）にし、配信の日時を `time datetime` で（怪獣８号 /1stanniversary 3.90MB）。
- 人物を2つの時点（物語の前と今）で持ち、立ち絵・台詞・プロフィールの値・紹介動画・前後のリンクをまとめて替える（プロジェクトセカイ：PAST／NOW 240×45、身長 161→162cm・学年 1-C→2-A）。作るときは時点を URL（`?year=`）に書く。
- ページの題を、同じ英字をくり返した縁取りの大きな字の上に重ね、全ページの帯で同じ型にする（プロジェクトセカイ：STORY 80px 700）。
- 選んだものの色を1組に決め、時点・メニュー・絞り込みで同じに使う（プロジェクトセカイ：#446 の地に #0cb、4.57）。

- どのページも 1440×810 の1画面に収め、縦に流さない（ブルーアーカイブ：4ページとも高さ 1053px）。作るときは SP で字が縮まないよう、1画面にこだわらず流す。
- ニュースを冊子の見開き（左右8件ずつ）にし、種類の4タブと番号で送る（ブルーアーカイブ：597件・16件ずつ）。件数と URL を足す。

- 世界観を小さな部品の形にそろえる：「[ 名前 ]」・「01 / 37」・名前の下の三色の線・黒い札＋灰の値の行を、top・一覧・詳細で同じ寸法に（Endfield）。作るときは題材の世界の目盛り・番号（工事なら標高と打設ブロック）に置き換える。
- 左の縦の列のナビ（PC 67.5px、開いて 203px）で今の区画を地の色＋左の線で示す（Endfield）。名前はホバーだけでなく Tab で入ったときも出す。
- 人物を「今の1人＋縦の顔の列」で1人ずつ送る（Endfield：77×77 の丸を12個、上下の矢印、番号）。顔は button にし、URL に1人を残す。

- 世界観の言葉（Reverse＝反転）を1つの操作に落とす：物語の絵の上でカーソルが 50px の円になり、円の中だけ色を反転した版が見える（Reverse: 1999）。作るときは中心を合わせ、キーボード用に全部を切り替えるボタンを置く。
- 立ち絵を透過で動かすのに、色と型（マスク）を上下に積んだ1本の動画を canvas で抜く（Reverse: 1999：webm 940×2320）。型の明るさをそのまま不透明度にし（しきい値の2段にしない）、見えている間だけ回す。
- 人物の一覧を縦のジグザグの札にし、選んだ人だけ色・ほかはセピア（Reverse: 1999：106×106 を x90／x165 の交互）。
- 版の告知を本体と別の入口ページにし、同じ入手の塊を両方に置く（Reverse: 1999：/en/ と /en/home/）。
- 書体を使う字だけに間引いて1本で配る（Reverse: 1999：Serif.ttf 66KB）。

- 世界を1本の線と駅で切り替え、駅から「この地域の衣装（人物）」へ1手で送り、その地域を選んだ状態で開く（Infinity Nikki：金の線 #f1b869・駅5つ・Miracle Outfits of This Region）。作るときは駅と地域を URL（`?region=`）に残し、字を 13px 以上に。
- 人物（衣装）を「地域の縦の列×札」の2段で選ぶ（Infinity Nikki：地域 161×35・札 195×72→237×88）。
- 動きの曲線を1本・1s に決め、現れの遅れを 65ms 前後で刻み、reduce の分岐を部品ごとに書く（Infinity Nikki：80か所・reduce 36か所）。ガールズバンドクライ（.5s cubic-bezier(.19,1,.22,1) 60か所）と同じ「曲線1本」の考え。
- 見えない区画の動画は preload="none" にし、poster は動画の CDN で1秒目を切る（Infinity Nikki：9本、`video/snapshot,t_1000`）。

- 一覧の札を白黒にし、なぞった・選んだ1枚だけ平らにして色と、まとまりの色の縁を付ける。札は1枚おきに逆に傾けて屏風に見せる（ツイステ：210×510×5、rotate の代わりに絵を2枚重ねる）。作るときは transform と filter だけで、Tab で入ったときも同じに。
- 1人のページを開くとき、まとまりの色の面と黒の面を少しずらして引く幕（ツイステ：.9s／.7s）。読み込みを待たずに短く、reduce では出さない。
- 「All Characters」で、その人の寮が開いた一覧へ戻す（ツイステ：/character?d=heartslabyul）。

- 世界を地図（星図）の点で見せ、1つの点＝1URL の場所のページへ（崩壊：スターレイル：星7つ、/en-us/world/165242、場所ごとに写真の横送り15枚と BGM 1曲）。作るときは点を button、名前を DOM の字に。
- CV の言語をつまみ1つで替え、VA の名前と声をいっしょに替える（崩壊：スターレイル：EN/JP 46×16、声は押してから 105KB）。
- 見出しの札を全ページ1つの型に（崩壊：スターレイル：「│ · Voice of the Galaxy」左の金の線・点・半透明の地、16.875px）。

- 書体を言語ごとに1本だけ読む JS（鳴潮 Wuthering Waves：9言語で5通り、英語 145KB）。Infinity Nikki の反対。作るときは一覧・記事を含む全ページで呼ぶ。
- いまのナビの項目に、世界の形の飾りを重ねる（鳴潮 Wuthering Waves：金 #c9ac67・700 と、下へ 36px の金の波の線）。
- 音のボタンを、鳴っている間だけ揺れる棒3本にする（鳴潮 Wuthering Waves：23×23・.6s linear infinite・遅れ .4s／.2s／0）。崩壊：スターレイルの左上の棒 20×56 も同じ考え。作るときは button と aria-pressed。
- 1枚のトップを区画に分け、ホイール1回で1区画・hash を替える（鳴潮 Wuthering Waves：6区画・300ms）。hash で開いたらその区画から始める。

- 最初の画面の告知を動画と絵の2枚にし、左に縦の棒で今どちらか・どこまで進んだかを出す（プリコネR：5×39 を2本、PV は再生位置で埋める）。棒は tab にし、動画には poster を付ける。
- トップの人物の区画は開くたびに1人をランダムに、下に顔の帯（プリコネR：22人）。作るときは選んだ人の名前を DOM の字に、動画は poster つきで。
- 章ごとに1色を決め、トップの入口の札と下層の章題の頭文字・線を同じ色にする（プリコネR：About #f80・Story #1c8112・ゲーム紹介 #f55a52）。白の字を乗せるなら色を暗くする（#f80 に白は 2.39:1）。

- 本文全体を作品の物（カード）の縁で包み、最初の画面に食い込ませる（ポケポケ：`--metalic` の銀の縁 20px・角 40px・−78px）。作るときは縁の形を題材の物から取る。
- ページごとに2色を決め、隣のページと1色を共有させて色相の輪をつなぐ。塗るのは左上の三角と題の下の棒だけ（ポケポケ：8組）。字は1色のまま。
- 遊びかたの3本を、画面に重なって止まる札にし、札1枚＝下層の1ページ（ポケポケ：sticky 100vh・間 80vh）。

- お知らせを作中の掲示物（空港の出発案内）の形に：DATE／TO／REMARKS、月日の4桁の札が回って止まる（18TRIP：39×64・58px・2,000ms）。作るときは札の数字を1つの time にまとめ、読み上げでは「12月21日」と読ませる。
- 最初の画面の下端に、作中の町の「今日」の帯（18TRIP：68px・日付・時刻・気温・天気・25 秒）。作るときは値の元のデータの日付を一緒に出し、古ければ値を出さない（本家は2月の予報のまま12月に流れていた）。reduce では流さない。
- 人物の詳細を作中の道具（ガイド端末）の形にし、ZOOM／VOICE／MOVIE を物理ボタンの形に（18TRIP：1008×726・96×108.8）。画面の中身は字で組む（本家は絵）。
- ページ移動の幕をサイトの3色で 0／.05／.1s ずらす（18TRIP：.6s power3.inOut）。

- 世界観を、作中の会社・店・SNS の別サイト（ナビ・沿革・人物紹介・提携先・購読欄・© まで本物の会社の形）で見せ、トップの提携先の帯に実在のプラットフォームと同じ大きさで並べて入口にする（ANANTA：7つ）。作るときは、作中のものと分かる一行（フッターの「作中の会社です」）と、実在の会社の帯と見分けられる名前を付ける。
- 動きを切るスイッチをサイトのナビに持ち、選んだ値を localStorage に残す。描画の遅い端末は自動で静止の形に（ANANTA：Animations のスイッチ）。
- 比べるスライダーの仕切りを role="slider"・tabindex 0・aria-valuenow にし、誘いの動きは一度触ったら止める（ANANTA：2都市、clip-path inset）。

## 真似る型（ウマ娘・ゼンレスゾーンゼロ・学園アイドルマスター・怪獣８号 THE GAME・プロジェクトセカイ・ブルーアーカイブ・Arknights: Endfield・Reverse: 1999・Infinity Nikki・ディズニー ツイステッドワンダーランド・崩壊：スターレイル・鳴潮 Wuthering Waves・プリンセスコネクト！Re:Dive・Pokémon TCG Pocket・18TRIP・原神・ANANTA で確かめた）
1. **入手の導線を全ページの同じ場所に置く。** ウマ娘はフッター直前のストア5つの帯（PC 68px 1行／SP 2・2・1）、ZZZ はヘッダー右の地色の丸「Download Now」（93×25）から 72ms のモーダル（QR＋ストア7つ＋ESRB）。学マスは全ページのフッターの QR＋ストア3つと、top 左下の固定の帯（PC 545×218）。怪獣８号は PC が右の固定の列にストア3つ、SP が下端の固定の帯（108×40）。どれも全ページ・全章で同じ位置。作るときは、ヘッダーのボタン → モーダル（Esc で閉じる）と、最初の画面の下端の列の2つを置く。 ブルーアーカイブは top の左下に4つ（PC 337×235 の塊、SP は予告＋3つ）で、下層ページには0個。 崩壊：スターレイルもヘッダー右の金の Download Now 168×54 → QR＋ストア 2＋3 のモーダル（ZZZ と同じ会社の部品、どちらも Esc で閉じない）。 （追記 2026-12-29 原神：ヘッダー右端の黄 200×66 → QR＋ストア 4＋3 の窓。ZZZ・崩壊：スターレイルと同じ sea-download-layout の部品で、同じ会社の3作が同じ形）
2. **最初の画面の下端に、ストアの全部と年齢区分の箱を1列に。** ZZZ：ESRB（区分・内容記述・In-Game Purchases (Includes Random Items)）＋QR＋ストア 4＋3。ウマ娘は最初の画面にストアが無かった（y=2,960）ので、ZZZ の置き方を採る。 （追記 2026-11-26 Reverse: 1999：最初の画面の右下に QR 128×125・PC 100×90・App Store／Google Play 148×44 の2段・PV 131×125 を1列に置き、版の告知の入口 /en/ でも同じ並び。ただし年齢区分は0件で、ストアは alt 空の img。並びは手本、区分と名前を足す） 崩壊：スターレイルも y=718 に QR 114・ストア 165×51 の 2＋3・ESRB 179×114（ZZZ と同じ並び）。 （追記 2026-12-12 鳴潮 Wuthering Waves：QR 91×91 を左に、ストア6つを 3×2〔157×44／220×44〕で2段、App Store の下に「Mac version available」。年齢区分は0件、ストアは div＋alt 空の img なので、並びだけ手本）
3. **人物は1人1URL、人物の色を詳細の面に。** 怪獣８号は1人1URL が無く（詳細のモーダルで URL は #character のまま）、人に送れない反対の例。学マスも `/idol/kotone/`（title も人名）。プロジェクトセカイは `/character/unite01/ichika/`（title も人名）でユニットの色（#45d ほか5色）を帯に塗り、前後の矢印はユニットの中で一周する（ウマ娘も端で一周）。ウマ娘 `/character/specialweek`＋`--color-main`/`--color-sub`、ZZZ `?id=166651`＋斜めの色の面（15rem 角・skewX(−45deg)）と章札。どちらも色の上の文字の比が足りない人がいる（ウマ娘の札 2.44〜2.73、ZZZ の Sunbringer 2.30）ので、文字は面に乗せないか色ごとに選ぶ。 （追記 2026-12-05 ツイステ：/character/riddle/ の title に名前と cv、9寮9色を幕・左右の三角・線にだけ塗り、字は色の上に載せない〔黒の地との比 1.78 のポムフィオーレでも読める〕。Prev／Next で24人が2校をまたいで一周） （追記 2026-12-24 18TRIP：24人とも1人1URL・title に人名とユニット名、左の帯 300px を人物の色で。ただし `/character/` は meta refresh で1人目へ飛び、一覧が無い） （追記 2026-12-29 原神：`/character/mondstadt?char=1` を直接開くとその人。地域は path、人は並びの番号）
4. **ボイスは CV 表記の横のボタンで。** ウマ娘 27.8px の丸（押して mp3 119KB）、ZZZ 32px のマイク（押すたびに次の台詞、再生中は帯が揺れる）。押すまで声を取らない方を採る（ウマ娘、学マス：`new Audio()` を押した時に作り 62,868B、前の音は止める）。学マスは自己紹介を2つ並べる。 ブルーアーカイブはカードの右下のマイクで、押すたび `pause()`→`currentTime=0`→`play()`（頭から）。ただし `preload` で先に取る（SP 416KB）ので、取るのは押してからにする。 （追記 2026-12-05 ツイステ：VOICE の丸 30×30 が href なしの a で、読み込み時に audio の src を入れ mp3 53,293B を押す前に取る。ブルーアーカイブと同じ「先に取る」側なので、押してから src を入れる） （追記 2026-12-29 原神：VA の欄 370×54 の横に JP/EN 26×26 とマイク 64×64。言語を替えると VA 名も替わり、マイクでその言語の mp3 を1つだけ読む）
5. **お知らせの種類タブは URL つきのリンク。** ウマ娘 `?t=game`、ZZZ `?category=295`。運営のお知らせ（ウマ娘の [追記] の帯、ZZZ のガチャ提供割合の先頭固定 `/news/public`）は一覧の中で目立たせる。 崩壊：スターレイルも `?type=activity` ほか4つ。件数（Read more）も URL に書くとなおよい。 ポケポケも `?category=1〜4・99` と `?page=2` の a（24件ずつ）。 18TRIP も種類7つを /news/music/、頁を /news/music/page/2/ の本物のリンクで（7件ずつ・31頁、件数の字は無い）。
6. **人物が数十人を超えたら、まとまり（陣営・グループ・ユニット）で先に絞る。** プロジェクトセカイは 6ユニット → 1人。 ウマ娘 175人を2グループ＋並べ替え5種＋身長の範囲、ZZZ 65人を陣営22 → 同じ陣営のサムネ。まとまりが無い数十人なら、横送りと全員の格子の2つの見え方を切り替える（怪獣８号 27人・CHANGE VIEW。ボタンには名前と aria-pressed を付ける）。。ブルーアーカイブは14人でも 4校 → 顔 の2段にし、同じ画面の左の列（校章4つ）と下の帯（顔）で選ぶ（URL には残らない）。 （追記 2026-12-05 ツイステ：24人を 学校のタブ2つ → 寮の紋章10個 → 寮のモーダルの5人 → 1人のページ の段に。top の紋章は /character/?d=寮 の本物のリンク） 崩壊：スターレイルは 89人を11組、左の組の縦の列 → 下に同じ組のサムネ4つ。URL には組と人の両方を書く（本家は人の番号だけ）。 （追記 2026-12-12 鳴潮 Wuthering Waves：31人を 12陣営の紋章の縦の列〔66×81・103px おき、列だけ流れる〕→ 同じ陣営の札 256×510 に。崩壊：スターレイルの「組の縦の列 → サムネ」と同じ形。どちらも URL に組が残らない） （追記 2026-12-29 原神：地域8 → 顔の列 110×150 を6人ずつ。1地域 22〜26人）

7. **入手の箱を PC の右に固定し、SP は端末のストアを先に出す。** 怪獣８号は右の固定の列 192px（章・ストア3つ・Web Store）、プロジェクトセカイは右の固定の箱 220×409（App Store・Google Play・公式ストア）。SP はどちらも UA でストアを絞る（怪獣８号：iPhone は App Store＋Steam、プロジェクトセカイ：iPhone は App Store だけ）。どちらも、ほかの端末のストアへ届く道が無い（rules 28）ので、作るときは「ほかの端末のストア」のリンクを1つ残す。 （追記 2026-11-22 Arknights: Endfield：固定の列ではなく最初の画面の右下の箱 505×112 に店7つ〔110×33 を4列2段〕、iPhone の UA では App Store と課金の2つだけ。7つとも div＋img で Tab が届かないので、作るときは店ごとの a にする）
8. **課金の買い物は公式の Web ストアに分け、値段と札を文字で出す。** 怪獣８号の Web Store（Xsolla）は ¥160〜¥30,000・あと1回・あと25日、プロジェクトセカイの公式ストアはクリスタル9（￥160〜￥50,000、初回18〜20%増量）とパス7で、購入の button の名前に札・品名・値段まで入る。どちらも年齢・未成年の文は無いので、作るときは購入の確認に「12+・未成年は保護者の同意」を書く。 ポケポケ（2026-12-20）の公式Webストアもログインの前に12品を値段つき（この環境では $0.99〜$199.99）・「無償+55」「Web+13」・残り日数「39日」で出す（3つ目）。

9. **作中の物を、サイトの部品の形にする。** ブルーアーカイブは学園の切り替えを校章、人物を名簿のカード、ニュースを生徒会の冊子の見開きに。ツイステは寮を紋章、寮の全員を屏風の札、1人を額縁のカード、章題を楕円に点線の札 207×87、ナビを［ ］、Page Top を五角形の札 55×78 に。どちらも部品の多くが li・href の無い a で Tab が届かない（rules 11）ので、形は作中の物・中身は button とリンク。 ANANTA は人物の章をカムコーダーの録画画面（REC・時刻・目盛り 170→20・カーソル #00a2ff）にし、スクロールで時刻を進める（2027-01-02）。
10. **衣装・姿の切り替えは同じ枠の中で、種類をそろえて回す。** ウマ娘は丸のサムネ 99px×4（制服・勝負服・原案・STARTING FUTURE）、ツイステは change のボタン1つで4枚を 0→1→2→3→0（opacity .5s）。どちらも4枚を最初に取り、押して 0KB。作るときは今どれかを文字で出し（「衣装 2/4：制服」）、2枚目以降は押したときに読む。 （追記 2026-12-16 プリコネR：一覧の120人をまとめて「アストルム／現実世界」で切り替え、札を rotateY 480ms・53.3ms ずつ裏返す。1人のページにも同じ切り替え 82×58。両面 240枚を先に取って PC 30,089KB なので、作るときは裏は押してから取り、世界を URL に残す）
11. **人物の色を1つの変数にし、札・詳細の面・所属の札・ボタンを全部それで塗る。** ウマ娘は main・sub の2つ、プリコネR は `--character-color` 1つ（120人で 103色、札の縁は 50% に薄めて白 2px と重ねる）。作るときは色ごとに字を白か濃い色に選び 4.5:1 に（プリコネR の白 / #eb6d58 は 3.06:1）。 18TRIP は24人で20色、案内役4人は共通 #f0f0e2、地が替わるとナビの字を黒 #231815 にして 6.43:1 以上（人物のページ）。
12. **人物が多い一覧には、まとまりの表示・題材の数値の範囲・並べ替えを付け、0件の文を出す。** ウマ娘 並べ替え5種・身長 135〜180cm、プリコネR 並べ替え9種・年齢と身長の範囲（−／＋）・誕生月・血液型・ギルド・キャラ／ギルドで見る。0件はプリコネR の1文だけでなく、条件と外すボタンを（Endfield は白紙だった）。
## 反面教師
- 英語のページで中国語の書体ファイルを丸ごと取る（Infinity Nikki：top の書体 23,150KB＝43.5%、news 63%）。同じ海外版でも Reverse: 1999 は使う字だけに間引いた 66KB の1本。
- 区画の送り・世界の駅・衣装・ニュースのタブが全部 URL に残らない（Infinity Nikki）。
- ページを移るたびに 3〜4 秒のローディング画面を出す（ウマ娘：top PC 3,833ms、一覧 6,556ms）。最初の1回だけにする。
- 年齢区分がどこにも無い（学マス：5ページで0件。仕様表に価格まであるのに対象年齢の行が無い）。
- 文字を全部 vw で縮め、SP の本文が 10.4px（学マス）。`:focus{outline:0}`（学マス）。
- 運営のお知らせを公式サイトに置かない（学マス：/news/ は 301 でトップへ、レーベルの NEWS は音楽だけ）。
- 3Dの冊子・紙吹雪の JS を、使わない全ページで読む（学マス：three.min.js 400KB＋canvas-confetti）。
- 世界観ページの冒頭に 74.5MB の動画を置いてすぐ再生する（ウマ娘：10秒で 44〜50MB）。poster を出し、押してから再生。
- 色札・ラベルの白文字が地と 1.5〜2.8（ウマ娘：GAME 1.63、Goods 1.55、人物の札 2.44〜2.73）。
- ストアボタン・ボイス・衣装の丸に名前が無い（ウマ娘：img の alt なし、`<a href="#">`）。人物名が h1 でない。
- 年齢区分と「基本無料・アイテム課金」の表記がストアボタンの近くに無い（ウマ娘）。
- 読み込み中に、見えない人物の大きな絵まで全部取る（ZZZ：65人ぶん 149枚・92.1MB をローディングの7秒で、top PC 116MB）。表示中と前後の3人だけ。
- ストアボタン・年齢区分を alt 空の img にし、リンクにしない（ZZZ：7つとも Tab が届かず outline: none）。モーダルが Esc で閉じない（ZZZ）。
- BGM のファイルを全ページで取り、ページのどこかを押しただけで鳴らす（ZZZ：3,429KB、最初のクリックで音量 0.8）。音のボタンを押してから取る。
- ページ送り・章のナビが href の無い a や `<nav>` 要素（ZZZ：2ページ目でも URL が変わらない）。
- 言語の札を押しても切り替わらない（ZZZ の EN）。
- ローディングが WebGL のテクスチャ（トレーラーの mp4 3本）と window の load を待ち、さらに演出を足す（怪獣８号：PC 20.9〜22.7s・その間 19.3MB）。最初の画面の絵だけで出す。
- 人物のカードが `li` で、詳細のモーダルも role・Esc・フォーカス・URL が無い（怪獣８号：27人とも）。カードは button、詳細は `<dialog>`、hash で1人を指す。
- 年齢区分も運営のお知らせも公式サイトに無い（怪獣８号：4ページで0件、お知らせはサポートの1件だけ）。
- 課金ストアの画像に alt が無く、拡大を禁じる（怪獣８号の Web Store：106枚・`user-scalable=no`）。
- ニュースを1ページに全件描き、サムネを出す大きさに縮めずに全部取る（プロジェクトセカイ：409件・84.07MB・高さ 54,687px、2.8MB の絵を 372×210 に、JSON は `?now=` で毎回取り直し）。10件ずつ・縮小版の img・lazy。
- 年の絞り込みの選択肢が今年に追いついていない（プロジェクトセカイ：2025〜2019 だけで、2026年の52件を選べない）。選択肢はデータの年から作る。
- 2回目の訪問の方がローディングが長い（プロジェクトセカイ：Cookie があると load の後 1,200ms 待つ）。
- 人物の時点（PAST／NOW）・ニュースの絞り込みを押しても URL が変わらない（プロジェクトセカイ）。
- メニュー・絞り込みの開閉が `<p>` で、閉じたメニューのリンクに Tab が入る（プロジェクトセカイ：最初の8手）。
- 使っていない Web フォントのキットを全ページで読む（ブルーアーカイブ：Adobe Fonts 18ファミリーで 9.6〜17.8MB、描くのは Noto Sans JP だけ）。
- 字を幅/64 の rem で縮め、SP のニュースの題 7.58px・日時 6.14px（ブルーアーカイブ）。
- ナビ・校章・顔・ボイス・タブ・番号が li・img・div の click で、Tab がナビに届かない（ブルーアーカイブ）。
- 記事の開き方が PC は別タブ・SP は同じタブ（ブルーアーカイブ）。
- 「基本無料」も年齢区分も無く、ストアのボタンは名前の無い画像のリンク（ブルーアーカイブ）。
- 見えない区画のプレイ動画を preload="auto" で読み込みの数秒に全部取る（Endfield：y=6,379 の 01.mp4 51,934KB、top を20秒で PC 92.88MB）。preload="none" にし、区画の手前で src を入れる。
- 37人×14言語のデータを全ページ共通の JS に入れ、文字だけの記事でも取る（Endfield：layout 1,610KB、記事 5.62MB のうち JS 4.6MB）。
- framer-motion に `reducedMotion:"never"` を渡し、動きを減らす設定を消す（Endfield）。"user" にする。
- 版の予定表を1枚の絵にし、alt が翻訳の鍵のまま（Endfield：1850×3146、alt「calendar.content」）。
- 人物の絞り込みが0件のとき白紙（Endfield：Caster×Physical）。「0人。条件を外す」の文とボタンを出す。
- 5画面を1つの HTML にし、どの画面から入っても 29〜39MB を取る（Reverse: 1999：KV の mp4 を2回・SP 用の gif を PC でも）。画面ごとに分けるか、見えた画面の分だけ取る。
- カーソルを消して自前の円にし、押せる物 125個を div・img の onclick にする（Reverse: 1999：button 0、Tab は8手）。
- 英語のページの `lang` と alt と見出しが中国語のまま（Reverse: 1999：`zh-cn`・「重返未来logo」・「游戏特色」）。
- 物語の題と本文を画像にし、alt が画像の字と3か所違う（ツイステ：「この物語が／を描くのは」「召喚されてしまった／されしまった」「ナイトレイブン／イレブンカレッジ」）。物語は HTML の文字で。
- 寮のモーダルが Esc で閉じず、紋章から開いても URL に寮が残らない（ツイステ：?d= は読むだけ）。
- ボイスの mp3 を押す前に取る（ツイステ：53,293B、読み込み 4.15s）。
- 運営のお知らせが公式サイトに無く、ニュースが8か月止まる。左下に固定の告知の帯が3か月前の発売のまま（ツイステ：game 1件、最新 2026.03.29、帯は 2026.08.26）。
- Tab の枠が黒の地で見えない色（ツイステ：rgb(16,16,16)、1.1:1）。
- BGM 8曲を PC の全ページで先に取り、初期値「入」で最初のクリック（クッキーの OK）で鳴らす（崩壊：スターレイル：27,767KB・124秒）。初期値は切、押したら1曲だけ。
- 人物の URL に組を書かず、共有すると別の人が開く（崩壊：スターレイル：?charIndex だけ）。
- 世界の地図の名前が canvas の中だけで、Tab でも読み上げでも届かない（崩壊：スターレイル：星7つ）。
- ニュースの固定の記事に印が無く、日付の順が崩れる（崩壊：スターレイル：10/30 の次が 11/27）。
- 記事の本文を高さ 1万px 超の絵にする（鳴潮 Wuthering Waves：1080×10,185〜12,454px の jpg 4枚・alt 空、記事 57.73MB）。
- 一覧だけ書体の読み込みを呼ばず、Times New Roman に落ちる。733件を全部 DOM に描いて12件だけ見せる（鳴潮 Wuthering Waves）。
- 区画の説明の文 9.555px、SP の一覧 9.88px（鳴潮 Wuthering Waves：rem を幅÷19.6 で決めた結果）。
- 入手の道が最初の画面の1か所だけで、一覧・記事のヘッダーにはナビも入手も無い（鳴潮 Wuthering Waves）。
- 和文の自前フォント4本を字を間引かずに全ページで読む（プリコネR：woff2 12,193〜15,911KB、字の表だけの推奨端末のページでも 12,254KB）。題だけに使う字へ間引くか、題は画像・SVG に。
- 告知の PV とトップの人物の動画に poster が無く、動画が流れない環境では最初の画面が地の色だけ（プリコネR）。
- 一覧の札の両面（2つの世界の絵）240枚を最初に全部取る（プリコネR：PC 30,089KB）。裏は切り替えてから。
- 世界の切り替え・ギルド表示・検索・トップのニュースのタブが URL に残らない（プリコネR：全部 /character/ のまま）。
- 年齢区分の表記がサイトのどこにも無い（プリコネR）。フッターの仕様の行に1行足す。
- Cookie の同意をしないと最初の画面が黒いまま（ポケポケ：OneTrust の自動ブロックが React の本体を C0002 に入れ、拒否しても window.next false）。フレームワークと演出の JS は「厳密に必要」に。
- お知らせの絵を原寸の PNG 1920×1080 で 325×183 に出す（ポケポケ：24枚 51,296KB、一覧 55.14MB）。
- メニューの丸に名前・aria-expanded が無く Esc で閉じず、閉じた板の10リンクに Tab が入る（ポケポケ）。
- 年齢区分の行が仕様表に無い（ポケポケ：9行に無し）。
- 作中の「今日」の帯に、10か月前の天気と気温を流す（18TRIP：/hama.json の reportDatetime 2026-02-28 のまま、12/24 に 19.0℃・☁。同期の XHR）。データの日付を見て、古ければ出さない。
- ローディングが img の src の PNG を全部先に取り、picture で出している WebP と二重に取る（18TRIP：top PNG 19,020KB＋WebP 7,298KB）。
- 人物の名前・CV・紹介・誕生日・身長を、端末の画面の絵1枚（528×521・alt=""）にする（18TRIP）。
- 導入演出に飛ばすボタンが無く、押すまでスクロールできない。reduce でも canvas が動く（原神 PC top：GPU の無い Chromium で 96.3秒）。
- 分類の色をそのまま字に使い、明るい地の上で 1.57:1・1.82:1（原神 /en/news の Info・Events）。色は線に、字は濃く。
- 音が切でも BGM の mp3 5.0MB を先に読む（原神 top PC）。入れたときに読む。
- 事前登録の窓の機種タブを押しても、文・欄・ボタンが替わらない（ANANTA：PC／CONSOLE／MOBILE 101×15px）。機種で特典と行き先を替えるか、タブを置かない。
- 英語ページの画像ボタン・スライダーの名前を中国語のまま残す（ANANTA：「查看大图：…」28個）。ニュース一覧に日付が無い（ANANTA）。
