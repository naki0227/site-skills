# イベント・ライブ（フェス、ライブ、展示、eスポーツ）

## この下位タイプで特に見ること
日程と会場、チケットの販売段階、当日の案内

## 下位の型
同じ「イベント」でも、見本で別れた。作るものがどちらに近いかを先に決める。
- **チケット制のフェス・ライブ**（Lollapalooza、Primavera Sound、Tomorrowland Thailand、Flow Festival、Le Guess Who?、Øyafestivalen、Montreux Jazz Festival、Way Out West、Sónar Barcelona、COUNTDOWN JAPAN 26/27、ARABAKI ROCK FEST.27、FUJI ROCK FESTIVAL '26）：最初の画面は出演者のポスターかチケット、出演者の一覧と時間割が中心、購入ボタンが全ページに。
- **配信が主の授賞式・ショーケース**（見本は The Game Awards、Summer Game Fest）：会場の券は少なく、主な行動は「カレンダーに入れる・どこで見るか」。中心は本番までの日数・候補と受賞者・過去の回。トップは本番の前・最中・後で形を替える。
- **見本市（ゲームの展示会）**（見本は TOKYO GAME SHOW 2026）：主役は出展社の名簿と券。名簿の絞り込み（コーナー・頭文字・語）を URL に残し、1社から会場図のその位置へ跳ぶ。会期の前後の知らせは CMS の1欄の帯で全ページに。
- **入場無料か少額の、日本の地方の催し**（陶器市・祭り・マルシェ。見本は笠間の陶炎祭。入場券制の市場＋音楽の野外の催しの 森、道、市場2026 は、出店者の名簿〔530店〕ではこちら、券と出演者〔108組〕ではチケット制のフェスの型を持つ）：買うボタンは無い。中心は会場図・出店者一覧・行き方と駐車場・雨の扱い。出店者は数十〜数百件、会場図は印刷物（PDF）が正本になりやすい。

## 見本の実測

### Lollapalooza 公式（https://www.lollapalooza.com/ ・ 2026-10-25 解剖、会期 2026-07-30〜08-02 の約3か月後。歩いた5ページ：/・/beyond-the-music・/lineup・/schedule・/tickets）
- **枠**：5ページとも「告知帯 48px（SP 72px、#dbafe0、Inter 16/24 #000）→ 固定ヘッダー 92px（SP 78px）→ 本文 → 協賛 1,014px → フッター 536px」。下層の見出し区画は「h1 62/68.2 → h2 38/41.8（2行）→ 青いボタン1つ」で揃う（SP 46/50.6・28/30.8）。
- **最初の画面**：開催後は物販（h1「NEW MERCH DROP」、左に文・右に商品写真、背景はモノクロの街並み 3000×1921 を 1440×771 で）。ヘッダーはロゴ 230×48＋1px の縦線（60px）＋「Chicago, IL／Grant Park／July 30–Aug 2, 2026」の3行（Golos Text 16/20・500、SP 12/16.8）、右端に TICKETS 117×56（SP 89×46）。
- **ヒーローの配置**：CMS の `data-alignment`（left／center／right）・`data-poster`（horizontal／vertical／slider／空）・`data-vertical-padding`（small 2rem／medium 4rem／large 5rem 0 20rem）を CSS だけで受ける。横長の絵は文を最大幅 50%・すき間 48px 5%。
- **部品の値**：地 #17120f、文字 #f6f6f6（17.2:1）、青 #32c3e2（文字 #17120f で 8.89:1、ホバー #22a0bb）、ティール #00ae99（リンクのホバー #11d6be）、黄 #d7df17、ピンク #dbafe0、赤 #fb4a40、灰 #b6b6b6。見出し Anton 400 だけ（大文字・行間110%・`text-wrap:balance`）、本文 Golos Text 16/24、ボタン Anton 28/28・字間 .01em・padding 12px 16px・角 2px・高さ 56px（SP 18.08・46px）。CSS の transition は .2s が 24 か所で最多。
- **スクロール演出（top）**：GSAP＋ScrollTrigger＋SplitType。見出しを pin（`+=2.5×svh`、PC で約3,150px）し、1字ずつ #686868 → #fff（stagger .075、1.5×svh で全字）。動画の枠は幅 60% → 100%・角 .75rem（start top 50%〜top 0%、scrub 1）。続いて1枚＝100vh の色箱4枚（写真 y 110%→0 .6s、見出しの行 y 100%→0 .4s、箱の色 .4s：#e2abe2 → #d0df00 → #fb4a40 → #00ae99、下端は破れ目）。
- **進捗バー**：ヘッダー直下に sticky（top はヘッダーの高さを JS で代入）、高さ 1rem、塗りは #00ae99 の幅 = 演出区画の progress×100%（区画は約7,800px）。
- **ナビ**：左の3本線 → 幅 400px（25rem、SP は全幅 100dvh）のドロワー、transform .4s（押して画面に入るまで 501〜510ms）。主項目 8件 Golos 20/20・間 1rem（SP 16）、白線のあと副項目 16px（SP 12.8）と TICKETS。左端に白黒ゼブラ帯、左上に赤・青の切り欠き。
- **動画**：`autoplay muted loop playsinline preload=metadata`、poster なし。PC 用 4,303KB・SP 用 4,090KB の2本で、PC 幅では2本とも取得、SP 幅は SP 用だけ。
- **出演者・時間割**：ラインナップは画像1枚（1440×1800 を 592×740、alt 空）、時間割は日ごとの画像4枚（表示 864×1080）を `<a href="#">` のタブ4つで切り替え（最初は最終日、60〜96ms）。タブは Anton 28/28・枠 2px #f6f6f6・選択中は地 #f6f6f6、SP は全幅・高さ 44px の縦並び。4枚とも `loading=eager` で見えない3枚も取得。共有ボタンは画像を File にして `navigator.share`。
- **世界観（beyond-the-music）**：体験カード45枚を3列（間 1rem／行間 1.5rem、地 #f6f6f6、画像の内側余白 1rem、h3 Anton 32/35.2、本文 16/24、矢印つきリンク Anton 20・下線 1px・矢印 .25rem を .2s）。
- **買う**：開催後の /tickets は黄 #d7df17 の帯（12.8:1）に h1・h2・お知らせ登録ボタンだけ。券種・価格・次回の日付なし。ヘッダー・ドロワー・top の演出後・各ページの見出し・フッターの5か所から /tickets か /signup へ。
- **協賛**：45社を #f6f6f6 の 112px 角・8列・間 32px（SP 80px・4列・間 16px）、ロゴは grayscale・最大幅 7rem、alt あり。27枚が `sizes="100vw"` で、1社のロゴは 1,328KB の PNG を 112px で表示。
- **表記**：`lang="en"` のみ・hreflang なし。JSON-LD は Event／Place／PostalAddress（開催後も EventScheduled、offers・performer なし）。下層4ページの h2 が「…KNOW ABOUT KNOW ABOUT…」と重複。
- **安全**：`prefers-reduced-motion` は CSS・ページ内とも 0件。991px 以下で `*:focus{outline:none}`、PC はメニューボタンだけ `outline:2px solid blue`（2.16:1）。スライダーの自動送り（4,000ms）は IntersectionObserver で画面内だけ。
- **重さ**（展開後・解析タグ除く）：top PC 21.21MB（動画 8,392KB・画像 9,057KB・JS 3,467KB）／SP 14.01MB、beyond 12.51／4.74MB、schedule 6.23／4.68MB、lineup 5.49／4.37MB、tickets 5.44／4.61MB。どのページも JS 3.2〜3.5MB（Zendesk 1.2MB・Mailchimp 0.7MB・OneTrust 0.5MB）。top PC は 42 ホストと通信、tickets PC の転送 3.74MB のうち 57% が Webflow 以外。Oswald を6太さ読むが歩いた5ページでは見えない。

### Primavera Sound Barcelona 公式（https://www.primaverasound.com/en/barcelona ・ 2026-10-31 解剖、2027-06-02〜06 の約7か月前・一般発売中。歩いたページ：/en/barcelona・/en/nobody-is-normal・/en/barcelona/lineup・/en/artist/massive-attack・/en/news・/en/barcelona/tickets-info-barcelona）
- **枠**：React の SPA（Tailwind＋Radix）。ヘッダー 72px（SP 96px）は固定しない。Barcelona のトップは「ポスター 1440×620 → チケットの帯 → Revolut の帯 → YouTube 1440×810 → ショップの帯 → News → メール登録 → Relive → 協賛4段 → フッター」。title・description とも「Tickets for…」で、トップはチケット売り場の顔。
- **最初の画面**：点の色と出演者の名前（大きさ3段・closing set・日曜の別枠）を焼き込んだ jpg（PC 2000×861・SP 800×1067 の別画像）。alt は画像の URL、リンクなし。日付・会場は画像の中のカタルーニャ語だけで、文字で出るのはメガメニューの「02 - 06 JUN, 2027 PARC DEL FÒRUM, ES」（12px 等幅）。SP 画像のいちばん小さい名前は画面で約 6px。
- **出演者一覧（Artists A-Z、/en/barcelona/lineup）**：150組を、地 #efeae7 の上で GT America Standard Black 30px／50.7px（1.69）・中央揃え・「•」区切りの1本の文字の流れに。名前は全部 h2。PC は `a href="/en/artist/<slug>?e=primavera-sound-2027-barcelona"`、SP（24px／40.56px）は span でリンクでない。ホバーから 68ms で約 296×220 の写真のカード（濃い帯に名前 16px・VIEW PROFILE、星と ×）。ホバー色 #7dd6ad は地と 1.45:1、フォーカスではカードが出ない、SP の VIEW PROFILE は 103×16px。見出し 360px にポスターの点。トップの本文から A-Z へのリンクは0本（メガメニューの中だけ）。
- **1組（/en/artist/massive-attack）**：白黒写真 1400×620 に h1 40px・900 白。左に NEXT DATES（白い札「Primavera Sound Barcelona 2027」・会場 10px・TICKETS 128×32）と PREVIOUS CONCERTS（日付｜フェス名）、右に本文を5つの問いで（Where to start?／What you should know／What you don't need to know but is cool／Why are they at Primavera Sound?／You'll like them if you like...）。前後の出演者へのリンクは無く、パンくずの /en/artist は 404。YouTube は autoplay=0 だが iframe は読み込み時に作る。
- **ナビ**：FESTIVALS（`aria-expanded`・`aria-controls`）のメガメニューに、フェス5つのタブ（等幅 14px・字間 .7px、他は #b8c2cc＝白と 1.81:1）、名前 60px Black、日付と会場の1行、黒い丸の TICKETS、5列の目次（2027 EDITION／TICKETS 5／INFO 5／ACCESSTICKET 2／YOU MAY ALSO LIKE 4）。SP は検索・アカウント・3本線が各 32×32（3本線に名前なし）。
- **チケット**：タブ2つ（GENERAL SALE／PRIMAVERA PRO、716×56・SP 143／154×36、選択中は黒地白字、他 #e4dfda、押して 110ms で中身が替わる）の下に、券種1行（白・64px・間 8px）＝赤い＋・名前 18px 700・「|」・札（等幅 12px・角 8px、On Sale #7dd6ad／VIP #f8d628）・FROM 12px 等幅＋値段 22px 900＋「+ fees」16px・BUY 128×32（丸・#7dd6ad・12px）。行を押して 64〜82ms で Radix の Accordion が 0.3s で開き、説明1文。BUY は 103ms で「Select your selling platform」（892×772）に Fever と Installment Plan（AccessTicket）の2行、どちらも新しいタブ。一般4券種は Revolut 払いが €20 安い（€330／€350、VIP €525／€545）。
- **チケット案内（Tickets Info）**：左に「\ GENERAL SALE・\ MINORS・\ ACCESSIBLE TICKET・\ FAQS」（等幅 16px・#f60）、右に本文 Tiempos 14px／21px と同じ帯。地元割はバルセロナ都市圏 10%（住民登録の証明を出し、割引コードがメールで来る）、未成年は 0〜12歳無料（大人の券に紐づけ）・13〜17歳割引・15歳以下は保護者同伴、車いすは申込フォーム、FAQ 5問。本文の値段（一般 €360・VIP €560）が帯の FROM（€350・€545）と食い違う。
- **世界観（Nobody is Normal）**：性暴力・差別のない祭りの約束のページ。h1 1つ・本文 14px、相談のブース2か所と監修団体を書く。
- **ニュース**：全フェス共通のモザイク3列（大カード：写真の上に白 26px／37.18px、小カード：写真半分＋16px）。BY EVENT の6つで絞る（押して 86ms で一覧を読み直す、選択中 #7dd6ad、`aria-pressed` なし、URL は変わらない）。最初 18件・LOAD MORE。カードに日付が無い。札は白 10px on #7dd6ad（1.74:1）。英語版にスペイン語の見出しが混ざる。
- **部品の値**：地 #efeae7、行・ヘッダー #fff、文字 rgba(0,0,0,.87)（地と 13.93:1）、ミント #7dd6ad（黒文字 12.09:1）、本文のリンク #f60（地と 2.46:1）。書体は自前の woff2 で GT America Mono（ナビ・ラベル 14px 大文字・字間 .7px）、GT America Standard（名前・値段）、Tiempos Text（本文 14／21）。body の既定は Roboto 14px で読み込んでいない。
- **表記**：`<html>` の lang が空（6ページとも）、hreflang 4本（en・es・ca-es・pt）と canonical はある。言語の切り替えはフッターの ES｜EN｜CA｜PT だけ。viewport は `maximum-scale=1.0, user-scalable=0`。JSON-LD 0件。
- **ポップアップ**：Cookiebot（Marketing 75件）を拒否しても、読み込みから 7.0〜7.3 秒で Braze のニュースレターの全画面 iframe（1440×900／390×844、見出しに絵文字、閉じるは名前なしの button、Esc で閉じる）。
- **動き**：ほとんど動かない。行の開閉 0.3s・BUY のダイアログ・カード。`prefers-reduced-motion` は CSS に2件（トーストとメニューの引き出し）だけ。top の YouTube は `autoplay=1&mute=1&controls=0` で読み込み時に埋め込む。
- **重さ**（展開後・解析タグ除く）：top PC 23.80MB／SP 23.97MB、1組 20.55／20.80、news 18.10／19.46、buy 16.88／17.19、world 16.82／17.21、A-Z 16.72／17.00。どのページも JS 13.0〜16.5MB（vendor.bundle.js 5,585KB・main.bundle.js 2,421KB・Stripe 3.7MB）と CSS 2.9MB（Tailwind の全クラス、規則 61,950）。top は YouTube 5,113KB と、PC 用・SP 用の帯の画像を両方（1,268KB）。転送は br で vendor 1,210KB・CSS 412KB。`tools/inspect.js` は top で FAIL 5（横スクロール 4px・書体 7種・SP で 13px 未満 24%）／WARN 9。

