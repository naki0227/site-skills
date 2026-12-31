# 家庭用・PCゲーム（据え置き・携帯機・PC のゲーム）

## この下位タイプで特に見ること
対応機種ごとの購入導線、体験版、DLC・特典、版（通常・限定・デジタル）ごとの同梱物、店舗特典

## 見本の実測

### 『Pokémon LEGENDS Z-A』公式（https://www.pokemon.co.jp/ex/legends_z-a/ja/ ・2026-10-24 解剖、発売後約1年）
- **最初の画面**：描き下ろしキービジュアル。PC はロゴ中央上、左の縦帯に「好評発売中！」「購入はこちら！」「オールインワン版 予約受付中！」「予約はこちら！」とトレーラーのサムネ。左上に対応機種ロゴ（Switch 2 / Switch）。発売日は出さず「好評発売中！」のみ。SP はキャッチ→絵→ロゴ→購入ボタンで1画面目に購入が入る。購入ボタンの行き先はストア1つ（ポケモンセンターオンラインの検索結果、別タブ）。右下に追加コンテンツのバナー（×で消せるが、消した状態は保存しない）。
- **トップの作り**：仮想スクロール（`loop:true, speed:.45`、ページの高さは 900px 固定、中身を transform で動かす）。区画は KV→News→舞台→遊び方→メガシンカ→ポケモン→登場人物→商品・特典→KV に戻る。商品・特典はおよそ 18,100px 先。
- **動画**：`<video muted loop playsinline>` 2本（`autoplay` 属性なし、見えている区画だけ JS で再生）。ただし2本とも読み込み時に取得し PC 6.1MB。トレーラーは `<button data-vid>` を押した時に `youtube.com/iframe_api` を差し込み、`autoplay:1, rel:0` でモーダル再生、閉じると一時停止。
- **キャラクター**：3グループ（5人・2人・14人＝21人）。一覧は PC 3列（カード幅385px）／SP 2列。1人ずつ別ページ（`/characters/250227_02/`、番号は公開日）。詳細は立ち絵→名前（h1）→紹介文1段落→ゲーム画面2枚。ボイス・声優表記なし、前後の人物へのリンクなし。
- **ナビ**：右上に固定の五角形メニュー（PC 85px／SP 49px）、8項目＋言語＋権利表記。下層ページ末尾に同じ7項目のボタン列。ボタンは内部＝矢印、外部＝窓アイコン。
- **ニュース**：67件を5タブ（すべて67／ゲーム情報27／ニュース18／動画15／キャンペーン7、件数をタブに表示）。最初12件、「もっと見る」で12件ずつ。タブで URL の `#movie` などが変わる。動画カードはその場でモーダル再生。
- **買う**：商品5枚（PC 2列／SP 1列）＋特典5枚（PC 4列／SP 1列）。商品カードは全部1つの詳細ページの `#anc01〜04` へ。詳細は定義リスト（タイトル・発売日・予約開始日・希望小売価格・発売・販売・企画開発・対応機種・ジャンル・プレイ人数・通信機能・販売形態・対応言語・CERO）。価格はパッケージ 7,128円／8,128円（Switch 2 Edition）、DL 7,100円／8,100円、オールインワン版 11,128円。終了品は赤字で「生産を終了しました」。買う場所はボタンではなく店名リスト（ダウンロードカード 16チェーン、ダウンロード番号 3商品×6ショップ）。
- **表記**：CERO（A）は商品詳細の仕様表だけ。権利表記は下層フッターとトップのメニュー内。言語は ja／簡体／繁体の3つ（`hreflang`＋`aria-label`）。JSON-LD なし。
- **安全と重さ**：`prefers-reduced-motion` の扱いなし（CSS・JS とも。reduce を指定しても動きは同じ）。トップ PC 32.95MB／SP 32.67MB（WebP 25.1MB・連番画像160枚、MP4 6.1MB）。下層 PC 2.25〜5.81MB、うち Google Fonts の Noto Sans JP の CSS が毎ページ約560KB。SP の横スクロールなし。

### 『ペルソナ３ リロード』公式（https://p3re.jp/ ・2026-10-28 解剖、2024-02-02 発売・Switch 2 版も発売中。歩いた5ページ：/・/expansion/・/switch2/・p-ch.jp/news/titles/p3r/・/stores/）
- **枠**：トップは高さ 21,166px（SP 28,001px・750px 組み）の1ページに、ローディング → ポップアップ → fv → トレーラー → 版のタブと ○×表 → 特典 → DLC → 物語 → 人物 → SPEC。購入（y=1,139）が物語（y=5,653）より先。jQuery＋GSAP ScrollTrigger＋slick＋Fancybox 3。`<meta name="viewport" content="width=750">` で SP は 0.52 倍に縮める（20px 指定の本文が実寸 10.4px）。ニュースはシリーズ全体の別サイト（ペルソナチャンネル）。
- **最初の画面**：白い地のローディング（「Memento Mori」＋SVG の波4枚、3s・5.5s・13s・20s）が PC 6.4〜6.6秒、SP 6.3秒。消えると動画のキービジュアル（`fv_movie1` 1回→`fv_movie2` loop、muted・`preload="auto"`・JS で再生）。PC はロゴ中央右 303×211、左上に細いセリフの「PERSONA3 RELOAD / NOW ON SALE」、右下に賞のバッジ 100×103 とバナー 150×87 を4つ。発売日・機種・価格は無い。ローディングの 1.8秒後に Switch 2 版の告知 1280×790（閉じる 60×63、href なしの a）を毎回出す（localStorage・cookie の読み書きなし）。
- **トレーラー**：fv 直下の帯 1440×240「PLAY TRAILER →」に YouTube 14本（Fancybox、URL に `#pv-1`）。帯の背景に読み込み時から `youtube-nocookie.com/embed`（enablejsapi）の iframe を入れ、押す前に 1,102KB＋サムネ 395KB。
- **キャラクター**：13人（S.E.E.S. 10＋STREGA 3）。PC は区画を固定し、縦 約11,200px で横 −10,480px 送る。真ん中の人に合わせて地の色 `.chara.bgN` を替える（11色。Hero #86edfc・Yukari #fc93ff … STREGA #93cc96）。選ばれていない人は単色の `_off` 画像。カードは href の無い `a` で、押すとモーダル（88ms・0KB）：立ち絵 547×900＋縦書きの英名、名前 39px 700 字間 3px → CV（Syncopate 14px）→ PROFILE → 紹介 17px／32.3px → 動画1＋画像5。詳細の波の色は一覧の色と同じか RGB で4暗い。CHANGE VISUAL 236×61（制服⇔戦闘服、0KB）。URL・前後の矢印・Esc は無い。/switch2/ は 72×41 のサムネ10個（`li`）で同じ枠を切り替える。
- **ナビ**：top の PC ヘッダーは固定しない（absolute）、6項目は base64 の画像。SP は右上に固定の三角 162×162「MENU」。特設は「購入はこちら」を固定：/expansion/ 右上 300×97 → `#purchase`、/switch2/ 右下 257×51 → `#product`。top.css で `a` の outline を消している。
- **買う**：「BUY NOW!」の下にタブ2つ（パッケージ版／ダウンロード版、640×60、選択中 #1d384a に白＋16px の三角、他 #eee）。パッケージ4版（豪華版 17,380円・Dショップ限定2種・通常版 9,680円）、DL 3版（プレミアム 13,728円・デラックス 10,406円・通常 7,678円）。同梱物は開閉リストと 4版×6品の ○×表（ul と背景の絵）。値段8つは base64 の画像で alt 空。DL は版ごとに XBOX・Windows・PS・STEAM の4ボタン（295×55）。パッケージは /stores/：PS5／PS4 のタブ（MixItUp）で26店ずつ、店舗オリジナル特典と「豪華版」「通常版」のボタン。店へのリンク117個すべて alt 空の画像だけで名前が無い。/switch2/ は値段が文字で、タブは button。
- **表記**：CERO C はフッターの SPEC（タイトル・発売日・レーティング・ジャンル・価格・プレイ人数・対応機種の7項目、文字）だけ。/stores/・/expansion/ は0件。権利は「©ATLUS ©SEGA」＋機種の商標4行。言語は JA・EN・TC・SC・KO と、FR〜ES の4つが同じ1ページ。JSON-LD は0件、見出しは SVG・画像で top の h1〜h3 のうち13個が空。
- **安全と重さ**：`prefers-reduced-motion` は5ページの CSS・JS に0件、reduce でもローディング・動画・横送りが同じ。measure.js：top PC 36.99／SP 37.08MB（mp4 9,335KB＝PC 用と SP 用の4本とも、Noto Sans JP の OTF 2本 8,970KB、WebP 8,899KB、HTML 1,111KB のうち base64 約955KB）、/expansion/ 25.22／29.29MB、/switch2/ 27.40／26.63MB（LINE Seed JP の OTF 7,803KB＋Material Symbols 3,912KB）、ニュース 6.42／6.45MB、/stores/ 10.23MB（88% がフォント）。

### 『Clair Obscur: Expedition 33』公式（https://www.expedition33.com/ ・2026-11-02 解剖、2025-04-24 発売・海外。歩いた5ページ：/・/overview・/overview/characters・/latest-news・/collectors-edition）
- **枠**：Wix（Studio）の5ページ。専用の購入ページは無く（/buy は 404）、店はヘッダーの Out Now と機種の帯。地 #000、文字は白と金 #ECCFA3（14.02:1）、ナビ #EDCD9D。見出しは全部 Trajan Pro の大文字を « » で挟む。本文 IM FELL Double Pica 18.5px、紹介・日付は Palatino Linotype Italic、機種・タブは Portmanteau（5書体とも Wix にあげた woff2、太さは 400 だけ）。
- **最初の画面**：絵の具のかすれの縁で切り抜いた無音のループ動画（1080p、`autoplay muted loop preload="auto"`、poster なし）の中央上にロゴ、下に « Tomorrow Comes »＋AVAILABLE NOW（Portmanteau 34.5px）。直下 y=828 に機種4つのリンク（234×91、新しいタブ）。発売日は出さない。SP は機種のロゴ4つが1画面目に入る。PC は Cookie の帯 64px が機種の帯にかぶる。
- **動画**：top は2本とも読み込み時に取る（最初の画面 8,321KB、Launch Trailer の背景 9,126KB は `preload="none"` でも autoplay）。トレーラーは金の線の菱形（div、aria-label「… Play video」）を押して `iframe_api` → `autoplay=1&mute=1&controls=1&loop=1`、押す前の YouTube の通信 0。reduce では top の動画が paused・0.0s（ただし 8.5MB は取る）。
- **キャラクター**：8人を1ページの `role="tab"`（div、aria-selected・aria-controls）で。高さ 30px・角丸 50px・Portmanteau 14.25px、選んでいない札は #ECCFA3 の地に黒、選んだ札は地を抜いて白。roving tabindex（選んだ札 0・他 −1）で、→ はフォーカスだけ移す。切り替え PC 60〜148ms・57〜81KB／SP 50〜151ms・6〜8KB。URL は変わらず、前後のリンク・声優表記は無い。中身は « 名前 »（Trajan 42.6px）→ 紹介3段落（Palatino 斜体 18.5px）→ CHARACTER TRAILER（YouTube へ）・COSPLAY GUIDE → 立ち絵 648×587。
- **ナビ**：高さ 56px の固定（地は透明）、IM FELL 15px の7項目＋右端の Out Now だけ 20px 斜体で札の絵の上（132×56）。Out Now はリンク（/linkhub）＋ `button aria-label="More Out Now pages" aria-expanded` で、ホバーで Steam・Xbox・PlayStation・Epic（各 100×41、新しいタブ）。SP は 22×22 のメニューボタン。
- **買う**：/collectors-edition に4版（Standard Game・Digital Deluxe・Lumiere Edition・Collector's Edition〔Sold Out〕）×6品の比較。PC は1枚の画像（`SKU_Matrix.png`、alt はファイル名）、SP は button 4つ（362×46、aria-expanded、1つだけ開く、288ms）。値段は5ページで0件、このページの本文に店のボタンは無い。地域ごとの販売元を文で（米国は限定2版が GameStop だけ、欧州の Collector's は Laced Records だけ、日本は SEGA の通常版だけ）。注記は PC 10.27px／SP 8px。
- **表記**：ESRB M をフッターの画像 168×112（元は 108×48、alt「Jpeg V1.jpg」、リンクなし）で全ページに。文字の年齢区分は0件。権利は PC 13.86px／SP 9px（Privacy Policy は SP 6px）。hreflang は en-us と x-default だけ。h1 は5ページとも0。
- **重さ**：measure.js：top PC 41.55／SP 35.41MB（mp4 17,448KB、JS 11,215KB、JSON 5,857KB、HTML 2,813KB はインラインの CSS 1,339KB を含む）、world 20.02MB、chara 13.91MB、news 13.55MB、buy 9.08MB。Typeform の renderer 1,603KB を top・world・chara で毎回。画像は Wix の変換で AVIF。

