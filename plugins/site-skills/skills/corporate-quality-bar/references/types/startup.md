# スタートアップ（新しい会社、プロダクトが1つの会社）

## この下位タイプで特に見ること
ミッションの言い方、プロダクトと会社の分け方、採用の熱量

## 見本の実測

### LayerX（https://layerx.co.jp/ ・採用 https://jobs.layerx.co.jp/ 、2026-10-24 解剖）
複数の事業（4つ）を持つスタートアップ。会社サイト・事業ごとのサイト・採用サイトが別。
- **ナビ（PC）**：私たちについて▼／事業内容／ニュース／お問い合わせ／採用情報▼ の5つ＋右端に「Join Us 採用情報」の丸いボタン。▼はホバーで横幅いっぱいのパネルが開くが、中は1列のリスト（5項目／3項目）。スクロールするとヘッダーは消え、左上の「ロゴ＋Menu」ボタンだけになる。SP はロゴと「Menu」だけ。
- **階層**：最大2段（/about/company/）。事業は1ページにまとめ、アンカー（#bakuraku など）で分ける。画面のパンくずは無く、JSON-LD の BreadcrumbList だけ。
- **トップの順番**：KV（h1「未来の希望を、実装しよう。」）→ ミッション1文 → What We Do（事業カード4枚）→ ニュース3件 → Join Us（採用）→ Contact の帯。数字の帯は無い。採用が問い合わせより先。
- **信頼の材料**：代表メッセージは会社概要の一番上に CEO・CTO の連名。会社概要は 住所（本社＋3支社、地図リンクと最寄り駅）・設立日・代表2名・グループ会社2社・所属協会3つ。社員数・資本金は無い。導入社数「20,000社以上」は事業内容の本文の中だけ。ISO 27001 は全ページのフッター。
- **採用への導線**：ヘッダーに2か所（ナビの▼と右端ボタン）＋トップの節。採用は別ドメイン（/jobs/ は jobs.layerx.co.jp へ301）、募集一覧は外部ATS。採用サイトは4段の質問（職種→職種詳細→サービス→働き方。2〜4段目は複数選択）で「あなたのための採用情報」を作り、該当0件の選択肢は薄くして選べなくする。結果ページに件数（例：ビジネス＋カスタマーサクセス＋バクラク＋リモートで8件）。1手の反応は SP 73〜194ms・通信の追加なし。
- **問い合わせ**：フォームの上で、4事業と採用を各サイトへ振り分ける（リンク5つ）。会社宛ての種別は6つ。入力→確認→完了の3段、入力欄8つ（必須5）＋「どこで知ったか」12択（必須）＋同意。
- **ニュース**：トップ3件、一覧10件×55ページ。select 3つ（事業6択・並べ替え2択・期間8択）で、選ぶとページを読み直し、URL に組み合わせが残る（?category=corporate&year=2020&sort=oldest）。事業の記事は各事業サイトへ直接リンクし外部の印、会社の記事だけ自サイトに持つ。事業内容ページにも事業ごとに最新3件。
- **データ**：Organization・WebSite・BreadcrumbList（Yoast）を全ページ。採用サイトは JSON-LD なし。lang="ja" のみで言語切り替え無し。
- **見た目の値（計算済みスタイル）**：文字 #152632、補助 #727888・#9EA2AD、線 #D3D4D9、面 #F6F6F7、事業の札 #CCEFD1（12px・角丸いっぱい）、アクセント #534DFF の1色（採用ボタン・現在地）。KV 60px（SP 34px）・行間1.4・字間0.04em、ミッション 32px・行間1.9。本文幅 1132px（1440px で左右154px）。事業とニュースはカードでなく全幅の行（内側 28px、PC で1行 192〜196px）。動きは文字せり上がり 0.8s cubic-bezier(.47,.16,.24,1)・1文字0.06sずらし、ホバーの不透明度 1.2s cubic-bezier(.18,.06,.23,1)。
- **重さ（PC/SP）**：top 4.90/4.55MB、about 2.44/2.44、business 3.61/3.60、採用 6.51/7.19（KV の webm 2本で約5MB）、news 2.20/2.20。会社サイトは全ページで共通JS 954KB を読む。

### Mistral AI（https://mistral.ai/ 、2026-10-28 解剖。選んだ理由：パリの AI スタートアップで、会社・事業・採用・ブログ・相談を1つのドメインに持ち、トークンの配色・Matter.js の積み木・貼りつく目次・手元で絞るブログを作り込んでいる。受賞歴・事例集は確かめられなかった）
Astro＋Netlify。採用の募集は外の Ashby（2026-10-28 に 226件）。
- **ナビ（PC）**：fixed・48px・地 #fbfbf8・罫 1px #e4e3de で項目を区切る。ロゴ 120px → Research／Sovereign AI／Cloud／Customers／Company（ALTMistral 16px/500）→ 右に Get in touch と黒 #09090b の Login。800〜1,600px スクロールしても隠さない。▾は項目の下の小さな窓（幅 240〜345px・1行 57px・右に ›、題も1文も無い）でメガメニューにしない。採用は Company の4項目目だけ。SP はロゴ・中央に Get in touch・3×3 の点 48px、開くと全画面で1段目5項目 57px → 2段目へ横送り。
- **トップの順番**：1文「Mistral is #1 in Sovereign AI.」96px（`<p aria-hidden>`、h1 無し）＋120px の色の箱が Matter.js で積み上がる＋下に最新の記事の札 → 顧客ロゴの帯 272px（流れる）→ 何を守るかの札13 → 事業4つ（左に 226×52px の目次が top 44px で貼りつき現在地が替わる、右に「We make the models. You keep them.」の対の文）→ 業種タブ4つ（1行 約156px、#ffaf01 の棒が約10秒で伸びて次へ）→ 暗い #151524 の入口3つ。数字の帯も採用の入口も本文に無い。最初の画面の文字は8字。
- **信頼の材料**：会社ページは使命（200dvh の間スクロールで文が中央へ育つ）→ 成り立ち2区画 → 年表18枚（幅 500px・日付は Space Mono 11px の黒い札・題だけ）→ 創業者3人 → 顧客ロゴ → 最新3件。会社概要の表・所在地・社員数は無く、社員「900+」は採用ページ、Paris と設立 2023-04 は JSON-LD にだけ。
- **採用**：Apply now 2つ（Ashby へ）。班4つは押すと 110×40→392×132px に開いて1文だけ、件数とリンクは無い。数字 900+・30+・50%（232px のタイル・72px）、価値4つ（色の面に黒字）、福利3組（育休 20週・401k 6%・英年金 5% と数字で書く）、選考は職の系統で2本（GTM 4段・技術 3段）、最後に応募者の個人情報の方針。
- **相談**：左に Looking for help?（Support・Press・Privacy・Vulnerability の4つ）、右に営業の5欄（名・姓・会社のメール・役職・相談 1,000字、全部必須、autocomplete 無し）。採用の振り分けは無い。
- **ニュース**：/news/ に 92件を全部 HTML に持つ（1,220KB）。分類5つ（Space Mono 11px の札、選ぶと分類の色）は複数選べ、件数「92 results」とページ数が替わる。押して 57〜70ms・通信 0KB、URL に `?categories=research,company&search=Large`、0件は「No results」。検索欄は label 無し。1枚目だけ 960×643 の大きいカード。
- **データ**：トップだけ Organization（創業者3人・foundingDate・PostalAddress・sameAs 5）。他は WebPage／CollectionPage。lang="en"＋hreflang en・fr・it。トップに h1 が無い。alt 無し 0／475枚。
- **見た目の値**：トークンで光・闇・反転の3組。地 #fbfbf8・面 #f5f4ef・#ebe9e0、文字 #18181b（438回）・#3f3f47・#71717b（4.66:1）、暗 #151524、色は #ffaf01→#ff8204→#ff5229→#e51300 の4段。書体は自前の ALTMistral 500（460要素）・Inter・Space Mono。段は display 96／h1 72／h2 56・60／h3 44・52／h4 32／h5 24／本文 16・24／札 11（字間 -.02〜0em）。色の変化は .15s cubic-bezier(.4,0,.2,1)。inspect.js：最初の3画面の枠線 PC 75・SP 80。
- **重さ（PC/SP）**：top 5.23/4.51MB、about 6.97/5.15、products 3.95/3.79、careers 6.53/4.22、news 6.13/4.87（GTM 除く）。全ページに共通 JS 1,216KB（Matter.js・three.js・Swiper・GSAP 入り）＋同意の窓 axept.io 1,445KB＋GTM 1,014KB。画像は srcset と lazy（トップ 114枚中 111枚が lazy、SP の画像は PC の約1/5）。
- **動き**：reduce を見ているのはグラフ・地球の回転・視差の3か所だけで、1文の出し方・積み木・10秒のタブ・ロゴの帯は reduce でも動く。


### Linear（https://linear.app/ 、2026-11-01 解剖。選んだ理由：色・文字・速さ・イージングを CSS 変数のトークンで持ち、会社・採用・ニュースを製品の LP と同じ部品で組む。860px のメガメニュー、トップに架空の1件を通す見本、パスで持つニュースの分類。受賞歴・事例集は確かめられなかった）
課題管理の製品の会社（2019年創業・フルリモート）。Next.js。会社・採用・ニュース（Now）・変更履歴・相談をすべて linear.app に持ち、応募だけ Ashby。
- **ナビ（PC）**：fixed 73px・地なし＋blur(20px)・下線 1px rgba(255,255,255,.08)。3,000px 送っても隠さない。Product▾／Resources▾／Customers／Pricing／Now／Contact ｜ Log in／Sign up（#e5e5e6 の地）。項目は 13px・#8a8f98・高さ 32px のピル、ホバーで #f7f8f8＋白 8% を .1s。Product▾ は 860×281px の板（地 rgba(8,9,10,.9)＋blur(32px)・角 14px・影 0 8px 32px）に「2行の段階4つ＋1語4つ＋下に New と最新の更新」。opacity と scale(.98→1) 約 .16s、板の大きさの替わり .22s。Enter で開き Tab で中へ。**採用は Resources▾ の2番目だけ**。SP は三本線（aria-label なし）→全画面 15項目（Careers を含む）。フッター6列 37リンク。
- **トップの順番**：h1 64px/510/−.022em ＋1文 15px ＋「New Loops →」→ HTML で組んだ製品の画面（架空の課題 DRV-8852）→ 顧客ロゴ7つ → 2色の h2（主の1文 #f7f8f8・続き #8a8f98、48px）＋FIG 0.1〜0.3 → 柱4本（各 約1,240px）→ Features → 変更履歴4件（点と線・日付 12px 大文字）→ 72px の CTA。同じ架空のアプリが Slack の会話→課題→計画→エージェント→差分まで全区画に続く。数字の帯・採用の入口・会社の話はトップに無い。
- **h1**：見た目の2系統（SP 4行・PC 2行、どちらも aria-hidden）＋読み上げ用の visuallyHidden の1文。行ごとに opacity 0・blur(10px)・translateY(20%) から出すが JS を待つので、計測環境で PC 7.15s に出始め 8.19s に出そろう（load 1.85s）。reduce でも 6.45s まで見えない。
- **信頼の材料**：About の本文に「Founded in 2019」「more than 40,000 companies」（募集の詳細では同じ数が 25,000）。写真 269px の8人（共同創業3・COO・責任者4）＋名前だけ173人（4段組み・行 39px）＋出資者22人。会社概要の表・所在地・社員数の数字は無い。
- **相談**：Contact に Sales（4欄・必須3：名前・仕事のメール・会社の規模 select・要件）／Support／その他はメール、＋資料4つ（Slack・Docs・Developers・Status）。採用の振り分けは無い。
- **採用**：h1＋「Open roles ↓」→ 動画 6:06（preload=metadata）→ 3段落 → 外の記事5本 → 原則 01.〜11. → 募集 23件・部署9つ。行 1312×72px（職種／場所／Learn more #828fff）。件数・絞り込み・検索は無い。詳細は自サイト `/careers/〈uuid〉` にパンくず「Careers / Sales」・「Full-time (Singapore)」・福利（有給5週・育休4か月・4年ごとに1か月）。給与の数字・JobPosting は無い。Apply で Ashby。
- **ニュース（Now）**：分類6つ（All・Changelog・Product launches・From the team・From the community・Press）を `/now/team` のようなパスで持つ。1回目 1.3〜1.6s（+0.27〜1.24MB）、先読み済みなら 62〜140ms・0KB。件数なし。札 384×417px → Archive の行 1280×56px → Load more。日付は「Oct 29, 2026」で `<time>` 0。変更履歴は URL に日付（`/changelog/2026-10-22-…`）、ただしトップと /changelog で題と日付が食い違う（SEP 10 と September 14）。
- **データ**：JSON-LD は5ページと募集の詳細で 0。lang="en"、言語の切り替え無し。alt 無し 0。
- **見た目の値**：地 #08090a・#0f1011・#141516・#191a1b、文字 #f7f8f8（18.73:1）・#d0d6e0・#8a8f98（6.13:1）・#62666d（3.45:1、トップで132要素）、アクセント #7170ff／#828fff、フォーカス 1px #5e69d1。Inter Variable（300/400/510/590/680）と Berkeley Mono。`--title-1〜9` は 17〜72px、本文 15px・行間 1.6・字間 −.011em。速さ `.1s`／`.25s`、`--ease-out-quad cubic-bezier(.25,.46,.45,.94)`。
- **動き**：@keyframes 61。reduce を CSS で 42か所（no-preference 27・reduce 15）見るのは解剖した中で最多。ただし `@media (prefers-reduced-motion:reduced)` の書き間違いが1か所あり流れる帯の複製が消えない、点の格子 75個は reduce でも動く。
- **重さ（PC/SP、measure.js）**：top 11.55/16.13MB、about 14.10/13.54、plan 13.26/6.39、careers 18.30/16.14、now 20.80/10.99。うち Next.js の先読み（RSC）が top 36%・about 48%・careers 47%・now 59%。転送量では top が開いて 3,142KB、下まで送ると 5,999KB（先読み42本 1,148KB）。全ページで検索の索引 1,107KB。/plan は PC で PNG 4枚 5,509KB、SP は AVIF 642KB。

