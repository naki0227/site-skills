# 開発者向け（API、開発ツール、インフラ）

## この下位タイプで特に見ること
コードの見せ方、ドキュメントへの近さ、無料枠

## 見本の実測
### Resend https://resend.com/ — 2026-10-25
- **最初の画面**：h1「Email for developers」96px/行高96px/字間 -0.96px（見出しは serif の Domaine、h2 は ABCFavorit 56px/字間 -2.8px、本文は Inter 16/24）。背景 #000・文字 #f0f0f0・副文 #a1a4a5（18/27）。主「Get started」（/signup）と副「Documentation」（枠なしの文字）。ボタンは高48・角16・横20・枠2px（白5%）・transition 0.2s cubic-bezier(.4,0,.2,1)。右に黒い立方体の3D（Spline 2.7MB）。製品画面は最初の画面に無い。
- **製品の見せ方**：2画面目に「Integrate this weekend」。言語13個（60×56）→フレームワーク9個の2段タブで同じ送信コードを切り替え、行番号つき・14px/20px・等幅（Commit Mono）・コピーボタン。機能ページはエディタのメニューや分析を DOM のモックで見せる。
- **機能の並べ方**：機能別7本（Broadcasts・Audiences・Automations・Templates・Webhooks・Inbound・Dedicated IPs）。1機能は h1 → h2＋一文 → 画面 → API の呼び出し例（Create/Update/Send）→「Start sending this weekend」。
- **料金表**：Free $0（3,000通/月）／Pro $20（50,000通）／Scale $90（100,000通）／Custom の4枚（4列299px・角16・中央ぞろえ、価格 Inter 36/61.2）。上に「Transactional／Marketing」の切り替えと9段のスライダー（3,000〜3,000,000+）。動かすと合うプランだけ h3 内の「Recommended」（地 緑12%・字 緑83%・12px/600）が opacity 0→1（.2s cubic-bezier(.36,.66,.6,1)）、ほかのカードは opacity .4（ホバー .8、.15s）。SP（390px）では沈むカードを display:none にし、合うカードだけ残す。価格は Pro 50,000通 $20→100,000通 $35、Scale 200,000通 $160／500,000 $350／1,000,000 $650／1,500,000 $825／2,500,000 $1,150。Marketing は8段（1,000〜200,000+ 連絡先、Pro marketing $40〜$650）。目盛りは PC「3,000」、SP「3K」。従量課金（超過 $0.90/1,000通）とアドオン（Domains $20・Dedicated IPs $30・SSO $150）は表の外の別枠。比較表は6区分45行（10/5/13/10/6/1）を全部開いたまま。年払いは無く、FAQ 1問目で「月払いのみ」。FAQ 15問（角16・枠 #212629・地 #141517→ホバー #191b1e）に FAQPage。税・通貨の注記は無い。
- **事例と信頼**：一覧は絞り込み11（Featured・AI・Creators・Media・Developer Tools・Fintech・Healthcare・Open Source・SaaS・Studios・Travel）、ロゴだけの3列の大きなカード。詳細は /customers/<名前>。
- **ドキュメント**：別デザイン（明るい背景）。左に目次、右に「On this page」、上に Documentation／Guides／API Reference、検索（Ctrl K）、AI への質問欄、ページのコピーボタン。導入は「必要なもの2つ→言語別 Quickstart 14本」。
- **データと重さ**：PC で top 22.04MB / features 11.47MB / pricing 10.95MB / customers 10.74MB / docs 9.38MB。JS が各ページ 7.7〜10.5MB。構造化データは SoftwareApplication・Offer・BreadcrumbList、料金は FAQPage、ドキュメントは TechArticle。
- **配色**（2026-10-25 測り直し）：地 #000、面 #141517・#191b1e・#212629（gray-1〜3）、文字 #f0f0f0（18.43:1）と #a1a4a5（8.37:1）、枠は灰でなく半透明の青白 rgba(214,235,253,.19)（slate-6、トップで69要素）と rgba(217,237,254,.145)。CSS 6本（1,035KB）の色リテラル 2,937個・790種のうち上位は #fff 258・透明 242・#000 230。色相は #62ffb3（20回）など状態とモックだけ。コードの構文色は灰3段（#EBECED・#A0A0A0・#6C6C6C、予約語は 4.00:1）、行番号 #464A4D。
- **文字**：serif（Domaine）は h1 だけ（トップ 96/96・下層 76.8、SP 64/64）。h2 は ABC Favorit 56/67.2・字間 −2.8px（−.05em、SP 48）、料金の区分 36/46.8。見出しはすべて weight 400、白→白50%の斜めグラデーションで塗る。本文 Inter 18/27（リード）・16/24・14/20、コード Commit Mono 14/20。
- **動き**：既定 .15s cubic-bezier(.4,0,.2,1)、ボタン .2s で白90%に反転＋光る影3重。登場は 1s（文字 16px 上へ、3D は .7→1）。流れ続けるもの scroll-x 180s・disco 6s（選択中タブの縁）。reduce では流れを paused、登場を fade-in に差し替えるが、3D 2,758KB と動画5本の読み込みは減らない。:hover 851 に (hover:hover) 38。
- **重さの内訳**：トップ PC は JS 10,542KB・3D 2,758KB＋展開 2,733KB・動画 2,369KB。3D は SP では読まない（SP 15.59MB）。CSS 2本（512KB・515KB）が全ページで読まれ、規則 3,535 が重複。ドキュメントは RSC の先読みだけで 4,088KB。

### microCMS（株式会社microCMS、APIベースの日本製ヘッドレスCMS）https://microcms.io/ — 2026-10-28
- **最初の画面**：h1「コンテンツ管理をアップデートしよう」52px/700・行の高さ 1.4（SP 37.4px）で、「コンテンツ管理」だけ #563bff。一文 17px。ボタンの直前に「＼ クレジットカードの登録不要 ／」（#495057・中央）。主「無料ではじめる」550×61px（地 #2b2c30・角 5px、app.microcms.io/signup を target="_blank"）、副「ビジネス職向けページ」550×61px の枠（/for-business）を**縦に**積む。副は資料ではなく「役割で分ける入口」。右は管理画面の静止画（826×612px・477KB・fetchpriority なし）。実績「ご利用企業数17,000社以上・継続率99%」は最初の画面の下で、時点・数え方の注記なし。
- **製品の見せ方**：トップ・機能・料金・事例の4ページに `<pre>`・`<code>` が0。仕組みは h2「管理画面から入稿、APIで取得」の画像1枚（503KB）で言い、コードはドキュメント（document.microcms.io、Next.js の別サイト）とブログへ。Resend の「2画面目に13言語のコード欄」と正反対。
- **機能の並べ方**：機能別10本（エディタ・カスタムフィールド・コンテンツAPI…）。1ページ＝枠の札「microCMSの機能」→ h1 → 2文 → お問い合わせ（枠）＋無料ではじめる（塗り）→ 中身のカード（コンテンツAPI は GET・POST・PUT・PATCH・DELETE・認証APIキーの6枚、各カードの最後にドキュメントの「〜の設定方法」）→ ブログ記事8件。
- **料金表**：Hobby 0円・Team 4,900円〜・Business 75,000円〜・Enterprise お見積もり（月額・税抜き、年払いなし）。カード 298×630px・角 8px・枠 #ced4da、名前 Sen 26px/800、価格 Lato 900。おすすめは Business だけ地 #2b2c30・scale(1.02)・右上に帯（SVG 89px）。入口は3枚「無料で始める」、Enterprise「お問い合わせ」。Team・Business に「＼ 14日間の無料トライアル ／」（※7「1サービスにつき、1回のみ」）。比較表は div の格子で8区分46行（○75・×52・ー3）、全部 `<details open>`、見出しの行（名前・価格・ボタン 200×38px）が `sticky; top: 80px`。追加の単価はセルの中に小さく（「200GB/月（+20円/GB）」「3人（+1,200円/人）」「20GB/月（超過時はAPI停止）」）。行の名前46のうち42がヘルプの記事へ。? の説明32個はホバーだけ。SP は 1024px の表を 337px の枠で横スクロール（行の名前も流れ、sticky も外れる）。FAQ は料金ページに置かずヘルプへ。
- **試すまで**：すべての入口が app.microcms.io/signup（新しいタブ）。登録はメール・パスワード・同意のスイッチ（同意まで登録ボタンは灰）。カード欄なし。
- **事例**：58件を5観点（課題8・用途11・業種22・活用機能14・技術36＝checkbox 91）＋キーワードで絞る。観点の中は OR、観点をまたぐと AND。件数は h2「該当する導入事例インタビュー 14件」、条件は URL（?issue=…）と「絞り込み条件（リセット）：…」の文。0件は件数とリセット（span・Tab で届かない）だけ。検索欄に label なし。Astro の島に58件の本文まで入れた props 672KB を埋める（HTML 1,118KB）。事例の詳細は h1（成果の一文）→ 会社名 → 日付 →「導入前の課題」3行・「導入後の効果」2行 → 目次 → 問答。
- **ドキュメント**：別のサイト・端末の書体・本文 #616269（6.07:1）・ボタンだけ紫 #563bff。左に検索と目次、チュートリアル8（Next.js・Astro・Nuxt・Gatsby・JavaScript・PHP・Ruby・Go）はロゴだけのタイル、APIドキュメント3、ヘルプセンターへ。
- **見た目の値**：色はトークン2層（primitive の slate-50〜900＋purple #563bff → text-primary などの役割名）。文字 #2b2c30（13.95:1）・#495057（8.18:1）、地 #fff／#f8f9fa／#2b2c30 の3段で章を分ける。× の印 #adb5bd は 2.07:1。書体 Noto Sans JP（本文）・Sen 800（プラン名）・Lato 900（価格）、字間は全体に .06em、本文 16px/28px（SP 14.2px、注 12.4px）、大きさは全部 clamp()。角はボタン 5px・面 8px。
- **動き**：押せる物のホバーは scale(1.02)＋影 -8px 8px 16px #00000014（左下に落ちる）、transform .2s（34規則）、写真は 1.05。登場は translateY(40px)→0・.4s ease-out・200ms ずつ（IntersectionObserver threshold .3）。reduce の規則は0。
- **データと重さ**：PC で top 5.69MB / features 3.87MB / pricing 3.87MB / customers 6.50MB / docs 4.47MB、SP で 3.08 / 1.26 / 1.26 / 3.83 / 1.81MB。自前の JS は 11本で約37KB（Astro）。PC だけ HubSpot の会話（visitor.js 1,404KB・CSS 537KB ほか約 2.5MB）を全ページで読み、features では PC の 69%。構造化データは5ページとも0。Astro の prefetch は読むが、対象のリンクが0で何も先読みしない。

### Studio（Studio株式会社、ノーコードのWeb制作・国内）https://studio.design/ja — 2026-11-01
- **最初の画面**：h1「理想を叶える／Webサイトを、／最速で公開。」40px/48px・500・字間 -0.88px（SP 36/43.2）、締めの「最速で公開」だけ `border-bottom: 3px dotted #222`。一文 15px/24px。主「無料ではじめる」158×47（#222・角 8px → app.studio.design/ja/signup）、副「製品資料をダウンロード」274×47（青い絵のボタン）を横に（SP は 358×58 で縦）。左上に記章「ノーコードCMS 国内利用数 No.1」、出典は右下に4行（東京商工リサーチ調べ・2025年12月末時点）。画面の下端に【重要】のお知らせ1行（2026年10月の不正アクセス）。ヘッダーは白い板 1300×64・角 12px を上 32px に浮かせる。
- **製品の見せ方**：編集画面でなく「Studio で作られたサイト」を傾けて並べた動画 1920×1080・9,620KB（autoplay muted loop・poster なし・SP も同じ・reduce でも再生）。機能ページも作られたサイトの動画 2本（12,305KB・2,905KB）と編集画面の静止画。DOM のモックは無い。
- **機能の並べ方**：トップは工程別3枚（構築・公開・運用改善）。デザインエディタのページは英語の章名（Next Creation・Free Layout・Editor AI・Visual Design・Creative Assets・Collaboration・Data）の下に和文2行の h2、機能は「英語 34px/600 の名前 → 和文の一言 → 画面」で 4〜6個ずつ。トップの最初の画面の直下に「サイト種別・業種・課題から探す」の入口（3列）。
- **料金表**：h1「料金のお支払いはサイト単位で」56px。黒い帯の中で、切り替えは**ビジネス利用／個人利用**（#personal が URL に残る）。ビジネス：Business ¥3,980（月払い ¥5,460）／Business Plus ¥9,980（¥12,900）／Enterprise お問い合わせ。個人：Free ¥0／Mini ¥590（¥1,290）／Personal ¥1,190（¥1,720）。年払いの月額を 40px、下に「月払いの場合：」12px #555。率はカードに書かない（計算で 22.6〜54.3%）。名前の下に「［札］＋一言」（［小規模サイト］のスモールスタートに最適）。上のプランで増える行だけ #0f70eb。アドオン（カスタムプロキシ ¥39,800）は表の外。比較表は div の格子で 6列 8区分 32行、**4区分（便利機能・セキュリティ・サポート・お支払い）は閉じて始まる**。見出しの行 sticky top:104px、Business の列だけ地 #f6f6f6 と上に黒い札「最もオススメ」。比較表の価格には「（年払い）」が付かない。税の表記なし。FAQ 10問（年払い→月払いは不可、返金なし）。複数サイトをまとめるワークスペースは別契約で、ここだけ年払い／月払いの切り替えと「20%以上お得」の札（Team ¥1,450／¥1,980・1名・最低3名）。
- **試すまで**：入口はどれも app.studio.design/ja/signup。文言は料金ページだけで5通り。カードの要否は書かず「Studioは無料でお使いいただけます」。締めの帯は全ページ「無料で試す／テンプレート（400超）から／プロ（認定パートナー 200以上）に頼む」の3つの道。
- **事例と信頼**：一覧は 59件、カード 437×562（ロゴ → サイト種別の札 → 会社名 → 数字入りの成果の一文 → 規模｜業種）。絞り込みは窓で3観点20条件（サイト種別7・業種8・従業員規模5）から**1つだけ**、条件ごとに別の URL（/customer-story/filter/industry/finance）。詳細は 業種・従業員数・利用用途 → 黒い面に課題・解決策・効果 各4行 → 問答。数字 900,000人・220,000件・30,000社は時点なし。比較表に ISO/IEC 27001・27017、Enterprise に SLA 99.9%。
- **ヘルプ**：help.studio.design は Intercom のヘルプセンター。黒い帯に検索、分類21・記事511件のタイル。製品サイトの書体・地を引き継がず、ヘッダーに登録の入口なし。構造化データは WebSite＋SearchAction（製品サイトの4ページは 0）。
- **見た目の値**：地 #f6f6f6（トップ・料金）／#f7f7f7（機能）、面 #fff・#f0f0f0、文字 #222（14.72:1）・#555（6.90:1）、黒い帯 #222。彩りは青だけ（#0f70eb は 4.28:1）。書体は Google Fonts の Inter＋Noto Sans JP、字間 -0.02em（52規則）・-0.04em（32）。角はボタン 8px・カード 12〜16px。部品すべてに `transition: all .3s cubic-bezier(.4,.4,0,1)`、:hover 595規則のうち opacity .75 が 97。keyframes 0。サイト自体が Studio 製（generator「Studio.Design.HRC」、CSS は HTML 内の style 19個・228KB）。
- **データと重さ**：PC で top 17.56MB / features 20.30MB / pricing 4.40MB / customers 33.94MB / docs 2.28MB（SP 14.97 / 19.78 / 4.29 / 33.73 / 2.87MB）。事例一覧の題の帯が SVG 1枚 27,995KB（1440×385 に約 3,200×2,000 の PNG 7枚を base64 で埋めた書き出し）。アイコンに Material Symbols 1,469KB を全ページで読み、ボタンの名前に「arrow_forward」が入る。解析は GTM・Meta・Pinterest・HubSpot・OpenAI の計測・FirstPromoter。inspect：PC FAIL 1、SP FAIL 3（本文 13px・13px 未満 25%）。