### 『Baldur's Gate 3』公式（https://baldursgate3.game/ ・2026-11-06 解剖、2023 年発売・海外〔Larian Studios〕。歩いた5ページ：/・/about・/news・/news/hotfix-36-now-live_149・/merch。人物と購入は top の区画で独立したページなし）
- **最初の画面**：`<video autoplay muted loop playsinline preload="metadata">` の全面（PC 1440×855）。`Homepage_All_2.mp4` 19,163,715B を読み込み 9.1 秒（SP 10.0 秒）から取る。評の一文（GameSpot）は動画に焼き込みで文字なし。その下に再生の輪 137×137 → h1「It's party time!」48.9px（SP 38px）→ 菱形の角の Get it now 246×58 → 「AVAILABLE NOW」13px・字間 3px → 機種のロゴ5つ（Steam・GOG・PS5 Pro Enhanced・Xbox Series X|S・Windows、y 745〜751）→ Deluxe edition。発売日は書かない。ヘッダー右に Buy now 144×58（SP はカートの絵 80×58）。
- **トップの作り**：1枚に11区画（PC 12,133px）。Hero → Awards（受賞の画像22個）→ Origins（人物7人）→ 種族11・職業12 → Buy Now（y=3,332）→ Merch → News → Fanart 17枚 → Media → FAQ（機種・PC と Mac の必要環境・課金なし）→ フッター。
- **動画**：トレーラーは `<a href="#" class="play">` を押して `youtube.com/embed/XuCfkgaaa08` の iframe をモーダルに作る。押す前の YouTube 0件、押して3秒で 1,155KB。モーダルは Esc で閉じず、閉じるは `div.modal-close` 20×24（名前なし・Tab 不可）、開いてもフォーカスは押した a のまま。/about は区画ごとの mp4 7本がすべて autoplay muted loop で 88,269KB（同じ 12,396KB を2回）。
- **キャラクター**：7人を top の1区画で。PC は右の縦の列（Swiper、タイル約160×200、`swiper-slide` は role=group・aria-label「1 / 7」・tabindex −1）、SP は上の横の列。左に肩書き 13px・名前 h2 54.8px（SP 58px、135deg #fff→#fbcea0 66% のグラデーションの字）・紹介文 Gothic A1 14.99px／行 1.444・白 70%、その下に金の枠の札（Class・Race・Subrace の絵つき3つ＋Skill Proficiencies・Languages・Background）。文の入れ替えは opacity .4s、押して 35ms（矢印 80ms）、追加の通信 0KB。上下の矢印は `a href="#"` 17×32 で名前なし。URL は `/` のままで1人を指せない。声優・ボイスなし。
- **ナビ**：`nav.menu` は position:fixed で地が無く、下がると金の字が本文の絵に重なる。項目は About（中に「Subpage 1〜4」の `href="#"` が残り Tab で止まる）・News & Updates・Press（`href="#"`）・Support・Merch・Mods・More。SP は `div.mobile-menu` 42×75（button でない・名前なし）で SITEMAP の開閉9項目。フォーカスは `a:focus{outline:0}` で Tab の40手とも枠なし。
- **買う**：版3つ（Standard・Digital Deluxe・Physical Deluxe、200×66）を押すと 92ms で箱の絵・説明・同梱物（1行・6行・9行）・機種のボタンの行き先が替わる。Standard と Digital Deluxe は Steam・GOG・PS Store・Xbox・Windows の5つ（Windows は Xbox と同じ URL）、Physical Deluxe は PC・PS5・Xbox の3つで行き先は地域の Larian の店（`${region.hostname}`、この環境は eu.merch.larian.com）。版のボタンは href の無い `a` で Tab が届かない。機種のボタンは SVG だけで名前なし。値段は top に0件（/merch に Deluxe €79.99 だけ）。Digital Deluxe の同梱物の1行目は Steam を選んでも「Baldur's Gate 3 for PS5™ - Base Game」。フッターの `#buy-standard`・`#buy-dde`・`#buy-de` で版を選んだ状態に飛べる。
- **ニュース**：/news は最新1件の大きな帯 → 検索・Hotfix／Patch・LATEST／OLDEST → 9枚の格子 → 11ページ。開くと URL が `?query=&order=az&categories=&page=1` になり、Hotfix で 148ms・`categories=1`。日付は英字 13px・字間 3px で `time` 0個、題は2行で切る。
- **表記**：年齢区分はフッターだけに地域別4つ（ESRB US/Canada 181×86・PEGI Europe・USK Germany・ACB Australia / New Zealand、各 86×86）で、img に alt なし・地域名は下の文字。権利表記は Larian と Wizards of the Coast の2社。言語の切り替えは歩いたページに無い。
- **安全と重さ**：CSS（412KB）に `prefers-reduced-motion` 0件、reduce でも最初の画面の mp4 は再生。top PC 47.26MB（measure.js、mp4 は別に 18.3MB）／SP 57.86MB、/about 94.92MB、/news 19.89MB、/merch 5.24MB。ニュースの絵が PNG で 2,565〜3,591KB、SP は PC 用と SP 用の両方を取る（cmsapi.larian.com PC 10件 14,516KB → SP 19件 25,441KB）。SP は top・news・article が幅 481px で横にはみ出し、/about は PC でも 1,489px。h1 は About・News・ニュース1件で0。/merch に CMS の空欄「[Missing Label]」が5か所。
- **文字と色**：題は QuadraatOffcPro Demibold の大文字、本文は Gothic A1。大きさは 970〜1920px で伸びる clamp の7段（14–16〜48–60）。色は #fff 83・#000 63・#b1906a 39・#fbcea0 36・#c19976 17（#fbcea0／#000 14.44、#c19976／#000 8.09）。Cookie の帯のボタンは白／#c19976 で 2.60。

### 『Sea of Stars』公式（https://seaofstarsgame.co/ ・2026-11-13 解剖、2023 年発売・海外〔Sabotage Studio、カナダ〕・最後の無料更新 Sunset Edition 配信後。歩いた4ページ：/・/throes-of-the-watchmaker-dlc/・compendium.seaofstarsgame.co/valere・/faq/。ニュースの一覧と購入の専用ページは無い）
- **枠**：WordPress＋jQuery＋Barba.js（PJAX）。地は砂の紙 #fffaf4 と夜空 #082136 の2枚を破れた紙の縁で交互に。見出し orpheuspro・本文 neusa-next-std-condensed（Adobe Fonts）。h1 は top・DLC・図鑑で 0（FAQ だけ）。
- **最初の画面**：キービジュアル 1920×1000 を x=−240・y=−100 にはみ出させ、ロゴ 520×170 を y=660、リボン「SUNSET EDITION」は #ffb561→#ff5bd3。ナビ 1306×90（y=16）は下へ送ると −90px に隠れる。発売日・値段 0。音は鳴らない。
- **下端の固定の帯**：全4ページで同じ。PC 1090×70（y=830・z 997）に、左は 18 曲の音楽プレーヤー（再生 50×50、押して mp3 3,480KB）、右は Steam・eShop・PS Store・Xbox ＋ App Store・Google Play の 54×54 を6つ（`aria-label` 付き・新しいタブ）。SP 390×58 はストアだけ。PJAX なのでページを移っても曲が止まらず、DLC のページでは曲目が DLC の曲に替わる。
- **動画**：区画の mp4 7本（`autoplay muted loop preload="auto"`）を読み込み後 5.9〜7.8s で全部取る（PC 16,095KB、SP は7本とも再生して mp4 23,033KB＋webm 1,396KB）。トレーラーは `a.magnific-video`（href は YouTube の watch）で、押す前の YouTube 0件 → 押して 100ms（SP 131ms）で embed、PC 1,406KB。重ねの × は 44×44・Esc で閉じ、閉じると押した a へ戻る（role・aria-modal なし）。
- **世界観のしくみ**：Dynamic Lighting は直径 566px の輪に 250×250 の PNG 99 コマ（3,399KB）を重ね、50×50 のつまみの角度から `Math.floor(角度/360×99)` 番目を出す（jQuery UI rotatable、絵は 500×500 に `crisp-edges`）。つまみは div で Tab・矢印キー不可。
- **キャラクター**：top は6人のタブ（button 150×146、中はドット絵の img で alt 空＝名前なし）、押して PC 73ms・SP 166ms、通信 0、URL は `/` のまま。詳細は名前 52px 700 字間 1px #524e47、肩書き 18px 字間 7px 大文字 #b8af9d（2.10:1）、本文 16px／31.04px。図鑑 Compendium（Vue）は 33件（人物 18・敵 15）を JSON 1つ（9KB）から1件1URL（`/garl`、題「Compendium - Garl」）、押して 21〜23ms・1,085KB。ただし replaceState なので戻るでサイトの外へ、知らない名前は `/valere` へ、顔の列は `li`／`div`（tabindex −1）。SNS の登録者 1,000〜80,000 人ごとに1件ずつ解けた。BGM（ogg 68KB）は押して鳴り、YouTube を再生すると止める。
- **DLC**：悪役の札はトランプの形（4:5、角 14px）で、hover で rotateY(180deg) .5s ease・translateZ 50px、裏は webm（7本 5,478KB を読み込み時に）。
- **買う**：値段 0件。ストアは下端の帯、グッズは top の6タブ（180×50、Plush・Mobile・Art Books・Physical・Soundtrack・Wallpapers、role なし）で「Buy on Fangamer」「Buy on iam8bit」「Buy on 3dtotal」の店名入りボタン。機種9つは FAQ の1問目の文だけ（GOG・Switch 2 は帯に無い）。図鑑の下は発売後も「Wishlist on Steam／PS Store／eShop」。
- **表記**：ESRB E10+ の画像を top に5か所（What's New の動画3つと受賞のリールの隅に 134×68、フッター 158×80）、alt「ESRB Rating: Everyone 10+ with Fantasy Violence, Mild Blood and Mild Language」。英語だけ。
- **お知らせ**：一覧なし。top の What's New 3枚（日付なし、題は SVG で `<title>` がファイル名）と、FAQ の最後の問いに更新3つを年つきで（2024・2025年5月・2026、「これ以上の更新は予定なし」）。
- **安全と重さ**：reduce は Bootstrap の既定 17件だけ（雲 110s・55s・動画・札は止まらない）。Tab の14手とも outline none。scroll のたびに全 `.scroll-appear` を計算。measure.js：top PC 32.22／SP 39.23MB（mp4 16,095KB、受賞の PNG 18枚 6,223KB、遊び方の PNG 20枚 4,891KB）、DLC 15.66／17.90MB、図鑑 2.82／2.76MB、FAQ 3.28／3.60MB。

### 『Cyberpunk 2077』公式（https://www.cyberpunk.net/us/en/ ・2026-11-18 解剖、2020 年発売・海外〔CD PROJEKT RED、ポーランド〕・拡張 Phantom Liberty 2023 年・無料更新 2.5 配信後。歩いた5ページ：/us/en/・/us/en/cyberpunk-2077・/us/en/phantom-liberty・/en/news/・/us/en/buy）
- **枠**：自前の webpack＋Swiper。地 #000、主の黄 #fcee0a（CSS で 186回）、水色 #00f0ff（109回）、拡張の調書だけ赤 #fc012a。書体は自前の Refinery-25（h1・h2）と Blender Pro Book／Bold（本文・ボタン）。全部の部品が「角を落とした形」：ボタン cp-btn（高さ 48px・最小幅 232px、左右 20px の SVG border-image で左に切り欠き・右下を落とす）、ナビ（`clip-path:polygon(16px 0,100% 0,100% 30px,calc(100% - 18px) 48px,…)`）、タブ枠、購入の札。title は4ページ同じ文、chara・buy は h1 なし、JSON-LD 0件。
- **最初の画面**：右半分に人物のキービジュアルを少し動かした webm（1920×1080、903KB、`autoplay muted loop`、poster あり）、左の列に上からプレスの評3つ（月桂樹の枠 254×64、y=119）→ h1 88px／0.9 の大文字3行（x=191）→ BUY NOW・WATCH TRAILER（232×48）→ 機種のロゴ8つ（高さ 32px、2段）。発売日・値段は無い。ナビは右上 760×40、右端の BUY NOW 140×38 は top・chara で #fcee0a、world で #00f0ff。下へ行ってもナビは上から 36px に残る。SP は h1 32px の白を動画の上に、ボタン縦2つ。
- **動画**：予告は YouTube の watch へのリンク（target=_blank）で、ページに埋め込みなし＝押す前の YouTube 0件。拡張の KV は webm 2,915KB。world のタロットの区画の webm 392KB は止まったまま読み込み時に取る。MEDIA の区画は「inappropriate for minors」の幕と OK（押すと大人と認めた扱い。押していない）。
- **キャラクター**：world は黄の面に6人の立ち絵（各 240×540）を横一列、名前の札（180〜230×48）を押すとその場で `.expanded` が付き、350ms で名前 44px・文 22px 700 が開く。拡張は赤の面に5人の「調書」：文の中の固有名に白い帯（`::after` #e6e9e9、`skewY(-15deg) rotate(15deg)`、幅 104%・高さ 1.2em）、下に AUTHORIZED BY／DATE の空欄（14px・字間 .1em・白 40%）、閉じる札は CLOSE THE DOSSIER。札はどちらも `div`（tabIndex −1）で Tab が届かず、Esc で閉じず、URL は変わらない。声・声優なし。
- **世界観**：world の5つのタブ（What’s New・Story・Night City・Gameplay・Phantom Liberty、高さ 46px）で横に 0.3s ease、選んだタブの地を #fcee0a に（押して 134ms）。先頭は最新の無料更新の告知。タブは `li`（PC は JS のあと tabIndex −1、aria-current は付け替わらない）。
- **ニュース**：最初に17件（最新1を大きく・黄の面に1＋6・暗い面に9）、全カードに「29.10.2026」の日付。LOAD MORE NEWS は `span` で、押して9件足す（URL は変わらない）。絵は PNG（1440 幅を 373px で 1,385KB）。カードのホバーで glitch（clip-path の帯を 2s linear infinite alternate、±5px）。
- **買う**：赤い札「DISCOUNTS UP TO -50%」→ SELECT GAME（Ultimate・Phantom Liberty・本編の3つ、467×262、`div` で Tab 不可。拡張の下に「本編が要る」1行）→ SELECT PLATFORM（Ultimate は5機種、本編は6機種。200×52 の button だが機種のロゴが背景の絵で名前なし、PS5 は角の札「-50%」が名前になる）→ Digital／Retail → 店（200×52 の a、alt は店名、新しいタブ）。押して 58ms。店のデータは `storeData` をページに直書きで、4版×機種×形の70行（売り切れ16行は URL なし）。値段の項目は無く、5ページで値段0件。何を選んでも URL は `/us/en/buy`。国の切り替え53か国。
- **表記**：ESRB M はフッターの `div` の背景の絵だけ（文字・alt なし）。16言語、URL は `/us/ja/` のように国／言語。
- **安全と重さ**：`prefers-reduced-motion` 0件、reduce でも KV の動画は再生。news 以外の4ページにニュースレターの欄と reCAPTCHA があり、`recaptcha__ja.js` 846KB を4回＝3,384KB（buy 5.53MB の 61%）。measure.js：top PC 8.56／SP 7.65MB、world 10.29／10.70MB、chara 10.59／10.37MB、news 4.85／4.63MB、buy 5.53／5.53MB。