### Mercury（https://mercury.com/ 、2026-11-05 解剖。選んだ理由：米国の法人向けの銀行サービス。色・速さを6系統×光と闇の CSS 変数で持ち、Radix の押して開く全幅のメガメニュー、スクロールで送る最初の画面の動画、区画の地に .5s で色を合わせるヘッダー、決まりの断り書きを最初の画面に貼る作り。受賞歴・事例集は確かめられなかった）
2017年創業（JSON-LD）。Next.js。会社・事業・採用・ブログを mercury.com に持ち、募集の詳細と応募だけ Greenhouse（新しいタブ）。
- **ナビ（PC）**：sticky 72px で隠さない。Products▾／Solutions▾／Resources▾／About▾／Pricing ｜ Log in／Open account（#5266eb・40px・角 32px・白で 4.71:1）。▾ はホバーで開かず、押すか Enter で開く。Esc で閉じてフォーカスはボタンに残る。板は幅 1440px・地 #272735・下の角 12px、列 415px×3（480px おき）、各列に「18px の大きな項目＋14px #c3c3cc の1文（8.40:1）＋14px 大文字のラベルと 14px の項目」、下の行に別の客（Personal Banking →／Contact us →）。高さ 320〜646px、リンク 7〜15。fadeIn .15s ease-out（.15s 遅れ）。
- **ヘッダーの地**：区画に合わせて 透明 → #171721 → #f6f5f2 → #fbfcfd と替わる（scrollY 0・600・2,600・5,000 で測った）。`--theme-transition-duration:.5s`・`cubic-bezier(0,0,.6,1)`。
- **トップの順番**：h1「Radically different banking」49.35px/480（SP 28px、300ms で opacity 1）＋1文＋メール欄つきの Open account＋Launch demo → 製品の画面の動画 → 左に開閉4項目・右に画面の動画 → 「Loved by 450K+…」の h2 と顧客ロゴ・社長の声の動画3つ（自動で送らない）→ 開閉6項目 → 題が数字のニュースのカード3枚（「$1B in annualized revenue and 4+ years profitable」「$5.2B valuation」）→ business／personal → 脚注18個。最初の画面は sticky 900px／箱 2,250px で、動画（PC 4,681KB・SP 2,346KB）を止めたままスクロールで currentTime を進める（400px で 1.89秒）。
- **断り書き**：「Mercury is a fintech company, not an FDIC-insured bank…」を最初の画面の下に sticky（PC 1376×41px・12px、SP 342×66px・10px）。本文の数字に上付きの番号（トップに sup 14）、最後に脚注18個・9,402字（PC 12px・SP 10px、区画 1,225／1,559px）。
- **信頼の材料**：会社ページは記事の引用6枚（Fortune は「in 2023」）と出資者のロゴ・「2,500+ community members」・「1,000+ employees」。会社概要の表・沿革・創業者・創業年は画面に無く、JSON-LD の Organization にだけ（founders 3・address 3・foundingDate 2017）。社員数は /jobs で「1000+」と書き方が違う。
- **採用**：ヘッダーは About▾ の CONNECT の3番目（14px）だけ、トップの本文に入口なし。/jobs は See open roles ↓ → 価値観 → 勤務地3つ → 福利11行（育休 12週以上・$600・$1K/年・$100/週・401K 4% と数字で書く）→ 文化 → 募集77件を部署15の見出しで（Engineering 18 ほか）。件数・絞り込み・検索なし、行は 職種／勤務地（Any office or remote）／›（Greenhouse へ target=_blank）。JobPosting 0。
- **問い合わせ**：会社ページに Say hello（hello@）・Press inquiries（press@）の2枚、mailto だけ。営業は事業ページの Contact sales。採用の振り分けなし。
- **ニュース（ブログ）**：2段目のナビ（Library・Meridian・Inside Mercury・Topics▾・検索）。Topics▾ は14分類を2列＋絵つきの札2枚。分類はパス（/blog/categories/…・/blog/topics/…）で、件数・組み合わせなし。札 28枚、分類の札 14px 大文字 #5266eb（4.59:1）、題は Tiempos Headline 21px。一覧に日付が無い（記事に「November 4, 2026」、`<time>` 0）。Company News で同じ記事が2回並ぶ。
- **データ**：トップは Organization・FinancialService（award・OfferCatalog 17）・MobileApplication（AggregateRating 4.9・22,915件、画面に出ない）。ブログの一覧は JSON-LD 0、h2 43。lang="en" だけ。alt 無し 0（5ページ）。メール欄は placeholder だけで label なし。
- **見た目の値**：`--color-{neutral,purple,blue,green,orange,beige}-base-0〜1000` と `--background-default` など役割の変数を光と闇の2組。地 #fbfcfd・見出し #272735（14.32:1）・本文 18px #535461（7.28:1）・暗 #171721 に #ededf3（15.25:1）。書体は自前の Arcadia（Text 360〜500・Display 320〜480）と Tiempos（ブログ）、全部 `font-display: optional`・代わりは `local(Arial)`。段は h1 49〜57／h2 42（SP 28）／カード 28／本文 18／ナビ 16／札 14／注 12（SP 10）。速さ .15s `cubic-bezier(.4,0,.2,1)`・ボタン .3s・地の色 .5s。
- **動き**：reduce で、最初の画面の sticky を外し（`motion-safe:sticky`）、動画を最後の絵（6.38秒）で止め、区画の動画も 0秒で止める。桁が回る部品は fade に替え、View Transitions も 0s。@keyframes 43。
- **重さ（PC/SP、measure.js・タグ除く）**：top 22.26/16.16MB、about 36.33/23.29、business 22.92/13.73、jobs 33.21/9.84（Mux の動画 23,822KB、SP は 1,754KB）、blog 38.99/17.50（先読み 27,131KB）。先読み（`?_rsc=`）は blog で 92本 18,435KB、Topics▾ を開くだけで +1,829KB。タグは GTM 2.4〜2.9MB・segment・facebook・同意の窓（transcend）0.5MB ほか約30ホスト。inspect.js：トップは FAIL 5（横スクロール scrollWidth 3,431px・本文 12px／SP 10px・13px 未満 55%）・WARN 6。

### Runway（https://runway.com/ 、2026-11-09 解剖。選んだ理由：ニューヨークの動画生成 AI のスタートアップ。1つのモデルから Creative・Dev・Robotics の3製品に分け、文字の段を clamp の14段と固定 px の5段の2系統で持ち、板・ニュース・採用・問い合わせを同じ部品（16px の角・黒10%の縁・#0c0c0c）でそろえる。受賞歴・事例集は確かめられなかった）

- **ナビ（PC）**：上に告知の帯 48px（SP は iPhone のアプリの帯 72px）、その下に fixed 68px（地は白95%＋blur(12px)の層）。送ると top 48 → 0 で、隠さない。Creative▾／Dev▾／Robotics▾／Research▾／Resources▾／Enterprise▾／Pricing ｜ Enterprise Sales（#eef1f5）・Login・Try Runway（#262626）。▾ は乗せると開く板（左右 20px 内側・角 16px・縁 黒10%・影 0 25px 50px −12px）で、上に題 24px＋1文、群の名前 12px #666e7a、項目は名前 16px＋説明 13px、Creative の板の下に「Used by 65M+ creators worldwide」の帯。開くとほかの項目を opacity .5、後ろを黒20%＋blur(4px)。項目は a href（Enter で /product へ移る）で、キーボードでは板に入れない。**会社（About Us・Careers）は Resources の板の3列目「Company」だけ**。SP は「Menu」の button 39×25px → 7項目を 36px で縦に。フッター 8群・69本。
- **トップの順番**：1400×600 の角の丸い動画（Mux・autoplay）に h1 56px／61.6px／−0.84px＋1文 16px＋ボタン1つ → ロゴの帯 → h2 56px「同じモデルの上に3つ」＋3列（題 24px・写真 461×259・1文 24px・説明 14px・ボタン3つ）→ 縦の tablist 5項目（選んでいない項目 .3）と 16:9 の絵 → 研究の帯（1段落＋右に3行）→ 最新4件（日付なし）。見出しは 5,144px に5つ。数字の帯・採用・会社の区画は無い。
- **信頼の材料**：/about は h1 80px の使命 → 1段落 → 研究の動画 → 拠点7都市を1文 → 写真の帯 → 募集5件＋View all openings → 研究3件（2023-12〜2025-07）。会社概要の表・設立年・社員数・代表の名前は画面に無く、foundingDate 2018・founders 3人・legalName はトップの JSON-LD だけ。/careers に受賞4つ（いちばん新しいのが 2024）と In the Press 10件（月まで）。利用者の数は3か所で 60m+ creatives・60M+ users・65M+ creators。
- **採用**：/careers（PC 12,858px・SP 21,526px）。使命の h1（/about と同じ文）→ 拠点の1文 → 募集53件を13部門の div 30px の下に、職名・部門・勤務地・Apply の4列（14px）。件数・絞り込み・検索なし、Remote を含む46件。Apply は新しいタブで Ashby 49件・Google フォーム 4件（Runway Studios）。JobPosting 53件。手当10項目を数字で（15日・16週・100%・$600×2・$250／月・3%・$500）。
- **問い合わせ**：/enterprise-contact に「two business days」の1文、14欄（使う人数 select 5段・使い道 select 6つ・製品の checkbox 5）、* 9つ、required 0、文字の欄の label の結びつき 0。入口は告知の帯・右上・Enterprise の板の3か所。
- **ニュース**：分類7つを /news/research のようなパス（読み直し 1.57秒）、選んでいない分類 opacity .4（2.68:1）・aria-current なし。type=search（sr-only の label）はその分類の中をその場で絞る、0件で文なし。Grid／List は aria-pressed で URL に残らない。1ページ 大きな1件＋12件、ページ番号 1〜15 の button（URL は /news のまま）。日付「November 5, 2026 • Research」13px 黒50%（3.64:1）。写真は 1,600〜3,200px の PNG を 422×237px に。
- **データ**：JSON-LD はトップ（Organization・Person×3・ContactPoint・SoftwareApplication・WebSite）と /careers（JobPosting×53）だけ。hreflang はトップ・会社・製品が en・ja・ko・fr・pt-BR、採用・ニュースは en だけ。/about と /careers の見出しは h1 だけ。h1 は 0.28〜1.21秒で見える。Cookiebot の窓は4つのトグルが全部オンで出る。
- **見た目の値**：#0c0c0c（字・ボタン・フッターの地）、本文 #404040（10.37:1）、#666e7a（白地 5.15:1・黒地 3.80:1）、#7c7c7c（4.17:1）、#e4e5e6・#f7f7f7・#eef1f5、色相のある色は告知の帯の #2b22fa だけ。書体 ABC Normal（300・400・500/600、3本 185KB、swap、代わり Arial size-adjust 100.46%）と記事用の JHA Times Now。段は rw-display-xl〜micro（clamp。xl 48〜80px・字間 −.02em／l 36〜56px −.015em／xs 20〜24px）と rw-h1〜h5（固定 px）。速さ .15s×10・.2s、cubic-bezier(.4,0,.2,1)×10。fadeIn .3s（translateY(10px)）・ruleDraw .24s。
- **動き**：reduce は2つの utility だけ（トップで使う要素 0）。CSS の動きは reduce で止まるが、トップの Mux の動画は reduce でも autoplay。
- **重さ（PC/SP、measure.js・タグ除く・最後まで送る）**：top 55.67/40.04MB、about 56.11/58.28、product 114.07/34.57（動画の断片 49,068KB）、careers 40.01/26.69、news 89.32/92.15（PNG 61,723KB）。送らずに8秒で top 19.31MB・news 37.60MB。画面に無い PNG 2枚（5,357KB・3,505KB）を全ページで preload。/careers の写真 7,008×4,672 を 536×359px（11,425KB）。inspect.js：トップ FAIL 0・WARN 21（コントラスト・文字の段 10・SP の本文 14px）。

### Clay（https://www.clay.com/ 、2026-11-17 解剖。選んだ理由：ニューヨーク〔ブルックリン生まれ〕の営業データの会社。最初の画面を粘土の模型の写真〔Hudson Christie〕で組み、色を果物の名前の 11系統 102段のトークンで持つ。4つの柱に別々の3色の組、列の数で幅の替わるメガメニューと動く尾、月ごとの棒の年表、3都市の時計の拠点のタブ。事例集・受賞歴は確かめられなかった）
見たページ：トップ・/about・/workflows（事業の代表）・/careers・/press（＋ /jobs・/blog・/contact・/demo）。
- **ナビ（PC）**：白の帯 1,368×57px・下の角 24px・貼りつく。Product▾・Solutions▾・Resources▾・Company▾・Pricing、右に ⌘K・Log in 12.8px・Get a demo（#f3f2ed、角 12px）・Start free trial（黒）。板は列の数で幅が替わる（Product 4列 1,219px、Company 3列 約990px）、右に記事の札1枚。上辺の尾 25×9px が開いた項目の真下へ動く。ホバーでも押しても開き `aria-expanded`、Esc で閉じて押した項目へ戻る。押して 168ms・切り替え 110ms・+0KB。SP は ≡ で5行 → 中へ入る板と「Go back」。会社は Company▾ に About・Careers・Open roles・Blog・Contact・Press。
- **トップの順番**：h1「Build systems to grow revenue」88px（SP 41.6px）・575・字間 -0.04em＋1文 24px＋ボタン2つ → 顧客のモザイク（ロゴ・数字・発言、「500,000」）→ 用途のタブ7つ → 入力欄 → 柱4つ → 営業担当 → 顧客の動画2本 → 学ぶ（催し・配信・地域の話・採用の札）→ 最後の行動。会社の紹介の文は無い。
- **柱の色の組**：Data #001433/#395afa/#f0f8ff、Agents #381005/#b53d0a/#fff3ed、Orchestration #102b03/#808000/#fcfee2、Activation #46022f/#cc089e/#fff0fa。どれも札 12px 600 字間 3px → h3 48px（2行目だけ差し色）→ 本文 16px → 顧客の結果3つ → 差し色のボタンと白のボタン → 1,000px の webm。白字は #808000 だけ 4.20:1。
- **信頼の材料**：Press に数字の札6枚（2列、数 52px＋1文：2017＋創業者2人とブルックリン・500+＋部署・500K +＋顧客7社・NYC, SF, LDN・GTM engineering・100+ Clay clubs）。About に月ごとの棒の年表（2017〜2027、1年12本、括弧 EXPLORING・BUILDING・OFFICIAL LAUNCH・$100M、Roobert mono 12px 字間 1.44px）、出資者6社と「$115M at a $7.1B valuation」。会社概要の表・代表の言葉は無い。
- **採用への導線**：About の h1 の下の最初のボタンが「Explore open roles」（ライム #cbd810）、途中にも2回。トップの「Come and join us」の札、Company▾ の Careers・Open roles。Careers は原則2つ・6人の前職→いま・約100人の名前・拠点のタブ（時計 72px、押すと都市・その地の時刻・住所・1文）・福利9つ・選考4段（Intro call → 課題か追加の面談 → オンサイト 3〜5回 → リファレンス、増減ありと断る）。募集は /jobs の Ashby の埋め込み：62件・絞り込み4つ・部署の見出し、米国 50件に給与の幅、London 12件は無し。
- **問い合わせ**：/contact はフォームなし（ログインして ? か support@ への1文）。営業は /demo の3段（名・姓・メール・電話の4欄が全部必須）。取材は Press の press@ とロゴの zip、ロゴを右クリックで「Copy logo to clipboard (png)」。
- **ニュース**：Press は外の記事 19件（大きな札6＋行13）で日付 0、Podcast・Article の札だけ。自社の記事は Blog（1ページ100件・分類5つ、押すと分類のページへ移り PC 2,688ms・+2,086KB）。
- **データ**：JSON-LD はトップ SoftwareApplication・AggregateRating・Organization など、About AboutPage・Organization、Careers WebPage・PostalAddress、Workflows と Press は WebSite だけ。BreadcrumbList 0・hreflang 0。トップの画像 262枚のうち alt なし 69。
- **見た目の値**：Roobert VF の1書体（年表だけ Roobert mono）。h1 147px（Press、300）・120px（About・Careers、600）・88px、h2 72px 500 字間 -0.03em 行間 1.0、柱の h3 48px、本文 16/20px。地 #fff・オーツ #f4f3f0・#fefdfb、字 #000・#1b1a18、面の角 24px・ボタン 12px。イージングは `cubic-bezier(.165,.84,.44,1)` 29回・`(.075,.82,.165,1)` 21回・`(.19,1,.22,1)` 11回、開閉は `grid-template-rows ease-out 250ms`。GSAP（3.14.1 と 3.15.0 を2回）。
- **重さ（PC/SP）**：top 23.60/21.77MB（webm 5本 9.1MB）、about 34.12/32.10（動画1本 12,225KB）、workflows 14.26/14.48、careers 74.25/69.80（avif 40,683KB・jpeg 13,282KB・697本）、press 11.16/10.71。どのページもチャットの JS 1,616KB・sequel.js 953KB・reCAPTCHA 846KB・共有 CSS 813KB。本家のトップの inspect は FAIL 5 / WARN 19。

