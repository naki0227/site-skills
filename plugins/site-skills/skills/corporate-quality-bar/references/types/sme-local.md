# 中小・地域企業（地域の会社、工場、専門業者）

## この下位タイプで特に見ること
少ないページで信頼を作る、地図とアクセス、電話

## 見本の実測

### 竹中庭園緑化（https://www.takenaka-teienryokka.com/ 、2026-10-26 解剖。選んだ理由：第13回 Webグランプリ 企業グランプリ部門 コーポレートサイト賞 優秀賞＋アクセシビリティ賞 優秀賞。手描き水彩の絵・SVG で組んだ見出し・悩みから事業へ渡すモーダル）
大阪府東大阪市の植物リース・造園・装飾の会社（1892年創業、従業員239名、事業8つ）。採用は job-gear.net/takenakatr/ の別サイト、買い物は shop-hanna.com。
- **ナビ（PC）**：2段。上段 14px に「採用情報↗・Online Shop↗・お問い合わせ（162×29px の枠）」、下段 15px/500 に「私たちの特徴／事業・サービス▾／施工実績／企業情報▾／お知らせ／ブランド一覧▾」。▾は幅 239px の小さなパネル（rgba(238,244,238,.8)＋blur 10px・角丸 4px・行 34px・opacity .3s）で、メガメニューは使わない。今いる項目に黒 5px の下線（background-size .3s）。
- **ヘッダー**：fixed・上 24px・最大幅 1,126px・高さ 97px、地は hsla(0,0%,100%,.8)＋blur 10px・角丸 96px。スクロールで隠さない。SP は上 16px・左右 10px・370×54px、ロゴ・封筒の Contact・Menu。PC のトップだけ opacity 0 から 2.8s 遅れで出る（2.8s 時点でも 0.23）。
- **階層**：最大2段（/business/green/、/news/category/column/）。画面のパンくず無し。企業情報は 会社概要・理念・沿革・各事業所・主要取引先 の5ページに分ける。
- **トップの順番**：水彩の1枚絵＋2行の言葉（1024px）→ About：何の会社か（18px・行間 2.2、551px）→ Solution：客の悩みの吹き出し6つ（#d8e3d3 の波の面、1502px）→ Online Service 2枚（559px）→ 施工実績6件（765px）→ お知らせ5行（617px）→ 問い合わせの帯（544px）。数字の帯も採用の区画も無い。
- **悩みの吹き出し**：場所の札（オフィス・施設で 等）＋人物の絵＋悩みの1文、約 300〜380×150〜185px。6s で ±10px 浮き続ける（遅れ 0〜3s）。押すと `<dialog>`（最大 906px・内側 64/88・角丸 48・#eef4ee、背景 rgba(216,227,211,.9)＋blur 10px・.3s）で答えと写真2枚、最後に担当の事業ページへのボタン1つ。Esc で閉じる。
- **信頼の材料**：会社概要は34行の表（th 255px・18px/500、td 18px・行間 1.7、1行 80px、「（2025年11月現在）」12px）。設立（和暦）・資本金 9,500万円・役員8名・敷地（本社 3,000㎡ 温室5棟／ナーセリー 7,000㎡ 温室20棟／花工場 800㎡）・取引銀行4・所属組合3・従業員の部門別内訳（87＋111＋41＝239名）・受賞歴・国家資格の人数・許可・インボイス番号・関連会社。沿革は 1892〜2025 の49行を1列の表（年は Maven Pro 22px/500）。トップの施工実績にホテル名。代表メッセージは会社サイトに無い（採用サイトにある）。
- **地図・電話**：各事業所のページに事業所13か所＋店舗・会場（表 32行）。電話は文字だけで tel: リンク 0、地図は Google マップの短縮リンク 9本。問い合わせのページに電話番号は無い。
- **問い合わせ**：全ページの最後に同じ帯（二重線 #547b7b に Contact Us 26px → 1文 → 水彩の地のボタン 20px・字間 3px）。フォームは5欄（会社名・お名前・電話・Mail・内容）すべて必須、電話もメールも type=text、用件の選択無し、「確認」の横に同じ大きさの「リセット」。
- **ニュース**：トップは全幅の行 1,030×74px（日付 Maven Pro 16px/500 → 札 130×25px・白字／#7a9f9f → 題 16px）を5本。一覧は3列カード 405×380px を12件、分類5つ（白い丸 37px、今の分類は黒）は1つずつ URL（/news/category/column/）。押すと読み直し：PC 2.8〜3.3s・+0.9〜2.0MB、SP 2.9〜3.1s・+0.9〜1.2MB。最新 2026.09.11。
- **データ**：lang="ja"、構造化データ無し（採用サイトは WebSite・SearchAction）。日本語の見出しは輪郭にした SVG（top で7枚 181KB）＋alt。alt と画面の文字が3か所違う（画面「施工実績」→ alt「施工事例」、alt に「フーズ」「新点」「起きたい」）。事業ページの見出しは h1 と Contact Us の2つだけ（8事業の名前は段落）。
- **見た目の値**：文字は全部 #000。面 #d8e3d3（11回）・#eef4ee（8回）、札 #7a9f9f、線と Contact Us #547b7b、リンク #317d7a、見出しの面をページで替える（緑 #d8e3d3・薄桃 #eee7ea・ベージュ #eee9de）。書体は Zen Kaku Gothic New と Maven Pro（Google Fonts）、太さ 500 が最多（40回）、本文の行間 2.2、英字の見出し 24px・字間 2.34px を左右 80×2px の線で挟む。白字の札は 2.88:1。
- **動き**：GSAP も慣性スクロールも無し。区画は translateY(40px)→0・.8s、ホバー .6s、下線 .3s、写真 scale 1.05・.6s。最初の画面は層ごとに .2〜1.4s ずらして fade、左右の葉が ±270px から 1.5s。CSS に prefers-reduced-motion が無く、reduce でもトップで16個のアニメーションが動く。
- **重さ（PC/SP）**：top 5.74/5.48MB、会社概要 2.21/1.68、事業 3.15/3.00、採用 6.29/6.15（解析タグを除く。job-gear 側で GTM 14本・7,338KB）、お知らせ 2.54/2.43。書体の CSS 330KB＋woff2 47〜65個（432〜598KB）を全ページ。事業ページは PC 用と SP 用の人物の絵8組を両方の幅で読む。施工実績・お知らせの写真は 1024px の jpg を 322〜405px で出す。top の画像 128枚のうち loading="lazy" は 9枚。

### 由紀精密（https://www.yukiseimitsu.co.jp/ 、2026-10-31 解剖。選んだ理由：精密加工の事例36件を材質10・加工ジャンル36の札で絞り URL に残す事業ページ、事業ページだけの2段目のナビ、目的別4窓口の問い合わせ。事例集・受賞歴は確かめられなかった）
神奈川県茅ヶ崎市の精密切削加工の会社（1950年創業・1961年設立、従業員38名、拠点4＋リヨンの子会社）。WordPress の独自テーマ・jQuery 3.3.1・mixitup 3.3.1。
- **ナビ（PC）**：fixed・64px・白・影なし。中央に5項目 13px/500（事業紹介・会社情報・お知らせ・採用情報・お問い合わせ）、右に JP/EN と SNS。事業紹介・会社情報・お知らせに乗せると全幅の白い板（上に 1px #808080・内側 34px 8.3% 34px 20%・opacity .3s）。高さ 155px（2項目）／241px（会社情報 3列×10項目、うち3つは /company/#company-access などのページ内リンク）。開くのは mouseenter だけで、Tab では開かない。スクロールで隠さない。
- **事業の2段目**：/business/precision/ だけ、ヘッダーの中に #f0f0f0・56px の段（事業名 16px＋6項目 13px、今の項目に下線、右端に 230×56px の「お見積りはこちら」4px 黒枠）。スクロールしても残る。
- **トップの順番（PC 3,577px）**：上下2段の写真（各 368px）の真ん中に白い箱 1,036×168px の1文（39px/700、SP 22px）→ NEWS 3行（74px）→ 事業2枚 → 精密加工の事例4（材質・サイズ）→ 開発事例4（設計/製造/試験支援）→ 製品とグッズのバナー → 黒いフッター。会社の数字・採用の区画は無い。右下に採用の浮くバナー（PC 355×376px＝画面の10.3%、SP 284×163px＝14.1%）が別ドメインのエンジニア採用サイトへ。閉じても覚えない。
- **事例の絞り込み**：36件を手元に持ち、黒い札（材質10）と白い札（加工ジャンル36）を押すと mixitup の fade scale 600ms で入れ替え（反応 72〜139ms・通信 0KB）。選んだ札は #material08 のように history に残る。選べるのは全体で1つ（チタン×中量産の4件は出せない）。札に件数なし。ジャンル36のうち25が1件、「真鍮」が両方の列にある。カードは 244px 角の写真・名前 14px/700・「材　質：チタン／サイズ：Φ7.5mm」の2行 12px。
- **信頼の材料**：会社概要は左右2列の表（各 404px、上下 4px の黒・行 1px、項目名を値の上に）34行。取引先は業界ごと（宇宙3社・航空3社・電気3社・大学5校、各「他」）＋「その他、約200社」。認証は JIS Q 9100:2016 の登録範囲と登録番号 A4158、医療機器製造業登録証の番号まで。従業員 38名に日付なし。沿革は 1950.02〜2024.04 の20行（1行 65px）。アクセスは4拠点、車は「IC から何分・何km」、Google マップ2枚（1.87MB）。
- **問い合わせ**：/inquiry/ はフォームでなく4窓口（精密加工6項目・技術開発3・広報2・採用3の箇条書き）。広報に「工場見学は原則お断りしております」。精密加工のフォームは10欄・8必須（部署・会社URL も必須）、label for あり、type email/tel、autocomplete 0、確認ボタンは白／#e63232（4.31:1）。
- **採用**：/recruitment/ に3職種（#f0f0f0 の帯・職種名 20px・写真に重ねた「求人詳細をみる」）。新卒・中途の白い箱 298×60px はリンクでない。募集要項13行：給与「18万円〜」、年間休日 120日［2019年度］、有給 11.3日［2018年実績］。応募はメールで書類を添付、JobPosting 無し。
- **ニュース**：全幅の行 74px（日付 x=208 → カテゴリ x=310 → 題 x=587 → 矢印）、トップ 3件・一覧 10件＋READ MORE。カテゴリは黒い帯 874×48px（#999→白、7.37:1）でページごとの URL、押すと読み直し 2.1s・+106KB。年は select の onChange で即移動（SP +537KB）。題が2行の行は 95px になり列が 9〜46px ずれる。メディア掲載で絞った行の札が「ニュース」。
- **データ**：Yoast の Organization・WebSite・BreadcrumbList。h1 は全ページでロゴの画像（alt「YUKI」）、ページ名は h2。パンくずは PC だけ（#999、2.85:1）。
- **見た目の値**：色リテラル 197個のうち #fff 70・#000 68・#999 17・#f0f0f0 14・#e63232 7。Noto Sans JP（Google Fonts、6太さで CSS 672KB）、500 が46回・700 が17回、本文 14px・行間 2・字間 .02em。ボタンは 4px 黒枠の中を黒が translateY(-100%)→0 .2s で降りる。
- **動き**：1文は黒い帯 200ms（遅れ 500ms）→ 文字 200ms（遅れ 850ms）cubic-bezier(.19,1,.22,1)。写真は 400ms で差し替え、上段 5s・下段 10s から10秒ごと。CSS に prefers-reduced-motion 0、reduce でも差し替わる。
- **重さ（PC/SP）**：top 8.59/8.48MB（画像 6.5MB、2,400px の jpg を 502px、1,229px の png 1.25MB）、会社概要 4.05/3.66、事業 7.40/7.40（スライダー4枚 4.3MB を SP も）、採用 2.23/2.15、お知らせ 2.03/1.95。loading="lazy" は全ページ 0。GTM 921KB を全ページ。

### Vitsœ（https://www.vitsoe.com/gb 、2026-11-03 解剖。選んだ理由：1書体・4段の文字と白黒＋青1色を全ページで崩さない組み、48年の沿革を年の帯で行き来する1ページ、募集0件の拠点に空の状態を書く採用。Web の受賞歴は確かめられなかった）
英国 Royal Leamington Spa の工場で、Dieter Rams の棚 606（1960）・椅子 620・テーブル 621（1962）だけを作り直販する会社（1959年創業、店は London・Royal Leamington Spa・Munich・New York）。会社のサイトと直販の店が同じ骨組み。社員数・売上は画面に無い。
- **ナビ（PC）**：2段。上 14px に用事（Search・国旗▾6地域・Log in・Contact us・Voice・Careers）、下 16px に本（Home・About us・606・620・621、間 32px）。今の項目は 700 だけ。メガメニューは無く、下層は入った先の灰の3段目（#f0f0f0・60px、About の下5・606 の下5）。ヘッダー 141px（3段目つき 201px）、static で上へ消える。SP は 54px、メニューは本5（行 35px）→ 用事4を2列 → 地域。フッターは #f0f0f0・5群13本。
- **トップの順番（PC 3,276px）**：606（h1、左 330px の文＋右 676×380 の写真）→ 620・621 の2列 → Why Vitsœ? の4列（題は 32/40 の 400）→ Lifelong service → 客の言葉 → Voice 4件（日付なし）。会社の数字・採用の区画は無い。
- **信頼の材料**：沿革は /about/history に48年（1913〜2024＋Today、22,557px）を縦に並べ、年の帯を fixed・65px・年 17px・今の年に 1px 下線、押すと #1976 へ約1.5秒で送る。値段は「£520 を10年なら1年 £52、週に £1」（606）。「no sales, no discounts, no Black Friday」を Voice 2本・FAQ・トップで繰り返す。ロゴの横に「Design Dieter Rams」12px/700 を全ページ。
- **問い合わせ**：フォームが無い。窓口ごとに電話・メール・曜日と時間（店4、tel: 9・mailto: 10）、取引先・広報・採用・工場見学（tours@）も同じページ。部署は同じ番号の内線（936 6xx）。終わった催し（2026年10月）は display:none で HTML に残る。
- **採用（/gb/careers、7,812px）**：purpose → values 3列 → Current vacancies（工場は0件で「Sorry, we don't have any positions…／That doesn't mean we don't want to hear from you…」の箱、店は planner 2件・募集要項は /site/ の PDF）→ 合わない人へ → 応募（手紙と CV を people@ へ）→ 選考3段（電話→作った物を持って面接→Discovery day）→ 社員2人。件数・給与の数字・JobPosting は無い。
- **ニュース（Voice）**：全幅の行（日付 17px #666 の列・題 16/20 700 #0073b1＋抜粋・写真 188px）を8件、19ページ145件。画面の日付は年月だけ（datetime は日まで）。Next で読み直し 2.66s・+4,177KB、範囲外も 200。分類なし。
- **データ**：JSON-LD 0、h1 は各ページ1つ（トップは商品名）、検索欄に label 無し・Esc で閉じない。地域は /gb /de /us /jp /eu /rw、場所から推して黄の帯 #fffecb（SP 390px で文と Dismiss が重なる）。
- **見た目の値**：CSS の色 #c2c2c2 186・#fff 86・#000 78・#0073b1 65・#f0f0f0 41・#09609c 36。リンク #0073b1 は白地 5.14:1・#f0f0f0 で 4.51:1。書体は Linotype Univers W01 だけ（400/500/600、woff2 67KB）。PC 32/40・17/24・16/20・14、SP は見出しだけ 26/32。字間は全部 normal。
- **動き**：keyframes 11 は歩いた7ページで1つも動かない。transition は header の .6s cubic-bezier(.19,1.12,.26,.97)・メニューの height .3s・検索の opacity .2〜.3s・FAQ の .3s だけ。prefers-reduced-motion 0、606 の動画は reduce でも画面に入ると再生。
- **重さ（PC/SP）**：top 7.72/4.18MB、about 3.90/3.90、606 34.93/13.46（sizes が「(min-width:1060px) 2880px」で 235px の枠にも 2,880px、SP は動画 6,988KB）、careers 13.47/9.37（計測環境では Vimeo の埋め込みが Cloudflare の確認 3.9MB）、voice 4.20/4.19。全ページに reCAPTCHA 836KB・自社ドメイン経由の Google タグ 1,013KB・OneTrust 665KB・unpkg の vue@3（版を固定しない）。