### 『FINAL FANTASY VII REBIRTH』公式（https://www.jp.square-enix.com/ffvii_rebirth/ ・2026-11-21 解剖、PS5 2024-02-29・Steam／Epic 2025-01-23・Switch 2／Xbox／Windows 2026-06-03 発売・国内〔スクウェア・エニックス〕。歩いた5ページ：/・/about/・/character/・/character/tifa.html・/news/。購入は top の #products で独立したページなし）
- **枠**：自前の HTML＋Swiper・swup（ページ移り）・Magnific Popup・PhotoSwipe（vendor.js 371KB）。地 #000、紺 #002343・#10305e の箱、水色 #268dac・#439bb5 の枠、赤 #850303・#a40000。書体は Google Fonts の M PLUS 1p（6太さ）・Noto Sans JP（4）・Oswald（3）を1本の CSS（1,119KB・@font-face 1,267）で全ページ。大きさは全部 vw（PC は 1920 幅基準で 1440 では 13.5px、SP は 375 基準で 390 では 11.44px）。
- **最初の画面**：最上段に会社のヘッダー 35px と3部作の帯 73px（EPISODE 1 緑・2 赤・3 青、1作 480×34）。静止画のキービジュアル 1440×951 の中央上にロゴ 452×252、右下に機種の行＋AVAILABLE NOW（画像 347×128）→ #a40000 の丸「ご購入はこちら」368×30 → 体験版の箱 413×139（Switch 2・Xbox の2ボタン）を縦に積む。ローディング PC 8.0秒・SP 5.2秒。
- **動画**：背景の video 9本（muted loop playsinline preload="metadata"、poster なし、見えたら再生）。9本とも読み込みから約10秒で取りに行き、SP は 38,546KB。予告は YouTube の watch へのリンクを押すと 150ms で embed の iframe（押す前 0件）、閉じるは 45×45 の名前の無い div（Esc は効く）。
- **物語**：トップに背景動画＋物語の一文の画像＋言葉の札4つ（#神羅カンパニー など、li）。押すと説明の画像が opacity 0→1（.23s）。ABOUT は3部作の中の位置（1作目→2作目→3作目）と各作の説明で、本文の文字 41字に対し alt 1,295字。
- **キャラクター**：16人を「神羅に対抗する仲間たち（9）」「世界を支配する神羅カンパニー（神羅を統べる者1・タークス4・ソルジャー2）」の陣営→小見出しで、1人1URL（/character/tifa.html）。顔の札は 31.5×31.5、swup で押して 650ms。名前 M PLUS 1p 300 28.5px（-.05em）、英名 Oswald 12px、「Voice Cast」の赤い札、台詞と武器の説明は画像。人物相関図は「ネタバレ要素を含みます。閲覧をされますか？」→「開く／閉じる」を挟む。
- **ナビ**：PC は下端に固定 1440×60 の二重枠のボタン6つ（150×45、外の左右 .26vw #268dac・内 1px・四隅の十字、ホバー scale(1.06) 下を軸に .1s）。SP は右上 42×42 の三本線。今のページは li.--current。
- **買う**：機種4つ（Switch 2・Xbox/Windows・PS5・PC）→ その機種で出ている版だけ（Switch 2 3・Xbox 2・PS5 6・PC 3、出ない版は width 0）→ 値段と店。値段は会社共通の `/pricelist/api/public/product/36`（23件の {id,skuName,price}）から文字で入れる：通常 6,578円、Digital Deluxe 8,201円（Nintendo・Xbox）／8,140円（PS・Steam・Epic）、PS5 Deluxe 15,800円・Collector's 49,800円・アップグレード 1,624円。パッケージは e-STORE・Amazon・ファミリーマートの店ごと特典、PC は Steam と Epic の値段を2つ並べる。PS5 の Deluxe・Collector's は値段だけで店のボタンが無い。札は li で Tab 0、URL は変わらない、店のボタンは outline none。機種ごとの3項目（携帯モード・PS5 Pro・Steam Deck Verified）は別の区画。
- **ニュース**：entrylist.json の50件（お知らせ36・キャンペーン8・ムービー6）を12件ずつ PREV／NEXT。記事ごとに対象機種のフラグ4つを持ち、カードの下に機種の札。絞り込みは種類4×機種5で、0件になる機種の札は opacity .5 で押せない（空の画面を出さない）。ただし種類を押すと機種が「すべて」に戻り、URL も変わらない。最新は 2026/06/03。
- **表記**：仕様の表に文字で CERO C・ボイス4言語・字幕は機種で2行（8言語／11言語）・発売日を機種ごと。フッターに CERO と IARC 12 の印と機種のロゴ。JSON-LD 0、h1・h2 は img。
- **安全と重さ**：`prefers-reduced-motion` 0件、reduce でも背景動画は再生。measure.js：top PC 34.69／SP 54.57MB（SP は mp4 38,546KB、PC は webp 13,127KB・mp4 9,886KB、1920×1080 の PNG 4,949KB を 434×244 のカードに）、about 6.00／4.46MB、人物 4.69〜4.80／4.41〜4.49MB、news 9.57／9.55MB。inspect（top）FAIL 5／WARN 10。

### 『ドラゴンクエストVII Reimagined』公式（https://www.dragonquest.jp/dq7r/ ・2026-11-25 解剖、2026-02-05 発売〔Steam は 2-06〕・国内〔スクウェア・エニックス〕。歩いた5ページ：/・/story/・/character/maribel.html・/news/・/reimagined/。購入は top の #products で独立したページなし）
- **枠**：自前の HTML＋jQuery 3.6＋GSAP（ScrollTrigger・ScrollTo・CustomEase）・Swiper・Magnific Popup（vendor.js 296KB）。ナビ・見出し・タブ・札をぜんぶ「金の額縁のゲームの窓」の画像でそろえる：ナビの額縁 1440×76 に札 135×53 ×9（英字小＋日本語、いまのページは緑の面）、見出しの札 461×165（全ページ同じ形）、お知らせの札 405×366（二重の金の縁・生成り #e3d399）、地は緑のフェルト #154517。色は画像の中にあり、CSS の色は #000（34回）と mask の透明度ばかり。
- **最初の画面**：静止画のキービジュアルを背景・船・しぶきの3層に分け（744＋665＋444KB）、ロゴ 710×375 を中央上、左上に機種6つの画像 638×60、「好評発売中」314×71、「はじめての人向け」の巻物の札 342×153（→ /beginner/）、体験版の箱 336×390（機種6つのボタン 240×27、機種の色 #ce0101・#026fbc・#029919・#524589、「詳しくはこちら」で商品情報の体験版のタブを選んでから飛ぶ）、右に縦書きの言葉 2行（mask で下から 3s）。発売日は最初の画面に無い。ローディングの GIF のあと 0.5s 待って約 4.5s の入場、船は 3s ずつ yoyo で揺れ続ける。
- **動画**：video・iframe 0。予告8本は YouTube の watch へのリンクで、押して Magnific が embed（autoplay=1・rel=0）。読み込み＋8秒の YouTube の通信 0件。
- **キャラクター**：6人を1人1URL（/character/kiefer.html …）、title に名前、前後の矢印 75×416（SP 31×354、a の中が空で名前なし）は一周、下に顔のメダル 149×131 ×6（SP 103×90 の3列）。背景は人ごと（マリベルは海の中、ガボは山）。名前と CV は1枚の画像（alt に両方）、紹介文も画像。切り替えはページの読み直しで 2.2〜2.5s・+666〜1,366KB、入場は背景 scaleY 0.8s → 立ち絵 x −40・blur 10px 1.4s → 名前 1s。
- **買う**：機種のタブ8つ（Switch 2・Switch・PS5・Xbox/Windows・Steam・体験版・DLC・特典早見表）→ その機種で選べる版のタブ（5・5・5・2・2、残り3つは版のタブを隠す）→ 版の1枚 → 店ごとの特典の札。機種ごとに最後に選んだ版を覚える（Switch 2 でデジタルデラックス → PS5 → Switch 2 でデジタルデラックスのまま）。押して 59〜92ms・0KB。版のタブは 0.2s で消して入れ替え、高さを 0.3s で合わせ、新しい1枚は y 2em・scale 1.05 から 0.6s。`?product=ps5` を読むが押しても書かない。タブはすべて div（tabIndex −1、role なし）。値段は画像だけで、通常版の画像 8,778円に alt は8か所とも 8,878円（e-STORE の値は 8,778）。店ごとの特典は店の色の札（e-STORE #2681ac・Amazon #c16708・イオン #b3007e）で、配り終えた札も「特典の配布は終了いたしました」（22.5px・600・#dedede）を重ねて残す。会社共通ヘッダーの「ご予約・ご購入はこちら」（span の画像）は5商品×店の文字リンクの横送り。
- **ニュース**：会社サーバーの list.json（18件：お知らせ10・キャンペーン2・ムービー6）を3列で一度に。タブ4つ（すべて 緑・お知らせ 赤・キャンペーン 橙・ムービー 青、325×56 の div）は札の種類の色とそろえ、件数0の種類は押せない（最初は全部 --disabled、データにある種類だけ外す）。押して 58〜113ms・0KB、URL は変わらない。サムネは原寸（3840 幅 2,049KB を 361px）。
- **表記**：CERO B は会社フッターの画像と仕様の画像の alt。仕様（機種・言語〔機種ごと2通り〕・発売日・CERO）は1枚の画像。物語の8行も画像で alt=""（本文 0字）。JSON-LD 0、h1・h2 は全部 img。
- **安全と重さ**：reduced-motion 0件（サイトの CSS 7本・JS 6本）、reduce でも船が揺れ続ける。Tab の最初の18手は閉じた購入の重ねの店リンク、40手とも outline none。字は全部 vw で SP の日付・注記 10.4px、body に書体なし。Google Fonts（M PLUS 1p 6太さ＋Noto Sans JP 4太さ）の CSS 1,113KB を全ページ。measure.js：top PC 24.47／SP 18.63MB、story 3.44、chara 4.49、news 10.02（サムネ JPEG 6,570KB）、reimagined 8.08MB。PC のローディングが消えるまで 16.8s（この環境）。

### 『モンスターハンターワイルズ』公式（https://www.monsterhunter.com/wilds/ja-jp/ ・2026-11-29 解剖、2025-02-28 発売・Switch 2 版 2026-12-04 発売予定・国内〔カプコン〕。歩いた5ページ：/・/living-world/・/characters/・/ja/news/（シリーズ全体の WordPress）・/product/。物語の専用ページは無く〔/story/ は 404〕トップの STORY の区画）
- **枠**：Next.js。地は黒 #000 と焦げ茶 rgba(49,44,31,.7〜.8)、字は生成り #fcf5de（CSS で207回、#000 の上 19.25:1・#312c1f の上 12.75:1）、副の字 #c7c0ab。章題は「後ろに #473e36 の英字 9rem・字間 1rem ＋ 前に生成りの英字（トップは 12rem＝PC 99.8px）＋ 下に #dddc4a の日本語 2rem 700」の3層。書体は Source Han Serif JP の VF（capcom-games.com の woff2 5,313KB、分割なし）と英字の Markazi Text（自前の woff2）。CloudFront が端末名の無い取得を 403 で返す（inspect.js は白紙を測った）。
- **最初の画面**：無音のループ動画（autoplay muted loop preload="auto"・poster なし）の真ん中にロゴ 461×276（画像6枚の重ね）→「好評発売中」33.28px → 購入する 333×62（暗い金）→ 序盤体験版 333×45（生成りの地）を縦に。左上に機種のロゴ4つ（画像・リンクでない）、右上に販売本数の丸 166×166、右に縦ナビ 155×38×6（日本語 13.31px＋英字 24.96px、左にロゴの輪）、左下に新作の帯 416×94×2（アセンダンス 2027年・Switch 2 版 2026年12月4日）。発売日は Switch 2 の帯だけ。初回の Cookiebot の帯が下の 33.6% を覆い、購入するの下半分が隠れる。
- **動画**：トップに押して見るトレーラーは無い（予告は MEDIA の別ページ）。どのページも PC 用・SP 用の頭の mp4 を両方取る（top 7,630＋7,655KB、chara 4,655＋4,745KB）、world は区画の3本を足して 24,695KB（ページの 57%）、商品情報もトップと同じ mp4 7,630KB を見えない video で取る。reduce でも再生（8秒で 7.90s）。
- **世界観**：「生きた世界」は物語でなくしくみで語る：A LIVING WORLD → CHANGING ENVIRONMENTS → MONSTER HERDS → ECOSYSTEMS（h3 で4地域）→ INHABITANTS → EXPEDITIONS → 購入する。区画は `.op-0` から現れる。h1 は隠した span がページ名で、商品情報だけ「MEDIA メディア」のまま。
- **キャラクター**：一覧と1人を分けず、組の button 2つ（主人公一行 5人／その他の重要人物 6人、人物の上と下に同じ物）で1ページに左右交互（立ち絵 832×887 を x=637／13、名前 51.58px 行 2、紹介 14.98px／29.95px）。組を替えると 1,251ms・4,641KB、URL は変わらない。拡大の黄色い菱形は `p>span`（Tab 不可）、開くと全面の div（role なし・Esc で閉じない・フォーカス body）。声優・ボイス0件。
- **ナビ**：右上に固定のロゴの輪の丸（`div.header__toggleBtn` PC 83×83、button でなく名前・aria-expanded なし、Tab が届かない）。開くと羊皮紙の全面に左のロゴと帯4つ、右に8項目と子の項目、いまのページは輪に黄色い点。Esc で閉じる（フォーカスは body へ）。言語は MUI の Select で15地域。なぞると全部品が `drop-shadow(0 0 .25rem rgba(240,255,0,.3)) drop-shadow(0 0 .25rem rgba(240,255,0,.4))`（CSS に rgba(240,255,0,…) が275回、transition filter .3s ease 70回）。
- **買う**：羊皮紙の板に「プラットフォームを選択」→ 機種の button 4つ（191×92、選ぶと機種の色の地：PS5 #003087・Xbox #126e04・Switch 2 #e60012・Steam #585858）→ その機種の版のカード（499×1027、版名 Markazi 28.29px、値段 29.12px 700 を文字で、下に店名のボタン 449×57・target=_blank）。PS5・Xbox・Steam は Standard 4,990円／Gold 7,990円（DL）、Steam は店が Steam と Capcom Town Store の2つ。Switch 2 はスタンダード・ゴールドとも値段0件で、下にパッケージ（デラックス〔イーカプコン〕・狩友ダブルパック・ツインパック・本体セット）。切り替えは 0KB（Switch 2 だけ絵 622KB）。機種の button は aria-selected・role なし、名前は img の alt で Steam が「xbox」、矢印キー不可、outline none、URL は /product/ のまま。店の href の末尾に改行。このページに CERO 0件。下に予約・限定特典 → CAPCOM ID 特典 → セーブデータ特典。
- **ニュース**：作品のトップは日付つきカードの横送り、一覧はシリーズの「モンハン ニュース」（地 #ecebe7）。種類6つ（すべて・イベント・キャンペーン・グッズ・ゲーム・メディア）を字の色とカードの左の 4px の線で見分け、押すと /ja/category/goods/ へページごと（2,855ms・27,627KB）。見えるのは10件だが HTML に li 378個、img 360枚 lazy 0で JPEG 41,700KB。日付は文字で time 0。
- **表記**：CERO C はトップ最下部の仕様表の画像（alt「CERO：C（15才以上対象）」）だけ。©CAPCOM。発売の21か月後も「※開発中のため製品版とは内容が異なる場合がございます。」。JSON-LD 0。
- **重さ**：measure.js：top PC 43.85／SP 41.36MB、world 43.07／43.12、chara 28.83／28.83、news 51.52／49.33、buy 28.67／28.05MB。Next.js の Link がフッターのサイトマップの15リンクの JSON（各 225〜362KB、全ページの文の束）を先読みして 3,645KB。HTML の __NEXT_DATA__ も 241〜383KB。字は html を vw にした rem（PC 1440 で 8.32px、SP 390 で 5.2px）で、PC 本文 13.31px、SP の top は 8.32px の字が110か所。