### The Game Awards 公式（https://thegameawards.com/ ・ 2026-11-04 解剖、本番 2026-12-10 の38日前・ノミネート発表の前。歩いた5ページ：/・/about・/rewind/year-2025・/news・/faq）
- **枠**：Next.js（App Router）。5ページとも「sticky のヘッダー 90px（SP 80px）＋日数の帯 54px ＝ 144px → 本文 → フッター」。地 #0a1011、カード #283f43、枠 #3b5e64、金 #f2a366（CSS の色で最多 31回）。
- **日数の帯**：layout の JS が CMS の `tgaTickerDate`・`tgaTickerText`（既定「DAYS UNTIL LIVE SHOW」）・`tgaTickerLink`・`tgaTickerColor`／`tgaTickerTextColor` を読み、`Math.max(0, Math.ceil((日付−今)/864e5))` を毎回計算。地 #639da7 に #0a1011（6.31:1、白なら 3.04）・gellix 500 20px・大文字。リンクがあれば a、無ければ div。全ページで固定。
- **トップの状態**：ヒーローは `home-hero--announcement`（いま）／`--live`／`--post-show` の3つで、CSS の規則が 79／80／66 か所。告知は中身 min(713px, 37.135vw)・左揃え・右寄せ、生放送中は高さ 900px・中央・下寄せ・暗い幕、放送後は中央・min-height 560px。
- **最初の画面**：トロフィーの背景動画 1440×675 の右に、ロゴ SVG 487×166（alt 空）・「DECEMBER 10」（serif 56.25px、p）・会場 22.46px 字間 2px・ADD EVENT TO CALENDAR 283×62（AddEvent、新しいタブ）の1つだけ。年と時刻（7:30p ET）は最初の画面に無い。h1 は 1×1 の画面外の文字。
- **動画**：`<video muted loop playsInline preload=metadata>` を 16:9（6,296KB）と 4:5（5,425KB）の2本、JS が `max-width:767px` で片方を play・片方を pause。poster は背景画像の PNG（PC 8,333KB）。右下に 44×44 の button「Pause background animation」→ 押して 103ms で止まりラベルが Play に。reduce は見ておらず、reduce でも PC 3.49s・SP 4.14s まで再生。トレーラー・前年の映像・見どころは全部 YouTube へのリンク（押す前の YouTube の通信 0）。
- **過去の回（Rewind）**：/rewind に 2018〜2025 の8年を帯で（放送日・視聴数・REWIND TO 2025）。1年1URL `/rewind/year-2025`、PREVIOUS YEAR は a・最新の NEXT YEAR は `span role="link"` の無効の札。章ナビ RECAP・HIGHLIGHTS・WINNERS は sticky top 90px（SP 80px）で `aria-current="location"`、押して 46〜61ms。受賞30部門は li 409×339（SP 170×471）・3列（SP 2列）、部門 18px・作品 24px 700・作り手 18px の大文字。カードにリンク・候補は無く、絵は alt 空。SP で作り手名が語の途中で折れる。
- **ナビ**：PC は5項目 16px・字間 1.6px、いまのページは `aria-current="page"`＋1.5px #f2a366 の下線。SP の3本線 40×40 は aria-label「Menu」→「Close menu」・`aria-expanded`・`aria-controls`、Esc で閉じてボタンへ戻る。SKIP TO MAIN CONTENT 255×56。外へのリンクには sr-only の「(opens in new tab)」を JS で足す。
- **見る・行く**：/faq の THE EVENT 5問（いつ・どう見る・同時配信・何がある・会場に行けるか）を審査の13問より先に。会場の券は「少しだけ売る」の文と Peacock Theater の公演ページへのリンク1本、配信先の名前・値段は0件。カードは 400×291・枠 1px #3b5e64・地 rgba(7,37,51,.4)・内側 30px・3列 間 48px、見出し #f2a366 24px、答えは開閉しない。
- **ニュース**：2件。年の絞り込みは button `role=combobox`・`aria-haspopup=listbox`（ALL／2026／2025）、選んで 53〜87ms、PC は URL が `?year=2025`。カードに日付が無い。
- **文字**：gellix（自前 woff2 400／600／700、Arial に size-adjust 104.87% の代わり）と、名前が `"ABC Arizona Serif Unlicensed Trial"` の serif（年 100px・日付 56px・About の h1 100px #f2a366）。章の題 75px／82.5 大文字（SP 36〜40）、本文 20px／22px。transition は .2s ease が96回、ボタンのホバーは `inset 0 0 0 2px #fff`。フォーカスは変数1つ（白 2px・offset 3px）。
- **重さ**（展開後）：top PC 14.26MB／SP 10.12MB（動画を流すと PC 転送 12秒で 17.4MB）、about 7.88／3.19、faq 7.31／4.62、rewind 5.73／2.73、news 5.35／3.64。各ページの背景を PNG のまま（top の poster 8,333KB と登録の帯 3,169KB、faq 5,003KB、about 3,368KB）。Rewind の絵は w=1920 の webp を 196px で。全ページで BugHerd（不具合報告）の embed.js を2回、SP は Firebase の認証 iframe 283KB。JSON-LD 0件、`lang="en"` のみ。`tools/inspect.js` は top で FAIL 0／WARN 13（Cookie の帯を含む）。

### Summer Game Fest 公式（https://www.summergamefest.com/ ・ 2026-12-06 解剖、本番 2026-06-05 の半年後の「配信後」。Webflow・制作 Psychoactive。歩いたページ：/・/events・/events/xbox-games-showcase-2026・/games〔ニュースの代わり。どこからもリンクされない〕・/frequently-asked-questions〔券の代わり〕）
- **枠**：ナビは Home・Events の2つだけで、ニュースと券のページは無い。ヘッダーは fixed の白いピル 1109×56（角 999px）、右に Set reminder（AddEvent）と Sign up（`href="#"` で登録の幕）。地 #f4f4f4・字 #24182c（16.91:1）・白い札の角 1.75rem。
- **最初の画面**：中央の縦長の動画 634×793 を、左右の 288×833 のパネル（`rotateY(±20deg)`・perspective ≒1200px）が挟む3D の舞台。字は「RETURNS 2027」「STREAMING LIVE」の SVG 2枚（後ろの alt は空）とボタン Watch the replay 208×59 の1つだけ。来年の日付・会場は0か所。CMS の条件の部品 `w-condition-invisible` が top に37個（告知・配信中・配信後の出し分け）。
- **動画の制御**（ページ内の手書きの JS）：背景の動画の src を MutationObserver で外し、絵が揃うか 4,000ms で戻す。中央の動画は currentTime 2.4s（poster と同じコマ）に合わせ `requestVideoFrameCallback` の後に opacity .25s。見えている間だけ再生（IntersectionObserver・rootMargin 300px）。それでも戻すときに中央の2本とも `preload="auto"`＋`load()` で、PC で SP 用（0×0）3,310KB を取る。reduce 0件。
- **番組表**：17枚の札（sitemap の /events/ は19件）266×345、種類の印 Flagship 4・Partner 4・Community Spotlight 8・印なし1。札全体を覆う空の `a`（名前なし）＋Rewatch 44px。なぞると絵 scale 1.1・影 0 16px 48px rgba(7,1,19,.12)・約300ms。札に日付が無く日付順でもない。絞り込みなし。
- **1番組**：1件1URL、title・h1 とも番組名。Date & Time は HTML に PT・ET・CEST・BST・JST・CST・AEST・BRT を持つのに、町（timezoneId）を替えても PT と ET だけ。Where to watch は YouTube・Twitch の2行で、リンクの字が URL そのもの。前後なし。
- **見る・行く**：FAQ 18問（Finsweet の accordion、開く部品は div で Tab 不可）のうち17問の答えが同じ 801字の Lorem ipsum。本物は「my timezone」の1問だけ（6都市の時刻とカレンダーのボタン）。会場の券（Ticketmaster）へは /games のフッターの Get tickets だけ。
- **登録**：Laylo の iframe を本文・フッター・Sign up の幕に。1つごとに Cloudflare Turnstile と reCAPTCHA を取り、top PC で challenges.cloudflare.com 6,133KB・gstatic 5,193KB（recaptcha__en.js 841KB×6）・Apple Music の JS 1,202KB。電話欄の見出しが「Get notified about The Game Awards events」。読み込み時に勝手に出す幕は CSS で止めてある（コメントつき）。
- **/games**：読み込みの演出 `.transition`（fixed・1440×900・z-index 20000・pointer-events auto）が残り、マウスでは何も押せない（Tab と Enter は動く）。
- **ナビ・安全**：いまのページは内側の影と字のグラデーション（aria-current なし）。SP の開閉は div#menuHamburger で Tab 不可・Esc で閉じない。動画の幕は Esc で閉じず、embedly の YouTube を読み込み時に置く（4,585KB）。top の h1 は 1×1 の見えない字。OneSignal の新旧2つの SDK でスクリプトのエラー。
- **文字**：Roobert（自前 400・500・600）。html の字を `calc(.5rem + .30vw)`（1440 で 12.32px）にして全部 rem、PC の本文 12.32px・見出し 92.4px、SP は 15.26px・45.77px。Montserrat 18面を読み込むが使っていない。
- **部品の値**：ボタンは角 999px・6段の淡い影（0 .5px .5px #25477408 … 0 5px 5px -2.5px #132e7108）・内側の光（inset 0 8px 24px -4px）、青 linear-gradient(#038cfc,#3903fc)、桃 repeating-radial-gradient(circle at 50% 0,#ff6fa5,#fc0367 42%,#e3464e)、transition .3s ease-out。
- **重さ**（展開後・解析タグ除く）：top PC 37.35MB／SP 40.22MB、/events 28.43／31.42、1番組 22.36／27.32（サイト自身は 2,201KB＝8.8%）、/games 20.07／19.29、FAQ 15.94／17.47。

### Tomorrowland Thailand 公式（https://thailand.tomorrowland.com/en/welcome/ ・ 2026-11-08 解剖、本番 2026-12-11〜13 の33日前・4券種とも売り切れ。歩いたページ：/en/welcome/・テーマの世界 consciencia.tomorrowland.com・/en/line-up/・stories.tomorrowland.com/news・/en/tickets/festival-passes/）
- **枠**：Thailand は Next.js、テーマの世界と Stories は Webflow。全体のナビ・フッター・出演者の一覧を components.tomorrowland.com の web component（`tml-footer`・`tml-live-lineup event="TL26TH"`）で4フェス共通に差し込む。PC のナビは 72px の帯1本（点9つ 38×38・ロゴ・8項目 europa 16px・言語・アカウント）、いまのページは 700＋下線 2px。SP は全体の帯 56px＋フェスの帯 72px。
- **最初の画面**：写真1枚（webp 2880×1920・599KB、動画なし）に中央揃えで h1 48px（SP 32px）・日付と会場の1行（14px/24px・700・字間 3px・大文字）・状態の文「…is officially sold out.」16px/24px。購入ボタンなし。
- **テーマの世界（Consciencia）**：3フェス共通の2026年のテーマを別サイトで。Province 6つ（Sadness〜Desire）は Webflow Tabs の `a role="tab"`・`aria-selected`・roving tabindex、→ キーで選択も移る（URL は変わらない）。額縁の avif 501KB の中に 3:4 の mp4 557×742。地 #fff4df・文字 #3b311a（11.74:1）、見出し owners-xwide／owners-text（Adobe Fonts）。h1 はロゴ画像で alt 空、`lang` 空。
- **動画**：Thailand の3ページは0本。Consciencia は8本とも `autoplay muted loop preload="metadata"`・poster なしで、読み込みの 1.2〜1.8s（SP 0.9〜1.3s）に全部取りに行く（見えないタブの5本 14,036KB、予告 18,524KB の応答）。reduce でも同じ。
- **出演者**：`tml-live-lineup` が config・stages・本体の JSON（45,690B、performances 124件・120組・b2b 8）を取って組む。STAGES／ARTISTS の button 2つ（106〜110×49・12px・700・字間 2px・角 100px・枠 1px #eb8100、選んだ方は地が linear-gradient(90deg,#8a3900,#eb8100)）、日の button 3つ（74〜119ms で入れ替え、`?day=2026-12-12`、通信 0KB）。STAGES は白いカード 548px に日の帯と名前の button を「 . 」でつないだ流れ（16px/48px・字間 2px）、ARTISTS は頭文字のリンク 25 と4列の masonry。状態は class だけ（aria-pressed なし）。config は `withTimetable:false`、stages は日の名前の仮、124件とも 12:00〜12:01、見出しは「MORE ARTISTS TO BE ANNOUNCED」。
- **1組**：名前を押すと 442ms（SP 1,494ms）で重ね（写真 300×300・名前 h2 40px 字間 4px・SNS のアイコン・日の札「FRIDAY／Week 1／Friday, Dec 11」）、URL に `&artist=1262705358`、直接開いても出る。role なし・Esc 不可・閉じる 14×14 で名前なし・フォーカスは body、外を押すと閉じる。写真に alt 属性なし（22件は写真なし）、1週末なのに「Week 1」。
- **買う**：Festival Passes は券4種の説明 → 値段の表2つ（通し・1日）。行の右に SOLD OUT の札（グラデーション）と値段の札（14px・700・字間 1px・padding 6px 12px・角 100px）、値段は「฿ 12500.00」「฿ 20200.00」「฿ 5100.00」「฿ 8200.00」、表の下に「*Prices include VAT and service fees」。Treasure Case は「570 THB」「1,150 THB」と表記がぶれる。リセール・次回の案内は歩いたページに無い。
- **ニュース**：Thailand のサイトに無く、全体のナビの Stories の News 4件（本の案内が中心、日付なし、登録フォームは Cookie を全部許すまで出ない）。
- **表記**：言語は English・ไทย・「中國人」（言語名の誤り）。年齢の条件は歩いた5ページに無い。JSON-LD 0。
- **安全**：reduced-motion は Thailand・Stories の CSS に0件。Cookie の帯で何も押す前に analytics.tiktok.com 288KB・connect.facebook.net 227KB を取る。メニューのリンクは `:focus-visible{outline:none;text-decoration:underline}`。
- **重さ**（展開後）：top PC 5.32／SP 5.01MB、line-up 4.57／4.27、buy 5.05／4.75、news 5.46／3.27、Consciencia 24.29／17.83（mp4 19,102KB）。Thailand の3ページは JS が 3.8MB で、うち `tml-live-lineup` 1,353KB を一覧の無い top・buy でも取る。

### Flow Festival 公式（https://www.flowfestival.com/en/ ・ 2026-11-15 解剖、会期 2027-08-13〜15 の約9か月前・3日券の Super Early Bird 発売中。歩いたページ：/en/・/en/flow-festival/about-us/・/en/program/music/・/en/news/read-the-latest/・shop.flowfestival.com/en/flow-festival-2027/entrance-tickets と、/en/info/map-festival-area/・/en/info/info-faq/）
- **枠**：Astro。自社書体7本（Flow Foundation・Text・Poster Bold・Headline・Compressed・Text Bold・Text Italic、描画名「Flow2025-beta04」）を Font API で woff2 にし、Arial の size-adjust つきの代わり（Foundation 76.34%）を持つ。色は変数3つ（`--brand-primary:#fff203`・`--surface-default:rgb(230,230,230)`・`--border-color:#000`）と `--button-radius:10rem`。描画の 81% が Flow Foundation（inspect.js）。
- **最初の画面**：h1 なし。sticky のヘッダー 92px（地 #e6e6e6・下 2px 黒、SP 120px）→ 動画 85svh（PC 1440×765・SP 68svh 390×574）に、ロゴの SVG（alt 空）を 70vw（SP 95vw）で重ねるだけ。動画は黄と生成りの放射がゆっくり回る抽象の mp4 1本 1,319KB（1920×1080、PC・SP 同じ、poster なし、muted loop）。下に高さ 50px（SP 20px）の帯で「FLOW FESTIVAL／SUVILAHTI／HELSINKI／13.-15.8.2027」の SVG 20枚を 35s（SP 10s）linear で流す。キャッチコピーなし。
- **止める**：右下（SP は右上）に 72×72 の button、aria-label「Pause video」・aria-pressed。押して 161ms（PC）・50ms（SP）で動画が paused、帯も `animation-play-state:paused`、名前が「Play video」に。reduce では止まらない（3秒で 3.83s 再生）。
- **ナビ**：PC はヘッダー中央に白いピル3つ TICKETS・INFO・PROGRAM（144×51・30px・padding 12px 24px 7.5px・角 60px）。SP ではヘッダーから消し、最初の画面の下端（下 3.5rem）に 119×46・28px で出す。3本線はブラウザの `popover`、地 #fff203・左と下 2px 黒・min-width 360px・`.3s` の opacity と translateY(-10px)、開閉の項目は `div tabindex="0"`（aria-expanded なし）。フォーカスは outline の代わりに `box-shadow:0 0 0 5px #4091db`。
- **下層の型**：About・News・Map・FAQ とも「左に縦長 768×960 の写真を sticky（top 80px）／右に兄弟ページのピル（18px・角 24px・縁 1px #fff203、いまのページは地 #fff203＋`aria-current="page"`）→ h1 80px／80px（SP 42px／46px）→ 本文 16px／28px」。SP は sticky をやめ、横長 960×540 に替えて上に。
- **出演者**：2027 は0件で「The program for 2027 will be announced later.」の1段だけ。画像あり／なしの button 2つ（44×34・aria-pressed・選択中の地 #fff203）は0件でも出る。h1 なし、2026 の一覧へのリンクなし。
- **会場**：Map & festival area は会場11か所を h2＋写真 624×416（alt 空）＋2〜4文。地図は「2027 は会期が近づいたら」で、前年の地図も無い。収容は Silver Arena の 15,000人・60×75m だけ。年齢制限 18歳（日曜午後の Family Sunday だけ例外）は FAQ だけ。
- **買う**：TICKETS のピルは別ドメインの店（Superstruct 共通・React・Open Sans）へ target=_blank。券は2枚、3 DAYS €249.00・3 DAYS PLATINUM €369.00 を文字（22px・700）で、「In stock」「max 6」。Add to cart を押すと 51ms でその場で「− 1 ＋」の段と「1 product added to your cart」。ヘッダーに「Time remaining」20:00 からの持ち時間。年齢制限は店に0か所。EN のトップの横送りの TICKETS は /fi/ の店へ。
- **ニュース**：33件を1ページに日付（「19. AUGUST 2026」）と題 h3（21px／28px）の行で。最後の更新 2026-08-19（解剖の日まで88日）。トップのカードの日付は「8/17/2026」で2通り。
- **重ね**：ニュースレターの重ねはスクロールで出る（PC scrollY 1,400／下端まで 1,889 の 74%、SP 1,200／2,009 の 60%）。13秒待つだけでは出ない。× と Esc で閉じ、次に開いても出ない。
- **協賛**：ロゴの画像でなく自社の Poster 書体の文字で並べ、ホバーで白字＋四方 1px の黒い text-shadow（.3s）。
- **表記**：FI／EN の文字の切り替え（FI が `/`）。JSON-LD 0件。権利表記は「All rights reserved」だけ。
- **重さ**（展開後・解析タグ除く）：top PC 5.16／SP 4.07MB、about 2.40、music 1.78、news 2.02、店 6.43MB（JS 3,722KB・背景の PNG 1,224KB）。全ページで会員 SDK（members-sdk.superstruct.services 849KB＋設定 JSON 167KB）と Cookiebot 538KB を取り、文字だけの music では全体の 87%。

