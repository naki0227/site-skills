# アニメ・音楽・映画（作品・アーティストの公式）

## この下位タイプで特に見ること
放送・配信・上映の情報、スタッフとキャスト、試聴、おうちで観る（配信・ディスク）の導線、音の扱い

## 見本の実測

### 映画『Wicked: For Good』公式（https://www.wickedmovie.com/ ・2026-10-27 解剖、米国版 en-US。2025-11-21 公開、配信・ディスク発売後。歩いた5ページ：/・/tour/emerald-city・/tour/glindas-quarters・/videos・/tickets/watch-at-home/、ほかに /synopsis と /ja）
- **枠**：Nuxt（Vue「3.5.18」）＋three.js（「178」）＋GSAP（「3.13.0」）＋Lenis＋Howler。購入の /tickets/ だけ Powster 社の Movie Platform（別の CSS、書体 century-gothic、緑 #137508）。ニュースのページは無い（/news は 404）。
- **最初の画面（top）**：3Dの「WONDERFUL WIZARD'S MAP OF OZ」（題 90px、975px 以下 54px）。入口に ENTER（72×72 の丸、音あり）と ENTER WITHOUT SOUND（192×48）。ロゴの下に「ON SALE NOW. DIGITAL, 4K UHD & BLU-RAY.」12px・字間 .12em（SP 9px）。キービジュアル・トレーラーは最初の画面に無い。
- **音**：BGM `/sounds/music-main.mp3` 8,762KB を、音を選ぶ前（読み込み約3.4秒）に PC・SP とも取る。音なしを選んでも取り消さない。部屋・動画のページも同じ。
- **世界観（部屋）**：地名ごとに URL（`/tour/emerald-city` など5部屋）。気球のローディング（％を円の両側に2つ、弧は conic のマスクを 10s ease）→「WELCOME TO＋地名（透明の webm）」→操作の説明3つ（CLICK & DRAG TO EXPLORE 360°／MOVE AROUND／CLICK ON HOTSPOTS、絵は各 1.1MB の webp）→ LET'S GO。中は撮影セットの 360° 写真（KTX2）。PC は low_ 3.1〜3.4MB を先に出し、続けて本番 41,208〜46,347KB を取る（LET'S GO を押す前に計 72〜74MB）。SP は mobile_ 3.1〜3.3MB だけ（計 24.9MB）。
- **輪（ホットスポット）とカード**：`button` 72×72、名前なし（emerald-city 5個・glinda 3個）。押すと `aspect-ratio:1048/540`（PC 1016×524）のカード：左に写真か動画（`rotate(.5deg)`）、右に紙（#fff→#eddbbc のグラデ＋質感 png）、題は desire-pro 大文字・字間 .1em・#272e16、本文 16px・行間 150%・最大幅 300px。中身はセットの寸法（幅・奥行き・高さ）と撮り方の1文。CLOSE は右上へ −1.25rem はみ出す。
- **人物**：人物のページ・一覧・声の表記は無い。部屋の名前（Glinda's Quarters・Elphaba's Retreat）と、/synopsis の本文のかっこ書き（人物名（俳優名））、JSON-LD の actor 8人で出る。
- **ナビ**：ヘッダーは丸いボタン（高さ 48px、975px 以下 40px・角 30px・jost 14px 500）。左 The Wizard・Watch at Home、中央ロゴ、右 パスポート 60×60・音・OPEN 126×48。OPEN で全画面のメニュー18項目（Explore Oz 8＋Tickets 他10）＋言語28地域＋法務5。項目は大 36px（4段で 18px まで）・字間 .16em、ホバーで .1em に詰める .3s `cubic-bezier(.33,1,.68,1)`。パスポート・音・地図の操作7つ・SP の丸4つに名前が無い。
- **動画（/videos）**：14本を自前の mp4 で横送り（「1 / 14」、PREV・NEXT 96×96）。`preload="metadata"`・poster なしで、1920px のサムネイル16枚（6,485KB）と背景 png 5,637KB を最初に取る。再生のひし形は `div`、押すと音つきで再生。題名は画面に無く、サムネイルの alt も空。YouTube の埋め込みは無い。
- **おうちで観る（/tickets/watch-at-home/）**：左にポスター、右に All・Digital・Disc（64〜84×51、選択はクラスだけ・URL 変わらず・outline:none）。Digital 8店・Disc 4店を白いタイル（約245×120）のロゴで3列、空きは灰色のダミー2つ。タイルは `div`（tabIndex −1）で Tab が届かず、押すと店の作品ページを新しいタブで開く。値段・版（4K UHD／Blu-ray／DVD）の違いは無い。
- **表記**：年齢区分（MPA）は歩いたページに無く、buy のフッターに Filmratings.com・MPA.ORG のリンクだけ。権利は Universal と POWSTER の2つ（buy の権利表記は #ffffff4d で 2.48:1）。hreflang は0件。日本語のブラウザで / を開くと /ja に移って 500 の画面、/ja の販売の文は「３月６日(金)より、全国ロードショー！」のまま。buy の JSON-LD の director が「$DIRECTOR_NAMES」。
- **配色**：暗い緑の4段（#1a1e10・#222815・#2c3417・#323a21）＋地 #0f1311、文字 #eddbbc（27回）、金 #e6b94f、カードの文字 #272e16（紙の上で 10.39:1）。
- **文字**：見出し desire-pro（Adobe Fonts）、本文 Jost 400・500 と斜体 Instrument Serif（自前の woff2）。`text-box-trim:trim-both`。
- **動き**：CSS のイージングは linear 43・`(.33,1,.68,1)` 19・ease-out 11。keyframes は shake（±5deg・1.8s 無限、パスポート）と light。`prefers-reduced-motion` は CSS に1件（ボタンの transition だけ）、JS に0件。
- **重さ**（解析タグ除く）：measure.js（5秒＋スクロール）world PC 34.55／SP 31.42MB、chara 35.90／29.77MB、videos 29.82／29.45MB、buy 3.59／3.06MB。押す前後まで待つと top en-US PC 35.9／SP 25.3MB、world PC 74.4MB、chara PC 72.3／SP 24.9MB。

### TVアニメ『SAKAMOTO DAYS』公式（https://sakamotodays.jp/ ・2026-10-30 解剖、第2期 2027年1月放送の前。歩いた5ページ：/・/character/（と ?chara=taro）・/news/・/onair/・/movie/、比べるために第1期の /1st/onair/season1-part2/）
- **枠**：jQuery 4・GSAP 3（ScrollTrigger）・Swiper 8。書体は Adobe Fonts（urw-din-condensed と source-han-sans-japanese）。大きさは `min(calc(N/1200*100vw), N*1.6px)`、768px 以下は `N/750*100vw`。世界観のページは無く、トップの #introduction。
- **最初の画面（top）**：ロゴ 480×118（80,80）、左にビジュアルのサムネ3つ 48×48（`javascript:` の a・alt なし）、右に縦書きのビジュアル名 134.4px（替わると .45s ease・.15s 遅れ）、Swiper の10秒送り。日付は「2027.01.ON AIR」の画像 1402×273（y=1104 で PC の最初の画面の外）。ローディング（カタカナ7字）は window の load の後 2.2s、終わるのは PC 7.39s・SP 7.96s。
- **章の題**：英字 112px（SP 69.68px）＋和文を1字ずつ赤 #c30a14 の札（24px 700、白で 6.22）。メニューと見出しに PAGE 01〜10。見出しの番号は hgroup の data-title から出すので、CHARACTER 04→05・ON AIR 07→06 にずれていた。
- **人物**：23人を5陣営（黄 #ffd200・赤 #c30a14・白・水色 #0ac2c2・灰 #888）。一覧は黒地 230×192 の6列、名前は英字の縦書き 40.8px を陣営の色、ホバーで陣営の色の面が background-size 0→100% .4s。詳細は1人1URL（`?chara=taro`、題も人名、ページを読み直して 3.0〜3.2s・+2.5〜3.1MB）。番号 200.4px・英字名 134.4px・和名 h2 76.8px・CV・本文 19.2px（黄のマーカー）。差分は VISUAL CHANGE（taro の3枚、先に取るので押しても通信0）。前後のボタンは無く、下に23人の列。
- **予告**：/movie/ は3本、題名は文字、押すまで iframe なし、押すとモーダルで autoplay・音つき。top は読み込み 4.0s（SP 3.8s）で YouTube の iframe_api と埋め込みを取り、MOVIE の区画が見えると無音で流す（controls:0・disablekb:1、PC 4,761KB・SP 5,701KB）。
- **放送・配信（/onair/）**：第2期は「第2期2027年1月放送決定！ 第1期はNetflixほかにて好評配信中！」の1文だけで、配信へのリンク0件。第1期の ON AIR は TV 20局（局ごとに開始日・曜日・時刻）と配信29件（Netflix の1話先行配信を先頭の別の列、残りを五十音順の文字リンク、外へのリンク24）。
- **ニュース**：WordPress の API を ajax で取って組む（HTML に一覧なし）。25件・10件ずつ・`?page=N` の本物のリンク。種類の絞り込みなし。失敗は console だけ。
- **表記**：権利表記はフッターに1つ。言語 JPN／ENG（/en/）、hreflang 0、JSON-LD 0。「LANGAGE」の綴り。
- **ナビ・操作**：メニューボタン 96×96（SP 49.9）に名前・aria-expanded なし、Esc で閉じない。開くと21通りから乱数の人物の絵（1440×900 で項目に重なる）。全体に `*{outline:none}`。PC だけ 100px の追いかける輪（left・top を毎フレーム）。
- **配色**：#000 78回・#fff 68回・赤の変数 23・黄の変数 20。地は黄の質感の画像（jpg 386KB と webp 289KB を両方取る）。
- **文字**：SP の本文 12.48px（24/750×390）、人物の本文も 12.48px、MV の小見出し 6.24px。PC の本文 16px・行間 1.8・字間 .05em。
- **動き**：ease 105・linear 33。背景の英字の帯 29.42s、回る輪 16s。`prefers-reduced-motion` は CSS・JS とも0件（reduce でもビジュアルが送られ、輪が付いてくる）。
- **重さ**（解析タグ除く）：top PC 13.61／SP 13.59MB（youtube.com 4,761KB・use.typekit.net 4,495KB・自前 3,838KB）、character 4.32、news 4.07、onair 3.58、movie 4.11MB。どのページもフォント約 2MB と、開いていないメニューの人物 289KB を取る。

### アニメ『【推しの子】』公式（https://ichigoproduction.com/ ・2026-11-03 解剖、第3期 2026年1月放送の完結後・第4期の告知中。歩いた5ページ：/・/Season3/story/・/Season3/chara/・/Season3/news/・/streaming/、ほかに /Season3/onair/・/Season3/bd/・/talent/・/news/）
- **枠**：CMS「Coreblo」＋jQuery 3.6・Swiper（`swiper@12` を版を固定せず jsdelivr から）・Magnific Popup。期ごとに `/Season1/`〜`/Season4/` の別の木、ポータル（/）は5項目（NEWS・MOVIE・STREAMING・TALENT・BOOKS）。
- **作中の組織のページ**：`/talent/` は作中の芸能事務所の所属タレント6人（顔・キャッチ1行・手書き風の英字名 Hachi Maru Pop 40px を人ごとの色）と「お問い合わせは法人様のみ」。作中のイベント名「苺プロダクション☆ファン感謝祭2026」が Blu-ray の特典（優先販売申込券）とニュースにそのまま出る。英字名の色は白地で Aqua #49c5eb 2.01・Ruby #fb528d 3.14。
- **最初の画面（top）**：左の固定の列（338px、ロゴ 280×68・ナビ Urbanist 900 30px）と、期のビジュアル 546×772 を2枚（768px 未満は1枚 390×551）。Swiper speed 1000・loop、autoplay 4,000 を作ってすぐ stop、矢印・ドットなし。8枚とも `<a><img alt=""></a>` で「Season 3」の文字はリンクの外（リンクの名前が空）。放送日は最初の画面に無い。
- **動画**：top の MOVIE は読み込み時に `iframe_api` → `autoplay:1・controls:0・loop:1` を作り、PC は `setVolume(0)` で流し続ける。上位10のうち YouTube 6件で 4,143KB。押すと Magnific の音つきモーダル（149ms、Esc で閉じる）。各話のページも本文に YouTube の iframe をそのまま置く。
- **世界観**：`/Season3/story/` は INTRO＋第二十五話〜第三十五話を1話1URL（`25.html`〜`35.html`）、メニューの STORY は最新話 `35.html` へ。題 40px・本文 PC 25px／SP 11.7px（html 9px の rem）。
- **人物**：6人を1人1URL（`/Season3/chara/`＝アクア、`ruby.html` ほか）。右に顔 70×70 の列（alt 空・名前なし、前後の矢印なし）。和名 64px（頭の1字だけ #e3007f）・CV 24px・紹介文 15.2px 300（SP 12.825px）。6人ともページの題が同じで、人名は p（h1 は CHARACTER）。切り替えは 2,407〜2,528ms（うち 200ms は全リンクに掛かる幕 `#shutter`）、+100〜296KB。立ち絵 1s `cubic-bezier(.25,1,.5,1)` で滑り込む。SP は名前が y859 で最初の画面の外。
- **ナビ**：期のサイトは右上の丸 72×72（SP 50）`#e2007e`、10項目を2列（Century Gothic 指定・読み込まない）。丸に名前・aria-expanded なし、Esc で閉じない。閉じたメニューは opacity 0 だけで、ロゴ・10項目・共有3つの14か所に Tab が止まる（枠は消していない）。
- **見る（/streaming/）**：3期ぶん 67個の同じピンクのボタン（340×73、文字 20px、別窓のしるし、本物のリンク）。第３期 見放題18・都度課金5、第２期 17・6、第１期 16・5。多くがサービスのトップへ（作品ページは3つだけ）、日付・最速の別なし。一方 `/Season3/onair/` は TV 36局を開始日・曜日・時刻つき、「ABEMA 地上波同時・単独最速 1月14日(水)より毎週水曜 23:00～」を先頭に別扱い、残りを見放題18・都度課金5、注記1行。
- **買う（/Season3/bd/）**：巻ごとに発売日・品番・税込の値段（BD 15,400円・DVD 13,200円）・収録話・初回生産特典・毎回特典を文字で。店へのリンク0件。
- **ニュース**：ポータル /news/（最新 2026.11.02）と /Season3/news/（20件×5ページ、最新 2026/08/07）の2系統。日付の札は白／#ff00a0 で 3.65。種類の絞り込みなし。
- **配色**：白・黒とピンク。ピンクがデザインの CSS に8通り（#e3007f 34・#e2007e 11・#ff008e 5・#ff008f 4・#ff00a0 4・#e1007c 3・#ff0a93 2・#ff008c 2）。
- **動き**：星の地 `bg-anim-02` 10s linear（301px／−305px、全画面 fixed）と `bg-anim-01` 3s（75px、NEWS の面）が無限。reduce は CSS・JS・HTML とも0件。
- **表記**：権利はフッター1行（ポータル 10px）。言語・hreflang・JSON-LD なし。top は h1 なし。スクリプトのエラー2種（`twTimeline is not defined` ほか）。
- **重さ**（解析タグ除く）：top PC 8.24／SP 8.27MB、world 1.76、chara 2.33、news 2.19、buy 3.92MB（PC では隠れた期のビジュアル4枚 2,051KB を取る）。どのページも Google Fonts の CSS 224KB・utility.css 191KB・第3期は背景の写真 406KB。