### 『スプラトゥーン3』公式（https://www.nintendo.com/jp/switch/av5ja/ ・2026-12-03 解剖、2022-09-09 発売・2026-11-18 に更新データ Ver.12.0.0・国内〔任天堂〕。歩いた5ページ：/・/world/・/jp/character/splatoon/character/（シリーズのサイト「スプラトゥーンベース」の相関図）・/report/（イカ研究所極秘レポート）・/products/soft.html。作品のサイトに人物の章とニュースの一覧は無い）
- **枠**：自前の静的 HTML＋webpack、GSAP・ScrollTrigger・Swiper・simplebar・LazyLoad（bundle.js 364KB）。見出し・数字・ボタンの字はインクの手描きの画像で、h1〜h3 は全部 img（alt に見出しの文）。CSS の色の文字は少なく（index.css で #fff 22回・#000 12回・#eafe3d 2回）、インクの黄 #f6f156・紫 #413ce0（画素）は絵の中。本文は Noto Sans JP の 900（自前の woff2 Regular 493KB＋Bold 500KB と YakuHanJP）、大きさは 1920 基準の vw（1.25vw＝PC 18px）と 760 基準の vw（3.947vw＝SP 15.39px、3.157vw＝12.3px）。
- **最初の画面**：KV 1枚 1440×815（`calc(var(--vh) - 45px - 40px)`、下の縁はインクの形の mask.svg）。ロゴ h1 594×342 を左下 (20,561)、発売日は右下の灰色のテープの画像 543×184、買う入口は右下に固定の板 209×51（SP 156×72、地 rgba(6,8,10,.75)・角 6.32px・赤 #e60012 の点 9.48px、字は `mask-image: label_buy.svg` で a の名前が空）。動画も音も無く、最初の画面の転送 5,977KB・FCP 756ms・LCP 916ms。お知らせは KV の下の箱 440×135（9件をスクロール、本文 0.9375vw＝13.5px・900）で、日付は1字＝1つの span（`data-num`）に字の絵を背景、幅を字ごとに（0＝0.8333vw・1＝0.5208vw・.＝0.2604vw）、字は `text-indent:100%` で隠すだけで DOM に残る。
- **動画**：top の4本（無音ループ）は `<video class="js-videoLazy-pc" data-src preload="none">` と `-sp` の対で、今の幅の方だけを LazyLoad（threshold 600px）で取り、ScrollTrigger（start '-80px bottom'・end 'bottom top-=80px'）で見えている間だけ play。PC で SP の mp4 は0本（PC 15,325KB／SP 10,035KB、どちらもスクロールしたときだけ）。760px をまたぐと `location = href` で読み直す。予告は別ページ /movie/?item=14（URL で1本）。
- **世界観**：バンカラ街のページは物語でなく施設の案内（ロビー → 売店 → ロッカー → ショップ → イカッチャ → ナワバトラー道場 → ランクとウデマエ）。ショップは店主5組を名前＋一言（img の alt「ブキチ 豊富すぎる知識と、確かな目利き」「ハナガサ ダサいお客はお断り」）で紹介し、人物が場所の章の中にいる。
- **キャラクター**：方眼紙の板 1824×1368 を1画面に固定（初め PC scale .7125・SP .5635）、写真31枚をピンで留め、矢印の上に一言のセリフ（「話が長い」「同一人物」）。拡大・縮小は button 84×56（名前なし）で 0.15 刻み4段（PC .5625〜1.0125）、ドラッグで外枠の scroll を動かす。写真の札は `a href="#modal_character-N"`（Tab で届く）、押すと pushState、URL を直接開いても開き、戻るで閉じる。ただし番号は通し番号（#5 が 8号）、Esc で閉じず、閉じる 110×100 も名前なし。人物の紙は中身を scale(.5625) で縮め、紹介 36px→実寸 20.25px。使わないソフト検索の JSON 2,063KB を取る。
- **ナビ**：下層の右下に紫のインクの丸 `button.p-menuModalBtn`（PC 97×96・SP 62×61、img alt「MENU」、aria-expanded なし）。開くと全面 rgba(0,0,0,.6) にモードのアイコンつき13項目を2段（対戦・協力・ひとり／街・ブキ・フェス・アプリ・レポート・ムービー）、更新した項目にだけ「11.17 UP」の札。Esc で閉じず、フォーカスは MENU のまま。top は最後に8項目の帯と、イカが跳ねてから上へ戻る ↑。Tab は共通ヘッダーの見えないタグ18個（outline none）に先に入る。
- **買う**：商品情報だけ任天堂の共通の白い型（#3c3c3c・#e60012）。本編とセットを、パッケージ・DL の2枚ずつ（4枚）に分け、発売日と値段を文字で（6,578円・6,500円・8,480円・9,500円、税込）。セットのパッケージは「※販売は終了しました。」で残す。DL は赤 385×60「ダウンロード購入 Nintendo Store」と白 185×60「購入するには？」。タブ（ソフト・追加コンテンツ・関連商品）は別ページ、ページ内の章の「いま」が #ccc（1.61:1）。CERO A の icon は alt 空（top の商品の区画は alt「CERO A 全年齢対象」で値段の右）。SP の値段の行 11〜12px。h1〜h3 0。
- **ニュース**：一覧ページは無く、top の箱 9件（記事は任天堂のトピックス）と「イカ研究所極秘レポート」の更新の記録 18件（2022.12.1〜2026.11.17、日付 #e1f001）。レポートは入る前に全面の幕（rgba(0,0,0,.93)、「読まなくても十分お楽しみいただけますが…」、のぞいてみる! 267×81、checkbox「今後は表示しない」で localStorage）。印は既定で外れていて毎回出る。幕の間はスクロールを止めるが、裏で PNG 原寸 36,116KB（img 174・lazy 0・`?unoptimized=true`）を取り、6秒で 45,007KB。
- **安全と重さ**：reduce 0件で、reduce でも a-neon（3s の点滅）・a-flash・a-elect・横送りの矢印・流れる帯の9つが回る。inspect.js（top）は SP 本文 12px・13px 未満 82% で FAIL 2。measure.js：top PC 26.38／SP 19.52MB、world 16.99／13.54、chara 10.48／10.46、report 51.26／46.53、buy 7.72／7.71MB。アカウントの JS 1,869KB（転送 678KB）を全ページ。

### 『オクトパストラベラー0』公式（https://www.jp.square-enix.com/octopathtraveler0/ ・2026-12-07 解剖、2025-12-04 発売〔Steam は 12-05〕・2026-12-04 に無料アップデート・国内〔スクウェア・エニックス〕。歩いた4ページ：/・/about/・/traveler/01.html・/news/。購入は top の #products で独立したページなし〔/product/ は 404〕）
- **枠**：jQuery 3.6＋GSAP・ScrollTrigger（data-anim に animated_on）＋Lenis（1024px 以上）＋Swiper＋imagesLoaded。地は黒と夜の紺 rgba(16,26,44,.8)、字は白・金 #d5d688・空色 #c8eef6、飾り線は古金 #9f7d48。書体は Google Fonts の Noto Serif JP（200〜900）・EB Garamond・Crimson Text。章の題・ナビ・ボタンは全部文字の絵。イージングは cubic-bezier(0.25,0.46,0.45,0.94) が 377回。
- **最初の画面**：背景は YouTube の無音のループ（YT.Player、autoplay=1・controls=0・disablekb=1、onReady で mute。PC 4,632KB）。中央にロゴ（PC 432×660 の絵）、その下に「NOW ON SALE」の絵 476×136、右に「好評発売中」「体験版配信中」292×58（SP 236×47）、右上に7機種のロゴを1枚の絵 271×65、左にキャッチの文字の絵 492×219（SP は右端に縦 35×367）、下にお知らせの札 300×168 を横に11枚、葉の舞い（PC 24・SP 12、毎フレーム）。読み込みの幕は imagesLoaded で img 198枚と YouTube の onReady を待ち、PC 9.05〜10.70秒・SP 7.65秒。
- **動画と音**：予告は札を押してから iframe（押す前 0件、押して 28ms・1,446KB）。BGM は左の 66×66 を押してから bgm01.mp3 4,522,100B を音量 0.65・ループ（押す前 0件）。SYSTEM の mp4 8,196KB と人物ページの mp4 2本（2,903,991B・8,004,966B、poster なし）は読み込み時。幕は Esc で閉じない。
- **キャラクター**：17人が 01.html〜17.html の別ページ（題「主人公 | TRAVELER」、h1「あなた」）。前後の矢印 a 28×44（SP 49×67）は端でつながり 01 の前は 17。下に顔の札 a 103×103 が17枚（SP 68×68 を互い違いの2段）、いまの人に current。札と矢印の alt はすべて空。ボイス・CV 表記は無い。
- **世界観**：/about/ は絵を染みの形の PNG の mask で 0%→200%（4s 遅れ 0.3s）に広げ、grayscale 1→0（3s 遅れ 1.2s）で色に戻す。三人の覇者は5枚の横送り（矢印は div 28×45・tabIndex −1）。ページ内の印 #revenge〜#revenge03 へ、お知らせの本文の「[復讐の物語]」から飛べる。
- **ニュース**：/news/ に15件（2025.7.31〜2026.12.04）を1枚。日付は Crimson Text 600・24px・#d5d688。押すと同じページの幕に本文（HTML に全部入っている）。href は空で1件の URL は無く、Esc で閉じない。絞り込み・送りは無い。
- **買う**：top の #products に機種の札6つ（Switch 2・Switch・PS5・PS4・Xbox/Windows・Steam、PC 249×59）→ 版の札（パッケージ／ダウンロード、Xbox と Steam は1つ）→ 10枚の版の札（パッケージ通常版 7,678円・コレクターズ 25,980円〔販売終了〕・Amazon 限定特典／DL 通常版 7,678円・デジタルデラックス 9,878円）。札は `a href="./"`、nav の data-parent・data-child を CSS の兄弟の選び方で1枚だけ見せ、ほかは opacity 0・left −101vw（top・opacity・filter 0.8s）。切り替えの通信 0件、URL は変わらない、見えない札のリンク42個に Tab が届く。値段は HTML で空、/pricelist/api/public/product/33?skuId= を 26回（中身 22種）。Switch 版の札のすぐ下に「Switch 2 版へアップグレードすることはできません」13px。特典は「HP回復のブドウ（大）×5」のように数で。PS4 のダウンロード版の店のボタンが PS5 版の商品ページへ、Switch の Amazon の alt が「Amazon.com」。
- **表記**：#spec に値段5つ（アップグレード 2,860円まで）を文字で、機種ごとの性能の表（描画解像度・fps・タウンビルドの設置総数 250〜500個）を横送りで。CERO C は下の帯の絵 65px と仕様の表だけ。日本語だけ。
- **重さ**：measure.js：top PC 106.33MB（400件）・SP 99.58MB、/about/ 67.29MB、人物 38.36MB、/news/ 12.07MB。top PC は PNG 72,898KB と WebP 17,127KB を一緒に取る：`<picture>` の WebP を選んでも、幕の imagesLoaded が `proxyImage.src=this.img.src`（PNG の予備）で取り直す（footer の bg.png 12,915KB と bg@pc.webp 2,972KB）。
- **inspect（top）**：FAIL 4（グラデーションの字 7、SP の本文 12px・13px 未満 98%）・WARN 13。

### 『龍が如く 極３ / 龍が如く３外伝 Dark Ties』公式（https://ryu-ga-gotoku.com/kiwami3/ ・2026-12-11 解剖、2026-02-12 発売・国内〔セガ〕。1つのサイトでリメイクと外伝の2本を扱う。歩いた5ページ：/・/kiwami3-story/・ポータルの /info/cat_3/・/store/・/shops/。人物の専用ページは無く〔/cast/ は 404〕トップの CAST と dialog）
- **枠**：Splide＋自前の JS（jQuery なし）。ナビ・フッター（仕様表・CERO）は /kiwami3/includes/include_ja.html を fetch で差し込む。大きさは全部 cqw（PC は 1280px 以上で 1920 幅、SP は 375 幅が基準）。書体は Google Fonts の Noto Sans JP と Fustat。
- **最初の画面**：KV 1枚を左右 50:50 に分け、左＝極３ の赤 #c20909、右＝Dark Ties の黒。ロゴ2つ（352×174・254×221）は中央の線に寄せ、それぞれ作品の区画への a。左下に「好評発売中」45px 800 と「8,990円（税込）～」48px Fustat 800、右下にニュース2件（12px）。機種5つは左上の img。上端に作品の札 276×30×2、右上に買う入口 279×68（#ff8a00→#fff000）。SP は下端に札 195×46×2＋買う入口 390×47。
- **動画と音**：MEDIA 14本は button[data-mvid] を押して youtube-nocookie の iframe を差し込む（押して 49ms、+17件・約1.2MB、閉じると iframe を remove）。BATTLE の2本は読み込み時に YT.Player を2つ作り（YouTube の通信 20件、base.js 1,949KB×2）、見えたら無音で自動再生。音なし。
- **キャラクター**：名前の札（8人＋hidden 6人）→ 1つの dialog の Splide（type:"loop"、15枚・サムネ15）。押して 344ms（SP 279ms）、通信 0、Esc で閉じて押した札へ戻る。URL は変わらない。札の aria-label を JS で消し、15人の名前が全部 h1。Dark Ties の4人は区画に並べるだけ。
- **ナビ**：作品ごとに同じ8項目のナビを2本持ち、札で切り替え、開いていない方と下の段は inert。PC は黒字 16.5px 900 on #c20909（3.34:1）。Tab は12手目で買う入口、outline 3px solid。SP は番兵でナビの中を回す。
- **ニュース**：トップの NEWS は「何のページが増えたか」の記録 16行に a 30本以上、data-update から28日以内に NEW（端末の日付）。/info/cat_3/ は 12件×5ページ、3840×2160 や PNG 7,086KB×3 を 427px の札に lazy なしで 26.71MB。
- **買う**：トップ PRODUCTS は形のタブ2（ダウンロード版／パッケージ版）→ 版の箱 → 版ごとの STORE LINK の dialog（機種5つ）。版の箱に値段は無く、パッケージ版のタブには店のボタンも無い。/store/ は shoplist.json（10,000B）からパッケージ版の店20×3機種＝60と特典の店2を描く（ボタン 244×35、字は機種名）。値段は全ページのフッターの仕様表（DX 11,440円・ST 8,990円・通常版 8,990円）と KV の「8,990円～」だけ。
- **表記**：CERO D はフッターの仕様表と絵（alt あり）だけ。言語は 12 の select。JS なしではナビも CERO も出ない。
- **重さ**：top PC 28.21MB（SP 23.88MB）・world 7.04MB・news 26.71MB・buy 2.28MB・shops 3.11MB。区画は opacity:1% のまま置いて見えたら slideBottom .3s、reduce は 0件（プレイスポットの 66〜81s の無限の横流れも動く）。
- **inspect（top）**：FAIL 5（13px 未満 20%・枠線 34／33・グラデーションの字 4）・WARN 23。