### Resend（https://resend.com/ 、2026-11-21 解剖。選んだ理由：サンフランシスコの開発者向けのメール配信のスタートアップ。黒の地に Domaine・ABC Favorit・Inter・Commit Mono の4書体、Spline の立方体、端末の時刻で替わる見出しと動画、書いた人と日付つきの手紙の形の価値観、CLI と API でも出せる応募を作り込んでいる。事例集・受賞歴は確かめられなかった）
見たページ：トップ・/about・/features/email-api（事業の代表）・/careers・/blog（＋募集の詳細 /careers/<uuid>）。Next.js＋Tailwind＋Base UI。
- **ナビ（PC）**：sticky 58px、地は透明のまま（送っても背景・ぼかし無し）。Features▾・Company▾・Enterprise▾・Help▾・Docs▾・AI▾・Pricing、右に Log in と Get started（#111・角 12px）。板は Base UI、地 黒60%・枠 1px rgba(176,199,217,.145)・角 24px、項目ごとに幅が替わる（Features 559px・Company 482px・AI 540px、高さ 216px）、開閉と大きさは `.35s cubic-bezier(.22,1,.36,1)`。Company▾ は文字の項目5（About・Blog・Careers・Customers・Humans）＋絵つきの札2（Handbook「How we work」・Philosophy「What we value」256×83px）。Enter で開き Tab で中へ、Esc で閉じてボタンへ戻る。SP は ≡ で全画面、Get started・Log in の下に7行（57px・→）。
- **トップの順番**：h1「Email for developers」Domaine 96px（SP 64px）＋1文2行＋Get started・Documentation、右に立方体（PC は Spline の canvas＋splinecode 504KB、SP は mp4 338KB）、上に催しの札 → 顧客ロゴ12 → 「Integrate ___」＋13言語のタブとコード → 開発の体験（Test mode・Webhooks）→ 書く画面 → 連絡先と分析 → React → 届く率の h3 9つ → 顧客の声 → 最後の行動。数字の帯は無い。「Integrate ___」は JS の前は「in minutes」、読み込むと端末の時刻で替わる：土日 this weekend（#E131F3→#59B2EA→#A7FC8F）・平日 12時前 this morning（#FFFF92→#EE8912）・18時前 this afternoon（#FFC446→orange）・それ以降 tonight（#9281F7→#9A54DC）、動画も4本から選ぶ（`3d-integrate-night.mp4` ほか）。
- **信頼の材料**：About に成り立ち3段落（2022年に OSS、2023年に配信の基盤と YC 冬の組）・創業者3人の写真1枚・価値観4通（題＋書いた人＋`<zeno@resend.com>` の形のアドレス＋「Dec 6th, 2022」の日付の窓）・集合写真・出資 3社のロゴと個人 32人。会社概要の表は無く、所在地はフッターだけ。人数「team of 50 spans 15 countries」と「Over 4M developers」は募集の詳細の本文にだけ。
- **採用への導線**：Company▾ の3番目・About の「We're hiring」・フッター。トップの本文に無い。/careers は About・Philosophy の札2 → 福利9つ（札に Global 6・US-only 3）→ タブ All・Engineering・Sales（件数なし、`?department=` を URL に残す）→ 部署の見出し＋13行（6職×Europe・Americas＋1）→ 顧客の声6つ（社員の声は0）。募集の詳細は自サイト：本文に「Comp: $160,000 - $220,000 USD OTE」、フォーム12欄（Ashby の欄名 `_systemfield_*`、画面の * 9）、「Apply via UI／CLI／API」で `resend careers apply <id>` と `curl -X POST https://api.resend.com/careers/<id>` も出せる。JobPosting 0。
- **ニュース**：/blog に検索（Ctrl K で dialog）・Subscribe・分類7つ（a で `?category=company`、`aria-current`、件数なし）、Featured 11件（日付順でない：10-27・10-23・11-12…）、「Humans behind Resend」に入った人の記事6件（Welcoming 名前, our new 職種）。About の From our blog は 2024年12月が最新。
- **データ**：Organization・WebSite・SoftwareApplication・BreadcrumbList などを全ページ、事業は FAQPage を足す。/careers と募集の詳細は JSON-LD 0。About に h1 と同じ文の h2（0×0）。lang="en" のみ。alt なし 0。
- **見た目の値**：地 #000、本文 rgb(161,164,165) 8.37:1、見出し #f0f0f0 に白→白50% の斜めのグラデーションを切り抜く、日付 #6c6c6c 4.00:1・行番号 rgb(70,74,77) 2.35:1。h2 Favorit 56px 字間 -0.05em（About・Careers 36px）、h3 20px、本文 Inter 14/22.4、リード 18/27（SP 16/24）、コード Commit Mono 12〜16px。速さ .15s／.2s cubic-bezier(.4,0,.2,1)、板 .35s、SP のメニュー .5s cubic-bezier(.36,.66,.6,1)。reduce の CSS は2つで、動画は読まないが rotate・disco が残る（走るアニメ 8 → 4）。
- **重さ（PC/SP）**：top 13.67/9.91MB（Spline 1,968KB の JS は PC だけ）、about 7.12/7.30、email-api 8.62/8.21、careers 9.50/9.34、blog 9.33/11.77（札の先読み RSC 1,803／2,237KB）。どのページも JS 4.4〜7.6MB（89〜96本）・CSS 1,032〜1,045KB（Tailwind のビルド2つ 511＋508KB、規則 3,782 が重なる）・fp.resend.com の指紋 246KB・PostHog の録画 210KB。外のホストは3つだけ。本家のトップの inspect は FAIL 3 / WARN 18。

### Oxide Computer Company（https://oxide.computer/ 、2026-11-25 解剖。選んだ理由：カリフォルニア州エメリービルのラック型クラウドコンピュータの会社。ブランドとサイトを Pentagram が作り〔Print Magazine の記事〕、Lapa Ninja に載る。端末の窓・ASCII の図・「FIG. 1」の札で全ページを組み、▾の板にその日の中身、採用に全員同じ給与と選考の段と FAQ 18問。受賞歴は確かめられなかった）
見たページ：トップ・/principles（/about が 301 で来る）・/product/compute（事業の代表）・/careers・/blog（＋/careers/os-kernel・/careers/feed・/events・/press・/contact）。Remix＋Tailwind＋Radix、Vercel。
- **ナビ（PC）**：sticky 60px、送っても隠れない。Product▾・Solutions▾・Resources▾・Company▾・Podcasts▾・Blog、右に TRY NOW と CONTACT SALES（#00d892 on #002923、8.39:1）。項目は GT America Mono 12px・字間 .64px・大文字。板は Radix Navigation Menu：地 #131519・角 4px、幅は Product 800・Solutions 680・Resources 1021・Company 822・Podcasts 768px、幅と高さを .25s cubic-bezier(0,0,.2,1)、中身は来た向きで enterFromLeft／Right、reduce は opacity .1s。ホバーと Enter で開き Esc で閉じる。板の中身がその日のもの：Resources▾ に公開の RFD 2件と FAQ Friday の最新2件（NOV 20・NOV 13）、Company▾ に次の催しの札（CONFERENCE・SC26・Chicago・Nov 15）と報道2件（媒体名つき）、Podcasts▾ に最新3回の日付。Company▾ は Events・Press・Careers・Principles の4つで「About」は無い。フッター6群。
- **トップの順番**：h1「On-prem that feels like the public cloud」SuisseIntl 400・65px・-.025em（SP 36px）＋端末の窓（CLI・API・CONSOLE のタブでコマンドを打つ）＋「FIG. 1 OXIDE CLOUD COMPUTER」の札とラックの 3D、窓とラックを 1px の折れ線でつなぐ → 顧客ロゴ5（45s で流れる）→ 一体の基盤の2色の文と写真2 → 柱4（ASCII の絵）→ 従来と公共クラウドの比較 → 利点4（2-hour setup など）→ FIG. 2 管理画面の見本（架空の「Maze War」で NEW INSTANCE → CREATE →「Instance created」）→ ニュースレター → 使い道9 → 部品3 → 利点5 → 相談。会社の数・ニュース・採用はトップの本文に0。
- **信頼の材料**：会社概要（設立・所在地・人数・代表）は5ページに無い。/press に会社の説明2段落と media@、素材3つ（ロゴ・ラック・UI）。/principles は Mission 1（5語の文と語ごとの説明）・Principles 3（「制約であって目標ではない」）・Values 15（「目標で、ぶつかり合う」）、PC は3列の格子・SP は15行の開閉。h1 は0。出資は Careers の最後のロゴとブログの題（$445M Series D 2026-10-09・$200M Series C 2026-02-05）。
- **採用**：/careers に19件（題 22px・Full-time・場所）、件数・絞り込みなし。「Remote positions are open to candidates worldwide」。福利4つの1つが Compensation「Everyone at Oxide makes $275,000 USD, regardless of location」（営業は一部歩合）。Hiring Process 4段（You Apply・We Review〔EST TIME: 3-6 WEEKS〕・We Talk with You・We Huddle）を左の ASCII の図と並べ、FAQ 18問（複数応募・掲載期間・LLM で書いてよいか・人が読むか・応募の数・再応募）。ただし FAQ は「4-6 weeks is pretty normal」で段の図と食い違う。詳細の頭に SOFTWARE・REMOTE・$275,000 USD、Before applying（触る OS・読むコード・RFD・番組の回）、応募はメールで本人確認してから履歴書と Materials の PDF。欄は placeholder だけ。求人は /careers/feed の Atom（2026-11-20 更新）。採用のページだけ差し色が黄（#febb55／#c18918）。JobPosting 0。
- **問い合わせ**：/contact 5欄（名前・仕事のメール・会社名・何で知ったか・メモ）、label に for が無く、required 0、autocomplete="off"。例の文は「Alan Turing」「Maze War」でトップの見本とつながる。
- **ニュース**：/blog に注目4・All posts 12件ずつ（1 OF 3）・RFDs 4・FAQ Friday 6件ずつ（1 OF 12）。日付「16 NOV 2026」等幅 12px、NEW の札、分類の札 NEWS・PRODUCT・COMPANY・OPEN-SOURCE は押せない。送りは手元で URL に残らず、◀▶ に aria-label が無い。/events は30件の表と分類の選択・Show past events（最初から on、label なし）、「All events in Pacific Time Zone」。
- **見た目**：地 oklch(16.2% .01 260)=#0b0e12、灰 15段、文字5段 #dedede 14.36:1・#bababb 10.01・#a3a4a5 7.72（本文）・#818284 5.02・#5d5e61 3.00、ASCII の図 #434547 2.01:1。書体 SuisseIntl（300/400/500、700 なし）と GT America Mono の2つ。文字の段は 65・52・50・36・25・20・18・16（本文 16／22px）・14・12・11px。13px 未満の字は PC 28%・SP 30%（inspect FAIL）、SP の見本の等幅 7.5px。
- **動き**：既定 .15s cubic-bezier(.4,0,.2,1)、板 .25s、開閉 .3s。reduce でもロゴの帯は 180s に遅くなるだけ、カーソルの点滅 .8s と gentle-ping 2s、3D が動き続ける。
- **重さ**：top PC 5.15MB（three.js の scene 1,026KB・cosmo.glb 879KB・draco 279KB）、SP 3.28MB（3D の3つを読まない）。ほかは principles 1.52・compute 1.60・careers 1.39・blog 1.86MB。どのページも JS 700〜1,070KB と CSS 173KB、解析 cdn.drda.io 125KB。画像は Vercel の変換で w=64&q=20 のぼかしを先に。SP の Compute は 394px にはみ出す。

### PostHog（https://posthog.com/ 、2026-11-29 解剖。選んだ理由：サンフランシスコ（JSON-LD）・全員リモートの製品分析の会社。サイト全体を OS のデスクトップ（タスクバー・アイコン・窓・壁紙）で作り、会社のページを共同創業者の手紙、採用に式の見える給与の計算機と有給の1日の選考を置く。作りの考えは本家のブログ「Why our website looks like an operating system」と handbook に書いてある。事例集・Web の賞は確かめられなかった）
見たページ：トップ・/about・/products・/careers（＋/careers/technical-support-engineer）・/blog。Gatsby、画像は cloudinary。
- **ナビ（PC）**：壁紙の上にタスクバー 1424×40px（static。ページは窓 1139×802px・角 20px の中だけスクロールするので、帯はいつも見える）。Products▾・Pricing・Docs▾・Community▾・Company▾・More▾、右に「Get started – free」125×32px・検索・ヘルプ・アカウント▾。▾の板はどれも幅 220px・地 #fdfdf8・角 6px・行 25px・13px、群の名前（META・FOLLOW US・WORK WITH US・LEGAL、11px 大文字）と線で区切る。Company▾ 15行 449px（About・Handbook・People・Teams・Careers・Media｜Changelog・Roadmap・AI Research｜SNS 6）。button（aria-haspopup・aria-expanded）で、ホバーでは開かず、押す・Enter で開いてフォーカスは1行目、↓で次、Esc で閉じて Company へ戻る。出方 .4s cubic-bezier(.16,1,.3,1)。デスクトップに左7・右6のアイコン（右の5番目が Careers）。窓の □ × は名前の無い button 26px。SP は窓 390×624px、ロゴ▾ で幅 180px の板（Home｜Products›…More›｜About・Display options）。
- **トップの順番**：h1「Your product's context layer」36px/800/−.9px（一語だけ青の地、1,163ms で見えた）＋1文 17px（4語に黄色のマーカー）＋「Join 500,000+ teams」｜右に「Set up for free」の白い箱（印3つ・橙のボタン 203×47px と白のボタン）→ タブ3つの送り（紫の枠・止めるボタン）→ 流れる道具の帯 → 「Social proof」（ロゴの2箱と入れ替えのボタン）→ 1〜4の段（AI の画面の再現）→ 「Shameless CTA」。窓の中 6,390px。数字の帯・会社・採用の入口は本文に無い。
- **信頼の材料**：/about は「FROM THE DESK OF James Hawkins Co-founder」で始まる一人称の手紙（下の区画では同じ人が Co-CEO）。成り立ちは本文だけ（YC W20・2020年に HN で MVP・4週間）、違い6項目、「Transparency」に公開しているもの6つ（手引き・全員の給与・投票のロードマップ・誰がどの製品か・コード）。会社概要の表・人数は無く、所在地は JSON-LD の Organization だけ。人数「240+」・売上「over $50 million」は採用、「raised more than $180m」は求人の詳細。
- **採用**：絵の帯に白字の h1「Who's hiring?」と「11 team members」。左 268px に検索（label なし）と4群9職（行 269×50px、群に件数なし）、中に詳細（Location・Timezone(s)・要約 3段落）、右にチームの紹介。選ぶと 332ms・57KB で替わるが URL は /careers のまま。検索の0件に「0 search results」「No roles found matching "…"」。給与の計算機（Role・Country・Region・Level・Step → 「$270,750 - $296,400 + significant equity」）、求人の詳細では式「Benchmark $189,000 × Level 1 × Step 0.95 - 1.04 = $179,550 - $196,560」。株は辞めてから行使まで10年。選考6段（30分・45分〔ライブコーディングなし〕・20分・有給の SuperDay $1,000・Offer）、詳細では1段目に「(You are here)」。応募は自サイトのフォーム：10欄・必須8、職ごとの問い3つ（サポートなら実際の問い合わせの文）、label for はすべてつながる、性別・年齢なし。福利は「Unlimited（25 days minimum）」「健康保険は US・Canada・UK だけ」「401k 4%」と条件まで。月次の財務報告「October 2026 — 1 of 8 — Confidential」の窓、小さなチーム55の名前とピザの調査（56班）。JobPosting 0。
- **ニュース**：/blog の最初はテープで貼った絵の1本（日付「NOV 24」に年なし）、分類の丸い札 8＋「+54 more」、件数なし。Engineering で 11→8件・45KB でその場で替わるが URL は /blog のまま、読み直すと All。日付 14px 大文字 rgb(158,160,150) が窓の地で 1.84:1、`<time>` 0。
- **見た目**：CSS 変数 276、`.light`／`.dark` と `[data-scheme=primary|secondary|tertiary]`、壁紙ごとに窓とタスクバーの色を上書き（keyboard-garden で窓 rgb(211,218,198)・帯 rgb(203,213,185)）。文字 17 17 17・補助 101 103 94（窓で 4.00:1）・薄い 158 160 150。橙 #eb9d2a／ボタン rgb(205,132,7)＋下の影、ロゴ #f54e00、黄 #ffa81c、選んだ札 #2f80fa（白字 3.76:1）。書体は自前の RoundHog と Source Code Pro、変数に "Lucida Grande",Verdana。段は 36・30・24・17・16・15・14・13・12・11px。@keyframes 75（windowPopIn など）、.15s cubic-bezier(.4,0,.2,1) が 55回、products の送り 5秒。reduce の CSS は 27か所だが products の送りは reduce でも5秒ごとに替わる。
- **重さ（PC/SP）**：top 12.84/10.92MB（転送 4,595KB）、about 20.61/20.47（rive・three 入りの JS 2本 3,959KB）、products 16.29/13.92（Wistia 3.3MB）、careers 20.45/22.35（cloudinary の画像 7,158KB）、blog 12.69/12.35。どのページも app.js 3,765KB（転送 1,168KB）、HTML に style 4つ 994KB、ドキュメント全 slug の JSON 764KB。外の会社のタグは無く、自社の解析が 400〜500KB。