### 攻殻機動隊グローバルサイト（https://theghostintheshell.jp/ ・2026-11-07 解剖、シリーズ全体のポータル。2026年7月放送の TV アニメの特設は別ドメイン theghostintheshell-anime.jp。歩いた5ページ：/・/introduction・/series/theghostintheshell・/news・/videogram、ほかに /streaming。Web Design Clip 掲載）
- **枠**：Next.js（_next/static・_next/data の JSON）＋Swiper。画像は WordPress の CMS（cms.theghostintheshell.jp）と CloudFront。書体は Adobe Fonts（urw-din・roc-grotesk-wide）と Google Fonts（Inter・Noto Sans JP・Libre Barcode 128）。
- **最初の画面（top）**：士郎正宗の絵を20枚の層（背景・人物・光の点5・煙4・題の文字の PNG 3・「WORLD of SHIROW MASAMUNE」の PNG 3、計 2,618KB）に分けて重ねる。スクロール 400px で背景 160px（0.4倍）・題 50px（0.125倍）、マウスでも動く。放送日・ボタンは無く、h1 は左上のロゴ（89×95、alt「攻殻機動隊 GHOST IN THE SHELL」）。PC も SP も両方の版の層を取る。
- **オープニング**：初回だけ mp4 7.893s（muted、Content-Length 16,229,408B）を全面に流し、2.0〜9.0s は body overflow hidden。Cookie `firstVisit=visited` で2回目は出さない。飛ばすボタンなし、reduce でも流れる。
- **動画**：top の MOVIE GALLERY は左に YouTube 640×362、右に PV 5本（日付・種類・題の文字）。行は `li`（tabIndex −1）で、押すと src を `autoplay=1` に替える。PC は読み込み 2.0s で1本、SP は5本とも iframe にする（YouTube 47件・2,373KB）。
- **人物**：一覧ページは無く、作品のページの「// CHARACTER」に大きな絵（1273×716 を 631px）・名前 32px・紹介文 16px/31px、下にサムネ 121×121 を6列×2段で11人。Swiper（loop・speed 300ms・keyboard／a11y なし）。サムネは `li`（tabIndex −1）で Tab が届かず、選ぶと暗くするだけ。URL は変わらない。声優は STAFF_CAST に役名と2列で。
- **ナビ**：右上の斜線3本（PC 125×86・SP 70×58）が横線3本になり、ヘッダーの下に14項目＋SNS が横一列で下りる（height .6s・遅れ .3s）。開閉は href なしの `a`（名前なし）で Tab が届かず、閉じたメニューの14項目には Tab が止まる。Esc で閉じない。項目のホバーは赤 #f00e0e99・青 #4413e366 の影を .69s で揺らす。
- **見る・買う**：/streaming は10作×4〜5社の文字のリンク47本（Netflix・バンダイチャンネル・Hulu・dアニメストア・Prime Video）、/videogram は Blu-ray 9点で、店のリンクは9本とも文字「SHOP」（品番つき URL・新しいタブ）。値段・発売日は2ページとも0件。2026年7月放送の TV アニメの行が2ページとも無い（ニュースには Blu-ray BOX BCXA-2098 のお知らせ）。
- **ニュース**：Series 8・Categories 9 の17個の radio（label for つきの本物の input）。選ぶと 25→20枚に絞るが URL は変わらない。ページ送りは `/news/page/2` の本物のリンク。カード 270×265 は右下を 45.986px で切った SVG の線3本の枠で、ホバーで stroke-dashoffset 299→0、角の 8×8 の四角が 4.5s（ホバーで .9s）で点滅しながら落ちる。日付 10px #646464（3.19:1）、題 12px/21px、`time` 0件。
- **配色**：地 #111・文字 #fff（68回）、差し色 #32f5c8（7回）は M.M.A. の記事と作品のページの見出しだけ。色は絵に任せる。
- **文字**：章の題は roc-grotesk-wide 32px 400＋「_」（NEWS_）、シリーズ名 62px 900。本文 urw-din→Noto Sans JP 16px/31px・字間 .64px、ニュースの題 12px。inspect：本文 12px・13px 未満 97%。
- **動き**：keyframes 175個（CSS Modules で同じ5つを複製）、linear 22・ease-out 2・cubic-bezier(.165,.84,.44,1) 2。光の点 2.4s（遅れ 0／.7／1／1.8／2s）、煙 5〜6s（不透明度 1→.8）。reduced-motion は CSS 7ファイルに0件、reduce でも animation 33個。
- **表記**：権利表記8行（12px）をフッターに。JP／EN の切り替え（11px、選んでいない方 #595959 で 2.7:1）。帯の画像の alt が「/」。
- **重さ**（measure.js、解析タグ除く）：top PC 58.95／SP 72.89MB（mp4 12,786KB、SP は JS 16.6MB）、world 3.02、chara 16.89、news 27.20（PNG 20,569KB、Lee.png 4,842KB）、buy 7.92MB。CMS の絵を原寸 PNG のまま background-image に（1000×1414 の 2,683KB を 256×144 のカードに）。

### TVアニメ『ダンダダン』公式（https://anime-dandadan.com/ ・2026-11-14 解剖、第1期・第2期の配信中、第3期 2027年放送決定の告知中。歩いた5ページ：/・/story/（第24話）・/character/・/news/・購入はナビの BD&DVD から https://www.aniplex.co.jp/dandadan/2nd.html）
- **枠**：WordPress＋jQuery＋slick（bundle.js 146KB）、style.css 245KB。aniplex は jQuery 3.6・GSAP・pixi.js 605KB。書体は DotGothic16・Dela Gothic One・Inter（Google Fonts）と Bonny・Striper（Fontshare の自前 woff2）の5種。html 62.5%、768px 以下は 428px 基準の vw。
- **最初の画面（top）**：PC は左の列（x40・幅336）にロゴ h1 432×319 → 「第3期 2027年放送決定」の SVG 336×67 → VISUAL CHANGE の button 8つ 166×54（2列、img alt="" で名前なし）→ PV のサムネ 336×194、右に絵 1024×1448。左の列は translateY(10%)→0・.3s・遅れ 1.5s。SP は絵 390×606 が先で、ロゴは絵の中。ローディング（NOW LOADING の1字ずつ Bonny と Striper を 1.4s で入れ替え、ol_001.mp4 3,050KB）が消えるまで PC 9.0s・SP 8.3s。
- **動画**：PV は `data-youtubeid` のサムネで、押すまで YouTube 0件、押すとモーダルに embed（SP +1,024KB）。モーダルは Esc で閉じない。全ページに `ol_002.mp4` 2,914KB を fixed 全面・mix-blend soft-light・contrast(300%)・opacity .2/.75 で重ねる。
- **人物（/character/）**：17人。顔の button（上2人 102×78、15人 64×64 の3列、alt に名前）→ slick の fade 400ms、押して 157ms で current。URL は /character/ のまま。立ち絵の左右に縦書きの名札（Dela 42px、黒／#ceff00 で 17.93:1、top:20%）と CV の札。プロフィール DotGothic16 24px。CAST COMMENT（270×58 の #ceff00）は Q1・Q2 のモーダルで role なし・Esc で閉じない。ボイスなし。
- **各話（/story/）**：1話1URL（/story/24-2/ など24本）。話数の列 24〜01 は Bonny 40px（68×40）、いまの話は #ceff00 で aria-current なし。場面写真 1920×1080 の JPEG（1,143〜1,515KB）を 1030×579 で出す。
- **配信（top の #TopOnair）**：払い方で3段（無料配信4・見放題20・各話購入4＝28本）、DotGothic16 14px（SP 10.02px）の点線の枠 235×43。16本はサービスのトップへ。開始日・最速・TV の局は無く、見出しは「第1期、第2期各配信サイトにて全話配信中」の1文。
- **円盤（aniplex 2nd.html）**：Blu-ray 8,800円・DVD 7,700円（税込）・品番 ANZX-16939〜 を文字で、巻5〜8の発売日（2025年10月8日〜2026年1月7日、水）。期は 1st.html／2nd.html で別 URL、巻のボタンで #package7 へ移り URL に残る。巻ごとの店は「アニプレックス オンライン」1つ、店別の特典10店のリンクは5巻の商品だけ。読み込みに擬似の端末の文「異星人からのアクセスを検知…」。
- **ニュース**：12件・3列のカード 279×407、頭に日付の帯（DotGothic16 15px #ceff00／#0d0d0f 16.58:1）。ページ送り 1・2・3（WordPress、aria-current なし）。絞り込みなし。最新 2026.08.19 で約3か月止まる。
- **ナビ**：PC は fixed の帯に13項目（Inter 15px 900）、いまのページは #ceff00 の文字だけ。SP は右下 64×64 の三本線。a は outline:none、SP は閉じたメニューに Tab が届く。
- **表記**：フッターに「©龍幸伸／集英社・ダンダダン製作委員会」。JSON-LD 0件、hreflang 0件（/en/ はある）。
- **配色**：#ceff00（56回）・#fff（26）・#000（24）・#0d0d0f（14）・#730000（13）・#767681（8、4.33:1）・#e60013（7）・#0ff（7）。
- **動き**：cubic-bezier(.455,.03,.515,.955) 38回、.3s 41回・.2s 29回。ホバーの shake（±2deg・.1s）。reduce は0件。
- **重さ**（measure.js）：top PC 14.95／SP 13.98MB、STORY 13.80／14.06MB、CHARACTER 7.47／7.93MB、NEWS 9.48／9.74MB、aniplex 22.02／21.97MB（JPEG 20,143KB）。inspect.js（top）FAIL 3 / WARN 13。

### TVアニメ「チ。 ―地球の運動について―」公式（https://anime-chi.jp/ ・2026-11-19 解剖、全25話の放送・Blu-ray BOX 発売後。歩いた5ページ：/・/story/・/story/detail.php?id=1・/news/・/bd/。人物のページは無く、top の #character のモーダル）
- **枠**：自前の webpack（ページ名で `./top/main.js` など8つの chunk を読み分け）＋jQuery・GSAP（ScrollTrigger・ScrollTo）・Lenis・lottie。vendors.js 1,227KB、style.css 337KB。書体は Google Fonts の Shippori Mincho（描いた字の72%）と EB Garamond（28%）。媒体の切り替えは 820px の1か所、SP の字は 3.2vw 系。
- **形をそろえる**：「軌道の点が付いた円」を Menu（button 130×130・SP 62×62、外の円と点）、章題の右肩の番号の弧、トレーラーの円窓、CV の青い弧、BD の発売日の丸い札、Page Top に使い回す。ヘッダーの帯は無く、ナビは右上の丸だけ（全面のメニュー、EB Garamond 32px・番号つき2列・11項目）。
- **最初の画面（top）**：初回は白地にロゴの線を描く mp4（1920×1080・5.0s・530KB）→ 星の軌跡の絵 kv_layer1（621KB）が blur(100px)・scale 1.4 から 2s、縦書き5行の惹句（画像・alt あり）。PC はそのあとロゴ h1 の位置（y 823）まで scrollTo 1.4s。放送日・配信は最初の画面に無い。2回目（sessionStorage）とハッシュ付きの URL はオープニングを飛ばす。
- **オープニングの競争**：読み込みの部品は img 101枚がそろう（1枚2秒で打ち切り）のを待って**から** `#op` に ended の聞き手を付ける。測った回は ended 7.8s・そろうのは 8.3〜8.8s で、PC・SP とも 45秒以上白いまま、wheel・touchmove も preventDefault のまま（inspect.js も明るさ 255・何も無い面 100% を測った）。
- **動画**：01 Movie は目盛りの輪の中の円窓（747×747 に `clip-path:circle(30.5%)`）で YouTube を `mute=1&autoplay=1&loop=1&controls=0` で読み込み時から流す（押す前 4,662KB）。play の button 183×183 で 996px のモーダルにもう1つ埋め込む（+1,254KB）。章題「M o v i e」は1字ずつの画像を軌道の上に。OTHERS 3本は題名つき。
- **人物**：8人を3つの時代の帯（3・3・2人、紺の帯は立ち絵の腰から下）に。名前は縦書き Shippori Mincho 600・70px（SP 24.44px）。一覧は div 338×565 で Tab が届かない。押すと全面のモーダル：左半分は白（name・名前 42px・場面写真・CV #2471c0 20px）、右半分は紺の星空（立ち絵・About 16px）、下に丸い顔8つと Prev／Next。URL は変わらず、Esc で閉じない。ボイスなし。
- **各話**：1話1URL（`/story/detail.php?id=1〜25`）、第◯話の札・題 h2・場面写真・あらすじ、Back to list と Prev／Next（端は片方）。title は5ページ同じ。第1話は同じ場面写真を `?ver=1.1025` と `?ver=1.0` で2回取る。
- **配信（top の 06 On air）**：「01 見放題」15件・「02 都度課金」6件（段の見出し 21px 700 #2471c0・丸い番号）。21件のうち作品のページは7件、短縮 URL 1、トップなど13。開始日・最速の別なし。放送は画像1枚（alt に局・曜日・時刻・初回の日付を全部）。
- **円盤（/bd/）**：Blu-ray BOX 1点。発売日の丸い札 30px、品番 ZMAZ-18481・価格（税込）￥38,500・収録を黒い札のラベル＋文字。店別特典の3店のボタンは3つとも「予約／購入はこちら」。タブ2つは同じページ内（`?id=` でも同じ HTML）。top の 09 Blu-ray のサムネは発売14か月後も「Now Printing」、OP・ED の CD も「Coming Soon」の灰色。
- **ニュース**：1ページ9件・10ページ、日付の札（EB Garamond 16px 700）＋題（18px・行間 2・4行で切る、SP 10.92px）。最新 2025.08.22。絞り込みなし。
- **表記**：権利表記はフッター1行。JSON-LD 0、hreflang 0、年齢区分なし（TV アニメ）。
- **配色**：#000（142）・#fff（125）・#ad9d9d 系（21、線だけ・2.6:1）・#2471c0（8、5.0:1）・#67717e（5、4.95:1）。紺の帯・メニュー・フッターは webp。
- **動き**：transition は background-color .3s ease（84）・transform .3s ease-out（63）・opacity .6s easeInOutQuart＋filter（18）。keyframes 82。視差5枚（y −30〜−200・scrub 3）、本文は1行ずつ span（PC と SP で改行を別に組む）。reduce 0件、reduce で開いても getAnimations 77。
- **重さ**（measure.js）：top PC 16.87／SP 16.79MB、/story/ 7.80、第1話 7.39、/news/ 6.84、/bd/ 7.40MB。フッターの飾りの字が動く WebP（640×300・150コマ×67ms・4,169KB）を親 opacity .15 で全ページに（下層の 53〜61%）。GTM 533KB も全ページ。inspect.js（top）PC FAIL 0 / WARN 4、SP FAIL 2（本文 11px）/ WARN 4。