### Supabase（Supabase Pte. Ltd.、Postgres を中心にした開発基盤・海外）https://supabase.com/ — 2026-11-06
- **最初の画面**：h1「Build in a weekend／Scale to millions」Manrope 46px/46px・500（SP 34/37.8）、2行目だけ #0e7e4e（5.02:1、暗い地では #4acd8b）。一文は右の列に #696969（5.40:1）で製品名6つ。主「Start your project」（地 #0e7e4e・字 #fafcfb 4.96:1・14px・高さ 38px・角 9.29px → /dashboard/sign-up）、副「Request a demo」（白に枠）。題の下 y=451 から製品7枚のカード（Database 538px・ほか 262px）で、中は SVG と DOM の模型。明暗は OS の設定に合わせる（地 #fdfdfd／#131413）。inspect の最初の画面 319字。
- **製品の見せ方**：動画・canvas は5ページとも0。トップのカードの中で帯（marquee 35s×2・30s×3）と点（pulse .6s×9）が動く。/database の題の下は DOM の表（Filter・Sort・Insert、列 id int8・created_at timestamptz・email text・is_active bool、20行、13px、NULL は斜体の灰）。下の機能は PNG を明暗2枚ずつ（sql-editor.png 576KB と sql-editor-light.png）。トップに React のコード欄（6タブ・18行・「Read docs for React」）。
- **機能の並べ方**：製品別6本（Database・Auth・Storage・Edge Functions・Compute・Realtime）をページ上のサブナビで行き来、いまのページに下線。1本の中は h1（黒→灰の2行）→ DOM の表 → 「2行の見出し＋一文＋左に4タブの名前（22px・500）＋右に画面」×3。タブは 8.0秒ごとに自動で送り、reduce でも止まらない。role="tab"・aria-selected なし。
- **料金表**：FREE $0／PRO From $25（Most Popular）／TEAM From $599／ENTERPRISE Custom。プラン名も価格も Source Code Pro（価格 46px）。4列を線で分けた1枚の板で、PRO だけ 32px 上に出して 2px の濃い灰の縁と札（13px・地 oklch(0.394 0 0)）。ボタンは3枚が緑の塗り（15px・高さ 42px・角 9.72px）、Enterprise は白。月払いだけ（annual・yearly の語が0）、税は FAQ 1問（請求先の住所に応じて）。各行に超過の単価（100,000 MAU then $0.00325 per MAU）。Free は「1週間使わないと止まる・2つまで」を 14px の灰で。
- **見積もり**：「How compute pricing works」で 1.プラン（Pro／Team の radio）2.プロジェクトごとの 11段のスライダー（Micro $10・Small $15・Medium $60・Large $110・XL $210・2XL $410・4XL $960・8XL $1,870・12XL $2,800・16XL $3,730）、段ごとに札（MICRO・LARGE）と中身の一行（8 GB RAM / 2 vCPUs / 接続数）。左に Plan subscription・Total Compute・Compute Credits −$10・Total（Pro・Micro 1つで $25、Large で $125、2つで $35、Team で $599）。Add Project は上限なし・消せない。合計の欄だけ桁区切りなし（$3745）。
- **比較表**：8区分（Database・Auth・Storage・Realtime・Edge Functions・Dashboard・Platform Security and Compliance・Support）、PC は1つの table の tbody 78行（区分の行8を含む）で thead が top 62px・区分の th が top 135px の2段 sticky。SP は区分ごとの8つの表（2列・計62行）と「Change plan」の select が top 56px。行の名前の横に「About …」のボタン。FAQ 11問。
- **AI 向け**：料金と事例の詳細に「Copy as Markdown・Ask ChatGPT・Ask Claude」、/pricing.md（How billing works の計算例つき）、/llms.txt、robots.txt に Content-Signal（ai-train・search・ai-input すべて yes）。ドキュメントの最初は「Agent Prompt／CLI」のタブとコピー。
- **試すまで**：どのページからも1手で /dashboard/sign-up（Continue with GitHub／ChatGPT／SSO、または Email・Password）。カードの要否は書いていない。
- **事例と信頼**：トップにロゴ12（6列2段）と、5社のアコーディオン（開いた1枚 752×480px・閉じた4枚 76px・角 8px・div role="button" aria-expanded・押すと .15s で幅が入れ替わる・自動では回らない）。/customers は47件・3列（347×176px・角 10.67px）、業種18・製品7の select に件数を添え、URL に ?industry=saas（30件）。詳細は h1 成果の一文 → 右に Company size・Use case・Products used → 引用 → 章5つ → Key results。ヘッダーに GitHub の星 114.5K。
- **ドキュメント**：/docs は別の Next.js（CSS も別）。ヘッダーに Search ⌘K・Ask AI・Sign up。入口はフレームワーク15枚。
- **見た目の値**：文字 #030303（20.28:1）・#696969・注 #a0a0a0（2.57:1）、枠は黒 8%（トップで91要素）、緑はボタン #0e7e4e と印 #3ecf8e、コードの予約語 #6b35dc。書体 Manrope（見出し 46・34・16）・Inter 450（本文 14〜15px が最多）・Source Code Pro（価格・コード 13px）、字間 normal。ボタン .2s cubic-bezier(.22,1,.36,1)・押すと scale .97（motion-safe の中だけ）、既定 .15s cubic-bezier(.4,0,.2,1)。reduce の規則は4種だけで、トップの animation 15個は reduce でも動く。
- **データと重さ**：PC で top 8.07MB / features 7.42MB / pricing 5.40MB / customers 14.63MB / docs 34.76MB（SP 7.87 / 7.16 / 5.38 / 9.60 / 34.68MB）。docs は RSC の先読み 26,157KB（reference/javascript/introduction 8,309KB ほか言語別9本）、customers は Pages Router の _next/data の JSON 2,672KB。解析は自分のサブドメイン ss.supabase.com（GTM と gtag、853KB）を全ページで。構造化データはトップに Organization・WebSite・SoftwareApplication・Service＋OfferCatalog（価格なし）、料金・事例は BreadcrumbList だけ。inspect：PC FAIL 1（投稿の中の絵文字）・WARN 10。

### Vercel（Vercel Inc.、配信と AI の基盤・海外）https://vercel.com/ — 2026-11-14
- **最初の画面**：h1「Agentic Infrastructure」Geist 64px/64px・字間 -3.84px（-.06em）・400・#171717（地 #fafafa で 17.18:1）。主「Deploy now」（地 #171717・16px/500・高さ 40・角 9999px → /signup）、副「Talk to sales」（白に 1px #ebebeb の輪）。中央に WebGL の三角（canvas 1080×720、約2秒後に opacity 1.2s linear）。何をするかは右の3行（16px）の頭「For coding agents／To ship apps and agents／Automated by agents」に分け、ホバーした行だけ height 24→84px（.2s cubic-bezier(0,0,.2,1)）で続きが出る。SP は同じ3行が Geist Mono 16px の1行になり 3.3秒ごとに文字化け（250ms×3）して入れ替わる。下にロゴ6（SP は marquee 40s）。reduce では canvas を作らず、文字化けと marquee も止まる。
- **製品の見せ方**：トップは自社の画面でなく顧客のサイトの画面で3章（Notion・Zapier・Mintlify）。どの章も「h2 56px の約束 → 顧客の画面（webp、表示 921px）→ 顧客名＋数字の一文 → Features 4つのリンク」で、左右を章ごとに入れ替える。一文は頭（Notion powers millions）が #171717、続きが #4d4d4d（8.10:1）。/products/previews は題の右に黒い道具の帯（Toolbar）と札7つ、下に DOM の模型 3×3（各 448px・1px #ebebeb の枠・影なし）＋「**Develop.** GitHub, Bitbucket…」の 18/28 の説明。
- **料金表**：Hobby $0／Pro $20（Popular）／Enterprise Custom の3列を 1px の線で区切った1枚の板（各 463×549）。おすすめは Pro の地だけ #fff（ほかは #fafafa）と 11px/500 の「Popular」の札、塗ったボタンも Pro の「Start a free trial」（→ /signup?plan=pro）だけ。価格 56px/56px・-3.36px・450、「/mo.」は Geist Mono 13px。年払いの切り替えは無い（年払いの語 0）。カードの直下に1段落「USD・VAT と GST を含まない・請求先の住所で計算して請求書に足す」。下に「No idle, no waste」「Control your spending」の2枚。
- **比較表**：9区分・55小区分・156行（/pricing.md で数えた）。table 要素は0の div の格子。頭は検索欄（type=search・317×36・角 9999・label あり・placeholder「Search feature...」）とプラン名 24px で `sticky; top:64px`。行の名前か小区分の名前で即時に絞り（「bot」で Bot Management の5行）、0件は「No features match “xyzzy”.」の1行（ページは 15,693→4,422px）。aria-live の領域はあるが中身は空のまま。SP は頭を隠し「Select plan」の select（fixed top:64px）で1プランずつ。FAQ 14問（details、01〜14の番号）。
- **試すまで**：人は /signup・/new・/signup?plan=pro の1手（以後は見ていない）。トップの最後の「Onboard your agent」（白いピル 262×40、Claude・Cursor・Codex のアイコン 16px）を押すと「Set up Vercel for me. Fetch https://vercel.com/get-started.md and follow it.」をコピー。clipboard が使えないと右下に赤いトースト「Failed to copy the onboarding prompt. Try again.」。登録なしの配信（`vercel deploy --temporary`・Vercel Drop）は /pricing.md にだけ書き、画面の料金ページには無い。カードの要否は書いていない。
- **事例と信頼**：/customers は h1 72px → 白黒の写真のカルーセル6枚（974×548、「// customer_stories _Rogo」を画像に焼き込む、自動で送らない、前後のボタンに aria-label、進み具合は 4px の線を transform: scaleX）→ 表の形の一覧13件（会社名 → 成果の一文 → ロゴ → 業種（Mono 大文字）→ READ STORY）→ 大きな引用1つ → 業種の絞り込み13＋Show More。成果の一文は13件中12件が「How 〇〇…」、7件に数字。事例の詳細は h1 成果の一文 → 書いた人 → 日付・1 min read →「Ramp on Vercel」の3行の枠 → 本文2段落。フッターに「ALL SYSTEMS NORMAL.」（vercel-status.com）。料金の Compliance に SOC 2 Type 2・ISO 27001・HIPAA BAA（$350/month）など、Enterprise に 99.99% SLA。
- **ドキュメント**：/docs は同じドメインで CSS の束だけ別。ヘッダーは「▲ / Docs」・Ask AI・Log In・Sign Up、左に Search Docs ⌘K と目次 11区分。h1 の横に「Deploy an app／Set up your agent／Call a model」の3タブのターミナル（npm i -g vercel／vercel login／vercel）、下に Agent Prompt の枠（トップのボタンと同じ一文）と Plugin・Skills・MCP・Connect など6枚。構造化データは WebSite・Organization・TechArticle。
- **AI 向け**：robots.txt は全体を許可、/llms.txt（5,540字）・/pricing.md（28,271字、最後に「間違いは /feedback.md の手順で知らせて」）。ただし 2026-11-14 の /pricing.md は画面と食い違う：Pro の CDN Requests が md「10M / month included; then starting at $2 per 1M」・画面「Included in Flat Rate CDN」、Fast Data Transfer も同じ、FAQ は md 13問・画面 14問（「What is Flat Rate CDN?」が md に無い）。
- **見た目の値**：色はトークン（--ds-gray-100〜1000 を hsla(var(--…-value),1) で引く、明暗2組）。描かれた字は #4d4d4d と #171717 で9割以上（pricing で 302・388要素）、注 #8f8f8f（3.10:1）、リンク #0072f5（4.26:1）。線は 1px #ebebeb か rgba(0,0,0,.08)（box-shadow の輪で描く）。書体は自社の Geist・Geist Mono（woff2 219KB）だけ。文字の段は heading-64・56・48・40 が字間 -.06em、32・24 が -.04em、20 が -.02em、copy-18/16/14 は 0。見出しの太さは 400〜450。既定の動きは .15s cubic-bezier(.4,0,.2,1)（--default-transition-duration、95か所）。keyframes 79、reduce の規則 30。
- **データと重さ**：PC で top 6.07MB / features 5.01MB / pricing 7.20MB / customers 15.07MB / docs 11.95MB（SP 6.07 / 4.97 / 7.20 / 15.11 / 10.74MB）。マーケティングの CSS 1本 905KB を全ページで、JS 2.4〜6.8MB、RSC の先読み 766KB〜3,772KB（docs は 69本）。customers は Customer-stories_Rogo.png（3840×2160・4,533KB）を 974×548 で表示。外部の解析・チャットは無く、ホストは vercel.com・vercel-status.com・sentry.io ほか2〜6。構造化データはトップ（Organization・Service・SoftwareApplication＋Offer 0 USD）と docs だけ。inspect：PC FAIL 0・WARN 3。measure.js は最初の画面の WebGL で swiftshader のままだと止まるので MEASURE_NO_SWIFTSHADER=1 で測った。

### Mackerel（株式会社はてな、サーバー監視・オブザーバビリティ・国内）https://ja.mackerel.io/ — 2026-11-17
- **最初の画面**：題の上に一言「始めやすくて、すぐ分かる。」27px/800、h1「性能も監視も システムの不安を 全部解決。」64.8px/81px・800・3行（SP 35px）で、助詞の「も」「を」だけ .6923em（44.86px）に落とす。説明2行 21.5px/700。数字2つ「累計利用社数 1,500社以上」「解約率 0.8%」を月桂樹の SVG（30×61）で挟み、注「※ 2025年8月〜2026年7月における12ヶ月平均の実績」12px。行動は黒いピル「無料トライアルをはじめる」293×64・角32・20px/800 の1つ（副はヘッダーの青「無料で始める」121×32 と黒「デモを体験」107×32）。右に実画面 PNG 1416×896 を 665×421（縁 1px #919396・角10・影 0 8px 24px rgba(0,0,0,.12)）。背景は水色3段の斜めの面（SVG を 220% 幅）。お知らせの帯 fixed 36px #64d7fa。
- **製品の見せ方**：動画・DOM の模型なし。トップは実画面 PNG と SVG の図、機能ページは日本語の実画面 PNG 4枚（ファイル名 ja_alert_main.png など）＋キャプション。代わりに「ライブデモを いますぐ体験」の帯（#6ed4ff、題 48px）で「**登録不要・データ投入不要**」と書き、play.mackerel.io の見本のオーガニゼーション（robots.txt で全体を禁止、中は見ていない）を新しいタブで開く。ヘッダーにも「デモを体験」。
- **機能の並べ方**：製品のメニューは特長別5ページ。1ページに機能4つを「青い小見出し h3 14px → 約束 h2 2行 → 本文150〜230字 → 実画面 PNG → キャプション」で縦に。SP は PNG を webp に替える（673KB → 502KB）。
- **料金表**：フリー／スタンダードの2枚（447×598・縁 #c1c3c6・角8・subgrid、おすすめの札・強調なし）。スタンダードは定価を持たず、**最低利用料金 2,180円（税込）48px** の下に単価5つを 44px で2列：スタンダードホスト 2,180円/台/月・マイクロホスト 660円/台/月・メトリック 11円・ログ 77円/1GB（切り上げ）・トレース 330円/1Mスパン（5M まで無料）。注で「課金対象の機能利用がない場合、請求は発生しません」。年払いなし（年払いの語0、FAQ「1ヶ月ごとにクレジットカードへ請求」）。計算の部品はなく「見積もりを依頼」とヘルプの算出方法へ。比較表は div の格子で5区分23行（8・3・2・7・3、✓25・×6）、PC は頭 88px を sticky top:100px、SP は同じ DOM を display:contents で 85% のカード2枚にして scroll-snap で横に送る（行の名前がカードの中に残る）。FAQ は単位ごとに6区分21問（ホスト・メトリック4・スパン3・ログ3・プラン2・支払い5・サポート4）。スクロールの途中で右下に画像の吹き出し「まずはお気軽にご相談ください」（2回中2回、別の2回は出ず。画像は stg-mackerel-8911186.hs-sites.com から）。
- **試すまで**：文言6通り（無料で始める・無料トライアルをはじめる・監視をはじめる・2週間無料で試す・デモを体験・全機能が２週間無料）、行き先は mackerel.io/signup の1つ。試用はスタンダード相当2週間、終わると自動でフリー（FAQ にだけ）。カードの要否は書かない。相談は予約（トップに Calendly の埋め込み 1008×700）・見積もり・吹き出しの3つ。
- **事例と信頼**：一覧10件（最新1件 546px＋9件 348px の写真・会社名・業種1行、絞り込みなし）。詳細は h2 の題 → 話した人 → 前置き2段落 → **「用語解説」の囲み（APMとは・Mackerel MCPサーバーとは）** → 問答5章、写真のキャプションに「撮影: 2026年6月」。課題・効果の箇条書きはない。実績はトップ「1,500社以上」（期間の注あり）と一覧「1,000社を超える」（注なし）で食い違う。ステータスは status.mackerel.io。
- **ドキュメント**：mackerel.io/ja/docs/ は、はてなブログで組む。水色 #19c6fa の帯に検索（label なし）、8区分を地の色の違う帯の見出し（白い字、8色中7色が 1.58〜3.58:1）で分け、記事名の下に一文。llms.txt は 404。
- **見た目の値**：トークン16個（--color-text #111・--color-link #049bf0・--accent-color-light #64d7fa・--color-beige #f8f1eb）。CSS 14本で色 961個・88種、上位 #fff 160・#049bf0 120・#e1e3e6 78・#777 65・#000 58。Webフォント0（ヒラギノ指定、価格だけ "Hiragino weightFixed" で local の W4/W6 を名指し）。文字の段 PC 64.8/48/27/24/21.5/16/14/12、SP 35/28/21/17.5/14/12.25/10.5（SP の 10.5px が 614字）。白い字の青いボタン 3.02:1、✓ #64cc18 2.06:1。動きは keyframes 1（r1 20s）、transition 8か所（all .1s linear）、ボタンのホバーは opacity .5〜.7 を時間なしで、reduce の規則0。旧ボタンの :focus は outline:none の後の box-shadow に LESS の fade() が残り無効。
- **データと重さ**：PC で top 16.25MB / features 2.45MB / pricing 1.95MB / customers 7.79MB / docs 2.24MB（SP 18.26 / 2.33 / 1.95 / 7.79 / 2.24MB）。トップは Calendly（booking JS 6,681KB・CSS 2,305KB ほか約 9.4MB）・Stripe 1,175KB・reCAPTCHA 846KB×3。事例一覧は 5707×3804 の JPEG 3,898KB を 348×233（lazy なし）。構造化データは製品サイトの4ページで0、先読み0、解析・広告を含め 38〜58 ホスト。inspect（トップ）：FAIL 1（SP の 13px 未満 39%）・WARN 19。