### Le Guess Who? 公式（https://leguesswho.com/ ・ 2026-11-20 解剖、会期 2026-11-12〜15 の5日後・2027 年版〔11-14 November 2027〕に切り替わった直後。歩いたページ：/・/about・/lineup・/news・/tickets と、/lineup/ar-kane・/timetable・/lineup-explore・/about/venues）
- **枠**：Laravel＋Livewire＋Alpine。`HTML{font-size:1px}`（1450px 以下 .9px）で、本文 `18rem`（1440px で 16.2px）、見出しは `clamp(80rem,12.8vw,128rem)`（115.2px）・頭の h1 `clamp(96rem,14.4vw,144rem)`（129.6px）。書体は OT Neue Montreal の Squeezed（500・600・700・800・Italic）と Inter。アイコンは Font Awesome 6.2.0（cdnjs、CSS 99KB＋woff2 147〜252KB）。
- **ヘッダー**：60px 固定。左に3本線 80×51 と Tickets 150×40（1px 黒縁・白地・14.4px／600）、中央に「?」51×50（トップと /tickets はその下に 11.7px の2行「11-14 November 2027／Utrecht, The Netherlands」）、右に人の形のアクセシビリティ 53×48・ハート 40×40 の丸・検索。SP は Tickets の字が消える。メニューは全画面の暗いぼかし、1段目 36px・2段目 28.8px、いまの章とホバーは #ff7fd9（黒の上 9.29:1）。
- **最初の画面**：フェス・COSMOS（世界の音楽）・U?（地元の無料の日）の入口3枚だけ（PC 472×776・写真 446×635、SP 366×390）。写真の上に backdrop blur 50px の膜、ホバー（SP は全部見えたとき）で .5s で外れて矢印が scale 0→1。ロゴは blur 50px → 0 を 1s、.3／.6／.9s 遅れ。押すと写真を固定配置で全画面へ広げ（500ms 待ち＋1s）、1,500ms で XHR で差し替えて pushState。h1 0。
- **読みやすさの3つ**：High contrast（app.css に規則 25）・Low-incentive（11）・Enlarge text（6、`HTML{font-size:1.25px}` で本文 16.2→22.5px・h1 115.2→160px）。押すと <html> のクラスと aria-checked、cookie `body_classes`（2063 年まで）。次のページはサーバーが `<html class="low-incentive">` で返す。低刺激は地の色の面を消し、スライダーの動画を写真に、見出しの登場を止め、時間割の写真を #ccc に。ただしフッターの mp4 3,131KB は取る。reduce 0件。
- **出演者**：/lineup は 227 行の1列（幅 750px、写真 90 幅、行の間 20px）。企画（キュレーター・特集）13 色を CMS に持ち、行の地をその色の 20%、右下に企画名を色の字（13.77px）。色なしは #ccc（96組）。行にホバーすると固定の地の面（opacity .4・transition background 1s）がその色になり、上の膜 blur(150px) でにじむ。絞り込みは Days（曜日4）・Projects（14）・All・Explore で、Friday → 78組・`#friday`、`/lineup#saturday` を開くと絞られる。1組のページの札「Friday」も `/lineup#friday`。1つの企画の色が `9E77B1`（# 無し）で 18 組の色が出ない。
- **1組**：`/lineup/<slug>?referrer=lineup`。100vh の頭（写真を blur 50px で溶かし、h1 129.6px 白、「Friday 20:30 - 21:20 EKKO」16.2px とハート）。白い字のまわりの画素は #717171〜#c0c0c0（4.88〜1.82:1）。下に紹介文 16.2px／29.16px、札、会場の Google Static Maps 400×200、同じ日の組。ハートを押すと「メールで4けたのログインの番号」のダイアログ（Email・Send・Not now）。
- **時間割**：/timetable は会場を列（木曜 7 列・29 組）。各組の `<a target="_blank">` を `top:(開始−11:00)×2px`・`min-height:(長さ×2−1)px` に置き、30 分ごとの線（60px）、1列 1,800px＝15 時間。上の縁は企画の色・地は 20%、空いた所は写真。いまの線 2px rgba(252,44,38,.7)＋51px の札 #fc2c26。日は Livewire の `setDay('2026-11-05')`（160ms、URL は変わらない）、List で `?list=1`（ハートを付けた組の一覧もここ）、U? の時間割へは切り替えの丸（オフ #b13945・オン #8e14f1）。ハートの button は a の中。
- **ニュース**：分類の札8つ（縁の色が違う）と、分類ごとの横送りの行（Festival news 371・Recordings 196・COSMOS 105・U? 95・Articles 59・News snacks 816・Photo 56）。カード 300 幅・写真 300×450・日付「Nov 6th 2026」・題 21.6px、右上に 40px の丸い矢印。1,698 件を1枚の HTML 2,533KB に入れ、写真と動画は data-src を lazyload（threshold 300px）。
- **買う**：/tickets は 100vh の頭のあと、h2「Le Guess Who? 2027」57.6px・会期1行・割引（CJP・U-pas、最初の発表のあと）・正規は CM.com だけ・転売は TicketSwap・TivoliVredenburg でリストバンドに交換、の4段。その下に CM.com の iframe 750×1100（SP 340×1100）で、中は CM.com 自身の同意の窓から。値段はページに 0 件。News で「2027 年の4日券は3つの値段から選べる」と告知したが数字は無い。
- **表記**：`lang="en"` だけ・hreflang なし・JSON-LD 0・年齢の表記なし。alt の無い画像 0。解析タグは `navigator.webdriver` でないときだけ差し込む。
- **重さ**（PC／SP、展開後・解析タグ除く）：top 6.12／6.12MB（mp4 3,131KB・入口1枚目の PNG 1,598KB）、/about 16.45／16.45MB（原寸 JPEG 12,587KB、1枚 2,820KB）、/lineup 9.43／9.34MB、/news 8.38／7.60MB（HTML 2,533KB）、/tickets 10.61／10.61MB（CM.com の JS 2,040KB・Usercentrics 972KB）。inspect.js（トップ）：FAIL 0／WARN 5。

### Øyafestivalen 公式（https://www.oyafestivalen.no/ と券の店 https://shop.oyafestivalen.no/no/oyafestivalen-2027 ・ 2026-11-24 解剖、会期 2027-08-11〜14 の約8か月半前・最初の16組を発表、通し券4種を販売中。歩いたページ：/・/baerekraft・/artister・/artister/robyn-2027・/nyheter・/praktiskinfo・店）
- **枠**：Next.js（App Router・Turbopack、CMS は Sanity）＋Tailwind v4＋framer-motion。色は変数5つだけ（地 #f6f1ee・墨 #2d2d2d・青 #21498f・橙 #ea5641・灰 #d8d4d1）、字は自前の BootzyCondensedTM（OTF 257KB）と BootzyTM（TTF 151KB）の2つだけ。券の店は Superstruct の One Stop Shop（Astro＋React、地 #244A91・Open Sans）で、本体と書体も色も別。フッターに「DESIGN OG UTVIKLING AV NOA」。
- **最初の画面**：上端に流れる帯「OSLO, 11.–14. AUGUST 2027 ∞」（react-fast-marquee 30.8s、下端に2本目 34.8s、なぞる・押すで止まる）。ロゴ 666×128、その右に手で書いた会期の SVG 167×154（橙、aria-hidden）、券のボタン 339×80（青・Bootzy Condensed 48px・字間 4.8px・角 4px）、MENY 80×80（墨。SP は下端の真ん中に固定の橙 48×48）。その下はキービジュアルでなく、いちばん新しいお知らせの墨の札（h2 128px、リード 30px／36px・字間 3px、出演者5組の名前の2列リスト）と、破った形の写真の自動送り。動画は0本、音なし。
- **写真の二色刷り**：出演者・お知らせの写真は img に `grayscale(1)`、上に `bg-orange mix-blend-screen` の面。なぞると面を opacity 0・写真を scale 1.25・名前を橙に、.3s（/artister・/nyheter・1組）。カード全体は `a::before{inset:0}` の1つのリンク。
- **破った紙**：HTML の頭に `clipPath id="oya-shape-1〜4" clipPathUnits="objectBoundingBox"`（点 9〜12 の多角形）。写真の縁に地の色で塗った SVG を重ね、ちぎれた紙に見せる。手で描いた線は webp の絵（359×359・alt 空）と、framer-motion の pathLength 0→1（1.5s circOut）。
- **自動送り**：3,000ms（実測 3,014〜3,017ms）、遷移 .4s outCubic、onMouseEnter・onFocus で止める、←→ とスワイプ（|移動×速さ| > 5,000）、点 20×20 に aria-label「Gå til bilde 2 av 5」と aria-current。
- **reduce**：framer-motion の `duration: x * !reduce`（線 1.5s・送り .4s が 0 に）、現れる動き（y 10vh・scale .95・.75s outCubic）は reduce で y 0・scale 1 の opacity だけ、自動送りは reduce なら始めない（7秒で点が動かない）、帯は CSS の `@media (prefers-reduced-motion:reduce){.rfm-marquee{animation-play-state:paused!important}}`。なぞったときの拡大だけは止めない。
- **出演者**：/artister は16組（名前は h2、ジャンルの札）。FINN ARTIST（152×64）で左から引き出し、見出しの横に件数「SØK ETTER ARTIST (16)」→ rob で (1) → zzzz で (0)。ジャンルの札19個にも件数。0件は白紙。Cover／Liste は aria-pressed なし・URL に残らず再読み込みで Cover に戻る。年は listbox で `?year=2026`（91組）。1組1URL `/artister/robyn-2027`（title「Robyn til Øya 2027」、h1 128px）、前後のリンクは無く ← ALLE ARTISTER。Spotify の埋め込みは loading=lazy でも読み込み4秒で約 2.6MB。
- **世界観**：/baerekraft（持続可能性）。年表の開閉38本（Headless UI の Disclosure、aria-expanded・aria-controls、846×56 の青、開くと墨）と、数字の文（電気の排出 97% 減・食べ物 73% 減・ごみ 1人1日 340g・移動が排出の約 84%・客の 74% が公共交通・自転車・徒歩）。h1 が6つ。
- **ニュース**：12件ずつ・18ページ、`/nyheter?page=2`（押すと先頭へ）。`<time datetime="19.11.26">`（ISO でない）。一覧の HTML 1,410KB の 96% が 209件の本文の RSC。
- **券**：段の札4つが a（`/festival-pass`・`/oppgradering`・`/merchandise`・`/extras`）、今の段は `aria-current="step"`、下端の固定の帯に「Neste - Oppgradering」。Festivalpass は値段の段を radio で並べ、Prisnivå 1 3,499kr を disabled＋Utsolgt、Prisnivå 2 3,999kr を checked。STUDENT 3,499・U/18 2,299・BARN 200kr。各券の説明に年齢の確かめ方（U/18 は入口で、18歳なら差額）。maks 5。上に「Gjenstående tid 19:53」。BARN の説明が「Øyafestivalen 2026」のまま。ロゴ 1080×1080 PNG 917KB を 75px・alt 空。
- **ナビ・表記**：メニューは role=dialog、Esc で閉じて Meny へ戻る（aria-controls なし）。フォーカスは 2px・offset 2px で、地に合わせて墨・青・白。会場は年齢制限なし、上の席 Høyden は 20歳（Praktisk info と券の説明）。lang nb-NO、英語は「翻訳中」1枚、JSON-LD 0件、top の h1 は見えない「Forsiden Øyafestivalen 2026」。
- **重さ**（展開後・解析タグ除く・読み込み時）：top PC 2.79／SP 2.77MB、world 2.77／2.76、/artister 3.63／3.78（HTML 849KB は全年の出演データ 273件）、news 4.05／4.17、店 6.95／6.95（店の JS 1,558KB・PNG 917KB）。全ページで Superstruct の会員 SDK（JS 562KB＋CSS 236KB＋設定 JSON 179KB）。`tools/inspect.js` は top で FAIL 0／WARN 15（Cookie の帯込み）。

### Montreux Jazz Festival 公式（https://www.montreuxjazzfestival.com/en/ ・ 2026-11-28 解剖、第61回 2027-07-02〜17 の約7か月前・出演者は春に発表、クリスマスの券を販売中。歩いたページ：/en/・/en/festival/timeline/・/en/programme/〔2026 年〕・/en/news/・/en/festival/passes-packages/、補いに /en/artist/ezra-collective/・/offres-de-noel/・/plan-du-festival/）
- **枠**：WordPress（テーマ mjf、制作 SUPERHUIT）。ヘッダーは黒い帯 36px（財団の別事業と FR｜EN｜DE）＋白 72px（ロゴ SVG 96×62・「61ST EDITION（14px 700）／2-17 July, 2027」・5項目 14px 500 大文字・黒い CHRISTMAS OFFERS）を sticky で 108px（SP は 56px の帯だけ fixed）。書体は TT Norms 1つ（宣言 238回）。
- **最初の画面**：1440×792 を左右に割り、右 715px にポスターの画像（1440 角を 705×772）、左は同じ画像の上に `backdrop-filter:blur(90px)`（左右に割る型は 70px）＋黒 40% で白い h1 48/56px 700・字間 −0.8px（SP 32/38、画像 390×279 が上）。h1 は「…for the 61st for the 61st…」と同じ語が2回（/news/ も同じ）。会期はヘッダーだけ。
- **プログラム（2026）**：16日×2ステージの表。列＝ステージ（頭は sticky、(i) で開場時刻・券の形・座席図 PDF）、行＝日。晩の札32枚・70組。札の色は要素の style の `--stage-color: #fab9d6`（Auditorium Stravinski）／`#accbfa`（Montreux Jazz Lab）、CSS は `background:var(--stage-color,#fffef8)` の1行。札の頭 #262626 に開演 20:30／20:00、足に dd「From CHF 147.–」（CHF 92〜167 の9通り）・赤い点 8×8 rgb(255,16,16) の Sold out・白いボタン（Buy 24／Waiting list 3／Sold out 4、券の店へ新しいタブ）。取りやめ3組は opacity .5 と黒 85%・ぼかし 70px・rotate(−10deg) の CANCELED。
- **日付**：DATES（button 107×46）で16日を2列の一覧、選ぶと #day-20260711 の行へ（押して 80ms、URL は変わらない）。選ぶ前の札の文字がサーバーの今日「27 November Friday」。
- **試聴・お気に入り**：LISTEN（78×28）は `data-spotify-url` の button で、押してから Spotify の埋め込みを右下に（2.5秒で PC +1,561KB／SP +1,503KB、押す前 0）。Esc で閉じない。ハート（aria-label「Like」）は「My programme：…must be logged in」の吹き出しと SIGN IN／SIGN UP で止まる。
- **1組**：/en/artist/<slug>/（FR /fr/artiste/…・DE と対）。h1・STYLE・COUNTRY・リンク6つ・紹介文・「Previous performances at MJF」（2025 だけ、区画が2回）。2026 年の出演日・ステージ・券は無く、YouTube と Spotify を読み込み時に埋め込む（PC 5.83MB）。
- **動画の帯**：縦長10本の coverflow（真ん中 304×541、1枚ごとに translateZ −268.5px、不透明度 1・1・.5・0）。ポスターと再生ボタンで自動再生しないのに、帯が画面に入って約2秒で10本の m3u8＋最初の segment を取る（PC 31,617KB・SP 3本 7,777KB、reduce でも同じ）。hls.js 527KB はトップだけ。
- **世界観**：/festival/timeline/ に16の年（h2 34/38px、文 24/29px、正方形の写真 515px）。錨「1967-1979｜1980-1999｜2000-2019」は #timeline1980 で URL に残るが、2021・2022 の区画へ飛ぶ錨は無い。
- **買う**：クリスマスの券のページに Blind Ticket（出演者の発表後に好きな晩と交換、発表から15日以内なら売り切れでも保証、当夜の Fast Lane、2026-12-23 まで、BUY がホール2つ）・All Music Pass CHF 1490（通常 1690）・Priority Pass CHF 200（通常 300、18歳以上）。パスのページの 2027 は名前の箇条書きだけで値段0、2026 のホスピタリティ4枚（CHF 500〜1'600）が残る。
- **ニュース・表記**：種類 All／Festival／News／Videos は本物の URL（/news/category/festival/）、カードに time 0。英語版に LIRE LA SUITE・VOIR TOUT。会場図は /plan-du-festival/ の文とダウンロードだけ。JSON-LD に Event 0。
- **動き・安全**：全部のボタンの文字を JS で1字ずつ span にし、`transitionDelay=.015×i s`、同じ組を下に複製して hover で translateY(−100%)・.8s cubic-bezier(.625,.05,0,1)。複製のせいで読み上げの名前が「ListenListen」。CSS の先頭に `*,:after,:before{outline:none}`、ナビの Tab 14手とも枠なし。reduce は scroll-behavior の1件だけ。
- **重さ**（展開後・解析タグ除く）：top PC 39.38／SP 15.76MB（HLS 31,607KB）、world 7.20／6.98（JPEG 4,551KB、1439〜1708px の正方形を 515px で）、programme 3.23／3.05、news 3.21／2.84、passes 2.56／2.52。全ページで CSS 911KB（規則 8,772）と recaptcha__ja.js 846KB。