### Attio（https://attio.com/ 、2026-12-03 解剖。選んだ理由：ロンドン生まれの CRM の会社〔About「Attio began in London」、フッター「© 2026 Attio Ltd.」〕。製品と同じトークン〔black-0〜900・--ease-* 9本〕で会社・採用・ブログを組み、1枚の板が列の数で伸び縮みするヘッダー、読んでいる段だけ濃い沿革、URL に残る求人の絞り込みを作り込んでいる。検索の要約で Awwwards Honorable Mention〔2021年4月、当時のサイト〕と出たが、ページは開けず確かめられなかった）
見たページ：トップ・/about・/platform/data・/careers（＋/careers/account-executive-new-york-hybrid）・/blog。Next.js（RSC）＋Tailwind v4。
- **ナビ（PC）**：黒の帯 48px＋白95%のヘッダー 68px を1つの sticky に入れ（合計 116px、下線 #e4e7ec）、隠さない。Platform▾・Resources▾・Developers・Customers・Pricing（15px/500・#2e3238・高さ 36px・角 10px）、右に Sign in（白・枠）と Start for free（#202124・枠 #505967・14px）。▾は button で、1枚の nav を使い回し、Platform で 4列 1,064×352px（Context 5・Orchestration 5・Ecosystem 3・灰の地の Attio for／Get started）、Resources で 2列 536×332px（Support 4・灰の地の Partners／Company）。角 16px・白95%、translate・opacity・幅を .15s cubic-bezier(.65,0,.35,1)。ホバーでも Enter でも開き、Esc で閉じて押したボタンへ戻る。Careers は Resources▾ の Company 群の4番目、About はヘッダーに無くフッターだけ。フッター6群 46本。SP は「Open menu」で全画面の dialog 5行、Esc で閉じる。パンくず 0。
- **トップの順番**：ピル 30px → h1「Welcome to agentic revenue.」64px/600/-1.28px（clamp(64px,16px+5.333svh,80px)、SP 40px）＋灰の1文 18px #6f7988 ＋白と黒のボタン → 製品の画面（架空の商談 GreenLeaf に問いが打ち込まれる）→ 顧客ロゴ 10枚 → 左 348px の5段のタブが top:116px で貼りつく 6,479px の区画 → 暗い区画「Universal Context™」96px → 顧客の声（tiemposText 48px を1語ずつ濃く）→ 変更履歴4件（November 30, 2026）→ 締め。h2 は主の文 #1c1d1f＋灰の続き #6f7988 の2色（40/44px・500）。会社・採用の入口は本文に無い。
- **信頼の材料**：About の Key facts は3つだけ、「何の数」16px 灰が上・数 56px/600 が下（People in the team 200+・Countries served 130+・Customers 35,000+、number-flow で数字が回る）。沿革は「Our story」[01] London〜[05] Our team の5段、読んでいる段だけ #1c1d1f・ほかは #a4adba（2.27:1）、年は無い。Leadership 2人、出資者5社と「$116M」（ブログの資金調達4本の合計と合う）、社員の顔 約110枚。会社概要の表・設立年・所在地は無い。
- **採用**：/careers は使命 → 動画 → 価値観4つ → Open positions。場所（Europe・United Kingdom・United States）×チーム（Engineering・GTM・Marketing・Operations）×検索、選ぶと 125ms・RSC 1KB ずつで替わり `?location=united-states&team=marketing&q=` に残る（読み直しても残る）。群の名前に「Engineering [9]」、合計は `<p aria-live="polite" class="sr-only">22 open positions match the current filters.</p>` で読み上げだけ、選択肢に件数なし。0件は「No open positions match these filters.」と Clear filters。場所を選ぶと General Application が消える。求人の詳細は「[OP 02]」、Compensation「On-Target Earnings $180K – $240K · Offers Equity」、福利8つ、選考6段、Ashby の応募欄を同じページに埋める。JobPosting 0。
- **ニュース**：/blog の分類7つに「All articles [36]」「Company [6]」…の件数（足すと合う）、押すと `/blog?category=Company`（181ms）、読み直しても残る。選んだ印は字の色だけ。日付は「OCT '26」12px/600・字間 .72px・#a4adba で日なし。ナビとフッターの名前は Announcements、title は「Insights & updates」。
- **見た目**：色は white-100〜600・black-0〜900・blue-100〜800 のトークン（lab()）。文字 #1c1d1f（白で 16.87:1）・補助 #6f7988（4.41:1）・薄い #a4adba（2.27:1）・ボタン #202124・暗い区画 #101010・差し色 #266df0。書体は自前の inter・interDisplay・tiemposText・JetBrains Mono、太さは 500 と 600。速さは既定 .15s (.4,0,.2,1)、ボタン .3s (.2,0,0,1)、求人の行のホバー 50ms。keyframes 22、reduce の CSS 7か所で、reduce の端末ではトップの動き 16→1。
- **重さ（PC/SP）**：top 14.12/10.55MB、about 16.08/15.81、business 18.43/17.55（Intercom のメッセンジャー 約2.7MB）、careers 20.12/19.17（Cloudflare の確認 2,826KB）、blog 17.23/11.36。どのページも JS 約10MB（共通の 1,867KB）、見えたリンクの先読み 13〜16本・約1.1MB（/pricing だけで 431KB）、recaptcha__ja.js 846KB を3回、Intercom 586KB。写真は avif、書体は自サイトの woff2 308〜348KB。

### Ramp（https://ramp.com/ 、2026-12-07 解剖。選んだ理由：ニューヨーク〔フッター「Ramp Business Corporation, 28 West 23rd Street」〕の法人カード・経費・支払いの会社。読み込むたびに進む決済の割合の札、最初の画面の下端の「AGENTS AT WORK TODAY」の流れる帯、6群×3項目＋Featured のメガメニュー、したことの1文つきの人の札と 15チーム 185件の求人を作り込んでいる。事例集・Web の賞は確かめられなかった）
見たページ：トップ・/about-us・/platform・/careers・/press。Next.js（RSC）＋Tailwind v4、書体は自前の TWK Lausanne 1本・太さ 400 だけ。
- **ナビ（PC）**：62px・白・隠さない。Products▾・Customers▾・Partners▾・Resources▾・Pricing（14px）、右に Sign in・See a demo（#e4f222）・Get started（#1a1919）、ボタン 34px・角 6px。Products▾ は x64〜1376・高さ 530px の板に、群の名前 10px 大文字・字間 .18px の6群×3＝18項目（項目 56px・padding 8・角 6、アイコン地 40×40 rgba(33,33,33,.05) 角 3px、名前 14/20＋説明 14px rgba(33,33,33,.6)）、右に灰の地の FEATURED（新製品 Glass）。開くとほかの項目が 60%・下に暗幕、板は clip-path .3s cubic-bezier(.45,.05,.55,.95)・opacity .24s。ホバーで開く。**About・Careers・Newsroom はヘッダーに無い**：Careers と Newsroom は Resources▾ の3列目 CONNECT、About us はフッターの1列目だけ（フッターのリンク 136、6列 10・15・10・8・4・15）。パンくず無し。
- **トップの順番**：「US CORPORATE PAYMENTS PROCESSED BY RAMP:」10px＋札 1.0288548%（NumberFlow。読み込むたびに進み 23:40→23:48 UTC で 1.0288677%、ページの中では止まる）→ h1「Time is money. Save both.」64/64 -.01px（SP 40/42）＋1文 18px 灰 → メール欄＋Get started for free 52px・角 8px → 製品の画面（請求書の照合の webm）→ 高さ 40px の帯「AGENTS AT WORK TODAY」に名前つきの数6つ（ACCOUNTING FIELDS CODED 1,290,057…）が流れる（1440×900 で y=862）→ 「Join 85,000…」＋ロゴ 11 → One platform の札5枚 → 推薦の欄 → 物語の動き → 顧客の動画 → 機能の段5 → h1 と同じ文の CTA。会社・採用・ニュースの区画は無い（13,799px）。
- **信頼の材料**：85,000 をトップ h2・About・Press・フッターの4か所で同じ値（rules.md 30 の反対の例）。About は数4つ（27M+ Hours saved・$12B+・85,000+・200+ Countries、40/42px＋14px 灰）・G2 の札3つ（FALL 2024）・Our values 6つの開閉（閉じた行 60%・開いた行 40/42px・.3s ease-in-out・右の写真が替わる）・報道の札6枚・出資者のロゴ。会社概要の表・沿革・代表の言葉は無く、所在地はフッター、創業者の名前は Careers の手紙、JSON-LD は Organization の name・url・logo だけ。Press は h1「What is Ramp?」＋決まり文＋数3つ 64px（Hours は「eliminated」で About の「saved」と揺れる）＋Media resources の Download。
- **採用**：/careers の h1 は sr-only、見える大きな「We only hire builders」は別要素。人の札5枚は名前の札（16px・地 rgba(33,33,33,.1)・角 6px）＋したことの1文 28/32px（David O.「Manages $55M in marketing spend at age 23」・Sabrina N.「Launched our first International market」）、真ん中だけ大きい。創業者2人の「応募しないよう説得する手紙」（紙＋ポラロイド風の写真）、FAQ 4問に webm。求人は All teams・All locations・検索＋15チームの開閉に件数（Sales 88・Engineering 36・Marketing 12…合計 185、合計は画面に無い）、行は職名と場所、押すと jobs.ashbyhq.com/ramp。
- **ニュース**：/press の In the press は外の媒体の記事5件を「CNBC, July 2026」の形で送る（題 18/24 2行・要約 14/20 灰）。About の報道の札6枚は最新 2025年6月で、Press と1件も重ならない（rules.md 51）。トップにニュースは無い。
- **見た目**：字 #0c0a08（lab 2.84）・灰は字の 60%（白で 5.24:1）・地 #fff と #f4f2f0・ボタン #e4f222（字と 16.02:1）と #1a1919・フッター #1a1919。▾の説明 rgba(33,33,33,.6) は白で 4.29:1。段は 64・48・40・28・24・20・16・14・13・10px、太さは全部 400。動きの既定 .3s (.4,0,.2,1)、CSS の曲線は (.16,1,.3,1) が 29回。reduce の CSS は 17か所あるが、最初の画面の webm と mp4 は reduce でも流れる。
- **重さ（PC/SP）**：top 19.82/19.55MB（動画3本 5,081KB、dotLottie の wasm 1,771KB を2回）、about 9.99/10.01、platform 10.60/10.71、careers 17.03/16.15（HTML 4,564KB・webm 4本を2回ずつ）、press 8.35/8.31。外の7つ（Chili Piper 2,206KB・GTM 2,120・Facebook 1,966・AdSense 888・Segment 860・Hotjar 691・TikTok 640）がどのページにも約 9.4MB。Lausanne の woff2（40,556B）は content-type が application/x-www-form-urlencoded で返る。inspect：FAIL 1（pageerror「No visitor ID available.」）・WARN 15。

### Railway（https://railway.com/ 、2026-12-11 解剖。選んだ理由：サンフランシスコ〔JSON-LD の legalName は Railway Corporation〕のクラウドの会社。夜空と新幹線の絵の上に製品の画面を HTML で組んで自動で送り、左を走る列車のレールと駅・区画ごとの色の札・「train crew」の言葉で、製品から会社・採用まで1つの世界にそろえる。会社▾の板に求人の件数と最新3職。事例集・Web の賞は確かめられなかった）
見たページ：トップ・/about・/features（事業の代わり）・/careers（＋ /careers/full-stack）・/changelog（ニュースの代わり。ブログは blog.railway.com）。
- **ナビ（PC）**：告知の帯 52px（#1f132a に #a667e4、4.80:1）＋ sticky 72px（地 #13111c、隠さない）。Product▾／Developers▾／Enterprise▾／Company▾／Pricing ｜ Sign in・Book a demo。Radix の NavigationMenu で、ホバーでも Enter でも開き、Tab で板の中、Esc で閉じて押した項目へ戻る。板は幅 540px の1枚（地 #000・縁 白10%・角 12px・2列・間 6px、fadeIn .2s・高さ .2s cubic-bezier(0,0,.2,1)）。どの▾も左に大きな札1つ＋右に2〜3つ。**Company▾ の左半分（260×288px）が Careers で、件数の札「16」（12px/500 #853bce、板の #000 で 3.51:1）と最新3職の灰の札（14px #a1a0ab）**、右に Partners・Affiliate program・About。SP は 66px・34×34 のボタン（aria-label なし）→ 全画面の窓で、1項目目の Product（y=112）がロゴの行の SVG の下に隠れる。フッター 6群 35本（Compare に Heroku・Render・Fly.io・Vercel）＋「All systems operational」。
- **トップの順番**：h1「Let agents ship products as fast as they write code」IBM Plex Serif 54px/500・字間 -1.96px（SP 40px）＋20px 白80%の1文＋Deploy →（#553f83）と Agents（黒35%・縁 白25%）→ HTML で組んだ製品の画面（ログ・通知）とタブ5つ（594×42px、2.07・7.62・13.68・19.23・27.30・32.35秒で切り替え）→ 顧客ロゴ 12（6×2）→ 5章（札 14px・地は字の色の8〜12%〔白・#42946e・#eab38a〕→ h2 36px/48px の2行 → 18px 白65% → Learn more → 画面 → 3項目 → Alternative to）→ 声3つ＋つぶやき12件の流れ（120s）→ h2「263.8M+ deploys per month (and counting)」。左 x=170px の点線を列車が下り、駅は来るまで paused。数の帯・会社の話・採用の入口はトップの本文に無い。
- **信頼の材料**：About は h1 56px＋1文 → 使命と信条の2枚（572×485px、路線図の絵）→「Meet the train crew」48人（写真 96px・角 8px・名前・役職・国旗の絵文字・X／GitHub／LinkedIn）＋空き札「Could be you? Check out /careers」→ 出資者18人（人の写真と肩書）→ 求人17行。会社概要の表・所在地は無く、設立 2020・legalName は JSON-LD だけ。Careers の 32px の段落「team of 48 across 18 countries」「2,000,000+ users」は、札48枚・国旗18種と一致（トップは「2M+ developers」）。
- **採用**：/careers は h1＋See open positions → 32px のグラデーションの段落（InterDisplay・#7c47eb→#e935a1）→ 価値4 → 福利8（512×188px。数は「minimum 2 weeks and 1 full week at a time」「10yr exercise window」「99% coverage」）→ 合宿の写真6 → 求人17行・4群（Infrastructure 8・Product 2・Logistics 6・Design 1、行 677×67px・#1c1a28・「Remote (anywhere)」）。件数・絞り込み・給与の額なし。詳細は自サイトで、貼りつく目次7つ（top 48px）・JobPosting（datePosted 2022-05-31）・「How we hire / No tricks. No surprises.」3段と面接 60分の内訳（0-5・5-35・35-50・50-60分）・課題は自社の GQL API でコンテナを立てるアプリを Railway に出す。応募は4欄（Name・Email・Resume・Why Railway?、label 4・required 0・autocomplete 0・Turnstile）。
- **問い合わせ**：Book a demo だけ（Features では href が #enterprise-calendar-embed と # の2つ）。サポートは station.railway.com、JSON-LD に ContactPoint 3（support・security・privacy）。
- **ニュース（Changelog）**：「CHANGELOG」16px＋h1 48px「Weekly product updates since 2021」→ X・RSS（50件）→ 2列のカード24枚（560×386px、色の地のアイコンの絵 294px・角 12px、日付 14px #a1a0ab・time 24、題 20px serif）→ Page 1・Older →（?page=2）。詳細の h1 は「Changelog #0319」。分類・総数・検索なし。ホバーは絵 scale(1.05) .2s・層 .6 .15s。2枚目は URL 2026-11-27 と datetime 2026-11-26 で食い違う。
- **データ**：トップは Organization（foundingDate 2020・ContactPoint 3・sameAs 5）・WebSite（SearchAction）・SoftwareApplication・Service。About・Careers・Features に BreadcrumbList。Features は h1 が7つ。トップは React の error #418。lang="en"、言語の切り替えなし、alt 無し 0。
- **見た目の値**：地 #13111c（製品の画面 #0b0b0f、行 #1c1a28、板の中 #211f2d）、字 #f7f7f8（17.44:1）・#a1a0ab（7.23:1）・フッター 13px #8888a0（5.40:1）・画面の中の #6c6b7b（3.58:1）、紫 #853bce・#553f83（白 8.66:1）・#291839。書体は Google Fonts の IBM Plex Serif（h1・h2）・Inter（1,323要素）・JetBrains Mono（ログ）。速さ .15s×32・cubic-bezier(.4,0,.2,1)×47、@keyframes 67。
- **動き**：CSS の prefers-reduced-motion は4か所で、reduce で開くと getAnimations() 0（ふだん12）。ただし最初の画面のタブは JS で reduce でも約6秒ごとに替わり、止めるボタンも無い。数え上げは HTML が「0+」で、見えて 0.8〜1.2秒後に 263.8M+。
- **重さ（PC/SP、measure.js）**：top 11.26/9.47MB（JS 9,172KB）、about 8.36/7.82、features 8.23/7.44、careers 7.87/7.09、changelog 10.33/10.27（js.stripe.com 1,220KB＋m.stripe.network 88KB）。modal-*.js 2,084KB・index-*.js 895KB・globals.css 458KB を5ページとも。人の写真は cms の ?w=320&h=320&fit=cover&format=webp、つぶやきと駅は見えるまで paused。inspect.js：トップ FAIL 3（pageerror・本文 12px・13px 未満 81%＝縮めた製品の画面の字）・WARN 16。