### 「ぼっち・ざ・ろっく！」公式（https://bocchi.rocks/ ・2026-11-23 解剖。トップは2027年公開の映画「星のあしあと」の告知、同じドメインに TV（/tv/）・劇場総集編（/omnibus/）・作中のバンド「結束バンド」（/kessokuband/）。歩いた5ページ：/・/tv/introduction/・/tv/character/・/tv/news/・/kessokuband/discography/ と ?article_id=kessoku）
- **枠**：自前の webpack のビルド（GSAP・ScrollTrigger・SplitText、Swiper）。小さなサイトごとに CSS・JS・色・書体を総入れ替え：映画は紺 #090836・水色 #6898ff・黄、Outfit＋Noto Serif JP、TV は黒・白・黄 #fff000、Barlow Condensed、結束バンドは白地・黒、futura-pt（Adobe Fonts）・中央 500px の列。和文は3つとも Noto Sans JP＋YakuHanJP。行き来はフッターのバナー3つ。
- **最初の画面（top）**：PC は左に場面の絵（819px）、右 621px の列にロゴ（h1、601×259）・「2027年映画化決定」の SVG・News 3件、右下に sticky の丸「ムビチケ情報」168×168（SP 119）。SP は絵の下にロゴ。音は鳴らない。
- **ロゴを手で書く**：ロゴの webp に、筆の線21本（stroke 44・viewBox 2048×890）を SVG の mask として重ね、stroke-dashoffset で筆順どおりに出す（1画目 .4s sine.in、全体 2.5倍速）。区画の題も4〜14画を3倍速、書き始めに流れ星。初回は演出の間 body の overflow hidden で、止めが解けるのは PC 6,149ms・SP 8,341ms（DOMContentLoaded から）。sessionStorage `hoshinoashiato:intro-played` で2回目は止めない。reduce でも同じ。
- **予告**：背景に YouTube（mute・controls=0、tabindex −1）を HTML に置き、読み込み時に PC 24件・1,373KB を取る。再生のボタン 1440×307（名前なし）を押すと `<dialog>` の showModal で youtube-nocookie の autoplay を開き、フォーカスは閉じるへ、Esc で閉じて src を外し再生のボタンへ戻る。重ねている間とタブを隠した間は背景を pauseVideo。
- **ムビチケ**：Movie Ticket / 01 の dl に「発売開始 11月6日(金)～／価格 各1,600円(税込)／特典 イラストステッカー（2種）／販売場所 映画館／オンライン」を文字で、店はメイジャー・ムービーウォーカーの名前つきボタン（269×67、白 on #6898ff で 2.79:1）。#ticket が画面に入ると右下の丸を隠す。
- **世界観**：TV の /tv/introduction/ は引用符の中の4段落（強調は黄）だけ。映画のトップの INTRODUCTION は本文 18px 500 #6898ff（6.84:1）を SplitText で1字ずつ opacity .4s・stagger .6 from random。区画で body の data-background を top→introduction→light と替え、夜空から明けていく。
- **人物（TV）**：4人を1人1URL（hitori.html・nijika.html・ryo.html・ikuyo.html）、タブは本物のリンク。人の色の帯（#ff2291・#ffb400・#02d1e0・#ff4637）の左右に前後、端で一周。帯の名前は黒で 5.89〜11.78:1。前後の矢印は img alt="" で名前が空、題は4人とも同じ、名前は profile.svg の alt だけ。読み直しで 2,636ms。
- **ニュース（TV）**：303件（2021.12.18〜2026.11.16）の題と本文を `window.btrNews` の JSON 1,259,186B で HTML に入れ（HTML 1,444KB）、href の無い a 303個を押して右の枠を入れ替える。URL は変わらないが ?id= で開くとその記事。ALL・INFORMATION・GOODS は本物のリンク（GOODS 1件）、記事の categories は全部空。SP は 31,569px の1列。映画・結束バンドのニュースは1件1URL のリンク。
- **結束バンドの DISCOGRAPHY**：24作を ALBUM 4・SINGLE 10・LIVE 2・Blu-ray&DVD 2・OST/LP/etc. 6。絞り6つは本物のリンク（./?category=OPENING で4件）。1作1URL で版ごとに 品番・発売日・「4,070円（税抜価格3,700円）」・仕様・収録曲、店舗共通特典（15店の名前）と店舗別特典（店名のリンク＋特典の写真）。動画 ID の無い YouTube の埋め込みを読み込み時に作り、JS 3,391KB。
- **表記**：権利はフッター1行（10〜11px）。言語・hreflang・JSON-LD 0。TV の h1 は alt 空の img。TV の共有の文が全ページ劇場総集編のまま。
- **安全**：3サイトとも初期化の CSS に `a{outline:none} a:focus{outline:none} button{outline:none}`。reduce は取った CSS 8・JS 9ファイルで0件。コメントの重ね6つは div（Esc 不可・フォーカスは body）。CSS・JS の URL に開いた時刻（`?20261123081423`）を付け、画像は no-cache、webp を application/octet-stream で返す。
- **重さ**（measure.js）：top PC 14.35／SP 14.80MB（bg_stars.png 2,790KB・YouTube・Google Fonts の CSS 562＋460KB）、world 2.81／2.62、chara 2.83／2.70、news 4.69／4.55、buy 7.88／7.87MB。

### 劇場版新作「ガールズバンドクライ The Movie」公式（https://girls-band-cry.com/ ・2026-11-27 解剖。東映アニメーション。2027年5月21日公開の告知中、ムビチケ第1弾の再販受付中。同じドメインに総集編（/cinema/2025/）・TV（/tv/）。歩いた5ページ：/・/cinema/story/・/cinema/character/（と /cinema/character/nina/）・/news/・/cinema/ticket/）
- **枠**：WordPress（テーマ gbc_v2）を静的に書き出して S3＋CloudFront。jQuery 系の lib.js 151KB・Swiper。色は #000（CSS で123回）・#fff（71）・#f40000（62）の3つだけ、書体は Google Fonts の Barlow 500/700/900 と Noto Sans JP 500/700/900。英字の章題・ロゴ・手書きのコピー・「Check now!」は画像。大きさは全部 vw で 1920px 基準（1.25vw＝1440 で 18px）。
- **作品の切り替え**：全ページの最上段に黒い帯（PC 39px・札 120／117／105px、SP 46px の3等分）で「劇場版 新作・総集編映画・TVアニメ」。いまの作品は赤 #f40000 の地＋下向きの三角。フッターにも同じ3つ。札は a で Tab が止まるが aria-current は無い。
- **右の固定の列**：PC は 240px（16.67vw）・左の縁 9px（.625vw）の白い列に MENU の縦の字・ナビ10（Barlow 900 18px・間 15px）・SNS5、下半分に縦の英字の白抜きの飾り。本文は残りの 1200px。SP は 61×61 の開閉（`a href="javascript:void(0)"`・名前・aria-expanded なし・Esc 不可、閉じたナビ10項目が x=446 で Tab に入る）、開くと後ろに rgba(0,0,0,.5)＋backdrop-filter blur(15px)。
- **最初の画面（top）**：帯・ロゴ・KV。KV は1枚の絵（PC webp 845KB・1200×1892、alt=""）で、ひび割れのガラス・手書きのコピー2行・5人・最下部の公開日「2027年5月21日(金)公開!」まで全部が絵の中。公開日は画面の文字で0か所（meta description・og:description だけ）、PC では3画面目。h1 0。
- **予告**：top の MOVIE（y=1,864・1200×675）に YouTube の API で `autoplay=1・controls=0・loop=1` の iframe を読み込み時に作り無音で流す。押す前に PC 21件・5,175KB（転送 1,254KB）、reduce でも 7,699KB。菱形を押すと div の全画面の重ね（role なし・Esc で閉じない・閉じるは名前なしの div 70×70 で Tab 不可）に `embed/…?rel=0&autoplay=1`、閉じると iframe を外す（フォーカスは body）。
- **章の題と枠**：Barlow 900 の英字の SVG（PC 高さ 90.75px）を 9px の黒い枠の上の辺にかぶせ、右肩に赤い筆記体「Check now!」の PNG。STORY・CHARACTER・NEWS・TICKET で同じ。
- **人物**：2バンド9人。集合の絵1枚（PC webp 580KB・552KB＋地の PNG 844KB・728KB）に名前の札を absolute の grid で重ねる（PC 5列・幅 930px、SP は nth-of-type で 2-2-1、Vo. を3段目の中央）。札は黒 75px・下の線 1px #f40000・名前 18px 900・英字 9px #6b6b6b（3.94:1）、楽器の略号（Ba.・Dr.・Vo.・Gt.・Key.）は赤い筆記体の PNG を札の左上にはみ出させる。なぞると `::before` の赤が width 0→100%（right:0→left:0）.5s cubic-bezier(.19,1,.22,1)、略号は brightness(0)、英字は rgba(255,255,255,.8)。バンドのロゴは alt=""。
- **人物の詳細**：1人1URL（/cinema/character/nina/）、題は「井芹 仁菜 | CHARACTER | …」、h1 は手書きの名前の画像（alt に人名）。ライブの通行証の体裁で、ARTIST（略号＋手書きの名前）・声優の写真・CV・SNS・FROM（所属バンド）・PROFILE／FAVORITE FOOD／HOBBY の白い小札・紹介文・「BACK STAGE PASS／ACCESS ALL AREA」の札。立ち絵の左右に前後の矢印 17×23（名前なし、nina の前 tomo・次 subaru）、下に同じバンドの顔 171×171（alt 人名、いまの人は赤い重ね）と BACK TO LIST。
- **ニュース**：3作品・舞台・ゲーム・グッズを1列に 4列×3段の12件、番号送り（1〜5・10・20・30）は /news/page/2/ の本物のリンク、全42ページ・約500件。作品・種類の絞り込み0、種類はサムネに焼いた色の札（グッズ情報 緑・イベント情報 水色・キャンペーン情報 黄）だけ、サムネ alt=""。日付 Barlow 700 15px #f40000（`<time>` に datetime なし）、題 12px 700 #1e1210。サムネに 1,520KB・1,307KB の JPEG を約209×118 で。
- **前売券**：版ごとに h2（「…第1弾 (再販受注販売)」「…第1弾 ※販売終了」）、売り切れの版も残す。表に受注期間（11月26日（木）10:00〜12月3日（木）23:59）・1,900円(税込)・売り場3つ（MOVIE WALKER STORE・アニメイト通販・メイジャー通販サイト）、特典の絵 1240×1240。表は WordPress の <table style="height:29px"> と <pre> で、売り場と値段が monospace 10.5px。新しいタブの表示なし。年齢区分・上映時間0か所。
- **動き**：width .5s cubic-bezier(.19,1,.22,1) が46か所（ナビの下線 4.5px・札の赤・フッター）、right 同じ曲線が14か所（SP のパネル）、.2s が78か所。fadeInUp は上から 20px（translate3d(0,-20px,0)）。scroll の検知は addEventListener 2か所、IntersectionObserver 0。reduce 0件（CSS 6・JS 4ファイル）。
- **表記・安全**：© 9px #4b4b4b on #000（2.41:1）。JSON-LD 0。Tab の枠は消していない（ブラウザの既定、outline:0 はバナー1か所）。noscript の GTM の iframe が `src=""https://…""` で壊れている。自前の JS・CSS の `?ver=` がページごとに違う数（3745677・6636356・1251935・2786943・9142355）で、移るたびに lib.js などを取り直す（1ページ 62〜115KB 転送、控え0件）。
- **重さ**（measure.js）：top PC 8.40／SP 9.25MB（YouTube 約3.6MB・GTM 674KB）、world 2.22／2.18、chara 4.39／3.38、news 4.97／4.93、buy 3.32／3.28MB。GTM 674KB を全ページで取る。

### TVアニメ「ダンジョン飯」公式（https://delicious-in-dungeon.com/ ・2026-12-01 解剖。TRIGGER 制作・KADOKAWA。第1期 2024年1月〜、第2期 2027年10月放送を告知中。歩いた5ページ：/・/monster.html・/recipe.html・/news.html・/bddvd.html。人物と物語はトップの区画だけ）
- **枠**：静的 HTML＋jQuery 1.12.4・Bootstrap・slick・modaal・colorbox・jquery.inview・lazyestload・js-cookie。書体は Google Fonts の Noto Serif JP 400/600（本文）・Noto Sans JP 400/700/900・Cinzel 500（英字）、約物は YakuHanJP/MP。色は #fff（CSS で72回）・#5f2e16（51）・#9e2826（50）・#000（20）。
- **全ページの部品**：上に 72px の灰の帯と中央の `{ ≡ }`、その下を四隅に渦の飾りのある赤 #9e2826 の額縁が包み、中は生成り #faf2ee。章題は二重線の枠＋上下の渦の画像（「ニュース」「キャスト」…）。下層は右端にロゴを縦に置く。
- **最初の画面**：額縁の中に KV（PC 1,368×1,863px）、ロゴと「2027.10 ON AIR」は絵の中だけ。KV の下に切り替え6つ（a に img だけで名前なし）。初回だけ黒地に丸い灯りの輪で KV の一部を照らし、s0〜s8 を 1秒ごと（7秒目に KV）。cookie `visitorCookie` で2回目は `vst s7`。reduce の分岐なし。
- **物語**：第1期／第2期の札（角を切った金の縁）→ 01〜24 を「／」区切りで1行12話 → 題・場面の送り（slick fade・点8）・あらすじ。右の列に「Recipe」（その話の料理の写真）と「Monster」（魔物名）のリンク、左に WEB予告。`chgStory(n)` で URL は変わらない。24話の場面の絵 17,204KB をトップで全部取る。
- **魔物図鑑⇔レシピ**：図鑑44件を楕円の肖像の6列、押すと modaal の重ね（106ms・0KB）に説明・英名（Cinzel）・「この魔物を使ったレシピ」。レシピ43件の重ねに材料と「この料理に使った魔物」。図鑑からのリンク先35種。`monster.html#Ms14` で開く（500ms 後）が、押しても hash を書かない。Esc で閉じる。名前は p で見出し0、画像157のうち alt なし154。
- **人物**：21人。顔の格子を組ごとに行を分け、主役5人 `calc(345/3000*100vw*.8)`＝9.2vw（1440px で 118px）、ほか ×.6＝6.9vw（92px）、空き ×.3。顔の札は角を段に欠いた形、いまの人は黄。押すと下の立ち絵・CV・紹介が替わる（92ms・0KB、21人の立ち絵 14,441KB を最初に全部）。URL は変わらない。
- **オンエア**：この区画だけ黒地に城壁の縁と闇の赤い目。期の札、「全国28局にて連続2クール放送」（年月日の数字だけ赤）、局名＋曜日・時刻の札を6列、配信は赤い帯で見放題17・都度課金6。リンクはどれもサービスのトップ。
- **Blu-ray**：8つのタブ（BOX1 限定版〜キャンペーン2）。値段は文字で「42,900円（税抜：39,000円）」「19,800円（税抜：18,000円）」、品番・発売日・特典も文字。店は7社（ゲーマーズ・アニメイト・Amazon・ソフマップ 各2 など）。`#BD1EX`〜`#CP2` で開けるが押しても書かない。
- **ニュース**：203件（2024年 149件）を1ページで開閉（checkbox 129）、`news.html#news-250403-1` で開いた状態に。絞り込みなし。トップの5件は news.html（395KB）を AJAX で丸ごと取って抜く。閉じた記事の YouTube を読み込み時に取る（JS 3,431KB）。
- **ナビ・安全**：メニューは額縁の中に16項目（Cinzel 28.8px＋ふりがな）、JP/EN。開閉は `javascript:` で aria-expanded なし、Esc 不可。outline:none 4か所、reduce 0件、h1 0。body は 1vw（PC 14.4px・SP 13px）。style.css を ?v=260703（トップ）と ?v=0207（下層）で2回取る。
- **重さ**（measure.js）：top PC 55.41／SP 55.42MB（566件、PNG 27,622KB・WebP 25,343KB）、world 12.21、recipe 12.92、news 26.61、buy 4.97MB。キャストの写真は PNG 616〜748KB。