### Way Out West 公式（https://www.wayoutwest.se/ ・ 2026-12-02 解剖、2027-08-12〜14 の約8か月半前・3日券は VIP 以外売り切れ、1日券の発売の前日。歩いたページ：/・/wow/this-is-wow/・/line-up/・/news/・/tickets/、補いに /artist/robyn/・/ticket-categories/・/festival-area/）
- **枠**：WordPress 7.1.5＋jQuery のテーマ。全ページに fixed の黒い上の帯（PC 1440×79・SP 98）、中央にロゴ SVG（PC 157×60、alt なし）、右に TICKETS 83×30（AnoBlack-WideBackItalic 20/20・字と縁 2px #d9ff55・なぞると地 #d9ff55）、SP は左上に TIX 38×34。PC は左右に 66px の縦の帯（WOW・SLOTTSSKOGEN GOTHENBURG・AUG 12—14・27 を描いた PNG を repeat-y、動かない、左右で向きが逆）、SP は帯を消して上の帯の下に 32px の横の帯（translateX −1300px・20s linear infinite）。
- **最初の画面**：キービジュアルでなく最新のニュース1本。左に写真 719×731、右に小見出し 32/43 の下線・題 AnoBlack-WideItalic 95/98 lowercase（3行 294px）・本文 20/32 を中央揃え、全体が記事への a 1つ（SP は 48/48）。その下に黒い帯 1308×114（字を描いた SVG 918KB、/tickets/ へ）。
- **字の入れ替え**：message board の帯ごとにインラインの keyframes を書き、`font-family` を 0% AnoBlack-WideItalic・50% AnoBlack-WideBackItalic の 1s infinite で、字が 0.5 秒ごとに右と左に倒れる（/wow/this-is-wow/ の「get tickets here!」48/53・字間 2px・地 #ccffba、なぞると止まる）。reduce 0件。
- **出演者**：/line-up/ に9組の4列の札（写真 292×292・名前 20/26・「Slottsskogen Thursday August 12」16/26）、上に select 2つ（Choose day 4・Choose area 3、256×43・Arial 16px）。その場で display:none、通信0・URL なし。Thursday 4・Friday 4・Saturday 1・Day TBA 0・エリアは9組とも Slottsskogen で他は0、0件は白い面だけ。なぞると写真 scale(1.1) .3s。img に alt なし。
- **1組**：/artist/<slug>/、写真 654×654＋名前 95/98＋「舞台 曜日 日付」の1行＋紹介文。見出し要素0。下まで送ると admin-ajax の getNextArtistContent で次の組を足す（key 8→0→1→2）が URL は最初の組のまま。
- **ナビ**：右上の3本線で上の帯を min-height:100vh へ animate（400ms）→ #d9ff55 の面を fadeIn(100)、見えきるまで 548ms。6列（大項目 AnoBlack-Wide 36/34 lowercase、小項目 18/32・字間 1.36px）、いまのページは下線＋aria-current="page"、下に検索と協賛。click は button の中の img に付き、Enter で開かない・Esc で閉じない・aria-expanded なし。
- **買う**：/tickets/ に券種10行。1行＝形 AnoBlack 38/1.1 大文字＋種類を色の字（STANDARD #aed695・YOUTH #e9b0b6・VIP #989cd3、2日券も同じ色）＋年齢 21/1.6 → 入れる場所の箇条 17/1.6 → 値段「3595 SEK」33px・「incl. all fees」→ ボタン 65px（13px・字間 1.5px）。偶数行 #f8f8f8。3-day 3595／Youth 2195／VIP 5495（ON SALE）／2-day 2795／2-day Youth 1595／2-day VIP 3995 SEK。売り切れは黒の塗り、発売中は縁だけで、売り切れも同じ Ticketmaster の event へ飛ぶ（fbq Lead）。値下げ用に 2px の線を rotate(−9deg) で引く CSS を持つ（今回は未使用）。
- **世界観・ニュース**：/wow/this-is-wow/ は初めての人への案内（the short story・getting here・where to stay・festival area、h3 60/65）。トップの6枚（This is WOW・Slottsskogen・Stay Out West・Film・Food・Sustainability）が入口。/news/ の最初の画面は前回の終わりの挨拶のまま、札に日付なし。
- **表記と安全**：lang en-US（記事の URL・alert はスウェーデン語）、JSON-LD は Yoast の WebPage など（Event 0）。年齢は券種ごとに文字。`body *{outline:0}` で Tab の10手とも枠なし、名前の無いリンク（ロゴ・黒い帯・協賛 14個は href=""）。reduce 0件。
- **重さ**（解析タグ除く）：top PC 14.32／SP 14.12MB、world 14.46／14.27、line-up 14.59／14.40、news 13.56／13.19、tickets 13.88／13.69。どのページも JS 7,795KB（Permutive 2,571KB・Ketch の SDK 1,109KB と設定 1,016KB・recaptcha__ja.js 846KB×4）。解析タグ込みの top は 18,869KB で自社は 21%。書体は Ano の OTF 6本で計約 113KB。

### Sónar Barcelona 公式（https://sonar.es/en ・ 2026-12-10 解剖、Sónar 2027〔2027-06-17〜19・Fira Gran Via〕の約6か月前・最初の30組を発表・早割を販売中。歩いたページ：/en・/en/about/what-is-sonar・/en/programme/line-up・/en/news・/en/tickets と、/en/activity/bonobo・/en/about/sonar-image）
- **枠**：Next.js＋Strapi（CMS は production-cms.sonar.es）、CSS は stitches の変数。地 `--colors-primary-300` #ECEDED、字 primary-900 #171A1D（14.90:1）、補い primary-600 #616364（5.15:1）、線 primary-400 #D8DBDF（top の CSS で36回参照）。年の色（2027 はミント #54E6B8）はロゴの SVG の四角2枚だけ。Web フォントなし（"Helvetica Neue", -apple-system, system-ui）。字の段は変数7つ：PC 48/64・40/60・29/45・24/36・16/24・14/20・12、SP（1264px 未満）30/45・24/36・20/30・18/27・16・14・12/13。
- **ヘッダー**：sticky の2段（PC 1440×129）。左にミント 60×60 の四角2枚、「Music / Innovation / & Creativity」と「17.18.19 / June 2027 / Barcelona」を 12px・行間 12px・900 の3行にし、箱の四隅に 4×4 の点。会期を全ページの同じ場所に文字で。日の数字は見る人の言語で描き直し、ja-JP では「17日.18日.19日 June 2027」（サーバーは 17.18.19、React の #418・#425）。
- **最初の画面**：CMS の告知3枚（写真 1200×512＋題 48/64・500＋副題 24/36・300）を 5,006ms ごとに送る。止めるボタンなし、reduce でも送る、点 12×12 は title="page 0" から。写真は next/image で sizes="100vw"・lazy、alt はファイル名（Hero_1.png）。
- **出演者**：top・Tickets の下に、20組＋「& many more」を li の横の流れで（29px・300・#000、li の右に padding 24px と 1px の線、行の間 59px、なぞると #616364 に 0.2s）。/programme/line-up は30組の3列 24/36・300（SP 1列 18/27）と、右上の 56×56 の切り替え2つ（リスト／格子、名前なし・aria-pressed なし）。格子は 288×314 の札4列。切り替えは URL に残らず読み込み直すとリスト。日・時刻・ステージはまだ null。
- **1組**：/en/activity/<slug>。Back → 名前 48px → 写真 1200×600 → 国 24px → 左に紹介・右に YouTube 2本（読み込み時）→ Buy tickets（button・新しいタブ）。前後の組への移動なし。
- **買う**：/en/tickets は段の見出し（「SonarPass: full packages」29/45・300）の下に 332×491 のカード（1px #D8DBDF・内側 24px）。題 29/45 → 説明3行で切って More info → 選択肢の行（radio 20×20・名前 16px・300・値段 16px・tabular-nums）→「PVP, expenses and taxes included*」12/18 → ボタン 40px（#171A1D に #F9FAFA、16.71:1）。SonarPass 160€／Flex 182,09€／+D 175€／+D Flex 199,09€、VIP 275〜342,09（€ なし）、by Night 135€／153,9€、Night VIP 235€／267,9€。Flex は「2027年2月28日まで全額払い戻し」で +13.5〜14.0%。選択肢12個の URL は全部同じ店の URL、radio に name なし・輪なし。説明に「値段は会期が近づくと上がる」。
- **ニュース**：先頭2件を 588×768 の大きな札（写真・抜き出し）、残りを 588×240 の小さな札（日付 DD/MM/YYYY 14/20・題 24/36）。先頭は 03/11 → 09/12 で日付順でなく、固定の印なし。Load more は Strapi に「先頭2件を除き date:desc・10件・page=2」、URL は /en/news のまま。先頭の札の GIF 7,147KB を 522px に、本文の YouTube の iframe 6個を読み込み時に。
- **世界観**：What is Sónar は4段落と YouTube 1本だけ。毎年の画像を /en/about/sonar-image に33件（1994〜2026 と25周年の展示）並べる。
- **表記と安全**：ES・EN・CA。cookie の帯（CookieFirst）は端末の言語で、英語のページでも ja-JP ではスペイン語。JSON-LD 0件。左下に UserWay 44×44。reduce は CSS に0件。
- **重さ**（measure.js）：top PC 5.31／SP 5.13MB、world 12.72／13.22、line-up 4.49／4.49、news 61.13／60.98、tickets 4.49／4.49。文字だけのページでも JS 3,716KB（/api/sst/ の3本 1,793KB・会員 SDK 609KB）。転送量では top 2.2MB のうち sonar.es 1,586KB。
### COUNTDOWN JAPAN 26/27 公式（https://countdownjapan.jp/ ・ 2026-12-14 解剖、会期 2026-12-26・27・29・30・31〔幕張メッセ〕の12日前・全日程売り切れの後、公式リセールの受付の最終日。Astro の静的な出力＋WordPress のニュース。歩いたページ：/・/2627/message/・/2627/artist/・/2627/news/・/2627/timetable/〔券のページは無く、券はトップの #ticket〕）
- **枠**：PC は「左に固定の絵 653px｜真ん中に流れる白い本文の列 456px（`75rem`、影 `0 0 1rem #00000080`）｜右に固定のナビ 315px」の3列。`html{font-size:.4227vw}` の rem と、ナビ・ボタンの字は `dvh`（ナビ 1.8045dvh＝900px の高さで 16.24px）。SP は本文の列だけの1列（html 1.3333vw、body 15.6px）。真ん中の列の上のヘッダー（#0096ff・PC 61px／SP 52px）は KV を過ぎて `is-scrolled` で .3s 降りる。
- **最初の画面**：左は宇宙と地球の PNG（1150×1330・1,254KB、SP でも取る）にロゴ、真ん中は縦長の mp4（4,788KB、autoplay muted loop playsinline・poster）にロゴ 353×203（h1・alt 空）と会期「2026年12月26日（土）・27日（日）／29日（火）・30日（水）・31日（木）」31.04px 700（曜日 21.3px）と会場 15.22px。開始時刻は無い。
- **窓の視差**：本文の列に `.home-parallax{height:70.3448lvh;clip-path:inset(0)}` の窓を3つ開け、中の `position:fixed;height:100lvh` の写真を窓越しに見せる（JS なし）。写真は 750×1022 の PNG 6,470KB・6,512KB と JPEG 2,379KB。
- **本文の列の幕**：`.layout-content{opacity:0}` で始め、`.js-load-video` 全部が readyState 4 で `body.is-loaded` → .4s で出す。測ると PC 5,169ms・SP 4,072ms、本文の列が白いまま。
- **動画**：GOODS・FOOD のモザイクの mp4 4本（各 450KB 前後）は `data-src` に持ち、ScrollTrigger の onEnter で load・play、onLeave で pause、止まっている間は静止画。タブを隠すと止める。
- **回る印**：左の面の右下（本文の列のすぐ左）に黒い円 138×138（SP 104×104、KV を過ぎて出る）。円周に「TICKET RESALE NOW 公式リセール受付中！」の SVG、中に青い券の絵、`/#ticket` へ。`rotate(-360deg) 24s linear infinite`、reduce でも回る。
- **出演者**：HTML は空で、`/2627/api/get/artist/` の JSON 184件（dates・name・ruby・detailImageUrl・thumbImageUrl・urlString）と除外の公開日の一覧から日ごとに li を足す（34・34・34・34・48）。札は写真 750×500 を 202×135（SP 173×115）と名前 13.94px 700（SP 11.91px）、2列。a は0本、写真に alt 属性なし、右クリック禁止。最新の公開日の組に is-new。
- **日付のタブ**：出演者と時間割の両方で同じ5つ（sticky top 60.86px／SP 52px、456×75、地 rgba(0,150,255,.1)、日付 Manrope 23.2px）。流した位置で `is-current`（#0096ff・白字）、押すと GSAP ScrollTo .8s power2.inOut で URL は変わらない。直接 `#artist1230` で開くとその日へ。各日の下に相手のページの同じ日へのボタン（「TIMETABLE 12/26」→ `/2627/timetable/#timetable1226`、逆も）。
- **時間割**：日ごとの PNG 5枚（1000〜1080×1844〜2586、各 1,150〜1,619KB）、alt 属性・loading なし。SP の 375px 表示で名前の字は約 8.6px。ステージ4色（画像から：EARTH #1da0da・GALAXY #b5b5b4・COSMO #c97aa9・MOON #dfb217、罫 #e6e6e5）。「アプリで自分だけのマイタイムテーブルをつくろう！」とアプリへのボタンだけで、Web で回る順は持てない。
- **券**：トップの章に券種の表を PNG 2枚（1380×858・1000×836、alt 空）。値段は画像の中だけ（1日券 ¥15,000、31日 ¥16,000、2日〜5日セット ¥28,000〜¥53,000）。売り切れの斜めの札は1行（3日セット・31日を含む）だけだが、メッセージは「全日程がソールドアウト」。文字で読めるのは「公式リセール受付中！」24.34px と期間の箱（見出し 23.23px #0096ff・「12月7日(月)16:00～12月14日(月)16:00」18.58px 700）とボタン2つ（317×70）。入口はヘッダー・ナビ・回る印・NEWS の4か所から `/#ticket`。JSON-LD は WebSite・BreadcrumbList・CollectionPage・Organization で Event・Offer 0。
- **ナビ**：PC は右の列に主9＋副2項目（16.24px 700、CSS mask のアイコン、img の alt は11個とも「message」）、いまのページの印なし。SP は3本線 62×52（名前・aria-expanded なし）→ 全画面の2列、Esc で閉じない。トップのギャラリーの写真14枚に tabindex 1〜14 があり、Tab が先にそこへ行く。`outline:none` 3か所。
- **ニュース**：23件を1ページ（2026.07.13〜12.11、ページ送り・種類なし）。日付 12.78px #888（3.54:1）・題 16.43px 500。行の行き先に記事と同じサイトのページ（/2627/areamap/・/#ticket）が混ざる。
- **部品の値**：色は `--theme-color` #0096ff の1つ（白字 3.09:1）と白黒、アプリの紺 #104095、注意の赤 #e71a10、リンク #0a99ff（2.99:1）。書体は Google Fonts の Noto Sans JP（palt・.04em・行間 2）と Manrope。章の見出しは英字 Manrope 900 31.65px を1字ずつ translateY(100%)→0 .45s `(.165,.84,.44,1)`・25ms ずつ・色 #0096ff→黒＋日本語 15.82px＋下線。ボタンはピル、なぞると地が黒 .4s → #0096ff の幕が左から .5s `(.785,.135,.15,.86)`。最多の transition は .2s `(.39,.575,.565,1)` が66か所。reduce 0件。
- **重さ**（展開後・解析タグ除く）：top PC 29.62MB／SP 29.92MB（PNG 14,530KB・JPEG 7,897KB・mp4 6,547KB）、出演者 12.99／12.99（fesapp.jp の写真 10,452KB）、時間割 8.44／8.40、news 2.44／2.42、メッセージ 2.35／2.32。HTML・CSS・JS は 600KB 弱。`tools/inspect.js` は top で FAIL 3（twq is not defined・SP 本文 12px・13px 未満 44%）／WARN 12。