### Railway（Railway Corp.、アプリ・DB・cron のデプロイ基盤・海外）https://railway.com/ — 2026-11-22
- **最初の画面**：空と汽車を手描き風の絵（bg-train-dusk.webp 1440×1440、fetchpriority=high）にし、h1「Let agents ship products as fast as they write code」IBM Plex Serif 500・54px/60.48px・字間 -1.96px（SP 40px/44.8px）。一文 20px/28px・白80%（83字）。主「Deploy →」→ /new（138×58・角8・#553f83・縁 白15%）、副「Agents」→ /agents（黒35%・縁 白25%）。ヘッダーは Sign in と Book a demo の文字だけ。
- **製品の見せ方**：y=559 から 1064×799 の DOM の窓（695要素・画像0）。タブ5つ（Deploy 5.41・Network 6.04・Scale 5.64・Monitor 8.02・Evolve 5.18秒）を自動で送り、タブの中の塗りを translateX で伸ばす（aria-valuemax=100、cursor-grab の層）。止めるボタンなし、reduce でも送る。窓の中は `$ astro build` のログ（JetBrains Mono 12/19.5・157行）と「glorious-hippo / production」のサービスの図。SP は窓を出さず JS 998KB も読まない。
- **機能の並べ方**：/features は6章×カード（6・6・3・6・6・6枚、379px・白1.6%の地・縁 白8%・角8）。章ごとに「Alternative to」＋置き換える道具のロゴ（docker・heroku・datadog・terraform など）。章へ飛ぶ目次は sticky top:72px（69px）だが今いる章を示さない。章の題が全部 h1（ページに7つ）。
- **料金表**：h1「Pay only for what your app uses, by the second」（56/70）の右に使用率 0〜100% の階段の線と注「Only pay for active CPU and memory」。Free は 1160px の横長3列（$0 per month・Trial $5／30日・No credit card required・放射グラデーションのボタン）、下に Hobby「$5 minimum usage」（Includes $5 of monthly usage credits、#0b1428）・Pro「$20 minimum usage」（#1e132a・縁 #3d2259・16px 上に出る）・Enterprise Custom。札なし・年払いなし・税と通貨の語0。単価は秒あたり（Memory $0.00000386 per GB / sec・CPU $0.00000772・Volumes $0.00000006）で、月の目安はサンドボックスの2行（about $50 per GB-month）だけ、見積もりの部品なし。その下に月の約束額の4段（$1,000 HIPAA → $2,000 SSO・SCIM・RBAC → $5,000 サポート → $10,000 専用 VM、「Everything above, plus」）。
- **比較表**：12区分82行（12・3・2・7・4・13・5・4・14・8・8・2）を開いたまま、開閉・検索なし。div の格子 232px×5、頭（プラン名＋ボタン4つ、117px）を sticky top:64px。SP は頭 59px でボタンを外しプラン名を色で残す、行は名前を上・値4つを 87.5px ずつ。✓ は #26543f の丸。
- **試すまで**：文言は「Deploy」で始まる5通り、行き先は /new の1つ（plan の引数なし、robots で禁止のため未訪問）。カード不要を Free のカード・比較表の行「Credit card required」・FAQ の3か所に。試用は30日・$5 1回で、終わるとデプロイを止める（請求しない）と FAQ に。
- **事例と信頼**：/customers は h1「Loved by developers at 31% of the F500」（時点・数え方なし）→ 約6秒で送るカルーセル（引用 30/36・INDUSTRY／TEAM SIZE は ui-monospace 12px 大文字 白40%＝3.79:1、前後のボタンに名前なし）→ ロゴの帯2段（90s、reduce でも running）→ 業種の札5つ（All 14・B2B 2・B2C 5・AI 4・Ecommerce 1、2件は札なし、aria-pressed なし）。詳細14本はすべて blog.railway.com。Bilt の記事は章の題「Millions of Requests per Second」と中の「1,500+ requests per second」がずれる。トップの「246.6M+ deploys per month」はサーバーの HTML で「0+」。
- **ドキュメント**：docs.railway.com（Next.js、地 #f1f0ef・字 #201f27）。目次17区分・言語13、⌘K の検索は0件で「No results found／Try a different search term／Need help? Railway Central Station」。トップだけで _next/data を32本 795KB 先読み。
- **AI 向け**：robots.txt に `Content-Signal: search=yes, ai-input=yes, ai-train=yes` と「.md を足せば Markdown」の案内、/llms.txt 7,029B、docs/llms.txt 79,840B、/pricing.md 9,699B。ただし md・画面・構造化データで5つの値が食い違う（Hobby のレプリカ カード5／表6／md 6、Pro のサンドボックス最大 表 32 vCPU／md 24、Enterprise の RAM「2,4 TB」と「2.4 TB」、/features の「100,000+ IOPS」と表の 3,000、JSON-LD の Enterprise price "0"）。
- **見た目の値**：地 #13111c、字 #f7f7f8（17.44:1）・表 #dcdce0（13.65:1）・副 #8888a0（5.40:1）。プランの色 Hobby #2057c5・Pro #853bce・Enterprise #545260。書体は IBM Plex Serif（題）・Inter（本文・表）・JetBrains Mono（窓）を Google Fonts から。transition は .15s cubic-bezier(.4,0,.2,1)（30回）。汽車は `animation-timeline` の scroll で動き reduce でも動く、CSS の帯・点は reduce で止まる。
- **データと重さ**：PC で top 12.40MB / features 8.34MB / pricing 7.80MB / customers 7.15MB / docs 3.20MB（SP 10.50 / 8.34 / 7.73 / 7.00 / 2.53MB）。全ページで modal-*.js 2,037KB、トップは駅の床 SVG を明暗2枚（500KB×2）、料金は支払いの入力が無いのに Stripe 1,187KB。構造化データは料金に Product（AggregateOffer 4・PropertyValue 8）と FAQPage 13問。トップは React のエラー #421。

### PAY.JP（PAY株式会社、料率で払う決済 API・国内）https://pay.jp/ — 2026-11-27
- **最初の画面**：題「決済導入をシンプルに／すぐに試せるPAY.JP」p 50px/70px・400・中央（SP 30.4px・左寄せ、「PAY.JP」だけ Wix Madefor Text 55px）。h1 はロゴの SVG。一文2行 18px/32.4px（51字・「業界最低水準の2.59%〜」）。ボタン2つ 260×64・角10：主「無料アカウント登録 →」#0d56c9 白字 6.58:1、副「資料請求 →」白地・縁 2px #dde5f4（SP 165×42・13px）。下に管理画面・支払い画面・コードを焼いた画像1枚（AVIF 138KB、fetchpriority=high、SP は別の構図）。ヘッダー fixed 120px（上の帯 40px）。
- **製品の見せ方**：動く模型なし。top の「充実した開発ドキュメントとSDK」だけ地を紺 #132942 にし、7言語のタブ（curl・Python・Ruby・PHP・Node.js・Java・Go、role=tab・aria-selected・tabindex -1）と応答の JSON（Roboto Mono 14/25.2・Monokai の色）。ロゴの帯は 44s で流し、停止ボタン 30×30（aria-label が「停止する／再生する」に替わる）、reduce では paused。
- **機能の並べ方**：/introduction は機能別5章（決済手段・定期課金・プラットフォーム・セキュリティ・利用環境）と章の目次5つ（↓、sticky なし）。流れの図は画像にし、alt に全部を文章で（導入の流れ 147字「審査期間は最短3〜4営業日」・入金サイクル 172字・定期課金 211字）。
- **料金表**：カードでなく2列の表「決済手段｜手数料」に、プラン名＋「月商400万円未満の方におすすめ」13px →料率 Wix 30px・字間 -.04em・#0d56c9 →「月額費用 0円」のピル（#ebf2ff に #0d56c9、5.85:1）。スタンダード 3.3%／0円、ビジネス 2.78%／20,000円、エンタープライズ 2.59%（Visa/Mastercard）・2.7%／50,000円。PayPay は 3.5%・9.0%（別途消費税）。年払いなし、おすすめの強調なし、「月額は税込、カード決済の手数料は非課税」。固定費0を「導入費用・返金費用・トランザクション費用 0円」の3つで top と /plan に。提携（Seed・Partner 2.78%）と業種（Travel・NPO 1.5%）のプランを下に。
- **試算**：「カード決済プラン別シミュレーション」は売上1つ（label・例・全角を半角に直す）→5列×4行（4行目は灰の「他社スタンダード 3.6%」、出典なし）。一番得な行を示さない。空・文字は 0、マイナスと 10の19乗円も受け付け、手取りが負で出る。列名「利益」は手取り。おすすめの境（400万・2,000万）と計算の分かれ目（3,846,154円・15,789,474円）がずれ、1,800万円ではエンタープライズが 4,200円得。完了の読み上げは「シュミレーションが完了しました」。
- **試すまで**：「無料アカウント登録」→ console の signup の1つ。登録後にテスト環境の API と管理画面。カードの要否は書かない。全ページの終わりは2列「資料を見て検討したい→資料請求／実際に触ってみたい→無料アカウント登録」。
- **事例と信頼**：/casestudy は71件・業種15のチェックボックス（opacity 0 で Tab に残る）。選ぶたびにボタン「71件を表示する」が件数を変え、押すと一覧と URL（?industry=food+food-stay）が変わる。「条件をクリア」は印だけ外し一覧と URL は残る。カード 360×502・12件／ページ。詳細は h1 → 表「企業名・業種・課題・効果」→ 右に章の目次。top の数字は 2.59%〜・サポート満足度 94.7%（期間と調査の注）・PCI DSS 4.0。
- **ドキュメント**：docs.pay.jp/ は API の版を選ぶ2枚だけ（v1「既存向けに提供継続」・v2「新規」、対応の決済手段と未対応を注で）と移行ガイド。v2 は ⌘K・「Markdown をコピー」「AI で開く」。llms.txt は 404。
- **見た目の値**：色はトークン11個（vi-blue #0d56c9・vi-navy #132942・black #1a1c20・bg #f0f2f7・lightblue #ebf2ff・border #dde5f4・subtext #686e78・cyan・red・white・border2）、色リテラル 134個中 86 が #0000。Noto Sans JP（描いた字の 98%）＋数字に Wix Madefor Text＋Roboto Mono を Google Fonts から。文字の段は `tan(atan2(100vw,1px))` で単位なしの幅を出し clamp の1次式（h1 26→40px、h2 24→36px、本文 15→16px、375〜1440px）。動きは `--duration-base:1s` の掛け算（ホバー ×.12＝0.12s で青→紺）、reduce はその変数を 0s にする1行。ホバーは `@media (hover:hover)` の中、:focus-visible は 3px の青。
- **データと重さ**：PC で top 2.83MB / features 2.46MB / pricing 2.62MB / customers 2.93MB / docs 2.21MB（SP 3.19 / 2.96 / 3.11 / 3.43 / 2.21MB）。一番重いのは全ページの Intercom（PC 961KB・SP 1,473KB）、ホスト 25。自前の JS は Astro の5本・39KB（試算の island 208KB）。構造化データはパンくずだけ。inspect（トップ）：FAIL 1（SP 本文 13px）・WARN 13。

### PostHog（PostHog Inc.、プロダクト分析とデータの基盤・海外）https://posthog.com/ — 2026-11-30
- **最初の画面**：サイト全体がデスクトップ（芝生の壁紙・左7右6のアイコン・上のメニューの帯 48px）で、ページは窓（PC 1139×802px、角 20px、中だけスクロール）。h1「Your product's context layer」RoundHog 36px/40px・800・字間 -0.9px・#111827、「context layer」だけ #2f80fa に同じ青 10% の帯（2.38:1）。一文 17px/25.5px に黄の蛍光ペン、「Join 500,000+ teams」18px #65675e。右に札（414px・#fdfdf8・縁 #bfc1b7・角 6px）「Set up for free」✓3行（97% of users pay us $0／No credit card required／Setup wizard installs PostHog for you）＋「Get started」「Install with AI」を同じ 203×47 で横に＋12px で `npx @posthog/wizard`。下に3タブのカルーセル（中の模型が終わる 20.1秒・5.0秒・12.1秒で送る、Pause carousel）。SP は窓を全面にし、cookie の札が y=648〜828（21%）を閉じるまで覆う。
- **製品の見せ方**：トップの4段（データを入れる・エージェントで問う・Inbox・自動の PR）はすべて DOM の模型。架空の配車アプリ「Fetch」と Live events の表（3秒で3行ずつ増え10行で止まる）、箱ひげ図4本、Claude の窓（1字ずつ打つ）、GitHub 風の PR。reduce では表は最初から10行、文は全文で出す（模型は最後の形）。トップの DOM 3,930要素、keyframes 76個。
- **機能の並べ方**：製品ごとのページ（/product-analytics など）。窓の左の目次に role=tab の Product・Pricing・Docs・Learn と8項目、上に製品の切り替えと「Search this page」。本文は h1 → 引用の形の問い → ボタン2つ → What does it do? → 役割5行の表 → How do I use it? 3タブ → Key features 6タブ → AI prompts 18本（MCP の道具名 query-trends・execute-sql を併記）→ Install（Web 13・Mobile 5・Backend 8・枠組み 6）→ 他社5社との比較（div の格子 14行・✓47・✗30、「Limited」「Add-on」「Plus plan or higher」の文字、高さで切って Show full comparison）。
- **料金表**：h1「97% of companies use PostHog for free.」60px/60px・700・-1.5px。製品ごとの月の無料枠19（Analytics 1M events・Session replay 5K recordings・Feature flags 1M requests・Logs 10 GB など）を 72.2秒の帯で流す（reduce で止まる）。プランは2段のカードだけ：1 START HERE「Free」（白・塗りのボタン）→ 真ん中に「Hit a limit? Add a card」→ 2 IF AND WHEN YOU NEED IT「Pay-as-you-go」（点線の縁・白いボタン「Set billing limits」）、差は「6 projects – up from 1」。おすすめの札・比較表・年払いの切り替えは無い。パッケージ（Boost $250・Scale $750・Enterprise $2000/月）と年払いの割引（前払い $25,000〜 で 20%〜$500,000〜 で 40%）は /pricing.md にだけ書き、画面は「Talk to a human」。税は FAQ「USD, excluding taxes」。FAQ 29問（FAQPage なし）。
- **試算**：左に製品7つ（$0）と「Add a product・12 more」、右に使用量。Analytics は識別／匿名の2本で、無料 1M は合計にかかる。基本 $0.00005 → $0.0000343 → … → $0.000009、識別の上乗せ $0.000198 → … → $0.000001 の6段。画面の合計は /pricing.md の表から計算した値と合う（識別 10M で $1,080、100M で $5,712＝$5,712.50）。欄は「5M」「800K」を読み、「abc」「-5」「空」は黙って 0（Free）。押すと「800K」が「800000」に書き替わって選択が外れる。スライダーは div role=slider で名前も aria-valuetext も無く、valuenow はイベント数の 0.4乗（1M → 251.19）、矢印 1%、フォーカスの輪なし。SP はスライダーを消して欄だけ。
- **試すまで**：「Get started」（app へ）と「Install with AI」（wizard の1行）の2つ。「No credit card required」は top の札・料金の h1 の下・試算・最後の帯。
- **事例と信頼**：/customers は声のカルーセル（引用 約36px・4枚）→ ロゴ → 役割の4タブ（Engineering・Product・Marketing・Founders、button role=radio・aria-checked なし）で一言と数字の3枚 → 全件の表 51件（10件ずつ Show more、製品・YC alum で絞る、div）。詳細（/customers/supabase）は左に全事例の題、h1 → 日付 → 札（Tools used 8・Industries・Users）→ すぐ物語で、課題・効果の箇条なし。実績の数が5通り（500,000+ teams・97% of users・97% of companies・600k+ companies・a few hundred thousand）、どれも時点なし。
- **ドキュメント**：同じ窓・同じ書体。入口は GET STARTED 3・APPS 4・PRODUCTS 19・LIBRARIES 3 と、製品ごとの小冊子（POCKET GUIDES 6〜14章）。料金ページに「Copy page」、/pricing.md 12,729B（先頭に AI 向けの1行）、/llms.txt 530,358B。
- **見た目の値**：地 #eeefe9、窓は壁紙が透けて #d3dac6、カード #fdfdf8・枠 #bfc1b7、文字 #111827（12.34:1）・#374151（7.17:1）・#65675e（4.00:1）。主ボタンは3段の板：面 #eb9d2a・下 #cd8407・縁 #b17816、黒字 #111（8.44:1）、面は translateY -4px → ホバー -6px（0s）→ 押す -2px（.1s cubic-bezier(.4,0,.2,1)）。リンクの橙 #f54e00 は窓の地で 2.45:1、アイコンの名前の白字は芝生で 2.20〜2.78:1（影なし）。書体は自前の RoundHog 1つ（本文 500）、h1 は top 36/800・機能 36/700・料金 60/700。既定 .15s cubic-bezier(.4,0,.2,1)、:hover 502規則。
- **データと重さ**：PC で top 12.87MB / features 14.72MB / pricing 13.20MB / customers 13.16MB / docs 13.55MB（展開後。SP 12.94 / 14.60 / 13.05 / 13.02 / 13.41MB、転送 4.70〜5.41MB）。共通の app.js 3,765KB、HTML 1.6〜2.6MB（模型をサーバーで描く）、Gatsby の page-data の先読み 29〜40本（299〜665KB）。第三者は画像の Cloudinary（JPEG XL、PC と SP で大きさを変える）と自社の分析だけで、チャット・広告なし。JSON-LD はトップだけ（SoftwareApplication＋Offer price "0"）。inspect（トップ）：PC FAIL 1（最初の3画面の枠線 37個）、WARN 31。