### 能作（https://www.nousaku.co.jp/ 、2026-11-08 解剖。選んだ理由：縦書きの明朝で組んだ柱のナビ、ロゴ・柱・下層を3列に並べる全画面の板、工場見学の休業日カレンダー、採用に工場見学つきのオープン・カンパニーと2クールの選考日程。事例集・受賞歴は確かめられなかった）
富山県高岡市の鋳物メーカー（1916年創業・1967年設立、従業員 連結253人「2025年12月1日現在」、直営店20〈台湾2〉）。WordPress・jQuery 1.11.3・vegas.js。会社・商品・直営店・工場見学（産業観光）・錫婚式・採用を1つの骨組みに載せる。
- **ナビ（PC）**：ヘッダーはカートの絵・JP/EN/TW（11px）・ハンバーガー 20×20px だけ。トップの最初の画面だけ、右半分にロゴ 195×120px と縦書きの柱4本（a に vertical-rl、15px／行 20.25px／字間 3.75px＝.25em、明朝、各 164px、間 約51px：能作の歴史と技・商品情報・直営店・工場見学・体験・カフェ）、その下に用事の行3本（13px・▸）と店の入口、ENGLISH の枠。
- **全画面の板**：白 58.59vw（844px）＋#f0f0f0 の地、opacity .3s ease-out .1s。左の列＝ロゴ 100px・検索・金 #b48c0f のボタン2つ（オンラインショップ・お問い合わせ 180×46px）、中＝柱4つ（15px 明朝・字間 .2em・下に 1px #666・間 66px）＋13px の行8本、右＝596px に柱の下層（商品情報で10本、2段目は－）。柱は span で PC は hover・SP（768px 以下）は click だけ。
- **下層の頭**：全ページ 1440×169px、黒 720px に題（20px・字間 .5em・白）＋写真 720px、右下に半透明の白の板と縦書きのローカルナビ（商品 7本 457×86px、採用 13本は板の下に 127px はみ出す。計測環境は明朝の無い端末）。パンくず無し、フッターは3項目だけ。
- **トップの順番（PC 4,826px）**：写真 720×900（3枚を 4.8秒ごと 2.8秒の fade）＋ロゴと柱 → 告知の帯4本（703px）→ お知らせ5行 → 本社イベント4枚（160×160px・NEW）→ 錫婚式 → 能作と暮らし → 買う・行く・見学の3つ → 取引・リサイクル・採用の帯3本 → SNS 5つ。会社の一文・数字の帯は無い。SP（390×664）の最初の画面は写真だけで、ロゴの h1 は y=724。
- **信頼の材料**：会社概要は表 11行（th 135px・14px 明朝）。電話は「代表」と「見学・体験等問合せ」を別の番号、従業員に「（2025年12月1日現在）」。事業内容に鋳造方法4・溶解材料3・特徴4。代表あいさつは同じページの表の下（y=1,704）。沿革は /history/history/ の読み物（高岡の町 1609年 → 1916〜2000年 → 2001〜2017年…）で表は無い。受賞（2011年）は採用の読み物の中。
- **工場見学**：/factory/tour/ に料金 無料・所要 約30分・開始 11:00／13:00／14:00／15:00／16:00・人数 1〜10名（11名から電話・団体の定員 18名）・休業日の行と、2か月分のカレンダー（休みのマスに holiday-all）。電話受付 9:00〜17:00。電話で相談してほしい人の一覧9つ（車いす・目や耳・11名以上・外国語・学校・法人…）。予約は外の resv.jp。
- **問い合わせ**：用件 12 の select（講演・取材／注文／直営店・イベント／お手入れ／工場見学・体験／錫婚式／国内の取引／海外の取引／業務用／OEM・特注品／医療機器／その他）＋6欄（会社・氏名・メール・電話 type=text・FAX・コメント）と同意。required 0、「必須」0。
- **採用（自社サイトの中）**：採用トップ 5,923px は「能作で働くということ」→ 採用区分3 → 説明会・イベント1件 → 仕事を知る（2,470px、エリア採用1・本社採用8）→ スタッフの声1人。募集中は別ページに3件（件数の表示なし）。新卒採用選考情報は説明会・募集コース3・応募要件・募集要項・選考プロセス・2クールのスケジュール（説明会 オンライン → 応募期間 → 書類 → 一次面接 東京／大阪／富山 → 最終 富山）・応募方法（エントリーシートの xlsx＋フォーム）。オープン・カンパニーは1ページの表に、対象・募集 8名・参加費 無料・交通費と宿泊費 支給なし・日時（受付時刻まで）・内容5つ（会社紹介・工場見学と裏側・鋳物製作体験・スイーツ・先輩社員との座談会）・場所・締め切り（日時まで）・その後の流れ。エントリーは14欄で電話なし、性別を聞き、生年月日は text、required 0・label for 1／22。
- **ニュース**：トップ5件（日付 11px・字間 2.2px、題 13px・字間 1.3px）。一覧は 820×64px の行を 20件×16ページ（最後 2019.04.19）。一覧の中で絞れず、商品・直営店・工場のお知らせは別の URL の一覧。ページ送りの読み直し PC 6.55s・+214KB、SP 6.63s・+140KB。
- **データ**：JSON-LD 0、パンくず 0。h1 は全ページでロゴの画像、下層はページ名の h1 と2つ。alt の無い画像 5、loading="lazy" 0／40。
- **見た目の値**：CSS の色 348個のうち #fff 92・#000 80・#b48c0f 43・#e6e6e6 35・#999 11・#666 11・#c83b31 7。金のボタン 100×30px・12px/200 の白字は 3.13:1。書体は CSS が "Kozuka Mincho Pro L"・游明朝 と "Noto Sans Japanese" を指定し、Google Fonts の "Noto Sans JP" の CSS（785KB＋112KB）を全ページで読むのに使う規則が 0（トップで読み込み済みの書体 0、採用だけ Noto Serif JP が描かれ woff2 753KB）。本文 14px（SP 13px）・太さ 200。
- **動き**：vegas.js（delay 4800ms・fade 2800ms）、区画は translateX(±50px)／translateY(50px) を linear .7s で、$(window).scroll で毎回 offset を比べて付ける。animate.css の delay05s などは「.」が抜けて効かない。#loader（白）を window.load まで：PC 5.2秒・SP 4.5秒。prefers-reduced-motion 0。
- **重さ（PC/SP）**：top 2.80/2.80MB、会社 2.17、商品 2.03/1.90、採用 4.03、お知らせ 1.95（解析タグを除く）。タグ込みのトップは GTM 2,927KB（コンテナ複数）・Facebook 447KB を足して約6.4MB。写真は 2,120px を 720px で、ロゴ PNG 205KB。

### 玉川堂（https://www.gyokusendo.com/ 、2026-11-16 解剖。選んだ理由：写真の全面と明朝1書体だけで組んだ工房のサイトで、沿革を代ごとの1枚で送る、工場見学を表で1ページ、修理の受付を流れと日数で書く。事例集・受賞歴は確かめられなかった）
新潟県燕市の鎚起銅器の工房（1816年創業、直営3店：燕本店・銀座・西麻布）。WordPress・Bootstrap 3・Master Slider・slick。言語4（ja・en-US・zh-CN・zh-TW、hreflang あり）。
- **ナビ（PC）**：上の帯は fixed 50px（トップだけ最初は透明で白字、スクロールで白地）。その下に6等分の段（.fixmenu、sticky top 50px、1項目 240×120px→貼りつくと 60px、20px、ホバーで黒地に白 .2s）：玉川堂について▾・商品一覧▾・店舗のご案内▾・工場のご見学・お手入れ・修理・お問い合わせ▾。▾の板は :hover で display:block（幅 240px・行 40px・14px）、href="#"、Esc で閉じない。SP は 42×32px の三本線で全幅の板 12行×40px。パンくず無し、階層は最大2段。
- **トップの順番（PC 3,808px）**：写真5枚の送り（3秒止め・約4秒で溶ける）の中央に白い印 300px（「Gyokusendo 1816」）→ 6等分の段 → お知らせ5件（中央の1行「2026年10月28日 - 題」、行 675×53px、罫 #ddd）→ 一言「打つ。時を打つ。」48px/300 → 写真のタイル6枚（18.75vw、写真 opacity .6→ホバーで .3・scale 1.1 .75s）→ 3店（住所・TEL〔tel:〕・FAX・営業時間・定休）→ 黒いフッター（メールマガジン・26本）。最初の画面の文は0字、トップに h1 が無い。
- **信頼の材料**：会社概要の表は無い（見た11ページ）。沿革は /about/history の slick 8枚（序＋初代〜七代目、各枚＝題 h2 36px/300・名前と生没年 h3 22px・本文 16px/32px・その代の作品の写真）、矢印 44px、点・目次・URL なし、1枚の高さ 1,704〜2,496px。称号（無形文化財・人間国宝）は title とタイル。職人の数は沿革の「1995年に30名を15名に」だけ。/about は Vimeo 1本と、810px の fixed 背景の詩4枚（行ごとに opacity 2s）。
- **工場見学（/openfactory）**：表8行＝ご予約方法（予約優先・フォームか電話）・時間（10:00・11:00・13:00・14:00・15:10、昼休み 12〜13時）・所要 約15〜20分・費用 無料（旅行会社経由・視察・6名以上は有料）・休業日（同じ行が2回）・人数 1〜5名・注意7項目。SP の注記 9px。
- **修理（/contact/customer）**：受け方3つ（持ち込み・送付／電話／フォーム＋写真）、流れ5段（見積り「到着から約一週間以内」、お預かり「通常1〜2か月」、代引か振込）、「すごく汚れていて恥ずかしい」などの心配は不要と先に書く。問い合わせは5欄（必須2、用件は自由入力、添付1）。
- **採用（/contact/recruit）**：ナビは修理・お問い合わせ▾の3番目だけ、トップに無い。募集2件（2027年4月入社の鍛金スタッフ／銀座店クラーク）を勤務地・形態・経験の3行ずつ。給与・休み・選考なし。フォーム14項目（性別・年齢・郵便番号・47の select・確認用メール）、必須4、label 0、個人情報の一文なし。
- **ニュース**：一覧は本文ごと10件×19ページ（約190件、2011-09-01〜）、分類なし、wp-pagenavi（#999）。SP で送りの段が 65px はみ出す。
- **データ**：JSON-LD 0、OGP あり、空の h3 がフッターに。
- **見た目の値**：りょうディスプレイ PlusN（Adobe Fonts）1書体、描かれた字の 99% が M。見出し 300（48・36・30・22px）、本文 16px/500/行 32px、字間 .06em。SP の本文 12px。色は #fff 242・#000 99・#ddd 39・#333 29、銅の色 #c2902e は1ページだけ。「一覧を見る」#999 2.85:1、Copyright #666/#000 3.66:1。角 0、影はナビの 0 0 20px rgba(0,0,0,.1) だけ。prefers-reduced-motion は1か所（フォームの印）で、送り・フェードは止まらない。
- **重さ（PC/SP）**：top 11.17/11.17MB、about 14.16/11.57（Vimeo の確認込み）、商品 8.25、採用 8.20、お知らせ 8.31。どのページも Adobe Fonts 2本 4.3MB（features=ALL）と reCAPTCHA 846KB×3＝2.5MB、CSS 1本 584KB を読む。写真は 1,600px を 1,440px、タイルは 1,067px を 480px。

### HOSOO（https://www.hosoo.co.jp/ 、2026-11-20 解剖。選んだ理由：ナビを「見せる物」の柱5つと「用事」の足もとの1行に分ける骨組み、4つの dl の群に分けた会社概要、4色と明朝＋Heldane を崩さない組み、5職種で同じ6区画の募集の詳細。事例集・受賞歴は確かめられなかった）
京都・西陣の織物の会社（株式会社 細尾、元禄元年＝1688年創業・1960年設立、資本金 8,000万円、社員 70名「2023年6月現在」）。会社・きもの・店はこのサイト、テキスタイルの事業（実績の詳細）は hosoo-kyoto.com、買い物は store.hosoo.co.jp。jQuery＋Swiper＋PhotoSwipe（vendor.bundle.js 415KB）。
- **ナビ（PC）**：左に fixed 280×900 の柱。ロゴ 160×32px（x=32,y=36）、y=158 から OUR STORY・COLLECTION・PROJECTS・GALLERY・SHOWROOM/STORE を Heldane Display 14px/500・字間 .1em・大文字で約 41px 間隔。トップでは5つとも #2b2b2e、下層では5つとも #949799（2.94:1）にし、いまのページと乗せた1つだけ #2b2b2e（color .3s ease-out）。柱は隠れない。has-child と子リストの CSS（左 1px #dfe1e2・13px・間 12px・max-height .3s）はあるが HTML に子リスト0。メガメニューは無い。
- **用事の行**：Statement・Company・Recruitment・Contact・Privacy Policy・Corporate Policy ｜ Magazine を全ページ最下段の1行（PC 13px/500・字間 1.04px、下層では #949799・いまのページだけ濃い。SP はメニューの下の段 16px）。会社概要・採用・問い合わせは柱に無い。右上に JP/EN と店の袋のアイコン。
- **SP**：fixed 390×64px の帯。下へ 100px を過ぎて送ると translateY(-100%)（scroll を 200ms で間引く）、上へ戻すと 0。メニューは全画面・opacity .3s：柱の5（20px/500・字間 2px）＋用事6（16px・#949799）＋ONLINE STORE 20px。三本線は button だが名前・aria-expanded なし、Esc で閉じない。
- **トップ**：PC 900px の1画面（SP 974px）。写真 6枚（1160×500・実寸 2320×1000・alt=""）を Swiper fade 600ms・delay 3000ms・loop で送り、1枚ずつが柱のページ（＋Statement）へのリンク、題は写真の下に Heldane 16px、点 8px。何の会社かの文・数字・ニュース・採用は無い（会社の説明は meta description だけ）。h1 はロゴの svg の use だけで名前が空。
- **会社概要**：h1 36px → 写真 1096×617 → dl を4群（会社7行：社名・創業・設立・資本金・代表者・社員数・事業内容／本社4行：住所・Tel・Fax・E-mail／HOUSE of HOSOO 3行／丹波工房・古代染色研究所&ファーム 3行）。題の列 223px・15px/700、値 15px/400、行 約38px、群の間に 1px #dfe1e2。住所は Google マップの短縮リンク（下線・↗）、電話は文字だけで tel: は 0（format-detection telephone=no）。数字の帯・沿革・代表メッセージは無い（沿革は /story/history/ の読み物）。東京の店は採用の詳細にあって会社概要の群に無い。
- **事業（PROJECTS）**：3列・正方形 312px・列の間 80px の格子に 57件、題 16px＋↗、57件すべて hosoo-kyoto.com の詳細へ。件数・年・分類・絞り込みは無い。loading="lazy" 57枚（最大 393KB）。
- **採用**：/recruit/ は h1 → 写真 → MISSION（英字 13px 灰 → 「きもの文化を未来へ」32px/700 → 5段落 15px・行 30px → Statement）→ 募集要項の前書き3行 → 職種の札2枚（写真 360×221・部署 13px #949799・職種 15px・間 80px）。詳細は5ページ（企画営業・スタイリスト・職人・PM・マーケティング）あるが一覧に出るのは2つで、3つは sitemap.txt にだけ（200 で開く）。詳細は全部同じ順：人物像 → 職務内容 → 応募条件5行 → 待遇（dl 6行）→ 応募方法（履歴書をメールで career@）→ 選考プロセス（書類 1〜2週間 → 一次 → 二次〈役員〉→ 内定）。給与は5ページとも「当社規定により…面談の上決定」、休日は「2022年度 年間休日実績126日」。JobPosting 0。
- **問い合わせ**：4欄（お名前・メール・電話・内容）、必須3（JS が label に「必須」を足し、離れた時にその場でエラー）、メールも電話も type=text、用件の選択なし。
- **ニュース**：お知らせのページが無い。Magazine は冊子 “More than Textile” の PDF 4号（55.1・48.2・102.4・85.9MB）で画面に日付なし（Last-Modified 2023-09-27〜2026-05-27）。
- **データ**：JSON-LD は全ページ BreadcrumbList だけ（画面にパンくずは無い）。下層の h1 は英字の題（COMPANY ほか）、会社概要と実績に h2 0。style.css に `:focus-visible { outline: none; }`。
- **見た目の値**：色は #2b2b2e 118回・#dfe1e2 29・#fff 22・#949799 21 の4つ（ほかはライブラリとフォーム）。和文は FOT-筑紫Aオールド明朝 Pr6 M／B（FONTPLUS、ページの字だけの otf 39〜167KB）、英字は Heldane Display・Text（Klim、自サイトの woff2 4本 各 56〜62KB）。font-size は 0.9375rem（15px）が 68回で最多、字間 0（112回）と .04em（59回）。
- **動き**：下線の background-size 0↔100% 1px .3s ease-out（20回、右から引く／右へ消す）、写真 scale(1.05) .4s ease-out、ナビの color .3s。ページ内リンクは rAF 600ms。CSS・JS とも prefers-reduced-motion 0、reduce でもトップの6枚が約3.6秒ごとに替わる。
- **重さ（PC/SP、解析タグ除く）**：top 4.61/4.61MB（写真 6枚 3,306KB を SP でも全部）、会社概要 1.81/1.81、実績 7.76/7.76、採用 3.40/3.40、マガジン 1.73/1.73。どのページも kimono.json 388KB（/story/kimono/ の拡大表示用）と vendor 415KB を読み、会社概要では 2つで 47%。GTM 892KB（会社概要の 32%）。srcset・picture は 0。