### 『VALORANT』公式（https://playvalorant.com/en-us/ ・2026-12-15 解剖、2020 年から運営の基本無料・海外〔Riot Games〕。PC・Xbox Series X|S・PS5。歩いた5ページ：/・/maps/・/agents/jett/・/news/・/platform-selection/）
- **枠**：Next.js＋styled-components。全ページの上に Riot 共通の Riot バー（80px・地 #111・Inter 600 13px 字間 1.04px、上に残る）と、下に固定の告知の帯（PC 1440×205＝画面の 23%、SP 390×148）。世界観・物語のページは無く、GAME INFO の下は AGENTS・MAPS・ARSENAL・PREMIER。
- **最初の画面**：背景の動画 1440×720（autoplay muted loop playsinline・preload=metadata・poster なし・4,519KB）の上に、ロゴ → h1 の一行の説明（Tungsten 28px、SP 24px）→ PLAY FOR FREE 188×64（SP 342×58、a role="button"、1px の生成りの外枠を 4px 外に）の1つだけ。発売日・機種は出さない。音は無い。
- **色と字**：CSS の色の上位3つ #ece8e1 239回・#0f1923 222回・#ff4655 165回（4位 #bcb9b4 は 19回）で全ページを作る。top の章は 生成り→紺→生成り→赤→生成り と地を替えて区切る。題は Tungsten（章の題 94.84px・h1 78.84px／67px・h2 48px、line-height 1）、本文は DIN Next 18px／28px（SP 14px／22px）。赤のボタンの生成りの字は 2.75:1。
- **動画**：top の2本目（WE ARE VALORANT 640×360）は読み込み時に 2,963KB を取り、止まったまま。トレーラーはサイト内に埋め込まず、ニュースのカードから youtube.com へ外に出す。reduce は CSS に0件、止めるボタンも無い。
- **キャラクター**：30人を /en-us/agents/ に 3:4 のカード 312×475・4列（SP 2列）、名前は下の生成りの帯。カードは a に role="button"。1人1URL（/en-us/agents/jett、title・h1 も人名）。1人のページは立ち絵・紹介3行・ROLE の札・SPECIAL ABILITIES の4つだけで、前後の人物・声優・人物の色は無い。能力の4つは img（96×96・tabIndex −1・alt ""）で、読み込み時は1本目の mp4 612KB、押すと 3,816・2,574・2,021KB を1本ずつ取る。URL は変わらない。
- **世界（/maps/）**：14 マップを縦に（PC 18,125px）。1つは名前 48px（見出しの要素でない）→ 1〜2文 → 俯瞰図 → 5枚の横送り（button aria-label="next-button"、押して +55KB）。写真 170枚のうち 169枚が lazy。
- **ニュース**：3列のカード 427 幅×12件（SP 11件）。写真 427×240（lazy）→ 種類 14px 700 #ff4655 ＋ time datetime → 題 22px／32px → 要約 16px／24px。SHOW MORE で +8件・+152KB（SP +114KB）、URL は変わらない。12件のうち 10件は valorantesports.com・youtube.com などへ外に出るが、印は無い（ナビの ESPORTS・MERCH には ↗）。
- **買う**：/platform-selection/ は h1 CHOOSE YOUR PLATFORM と1行、ボタン3つ（PC・XBOX・PLAYSTATION、203×64・SP 342×60、#ff4655 の地）。PC は自社の /en-us/download/（Riot Client の .exe）、Xbox・PS は各店の作品のページへ直接。下に Riot アカウントの作成へのリンク 170×21。値段（課金を含む）は無い。
- **表記**：ESRB の絵 65×97（alt「ESRB」）と内容の5語（Blood・Language・Violence・Users Interact・In-Game Purchases）がフッターだけ。hreflang 19。構造化データは Organization・WebSite・WebPage・BreadcrumbList（VideoGame なし）。
- **重さ**：measure.js：top PC 22.2／SP 22.13MB、/maps/ 15.54MB、人物 16.42MB、/news/ 15.03MB、/platform-selection/ 14.58MB。どのページも Riot バーの告知の帯の PNG 4枚 10,030KB（5120×2000 6,403KB・5120×448 1,289KB・2064×444・1920×224）を幅にかかわらず取る。SP では 5120×2000 を 390×148 に出す。書体は4種（Tungsten・DIN・Inter・Helvetica）＋帯の Gill Sans・Spiegel。
- **inspect（top）**：FAIL 2（書体 4 種、PC・SP）・WARN 11（2.75:1・SP の本文 14px・暗い最初の画面など）。

### 『Marathon』公式（https://www.marathonthegame.com/ ・2026-12-19 解剖、2026 年発売・海外〔Bungie、米国〕。PS5・Xbox Series X|S・Steam。歩いた5つ：/・/ja-jp・bungie.net/7/en/News/Marathon・同 News/Article/marathon_free_starter_edition_announcement・BUY NOW の dialog〔flow.js は「BUY NOW」で止まるので、中身は HTML の CMS のデータと JS で確かめた〕。人物と世界は top の章で、独立したページは無い）
- **枠**：Next.js（Turbopack）＋Tailwind 4＋Contentstack。sitemap は / と13言語だけ。/buy・/runners・/world・/news は存在しないのにステータス 200（title「Error」）。h1 はヘッダーのロゴ 60×60 の中の「Marathon | Homepage」。JSON-LD 0。
- **最初の画面**：PC は 動画（左 1152×839）・縦の列（右 288px＝画面の 20%、縦に組んだロゴの SVG 画像 244KB と細かい記号）・黄緑 #c0fe04 の帯（左下 616×180：AVAILABLE NOW 24px → 1文 15px 等幅 uppercase → 機種のロゴ3つ 416×52〔押せない〕＋ BUY NOW 200×52 黒地）。ヘッダーの BUY NOW 288×60 が列と同じ x 1152・幅 288 で、列が流れ去っても黄緑の札だけ残る。発売日は書かず AVAILABLE NOW。音なし。SP は列が無く、動画 390×783 の下端にロゴ、帯は y 863（画面の外）。
- **動画**：`autoplay muted loop playsinline preload="metadata"`＋poster。15秒の mp4 を 206 で PC 20,533,575 B・SP 20,996,431 B（measure.js の合計 3.41MB に入らない）。右上 60×60 の Pause（aria-controls）、押して 142ms。reduce でも流れる。「Play full video」の button は押しても dialog が開かない（通信 0）。トレーラーは埋め込まず WATCH ON YOUTUBE の a 4本。
- **人物**：一覧・1人のページ・声優は無い。DEATH DEALERS の章の1段落と、SYMBIOSIS の札5つ（button aria-pressed・aria-controls、288×360、選ばれた札の帯 #f30041 に黒 4.89:1）のうち1つ「NEW RUNNER SHELL: BISHOP」。札を押すと上の 1380×440 の札が替わる（PC 92ms・+67KB）。自動では送らない。
- **世界**：TAU CETI IV・THE UESC MARATHON を、写真の角の 480 幅の白／黒の箱（題 39px）で。日本語版だけ「タウ・セティの世界」「地表データ」の章（数字は aria-hidden の SVG、「探索する」は tauceti.world/explorer）があり、英語版から辿れない。
- **ナビ**：60px 固定。ナビ5つは全部べつのサイトで、字の後ろに等幅の `[↗]`（PP Fraktion Mono 500 15px）。言語は button（aria-expanded）で13。SP は Open 60×60 で全面のメニュー、1行 51px。
- **買う**：BUY NOW は CMS の cta の type「Platform dependent」で button になり、ネイティブの `<dialog>` を `showModal()`。地 #c0fe04 に h3「SELECT YOUR PLATFORM」と店3つ（高さ 52px の枠、新しいタブ）、背景を押すと閉じる。版・値段・発売日 0。無料の版の知らせは bungie.net の記事にだけ。
- **ニュース**：top に bungie.net の3枚（348×457、出典「BUNGIE.NET」・日付「12.16.2026」・題 h3 24px）。外へ出るのに印なし（ナビは [↗]）。一覧は会社のサイトで 25件×4ページ、題がどれも h1（26）、PC 11.62MB（JPEG 6,808KB・JS 4,244KB）。
- **色と字**：`:root` の変数 --background #000・--foreground #fff・--foreground-muted #717171（黒地 4.30:1）・--surface #1c1c1c・--primary #c0fe04・--error #f24723。`.theme-default` で --primary を白に替える。書体は自前4つ（Marathon Shapiro Wide 65・Shapiro 55・PP Fraktion Mono・KH Interference）。題 123px（SP 48px）・39px・24px、本文 15px／120%。日本語版は ShoraiSans 3本 4,911KB。
- **動き**：開幕の 1.8 秒（`(min-width:1024px) and (prefers-reduced-motion:no-preference)` のときだけ）：0.5s から黄緑の四角 20×20 がヘッダーを .8s で走り、ナビが clip-path で .8s で開き、0.9s に帯が下から .6s、1.3s にヘッダーの BUY NOW が .5s で2回点滅。transition は色の .15s cubic-bezier(.4,0,.2,1) が21。
- **表記**：ESRB の札（T・Violence・Animated Blood・Language・In-Game Purchases / Users Interact）はフッターだけ。hreflang 14。
- **重さ**：measure.js：top PC 3.41／SP 3.22MB（＋最初の mp4 約 20MB）、/ja-jp 8.15／16.75MB、bungie.net の一覧 11.62／11.00MB、記事 5.03／5.17MB。top の上位は OneTrust 535KB・JS 390KB・HTML 355KB・縦のロゴの SVG 244KB。写真は Contentstack の `width=1920&quality=80&auto=webp` で top の webp 539KB。
- **inspect（top）**：FAIL 4（見出しの上の小さなラベル6・書体4、PC・SP）・WARN 8。

### 『Lies of P』公式（https://www.liesofp.com/en-us ・2026-12-23 解剖、海外〔NEOWIZ、韓国〕。DLC『Overture』と Switch 2 の Complete Edition が出たあと。歩いた4ページ：/en-us/home・/en-us/base-game・/en-us/news・/en-us/dlc-overture と、全ページ共通の Buy Now の引き出し〔flow.js は「Buy Now」で止まるので、中身は HTML の DatoCMS のデータと閉じたままの DOM から読んだ〕。人物の一覧・1人のページは無い）
- **枠**：Next.js（App Router・RSC）＋Tailwind＋DatoCMS、10言語（hreflang 10）。JSON-LD 0。書体は brilon（自前 woff2、見出し）・Loretta（Adobe Fonts、本文・ナビ・ボタン）・Montserrat（自前、日付・特徴の文）。
- **最初の画面**：top は人物の群像の静止画に h1 58.66px（SP 41.6px）を中央 662 幅、説明4行（269字）、左にパッケージの絵（Switch 2、y 180〜610）。**行動のボタンが無く**、買う入口はヘッダーの Buy Now 69×24 だけ。world・DLC は「Available Now」→ h1 → 1文 → BUY NOW 180×59。動画・音なし。左右の上の角に金の飾り線、右端に SNS 7つの固定の列。
- **動画**：react-player の light。押す前は i.ytimg.com のサムネ 15KB＋noembed 1KB、押して3秒で 1,484KB（SP 1,257KB）、`autoplay=1&mute=0&controls=0`。菱形 91×91 は名前なしで `pointer-events:none`（押すのは下の div）、Tab・Enter では再生できた。Esc では止まらない。
- **人物**：一覧・1人のページ・声優なし。名前が出るのは DLC の章の文の「Lea, the Legendary Stalker」だけ。
- **世界**：夜 #12161a から、上端をインクのにじみ（986KB の webp）で破いた羊皮紙 #d4ccc4 の章へ。章の題は頭文字 66.07px を四角い額に入れ、残りを 54px の lowercase（h2 の中で `span` に割る）。特徴は4枚の送り「01 / 04」（brilon 46px／29px の金）、菱形の矢印 95×95（名前なし）、絵が opacity .5s ease で入れ替わる。自動で送らない・矢印キーなし・URL なし。
- **ナビ**：固定 68px、ロゴを真ん中に Home・The Game▾ ｜ ロゴ ｜ Community▾・Buy Now・English (US)▾。▾の3つは `span` でなぞって開き Tab が届かない。言語の一覧をなぞって 9件・1,393KB。SP は羊皮紙の全面のメニュー（行 76px、× の箱 59×59）、Esc で閉じない。
- **買う**：ヘッダー・最初の画面・下の帯の Buy Now がどれも同じ `aside`（672px、地 #D4CCC4、.2s cubic-bezier(.4,0,.2,1)、role なし）を右から出す。中は `summary` の2段「1 Edition Selection」「2 Platform Selection」と Clear Filters。版4つに店：Complete Edition 2（Nintendo・iam8bit）・本編 5（Xbox・PlayStation・Steam・Epic・Mac）・DLC 4・衣装 4。値段・発売日・年齢区分 0件、版の絵の alt は null。閉じていても summary 2つに Tab が届く。
- **ニュース**：29件・1頁6件。種類3つ（Patch Notes・Troubleshoot・Updates、`li`）を押すと `?category=patch+notes`（108ms）、頁は `&page=2`。「Showing 6 / 9 (29)」。選んだ種類は赤 #c73a3a に血しぶきの下線。もう一度押しても外れず、Patch Notes で1枚目に Updates の記事が残った。en-us でも日付が 05/08/2026（日／月）。h1 なし。
- **色と字**：#12161a 18・#c73a3a 16・#3e4a50 16・#fff 14・#796741 10・#413723 5（金をなぞった色）・#d4ccc4 3（CSS 4本 71KB の回数）。ボタンは全部、金 #796741 の地に内側の点線と両端の鍵の飾り、Loretta 19.79px 字間 1.2px uppercase（BUY NOW 180×59・SIGN UP 164×59・VISIT SUPPORT 240×59・クッキーの帯も）、白で 5.48:1。フッターの字 #3e4a50 は夜の上で 1.99:1。
- **動き**：transition .15s cubic-bezier(.4,0,.2,1) が中心、スクロールの演出・自動の動きなし（読み込み後の getAnimations 0）。reduce は lightbox の1件だけ。
- **表記**：ESRB M の絵 125×68 をフッターだけ、alt「PEGI Rating card」。SNS のリンクの名前が中の絵の alt「blood splatter」。
- **重さ**：measure.js：top PC 6.50／SP 5.50MB、world 6.39／5.42、news 6.68／6.25、DLC 6.43／6.00MB。うち Next の Link の先読み（RSC）が展開後 1.33〜2.33MB（20〜35%、top で他の8ページ、news で15ページ）。上位はにじみの webp 986KB・JS 480KB・HTML 464KB。転送（圧縮後）は top で自ホスト 3,190KB・DatoCMS 466KB。
- **inspect（top）**：FAIL 0・WARN 14（説明 269字・暗い最初の画面・本文の 54% が灰色・中央揃え 88% など）。