### WorkOS（WorkOS, Inc.、SaaS に SSO・SCIM・認証を足す API・海外）https://workos.com/ — 2026-12-04
- **最初の画面**：h1「Your app, Enterprise Ready.」80px/84px・500・字間 -5.6px（-0.07em）・#29363d、2行目だけ linear-gradient(45deg, #A683FF→#677BFF) の字で background-position 300%→0% を 1.2s。一文2文 19px/30.4px・#656b8a（5.22:1）。主「Get started」136×43・角 100px・#6363f1（白字 4.58:1）、副「Talk to an expert ›」は文字だけ。h1 の上に告知の1行。右 560×550 は製品画面でなく機能名のトグルの列（行 360×62・間隔 78px・中心から 24px ずつ右へずらし opacity 1/.6/.5/.3/.1・7行見え）、1s 待って 1.4s [.77,0,.175,1] で送り、2.4秒に1つ Ready→Enabled（つまみ 0→18px のばね .65s、札 51→62px）。SP はトグルの列が無い（h1 41.73px）。
- **製品の見せ方**：暗い帯（#030628）にコード8言語のタブ（Prism・IBM Plex Mono 12px・#d9ffff／予約語 #d272ff／文字列 #23f0c3）と HTTP 200 の JSON。Admin Portal は画像 1枚（1440×965 を 776×520）。
- **機能の並べ方**：Products 15。/single-sign-on は h1 が紫 28px の目印で、52px の約束は h2 → IdP 15 のロゴ → 数字の箱2 → API の約束4 → 料金ページと同じ SSO の試算のカード → 読み物3。
- **料金表**：入口は2枚だけ（白「Pay as you go」View pricing ↓／黒 #25272e「Annual Credits」Schedule a call）、値段・札・月年の切り替えなし。値段は「Estimate your costs」の製品カード5枚（1200px・角 24px、左 840px にスライダー、右 360px に段の表）：AuthKit 100万 MAU まで Free・以降 100万ごと $2,500、SSO／Directory Sync は接続 1–15 $125・16–30 $100（20% off）・31–50 $80（36% off）・51–100 $65（48% off）を段ごとに足す、Audit Logs は SIEM $125＋100万イベント $99、Radar 5万ごと $100、Custom Domain $99。率は値どうしで計算と合う。SSO 20 で「15 × $125」「5 × $100」の札と $2,375、いちばん右（100+）では合計を消して黒 #20222d の「Need a plan that fits your scale?」の帯（784×80・角 13px）。数字は number-flow（250ms）。スライダーは div role=slider、名前・valuetext なし、フォーカスの輪なし。SP はスライダーを残し、段の札を出さない。税の語0、$ のみ。FAQ 6問。
- **試すまで**：Get started → /signup → signin.workos.com（自社の AuthKit、Cloudflare の確認で止まり見られず）。カード不要は FAQ の3問目だけ。/llms.txt と docs の AuthKit の箱に、アカウント無しで一時の環境を作る `npx workos@latest install`。
- **事例と信頼**：/customers は 190 社のロゴの壁（232×133・5列、リンク0・詳しい事例0）。8分類の role=tab（Frontier AI 10・AI Apps 24・AI Infra 15・Devtools 46・GTM 11・Security 15・Fintech 14・分類なし 55）、URL は変わらない。検索は1社に決まると縁で照らし、残りを opacity .35、sticky の帯の下へ送る。0件・2件以上では何も起きない。トップの声は Swiper 4.5秒（停止なし・reduce でも）、顔画像 1440×1440 を 64px。「3,000+ companies」に時点なし。
- **ドキュメント**：Astro＋Radix Themes の別の作り（太さ 700・#6565ec・角 6px）。⌘K 検索、Ask WorkOS（AI）、npx のコピー、カード 31。/docs/llms.txt・各ページの .md・/pricing.md（画面の試算と同じ値）。
- **データと重さ**：PC top 3.86 / features 1.82 / pricing 1.58 / customers 4.82 / docs 3.36MB（解析除く。SP 2.77 / 1.76 / 1.56 / 2.72 / 3.36MB）。GTM 2,036KB が全ページに乗り、料金ページでは通信の 56%。customers は RSC の先読み 20本 1,101KB、docs の CSS 776KB。試算は自前の ES module 37KB で React なし。JSON-LD は Corporation・Person（docs だけ SoftwareApplication）。Webflow の CSS に reduce 0、Next 2、Astro 12。

### MagicPod（株式会社MagicPod、AI のテスト自動化・国内）https://magicpod.com/ — 2026-12-07
- **最初の画面**：h1 はロゴの img（alt「AIテスト自動化ツール MagicPod」）、見えている題は p 54px/700/行 1.18・#2a3037 の2行で「AIエージェント」の1語だけ #0ba360。上に「Webとモバイルアプリをサポート」26px・字間 1px、下に箇条3つ 17px/600。主「お問い合わせ」300×57（#0ba360 に白 3.27:1）、副「無料トライアルを始める」310×57（#f9f9fd・縁 #d5d5dc）。SP は題 26.3px・SVG を下へ。下に「500 社以上の導入実績」64.4px（時点・数え方なし）＋slick のロゴの帯。
- **製品の見せ方**：HTML に直書きの SVG（viewBox 2200×1400・330要素・画像0、字は灰の角の丸い棒）を GSAP 3.13.0 の1本の時間割で。intro 1.55s（窓の明るさ 1.15s power1.out、1回だけ）＋ loop 9.568s（repeat -1）：アイコンを押す → 暗幕 .35・窓 0.55s power3.out → 打つ 0.0011s/px → 送る → 吹き出し2つ back.out(1.6) → 閉じる 0.25s → 8行を slide 110・dur 0.44・gap 0.10 → 16本の線（長さ 1.00〜0.70 の6通り）→ 表を 0.45s で消す。reduce は pause して `generate − 0.2s`（会話が描き終わった1コマ、7.478s）へ seek。JS が失敗しても CSS の keyframes で 2s 後に SVG を見せる。
- **機能の並べ方**：/features は機能別 97機能・5区分（テスト作成 52・実行 19・メンテナンス 12・エンタープライズ 7・その他 7）。区分ごとにモバイル／ブラウザの切り替え（44×24、つまみ .28s）で並べ直し、先頭3件だけ表に、残りは「その他の機能を見る」（height .38s ease）。行の右に端末の印2つ、使えない側は灰 #d5d5dc。外箱が role="tablist" で中は aria-pressed のボタン。
- **料金表**：2枚（スタンダード ¥39,800 年契約／¥54,800 月契約・税別 32px、税込 14px、エンタープライズ「応相談」）、おすすめの札なし・緑と紺で分ける。年契約で開き、札「月契約よりも27%お得!」→ 月契約で灰の「年契約の方が27%お得になります!」（実際 27.4%）。入れ替えは CSS の `:has(#pricing-toggle-input:checked)` だけで JS 0。checkbox は幅0・名前なし（Tab 15回目で届くが輪が見えない）、月契約の地 #c4cbd4 は 1.64:1。比較表は div の15行（3行＋開閉12行）、HTML は閉じた形で JS が読み込みで開き、閉じると見出しまで 800ms のスクロール（reduce の分岐なし）、頭は sticky でない。追加オプション6は単価と上限を1行に（100テストケース ¥10,000・合計500まで）。Q&A 3問は div でキーボードから開かない。
- **試すまで**：全部の「無料トライアル」が trial-request へ。項目4（会社名・名前・メール・パスワード）、14日・カード不要は試用ページとトップの下の「MagicPodを導入する」（セミナー／無料トライアル／導入相談の3つの道）だけ。
- **事例と信頼**：/customer-stories は特集4件（slick 5,000ms）＋12件×4ページ、札はテスト対象（モバイル・ブラウザ）、絞り込みなし。ロゴの帯は speed 3500 linear・pauseOnHover false で reduce でも流れる。フッターに status.magicpod.com・セキュリティ概要。右下の HubSpot のセミナー告知 300×283 が全ページに出て料金のカードに重なる。
- **ドキュメント**：support.magic-pod.com（Zendesk）。最初の区分が「リリース」で版 1.71.0〜1.76.0 がほぼ14日ごと。AI への質問欄なし。
- **データと重さ**：PC top 4.01 / features 3.25 / pricing 3.86 / customers 3.40 / docs 0.86MB（解析除く。SP 3.71 / 3.13 / 3.81 / 3.27 / 0.86MB）。料金ページはタグ込みで57ホスト・GTM 3,519KB・Facebook 920KB。a-blog cms の vendor.js 288KB・管理画面の CSS 255KB・jQuery UI 249KB を全ページで。料金の絵が PNG 561KB・352KB。JSON-LD は BreadcrumbList だけ。和文は "Noto Sans JP" と書くが読み込まず端末の書体（Roboto は可変1本 16KB）。

### SkyWay（NTTドコモビジネス株式会社、映像・音声通話の SDK と API・国内）https://skyway.ntt.com/ja/ — 2026-12-11
- **最初の画面**：h1 の中は Lottie の SVG（313要素・512×164、SP 310×101）で、字は title 属性「つながるをもっと簡単に。」だけ。左に人物の絵の Lottie 560×466（reduce でも揺れ続ける）。一文「ビデオ・音声通話をあなたのアプリに実装できるSDK」16px/行 27.2px・#434343、「Service Provided by」10px #a2a2a2（2.55:1）＋提供元のロゴ。主「無料で始める」240×48・角 26px・地 90deg #3178c4→#204db1→#3178c4 を 200%（白 4.55:1）、副「資料ダウンロード」白地・#0e367d。最初の描画 1,472ms、一文の塊は 3.76〜4.51秒に 10px 下から。製品の画面は5ページに1枚も無い。
- **ナビ**：白い浮いたピル（角 48px・1270px・高さ 96px・影 0 16px 32px #004eff1a）の2段。上の段 12px（サポート↗・工事・故障情報↗・相談↗・JP｜EN）、下の段 14px/700 の7つ、ホバーといまのページは 12×2px の青い棒。SP は白い円 56px のハンバーガー。ドキュメントだけ地 #0e293e・角なしの別のヘッダー（検索 Ctrl K）。
- **機能の並べ方**：機能のページは無く /ja/about/ が兼ねる。POINT 01 通話形態3（1対1・多人数・配信）× 送受信メディア3（ビデオ・音声・データ）＋閉域接続の図 → POINT 02 便利な機能のカード9（押すとダイアログ）→ POINT 03 SDK 7（JavaScript・iOS・Android・Linux・Unity・Python β・Embedded β）→ 選ばれる理由7。
- **料金表**：Free ¥0（「!」の印で「毎月の利用量に利用上限あり」「商用サービスへの利用不可」）と Enterprise ¥110,000~ の2枚（440px・角 16px、地は #3178c4→#244fbe と #0e367d、値段は Inter 200 の 40px）。おすすめの札・月年の切り替えなし。下に閉域接続（個別見積もり）。申し込みの流れ4段の箱（180×120・3px、番号 36px を線の上に、灰 #6c6f84 → 青 → 濃紺、最後の「商用サービスリリース」だけ地 #e5ecfb）。比較表は15行＋オプション1、行の名前ごとに「?」でダイアログ16個（「月末に1,000回単位で切り上げ」「毎月末に1GB単位で切り上げ」「月額10万円を上限に日割り」まで書く）。
- **試算**：「かんたん料金シミュレーター」＝配信タイプ3（92×90）× 画質4（150×45）× 回数（100〜10,000・step 100）・人数（1対1は2で固定）・時間（1〜60分）。合計は Inter 200・64px、内訳は「100 (回) × 2 (人) × ￥10 /1,000回 = 10」の式。接続料は ceil(回×人/1000)×¥10、TURN の GB は ceil(回数×秒×(映像 kbps＋音声 32)×1000×10%÷10⁹) で測った3点と合う。単価は税抜（¥10・¥40・100,000）でカードと表は税込（¥11・¥44・¥110,000）。税込は Math.ceil(税抜×1.1) で、測った9回のうち7回 1円多い（100,050 → 110,056）。スライダー2本に label・aria-label なし。
- **試すまで**：「無料で始める」から console.skyway.ntt.com/signup へ1手（同じタブ）。登録せずに試す道は /ja/experience/（スマホで QR を読みビデオ通話）。カードの要否はどこにも書かない。「まずは情報収集をしたい／とりあえず話を聞いてみたい」の2つを料金ページで3回（線で挟んだ見出し 20px＋一文＋400×75 のボタン）。右下の相談の窓（Ptengine）はページごとに選択肢を替える（料金は「料金資料がほしい／見積もりを依頼したい」）。
- **事例と信頼**：/ja/casestudy/ は分類の札14（12px・角 17px・選ぶと地 #2893cb）で ?category=04_iot&page=1 に替わり、1回 712〜841ms、件数は出さない。カード 300×486（ホバーで影を消し 2px #d2e4fd の枠）。詳細は「導入のきっかけ・課題 → 採用理由 → 効果」で数字の成果なし。トップのロゴ10（5列×2段）、「累計導入サービス数は21,000を超え」（時点なし）、SLA 99.95%、ISMS の印、TURN 4拠点。
- **ドキュメント**：同じドメインの /ja/docs/。4区分（ユーザーガイド21・クックブック5・APIリファレンス11・サンプルコード8＝45本）の白いカード（角 8px・矢印）で、SDK の名前が4区分に同じ順で出る。AI への入口なし。
- **データと重さ**：PC top 8.96 / about 8.28 / pricing 7.68 / casestudy 14.74 / docs 7.78MB（SP 8.47 / 6.76 / 5.91 / 13.15 / 7.73MB、解析除く）。全ページ共通で Lottie を埋めた JS 1,417KB・相談の窓の顔写真 PNG 1,039KB・isms.svg 489KB・Zen Kaku Gothic New 3太さ 441〜452KB（間引きなし）。事例一覧は 1200×848 の PNG（最大 2,354KB）を 300×212 に。タグ込みでトップ25ホスト・237リクエスト・転送 6,756KB（GTM 2,602KB、Google 広告の変換 ID 12個、Bing UET 7本）。JSON-LD は5ページとも0、html の lang は空。Next.js がリンク先の JSON を先読み（227KB）。
- **見た目**：字 #434343、濃紺 #0e367d（CSS で59回）、青 #3178c4、淡い地 #e9eff7、英字の札 #2893cb（3.43:1）。影も青（#004eff1a・#0c4fe829）。動きは .3s ease-out が20回、主ボタンは帯の background-position 0→100%。CSS に prefers-reduced-motion の規則 0。