### 映画『アバター』シリーズ公式 avatar.com（https://www.avatar.com/ ・2026-12-04 解剖、米国版 en。20th Century Studios、Disney の CMS「Matterhorn」。第3作『Fire and Ash』は Disney+ で配信中・デジタルと Blu-ray を販売中。歩いた5ページ：/・/pandorapedia・/pandorapedia/jake-sully・/news/avatar-fire-and-ash-earns-two-academy-award-nominations・/movies/avatar-fire-and-ash。ニュースの一覧は無い：/news は 404）
- **世界観＝図鑑（Pandorapedia）**：sitemap に `/pandorapedia/` 265件。5分類（Na'vi・RDA・Environments・Flora・Fauna）に色を1つずつ（#e4ffb2・#9c6a9d・#d0b1ff・#93f3e7・#66e5ff）。項目のカード 297×240 の上に `border-top:solid 4px <色>` を要素の style で、入口のカード 234×311 の右下の縁、なぞったときの名前の色（CSS 変数 `--classic-entry-icon-highlight`）も同じ色。world のカードの帯は Na'vi 61・Fauna 41・RDA 10・Flora 5・Environments 2。RDA の名前は紺 #243b53 の上で 2.72:1。
- **入口→分類→項目の3段**：入口に注目2枚・分類5枚・LATEST ENTRIES 40件・分類ごとの横送り。分類ページ `/pandorapedia/category/na-vi` は黒の帯の「SELECT A CATEGORY」（5件、Esc で閉じる）と 6列の格子、SHOW MORE で +10件（47→57、+1,328KB、URL は変わらない）。
- **人物＝図鑑の項目**：人物も動植物も乗り物も同じ型で1件1URL。左に絵 483×272、右に分類 15px 800・字間 2.85px → 名前 Toruk 30px → 一文 14px（中の語もリンク）。下に事実の欄9つ（APPEARANCES・AFFILIATIONS・ENVIRONMENTS・GENDER・FLORA・FAUNA・VEHICLES・TOOL・TOKEN、題 18px 900）で、名前は他の項目へのリンク #327f8b 14px 700（#f8f9fa の上で 4.38:1、SP 12px）。Jake Sully の欄から 38本、項目の無い名前（Hell's Gate など）は文字のまま。BACKGROUND 8段落、RELATED 21件。声・声優の表記は無い。
- **最初の画面**：top と作品ページで同じ部品。絵 1440×617 の下を #02090f に溶かし、ロゴの画像 280×115・2行「NOW STREAMING ON DISNEY+. / BUY IT NOW ON DIGITAL AND BLU-RAY™.」・ボタン2つ 240×48（SP 縦に 240×42）#960000・角 `20px 0`。動画・音なし。日付・年齢区分は無い。
- **動画**：YouTube だけ、押すまで iframe 0。buy の VIDEOS 31本はひし形の再生のカード、押すと覆いに `embed/…?autoplay=1` 1100×635（+1,950KB）、Esc で閉じるがフォーカスはカードへ戻らない。
- **買う**：「BUY IT NOW」は href の無い a（role=button・tabindex=0）。後ろの `retailers_group` に9店（amazon・amazon_prime_video・apple_tv・Fandango at Home・movies_anywhere・target・walmart・xfinity・youtube）、値段0件、デジタルとディスクを1列に混ぜる。配信は Disney+ のボタン1つ。区分は作品ページの題の横に PG-13 の札 76×32＋「Rating: PG-13」＋MPA・Filmratings のリンク。
- **ニュース**：一覧のページなし。トップの LATEST NEWS 51件の横送りのカードは種類（NEWS・QUIZ・PUBLISHING）と題と説明だけで日付なし。最新の記事は 2026-08-14。記事は日付・著者・共有4つ・JSON-LD NewsArticle。
- **ナビ**：PC 76px、送ると JS で fixed（CMS `fixed_desktop_only`）、SP 80px は固定しない。8項目、下位は role=menuitem・aria-haspopup・aria-expanded。いまのページは aria-current="page"・太さ 800・手描きの下線。SP の More の一覧は Esc で閉じない。Skip Navigation あり。英語だけ・hreflang 0。
- **配色・文字**：地 #f8f9fa・#f5f7fa、章題と面 #243b53、リンク #015ca1、矢印の線 #38e1f4。題は自前の Toruk（作品ロゴに合わせた書体、TorukSC も）、本文は Proxima Nova、どちらも woff（トップで4本 526KB）。章題 Toruk 28px（SP 24px）・−.28px・大文字の下に header-underline の画像 3px。
- **動き**：分類のカード scale(1.1) .2s、項目の絵 scale(1.1) .5s ease-in-out、矢印 opacity .333s、ボタン all .3s。reduce は外部 CSS に4件で、図鑑の動きは止めない。
- **重さ**（measure.js）：top PC 19.76／SP 19.76MB、world 40.04／39.38MB（JPEG 21,681KB：297 幅のカードに 1920×1080 の JPEG。画像の配信は `&width=640` で 795,087→109,355B、−86%）、chara 20.64／19.63、news 23.04／25.04、buy 26.86／26.77MB。world の HTML 2,832KB のうち状態の JSON 2,615KB。CSS 3,276KB は Disney 共通（theme-starwars 2,869回・theme-incredibles 2,742回・theme-avatar 2,103回）。recaptcha__ja.js 846KB と login.disney.com の l10n.js 511KB をどのページも2回。lazy 0。

### 劇場版『チェンソーマン レゼ篇』公式（https://chainsawman.dog/movie_reze/ ・2026-12-09 解剖。MAPPA。2025年9月公開、上映後で Prime Video の見放題独占配信中。同じドメインに TV（/tvseries/）・刺客篇（/assassin/）・ポータル（/）・作品をまたぐニュース（/news/、WordPress）。歩いた5ページ：/movie_reze/・/movie_reze/story/・/movie_reze/character/・/news/・/movie_reze/streaming/、ほかに /movie_reze/ticket/ とポータル）
- 重さ：top PC 4.29／SP 4.22MB、story 0.20、character 3.15／3.16、news 4.20／4.14、streaming 0.20／0.21MB、ticket 1.74MB、ポータル 3.41MB（うち読み込み時の YouTube 1,219KB）。動画を置かず、解剖した映画の特設で一番軽い。story と streaming は本体 119〜125KB より Google タグマネージャー 175KB が重い。
- 最初の画面：PC は 1440×2036 の縦長の KV（2048px の WebP、Swiper 8 の fade・3枚・autoplay 9000ms）。初回だけ（sessionStorage の visited なし）ページを KV の下端 1,271px へ飛ばし、2.4s 後に 900ms easeInOutExpo で 150px、さらに 1,000ms で 305px（KV の 15%）に止める。2回目と `#skip` はすぐ 305px。左上 30,165 に KV のサムネ 90×126 を3つ：灰＋ノイズの画像を mix-blend-mode:exclusion、なぞる・選ぶと色と 1px の赤 #f1140c の枠（all .4s ease）。ただしサムネは 2048px の JPEG（3枚 1,131KB）。縦書きのコピーと「Prime Videoにて見放題独占配信中」は絵の中の字。SP は KV 390×551、サムネ 60×85 は下、演出なし。
- 予告：YouTube のサムネ（maxresdefault）を背景にした札と PLAY。押すと幕を fadeIn 500ms、100ms 後に iframe の src（?autoplay=1&rel=0）、2.5s で +4,321KB。閉じると 500ms 後に src を空に。Esc では閉じない。
- 世界観：STORY はあらすじ6行だけ。20px・行間 3・字間 0.1em・`transform:scaleY(1.2)` で縦に伸ばし、人名など4か所だけ #f21b0e（地 #10021c に 4.73:1）。後ろに白抜きの「STORY」、ヘッダーにページ名の白い箱 200×50。題の帯は #6f0000（STORY・CAST・CHARACTER）と #395900（INTRODUCTION・STAFF）。SP は 12px。
- 人物：16人を1ページの Swiper 7 の横の帯（題名の人レゼは最後）。白抜きの縦の英字の名前（SVG）・立ち絵 PNG・縦の日本語の名前 22px と CV. 18px。帯をなぞると全員 grayscale(1)、なぞった1人だけ色（filter .5s cubic-bezier(0.18,0.63,0.19,0.98)）。押すと幅を width .5s ease で広げ、500ms 後に札 480px（16px・行間 2.5）。URL は変わらず、Esc・閉じるボタン・ボイスなし。← → は帯を送るだけ。SP は札の文の左端が画面の外に切れる。立ち絵 16枚 2,801KB を全部取る。
- ナビ：fixed 135px、17項目を3段。字は SVG の mask（nav_news.svg 40×16）、li の ::before の白い帯 16px が translateX(-110%)→0 を .3s ease、字の地が白→黒。いまのページも同じ反転とページ名の箱。ヘッダーとフッターは include/header.html を $.ajax で差し込み、HTML にナビ0。`*:focus{outline:none}`。
- ニュース：作品をまたぐ198件（2022.08.05〜2026.12.04）を HTML 165KB に全部入れ、10件ずつ More。PC は1件目と10件ごとに grid-row span 2 の大きな札。絞り込みなし、More は URL に残らない。日付は Oswald 14px（SP 10px）。
- 買う・見る：TICKET は前売券7種を左の白い札（↘）から #sec1〜#sec7 へ、どれも発売日・販売価格・販売場所・注意の同じ表で、値段は文字（1,500円(税込)・11,200円・4,910円 など）。上映後もナビの2番目で、日付に年なし・終了の印なし。STREAMING は「Prime Videoにて見放題独占配信中」20px と白いボタン 398×70 だけ。
- 表記：PG12 100×63 と HELLO! MOVIE（音声ガイド・日本語字幕）174×70 の画像を top の KV の下に並べる（y=2216）。© はフッター 10px（SP 9.36px）。日本語だけ。
- 配色・文字・動き：CSS は #fff 37・#000 26 回、地は 10×10px の点の JPEG（rgb(16,2,28) 前後）。Noto Sans JP と Oswald 500（Google Fonts）、英字の題とナビは全部 SVG。PC 本文 16px、SP は body 12px で注意 9.36px（#666 で 3.51:1）。曲線は cubic-bezier(0.18,0.63,0.19,0.98) 85回、ani-fadein（translateY 60px・0.8s・0.05s ずつ）。reduce 0件。jQuery と easing を CDN とローカルで2回読む。

### アニメ「鬼滅の刃」公式ポータルサイト（https://kimetsu.com/anime/ ・2026-12-13 解剖。アニプレックス・ufotable。2019年の立志編から劇場版「無限城編 第一章」の Blu-ray&DVD（2026.7.29 発売）までを束ねるシリーズのポータル。歩いた5ページ：/anime/・/anime/story/（と /story/detail/?ep=ep01&series=hashira）・/anime/character/risshihen/・/anime/news/・/anime/mugenjyohen_movie/bddvd/。買うページはポータルに無く劇場版の特設）
- 重さ：top PC 40.04／SP 39.84MB（250件。KV 8枚の JPEG 1〜3.9MB を最初に全部、上位6枚で 16,441KB）、story 4.04／3.88、character 8.74／6.42、news 3.71／3.44、映像商品 48.04／43.58MB（YouTube の iframe 3本で www.youtube.com 13.79MB、bundle_ufotable3_image.jpg 5,021KB）。全ページ共通の地 bg.png 942KB。
- 最初の画面：Cookie `kimetsu_portal` が無いときだけ開幕（`Cookies.set(…,{expires:7})`）。27枚の絵（2.56MB）を約 0.44s おきに scale(1.4)→1・回転 −14°〜+12° で重ね（opacity .8s cubic-bezier(0.11,0,0.5,0)・transform 1.4s cubic-bezier(0.33,1,0.68,1)）、12.1s から blur(10px)、13.2s で筆の形の mask を steps(11)・.44s で送って消す。SKIP は PC 140×30 の右下 20px（白地・内側 2px に黒の 1px の枠）、SP 幅 30vw の下中央。2回目は .8s の fade。PC は左に KV 740×1047（Swiper loop・speed 800・autoplay 3000・8枚）、右に縦書きの「最新映像」「最新情報」22px・字間 .18em。
- 地の色：5つの編の色（立志編 #090f22・無限列車編 #220909・遊郭編 #6b6449・刀鍛冶の里編 #667b85・柱稽古編 #0d0d0d）からランダムに1つで始め、setInterval 10000 で巡回、transition background .6s ease-in-out。白い字は刀鍛冶の里編で 4.43:1、金 #d3bf8a は 2.45:1。止めるボタンなし。
- 予告：top は `data-modal="youtube:…"` のサムネで、押すまで YouTube 0件。押すと 3s で +4,538KB・26件、Esc で閉じる。映像商品は iframe 3本を読み込み時に作る（タブを押してから URL が替わるまで 8.1s）。
- 人物：編ごとに URL（/character/risshihen/ など5つ）。ページの中は顔の3段（17・41・17人：鬼殺隊など／周りの人／鬼）、顔 125×149（SP 86×103）、押すと Swiper fade 800ms と `history.pushState` で `?chara=17`。`?chara=5` で直接その人から開く。押したときの通信は 201KB（lazy）。名前 49px・CV 20px の縦書き、右に場面の絵（立ち絵でない）、説明 15px・行間 1.7。声の試聴なし。
- 世界観・各話：/anime/story/ に63話のボタン（114×40・白地に黒 14px）。1話1URL（/story/detail/?ep=ep01&series=hashira）に STORY と STAFF（絵コンテ・演出・作画監督など）を文字で。
- ナビ：PC fixed 100px・黒。上の段に開く3つ（作品情報・トップ・アニメ）、「アニメ」は年の見出し 2019〜2026 の下に作品。右下の菱形の「上へ」に14人からランダムな1人のちび絵。Lenis の慣性スクロール。
- ニュース：10件×5ページ、1件 71px、日付 28px・年は縦の小さな字。行に中身の無い a を重ねる。絞り込みなし。
- 買う：映像商品は版のタブ4つ（完全生産限定版・通常版・店舗特典・店舗別グッズ付限定版）を上下2か所、押すと `?target=tab_item02` を replaceState・600ms easeOutCubic で中身へ。値段は文字（[Blu-ray] ¥11,000（税抜価格 ¥10,000）／ANZX-18501～18504、通常版 ¥4,950 ANSX-18501）。店のボタン37個・21店で、字はどれも「購入する」（374×70 の画像の地）。
- 表記：© はフッターに1行。日本語だけ。img に oncontextmenu など4つと aniplex.imgdownload.min.js で保存を止める。
- 配色・文字・動き：CSS は #fff 60・#000 31・rgba(255,255,255,.2) 14・金 #a68136／#e0cf8a／#d3bf8a。Zen Old Mincho の1書体（YakuHanMP を前に）。SP は html 3.125vw で body 12.19px（inspect：SP の本文の 13px 未満 40% で FAIL）。GSAP ScrollTrigger の `start:'top 70%'`・once、transform 1.2s cubic-bezier(0.22,1,0.36,1)（60回）、`--ease-out: cubic-bezier(0.5,1,0.89,1)`（152回）。reduce 0件。