### 『Hytale』公式（https://hytale.com/ ・2026-12-27 解剖、2026-01-13 から早期アクセス・海外〔Hypixel Studios、カナダ〕。PC 専用（Windows・macOS・Linux のランチャー）、自前のストア store.hytale.com。歩いた5ページ：/・/game・/news・store.hytale.com/・/download。人物のページは無い）
- **最初の画面**：暗くした描き込みの絵1枚の真ん中にロゴ 480×253（y=172）→ h1「HYTALE IS AVAILABLE NOW!」Lexend 30px・字間 1.5px（白→水色のグラデーション）→ 1文 20px → PURCHASE 260×48（細い枠と画面幅の横線の台）。押せるのはこれだけ。発売日・機種は書かない。video・iframe 0。ヘッダー 100px は固定しない。
- **動画**：トレーラーは「WATCH TRAILER (OPENS IN NEW TAB)」で YouTube の新しいタブへ。ページの通信 +0KB、サムネ 181KB だけ。Store の MIX 'N' MATCH は押すと GIF で +33,833KB。
- **人物**：無い。だれが出るかに近いのは Store の版ごとのセット（衣装）で、`button aria-label="View … Set details"` → 絵3枚の丸送りのモーダル（+159KB）。Esc で閉じて押したボタンにフォーカスが戻る。URL は変わらない。
- **世界（/game）**：六角の入口3つ（#adventure・#minigames・#tools、URL に残る）→ 銀の札の章題（Lexend 24px／56px、SP 20px）→ 左右交互のパネル（金の見出し 24px＋60% から消える 1px の線＋文 17.6px／31.68px）。作りかけの章に UNDER CONSTRUCTION。
- **章の菱形ナビ**：左 32px・縦の真ん中に固定 48×149（地 黒 90%、上下 24px の三角）。scrollY が画面の 0.5 を過ぎて出る（opacity・visibility .3s）、いまの章は「上端から 200px の線」で `aria-current="location"`、押すと scrollIntoView（reduce なら auto）＋章に tabindex=-1 で focus。拾い方は window の scroll。SP では下に横向きに出て本文に重なる。
- **ニュース（/news）**：約88件を1ページ（送り無し）。札は絵 272×140＋題 Lexend 16px 400 #d29f32＋抜粋2行＋日付・カテゴリ。カテゴリの選択（11項目）は別ページ /news/narrative-lore へ移り h1 も「BLOG: NARRATIVE/LORE」（1,057ms・+32KB）。札の絵は 3840×2160 の PNG（7,148KB）を lazy 0 で、/news 63.35MB・トップ 26.12MB の 97%。
- **買う（Store）**：版3つの札 350×500（PC 3列／SP 1列）を名前の色で見分ける：STANDARD #bcd85e・SUPPORTER #fa7510・CURSEBREAKER #bf4af2（Lexend 15.6px 700）。下に値段の台（幅 350・地 #161f2a・角 8px、値段 18px 600 #69a2e3、値段の行は 44px を先に空ける）と PURCHASE:GIFT＝7:2（高さ 48px）。セールは取り消し線の元値・−15%・「Sale ends 1月7日 14:01」（見る人の言語と時刻）。読み込み中は同じ形の骨組み（札・値段の行・ボタン2本、shimmer 1.5s、reduce で止まる）。持っている人はボタンが Upgrade に。US$19.99／34.99／69.99→59.49。値段は headless.tebex.io から。
- **買う前の注意**：早期アクセスの注意を /game の黄の帯・Store と /download の橙の枠の3か所で同じ言葉で。Store では「コントローラー未対応」まで書いて /accessibility へ。押すと PrePurchaseWarningModal（押していない）。
- **配る（/download）**：見ている人の OS を当てた主ボタン1つ（Mac の UA で「DOWNLOAD FOR MACOS」約 360×60）＋下に Windows・macOS・Linux。
- **表記**：年齢区分は5ページとも0件。権利はフッター。英語だけ（hreflang 0）。`forced-colors:active` 8か所でグラデーションの字を CanvasText に戻す。Skip to main content あり。
- **重さ**：measure.js：top PC 26.12／SP 26.12MB（PNG 25,556KB）、/game 1.92MB、/news 63.35MB（PNG 47,562KB・JPEG 11,286KB）、Store 2.07／1.72MB、/download 0.79MB。書体は可変 woff2 2本 69KB＋寸法を合わせた Arial の代わり。全ページで Cloudflare Turnstile 89KB。

### 『Alan Wake 2』公式（https://www.alanwake.com/ ・2026-12-31 解剖、2023 年発売・追加 The Lake House 2024-10-22・海外〔Remedy Entertainment、フィンランド／販売 Epic Games〕。PC（Epic Games Store）・PS5・Xbox Series X|S。WordPress（テーマ everblox）＋React の購入欄。歩いた5ページ：/・/news/・/story/alan-wake-2-faq/・/buy-now-alan-wake-2/・/remastered/。世界と人物は top の区画で、専用のページは無い）
- **最初の画面**：キービジュアル1枚（2560×1318 webp 628KB）にロゴの絵 867×180（SP 360×75、alt 空）だけ。h1 は読み上げ用で画面の外。発売日・機種・ボタンは無く、2画面目に h2 45px と1文 20px「out now on PC, PlayStation 5 and Xbox Series X|S」。黒の幕が 1.5s 後に 3s で消え、ロゴは 0.6s 後に 3s で出る。視差は scroll の listener で 絵 0.9×scrollY・ロゴ 0.45×scrollY と scale(1−0.0005×scrollY)。
- **動画**：2画面目の大きな絵（2560 幅 PNG 4,265KB）の真ん中に黄 #fff36b 2px の輪 142×142（SP 84×80）の button。押すと micromodal で、**生年月日（DD／MM／YYYY）の入力の門**を通らないと動画が出ない。動画は自前の mp4（92,260,072B）で、video 2つ（SP 用・PC 用）とも preload="metadata"、押す前に bytes=0- の 206 を2本出す。開くとフォーカスは DD の欄へ、Esc で閉じて再生ボタンへ戻る。
- **人物・世界**：同じ部品（button 2つのタブ 22px、選んだ方 #97ac9f＋下線、他 #58675e〔#000 で 3.52:1〕）で、人物は Alan Wake／Saga Anderson（文が左）、世界は Pacific Northwest／The Dark Place（文が右）。押すと区画に hidden、絵は fadeIn 1.25s（300ms で不透明度 .81）。URL は変わらない。声優・ボイスは無い。
- **ニュース（/news/）**：React の一覧で JSON 37件を一度に取り、12件ずつ Show more。絞り込みの選択は分類が News の1つだけ、打つたびに絞る検索、0件は1行の文。札に日付は出ない（JSON に timestamp はある）。最新 2026-10-21。
- **ナビ**：headroom.js（下へで隠れ上へで出る、tolerance 5）、バー 70px・離れた地 rgba(22,27,31,.7)。ロゴ 165×50 の隣に縁の Buy Now 158×37（SP 107×29）。メニューの中は News・Community・Buy Now の3つ。言語 14。
- **買う（/buy-now-alan-wake-2/）**：React の欄（#aw2-retailer-app）。**機種3（ロゴの札 359×100、SP 165×80）→ 押すとすぐ「2. Edition」へ → PHYSICAL／DIGITAL（221×46、初期 Digital）→ 版のカード（Digital は Deluxe 7行／Standard 1行、Physical は Deluxe 8行だけ）→ 店の札（名前の字だけ）＋Change region（70 の国・地域、初期は JSON の geolocation「us」）**。店の JSON（/wp-json/everblox/v1/retailers-2、115KB・65件）を最初に全部取り、選ぶたびの通信は無い。値段は0件。機種と形は URL の # に残る（#/search&platform=ps-5&retail_type=physical）が、版と地域は残らない。Japan × Physical は「No retailers found」の1行。radio の矢印キーで隣の機種へ移ると、その場で次の段へ送られる。
- **表記**：年齢区分（ESRB・PEGI など）は5ページとも0件。権利は「© Copyright 2025」のまま。Cookie の帯 953字が画面の下 264px を覆う。JSON-LD は Yoast の WebPage・Organization だけ。
- **配色・文字**：地 #000 と霧の緑 #1a221e の区画を交互、字・線・ボタンは #97ac9f の1色、黄 #fff36b は Buy now の小見出し・再生の輪・ホバー・フォーカスだけ（CSS に 209回）。Adobe Fonts の aktiv-grotesk と aktiv-grotesk-extended 900 の大文字（h2 45／30px・h3 30／24px・本文 16px／1.63）、woff2 560KB。イージングは cubic-bezier(.19,1,.22,1) が 63回。`prefers-reduced-motion` は CSS に 0件で、reduce でも視差と fadeIn 3s が動く。
- **重さ**：measure.js：top PC 14.24／SP 14.59MB（PNG 9,628KB）、news 4.58MB、記事 2.56／2.42MB、buy 6.41MB、remastered 19.37MB（ロゴの mp4 3840×2160・3秒 12,876KB）。inspect：FAIL 1（1440 の横スクロール）／WARN 14。

## 真似る型（Z-A・P3R・Expedition 33・Baldur's Gate 3・Sea of Stars・Cyberpunk 2077・FINAL FANTASY VII REBIRTH・ドラゴンクエストVII Reimagined・モンスターハンターワイルズ・スプラトゥーン3・オクトパストラベラー0・龍が如く 極３・VALORANT・Marathon・Lies of P・Hytale・Alan Wake 2 の17で確かめた）
- **機種×版の値段・発売日・年齢区分を、1か所に文字で並べる。**Z-A は商品詳細の仕様表（14項目の定義リスト）、P3R は全ページ末尾の SPEC（7項目、価格は全版を1つの欄に）。どちらも値段と CERO が文字で読めるのはそこだけだった。作るときは、その表を購入の区画にも置き、年齢区分を値段の横に出す。
- **パッケージの買う先は、ストアのボタン1つでなく店の一覧にする。**Z-A はダウンロードカード16チェーン＋ダウンロード番号6ショップの店名リスト、P3R は26店のカード（店舗オリジナル特典つき）を PS5／PS4 で切り替え。店ごとの特典があるなら、店のカードに特典名と版のボタンを入れる。ボタンの名前には店・版・機種を書く（P3R は117個とも名前が無い）。
- **版は「パッケージ／ダウンロード」の2つのタブか区画で分ける。**Z-A は商品5枚を1つの詳細ページの `#anc01〜04` に分け、価格をパッケージ・DL・Switch 2 Edition の別に書く、P3R は 640×60 のタブ2つ。限定版の同梱物は版×品の ○×表にする（P3R：4版×6品）。
- **トップの最初の数画面に「購入」への入口を置く。**Z-A は左の縦帯に「購入はこちら！」「予約はこちら！」、P3R は2画面目（y=1,139）に「BUY NOW!」。特設ページは「購入はこちら」を固定する（P3R：/expansion/ 300×97、/switch2/ 257×51）。 スプラトゥーン3 もトップと相関図の右下に固定の板 209×51（SP 156×72、地 rgba(6,8,10,.75) で KV の上でも読める、赤い点 9.48px）。字を mask の絵にすると名前が空になるので、字は HTML に。
- **最初の画面の真下に機種のリンクを並べ、ヘッダーの右端に買う入口を1つだけ別扱いで置く。**Expedition 33 は AVAILABLE NOW の帯の直下 y=828 に機種4つ（234×91）、ヘッダーは他 15px に対して Out Now だけ 20px の札（132×56）で、▾ の button（aria-expanded）から店4つ（100×41、新しいタブ）。Baldur's Gate 3 も AVAILABLE NOW の下 y 745〜751 に機種5つ、ヘッダー右に Buy now 144×58。Cyberpunk 2077 も題の下 y=584 に機種のロゴ8つ（高さ 32px・2段）、ナビ右端に BUY NOW 140×38 だけ地を塗る。 Marathon（2026-12-19）もヘッダーの右端の BUY NOW 288×60 だけ地を #c0fe04 で塗り、最初の画面の左下の帯に機種のロゴ3つ（416×52、押せない）。Z-A の縦帯・P3R の2画面目の BUY NOW! と同じく、入口は最初の数画面に。
- **版×品の比較は、PC は表、SP は版ごとに開く。**P3R は 4版×6品の ○×（ul と背景の絵）、Expedition 33 は 4版×6品（PC は画像1枚、SP は 362×46 の button 4つで1つだけ開く）。どちらも表が文字の table でないので、作るときは table と `button[aria-expanded]` を同じデータから作る。
- **トレーラーは押してから埋め込む。**龍が如く 極３ は MEDIA 14本を押してから youtube-nocookie の iframe（押して 49ms、閉じると remove）。Z-A はサムネの `<button>` を押して `iframe_api`、Expedition 33 は菱形の再生を押して `iframe_api` → `autoplay=1&mute=1`。どちらも押す前の YouTube の通信は 0（P3R は読み込み時に iframe で 1.5MB）。Baldur's Gate 3 も再生の輪を押して embed の iframe（押す前 0件、押して 1,155KB）。 Sea of Stars も `a.magnific-video` を押して 100ms で embed（押す前 0件、押して 1,406KB）。Cyberpunk 2077 は埋め込まず YouTube の watch へ新しいタブで（押す前 0件）。 FINAL FANTASY VII REBIRTH（2026-11-21）も押す前 0件、押して 150ms で embed（Magnific Popup）。 VALORANT（2026-12-15）は動画でも同じ形：人物の能力の4つのうち、読み込み時は1本目の mp4 612KB だけで、2〜4本目は押して 3,816・2,574・2,021KB。 Lies of P（2026-12-23）も react-player の light で押す前はサムネ 15KB だけ、押して 1,484KB。ただし音ありで操作の帯を消すので（mute=0&controls=0）、作るときは「音が出ます」をボタンの名前に書き、止めるボタンを置く。
- **人物は一覧の列と1人の詳細を同じ画面に置く。**Baldur's Gate 3 は右の縦の列 7人と能力の札（押して 35ms）、Sea of Stars は上にドット絵のタブ 6つ（150×146）と下に名前 52px の詳細（押して 73ms）。Cyberpunk 2077 は横一列の立ち絵 6人（240×540）の名前の札を押すと、その場で 350ms で名前 44px・文 22px が開く。3つとも URL がそのまま・札が button でないので、作るときは名前のある button と `?chara=`（pushState）を足す。
- **買うは「版 → 機種 → 形 → 店」の段で選ばせ、版に無い機種・形は出さない。**Baldur's Gate 3 は版3つで同梱物と店が替わり Physical では Steam・GOG が消える、Cyberpunk 2077 は版3つ→機種（Ultimate 5・本編 6）→ Digital／Retail → 店（押して 58ms）。どちらも値段0件・選んだ値が URL に残らない・版の部品に Tab が届かないので、作るときは版と機種を button（aria-pressed）にし、値段を出し、`?edition=&platform=` に残す。 FINAL FANTASY VII REBIRTH（2026-11-21）は逆の「機種 → 版 → 店」で、機種4つごとに出ている版だけを残す（Switch 2 3・Xbox 2・PS5 6・PC 3）。機種が4つ以上で版の揃い方が機種ごとに違うときは機種を先に、版が主役（Ultimate・拡張）のときは版を先に。FF7 は値段を会社共通の API の23件から文字で入れており、値段0件の2つより一歩進んでいる。 Lies of P（2026-12-23）も版が先：引き出しの「1 Edition Selection → 2 Platform Selection」で、版4つに出ている店だけ（Complete Edition 2・本編 5・DLC 4・衣装 4）。値段0件は同じ。