### Raycast（https://www.raycast.com/ 、2026-12-15 解剖。選んだ理由：Mac・Windows・iOS のランチャーの会社。製品の窓・macOS の画面・キーボードを HTML と CSS で組んだトップと、年表の物差し・39人の顔の札・選考7段の採用ページ。SaaSFrame に「Raycast Landing Page」「Raycast Careers Page」として載る〔2026-12-15 に開いて確かめた〕。Web の賞は確かめられなかった）
見たページ：トップ・/press（/about は 404。会社の説明は Press Kit の1段落）・/pro（事業）・/careers・/blog。ほかに /why（Manifesto）・/feedback（問い合わせ）。
- **ナビ（PC）**：fixed の入れ物 1440×92px の中の 1204×76px の板（top 16px・角 16px・枠 1px rgba(255,255,255,.06)・内側の上に 1px 白15%・blur(5px)・地は透明）。Store／Pro／AI／iOS／Windows／Teams／Enterprise／Blog／Pricing の9項目 ｜ Log in ｜ Download（#e6e6e6・字 #2f3031・角 8px・117×36px）。項目 14px/500 #9c9c9d → ホバーで #fff（.2s ease-in-out）。▾・板は無い。scrollY 0〜8,000 で隠さない。SP は 58px の板と三本線（div・role なし・tabIndex −1、Esc で閉じない）、開くと9項目を 45px おき。
- **フッター**：6群 66本（Product 17・Core Features 13・Top Extensions 10・Company 10・Community 6・By Raycast 10）。会社・採用・Press・問い合わせは Company の群にだけある。
- **トップの順番**（16,065px）：h1「Your shortcut to everything.」64px/600・行間 64px・−1.28px（SP 36px）＋1文 16px＋Download for Mac 173×36px＋Geist Mono 12px の注2行（「macOS Tahoe and Apple Silicon required」「Install via Homebrew | Download V1」）→ 1204px の macOS の画面（メニューバーの日時まで）の中のクリップボードの窓 → キー 80×81px のキーボードに Fast・Ergonomic・Personal・Reliable（99.8% crash-free rate）→ 拡張の札（4分類・横送り）→ AI 3つ → 使う人24人 → 機能3つ＋12個 → Notes → コミュニティ（YouTube 18本は静止画だけ）→ 開発者4つ → 「Take the short way.」。会社・ニュース・採用・数字の帯はトップの本文に無い。
- **信頼の材料**：/careers に 39 Folks so far・17 Countries・33 Raypets・100% Remote（40px/600、文字に紫→桃のグラデーション）。How we work の本文でも同じ数。60px の丸い頭文字 39個（9列・100px おき）に名前・役職・前職・一言、CEO・CTO も同じ列（「And today... a team of 39 folks」と数が合う）。年表は年の目盛りに17件の点と針、下に 240×118px の札1枚。出資者は会社5＋個人22。/press は About 1段落・ブランドの色3つ（#FF6363・#151515・#202123）・創業者の写真1枚・報道19本。会社概要の表・所在地・設立は画面にも JSON-LD にも無い。
- **採用**：ヘッダーにもトップの本文にも無く、フッターの Company の3番目だけ。/careers は h1 80px/600/行間 86px/+1.2px（SP 44px）＋See open positions → 年表17 → 価値6 → チーム39 → How we work 11 → 福利8（育休3か月・有給は25日以上を勧める）→ 募集 0件（「Want to apply anyway? Get in touch」mailto:jobs@、区画 374px）→ 選考7段（48px の番号、段ごとに「何をするか」と「準備のこつ」の2文）→ 出資者。左に fixed の章の目次 54×272px（8本の線、今の章だけ #ff6363）。JobPosting 0。
- **問い合わせ**：フッター Contact → /feedback：Category（select・label なし）・Email・Version・Description・Attach Files の5欄、required 0、HTML は「Loading...」で JS で出す。取材は /press の mailto（件名つき）。
- **ニュース（ブログ）**：「Blog」48px は p、h1 は分類の行の「All Posts」15px。上に 1000×346px の大きい札1本（2026-09-10）、分類 All Posts・News・Company・Craft（31px・角 8px・今の分類は地 #1b1c1e、/blog/category/… へ、押して 64ms・0KB、件数・aria-current なし。News 19＋Company 8＋Craft 7＝34 で All の31と合わない）、札 31本を1ページ（317×226px・#111214・角 10px・ホバーで地 .1s ease-out）、日付は Geist Mono 12px の大文字と `<time dateTime>`。2026-12-15 の先頭が「Expires Dec 1st 2026」の終わった割引。
- **データ**：JSON-LD はトップの Organization・ImageObject・WebSite だけ。lang="en"、言語の切り替えなし。alt 無し 0（5ページ 284枚）。/pro の FAQ の h4 6つは HTML で空。
- **見た目の値**：地 #07080a（--grey-900）、トークン --grey-50〜900 の10段・--color-fg-200〜400・--red-dark #ff6363。面の差は白の 4〜10%（#ffffff1a 140回・#ffffff0f 84回）。字 #fff（20.04:1）・#9c9c9d（7.30:1）・#6a6b6c（3.75:1）・#434345（2.03:1）。書体は Inter（可変）1つで段を作り、日付と注は Geist Mono。段は 80／64／48／40／32／24／20／16／15／14／12px。速さは color .3s・transform .2s・opacity .3s が多く、ナビ .2s ease-in-out、札 .1s ease-out、押す所 .15s cubic-bezier(.34,1.56,.64,1)。@keyframes 67。
- **動き**：CSS の reduce 14か所。reduce で開いても 2.5秒の時点で20の動き（WAAPI 16・回転・カーソルの点滅）が走り、下まで送ると7。ふだんは開いて23、下まで31。
- **重さ（PC/SP、measure.js）**：top 7.43/6.66MB（JS 3,441KB）、press 3.65/2.48、pro 4.02/3.25、careers 3.72/2.67、blog 18.61/17.73（misc-assets.raycast.com の 1720px の PNG 12枚・12,327KB と RSC の先読み 132本・3,399KB）。下まで送ると press・pro・careers でも同じ PNG 12,327KB を読む（画面の img には無い。何が読ませているかは確かめられなかった）。SP は RSC の先読みが減って 0.8〜1.2MB 軽い。inspect.js（トップ）：FAIL 2（SP の絵文字）／WARN 28。

### Vercel（https://vercel.com/ 、2026-12-19 解剖。選んだ理由：開発者向けのクラウド〔Next.js をつくる会社〕。色を灰色の段のトークン〔--ds-gray-100〜1000〕と黒白に絞り、自社の書体 Geist を 450 の太さで詰めて、製品・会社・採用・ブログを同じ部品〔64px のヘッダー・128px の丸いピル・1px の縦線の格子〕で組む。トップの各区画に顧客のサイトの画面を HTML で置く。事例集・Web の賞は確かめられなかった）
見たページ：トップ・/about・/enterprise（/products はログインへ送られるので事業はこれ）・/careers（＋求人の詳細1件）・/blog。
- **ナビ（PC）**：sticky・64px・地は透明（送ると下に 1px）。三角のロゴ → Products ▾ → Resources ▾ → Enterprise → Pricing（14px #4d4d4d・高さ 32px）｜ Get a Demo・Log In（白・角 6px）・Sign Up（#171717）。▾ は全幅の板（top 64px）を **0 秒**で開き、下の画面に #fafafa 50% の幕を掛ける。列は x 24・290・556 の 250px×3、群名 14px #4d4d4d、項目 20px／行 32px #171717。Products 19項目（高さ 277px）・Resources 15項目（213px）。About は Resources の Learn の2番目、**Careers はどの板にも無い**。ホバーで aria-expanded=true、Tab→Enter で最初の項目へ、↓ で次、Esc でボタンへ戻る。SP は三本線 → 全面の板に4項目 20px と全幅 40px のボタン3つ。
- **フッター**：12群・83本（製品の段 6群＋会社の段 6群。Company 10本の2番目が Careers）。群名が h2 なので、トップの h2 18個のうち12個がフッター。最下段に system／light／dark の radio（3.1:1）。
- **トップの順番**（5,930px）：告知のピル（New 12px #0068d6＋調査の題＋Read the report）→ h1「Agentic Infrastructure」64px／行 64px／-3.84px／400＋Deploy now・Talk to sales（40px・丸 128px）＋中央に黒い三角と光の canvas 1080×720 ＋右に3行 → 顧客のロゴ6 → 使い道3区画（h2 56px／-3.36px、顧客のサイトの画面を HTML で、顧客名と数までを #171717・残りを #4d4d4d にした 24px の1文、Features 4つ。画面は 左→右→左）→ Recently shipped の札3枚 → ボタンの帯 → フッター。会社・ニュースの一覧・採用はトップの本文に無い。
- **信頼の材料**：/about は h1＋1文＋「View open positions」→ 考え方3つ → 投資会社16社のロゴ（3列、縦の 1px #ebebeb だけ、行 約240px）→ 個人投資家17人（丸い白黒の写真 88px・名前 14px/500・肩書き）→ 採用の帯。**創業日 2015-11-04・創業者・住所（Covina, CA）は JSON-LD にだけ**で、画面に年・人数・拠点が1つも無い。/enterprise に数3つ（10M+・92B+・5B+ を 48px＋題＋1文）と認証6つを1文で。
- **用事への導線**：営業はヘッダー右の2つと最初の画面のボタン（1手）。/enterprise の最後に問い合わせ7欄（Full Name・Work Email・Company Size 5段・Website・Country〔米国で州〕・How Can We Help?・同意）。採用はフッターか About 経由（1〜3手）。
- **採用**：/careers に 82件。左に Location 9（国4＋「—」を付けた都市5）× Department 11 の開閉、札は 32px・丸 128px・選ぶと黒、**選んだ条件は ?location=London・?function=Engineering の URL に残る**（London 11・San Francisco 59・Engineering 16・Sales 23。部門の合計 82）。札に件数は無い。UK の行が無く、—London が Japan の下に並ぶ。行は職名 20px/26px＋場所 16px＋Read more だけ。求人の詳細 /careers/<職名>-<Greenhouse の番号> は本文の下に**同じページの応募フォーム**（17項目・必須 11）と JobPosting（datePosted・FULL_TIME）。給与の額は無い。Berlin の求人は本文「週3日の出社」なのに JobPosting は TELECOMMUTE。h1 は PC 48px → SP 24px、一覧の h2 は SP 16px。
- **ブログ**：分類のピル9（36px・丸 128px・aria-current="page" と #f2f2f2）→ /blog/category/<分類>、Changelog と Press は別のページ。Featured 3（白い札・題 32px）＋一覧 12（日付 14px #171717「16 December」・分類 14px #4d4d4d・題 24px/32px/-0.96px・書いた人の顔 18px）。Show more posts で 15 → 27。**最初の15本のうち7本の分類「General」がピルに無い**。検索は欄の下に候補（題・年つきの日付・抜き出し）、Atom あり。
- **配色**：var(--ds-…) の回数 gray-1000 349・background-100 166・gray-900 134・gray-100 119・background-200 111。地 #fafafa・札 #fff・字 #171717（17.18:1）・説明 #4d4d4d（8.10:1）・注 #8f8f8f（3.10:1）。青は「New」#0068d6（5.09:1）とフォーカスの輪 #0072f5 の 2px だけ。
- **文字**：GeistSans（可変）と Geist Mono、woff2 219KB。見出しは 450、字間は大きさの -6%（64/-3.84・56/-3.36・48/-2.88）、32・24px は -4%、20px は -2%、16px 以下は 0。本文 16/24px、ナビ・日付 14/20px。
- **動き**：既定 .15s cubic-bezier(.4,0,.2,1)、CSS 6本に @keyframes 96・prefers-reduced-motion 38。ナビの開閉は 0s。トップの canvas は reduce で出さない（止まる）。**採用の地球儀の線は SVG の &lt;animate&gt; 24（dur 5.5s・indefinite）で、reduce でも動く**。
- **重さ**：top 9.09MB（SP 8.81）・about 6.89・enterprise 5.69・careers **35.38MB（SP 40.51）**・blog 9.64。採用は下まで送ると求人の詳細の RSC を1件 270〜276KB、鍵の違う2回ずつ先読みして text/x-component だけで 30,096KB。ほぼ全部が vercel.com（外は sentry だけ）。読み込み時の LCP 0.64〜1.14 秒。

### Cursor（https://cursor.com/ 、日本語の画面 /ja、2026-12-23 解剖。選んだ理由：AI のコーディングエージェントの会社〔運営 Anysphere, Inc.〕。製品の画面を HTML で組んで風景画〔壁紙の PNG 1,423KB〕の上に重ね、自社書体 CursorGothic を 400 の1つの太さだけで使い、色を字の色 #26251e の透明度の段で作る。2026-08-14 に SpaceX に買収され、12月のトップは Grok Build の告知。事例集・Web の賞は確かめられなかった）
見たページ：トップ・/future（/company と /about は 404 の画面を状態 200 で返すので、会社はこれ）・/product・/careers・/blog。
- **ナビ（PC）**：白・52px（900px 未満は 56px）。ロゴ → モデル↓・プロダクト↓・企業・料金プラン・リソース↓（14px・左右 15px）｜サインイン・営業担当に問い合わせる（縁 1px・丸）・ダウンロード（#26251e の丸）。下がり窓は全幅の板でなく**項目の真下の小さな箱**（#f2f1ed・影も枠も無し）：モデル 2項目・プロダクト 8項目は 158px の1列、リソース 8項目は 296px の2列。.14s cubic-bezier(.25,1,.5,1) で translateY(-.4rem) から下り、閉じるときは visibility を .14s 遅らせる。**採用情報はリソースの8番目**。SP は全面の板に5項目 33.75px。
- **フッター**：5群・32本（会社情報 7＝採用情報・ブログ・コミュニティ・学生・ブランド・未来・Anysphere↗）。認証は1行（SOC 2 | ISO27001 | ISO42001 | AIUC-1）、言語 11、テーマ3。絵文字5つ。
- **トップの順番**（9,081px）：告知（h1「Grok Build」36px・900px）→ 事業の一文 h2 26px（y=1,012）＋ダウンロード・デモを依頼する → 製品の窓 → ロゴ8（100px・.6s で rotateX(180deg) に裏返る）→ 4区画（左に h3 22px＋2行＋「〜について学ぶ →」、右に窓、区画ごとに入れ替え）→ 声6 → 最前線 → Changelog 4 → 研究チームの1文＋「私たちのチームに加わる →」→ 最新のハイライト3 → 52px「今すぐ Cursor を試す。」＋ボタン1。数字の帯は0。
- **信頼の材料**：会社概要が無い。設立は JSON-LD の foundingDate「2023」だけ。会社の歴史の代わりに /future に**計算機の歴史の年表 23行**（1837 Ada Lovelace & Charles Babbage → 2023 Cursor → 2026 You「What are you building today?」。年 14px・人 22px・仕事 22px の 60%、点を左右交互）、その下に 72px「Build the future of coding.」＋Join us。
- **用事への導線**：営業はヘッダー右と最初の画面（1手）で、来た場所を /contact-sales?source=navbar・?source=hero_request_demo に残す。採用は1〜2手で **0件**：/careers は中央寄せの英語の3段の文と All teams↓・All locations↓（押せるが選ぶ物が無い）と「No open positions at this time.」1行。外の採用システムの読み込み 0。
- **ブログ**：大1（863×620px）＋小2 → 分類のリンク 11本（パス /ja/blog/topic/<分類>、押すと全体を読み直して 1,622ms）→ 1行 52px の表 12本（日付 · 分類 14px の 60%／題 16px／書いた人／読了の分）＋さらに表示 → 導入事例4・プレス4（外の記事）・Videos4・変更履歴4。**分類が英語の分類と訳した分類で二重**（プロダクト・研究・お客様が2本ずつ、会社と企業が別）、札は「会社名」「リサーチ」で一覧の「会社」「研究」と揃わない。
- **配色**：var(--color-theme-…) の参照 fg 87・text 53・accent 39・border-02 33・bg 27・text-sec 26・card 22。地 #f7f7f4・札 #f2f1ed・段 #ebeae5／#e6e5e0・字 #26251e（14.33:1）・60%（4.06:1）・40%（2.36:1）・罫 10%。差し色 #f54e00 は「→」のリンクだけで 3.28:1（札の上 3.11:1）。ダーク #14120b／#edecec。
- **文字**：CursorGothic（Regular・Italic・Bold・BoldItalic の woff2）を **400 だけ**。段 72／52／36／26／22／16／14／12px、字間 -.03em／-.025em／-.02em／-.0125em／-.005em／+.005em／+.01em（大きいほど詰める）。和文の書体の指定が無く端末任せ（この環境で 74%）。html は 900px 未満で 15px になり、SP の本文 15px。
- **動き**：既定 .15s cubic-bezier(.4,0,.2,1)、独自は --duration .14s・--duration-slow .25s・--ease-out-spring cubic-bezier(.25,1,.5,1) の3つ。@keyframes 23、reduce 5。年表は動かない。
- **重さ**：top 14.88MB（SP 13.30）・future 7.83・product 11.65（SP 9.22）・careers 7.84・blog 12.00。**どのページも statsig の初期化 JSON 1,037KB・自社のパス /an/ に通したタグ 1,378KB（GTM を含む）・同意の窓 857KB の 3.27MB**。文3段と 0件の採用のページも 7.84MB。