### Wallace & Gromit 公式（https://www.wallaceandgromit.com/ ・2026-12-17 解剖。Aardman Animations（英国・ブリストル）。コマ撮りの粘土アニメ8作のシリーズの総合公式。最新作『Vengeance Most Fowl』は BBC iPlayer（英国）と Netflix（世界）で配信中。歩いた5ページ：/・/history/・/films/vengeance-most-fowl/・/latest-news/・公式ストア https://wallaceandgromitstore.com/product/well-done-lad-gromit-hoodie/Oat 。人物のページは無い。事例集・受賞歴は確かめられなかった）
- **枠**：Nuxt（Vue）＋GSAP（3.11 以上を求める文字列）。CSS 35本・JS 88本。Aardman の共通の部品（`#theme-aardman` 215か所）に、作品の上書き `#theme-wandg`（107か所）を重ねる。上書きは色5つ（`--c-yellow-light:#f7ab1f`・`--c-gromit-light:#f8f3e7`・`--c-gromit-dark:#e8d8ae`・`--c-orange:#f05a22`・`--c-black:#000`）と書体3つ（`--f-accent:"Sandwich"`・`--f-secondary:"Odds"`・`--f-primary:"Montserrat"`）と行間 `--lh-l:.9`。部品は `--theme-bg`・`--theme-button-bg` などの役の変数（40種以上）だけを見る。
- **最初の画面（top）**：Vimeo の背景モード（`background=1&loop=1&controls=0&dnt=1`、題「WG_VMF_Trailer-Reel-loop」）を 1600×900 で全面に。題・公開日・ボタンなし、h1 は空（幅3px）、ロゴの a（272×51）に名前なし。poster なしで `.home-hero--loading` の間は真っ白：PC 5,655ms・SP 5,658ms、reduce でも 5,222〜5,478ms（自前の計測）。
- **動画**：top は mp4 11,644KB＋player JS 945KB を毎回、止めるボタンなし・reduce でも流れる。映画のページは予告の YouTube（youtube-nocookie）を読み込み時に作り、押す前に約 3.9MB（base.js 1,965KB ほか）。予告の枠の上ではカーソルが「PLAY VIDEO」の波形の丸（最大 100px、scale .65→1.5、字は .15s 遅れ）。
- **人物**：一覧・1人のページ・声の欄なし（ナビ6項目・sitemap にも無い）。声の出演は映画のページの本文1段落（7人をかっこで代表作つき、Montserrat 20px/25px）。新しい人物はニュースの記事1本（Introducing Norbot）。人物を棚にするのはストアのナビ「CHARACTERS & MOVIES」。
- **世界観（/history/）**：1989・1990s・2000s・2010-2015・2015-2020・2020+ の題（橙 #f05a22）で区切り、各段に 880×496 の横送り（3・14・14・4・8 枚＝43枚、「December 1993 - The Wrong Trousers」の形の小見出し）。43枚とも alt なし、SP で横にはみ出す（scrollWidth 425／390）。
- **映画を選ぶ輪（top・映画のページの MORE FILMS）**：ポスターを `rotate(clamp(-10deg, var(--index)*10deg + 10deg*var(--offset), 10deg))` で傾けて並べ、横送りの上のカーソルは「Drag me」。点は 6×6、いまの1つは 30×6（.325s cubic-bezier(.18,.89,.32,1.25)）、button の名前は数字だけ。
- **区画の境目**：全ページの `.slice` に `wonk-top`／`wonk-bottom`。高さ `clamp(1.5625rem,5vw,3.125rem)` の三角を clip-path で付け、見えたら `.is-ready-*` で .4s cubic-bezier(.86,.38,.4,1.35) 遅れ .1s。no-preference のときだけ動かす（10か所）。
- **ナビ**：.the-start は最初 absolute（65px）、下へ送ると fixed で地 #f8f3e7。字は Odds 18px・白／黒 60% → なぞると 100%。SP は「Menu」の字のボタン 47×27 で aria-label が「Site search」、Esc で閉じない。スキップリンクあり。
- **見る・買う**：配信は本文の1文（リンク0本）。店のドメインが3つ（ナビの SHOP は慈善団体の gromitunleashedshop.org.uk、ストア枠は wallaceandgromitstore.com と wallaceandgromitvmf.shop）。ストアの商品ページは Colour 2（68×40・aria-pressed）・Size 5（60×32）・£50・Add to Bag（411×48・#d1511f・白 4.28:1）・通貨6（¥ JPY を含む）・Size guide の dialog（Esc で閉じる）。色を替えても URL は /Oat/ のまま。JSON-LD は Product・Offer・Brand・Organization。
- **ニュース**：ページ全体を黄 #f7ab1f。Category の札4つ（Odds 16px・高さ 52px・角 30px、中は visually-hidden の radio）、New Film で 15→5件（2,565ms、URL 変わらず）。カード 420×510 に日付なし（time 0件、URL の年だけ）。＋（70×70）で 18件まで。
- **表記**：年齢区分0件。Cookiebot の帯に「A note for kids」と Privacy Notice for Children。フッターに © Aardman と「Made in Bristol with love」。英語だけ・hreflang 0・本体の JSON-LD 0。
- **配色**：変数の出現は --c-white 51・--c-black 38・--c-coral 12・--c-orange 12・--c-red 11・--c-gromit-light 9・--c-yellow-light 9。白い題／黄 1.94:1（映画・歴史・ニュースの h1 140px）、#000／黄 10.80:1、#f05a22／#f8f3e7 3.06:1。
- **文字**：Sandwich（自前 woff2）h1・h2 140px／126px（SP 35.5〜51.1px）・h3 80px・商品の題 50px、字間 −.02em。Odds（自前）ナビ 18px。Montserrat（Google Fonts、400 だけ読み 600 は合成）本文 20px/25px・−0.4px。自前のフォントは合わせて 54KB。ストアは wgsignwriter・wallacelines の TTF 2本 1,314KB。
- **動き**：cubic-bezier(.18,.89,.32,N) の N を 1・1.25・1.5・1.8・2.5・3 で使い分ける（押せる物の跳ね方の段）。写真のなぞり rotate(2.5deg) scale(.99,1.02)、題の語 translateY(105%)→−5%（.75s (.17,.84,.44,1)）。reduce で全部の transition・animation を .01ms にする1か所あり、ただし Vimeo は流れる。
- **重さ**（measure.js、解析タグ除く）：top PC 18.78／SP 19.10MB（mp4 11,644KB）、history 10.83／10.10MB（手描きの PNG 1,130KB）、映画 12.68／12.65MB（JS 6,025KB）、news 5.49MB、ストア 3.31／3.13MB。地の柄 blueprint.png 521KB と pattern.jpg 289KB を毎ページ2回ずつ取る。inspect.js（top）FAIL 2／WARN 13（書体4・Cookie の帯の説明 359字・最初の画面が動画だけ）。

### Gorillaz 公式（https://gorillaz.com/ ・2026-12-21 解剖。仮想バンド（英国、Jamie Hewlett と Damon Albarn）。9作目『The Mountain』発売後、2027年1月にインドのツアー。歩いた5ページ：/・https://kongstudios.gorillaz.com/（Unity WebGL の世界）・/kongstudiosfaqs/・/tour/・ストアの1品 https://store.gorillaz.com/products/the-mountain-gatefold-vinyl 。人物のページ・ニュースの一覧は無い。受賞：2006年 Webby Awards の Special Achievement・Artist of the Year〔当時の Kong Studios を模した gorillaz.com〕、2025年の作り直しの受賞は確かめられなかった）
- **枠**：WordPress の自前テーマ（jQuery 3.7.1、style.css＋home.css 58KB、home.js・carousel.js 11KB）、世界は Unity WebGL（Addressables の bundle）、ストアは Shopify、ツアーは Bandsintown の埋め込み、登録は Openstage（gorillaz.os.fan）の iframe。:root の色は --primary #fff・--primary-alt #F7F4EF・--secondary #000・--tertiary #20a1b0・--accent #b71d1c・--pink #ba0070・--orange #d55b15、余白は --xl 140・--l 70・--m 40・--s 25・--xs 15（1024px 以下で 70・35・20・15・5）。
- **最初の画面（top）**：4人の絵（KV）を #hero に 100vh／100svh、字はロゴの画像（alt「Gorillaz」144×48）とナビ4語だけ。動画・音・発売日なし。発売の告知は2つ目の区画の「GORILLAZ • THE MOUNTAIN • OUT NOW」（Linotype Heavy 24px／36px）、その上にヒンディー語の「पर्वत」（山）の字の絵 200×130（alt「Mountain」）。ナビは Linotype Bold max(14px,1.5vw)・#d55b15、地の雲 #b69364 とは 1.38:1 だが黒い影2段（.045em .136em／.05625em .17em）と縁 .5px で読ませる。KV は img 3枚（large・desktop・mobile）を display:none で出し分け、PC でも SP でも3枚 759KB を取る。
- **区画**：hero 900 → #mountain 890（ベージュ #D7C8A1＋beige-texture.jpg 422KB、左右に rgba(0,0,0,.4) の陰 10vw＋40px）→ .tour 693（写真の背景 background-attachment:fixed）→ #listen 900 → #kong 1216（黒、h1「KONG STUDIOS IS BACK」50px／SP 35px と ENTER・FAQ の釦 #db5e16・黒字 5.62:1）→ #sign-up 550 → footer 121。h1 はページに1つで4つ目の区画。
- **品の横送り（#mountain-carousel）**：14点、札 40vw・間 4vw（1024px 以下 55vw／2vw、600px 以下 65vw／1vw）、真ん中だけ thumbnail 70%→100%、translate .5s ease-out・opacity 1s、品の名前（30px／SP 18px）は transition-delay .5s で出る。三角は span の clip-path で 25px（450px 以下 15px）。.auto-swipe が無いので自動では動かない。押して 46〜55ms。14本の a の中は alt="" の img だけで名前なし、三角の button 4つと SNS 5つも名前なし、見えない札にも Tab が入る。値段は0件（11本がストア、3本が ffm.to）。
- **世界観（Kong Studios）**：HTML 7,164B に canvas だけ。読み込み中は LoadingLoop.mp4（2,962KB、影絵の雨の場面）と棒（632px・#777／#031a1e、数字なし）。門の画面まで 47.12MB（PC・SP 同じ、bundle 29,225KB・音 10,551KB〔墓場の BGM 8,733KB を押す前の SP 18.1s に取る〕・Unity 本体 4,556KB）。門の文と ZOMBIE GAME・ENTER LOBBY・KONG FAQ は canvas の絵で h1 0。ENTER LOBBY を押してから 72秒で ＋102.5MB（受付の Rosemary の吹き出し）。ロビーと墓場は誰でも、4人の部屋は無料アカウント（13歳以上）の先。reduce でも取る量は同じ。SP は縦に PC の画面を縮め本文約 9px、FAQ が「横向き・パソコンで」と書く。
- **人物**：紹介ページなし。4人は KV と T シャツの柄、Kong の部屋（1階 Noodle・Russel、地上 2D の部屋とギャラリー、地下 Murdoc の Winnebago と Kong Racers）、ストアの説明の1行だけ。
- **ツアー**：Bandsintown（main.min.js 2,308KB）で 2027年1月23・27・31日の3件、data-events-to-hide に34件の ID。隣のポスターは「Latin America Tour 2026」（終わった日程）。a.bit-event の中に a が3つ（入れ子）。bit.js が sold out を Join Waitlist に書き換え、1,500ms の setInterval を止めない。/tour は見出し0。
- **買う**：ストアの品ごとのページ。Gatefold Vinyl £28.99（h1 40px archivo-condensed、値段 18px／SP 16px）、CD (Deluxe) £18.99、LP & CD Bundle £32.99、Book Edition (LP) £49.99、Boxset £79.99、Hoodie £70（XS〜2XL）、Poster £15。Kong Card は $4／年（FAQ）で通貨が違う。同意の帯は本体と Kong が CookieYes、ストアが OneTrust（1,943KB）。
- **ナビ**：position:fixed・高さ 128px（SP は縦に積んで 133px、上から rgba(0,0,0,.3) のグラデ）。STORE（lnk.to）と KONG STUDIOS は target=_blank で印なし。SIGN UP は home.js が setTimeout 7.5ms×300手（約 2.25s）で scrollTo、止めは mousewheel だけ、1手の量は目的の位置÷300。
- **動き**：transition all .5s ×12・opacity .3s ×5（ホバーで .7）、視差は scroll のたびに −top×0.2（#hero・#kong の背景・#mountain の背景の位置）。keyframes 0・prefers-reduced-motion 0件。
- **文字**：Balboa（Adobe Fonts、300、アルバム名 30px／SP 22px・TICKETS 22px）と Linotype Univers Condensed の自前 5本（420Cn・521CnMdIt・720CnHeavy.ttf 145KB・820CnBlack・920CnXBlack）。inspect：書体5種で FAIL、端末の標準の字 54%（フッター・同意の帯）、本文 14px。
- **重さ**（measure.js）：top PC 17.13／SP 14.38MB（JS 8,974KB：Bandsintown 2,308・mapbox-gl 1,318・Stripe 1,247、ホスト別で reCAPTCHA の gstatic 2,660KB と os.fan 2,534KB は登録の iframe）、faq 5.80／5.58MB（地図も決済も無いのに mapbox 1,318・Stripe 1,248KB）、tour 8.24／7.76MB、ストア 14.53／13.44MB（299本、back-in-stock 1,805KB・checkout-web 1,734KB）。inspect.js（top）FAIL 2／WARN 12。

### Bluey 公式（https://www.bluey.tv/ ・2026-12-25 解剖。BBC Studios の商用サイト、制作 Ludo Studio〔豪州〕。WordPress のテーマ「BBC Bluey」〔Guerrilla 制作〕＋React 18.3.1。幼児向け TV アニメ 3シーズン・152話、映画は 2027年8月6日公開〔別ドメイン thebluey.movie〕。歩いた5ページ：/・/blueys-world/〔ブリスベンの体験施設〕・/characters/ と /characters/bingo/・/blog/・/watch/。事例集・受賞歴は確かめられなかった）
- **最初の画面（top）**：季節で差し替える家の絵〔この日はクリスマスの電飾、PC housechr2.jpg・SP MOB-22.jpg〕を 1440×867 の全面に、一家の切り抜き fam.png 432×432〔SP では出さない〕。題と説明1文は左の白い札 517×369 を rotate(−5°)、h1 35px＋ロゴ、説明 Open Sans 20px/32px。放送日・ボタン・音なし。10秒後に下からお知らせの帯〔PC 1285×72、New Quiz! の札 #c4f1e7、`details` で開く〕。
- **ナビ**：白い棒 1285×70・角 12px・x78 y40、Hello Headline 24px #5a5a87 の7項目〔The Movie は別ドメインで印なし〕と▾3つ〔なぞって開く白い面・角 28px〕。固定しない（1,500px 送ると y −1,460）。いまのページは #f0f0f4 の丸い面。SP は丸 56×56 で全画面〔下の段は開いたまま縦に〕、aria-expanded なし・Esc 不可。world では棒の中身が施設のナビ6つ（Book Tickets〔Ticketek へ〕・Explore Rooms・Plan Your Visit・FAQs・News・Full Site）に替わる。
- **人物**：107人が1人1URL（/characters/bingo/）。一覧は家族・学校・近所・おもちゃの横送り〔315×451 の札、全27枚〕と A-Z 12人ずつ＋Load More〔15→27件・411ms・1,006KB。API の応答 1,030,640 バイト〕。1人のページ：名前 h1 248px〔SP 76px〕#fbb070 を白い縁の2層〔`<span>BINGO</span>BINGO`〕→ 台詞の引用 → 本文 20px/30px → 早見の札 470×585 rotate(−7°)＋紫の裏の札 +16°〔Full name・Age「4 (S1-2) 5 (S2-3)」・Breed・Also known as 6つ〕→ 口ぐせの札 586×118・角 100px、丸 54×54「Play Catchphrase」で mp3 2.624秒 → Best Episodes 4話 → Highlights（押すまで YouTube 0KB、押すと PC +3,056KB）＋赤い風船の豆知識。声優の表記なし〔actor の欄は空〕。
- **見る（買うの代わり）**：/watch/ の札に「Where To Watch」230×56〔#5a5a87・白 20px〕。押すと 56px の行4つ（Disney+・Disney Now App・Disney Junior・YouTube、ロゴ＋名前、target=_blank rel=nofollow）。並びはサーバーが `body[data-country]` で国を決めて HTML に書く〔測った日は US、同じ日に world は CA〕。aria-expanded なし・Esc 不可・2行が同じ URL。値段・発売日なし。全話 152 を1ページに並べ 1話1URL（/watch/season-3/cricket/）。
- **ニュース（/blog/）**：地 #d8d7f8。Featured・Product・Features・Interviews の棚のあと All Posts。Filter by の札 109×58 を押すと種類10の checkbox に件数〔All (283)・News (242)・Feature (56)・Product (42)…Quiz (1)〕、Clear all／Apply。Movie で2件、URL は /blog/ のまま、+3,529KB。カードに日付なし。
- **表記**：年齢区分なし。フッターに「BLUEY™ and character logo™ and © Ludo Studio. Licensed by BBC Studios Distribution Ltd.」と「This is a commercial website from BBC Studios.」、制作・資金のロゴ5つ。lang="en-AU"・hreflang 0、言語は More▾ の Languages。Cookiebot の帯 1440×170 が最初の画面の下に〔日本語で 254字〕。
- **配色**：`--cl__*` の色の変数 60以上。#5a5a87 を comet・dusk-three・purple の3つの名前で持ち（var の出現 41＋40＋18）、題・本文・ボタンの地を全部この1色に。ボタンは5段の変数（background #5a5a87・hover #4e4e7a・active #43436d・focus #9e9e9f・foreground #fff）。地は空 #c2e3fe・world #daf1fc・news #d8d7f8。#5a5a87／#fff 6.47:1、／#c2e3fe 4.84:1、／#d8d7f8 4.62:1。
- **文字**：Hello Headline（自前、400 だけ・capitalize）で h1 61px〔SP 40〕・h2 49px〔39〕・h3 39px〔31〕・ナビ 24px・ボタン 20px・人物名 248px まで全部。本文 Open Sans 20px/32px、カードの説明 16px/24px rgba(0,0,0,.6)。フォント 229KB。
- **動き**：押せる物（ロゴ・上へ戻る・口ぐせ）だけ scale(1.2)・500ms・cubic-bezier(.47,2.02,.31,-.36)。雲 7s infinite alternate（translateX −90%→−95%、top で6つ）。帯 400ms ease-out。keyframes 39。reduce の指定は帯の1か所で、雲は止まらない。
- **重さ**（measure.js、解析タグ除く）：top PC 32.36／SP 29.68MB、world 63.85／63.84MB（GIF 8,862KB・Brightcove の動画 5,524KB を押す前に）、chara 21.48／17.77MB、news 64.26／64.58MB、watch 68.79／69.62MB。どのページも画像が9割以上で原寸の PNG（top の1位 Macys-Announcement-Compressed.png 3,985KB）。inspect.js（top）FAIL 1／WARN 17。