### Heath Ceramics（https://www.heathceramics.com/ 、2026-11-23 解剖。選んだ理由：工場とショールーム6か所を「VISIT US」の板で場所の写真の札にする骨組み、About の工場ごとの住所・人数と商品の生まれた年の帯、ニュースに場所の札と催しの期間、採用の募集のすぐ下の求人詐欺の注意。事例集・受賞歴は確かめられなかった）
米国カリフォルニアの食器とタイルの工房（1948年創業、Sausalito の食器工場〔1959年の建物、40 craftspeople〕・San Francisco のタイル工場〔60,000 square feet〕、店は LA・Ferry Building・Austin・Newsstand・Clay Studio）。Purpose Trust が持つ会社で B Corp。Shopify の店のサイト（テーマ t/199）に会社のページを載せる。
- **ナビ（PC）**：上の帯 34px（#26211b・13px、催しの1文＋Gift Cards・Registry・Trade・Pass The Plate・Support）→ sticky 87px（SP 60px）の6項目 CERAMICS・HOME・COLLECTIONS・HEATH CLAY STUDIO・TILE・VISIT US（12px BentonSans-Bold・字間 .45px・#d1ccc6／#26211b 10.00:1）。スクロールで隠さない。会社（About・Careers・News）はヘッダーにも上の帯にも無く、フッターの COMPANY 8本（Journal・About Us・News & Events・Sustainability・Careers・Press・Heath Gives・Trade）だけ。
- **板**：全幅 1,440×627px・#3c3229・opacity .2s cubic-bezier(.72,.16,.345,.875)。CERAMICS は4列（写真 318×166 → 10px/700 大文字 #b8b1aa の見出し → 14px のリンク）＋宣伝の箱2つ。VISIT US は場所の札6枚（写真 318×181 を grayscale、ホバーで色、「Dinnerware Factory and Showroom／Sausalito, CA」の2行）と右 325px の列（Holiday Pop-Up・Factory Tours & Workshops）。開くのはホバーだけで、button の aria-expanded は Enter でも false、aria-controls なし。VISIT US は a。
- **トップの順番（PC 10,289px）**：季節の商品の送り 692px（3枚・約6秒・白い箱に題 約40px）→ 小さな札7つ → 商品9 → Who We Are（y=1,867、1文と About へ）→ Heath Tile → 食器のセット → Lines のタブ → Home のタブ → The Coupe Plate（「it takes 12 people」）→ 商品と生まれた年 → Journal 4本 → Inside Heath（拠点7つのタブ、時間・地図・tel: に内線 `tel:+14153323732,1`）。h1 は0、採用の入口は0。
- **信頼の材料**：About は動画の上の h1（36px）→ Where It's Made（工場2つ：住所・人数か広さ・「Learn More」と「Book a Factory Tour」）→ Timeless Design（商品10点に生まれた年 1948〜2025、トップと同じ部品）→ Our Purpose（Purpose Trust）→ 年表の札11枚（1948 が2枚〜2025）→ Our People → Journal・Podcast・Substack。会社概要の表・会社全体の人数・代表は無い。年数は About「78 years」と募集の詳細「75 years」。
- **工場見学**：/pages/factory-tours。約1時間・$15・5歳から・つま先の閉じた靴・保護めがねを貸す・終わったらショールームへ、工程7つの写真と説明。2026年11月は「Factory tours in 2026 have concluded. Stay tuned for upcoming 2027 tour dates!」のまま Eventbrite の申し込みのリンク2本が残る。
- **拠点のページ**：Sausalito は一番上に「It's high tide and rainy season … Our showroom is currently open.」、高潮の日の道の地図（jpg）、11月26日の休み、電話・FAX、二級品の棚・タイルの小屋の時間。
- **問い合わせ**：電話 x2・平日 8〜17時（PT）・メール・広報のメール、フォーム3つ（タイル・広報の貸し出し・Wufoo）、FAQ 7本、チャット。採用の振り分けは無い。
- **採用（/pages/careers、2,963px）**：h1「Work with us」→ Our Culture（福利・Purpose Trust・B Corp）→ Available Positions：#52483d の箱 370px に職種＋「Full Time, Sausalito」と「Inquire About Position」（jobs.heathceramics.com、JazzHR）→ 箱のすぐ下に「Notice to Candidates: Recruitment Fraud Alert」と Journal の記事へ → People at Heath。詳細は給与「$80,000 - $85,000」・出社の曜日・JobPosting（baseSalary・validThrough）。応募 13欄・必須7（住所・電話・LinkedIn・希望年収）、18歳以上と在留資格を聞く。詳細の見出し3つが社内の Google ドキュメントへのリンク。
- **ニュース（News & Events）**：カード 428×460〜525px を3列で1ページ60枚・3ページ（2018年4月まで）。場所の札＋掲載日（Grotesque MT Bold Extended 10px・#988d82・2.88:1、`<time datetime="2026-11-20 08:00:03 -0800">`）→「Upcoming Event」11px（#706356／#eae4dd 4.61:1）→ 催しの期間 Schoolbook 20px（12.05.2026-12.06.2026）→ 題 → 抜粋。Upcoming は手で付け、09.16〜09.25 の催しに残る。場所で絞れない（上の8本は Journal の分類へのリンク）。
- **データ**：5ページとも JSON-LD 0（パンくずは画面にあるが BreadcrumbList 0）。h1 はトップ 0・ほか1。alt の無い img 0。リンクの名前の写し間違い3つ（Podcast・Substack が「Learn more about our journal」）。トップで Swiper の JS エラー。
- **見た目の値**：CSS の色 #52483d 295・#fff 137・#9a8d81 50・#f7f0ea 42・#3c3229 24・#706356 20・#26211b 10。書体は Schoolbook-Regular（見出し 44/36/24/20px・字間 -1%）、BentonSans の Book・Medium・Bold を別名で（本文 13〜14px・行間 1.3）、Grotesque MT Bold Extended（札 10px・.8px・大文字）、woff2 計 85KB。13px 未満の字がトップ SP 33%・About SP 37%。札 10px の #9a8d81 は地の上で 2.86:1。
- **動き**：250ms ease-in-out、色と不透明度 .2〜.3s cubic-bezier(.72,.16,.345,.875)、画面に入ると 6px 上がって 800ms、場所の写真は grayscale からホバーで色、送りの番号の丸に conic-gradient の進む輪。prefers-reduced-motion は7か所あるが、送り（2.5s・8.5s）と About の動画（22.5秒・6,707KB）は reduce でも動く。
- **重さ（PC/SP、展開後）**：top 21.47/16.42MB（転送 11.96MB）、about 19.18/14.69（＋動画 6.7MB）、tile 17.51/14.90、careers 15.18/13.70（転送 6.67MB）、news 20.52/15.89。どのページも JS 11.3MB（チェックアウトの JS 1,661KB・Freshchat 約2.3MB・UserWay の json 936KB・OneTrust 493KB・自社ドメイン経由のタグ 1.2MB）。画像は Shopify の width= で出し分け、SP のトップの画像は PC の 24%。

### Pentagram（https://www.pentagram.com/ 、2026-11-27 解剖。選んだ理由：トップの最初の画面の1文「We design ［分野▾］ for ［業種▾］」が、そのまま作品の2軸の絞り込みになり、選ぶと /分野/業種 のパスへ移って同じ文が下に固定の帯で残る。事例集・受賞歴は確かめられなかった）
ロンドン・ニューヨーク・オースティン・ベルリンのデザイン事務所（1972年から、23人のパートナーが持ち主で作り手で窓口）。下位タイプは「専門業者」として中小・地域企業に入れた。
- **ナビ（PC）**：header 60px・`position: static`（3,000px 下げると y=-3,000、戻らない）。Work・About・News・Contact・検索（20×20px）・Archive を 16px／間 24px。採用はヘッダーに無い。SP は 60×60px のボタンで黒の全画面（24px の6項目、下に 16px の Instagram〜Careers〜Privacy）。
- **最初の画面の文の絞り込み**：490×44px の箱（rgba(232,232,232,.8)＋blur 7.5px・角 4px・16px）。分野15・業種18。写真12枚（Swiper fade：待ち 2,000ms＋切り替え 1,000ms）の各枚に data-target で語を結び、語を 44px（SP 28px）ずつ GSAP 1s・power4.inOut で転がす（y と width を同時に）。押すと全体がぼけ、札 28px（#00000012・角 4px）を中央に。Esc で閉じる。選ぶと URL が /brand-identity → /brand-identity/arts-culture、裏で /get-featured-works?sector=&discipline= と /valid-filters/…（18業種すべて true）。結果に「Showing the latest 27 projects」、文の箱は画面の下 24px に fixed。札に件数は無い。
- **トップの順番（PC 25,205px）**：送り＋文 → 特集の暗い帯（#222・題 52px）→ 最新9件 → 回顧の帯 → 引用（19px）→「8 latest Brand Identity projects」…を5回。特集・回顧の帯7・引用4・分野ごとの最新5。会社の説明はトップの本文に0字（title とフッターの About だけ）。h1 はロゴの「Pentagram」2つ。
- **信頼の材料（/about 6,658px）**：h1 と3段落（3段落目が「所有者がそのまま作り手で、どの依頼主にも最初の窓口」）→ Working at Pentagram のボタン → Partners 23人（白黒写真・名前・都市：NY 11・London 10・Austin 1・Berlin 1）→ Consulting Partner 1 → Associates 42（名前だけ4列）→ Partners Emeriti 32（名前だけ4列）。数字は「23 partners」「five decades」だけ、創業 1972 は © の行だけ。沿革・会社概要の表・取引先のロゴは無い。
- **拠点（/contact）**：4都市に、JS で入る現地の時刻・メール・電話・住所・建物の1行（London：元郵便局の仕分け場、Berlin：保護建物の元郵便局）・写真の送り。依頼の窓口はフッターの「New Business Inquiries」に都市別のメール4つ。フォームは無い。
- **採用（/careers 3,246px）**：h1「Working at Pentagram」→ 写真 → 2段落（パートナーが率いる小さなチーム）→「Open Positions」は空の li 1つ・高さ 0px・文字 0字。0件の文・次の募集の知らせ方・給与・選考は無い。入口は About のボタン・フッターの最下行・SP メニューの小さな行。
- **ニュース**：種類7（All news・Work・Preview・Events・Publications・Press・Commentary）をパス /news/category/press に。30件・2列の大小、Load more（690×55px）で ?page=2。日付「Nov 20, 2026」13px #767676。/news の30件は Work 16・Press 13・Preview 1、Nov 20〜Sep 16, 2026。Atom の /feed。
- **データ**：全ページ同じ Organization（address は NY の1つだけ、foundingDate・logo 無し）。lang en-US のみ。検索の input に label・aria-label 無し。トップの HTML 1,163KB（srcset 824か所）。
- **見た目の値**：#fff 83・#1a1a1a 50・#767676 37・#e3e4e5 27・#e61428 16（リンクの下線とエラーだけ）、灰のトークン 19段。書体 Plain 1つ（350/375/400、読むのは Regular 77KB）。文字 52／32／19／16／13px（SP 36／24／17／16／13）、見出し 1.05・-.02em、本文 1.25。#767676×#fff 4.54:1、#8c8c8c×#222 4.73:1。
- **動き**：transition opacity .25s・.15s・transform .3s ease、cubic-bezier(.4,0,.2,1)。prefers-reduced-motion は2か所で、reduce でも送りと語の転がりが3秒ごとに続き、止めるボタンも無い。
- **重さ（PC/SP）**：top 20.79/9.32MB（avif 12,156KB・mp4 6,757KB、最後までスクロールしてタグ込み 25.35MB、うち imgix 22,654KB）、about 2.20/1.79、work 4.51/2.20、careers 1.41/1.35、news 2.38/1.93。回顧の GIF 685〜1,570KB、同じ名前の GIF を2回ずつ。

### Snøhetta（https://www.snohetta.com/ 、2026-12-01 解剖。選んだ理由：2023年3月公開の自社制作のサイトで、画像と動画を減らす制約から組み、左下の設定で Dark mode・Simplified・Low-res を閲覧者が選べる。本家のニュースで Communicator Awards（第31回、2025年5月）の Award of Excellence と Visuelt の The Green award（2024年6月）を確かめた）
オスロの建築・ランドスケープ・インテリア・プロダクトの事務所（約250人・40か国・7拠点）。下位タイプは「専門業者」として中小・地域企業に入れた。
- **ナビ（PC）**：fixed・地なしのヘッダーに「Snøhetta」（x40）・「Menu」（x507＝6列の3列目）・⛰（span）だけ、18px。Menu で全画面の白い幕（rgba(255,255,255,.85)＋ぼかし）：大きい3つ（People・Process・Projects）→ 検索 → General 6・Disciplines 4・More 4、計17本。開く opacity .2s・閉じる .1s、Menu↔Close・aria-expanded・Esc・Tab の閉じ込め・閉じたらフォーカスを戻す。採用はメニューに無い。
- **トップの順番**：h1 の1文（60px／62px・300、上から 160px）→ 上端をそろえた3段の写真の送り（231×154・346×231・519×346、1.5倍ずつ、4秒ごと .7s quint.out、押すと4秒止まる、7枚未満は複製）→ Disciplines 4行（48px、ホバーで 300×300 の写真がカーソルの右 400px・上 150px を .8s で追い、横の位置で写真が替わる）→ Latest News 5件の送り → Upcoming Events 2行の表（Event｜Location｜Date）→ 考え方の2枚 → Highlighted Projects 9行（48px）→ Get in touch・Policies and Governance。数字の帯は無い。
- **信頼の材料（/about）**：全幅の写真（2024年の社員旅行「over 240 employees」）→ h1＋灰の48pxの1文 → 章番号 1〜3（story・Studio spaces・Awards）と右下に浮く目次（幅 310px・角 16px・rgba(243,243,243,.65)＋blur 20px、.6s ease-out-quart、いまの章だけ、押すと全部）。数は本文の中（around 250 employees・40 nations・seven studios）。Recent Awards の表 14行の最新が 2025（ニュースに 2026年の受賞の記事）。会社概要の表・Organization の JSON-LD は無い。始まりは「late 1980s」と「1989 の最初の仕事」。
- **事業（/disciplines）**：48px の「Disciplines（灰）＋1文（黒）」→ 4分野を大小の写真（660px と 427px）で互い違い。0.91MB。
- **窓口（/contact）**：フォームなし。7地域＋Product Design・Art の窓口ごとに名前・役職・都市・メール・電話、15人、mailto 19・tel 14。採用はメールで受けないと書く。Studios は7拠点の電話・住所（メールは4つ）。
- **採用**：自サイトに無い。フッターの「↗ Current Openings」と Contact から外の ReachMee へ。7件（New York 3・Hong Kong 4）、件数・給与・部署の絞り込みなし、title に img のタグの文字、720px 固定の画像で SP に横スクロール、社員数は「more than 200」。
- **ニュース**：30件×9ページ＝244件、日付「26 November 2026」22px #757575。Grid（3列）／List（Title｜補足｜Publish date）の radio を GET で送り ?view=list（読み直し 約800ms）、?page=。種類の絞り込みは無い。トップ・一覧・sitemap の最新が 11月26日でそろう。
- **閲覧者の設定**：左下 48×48・角 16px の釦（SP 28×28・角 8px）→ Dark mode・Simplified・Low-res。localStorage と URL（?darkMode=1&simplified=1&lowres=1）。Low-res は data-lowres-srcset の GIF に替えて image-rendering:pixelated、Simplified は transition 0s と GSAP を読まない。最初の訪問で「データを減らす設定を作りました → Read more」の板。prefers-reduced-motion・prefers-color-scheme は0か所、既定は全部 off。
- **見た目の値**：書体 Dovre 300 だけ（自前の woff2 2つ 99KB）。文字 60／48／22／18／16px（SP 24／18／16／14）、字間 normal。色は #000・#757575（4.61:1）・#949494（3.03:1）と罫 #dfdfdf。6列のグリッド（列 193px・間 40px・端 40px）。
- **重さ（PC/SP）**：top 2.61/2.21MB、about 1.93/1.19、disciplines 0.91/0.86、採用（外）0.40/0.40、news 1.70/1.22。トップを最後まで 2,407KB→Low-res 1,269KB（画像 1,467→328KB）、Simplified で最初の JS 256→147KB、News の List で 1,745→821KB・要求 38→9。フッターの山の印の動きに lottie 289KB＋JSON 112KB。画像は Bunny CDN で幅・品質 85・切り抜きを指定した webp。