### ARABAKI ROCK FEST.27 公式（https://www.arabaki.com/ ・ 2026-12-18 解剖、会期 2027-04-24〔土〕・25〔日〕〔国営みちのく杜の湖畔公園 北地区 エコキャンプみちのく〕の約4か月前・第1弾の出演者を 2026-12-11 に発表・オフィシャルサイト先行〔12月8日 12:00〜12月24日 23:59・WEB 先着〕を受付中。jQuery＋静的 HTML。歩いたページ：/・/about/・/lineup/・/info/・/ticket/ と、/access_info/・/notice/ticket/）
- **枠**：PC は幅 1000px の1列を中央（x=220）。頭はロゴの画像（幅 64%）・会期の画像（30%、alt は「ARABAKI ROCK FEST.27」で会期が読めない）・SNS 3×2 を1行 → Fjalla One 18px・字間 2px の英字ナビ10項目（`display:table-cell`）。地 #f0f0f0 に白い六角形の網（bg_txtr.webp 2000×426 を幅 100% で繰り返し）と、左上に筆の「荒吐」（bg_text27.webp 1000×1900・46KB を幅 45%）。下層の h1 は高さ 53px の色の帯の画像（黄土 #f4b75c・カーキ #97a877）に白 24px 700。SP は 374px（左右 8px）。
- **最初の画面**：slick の写真6枚（1000×450・47〜128KB の webp、SP は 750×750 を別に6枚）を `fade:true`・`speed:1000`・`ease-in-out`・`autoplaySpeed:4000`、矢印・点・止めるボタンなし。**6枚とも白黒の網点の写真に、1つの物だけ色を残す**（桜の桃・空の青緑・ステージの橙・花笠の黄）。どの写真にも右下に同じ六角形6つの印、題の字も写真の中。1枚目は第1弾の出演者の名前の画像で /lineup/ へ（alt なし）。h1 なし、説明の文なし、音なし。写真の下に帯の画像2枚（第1弾発表・陸奥残響）と、桃 #f2989a の箱「荒吐からの大切なご案内」（白 25px、2ボタン、ホバー #fce9f2）。
- **追従のチケットボタン**：全ページの右下に `position:fixed`・右 50px／下 50px・150×150px の丸（#62c1c2・白 16px 太字3行・影 `0 4px rgba(0,0,0,.5)` のぼかし無し）。ホバーで `scale(1.05)`＋影 `0 6px 14px rgba(0,0,0,.4)` .2s ease。SP は 120px・右／下 8px。自分の /ticket/ を `target="_blank"` で開き、`</a>` が閉じていない。白／#62c1c2 は 2.12:1。
- **ナビ**：いまのページ #62c1c2（地 #f0f0f0 で 1.86:1）、ホバー #f2989a `.2s ease-in`。110px より下へ流すと `.fixed`、139px（下層 110px）で地 #000・白字。jQuery の scroll の度に判定。**まだ無いページ（AREA・SHOP・GOODS）は href の無い `<a class="untouchable">`、SP のメニュー（mmenu、押して 113ms）では半透明**で並べる。子メニューは `li:hover ul{display:block}` でキーボードでは開かない。
- **出演者**：36枠（「※五十音順」「and more」「出演日・タイムテーブルは後日発表」）を PC 3列（1枠 266×283、写真 251×169、枠の右に 1px #97a777 の縦線、3列目は線なし）・SP 2列（187×246）。名前 h3 14px 700（4行のセッションは 12px）、全員に NEW!! の画像（高さ 10px）。地元の川崎中学校吹奏楽部・西馬音内盆踊り・川内太鼓・みちのくプロレス・秋田民謡・津軽三味線がバンドと同じ枠に並ぶ。引き金は `<div class="modal_trigger">`（tabindex なし、Tab 80回で届かない、`id="content"` が69回）。押して PC 297ms・SP 281ms で不透明（jQuery animate 200ms）、背景 #1e1e1e .8、白い箱 600×630（SP 351×506）、写真 568×383、紹介文 15px／行間 30px、リンクのアイコン3つ（名前なし）。閉じるボタンなし・Esc 不可・焦点は BODY・URL は変わらない（`/lineup/#modal0012` でも開かなかった）。
- **ニュース**：8件（トップと /info/ が同じ）。PC 4列・SP 2列の正方形の札の画像（灰の写真＋色の六角形＋白抜きの太字）で、題は画像の中だけ、8枚とも alt=""、HTML の字は日付（Fjalla One #97a777）だけ。8件のうち5件は記事でなく既存のページへ（/lineup/・/ticket/#ticket-0X）。
- **券**：赤枠の目次5つ → 販売の段5つの `<dl>`。**いま受付中の「オフィシャルサイト先行」だけ開き（地 #62c1c2）、終わった先行3つ（GTR会員限定超最速アンコール先行・岩盤先行・GTR会員限定超最速先行）は淡い色で閉じて上から順に残す**。開閉は dt の click で `slideToggle()`（400ms）、button でない。段の中は受付期間・受付方法・チケット種類の3行 → 凡例（紙・電子・両方の印）→ 券の行。59行、1行＝印＋券種＋値段（24%、例 ¥27,000(税込)）＋枚数の制限（10枚まで／1申込まで）＋ローチケの丸い画像。値段は文字。2日通し入場券 ¥27,000・各日 ¥15,000・駐車券＋入場券 1〜4人 ¥39,000〜¥120,000・キャンプサイト付き〜¥136,000。売り切れは行に画像の札（高さ 38px）を重ねて4行、リンクは残る。ローチケのリンク 21本は img だけで alt なし。「両方」の印 23個のうち 19個の alt が「紙チケット」か「電子チケット」。注意事項に15歳以下入場無料（本人確認の書類の一覧）・リセール・キャンプ・コテージ（入札、目安 ¥192,000 の内訳）・駐車券（当日券なし、全長 5m 超は2枚）。
- **世界観（荒吐とは）**：カーキの帯 → h2「ARABAKI＝荒吐」→ 15行の由来の文（15px・太さ 300・行間 30px、1文ごとに改行。荒吐族・アテルイ・没後1200年）→ 開催日（開場 9:30・開演 10:30・※雨天決行・キャンプサイト 9:00）・会場・企画・制作。会場図（AREA）・時間割はまだ無い。マイタイムテーブルの語はどのページにも無い。
- **部品の値**：core.css 262KB の色の上位は #fff 196・#97a777 108（クラス名は `.blue`）・#000 58・#84b726 37・#f2989a 35・#62c1c2 16。書体は Adobe Fonts の tot-shizukago-stdn（6太さ）・dnp-shuei-gothic-kin-std（3太さ）と Google Fonts の Fjalla One（ほかに Lobster・Sawarabi Mincho・Material Icons を読む）。body の `font-size:fz(11)` は Sass の関数が書き出されず捨てられ、本文は既定の 16px（SP 15.2px）・行間 1.6。MORE のボタンはホバーで `translateY(2px)`＋影 `0 1px 1px`＋地 #7bada4 .3s。`prefers-reduced-motion` 0件、keyframes 3つ（トップでは未使用）。
- **重さ**（PC／SP）：top 20.69／20.81MB（youtube.com 8.99MB・use.typekit.net 4.72MB・spotifycdn 4.63MB・自前 2.55MB）、/about/ 16.44／16.52MB（フォント 15.62MB）、/lineup/ 26.14／26.23MB（フォント 23.73MB、写真36枚の webp 1.6MB）、/info/ 5.49／5.61MB、/ticket/ 20.52／20.48MB（フォント 19.48MB）。YouTube・Spotify の iframe を PC 用と SP 用に2つずつ置き、両方読む。`tools/inspect.js` は top で FAIL 0／WARN 5（白／#62c1c2 2.12:1・ボタン2つ並び・写真と文字だけ・SP 本文 15px）。

### FUJI ROCK FESTIVAL '26 公式（https://www.fujirockfestival.com/ ・ 2026-12-22 解剖〔測ったのは 2026-12-21 23:15〜23:55 UTC〕、会期 2026-07-24〔金〕〜26〔日〕・新潟県 苗場スキー場の約5か月後。サイトは '26 のままで、トップの FEATURED は 12/13 の振り返りの配信番組。jQuery 3.7.1＋Splide＋GLightbox の静的 HTML。歩いたページ：/・/area/index・/artist/index・/news/index・/ticket/index と、/artist/timetable/24・/artist/detail/2653・/area/stage?stage01・/ticket/purchase）
- **枠**：全ページ同じ頭。高さ 68px（SP 50px）の固定ヘッダーを #e64219 の1色で塗り、白いロゴの画像（幅 256px）と会期・会場の2行「JULY 24 FRI 25 SAT 26 SUN / NAEBA SKI RESORT」（12.8px・700・字間 .08em）。右上に白い 100×100（SP 60×60）の札（左下だけ角丸 24px・影 `4px 4px 12px rgba(0,0,0,.15)`）に山のロゴと MENU。下層は「左に #f2efeb の目次 240px｜右に本文」。地の飾り bg01.png（361KB）を `background-attachment:fixed`。
- **最初の画面**：写真 20枚を Splide `type:"fade"・speed:800・interval:3600・pauseOnHover:false`、PC 1440×720（2:1）・SP 390×390（1:1、`<source media>` で別の写真）、点 20個・矢印なし。題・キャッチコピー・ボタンを写真に重ねず、最初の画面の字はヘッダーの会期と近道の札だけ（inspect：PC 0字・SP 8字）。音・動画なし。reduce では Splide の既定で切り替えが止まる（style.css には reduced-motion 0件）。
- **近道の札**（`.pickup-nav`）：写真のすぐ下に10個（タイムテーブル・エリアガイド・フェスごはん・FAQ・アーティスト・チケット・アクセス・宿泊・グッズ・イベントインフォ）、高さ 84px・#f2efeb・角丸 24px、7個見え（SP 6個・字 7.5px）、両端に 40px の #e64219 の矢印。元の位置を流れ去ると `is-fixed`（top -20px で隠れる）、**上へ戻すと `is-show` で top 80px（SP 58px）に出る**（`transition: top .4s`、高さ 68px）。字 #e64219／#f2efeb は 3.55:1。
- **出演者**：ステージごとの `<table class="artistlist">` 14個、1行目にステージ名、下を3列（金・土・日）、名前は文字（a 252本・別の組 232）。頭に同じ中身のポスター画像1枚。1組は GLightbox の iframe（PC 780px×85vh・SP 90vw×90vh、押して 84／74ms）で `/artist/detail/2653` を開き、写真→名前＋カナ→Stage（July 24 (Fri) 21:25-22:40 GREEN STAGE）→Member→Profile→YouTube の埋め込み（開いてすぐ読む）。**モーダルを開いても URL は /artist/index のまま**。モーダルの中は Typekit を読まず既定の書体。
- **時間割**：/artist/timetable/24〜26 を `target="_blank"`。13列（ステージ）×08:00〜29:00 の30分刻み（目盛り43個）、24日は85組。CodyHouse の `cd-schedule`。自分の回る順を保存する仕組みは無い。
- **会場（世界観の代わり）**：/area/index に鳥瞰の絵地図 1031×607（ステージ名は絵の中の字・押せる場所なし）と、STAGE 12・AMUSEMENT 9・FACILITY 14 の名前の一覧。1か所は `a.pop_detail href="stage?stage01"` → **全ステージを入れた1枚の HTML（9,528 バイト）を iframe で開き、`location.search` の id の section だけ `display:block`**。写真→名前→1〜2文→設備の箇条（大型スクリーン・プライオリティ・テント・車いすスペース・救護テント）。
- **券**：/ticket/index は入場券→キャンプサイト券→駐車券→ムーンキャラバン→サービスパス→その他（ふるさと納税）。入場券の表は「券種×先行発売（2/20(金)12:00〜5/15(金)23:00）×一般発売（5/16(土)10:00〜）」：3日通し ¥57,000／¥59,000・1日券 ¥25,000／¥26,000・金曜ナイト ¥16,000・Under 22 ¥18,000・Under 17 ¥9,000。売り切れは `class="soldout"` 14か所で、値段に取消線＋「SOLD OUT!」の札、行は消さない。有効期限は「7/24(金)9:00〜7/27(月)朝5:00まで」。売り場は /ticket/purchase に外の窓口 16か所。全ページの右端に縦の札 `#buy-ticket`（80×187・SP 47×110、`right:-10px` → ホバーで 0 を .2s、縦線 `line-in .2s`）。
- **ニュース**：top は4件を2列（写真 200×100・SP 120×60＋日付＋題 18.72px 700）。/news/index は左に最新10件の題（1行で…）、右に最新の1本を全文。11件目より前は /news/backnumber。最新記事の Amazon Music の埋め込み2つを開いただけで読む（書体 1,329KB×2・JS 1,022KB×2）。
- **部品の値**：style.css 101KB の色の上位は #fff 71・#e64219 22・#d9cfc5 16・#f2efeb 16・#000 16・#e3dbd4 15・#f7f6f5 14、本文 #011a38（白で 17.41:1）。書体は Adobe Fonts の poppins と ryo-gothic-plusn の2つ。h2 の英字 45px（SP 32px）700・.04em。角丸 24px（21回）・12px（14回）、影は1種類。transition は `all .2s`（14回）、メガメニューは `scale(.88) rotate3d(.5,0,0,1rad)` → 1 を .4s、keyframes は loader・loading・line-in の3つ。`<html>` に lang なし。なめらかスクロールの JS が開いた時点で `reading 'top'` のエラー。
- **重さ**（PC／SP）：top 9.19／10.05MB（JPEG 5,474KB：写真20枚を全部最初に読み loading="lazy" 0本）、/area/index 4.18／4.05MB、/artist/index 9.89／9.76MB と /ticket/index 9.73／9.60MB（**和文のフォント3ファイルを chunks=1 の丸ごと 2,695〜2,748KB で取り 8,152KB、ページの 82〜84%**。top とエリアガイドは同じ書体を 700〜768KB の部分集合で取っている）、/news/index 13.41／13.28MB。ホスト（top PC）：cdn.fujirockfestival.com 5,538KB・use.typekit.net 2,327KB・自前 1,262KB・connect.facebook.net 902KB。`tools/inspect.js` は top で FAIL 2（pageerror・SP の題の上の日付4つ）／WARN 7（白／#e64219 4.07:1・#e64219／#f2efeb 3.55:1・角丸の面・折り返し・最初の画面が暗い 明るさ 88）。