### TVアニメ「ひらやすみ」公式サイト（https://hirayasumi-anime.jp/ ・2026-12-28 解剖。Production +h. 制作・小学館。2027年1月9日(土)から NHK総合で放送の前、原作の最終第11集の発売日。Nuxt＋microCMS、GSAP 3.12.2・Lenis 1.0.28・jQuery 3.2.1、Adobe Fonts〔ten-mincho・ten-mincho-antique・century-gothic-pro・din-condensed〕＋Google Fonts〔Zen Maru Gothic・Slackside One〕。歩いた5ページ：/・/story/・/character/ikuta-hiroto/・/news/・/suginami/〔杉並区コラボ〕。SANKOU!「漫画・アニメ・ゲーム」掲載。買うページは無い）
- **最初の画面（top）**：左に KV のポラロイド2枚（ティザー 1100×1556 と本番 1126×1612 を重ね、1枚目が 1s steps(1)・5コマで −18°／−194px,161px から、本番が 1.5s 遅れて 1.2s steps(1)・6コマで右下 +760px,860px から落ちる）、右にロゴの画像 1188×144・放送日の画像 1264×336・配信の画像 1056×303・PV のサムネ（文字の輪 tp-spin 14s）。地 #faf9f3 に紙の画像を opacity .25。音なし。放送日・配信は画像で、alt が古い（画面「2027年1月9日(土)より…毎週土曜夜11時45分放送予定」、alt「2027年1月より NHK総合テレビにて放送予定！」、配信の alt「2027年1月配信予定」）。
- **横に流れるトップ**：縦のホイールを帯の translateX に 1:1 で移す（900px 送るごとに −899.391px、scrollY は 0 のまま）。帯は高さ 810px の画板で作り scale(vh/810)（900px で 1.111 倍、SP 横 390px で 0.4815 倍）。区画は KV 1603・物語の背 233〔#87654d〕・イントロ 2138・場面の動画 1134・MOVIE 1514・お知らせ 1291・橙の方眼 3634.5〔#e99221 に 43px の格子〕・本棚 1693（画板の px）、PC で約 14,891px。右端の章タブ8つ（50×77・#231815・白 12px 縦書き、いまの章は幅 60px・#e39836）を押すと距離に関係なく約 1.96秒で移る。帯の終わりの NEXT PAGE の札（「キャラクター」27px）を越えると /character へ、人物のページでも同じく次の人へ。→・PageDown・Space では動かず、Tab は画面外（x −80）のボタンへ行き帯は追わない。
- **今日の阿佐ヶ谷**：どのページにも左の列 102px（#ebe5d4）に日付・天気・一言・顔。天気は weatherapi.com の現在の天気を 35.7050,139.6363 で取り、コードを5つ（はれ・くもり・あめ・ゆき・かみなり）に。一言は microCMS の5件で、時間帯（4〜10 ヒロト・10〜12 よもぎ・12〜18 なつみ・18〜23 ばあちゃん・23〜4 ヒデキ）・天気・顔の画像を持ち、前に出した id を tp-last-message に覚えて避ける。日付は端末の時刻、サーバーの HTML は「1 月 / 1 日 晴れ」、取得に失敗すると「はれ」。/suginami は同じ考えを看板の形（「今日の杉並区 12月28日(月) ☀」）。
- **人物**：7人が1人1URL、リングノートの見開き（左に顔の札 90.5px 角×2列、未発表の3枠は斜線で押せない）。札は a に aria-label「小林なつみを表示」と aria-current="page"。切り替え 113ms・19件 677KB、title も替わる。名前 38px 700／5px、本文 13px／22.75px、右の外に立ち絵の切り抜き（chp-stand-in 1s steps(1)・7コマ）、場面写真2枚（chp-pola-kata .9s steps(1)）、紙をめくる chp-flip .6s cubic-bezier(.5,0,.6,1)・rotateY −100°。名前の英字 134px（din-condensed）。ボイスなし。
- **動画**：場面の動画 intro_movie.mp4 1,517KB（autoplay・muted・loop・preload="auto"・poster なし）を区画が見えるまで paused。PV は押す前の YouTube 0件、押すと黒い幕に embed?autoplay=1&rel=0（1094×616）で 23件・1,455KB、Esc で閉じて iframe を外す。
- **ナビ**：左上の三本線で、#000000a6 の暗幕と穴の並んだ手帳の紙（541×687・−6.64°）が tp-nav-in 1s steps(1)・7コマで右下から落ちる。項目は英字 28px の上に手書きのふりがな（Slackside One 22px #828282）、いまのページは手書きの丸。role="dialog"・aria-modal、閉じると aria-hidden と inert、Esc で閉じる。スタッフ・キャストのコメントも同じ紙（tp-cmodal-in 1s steps(1)、点線の罫線 2.3em）。
- **お知らせ**：町内の掲示板（白い板 864.5×515＋「お知らせ」の札 285px＋脚）の中だけ縦スクロールで10件、板は nwp-rise-kata 1s steps(1) で下から。1件は日付 13px 900 rgba(0,0,0,.5)・種類の札 10px・題 14px＋右にサムネ。絞り込みなし。
- **見る・読む**：買うページは無い。放送・配信は KV の画像だけ、Netflix・U-NEXT へのリンクなし。原作は帯の最後の本棚（1232×629、上の段に1〜5巻の表紙と背、下の段に6〜11巻）から小学館の書誌へ11本。
- **SP**：縦に持つとトップ・あらすじ・人物・お知らせは「スマートフォンを横にしてご覧ください」の札（role="dialog"、「タップでスタート」1.98:1）。押すと html.is-rotated で帯を 90°回し、本文 13px が 0.4815 倍の約 6.3px。/suginami と /teaser だけ札なしの縦のページ。
- **杉並区コラボ（/suginami）**：企画6つのポラロイドと、緑 #00a33d の地の札（期間・場所〔住所＋施設名〕・Google Map を黄緑の帯の見出しで）、PC は左に目次の紙。02〜06 は8月の企画で、12月にも「終了」の印なし。手でなぞった丸の SVG 2,890KB・看板の SVG 1,631KB でページは 44.23MB。h1 が PC 用と SP 用で2つずつ。
- **表記**：フッター（#87654d）に「©︎真造圭伍/小学館」「©真造圭伍／小学館／「ひらやすみ」製作委員会」12px。JP/EN は左の列（/en/）。どのページも JSON-LD TVSeries と Person。年齢区分なし。どのページも dat.gui 0.7.9（杉並区の飾りの位置を調整する開発用のパネル）を読む。
- **配色**：#101010（80回）・#fff（77）・#000（40）・#1c110e（18）・#ebe5d4（17）・#000000a6（10）・#faf9f3（8）・#e99221（7）・#e39836（7）・#87654d（6）。章ごとに地を替える（生成り→茶の背→映像 #eee4c9→橙の方眼→本棚の茶）。#101010／#faf9f3 18.04、白／#231815 17.31、白／#e39836 2.38（いまの章タブ）、#828282／#fffdf6 3.78。
- **文字**：見出し Zen Maru Gothic 42px 700／4.62〜4.65px＋英字 century-gothic-pro 18px／3〜4.68px（この環境では読まれず端末の書体）、イントロの文 ten-mincho-antique 18px／18.9px、人名 20px 700／3px、曲名 ten-mincho 32px、本文 13px／22.75px、左の列 15px 700。英字の章題はトップでは画像（高さ 40px）。
- **動き**：steps(1) の指定が21回。紙・板・立ち絵の入りを keyframes 7つ・1s（1コマ約143ms、アニメの3コマ打ちに近い）でそろえ、待機中は tp-ipola-kata 6s（72〜87%だけ ±2.5°→±1°）・tp-cut-kata 5s で時々揺らす。なめらかなのはページめくり .6s・あらすじの絞り stp-shutter .56s・輪 14s。章タブ translate .45s cubic-bezier(.3,.7,.3,1)、ボタン scale .3s cubic-bezier(.3,1.4,.5,1)。reduce の指定は CSS・JS ともあらすじの写真の1か所で、reduce でも tp-spin・tp-ipola-kata・tp-kv-fade が動く。
- **重さ**（measure.js、解析タグ除く）：top PC 29.44／SP 29.58MB、story 19.39／19.55MB、chara 21.52／21.77MB、news 19.15／19.22MB、suginami 44.23／44.25MB。書体がトップ 21,033KB（70%）・下層 77〜86%：Adobe Fonts の和文の丸ごと（/l）4ファイル 13,728KB を毎ページ＋動的な分割（トップで chunks=0 の 4,682KB を含む 6,766KB）。ホスト別（CDP、トップ）use.typekit.net 70%・自前 26%。inspect.js（top）FAIL 1（最初の3画面の枠線 33）／WARN 15。

### 劇場版『メダリスト』公式サイト（https://medalist-pr.com/ ・2027-01-01 解剖。ENGI 制作・講談社。2027年2月19日(金)公開の前、ムビチケ前売券の発売中。同じドメインに TV シリーズ（/tv/、Season 1・2）。jQuery 3.7.1（TV は 1.12.4）・slick・modaal・jquery.inview・imagesLoaded・particles.js・bootstrap、Google Fonts〔Noto Serif JP wght 200..900・Noto Sans JP・EB Garamond〈CSS から使わない〉〕＋YakuHanJP/MP。歩いた5ページ：/・/introduction.html・/tv/character.html（劇場版は人物のページが無く top の #Character）・/news.html・/ticket.html。事例集・受賞歴は確かめられなかった）
- **最初の画面（top）**：KV 1枚（PC 1440×2055＝142.7em、SP 390×556）。PC はロゴ（画像 631×267）が y1598、公開日「2.19 FRI」（画像 399×114、alt あり）が y1901 で、**画面 900px の中には絵と MENU しか入らない**。SP はロゴ y423・日付 y507 で最初の画面に入る。読み込みの線（imagesLoaded、setInterval 1000/60 で current += (target−current)×0.1）→ body に s0〜s5 を1秒おき（初回 PC：s0 2.3s・s4〔ロゴ translateY(-10%) .75s／日付 translateY(10%) .5s 遅れ .25s〕6.7s・s5〔特典の丸 259px と MENU、1.25s〕7.6s）。クッキー visitorCookie があれば vst で s1・s4・s5 を 0／1／2 秒。画面の縦横比で yoko／tate／mix を選ぶ。音なし。
- **動画**：初回（fst）は読み込みと同時に本予告のモーダル（modaal、start_open:true）を自動で開き YouTube を読む（top の上位10件のうち5件・4,113KB）。MOVIE の章はサムネ 922×519 とタブ3つ（ウルトラティザーPV／特報／本予告、chgMovie）。タブ：いま #00c6b8 地・白字（2.15:1）、ほか rgba(255,255,255,.8)・#003aa3、Noto Sans JP 14.4px・173〜206×47。
- **人物**：丸いアイコン11（PC 96px＝200/3000×100em・SP 69px、地 #f6f8ff・#006eb2 の 1.5px＋.75px の二重の輪、いまは #00c6b8・押せない、ホバー scale(1.05)）。下に紹介（Noto Serif JP 20.16px／1.8／.05em、名前と CV は金の明朝の画像）と立ち絵 864×1306。**CHANGE（77×95、ホバー scale(1.1) rotate(370deg) .25s）で同じ人の2枚目の立ち絵（衣装→私服）に入れ替え**（data-swt 1⇔2、2枚とも最初に読む・押して通信0・PC 109ms）。切り替えは anm-character-change .25s 遅れ .5s・translateY(-3%)。URL は変わらない。SP はアイコンの列を animate scrollLeft 500ms で中央へ。TV の人物のページも同じ部品で Season 1／2 を別 URL のタブ（Season 2 は16人）。
- **世界（/introduction.html）**：画像の題 → 金 #c79c07 の太字2行 → 中央ぞろえの本文21行（原作の受賞歴→TV→劇場版の大会）→ 2人の立ち絵。top の STORY は 21.6px／行間 2.6／字間 .15em（SP 15.6px／40.56px）の中央ぞろえの明朝。
- **ニュース**：22件を1ページで開閉（checkbox を display:none＋label、Tab で行に止まらない）。1件ずつ id（news-270101-1）で、15字未満の # なら開いた状態に。日付は金 #c79c07 の 1px の枠（2.57:1）、行 14.4px／.1em。→ の行3件は別ページへ。top の NEWS は news.html を AJAX で読み5件（newsGet(5)）。各行 .inview で画面に入ってから .5s 遅れで出る。ダンジョン飯と同じ作り（id の形・AJAX の5件）。TV のサイトのお知らせは 2026.9.8 で止まり、劇場版の分は劇場版のサイトだけ。
- **前売券（/ticket.html）**：券種のタブ5つ（新しい順 bn5→bn4→bn1→bn3→bn2、いま #00c6b8・二重の枠）→ 選んだ1つの白い箱（券と特典の絵・表〔発売期間・価格「1,700円（税込）」〕・発売場所の金の枠のリンク .ilink 2.57:1・注意2行）。セット品は「7,750円（税込）［複製原画：6,050円（税込）＋前売券：1,700円］」と内訳を [ ] で。上映館はナビの THEATER から eigakan.org へ。
- **ナビ**：右上の丸い MENU（画像、PC 125px・SP 56px）。13項目（ページ内6・別ページ6・外1）＋SNS 2＋劇場版／TV のバナー。切り替えは href="javascript:…"。全ページの足元に劇場版／TV シリーズの2つのロゴ（いまを白で透かす）と権利表記。右下に丸い TOP。
- **表記**：年齢区分は歩いた5ページに無い。h1〜h3 が5ページとも0（章の題は MOVIE などの画像）。alt の無い画像 top 74/102。JSON-LD なし。reduce の指定 0 か所（星 star_bg_anm1 2s・円 circle_bg_anm1loop 5s の無限が止まらない）。
- **配色**：#fff 45・#003aa3 24（本文、白地 9.84）・#c79c07 20（リンク・日付・名前、2.57）・#006eb2 9（輪・×、5.42）・#234 8（ロゴの drop-shadow）・#10c4ff 7（細い線、2.03）・#000 7・#00c6b8 2＋2（いま）。地は淡い青から白の画像と星の画像。
- **文字**：body を幅に比例（PC calc((100vw/1500)*15)＝1440px で 14.4px、767px 以下 calc((100vw/750)*25)＝390px で 13px）、部品はほぼ em。Noto Serif JP（inspect の描画は ExtraLight 98%）とボタンの Noto Sans JP。章の題・名前・日付は画像。
- **動き**：keyframes 20（星・線 line_bg_anm1〜3 .75s・円 rotateZ(-180deg)→0 1s・inview-start translate3d(0,2em,0) .5s 遅れ .5s・人物・TOP）。yoko の登場は top を 3s。
- **重さ**（measure.js、解析タグ除く）：top PC 12.95／SP 13.72MB（webp 6,312KB・JS 3,839KB・woff2 1,680KB、YouTube 4,113KB）、introduction 2.92／2.84、tv/character 11.58／11.58（背景 background.webp 8,172KB）、news 7.19／7.10、ticket 3.49／3.40。inspect.js（top）FAIL 1（390 の最初の3画面で枠線 28）／WARN 6（「本予告」2.15:1 など）。