### SORACOM（株式会社ソラコム、IoT の SIM・通信と基盤・国内）https://soracom.jp/ — 2026-12-15
- **最初の画面**：題は h1 でなく h2（ページの h1 はメガメニューの「製品」など8つ）。1行目 32px/900 #114758 → 青緑 #23a3b3 の箱「AI/IoT通信プラットフォーム」48px（640×78、白 3.02:1）→ 箱「SORACOM」70px（373×108）→ 2文 32px → 藍 #114758 の箱「IoTと、その先へ。」36px。題の箱は font-feature-settings "ss02","ss08"。右に等角の町の絵（intro-image.png 1940×1377・358KB を ::after の背景、幅 50%）。最初の画面にボタン0、行動はヘッダー（固定 60px・#47454c）の「お問い合わせ」黄 #f4d636 128×27・角 7px（#1c2127 で 11.20:1）と「ユーザーコンソール」#596a7c。SP は題 17／26／35／20px、左下に「お問い合わせ」144×48 を固定。
- **トップの順**：最初の画面 → お知らせの帯 → ロゴ12（170×86 を6列×2段）→ 解決できる課題（図＋事例の帯）→ つなぐ理由5 → 業種 → 「他にも、300 を超える公開事例」（300 だけ 60px/900 白 on #34cdd7、1.93:1）→ 支援8枚 → 相談の帯 → 始める（レシピ・デバイス・サービスの図）→「セルフサービスで購入したい／購入・導入前に相談したい」。PC 9,760px・SP 11,755px。
- **帯**：Splide 4.1.0＋auto-scroll。お知らせと事例は 364px・間 24px を speed 1（約60px/秒）で流し、ホバーで止まる。reduce でも2秒に 121px。SP（767px 以下）は 279px・矢印と点で送る。カードは 1024×630 の PNG（541〜1,147KB）を 364×205 に、ホバーの変化なし。
- **支援**：「すべて／企画／PoC・開発／運用」の区切り（42px、両端だけ角 999px、選ぶと #485765 白 7.43:1・他は #d7dfe8 に #596a7c 4.13:1、.2s ease-in-out）。合わないカード（258×246）を opacity .25 に沈め、並びと数は変えない（企画 6・PoC・開発 5・運用 3 が残る）。
- **機能の並べ方**：/services/air/ は帯（1440×450・91.14deg #046b7c→#34cdd7・h1 60px）→ 特徴3つ（h3 32px、後ろに大きな 01〜03）→ YouTube → 「IoT SIM の選び方」→ 料金の入口。選び方は4行（利用エリア・通信規格・通信データ量・SIM の種類）のピル（縁 3px #34cdd7・角 999px・24px/700）の長さで、全幅 1020px＝日本とグローバルの両方、右半分 468px＝グローバルだけ、左右 3/4 744px＝容量の得意な側。5語に role="tooltip" の説明（aria-hidden）。料金の入口は「基本料金 385 円/月 ＋ データ通信料金 110 円/500MB」を2つの箱と「＋」（値段 60px/700）、下に「1枚ごとに990円の初期費用」「準備完了/利用中断中は192.5円/月」。
- **料金表**：/services/air/price/（日本カバレッジ IoT SIM）はカードでなく1つの表。見出しの段に「料金 ＝ 初期費用 基本料金 データ通信料金 の3つから構成されます」（3語を白い札に）。列はスペック（キャリア・方式・形式）・初期費用（カード／チップ）・基本料金を SIM の状態3つ（準備完了／使用中・休止中／利用中断中）・データ通信料金。plan-D：990円（＋SMS 3,630円）・192.5／385／192.5 円/月・110円/500MB。plan-K2：990円（チップ 1,111円）・同じ。plan-DU：4,026円・605 円/月・10GB 1,452／50GB 3,509／100GB 6,534 円/月・1,100円/上り10GB 下り1GB。見出しのセル #596a7c 白 16px、値 20px/400＋単位 10px、セル #f6f9fc・2px の白い間。月年の切り替え・おすすめの印なし。代わりに頭に「まずはよく使われるものを試してみたい！という場合」→ 最も多く選ばれている plan-D・plan-K2・plan-DU、特別な用途（KDDI で LTE-M → KM1、KDDI で SMS → K）は下に2つ。表12個、SP は 1240px の表を 390px の箱で横スクロール。「表示の金額はすべて税込みです。」無料利用枠は1アカウント毎月30円分（基本料金に使えない・持ち越さない）。左に目次8項目。
- **見積もり**：別のサイト calculator.soracom.io（英語で開いた・最初の表示 5,048ms）。Japan／Global の2枚 ×「SIM と機器／サービス」。SIM の見積もりは数の欄 101 個（120×40）で、入れるたびに ?cart= に base64 の JSON（{"4573326590013-D-500MB":3}）、149ms・通信0。plan-D ¥900×3＋plan-DU ¥3,660×2 で SUBTOTAL ¥10,020・TAX ¥1,002・TOTAL ¥11,022。品目ごとに「月額は Estimate SORACOM Services で計算して」の橙の箱。Email／Share Estimate／Order Items／Reset。単価は税抜で、料金ページの税込（990円）と基準が違う。
- **試すまで**：「1枚から最短当日発送」「使いたい期間だけ使える」を特徴の3つめに。買うのは IoT ストア（セルフサービス）か、ユーザーコンソール。最後の帯は全ページ「セルフサービスで購入したい → IoT ストアへ」「購入・導入前にソラコムに相談したい → お問い合わせ」。
- **事例と信頼**：soracom.jp/case_studies/ は meta refresh で iot-usecase.com（Noto Sans JP＋Montserrat・字間 .05em）。帯 500px #34cdd7・題 52px。カード 340×約611（写真 340×240）、題 18px/700・字間 .9px の要点の語に蛍光ペンの #fff969（ページに119か所）、札 12px #2cb5bc・縁 1px・角 15px（2.49:1）を1枚に3〜14個。探し方はタブ2つ＋「実現したいこと・方法・ゴール」の3つの絞り込み。最後に事例集のダウンロードの申し込み（名・姓・会社・メール）。
- **ドキュメント**：users.soracom.io/ja-jp/docs/ は 1.80MB。8区分の見出し 26px/820、サービスのカード25（363×164・#f6f6f6・角 5px・影 0 0 16px）、左に50のリンク、Algolia の検索、API リファレンス・Product Updates・Status・フィードバック、明暗の切り替え。書体は Source Han Sans JP の可変（420／820）＋Aeonik。
- **データと重さ**：PC top 13.43 / features 9.54 / pricing 8.23 / customers 23.65 / docs 1.80MB（SP 12.87 / 9.52 / 8.22 / 23.62 / 1.80MB）。トップは PNG 7,079KB。機能は YouTube の player 約3.4MB、料金は AI の相談窓 wisora 1,058KB・Ptengine 335KB・カートの JS 162KB を2回ずつ、描かない Noto Sans JP の Google Fonts の CSS 336KB も。事例は PNG 15,715KB。トップの外のスクリプトは18ホスト。JSON-LD は Yoast の CollectionPage・WebPage・BreadcrumbList・WebSite だけで、Product・Offer・FAQPage は0。
- **見た目**：字は灰みの青 #596a7c（白に 5.56:1、料金ページで310回）、見出し #1c2127、青緑 #34cdd7・#23a3b3、藍 #114758、黄 #f4d636 は相談だけ。書体は Source Han Sans JP の1つ、題 900、字間はすべて normal。本文 PC 14px・SP 11〜13px、料金に 10px が61か所。動きは all .3s ease（106）と all .3s cubic-bezier(.16,1,.3,1)（48）。テーマの CSS に reduce の規則0（WordPress・プラグインの中だけ）。inspect（トップ）FAIL 5・WARN 18。

### Takumi byGMO（GMO Flatt Security 株式会社、セキュリティの AI エージェント・国内）https://flatt.tech/takumi — 2026-12-19
- **最初の画面**：h1「AI時代の脅威に備え／セキュアな開発を支える」52px/700・行 1.3・字間 .04em・#032273（SP 24.96px の3行）。説明 16px/1.8 の61字。PC のボタンは「お問い合わせ」208×68（linear-gradient(60deg,#032273,#2396fa)・角 100px・20px/700）と「まずは使ってみる」248×68（白地・縁 1px 紺）。SP は「まずは使ってみる」を display:none にし、「資料ダウンロード」358×70 を出す（3つ書いて幅で1つ隠す）。右に 3D のマスコット（虫眼鏡のパンダ 272×378・PNG 99KB）。地は 135deg #f3f5fc→白。ヘッダー sticky 80px の右にも同じ2つ（198×46）。最初の画面の下端にロゴ 19（120×79、10＋9 の2段、動かない）。
- **製品の見せ方**：製品の窓は出さない。同じパンダに機能ごとの道具（虫眼鏡・ゲート・積み木・コンテナ・ノート PC・金槌）を持たせた絵を、メガメニュー・製品カード 80×80・機能ページに置く（確かめた絵は14枚以上）。頻度の比べる図は SVG：手動（年次）は虫眼鏡3＋ウイルス6、非AI のツールは虫眼鏡28＋ウイルス6、Takumi は虫眼鏡28＋チェック。PC は viewBox 1074 幅、SP は 552 幅で記号を半分（14）にした別の SVG。良い段だけ紺 2px の枠・地 #f2f5fc・札「Takumi のアプローチ」（top:-17px）。下に紺のカード3枚 379×181（精度・速度「数時間〜1日程度 / 回」・費用「7万円〜 / 月」）。
- **機能の並べ方**：「01 脆弱性検知・修正」3（診断・自動修正・AIペネトレ）と「02 開発時のマルウェア対策」4（Guard・Runner・Images β・Agent for Endpoint）の2列。1機能は 502×106 の行（白地・縁 1px #e1e6f2・角 8・絵 80px・名前・一文・右下の ↗ がホバーで #007cff）。機能ページ（/features/assessment）は CHALLENGE → APPROACH（円グラフ SVG：ロジックの脆弱性 40.8%・認可 21.9%・認証 9.1%、集計期間つき）→ COVERAGE（7区分45項目の表を開いたまま）→ 利用の流れ4段 → REPORT 3部 → AUTO FIX 3段。
- **料金表**：トップの料金の章も料金ページも、頭は「月額 ＝ 基本料金 70,000円/月（税抜）＋ 利用枠を超えた分の従量課金」の式。カードは2枚（433×・padding 32・角 12、基本プランだけ縁 2px 紺、おすすめの札なし）：基本 70,000円（Poppins 48px/700）・250クレジット/月（3機能共通）・Guard 15ユーザー・Runner 月3,000分×2／エンタープライズ「要お問い合わせ」28px・1,000クレジットから（3か月有効）・請求書可。下に OSS 開発者向け（無料・審査）の横長1枚。超過は4枚：280円/クレジット・Runner 1円/分（cicd-sensor 0.5円/分）・Guard 500円/トークン（トップでは「500円/月・ユーザー」）・Agent 1,000円/月・デバイス。月年の切り替えなし（1か月の自動更新・いつでも解約・返金なし）。上限：「クレジットが上限に達した場合は自動的に利用が停止され…購入したクレジット以上の利用は発生しません」。税抜をカードの下に 14px #666。試算の部品は無い。
- **試すまで**：無料の試用なし。「まずは使ってみる」は cloud.shisho.dev/hello/takumi → Keycloak のログイン（メール1欄＋Google、新規登録は文字のリンク、6.7秒）。料金ページの流れは3段（アカウント登録 → Stripe で決済 → すぐ利用）、その下の 24px のボタンの直下に「1ヶ月のみ利用も可能・商談不要・今日から使える」（緑 #00b377 の丸）。基本プランのカードのボタンは「資料ダウンロード」で、カードからは申し込めない。
- **事例と信頼**：トップに声3つ（373×530・角 16・影 0 0 16px rgba(0,35,115,.1)、ロゴ → 引用（紺・両端ぞろえ）→ 顔の丸・名前・部署）。事例は /takumi/voice/hacobu-guard/ の1件だけで一覧なし。h1 は課題の文、下に札5つ（全社導入・GitHub Actionsで利用・従業員端末で利用・MDMで一括配布・端末200台以上）、本文は背景 → 活用 → 一括展開（Mac と Windows 各100台超・約2週間）→ 効果。右の列にボタン2つ。提供元のセキュリティ3つ（ISMS・データは国内で学習なし・自分も定期診断）、メディア4件、脆弱性の速報3件。
- **ドキュメント**：shisho.dev/docs/ja/t/（Docusaurus・2.06MB のうち JS 1,891KB）。トップは 1,935px で「できること4・使い始める3段・歩き方8章」だけ。「Markdown で見る」、Pagefind の検索、言語・明暗。
- **データと重さ**：PC top 3.99 / features 3.61 / pricing 2.88 / customers 2.66 / docs 2.06MB（SP 3.60 / 2.75 / 2.73 / 2.40 / 2.06）。Astro の静的な書き出しで自前の JS は開閉だけ、@keyframes 0。いちばん重いのは Google Fonts の Noto Sans JP 300〜900 の CSS 672KB。タグ込みのホストは35（GTM 2,666KB・Meta 1,112KB はページ本体 1,751KB より重い）。JSON-LD は5ページとも0。
- **見た目**：紺 #032273（112回・白に 14.19:1）と青 #2396fa（3.08:1）の2色を、ボタン 60deg・h2 と料金の帯 90deg・ホバー 240deg のグラデーションで使い回す（h2 の字もグラデーション）。赤 #d22550 は悪い側（課題の番号・「精度：低い」）だけ。書体は Noto Sans JP の1つ、値の数字は Poppins、英字の札は Montserrat。動きは cubic-bezier(.4,.4,0,1)：既定 .3s、主ボタン all 1.2s と ::before の 240deg を opacity .4s、FAQ は ::details-content の block-size .3s（allow-discrete）。reduce の規則は速報の一覧の1か所だけ。inspect（トップ）FAIL 2（gradient-text）・WARN 18。

### ロリポップ！レンタルサーバー（GMOペパボ株式会社、ホスティング・国内）https://lolipop.jp/ — 2026-12-23
- **最初の画面**：2枚のパネル（AIホームページ／レンタルサーバー）を grid-area 1/1 で重ね、面の下の真ん中のタブ 248×29（1つ 118×29・12px、選んだ側は #04132b に白 600）で opacity .4s ease に入れ替え。role="tablist"・矢印キー・隠す側は aria-hidden と inert。h1 は見えない文で、見える題は p の 48px/700・字間 −.02em（SP 24.18px）。大きさは `--fv-u: max(.53px,.0694vw)`（1440px で 1px）に掛ける。面 1402×621・角 24・100deg #f5f3f3→#fff6f1→#ffe2cf→#ffd2c9。ボタンの真上に「無料お試し10日間・クレカ登録不要」18px/600、ボタン 225×56（#04132b・角 8・影2段）。2枚目の題は 64px/700 で、写真3枚が .9s cubic-bezier(.2,1.12,.32,1) で入り 8s で ±6px 浮く（reduce なら付けない）。自動で回す .is-auto と進みのバー（--top-fv-interval）は CSS にあるが、測った日は付かず8秒で替わらなかった。
- **製品の見せ方**：AI の画面3枚を傾けて重ねた1枚の webp 219KB（fetchpriority="high"）。DOM の模型は無い。/rentalserver/ の「メール→ドメイン→SSL→サイト公開（公開中）」の図は CSS だけの 7s のくり返し（遅れ .2s・.9s・1.6s・2.75s、点は offset-path「M240 100 H372」を 30〜40%）。
- **機能の並べ方**：/rentalserver/developers/ は「MCPサーバー（AIツール向け：Claude Code・Claude Desktop・Cursor）／公開API（開発者向け：Personal Access Token）」の2列 → できること11枚（操作の名前。MySQL・cron・FTP の3枚は「近日公開」）→ こんな使い方5（言う言葉で書き、MCP 3・API 2 の札）→ ドキュメント2つ → 使えるプラン3枚（スタンダード以上）→ FAQ 7。
- **料金表**：5プラン、月年の切り替えは無く、契約期間 1・3・6・12・24・36ヵ月で月額が下がる（スタンダード 1,265→1,210→1,122→957→770→605円、−52.2%。エコノミーは 1〜24ヵ月 231円・36ヵ月 121円）。カードの「605円/月〜」は36ヵ月の値だが、カードとトップに「36ヵ月」は0回。税の表記は0件。カード 190×538（札つき2枚は 570：ライト 青 #0f78c6「はじめやすい格安プラン」、ハイスピード 赤のグラデーション「ビジネスのサイト利用で人気」）、値段 40px/700。仕様の破線の語は :hover だけで説明が開く。比較表は期間の表8行＋主な機能29行（7区分）＋Webサーバー仕様16行＋メール仕様15行＝68行、開閉なし・thead は貼りつかない。計算機はボタンで右下に fixed の窓 365×240（頭 #147ecc）、プランを選ぶと期間とオプション4つが出て 520px（height .2s）、「−」で 230×32。結果は「初回支払額」「ひと月あたり（初期費用除く）」の2つと内訳（「サーバー利用料金（605円 x 36ヵ月）21,780円」）。期間の既定は1ヵ月。オプションは初回に1ヵ月分だけ入り、「ひと月あたり」には全額が足される（SSL は計算機 2,420円・カード 2,016円/月〜）。閉じる・畳むのボタンは名前が空。
- **試すまで**：10日間・クレカ不要・「お試しのまま手続きをしなければ、契約は終了します」（FAQ）。ただし 2026-10-24 から新規の申し込みを止めていて、/order/form/ は HTTP 503 の案内（h1 32px「現在、レンタルサーバーの新規お申し込みを停止しています」→「お知らせを見る」→ AI ホームページを勧める）。料金ページの「無料で試す」「無料ではじめる」9つのうち8つがそこへ向いたままで、停止を書くのはトップの2枚目のパネルの 14px の1行（地の橙と 2.2〜2.8:1）だけ。
- **事例と信頼**：/case/ は声7（動画 766×434 autoplay・muted・loop・controls の mp4 2,004KB＋poster.png 906KB、カードの横送り）と、ご利用事例25件のサイトの画面の3列（角 12・影 0 3px 6px .06、下に業種の札 12px とサイト名の外部リンクだけ、絞り込みなし）。数字はトップの紺の面に月桂樹の記章3つ（HostAdvice の国内シェア NO.1・累積利用者数 250万人・運営実績 25年、注「2026年9月30日確認」）と「チャットサポートの満足度 90%以上 ※1（2026/01/01〜08/31 のアンケート）」。稼働率の数字は無く、比較表に「24時間有人監視・Web改ざん通知・データセンター 国内」。
- **ドキュメント**：/manual/（同じサイトの中）。目的のボタン12＋キーワード検索（299×40・placeholder だけ・「全角スペースで AND 検索」）＋区分10・100本（契約・お支払い 20 がいちばん多い）。「SSL」の検索は /search/manual/?limit=10&page=1&keyword=SSL・39件・10/30/50件、6.0秒。MCP・API のドキュメントは区分に無い。
- **データと重さ**：PC top 6.45 / features 3.01 / pricing 3.51 / customers 9.29 / docs 3.01MB（SP 4.69 / 2.88 / 3.52 / 7.40 / 2.89）。全ページで style.css 523KB（色の字面 2,280・異なり 449、MDL の名残 #3f51b5 52回）・jQuery 3.7.1＋migrate・Vue の components.js 166KB・Material Icons 126KB。トップは声の動画 1,844KB も読む。タグ込みはトップ 11.48MB・66ホスト（GTM 3,351KB）。構造化データは BreadcrumbList だけ。トップに pageerror「headerSearch must be a HTMLElement」。
- **見た目**：地 #f5f3f3、見出し #1f2124、本文 #3c3c3c・#403230、押すもの #04132b（角 8）・#10131c（角 4）、赤 #ef2e08・#ff2a00、赤橙のグラデーション #fe6248→#ff8431→#ffa86e→#ffe2cf。Noto Sans JP の1本・palt、body 14px/1.78・字間 .06em、700 と 600 が中心。transition は .3s・.2s・.25s の ease が中心、跳ねは (.34,1.56,.64,1) と (.2,1.12,.32,1)。reduce の規則 12。inspect（トップ）FAIL 5（pageerror・13px 未満 28%・グラデーションの字 6）・WARN 19。