### 森、道、市場2026 公式（https://morimichiichiba.jp/2026/ ・ 2026-12-26 解剖〔測ったのは 2026-12-25 23:15〜24:10 UTC〕、会期 2026-05-22〔金〕〜24〔日〕・愛知県蒲郡市 ラグーナビーチ〔大塚海浜緑地〕とラグナシアの約7か月後。サイトは「森、道、市場2026 終了」のまま、ルート / は 2027 の予告。WordPress＋jQuery 3.7.1〔2つ読む〕。歩いたページ：/2026/・/2026/about/・/2026/market/・/2026/news/・/2026/ticket/ と、/market_list/・/area/・/artist/・/timetable/・/map/・/access/・/ticket_price/）
- **下位の型**：「モノとごはんと音楽の市場」。お店 530・出演 108組・入場券制（大人・小中学生・海外向け、駐車場もキャンプも券）。メニューは「市場」（お店・盛り場・特別企画）を「ステージ」（アーティスト・タイムテーブル）より上に置き、親を #222 の縦の帯に赤の縦書きで括る。
- **枠**：全ページ、頭 80px（SP 35px）の赤 #de1815 に白の SVG ロゴと SNS 4つ（各 80×80）、右端に 80px（SP 40px）の固定の列：上に券の札 80×201（SP はトップだけ 40×120、スクロールで translateX(50px) に隠れる。終了後は「フォトギャラリー」）、下に電光掲示板。メニューのボタン 80×80（SP 58）は赤に 2px #222 の縁、下に #222 の板を translate3d(0,.45rem) ずらした押しボタン。本文は左に 100px（SP 40px）の余白を残した紙（左の影 -10px 0 20px rgba(0,0,0,.2)、余白の帯が `a.contents_back` で前へ）。
- **最初の画面**：手描きの白い鳥と手で組んだ「森、道、市場」・日付と時刻・会場・一言まで全部が1枚の PNG（2878×1798 を 1359×820、SP は 790×1333 を 349×864）で、その img が `<h1>` の中・alt 空、h1 の文字 0。SP は絵が 844px を越え、日付の行が折り目にかかる。音・動画なし。
- **電光掲示板**：右の列を `rotate(90deg)` にして、最新のお知らせ1本の題を点の字 ab-polcadot（Adobe Fonts）80px（SP 40px）・字間 -0.1em・#de1815 で `denkoukeijiban 8s steps(18,end) infinite`（padding-left:100% → translateX(-100%)）。`steps()` で18段に刻んで電光掲示板の進み方にしている。止めるボタンなし、reduce でも running。キットはこの1書体だけで、下層は `chunks=0` の全部 1,920KB（about 3.49MB の 55%・ticket 3.22MB の 60%・news の 41%）、トップは部分集合 1,614KB。
- **お店（出店者）**：530店を3つのタブ（別の URL）で引く。「出店名から探す」/market_list/ は名前だけの文字の一覧と行の近道10個（あ78・か67・さ87・た72・な32・は94・ま40・や22・ら26・わ12、読みは `data-name` のひらがな）。「顔ぶれ」/market/（既定）は写真と名前の札で、**開くたびにサーバーで並びを混ぜる**（2回取って先頭4件が別）、530件を全部 HTML に入れて JS で 36件ずつ display を替える（PREV／NEXT、ページは URL に残らない）。「エリアで探す」/area/ は26区画で、名前が「海岸通り1丁目〜6丁目」「森道センター街」「味な盛り場ウキウキ通り」など仮想の町の住所（about の「仮想都市」と同じ言葉）。
- **1店**：`a.modal_view`（href も /2026/market/787）を押すと XHR で詳細を取り `section#modal` 800×700（SP 351×644）に入れる（PC 1,479ms）。中は写真1枚と、全店共通の6つの問い（出店名・自己紹介・並ぶ品・おすすめの過ごし方・マイブーム・お客様へのメッセージ）。問い 18px 700・#eee・角丸 25px、答え 16px。**出店のエリア・場所は書いていない**。`history.replaceState` で URL を替えるので戻るでサイトを出る、Esc で閉じない、role・aria-modal なし、フォーカスは後ろの札のまま。前後は丸い矢印 80×80（SP 59×59）。
- **出演者**：108組。タブは LINEUP・22 FRI・23 SAT・24 SUN で、日は /artist_day01/〜03/ の別 URL（comingsoon の版をコメントに残す＝日割りの発表前は押せない札）。1組は同じモーダル（名前・紹介だけで、日・時刻・ステージなし）。時間割は日ごとの JPEG 3枚（alt 空）で、撮影禁止の印も画像の中だけ。回る順を保存する仕組みは無い。
- **券**：/ticket/ はタブ3つ（購入・説明・料金一覧）。札は正方形（padding-top:100%）23.5% 幅×4列、販売中の `a` は #eb4d34・2px #222・角丸 50px・18px 700 白・text-shadow、下に #a42f1c の板を .45rem ずらし、ホバーで .25rem 沈む（.3s）。`.coming` と `.sold`（#eee に黄 #fff000 の SOLD OUT! のピル）を同じ形で持つ。測った日は12枚とも `div.sold`。**値段は購入のページに0件、料金一覧は JPEG 6枚（表 0・alt 空）**。売り切れの後はリセールの文とボタンを券の上に。販売は第1次〜第4次をニュースの【予告】7本で知らせた。
- **会場と当日**：会場図は JPEG 1枚（alt 空）と PDF。エリア26の名前と地図が結ばれていない。雨は「雨天決行です。天災・荒天時は中止となります」だけ。行き方は有料シャトル（方向ごとに日と時刻：蒲郡駅→会場 5/22 10:00〜18:00 ほか、約20分・10〜20分間隔・片道 大人500円 小児250円・IC 不可）と、三河大塚駅の「券売機が一台しかありません」。駐車場は券で、台数なし。
- **ニュース**：3列の札 453×523（縦長の写真・題 20px 900・左下に日付の赤い札 12px）、20件ずつ。2026.01.12 の開催決定から 05.24 の終了まで、券の予告7本・出演者の発表5本。トップには一覧が無く、電光掲示板に最新の1本だけ。
- **部品の値**：common_2026.css の色は #de1815 92・#222 89・#ccc 60・#fff 34・rgba(0,0,0,.2) 16。#222／#de1815 3.22:1（メニュー・タブの字）、#de1815／#fff 4.94:1。英字の題 Montserrat 900 5vw（SP 28px）・.05em、和文 IBM Plex Sans JP、html 20px・行 2・.04em。メニューは幅 450px（SP 320px）を translate(110%) → 0 で `.8s cubic-bezier(.875,.005,.09,.99)`、ページ送りは XHR で中身を差し替え前の紙を translate(-50%) へ `transform 1s cubic-bezier(.77,0,.175,1)`（押して URL まで 1,347ms）。新着は黄の波紋 `aten_loop2 2s`。reduce は scroll-behavior の1件だけ。
- **重さ**（PC／SP）：top 7.95／4.49MB（PC だけ最初の画面のすぐ下の YouTube を lazy でも読み約 4.3MB）、about 3.49／3.45、**お店の顔ぶれ 36.57／16.00MB（札の背景に原寸の JPEG、最大 18,060KB。並びが毎回変わるので重さも変わる）**、news 4.74／4.71、ticket 3.22／3.18。`tools/inspect.js` は top で FAIL 4（PC の枠線 34・SP の本文 12px・13px 未満 100%・SP の枠線 32）／WARN 17。JSON-LD に Event なし。

### TOKYO GAME SHOW 2026 公式（https://tgs.cesa.or.jp/2026/ ・ 2026-12-30 解剖、会期 2026-09-17〔木〕〜21〔月・祝〕・幕張メッセ〔ビジネスデイ2日＋一般公開3日〕の約3か月後。Next.js の App Router〔RSC〕＋Splide＋OneTrust。歩いたページ：/2026/・/2026/30th・/2026/exibition・/2026/news・/2026/ticket）
- **下位の型**：見本市（ゲームの展示会）。主役は出展社の名簿（41ページ×32社）と券。出演者の時間割の代わりに、コーナー・ホール・小間番号。
- **最初の画面**：KV は `aspect-ratio:3840/2160`（PC 1440×810、SP は 780/1384 で 390×692）の中に div を11個重ね、どれも背景に同じ大きさの絵（PC は 3840×2160 の地の JPEG 1枚＋透明 PNG 9枚、計 7,494KB。SP は 780×1384 で 43〜144KB）。`.active` で 4人が四隅の外から translate(±5cqw,±5cqw)・scale(.9)→1、all .6s ease-out、遅れ 0／.15／.3／.45s、まん中の1人は scale(1.4)→1・.8s、上の帯と縦の英字は ±10cqw から 1s、トロフィーは scale(1.2)・.4s・1.2s。約1.6秒で止まる。音・動画なし。日付と会場はヘッダーのロゴの右（Outfit 13px の2行）だけ。
- **お知らせ帯**：ページの JSON の `important.emergency.title`／`emergency.emergency.title`（言語ごと）に書くと、全ページのヘッダーの下（重要：#2176d9 の帯に白 30px／45px・700、PC 138px・SP 14px で 108px、4.51:1）か、トップの KV の左下（緊急：白地・赤 #e12e28 の 1px の枠の箱、最大幅 25cqw、赤い「緊急」の札 12px）に出る。空なら出さない。開催後は「終了いたしました…2027年9月16日（木）～20日（月・祝）に開催する予定です。」をこの欄で。
- **出展社一覧**：絞り込みは 出展コーナー18（button の丸い札）・インデックス16（あ〜わ・A - D〜U - Z other）・フリーワード（input、label なし）。URL に `?category=indie_game_corner`・`?initial=か`・`?word=`・`?page=3`・`?detail=794` が残り、直に開いても同じ状態。ただし3つは組み合わさらず、語で探すとコーナーが外れる。語は2回 encode（%25E3…）。絞るたびに RSC で名簿の全部を約 1,660KB 取り直す（flow.js PC・SP 同じ）。0件は「ご指定の条件では該当しませんでした。条件を変更してもう一度検索してください。」の文だけで外すボタンなし。札は `li`（tabIndex −1）328×123、名前 16px 700・コーナー・ホールの枠。
- **1社のモーダル**：開くまで 71ms、開くたびに RSC 276KB。社名 h2・出展コーナー・「出展エリア：ホール11：11-E26」のリンク（metamaps.jp の会場図へ `?sid=<社の ID>`、新しいタブ）。枠は div の role="button"・aria-modal なし、フォーカスは動かず Tab で裏のページ送りへ、Esc で閉じない（PC・SP）、戻るでモーダルを閉じずに前のページへ出る。
- **チケット**：「券種・プラン／販売開始日時／価格（税込）」の HTML の表を日本在住・海外在住の2組。プレミアム 30,000円・ファスト 6,000円（抽選 7月11日 12:00〜／先着 7月20日 12:00〜）・1日入場券 3,000円（小学生以下無料）・特別割引 1,500円・30周年アニバーサリー 3,300,000円（受注販売）。ページ内の目次 20個。券種ごとの開閉は `label` の中の hidden の checkbox（キーボードで開閉できない）。店ごとの SOLD OUT は li・p の字で33か所。
- **ナビ**：固定のヘッダー PC 88px（SP 58px）、右上に左端を斜めに切った黒い帯（来場者の種類4・FAQ・お問い合わせ・言語 select 5言語 aria-label「言語を選択」）、主ナビ10項目 M PLUS 1p 15px 700・字間 −.6px、ホバーで青 #5abefa→桃 #fc0061 の 3px の下線が transform .3s で伸びる。フォーカスは outline:0 の代わりに `box-shadow:0 0 0 3px #d92173`（4.76:1）。SP の3本線は label 28×28・tabIndex −1・aria-label「GlobalNavigation」・aria-expanded なし・Esc で閉じない。追従のチケットは KV の間は画面の外（PC x 1546）、過ぎると右下の白い丸 76×76（SP 下の 95×32）。
- **ニュース**：1ページ12件、札は PICKUP #e12e28・NEWS #2176d9・RELEASE #1d8f81（白 13px で 3.96:1）。日付「2026.9.20」で time 要素 0。ページ送りは `a href="/2026/news/?page=2"`＋aria-current（出展社一覧の button と違う）。写真は元の 3757×1974（2,344KB）を 253×133 で、alt 空・loading auto。
- **30周年（世界観の役）**：第1回 1996年〜第36回 2026年の36の札を左右交互（回ごとに写真のスライダー・題・会期・来場者数）、Splide 37個、画像 868枚（lazy 795）、金のきらめき40粒（2.0〜5.0s の乱数）と帯 150s。
- **文字と単位**：Outfit（英字の章題 80px／SP 48px・h3 31px）・M PLUS 1p（本文 16〜18px、500/700、字間 −.16px が最多）・Noto Sans JP を next/font で自前配信。単位は 1440 以上 px／768〜1439 は container query の cqw／767 以下 vw の3段。
- **安全**：12個の CSS に `prefers-reduced-motion` 0件。reduce でも KV の層・写真の帯（48s）・きらめき40粒が動く。h1 は5ページともロゴと日付の同じ行。
- **重さ**（解析を除く）：top PC 19.51MB（PNG 11,449KB）／SP 11.66MB、30th 40.91／29.74MB（最後まで送ると 46.0MB）、exibition 8.96／8.55MB（HTML 1,684KB＋RSC 1,659KB）、news 14.00／13.59MB、ticket 7.42／6.43MB。どのページも woff2 2.4〜2.6MB と解析タグ約 1,290KB。inspect（トップ）FAIL 3／WARN 18。

### 笠間の陶炎祭（ひまつり）公式（https://www.himatsuri.net/ ・ 2026-10-26 解剖、第45回 2026-04-29〜05-05 の約5か月半後。歩いた5ページ：/・/about/・/syutten/・/blog/・/access/ と、会場図・ハウツー・バス路線図の PDF 3本）
- **下位の型**：入場料 1日500円（18歳以下無料）の地方の陶器市。会場は笠間芸術の森公園、来場8万人（閉幕あいさつ）。
- **最初の画面**：黒 #000 のヘッダー 70px（SP 56px 固定）→ 写真4枚のフェード 80vh（PC 720px・SP 591px）。日付・時刻・会場はその下にロゴ画像と横並びで、PC は日付 18px が y=892px（1440×900 の折り目の下）、SP は 34px（時刻・会場 24px）が y=734px。曜日は 6px（SP 12px）の黒い札。入場料は上下 3px double の囲み。
- **会場図**：Web には 900×620 の縮小画像（PC 916px・SP 286px 幅で表示）だけ、押すと PDF（1,547.7×1,082.8pt・2ページ・1.69MB）を別タブ。PDF は店番 1〜211、凡例5種（企画展・フードコート・飲食店・ふるさと納税商品券の使える店・案内ポール A〜K）、飲食は区画から吹き出しで品名、2ページ目に「出店名・店番」の名簿（☆は飲食）。店名は 5.8〜6.5pt で、390px の画面に収めると 6.5pt＝1.64px、16px にするには約9.8倍。雨の日の別配置は無い。
- **出店者一覧**：226件を五十音11段（あ44・か40・さ32・た28・な14・は20・ま17・や7・ら7・わ4、新人の「笠間のたまご」13）の CSS だけのアコーディオン。段の見出し 21px 太字・LightGray・高さ 56px、同時に複数開ける。1件は角丸 8px の箱に屋号（#deefeb の帯）と作り手の2段、14px 太字、PC 4列・SP 2列。作家ポータルへのリンク 94本。店番・出店場所・ジャンル・絞り込み・検索・件数・0件の画面は無い。
- **雨天**：判断の時刻・段階・中止の基準は書いていない。トップ下部の本文（16px）に「雨なら長靴、朝晴れていても夕立があるので折り畳み傘・レインコート」、ハウツーPDFの持ち物に「雨具」。雨の日に開いたことは会期中のブログ（「朝からしっかり雨の一日でしたが」）でだけ分かる。
- **行き方**：Google マップ 600px → 電車（友部駅・笠間駅）→ バス（details の入れ子5つ：臨時バス4路線は約30分間隔・大人100円・小人50円、路線ごとに始発・最終、友部駅線の中に夜まつりの増便4本／路線バス／周遊バス／益子陶器市との直行便 1日3往復・予約制 500円／やきものライナー）→ 駐車場（有料500円と無料の色分けと Google マイマップ 480px。台数・満車の目安は無い）→ 自転車2種。運賃は 36px・太さ 800 の数字に 14px の札。渋滞はトップのボタン（市役所へ）とハウツーQ&A「ピークは？→ほぼ終日」。
- **回る順**：お気に入り・マイリストの部品は無い。ハウツーPDFの持ち物の1つ目が「油性ペン・蛍光ペン：気に入った作家のブース位置などを会場マップに書き込もう」。
- **ナビ**：PC は6項目 14px、300px スクロールで rgba(0,0,0,.7) の固定 55px に（top 0.65s）。SP の3本線は `div#nav-toggle`、開くと rgba(0,0,0,.9) の全画面に 30px・太さ 900 の6項目（opacity 1s）。
- **部品の値**：html 10px、本文 16px/30.4px・字間 .8px、見出しは游明朝（h1 48px・SP 32px、h2 24px）。本文は Quicksand を先頭に書くが読み込んでおらず游ゴシックに落ちる。ボタン #2d343c（白文字 12.59:1）、作家リンク #036eb8（5.35:1）、注意の赤 #f00 14px（4.0:1）。
- **動き**：Swiper 4.5.1 の fade（1,500ms・8,000ms ごと）と写真の zoomUp（scale 1→1.15・12s linear）。`prefers-reduced-motion` は 0件で、reduce でも両方続く。
- **重さ**（解析タグ除く・最下部までスクロール）：top PC 4.92MB／SP 4.74MB、about 4.72／4.55、syutten 3.06／2.88、blog 5.06／4.86、access 8.38／7.86（Google マップ3つで JS 6,068KB）。全ページのフッターに `loading=lazy` の Google マップ（最下部で約1.5MB）。GTM 1.35MB は別。
- **表記**：`lang="ja"` のみ。JSON-LD は Yoast の WebPage・Organization だけで Event なし。2026年のバス路線図の alt が「第44回笠間の陶炎祭会場マップ」。`tools/inspect.js` はトップで FAIL 0 / WARN 2（ブログの日付を通し番号と誤検出）。情報の密度は、画面1枚の塊が中央値 PC 6・SP 3、最初の画面の文字 PC 52字・SP 68字（写真のフェードが最初の画面を占める）。

### 比べたページ：有田陶器市の駐車場情報（https://www.arita-toukiichi.or.jp/parking/ ・ 2026-10-26、1ページの記事一覧と記事1本）
- 記事1本が1回の更新。第122回（2026-04-29〜05-05）の7日で63本、早いものは 5:00・遅いものは 17:00（日ごと 12・4・7・15・4・13・8）。
- 1本は「番号・駐車場名（収容台数）・開く時刻・状況・ナビ」の表。16か所・計4,870台。状況は ○ 空きあり・△ 空き50％以下・× 満車。注記に「雨天時使用禁止」（白磁ヶ丘公園 100台）、「4月30日、5月1日は駐車できません」「初日は 3:00〜」。「携帯電話によっては過去の情報のまま表示する場合がございます」と書いている。