### FREITAG（https://freitag.ch/en_US 、2026-12-05 解剖。選んだ理由：白・黒・1px #cacaca の罫だけの格子に、商品・沿革・工程・求人・報道資料を同じ部品で入れる。工程の5章と15の凡例、見学を数字で書いた1ページ。Best of Swiss Web 2017 で Liip の freitag.ch の新基盤が候補・2023年に F-Cut が Gold（netzwoche.ch）。今のサイトがその作りのままかは確かめられなかった）
チューリッヒでトラックの幌から鞄を作る会社（1993年創業、FREITAG lab. ag、店 30・販売の相手 300超・約25か国）。Next.js＋Frontastic＋Tailwind 3.0.24。
- **ナビ（PC）**：本は PRODUCTS 82×31・MISSION 72×31 の2つだけ（9.904px・字間 .5px・#f1f1f1・角 16px。今いる所は黒地に白）。板は無く、乗せても Tab でも開かない。中央にロゴの黒い箱 144×48、右に丸 32px のアイコン3つ。ヘッダーは static。MISSION の下層だけ同じピルの2段目5つ（OVERVIEW・PRODUCT STORIES・CIRCULAR SERVICES・ABOUT FREITAG・IMPACT STATEMENTS）、上端に等幅 8.464px のパンくず（≥ 区切り）。
- **SP**：☰（aria-label 無し）→ ■PRODUCTS 5行・■MISSION 5行、行 49px おき、→ の行だけ次の段。Esc で閉じない。
- **フッター**：黒・群 7（CONTACT・ABOUT FREITAG・PRODUCTS・SERVICES・SOCIAL MEDIA・CONNECT・LEGAL）。採用（JOBS）・会社（FREITAG STORY・PRODUCTION・FACTORY TOURS）・報道（MEDIA）はフッターと MISSION の奥だけ。群名 #616161 は黒地で 3.39:1。
- **格子**：外の余白 20px（1180px 以上）に 1px #cacaca の縦の罫、区画は上の罫、写真とカードは罫から 12px 内側。■ 8×8px＋Akkurat Mono 11.28px のラベル → Akkurat Std の題 76.144／48／32.4／23.984px（行間 .97・字間 -0.02〜-0.005em）。太さは全部 400、大文字だけ。
- **トップの順番（PC 4,727px）**：写真（動画）2枚を左右 720px（進みの線3本・題 48px・白いピル）→ h1「WE THINK AND ACT IN CYCLES」は 11.28px のラベルで、何の会社かの 48px の文は div → 3枚 → 一点物 24件 → #frtg の写真の帯 → MORE FREITAG（1993年・約60モデルの1文）→ 3枚 → 店。数字・採用・ニュースの区画は無い。
- **信頼の材料**：会社概要の表と代表の言葉は無い（社名・所在地は報道資料の利用条件の文の中だけ）。沿革は 2025→1993 の15項を新しい順に、文の中のリンク 20本で商品へ、写真3枚を挟む2列。工程は production の 1.〜5. の章（文｜写真を左右交互）と全体図の番号 1〜15・凡例 15行。数字：年に約 400,000 個・幌は年に最大 270トン・雨水で水の約半分。社員は「約250人（うち本社 約170）」（factory-tour）と「230人超（うち本社 30人超）」（about-freitag）の2通り、縫製の国も3か国と4か国、どれも時点なし。
- **見学**：団体 10〜25人・月曜 10時と水曜 13時・60〜90分・英仏独伊・CHF 250（店でカードか Twint）、個人は予約なしで毎月第1水曜 13時・CHF 20・12歳以下無料。下に「仮想の見学」16地点（水槽 350,000L など）。
- **問い合わせ**：電話 +41 (0)43 210 33 00 に「月〜金（祝日除く）9〜12時・13〜17時 CET」、tel: リンク。報道は5地域（スイス／国際・イタリア・中国・日本・ドイツ／オーストリア）に会社名・担当者・メール・電話、上に資料の使い方の条件3つ。
- **採用**：onlyfy の iframe に2件（見習い・正社員、どちらも Zürich、21.10.26・29.10.26）。国の選択肢 約250に市は Zürich だけ。給与・選考の段なし。自由応募の箱と jobs@。
- **ニュース**：/media の LATEST NEWS 12枚（350×350px）。日付と1文は max-height 0・opacity .4 で隠れ、ホバーで 160px・1（.2s）。書き方が3通り（November 2026／October 29, 2026／24 June 2026）、1件は日付なし、PARIS のカードは別の記事（/media/services/freitagrent）へ。分類は6つの別ページで件数なし。
- **データ**：JSON-LD 0。横スクロールが5ページ中4ページ（PC・SP）。本文の 13px 未満 PC 38%・SP 84%、SP の本文 11px、本文 15.504px／行間 1.1。本文のリンク #bec8af は白地で 1.74:1。PC で React のエラー #418 が3回。
- **動き**：ほぼ無い。Tailwind の .15s cubic-bezier(.4,0,.2,1)、進みの線 opacity .3s。CSS の prefers-reduced-motion は決済の1か所だけで、reduce でも動画4本が回る。
- **重さ（PC/SP）**：top 23.12/21.81MB（動画 8,313KB・JS 8,898KB）、history 19.44/15.45、production 14.60/12.51、jobs 27.99/27.05（onlyfy の commons.js 14,123KB）、media 12.47/11.59。どのページも _app.js 3,928KB と、同じ getPageSettings（643〜1,389KB）を3回。

### Fairphone（https://www.fairphone.com/en/ 、2026-12-09 解剖。選んだ理由：Odoo の上に、9色相×12段の色・12〜160px の18段の文字・300ms／60ms／12px の動きを名前つきの変数で重ね、店・会社・採用を同じ部品で組む。事業のページを3つの柱とモーダルに分け、批判の窓口と「限界」の章を置く。受賞は本家のフッターの NL 向けの印「2025 website van het jaar・Juryprijs・Consumentenelektronica」で確かめた。主催側では確かめていない）
アムステルダムの、直して使い続けるスマートフォンの会社（FairPhone B.V.、2013年から）。土台は Odoo、書体は Google Fonts の Bricolage Grotesque（題 600）と DM Sans（本文）。
- **ナビ（PC）**：72px。左に太字3つ（Shop・About・Fairphone Stories、16px／600）、右に細字3つ（Keep Club・Business・Support、400）。Shop と About は乗せると白い板（Shop y=72〜574：群4つ＋サムネイル 48px の行 56px＋右端 #f0f0ee の推しのカード。About y=72〜453：行は About us・Our impact の2本と写真）。下の画面は rgba(0,0,0,.6)＋blur(15px)。群名 #aaa は 2.32:1。a に aria-expanded なし、Tab では開かない。下へ送るとヘッダーは translateY(-72px)、上へで出る。
- **SP**：☰ は span（名前なし）、Esc で閉じない。行は商品6つ（48px）＋Smartphones for kids・About・Our impact・Keep Club・Business・Support（32px）。Stories と Careers は無い。
- **フッター**：#1f2021・lime のロゴ・印3つ（B Corp・EcoVadis・NL だけの受賞）。群6：PRODUCTS 9・SERVICES 4・BUSINESS 6・FAIRPHONE 11（About Us・Stories・Impact Report・Careers・Forum・Press・Investor Relations ほか）・SUPPORT 8・CONNECT。社名・住所・VAT・KvK は最下の1行。
- **トップの順番（PC 8,557px）**：動画の最初の画面 900px（題は動画の中の絵、h1 は高さ 1px、もう1つの h1 は大きさ 0）→ 主力の機種のカード（「12 replaceable parts. Five-year warranty. Software support till 2033.」・€749）→ 付属品4 → /e/OS の機種 → Audio 2 → Repair over Replace → 数字のタイル4つ → Keep Club → Stories 3（日付なし）→ メールの登録。会社の1文・採用・会社概要の区画は無い。
- **数字のタイル**：数 32px＋何の数か＋年を1枚に（角 24px、lime・forest・淡い緑の地）。About は 2022年の値にたとえ（999 tons＝2,597 flights from Amsterdam to Rome）、Impact とトップは 2025年。living wage bonuses がトップ €1.25M・Impact $1.25M、raw material がタイル 15 tons・本文 14.7 tons、About は 83.803 と点で桁を区切る。
- **事業（/impact）**：h1 80px の下に「…fair to you ↓ …fair to people ↓ …fair to the planet ↓」→ 写真｜文を左右交互の柱3つ（札 12px・題 40px）→ LEARN MORE（全部で7）で幅 約904px のモーダル（動画＋h3 4〜5本）。「Concerns or criticism about our supply chain?」に3分類と Speak Up の窓口、端末の質問は Customer Support へ。「Making tech fair has limits.」の章。
- **会社（/about-us）**：h1 が3つ（120px・72px・120px）。会社の1文 56px、年表なし（「For over a decade」の文と動画）、会社概要の表なし。経営陣6人は採用ページの最後。
- **採用（/team、入口は PC のフッターの Careers だけ）**：h1 40px「Join our team」→ 福利5枚 → 社員の声7つ（約5秒ごとに自動、止める釦なし）→ 求人10件（Personio の XML と同じ。カード 574×172・角 40px・影 0 0 80px .08、職名・雇用形態・場所。部門・件数・給与・絞り込みなし）→ 選考6段（丸に数 56px と線）と「社内の採用チームだけ、外部なし」の注 → 経営陣。
- **ニュース（/stories）**：9枚×3列、Search と Filters（右半分の引き出しにチェック11、件数なし）。APPLY で /stories/category/&lt;slug&gt; へ移り「分類 ×」の札（4,523ms・7.2MB）。LOAD MORE は /stories/page/N に移って全部を描き直す（/page/2 で 18枚・5.5MB、/page/20 で 177件＝全部）。一覧・トップ・Related の札に日付0、件数0。記事の中だけ「24 April 2026」。
- **トークン**：色 forest・lime・sand・sky・purple・red・orange・green が 100〜1200 の12段（forest-900 #00433d・lime-900 #d8ff4f・sand-300 #f0f0ee）、文字 --fontsize-12〜160 の18段、動き --fp-anim-dur 300ms・--fp-stagger-step 60ms・--fp-anim-dist 12px（reduce で止める）。題の一語に lime の地（Join・Lasts）、#00433d との比 9.80:1。
- **データ**：JSON-LD は top（WebSite＋Organization）と about（AboutPage）だけ。本文 14px／行間 1.4。inspect（トップ）FAIL 0／WARN 6。
- **動き**：transition all .6s ×33・all .4s ×32、easeOutCubic。reduce で動画6本のうち1本（3,551KB）が回り続ける。
- **重さ（PC/SP、展開後）**：top 18.97/18.91MB（動画 4,645KB）、about 13.21/13.04、impact 14.57/14.51、team 13.65/13.33、stories 15.81/15.76。どのページも JS 9,174KB・CSS 2,865KB・recaptcha__ja.js 846KB を3回。転送はトップ 17.08MB・team 4.47MB。

### Carl Hansen & Søn（https://www.carlhansen.com/en/en 、2026-12-13 解剖。選んだ理由：王室御用達の文字を組んだロゴ、About を5つの話の板と沿革13章（1908〜2018、写真｜文の左右交互）に分け、メガメニューに「分類」と「デザイナー」の2つの入口と推し1つを並べる、細い1書体・色相0の組み。事例集は Maxi Best Of に掲載（検索で確かめた）。Web の賞は確かめられなかった）
デンマーク・フュン島 Gelsted の家具の会社（Carl Hansen & Søn Møbelfabrik A/S、1908年から、CVR 26236231）。Next.js＋Tailwind、書体は自前の Basis Grotesque Pro（woff2 49KB の 300 の1面）。
- **ヘッダー**：fixed・白。130px（上段の用事 12px：Configurator｜Professionals｜Bespoke lighting｜Press｜Language、下段 14px/300 の6項目 Products▸・News & Campaigns・Designers▸・Inspiration・About・Find dealer、間 32px）→ 130px 送ると 55px（上段とロゴの小さな字を消す）。パンくず無し。
- **メガメニュー**：Products と Designers だけ button（押すと開く、ホバーは下線だけ）。Products は 1338×573px・y=131：Shop by category 7群（43リンク、群名 14px/700・行 14px/300）｜Shop by designer 9｜FEATURED の商品1つ。Designers は 33人を 11行×3列＋FEATURED。下の画面は rgba(0,0,0,.7)。開く動き無し、aria-expanded 無し、Esc で閉じない（外を押すと閉じる）。
- **SP**：ロゴ・検索・☰（Open Menu）→ 検索欄 → 6項目 → 用事4 → Language → Useful links 8（Careers は8番目、行 28px）。
- **トップの順番（PC 5,438px）**：季節の企画の写真 770px（h1「A Lasting Gesture」48px/300・白、Discover more 137×40 白地・1px #000）→ 写真の板3枚（16px/500 の大文字の題）→ 文｜写真 → YouTube 1338×753 → 写真の板3枚（うち2枚は題に「NEWS -」）→ メールの登録 → フッター。会社の1文・数字・採用は無い（何の会社かは title「Danish design since 1908」とロゴだけ）。
- **About（7,211px）**：h1 48px/400「Every piece comes with a story」＋代表の言葉と「– Knud Erik Hansen, CEO and owner」→ 433px の文＋写真の左右交互5つ（brand video・沿革・職人・持続可能性・3代目）、h2 30px/300・黒い Find out more 128×36 → 記事のカード9 → 3つの約束（Danish design・Authentic experience・Up to a five-year warranty*＋注「屋内5年・屋外2年」）→ 電話とメール。社員数・拠点数・会社概要の表は無い。
- **沿革（/about/chs-timeline、10,680px）**：h1「110 Years of History」、13章（1908・1915・1934・1949・1950・1958・1962・1963・2002・2013・2014・2014・2018）を「年: 題」の h2 30px と写真1枚で左右交互。目次なし。最後は 2018。
- **事業（/collection）**：h1「OUR COLLECTION」30px → 絞り込みの button 6つ（40px・1px #000）→ デザイナーの群 44（h2 36px）× 商品カード 1,002 枚（433×500、名前は全部 h1 16px）。263,953px・画像 1,435。Designer を選ぶと /designers/<slug> へ移る（3.1秒）。
- **採用（/careers）**：HR-ON の iframe（1338×854）だけ。中に h1「Available positions」60px/700、2件（店の販売・随時の応募、締め切り Ongoing／As soon as possible）、写真 250×225、Read more 140×42、Join our job agent。ページ自身の h1 は無い。詳細の hr-on.com は robots.txt で Disallow: /。
- **ニュース（/inspiration/news）**：カード20枚を 2（659px）・4（323px）の段で交互に7段。分類の札 12px #9ca3af（2.54:1、News と NEWS が別）、題 14px/500。日付0・件数0・絞り込み0、2021年の催しの案内が残る。
- **見た目の値**：字 #1a202c（描画 383）・#000（枠と黒いボタン）・白、面 #f5f5f5（フッター）、幕 rgba(0,0,0,.7)。色相0。大きさ 48・36・30・24・16・14・12（14px 194・16px 164）。太さは 300 が 349、500 が 86 だが、読み込まれた書体は 300 だけ（cdnfonts の 400・700 の宣言は unloaded）。ボタンは角0・1px #000、ホバーで白黒を .2s で入れ替え。keyframes は読み込み中と地図だけ。
- **データ**：JSON-LD はトップの WebSite・SiteNavigationElement だけ。全ページの最初の h1 は画面の外の「Select country and language」。inspect（トップ）FAIL 1（React error #421）／WARN 13。
- **重さ（PC/SP）**：top 8.01/7.83MB（YouTube 4,667KB、計測では「Video unavailable」）、about 3.67/3.61、collection 24.43/26.12（png 16.2MB・helloretail の JSON 2,572KB を2回）、careers 5.63/5.63（HR-ON 2,153KB）、news 3.72/3.67。全ページで同じ JS 3.2MB。画像は Cloudinary で幅 750・jxl。