- **人物は1人1URL にし、顔の札を陣営→小見出しで分けて詳細の下に常に置く。**Z-A は3グループ（5・2・14人）で1人1ページ、FINAL FANTASY VII REBIRTH は「仲間たち 9」「神羅カンパニー（統べる者1・タークス4・ソルジャー2）」の見出しの下に 31.5px の顔の札16個を、どの人物のページにも出す（swup で 650ms）。札は名前のある a にし、今の人に aria-current を付ける（FF7 は class だけ）。 VALORANT（2026-12-15）は30人を /en-us/agents/jett の形で、title・h1 も人名。一覧は 3:4 のカード 312×475 を4列。

- **機種を先に選ばせ、その機種で出ている版だけを出し、機種ごとに選んだ版を覚える。**FINAL FANTASY VII REBIRTH は機種4 → 版（3・2・6・3、出ない版は width 0）、ドラゴンクエストVII Reimagined は機種8 → 版（5・5・5・2・2、体験版・DLC・特典早見表は版を隠す）で、機種を行き来しても版が残る（押して 59〜92ms・0KB）。作るときは role="tab" と矢印キー、選んだ機種と版を `?product=&edition=` に書く（DQVII R は読むだけ）。 モンスターハンターワイルズも機種4（191×92、選んだ地は機種の色）→ 版のカード（PS5・Xbox・Steam は2、Switch 2 はDL 2＋パッケージ4）で、値段を文字で出し店名のボタンを版ごとに（Steam は2店）。ただし Switch 2 は値段の行が消える（rule 38）。 基本無料なら、機種を選ぶ1問だけのページにし、各ボタンから店（PC は自社の配布）へ直接（VALORANT：/platform-selection/ の3つ 203×64）。 Alan Wake 2（2026-12-31）も機種3 → 形2 → 版（Physical では Deluxe だけ）→ 地域の店で、機種を押すとすぐ次の段へ送る（ただし矢印キーでも送るので見比べられない。進むのは Enter か「次へ」に）。
- **ニュースの種類（や機種）の札は、0件になるものを押せなくする。**FINAL FANTASY VII REBIRTH は機種の札（opacity .5）、ドラゴンクエストVII Reimagined は種類のタブ（JSON にある種類だけ --disabled を外す）。DQVII R はタブの色（緑・赤・橙・青）と札の種類の色をそろえる。作るときは件数を札に書き、disabled の字も 4.5:1 を保つ。
- **全ページの部品を、作品の世界の1つの形にそろえる。**Cyberpunk 2077 は角を落とした cp-btn 232×48 と切り欠きのナビ、ドラゴンクエストVII Reimagined はゲームの窓の金の額縁（ナビ 1440×76・見出し 461×165・お知らせの札 405×366）と緑のフェルトの地。ただし DQVII R のように字まで画像にしない（値段・物語が読めない）。 モンスターハンターワイルズはロゴの「輪」を右の縦ナビの印・メニューの丸 83×83・メニューのいまのページの印に繰り返し、なぞったときの反応を全部品で同じ黄緑の drop-shadow 2重（rgba(240,255,0,.3/.4)、filter .3s ease）にそろえる。 スプラトゥーン3 は作品の中のインク・テープ・ステッカーを、MENU の紫の丸 97×96・閉じる「トジル」のしぶき・傾けたテープの見出し・ピンで留めた写真の人物の札・研究所の紙のレポートにし、なぞる反応を全部 transform 250ms cubic-bezier(.34,1.3,.64,1)（index.css に138回）にそろえる。 VALORANT（2026-12-15）は色3つ（#ece8e1 239回・#0f1923 222回・#ff4655 165回）と Tungsten の題で5ページをそろえ、章の地を 生成り・紺・赤 で替えて区切る。 Lies of P（2026-12-23）は押せるもの全部（BUY NOW 180×59・SIGN UP・VISIT SUPPORT・クッキーの帯）を、金 #796741 の地・内側の点線・両端の鍵の飾り・19.79px 字間 1.2px の1つの形にし、章の題を全部「頭文字 66px の額＋54px の小文字」に、章の地を夜 #12161a と羊皮紙 #d4ccc4 の交代にそろえる。
- **最初の画面に体験版の箱を、機種のボタンごと置く。**ドラゴンクエストVII Reimagined：336×390 に機種6つ（240×27、機種の色）と「詳しく」→ 商品情報の体験版のタブ。FINAL FANTASY VII REBIRTH：最初の画面の右下に体験版の箱 413×139（Switch 2・Xbox の2ボタン）。

- **先の話・くわしい話の前に幕を挟み、「読まなくても遊べる」と先に言い、覚えるかを本人に選ばせる。**FINAL FANTASY VII REBIRTH は人物相関図の前に「ネタバレを含みます」、スプラトゥーン3 はイカ研究所極秘レポートの前に全面の幕（rgba(0,0,0,.93)・のぞいてみる! 267×81・「今後は表示しない」で localStorage）。作るときは幕を章の中だけに置き（画面全体を止めない）、dialog なら Esc とフォーカスを戻し、幕を開けるまで裏の画像を取らない（スプラトゥーン3 は幕の裏で 45,007KB）。
- **版ごとのカードに発売日と値段を文字で書き、販売・配布を終えた版も消さずに「終了」と書いて残す。**スプラトゥーン3 は本編・セット×パッケージ・DL の4枚（6,578円・6,500円・8,480円・9,500円）、セットのパッケージは「※販売は終了しました。」。ドラゴンクエストVII Reimagined は店の特典の札に「配布終了」を重ねる。

- **版を選ぶと、値段・同梱物（特典）・店のボタンの行き先を1枚ずつ一緒に入れ替える。**Baldur's Gate 3 は版3つで同梱物 1行・6行・9行と店が替わり、オクトパストラベラー0 は機種6×版2の10枚の札で値段・特典・店が替わる（切り替えの通信 0件、0.8s）。作るときは札を button と aria-pressed に、見えない札は hidden、選んだ組み合わせを URL に（オクトパストラベラー0 は URL が変わらず、見えない札に Tab が42個届く）。
- **値段は会社共通の値段の表（API）から入れるなら、仕様の表にも全部の値段を文字で置く。**FINAL FANTASY VII REBIRTH は /pricelist/api/public/product/36 の23件、オクトパストラベラー0 は /product/33 を skuId ごとに26回（中身 22種）で、どちらも #spec の表に値段を文字で書く。作るときは API を1回で全部取り、HTML にも値段を書いて API は確かめにだけ使う。

- **最初の画面の行動を1つ（遊ぶ／買う）にし、その上に説明を1〜2文だけ置く。**VALORANT は h1 の一行の説明（28px）の下に PLAY FOR FREE 188×64 の1つ、Marathon は黄緑の帯に AVAILABLE NOW 24px と2文 15px の下に BUY NOW 200×52 の1つ（ヘッダーの BUY NOW も同じ重ねを開く）。どちらも発売日・値段は最初の画面に無いので、作るときは行動のボタンの字か横に値段の始まり（「4,378円から」）を足す。

- **買う入口を何か所に置いても、同じ1つの重ね（引き出し）を開き、ページを移らせない。**Marathon（2026-12-19）はヘッダーと最初の画面の BUY NOW が同じ `<dialog>`（showModal）を、Lies of P（2026-12-23）はヘッダー・最初の画面・下の帯の Buy Now が全ページ共通の `aside` 672px を開く。どちらも role・値段が足りないので、作るときは `dialog` と aria-modal、Esc で閉じて押したボタンへ戻し、閉じているときは inert、版の札に値段を書く。
- **特徴・特集の切り替えは自動で送らず、押した時だけ替え、いまの位置を大きく出す。**Marathon は札5つ（aria-pressed、押して 92ms）、Lies of P は4枚の送りに「01 / 04」（brilon 46px）と菱形の矢印（8秒待っても送らない）。作るときは矢印・札に名前、← → キー、`?card=` に残す（Lies of P の矢印は名前なし・キーなし）。

## 真似る候補（見本1つ。2つ目で確かめたら「真似る型」へ上げる）
- 人物と世界を同じ2択のタブの部品で見せ、文の左右だけ入れ替えて、2人の主人公・2つの世界の対をタブの数で出す（Alan Wake 2：22px の button 2つ、絵は fadeIn 1.25s）。
- 店は地域で絞り、初期値を見ている人の地域（IP）にし、地域の選び直しを店の下に置く（Alan Wake 2：70 の国・地域、65件の店の JSON 1本）。0件のときは別の形（Digital）か地域へ移るボタンを出す（本家は1行だけ）。
- トレーラーに生年月日の入力を求めない。年齢区分と「暴力的な場面があります」を字で書き、再生は押すだけにする（Alan Wake 2 は DD／MM／YYYY の門で、区分の表示は5ページに0件）。
- 版の札を名前の色で見分け、中身の一覧・PACK DETAILS の見出しも同じ色にして、上から下まで版を色で追えるようにする（Hytale：#bcd85e・#fa7510・#bf4af2）。
- 値段の台に「買う」と「贈る」を 7:2・高さ 48px で並べ、読み込み中は札・値段の行・ボタンと同じ形の骨組みを出す（Hytale の Store：350×500、値段の行 44px）。
- 早期アクセスの注意を、世界・買う・ダウンロードの3か所に同じ言葉で置き、足りない物（コントローラー未対応）を名前で書いて Accessibility へつなぐ（Hytale）。
- PC のダウンロードは、見ている人の OS を当てた主ボタン1つ＋ほかの OS の小さな3つ（Hytale /download）。
- 章の菱形ナビは画面の半分を過ぎてから出し、いまの章を aria-current="location"、押したら章にフォーカスを移し、reduce では smooth をやめる（Hytale /game）。作るときは IntersectionObserver で拾い、SP では本文に重ねない。
- 章の題を「頭文字を四角い額に入れた大きな1字＋小文字の残り」にし、全ページの章で同じ形にする（Lies of P：66.07px の額＋54px lowercase）。頭文字は `span` で割らず `::first-letter` で（Lies of P は「L ies of p」と読まれる）。
- 章の地を2つ（夜・羊皮紙）で交代させ、境目を作品の素材の形（インクのにじみ）で破る。羊皮紙の章の下の角を大きく丸める（Lies of P：#12161a／#d4ccc4、にじみ 986KB は重いので SVG か小さい画像に）。
- 版の札の店の行き先を、パッケージの通販（iam8bit）まで同じ段に並べる（Lies of P の Complete Edition：Nintendo と iam8bit）。
- 最初の画面の右に縦の列（288px＝画面の 20%）を1本置き、縦に組んだ題と世界の細かい記号だけを入れ、その幅をヘッダーの「買う」の札と同じにする（Marathon：x 1152・幅 288 でそろい、列が流れ去っても札が残る）。
- 開幕の動きを PC の幅と `prefers-reduced-motion: no-preference` のときだけにし、全部 1.8 秒で止める（Marathon：四角 .8s・ナビの clip-path .8s・帯 .6s・点滅 .5s）。
- 外へ出るリンクは字の後ろに等幅の `[↗]` を付ける（Marathon：ナビ・メニュー・フッター。ニュースのカードに付けていないのは rules 54）。
- 1つのサイトで2本の作品を売るなら、作品ごとに地の色を1つずつ決め、最初の画面を左右 50:50 に割り、ナビの札も2つにする（龍が如く 極３：左 #c20909・右 #000、札 276×30、STORE の地も左右 #000／#920000）。
- トップのニュースを「何のページが増えたか」の記録にし、増えたページへのリンクを文に埋め、28日以内は NEW（龍が如く 極３：16行に a 30本以上）。
- 人物を1つの dialog の中で全員一周し、下にサムネを全員ぶん（龍が如く 極３：15枚の loop）。作るときは #cast-名前 を足す。
- 版の札のすぐ下（店のボタンより上）に、間違えやすい注意を1行（オクトパストラベラー0：Switch 版の札に「Switch 2 版へアップグレードすることはできません」13px・行間 24px）。
- 特典は中身を数で書く（オクトパストラベラー0：HP回復のブドウ（大）×5・SP回復のプラム（大）×5・全回復のジャム×2、e-STORE 特典のメモ帳 182mm×128mm）。
- 人物の前後の矢印を端でつなぎ、下に全員の顔の札を並べていまの人に印（オクトパストラベラー0：01 の前は 17、103×103 が17枚。ただし札と矢印に名前が無い）。
- 世界観の絵を白黒から色へ戻して見せる（オクトパストラベラー0：grayscale 3s 遅れ 1.2s、染みの形の mask 0→200% 4s）。作るときは opacity で白黒の写しを消し、reduce では最初から色。
- 章題を3層にする：後ろに暗い大きな英字、前に生成りの英字、下に色の日本語（モンスターハンターワイルズ：9rem #473e36 字間 1rem／12rem #fcf5de／2rem 700 #dddc4a）。後ろの英字は aria-hidden に。
- 人物を組の切り替え（主人公一行／その他）で1ページに左右交互に並べ、切り替えを人物の上と下の両方に置く（モンスターハンターワイルズ：5人／6人、立ち絵 832×887）。作るときは組を `?group=`、1人を `#名前` で指せるようにする。
- 作品のサイトとシリーズのニュースを分け、ニュースは種類の色の字とカードの左の線で見分ける。種類はページごと（/category/goods/）で URL を持つ（モンスターハンターワイルズ）。
- 3部作・シリーズの帯を全ページの最上段に置き、本作の色を替える（FINAL FANTASY VII REBIRTH：73px、1作 480×34、作の色 #107c0f・#850303・#013f99）。まだ出ていない作はリンクにしない。
- ニュースの記事ごとに対象機種のフラグを持たせ、カードに機種の札を出し、機種で絞る（FINAL FANTASY VII REBIRTH：50件。0件の札を押せなくする所は「真似る型」へ上げた）。種類と機種はどちらを押しても互いに残す（FF7 は種類で機種が戻るので直す）。
- 物語の章に、押すと意味が出る言葉の札を4つ置く（FINAL FANTASY VII REBIRTH：#神羅カンパニー・#セフィロス・#クラウド・#鋼鉄の都市ミッドガル、.23s）。札は button と aria-pressed に。
- 機種ごとの違い（携帯モード・PS5 Pro・Steam Deck）を、買う欄の手前に機種ごと3項目で並べる（FINAL FANTASY VII REBIRTH の byPlatformSec）。
- 人物を作品の書類の形で見せる：固有名を帯で隠し、開くと読める。下に署名と日付の空欄（Cyberpunk 2077 の Phantom Liberty の DOSSIERS）。
- 割引はページ上の札と、機種・店のボタンの角の札の2か所に（Cyberpunk 2077：DISCOUNTS UP TO -50% と PS5 の角の -50%）。
- 発売から時間のたった作品は、最初の画面に発売日の代わりにプレスの評3つ、紹介のタブの先頭に最新の無料更新（Cyberpunk 2077）。
- 全ページの下端に、音楽プレーヤーとストア6つを1本の固定の帯で（Sea of Stars：PC 1090×70、SP 390×58 はストアだけ。ストアは aria-label 付き）。作るときは音は押してから取り、動画を開いたら止める。
- 世界のしくみ（昼夜）を、回せるつまみで見せる（Sea of Stars：99 コマ、直径 566px）。作るときはつまみを `role="slider"` と矢印キーに。
- 終わった作品のお知らせは、FAQ の1問に更新の歴史を年つきでまとめ「これ以上の予定なし」と書く（Sea of Stars）。
- 版を選んだ状態をハッシュで指せる（Baldur's Gate 3：`#buy-standard`・`#buy-dde`・`#buy-de`）。
- 年齢区分を地域ごとに並べる（Baldur's Gate 3：ESRB・PEGI・USK・ACB の4つに地域名。ただしフッターだけで画像に alt なし）。
- 人物のタブは `role="tab"` の roving tabindex（選んだ札だけ 0、← → でフォーカス）にし、選んだ札は面を抜いて文字だけにする（Expedition 33：8人、高さ 30px、他の札は #ECCFA3 の面）。ただし URL は変えていないので、作るときは #名前 を足す。
- 写真・動画を作品の画風の縁（Expedition 33 は絵の具のかすれの PNG）で切り抜き、見出しを1つの記号（« »）で挟んで、全ページの部品をそろえる。
- ニュースは種類のタブに件数を出し、12件ずつ増やす（Z-A）。
- 人物ごとに色を1つ決め、一覧の地と詳細の面を同じ色で塗る。選ばれていない人は単色にする（P3R：11色、`_off` 画像）。文字は濃紺（#1d384a なら全色で 4.46 以上）。
- 人物の詳細は「名前（一番大きく）→ CV → PROFILE → 紹介5〜7行 → 動画と画像」（P3R：39px 700 字間 3px、紹介 17px／1.9）。
- 作品のモチーフ（P3R は水）をローディングとモーダルの縁の部品にする。SVG の path 1本を速さ違いで4回使う（3・5.5・13・20秒）。