## 真似る候補（見本1つ。2つ目で確かめたら「真似る型」へ上げる）
- 入口で音の有無を選ばせ、音なしを文字のボタンにする（Wicked：72px の丸＋192×48）。音のファイルは「音あり」を押してから取る。
- 世界観は場所の単位で URL を切り、どの場所にも同じ入口（ようこそ＋地名＋操作の説明3つ＋始める）を置く（Wicked：5部屋）。
- 人物を場所に結びつける（Wicked：Glinda's Quarters）。作るときは人物の詳細と場所を同じ URL にして、前後の移動と声の表記を足す。
- 重い絵は低い解像度を先に出す2段にし、SP は本番を取らない（Wicked：low_ 3.1〜3.4MB → 本番 41〜46MB、SP は mobile_ だけ）。
- 輪のカードは「写真1枚＋紙の上の題と、数字の入った制作の事実1文」（Wicked：1048:540・本文 16px・最大幅 300px）。
- ロゴの下に「いま何ができるか」を1行で出し、公開前・上映中・発売後で替える（Wicked：「ON SALE NOW. DIGITAL, 4K UHD & BLU-RAY.」12px、日本版は公開日の告知のまま残っていた）。
- 和文の小見出しを1字ずつ地色の札に入れ、巨大な英字の章題に重ねる（SAKAMOTO DAYS：24px 700 白／#c30a14 で 6.22、英字 112px）。札の並びに aria-label で元の語を付ける。
- 章に番号（PAGE 01〜10）を振り、メニューと見出しに同じ番号を1つの表から出す（SAKAMOTO DAYS は2ページでずれた）。
- 人物の陣営ごとに色を1つ、一覧の名前とホバーの面に使う（SAKAMOTO DAYS：5陣営、background-size 0→100% .4s）。
- 同じ人物の差分を「VISUAL CHANGE 1/3」で替え、差分は詳細を開いたときに先に取る（SAKAMOTO DAYS：押しても通信0）。
- キービジュアルを層の画像に分け、背景 0.4倍・題 0.125倍の視差と、光の点（2.4s・遅れをずらす）・煙（5〜6s）を重ねる。動画1本より軽い（攻殻機動隊：20枚 2,618KB）。reduce で止め、片方の版だけ取る。
- オープニングは初回だけ、Cookie で覚える（攻殻機動隊：7.9s・`firstVisit`）。真似るときは飛ばすボタンと reduce の分岐を足す。
- ニュースの絞り込みを label つきの radio で作り、Tab と矢印で選べるようにする（攻殻機動隊：17個）。選んだ値は URL に残す。
- 配信を作品×社の文字のリンクで（攻殻機動隊 /streaming：10作×4〜5社・47本）。表にすると欠けている社が分かる。

- 最初の画面の左の列に「ロゴ→いまの告知→ビジュアルの切り替え→PV」を縦に積み、右に絵を大きく置く（ダンダダン：左 336px・右 1024px）。SAKAMOTO DAYS もビジュアルのサムネ3つ（48×48）を最初の画面に置く。2つとも切り替えのボタンに名前が無いので、真似るときは aria-label と aria-pressed を付ける。
- 配信を払い方（無料・見放題・各話購入）で段に分ける（ダンダダン：4・20・4本）。【推しの子】の /Season3/onair/ は最速1つ＋見放題18・都度課金5で同じ分け方。段ごとに開始日を書く。
- 作品の画面の質感を全ページに薄く重ねる（ダンダダン：ol_002.mp4 を soft-light・opacity .2）。真似るなら canvas の粒にして止める手段を付ける。見本1つ。
- 題材の道具の形を1つ決め、メニュー・章の番号・トレーラーの窓・声の札・発売日の札で同じ形を使い回す（チ。：軌道の点つきの円）。値（直径・線・点）を表にしてから作る。見本1つ。
- トレーラーを道具の枠の中の窓（円・扇形）に置き、押したら大きく（チ。：円窓 clip-path circle(30.5%)、押すと 996px）。窓は poster だけにして押してから読む。見本1つ。
- 人物を物語の区切り（時代・章）の帯で分け、名前を縦書きで立ち絵に重ねる（チ。：3時代・紺の帯・70px）。見本1つ。
- 人物の詳細を「文字の面＋絵の面」の2分割にし、全員の顔の列と前後を下に（チ。：左白・右紺、顔8つ、Prev／Next）。見本1つ。

- 同じドメインの中で、作品（映画・TV・作中のバンド）ごとに色・書体・組み方を総入れ替えし、フッターのバナーで行き来する（ぼっち・ざ・ろっく！：紺と明朝／黒と黄と Barlow Condensed／白と futura-pt の中央 500px）。【推しの子】の期ごとの木と同じ考えを、色まで分けた形。
- ロゴの画像に筆の線の mask をかけ、筆順どおりに引いて出す（ぼっち・ざ・ろっく！：21画・2.5倍速、区画の題も3倍速）。初回だけにし、スクロールは止めず、reduce では最初から全部。見本1つ。
- 作中のバンド・組織のサイトに、円盤を1作1URL で品番・税込と税抜・仕様・収録曲・店ごとの特典まで文字で（ぼっち・ざ・ろっく！ /kessokuband/discography/）。【推しの子】の /talent/ と同じ「作中の組織のサイト」で、こちらは買う段まである。
- 区画ごとに地の色を替え、作品の時間（夜空→明け）を見せる（ぼっち・ざ・ろっく！：data-background top／introduction／light）。見本1つ。

- 同じドメインの3作品（TV・総集編・劇場版）を最上段の帯（39px）で行き来し、いまの作品を赤の地＋三角で示す。どの作品も右の列・枠・章題の値を同じにする（ガールズバンドクライ）。ぼっち・ざ・ろっく！は逆に作品ごとに総入れ替え。どちらにするかは、作品どうしの絵柄が同じかで決める。見本2つの対比。
- 右に固定の列（240px・縁 9px）を置いてナビを常に出し、本文を 1200px にする（ガールズバンドクライ）。怪獣８号 THE GAME の右の列 192px（スマホゲーム）と同じ形。
- 人物の一覧を「集合の絵1枚＋名前の札を grid で重ね、SP は札の並びだけ組み替える」（ガールズバンドクライ：5列 → 2-2-1）。見本1つ。
- 人物の詳細を作品の世界の紙もの（ライブの通行証）の体裁にする（ガールズバンドクライ：BACK STAGE PASS）。学園アイドルマスターの名簿の紙と同じ考え。
- 動きの曲線を1本に決め、下線・札・パネルを全部それで動かす（ガールズバンドクライ：.5s cubic-bezier(.19,1,.22,1) が60か所）。見本1つ。

- 作品の中の物（魔物・料理）を図鑑とレシピの2つの一覧にし、物⇔料理⇔各話を3か所から行き来させる（ダンジョン飯：図鑑44⇔レシピ43、各話の右の列に Recipe・Monster）。1件を URL で開け、押したときも書く。見本1つ。
- 人物の顔の格子を組（パーティ）ごとに行を分け、主役の組だけ大きくする（ダンジョン飯：9.2vw／6.9vw、空き 3.45vw）。見本1つ。
- 区画ごとに地を作品の場所にする（ダンジョン飯：オンエアだけ黒地に城壁の縁と闇の目）。ぼっち・ざ・ろっく！の区画ごとの地の色と同じ考え。

- 世界観を図鑑にし、人物・場所・生きもの・道具を同じ「項目」の型で1件1URL、事実の欄の名前を相互リンクに（avatar.com：265件、Jake Sully から38本、項目の無い名前は文字のまま）。ダンジョン飯の図鑑⇔レシピ⇔各話と同じ考えで、2つ目。
- 図鑑の分類ごとに色を1つ決め、カードの上の 4px の帯・入口の縁・なぞった名前の色に（avatar.com：5色）。SAKAMOTO DAYS の陣営の色と同じ考えで2つ目。紺の上の名前の色は 4.5:1 を確かめる（RDA 2.72:1）。
- ボタンの形を1つ決め、全ボタンにそろえる（avatar.com：角 `20px 0` の葉の形 240×48）。見本1つ。

- KV を3枚にし、左上の小さなサムネ（灰＋ノイズ → なぞると色と赤い 1px の枠）で選ばせる（チェンソーマン レゼ篇：90×126・9秒の fade）。サムネは小さい絵で。
- 人物の横の帯で、なぞった・選んだ1人以外を grayscale にする（チェンソーマン レゼ篇：filter .5s）。選んだ人は URL の #名前 に。
- ナビのいまとなぞりを、左から入る帯の反転1つで示す（チェンソーマン レゼ篇：translateX(-110%)→0 .3s）。フォーカスにも同じ反転を。
- シリーズの区切り（編・期）ごとに地の色を1つ決め、地をその色で巡回させる（鬼滅の刃：5色・10s・.6s ease-in-out・開くたびにランダム）。真似るときは全色で白い字 4.5:1・止めるボタン・reduce で巡回なし。ぼっち・ざ・ろっく！の「区画ごとの地の色」と近いが、時間で替えるのは見本1つ。
- 開幕を作品の絵の歴史（27枚のポスター）を重ねるものにし、最後を筆の形の mask で消す（鬼滅の刃：約 0.44s おき・13.2s・SKIP 140×30）。見本1つ。
- ニュースの日付を大きく（28px）、年を縦の小さな字で横に（鬼滅の刃）。見本1つ。
- 作品の題を、作った土地の字で絵にして2つ目の区画の主役にし、英字の題は 24px の1行に下げる（Gorillaz：「पर्वत」200×130）。見本1つ。
- 世界観を歩ける場所（WebGL）にし、ログイン不要の階とアカウントの階を分け、FAQ に階ごとの部屋の一覧を文字で置く（Gorillaz：Kong のロビーと墓場は誰でも、4人の部屋は13歳以上のアカウント）。世界の重い分は場面ごとに押してから（門まで 47.12MB、ロビーは押してから ＋102.5MB）。見本1つ。
- 品の横送りは真ん中の1枚だけ大きく、名前は札が止まってから .5s 遅れて出す。自動では送らない（Gorillaz：札 40vw・間 4vw・.5s ease-out）。見本1つ。

## 真似る型（Wicked と SAKAMOTO DAYS の2つで確かめた）
- 「いま何ができるか」をロゴの近くに日付で出し、時期で替える（Wicked：「ON SALE NOW. DIGITAL, 4K UHD & BLU-RAY.」12px、SAKAMOTO DAYS：「2027.01.ON AIR」1402×273）。どちらも弱点があった（Wicked は 12px、SAKAMOTO DAYS は画像で最初の画面の外）ので、文字で組み、最初の画面に入る大きさで、日・曜日・時刻まで書く。
- 予告の一覧は押すまで埋め込みを作らず、押すとモーダルか同じ場所で音つき再生（SAKAMOTO DAYS /movie/：3本・題名つき、Wicked /videos：自前の mp4 14本だが題名なし）。題名と長さを文字で出す。トップでも同じにする（SAKAMOTO DAYS の top は開くだけで YouTube 4,761KB）。（追記 2026-12-09 チェンソーマン レゼ篇：top の PLAY を押すまで YouTube はサムネ 100KB だけ、押すと +4,321KB。閉じると src を空に。ただし Esc では閉じない）
- 見る・買う先（配信・店）は「版や先行の別」を先に分け、店ごとに文字のリンクで並べる。2つとも第2期・発売後のページは弱く（Wicked：ロゴの格子で値段・版なし、SAKAMOTO DAYS：第2期 ON AIR はリンク0件）、手本は SAKAMOTO DAYS 第1期の ON AIR（先行配信 Netflix を先頭、残り28件を五十音順、TV 20局を開始日・曜日・時刻つき）。
- 人物はページの単位で URL を持つ（Wicked：人物の部屋 /tour/glindas-quarters、SAKAMOTO DAYS：`?chara=taro`）。前後の移動はどちらにも無いので足す。

- （【推しの子】で3つ目の確かめ）「見る先は最速・先行を先に分け、残りを文字で」は `/Season3/onair/` が手本（最速1つ＋見放題18・都度課金5、TV 36局を開始日・曜日・時刻つき）。同じサイトのポータル `/streaming/` は日付も最速の別も無いボタン67個で、同じ期でもページで書き方が割れた。作るときは1つの表から両方に出す。
- （【推しの子】で3つ目）人物は1人1URL（`ruby.html`）。前後の移動は3サイトとも無く、【推しの子】は顔の列 70×70 で全員へ1手。顔に名前を付け、題を人名にする。
- （【推しの子】で3つ目、反対の例）予告を押すまで埋め込まないのは SAKAMOTO DAYS の /movie/ だけで、【推しの子】は top も各話も読み込み時に埋め込む。
- 作中の組織（事務所・局・学校）のサイトという体裁のページを1枚持つ（【推しの子】/talent/：所属6人・法人向けの問い合わせ）。見本1つ。
- 期ごとに URL の木を分け、ポータルで期を並べる（【推しの子】/Season1/〜/Season4/）。見本1つ。
- （攻殻機動隊で4つ目、反対の例）人物を1ページの中の切り替えだけにすると、1人を URL で指せない（攻殻機動隊：11人とも `/series/theghostintheshell` のまま、サムネは li で Tab も届かない）。
- （攻殻機動隊で4つ目、反対の例）予告の一覧を読み込み時に埋め込むサイトがまた1つ（攻殻機動隊：PC 1本・SP 5本）。押すまで作らないのは SAKAMOTO DAYS の /movie/ だけ。
- （攻殻機動隊で4つ目）見る・買う先を文字のリンクで並べるのは手本どおり（47本）だが、値段・発売日・最新作の行が無い。
- （ダンダダンで5つ目）予告を押すまで埋め込まないのは、ダンダダンの top（data-youtubeid、押す前の YouTube 0件）で2つ目。トップでもできる。ただしモーダルは Esc で閉じない。
- （ダンダダンで5つ目、反対の例）人物を1ページの切り替えだけにするサイトがまた1つ（17人とも /character/）。各話は1話1URL（/story/24-2/）なのに人物は無い。
- （チ。で6つ目、反対の例）人物を1ページのモーダルだけにするサイトがまた1つ（8人とも / のまま、一覧は div で Tab が届かず、Esc で閉じない）。各話は1話1URL（id=1〜25）で、ダンダダンと同じく各話と人物で割れた。
- （チ。で6つ目）配信を払い方で段に分けるのは3つ目（01 見放題 15・02 都度課金 6）。ダンダダン・【推しの子】と同じく、半分以上（21件中13件）がサービスのトップへ。
- （チ。で6つ目）円盤の値段・品番・発売日を文字で書くのは2つ目（￥38,500・ZMAZ-18481）。黒い札のラベル＋値の行が読みやすい。店のボタンの名前が3つとも同じ文なのは直す。
- （ダンダダンで5つ目）円盤は値段・品番・発売日を文字で、期ごとに URL（aniplex の 1st.html・2nd.html、巻に #package7）。【推しの子】の Blu-ray のページ（店のリンク0件）より進んでいるが、店10の行き先は5巻だけ。

- （ぼっち・ざ・ろっく！で7つ目）人物は1人1URL＋前後で一周（hitori.html 〜 ikuyo.html）。前後を付けたのは7サイトで初めて。ただし前後の矢印は名前が空、題は4人とも同じ。
- （ぼっち・ざ・ろっく！で7つ目）予告を押してから開くのは dialog の showModal が手本（Esc・src を外す・押したボタンへ戻る）。ただし同じページの背景に YouTube を読み込み時から流し、押す前に 1,373KB。
- （ぼっち・ざ・ろっく！で7つ目）値段を文字で書くのは3つ目（ムビチケ「各1,600円(税込)」、結束バンドの CD「4,070円（税抜価格3,700円）」）。店ごとの特典を店名のリンクで並べたのは初めて。

- （ガールズバンドクライで8つ目）人物は1人1URL（/cinema/character/nina/）・題も人名・前後で一周・顔の列で全員へ1手。前後を付けたのはぼっち・ざ・ろっく！に続き2つ目。前後の矢印に名前が無いのも同じ（17×23）。
- （ガールズバンドクライで8つ目）値段を文字で書くのは4つ目（ムビチケ 1,900円(税込)・受注期間を日・曜日・時刻まで）。売り切れた版も h2 で残す。ただし表を WordPress の pre に入れ monospace 10.5px。
- （ガールズバンドクライで8つ目、反対の例）トップの予告の YouTube を読み込み時に autoplay・controls=0 で流す（押す前 5,175KB）。【推しの子】・チ。・ぼっち・ざ・ろっく！と同じで、アニメの特設の多くが背景に流す。