### Heatherwick Studio（https://heatherwick.com/ 、2026-12-17 解剖。選んだ理由：ナビを「PROJECTS」「STUDIO」の2語にまとめ、押すと 98% 不透明の生成りの面が全画面に重なって 41px の明朝で項目が並び、下層では同じ項目を 14px の大文字の2段目のナビにする。Plantin 300 の1書体と #48594a の1色で全ページを通す。事例集は siiimple.com の掲載を検索で見つけただけ。Web の賞は確かめられなかった）
ロンドン（と上海）の設計スタジオ。WordPress のブロックテーマ＋GSAP/ScrollTrigger・Lenis 1.3.23・Swiper（site.min.js 380KB に同梱）。採用は Teamtailor（jobs.heatherwick.com）。
- **ヘッダー**：fixed 70px・地なし（動画の上は字 #f4f3ef）。左 25px に PROJECTS（80px）・STUDIO（56px）、右に SEARCH。Relative 14px/300・字間 10%・大文字。
- **重ね（全画面のメニュー）**：fixed・地 rgba(244,243,239,.98)・ぼかしなし・opacity .3s cubic-bezier(.3,.86,.36,.95)。中央に CLOSE。項目は Plantin 41.2px/300・行 57.7px の中央ぞろえ、opacity と transform .5s。PROJECTS 5項目（Buildings・Public Space・Transport・Objects・Concepts）、STUDIO 9項目（About・News・Ideas・Sustainability・Video・Shop・People・Jobs・Contact）。開いている間は body を fixed にし、ScrollTrigger を disable(false) で止める。SP は MENU 1語で14項目を 32px の1列。
- **下層の2段目**：いまの群の項目をヘッダーの同じ行に 14px の大文字で並べ、いまの群といまのページだけ 700（ほか 300）。パンくずは無い。フッターは 127px で Privacy Policy・Modern Slavery Statement の2本と ©（サイトマップなし）。
- **トップの順番（4,893px）**：動画 100svh（1080p の MP4 9本から読み込むたびに1本、中央に名前の字、Scroll down）→ h1「Designing joyful, engaging, human places all over the world」70.4px/300・3行 → 宣言3つ（41.2px、文の中の言葉が下線のリンク＋14px の Find out more…、写真は左右と大きさを変えて gsap-fade-up 30px・500ms・start "top 75%" と gsap-parallax 15）→ 地 #ECEBE8 の News の送り5枚 → フッター。数字・採用・問い合わせはトップの本文に無い。
- **About**：h2 About → 「WE ARE A TEAM OF OVER 250 PROBLEM SOLVERS…」19.2px/700・字間 10%（Teamtailor の本文も over 250）→ 姿勢3つ（PRACTICAL INVENTORS・MAKERS・POSITIVE AND PRAGMATIC）→ 代表 Thomas Heatherwick（41.2px の名前と写真・2段落）→ News 3枚 → 「more than 100 international awards」と作品ごとの受賞の束。沿革・創業年・会社概要の表は無い。拠点は About で London・Shanghai、採用で London・Shanghai・California。
- **事業（/projects/buildings/）**：38件を左右の列をずらして積む（9,707px）、名前 h2 18px/700・場所 h3。件数・絞り込みなし（5分類は重ねと2段目のナビ）。
- **採用（jobs.heatherwick.com）**：動画の上に h1 Join us（8秒で 30,415KB）→ Working Style・Studio Culture・Learning & Development・Studio Benefits → Our Jobs 4件 → FAQ 4問。/jobs に Departments（14並び、11が (0)、「Project Managament」の綴り）と Countries（United Kingdom 4・China 1）、1行は「部門 · 都市 · Hybrid」。
- **ニュース（/studio/news/）**：1ページ 100件・30,239px、写真 425px を左右交互＋日付 13px 大文字＋題 28.8px＋抜粋 18px＋Read more。カテゴリー・絞り込み0、送りは Next Page だけ。
- **見た目の値**：地 #f4f3ef・一段沈んだ地 #ECEBE8・字 #48594a（6.75:1）・濃い地 #292b2c・罫 #D6D4D1・medium #878F88（3.00:1）。書体は Plantin（300・300i・600）と Relative の2つ（自前 woff2 186KB）。大きさは clamp で 70.4・41.2・28.8・19.2・18・14・12。曲線は cubic-bezier(.3,.86,.36,.95) 12回、.3s（開閉）・.5s（出る）・.15s（ボタンの色）・text-decoration-color .3s（下線）。reduce は CSS の全体の1行だけ、site.js は0回。
- **データ**：JSON-LD 5ページとも0。h1 はトップだけ（下層4ページは題が h2）。hreflang 0。inspect（トップ）FAIL 4（最初の画面の文が同意の窓の 12px だけ）／WARN 10。
- **重さ（PC/SP、測定ツール）**：top 3.05/2.33MB、about 11.33/8.96（JPEG 1枚 5,163KB）、business 5.86/5.36、recruit 2.22/2.22、news 4.76/2.96。最初の画面の動画を足すと 10秒で PC 25,088KB・SP（iPhone 13）44,253KB（SP 用の動画が空で 1080p を読む）、reduce でも再生を続けて 38,157KB。

### Tony's Chocolonely（https://tonyschocolonely.com/ 、2026-12-21 解剖。選んだ理由：包み紙の書体 Chocolate letter を全ページの題に使い、1行ずつ箱の幅に合わせて大きさを計算する部品（fluid-heading）、clip-path で紙を手で切ったようにゆがめる札とボタン、下の区画の色を拾ってコントラスト 4.5 で字を白黒に替えるヘッダー、「Dear Tony's Chocolonely,」で始まる手紙の形の問い合わせ。事例集の掲載・受賞歴は確かめられなかった。社員数・売上をサイトで確かめられず、自前の工場1つと国ごとのサイトを持つ製造・販売の会社としてここに入れた）
アムステルダムのチョコレート会社。Shopify のテーマ（Tailwind の ap.main.css 161KB・カスタム要素 90 個の ap.main.js 165KB）。Global は英語、国ごとのサイトは別のドメイン。採用は Recruitee（jobs.tonyschocolonely.com）。
- **ヘッダー**：帯 30px（「Select your country first by clicking on the flag icon」）＋ sticky 60px、ロゴなしで home / choco shop / our promise / news / contact（American Typewriter 700・15px）と右端の地球。3項目が白い板を開く（mouseover と focus、aria-expanded。板の高さ 172／380／328px、our promise の板は 34px 前後の字で6行＋serious statements の下に7行）。開くと帯の地が赤に。SP は「=」→ 全画面の色の地に白い紙の箱、下の階層がある項目は「choco shop..」のように「..」で終わり、Esc で1段戻る・フォーカスを閉じ込める。パンくずなし。
- **ヘッダーの色**：区画ごとに地の色を宣言し（header-settings）、スクロールでは elementsFromPoint(1,10) の地の色を拾って、字は黒との比が 4.5 以上なら黒・未満なら白（main.js の G(色,"#000")>=4.5）。
- **トップの順番（PC 3,587px）**：Visit our sites（h1、国の札6枚、677px）→ crazy about chocolate（商品の送り4枚）→ serious about people（拳の板チョコの絵と1段落）→ what's new?（4件）→ let's be serious friends（メール欄）＋フッター。2つの題は h3「crazy about chocolate, serious about people」を割ったもの。何の会社かが初めて出るのは PC 1,534px（43%）・SP 3,346px（52%）。どのページも最初に「Welcome to Tony's!」の窓とクッキーの帯が重なる。
- **題**：fluid-heading が語を N 行（data-lines="SP,PC"）に割り、1行ずつ 8px で測って「箱の幅 ÷ 行の幅」倍にする。行間 .85em。上限は短い行（3字未満）か5字以下の題だけ PC 200px・SP 110px。測った大きさ PC 111.93〜223.03px・SP 42.18〜110.37px。
- **沿革（/pages/tonys-timeline）**：2001〜2024 の11の年と「& BEYOND」を青い矢印でつないだ札の絵。全部が PNG 1枚（PC 用 幅 5,324px・251KB、SP 用 1,290px）で alt=""。数字（the first 5,000 bars・€100 million revenue mark・Mission Allies to 8）も絵の中だけ。会社概要の表は無く、住所は問い合わせのページの下に2つ。
- **事業（/pages/our-promise）**：絵＋4行の題＋let's get into it → the problem・what?! forced labor?・Tony's route・Sourcing Principles・all hands on deck! の5区画（どれも 468px、絵｜文の左右交互、黄の tell me more で開く）。本文に「1.56 million children*」と注「*NORC report, 2020」。PC でも横はみ出し 2,180px／1,440。
- **問い合わせ**：青い地に紙の箱とクリップの線画、「Dear Tony's Chocolonely,」「I'm writing to you because:」の下に理由5つ（I have a question・a complaint・an idea for a new flavour・a compliment・I want to report an ethical concern or misconduct）。選ぶと欄が出る：質問・苦情 4（message*・attach a picture・name*・email address*）、新しい味・倫理の通報 3。ボタンは「send letter」。
- **採用（Recruitee）**：白 96px のヘッダーに5項目、赤い帯 285px の題（見出しの要素でなく h1 0）→ 2段落 → 動画 → role="tab" の国のタブ6つ・検索・部署・都市・「9 jobs」・Share。タブと検索は ?jobs-c88dea0d[tab]=NL&[search]=manager で URL に残り 0KB。国ごとの h3（赤 24px）の下に2列の札（職名・On-site／Hybrid・所在地・View job）。0件は「0 jobs」の字だけ、部署の選択肢4つに件数なし（「No department」が選べる）。求人の詳細の JSON-LD は JobPosting で baseSalary 19.58 EUR／HOUR。How we hire は1段落（書類→電話→面接→職による課題）。採用はヘッダーの上の段に無く、contact の板の3行目とフッターの about us の3本目。
- **ニュース（/blogs/news）**：4列の正方形の絵（題の字は絵の中）・黄の「news」の札・日付「01 October 2026」・題 18px/24px（SP 14px/18px）。全 46件を 16件ずつ、32件までスクロールで自動、その先は「Showing 32 of 46」と板チョコの絵のボタン（区画をページ数ぶん赤で塗る、読み込み中は 200ms ずつ1区画）。札は全部「news」で絞り込み0、URL は替わらない。2025-04-15 の次は 2026-02-03。
- **見た目の値**：色の変数 18（--color_tonys-red #EB0000・blue #006BE1・yellow #FFED00・white・black・gray #F1F1EC の土台6＋almond-green・caramel-orange・pretzel-purple など味の名前の12）。白／赤 4.63・黒／黄 17.37・白／青 5.01・黒／青 4.19。書体は Chocolate letter 400 と American Typewriter 600/700（自前 woff2 153KB）。段は heading-1 26/32（PC 60/60）〜 body-3 11/14 の6つ、本文 PC 18px/24px・SP 16px/18px。箱は clip-path の polygon（--clip-deform .125rem／.25rem、12通り、トップで 22要素）。動きは包み紙を開く animation-wrap .6s（SVG マスク3枚）・stagger .1s steps(1,end)・transition 4つだけ。reduce 0。
- **データ**：JSON-LD はトップの Organization（slogan つき）・WebSite・SearchAction だけ。h1 はトップ「Visit our sites」、沿革 0、our promise 2（1つは空）。SP は5ページ中4ページで横はみ出し 417px／390。inspect（トップ）FAIL 2（overflow）／WARN 16。
- **重さ（PC/SP、測定ツール）**：top 5.95/5.78MB（JS 5,132KB＝86%、うち Shopify の決済画面 checkout-web の JS 5本 2,304KB、Sentry の録画 261KB）、about 5.46/5.79、business 6.05/5.89、recruit 3.23/3.23（JS 1,819KB・PNG 1枚 824KB）、news 5.67/5.62。転送量（圧縮後）はトップ PC で自ドメイン 2,207KB・GTM 138KB・Sentry 89KB・Klaviyo 77KB。

### Vipp（https://vipp.com/en 、2026-12-25 解剖。選んだ理由：商品・キッチン・会社の世界の3つのフライアウトで板の地の色を替え（#f4f3ec・#d6d6d6・#222325）、幕 blur 20px と .3s cubic-bezier(.4,0,.6,1) 80ms の動きにそろえたナビ、余白を 90・72・54・45・18px の部品にしたトップ、採用の題「We have vacant chairs」。事例集の掲載・Web の受賞歴は確かめられなかった。採用ページの「60 colleagues」・3代の家族経営で、中小・地域企業に入れた）
コペンハーゲンの家族経営のメーカー（1939年のペダル付きのごみ箱 → 2011年キッチン → 2014年宿）。Next.js＋Umbraco（media.umbraco.io の動画・写真）。言語は en だけ（/en/）。採用は Elvium の iframe。この測定環境ではパスに %5Blang%5D を含む chunk 6本がブラウザから 404 になり白い画面だけになったので、chunk の要求を route で取り直して測った（curl では 200）。
- **ヘッダー**：48px、余白 22px、項目 13px の5つ（Products・Kitchens・Guesthouses・World of Vipp・Professionals）。3つが button（aria-expanded・aria-controls、Esc で閉じる）で、全幅 734px の板を開く。板の地は項目ごと：Products #f4f3ec、Kitchens #d6d6d6、World of Vipp #222325（字は白）。帯も同じ色になる。板は左の列 278px（Categories 12／Kitchens 5／Inspiration 5）と右の列（Collections 6／Kitchen Support 3＋本2冊／Our Story 3）、見出し 14px/600・字間 .8px、リンク 14px・行 40px。幕 rgba(0,0,0,.4)＋blur 20px。会社・採用・報道はヘッダーに無く、フッターの Company 9本だけ（Join us は6本目、About Vipp は沿革の記事へ、Press は Professionals へ）。SP は全画面の白に5行（17px・72px）、World of Vipp は墨の地に写真の札2枚。パンくずなし。
- **トップの順番（PC 8,995px）**：左右2枚（709＋731px×766px、それぞれ 16px 大文字の札と IvyPresto 42/45 の題：季節の話と贈り物の案内。SP は右の1枚だけ）→ 季節の文 → キッチン4つのタイル（333×416、3つが自動再生の動画）→ 大きな動画 → 題＋2px の線＋テーブル3枚 → 限定の椅子の全画面動画 → 椅子4つ → GUESTHOUSES の全画面＋宿4つ → Vipp Apartment → #bab2a8 の帯に Inspiration 3枚。区画の間は m3-spacer の5段（90×8・72×1・54×1・45×6・18×2）。何の会社かは最初の画面に無い。
- **信頼の材料**：会社概要の表・数字の帯は無い。沿革はフッターの About Vipp の行き先の記事（1939・1992・2009・2011・2014・2023 の6章、本文が DOM に2回ずつ、2023年で止まる）。持ち主（Jette Egelund と子2人）と人数 60人は採用ページの本文だけ（時点なし）。フッターに「Vipp A/S | CVR 19997049」。
- **事業（/en/kitchens）**：4つのキッチンの 2×2 のタイル（720×480、ホバーで動画）→ Four Kitchens - One Modular Concept（42/45）と4本のリンク・注 13px → 大きな写真 → Get inspiration の札5つ（All Kitchens 31・V1 10・V2 7・V3 9・V4 12）と3列の写真。札は li（tabIndex −1）で URL も変わらない。
- **問い合わせ（/en/contact）**：form 0。本社の住所・電話・info@、用件5つ（Customer service・Guesthouses・Become a Vipp retailer・For architects, designers & contract professionals・Press & media）、場所6つ（住所・電話・メール・曜日と時間か「Open by appointment」）。tel: 5・mailto: 25。
- **採用（/en/join-us）**：Join our family＋serif の1文 → #bab2a8 の帯の1段落 → 「We have vacant chairs」と Elvium の iframe（499px、Closing at｜Position｜Location の3行：Business Developer・Sales Manager・Unsolicited application、Closing at は全部空）→ 持ち主の家族と「a team of 60 colleagues」→ 社員の言葉2つ（名前・役職、serif 43.2/66・字 #bab2a8 で白に 2.10:1）→ The Vipp way（社内の手引き）。1939年の段落が2回（1回目「beyound」）、Pencil Factory の札のリンクの字が「Go to Vipp Garage」。給与・選考なし。SP は横はみ出し 567px／390。
- **物語の一覧（/en/world-of-vipp/inspiration）**：墨の地に札 a 5つ（18/26、いまは白・ほかは #d6d0c5、aria-current=page）。?cat=People 17・Home Stories 31・Spaces 20・Collaborations 8・all 60（重なりあり）。カード 451×714（2列ぶん 923×714 が混ざる）、題は IvyPresto Text 16px。日付・件数・続きのボタンなしで1ページ 19,142px。ニュース・IR・プレスのページは無い。
- **見た目の値**：色の上位 #fff 55・#000 51・rgba(0,0,0,.07) 28・rgba(0,0,0,.1) 24。地の色は素材の名前の変数（--material-dark-oak 59,37,19・light-oak 204,188,162・sea-blue 48,55,67・burned-orange 128,74,46・bosco-green 82,88,74、--primary-pampas 244,243,236・silk 186,178,168・swirl 214,208,197）。書体は自前の Vipp Neue（400/600/700）と Adobe Fonts の IvyPresto Headline／Text。段は 42/45・30/36（serif italic と grotesk の両方）・18/26・16/24 大文字・14/22・13/20。動きは cubic-bezier(.4,0,.6,1) が 43か所、keyframes 24、板の項目を 8px ずらす。reduce は CSS に0、動画を止めるボタン 0。
- **データ**：5ページとも h1 0・JSON-LD 0。about と recruit は description なし。トップの canonical は /en/home。inspect（トップ）FAIL 0／WARN 8（contrast 2.1:1 など）。
- **重さ（PC/SP、測定ツールに chunk の取り直しを足した写し）**：top 43.39/43.29MB（mp4 38,256KB：最初の画面 14.5MB、333×416 のタイルに 7.5〜8.2MB を3本、preload=auto）、about 5.28/9.31、business 10.40/8.66、recruit 6.07/6.05（Elvium 840KB）、news 5.80/5.37。どのページにも計測 load.tracking.vipp.com 1,194KB・contentsquare 697KB・cookiebot 556KB。