### DeployGate（株式会社DeployGate、テスト版アプリの配布・国内）https://deploygate.com/ja — 2026-12-27
- **最初の画面**：148deg の #12100f（35.07%）→ #363433 の面 819px（下 120px はロゴの帯、地 rgba(255,255,255,.08)・上下 40px・20s linear infinite）。h1「開発中のアプリを URL ひとつで チームに届ける」72px/86.4px・700・3行（SP 40px）、説明 20px/32px・93字。主ボタン「無料で試す」360×50・#19b368・白 20px/700・角 6、副ボタン「Claude Code / Codexではじめる」360×46・白・#363433 16px・星の印 → 同じページの AI Setup（4,882px 下）。右に製品の画面の PNG 960×960 を 480px（725KB、緑の光は画像に描き込み、768px 未満で display:none）。ヘッダー 72px は地なし・absolute。Intercom が右下で4択の吹き出しを自分から開く。
- **製品の見せ方**：実画面の画像1枚・Vimeo の動画（サムネイル 1040×585、押すと iframe autoplay）・AI Setup のコマンド4行。機能の章の絵は緑一色の服の人物の PNG 480px、後ろに淡い三角 triangle.png（840×680・282KB）を4回、大きさと位置を替えて敷く。
- **機能の並べ方**：機能別（Distribution・Capture・Workspace・Integration＝製品のメニューの名前）を「英字の小見出し 20px/700 #19b368・下線 3px → 題 48px/57.6px 2行 → 2段落 16px/24px → 『機能の詳細をみる』320×50 → 絵 480px（左右交互）」で4回。課題別の入口は Use Case の業種3枚（ゲーム・金融・小売）で、トップと /features の下の両方に同じ3枚。/features/distribution はトップの題を h1 56px にし、小機能4つ（h3 40px・画像 400px 左右交互、動かない）。AI Setup は 720×539 の面（119.88deg の rgba(209,237,255,.88)→rgba(237,219,255,.88)・縁 #45a6e5・角 16）に Claude Code／Codex の 120×38 のボタン2つ（aria-pressed・all .15s）、替えると前置き・手順の名前（紫 #8e52cc）・コマンド（等幅 16px の欄 654×46）の4つが全部替わる。コピーは 28×28（aria-label「コマンドをコピー」）、押しても印が替わらない。
- **料金表**：4枚、名前の上に規模の札（個人開発向け・小規模企業向け・中小企業向け・大企業向け 13px/700）。Free 無料（2名）／Lite 3,520円/月(税込)＋クレジット（人数無制限）／Flexible 16,500円(税込)〜・4メンバー/月・1メンバー追加ごとに+2,200円（4〜49名）／Enterprise 見積もり（ボタン2行目に「45日間無料トライアル」）。月年の切り替えなし。トップの4枚は Flexible だけ縁 4px #19B368 と緑の頭、「オススメ」#FFB10D の丸い札（16px/700・-15px はみ出す）、赤 #d1436d で「年間契約は2ヶ月分OFF ※請求書払いのみ」。/pricing は古い Rails の画面（Lato・inspinia の CSS）で4枚とも縁 1px #19b368・274×428・札なし。比較表 26行×5列・1130px・区分の見出し4（アプリ配布・キャプチャ・Instant Device・サポート・その他）・全部開いたまま・頭は sticky でない。超過は Lite だけクレジット：1,000cr＝1,760円（1cr＝1.76円、2,000・10,000・50,000cr も同じ単価）、注「1,000crはデータ転送量の場合10GB相当、Instant Deviceの場合約14分相当」＝比較表の 100cr/GB・70cr/分。Free・Flexible の超過は「転送停止」「利用停止」。FAQ は details 6（開いて +108px、動きなし）。
- **試すまで**：/app/register/signup は Workspace Name（Can be changed later）と Email の2つ＋「Agree and proceed to registration」、別に Sign up with GitHub／Google。日本語のブラウザでも英語で出る。「カード不要」の表記は無い。
- **事例と信頼**：ロゴ6社の帯（高さ 40px）。User's Voice は緑 #19b368 の帯 835px にカード 720px（白・角 12・影 lg・内側 32・間 80px）、今以外 opacity .5、矢印 48×48（名前なし）、800px を一度に移す・自動送りなし。インタビュー7件、1件（/interviews/mixi）は写真の頭 1440×640 → 企業情報の箱（#f0efed、ロゴ・URL・事業内容・ご利用中のプラン）→ 問答（本文 20px/40px、問い #82807e、話し手の名前は緑）・写真 1800×1200 を 800×533 で5枚 → その他の導入事例3枚（371×384・角 16・box-shadow .15s）。導入社数・稼働率・認証の数字は無い。JSON-LD は5ページとも0。
- **ドキュメント**：docs.deploygate.com（Docusaurus・Algolia・Lato・Statuspage の埋め込み）。入口は読む人の役割の6枚（開発者・管理者・テスター向けガイド、API リファレンス、Developer Tools、リリースノート、300×323・#faf8f7・角 8）。h1〜h3 は0。
- **データと重さ**：PC top 7.37 / features 5.97 / pricing 6.77 / customers 8.12 / docs 1.19MB（SP 7.47 / 6.07 / 2.47 / 8.22 / 1.33）。Intercom の JS 6本がトップで 3,709KB、自前のドメインの mixpanelTracking-*.js 449KB、製品の画面 PNG 725KB（SP で描かないのに読む）。/pricing は inspinia の CSS 630KB＋429KB・Lato 896KB・Google Optimize の optimize.js 317KB。事例は JPEG 2,618KB。WebP・AVIF・先読みなし。
- **見た目**：Tailwind v4（root.css 50KB）。色は #19b368（CSS に19回）・#363433・#12100f の3つが骨、紫 #8e52cc と青の面は AI Setup だけ。白 on #19b368 は 2.73:1。書体の指定は "Open Sans", sans-serif だけで和文は端末の標準、字間はどこも normal（Inter も読むが先頭に指定した要素なし）。動きは color・background-color の .2s／.15s cubic-bezier(.4,0,.2,1) と marquee 20s だけ、prefers-reduced-motion の規則0。

### fincode byGMO（GMOイプシロン株式会社、料率1つのオンライン決済 API・国内）https://www.fincode.jp/ — 2026-12-31
- **最初の画面**：地 #000054。h1「今すぐ導入できる／オンライン／決済サービス」＋「fincode byGMO（以下、fincode）」54.86px/82.29px・300・字間 0.2em（1470px 以上 56px、SP 35.1px）。箇条3行「無料で試せるAPIテスト環境を即時発行」「本番環境のお申込みもオンラインで完結」「初期費用・固定費用がかからない料金体系」（字間 .14em・行 2.4）＋注「※決済手数料については料金ページ」。ボタン2つ 230×47・角 50px：主「今すぐ始める」#ff0078 白字 3.80:1（ホバー #b8006d 6.44:1、.5s）、副「資料請求」縁 1px 白→別ドメインのフォーム。右に動く WebP 2枚（管理画面 930×580・60コマ・7,609KB／決済画面 280×540・99コマ・3,324KB、loop=1、入りは scale(1.2)→1 の 1s linear）。SP は 110KB の PNG だが PC の WebP も読む。GMO 共通の帯 28px、ヘッダーは固定しない。
- **製品の見せ方**：動く WebP・Lottie（決済代行の図、半分見えたら1回・最後の10コマ手前で止める）・コードの画像3枚。DOM の模型・動画なし。
- **機能の並べ方**：決済手段ごとのパネル16枚（赤 #ff0078 3・緑 #18ba7f 3・青 #00a2f2 5・透明 5、-45deg の rgba(色,.302)→色）、大きさは max 10／large 2／medium 2／short 2。型は「手段名 13px → 題2〜3行（使う場面：『レジでバーコードを見せるだけ。』）→ 1〜2文 → 注 → more」。強みは3章×3項目（クイックスタート／機能・オプション／サポート＆セキュリティ）をトップと /merit/ で同じ形に。
- **料金表**：プラン0・年払いなし・おすすめなし。頭に「初期費用・月額費用 0円」「カード決済手数料 3.6%」の2枚（Roboto 300・117.55px・#00acff、SP 62.4px）。決済手段8つ（カード・Apple Pay・Google Pay・コンビニ・Amazon Pay・PayPay・口座振替・銀行振込）がすべて 3.6%、PayPay のデジタルコンテンツだけ 9.0%（審査でどちらか）、コンビニ最低150円・口座振替／銀行振込 最低130円（口座振替は失敗でも発生）。「その他の手数料」5項目（サブスク・プラットフォーム・3Dセキュア・キャンセル・振込事務）に 0円を1回。オプション8つは単価の下に「発生する／しない条件」を1行（「Web登録の成功時のみ発生」「控除ができなかった場合は発生しません」）、依頼書登録は「100円 → 今だけ 0円・今後100円に有料化を予定・予告なく終了」。数字は 0円・オプション 70.5px、主の料率 52.9px。相談は「～3.6%」＋参考基準「年間取引金額が5億円以上」。税はオプションにだけ「(税抜)」。入金サイクル（月末締め・翌月末）を料金の頭に図で。
- **試すまで**：「今すぐ始める」→登録。/merit/ に「お名前とメールアドレスのみ」「最短1分」「登録後、すぐにテスト環境」、本番の審査は「最短4営業日」。カードの要否は書かない。資料請求・見積り依頼・問い合わせの3つの相談の道。
- **事例と信頼**：事例のページ0（/case/ は 404）。トップにロゴ15社の帯（slick speed 5000・linear・6枚、止めるボタンなし）と中央に「提携企業 みずほ銀行」。数字は親会社 GMOペイメントゲートウェイの約15万店舗・約15兆円（2023年9月末、※で注）。PCI DSS・ISMS・3Dセキュア無償・チャージバック無償。稼働率なし。
- **ドキュメント**：docs.fincode.jp（Nuxt）。入口は「fincodeについて知る」「fincodeで開発をはじめる」の2列×3枚、ナビ8＋検索（ラベルなし）。製品サイトのナビに「MCPサーバー」。robots.txt は AI のクローラー13を名指しで Allow（「AIO施策」）。
- **データと重さ**：PC top 21.52 / features 10.07 / pricing 6.16 / merit 7.51 / docs 3.55MB（SP 21.27 / 10.01 / 6.11 / 7.65 / 3.50）。全ページで Lottie の payment_credit.json 1,227KB・payment_conv.json 1,024KB を読む（置き場所は決済手段のページだけ）。app.css 1,002KB・40,312行（全部の値を「1470px 以上は px／900〜1469 は px÷1470 の vw／899 以下は 375 基準の vw」の3回書く）。画像 150枚に lazy 0。タグ込み 25〜29 ホスト（GTM 1,651KB）。JSON-LD はトップ14種（FAQPage 9問・DefinedTerm 7語・Offer）、料金は Offer＋UnitPriceSpecification（price 3.6・unitText "%"）。
- **見た目**：#000054 の地、字は白・rgba(255,255,255,.9)・#b8b8cf（9.57:1）、数字と小見出し #00acff（7.40:1）、面 rgba(184,184,207,.09)・角 12px。Noto Sans JP 100・300＋Roboto 100・300・400（Google Fonts）。font-family を body でなくクラスの一覧に当てたため、FAQ・用語集・料金の手段名が Times New Roman（トップの字の 39%、料金 51%）。出てくる動きは opacity と top 25px の 1s cubic-bezier(0,.24,.15,.93)、背景のリボン 33〜180s infinite。prefers-reduced-motion の規則は FAQ の＋の1つだけ。inspect（トップ）：FAIL 1（SP の本文の 41% が 13px 未満）・WARN 18。

## 真似る型
見本17（Resend・microCMS・Studio・Supabase・Vercel・Mackerel・Railway・PAY.JP・PostHog・WorkOS・MagicPod・SkyWay・SORACOM・Takumi byGMO・ロリポップ！・DeployGate・fincode byGMO）に共通するもの、または1つで測った値を出発点にするもの。値の出どころを添える。
1. **行動は「試す」が主、副は読み手で決める**：Resend は「Documentation」（開発者がそのまま読む）、microCMS は「ビジネス職向けページ」（決める人を分ける）。Studio は「製品資料をダウンロード」（決める人へ渡す資料）。主は塗り、副は枠か文字（Studio は副を青い絵のボタンにして、主より目立つ）。登録の欄はメールとパスワードほどに少なく、カード欄なし（microCMS は「＼ クレジットカードの登録不要 ／」をボタンの直前に）。
2. **コードをどこに置くかを先に決める**：使う人が開発者だけなら2画面目に言語の切り替えのあるコード欄（Resend 13言語）。編集者や決める人も読むなら、トップは「管理画面 → API」の1枚にして、コードはドキュメントへ（microCMS は4ページでコード0、機能のカードの最後にドキュメントの「設定方法」）。
3. **料金は4枚、最後は「お問い合わせ」**：Resend（Free・Pro・Scale・Custom）、microCMS（Hobby・Team・Business・Enterprise）。個人と法人の両方が使うなら、Studio のように最初の切り替えを「ビジネス利用／個人利用」にして3枚ずつ（Enterprise は法人側の最後）。入口の文言は3枚で同じ。従量の単価と、上限を超えたらどうなるか（Resend の超過 $0.90/1,000通、microCMS の「超過時はAPI停止」「+20円/GB」）を表の中に書く。
4. **比較表は区分ごとに見出し、行の名前から説明へ**：Resend 6区分45行（全部開いたまま）、microCMS 8区分46行（`<details open>`・見出しの行 sticky・42行がヘルプへ）。SP は横スクロールにせず、行の名前を残して1プランずつ見せる（microCMS の 1024px の横スクロールは行の名前が流れる）。
5. **ドキュメントは別のサイトにして、製品サイトから深いリンクで入る**：Resend は明るい別デザイン（目次・On this page・検索・AI への質問）、microCMS は別の Next.js のサイト（チュートリアル8・APIドキュメント3）。どちらもヘッダーに戻り道（ログイン・新規登録）を持つ。

6. **年払いの値を大きく、もう一方の値を同じカードに小さく**：Studio は ¥3,980 /月（年払い）40px の下に「月払いの場合：¥5,460/月」12px。切り替えを押さなくても両方読める。比較表の価格にも払い方を書く（Studio は書き忘れ）。
7. **比較表は決め手の区分だけ開いて始める**：Studio は8区分のうち公開・CMS・フォーム・ユーザー管理を開き、便利機能・セキュリティ・サポート・お支払いを閉じる（button＋aria-expanded）。microCMS は全部 `<details open>`。
8. **最後の帯は3つの道**：Studio は「無料で試す／テンプレートから／プロに頼む」を全ページの最後に。作る道具なら「自分で・見本から・人に頼む」で、使う人の手間の順に並べる。

9. **使う量で値段が変わるなら、料金の下に「プラン＋使う量−含まれる分」の見積もりを置く**：Supabase は Pro／Team と、プロジェクトごとの11段のスライダー（Micro $10〜16XL $3,730）、左に Plan・Compute・Credits −$10・Total。Resend は件数の9段のスライダーで合うプランだけを残す。どちらも段ごとに中身（Supabase は RAM・CPU・接続数）を出す。足した行は外せるようにし、数の書式を1つにそろえる（Supabase は消せず、合計だけ $3745）。
10. **価格とプラン名を等幅の書体で組む**：Supabase は Source Code Pro で FREE・PRO と $0・$25・$599 を 46px。開発者向けなら、コードと同じ書体で桁をそろえる。
11. **機能ページの題の下に、本物と同じ型の DOM の表かコード**：Supabase /database は列の型（int8・timestamptz・bool）と NULL まで再現した20行。Resend は2画面目に13言語のコード欄。画像にせず文字にすると、選べて軽い。
12. **AI に読ませる道を料金・事例・ドキュメントに**：Supabase は「Copy as Markdown・Ask ChatGPT・Ask Claude」と /pricing.md、ドキュメントの最初に Agent Prompt。Resend のドキュメントにも AI への質問欄とページのコピー。