### Fly.io（https://fly.io/ 、2026-12-27 解剖。選んだ理由：サンフランシスコのクラウドの会社〔JSON-LD の legalName は Fly.io, Inc.、foundingDate 2017〕。/about のチームの格子に Illustrator として載る1人〔Annie Ruygt〕の手描きの絵〔熱気球・浮かぶ島・顔のあるサーバー〕を、トップ・事業・ブログの 220本の札・ページの終わりの丘まで通し、見出しは P22 Mackinac 500 の強める語だけを斜体の violet にする。事例集・Web の賞は確かめられなかった）
見たページ：トップ・/about・/machines/（事業。Products の板の最初の App VMs）・/jobs/・/blog/（/news/ はプレスリリース1件だけ）。トップ・/about・/machines/ は新しい作り（/phx/ のアセット）、/jobs/・/blog/ は古い作り（/stylesheets/tailwind.css 217KB）で、ヘッダーの右のボタンの色・板の説明・フッターの群が違う。
- **ナビ（PC）**：96px・追従しない（position relative）。中央に白 75%＋blur(24px)＋1px の輪の 530×43.75px のピル（Products▾・Docs・Customers・Pricing・Resources・Community、14.5px／450）、右に Log In と Sign Up（新しい作りは珊瑚 #f86d60、/about と古い作りは violet #7c3aed）。Products は**ホバーで**開く 1150×400px の白い板（aria-expanded は付かない・フェードなし）で、3列＋自動幅の格子（gap 28px）に4群：Compute 2・Storage 5・Networking 3＝題 15px／500＋説明 14.5px #5b4f78、4列目 Features 5 は説明なしで縦線で分ける。群名 12px／500／字間 .96px／大文字／#6d5f8f。**About と Jobs はヘッダーに無く、フッターの Company 群（About・News・Pricing・Jobs）だけ**。SP は全面の白い板に Products＋・Features＋・Resources＋・Pricing と全幅の Log In・Sign Up（中のリンク 26）。
- **フッター**：#1e1442 の地に4群（Company 4・Resources 9・Contact 4・Legal 4）＋ニュースレターの欄（名前・メール）。
- **トップの順番**（PC 6,968px・SP 10,299px）：最初の画面（h1「Computers for agents, / from sandboxes / to production」67.68px／-0.04em、2行目からは斜体の violet、最後の語に手描きの下線・説明 19px 2行・Start free と Onboard your agent・右下に絵、何も無い面 61%）→ 使う道具 3×3（494px）→ 用途の札 6（1,223px）→ 暗い #1e1442 の帯にフレームワーク 9 → データ 4行 → 信頼（ロゴ 12＝6×2・数字 2・声 2、1,020px）→ 安全 2×2 → テンプレートと比較の札 2 → 終わりの h2 2行＋「Get started without a credit card.」＋ボタン2。
- **信頼の材料**：数字は2つだけ、ロゴの格子と声の間に：1.6M+ organizations on Fly.io／53% of app deployments done by agents（Mackinac 48px・#6d28d9 で 7.1:1、真ん中に縦の罫）。/about は絵の空（639px、h1 60px 白＋「since 2017」の2行）と **58人の顔の格子**（3列・顔 90px の丸・右下に国旗 24px・名前 19px／500・役 14.5px、米国 32・ほか14か国 26。CEO も同じ1人）だけで、沿革・代表の言葉・所在は画面に無い（所在 2261 Market Street #4990 は JSON-LD にだけ）。
- **用事への導線**：使い始めは右上・最初の画面・終わりの帯（1手）。採用はフッターの Jobs → 札 → 詳細（2手）。/jobs/ は h1 44px＋福利4行＋求人の札 **1件**（Platform Security Engineer・Remote (US only)）。詳細は「Isolation is the product.」から始め、「We don’t want to sell you a bill of goods.」として大変なこと4つ、給与 $180,000〜$225,000 USD、選考「about five hours of your time end to end」＝書いて出す → 課題（非同期 2〜3時間、AI の作ったパッチの批評つき）→ 電話 15〜20分 → Workday 2時間（Slack で一緒に）→ CEO と 30分、応募は Lever。
- **事業（/machines/）**：h1「Fly <i>Machines</i>」86.4px → How Machines work のタブ4（role=tab：Compute・Scaling・Networking・Monitoring、パネルに details の開閉 15）→ 用途の札 3 → 料金の札 3（shared-cpu-1x 256MB $2.19・performance-1x 2GB $33.00・Stopped $0.15 per GB、36px）→ FAQ 4 → 丘の絵の終わり。
- **ブログ**：最新の1本を暗い地に（h1 36px）、下に 432px の札を 3列・gap 20px で **220本を1ページに**（PC 43,401px・SP 127,403px）。札は白・角 16px・影 0 1px 4px rgba(52,20,169,.15)・絵 416×256px（219枚 loading=lazy）・「BY 名前」「N MIN READ」の大文字・題 Mackinac 22.4px。**日付・分類・絞り込み・ページ送りが無い**。分類の代わりに Resources の板に別のブログ（Infra Log・Phoenix Files・Laravel Bytes ほか）。
- **データ**：新しい作りの3ページは JSON-LD 8種（Organization＝所在・legalName・foundingDate・sameAs 9／WebSite／SoftwareApplication＝featureList 8／Service の OfferCatalog に Machines・Sprites・Managed Postgres）。/jobs/・/blog/ は 0。言語は en-US だけ。
- **配色**：字は紫の1色相の段 #22183c（見出し、#faf8ff に 15.8:1）→ #42385f（本文 10.7:1）→ #5b4f78（説明 7.4:1）→ #6d5f8f（群名 5.7:1）。violet #7c3aed（CSS 44回）・#6d28d9（数字）、暗い区画 #1e1442、珊瑚 #f86d60 は新しい作りのボタンだけで**白い字 2.86:1**。
- **文字**：P22 Mackinac（medium・medium italic を preload）・Fricolage Grotesque（可変。本文 325・--font-weight-light 275・bold 575・extrabold 625 に書き換え）・Fragment Mono の3つ。段 86.4（事業 h1）／67.68／60／52／48／44／28／22.4／19／16／14.5／12px（SP 46.8／35.35／36／34／—／30／24…）、字間 -0.04em（h1）・-0.025em（h2・h3）。
- **動き**：--default-transition-duration .15s・--ease-out cubic-bezier(.23,1,.32,1)・--ease-in-out cubic-bezier(.77,0,.175,1)。keyframes 40（home-flight・home-twinkle など）あるが、トップを開いて動いている要素は 0（reduce でも 0）。reduce の指定 33か所。
- **重さ（PC/SP、measure.js）**：top 7.51/7.04MB・about 5.90/5.90・machines 5.26/5.20・jobs 1.67/2.25・blog 11.32/7.42（webp 7,561KB）。**新しい作りの3ページとも js.stripe.com/dahlia/stripe.js 1,250KB と app.css 986KB・app.js 794KB を読む**（会社とチームのページでも）。計測は自前のドメイン analytics.fly.io を通した gtag 597KB を5ページとも。inspect.js：トップ FAIL 0・WARN 13（グラデ 11・影 9・2.86:1・大きさ 11段・問いかけの見出し）。

### Supabase（https://supabase.com/ 、2026-12-31 解剖。選んだ理由：Postgres の開発基盤の会社〔JSON-LD の legalName は Supabase Pte. Ltd.・所在 Singapore、フッターは © Supabase Inc〕。トップの区画ごとに製品の画面〔表の編集・SQL・RLS〕を HTML で組み、Developers▾ の板に「Careers (76)」、/careers の最初のボタンに「Open positions (76)」と求人の件数を出す。群名を等幅 12px の大文字でそろえ、ブログの分類を /blog/categories/… のパスで持つ。事例集・Web の賞は確かめられなかった）
見たページ：トップ・/company・/database（事業。Product▾ の最初の Database）・/careers・/blog。光の配色（data-theme=light）で測った。
- **ナビ（PC）**：56px・追従しない。項目6（Product▾・Developers▾・Solutions▾・Pricing・Docs・Blog、Inter 13px／500）、右に GitHub の星「116.6K」12px・Sign in・Start your project（#0e7e4e、26px 高・角 8px）。▾はホバーでも押しても開く全幅 1440px の板（地 #fdfdfd・影なし・高さだけ .1s cubic-bezier(0,0,.2,1)）：Product 486.5px（FEATURES 6・MODULES 4＋CUSTOMER STORIES の札・COMPARE 3）、Developers 約302px（DEVELOPERS 5・RESOURCES 5＝**Careers (76)** を含む＋BLOG の最新2件）、Solutions 約328px（SKILL LEVEL 6・WHO IT'S FOR 5・APP TYPE 5＋MIGRATION 2）。群名は Source Code Pro 12px／600・字間 1.2px・大文字・#696969。項目 256×56px＝アイコン地 40px（角 10.67px・字の色の 2.7%・1px の縁）＋題 15px＋説明 12px。**Company はヘッダーにも板にも無く、フッターの Company 群の1番目だけ**。SP（390px）は 57px、開くと全面の板の上に群を選ぶ欄、下に Sign in と Start your project を固定。
- **フッター**：上に信頼の帯（We protect your data.＋SOC2 Type 2 Certified・HIPAA Compliant・ISO 27001 Certified＋More on Security、全ページ）→ SNS 6・ニュースレター → 6群 68本（Product 11・Solutions 18・Resources 13・Developers 4・Community 4・Company 10）。
- **トップの順番**（PC 7,682px）：最初の画面（h1「Build in a weekend / Scale to millions」Manrope 46px／500・行 1.0、2行目だけ緑・右に説明 3行・Start your project 148.6×38px と Request a demo）→ 製品の札 7（538×400 1枚＋263×400 6枚、角 16px、中の絵が動く）→ ロゴ 12 → ダッシュボードのタブ3（Table Editor・SQL Editor・RLS Policies）→ フレームワーク 6 → テンプレート → 事例（Lovable の大きな札＋色の帯4）→ X の投稿が流れる声（35s・30s）→ Open source from day one → 終わり（h2 1文＋ボタン2、ほかの4ページも同じ）。会社の数字はトップに無い。
- **信頼の材料**：/company は h1 1文 → 数字4（10,000,000+ Registered developers・100,000+ GitHub stars・200,000+ Followers・50,000+ SupaTroopers、Inter 28px／450・上にアイコン・縦の罫）→ ロゴ 24（8×3 の灰の升、「developer signups from」）→ 出資者（$1 billion・個人 36人）→ Press（ARTICLE 4・PODCAST 8、日付なし）→ Team 1文＋Join the team。**会社概要・沿革・代表の言葉・顔の格子は無い**。/careers の数字5（350+ team members in 60+ countries・20+ languages・$1B raised・540,000+ community members・40,000+ memes posted、Manrope 34px／600／−1px・上に緑 #3fcf8e 100×2px の線）。時点はどれにも無く、GitHub の星はヘッダー 116.6K と /company 100,000+ の2通り。
- **用事への導線**：使い始めは右上・最初の画面・終わり（1手）。相談は Request a demo（ヘッダーに無い）。採用は Developers▾ → Careers (76)（2手）・フッター・/company の Join the team。/careers は h1「Supabase Careers」15px（「Supabase」は sr-only）＋h2 46px 1文＋Open positions (76)（一覧へ飛ぶ）→ 数字5 → 写真の格子 → 考え方5（Egoless・Kaizen Mindset・Truth Seeking・Batteries Included・Undeniable）→ 福利6（Health Benefits 本人 100%・家族 80% など）→ **求人 76件を11部門**（Engineering 34・Support 12・Marketing 6・Operations 5・Success 5・Product 5・Sales 3・Business Operations 2・Partnerships 2・Design 1・RevOps 1）。行は 960×60px・部門ごとに1つの縁の箱・先頭の行だけ角 8px・場所の札は全部「REMOTE, …」（GLOBAL 40・AMER 14・APAC 9・EMEA 6 ほか）。詳細と応募は jobs.ashbyhq.com。**給与・選考の段・絞り込み・検索・部門の件数は無い**。
- **事業（/database）**：ヘッダーの下に同じ層の製品の横タブ6（Database・Auth・Storage・Edge Functions・Compute・Realtime、53px・14px・今のページは濃い字＋下に1px の線）→ h1「Postgres / without the hassle」（2行目 #696969）→ 列7（id int8・created_at timestamptz…）・13行以上の表の編集の画面を HTML で → 機能 → Table Editor → SQL Editor（sql-editor.png 576KB）→ API → テンプレート。
- **ブログ**：最新1件を大きく＋次の2件 → 分類7（All・Product・Company・Postgres・Developers・Engineering・Launch Week）は /blog/categories/company などへ移るリンク（件数なし）＋検索＋行／格子の切り替え。行 56px に著者の顔・分類の札（9px／大文字）・日付「11 Dec 2026」。札 47（Company 41）、ページ送りなし。**検索は分類をまたぎ（Company を選んだまま PRODUCT の記事が出る）、0件は空白だけ**。
- **データ**：トップは JSON-LD 9種（Organization＝legalName Supabase Pte. Ltd.・PostalAddress Singapore・ContactPoint・sameAs 7／WebSite／SoftwareApplication／Service 7／OfferCatalog・Offer 6）。/company・/careers・/blog は BreadcrumbList だけ、/database は 0。/careers に JobPosting なし。トップは区画の題が h3 で札の題が h2、/careers は数字5つが h2。
- **配色**：色は oklch の変数（無彩色の色相 337.5・緑の色相 157.5）。地 #fdfdfd・札 #fff・字 #030303（20.3:1）・本文と説明 #696969（**5.4:1、本文の 100% が灰**）・ナビ #525252（7.7:1）・薄い字 #a0a0a0（31要素、2.57:1）・ボタン #0e7e4e（白い字 #fafcfb で 4.96:1）・brand #3ecf8e は線と絵だけ（字には使わない）。縁は字の色の 8.1%。
- **文字**：Manrope（見出し 500／600）・Inter（本文 450）・Source Code Pro（群名とコード）を next/font の可変で。段 46（h1・careers h2）／34（区画の題・careers の数字、−1px）／28（about の数字）／16（札の題・本文）／15（板の項目）／13（ナビ）／12（群名・説明）／9px（ブログの札）。SP は h1 34px・careers h2 28px。和文の指定なし。
- **動き**：ボタンは background-color・color・scale を .2s cubic-bezier(.22,1,.36,1)、押すと scale .97（motion-safe）。ナビは .15s cubic-bezier(.4,0,.2,1)。声の marquee 35s・marquee-reverse 30s（translate だけ・読み込み直後は paused）、点の pulse 600ms、Open source の区画は SVG の四角 2,880個に fadeIn .4s。keyframes 94、reduce の指定 15か所。
- **重さ（PC/SP、measure.js）**：top 7.49/7.32MB・company **11.37**/11.32・database 7.77/7.52・careers 6.90/6.47・blog 6.73/4.94。/company は古い作り（pages ルーター）で、見えたリンクの _next/data（database.json 418KB・pricing.json 402KB・index.json 379KB・auth.json 368KB）を先読みする。**/careers の HTML 1,399KB は、画面に出さない求人76件の本文を持つため**。計測は自社のサブドメイン ss.supabase.com を通した gtag 470KB＋GTM 401KB（転送 272KB）を全ページ。CSS は Tailwind の1本 504KB。