### Kvadrat（https://www.kvadrat.dk/en 、2026-12-29 解剖。選んだ理由：上の 50px にブランド5つ・下の 94px に本体の7項目の2段のナビ、メガメニューを「用途・分類・資料」の3列＋推しの写真1枚で組む、ニュースの分類をピルのチェックボックスで足し算にする、文字を #231f20 と灰 #939598 の2色・1書体で通して色を生地の写真に任せる。事例集の掲載・Web の受賞歴は確かめられなかった。社員数はサイトで確かめられず、家族経営の非上場の製造・販売の会社としてここに入れた）
デンマーク・エーベルトフトに本社を置くテキスタイルの会社（1968年創業、England・Norway・the Netherlands に自前の織場）。AngularJS 1 系＋Episerver、画像は変換の CDN（width・format=webp・quality を URL で指定）。
- **ナビ（PC）**：2段。上は高さ 50px の帯（#f4f4f4 系）にブランド5つ（画像の字、rgba(0,0,0,.25)、いまのブランドに下線）と検索 207×27px・画像検索のカメラ 39×39px・EN▾・ログイン。下は 94px にロゴ 118×25px と7項目（16px・400・#939598、左右 15px、乗せると #231f20＋下線）。4つ（Products・Brands・Inspiration・Contact）は `div role="button" tabindex="0"` で押して開き、3つはリンク。About・Careers・News の項目は無い。スクロール 0〜94px の間で高さを 94→60px に比例して縮め（anim-scroll、47px で 77px）、隠さない。
- **メガメニュー**：position:fixed・幅 100vw・上 154px・地 rgba(255,255,255,.98)・影 0 9px 22px -7px rgb(0 0 0/3%)、opacity 0→1 を .5s linear。Products 493px＝3列（x=80・373・666、各 263px：Application 8＋All products／Sub-categories 12 を空の行 9px で5群／Resource center 6：Image bank〜Sample return）＋推し 432×311px の写真と 12px の下線つきの題。Brands はロゴの画像8つ（高さ 30px・行 130px）、Inspiration 409px（News・Projects・showroom 3つ）、Contact 409px。Esc でも、同じ項目をもう一度押しても閉じない。aria-expanded なし。SP は全画面に 24px の7項目、Products → Application → 項目 の3段のアコーディオン（max-height .475s cubic-bezier(0,1,0,1)）。
- **トップの順番（PC 3,858px）**：新作の写真 1380×776（左右 30px あけ）→ 説明の1文 700px 中央 16/24・227字 → Explore（164×45px）→ 2列（660×660＋h2 25/34＋文＋Explore）→ 1列 1000×562 → 2列（美術館の作品・海外の施工例）。h1 0。会社の一文・数字・ニュース・採用の区画は無い。PC のトップはフッターも出ない（800〜1440px で9回とも。SP 390px は5回のうち1回だけ出た）。
- **信頼の材料**：会社概要の表・沿革・代表の言葉・社員数は無い。/about/our-company は中央 952px の1列を6章（題 35/46px・400、本文 16/24 中央揃え）に分け、証拠は本文の中：1968年創業・協業 10組の名前／自前の織場3か国・ほとんどの生地に10年保証／1997年 ISO 14001・LCA と EPD（EN15804）・EU Ecolabel。所在地・CVR 番号・電話・メールはフッターと JSON-LD の Organization（name は「Kvadrat Headquarters」）。最初は Vimeo の動画（生地の見本、autoplay・muted=false）。
- **採用**：2段。/about/people-and-culture（h1 5つ：1段落 → 1380×776 の写真に Meet our team（人 14人の一覧へ）→ values 4つ（310×310）＋写真なしの1つ → leadership principles 4つ → Join us!＋Apply）→ /en/join-us（HR-ON の求人を3列の石積みの札 9枚：求人7＋常設の External designers・Unsolicited applications、題 16px/700・写真 1200px 幅、勤務地や締め切りの欄なし）→ Create job agent（recruit.hr-on.com）。Careers はフッターの Company info の2番目だけ。
- **問い合わせ**：form 0。Contact▾ → Showrooms and contacts で国・地域 40 を選んで現地の窓口へ、「無い国は本社へ」の1文。Press は mailto のリンク1本。Sample return を Products▾ と Contact▾ の両方に置く。
- **ニュース**：/about/news に 101件を1ページ（3列の石積み、各 425px、写真 480×480・480×672・480×269 の3通り＋題 16px/700）。日付・抜粋・ページ送り・件数なし、SP 40,751px。分類はピル4つ（li の地 #f4f4f4・角丸 25px、label 14/21px・内側 10px 20px、選ぶと #231f20 に白、中は checkbox）で、選ぶほど足し算：Product 45 → +Event 81 → +Corporate 97 → +Showroom 100、全部外すと 101、Corporate だけ 16。URL は変わらない。初回 6本・317KB、2回目から 0。トップにニュースの区画は無い。
- **データ**：5ページとも JSON-LD は同じ Organization 1つ（キーは telePhone）。パンくずは画面にあるが BreadcrumbList 無し。h1：トップ 0・about 6・products 1・recruit 5・news 1。lang="en"、hreflang 0。トップで Tab を押すと6回目からクッキーの窓の隠れた入力に19回入る（outline none）。
- **見た目の値**：app.css 564KB の色 984個のうち #fff 259・#231f20 183・#000 95・#f4f4f4 59・#939598 40・rgba(0,0,0,.12) 20。#231f20／#fff 16.30:1、ナビ #939598／#fff 3.00:1、フッターのリンク #939598／#f4f4f4 2.73:1。書体は自前の Kvadrat Neuzeit S だけ（400・italic・700、woff2＋woff、swap）、html 62.5%。PC 35/46・32/42・25/34・16/24（本文と 700 の札の題）・14/30（板）・14（ボタン 700・ピル 400）・12。SP 20/26・18/24・14/20・メニュー 24/34。字間はすべて normal。黒いピルは radius 450px・上下 13px 左右 30px。
- **動き**：ng-animate と animate.css（keyframes 125）。板 .5s linear、写真は .lazyloaded で opacity 2s（全画面のスクリーンショットで画面外の写真が白く抜けた）、ヘッダーは height を毎回書き換える。prefers-reduced-motion の19個の指定は ng-enter と入力のエラーだけで、写真の 2s・板・ヘッダーは止まらない。inspect（トップ、クッキーの窓の文を含む）FAIL 0／WARN 11。
- **重さ（PC/SP）**：top 6.94/5.92MB、会社情報 20.84/12.09（Vimeo の mp4 12,894KB・SP 4,174KB）、products 5.94/5.79、people-and-culture 7.14/6.39、news 6.03/5.81。どのページも JS 約 4.9MB で、うち画像検索の部品 widgets.stylib.com が 2,006＋853＋108KB（転送 3,101KB）、GTM 651KB。

### FRAMA（https://framacph.com/ 、2027-01-02 解剖。選んだ理由：写真を 4:5 の札にして「2枚の段」と「3枚の段」を交互に積む格子（2枚 679×849・3枚 452×565・間 2px）を、施工例と読みものの両方で崩さずに使う。メガメニューを項目ごとに文字7列・写真4本・場所の札に替える。Univers 400 の1書体1太さと黒白灰だけの組み。事例集は siiimple.com の掲載を検索で見つけただけ。Web の賞は確かめられなかった。社員数・創業年はサイトのどこにも無く、店（Shopify）と会社が同じサイトにある家具・照明・香りの会社としてここに入れた）
コペンハーゲン（Fredericiagade 57）とオスロに店を持つ Frama A/S（JSON-LD の legalName）。Shopify のテーマ（Tailwind）。会社情報・事業・採用・読みものは /blogs/ と /pages/ の下。
- **ナビ（PC）**：告知帯 40px（黒地に白 14px、3文を5秒ごと・消す opacity .3s ease-in・出す .5s ease-out・×で閉じる）＋ヘッダー 80px（sticky・下に 0.5px の黒い罫・左右 40px）。左にロゴ 74×17 と物の5項目（Shop・Inspiration・Stories・Visit・The Gift Shop、16px 400 字間 −0.4px）、右に用事の4つ（Search・DK/DKK・Login・Cart、間 40px）。会社・採用の項目は無い。SP は ≡・ロゴ・Search・Login・Cart。
- **メガメニュー**：ヘッダーの下に白い板（影・幕なし）。Shop は y 92〜338px（246px）に7列×約 194px（FEATURED・FURNITURE・HOME GOODS・LIGHTING・FRAGRANCES・SELF CARE・BY ROOM、リンク 53、12px・群の名前は大文字）。Stories は最新4本の写真 232×185＋分類（大文字）と題の2行 12px＋「View all Stories →」、Inspiration は STYLING GUIDE 4本、Visit は FRAMA CALENDAR・FRAMA SPACES・RETAILERS の札（いずれも 308px）。開閉は `hidden group-hover:block` のホバーだけで、Shop にフォーカスしても display:none のまま、aria-expanded なし。
- **トップの順番（PC 3,832px）**：全面の動画 1440×810（Vimeo background=1・止めるボタン 0）に左上 h1「01 SERIES」47px/52.875 字間 −1.645px 白・左下 DISCOVER→（200×40・縁 1px 白）→ 商品20点の横送り（題 30px 大文字＋VIEW ALL →、商品名 16/18・値段「1.400,00 kr」）→ 半分ずつ 719×675 の2枚（RATIO SERIES・PERFUMES、h1 でページの h1 が3つ）→ 写真｜題 47px＋READ STORY（縁 1px 黒・40px・上下 8 左右 16）→ 題｜写真＋READ GUIDE → 棚の組み立ての入口。会社の一文・数字・ニュース・採用の区画は無い。開くと出荷先のモーダル（440×317）・Cookiebot の帯・チャットの丸が重なり、SP ではギフトの浮き札がモーダルの題を隠す。
- **信頼の材料**：/blogs/about は 30px/37.5 中央・幅 525px の1文3つ（SP 16/20）と写真の左右交互、下層3つ（production-materials・philosophy・design-process）への写真の札 434×543・間 20px・題 16px 大文字白、最後に全幅の「VISIT」→ /blogs/stores。創業・人数・拠点の数・沿革・代表の言葉・会社概要の表は無い（HTML に founded・employees・since の語 0）。名前・住所・電話・営業時間は JSON-LD の LocalBusiness だけ（foundingLocation は「Denmark」）。
- **事業**：/blogs/projects（FRAMA Studio の設計・内装）。h1 を事業の1文「FRAMA Studio offers full-service architectural and interior services …」47/58.75 中央・幅 1112px（SP 16/20）。Newest 2件 → Recent 17件、2枚の段（679×849・題 30/33.75 白・左上）と3枚の段（452×565・題 16/18）を 2・2・3・2・3… で交互、間 2px、左右 40px。SP は 350×438 の1列で題は全部 30px。件数・分類・年なし。
- **採用**：/pages/careers。入口はフッター INFO の2番目だけ。全幅の写真に h1「Careers」30px 白 → 写真｜求人6件（16/20 中央・→つき）→ INTERNSHIPS の1段落（幅 590px）＋APPLY（mailto:apply@）。求人の中身は cdn.shopify.com の PDF（ファイル名に「Nov_26」などの版）。給与・勤務地・雇用の形・掲載日・選考の段・フォームは無い。
- **ニュース**：会社の知らせは無く、/blogs/stories の読みもの 109件（49・47・13件の3ページ、「Page 1 2 3 →」大文字・中央・aria-current・rel=next）。格子は Projects と同じ。一覧の日付 0・<time> 0（記事の JSON-LD には datePublished）。分類は題の頭の語（Home Cooking:・Seeking Repose:・City Guide: など）で押せない。
- **データ**：5ページとも JSON-LD は同じ LocalBusiness（2拠点と営業時間）。h1：トップ 3・about 0・projects 1・careers 1・stories 1。description はトップだけ。どのページも見出しの頭に隠れた h3「SHIPPING DESTINATION」「Shopping Cart」。BreadcrumbList・Organization・JobPosting 0。hreflang は en-US・x-default。
- **見た目の値**：画面の計算値は字 #000 373・#fff 26・#636363 19（白の上 6.01:1）、地は #000 と #fff、罫 0.5px。色相は写真だけ。書体は自前の Univers LT Pro 55（woff2 45KB＋woff 11KB）の 400 だけ。PC 47/52.875・47/58.75・30/30〜37.5・16/18〜24・14/15.75・12/18・9（カートの数）、字間は −0.4px 前後。SP は一覧の h1 と About の文が 16px に落ちる。inspect（トップ）FAIL 2（tiny-text：13px 未満 17%）・WARN 9。
- **動き**：Tailwind の .2s cubic-bezier(.4,0,.2,1)（ボタンの色・矢印のホバー translateX 2px）、告知帯の .3s／.5s、香りの区画だけ 1.1s cubic-bezier(.33,1,.32,1)。prefers-reduced-motion は香りの区画の2か所だけで、告知帯の入れ替え・動画は reduce でも動く。メガメニューは動きなし。
- **重さ（PC/SP）**：top 32.44/31.09MB（動画 12,336KB）、about 16.84/17.01、projects 17.69/16.88、careers 16.29/16.51、stories 14.79/14.49。どのページも JS 約 11.2〜12.5MB（framacph.com 8.5MB・Klaviyo 2.2MB・GTM 1.7MB・Gorgias 1.2MB・Cookiebot 0.6MB・読み上げの道具 0.2MB）と Klaviyo の浮き札の PNG 2,629KB。写真は avif で 0.25〜0.54MB。