## 真似る型
- 日付・会場は、PC・SP とも最初の画面に**文字で**入れる（COUNTDOWN JAPAN 26/27 は縦長の動画の上に年・月・日・曜日を 31.04px の文字で、ただし開始時刻なし。Lollapalooza はヘッダーに常時。陶炎祭は PC で折り目の下、Primavera はポスター画像の中とメガメニューの中だけ。The Game Awards は文字だが年と時刻が無い。Tomorrowland Thailand は h1 の真下に 14px・700・字間 3px・大文字の1行で PC y=327・SP y=282、ただし曜日・時刻なし）。年・曜日・開始時刻（地域の時刻）まで書く。
- 本番までの「いま」を、固定ヘッダーの中の帯に全ページで出す（Lollapalooza：ヘッダーに会場・日付の3行、The Game Awards：54px の帯に「38 DAYS UNTIL LIVE SHOW」を CMS の日付から毎回計算）。文・色・リンクは CMS で替え、当日と後の文も決めておく（TGA は 0 のときの文の出し分けが JS に無い）。
- （チケット制のフェス）出演者は「全員の名前の一覧」を1ページ持ち、1組1URL にする。一覧は文字で組む（Primavera の A-Z：150組・30px／50.7px の流れ・1組ずつ a）。ポスター・時間割を画像だけで出すと名前が読めず押せない（Lollapalooza：ラインナップ・時間割が alt 空の画像、Primavera：トップのポスターの alt が画像の URL、COUNTDOWN JAPAN 26/27：時間割が日ごとの PNG 5枚で alt 属性なし・SP で名前が約 8.6px）。Tomorrowland Thailand は1つの JSON（124件に日・ステージ・開始・終了・写真・SNS）から日の流れと A-Z を作り、日・見え方・1組を query（`?day=`・`?page=artists`・`&artist=`）に残す。1組1URL は別ページでなく query でもよいが、そのときは重ねを dialog にする（Tomorrowland の重ねは Esc 不可・閉じる 14×14 で名前なし）。 Sónar Barcelona も名前の流れ（29px・300・li の右に 1px の線と padding 24px、20組＋「& many more」）を top と券のページの下に置き、写真の格子は 56×56 の切り替えの先の別の見え方にする（Primavera の 30px の流れと同じ考え。どちらも名前を先に読ませる）。
- （チケット制のフェス）チケットのページは「券種・値段」の上に、販売前・販売中・終了後の段階を決めて出し分ける。終了後も次回のお知らせ登録を残し（Lollapalooza の /tickets）、販売中は券種1行に「名前｜状態の札｜値段＋手数料｜BUY」（Primavera：64px・On Sale／VIP の札・FROM €350.00 + fees）。売り切れても値段の文字は残し、行に SOLD OUT の札を並べる（COUNTDOWN JAPAN 26/27 は券種の表が alt 空の PNG 2枚で、値段も売り切れも画像の中だけ。Tomorrowland Thailand：4種とも ฿ 12500.00 などを文字で、表の下に「*Prices include VAT and service fees」）。売り切れの後の次の一手（リセールの日時・次回の登録）も行の下に書く（Tomorrowland は歩いたページに無かった）。 （追記 2026-12-18 ARABAKI ROCK FEST.27：販売の段5つのうち、いま受付中の「オフィシャルサイト先行」だけ開いて地 #62c1c2、終わった先行3つは淡い色で閉じて残す。段の中は受付期間・方法・種類の3行の後に券の行59行。作るときは段の見出しを button＋`aria-expanded` に〔本家は dt の click〕）
- （チケット制のフェス）購入の入口を全ページの同じ場所に置く（Lollapalooza：固定ヘッダー右の TICKETS 117×56、Primavera：ヘッダー右の TICKETS と、メガメニューの祭りの名前の下の黒い丸）。 （追記 2026-12-18 ARABAKI ROCK FEST.27：全ページの右下に固定の丸 150×150〔SP 120〕「チケットのご購入はこちらから‼︎」、硬い影 0 4px・ホバー 1.05倍。白／#62c1c2 2.12:1 なので、作るときは地を濃く〔#1f6f70 で 5.89:1〕し、同じタブで開く） （追記 2026-12-22 FUJI ROCK FESTIVAL '26：全ページの右端に縦の札 80×187〔SP 47×110〕を `right:-10px` に置き、ホバーで 0 へ .2s。右上は MENU の札に空け、ヘッダーの帯に購入のボタンを置かない）

- 最初の画面の動画・帯には、止める button を1つ置き、押したら画面の動き全部（動画と流れる帯）を止め、名前と aria-pressed を替える（The Game Awards：右下 44×44・押して 103ms、Flow Festival：右下 72×72・動画と帯の両方・SP は右上へ）。どちらも reduce では最初から止めていないので、作るときは reduce なら止めて開く。
- （チケット制のフェス）最初の画面は「動く絵かポスター＋ロゴ＋会期」で、キャッチコピーの文を置かない（Flow Festival：抽象の mp4 1,319KB に 70vw のロゴと会期の帯だけ、Lollapalooza：ヘッダーに会場・日付の3行、Tomorrowland：写真1枚に h1 と日付の1行）。

- （チケット制のフェス）出演者の絞り込み（曜日・企画・ステージ）は URL に残し、開いたときに読む。1組のページの札からも同じ絞り込みへ戻す（Le Guess Who?：`/lineup#friday`、Tomorrowland Thailand：日・1組を query に）。
- 企画・ブランドの色は面（行の地・縁・地の面）に使い、字は黒にする（Flow Festival：黄は面だけ。Le Guess Who? は企画名を色の字にして 1.53〜2.94:1 になった反面教師）。

- （チケット制のフェス）出演者の検索は、見出しの横に件数を出し、絞り込みの札にも件数を付ける（Øyafestivalen：「SØK ETTER ARTIST (16)」→ (1) → (0)、Rock (7)）。年・ページは URL に（Øya：`?year=2026`・`?page=2`。Le Guess Who? の `#friday` と同じく開いたときに読む）。0件のときは文と「条件を外す」を出す（Øya も Arknights: Endfield も白紙だった）。
- （チケット制のフェス）券の店は、段の札を URL の違うリンクにし、今の段に `aria-current="step"`（Øyafestivalen の店：/festival-pass → /oppgradering）。値段は文字で、売り切れた段も消さずに disabled で並べる（Øya：Prisnivå 1 3,499kr Utsolgt／Prisnivå 2 3,999kr。Flow Festival の店も値段を文字で、1回の上限を券ごとに）。

- （チケット制のフェス）券のページは「券種1つ＝1行」にし、形・種類・年齢・入れる場所・税込（手数料込）の値段・状態を横に並べ、値段は文字で（Way Out West：10行・「3595 SEK incl. all fees」33px、Øyafestivalen の店：段ごとの値段と売り切れの disabled、Primavera Sound：券種1行・FROM＋値段 22px＋「+ fees」）。売り切れの行は消さずに押せない形にする（Way Out West は押せて同じ店へ飛ぶ反面教師）。（追記 2026-12-10 Sónar Barcelona は行でなく「種類のカード」332×491 の中に版の選択肢〔ふつう・Flex・+D〕を radio で2〜4つ並べ、値段を右に 16px の文字で、カードの下に「PVP, expenses and taxes included*」。カードの形でも値段の文字と込みの注記は同じ。ただし選んだ版が店の URL に渡らない反面教師で、作るときは選んだ値をボタンの字と href に入れる）
- 会期と会場を、ヘッダーか左右の帯で全ページの同じ場所に置く（Way Out West：PC は左右 66px の縦の帯、SP は上の帯の下の 32px の横の帯、Lollapalooza：ヘッダーのロゴの横に3行、Sónar Barcelona：ロゴの四角の右に「17.18.19 / June 2027 / Barcelona」を 12px・900 の3行と四隅の点）。日の字はサーバーで決めた固定の文字で出し、見る人の言語の書式で描き直さない（Sónar は ja-JP で「17日.18日.19日 June 2027」になり、React の描き直しの警告も出た）。 （追記 2026-12-22 FUJI ROCK FESTIVAL '26：68px の橙の固定ヘッダーのロゴの右に「JULY 24 FRI 25 SAT 26 SUN / NAEBA SKI RESORT」を 12.8px 700・字間 .08em の2行。最初の画面の写真には字を重ねず、会期はこの帯だけ）
- （配信が主のショーケース）主な行動を「カレンダーに入れる」にし、ナビ・最初の画面・番組表・FAQ の答えの4か所から同じ道具（AddEvent）へ（The Game Awards：ADD EVENT TO CALENDAR 283×62、Summer Game Fest：ナビの Set reminder・番組表の Remind me about all events・FAQ の答えの中）。作るときは配信の番組ごとにも置き、見る人の町の時刻で書く（SGF は8地域を持ちながら PT・ET だけ）。
- （配信が主のショーケース）最初の画面は絵（動画）とボタン1つにし、告知・本番中・終了後の3状態を同じ部品の出し分けで持つ（The Game Awards：home-hero の class 3つ、Summer Game Fest：CMS の条件の部品37個）。どちらも年と時刻を最初の画面に文字で出していないので、作るときは足す。
- （配信が主のショーケース）番組（または年の回）を1件1URL にし、題と h1 をその名前に、中に「いつ・どこで見る」の欄を持つ（TGA の Rewind：/rewind/year-2025、SGF：/events/xbox-games-showcase-2026 の Date & Time と Where to watch）。一覧の札には日付を入れる（SGF は札に日付なし）。

- （地方の催し）出店者は五十音の行で引ける文字の一覧を持つ（笠間の陶炎祭：226件を五十音11段のアコーディオン、森、道、市場2026：530店を10段と行の近道）。そのうえで「写真で出会う」「場所で探す」の見方を、URL の違うタブで並べる（森、道、市場：顔ぶれ・出店名・エリアの3つ）。どちらも1店に出店の場所が無いので、作るときは1店にエリアと区画の番号を書き、地図の同じ所へつなぐ。

## 真似る候補（見本1つ）
- **見本市の名簿**（TOKYO GAME SHOW 2026）：出展社の絞り込み（?category=・?initial=・?word=・?page=）と1社（?detail=ID）を URL に残し、1社のモーダルに「ホール11：11-E26」と会場図へのリンク（?sid=ID）。真似るときは3つを AND で組み合わせ、0件に条件ごとの「外す」を置く。
- **お知らせの1欄**（TOKYO GAME SHOW 2026）：CMS の重要・緊急の2欄に書けば全ページのヘッダー下の帯（#2176d9・PC 30px）か KV の上の赤枠の箱に、空なら何も出さない。
- **時間差で組み立てる KV**（TOKYO GAME SHOW 2026）：層ごとに外から ±5cqw・scale .9・.6s・0／.15／.3／.45s、中央だけ 1.4→1・.8s、帯 1s、印 1.2s。層は外接の箱で切り出す（本家は全面 3840×2160 で 7,494KB）。
- 1店の紹介を、全店に同じ問い（出店名・自己紹介・並ぶ品・おすすめの過ごし方・マイブーム・お客様へ）で書いてもらい、問いをピル 18px・答えを 16px で組む（森、道、市場2026）。問いに「出店の場所」を足す。
- 会場の区画を、催しの世界の住所の名前にする（森、道、市場2026：「海岸通り1丁目〜6丁目」「森道センター街」。about の「仮想都市」とつながる）。
- 最新のお知らせ1本を、画面の端の縦の列に点の字で流し、`steps(18,end)` で刻んで電光掲示板の進み方にする（森、道、市場2026：80px・8s）。止めるボタン・reduce での停止・字の部分集合は足す。
- 券の札を厚みのある押しボタンにする：正方形・角丸 50px・2px の縁、下に濃い板を .45rem ずらし、ホバーで .25rem 沈む。販売中 a・発売前・売り切れを同じ形で（森、道、市場2026）。値段は札の中に文字で。
- ページを左に余白を残した紙にして重ね、前の紙を -50% へ 1s cubic-bezier(.77,0,.175,1)、余白の帯を押すと前へ（森、道、市場2026）。URL は pushState で残す。
- PC を「固定の絵｜流れる本文の列｜固定のナビ」の3列にし、本文の列を SP と同じ幅（456px）で組む。縦長の動画・ポスターを PC でもそのまま使える（COUNTDOWN JAPAN 26/27：653｜456｜315）。
- 本文の列の章の間に `clip-path:inset(0)` の窓（70.34lvh）を開け、`position:fixed` の写真を窓越しに見せる。JS なしで写真が止まって見える（COUNTDOWN JAPAN 26/27 の3か所）。写真は JPEG／WebP に（本家は PNG 6.5MB×2）。
- 券への近道を本文の外の固定の印1つにし、円周に「いま開いている窓口」（リセール受付中）を書く（COUNTDOWN JAPAN 26/27：138×138、24s で回る）。止めるボタンと reduce での停止は足す。
- 出演者と時間割の両方に同じ日付のタブ（sticky・現在地は地の色）を置き、各日の下に相手のページの同じ日へのボタン（`#timetable1226`⇄`#artist1226`）（COUNTDOWN JAPAN 26/27）。タブを押したら URL の # も更新する（本家は変えない）。
- 開幕前の券の章は、売り切れの後の「いまの入口」（公式リセール）と受付期間の箱（日時と曜日）を先頭にし、購入・出品の説明のボタン2つを並べる（COUNTDOWN JAPAN 26/27 #ticket）。
- 払い戻せる版（Flex）を、券のカードの選択肢の1つとして同じ場所に置き、期限を説明に書き、告知の帯とニュースでも同じ言葉で案内する（Sónar Barcelona：基本の +13.5〜14.0%、「2027年2月28日まで全額」）。
- 色は灰の段の変数（primary-100〜900）でサイト全体をそろえ、その年の色はロゴの絵の中だけにする。年が替わっても CSS を替えない（Sónar Barcelona：2027 のミント #54E6B8 は SVG の2か所だけ。毎年の画像は /about/sonar-image に33件）。
- ニュースは大事な2件だけを大きな札（Sónar：588×768）にし、残りを日付と題だけの小さな札（588×240）にする。作るときは大きな2件に「固定」と書く（Sónar は印なしで日付順が崩れて見えた）。
- トップの最初の画面を「告知・本番中・終了後」の3状態で持ち、同じ部品の class だけを替える（The Game Awards：`home-hero--announcement／--live／--post-show`）。
- 過去の回は1年1URL で、年の一覧（放送日・視聴数）から入り、ページ内は sticky の章ナビ3つに `aria-current="location"`（The Game Awards の Rewind）。受賞はカードをリンクにし、候補も並べる。
- 「どこで見る・行けるか」を FAQ の最初の段に置く（The Game Awards の THE EVENT 5問）。ただし値段・配信先は表で。（Summer Game Fest も FAQ の最初の7問が何・いつ・どこ・だれ・どう観る・無料か・行けるか。ただし答えは Lorem ipsum のまま）
- 背景の動画を「絵が揃うまで待つ → poster と同じコマから始める → 見えている間だけ回す」の3段で制御する（Summer Game Fest：4,000ms・2.4s・requestVideoFrameCallback・IntersectionObserver 300px）。見えない方は src を入れないところまでやる。
- 中央の動画を、rotateY(±20deg)・perspective 1200px のパネル2枚で挟み、全面にせず奥行きを出す（Summer Game Fest の top）。
- 会場・日付を、固定ヘッダーのロゴの横に常時置き、右に購入ボタンを1つ置く（Lollapalooza）。
- 出演者の名前にホバー・タップすると、一覧の上に写真のカード（名前・プロフィールへ）を重ね、一覧から離れない（Primavera：68ms・約 296×220）。フォーカスでも出し、色ではなく下線で示す。
- 1組の紹介を決まった問いで書く（Primavera：どこから聴くか／知っておくこと／知らなくていいが面白いこと／なぜ出るのか／これが好きなら）。
- 売り場の種類（一般／業界向け）を帯の最上段のタブ2つに、買う先が複数なら BUY を押してから販売先を選ばせる（Primavera：716×56 のタブ、Fever と分割払いの2行のダイアログ）。
- 地元割・未成年・車いす・FAQ をチケットのページの章立てで同じページに（Primavera の Tickets Info：\ GENERAL SALE・\ MINORS・\ ACCESSIBLE TICKET・\ FAQS）。
- メガメニューを祭りごとの目次にし、名前 60px・日付と会場の1行・TICKETS を頭に置く（Primavera の FESTIVALS、5列）。
- 約束は数字1つの文にして、色の違う箱に1枚ずつ載せる。長い演出にはヘッダー直下に高さ 16px の進捗バーを貼る（Lollapalooza）。
- 下層ページの頭を「h1 → 2行の h2 → ボタン1つ」の同じ区画で始める（Lollapalooza の4ページ）。
- ヒーローの配置は CMS の data 属性（揃え・絵の向き・上下の余白）で決め、CSS だけで組み替える（Lollapalooza）。
- 販売前・販売中・終了後で、チケットのページに何を出すかを決めておく。終了後も「次回のお知らせ登録」を残す（Lollapalooza の終了後はこれだけ）。
- 協賛は本文に混ぜず、フッター直前に正方形のロゴ枠で集める（Lollapalooza）。陶炎祭もフッター直前に6社のロゴ。
- 会場図は「番号つき区画＋凡例＋案内の柱＋飲食は吹き出しで品名」で組む（陶炎祭のPDF：店番 1〜211・凡例5種・柱 A〜K）。Web で組むときは HTML の番号ボタンにし、一覧の店番と往復させる。
- 出店者は段（五十音・区画）に分け、件数と新人の段を別に出す。1件は屋号の帯＋作り手、作家ページへのリンク（陶炎祭：11段・226件・リンク94本）。
- 行き方は手段ごとの開閉の入れ子にし、路線ごとに始発・最終、時間帯で変わる便（夜の増便）はその路線の中に書く（陶炎祭）。
- 駐車場は「台数・開く時刻・○△×」の表を、時刻つきで当日に何度も出し直す（有田：7日で63回）。
- 雨は「持ち物」と「場所ごとの可否」として書く（陶炎祭の長靴・傘、有田の「雨天時使用禁止」）。判断の時刻と段階はどちらにも無いので、作るときは決めて書く（例：6:00 判断・6:15 掲出、開催／縮小／中止）。
- 自分の回る順は、店番を紙の会場図に書き写せる形にする（陶炎祭のハウツー「ペンでブース位置を書き込もう」）。
- テーマの世界の区画（感情・地域・章）は、本物のタブ（role=tab・aria-selected・roving tabindex・矢印キー）で切り替える（Tomorrowland の Consciencia の Province 6つ）。URL にも区画を残す。
- 主の色をグラデーション1本（Tomorrowland：90deg #8a3900→#eb8100）に決め、ボタン・選んだタブ・日の帯・状態の札の4か所に同じものを使う。白い文字は濃い側に（#8a3900 で 7.23:1、#eb8100 では 2.51:1）。
- いくつものフェス・回で同じ部品（ナビ・フッター・出演者の一覧）を web component にし、使うページでだけ読む（Tomorrowland の `tml-*`。一覧の無いページでも 1,353KB を取るのは反面教師）。