13. **一文の頭を濃く、続きを灰にして、見出しを足さずに話題を先に読ませる**：Vercel は顧客の章「Notion powers millions｜of agent conversations…」と機能の9枚「Develop.｜GitHub, Bitbucket…」で、頭 #171717（17.18:1）・続き #4d4d4d（8.10:1）。続きの灰も本文の基準（4.5:1）を超える色にする。
14. **製品の画面の代わりに、顧客のサイトの画面で章を作る**：Vercel のトップは「約束の h2 → 顧客の画面 → 顧客名＋数字の一文 → その章の機能4つのリンク」×3、左右を交互に。配信の基盤のように画面の無い製品は、作られた物を見せる（Studio は作られたサイトの動画）。
15. **長い比較表は、頭に検索欄を貼りつける**：Vercel は 156行の頭に検索欄（sticky top:64px）、小区分の名前でも当たり、0件の一文あり。件数を aria-live で伝えるところまで作る（Vercel は空のまま）。
16. **エージェントに渡す一文をボタンでコピーさせ、同じ一文をドキュメントにも見せる**：Vercel の「Onboard your agent」は get-started.md を読みに行かせる一文をコピーし、失敗したら何が失敗して次に何をするかのトーストを出す。Supabase はドキュメントの最初に Agent Prompt。Markdown の料金表（Vercel・Supabase の /pricing.md）は画面と同じデータから作る。
17. **重い演出は reduce で「作らない」**：Vercel は WebGL の canvas を作らず、SP の文字化けと marquee 40s も止める。Resend・Studio は reduce でも 3D と動画を読み込む。

18. **使った分の料金は、最低利用料金を一番上に、単価を同じ形で並べる**：Mackerel は最低利用料金 2,180円 48px の下に単価5つ 44px を2列、単位（/台/月・/1GB・/1Mスパン）を値の右に 12px で2段、無料枠と切り上げを単価の真下に 12px。「利用が無い月は請求しない」まで囲みで書く。合計の計算の部品は無いので、作るときは型9（Supabase の見積もり）を足し、「足した額と最低利用料金の大きい方」を出す。
19. **登録なしで触れる本物の画面を、ヘッダーと本文の帯の2か所に**：Mackerel の「デモを体験」（ヘッダー 107×32）と「ライブデモを いますぐ体験」の帯（「登録不要・データ投入不要」）。動く模型を作る代わりに、見本のデータの入った本物の画面を開かせる。
20. **SP の比較表は、同じ DOM を display:contents で崩して 85% のカードを横に送る**：Mackerel は PC の格子（頭 sticky top:100px）を SP で `repeat(2,85%)`・scroll-snap のカード2枚にし、行の名前をカードの中に残す。プランが2〜3つなら select（Linear・Vercel）より一度に比べやすい。
21. **事例の問答の前に「用語解説」の囲み**：Mackerel は APM・MCP サーバーを2〜3文で説明してから問答に入り、写真のキャプションに撮影の月を書く。読み手に決める人（開発者でない人）が混ざる道具で使う。

22. **使った分の料金は、題の横に「使用の階段」の絵**：Railway /pricing は h1 の右に使用率 0〜100% の階段の線と等幅の注「Only pay for active CPU and memory」。箱の大きさを選ぶ料金でないことを数字より先に絵で言う。
23. **カードの値段は「最低利用額＝含まれる使用分」**：Railway は Hobby「$5 minimum usage」＋「Includes $5 of monthly usage credits」、Pro $20／$20。定額のように読めて、超えた分だけ従量と分かる。秒の単価には月の目安（$10 per GB-month など）を必ず添える（Railway は主な3行で書かない）。
24. **無料は横長の1枚、有料は3枚**：Railway は Free を 1160px の3列にし、下に有料3枚、Pro だけ 16px 上＋縁 #3d2259（札なし）。
25. **Enterprise の手前に月の約束額の段**：Railway は $1,000／$2,000／$5,000／$10,000 で HIPAA → SSO・SCIM → サポート → 専用 VM が開き、上の段は「Everything above, plus」。問い合わせ1つで終わらせない。
26. **機能の章ごとに「Alternative to」と乗り換え元の道具**：Railway /features は6章すべてに（Build → docker・heroku・cloudrun、Monitor → datadog・sentry・grafana）。開発者は置き換える道具の名前で範囲をつかむ。

27. **料率で払う料金は「プラン名＋おすすめの売上の幅＋料率（大）＋月額の札」の行で並べる**：PAY.JP /plan は料率を Wix 30px・-.04em、月額を #ebf2ff のピル。固定費0は「導入費用・返金費用・トランザクション費用 0円」の3つで言う。おすすめの幅は (月額の差)÷(料率の差) の分かれ目から出す（PAY.JP は 400万／2,000万と書き、分かれ目は 385万／1,579万でずれる）。
28. **売上を1つ入れて全プランの手取りを並べる試算に、一番得な行と分かれ目を足す**：PAY.JP は入力1つ・全角を半角・他社の標準を灰の1行まで。足すもの：一番得な行の色と字、空・マイナス・上限のエラーの文、列名は「手取り」。
29. **開発者の章だけ地の色を変え、言語のタブと応答を並べる**：PAY.JP は紺 #132942 に7言語の role=tab（矢印キー・tabindex -1）と応答の JSON。本文の言語の一覧はタブと同じデータから作る（PAY.JP は本文に Perl、タブに無い）。
30. **時間は1つの変数の掛け算、reduce は変数を 0s にする1行**：PAY.JP の `--duration-base:1s`（ホバー ×.12、開閉 ×.3）。流れる帯には停止ボタン（aria-label を停止／再生で替える）。
31. **文字の段は clamp の1次式で 375〜1440px を連続に、色はトークン11個から出ない**：PAY.JP の h1 26→40px・本文 15→16px、色リテラルはほぼトークンの定義だけ。
32. **ドキュメントの入口で API の版を選ばせる**：PAY.JP は v1（既存向けに提供継続）／v2（新規）の2枚に、対応の決済手段と未対応（定期課金・Platform）を書き、移行ガイドへ。新しい版のページに「Markdown をコピー」「AI で開く」。

33. **料金の題を「無料で済む人の割合」にし、製品ごとの月の無料枠を並べてから、プランは「無料 → 超えたら従量」の2段だけにする**：PostHog /pricing の h1 60px「97% of companies use PostHog for free.」→ 19製品の枠（1M events・5K recordings…・「Resets monthly」）→ 白い Free（START HERE）と点線の Pay-as-you-go を「Hit a limit? Add a card」の矢印でつなぐ。割合は数え方と時点を添える（PostHog は無い）。
34. **従量の下に、製品ごとの「請求の上限」を約束として書く**：PostHog は Free のカードに「Usage stops at the free tier limits」、Pay-as-you-go のボタンが「Set billing limits」、FAQ に上限を超えるとイベントを捨てること。上限で止まったとき何が起きるか（捨てる・エラーを返す）まで書く。
35. **試算の単価の段を、/pricing.md と同じ表から作る**：PostHog は識別 10M で画面 $1,080＝表から $1,080.00、100M で $5,712＝$5,712.50。K・M の入力（5M・800K）を読む。間違った入力は文で止める（PostHog は黙って 0、反面教師）。
36. **試すの横に、同じ大きさで「AI に入れさせる」とその1行**：PostHog のトップの札は Get started／Install with AI（203×47 ずつ）と `npx @posthog/wizard`、製品ページは `npx @posthog/wizard mcp add`。
37. **製品ごとのページの左に Product・Pricing・Docs・Learn を置き、機能の窓から単価と入れ方へ出ずに届かせる**：PostHog /product-analytics（role=tab 4つ・8項目の目次・ページ内検索）。
38. **製品の模型は動かしてよいが、reduce では最後の形で出す**：PostHog の Live events は最初から10行、Claude の窓は全文。ただしカルーセルの自動送りも止める（PostHog は reduce で 5秒ごとに送る、反面教師）。
39. **主ボタンは明るい面に黒字、3段の板で押した手ごたえを出す**：PostHog #111 on #eb9d2a（8.44:1）、面 -4px → ホバー -6px → 押す -2px（.1s）。

40. **段ごとに下がる単価は、スライダーの溝に段の切れ目を刻み、つまみの下に「段 × 単価」の札を出す**：WorkOS /pricing の SSO（溝 8px に 15・30・50 の白線、目盛り5つ、20 で「15 × $125」「5 × $100」と $2,375）。右に同じ切れ目の段の表を置き、今の段を示す。合計は端でも消さない（WorkOS は消す、反面教師）。
41. **割引の札の率は、見せている単価どうしで割り切れるように単価を決める**：WorkOS $125→$100・$80・$65 で 20%・36%・48% ちょうど。
42. **料金の入口は「量で払う」と「年で前払い」の2枚にし、値段は下の製品ごとの試算に任せる**：WorkOS（白と #25272e、376px・角 24px、値段・札なし）。製品が多い API はプランの4枚より伝わる。
43. **最初の画面の絵を、機能の名前が順に有効になる列にする**：WorkOS のトグルの列（78px 間隔・opacity 1→.1・2.4秒に1つ Ready→Enabled）。製品の画面を見せなくても「入れると何が使えるか」が動きで分かる。reduce では最後の形で止める（WorkOS は止めない）。
44. **1機能のページの下に、料金ページと同じ試算の部品を置く**：WorkOS /single-sign-on の「Transparent pricing」は /pricing の SSO のカードそのもの。
45. **事例のロゴの壁の検索は「その会社がいるか」を1つ照らして答える**：WorkOS /customers（縁で照らし残りを .35、sticky の帯の下へ送る）。0件・2件以上は文と件数で返す（WorkOS は何も起きない）。

46. **製品画面は字を棒にした SVG の模型で「頼む → できる」の1往復だけを回し、入りは繰り返しの外に**：MagicPod の intro 1.55s＋loop 9.568s、画像0・330要素。字を棒にすると言語や UI の細かい変更で作り直さずに済む。
47. **行が入る動きは slide・dur・gap の3つの値にまとめ、gap < dur で重ねる**：MagicPod は 110・0.44・0.10 で8行 1.14s、「＋追加」の行も同じ時間とイージングで下げる。
48. **機能一覧は「端末（対象）で絞る → 先頭3件 → その他」**：MagicPod /features の97機能・5区分。使えない対象の印を灰で残す。切り替えは名前と今の状態を持つボタン群にし、role="tablist" は付けない。
49. **年払いの札は選んだ側で文を替え、率は値から計算して合わせる**：MagicPod「月契約よりも27%お得!」（緑）／「年契約の方が27%お得になります!」（灰）、27.4%。入れ替えは :has() で JS なし。
50. **最後の帯は検討の段で3つ（学ぶ・試す・相談）**：MagicPod「ご検討状況にあわせてお選びください」のセミナー／2週間の試用（カード不要）／導入相談。
51. **無料の枠は数で言い、選ばれる理由の1番の見出しにする**：SkyWay「50万回接続しても無料」（本文に「50万回までの接続と500GBまでのサーバー通信」）。開発者が先に知りたい「どこまで無料か」を題にする。
52. **料金を「開発は無料・商用は基本＋従量」の2枚にし、無料のカードに「できないこと」を印つきで書く**：SkyWay の Free「毎月の利用量に利用上限あり」「商用サービスへの利用不可」（「!」の印）。その下に、いつ切り替えるかを4段の箱（灰→青→濃紺、最後だけ地を塗る）で。
53. **使った分の試算は、内訳を「回数 × 人数 × 単価 = 金額」の式で書き、前提と切り上げの単位を注にする**：SkyWay の「100 (回) × 2 (人) × ￥10 /1,000回 = 10」「TURN利用率10%の前提」「小数点以下を切り上げたGB値」。税込は円の整数で計算し（SkyWay は浮動小数で1円ずれる）、単価の税の基準をカードとそろえる。
54. **比較表の行の名前ごとに「〜とは」を開き、請求の丸めまで書く**：SkyWay の16個（「月末に1,000回単位で切り上げ」「月額10万円を上限に日割り」）。行の名前は button にし、Tab で届くように（SkyWay の「?」は span）。
55. **機能を「形 × 中身」の掛け算の図で言ってから、機能のカードを並べる**：SkyWay の通話形態3 × 送受信メディア3（＋閉域接続）。
56. **ドキュメントの入口は「ガイド・クックブック・API・サンプル」の4区分にし、どの区分にも SDK を同じ順で並べる**：SkyWay 21・5・11・8 本。

57. **使った分で払う道具の料金は、プランのカードでなく「費用の種類 × 状態」の表にし、見出しで足し算を言う**：SORACOM /services/air/price/ の「初期費用＋基本料金＋データ通信料金の3つから構成されます」（3語を白い札）と、基本料金の準備完了・使用中・利用中断中の3列（plan-D 192.5／385／192.5円）。止めている間の値段が先に分かる。SP は表を横に送らせず、状態の切り替えで1列ずつ見せる（本家は 1240px の横スクロール、反面教師）。
58. **機能ページの料金の入口は「基本 ＋ 通信」の2つの箱と「＋」、下に初期費用と止めているときの値段**：SORACOM /services/air/ の 385 円/月 ＋ 110 円/500MB（60px/700）と「※1枚ごとに990円の初期費用」「準備完了/利用中断中は192.5円/月」。
59. **どれを選ぶかの図は、条件ごとのピルの長さで「どちらで使えるか」を見せる**：SORACOM /services/air/ の4行（全幅 1020px＝両方・右半分 468px＝グローバルだけ・3/4 744px＝容量の得意な側、縁 3px #34cdd7）。表より先に「どのカバレッジか」が決まる。
60. **料金ページの頭で、迷った人に「まず選ばれている3つ」を札で出し、特別な用途だけを2つ下に分ける**：SORACOM「まずはよく使われるものを試してみたい！という場合」→ plan-D・plan-K2・plan-DU、「KDDI 回線で LTE-M」→ KM1、「KDDI 回線で SMS」→ K。
61. **見積もりの中身を URL に入れ、送る・共有する・注文する・消すを並べる**：calculator.soracom.io の ?cart=（base64 の JSON、149ms・通信0）と Email／Share Estimate／Order Items／Reset。税の基準は料金ページとそろえる（本家は税抜と税込でずれる、反面教師）。
62. **見積もりに入れた品から、別に計算が要る月額を名指しで知らせる**：calculator.soracom.io の品目ごとの「This estimate includes plan-D D-500MB SIM. Please calculate monthly charge … at Estimate SORACOM Services」。
63. **段階で絞るときは消さずに沈める**：SORACOM トップの支援（opacity .25、8枚のまま）。沈んだ項目に「この段階では使わない」の文と、残った数の読み上げを足す（本家は無い）。
64. **事例の題の要点の語だけに蛍光ペンの色を引く**：IoT USECASE の #fff969（黒と 19.01:1）を題 18px/700 の中の「車両置き場をカメラ映像で見える化」などに。
65. **無料の枠は「1アカウントにつき毎月◯円分」と金額で言い、使えないものと持ち越さないことを同じ段落に**：SORACOM の毎月30円分（SIM の基本料金には使えない・翌月に持ち越さない）。
66. **最後の帯は「自分で買う」と「買う前に相談」を、読む人の問いの言葉で**：SORACOM「セルフサービスで購入したい → IoT ストアへ」「購入・導入前にソラコムに相談したい → お問い合わせ」。
67. **料金は式を先に1行で置き、カードと超過の単価をその式の項として並べる**：Takumi byGMO「月額 ＝ 基本料金 70,000円/月（税抜）＋ 利用枠を超えた分の従量課金」の下にカード2枚、さらに「＋ 利用枠を超えたら追加購入」の下に超過のカード4枚（280円/クレジット・1円/分・500円・1,000円）。SORACOM も「料金 ＝ 初期費用 基本料金 データ通信料金」を表の頭に置く（rules 82）。
68. **従量の不安は、止まる仕組みを1文で約束して消す**：Takumi byGMO「基本プランでクレジットが上限に達した場合は自動的に利用が停止され…購入したクレジット以上の利用は発生しません」（料金・注意事項）。
69. **頻度の差は、同じ長さの線に並べた記号の数で見せる**：Takumi byGMO の比べる図は 1074 幅の線に、年次の手動 3・ツール 28（ウイルスは残る）・Takumi 28＋チェック。SP は記号を半分にした 552 幅の別の SVG。良い段だけを紺 2px の枠と札で囲む。
70. **同じキャラクターの持ち物を替えて、機能を見分けさせる**：Takumi byGMO は7機能すべてに同じパンダ、道具だけ（虫眼鏡・ゲート・積み木・コンテナ・ノート PC）を替え、80×80 の行でも区別がつく。