## 真似る型（竹中庭園緑化・由紀精密・Vitsœ・能作・玉川堂・HOSOO・Heath Ceramics・Pentagram・Snøhetta・FREITAG・Fairphone・Carl Hansen & Søn・Heatherwick Studio・Tony's Chocolonely・Vipp・Kvadrat・FRAMA の17サイトから）
- グループのブランド・子会社の行き来は、本体のナビと分けて上の帯に置く（Kvadrat：50px の帯にブランド5つ、下の 94px に本体7項目）。本体のナビの項目を増やさずに、別ブランドへ1手で行ける。
- メガメニューは「用途・分類・資料」の3列＋推し1つにし、資料（画像・カタログ・手入れ・見本の返却）を商品と同じ板に置く（Kvadrat：263px×3、項目 14px・行 30px、群の間 9px、推し 432×311）。作るときは button・aria-expanded・Esc を付ける。
- 会社情報に表や数字の帯を置かない会社は、章ごとに1つの証拠（年・認証・自前の設備・保証）を本文に入れる（Kvadrat：1968年／3か国の織場・10年保証／1997年 ISO 14001）。
- 求人の一覧に常設の行（自由応募・外部のデザイナー）を置き、募集の少ない時期も空にしない（Kvadrat：9枚のうち2枚）。Vitsœ の「募集0件でも空の状態と次の行動」と同じ向き。
- 商品の色を写真に任せる会社は、部品の色を文字の色と灰の2つ、書体を1つ・太さ2つにしぼる（Kvadrat：#231f20・#939598・#f4f4f4、Neuzeit S 400/700。Vitsœ も Univers 1つ＋青1色）。
- 会社概要は表で全部書く。右上に「（YYYY年MM月現在）」、従業員は部門別の内訳と合計（竹中庭園緑化 34行）。取引先は業界ごとに3〜5社＋「その他、約N社」、認証は範囲と登録番号まで（由紀精密）。3サイトとも数字の帯が無い（Vitsœ は表も無く、年数は本文だけ）。作るときは数字4つを表の上に、どれにも日付を添える。
- 沿革は全部の年を1ページに並べる（竹中庭園緑化 49行、由紀精密 20行、Vitsœ 48年）。長いなら Vitsœ のように年の帯を貼りつけ（65px・今の年に下線）、押した年を URL（#1976）に残す。最後の行は今年か「今日」。
- 何をしている会社かは、事業の名前より「客の言葉」か「事例」か「割り算」で見せる。竹中庭園緑化は悩みの吹き出し6つ、由紀精密は事例36件を材質と加工の札で、Vitsœ は値段を年と週に割る（£520→£52／年→£1／週）。
- ヘッダーは隠さない（竹中庭園緑化：白 .8＋blur の丸い帯 97px、由紀精密：fixed 64px）。Vitsœ は static で消えるので、作るときは真似ない。下層の項目は入った先の2段目・3段目で出す（由紀精密 56px、Vitsœ #f0f0f0 60px）。用事（見積もり・相談）は右端か上の段に常に置く。
- 問い合わせはフォームの前に目的別の窓口で分け、受けないことも書く（由紀精密：4窓口・「工場見学は原則お断り」）。Vitsœ はフォームを置かず、窓口ごとに電話・メール・曜日と時間を並べ、工場見学と採用も同じ表に入れる。竹中庭園緑化は分けずに5欄すべて必須だった。
- 採用は拠点ごとに見出しを置き、募集0件でも消さずに空の状態と次の行動を書く。選考の段を先に見せる（Vitsœ：電話→作った物を持って面接→1日いっしょに働く）。
- 1書体・大きさ4段・太さで段を分け、色は1つ（Vitsœ：Univers、32・17・16・14、#0073b1）。竹中庭園緑化はページごとに面の色を替え、由紀精密は #e63232 1色。
- 工場や工房を見せる会社は、見学を事業の1本の柱にする。見学のページに料金・所要・開始時刻・人数・休業日の行と2か月分のカレンダー、電話で先に相談してほしい人の一覧を置き、会社概要の電話も「代表」と「見学」で分ける（能作：無料・約30分・開始5つ・1〜10名、相談の一覧9つ）。由紀精密は「工場見学は原則お断り」と書き、Vitsœ は見学の窓口（tours@）を問い合わせの表に入れる。どちらにするかを決めて書く。
- 採用の入口に、見学と体験つきの1日（オープン・カンパニー）を置き、募集人数・日時・締め切り・内容・交通費・その後の流れを1つの表で書く。新卒の選考は2つのクールに分けて段ごとの日付と面接の場所を並べる（能作）。Vitsœ の「作った物を持って面接→1日いっしょに働く」と同じく、職場を見てから決められる段を選考の前か中に入れる。
- ナビは最初の画面に縦書きの柱4本（15px 明朝・字間 .25em）、ほかは全画面の3列の板（左＝用事のボタン2つ、中＝柱と行、右＝柱の下層）に（能作）。作るときは柱を button にして Tab と Esc を効かせる。
- 全ページの終わりに同じ問い合わせの帯（竹中庭園緑化 544px）。由紀精密は事業ページの最後だけ 230×56px のボタンで、トップには無い。
- 沿革を「代」で区切れる会社は、代ごとの1枚（題・名前と生没年・本文・その代の作品）にして横に送る（玉川堂：序＋7代の8枚）。年の帯（Vitsœ）・全部の行の表（竹中庭園緑化 49行）と同じく、どの代へも1手で行ける目次と URL を付ける（玉川堂は無い）。
- 修理・張り替えを受ける工房は、受け方・流れの段・段ごとの日数を1ページに書き、客の不安の言葉を先に消す（玉川堂：3つ・5段・見積り約一週間・預かり1〜2か月）。
- 店や工房が複数あるなら、トップの最初の3画面の中に、店ごとに 住所・電話（tel:）・営業時間・定休 を同じ順で並べる（玉川堂：3店。能作は会社概要の電話を代表と見学で分ける）。
- 会社概要の表を持たない工房もある（Vitsœ・玉川堂）。作るときは表を置き、人数に時点を添える（rules.md 36）。

- ナビを「見せる物」と「用事」に分ける。物（物語・商品・実績・ギャラリー・店）は左に fixed 280px の柱で5つ、用事（会社概要・採用・問い合わせ・方針）は全ページ最下段の1行に（HOSOO）。能作の縦書きの柱4本＋行の用事3本、Vitsœ の上段の用事・下段の本と同じ分け方。作るときは用事の行も 4.5:1 の色にし、採用だけは柱の近く（またはトップの本文）にも置く（rules.md 1）。
- 会社概要の表は、拠点ごとの群に分けて群の間に罫を引く（HOSOO：会社7行・本社4・HOUSE of HOSOO 3・丹波工房 3、題の列 223px）。拠点ごとに住所（地図）・電話・FAX をそろえた順で。電話は tel: にする（rules.md 40）。
- 募集の詳細は、全職種で同じ区画の順にする（HOSOO：人物像 → 職務 → 条件 → 待遇 dl 6行 → 応募方法 → 選考4段と最初の日数、5ページ）。ただし給与の額・時点の新しい休日・一覧との一致を足す（rules.md 26・21・14）。

- 工場と店を「行ける場所」としてヘッダーの1項目にし、板に場所の札（写真・役割・都市）を並べ、隣に見学の次の行動を置く（Heath Ceramics：VISIT US に6枚＋見学と催しの列。能作の柱「工場見学・体験・カフェ」、玉川堂の店3つの並びと同じ向き）。ただし会社・採用もヘッダーに置く（Heath はフッターだけ、rules.md 1）。
- 会社のページの最初の区画で、工場ごとに 住所・人数（か広さ）・作る物・「くわしく」と「見学」の2本のリンクを並べる（Heath Ceramics：Where It's Made の2つ）。人数は全部の拠点にそろえ、時点を付ける。
- 沿革を商品の「生まれた年」で見せる：いま売っている物に年を添えて横に流す（Heath Ceramics：10点 1948〜2025、About とトップで同じ部品）。代の1枚（玉川堂）・年の帯（Vitsœ）と並ぶ3つ目の形。前後のボタンも置く。
- ニュースのカードに「場所の札＋掲載日＋催しの期間」を持ち、期間を見出しの書体で大きくする（Heath Ceramics：期間 20px）。「これから・開催中・終わり」の札は期間と今日の日付から出す（Heath は手で付けて残った）。
- 拠点のページの一番上に、その日の注意（天気・道・休み）を置く（Heath Ceramics：Sausalito の高潮の季節と道の地図・祝日の休み）。

- 事例・作品の索引を、最初の画面の1文の中の2つのボタンにする（Pentagram：「We design ［分野15▾］ for ［業種18▾］」、選ぶと /brand-identity/arts-culture に移り「Showing the latest 27 projects」）。由紀精密の材質×加工の札と同じ2軸を、会社の自己紹介の文に入れた形。作るときは札に件数を付け、0件は押せない見た目にし、送りを止めるボタンを置く（本家に無い）。
- 選んだ絞り込みは、画面の下に固定の帯として残す（Pentagram：44px の同じ文の箱を下 24px に fixed、ヘッダーは static）。
- 会社の形（誰が持ち主で、誰が窓口か）を About の1段落で言い、人を層で見せる（Pentagram：パートナー23人は写真と都市、Associates 42・Emeriti 32 は名前だけ）。
- 拠点ごとに、現地の時刻と建物の1行を添える（Pentagram：4都市、元郵便局の仕分け場など）。依頼の窓口も拠点ごとに分ける。

- 閲覧者が軽さを選べる設定を置く：左下の釦から 暗い地・動きを止める・写真を小さな版に の3つ、localStorage と URL（?lowres=1）で持つ（Snøhetta：Low-res で画像 1,467→328KB、トップ 2,407→1,269KB）。作るときは、最初の値を端末の prefers-reduced-motion と prefers-color-scheme から取る（Snøhetta は取らない）。
- 一覧に写真なしの表示を置き、URL に残す（Snøhetta：News の Grid／List を ?view=list、List は 1,745→821KB・要求 38→9）。
- 事業（分野）は大きな行の一覧にし、ホバーで写真をカーソルに追わせる（Snøhetta：48px の4行、300×300 を .8s quint.out、touch と Simplified では作らない）。由紀精密の札・Pentagram の文の絞り込みより軽い、分野が4つほどの会社の形。
- 依頼の窓口は、地域（か目的）ごとに人の名前・役職・メール・電話で並べ、フォームを置かない（Snøhetta：15人・mailto 19・tel 14。Vitsœ の窓口の表、Pentagram の都市別のメール4つと同じ向き）。
- 長い会社のページは章番号と、右下に浮く目次（いまの章だけ）にする（Snøhetta：310px・.6s）。

- 線だけの格子で全ページをそろえる：外の余白 20px に 1px の縦の罫、区画は上の罫、写真は罫から 12px 内側。区画の名前・年・章・地域は全部「■ 8px＋等幅のラベル」で、その下に大きな題（FREITAG：76／48／32.4／24px）。Vitsœ の1書体4段と同じく、部品を少なくして崩さない。
- 工程（作り方）を番号つきの章（文｜写真を左右交互）と、全体の番号の凡例の2段で見せる（FREITAG production：5章＋1〜15）。章で物語を、凡例で全部を。作るときは章と凡例の番号をつなぐ（FREITAG は別々）。
- 見学は人数・曜日と時刻・所要・言語・料金・支払い方法と、予約なしの個人枠まで数字で書く（FREITAG：10〜25人・月10時／水13時・60〜90分・4言語・CHF 250、個人は第1水曜 13時・CHF 20）。能作・玉川堂の見学の表と同じ向き。
- 報道の窓口は地域ごとに会社名・担当者・メール・電話、資料の使い方の条件を上に（FREITAG：5地域。Snøhetta の15人、Vitsœ の窓口の表と同じ向き）。

- 事業は3つの柱に分け、事業ページの h1 の下に3つへの飛び先を置く。柱は写真｜文の左右交互、詳しさは柱ごとのモーダル（h3 4〜5本）に逃がしてページの長さを保つ（Fairphone：fair to you／people／planet、LEARN MORE 7つ、モーダル 約904px）。作るときはモーダルを Esc と × で閉じ、押したボタンへ戻す。
- 批判・告発の窓口を事業ページの中に分類つきで置き、製品の質問の窓口と分ける。できないことを自分から書く章を置く（Fairphone：労働条件・材料・環境の3分類 → Speak Up、「Making tech fair has limits.」）。
- 数字のタイルは「数＋何の数か＋年」を1枚にし、たとえを添える（Fairphone：2,083 tons／of CO₂e avoided in 2025、999 tons＝2,597 flights from Amsterdam to Rome）。全ページのタイルを1つのデータから出し、年と通貨をそろえる（Fairphone は About だけ 2022年、€ と $ が混ざる）。
- 選考の段を丸と数で並べ、採用の進め方を1行で約束する（Fairphone：6段・数 56px、「社内の採用チームだけ、外部なし」）。Vitsœ の「1日いっしょに働く」と同じく、どの段で職場を見られるかも書く。

- メガメニューに「分類」と「人（設計した人・作り手）」の2つの入口を並べ、右端に推しを1つだけ（Carl Hansen & Søn：Products は 分類7群 43リンク｜デザイナー9｜FEATURED 1、Designers は33人を 11行×3列、1338×573px・幕 .7）。由紀精密の材質×加工、Pentagram の分野×業種と同じ2軸を、ナビの板に置いた形。作るときは button に aria-expanded と Esc を（本家に無い）。
- About の最初に代表の言葉と名前・役職、そのあとを「話の板」（沿革・職人・持続可能性・代替わり・動画）にし、1枚ずつ下層へ（Carl Hansen & Søn：5枚、433px の文＋写真を左右交互）。
- 沿革は「年: 題」の章と写真1枚を左右交互に（Carl Hansen & Søn：13章）。玉川堂の代の1枚・Vitsœ の年の帯・Heath の生まれた年と並ぶ4つ目の形。作るときは年の目次と、今年の章を。
- 1書体・1太さ・色相0：300 の1面、字 #1a202c、枠と地は #000 と白、面 #f5f5f5、段は大きさだけ（48・36・30・24・16・14・12）（Carl Hansen & Søn。Vitsœ の1書体4段と同じ向き）。使う太さは全部読み込む（本家は 300 だけ読み 500 を合成）。
- 全ページの最後に「約束3つ＋電話とメール」の同じ段、約束の範囲は注で（Carl Hansen & Søn：Up to a five-year warranty* → 屋内5年・屋外2年）。竹中庭園緑化の問い合わせの帯と同じ向き。

- ナビの項目が多い（14）なら、ヘッダーには群の名前2語だけを出し、押すと全画面の重ねに項目を大きく並べる（Heatherwick Studio：PROJECTS 5・STUDIO 9、重ね rgba(244,243,239,.98)・.3s、項目 41.2px・.5s）。能作の全画面の3列の板・Carl Hansen & Søn のメガメニューと並ぶ3つ目の形。重ねには CLOSE と Esc、開いている間はスクロールを止める。
- 下層では同じ群の項目をヘッダーの行に小さく並べ、群といまのページを太字にしてパンくずの代わりにする（Heatherwick Studio：14px 大文字、いま 700・ほか 300）。
- 人数は大文字か題の1文に入れ、採用のページでも同じ数を使う（Heatherwick Studio：About「OVER 250」・Teamtailor「over 250」）。受賞は作品ごとに束ね、総数を1文で添える（「more than 100」）。
- トップの宣言の文の中の言葉を下線のリンクにして、行き先を文で示す（Heatherwick Studio：3つ、下に 14px の Find out more…）。

- 題を1行ずつ箱の幅いっぱいに伸ばす：語を N 行（SP と PC で別）に割り、1行ずつ小さな大きさで測って「箱の幅 ÷ 行の幅」倍。行間 .85em、短い行だけ上限（Tony's Chocolonely：PC 200px・SP 110px、測った 111.93〜223.03px）。商品の書体を持つ会社なら、その書体で全ページの題を作る。
- 箱の角を紙を手で切ったように 2〜4px ずらす：回転・影・角丸でなく clip-path の polygon で、4つの角の1つか2つを .125rem（大きい箱は .25rem）。形を12通り用意して札・ボタン・窓に配る（Tony's Chocolonely）。
- ヘッダーは下の区画の地の色を着て、字は黒との比 4.5 で白黒を決める（Tony's Chocolonely：区画ごとの宣言＋スクロールで (1,10) の色）。色の強い区画を続ける会社サイトで、帯とヘッダーの境が消えない。
- 会社の一言を2つの区画の題に割る（Tony's Chocolonely：商品の区画「crazy about chocolate」＋使命の区画「serious about people」＝ h3 の1文）。フッターのメール欄の題も同じ言葉の言い換えに。
- 問い合わせは手紙の形：宛名 →「〜のことで書いています」→ 用件5つ（質問・苦情・新しい案・褒め言葉・倫理の通報）→ その用件に要る欄だけ（3〜4）→「send letter」（Tony's Chocolonely）。通報の窓口も同じ紙の5つ目に置く（Fairphone の批判の窓口と同じ向き）。
- 色の変数を商品の名前で持つ：土台6色＋味の12色（--color_almond-green など）。商品の地は味の色、ほかの部品は土台だけ（Tony's Chocolonely）。
- 「Showing 32 of 46」の数と、商品の形の進み（板チョコの区画をページ数ぶん塗る）を続きのボタンにする（Tony's Chocolonely）。自動の読み足しはせず、ボタンだけにする。