- （ダンジョン飯で9つ目、チ。と2つで確かめた）題材の物の形を1つ決め、全ページの部品（章題・枠・ナビ）でくり返す（チ。：軌道の点つきの円、ダンジョン飯：赤の額縁と二重線＋渦の章題、下層の右端の縦のロゴ）。値（色・線・角の飾り）を表にしてから作る。
- （ダンジョン飯で9つ目、攻殻機動隊と2つで確かめた）初回だけのオープニングを cookie で覚えて2回目は飛ばす（攻殻機動隊 7.9s、ダンジョン飯 7〜8秒の灯りの輪）。どちらも reduce の分岐と飛ばすボタンが無いので、作るときは足し、1〜2秒に縮める。
- （ダンジョン飯で9つ目、反対の例）人物を1ページの切り替えだけにするサイトがまた1つ（21人とも /）。物語の各話も1ページの切り替えで、1話1URL も無い。
- （ダンジョン飯で9つ目）値段を文字で、税込と税抜を並べるのは5つ目（「42,900円（税抜：39,000円）」）。配信を見放題と都度課金で分けるのは4つ目、リンクがサービスのトップなのも同じ。

- （avatar.com で10個目）予告を押すまで埋め込まないのは、ぼっち・ざ・ろっく！・ダンダダン・SAKAMOTO DAYS に続いて4つ目（31本、押す前の iframe 0、押して +1,950KB）。閉じた後にカードへ戻さないのは直す。
- （avatar.com で10個目）人物は1人1URL（/pandorapedia/jake-sully）。人物を図鑑の項目の1つにし、前後の代わりに事実の欄と RELATED（21件）で隣へ行く形。
- （avatar.com で10個目、反対の例）買う先に値段を書かないのがまた1つ（BUY IT NOW の後ろ9店、デジタルとディスクを混ぜる）。値段を文字で書く5サイト（ぼっち・ガルクラ・ダンジョン飯 ほか）と比べて弱い。

- （鬼滅の刃で12個目）人物は `?chara=` で1人を指せる（SAKAMOTO DAYS の `?chara=taro` と同じ形。鬼滅の刃は pushState、`?chara=5` で直接開く）。人物を物語の区切りで分けるのは チ。（3時代）に続く2つ目で、鬼滅の刃は5編×3段（17・41・17人）。作るときは「区切りの札 → 立場の段 → 1人」の3手以内にし、選んだ1人を URL に残す。
- （鬼滅の刃で12個目）予告を押すまで埋め込まないのは top の最新映像（押すと +4,538KB）で5つ目。同じサイトの買うページ（劇場版の特設の映像商品）は iframe 3本を読み込み時に作り 13.79MB で、ガールズバンドクライ・【推しの子】と同じ反対の例。
- （鬼滅の刃で12個目）値段を税込と税抜と品番まで文字で書くのは6つ目（¥11,000（税抜価格 ¥10,000）／ANZX-18501～18504）。版のタブを URL（`?target=`）に残したのは、解剖したアニメのサイトで初めて。
- （鬼滅の刃で12個目）各話を1話1URL にし、あらすじとその話のスタッフを文字で（/story/detail/?ep=ep01&series=hashira）。ダンダダン・チ。（detail.php?id=1）に続く3つ目。
- （鬼滅の刃で12個目、攻殻機動隊・ダンジョン飯と3つで確かめた）初回だけのオープニングを Cookie で覚える（鬼滅の刃は7日）。3つとも reduce では止めない。真似るときは reduce で出さず、SKIP と Esc を付け、2〜3s に縮める。

- （Wallace & Gromit で13個目、反対の例）人物のページを持たないシリーズの公式がまた1つ（チ。・ダンジョン飯と同じく人物の URL なし。W&G は一覧も無く、声の出演は本文の1段落）。主役が少ない作品でも、悪役・新しい人物を紹介する場所がニュースだけになる。
- （Wallace & Gromit で13個目）作品ごとの色を、共通の部品の上に変数で上書きする（#theme-wandg の5色、部品は役の変数 --theme-* だけを見る）。1つのドメインで作品が増えても部品を作り直さない形。
- （Wallace & Gromit で13個目、反対の例）予告を読み込み時に埋め込むのがまた1つ（映画のページの YouTube、押す前 約 3.9MB）。トップの背景の動画は止められず、reduce でも流れる。

- （Bluey で14個目）題・ナビ・ボタン・札を自前の1書体で組む（Bluey：Hello Headline 400 だけで h1 61px〜ボタン 20px、本文だけ Open Sans）。作品の字を1つ決め、太さを1つにして大きさの段だけで分ける。見本1つ。
- （Bluey で14個目、SAKAMOTO DAYS の /movie/ に続き2つ目）人物のページの動画は絵の置き場だけ置き、押してから YouTube を字幕つきで埋め込む（押す前 0KB）。口ぐせの音も押してから。
- （Bluey で14個目）人物の詳細に「早見の札」を傾けて2枚重ね（−7° と +16°）、年は話の範囲つき（4 (S1-2) 5 (S2-3)）、別名は話の名前を添える。見本1つ。
- （Bluey で14個目）配信先は1つのボタンの下に行を開き、国でサーバーが中身を替える（data-country）。どの国の一覧かを書き、aria-expanded と Esc を足す。見本1つ。

- （ひらやすみで15個目）動きを「3コマ打ち」にそろえる：紙が落ちる・板が上がる・立ち絵が入るを keyframes 7つ・1s・steps(1)（1コマ約143ms）で作り、待機中は 6s の 72〜87% だけ揺らす（ひらやすみ：tp-nav-in・tp-cmodal-in・chp-stand-in・nwp-rise-kata・tp-ipola-kata）。reduce では最後のコマだけ見せる。見本1つ。
- （ひらやすみで15個目）部品を作中の紙ものにする：人物＝リングノートの方眼、お知らせ＝掲示板、メニューとコメント＝穴の並んだ手帳の紙、原作＝本棚、あらすじ＝マスキングテープのポラロイド＋「おまけ」のメモ。見本1つ（Wicked の紙のカードの輪は1種類だけ）。
- （ひらやすみで15個目）どのページにも「今日の舞台」の列：日付・舞台の座標の天気（5種）・時間帯で替わる5人の一言（microCMS に時間帯・天気・顔を持たせ、前の件を避ける）。取れないときは晴れと言い切らず空に。見本1つ。
- （ひらやすみで15個目）未発表の人物の枠を斜線の札で先に置く（7人＋3）。見本1つ。
- （ひらやすみで15個目）縦のホイールを横の帯に 1:1 で移し、810px の画板を scale(vh/810)、右端に章タブ8つ（いまの章は幅 60px）。帯の終わりの NEXT PAGE を越えると次のページへ。真似るなら ←→・PageUp/Down と、フォーカスを追う送りを足し、SP は縦の版を別に持つ（ひらやすみは SP 縦で「横にして」の札→90°回して本文 6.3px 相当）。見本1つ。
- （ひらやすみで15個目、ウマ娘・学園アイドルマスター・Bluey に続き）PV は押す前 0件、押して YouTube 23件・1,455KB、Esc で閉じて iframe を外す。背景の mp4 は 1,517KB で、区画が見えるまで paused。
- （ひらやすみで15個目）舞台の町とのコラボを縦の別ページに：企画ごとの札に期間・場所（住所＋施設名）・Google Map を帯の見出しで分ける（/suginami 6件）。終わった企画に印を付けるのを足す。見本1つ。

- （メダリストで17個目、攻殻機動隊・ダンジョン飯・鬼滅の刃に続き4つ目）初回だけの演出を Cookie で覚え、2回目は縮める（メダリスト：初回 s0〜s5 の5段で PC 7.6s・本予告のモーダルを自動で開く、2回目 vst は3段 2s・モーダルなし）。4つとも reduce の分岐なし。
- （メダリストで17個目）1人に2枚の立ち絵を持たせ、ボタン1つで入れ替える（CHANGE 77×95：衣装⇔私服）。SAKAMOTO DAYS の VISUAL CHANGE 1/3 に続いて2つ目。どちらも2枚目を最初に取る（押して通信0）ので、2枚目は押してから読む形にする。
- （メダリストで17個目）劇場版と TV を同じ型の2サイトにし、全ページの足元の2つのロゴで行き来する（いまを白で透かす）。ぼっち・ざ・ろっく！のフッターのバナー、ガールズバンドクライの最上段の帯に続いて3つ目。メダリストは TV のサイトのお知らせが 2026.9.8 で止まり、劇場版の分は劇場版だけに載る。
- （メダリストで17個目）セット品の値段に内訳を [ ] で添える（「7,750円（税込）［複製原画：6,050円（税込）＋前売券：1,700円］」）。値段を文字で書くのは7つ目。
- （メダリストで17個目、反対の例）トップの予告を読み込み時に埋め込むのがまた1つ（初回の自動モーダル・4,113KB）。ガールズバンドクライ・Wallace & Gromit に続く。

## 反面教師
- 和文の本文を画面比で縮め、SP で 16px を割る（SAKAMOTO DAYS：750px 基準で 12.48px）。
- 見出しの番号とメニューの番号を別の場所から出してずれる（SAKAMOTO DAYS：CHARACTER 04／05、ON AIR 07／06）。
- 第2期の ON AIR に配信のリンクが無く、第1期のページへの案内も無い（SAKAMOTO DAYS）。
- トップを開くだけで YouTube を取り無音で流す、止める手段なし（SAKAMOTO DAYS：controls:0）。
- 音なしを選んでも BGM 8,762KB を取る（Wicked）。
- PC で部屋に入る前に本番の 360° 写真 41〜46MB を取り始める（Wicked：world 74.4MB）。
- 輪・音・パスポート・地図の操作に名前が無い（Wicked）。
- おうちで観るが店のロゴの格子だけで、値段・版・年齢区分が無く、店のタイルに Tab が届かない（Wicked：12店とも div）。
- 動画の題名が無く、再生が div（Wicked：14本）。
- 言語の振り分けに失敗すると 500 の画面（Wicked：ja-JP で /）。
- トップを開くだけで YouTube（4,143KB 以上）を取り、無音で流し続ける（【推しの子】）。
- 全リンクに 200ms の幕を掛け、人物を替えるのに 2.4〜2.5秒（【推しの子】）。
- 配信のボタンの多くがサービスのトップへ行き、日付・最速の別が無い。Blu-ray のページに店のリンクが0件（【推しの子】）。
- 同じピンクが CSS に8通りの値（【推しの子】）。
- 買う・観るのページが新作に追いついていない（攻殻機動隊：2026年7月放送の TV アニメが /videogram・/streaming に0行）。
- 人物のサムネ・動画の一覧・メニューの開閉が li・href なしの a で、キーボードで1つも選べない（攻殻機動隊）。
- オープニングに飛ばすボタンが無く、reduce でも流す（攻殻機動隊：7.9s）。
- 店のリンクの名前が9本とも「SHOP」（攻殻機動隊 /videogram）。
- 見えないほど薄い砂嵐の mp4 2,914KB を全ページで取り、止められない（ダンダダン）。
- 配信28本のうち16本がサービスのトップへ、開始日なし（ダンダダン）。
- VISUAL CHANGE 8つ・メニューなど top の button 13個のうち11個に名前なし（ダンダダン）。
- 場面写真 1920×1080 を 1030×579 で出し、STORY が 13.80MB（ダンダダン）。
- 初回のオープニングの終わりを、画像の読み込みのあとに付けた ended の聞き手で待ち、画像が動画より遅いと白いまま止まる（チ。：ended 7.8s・画像 8.3〜8.8s、45秒以上・スクロール不可）。
- 飾りの字を動く WebP（4,169KB・150コマ）にして opacity .15 で全ページに置き、下層の重さの半分以上（チ。）。
- 発売・リリース後もトップの円盤・CD のサムネが「Now Printing」「Coming Soon」の仮画像のまま（チ。：BD は発売14か月後）。
- 円窓の YouTube を読み込み時から無音で流し、止める手段なし（チ。：押す前 4,662KB）。
- 初回の演出の間、スクロールを止める（ぼっち・ざ・ろっく！：PC 6.1s・SP 8.3s、reduce でも）。
- ニュース303件の本文を毎回 HTML に入れ（1,444KB）、一覧は href の無い a で Tab が届かない（ぼっち・ざ・ろっく！ /tv/news/）。
- 同じページで予告の重ねは dialog、コメントの重ねは div（Esc 不可）と、作りがそろっていない（ぼっち・ざ・ろっく！）。
- CSS・JS の URL に秒の時刻を付け、画像は no-cache で、ページを移るたびにまた取る（ぼっち・ざ・ろっく！）。
- 公開日を KV の絵の中だけに書き、alt を空にする（ガールズバンドクライ：「2027年5月21日(金)公開!」は PC の3画面目、文字は meta だけ）。
- 自前の JS・CSS の ?ver= をページごとに違う数にし、ページを移るたびに同じファイルを取り直す（ガールズバンドクライ：5ページで 3745677〜9142355）。
- 見えている1話・1人のために、24話の場面・21人の立ち絵・キャストの写真を全部取り、トップが 55.41MB（ダンジョン飯）。
- hash で1件を開く仕組みがあるのに、押しても hash を書かず、共有できない（ダンジョン飯：#Ms14・#BD3）。
- トップのニュース5件のために news.html（395KB）を丸ごと AJAX で取る（ダンジョン飯）。
- 上映を終えて配信に移っても、ナビの2番目に TICKET を残し、日付に年の無い前売券の表を終了の印なしで出す。配信のページは1行とボタン1つ（チェンソーマン レゼ篇）。
- KV のサムネ 90×126 に本番の KV の 2048px の JPEG を使う（チェンソーマン レゼ篇：3枚 1,131KB）。
- 開幕 13.2s・地の色の10秒の巡回・KV の自動送りが reduce でも止まらない（鬼滅の刃：CSS・JS に prefers-reduced-motion 0件）。
- 地の色を巡回させ、その中の1色で白い字が 4.43:1、金の字が 2.45:1 に落ちる（鬼滅の刃：刀鍛冶の里編 #667b85）。
- 店のボタン37個の字が全部「購入する」で、店の名前はボタンの外（鬼滅の刃 映像商品）。
- ニュースの行に中身の無い a を重ね、リンクの名前が無い（鬼滅の刃：`<a href="./?id=71880"></a>`）。
- SP で html を 3.125vw にし、本文が 12.19px（鬼滅の刃：inspect で 13px 未満 40%）。
- ページの頭の白い題を黄 #f7ab1f に置き 1.94:1（Wallace & Gromit：映画・歴史・ニュースの h1 140px）。大きな題でも 3:1 を割る。題を黒（10.80:1）にする。
- ニュースの絞り込みも商品の色の選択も URL に残らない（Wallace & Gromit：/latest-news/ のまま、ストアは /Oat/ のまま）。
- 世界観の門の文とボタンを canvas の絵にし、h1 0・読み上げ0（Gorillaz Kong Studios）。文とボタンは HTML で canvas の上に重ねる。
- ツアーの日程（2027年インド）の隣に、終わった日程のポスター（Latin America Tour 2026）を残す（Gorillaz /tour）。
- 品の横送りの a の中が alt="" の img だけで名前なし、見えない札にも Tab が入る（Gorillaz：14本）。
- 放送日・配信を KV の画像にし、画像を差し替えたのに alt は前の告知のまま（ひらやすみ：画面「2027年1月9日(土)より…毎週土曜夜11時45分」、alt「2027年1月より…放送予定！」）。日時は文字で書く。
- 横に流れる帯がキーボードで動かず、Tab が画面外へ行っても帯が追わない（ひらやすみ トップ）。
- SP の縦持ちで「横にして」の札を出し、押すと帯ごと 90°回して本文が 6.3px 相当（ひらやすみ：4ページ）。
- 「今日」の初期値をサーバーの HTML に「1 月 / 1 日 晴れ」と書き、天気が取れないと「はれ」（ひらやすみ）。
- 開発用の調整パネル dat.gui を全ページで読む（ひらやすみ）。
- PC の縦長の KV（1440×2055）の下の方にロゴと公開日を置き、画面 900px の中に題名も日付も入らない（メダリスト：ロゴ y1598・日付 y1901。SP は入る）。ロゴと日付は画面の下の端から 10% 以内に。
- いまのタブを明るい青緑の地に白い字にして 2.15:1、リンクと日付を金 #c79c07 にして 2.57:1（メダリスト：TICKET・MOVIE・NEWS）。
- 星と円の無限の動き（2s・5s）を reduce でも止めない（メダリスト：CSS に prefers-reduced-motion 0 か所）。