71. **製品が2つあるなら、最初の画面を2枚のパネルにして小さなタブで替える**：ロリポップ！トップのタブ 248×29（role="tablist"・矢印キー）と opacity .4s の重ね替え、隠す側は aria-hidden＋inert。自動で回すなら進みのバーを出し、止める手段を持たせる。
72. **期間で値段が変わるなら「期間 × プラン」の表を骨にし、カードには何ヵ月の値かを書く**：ロリポップ！は 6期間×5プランの表（36ヵ月の行だけ「長期契約でお得！」と大きい値）。カードの「〜」の値が36ヵ月だと書かないのは真似しない。期間の切り替えを料金の頭に置き、カード・計算機の初期値・表の印を同じ期間にそろえる。
73. **払う額の計算機は「最初に払う額」と「月々」を分け、内訳を「単価 × 月数」の式で開く**：ロリポップ！の「サーバー利用料金（605円 x 36ヵ月）21,780円」。オプションの払い方（毎月か期間分か）を内訳に書き、「月々」と内訳の足し算を合わせる（本家は合わない）。
74. **AI・API でできることは操作の名前のカードで並べ、まだのものは「近日公開」の札で同じ並びに残す**：ロリポップ！/rentalserver/developers/ の11枚中3枚。使い方の例は言う言葉で書き、MCP／API の札で入口を分ける。
75. **ホスティングの事例は、置かれているサイトの画面を大きく並べ、業種の札とサイト名（外部リンク）だけを下に**：ロリポップ！/case/ の25件・3列・角 12。何が置けるかが画面で伝わる。数字の主張はトップの記章に注（確認日）つきで分ける。

76. **試すの横の2つ目の行動を「エージェントに入れさせる」にし、押した先を同じページのコマンドの手順にする**：DeployGate の副ボタン 360×46「Claude Code / Codexではじめる」→ AI Setup（等幅 16px の欄 654×46 ×4・コピー 28×28）。コピーは押したら印を替え、aria-live で「コピーしました」を返す（DeployGate は返さない）。
77. **道具ごとに手順が違うなら、同じ型のまま中身を全部替えるタブにする**：DeployGate の Claude Code／Codex（120×38・aria-pressed）で前置き・手順の名前・コマンドの4つが替わり、手順の数は4のまま。違いだけが読める。
78. **プラン名の上に、どの規模の人の段かを札で書く**：DeployGate の個人開発向け・小規模企業向け・中小企業向け・大企業向け（13px/700 → 名前 32px）。
79. **人数で増える段は「含む人数＋1人あたりの追加額」を同じカードに書き、入れた人数で額を返す部品を足す**：DeployGate の Flexible「16,500円〜・4メンバー/月・+2,200円（4〜49名）」は計算が無いので、7名なら 23,100円と読み手が掛け算をする。
80. **超過は1つの単位に寄せ、単位ごとの換算を1行の注にし、超えると止まる段は「停止」と書く**：DeployGate の 1,000cr＝10GB＝約14分＝1,760円（比較表の 100cr/GB・70cr/分と合う）、Free・Flexible は「転送停止」「利用停止」。
81. **事例の1件は読み物にする（本文 20px・行間 40px）、写真で問答を区切り、企業情報の箱に「ご利用中のプラン」を書く**：DeployGate /interviews/mixi（写真5枚、最後に別の事例3件）。
82. **配る人と受け取る人が違う道具は、ドキュメントの入口を読む人の役割で分ける**：DeployGate の開発者・管理者・テスター向けの3ガイド＋API・ツール・リリースノートの6枚。

83. **料率が1つなら、プランの表を作らず「0円」と「料率」の2つの数を頭に大きく置き、手段ごとの行に同じ値を繰り返して違いだけを注に**：fincode byGMO の /pricing/（0円・3.6% を 117.6px、決済手段8つが 3.6%、違いは最低手数料 150円・130円と PayPay の 9.0%）。段のある料率なら PAY.JP の行の型（83 と PAY.JP は同じ決済 API で、料率の数で分かれる）。最低手数料があるなら、それが効く金額の境（150円÷3.6%＝4,167円未満）も1行書く（fincode は書かない）。
84. **かからない費用は1つの箱にまとめて 0円 を1回だけ大きく**：fincode byGMO の「その他の手数料」5項目＋0円 70.5px。項目ごとに 0円 を繰り返さない。
85. **単価のすぐ下に「発生する条件／しない条件」を1行**：fincode byGMO の「Web登録の成功時のみ発生」「控除ができなかった場合は発生しません」「カード情報が更新されない場合は発生いたしません」。
86. **期間限定の値は「元の値 → 今の値・終わる予定」を同じ升に**：fincode byGMO の依頼書登録「100円/件(税抜) → 今だけ 0円」「今後100円（税抜）に有料化を予定」。構造化データ（Offer）も同じ日に替える（fincode は JSON-LD が 100円のまま）。
87. **値下げの相談は境の数字を書く**：fincode byGMO「～3.6%」の下に「参考基準：年間取引金額が5億円以上の事業者様」。
88. **FAQ と用語集を details と dl で本文に置き、構造化データ（FAQPage・DefinedTerm）と同じ文にする**：fincode byGMO トップの9問・7語。足した部品にもサイトの書体が当たっているかを確かめる（rules 98）。

## 反面教師
- 実績「17,000社以上・継続率99%」に時点・数え方なし。10月28日のトップに3月・2月のセミナーを「終了」の印なく出す（microCMS）。
- 比較表の × #adb5bd が 2.07:1、? の説明32個がホバーだけ、SP は 1024px の横スクロールで行の名前が消える。SP の本文 14.2px・注 12.4px（microCMS）。
- 事例の一覧に58件の本文 672KB を埋め、HTML 1,118KB。「リセット」が span、検索欄に label なし。PC の全ページで HubSpot の会話 約 2.5MB（microCMS）。
- トップに 3D（2.7MB）と JS 10.5MB を置き、22MB にする（Resend）。
- 料金のスライダーにラベルが無い（Resend、measure の inputsWithoutLabel=1）。
- 「Recommended」を4枚とも h3 の中に opacity 0 で置き、読み上げでは全プランが「Recommended」になる（Resend）。
- reduce でも 3D（2.7MB）と動画を読み込む。CSS 2本で規則 3,535 が重複（Resend）。
- 事例一覧の題の帯を、PNG 7枚入りの SVG（27,995KB）で書き出す。表示 1440×385 なら webp 1枚で足りる（Studio）。
- reduce でも 9,620KB の動画を読み、再生する。SP も同じ 1920×1080（Studio）。
- 事例一覧の h1 が閉じた窓の中の「条件で探す」で、見えている題は div。アイコンの文字「arrow_forward」がボタンの名前に入る（Studio）。
- 料金ページに税込み・税抜きの表記がない。比較表の価格に「（年払い）」がない。カードの割引率は計算で 22.6〜54.3% とばらつき、書かれない（Studio）。
- SP の本文 13px、13px 未満が 25%（Studio、inspect の FAIL）。
- reduce でもトップの帯・点（animation 15個）と機能ページのタブの 8秒の自動送りが動き、止めるボタンが無い。自動で送るタブに role="tab"・aria-selected が無い（Supabase）。
- ドキュメントのトップが先読みで 34.76MB（RSC 26,157KB）、事例一覧がほかのページの JSON を 2,672KB 先読み（Supabase）。
- 見積もりのプロジェクトを消せず、合計の欄だけ桁区切りが無い（$3745）。注の灰 #a0a0a0 が 2.57:1（Supabase）。
- /pricing.md と画面の料金ページが食い違う（Pro の CDN Requests・Fast Data Transfer、FAQ 13問と14問）。エージェントに読ませる版ほど古さに気づかれにくい（Vercel）。
- 事例の写真を 3840×2160 の PNG（4,533KB）のまま 974×548 に表示し、customers の PC 15.07MB の 30% にする（Vercel）。
- 比較表の検索で行が減っても、件数を読み上げない（aria-live が空。Vercel）。
- 最初の画面の3行を height で開き、h1 は2語だけで何をする道具かを言わない（Vercel）。reduce でも機能ページのカーソルの float 3s が回る（Vercel）。
- トップに予約の Calendly を本文に埋め込み、16.25MB のうち約 9.4MB（＋Stripe・reCAPTCHA 3回）をそれが占める（Mackerel）。帯は自前の HTML にし、押したら予約を開く。
- 青いボタンの白い字が 3.02:1、旧ボタンのフォーカスの輪が LESS の fade() の残りで出ない、SP の本文 14px・10.5px が 614字（Mackerel）。
- 使った分の料金なのに、台数・GB を入れて合計を出す部品が無い（Mackerel は「見積もりを依頼」だけ）。
- ヘルプの区分の帯の白い字が 8色中7色で 1.58〜3.58:1、検索欄に label なし（Mackerel）。
- 実績の数字がトップ「1,500社以上」と事例一覧「1,000社を超える」で食い違う（Mackerel）。
- カード・比較表・/pricing.md・構造化データ・/features で同じ値が5つ食い違う（Hobby のレプリカ 5／6、サンドボックスの最大 32／24 vCPU、「2,4 TB」、IOPS 100,000+／3,000、Enterprise の price "0"）。値は1つのデータから作る（Railway）。
- 単価が小数8桁の秒あたりだけで、月の目安も見積もりも無い（Railway の Memory・CPU・Volumes）。
- 製品の窓のタブ（5.18〜8.02秒）と事例のカルーセル（約6秒）を reduce でも送り、止めるボタンが無い。事例の前後のボタンに名前が無い（Railway）。
- 実績の数字をサーバーの HTML で「0+」にし、見えてから「246.6M+」に書き換える。時点・数え方なし（Railway）。
- 料金ページで支払いの入力が無いのに Stripe 1,187KB、トップで明暗2枚の SVG（500KB×2）を両方読む（Railway）。
- 試算が空・文字を 0円にし、マイナスと 10の19乗円を受け付けて手取りが負で出る。一番得な行を示さず、おすすめの境（400万・2,000万）が計算の分かれ目（385万・1,579万）とずれる。「他社スタンダード 3.6%」に出典なし（PAY.JP /plan、2026-11-27）。
- トップの h1 がロゴで、50px の題は p。最初の画面の画像のグラフの桁区切りが「10,00,000」「¥55,50,000」（PAY.JP）。
- 事例の「条件をクリア」で印だけ外れ、一覧と URL は絞ったまま（PAY.JP /casestudy）。
- 審査の待ち「最短3〜4営業日」が図の alt の中だけで、見える字に無い。Intercom を全ページで PC 961KB・SP 1,473KB（PAY.JP）。
- 同じ実績を5通りに書く（500,000+ teams・97% of users・97% of companies・600k+ companies・a few hundred thousand）、どれも時点なし（PostHog）。
- 試算の「abc」「-5」「空」を黙って 0（Free）にし、押すと「800K」を「800000」に書き替えて選択を外す。スライダーに名前・aria-valuetext が無く、valuenow が 0.4乗の内部の値、フォーカスの輪なし（PostHog /pricing）。
- reduce でトップのカルーセルが 20.1／5.0／12.1秒から 5.0秒ごとに速くなる（PostHog）。
- 年払いの割引率（20〜40%）とパッケージの値段が /pricing.md にだけあり、人の見る料金ページに無い（PostHog）。
- デスクトップのアイコンの白い名前が芝生の上で 2.20〜2.78:1、窓の地の上のリンク #f54e00 が 2.45:1。SP で cookie の札が画面の 21% を覆う（PostHog）。
- 試算でいちばん右まで動かすと合計を消し、相談の帯に替える（WorkOS：SSO 100 の $8,225、AuthKit 5M の $10,000 が出ない）。
- Radar「First 1,000 checks Free」なのに計算のしきいは 5,000、スライダーは 1,000 の次が 10,000（WorkOS）。
- 同じ Annual Credits の箇条が上のカードと下の帯で違い、Slack の付く段が画面・帯・/pricing.md で3通り（WorkOS）。
- 声の顔の画像を 1440×1440 のまま 64px に（1枚 132〜362KB）、本番の HTML に localhost:3000 の script が2本（WorkOS）。
- #8f96bd の肩書き・TRUSTED BY が 2.89:1、スライダーの目盛り 3.30:1、Enabled の札 2.84:1（WorkOS）。
- トップの h1 がロゴの img で、題 54px は p。料金の checkbox は幅0・名前なしで輪が見えず、月契約の地 1.64:1。比較表は HTML が閉じた形で JS が開き、閉じると reduce でも 800ms のスクロール、頭は sticky でない。Q&A は div（MagicPod）。
- 「Noto Sans JP」を font-family に書くが @font-face も Google Fonts も無い。公開ページで CMS の管理画面の CSS 255KB と jQuery UI 249KB、料金の絵を PNG 561KB（MagicPod）。
- 「カード不要」がボタンの近くに無く、トップの下と試用ページだけ。「500社以上」に時点なし。右下のセミナーの告知 300×283 が料金のカードに重なる（MagicPod）。
- 税込を Math.ceil(税抜×1.1) で出し、9回中7回 1円多い（100,050 → 110,056）。試算の単価だけ税抜で、カードと表は税込（SkyWay）。
- h1 の中が Lottie の SVG で字が title 属性だけ。html の lang が空で、語の途中の折り返しが PC 8・SP 17か所（SkyWay）。
- reduce の規則が CSS に0で、絵の Lottie と SCROLL の丸が動き続ける（SkyWay）。
- 相談の窓（Ptengine）が SP の画面の約3割を覆い、PC では料金の Enterprise の値段に重なる。窓の顔写真が PNG 1,039KB（SkyWay）。
- 料金のスライダー2本に名前が無い。事例の絞り込みで件数を出さない（SkyWay）。
- フッターの ISMS の印が SVG 489KB、和文の書体3太さを間引かずに全ページ、Google 広告の変換 ID 12個（SkyWay）。
- 題が h1 でなく h2 で、ページの h1 はメガメニューの「製品」など8つ。最初の画面にボタン0（SORACOM）。
- 料金ページは税込 990円、見積もりの道具は税抜 ¥900＋TAX。SP の料金の表は 1240px を 390px の箱で横スクロール、見出しも左の列も貼りつかない（SORACOM）。
- お知らせと事例の帯が reduce でも約60px/秒で流れ、止めるボタンなし。テーマの CSS に reduce の規則0（SORACOM）。
- 「300」の箱が白 on #34cdd7 で 1.93:1、事例の札 #2cb5bc 2.49:1、ドキュメントの橙のボタン 3.02:1（12px）。本文 PC 12〜14px・SP 11〜13px、料金に 10px が61か所（SORACOM）。
- 料金のページで AI の相談窓 1,058KB・Ptengine・カートの JS を2回ずつ、描かない Noto Sans JP の CSS 336KB も読む。カードに 1024×630 の PNG を 364px で、事例のサイトは PNG 15.7MB（SORACOM）。
- 事例・ドキュメント・見積もりが別のサイトで、書体・字間・ヘッダーが替わり、見積もりは英語で開く（SORACOM）。
- 新規の申し込みを止めた（2026-10-24〜、/order/form/ は 503）のに、料金ページの「無料で試す」「無料ではじめる」8つがそのまま。停止はトップの2枚目のパネルの 14px の1行（地と 2.2〜2.8:1）だけ。カードの「〜」は36ヵ月の値なのに期間の語が0回、税の表記0件。計算機は期間の既定が1ヵ月で、「ひと月あたり」に毎月のオプションの全額を足し、閉じる・畳むボタンは名前が空。仕様の説明は :hover だけ（ロリポップ！）。
- 入口の entry.client が gtm-*.js・gtmTracking-*.js・mixpanelTracking-*.js を静的に import していて、URL に mixpanel を含む通信を止めるとハイドレーションが起きず、タブ・コピー・動画・カルーセルが全部動かない（外の api.mixpanel.com だけ止めたときは動く）。サーバーの HTML と描いた HTML が合わない React #418 も PC・SP で出る（DeployGate）。
- トップの Flexible は「年間契約は2ヶ月分OFF ※請求書払いのみ」、/pricing の Flexible のカードには無く、比較表は「年間割引 –」「クレジットカード（月払い）」。「契約単位と支払い ※5」の注 ※5 が無い。料金だけ古い画面で、ボタンの語（新規登録）・書体（Lato）・SP の h1 14px・body の中のスクロールが替わり、Google Optimize の optimize.js 317KB を読む（DeployGate）。
- 主ボタンと英字の小見出しが白 on #19b368／#19b368 on 白で 2.73:1、注 11〜12px が本文の13%。動画の窓は Esc で閉じず、カルーセルの矢印に名前なし、ロゴの帯は reduce でも 20s で流れ止めるボタンなし。SP で「関連する利用事例」だけ 48px のまま幅からはみ出す。事例の BASE のカードは写真 0×0、絵の alt に「<br />」の文字（DeployGate）。
- 書体を body でなくクラスの一覧に当てたので、後から足した FAQ・用語集・料金の手段名が Times New Roman（トップの字の 39%、料金 51%）。Noto Sans JP は 100・300 だけ読み、400 の指定は 300 で描かれる（fincode byGMO）。
- どのページでも Lottie の JSON 2本 2,251KB を読む（置き場所は決済手段のページだけ）。SP で隠す動く WebP 10.9MB も読む。画像 150枚に lazy 0。主ボタン白字 on #ff0078 3.80:1、reduce の規則は FAQ の印の1つだけで、60s のリボン・ロゴの帯・top を動かす出てくる動きが続く。主の料率 52.9px がオプションの 25円（70.5px）より小さい（fincode byGMO）。