## 真似る型（LayerX・Mistral AI・Linear・Mercury・Runway・Clay・Resend・Oxide・PostHog・Attio・Ramp・Railway・Raycast・Vercel・Cursor・Fly.io・Supabase の17で確かめた）
- 会社サイトは「志・事業の地図・ニュース・連絡先」に絞り、事業は1ページ（LayerX：アンカー、Mistral：/products/ のタイル5枚・2,344px、Linear：トップの柱4本＋柱ごとのページ、Runway：トップの3製品の3列＋製品ごとのページ）で並べ、プロダクトの本体と採用の応募は外へ渡す（LayerX：別ドメインと外部ATS、Mistral：Ashby、Linear：募集の詳細は自サイト・Apply だけ Ashby、Runway：Ashby と Google フォーム）。
- ヘッダーの右端に、目立つ形の行動を置く（LayerX：Join Us の丸いボタン、Mistral：黒の Login と Get in touch、Linear：#e5e5e6 の Sign up）。ヘッダーは隠さない（Mistral 48px、Linear 73px・blur(20px)・下線 白8%、Runway 68px・白95%＋blur(12px)、上の告知の帯 48px だけ送ると流れる）。下がり窓は、項目が8つ以下なら1列の小さな窓（LayerX 5項目、Mistral 1行 57px）、段階と1語の項目が混ざるなら1枚の板（Linear：860px に2行4つ＋1語4つ＋「New と最新の更新」の行、opacity と scale(.98→1) .16s、大きさの替わり .22s）。
- トップは1文で始め、数字の帯を置かない（LayerX：h1 60px、Mistral：96px の1文＋最新の1件、Linear：h1 64px＋1文＋「New Loops →」、Runway：動画の上に h1 56px＋1文 16px＋ボタン1つ）。1文は h1 にし、最初から見える状態で HTML に置く（Mistral は aria-hidden の p、Linear は JS を待って 6.4〜8.2 秒見えない）。
- トップの見本は架空の1件を全区画に通す（Linear：課題 DRV-8852 と同じ架空のアプリが、会話→課題→計画→エージェント→差分まで続く）。
- 事業は対の文か2色の文で書く（Mistral：「We make the models. You keep them.」×4、Linear：h2 の主の1文を #f7f8f8・続きを #8a8f98）。左に貼りつく目次（226×52px・top 44px）で今どこかを見せる（Mistral）。
- 更新の速さは日付つきの変更履歴で見せる（Linear：トップに4件、点と線、URL に日付 `/changelog/2026-10-22-…`）。題と日付は1か所から出す（Linear はトップと一覧で食い違った）。
- ニュースの絞り込みは URL に組み合わせを残す（LayerX：?category=…&year=…&sort=…、Mistral：?categories=a,b&search=x、Linear：/now/team のパス、Runway：/news/research のパス。ただしページ番号・格子／行は残らない）。件数が数百までなら全部持って手元で絞るか先読みする（Mistral 92件・57〜70ms・0KB、Linear 先読み済みで 62〜140ms・0KB。LayerX は読み直しで +1.3MB）。どれも分類の件数は出していないので、作るときは足す。
- 相談のフォームの前で用件を振り分ける（LayerX：リンク5つ、Mistral：4つ、Linear：Sales・Support・メールの3つ＋資料4つ、営業は4欄）。3つとも採用の振り分けが無かったので、作るときは採用を足す。
- 色・文字の段・速さを CSS 変数のトークンで持ち、会社・採用・ニュースを製品と同じ部品で組む（Mistral：光・闇・反転の3組、Linear：地4段・文字4段・見出し9段・速さ2つ）。文字の4段目は 4.5:1 まで上げる（Linear #62666d は 3.45:1）。
- 採用の福利は組に分けて数字で書き、選考は職の系統ごとに段の数を書く（Mistral：福利3組、選考 4段と3段。Linear：有給5週・育休4か月・4年ごとに1か月。Mercury：育休 12週以上・$600。Runway：15日・16週・$600×2・$250／月・3%・$500）。募集は部署の見出しと 72px の行で並べる（Linear）が、件数と絞り込みを足す。
- 人の多さは名前の量で見せる（Linear：写真8人＋名前173人＋出資者22人）。数字で書くなら会社概要の表の上に「いつの値か」を添える。

- ▾ は押して開く全幅の板にし、列ごとに「大きな1項目＋1文＋小さな項目」、下の行に別の客の入口を置く（Mercury：列 415px×3・下に Personal Banking →、Linear：860px の板に段階4つ＋1語4つ＋「New」の行、Runway：板の上に題 24px＋1文、群の名前 12px、項目は名前 16px＋説明 13px、下に利用者の帯。開くとほかの項目 .5・後ろを黒20%＋blur(4px)）。Esc で閉じてボタンへ戻す（Runway はホバーだけで、Enter は行き先へ移ってしまう）。
- ヘッダーは隠さず、下の区画の地の色に .5s で合わせる（Mercury：透明 → #171721 → #f6f5f2 → #fbfcfd、`cubic-bezier(0,0,.6,1)`）。
- 最初の画面は1文＋メール欄つきのボタン1つ（Mercury：Open account。Launch demo は2つ目）。製品は左の開閉4項目と右の画面の組で見せる（Mercury：開いた項目に点、右の動画が替わる）。
- 規模の数字はニュースの題にし、記事へつなぐ（Mercury：「$1B in annualized revenue and 4+ years profitable」「$5.2B valuation」）。題の数字と記事の日付をそろえる。
- 決まりの断り（銀行でない・計量の検定でない など）は最初の画面の下に1行、条件は上付きの番号で最後の脚注へ（Mercury：sticky の帯・脚注18個）。字は 14px 以上（Mercury は 12px／SP 10px で inspect の FAIL）。
- reduce では、スクロールで送る動画を最後の絵で止め、sticky の箱を外す（Mercury：`motion-safe:sticky`、6.38秒で停止）。

- 1つのモデルから製品が分かれるときは、トップで3製品を同じ順の部品（題 24px → 写真 461×259 → 1文 24px → 説明 14px → ボタン3つ）で並べ、上に「同じモデルの上に」の h2 56px を1文（Runway）。研究は濃い帯に1段落と3行で、事業の区画と分ける（Runway）。
- 問い合わせの前置きに返事までの日数を1文で書き、使う人数と使い道を select で聞く（Runway：「two business days」、人数 5段・使い道 6つ）。

- メガメニューの板の幅は列の数で決め、上辺の尾を開いた項目の真下に動かす（Clay：Product 4列 1,219px・Company 3列 約990px、尾 25×9px）。ホバーと押すの両方で開き、Esc で閉じて押した項目へ戻す（Clay。Runway の「ホバーだけ」の直し）。
- 事業の柱が4つまでなら、柱ごとに「濃い字・差し色・淡い地」の3色の組を当て、部品の順はそろえる（Clay：Data #395afa・Agents #b53d0a・Orchestration #808000・Activation #cc089e）。差し色のボタンの白字を組ごとに 4.5:1 まで測る（Clay の #808000 は 4.20:1）。
- 会社の数字は Press か About に「大きな数＋何の数かの1文」の札で（Clay：2017＋創業者と場所、500+＋部署）。時点を添え、ほかのページの数とそろえる（Clay：500K + と 17k が食い違う）。
- 沿革は月ごとの棒と時期の括弧で（Clay：1年12本・括弧4つ・等幅 12px）。今月で止める。
- 会社のページの最初の行動を採用にする（Clay：About の h1 の下が「Explore open roles」）。拠点はタブにして、住所・時刻帯を拠点ごとに（Clay は3つとも NY の住所）。

- 最初の画面の近くの一言を、見る人の端末の時刻で替え、色と絵を組で替える。JS の前は時刻の入らない文を HTML に置く（Resend：土日・平日 12時前・18時前・それ以降の4つ、グラデーション4組と動画4本、JS の前は「in minutes」）。
- 会社の▾の板は「文字の項目＋考え方のページへの絵つきの札」に分ける（Resend：Company▾ に5項目＋Handbook・Philosophy の札 256×83px）。板の幅は項目ごとに替え、大きさの替わりを .35s で動かす（Resend 559／482／540px）。
- 価値観は、書いた人・アドレス・日付つきの手紙として並べる（Resend の About：4通・3人＋1人・2022年12月〜2023年5月）。
- 製品が API や CLI なら、応募も同じ使い方で受ける（Resend：Apply via UI／CLI／API）。福利の札に適用範囲を付ける（Global 6・US-only 3）。新しく入った人をニュースの列にする（Blog「Humans behind Resend」）。

- ▾の板に、その日の中身を入れる（Oxide：Resources▾ に公開の設計文書2件と FAQ Friday の最新2件の日付、Company▾ に次の催しの札と媒体名つきの報道2件、Podcasts▾ に最新3回。Linear の「New と最新の更新」の行も同じ。rules.md 46）。終わった催しは札から外す（Oxide は会期の過ぎた催しが残った）。
- 給与を全員同じ1つの数で書けるなら、福利の欄と求人の詳細の頭の2か所に出す（Oxide：$275,000 USD・住む場所で変えない・営業の例外も同じ文に）。選考は段の図と期間の札、迷う所は FAQ で先に答える（Oxide：4段・EST TIME・18問。LLM で書いてよいか・人が読むか・再応募）。期間は1つの値から出す（Oxide は 3-6 と 4-6 で食い違った）。
- 求人の詳細に「応募の前にしてほしいこと」（触る道具・読む文書・聴く回）と、全員同じ資料の問いを置く（Oxide）。求人を Atom のフィードで配る（Oxide /careers/feed）。
- 製品の図に「FIG. 番号」と札・引き出し線を付け、製品の画面を動く見本にして、同じ架空の名前を問い合わせの欄の例まで通す（Oxide：FIG. 1 ラック・FIG. 2 管理画面・「Maze War」）。SP では 3D を読まず画像に（Oxide：PC 5.15MB → SP 3.28MB）。
- 考え方は層に分け、層ごとに「それが何か」を1文で定義する（Oxide：Mission 1・Principles 3＝制約・Values 15＝ぶつかり合う目標）。

- ナビの帯を窓の外に置き、スクロールは窓の中だけにすると、帯を隠す・出すを考えなくてよい（PostHog：タスクバー 40px・static、窓の中だけ 6,390px）。▾の板は幅・行の高さ・字の大きさを全部の▾でそろえ、群の名前と線で区切る（PostHog：220px・25px・13px）。
- 会社のページを代表の一人称の手紙にし、頭の行に「誰の机から」・役職・アカウントを置く（PostHog の about）。役職は1つの書き方に（PostHog は Co-founder と Co-CEO）。
- 採用は一覧｜詳細｜チームを1画面に並べ、検索の0件に何で探したかを返す（PostHog：4群9職・332ms・「No roles found matching …」）。給与は計算機にし、基準額×段階×幅の式まで見せる（PostHog：$189,000 × 1 × 0.95〜1.04）。選考に有給の試しの1日を入れ、求人の詳細では1段目に「いまここ」（PostHog：SuperDay $1,000）。応募フォームに、その仕事で実際に来る問いを入れる（PostHog：サポートの問い3つ）。

- ▾の板は1枚を使い回し、列の数で幅を替える。会社の用事は板の最後の灰の地の群に集める（Attio：Platform 4列 1,064px ⇄ Resources 2列 536px、.15s (.65,0,.35,1)、Company 群に Changelog・Announcements・Engineering blog・Careers。Clay・Resend の「幅の替わる板」と同じ考え）。ただし会社情報もこの群に入れる（Attio はフッターだけ。rules.md 55）。
- 帯とヘッダーを1つの sticky にして隠さない（Attio：48＋68＝116px、白95%）。最初の画面は h1 の短い1文＋灰の1文 18px＋製品の画面（Attio：架空の商談に問いが打ち込まれる）。
- 会社の数は「何の数」を上・数を下にして3つまで（Attio：16px 灰／56px/600）。時点を添え、トップ・採用の数とそろえる（Attio はそろっていない。rules.md 30）。
- 沿革・流れは [01] の番号つきの段にし、読んでいる段だけ濃く、左の線で今どこかを見せる（Attio：About の5段、トップの5段のタブ 348px が top:116px で貼りつく）。薄い段は 3:1 以上（Attio #a4adba は 2.27:1）。
- 求人は場所×チーム×検索を URL に残し、群の名前に [件数]、0件に「どの条件で0件か」と Clear filters（Attio：?location=&team=&q=・125ms・「Engineering [9]」）。合計は画面にも出す（Attio は aria-live の sr-only だけ）。
- ブログの分類に [件数] を付けて ?category= に残す（Attio：All articles [36]＝6分類の合計）。資金の総額は記事の合計と合わせる（Attio：$7.7m＋$23.5m＋$33m＋$52m＝About の $116M）。

- 題の下に、会社の今の値を1つ置き、読み込むたびに新しい値にする（Ramp：「US CORPORATE PAYMENTS PROCESSED BY RAMP: 1.0288548%」10px のラベル＋札、NumberFlow、ページの中では動かさない）。最初の画面の下端に、名前つきの数を6つ並べて流す高さ 40px の帯（Ramp：AGENTS AT WORK TODAY）。帯はホバーで止め、reduce では止めて横に送れるようにする（Ramp は止まらない）。
- ▾の板は「群の名前＋40px のアイコン地＋名前と1行の説明」の3列と、右の灰の地の Featured 1つ（Ramp：Products▾ 6群×3、項目 56px）。説明の灰は 4.5:1 まで上げる（Ramp は 4.29:1）。会社情報と採用は▾の「会社」の群の先頭に（Ramp はフッターと Resources▾ の奥。rules.md 55）。
- 同じ数は全部のページで同じ値（Ramp：85,000 を4か所）。言い方もそろえ、時点を添える（Ramp は「Hours saved」と「Hours eliminated」、時点なし）。
- 採用の人の札は「名前の札＋その人がしたことの1文（数つき）」にし、真ん中の札だけ大きく（Ramp：「Manages $55M in marketing spend at age 23」28/32px）。求人は15チームの開閉に件数＋チーム・場所・検索の3つ（Ramp：185件）。合計を画面に出す（Ramp は出さない。Attio と同じ穴）。
- 報道の一覧は1つのデータから About と Press の両方へ出す（Ramp：About の6枚が 2025年6月で止まり、Press の5件と重ならない）。

- 会社▾の板の半分を採用にし、件数の札と最新3職を並べる（Railway：Company▾ 540px の左 260×288px に「Careers 16」と灰の札3つ。Oxide・Linear の「板にその日の中身」と同じ考え。rules.md 46）。件数は一覧と同じデータから数え、札の字は 4.5:1 に（Railway は 16 と 17 で食い違い、#853bce は #000 で 3.51:1）。
- 製品の画面を絵でなく HTML で組み、最初の画面でタブを約6秒ごとに送り、トップの章を「色の札＋2行の h2＋1文＋Learn more＋画面＋3項目」の同じ順で並べて、左のレールの駅でつなぐ（Railway：タブ5・章5・駅5）。止めるボタンを足し、reduce では最初から止める（Railway は止まらない）。
- 規模の数は1つだけ、h2 の文の中で数える（Railway：「263.8M+ deploys per month (and counting)」40px）。HTML には本物の値を置く（Railway は「0+」）。
- 会社のページに全員の札を置き、最後を空き札にして採用へ（Railway：48人＋「Could be you?」、出資者18人も人で）。人数と国の数を採用の1文と合わせる（Railway は合っていた）。
- 求人の詳細と応募を自サイトに持ち、選考を全段と面接の分の内訳で書き、課題は自社の製品で作らせる（Railway：3段・60分を4つに・GQL API で作って Railway に出す・応募4欄）。給与の数と required を足す。
- 更新は週刊の号数で積み、h1 に号数（Railway：「Weekly product updates since 2021」・「Changelog #0319」・RSS）。分類と件数を足す。
- 製品の世界の言葉で会社と採用を語る（Railway：train crew・wagon of the train・Priority Boarding・Central Station）。

- 製品のページが10前後で、各ページが1つの製品なら、▾ を持たず平らな項目を浮く板1枚に並べ、右端に Log in と行動のボタン（Raycast：1204×76px・角 16px・blur(5px)・9項目＋Download）。ただし採用と会社は板の中か右端に1つ置く（Raycast はフッターだけ。rules.md 55・58）。
- 最初の画面のボタンの真下に、押す前に知りたい条件を等幅 12px の注で1〜2行（Raycast：「macOS Tahoe and Apple Silicon required」「Install via Homebrew | Download V1」。Mercury の断り書きと同じ置き場所）。
- 価値は製品の道具の形（キー・スイッチ）に4つ載せ、1つを数字にする（Raycast：キー 80×81px に Fast・Ergonomic・Personal・Reliable 99.8%）。押せそうに見える物は押せるようにする（Raycast は押しても変わらない）。
- 採用の数字は会社らしい4つ（人・国・ペット・リモート）を 40px で並べ、本文でも同じ数を使い、人数と同じ数の顔の札を代表も同じ列で並べる（Raycast：39・17・33・100%、頭文字 39個。Railway の 48人と同じ。rules.md 70）。
- 沿革は年の目盛りの物差しにし、点を押すと下の札1枚が替わる（Raycast：17件・札 240×118px）。Clay の月ごとの棒、Attio の [01] の段と並ぶ選択肢。
- 選考は段ごとに「何をするか」と「準備のこつ」の2文（Raycast：7段。課題の間は Slack のチャンネルを使う、スライドは要らない）。募集0件でも区画を消さず、宛先を1つ（Raycast：mailto:jobs@）。h1 の下のボタンは件数で言葉を替える（Raycast は0件でも「See open positions」）。
- 長い採用ページには、左に fixed の章の目次を置き、今の章だけ色を替える（Raycast：54×272px・8本の線・#ff6363）。線だけにするなら aria-label を付ける。

- 色を灰色の段のトークンと黒白に絞り、ほかの色は「新しい」の札とフォーカスの輪の2か所だけにする（Vercel：gray-1000 349・background-100 166・gray-900 134 回、青は New #0068d6 と輪 #0072f5）。見出しの字間は大きさに比例させる（Vercel：64px -6%・32px -4%・20px -2%・16px 0）。
- 全幅の板は 250px 前後の列を3つ、群名 14px の灰色＋項目 20px にし、0 秒で開いて下に 50% の幕を掛ける。Enter で最初の項目、Esc でボタンへ（Vercel：Products 19項目・277px、Resources 15項目・213px）。
- 使い道の区画は「顧客を主語にした数の1文」と「顧客の画面」を組にして、左右を区画ごとに入れ替える。1文は主語と数までを濃い字、残りを灰色に（Vercel：Notion・Zapier・Mintlify の3区画、24px #171717／#4d4d4d）。
- 採用の2軸（場所・部門）はリンクの札にして URL に残し、求人の詳細の下に同じページの応募フォームと JobPosting を置く（Vercel：?location=・?function=、82件、応募 17項目）。札に件数を足し、都市は国の行の下に必ず親を置く（Vercel は件数なし・London の親が無い）。