- 店ごとの特典は店の色の札で縦に並べ、配り終えた札も消さずに「配布終了」を重ねて残す（ドラゴンクエストVII Reimagined：e-STORE #2681ac・Amazon #c16708・イオン #b3007e、終了は 22.5px・600・#dedede）。
- シリーズの古い作品の作り直しは、最初の画面に「はじめての人向け」の入口を置く（ドラゴンクエストVII Reimagined：巻物の札 342×153 → /beginner/）。
- 人物の詳細の背景を人ごとの場所にする（ドラゴンクエストVII Reimagined：マリベルは海の中、ガボは山）。

- 人物を相関図にする：方眼紙の板に写真をピンで留め、矢印の上に一言のセリフ。拡大は 0.15 刻み4段、ドラッグで送る、1人は URL のハッシュで開き戻るで閉じる（スプラトゥーン3：板 1824×1368・31人・#modal_character-N）。作るときはハッシュを名前に、Esc で閉じ、拡大・閉じるに名前を。
- お知らせの日付を作品の字（手描きの数字の絵）で組み、1字＝1つの span に字ごとの幅、字は DOM に残す（スプラトゥーン3：data-num、0＝0.8333vw・1＝0.5208vw）。
- 世界のページで、場所（店・施設）ごとに店主を名前＋一言で紹介する（スプラトゥーン3：ブキ屋「ブキチ 豊富すぎる知識と、確かな目利き」など5組）。
- メニューの項目に、その中身を更新した日の札を付ける（スプラトゥーン3：レポートに「11.17 UP」）。
- 区画の動画を、今の幅の方（PC／SP）だけ `data-src` から手前 600px で取り、見えている間だけ再生し、幅の境をまたいだら読み直す（スプラトゥーン3：PC で SP の mp4 0本、最初の画面の転送に動画 0）。

- 世界観の物語のページの代わりに、遊ぶ場所の一覧を世界にする：名前＋1〜2文＋俯瞰図＋写真5枚の横送り（VALORANT /maps/：14 マップ、写真 169／170枚が lazy）。名前は h2 に。

## 反面教師
- 頭文字を飾るために見出しの1字目を `span` で割り、読み上げ・検索で別の語になる（Lies of P：h2「L ies of p: complete edition」「A wards & accolades」「S tep into the darkness」「F eatured news」）。
- 英語（米国）版のニュースの日付を日／月／年で出す（Lies of P：05/08/2026・23/09/2025）。`<time datetime>` と地域の書き方に。
- 絞り込みの件数と中身が合わない（Lies of P：Patch Notes で「Showing 6 / 9 (29)」なのに1枚目が Updates の記事）。もう一度押しても外れない。
- 他のページの先読み（Next の Link の RSC）がページの 20〜35%（Lies of P：展開後 1.33〜2.33MB、言語の一覧をなぞるだけで 9件・1,393KB）。先読みはなぞった1件だけに。
- トップの最初の画面に行動のボタンが無く、買う入口がヘッダーの 69×24 の字だけ（Lies of P の /en-us/home。本編と DLC のページには BUY NOW 180×59 がある）。
- 最初の画面の 15 秒の mp4 が PC・SP とも約 20MB で、reduce でも流れる。止めるボタン（60×60）はある（Marathon）。reduce では poster だけにし、SP は短い・小さい版にする。
- 存在しない URL（/buy・/xyzabc）がステータス 200 で title「Error」（Marathon）。404 を返す。
- 言語で章を出し分ける：世界の資料の章（地表データ）が日本語版にだけあり、英語版から辿れない（Marathon）。
- 共通ヘッダーの告知の帯の画像を、PC 用・SP 用とも幅にかかわらず全ページで取る（VALORANT：PNG 4枚 10,030KB、SP 用 5120×2000 を 390×148 に）。帯は画面の下に固定で PC の 23% を覆う。
- 能力（人物の中の切り替え）を img（tabIndex −1・alt ""）にして、キーボード・読み上げで替えられない。人物のカードの a に role="button"（VALORANT）。
- 赤の地に生成りの字のボタンが 2.75:1（VALORANT：PLAY FOR FREE・機種のボタン3つ）。地を #c4202d まで暗くすると白で 5.4:1。
- 戦闘の YouTube 2本を読み込み時に YT.Player にし、同じ base.js 1,949KB を2回取る（龍が如く 極３、押してから埋める MEDIA と同じページで）。
- 区画を opacity:1% で置いて見えるまで描かない。全体のスクリーンショットや印刷が地の色だけになる（龍が如く 極３）。
- 値段の画像と alt が食い違う（ドラゴンクエストVII Reimagined：画像 8,778円・alt 8,878円が8か所）。物語の8行を alt="" の画像にする（同 /story/、本文 0字）。
- 閉じている購入の重ねの店リンク18個が、Tab の最初に入る（ドラゴンクエストVII Reimagined の会社共通ヘッダー）。閉じた重ねは inert に。
- 買う導線に値段を1つも出さない。店のデータ70行にも値段の項目が無い（Cyberpunk 2077 の /buy）。版を選ぶ3つの箱が `div` で Tab が届かず、機種のボタン5つはロゴが背景の絵で名前が無い（同）。
- ニュースレターの欄のために、全ページで reCAPTCHA 3,384KB を読み込み時に取る（Cyberpunk 2077、buy の 61%）。
- 4ページの title が同じ文、拡張と購入のページに h1 が無い（Cyberpunk 2077）。年齢区分がフッターの背景の絵だけ（同：ESRB M）。
- 図鑑を1件1URLにしても replaceState で替え、戻るでサイトの外へ出る。知らない名前を 404 にせず最初の人へ送る（Sea of Stars の Compendium）。発売後も図鑑の下が「Wishlist」のまま（同）。
- 見えない区画の動画7本を読み込み後に全部取り、SP では全部再生する（Sea of Stars：SP 24.4MB）。
- トップで、最初の画面に要らない連番画像・動画をスクロール前に全部読む（Z-A：33MB）。
- 仮想スクロールとループ動画に reduced-motion の逃げ道が無い（Z-A）。
- CERO が購入の入口（トップの購入ボタン付近・フッター）に無く、商品詳細の奥だけにある（Z-A）。
- キャラクター詳細に前後の人物へのリンクが無く、一覧に戻らないと次へ行けない（Z-A、P3R のモーダルも）。
- 開くたびに告知のポップアップで最初の画面を覆い、閉じたことを覚えない（P3R：6.4秒のローディングのあと 1280×790）。
- 値段を alt の空の画像にする（P3R：top の8つ）。販売店のボタンに名前が無い（P3R：117個）。
- 人物のカードが href の無い `a` で、キーボードでは開けない。モーダルは Esc で閉じない（P3R）。
- SP を `width=750` の固定の viewport で縮める（P3R：本文が実寸 10.4px）。
- 年齢区分をフッターの画像1枚だけにする（Expedition 33：ESRB M、168×112 に引き伸ばしてぼやけ、alt「Jpeg V1.jpg」）。値段を1つも書かない（Expedition 33：5ページで0件）。
- 版の比較表を画像1枚にする（Expedition 33：`SKU_Matrix.png`、alt はファイル名）。人物のタブに URL が無い（Expedition 33：8人とも同じ URL）。
- 見えていない区画の背景動画を読み込み時に取る（Expedition 33：Launch Trailer の背景 1080p 9,126KB、`preload="none"` でも autoplay）。
- 日本語フォントを全字形の OTF のまま毎ページ取る（P3R：8,970KB、/stores/ の 88%）。PC でも SP 用の動画を取る（P3R：4本 9,335KB）。
- 版と機種を選ばせて、値段を1つも出さない（Baldur's Gate 3：top 0件、/merch の Deluxe €79.99 だけ）。店のボタンを SVG のロゴだけにする（同：最初の画面5つ・購入5〜3つ）。版のボタンを href の無い `a` にして Tab が届かない（同）。
- 固定のナビに地を敷かず、下がると本文に重なる（Baldur's Gate 3）。CMS の空欄（「[Missing Label]」「Subpage 1〜4」）を出したまま公開する（同）。
- 区画ごとの動画を全部 autoplay にして読み込み時に取る（Baldur's Gate 3 の /about：7本 88,269KB、1本は2回）。
- 値段は出るのに店のボタンが無い版を、販売終了とも書かずに残す（FINAL FANTASY VII REBIRTH：PS5 の Deluxe 15,800円・Collector's 49,800円は体験版のボタンだけ）。終わったなら「受付を終えました（日付）」の押せないボタンを置く。
- 見えない区画の mp4 まで SP で全部取り、SP が PC より重い（FINAL FANTASY VII REBIRTH：top SP 54.57MB／PC 34.69MB、mp4 9本 38,546KB。SP 用の属性があるのに main story は _pc の mp4）。
- くわしい話の幕の印「今後は表示しない」を既定で外し毎回出す、幕の裏で原寸の PNG を lazy なしで取る（スプラトゥーン3：レポートで 36,116KB・img 174・6秒で 45,007KB）。
- 固定の購入ボタンの字を mask の絵にして、リンクの名前を空にする（スプラトゥーン3：209×51、`label_buy.svg`）。相関図の拡大・縮小 84×56 と人物の閉じる 110×100 も名前なし、Esc で閉じない。
- 人物のハッシュを通し番号にする（スプラトゥーン3：#modal_character-5 が 8号）。並べ替えで壊れ、URL から人が分からない。
- 商品情報のページ内の「いまの章」を薄い灰 #ccc（白の上 1.61:1）で示す、CERO の icon を alt 空にする（スプラトゥーン3）。
- 読み込みの幕を、全部の絵（img 198枚）と背景の YouTube を待ってから外す（オクトパストラベラー0：top PC 9.05〜10.70秒）。しかも幕の imagesLoaded が `<picture>` の PNG の予備を取り直し、PNG 72,898KB と WebP 17,127KB を両方取る。幕で待つのは最初の画面の絵だけにし、imagesLoaded を使うなら currentSrc で確かめる。
- 発売後も絵の文字だけ替えて alt を替えない（オクトパストラベラー0：「好評発売中」の絵の alt が「予約受付中 PRE-ORDER」、店のボタン18個が「予約受付中」）。売り方の言葉は文字で組む。