- ナビの板の地の色を柱ごとに替える：物（商品）は生成り、事業の柱（キッチン）は灰、会社の世界は墨に白い字。帯も板と同じ色になり、いまどの柱にいるかが色で分かる（Vipp：#f4f3ec・#d6d6d6・#222325、左の列 278px に分類・右にまとまり、幕 rgba(0,0,0,.4)＋blur 20px）。能作の3列の板・Carl Hansen & Søn のメガメニュー・Heatherwick の全画面の重ねと並ぶ4つ目の形。作るときは会社と採用の柱も帯に置く（Vipp はフッターだけ）。
- ナビの動きを1つの曲線と遅れにそろえる：板・幕・字の色を全部 cubic-bezier(.4,0,.6,1)・.3s・遅れ 80ms、板の項目は 8px 横にずらして入れ替え（Vipp：43か所）。
- 区画の間を余白の部品の5段だけにする（Vipp：90・72・54・45・18px、トップに 18個）。題の下の線も部品（2px #222325）。Vitsœ の1書体4段と同じく、部品を少なくして崩さない。
- 物語の題は serif、事実と説明は grotesk にして、同じ大きさ（30/36）で書体だけを替える（Vipp：IvyPresto 30/36 italic「Tables shaped by one design language」と Vipp Neue 30/36「Unparalleled accommodations…」）。
- 窓口はフォームを置かず、場所ごとに住所・電話・メール・曜日と時間か「予約で」を並べ、用件の窓口（客・宿・小売・設計者・報道）を上に（Vipp：場所6・用件5・tel 5・mailto 25）。Snøhetta の人の表・Vitsœ の窓口の表・FREITAG の地域の窓口と同じ向き。
- 採用の題を、自分の商品の言葉で書く（Vipp：椅子の会社が「We have vacant chairs」）。持ち主の家族の名前と人数を1段落で、社員の言葉は名前と役職つき、社内の手引きへのリンク。ただし求人は自分の HTML の表で、締め切り・給与・選考を書く（Vipp は iframe 499px で締め切りが空）。

- 一覧を「2枚の段」と「3枚の段」の交互にし、札は 4:5・間 2px・題は写真の中の左上（2枚 30px・3枚 16px）。施工例と読みものを同じ部品で見せ、SP は1列で題を 30px にそろえる（FRAMA：2枚 679×849・3枚 452×565・左右 40px）。絞り込み・件数・日付は足す（FRAMA には無い。rules.md 71）。
- メガメニューの中身の形を項目ごとに替える：物の多い項目は文字の列（FRAMA Shop：7列×194px・12px・53リンク）、読みものは最新4本の写真と「すべて見る」、行ける場所は場所の札。Kvadrat の「用途・分類・資料」＋推し、Carl Hansen & Søn の「分類」と「人」と並ぶ形。
- 一覧のページの h1 を、その事業・その一覧の説明の1文にする（FRAMA：Projects「FRAMA Studio offers full-service architectural and interior services …」・Stories、47/58.75 中央・幅 1112px）。SP で本文と同じ 16px に落とさない。
- 会社の話を 30px の1文と写真の左右交互にし、作り方・考え方・進め方は写真の札で下層へ（FRAMA About：幅 525px の文3つ・札 434×543 ×3）。数字と会社概要の表は別に置く（FRAMA には無い）。
- 1書体・1太さ（400）で段を大きさだけにする（FRAMA：Univers 400、47・30・16・14・12px、字間 −0.4px、色は #000・#fff・#636363）。Vitsœ も同じ Univers の1書体・4段。

## 反面教師
- PC のトップにフッターが出ず、会社情報と採用はフッターにしか無いので、トップからたどれない（Kvadrat：800〜1440px で9回とも。About・Careers はヘッダーとメガメニューに無い）。
- ニュースを日付なしで 101件1ページに積み、分類の選びを URL に残さない（Kvadrat）。
- 章の題を全部 h1 にする（Kvadrat：about 6・recruit 5、トップは 0）。
- 商品の画像検索の部品（2.97MB）を、会社情報・採用・ニュースにも読む（Kvadrat）。会社情報の最初の動画を autoplay・muted=false で 12.9MB（Kvadrat）。
- 会社のこと（会社概要・採用・報道）をフッターと MISSION の奥だけに置き、PC のナビを商品と使命の2つにする（FREITAG）。採用は件数つきでヘッダーに、会社は板の群に（rules.md 55・58）。
- 等幅の小さなラベルを h1 にし、何の会社かの大きな文を div にする（FREITAG：h1 は 11.28px、48px の文は div）。
- 白字の分類の札が #7a9f9f で 2.88:1（竹中庭園緑化。アクセシビリティ賞の受賞サイトでも残った）。地を #547b7b（4.67:1）にする。
- 見出しを SVG の絵で持ち、alt が画面の文字と食い違う（竹中庭園緑化：3か所）。文字で組むか、alt を画面の文字から作る。
- 浮き続ける吹き出しが reduced-motion でもホバー中でも止まらず、Playwright の「止まるのを待つ」でも押せない（竹中庭園緑化）。
- 電話が tel: リンクになっていない、問い合わせのページに電話が無い（竹中庭園緑化：事業所13か所すべて文字だけ）。
- 問い合わせは5欄すべて必須（個人の客にも会社名）、用件の選択無し、確認の横にリセット（竹中庭園緑化）。
- トップの本文に採用の入口が無い（竹中庭園緑化：ヘッダー上段 14px とフッターの↗だけ）。
- トップの本文に採用の入口が無く、右下に浮くバナー（画面の10.3%、閉じても次に開くとまた出る）だけが別ドメインの採用サイトへ（由紀精密）。トップに職種・件数・給与の下限の区画を置く。
- ボタンの形をした押せない箱（由紀精密：新卒・中途 298×60px）。文字の札にするか、つなぐ。
- 募集要項の年度が古い（由紀精密：年間休日［2019年度］・有給［2018年実績］）。毎年直す日を決める。
- h1 が全ページでロゴの画像（由紀精密）。トップの1文と各ページの名前を h1 に。
- ニュースの行を flex で並べ、題が2行の行だけ列がずれる（由紀精密：9〜46px）。grid で列の幅を決める。
- 年の select を onChange で即移動させる（由紀精密：+537KB の読み直しが矢印キーのたびに起きる）。
- ヘッダーが static で、長いページ（606 は 18,111px）でナビへ戻れない（Vitsœ）。
- `<img sizes>` に写真の幅（2880px）を書き、235px の枠にも 2,880px の jpg を読む（Vitsœ の 606：PC 34.93MB）。
- 画面の日付が年月だけ（Vitsœ の Voice「October 2026」）、トップのニュースに日付が無い。
- 募集要項を robots.txt で禁止した場所の PDF に置き、件数も出さない（Vitsœ：/site/download/…）。
- 読み込んだ Web フォントの名前と、CSS で使う名前が違い、897KB の書体の CSS を読みながら端末の書体で描く（能作："Noto Sans JP" を読み "Noto Sans Japanese" を指定）。document.fonts で読み込み済みを確かめる。
- 金の地のボタンに白字 12px/200（能作：#b48c0f で 3.13:1）。字を黒にすると 6.7:1。
- 白い幕（#loader）を window.load まで残し、最初の画面が PC 5.2秒・SP 4.5秒見えない（能作）。
- SP の最初の画面が写真だけで、社名もロゴも無い（能作：390×664 の画面、h1 は y=724）。
- 採用トップに募集中の件数が無く、職種紹介 2,470px が先（能作：募集中は別ページの3件）。エントリーに必須の印が無く、性別を聞く（能作：14欄、required 0）。
- ニュースの分類が別ページで、一覧の中で絞れない（能作：20件×16ページ、送りに約6.5秒）。
- 会社概要の表が無く、トップ・/about に h1 が無い（玉川堂）。何の会社かを言う文が最初の画面に0字。
- 採用がトップに無く、問い合わせの▾の3番目だけ。募集に給与・選考が無く、応募で性別と年齢を聞く（玉川堂：14項目・label 0）。
- 沿革の送りに目次も URL も無く、1枚ごとに高さが変わる（玉川堂：8枚、1,704〜2,496px）。
- SP の本文 12px、見学の注記 9px（玉川堂）。「一覧を見る」#999 で 2.85:1。
- フォームが1ページでも reCAPTCHA を全ページで3回（846KB×3）、Adobe Fonts を features=ALL で 4.3MB（玉川堂：どのページも 8MB 台）。
- reduce でも最初の画面の送りと 2s のフェードが止まらない（玉川堂）。
- 選んでいない柱のナビ・用事の行・部署名を灰 #949799（2.94:1）にし、`:focus-visible { outline: none; }` で Tab の位置も見えない（HOSOO）。
- トップの h1 がロゴの svg だけで名前が空、写真6枚も alt=""、何の会社かの文は meta description にだけ（HOSOO）。
- お知らせのページが無く、冊子を日付の無い PDF（48〜102MB）で置く（HOSOO）。
- 採用の一覧に2職種、詳細は5ページ（3つは sitemap にだけ）。給与は全部「当社規定」、休日は「2022年度」、社員数は「2023年6月現在」のまま（HOSOO）。
- 1ページでしか使わない JSON 388KB を全ページで fetch し、SP でも 2,320px の写真6枚を最初に全部読む（HOSOO）。
- 同じ住所を「下る」と「下ル」の2通りで書く（HOSOO：会社概要とスタイリストは「下る」、ほかの募集の詳細は「下ル」）。
- 会社と採用がヘッダーに無く、フッターの COMPANY だけ。トップの h1 は0で、最初の画面は季節の商品の題（Heath Ceramics）。
- 見学のページに「2026年は終わり」と書いたまま、申し込みのリンクを2本残す（Heath Ceramics）。次の回が無ければリンクを外し、次の日程を載せる月を書く。
- 「Upcoming Event」の札を手で付け、終わった催しに残る（Heath Ceramics：09.16〜09.25 の催し）。
- 札・日付 10px を #9a8d81 で 2.86:1、SP の © は 2.15:1。送りと動画が reduce でも動き、どのページも JS 11.3MB（Heath Ceramics）。
- 採用の「Open Positions」が空の li 1つで高さ 0px、0件の文も次の知らせ方も無い（Pentagram）。Vitsœ のように見出しを残し、「今は無い」と次の行動を書く。
- 自己紹介が title・About・フッターで3通り（Pentagram：largest independent design consultancy／independently owned design studio／most acclaimed creative collective）。
- 会社の説明がトップの本文に0字、h1 はロゴ2つ、会社概要の表も沿革も無い。創業 1972 は © の行だけ（Pentagram）。
- 送り（3秒ごと）に止めるボタンが無く、reduce でも止まらない。文の箱の width を GSAP で1秒動かす（Pentagram）。
- 採用がメニューに無く、フッターの「↗ Current Openings」と Contact の中だけ。外の ReachMee は title に img のタグの文字、720px 固定の画像で SP に横スクロール、件数・給与なし（Snøhetta）。
- 社員数が About の本文・About の写真の説明・採用で3通り（around 250／over 240／more than 200、Snøhetta）。
- 受賞の表が 2025 で止まり、ニュースにある 2026年の受賞が入らない（Snøhetta）。
- 設定は作ったのに端末の設定に従わず、reduce でも送りが4秒ごと、送りに止める釦なし。補足の #949494 が 3.03:1（Snøhetta）。
- フッターの山の印の動き1つに 401KB（lottie＋JSON）。軽さを掲げたサイトで、トップを最後まで読んだ量の 17%（Snøhetta）。
- 採用（Careers）を PC のフッターにだけ置き、ヘッダー・About の板・SP のメニューのどれにも無い。SP のメニューにはニュース（Stories）も無い（Fairphone）。
- 最初の画面の題を動画の中の絵にし、h1 は高さ 1px と大きさ 0 の2つ。SP の最初の画面に社名も何の会社かも無い（Fairphone：inspect で最初の画面の字 0字）。
- ニュースの「LOAD MORE」がページを移って全部を描き直し、札に日付も件数も無い（Fairphone：/page/2 で 5.5MB、177件）。
- 求人10件に部門・件数・給与・絞り込みが無い。採用システム（Personio）の XML には部門7種があるのに出さない（Fairphone）。
- 採用が PC ではフッターの Company の2番目だけ、中身は外部の iframe で2件・ページ自身の h1 なし（Carl Hansen & Søn。rules.md 58）。
- 沿革の題「110 Years of History」の最後が 2018年（Carl Hansen & Søn。rules.md 21）。
- 全商品 1,002 枚を1ページに積み（263,953px・24MB）、カードの名前を全部 h1 に（Carl Hansen & Søn）。
- トップに YouTube 1338×753 を autoplay で埋め、見られないまま 4.7MB を読む（Carl Hansen & Søn）。
- ニュースに日付0、2021年の催しの案内が残る、札 12px #9ca3af（2.54:1）（Carl Hansen & Søn。rules.md 18・68）。
- 最初の画面の動画が 1080p で SP 用が空、reduce でも再生を続け止める釦も無い。10秒で PC 25MB・SP 44MB（Heatherwick Studio。rules.md 10・9）。
- 下層4ページに h1 が無く、JSON-LD が0、ニュースは1ページ 100件で絞り込み0、送りは Next Page だけ（Heatherwick Studio。rules.md 71）。
- 採用システムの部門の絞り込みに 14部門を並べ 11が (0)、部門名に綴りの誤り（Heatherwick Studio：Teamtailor）。採用が STUDIO の重ねの8番目だけで、フッターにも無い。
- About の写真1枚が縮小なしの 5,163KB の JPEG、フッターの字 12px・2.88:1（Heatherwick Studio）。
- 最初の画面と h1 を国を選ぶ札6枚（Visit our sites）にし、窓とクッキーの帯も重ねる。何の会社かは PC 43%・SP 52% の位置（Tony's Chocolonely。rules.md 47）。
- 沿革を PNG 1枚（幅 5,324px）にして alt=""、数字も絵の中だけ。2024年で止まり、2025・2026 はニュースにしか無い（Tony's Chocolonely。rules.md 21・74）。
- 採用がヘッダーの上の段に無く contact の板の3行目、採用サイトの h1 0、0件は「0 jobs」の字だけ（Tony's Chocolonely。rules.md 58）。
- ニュースは全部「news」の札で絞り込み0、スクロールで勝手に読み足して URL も替わらない（Tony's Chocolonely。rules.md 71）。
- 会社の話のページにも決済画面の JS 2,304KB と Sentry の録画 261KB を読む。SP は横はみ出し 417px／390 がほぼ全ページ、本文 16px に行間 18px（Tony's Chocolonely）。
- 会社・採用・報道をフッターだけにし、ヘッダー5項目を商品と世界観で埋める。フッターの About は沿革の記事、Press は設計者向けのページへ（Vipp。rules.md 58）。
- 5ページとも h1 0・JSON-LD 0、description なし2ページ（Vipp。rules.md 71）。
- 333×416 のタイル3つに 7.5〜8.2MB の動画、最初の画面に 14.5MB、preload=auto、止めるボタン 0・reduce 0。トップ 43MB（Vipp。rules.md 9）。
- 求人を外の iframe（499px）に押し込み、締め切りの列が全部空、SP で横はみ出し 567px／390。同じ段落が2回で1回目に綴りの誤り（Vipp）。
- 沿革の記事が 2023年で止まる。物語の一覧 60件に日付0（Vipp。rules.md 21・18）。
- 帯の白い字が #bab2a8 の上で 2.10:1、社員の言葉も #bab2a8 で 2.10:1（Vipp）。
- キッチンの絞り込みの札が li（tabIndex −1）で、キーボードで選べず URL も変わらない（Vipp）。
- 開いた直後に出荷先のモーダル・同意の帯・チャットが重なり、SP ではギフトの浮き札がモーダルの題を隠す（FRAMA）。国は帯の1行で変えられるようにし、浮き札は2ページ目から。
- 採用はフッターの1行だけ、求人6件は PDF と mailto だけで、給与・勤務地・掲載日・選考の段が無い（FRAMA。rules.md 58・26）。
- 会社の数字（創業・人数）がどこにも無く、名前と住所は JSON-LD の中だけ（FRAMA。rules.md 86）。
- 読みもの 109件に日付 0・絞り込み 0、分類は題の頭の語で押せない（FRAMA。rules.md 71）。メガメニューはホバーでだけ開き、フォーカスで開かない（FRAMA）。
- 会社・採用のページでも JS 約 12MB と浮き札の PNG 2.6MB を読む（FRAMA：Klaviyo・Gorgias・Cookiebot・読み上げの道具。rules.md 56）。