- SP では、ヘッダーの主なナビ（買う・知る・出演）を最初の画面の下端へ移し、親指の届く高さに並べる（Flow Festival：PC はヘッダー中央のピル 144×51、SP は動画の下端に 119×46 で3つ）。
- 下層を「左に写真 sticky・右に兄弟ページのピルと本文」の1つの型にそろえ、いまのページはピルの地の色＋aria-current="page"（Flow Festival の About・News・Map・FAQ）。
- 色を変数3つ（強調・面・線）だけで持ち、強調色は面（フッター・メニュー・いまの場所）にだけ使い、文字は全部黒（Flow Festival：#fff203 の上の黒 17.95:1）。
- 協賛はロゴの画像でなく、サイトの書体の文字で並べる（Flow Festival。Lollapalooza の 1,328KB の PNG のロゴと逆）。
- 券は値段を文字で、カートに入れたらページを移らずその場で数の段に替え、1回の上限（max 6）を券ごとに書く（Flow Festival の店）。
- 読みやすさの3つ（高コントラスト・低刺激・文字拡大）をヘッダーに置き、<html> のクラスと cookie に残してサーバーが最初の HTML に入れる。文字拡大は全部を rem で書き、`HTML{font-size:1px}` を 1.25px にする1行で済ませる（Le Guess Who?）。作るときは reduce を低刺激の初期値にする。
- 企画（キュレーター）の色を1つ CMS に持ち、一覧の行・時間割の枠の縁・絞り込みの選択肢で共通に使い、行をなぞるとページの地もその色に（opacity .4・1s）（Le Guess Who?）。
- 時間割は会場の列に 2px／分で絶対配置し（開始−起点）×2px・長さ×2−1px、30 分ごとの線といまの赤い線、ハートで自分の回る順（Le Guess Who? の /timetable）。COUNTDOWN JAPAN 26/27 は時間割が PNG で、マイタイムテーブルはアプリだけ（Web には無い）。日は URL に残す（本家は残さない）。ハートはログインなしで端末に残し、リンクの外に置く。
- 1組のページの最初の画面に「曜日 時刻 会場 ♡」を1行で置く（Le Guess Who?：h1 129.6px の下に 16.2px）。
- 本体・別の企画・地元の無料の日など、同じ団体の催しを、トップで同じ大きさの入口に並べる（Le Guess Who?：472×776 の3枚）。
- ニュースは分類ごとの横送りの行にし、行の右上に矢印（Le Guess Who?：8行・40px の丸）。ただし全件を1枚に入れない（1,698 件で 2,533KB）。

- 撮った人も色もばらばらの写真を、CSS の二色刷り（img に grayscale(1)＋上に色の面を mix-blend-mode:screen）でそろえ、なぞると面を消して原色に戻す（Øyafestivalen：#ea5641、.3s、scale 1.25）。画像を作り直さないので CMS に入れるだけで済む。
- 写真を `clipPath clipPathUnits="objectBoundingBox"` の多角形（点 9〜12、縁から 0〜5%）で切り、紙を破ったように見せる。形を4つ持って順に当てる（Øyafestivalen の oya-shape-1〜4）。
- 動きをライブラリの1か所で reduce に結ぶ（Øyafestivalen：`duration: x * !reduce`、現れる動きは reduce で opacity だけ、自動送りは始めない、帯は CSS で paused）。
- 世界観のページを「団体の約束の年表」にし、年ごとの項を開閉の button（aria-expanded・aria-controls）で並べ、数字は本文の文で書く（Øyafestivalen の /baerekraft：1999〜2025 の38本）。
- 券の説明に、年齢を「いつ・どう確かめるか」と、違ったときにどうなるか（差額）まで書く（Øyafestivalen：U/18・BARN・上の席 Høyden 20歳）。

- ステージの色を CSS 変数1つ（要素の style に `--stage-color`）で晩の札に塗り、表は列＝ステージ・行＝日。札の頭に開演、足に「From 値段・売り切れの点・Buy／Waiting list」を1晩に1つ（Montreux Jazz Festival：#fab9d6／#accbfa、32晩・70組）。
- 取りやめの組は一覧から消さず、半透明 .5 と −10° の黒い札で残す（Montreux Jazz Festival の CANCELED）。
- 出演者の発表前に売る券には、交換の期限（発表から何日）と、その期限内なら売り切れの晩でも入れる保証、交換先のホールを先に選ぶ BUY を書く（Montreux Jazz Festival の Blind Ticket）。
- 最初の画面のポスターを、同じ絵を backdrop-filter でぼかした地と左右に並べ、地の色を別に決めない（Montreux Jazz Festival：blur 90px＋黒 40%、白い h1 48/56px）。

- 題・券のボタン・呼びかけの帯を、同じ書体の斜体と逆斜体の2つだけで作り、帯の字は 0.5 秒ごとに2つを入れ替える（Way Out West：AnoBlack-WideItalic と WideBackItalic、keyframes 0%／50% の 1s infinite、なぞると止まる）。reduce でも止める（本家は止めない）。
- 世界観のページを「初めての人へ」の4つ（あらまし・行き方・泊まる所・会場）にし、トップから6枚の入口（会場・夜の部・映画・食べ物・持続）で入る（Way Out West の This is WOW）。
- 協賛の帯を PC は下に固定して下りで隠し上りで出し（1308×99・700ms ease-in-out）、SP は流れの中に置く（Way Out West）。
- 最初の画面の写真を全部白黒の網点にし、1枚ごとに題材の土地の物を1つだけ色で残す。写真の題材が違っても色の扱いで1つの世界にそろい、題の字も写真の中に置ける（ARABAKI ROCK FEST.27：6枚・1000×450、桜の桃・空の青緑・ステージの橙・花笠の黄。どの写真にも右下に同じ六角形6つの印）。切り替えには止めるボタンを足す（本家は止められない）。
- まだ公開していないページ（会場図・店・物販）もナビに並べ、押せない形で見せる。これから出る物の場所が先に分かる（ARABAKI ROCK FEST.27：AREA・SHOP・GOODS を href の無い a、SP は半透明）。作るときは `aria-disabled="true"` と「3月公開」のような時期の字を添える。
- 地元の催し（中学校の吹奏楽部・盆踊り・太鼓・民謡・プロレス）を、出演者の一覧にバンドと同じ枠で混ぜる（ARABAKI ROCK FEST.27：36枠のうち7枠）。
- 会場を「鳥瞰の絵地図1枚＋場所の名前の一覧」にし、一覧を ステージ・遊び・施設 の3つの見出しに分け、1か所ずつ写真・1〜2文・設備の箇条を出す（FUJI ROCK FESTIVAL '26 /area/index：12・9・14 の35か所）。作るときは、押した場所を URL に残し（本家は iframe のモーダルで残らない）、地図の上にも同じ名前の押せる札を置く。
- 出演者を「日×ステージ」の表（列＝日、行の見出し＝ステージ名）にし、名前を文字で中央ぞろえ（FUJI ROCK FESTIVAL '26：table 14個・a 252本）。ステージ名へのページ内リンクを左の目次に、各表の下に同じステージの時間割へのボタン。
- 最初の画面の直下に近道の札（アイコン＋語）を1列置き、下へ流すと隠し、上へ戻すとヘッダーの下に固定で出す（FUJI ROCK FESTIVAL '26：10個・7個見え・84px → 68px・top .4s）。作るときは SP の字を 12px 以上に（本家は 7.5px）、向きを見ずに sticky で残す形でもよい。
- 夜通しの催しは、時刻を 24 時を超えて書き、券の有効期限は「翌日 朝5:00まで」と曜日つきで書く（FUJI ROCK FESTIVAL '26：時間割 08:00〜29:00、3日通し券「7/24(金)9:00〜7/27(月)朝5:00まで」）。日をまたぐ組が前の日の列に残る。

## 反面教師
- 公開中の FAQ の答えが仮の文のまま（Summer Game Fest：18問のうち17問が同じ 801字の Lorem ipsum）。公開前に lorem・ipsum を検索で弾く。
- 読み込みの演出の幕が透明なまま画面を覆い、マウスで何も押せない（Summer Game Fest の /games：fixed・z-index 20000・pointer-events auto）。
- 登録の欄（外の iframe）を全ページに3つ置き、1つごとにロボット確認を取る（Summer Game Fest：top PC で Turnstile 6,133KB＋reCAPTCHA 841KB×6）。
- 最初の画面の行動を「カレンダーに入れる」だけにし、配信先・券・値段をどこにも表で出さない（The Game Awards：配信先の名前0・値段0、時刻は FAQ の文の中）。
- 背景を PNG のまま置き、poster の PNG と動画の両方を取る（The Game Awards：top PC 8,333KB＋mp4 6,296KB）。本番に不具合報告の道具（BugHerd）を残す。
- ラインナップ・時間割を画像1枚で出し、alt を空にする（Lollapalooza）。検索・読み上げ・出演者ごとのURLが無い。
- 日付タブを `<a href="#">` で作り、ARIA・URL を持たせない（Lollapalooza）。
- 開催後も JSON-LD が EventScheduled、h1 が物販のまま、見出し文言が重複したまま残る（Lollapalooza）。
- 時間割の4日分の画像を eager で読み、見えない3枚も取る。112px の協賛ロゴに `sizes="100vw"`（Lollapalooza）。
- 991px 以下で `*:focus{outline:none}` にしてフォーカスを消す（Lollapalooza）。
- 店番を PDF の中だけに置き、Web の出店者一覧に番号・場所を出さない。一覧ページの地図ボタンを消したまま「公開予定」の文を閉幕後も残す（陶炎祭）。
- アコーディオンの checkbox を `display:none` にしてキーボードで開けない。閉じた段の中のリンクに Tab が入る（陶炎祭の94本）。
- 駐車場を地図の埋め込みだけにして台数・満車を書かず、地図3つで 8.38MB（陶炎祭の access）。
- 出演者一覧へ、トップの本文から1本もリンクしない（Primavera：A-Z はメガメニューの中だけ）。ポスターの名前をそのまま一覧・1組へのリンクにする。
- 同じページで値段を2通り書く（Primavera の Tickets Info：帯は FROM €350／€545、本文は €360／€560）。値段は1つの表から出す。
- ホバー色をブランドの淡い色にして、地と 1.45:1（Primavera の A-Z の #7dd6ad on #efeae7）。SP では名前が span でリンクにならない。
- 文字だけのページでも決済 SDK・全クラスの CSS を読み 16.7MB（Primavera：Stripe 3.7MB・CSS 2.9MB・JS 13MB を全ページ）。
- 1組の重ねを div にして Esc で閉じず、閉じるを 14×14 の名前なしにする。別のフェスの部品の言葉（1週末なのに「Week 1」）を残す（Tomorrowland Thailand の Line-Up）。
- 見えないタブの動画まで読み込み時に取り、reduce でも流す（Tomorrowland の Consciencia：5本 14,036KB）。
- 本番の1か月前・売り切れ後に、ステージと時刻を仮の値（日の名前のステージ・全組 12:00〜12:01）のまま「MORE ARTISTS TO BE ANNOUNCED」と出す。いつ出すかの日付が無い（Tomorrowland Thailand）。
- 出演者0件の時期に、一覧の場所を空白にして切り替えのボタンだけ残す。次の発表日も前年の一覧へのリンクも無い（Flow Festival の Program）。
- 会場図の無い時期に前年の図も消し、会場11か所のうち収容を書くのは1か所だけ（Flow Festival の Map）。
- 英語のトップから、フィンランド語の店へ送る（Flow Festival の横送りの TICKETS が /fi/）。
- 見えないフッターの背景に autoplay の mp4（poster なし）を置き、全ページ・低刺激モードでも取る（Le Guess Who?：3,131KB）。
- 動きを止めるモードを持ちながら、OS の reduce を初期値にしない（Le Guess Who? の Low-incentive）。
- CMS の色の欄を文字で受け、# の抜けた値で 18 組の色が出ない（Le Guess Who? の `9E77B1`）。
- お気に入りのハートにメールのログインを求める。時間割ではハートの button を a の中に入れる（Le Guess Who?）。
- 値段の段を告知しながら、自分のページに値段を書かず、売り場の iframe の中だけにする（Le Guess Who? の /tickets：0件）。
- 写真をぼかすだけで暗くせず、白い h1 を明るい写真に載せる（Le Guess Who? の1組：まわりの画素で 1.82:1 まで）。
- 一覧のページの HTML に全件の本文・全年のデータを入れる（Øyafestivalen：/nyheter 1,410KB の 96% が 209件の本文、/artister 849KB に全年 273件）。ぼっち・ざ・ろっく！の TV ニュース（303件 1,444KB）と同じ。
- 前年の年が残る（Øyafestivalen：top の見えない h1「… 2026」、店の BARN の説明「Øyafestivalen 2026」）。年は1か所の値から差し込む。
- `<time datetime="19.11.26">` のように datetime を ISO で書かない（Øyafestivalen のニュース12個）。
- 押していない動画の帯の全部の HLS（m3u8＋最初の segment）を、帯が画面に入っただけで取る（Montreux Jazz Festival：10本 31,617KB、reduce でも同じ）。
- ボタンの文字を動きのために2組入れ、読み上げの名前が2重になる（Montreux Jazz Festival の「ListenListen」「L O A D M O R E L O A D M O R E」）。複製には aria-hidden を付ける。
- 日付の選択の札に、会期でないサーバーの今日の日付を出す（Montreux Jazz Festival の「27 November Friday」）。
- 1組のページに今年の出演の晩と券が無く、過去の出演だけ（Montreux Jazz Festival の /artist/）。
- 券の売り切れのボタンを黒の塗り、発売中を縁だけにし、売り切れも同じ購入先へ飛ばす（Way Out West の /tickets/ 9行）。
- 1組のページの下で次の組を足していくが、URL も見出しも最初の組のまま（Way Out West：4組を足しても /artist/robyn/）。
- 呼びかけの帯の字を SVG の画像にして、同じファイルを2回置く（Way Out West：WOW_Messeges-1.svg 918KB を image-switch と image-switch-hover に）。
- 本文の列を、背景の動画が最後まで流せる（readyState 4）まで opacity 0 にする（COUNTDOWN JAPAN 26/27：PC 5,169ms・SP 4,072ms 白いまま）。poster が出たら本文を見せる。
- 出演者の札が a でなく、API に紹介の URL・ふりがながあるのに一覧で使わない。写真184枚に alt 属性なし、右クリック禁止、750px の detail を 202px で（COUNTDOWN JAPAN 26/27）。
- 正の tabindex（ギャラリーの写真に 1〜14）で、Tab がナビより先にページの下の写真へ飛ぶ（COUNTDOWN JAPAN 26/27）。
- 売り切れの札が表の1行だけなのに、別のページで「全日程がソールドアウト」（COUNTDOWN JAPAN 26/27：券の表は画像、メッセージは文字）。
- 1か所・1組のモーダルの中身を、全件を入れた1枚の HTML の iframe にし、`location.search` の id で1つだけ見せる（FUJI ROCK FESTIVAL '26 /area/stage?stage01：9,528 バイトを毎回）。iframe の中は本体の書体を読まず既定の書体に落ちる。中身は同じページの HTML から出し、書体をそろえる。
- 写真の切り替えの20枚を、最初に全部読む（FUJI ROCK FESTIVAL '26 top：loading="lazy" 0本・JPEG 5,474KB で top 9.19MB の 60%）。1枚目だけ先に、次の1枚を切り替わる前に読む。