- 色は字の色1つを透明度で段にし（Cursor：#26251e の 100・60・40・10%）、差し色は「→」のリンクの1種類だけにする（Cursor：#f54e00）。差し色の字は 4.5:1 を越える濃さに（Cursor は 3.28:1）。太さを1つ（400）にして、大きさの段と字間（大きいほど詰める：72px -.03em〜14px +.01em）で差をつける（Cursor）。灰色の段で組む Vercel と同じく、色に頼らない。
- 下がり窓は、項目が8つ以下なら項目の真下の小さな箱にし、項目の数で列を変える（Cursor：158px の1列・296px の2列、#f2f1ed、.14s で -.4rem から下りる。LayerX・Mistral の1列の窓と同じ型）。
- 会社の歴史が浅い会社は、分野の歴史の年表を置き、最後の行を「あなた」にして採用へつなぐ（Cursor：/future の 23行、2026 You → Join us）。ただし会社概要の表は別に置く（Cursor は無く、foundingDate が JSON-LD だけ）。
- 変更履歴の札4つ（日付＋題）を、トップ・製品・ブログに同じ形で置く（Cursor：3ページとも同じ4枚。Linear のトップの変更履歴と同じ考え）。営業の入口は来た場所を URL に残す（Cursor：?source=navbar・?source=hero_request_demo）。

- 1人の描き手の手描きの絵を、最初の画面・用途の札・事業のページの終わり・ブログの札まで同じ線と色の組で通す（Fly.io：/about に Illustrator として載る1人、紫・珊瑚・青緑）。Railway の「列車の世界の言葉」、PostHog の OS の画面と並ぶ「1つの世界」の作り方。
- メガメニューは、群名つきの3列（題 15px＋説明 14.5px の2行）と、説明なしの短い項目を縦線で分けた4列目にする（Fly.io：Products 1150×400px・4群 15項目・群名 12px .08em 大文字）。ホバーだけで開くなら、押す・↓キーでも開くようにする（Fly.io は aria-expanded なし）。
- 会社の数字は2つだけ、顧客のロゴの格子と声の間に、見出しの書体で置く（Fly.io：1.6M+／53%、48px #6d28d9、縦の罫）。Railway の「1つを h2 の文の中で」と並ぶ選択肢。
- 求人の詳細に、給与の幅・選考の段ごとの時間と合計・その仕事の大変なことを書く（Fly.io：$180,000〜$225,000、約5時間＝書く → 課題 2〜3時間 → 電話 15〜20分 → 一緒に 2時間 → CEO 30分、「We don’t want to sell you a bill of goods」の4項目）。Oxide の全員同じ給与・Railway の分の内訳と同じ考え。
- 事業のページは、仕組みをタブ4つ（パネルごとに開閉）→ 用途 3 → 料金の札 3 → FAQ の順にする（Fly.io /machines/）。
- 字の色は灰色を使わず、地の色相と同じ1色相で明るさの段にする（Fly.io：#22183c 15.8:1 → #42385f 10.7:1 → #5b4f78 7.4:1 → #6d5f8f 5.7:1）。Cursor の透明度の段と並ぶ選択肢。

- 求人の合計の件数を、開発者・会社の▾の板の項目と、採用ページの最初のボタンの2か所に、同じ1つの数から出す（Supabase：Developers▾ の「Careers (76)」と /careers の「Open positions (76)」、一覧の行も 76。Railway の「Careers 16」の札と同じ考え。rules.md 83）。ボタンは一覧へ飛ばす。
- ▾の板の群名を等幅の小さな大文字（Source Code Pro 12px／600・字間 1.2px）にし、項目は 40px のアイコン地＋題 15px＋説明 12px、右の列は札（顧客の事例1・比べるページ3・最新の記事2・移行2）にする（Supabase：Product 486.5px・Developers 約302px・Solutions 約328px）。
- 事業のページの上に、同じ層の製品の横タブを 53px で置き、今のページだけ濃い字と下の線にする（Supabase /database：6つ）。製品の画面は画像でなく HTML の表で、列の型まで見せる（Supabase：int8・timestamptz・text・bool、NULL は斜体の灰）。
- 認証の名前と状態を、全ページのフッターの直上に1行の帯で置く（Supabase：SOC2 Type 2 Certified・HIPAA Compliant・ISO 27001 Certified＋More on Security）。
- 会社のページと採用のページで数字の組み方を変える：使う人の数は 28px・縦の罫・上にアイコンで4つ、働く人の数は 34px・−1px・上に緑 100×2px の線で5つ（Supabase /company と /careers）。時点とヘッダーの数（星 116.6K）との書き方はそろえる（Supabase はそろっていない。rules.md 30）。
- SP のメニューは、上に群を選ぶ欄、下に行動のボタン2つを固定し、群を替えると中の項目だけ替える（Supabase の Main menu）。

## 反面教師
- 会社概要に規模の数字（社員数・資本金）が無く、導入社数が本文に埋もれる（LayerX）。数字は会社概要かトップに置く。
- 見出しを1文字ずつ span に分けて動かし、読み上げで切れて見える。PC 用と SP 用の見出しを二重に置く（LayerX）。
- 絞り込み1回でページ全体を読み直す（SP で1回最大 +1.3MB）。文字だけのページでも約1MBの共通JSを読む（LayerX）。
- トップのニュース枠が同じ事業の外部記事で埋まり、会社の重要なお知らせがトップに出ない（LayerX、2026-10-24時点）。
- トップに h1 が無く、1文が aria-hidden（Mistral）。読み上げの最初の見出しが3つ目の区画になる。
- 採用への入口がトップの本文・フッター・相談の振り分けに無く、採用ページに募集の件数も出ない（Mistral：下がり窓の1項目だけ、Ashby に 226件）。
- 会社ページに会社概要の表が無く、社員数は採用ページ、所在地は JSON-LD にだけ（Mistral）。
- reduce でも積み木が落ち、タブが10秒で回り、ロゴが流れる（Mistral）。同意の窓 1.45MB と GTM 1.0MB を全ページで最初に読む（Mistral）。
- フッターの「Privacy choices」の href が `/javascript:openAxeptioCookies()/` で 404（Mistral）。
- h1 を JS の演出に預け、計測環境で 6.4〜8.2 秒（reduce でも 6.45 秒）見えない（Linear）。
- 採用がヘッダーに無く（Resources▾ の2番目）、トップの本文・Contact にも無い。23件の募集に件数・絞り込みが無い（Linear）。
- 同じ数・題・日付が場所で違う：40,000社と 25,000社、変更履歴の題2つ、SEP 10 と September 14（Linear）。
- `prefers-reduced-motion:reduced` の書き間違いで reduce の1行が効かない。JSON-LD・`<time>` が全ページで 0。見えたリンクを全部先読みし、トップで 42本・1,148KB（Linear）。
- 採用はヘッダーの About▾ の3番目（14px）とフッターだけ、トップの本文に無い。77件・部署15に件数・絞り込みが無い（Mercury）。
- ブログの一覧の札に日付が無く、記事にも `<time>` が無い。脚注と断り書きが 12px／SP 10px（Mercury）。
- 会社ページに会社概要の表・沿革・創業者が無く JSON-LD にだけ。「1,000+」と「1000+」、会社ページの賞が 2023年のまま（Mercury）。
- 先読みとタグで重い：blog の先読み 92本 18,435KB、Topics▾ を開くだけで +1,829KB、タグ約30ホスト（Mercury）。書体が全部 `font-display: optional`＋`local(Arial)` で、Arial の無い端末では既定の書体になる（Mercury）。
- メガメニューがホバーだけで、項目が行き先の a なので Enter で移ってしまい、キーボードでは板の20本に届かない。採用は Resources の板の3列目とフッターだけ（Runway）。
- 53件の募集を部門名（div）の下に並べるだけで、件数・絞り込みが無い。4件は Google フォーム（Runway）。
- 画面に無い PNG 2枚 8.9MB を全ページで preload、/careers の写真 7,008px・11,425KB を 536px に、ニュースの 422px の枠に 2MB 前後の PNG（Runway）。
- 利用者の数が3通り（60m+／60M+／65M+）、社名が JSON-LD と画面で2通り、/about の研究が 2023〜2025 のまま（Runway）。
- 選んでいない分類・タブを opacity .3〜.4 で 1.71〜2.68:1、ページ番号と並べ方が URL に残らず、0件の文が無い（Runway）。
- ナビの HTML に下書きの文が 40か所（「Link long form description will go in this slot here.」）、説明文の使い回し4項目、トップのボタン27個の名前が「text」、テストの人名が19回（Clay）。
- Careers の拠点の札が3つとも NY の住所、ロンドンの時刻帯が EST。Press の外の記事 19件に日付が無い。年表が 2027 年まで（Clay）。
- Careers 74.25MB（写真 731枚、avif 40.7MB）、チャットの JS 1.6MB を全ページで最初に読む。顧客の数字の下の語 9.6px、SP の Careers 本文 13.05px、札 2.59〜3.57:1。reduce は CSS 1行で、最初の画面の動画は止まらない（Clay）。
- 採用がトップの本文に無く、/careers のタブに件数が無い。1つの職を地域ごとに2行にして 13行のうち12行が6職の重なり。給与は詳細の本文にだけ、JobPosting 0（Resend）。
- Careers の「声」が6つとも顧客の会社で、社員の声が無い。規模の数（50人・15か国）が募集の詳細の本文にだけで、About に無い（Resend）。
- 同じ Tailwind の CSS を2つのビルドで全ページに読み（511KB＋508KB、規則 3,782 が重なる）、会社・採用のページでも端末の指紋 246KB と録画 210KB を読む（Resend）。
- 会社概要が無く /about が考え方のページへ 301、設立・所在地・人数は5ページに無く JSON-LD も 0。採用は Company▾ の3番目でトップの本文に無く、19件に件数・絞り込みなし。考え方のページに h1 が無く空の h3 が15（Oxide）。
- 選考の期間が段の図「3-6 WEEKS」と FAQ「4-6 weeks」で2通り。問い合わせと応募の欄に label のつながりが無く、問い合わせは required 0・autocomplete="off"（Oxide）。
- 13px 未満の字が PC 28%・SP 30%、選んでいない端末のタブ 1.63:1、reduce でもロゴの帯・カーソル・3D が動く。ブログの送りが URL に残らず、送りのボタンに名前が無い（Oxide）。
- 選んだ求人もブログの分類も URL に残らず、読み直すと最初に戻る。「11 team members」と一覧の9職、ピザの調査の56班と班の一覧55（PostHog）。
- 会社概要の表が無く、所在地は JSON-LD だけ、人数・売上は採用のページだけ。給与の幅を出しているのに JobPosting 0（PostHog）。
- ブログの日付 1.84:1・最初の1本に年なし・`<time>` 0、窓の □ × に名前なし、products の送りが reduce でも5秒ごと。HTML に毎ページ CSS 994KB を埋め、全ページでドキュメントの全 slug の JSON 764KB を読む（PostHog）。
- 顧客の数がトップ 30,000+・About 35,000+、人の数が Careers 190+・About 200+、代表の肩書きが About「Founder and CEO」・ブログ「CEO & Co-founder」（Attio）。
- About がヘッダーの板に無くフッターだけ、会社概要の表・設立年・所在地が無く、JSON-LD もトップの Organization（住所なし）だけ。採用がトップの本文に無い（Attio）。
- ブログの日付「OCT '26」に日が無く #a4adba で 2.27:1、分類と沿革の段の選んだ印が色だけ、トップに h1 が2つ・ブログに0（Attio）。
- recaptcha__ja.js 846KB をメールの欄ごとに3回、先読み 約1.1MB、Intercom を全ページで最初に読み、どのページも 14〜20MB（Attio）。
- 会社情報・採用・報道がヘッダーに無く（About はフッター、Careers・Newsroom は Resources▾ の3列目）、About に会社概要の表も無い（Ramp）。careers の h1 が sr-only で、見える大きな題は見出しでない（Ramp）。
- reduce の CSS を17か所持ちながら、最初の画面の動画は reduce でも流れる。日程のチャット（Chili Piper 2,206KB）を全ページで押す前から読み、dotLottie の wasm 1,771KB を2回読む（Ramp）。
- 件数を2か所に別々に持ち、▾の板と一覧で食い違う（Railway：16 と 17）。SP のメニューで1項目目がロゴの行の下に隠れる（Railway：Product）。数え上げの数を HTML で 0 にする（Railway：「0+ deploys per month」、React の error #418）。
- 会社・採用・Press・問い合わせがフッターの Company の群（66本のうち10本）にだけあり、トップから採用まで 16,000px。/about は 404 で、会社の説明は Press Kit の1段落、会社概要の表・所在地・設立は画面にも JSON-LD にも無い（Raycast）。
- SP のメニューの三本線が div（role・aria なし・tabIndex −1）で、Tab で届かず Esc で閉じない（Raycast）。
- ブログの先頭に期限の過ぎた割引（「Expires Dec 1st 2026」を 12-15 に）、採用の本文に「shipped 37 releases in 2021」、募集0件なのに h1 の下は「See open positions」（Raycast）。
- ブログの分類に件数・aria-current が無く、足すと 34 で All の31と合わない。見た目の「Blog」48px が p で、h1 は 15px の「All Posts」（Raycast）。
- 下まで送ると、画面に出ない 1720px の PNG 12枚・12,327KB を会社・事業・採用・ブログの全ページで読む。reduce でも開いて20の動きが走る（Raycast）。
- 会社の事実（創業日・創業者・住所）を JSON-LD にだけ置き、About にも年・人数・拠点を1つも出さない（Vercel：foundingDate 2015-11-04・Covina, CA は Organization だけ。rules.md 29）。
- 求人の JobPosting の働き方が本文と食い違う（Vercel：本文「Berlin では週3日の出社」に jobLocationType TELECOMMUTE）。給与の額も無い（rules.md 37 の反対の例）。
- ブログの札の分類が絞り込みのピルに無い（Vercel：最初の15本のうち7本が General、ピル9つに General なし）。日付に年が無い（「16 December」）。
- 長い一覧のリンクを全部先読みする（Vercel：採用 82行を送ると RSC 30,096KB、ページ 35.38MB）。SVG の <animate> は CSS の reduce が効かない（Vercel：採用の線 24本が reduce でも動く）。
- 会社のページが無く、/company・/about が 404 の画面を状態 200 で返す。設立・所在・人数・代表が画面に無く、JSON-LD の foundingDate「2023」だけ（Cursor）。
- 採用が 0件なのに、選ぶ物の無い絞り込み2つを残し、次の時期も窓口も書かない。トップと /future の「加わる」「Join us」がそこに着く（Cursor：「No open positions at this time.」1行）。
- ブログの分類のリンクが英語の分類と訳した分類で二重になり（11本のうち4語）、札の分類の字（「会社名」「リサーチ」）も一覧と揃わない（Cursor。rules.md 76）。
- 最初の 900px を告知に使い、事業の一文が2画面目（y=1,012px）。和文の書体を指定しておらず端末任せ、SP の本文 15px。どのページも計測・テスト・同意の窓の 3.27MB を読み、GTM は自社のパスに通す（Cursor）。
- ブログの 220本を1ページに並べ、札に日付も分類も無い（Fly.io：PC 43,401px・SP 127,403px、いつの記事かは題の中の「October 16 ’26」でしか分からない）。Mercury のブログの札と同じ穴。
- いちばん押してほしいボタンを珊瑚 #f86d60 に白い字で 2.86:1（Fly.io の Sign Up・Start free）。新旧2世代の作りが混ざり、ボタンの色（珊瑚と violet）・板の説明・フッターの群がページで違う（Fly.io：/jobs/・/blog/ が古い作り）。
- 会社とチームのページでも決済の stripe.js 1,250KB と CSS 986KB を読む（Fly.io：top・about・machines）。会社のページにチームの顔しか無く、沿革・所在・代表の言葉が無い。About と Jobs がヘッダーに無い。/jobs/・/blog/ の JSON-LD 0（Fly.io）。
- 会社のページに会社概要が無く、Company はフッターだけ。法人名が JSON-LD（Supabase Pte. Ltd.）とフッター（© Supabase Inc）で2つ（Supabase、2026-12-31）。
- ブログの検索が選んだ分類をまたぎ（Company を選んだまま PRODUCT の記事が出る）、0件は空白だけで何も言わない（Supabase /blog）。
- 採用ページの HTML 1,399KB に、画面に出さない求人76件の本文を持つ。会社のページが見えたリンクの _next/data を先読みして 11.37MB（Supabase /careers・/company）。
- 求人76件に給与・選考の段・絞り込み・部門の件数が無い（Supabase /careers。Fly.io・Oxide・Railway は給与と選考を書いている）。
