# AIプロダクト（生成AI・AIを中心にした製品）

## この下位タイプで特に見ること
できることの例の見せ方、利用量と料金、データの扱い

## 見本の実測

### Nani翻訳（合同会社Kioku）https://nani.now/ja — 2026-10-26
- **最初の画面＝製品**：PC は左 298px の固定サイドバー＋中央 752px の列（アプリと同じ骨組み）。h1 はロゴ画像、一文は h2「AIが解説付きでバシッと翻訳！」21.04px/600 の1行だけ。主役は本物の翻訳の入力欄（textarea 741×158px・17.37px、placeholder「好きな言語で入力…」）で、未ログインで翻訳・添削できる。手書き風の注記「ログインなしで無料で翻訳できます」（#099bff・17.37px・600＋SVG の矢印）が入力欄を指す。ボタン型の「試す」は無く、サイドバー下の「無料ではじめる」（255×49px・pill・地 #099bff・青20%の輪 4px）が副。入力すると Cloudflare Turnstile「人間かチェック中…」。
- **データの扱い**：サイドバー上の点線カードに「翻訳データはこの端末に保存され、当社のサーバーには保存されません」「AIモデルの学習にも使用されません」を全ページ常設。添削ページは入力欄の下にも「入力内容や添削結果は、端末に保存され、二次利用はされません。詳しく」。
- **できることの見せ方**：機能別のカード8枚（2列、画像の枠は角 64px・白い縁 5px・影 `0 2px 5px -2px rgba(0,20,40,.08)`、webp 1200px 幅・lazy）＋「もっと表示する」。動画は押して再生（7本）。見出しは動詞で終える（「@で翻訳の意図を追加」）。独立した機能ページは「添削モード」だけで、そこも h1 直下に入力欄、説明はその下。対応言語はチップで翻訳11・添削34＋「自動判定」。
- **料金表**：無料（¥0「ずっと無料」）と PRO の2枚だけ。比較表・FAQ は料金ページに無い。月年は `role="tab"` の2択で初期は年ごと（¥1,000/月・「￥12,000 年払い」）、月ごと ¥1,250（「月払い」）。割引はタブの中の青い札「-20%」。PRO は名前のグラデーション文字・幅 388px（無料 338px）・塗りのボタン、無料カードにボタン無し。上限は ? の吹き出し（地 #26262b・12.53px）で換算：「1か月に2,000,000以上のトークン」→「450字の英和翻訳なら約2,500回」、「翻訳は4,000字 → 100,000字に」→「25,000字超は分割、添削は3,500字まで」。税込／税抜の表記は無い。
- **法人**：/team は「Proと同じ機能、同じ上限を席数分」「¥1,000 / 月 × 席数」（2席から）。料金ページからはカード下の帯「複数人でProプランを使うには…」＋「チームで利用」だけでつなぐ。
- **事例と信頼**：ロゴの列は無い。トップは X の投稿15件を2段の帯（48s linear、上下逆向き、カード 317×228px・角 28px）で流し「35万人以上が利用」（時点の注記なし）。/team は効果の数字「約 -74%」「約 -62%」に「調査内容」の開閉（6人・ChatGPT デスクトップ／DeepL と比較、別の比べ方で約45%・約80%以上）。障害情報（status.nani.now）とセキュリティページはフッター。
- **配色・文字・動き**：地 `linear-gradient(0deg,#f8fcff,#e4f2ff 85%)`、文字 #080d12（top で639要素）・見出し #262e35、青 #24afff／#099bff。部品は「青5%の層（`rgba(41,108,147,.06)`・内側 6px・角 27/33px）の中に白（角 27px）」の二重の枠。書体は OS（Hiragino）＋自前の Inter 400/600、太さは 400 と 600 だけ。html の大きさを 16 → 16.4（390px〜）→ 16.7px（420px〜）。既定 .15s cubic-bezier(.4,0,.2,1)、主ボタン .25s、入力のボタン .3s cubic-bezier(.23,1,.32,1)、サイドバーのボタンは `linear()` のばね .2s。CSS に reduce は0件、Motion は `reducedMotion:"never"`。
- **データと重さ**：PC で top 4.61MB / 添削 8.03MB / 料金 1.07MB / 法人 8.96MB / ヘルプ 1.10MB（SP top 5.28MB）。重さは Turnstile（入力欄のあるページだけ、約1.2〜1.6MB）と自動再生の動画1本（添削 2580×2160 の 4,239KB、法人 7,730KB、poster なし）。JS は 0.87〜1.54MB。構造化データは全ページ WebSite だけ（FAQ はトップ13・ヘルプ26問あるのに FAQPage なし）。

### Granola（Granola, Inc.）https://www.granola.ai/ — 2026-10-29
- **最初の画面＝DOM のモックの1巡**：左に「New」の札（#d1e043）・h1「The AI notepad for back-to-back meetings」Quadrant 86.4px/400・行間 .93・字間 -1.728px（SP 48px）・一文2行「Notes, actions and memory. / Without a meeting bot.」20px・主ボタン「Download for free ↓」199×56px（地 #5b6f00・文字 #fcfcf8 で 5.49:1）だけ。右は画像でなく HTML の Mac の窓で、空（0〜2.2秒）→ メモを打つ＋「Transcribing」→「Generate notes」（4.4秒）→「Enhancing notes」（5.8秒、3.6秒続く）→「My notes / Enhanced」（9.4秒）を約8.6秒で繰り返す。reduce でも同じ時間で回る。トップの `<video>` は0本。
- **機能の並べ方**：機能の名前で並べず、時間（Before／In／After the meeting、Chat の Before／During／After）と問いかける範囲（During a meeting／In a folder／Across all meetings）で3つずつ。1つの型は「Quadrant の見出し＋2〜3行＋DOM の画面」。Chat の「Get anything done」は頼めることの札（文字 16px）を3段で流す（marquee-seamless 30s）。
- **データの扱い**：最初の画面の下の約束3行（computer audio で bot を呼ばない／Private by default／どの会議アプリでも）、比較表の Trust & Control 11行（Audio deleted after transcription・Model training opt-out「Per user／Workspace-wide」・Configurable transcript retention・Let people know you're using Granola）、料金の FAQ「Do you train any models on my data?」。
- **料金表**：Basic $0／Business $14／Enterprise $35「per user per month」の3枚が同じ 382px・枠 1px・角 0・影なし、ボタンも同じ 326×56px のオリーブ（Basic・Business「Download for Mac」、Enterprise「Sign-up in app」＋「Learn more」）。おすすめの印なし、月年の切り替えなし（annual・yearly の語も0）、税・通貨の表記なし。比較表は `<table>` で5区分35行（11・3・8・11・2）、thead sticky（top 64px、SP 56px）、行 57px（SP 73px）、値 14px #72726e、無いところは「–」＋読み上げ用「Not included」。SP は行の名前を全幅に、値3つを下の3列に組み替え、横スクロールにしない。FAQ「Things worth noting」8問（Quadrant 24px、accordion .2s ease-out）、FAQPage なし。
- **試すまで**：サイトに登録の欄は0。主ボタンは全部 notes.granola.ai/download、相談はヘッダーの「Talk to sales」（/contact/sales?source=nav）だけ。カードの要否の記載なし。無料の範囲は「Upgrade to view and work with notes older than 30 days」と比較表の「Meeting history 30 days」。SP（iPhone）でも料金のボタンは「Download for Mac」。
- **事例と信頼**：ロゴ 6×2（暗い帯、160px の「For the doers」の下から出る）、声2枚、X の投稿6件（2024年5〜9月）。事例は4件で、Vanta は数字3つ（260+ 時間／69%／61%、数字 Quadrant 32px・説明 16px）→ 引用 → Challenge／Solution／Results。数字に時点・数え方なし。SOC 2 Type II は全プラン、HIPAA は Enterprise。
- **ヘルプ**：docs.granola.ai（Mintlify 系）でも h1 は同じ Quadrant、ボタンはオリーブ。タイル9枚（267×74px・角 14px）と「Chat with AI support」。
- **見た目**：地 #fff・#f7f7f2・暗い帯 #292929・Chat の帯 #b2c248、文字 #292929（14.55:1）・#72726e（4.83:1）、主の色はオリーブ #5b6f00 だけ。色は `--oats-*` のトークンから Tailwind の `--color-*` を作る2層。見出しは全部 Quadrant 400（160／108／86.4／68／48／36／32／24px、字間は大きさの -1.5〜-2%）、本文 Melange 16px、ナビと表 14px。ボタンは全部 9999px の丸。
- **動き**：スクロールの演出は CSS の `animation-timeline: scroll(root)`／`view()`／名前付きの view timeline で12個（窓が縮む translateY(-6vh) scale(1.2)→0・1、前中後の線 scaleX、ロゴが文字の下から）、`@supports not` で古いブラウザに戻す。イージングは out-expo cubic-bezier(.16,1,.3,1) が最多。CSS の reduce の規則は6つで、scroll timeline も帯もモックも止まらない。
- **データと重さ**：PC で top 7.86MB / chat 14.82MB / pricing 13.85MB / 事例 13.63MB / ヘルプ 2.55MB（SP 5.60／7.55／5.63／6.06／2.54MB）。PC は Next.js の Link が画面のリンク先の RSC を先読みし、フッターの「License」（/third-party-licenses）だけで 6,158KB（/pricing の 44%）。自前の JS 約 4.3MB。構造化データは SoftwareApplication＋AggregateRating 4.9／39件だが、評価は画面に出ていない。解析は Plausible、cookie の同意は「Reject all」と「Accept all」が同じ黒の塗り。

### Cursor（Anysphere, Inc.）https://cursor.com/ja — 2026-11-02
- **最初の画面＝小さな題と大きな DOM の窓**：h1「Cursor は、意欲的なソフトウェアを構築するためのコーディング エージェントです。」26px/400・行間 1.25・字間 -0.325px・幅 658px の2行（料金の h1 52px の半分）。すぐ下（y=351px）に 1300×720px の窓（240要素の DOM、画像は後ろの油彩風の写真1枚、/_next/image 1440px・q=70）。窓は Cursor Desktop と CLI が重なり、「about-acme.md を読む」→「思考時間 6秒」→「app/page.tsx +52 -0」→「初回描画は 280ms です。」と進む（15秒で13通りに変わる）。窓の文は日本語、コードとファイル名は英語。トップの窓は少なくとも5つ（Desktop・Mission Control・cursor.com/agent・Slack 風・CLI）。
- **行動は端末で変える**：PC の主ボタンは OS 名入り「macOS 版をダウンロード ⤓」（Linux の UA では「Linux 版をダウンロード」234×43px）で api2.cursor.sh のファイルを直接、副は「デモを依頼する →」（地 #e6e5e0、/contact-sales?source=hero_request_demo）。SP（390px）は「始める →」108×44px で /login、副は出さない。ヘッダーは文字「サインイン」・枠「営業担当に問い合わせる」・塗り「ダウンロード」の3段（14px、高さ 27〜31px）。
- **機能の並べ方**：top 4章・features 6章とも、黒の題 22px（features の章題は 26px）のすぐ後に同じ大きさの灰（#26251e の 60%）の続きを置く1文の見出し。カード #f2f1ed の左 383px に題とオレンジのリンク「… →」、右 840px に窓。features は「どこで作業していても」でデスクトップ・CLI・その他の環境・Web とモバイルの4枚（入口ごと）。
- **料金表**：「個人／Teams」の radio の切り替え（外 168×42px・内側 2px、選んだ方が地 #f7f7f4）。個人は Free $0・Plus $8・Premium $30・Super $100・Ultra $200。PC は Ultra のカードが 1440・1920px とも幅0で4枚だけ（比較表には列があり、SP は5枚）。カード 288px・価格 36px・ボタン 288×43px。Premium だけ札「一番人気」（12px・#f54e00・地は同じ色の 10%・2.9:1）と塗りのボタン。使用量は Plus を基準に「4x・15x・50x」、利用枠は毎週リセット（FAQ）。年払いなし。税はカードの下の注 12px「表示価格には…（VATなど）は含まれていません」と「更新の24時間前までに解約」。Teams は $30「/ユーザー/月」でカードの中で席の種類（個人・Premium・Super・Ultra）を選ぶ、企業は「カスタム」。
- **比較表**：PC だけ。7列（Free〜Ultra・Teams・企業）、tr 57（使用量1・Cursor 6・Grok 6・チーム管理 14・追加特典 3・X 20）、行 54px、値は ✓／—（14px）、thead 101px は sticky でなく、開閉なし。SP では table が幅0で、比較表そのものが無い。FAQ 9問（左に題 36px・右に 650px の列・行 56px）、FAQPage あり。
- **試すまで**：サイトに登録の欄は0。カードの要否はどこにも書かない（支払いは FAQ の1問）。有料のボタンは4枚で4通り（Plusを選択する・Premium を選択する・Superに申し込む・Ultraを始める）、比較表ではまた別。
- **事例と信頼**：/ja/customers は声のカード 18枚（3列×6段・引用 16px・顔 30px）とロゴ 64枚（8×8）で、詳細へのリンクは0（main の a は contact-sales の1本）。詳細はブログ（/ja/blog/nokia：h1 に成果「5,000万行超のコードを2週間で分析」→ 数字3つ「エンジニア2人／12人以上ではなく」「2週間／数か月ではなく」→ 章4つ）。数字に時点なし。認証はフッターの1行「SOC 2 | ISO27001 | ISO42001 | AIUC-1」。
- **データの扱い**：料金の FAQ「Cursorは私のデータをどのように使用しますか？」と比較表の「チーム全体のプライバシー設定」「チャットデータの保持設定をカスタマイズ」（Teams 以上）。最初の画面の近くには書かない。
- **ドキュメント**：/docs は英語だけ（/ja/docs は robots.txt で Disallow）。地・文字はマーケと同じ、書体は system-ui だけ、左 270px のサイドバー 12区分（見出し 12px・#7a7974・4.06:1）、⌘K の検索、右に目次と「Copy page」。
- **見た目**：色は地 #f7f7f4・文字 #26251e（14.33:1）の2つで、灰は #26251e を 60%（4.07:1）・50%（3.06:1）・40%（2.36:1）に透かす（--color-theme-text-sec・mid・tertiary）。線も 2.5・10・20・60%。カード #f2f1ed・#ebeae5・#e6e5e0・#e1e0db、差し色 #f54e00（top 10要素、3.28:1）。dark は #14120b／#edecec を同じ変数で。太さは 400 だけ、段は 52／36／26／22／16／14／12px（字間 -.025〜.01em）、SP は ×0.9375。欧文 CursorGothic（自前）、和文の字形は無く端末の書体に落ちる。格子 --g 10px。
- **動き**：--duration .14s（transition-fast、20か所以上）、--duration-slow .25s、--ease-out-spring cubic-bezier(.25,1,.5,1)、既定 .15s cubic-bezier(.4,0,.2,1)。keyframes 32。スクロールの演出はほぼ無い。reduce の規則 9か所あるが、top では mobileWorking*（3,100ms）30個と shimmer（1,600ms）6個が running のまま、窓の中身は JS で 15秒に8回変わる。
- **データと重さ**：PC で top 18.19MB / product 15.86MB / pricing 12.84MB / customers 13.87MB / docs 9.38MB（SP 18.25／14.99／12.82／13.67／8.75MB）。JS が 61〜82%。全マーケのページで壁紙 cursor-wallpaper.png 1,423KB・statsig の初期化 895KB・OneTrust 592KB を読む。解析と出し分けは自分のドメインの下（/an/・/statsig-proxy）に通す。チャット・商談のウィジェットは無い。top の video はロゴの 22px だけ。構造化データは product と pricing に SoftwareApplication＋Offer、pricing に FAQPage。

### Rimo（Rimo合同会社、AI議事録・国内、旧名 Rimo Voice）https://rimo.app/ — 2026-11-05
- **最初の画面**：h1「AI議事録を／始めるならRimo」を語ごとに 84px（AI・Rimo）／72px（議事録）／60px（を・始めるなら）、すべて 700（SP 60／48／44px）。主「無料トライアル」224×52px・丸・#ff6a00→#e50000（70%）のグラデーション・20px、副「資料請求」220×48px・白地に橙の縁 2px。下に BOXIL SaaS AWARD 2025 の記章と、隣の文2つを 10s で入れ替え。右に製品の静止画（hero_pc.webp、表示 640×428）。SP は画像 → 題 → ボタン2つを縦に。カード登録不要の文は最初の画面に無い。
- **製品の見せ方**：トップは静止画（議事録の画面に SP の画面を重ねる、3つの理由も画像3枚）。DOM の模型・動画は無い。機能ページ（/about/features）は 8区分34項目が「橙のアイコン＋h3＋2行」だけで、製品の画面0。区分ごとに地を白と #f5f5f5 で交互に。
- **料金表（国で出し分け）**：JS が cookie geo_country の countryCode を読み（無いときは JP）、日本は円の4プラン、日本以外は $ の2プラン。日本：文字起こし ¥1,650（年払いの月額 ¥1,100）／プロ ¥4,950（¥3,300）／チーム ¥6,600（¥4,950、アカウントのステッパー）／法人 お見積り（11アカウントから・「まずは資料請求」）。月払いで開き、年払いでは「総額 ¥39,600（税込）」12px を価格の下に出すが、率は書かない（計算で 33.3%・33.3%・25%）。米国の IP：Solo $18→$9・Business $30→$15 に札「リリース限定 50% OFF」、年払いは $12→$8（33.3%）でも札は 50% のまま。
- **料金の組み方（PC）**：左 405px にカード4枚（角 12px・縁 #e5e5e5・価格 30px/700・.3s）、右 810px に選んだプランの画面（吹き出しつき）・説明・主な用途4・特徴4・比較表（4列8行・区分なし・sticky なし）。プランごとに色（文字起こし＝灰・プロ＝#f14c00／面 #fff6ec・チーム＝琥珀・法人＝青）で、選んだカードの面と縁、比較表の列の地、チェックの色が替わる。既定の選択はプロ、札「おすすめ」（73×25・白 on #f14c00）はチーム。チームを3アカウントにすると ¥6,600 → ¥19,800。SP は詳細と比較表を出さず、カード4枚に機能6〜7行ずつ（高さ 3,180px）。料金ページに FAQ なし（トップに7問・FAQPage）。
- **試すまで**：主ボタン → /signup?plan=…（2手）。/signup は Google・Microsoft・メール1欄、上に「クレジットカードの登録は不要です。自動課金の心配はありません。」。料金の h1 の下にも「クレジットカード登録なしで各プランをお試しいただけます」。日数（7日間）はトップの FAQ にだけ。
- **事例と信頼**：一覧 9件×3ページ、写真＋題 20px を3行で切る、絞り込みなし。題は「数字の成果｜会社名様」。詳細は Rimo のノート機能で書いて公開（コメント欄つき）：目次 → 題 → 更新日 →「導入前の課題」3行・「導入後の効果」3行・「導入の決め手」3行 → 6章の問答。この3つも h1（1ページに h1 が4つ）。数字は「導入から約3ヶ月の時点で行った社内アンケートでは…約3割」と時点つき。安全は #f5f5f5 の面に大きな札2（ISO27001・27017／デジタル庁 DMP 掲載）＋小さな札12（AI学習なし・国内保管ほか）。
- **ヘルプ**：guide.rimo.app（Intercom）16分類・372記事（リリースノート 163＝44%、「Rimo CLI・MCP」8記事）。検索 18px・高さ 63px。意味のない語でも「10件の検索結果」を出し、0件の画面が無い。ヘッダーはロゴと言語だけで、製品サイト・登録への道なし。
- **見た目**：Tailwind v4。地 #fff・帯 #f5f5f5・文字 #0a0a0a（19.8:1）・本文の灰 #404040・注 #737373（4.74:1）・線 #e5e5e5・主 #f14c00。白 on #f14c00 は 3.64:1、主ボタンの左端 #ff6a00 は 2.87:1。書体は system-ui（Web フォント 34KB）、字間は既定のまま、段は 84／72／60／36／30／24／20／16／14／12px。見出しは中央＋32×8px の橙の丸い棒。角はボタン 8px・カード 12px・主ボタンと札は丸。
- **動き**：既定 .15s cubic-bezier(.4,0,.2,1)、料金のカード .3s、FAQ .2s ease-out。ロゴの帯2段 25s・30s 逆向き（translate -33.3%）は reduce でも動き、記章の入れ替えは止まる。スクロールの演出なし。
- **データと重さ**：PC で top 5.39MB / features 8.70MB / pricing 8.30MB / customers 16.93MB / docs 2.21MB（SP 5.37／9.07／8.67／17.34／2.80MB）。事例一覧はノートに上げた元の JPEG（最大 3,652KB、9件で 9,000KB）。Stripe（1,147KB）を機能・料金・事例で、reCAPTCHA 836KB を全ページ2回読む。チャットのウィジェットはヘルプの Intercom だけ。構造化データはトップに FAQPage と Product（offers なし）、料金ページは WebSite・Breadcrumb だけ。

### Notta（Notta株式会社、AI議事録・国内）https://www.notta.ai/ — 2026-11-09
- **最初の画面**：札「会議後の資料づくりを、3時間から3分へ。」16px・地 #2571ff・角 999px → h1「AI文字起こしですぐ／議事録・ナレッジ化」54px/800・行間 64px（SP 32px）→ 説明3行 18px #48526c → 主ボタン1つ「Notta AIをはじめる」340×88px・角 400px・文字 24px・地は ::before の `linear-gradient(90deg,#2571ff,#a9d0ff)`＋白い丸 56px の矢印（行き先 app.notta.ai/signup）→ チップ6つ（38px・角 50px、選択は 1px 実線＋✓、他は点線 #d6d7dc、.22s cubic-bezier(.22,1,.36,1)）。右の製品画面は webp 640×500 を等倍で、チップを押したときだけ差し替える（自動では回らない）。上に告知の帯 66px とヘッダー 69px、SP は Google One Tap が下 1/7 を覆う。
- **製品の見せ方**：中ほどに青の帯「Nottaの機能を実際に体験」：番号1〜4の段＋Storylane の操作できる案内（iframe 1204×654、吹き出しと「次へ」）。storylane のホスト3つで PC 約 5,484KB。/web の場面は PNG の写真3枚で 23.6MB。
- **機能の並べ方**：トップは役割・業種のタブ6（営業 / CS〜医療 / 介護、左に悩みの一文・真ん中に事例1件）を約 17.6秒で自動に送る（reduce でも、止めるボタン・進み具合なし）。/web は機能5（h3＋2〜3行＋画像）と場面のタブ3。ナビは入口別に3区分8製品（Web・アプリ・デスクトップ・Chrome拡張／AIエージェント2／ボイスレコーダー2）。
- **料金表**：「月間プラン／年間プラン 40% OFF」の2択で年間で開く。フリー ¥0・プレミアム ¥1,185（総額 ¥14,220）↔ ¥1,980・ビジネス ¥2,508／人（¥30,096）↔ ¥4,180・エンタープライズ 要相談、すべて税込（h1 の下に「表示価格は全て税込価格です。」）。差は計算で 40.2%・40.0%、アドオン2つも 40.0%（858↔1,430、1,320↔2,200）。札「40% OFF」（14px/700 #f94d86、3.26:1）は切り替えの中とプレミアム・ビジネスのカードだけで、月間では消える。おすすめはプレミアムに青い帯「おすすめ」＋青い枠。ビジネスにアカウントのステッパー。SP はカードを横に流す（約 266px）。アドオンの Notta Brain は AI クレジット（Q&A 100・画像 200・PPT 300 Credit）で、全プランに 1,000クレジット/月。比較表は 7区分62行（3・1・15・9・7・14・13）を div の格子で、頭 176px を sticky top:69px、SP はプランのボタン4つで1列（既定はビジネス）。FAQ 8問、FAQPage なし。
- **試すまで**：主ボタン → /signup（Google・Microsoft・Apple・SSO＋メール1欄＋お知らせのチェック＋「認証コードを取得」、下に認証の札7つ）。「クレジットカードの登録不要」はフリーのカードと比較表の頭だけ。有料の「3日間無料トライアル」は終わるとプレミアム年間で自動更新、72時間以内の解約で請求なし ― これを FAQ の中にだけ書く。
- **事例と信頼**：/cases は企業31・個人4のタブ。カード 373px は「写真 373×210 → 会社名 → 担当者 → 成果の題（「議事録作成は90分から10分へ。」）→ 業種 → 規模」。写真は元の大きさ（最大 7008×4672）・lazy なしで一覧が PC 73.93MB。トップの「累計1500万人・導入企業5,000社超・日経225銘柄の72％」に時点・数え方なし、ITreview LEADER 2026 Spring×3、ISO 27001・SOC2（2022年）。構造化データはトップだけで、Offer「Pro Plan (monthly)」1317 は画面に無い値、評価 4.8・4,526件は画面に無い。
- **見た目**：地 #fff・#f5f7ff、文字 #0b1639（17.68:1）・説明 #48526c（7.78:1）、Notta Blue #2571ff・リンク #3164ff（4.78:1）・割引と「導入後」だけ桃 #f94d86。書体は自前の PAotoGothicStdN を文字の組41×太さ7＝@font-face 287 に分け `unicode-range`＋swap で配る（CSS 479KB）、ワードマーク周りに Olivine。段は 54／48／36／24／18／14／12px、CSS の font-size は 14px が最多。既定 `all .2s ease-in-out`、主ボタン transform .18s・影 .22s cubic-bezier(.22,1,.36,1)、ロゴの帯 40s linear は reduce でも running。料金の FAQ は文節ごとに `<wbr>`（756個）＋keep-all、トップは5個で語の途中の折り返しが PC 12・SP 33。
- **重さ**：PC で top 13.62MB / web 31.56MB / pricing 5.44MB / cases 73.93MB / ヘルプ 1.70MB（SP 12.30／31.80／5.68／74.20／1.71MB）。解析を含めるとトップは 33ホスト（GTM 3,473KB・Meta 953KB・Convert の A/B 331KB・One Tap 276KB）。Gatsby＋Storyblok。ヘルプは Zendesk（h1 に絵文字、curl は 403、SP で横スクロール、画像13枚中12枚 alt なし）。

### Runway（Runway AI, Inc.、動画・画像・音声の生成）https://runway.com/ — 2026-11-18
- **最初の画面**：1400×600px・角 12px の枠に Mux の動画（loop・muted）＋黒 20% の幕。h1「Intelligent tools for scaling content and teams.」56px/400・字間 -0.84px の2行（SP 36px）、一文 16px、ボタン1つ「Try Runway for free →」185×40px・角 8px・地 #f7f7f7。題と一文に「video・image」の語が無い（/product の h1 は「A new frontier for video generation.」80px）。reduce では mux-video を作らず poster だけ。ヘッダーは「Enterprise Sales」「Login」（#eef1f5）・「Try Runway」（#262626）の 32px・角 6px。
- **試すまで**：主ボタン → app.runwayml.com のゲストの作業画面（入力欄「What will you create today?」・モデルの札・例のタイル）へ1手、フォーム0。有料のボタンは /checkout/plan/starter-yearly など（中の名前が画面のプラン名と違う）。カード不要の記載は API の Pay as you go にだけ。
- **製品の見せ方**：DOM の模型は無く、作ったもの（動画）で見せる。/product「Dozens of tools」はタブ10個（role=tab）を約 4.0秒で送り、左に題 30px・2行・入力の見本（「Stage the room with…」＋チップ a couch／a coffee table／plants）、右に 568×320 の結果。チップで画像を差し替える。reduce では送らない。トップの3製品（Creative／Dev／Robotics）は非選択 opacity .5、下の線が width で約 20秒（reduce でも伸びる）。
- **機能の並べ方**：/product はモデル16個の名前の格子（他社の Kling・Nano Banana・Claude Opus 5.5 なども同じ大きさ）→ 新しいもの8枚（「Try now」はアプリの該当ツールへ直接）→ 使い道のタブ → 事例3枚 → 他のアプリ9枚 → ノードの図（1枚の画像）。
- **料金表**：区分タブ（Individual／Team & Enterprise／API）と月年の切り替え（role="switch" 40×24・.15s・「-20% off」12px の青い札）を1本の帯にして sticky（top:64px・82px）。初めは年払い。Free $0・Standard $15/$12・Pro $35/$28（黒の頭「Popular」32px・枠 2px）・Max $95/$76（青 #2c22fa の頭「Best value」・薄紫のグラデーション・札「Credits roll over 1 mo.」）。カードの頭に「Billed annually. Save $36/year.」14px/600、月払いの値は取り消し線 24px・opacity .5（1.86:1）。クレジットは「625 credits monthly = 52s of Gen-4.5…」と秒・枚に換算（ⓘ）。率はどれも 20.0%、金額は (月−年)×12 と一致。Team $69/$55/席、席のステッパー 2〜9（端で disabled・opacity .3）で Save $336→$1,512、165,600→745,200 credits/year。API は使った分。税の表記なし。
- **比較表**：「Compare models across plans」＝モデル46個（動画25・画像13・音声8）×Standard・Pro・Max で、値は「年のクレジット÷1本のクレジット」の切り捨て（Gen-4.5 60 credits/5s → 125・450・1,900 videos）。月払いでは「Generations per month」（10・37・158）。区分は aria-expanded で開閉、最初は4行ずつ＋「View more」。頭のセル sticky top:64px、行 63px、値 13px。期間限定の割引は単価の取り消し線＋札「25% off ⓘ」＋吹き出し（期限つき）。SP は動画4行だけ。FAQ 4問（FAQPage）。構造化データ Offer の price は月払いの値。
- **事例と信頼**：/news/customers はニュースの1区分（区分7・検索・Grid／List、13件×5ページ）。検索0件で何も出さない。詳細（/chime）は h1 56px＋右に表紙 → 数字3つ 44px＋注 14px → 左に目次・中に問答（幅 620px、h3 の問い 24px、本文 16px/28px）・右に Overview の札（Customer・Industry・Location・Products・Use case）と黒い相談の箱。数字「85% cost savings」は本文「around 5x」（約 80%）と合わず、「5x less」の注に対象が無い。ロゴ 39個の帯（reduce でも 29.8px/秒）、「60M+」に時点なし。
- **ヘルプ**：Zendesk。動画の帯 6,727KB、6分類19項目。font-family が「abcnormal」だけで読み込み前は Times、@font-face の url が「$assets-roobert-regular-woff」のまま。SP で横スクロール。
- **見た目**：字は #0c0c0c（題）と #404040（本文 10.37:1）、注 #666e7a（5.15:1）、非選択 #7c7c7c（4.17:1）、料金にだけ青 #2c22fa。書体は自前の ABC Normal（300・400・500）で、題は全部 400、clamp のトークン rw-display-xl 48〜80px・l 36〜56px・m 28〜40px・s 24〜30px、字間 -0.02〜-0.0075em。価格 45px・行間 .9。動きは .15s cubic-bezier(.4,0,.2,1)、料金のボタン .2s。
- **データと重さ**：PC で top 81.84MB / product 90.84MB / pricing 45.97MB / customers 102.68MB / ヘルプ 7.70MB（SP 38.68／25.01／49.49／105.66／7.61MB）。/pricing は head に他ページの画像の preload 42本（上位10のうち9本が画面に出ない画像、DSC02026.webp 11,425KB）。事例一覧は 1600×1072 の PNG を 422×237 に lazy なし。Cookiebot の同意で Advertising などが最初からオン。チャットなし。

### LINE WORKS AiNote（LINE WORKS 株式会社、AI議事録・国内）https://line-works.com/ainote/ — 2026-11-23
- **最初の画面**：地 #f2f9fb・高さ 560px。ラベル「AI会議アシスタント」20px/500・#00b8c2（地で 2.28:1）→ h1「ひとつの会議を、／みんなの資産に。」46px/700・行 58px・字間 -2px（SP 30px/42px）→ 一文「1時間あたり198円。高精度な文字起こしで、…」16px 2行 → 副「資料ダウンロード」158×40（縁）・主「無償トライアル」144×40（白 on #00b8c2 2.43:1、角 35px、:hover の変化なし）。右は人の写真＋画面の PNG 1枚（表示 518×456）で、導入数の記章「リリース1年で20万人以上・9万社以上」も絵の中だけ。h1 は見えない SEO 用と2つ。
- **1時間あたりの約束**：198円＝チームの年額 ¥19,800 ÷ 共有の 100時間。どのプランの値かは書かない（ビジネス ¥180・エンタープライズ ¥162・個人のソロ ¥144 はもっと安い）。
- **製品の見せ方**：DOM の模型は無い。「とは」に動画 978×550（25秒・autoplay muted・loop なし・poster なし・reduce でも再生）、悩み7枚は PNG 800×900 を 310×348 で、矢印2つで3枚ずつ見せて1枚ずつ送る（自動で送らない）。費用のグラフの数字（3,000円・1,639円・約85%）も画像の中。
- **料金表**：機能・料金のページは無く、トップの #pricing。3枚（311×1023・縁 #dbdee1・角 4px）、おすすめはビジネスで縁 #00b8c2＋上の札 12px/700。価格 30px/700・字間 -1px の下に「/月（年額契約）」14px #71767a、次の行に「月間契約の場合は¥22,000/月」。切り替えは無く、3プランとも差 10.0%。ボタンは3枚とも「お問い合わせ」。行は9つを1つおきに #f9fafc（各 82px）、最初の行が共有の時間「6,000分(100時間)」、7行目に「データの学習利用：学習利用なし」、8行目「保管期間 5年間」。注7行の最後に「表示価格はすべて税抜き価格です」。個人向け（/ainote/free-solo/）はフリー ¥0（300分・最大30人・**学習利用あり**・1年）とソロ ¥1,440（月間 ¥1,600・600分・学習なし・3年）。
- **SP の料金**：3枚を横に並べ、読み込んだ時点でおすすめのビジネス（281px）を x 46px の真ん中に置き、左右を約 18px 覗かせる。事例のカードも同じ横送りで、下に点3つ（今は青緑の長い丸）。
- **追加の量**：100分＋要約2回を3つの買い方で ¥360（毎月・年額）／¥400（毎月・月額）／¥440（単月）。1時間にすると ¥216〜¥264 でプランの中の1時間（¥162〜¥198）より高いが、上のプランに替える境目は書かない。
- **試すまで**：「ご利用の流れ」のタブ2つ（トライアル／トライアルせず申し込む）、どちらも5段：フォーム → 申込書送付（1,2営業日以内）→ 申込書をメールで返信 → 環境提供（5営業日以内）→ 開始。カードの要否・試用の日数はどこにも無い。フリープランの入口（lp.line-works.com）は「トライアル／LINE WORKS を初めて／すでに利用中」の3つに分ける（lang="en-US"）。
- **事例と信頼**：一覧 8件（3列・絞り込みなし）、カードは写真 400×225・ロゴ 400×94・会社名・本文3行で切る・矢印。新しい2件はカードの中に記事の全文（4,352字・3,910字）が入り、古い6件は題だけ。新しい記事は「本事例のポイント」3行から始まる。信頼の値は「話者分離が DIHARD3（2021年）で世界3位」「ISO/IEC 27001・27017・27018・27701、SOC2/SOC3」「前身 CLOVA Noteβ 累計100万人」。
- **ヘルプ**：LINE WORKS 全体のヘルプの中の区分5つ（h1 なし・検索に label なし）。トップの FAQ 8問は Elementor のアコーディオン（1問目だけ開いて始まる・1つ開くと他は閉じる）、FAQPage なし。
- **見た目**：Noto Sans JP 1つ（Google Fonts）、見出しは 700 で字間を詰める（h2 30px/46px -1.5px、カードの題 18px -0.5px）。字 #202124、注 #71767a（4.59:1）、線 #dbdee1、地は白と #f9fafc。主 #00b8c2、ボタンの帯 #21d0d7 に白い h3 30px（1.90:1）を3回。ヘッダーは fixed 65px＋目次 sticky 51px（top:65px）で今いる章に class current。動きは .3s の色の移りだけで、走るアニメーション0。
- **重さ**：PC で top 27.57MB / 個人向け 11.46MB / 入口 5.22MB / 事例 4.69MB / ヘルプ 1.55MB（SP 26.53／11.45／5.22／4.68／1.55MB）。トップの 21,168KB は Adobe Fonts の動的キットが読む noto-sans-cjk-jp 3本（7,179・7,000・6,990KB）で、font-family に cjk を含む要素は0（使っていない）。script 要素 113（Yahoo の ytag.js 19回）、48 ホスト。WordPress＋Elementor。

### アイブリー（IVRy、株式会社IVRy、AI電話の受付・国内）https://ivry.jp/ — 2026-11-25
- **最初の画面**：地 #05a260 に SVG の斜めの面、高さ 481px。白い札「0円から使えるビジネス電話の新定番」→ h1「アイブリーのAI電話で／あらゆる電話業務を効率化」48px/700・行 57.6px（SP 32px）、頭の一語だけ #f9c81c（地で 2.10:1）→ 数字のバッジ4（NO.1・70,000件・4.9/5・NO.1、注 10px）→ 主「今すぐ無料で試してみる」と副「資料をダウンロードする(無料)」が同じ 290×64・角 12px（主は #f9c81c、副は白に 3px の黄の縁）、主の上に黒い吹き出し「フリープラン、約1分で設定完了」。右に管理画面の「ルール設定」とロボットの hero_animation.mp4（896KB・12.83秒・loop・reduce でも再生）。下にデモ電話の帯 0800-111-5191 と QR。
- **試すは電話**：トップ中ほどに業種6つのカード（医療・福祉業／法人全般／飲食業／hotel／real_estate／construction）を横に送り、各カードに「電話がつながったら以下をお話しください」と台本の吹き出し（「担当のサトウさんをお願いします」「明日／次の水曜日／6月4日」「今週水曜日の午前中は空いている？」）、別々のフリーダイヤルと QR。番号は置き場所ごとにも違い、トップ・料金（2本）・機能・業種で4ページ11本（data-ivry-layer の名前と対応）。注は「※個人情報の取り扱いが適用されます」1行。
- **機能の並べ方**：機能21・業種21・利用シーン7の3つの入口。1機能ページ（/function/telephone-answering/）は見える題が h2「AIが受付する電話代行サービス／月額3,317円〜で24時間対応」で、h1 はページの最下部 y=13,692px に 10px。仕組みの図（ケース4→AI→4通りの処理）、有人代行との比較は画像1枚（920×920、alt に中身）、YouTube の紹介動画（4,246KB）。
- **料金表**：4枚とも 228×641px・白・角 12px・影 rgba(0,48,16,.063)、おすすめの強調なし、代わりに全カードの上に「〜な方」の札（白 12px on #0a965b 3.80:1）。フリー ¥0（30着電まで）／スターター 月 ¥3,980~・年 ¥3,317~（年額 ¥39,800~）／スタンダード ¥6,480~・¥5,400~（¥64,800~）／アドバンス ¥10,480~・¥8,734~（¥104,800~）。年払いの月あたりは年額÷12 の切り上げ、年額はちょうど月払いの10か月分（16.7%、率は書かない）。切り替えなしで2段を同じ 28px。PC 1440 でアドバンスの「/月」が折れる。○×の5行（SVG に「利用可能／利用不可／一部利用可能」の名前）。税抜、「電話番号維持費、従量利用料金が別途」。
- **機能をプランの段で**：料金ページの「基本プランでできること」は用途5区分の中を「すべて／スターター以上／スタンダード以上／アドバンス」の黄の帯（#f4c600 の 17.6%）で段にする。比較表はヘルプ（Notion）にだけあり、8区分33行、区分の名前が「〜する」の動詞（「電話を受け取る・つなぐ」）。料金ページは多言語を「すべて」、ヘルプの表は「スターター以上」で食い違う。
- **従量**：料金ページに単価なし。ヘルプに 050番号 ¥500／固定 ¥980／フリーダイヤル ¥4,000（月）、スロット 30円（年払いのプレミアムスロット 25円、40スロット＝¥1,000〜20,000スロット＝¥500,000）、オプション CSV ¥1,000・AI解析 ¥10,000・AI FAX ¥2,980〜。
- **見積もり**：全ページ右下に 280×280 の浮く広告「ひと月あたりの費用が無料ですぐわかる！料金シミュレーション」（PC でアドバンスの値段に重なる）と料金に3回。/pricing_simulator/ は1枚のフォームで、質問5（業種24・場面4・事業所数7・月の電話の件数8段に「1日○件」の言い換え・課題7の checkbox）のあと、名前（姓・名）・会社名・メール・担当者電話番号の5欄がすべて必須で、送るまで結果は出ない。
- **試すまで**：/users/sign_up/（登録は確定させていない）。事例一覧の帯に「30着電まで無料トライアル／クレカ登録不要」、料金のカードには要否なし。
- **事例と信頼**：一覧 183件、絞り込み3つ（業種・シーン・エンタープライズ）は開くとリンクの列で、ページごと替わる（飲食 17件）。カード 359×399・写真の左下に業種の札・題は割合か件数（「電話対応の8割を自動化」「応答率50％を90％」「解約率3.8%から1%へ」）。8枚ごとに試す帯。1件は 課題→効果→今後、その他の事例9件。ロゴは画像1枚（幅 2,622px）×2段を 60s で流す（reduce でも）。
- **ヘルプ**：Notion の公開ページ（49.43MB、JS 44,969KB）。support.ivry.jp は Salesforce のログインへ飛ぶ。
- **見た目**：字 #303733（12.21:1）、値段・強調 #017d4b、帯 #0a965b、ボタン #f9c81c（字 7.74:1）、淡い緑 #00ae3a の 8.6%、灰 #002000 の 3%。"Noto Sans JP Variable" を指定するが @font-face なし（和文は端末の書体）、数字の Montserrat だけ woff2。段は 48/36/28/18/16/14/12/10px。ホバーは opacity .7・0.2s ease、シーンのタブは opacity .9s ease-in-out の重ね替え。
- **重さ**：PC で top 6.03MB / 機能 8.37MB / 料金 4.08MB / 事例 5.71MB / ヘルプ 49.43MB（SP 5.39／7.98／3.93／3.57／46.11MB）。解析を含めると 49〜55 ホスト（googletagmanager 2,333KB・facebook 1,263KB・dejam・openai・HubSpot・Clarity・Bing）。トップと料金は Next.js、機能と事例は /cms/ の別の作り。構造化データは料金0・トップと機能に FAQPage。

### SOUNDRAW（株式会社SOUNDRAW、AI作曲・国内）https://soundraw.io/ja — 2026-11-29
- **最初の画面**：製品の画面・写真なし。小見出し「THE AI BEAT-MAKER TRAINED ON OUR OWN MUSIC」16px/500（文字にグラデーション）→ h1「安心・高品質な／AI音楽生成」64px/700・行間 96px・2行目だけ #29abe2（SP 32px）→ 一文 16px の2行（自社の音楽チームの曲で学習・有料なら商用可）→ 主ボタン「無料で試す」169×68px・字 24px、副の行動なし。左右に波の線の SVG。上にセールの帯 56px。
- **試すまで1手**：「無料で試す」→ /generate_music（長さ「3:00」とテンポ「遅い・普通・速い」を 56px の黄 #fffb93 で選ぶ＋ジャンル35・ムード26・テーマ22のタイル 193×193px・角 16px）→ タイルを1つ押すと 8,317ms で /edit_music?length=180&tempo=low,normal,high&genre=Hip%20Hop に曲の一覧（番号・ムード・調・BPM・長さ・波形）。登録・メール・カードの欄0。登録は保存とダウンロードから。カード不要の語・無料の範囲の説明はどこにも無い。
- **製品の見せ方**：DOM の模型なし。「小節ごとの編集」は動画 1160×300・18.64秒（見えたら source を差し込む、UA で SP は 5,042KB・PC 1,781KB）、後ろに同じ5色を blur(2.5rem)。ジャンルを混ぜるはカード4枚、曲の一覧は画像。
- **料金表**：PC はカードでなく 6列の表（div の grid、9行・2px の線・sticky なし）。「対象」の行だけ列をまたぐ箱で「個人・法人（9人以下）｜法人（10人以上）」「クリエイター｜アーティスト・音楽プロデューサー｜全員」。おすすめの印なし、プランの群を色（#8e98df・#cda9e8・#f2bbb7）の頭で分ける。SP はカード5枚。
- **年払い**：「年間｜月額」の2つの button で年間で開く。定価は Creator $16.99／$19.99・Artist Starter $29.99／$39.99・Pro $35.99／$59.99・Unlimited $50／$99.99 で、年払いの得が 15.0・25.0・40.0・50.0% と段で上がるのに、率も年の総額も書かず「/月」だけ。$ だけ・税の語0。
- **セール**：ブラックフライデー「最大65％オフ」を上の帯・h3・傾けた帯3本・箱・料金のピルの5か所に。年間は 65.0%、月額は 50.0% 引きなのに、月額を選んでもピルは「最大65％オフ」。期限は「12/1（火）10:00 まで」「12/1（火）まで」「12/1まで」の3通り。取り消し線 PC #666（3.44:1）。
- **事例と信頼**：ロゴ6つ（186px の面に1つずつ、下に青い光）、h2「数百万のクリエイターに選ばれています」（時点なし）、顔写真つきの声3枚、作品の動画3本。事例の一覧なし、声の「全文を読む」は英語のブログ（Webflow、数字0、カードの引用は記事に無い）。
- **見た目**：地 #040b13・面 #0e151f・線 #17202b、字 #eaf2fb（17.50:1）・#bcc4cd（11.22:1）・#7b858d（5.25:1）、主ボタン #fffb93 に #343a40（10.67:1）。5色 #29abe2→#8e98df→#cda9e8→#f2bbb7→#fff893 はボタンの縁と光・小見出し・プランの色だけ。Inter 500〜900 を自前で、和文は Web フォントなし。
- **動き**：主ボタンの光（blur 24px の2枚を ±5.35deg）の inset 16px 0 → 24px 8px を .8s cubic-bezier(.25,1,.5,1)、セールのボタンは @property の角度 85→445deg を 1.2s。傾けた帯 10s と編集の動画は reduce でも動く（法人カードの帯は止まる）。
- **データと重さ**：PC で top 9.70MB / generate 15.42MB（タイルの PNG 11,164KB）/ pricing 3.35MB / ブログ 3.14MB / ヘルプ 1.66MB（SP 11.62／15.43／3.35／2.62／1.66MB）。JSON-LD はトップが円（1,650〜4,900 JPY）、料金が $ の定価、画面は $ のセール値。FAQPage は英語1問・画面は日本語5問。基盤は Rails・Studio（法人）・Webflow（ブログ）・Channel.io（ヘルプ 8区分49記事、ヘッドレスではエラー画面）の4つ。

### NoLang（株式会社Mavericks、動画生成AI・国内）https://no-lang.com/ — 2026-12-03
- **最初の画面**：h1 を3段に組む：札「無料で試せる動画生成AI」17px/700・字間 0.04em の白いピル（縁 #c3f4e5・影 0 4px 24px）→「さあ、思いつくまま」54px → 「動画を作ろう！」80px（「動画」だけ文字のグラデーション #31b792→#5dc578→#18a7b5）、色 #01403a（地 #fbfaf5 で 11.1:1）。その下に contenteditable のプロンプト欄 約720×110px・角 24px、主ボタン「無料で動画を作る →」174×36px（白 on #51cf66→#22b8cf で 2.01〜2.38:1）、副「スキル」。製品の画面は無く、背景に英字 164px #e3dcc1（1.31:1）。
- **試すまで**：空のままでも押せ、押すと入力のチェックより先に登録の窓（Google／メール＋パスワード8文字以上）。登録の前に結果は出ない。Free は「毎月0クレジット・動画生成 最大3回」、FAQ で「無料生成チケットは使い切り、登録の状況で付与されない場合あり」。
- **製品の見せ方**：作った見本の動画を2段の帯に。各段36枚・高さ 280px、横 400×280 と縦 168×280 を混ぜ、81.6s／32s linear。見えている14本を autoplay・muted・loop（poster つき）、帯が見えるまで mp4 は0本。ホバーでその段だけ止まる。押すとダイアログで full_vid.webm 405×720・controls＋分類の札3つ＋「無料で作る」。タブ8つ（aria-pressed）。reduce では帯の animation が消え、動画14本は paused。トップの HTML に見本1,769件（約1.59MB）を埋める。
- **機能の並べ方**：/feature（Astro）は h1 32px の横に「何から作りますか？」の表：手元にあるもの → できるもの の8行（1行 56px・点線のリーダー・行ごとに詳しいページ）。本文は 動画をつくる16・話し手と声3・スライド2＝21枚のカード（合成図 → 「素材 ···· 結果」の札 → h3 17.6px → 3行 → 詳しく見る）。トップの SPECS は 2×3（2,500+ 声・34言語・16:9/9:16/1:1・600+ アバター・字幕の直し・SNS と API）。
- **料金表**：/pricing は月額で開き（トップの PRICING は年額で開く）、Mantine の切り替え 464×41px（印 #12b886・transform .2s、URL ?billing=yearly）。Standard は月額で「初月半額」1,490円（2,980円に取り消し線）、年額で「2,680円 / 月相当」＋「年額 32,160円を一括払い・1年ごとに自動更新」（実際 10.07%）。Premium 7,980円／7,180円相当（10.03%）。クレジットは「期間限定 増量」で 2,000→3,000・7,000→10,000、カードは「動画生成 約30本 / 月」、注「1分あたり約100クレジットで算出した目安」。期限の日付はどこにも無い。おすすめは縁 2px＋札「いちばん人気」。Business は /pricing「お問い合わせ」・トップ「お見積もり」・/business「月額 100,000円〜」の3通りで、カードだけ青紫のグラデーション。税の語0。
- **比較表**：23行×3列（Business の列なし）、区分・開閉・sticky なし、− #868e96（3.32:1）。カード「約30本」と表「約30分」、年額に切り替えても表の月額料金は替わらない。SP は表ごと無く、代わりに「Standard｜Premium」の切り替えで1枚を見せる（箇条 16行 → 5行）。
- **事例と信頼**：/usecase（動画事例）は見本 1,076本のギャラリー。検索・用途9（件数つき、和 1,356）・題材21・横長／縦長／正方形、条件は ?q=・?audience=・?aspect= で URL に残る、0件の文あり。1本の詳細は 説明 → 分類の札7 → 向く場面3 → 似ている8 → これで作る（動画は自動再生しない）。顧客の事例は /business の4件（防衛省・17LIVE・廿日市市・ライトアップ）で、数字・詳細なし。トップに 100万+ 動画・500社+・20万+、/business に「ユーザー数 No.1」「日本最大級」（どれも注なし）。ISO 27001・9001、SSO・IP 制限・操作ログ。
- **見た目**：地 #fbfaf5、字 #01403a と黒の 55%（4.02:1）、ナビと新規登録 #15b887（2.42〜2.55:1）。Noto Sans JP（next/font の @font-face 744個）＋数字の Montserrat。Astro 側は Zen Kaku Gothic New・#1a1a1a・#475569（7.58:1）・ボタン #087f5b／#06543d で、2つの作りでヘッダーも違う。
- **データと重さ**：PC で top 19.84MB（mp4 10,145KB・HTML 2,960KB）/ feature 1.07MB / pricing 6.85MB（アプリの枠ごと、JS 4,350KB）/ usecase 4.03MB（cards.json 990KB）/ tutorial 2.17MB（書体 912KB）。SP は top 13.69MB（mp4 3,929KB）。Mantine の CSS を @layer あり・なしで2本（各 230KB）。JSON-LD は Organization・SoftwareApplication（価格なし）、Astro 側は BreadcrumbList・ItemList まで。解析は GTM・Google 広告・bzr.openai.com で 11ホスト。

### ElevenLabs（ElevenLabs, Inc.、声の生成・声のエージェント・API、海外）https://elevenlabs.io/ — 2026-12-08
- **最初の画面**：上に告知の帯 48px「Get your first month for only $1｜Ends December 15」。h1「Bringing／technology to life」44px/48px・Waldenburg 300・字間 -0.88px（SP 36px/42px）、何をする道具かは右の列の一文だけ。ボタンは Sign up（黒 97×44）と Contact sales（白・縁 143×44）、角 9999px。すぐ下に幅 1178px の箱、タブ3（ElevenCreative／ElevenAgents／ElevenAPI、各 389×44・角 12px、react-aria の role=tab で選んだ1つだけ tabindex=0）。ブラウザの言語が ja だと右下に言語の窓（約 500×210）が出て、箱と料金のカードにかぶる。
- **製品の見せ方（試す）**：Creative は声の球5つのカルーセル（中央だけ WebGL2 の canvas 256×256、球の中央に白い再生ボタン、名前は「Play Christopher - Smooth, Deep and Engaging preview」）、自動では送らない。Agents は球＋黒い丸の電話ボタン。API は TypeScript のコードの中に声の ID・文・言語の3つの入力が埋まり「Run code」で api.elevenlabs.io/v1/text-to-speech/…/stream/with-timestamps/anonymous に POST（未登録）。失敗の表示は右下のトースト「Something went wrong／It looks like there was an issue while generating. Please try again later.」。全ページ右下に自社の声のエージェント「Voice chat」（ドキュメントは「お困りですか？／通話を開始」）。
- **機能の並べ方**：/text-to-speech は右半分が「Select a voice（黒）› Generate speech（#a59f97）」の2段、声の一覧 13件ずつ（色の球 28px・名前・用途、選んだ行だけ白い「Use voice」）、左に用途7で絞る。h1 は 15px の灰のラベルで、題 36px は h2。ボタンは「Log in with Google」＋「Convert Text to Speech」、下に 13px 斜体「Trusted by 1M+ users · Free to start」。章は 機能5 → 用途6 → 90+言語 → モデル4 → 料金 → セキュリティ3 → 使う場所3 → FAQ。
- **料金表**：Creative は Free $0・Starter $6・Creator $22（Popular）・Pro $99、For Businesses は Scale $299・Business $990・Enterprise（Custom pricing）。クレジット 10k・30k・121k・600k・1.8M・6M。支払いは右上の select（Monthly で開く）。月払いのときだけ Starter・Creator に黒いピル「Until Dec 15」＋「$1 first month／Then $6 per month」。Yearly では「Billed yearly, $60 a year／regular price $6, now $5 /mo」、5プランとも 16.7%（10か月分）で率の札なし、FAQ に「two months free」。おすすめは Creator のカードの頭（262×200）だけ青と赤の質感の画像＋縁の札、ボタンは7枚とも同じ黒。カードは「Everything in free, plus ⤵」＋点線の行＋下に「30k credits per month」。「Prices exclude all taxes, levies and duties.」、通貨は USD（インドだけ INR）。SP はカードを横送り。
- **計算機**：「Calculate your costs based on your usage needs」：①機能（チップ＋Add feature で17項目）②月に作る分数のつまみ（range 0〜100、名前なし）。値→分：10→2・25→10・30→15・40→40・50→95・60→240・70→600・75→900・80→1.5k・85→2.3k・90→3.6k・95→5.7k・99→8.2k・100→9k+。勧めるプランは比較表の Minutes included（~10・~30・~121・~600・~1,800・~6,000）を超えたら次、40分で Starter を飛ばして Creator、8.2k で Enterprise。カードは「$11 <s>$22</s>／First month 50% off」（Starter は 83% off）、年払いでは「$18.33 <s>$22</s>／2 months free」。
- **比較表**：製品ごとの12タブで1度に1製品（Text to Speech は区分の帯1＋12行：Minutes included ~10〜~6,000・Extra minute ~$0.36〜~$0.17・声の枠 3〜2,200・同時 2〜25 など）。列は Free〜Business の6で Enterprise なし。div の格子・点線の区切り・無いは灰の ×。sticky はページに0。SP は列を select で1プラン（最初は Free）。
- **事例と信頼**：ロゴ18社を灰1色・6列×3段。ヘッダーの Customers は /customers → 308 → /blog?category=customer-stories だが、開くとタブは「Featured」のまま事例でない記事が並ぶ。事例 /blog/klarna は 題「Klarna reduces Time to Resolution by 10X with ElevenAgents」→ 書いた人2人・日付 → 「Listen to this article 4:17」＋Contact Sales／Learn More → 左に目次6 → 太字の数字（35 million・10x）→ COO の引用。JSON-LD は Article＋SpeakableSpecification。
- **ドキュメント**：Fern。最初の箱が「Get started with your coding agent. No account or API key needed beforehand.」＋ Claude Code・Grok Build・Codex に貼る1文（npx -y @elevenlabs/cli@latest onboard init）＋ onboard のソースへのリンク。SDK のタブ8（＋CLI・cURL）、Copy page。告知はカウントダウン「Ends in 7 days 14:48:15」。
- **見た目**：地 #fdfcfc、面 #f5f3f1、線 #ebe8e4、字 #000、灰 #777169（4.71:1）、薄い #a59f97（面の上で 2.37:1）、#2b7fff はフォーカスの輪だけ。見出し Waldenburg 300（自前）、本文 Inter、等幅 Geist Mono。カードの角 16px（SP 12px）、ボタン 9999px。transition .15s が62回・cubic-bezier(.4,0,.2,1) 74回、keyframes 45種、reduce の規則5。
- **データと重さ**：PC で top 11.27MB / text-to-speech 23.06MB（YouTube 1,927KB・rive.wasm 1,710KB）/ pricing 10.46MB / 事例 9.83MB / docs 27.09MB（他ページの先読み HTML 14,051KB）。タグ込み 44〜53ホスト、同意の管理を2つ（Ketch 1,110KB・Cookiebot 119KB）、GTM を /h6v4/ で中継、hCaptcha 736KB を全ページ。トップの JSON-LD の SoftwareApplication に雛形の文「Override per page. Generic SoftwareApplication fallback…」が残る。

### Descript（Descript, Inc.、文字起こしで動画と音声を編集する AI の編集ソフト、海外）https://www.descript.com/ — 2026-12-12
- **最初の画面**：地 #390a1a。h1 は札「AI VIDEO EDITOR」（Brett ドット 18px・字間 .72px・#f73b3b、4.58:1）で、題「AI-editing for every kind of video」88px（SP 48px）は h2（Gamuth Display 700・#fff8f4）。一文 18px/27px・幅 680px、ボタンは「Get started for free」1つ（209×56・角 12px・#f73b3b に白 3.54:1、ホバー #b81b1e）。副の行動（Book a demo）はページの最後だけ。
- **製品の見せ方**：透過 webm 1312×725・25.53秒 loop（preload none＋poster webp・2,412KB を PC/SP とも）。左に文の編集、右に AI「Underlord」との会話が4往復し、そのたびに文と切れ目の帯が替わる。両脇に小さな動画6本（5〜19秒、ホバーで再生）。止める手段は無く reduce でも回る。
- **機能の並べ方**：トップは仕事の5段のタブ（Record・Edit・Refine・Share・Multiply、44px・角 8px・選んだ1つ #5b142e、role=tab なし）＋カード min(1112px,74vw)・角 20px を左右の矢印 48px で送る。中は番号「01」・題 40px・2〜3文・機能の行4つ・右に窓。/underlord は頼みの文のカード（最大 286px・角 16px）を 150s の帯で流し（reduce で止める）、下に「Rather do it yourself? That’s easy too.」の章。
- **料金表**：年払いで開く。Hobbyist $16（月 $24）・Creator $24（$35、MOST POPULAR：地 #ebebff・字 #0c0b5f）・Business $50（$65）・Enterprise Custom、Free $0 はカードの外の帯。得は 33.3%・31.4%・23.1% なのに文は「Saving up to 35%」。切り替えはピル 220×50・玉 .3s（left/right）、値段は高さ 54px の窓に年・月を縦に積み translateY(−54px) を .7s（motion-reduce で即）。買うリンクの selected_interval=year|month も替わる。税の表記・年額は無し、USD だけ。
- **比較表**：18区分85行を開いたまま（div の格子、table 0）。頭（名前＋Get started 4つ）154px を top:94px に sticky。行の名前 61個に点線の下線と吹き出し（幅 200px・11px・#1a1a1a）、group-hover だけで Tab では出ない。SP は表ごと 0×0。
- **試すまで**：どの「Get started for free」も web.descript.com/?sign_up=true → /authenticate（Google・SSO・メール1欄）の2手。カードの要否は料金の FAQ の1問だけ。
- **事例と信頼**：事例 /customers/linkedin は全面 #390a1a、数字の箱3・引用・THE CHALLENGE／THE SOLUTION・h3 ごとに「WITHOUT／WITH DESCRIPT」の角を落とした札の対（画像2枚）。ナビの右端が Sign up から「Contact sales」に替わる。一覧8件・絞り込みなし。トップの事例の数字「50%」「116 HRS」「+100%」は Brett 72px #b8a5ad on #f1eaed＝1.97:1。認証は SOC 2 Type II・SAML SSO/SCIM・GDPR の印、G2 4.6（942件）。
- **ドキュメント**：help.descript.com（Mintlify）。頭に検索 Ctrl K と「Ask Assistant」Ctrl+I。最初の面は「What are you trying to do?」の検索＋Popular 5つ＋ Underlord・MCP・API の3枚。PC 2.6MB。
- **見た目**：色は変数で Maroon・Neutral・Red・Lilac など11系統×最大14段。灰にも赤み（#d1c7cb・#4c343e）。章ごとに地を #390a1a → #190308 → #180101 → #fff7fa と替え、カードは #f1eaed・影なし・角 12px。書体は Gamuth Display（題）・Booton（本文 16/18px）・Brett（札・数字）の自前3つ、size-adjust つきの代わりの書体。transition .15s cubic-bezier(.4,0,.2,1)。
- **データと重さ**：PC で top 25.27MB（Wistia の .ts 13,557KB、SP は 11.53MB で読まない）/ underlord 15.66MB / pricing 5.22MB / 事例 9.21MB / help 2.60MB。全ページに Stytch 395KB・Google One Tap 280KB、料金にも Wistia の JS 680KB、80×80 の SVG 535KB。JSON-LD はトップ・料金が FAQPage（7問）、/underlord が SoftwareApplication＋AggregateRating 4.6／942＋Offer 4。

### Shodo（株式会社ゼンプロダクツ、日本語の AI 校正・校閲、国内）https://shodo.ink/ — 2026-12-17
- **最初の画面**：地に朱の原稿用紙の方眼（shu-100 #fce6ef の 1px 線・44px 目、mask の radial-gradient(ellipse 70% 75% at 25% 35%) で左上だけ）。h1「あなたの／AI編集部」88px（SP 52px）・行 1.25・字間 .12em・Zen Kaku Gothic New 700・#121325、2行目だけ reveal .5s ease-out .4s、後ろに朱 #e13f84 の縦棒（.08em×.85em）が blink 1.2s step-end。一文 18px/36px に太字「お客様の文章を学習せず」「著作権侵害も起こしません」。右に登録の箱 536×364（角 24px・h2 30px「まず無料で試してみる」・約束3行・Google ボタン 185×40）。SP はヘッダーに行動のボタンが無く、箱は y 551・Google ボタン y 812。
- **製品の見せ方**：製品画面は PNG・JPEG・GIF（12枚、角丸＋影）。効いているのは HTML の文字の朱入れのカード 4枚×4行：`<ruby class="proof"><del>でます</del><rt>できます</rt></ruby>`、行 18px／2.4、消す字 ink-400 に shu-500 の 2px 線、rt .68em・700・shu-600。IntersectionObserver（rootMargin 下 -30%）で、線 background-size .35s → 字 opacity .3s、遅れ .4＋行×.55＋字×.35秒。reduce なら JS が仕掛けを付けず最初から直った形。
- **機能の並べ方**：機能ページは無く、トップに「理由3（ink-950 の帯）→ 新機能2（画像）→ 直す例4 → 一覧16（灰 ink-300 から .2＋行×.12秒で濃くなり、チェックが cubic-bezier(.34,1.56,.64,1) で跳ねる）→ 使う場所5（左右交互）」。比べる2枠「汎用AI（ChatGPTなど）／Shodo」は Shodo 側だけ ring 朱、行 .1＋枠×.15＋行×.25秒。印刷物向けは別サイト print.shodo.ink（地 #fcfbf8・朱 #f1246c・角 6px・数字 IBM Plex Mono）で、カタログの紙面の模型に「要確認」「AI校正」の札を .4秒遅れで押し、図に「Fig. 1」。
- **料金表**：4枚（ベーシック 0円・プレミアム 1,000円・マックス 5,000円・ビジネス 2,000円 / 名様 / 月、税込）、289×1014 の同じ高さで値段は全部 y 1,132 の下端。上段に「1名様まで／カード払いのみ」「3名様 ～ 無制限／カード払い・銀行振込」。強調はマックスの ring 2px＋朱の影だけで札の字なし。ボタンは4枚とも「無料でShodoを体験する」→ /login/（プランは渡らない）。月年の切り替え・比較表なし。FAQ に「月次、年次と変更した場合」があるのに年額は書いていない。FAQ 12問は開いたまま、「学習しますか」が2回。SP は縦に積み、ビジネスの値段が 3,510px。
- **見積もり機（Shodoプリント）**：「文章校正 月額 8万円〜」「商品マッチング 月額追加 + 12万円〜」の下に箱 812×624。データは JS の1か所（annualYen 96万・240万、contractMonths 12、含むページ 1,000／700、超えたら 1,200／350 ページごとに +10万、capYen 60万）。つまみ 19段（20〜10,000+、aria-valuetext「月約300ページ」）、含む範囲を緑 26% の帯、例から選ぶ4つ（パンフレット 20ページ×10冊 など。選ぶと計画も切り替わる）、60万を超えたら値段を消して「お見積りを相談する」。「時期によって増減」に切り替えると、繁忙期の月数（1・2・3・4・6）を足して年額で答える（季節カタログ：年額 240万円・月平均 約217ページ）。反応 67〜104ms。
- **試すまで**：トップの箱は Google の1手。ヘッダー・料金のボタンは /login/（Google だけ。パスワードはビジネス向け）を挟む2手。「クレジットカード不要・1分で登録完了」を最初の画面と途中の箱に。試用は有料3プランに14日・「一度だけ」。登録しない入口 /now/ は古い作り。
- **事例と信頼**：導入事例の一覧は無い。トップに媒体のロゴ7、/media-articles/ は古い作り（別のヘッダー・水色 #62abd6 のボタン 2.53:1）で20件×2ページ・いちばん新しいのが 2025-01-09。Shodoプリントに導入企業1社（ロゴ＋1行）と記事1。「35,000 ユーザー以上が利用」に日付・出典なし。
- **ドキュメント**：help.shodo.ink（Intercom）。検索1欄＋区分5（4・10・9・9・3＝35記事）。開発者向けは developer.shodo.ink に別。
- **見た目**：色は Tailwind の ink（青みの墨）11段と shu（朱）8段。主ボタン 白 on #e13f84 は 4.00:1（ホバー #c92a6d 5.20:1）。題は Zen Kaku Gothic New 700 だけ、本文はヒラギノ角ゴ → Noto Sans JP。
- **データと重さ**：PC で top 7.81MB（Intercom 約3.7MB、SP は 3.41MB）／ Shodoプリント 14.6MB（YouTube 9.3MB を半分見えたら mute で自動再生、カタログの PNG 2MB×2）／ pricing 5.32MB ／ メディア 2.07MB ／ help 2.07MB。JSON-LD はトップ・料金・プリントとも0。

### miibo（株式会社miibo、ノーコードで会話型 AI を作る基盤・国内）https://miibo.ai/ と https://cs.miibo.ai/ — 2026-12-21
- **最初の画面**：トップは地 #efebe8、ロゴ 200px の下に h1「最短1日で会話型AIを構築。誰でもAI開発者に。」PC 30px／SP 24px・600（Poppins＋Noto Sans JP）、説明2行 47字、札3、「アカウント作成 (無料)」（黒・角 8px）と「資料ダウンロード」（線）、右に人と画面の絵、下に「累計アカウント数 35,000」60px を 0 から 1.6秒 power1.out で数え上げ。ヘッダーの「無料でAIをつくる」は白 on #e8802f 2.78:1、SP はヘッダーのボタンが消え menu だけ。新製品 cs.miibo.ai は地 #07100f＋青緑の光2つ、h1 3行 50.4px／SP 33.54px・800・字間 -1.5px（2行目だけ #2eb6aa）、「導入相談をする」黄 #f5b800 字 #1a1f25（9.27:1）248×61 のまる。
- **製品の見せ方**：cs のモック5枚は `<iframe srcdoc>`（各 122〜149KB・要素 72〜351）。本番の画面と同じ class、サイドバーは cs-shell.js 1本の NAV（9項目・バッジ）を5枚に差し込む。枠は ResizeObserver で `--s＝枠の幅÷1280`（最初の画面は 860×560 で PC 0.942・SP 0.407、ほかは 1280×820 で PC 0.456・SP 0.253）。親が見えた割合（最初 0.2・ほか 0.6）で postMessage の play／stop、iframe の中は setTimeout の時間割（1字 34ms・考え中 260ms・答え 520ms・読む間 1,500ms・最後 900＋400ms・ループの間 2,600ms＝約13秒で1巡）、reduce は done() で完成の形。中の cs-chips.js が「受け取れるもの」の札の座標を親へ送り、親が iframe の外に輪（+3px）と札（max(10,min(13,倍率×27))px）を置く。残り4枚は data-srcdoc を rootMargin 800px で入れる。
- **機能の並べ方**：トップは役割6（カスタマーサポート〜経営層、黒い札 13px＋h3 24px）と機能11の箱。cs はエージェント3（構築→検証→改善、左に「— 名前」h3 20px・依頼の吹き出し・受け取れるもの3、右に iframe）と、6区分20枚のカード（アイコン 44px・h4 15px・「詳しく見る」aria-expanded で 2〜3行、＋→− .2s、align-items:start）。一般的なRAG VS ディープリサーチの2枠の図。
- **料金表**：ページは無く、トップの章 #price（ナビに料金なし）。5列（トライアル 30日・ホビー・スタンダード・プレミアム・エンタープライズ）の table、border-spacing 8px、頭 #474441、白い吹き出しの札（「どなたにもおすすめ」もほかと同じ形でおすすめの強調なし）。1つの升に年払いの月額 28px（¥2,800・¥14,000・¥46,000）と下の帯 14px に月払い（¥3,500・¥17,500・¥57,500）、差は3段とも 20.0% で率は書かない。AI作成数はトライアル ~10＞ホビー ~2。左上「(税抜き)」12px。SP は min-width 680px を 350px で横送り、「横にスクロールできます →」12px、行の名前は sticky でなく消える。cs は「初期費用 10万円・月額費用 10万円〜（税抜）」だけで、JSON-LD の AggregateOffer lowPrice 100000 と一致。
- **試すまで**：「無料でAIをつくる／アカウント作成 (無料)／無料トライアル」5か所が同じ HubSpot のフォーム（8項目・必須5：姓・名・Eメール・電話番号・想定の月間会話数）→「トライアル申し込み」→ サインアップの画面。カードの要否はどこにも書かれていない。資料は9項目すべて必須、相談は10項目・必須8。
- **事例と信頼**：トップは数え上げ・上場企業／行政／地方自治体・ロゴ約45・事例カード6（「もっと見る」で3件ずつ、計18、残り3以下でボタンを隠す、JS なしなら /interview へ）。一覧は12件×2ページ・絞り込みなし。1件は h1 → 札2 → 会社・部署・名前 → Point（導入の動機2・活用方法2・導入効果3、効果に「AI質問解決率 約80%」）→ h3 6章の問答 → 公開日・写真と文の担当。cs はロゴ2つ。ISMS（ISO/IEC 27001・IS 812042）。最新情報の /interview/lineyahoo は 404。
- **ドキュメント**：docs.miibo.tech（ReadMe・v2.0・区分10・Copy Page・lang="en"・TechArticle、6.51MB）。ヘルプは新製品の「ヘルプページ自動生成」で作った cs.miibo.ai/knowledge/public。cs の FAQ は details 11（summary の中に h3）＋FAQPage。右下の「相談する」は自社の AI で、開くと挨拶と入力欄だけ（質問の例0）。
- **見た目**：トップは Tailwind の名前つき色（ink #191715・charcoal #474441・teal #067f85・copper #c3661e・red #e8383d・amber #e8802f・cream #efebe8 など16）、本文 14px／行 2.0。cs はインラインの style 16本で #2eb6aa 85回・#1a1f25 72回、h2 34px 800 -0.6px、本文 15px。#2eb6aa の 17px の字は白に 2.50:1。
- **データと重さ**：PC top 7.12MB／cs 9.69MB（SP 10.91MB）／事例一覧 6.50MB／事例 7.34MB／docs 6.51MB。どのページも右下の自社チャットが cs.miibo.ai の chunk 1,251KB と reCAPTCHA 866KB×3 を読む。cs は iframe ごとに Noto Sans JP の CSS 448KB を読み fonts.googleapis.com だけで 3,371KB、HTML 1,028KB のうち 697KB が srcdoc。JSON-LD は cs だけ（Organization・WebSite・SoftwareApplication＋AggregateOffer・FAQPage）。動きはトップが GSAP（from y40 .8s power2.out、reduce なら JS が付けない）、cs は CSS の reveal（配る HTML で 23個とも最初から visible）と setTimeout の時間割。

### Felo（Felo株式会社、AI 検索・スライド・ドキュメントを1つのクレジットで・国内）https://felo.ai/ja — 2026-12-25
- **最初の画面＝製品のアプリ**：/ja は説明のページでなく検索のアプリ（左 280px のサイドバー・#ecedeb）。h1「AIで検索、理解、作成をひとつに」は sr-only（1×1px）で、見える題は英語3語の span 28px／700（SP 24px）。入力欄の箱 768×130px・角 12px（textarea 702×72px、placeholder 属性は空で見える文は別要素、aria-label なし）、その下に機能の入口のチップ5つ（高さ 32px・角 24px・枠 #ecedeb、Hot #ae3520・New #0861c5 は字の色だけ）。チップを押すと各機能のページへ（AI スライド → /ja/slides）。塗りの主ボタンは無く、右上の「アップグレード」は青字。第三者のタグは0（felo.ai と cdn の2ホスト）。
- **機能ページ**：/ja/slides も上は本物の入力欄＋テーマの棚（8枚・244.75×330px・ホバーで見本3枚の層が opacity .2s・入るときだけ .2s 遅れ）、マイテンプレートの空の状態は「テンプレート PPT → 複製生成」の2枚＋点5つ＋取り込むボタン1つ。下の説明の9章だけ Apple のサイトと同じ値（#1d1d1f・#0066cc・17px 字間 -0.374px・h2 56px -1.12px・角 18px・system-ui）。「依頼から完成形まで」5段、頼む文の例5つ（「短く、経営層向けに」）、最後に「発表前には事実…を確認」の注意。FAQ 8 は details（＋が 45°・.25s）、JSON-LD は FAQPage・HowTo・SoftwareApplication（price 0 USD）。
- **料金表**：アプリの上のダイアログ（radix、aria-labelledby あり・aria-modal なし）。h1 70px／800（Archivo＋Noto Sans JP、後半だけ青）。月年の切り替えは無く、年額・月額・無料の3枚を並べ、年額だけ青い帯「人気」で 38px 上・縁 2px・「16%お得」（#0b7a4b、実際 16.63%）。年額 1,750円/月の下に「20,998 円/年 — 月額より 4,190 円 お得」（2,099×12−20,998 で合う）。両方に「通常」の取り消し線（年額は 2,099＝月額、月額は 2,990円で根拠の記載なし）。税の語0、約束4つ（表示価格が最終価格・いつでも変更・カード登録なし・各国の決済）。タブ3つは見た目と DOM の順が違い、「クレジットを購入」だけ role が無く押すとログインのダイアログ、「ビジネス・チーム向け」は ?type=team で値段なし・営業へ。SP ではタブの帯が 390px を超えて切れる。
- **クレジットの換算**：カードに「毎月使えるもの」約 300 AI画像・最大 500 ページ・約 100 ディープリサーチ＝月 15,000 クレジット÷同じページの単価（50・30・150）。スライドの 30 は「期間限定70%OFF」の単価で、通常 100 なら 150 ページ（カードに期間限定の語なし）。1クレジット＝$0.001（値段は円）。「使い切っても、1日 300 回の Pro 検索はクレジット消費なし」をカードの最後に。消費の目安は区分8つ（button の見出しで開閉）・約53行、割引は取り消し線と札。
- **法人**：/ja/enterprise（全画面の div）だけに値段。年次で開き Premium 5,899円（<s>7,399</s>・20% OFF＝20.27%・5万クレジット）、Ultimate 9,899円（16% OFF＝16.81%・8.5万）、通貨の選択 JPY。1クレジットあたり Premium 0.1180円・Ultimate 0.1165円で、個人の Pro 年額 0.1167円とほぼ同じ（チームのタブは「費用対効果にも優れています」）。法人のクレジット表は期間限定の札を外した値。「利用を開始」8回、押すと「Felo Enterpriseへようこそ」のログイン。
- **試すまで**：トップの入力欄は未ログインで打てる（0手）。登録はダイアログ1枚（Google・Apple・メール・SSO）、無料はカード不要。
- **事例と信頼**：事例は会社のサイト official.felo.ai/cases/ に3件（数字 1,000社+・500万+・40+、#2d8cff 40px で 3.33:1・時点なし）。業種の絞り込み9のうち6つが0件で「導入事例がまだありません。」の1行だけ。1件は紺の帯に業種・製品・従業員数（※2025年12月現在）、本文 820px＋右に企業プロフィールと目次、h2 7章の問答。本文の頭の画像が壊れて空の枠。安全は法人ページの5枚（学習に使わない・SSO など）。
- **ドキュメント**：openapi.felo.ai の頭はコマンド1行（npm で CLI → onboard）と「すべてのコマンドをコピー」「Node.js 22+ が必要」「モデル/provider は変更されません」。h1 58px／800・字間 -2.61px。「最大 90%」と下の章の「50〜90%」が食い違う。Geist を宣言するが描かれない。解析13ホスト。
- **見た目**：窓口ごとに青が5つ（アプリ #0080ff 白字 3.80:1・料金 #0b5cf0 5.52:1・説明 #0066cc・事例 #2d8cff・docs #0068d9）。料金の灰：#98a2b6 2.57:1（ラベル 73要素）・#a3abb9 2.31:1・#7c879c 3.62:1。料金の本文は 13.5px が最多（106要素）、カードの題 20px／650。ボタンはホバーで #0a4bd0・上へ 1px・影 0 14px 26px -12px（.18s ease）。トップの案内の帯の光 2.6s×2 は reduce で走らない（CSS に reduce のルール 55）。
- **データと重さ**：PC で top 26.09MB／slides 27.91MB／pricing 25.09MB／enterprise 32.03MB／docs 1.84MB／事例 2.33・1.92MB（SP もほぼ同じ）。アプリの4ページは Noto Sans JP の TTF を分割せず3〜4本（1本 5,319〜5,599KB）で 16.5〜22.1MB。同じ会社の事例のサイトは Google Fonts の分割 woff2 で書体 659〜869KB。

### イルシル（株式会社イルシル、AI でスライドを作る・国内）https://irusiru.jp/ と https://irusiruslide.com/ — 2026-12-29
- **最初の画面**：左＝画像の吹き出し「30万人が利用中」（277×33）・h1 の中身は SVG の画像（322×142、alt「AI搭載スライド自動生成サービス イルシル」）・説明 14px×5行・主「無料ではじめる」340×68px／24px／700・#e96e28・角 50px・副「法人利用はこちら」同寸の縁。右＝完成したスライドの WebP 4枚を2×2（間 16px・角 8px・影 0 12px 30px rgba(14,81,96,.2)）＋「グラフも図解も比較表も、テキストを入れるだけ」＋「社名・ロゴは実在しません」11px。下に月桂樹3つ（画像 678×96）。
- **SP の見本の送り**（main.js）：4枚を複製して8枚、1組進んだら同じ見た目の位置へ瞬時に戻す。最初の1枚だけ 1.2秒で送り以後 2.8秒、1回 420ms の easeOutCubic で scrollLeft、動かす間は scroll-snap を切る。pointerdown・touchstart・wheel で止め 6秒後に再開、IntersectionObserver threshold .4、タブを隠すと止める、reduce では動かさない。
- **製品の見せ方**：編集画面は出さない。3ステップは DOM の入力欄（438×161px・「今日はどんなスライドを作りますか？」）→ 目次3行 → 見本の画像。実画面は YouTube 1本（読み込み約 4.1MB）と法人ページの画像1枚。
- **料金表**：独立した料金ページは無く、トップの #plan。PC は4列×10行の表1枚（min-width 920px・table-layout fixed・1列目 200px sticky・頭だけ #eef7f9・行ホバー #f7fcfd・強調なし・月年の切り替えなし）。フリー 無料／パーソナル 1,848円/月（税込）／パーソナルプラス 66,000円/年（税込・月あたり5,500円）／法人 応相談。1枚あたり 46.2円 → 27.5円（ノートの計算）。PC の頭にボタンはプラスと法人の「詳細はこちら」だけ、SP のカードには4枚とも行動。SP はカード4枚（350px・角 16px）に札「まずはお試し／個人で使う／いちばん人気／チームで使う」（いちばん人気だけ白 on #17aabd 2.79:1）＋上4行＋details「すべての機能を見る」。パーソナルの6か月・年間の値段は FAQ が存在を言うのにどこにも出ない。
- **上位プランの LP**：irusiruslide.com はパーソナルプラスだけ（比較の相手・比較表なし）。HTML のコメントに「骨格はECの商品ページ」「読む順は 見出し → 変わること → 価格 → 申し込む」「フリーとの倍率は外した」。料金の1枚 1120px・縁 2px #0e7c8a、左＝基本機能4（量＋結果「月200枚／10〜20枚の資料なら月10〜20本分」）と枠で囲った専用機能2、右＝申し込み枠（66,000 64px／700・SP 48px）。ボタンの直下に「3日間無料・期間内の解約は無料。継続は年間66,000円（税込）の一括払いです。」。下に確認事項5行（#526273）＋赤 #b42318 の注3（解約・返金不可など）を常に表示。換算「1本10〜20枚」はコメントで「仮定（要確認のまま公開中）」。
- **試すまで**：「無料ではじめる」は app.irusiru.jp/registration へ1手（?via= を JS で付け直す）。LP の「3日間無料で試す」は /login?subscribe=new-business-plan。トライアルは年間プランの新規だけ。法人は最初の画面の右に7欄のフォーム（隠しの罠1・必須5、フリーアドレス不可の注）。lead.js は送信中 disabled、失敗「送信できませんでした。」と通信切れ「送信結果を確認できませんでした。」を分ける。
- **事例と信頼**：「2025年4月時点で、国内上場企業1,300社以上、3社に1社」＋「国内上場企業3,958社を基に試算」。ロゴ17。事例は記事の分類の1つで8件（2023-12〜2024-12）、1件は h2「01 会社紹介」〜「06 今後の展望」、本文 760px。お客様の声3は会社名なし・業種と規模。札の画像「最大1/3に短縮」と alt「約70%短縮」、事例の「1,000種類以上」とトップ「3,000種〜」が食い違う。事例のページが stg-web.irusiru.jp の画像を読む。
- **見た目**：地 #f2fdff、青緑 #0e7c8a（白字 4.92:1）・#17aabd、主ボタン #e96e28（白字 3.12:1）、法人だけ #ff8b44（2.33:1）。Noto Sans JP 400〜700＋数字に Oswald。h2 40px／600（SP 32px）、トップ・LP の本文 14px、法人・事例 16px。動きは scale(1.1) all .3s と translateY(-1〜2px) .2s、keyframes 0。reduce は「拡大と移動は消し、色と透明度の変化は残す」とコメントで決めている。
- **データと重さ**：PC で top 6.93MB（YouTube 約 4.1MB）／/corporate 2.04／LP 7.62（Channel.io 1,090KB）／/showcase 1.99／事例 1.55MB。自前の JS は素の 11KB。構造化データは WebSite（＋BreadcrumbList）だけ。どのページも広告・解析・アフィリエイト3社で 35〜36 ホスト。ヘルプ（docs.channel.io）はこの環境でエラー画面。

### CoeFont（株式会社CoeFont、AI 音声と AI 通訳・国内）https://coefont.cloud/ — 2027-01-02
- **最初の画面**（/ → /cir、AI 通訳の LP）：#009e9d の帯 1440×853 に、札「日経トレンディ 2026年ヒット予測No.1※」335×42（16px／700・角 20px・白の線）・h1「AI通訳サービス／CoeFont通訳」40px／700／60px（SP 32）#f9fafb（3.15:1）・主「資料ダウンロード」190×44 白地黒字・角 8px・ストアのバッジ2つ・注 12px×2行。右に動画 682×384（cir_720.webm 8.58MB・185.7秒・autoplay loop・止めるボタンなし）。ヘッダーの「無料トライアル」146×44 は /plusEnquiry（HubSpot の営業への10問）。PC は右下に画像のバナー 300×225 が 1.3秒で出て、y=3,900（ページの 35%）で窓 322×322。SP は固定のボタン 355×50 が 3s ±10px で上下し続ける（reduce でも）。
- **試せる箱**（/tts）：タブ2つ（文字から音声作成 182×40・リアルタイム音声翻訳 214×40、角 9999px、role なし）。声の丸 74×74 が4つ、選んだ1つが 209×74 の玉に伸びて名前と波の印、上に札「大人気声優」。文の欄 610×102 に初めから12字、字数「12/30」12px。31字目は黙って入らない。「再生する」126×56 #111827 を押すと「●●●●」、生成の API が 1.89秒で 200、wav が 2.57秒、約5秒で元に戻る。登録なしで鳴る。ただしページは開いて 1.0秒（と 3.5秒）でログインの引き出し 500×492 をかぶせる（role・aria-modal なし・Esc で閉じない・× に名前なし）。
- **機能の並べ方**：トップは課題別「こんな悩み」イラスト3 → 「解決できます」4枚（小ラベル 12px／700＋h3 20px／700＋チェック 14px の2〜4行）＋3語の図「AI が言葉を聞き取り → 自動翻訳 → 自分の声でネイティブ発音」。/tts は機能別（提供音声・エディター・自分の声）と動画3本。/tts に h1 が無い。
- **料金表**（/selectPlan）：4枚が同じ 285px（間 20px）、頭 #f3f4f6・角 12px 12px 0 0、プラン名 Poppins 24px（SP 20）、値段 30px／700（SP 24）。Free／Standard $20.00/月（税込）／Plus $350.00/月（税込）／Enterprise お問い合わせ。おすすめ0・月年の切り替えなし・年の値段なし。ボタンは4枚とも 243×44 の #111827。比較表は区分4（CoeFont通訳・カスタム AI 音声・音声生成・組織）・行14、区分ごとに別の table、頭の固定なし、○×は SVG 36個。トップの「プラン」は Plus を ¥55,000 一月あたり（税込み）と円で書き（$350 と比べて 1ドル約157.1円）、注「100万文字以降は1文字 0.05円」も円。
- **試すまで**：入口4つで行き先が全部違う。ヘッダー「無料トライアル」→ 営業の10問（電話の国の初めは米国）、「今すぐお試し」→ /register/free（SSO 3つ＋メール・パスワード・電話（任意））、資料 DL → 7問＋自由記入、SP の固定ボタンは同じ語でトップは資料 DL・/tts は営業の問い合わせへ。
- **事例と信頼**：/casestudy は12枚（300px・3列）が全部 prtimes.jp（target=_blank）、事例とニュースが同じ箱、ページの h1〜h4 が0、題 16px #009e9d on 白 3.29:1。月桂樹3つは1枚の SVG 400×62（特許取得済・導入社数1000社超・App Store 第1位）。ロゴの帯は元 10,974×423 の WebP 1枚を 30s linear。ISMS・SOC2・GDPR の印。
- **ドキュメント**：独立したヘルプは無く /faq 1枚。78問が全部開いたまま（18,726px）、h1 16px が問い 24px より小さい。検索（label なし）で「解約」8問・約1.2秒、0件は「〇〇の検索結果／該当する質問が見つかりませんでした。／お問い合わせはこちら」。区分 button 7（aria-pressed なし）。FAQPage なし。
- **見た目**：地 #f9fafb と白、帯 #009e9d（色の変数の ocean 系に無い直書き 23回）、ボタン #111827、本文 #282c32、表 #4a5568。Noto Sans JP を next/font で分割（@font-face 386、woff2 620〜824KB）＋プラン名に Poppins。段 40・32・30・24・20・16・14・12。窓は .15s cubic-bezier(0,0,0,1) で scale(.5)→1。reduce の規則 8つは LP の動き（固定ボタン・ロゴ・動画・波）に効かない。
- **データと重さ**：PC／SP で top 9.25／9.62・/tts 6.50／6.82・料金 12.43／12.92（YouTube の埋め込み1本で www.youtube.com 9,261KB）・事例 5.65／6.04・FAQ 4.63／5.01MB。トップは SP 用の kfaimg-mob.webp 1,582KB を PC で display:none にして読む。構造化データは5ページとも0、トップの通信先 35ホスト（解析・広告 14社）。title が /tts・/casestudy などで同じ。

## 真似る型
（Nani翻訳・Granola・Cursor・Rimo・Notta・Runway・LINE WORKS AiNote・アイブリー・SOUNDRAW・NoLang・ElevenLabs・Descript・Shodo・miibo・Felo・イルシル・CoeFontの17件から。AI が働く様子を、最初の画面で本物か本物に近い形で見せる。Rimo は静止画で、ここは真似しない。）
- **最初の画面の主役は、AI が働く製品そのもの。題はそれより小さくてよい。**登録なしで動く入力欄（Nani翻訳：textarea 741×158px）か、DOM で組んだ画面の1巡（Granola：約8.6秒、Cursor：1300×720px・15秒で13通り）。Cursor は h1 を 26px に抑え、窓に面積を譲る。画像や動画1本で済ませない。止めるボタンと reduce での停止は3件とも無い（足す）。
- **試せる箱は「声を選ぶ・文を変える・鳴らす」の3つに絞り、登録なしで鳴らす。**選んだ声だけ名前つきの長い玉に伸ばし（CoeFont：74×74 → 209×74）、文の上限を数で見せる（12/30）。押した後は「●●●●」で待ち、約2.6秒で声が届く。足すもの：上限を超えたら言葉で言う、ログインの窓は上限に達したときだけ（CoeFont は開いて1.0秒で出す）。
- **窓の中は、本物らしい仕事の細部で埋める。**ファイル名・差分の行数・考えた秒数・結果の数字（Cursor「about-acme.md を読む」「思考時間 6秒」「+52 -0」「初回描画は 280ms」、Granola「Enhancing notes」）。訳した文と、訳さないコードを混ぜてよい。
- **行動は1つか、端末で変える。**Nani翻訳はボタン型の「試す」無し、Granola は「Download for free」1つ、Cursor は PC が OS 名入りのダウンロード＋副「デモを依頼する」、SP は「始める →」で /login だけ（Granola は SP でも「Download for Mac」で、真似しない）。
- **データの扱い（保存先・学習に使うか・残す期間）を、最初の画面の近くと料金の両方に書く。**Nani翻訳はサイドバーに常設、Granola はトップの約束3行と比較表の Trust & Control 11行、Rimo は料金のカード全部の最後の行「AI学習なし」とトップの安全の面（大きな札2＋小さな札12）。Cursor は料金の FAQ と比較表だけで、最初の画面の近くに無い（真似しない）。
- **料金の上限は利用者の単位か、基準のプランの何倍かで書く。**Nani翻訳「450字の英和翻訳なら約2,500回」、Granola「30日 → 無制限」、Cursor「Plusの4倍・15倍・50倍、毎週リセット」。年払いは3件とも Nani翻訳だけ（-20%）。
- **機能は「いつ・どこで使うか」で切る**（Granola の Before／In／After、Cursor の「どこで作業していても」デスクトップ・CLI・その他・Web とモバイル）。見出しは黒の題＋同じ大きさの灰の続きの1文（Cursor 22px＋60%）か、AI の使い方の動詞（Nani翻訳「@で翻訳の意図を追加」）。

- **料金は「左で選び、右で詳しく」、プランごとに色**（Rimo の PC：左 405px のカード4枚、右 810px に用途・特徴・比較表。選んだプランの色でカードの面・比較表の列・チェックが替わる）。カードは価格と1行だけにし、比べる情報は右に集める。既定の選択はおすすめと同じプランにする（Rimo は選択プロ・札チームでずれる）。
- **人数で掛け算するプランは、カードの中にステッパー**（Rimo のチーム：3アカウントで ¥6,600 → ¥19,800）。年払いは価格の下に総額（Rimo「総額 ¥39,600（税込）」12px）と、率も書く（Rimo は率なし）。
- **国で料金を出し分けるなら、通貨と税だけを替え、プランの名前と数はそろえる**（Rimo は日本 4プラン円・日本以外 2プラン $ で、札「50% OFF」が年払いの 33.3% と合わない）。
- **最初の画面の製品画面を、できることのチップで手で差し替える**（Notta：6つ・選択は実線＋✓・他は点線、画像は webp 640×500 を等倍）。自動で回さないので reduce の心配が無く、DOM の1巡（Granola・Cursor）より軽い。下の帯で、本物の画面の写しを吹き出しで1手ずつ進む案内（Storylane 1204×654）を置いて触らせる。ただし iframe は押してから読む（Notta は見えたら約 5.5MB）。
- **約束の数字は h1 の上の札に、h1 は何をする道具かだけ**（Notta「会議後の資料づくりを、3時間から3分へ。」16px の札＋h1 54px の2行）。
- **年払いの割引はどのプランとアドオンでも同じ率にし、計算と合わせ、月払いでは札を消す**（Notta は 40.0〜40.2% で札「40% OFF」、Brain 39.8% には付けない）。試用の後に年払いで自動更新するなら、それを試すボタンの直前に書く（Notta は FAQ の中だけ。真似しない）。
- **クレジット（利用量）の料金は、比較表で「1年で何本作れるか」に直す**（Runway：モデル46行×3プラン、値＝年のクレジット÷1本のクレジットの切り捨て、月払いでは「1か月で何本」、区分ごとに4行＋View more）。カードにも「625 credits = 52s of Gen-4.5」と1つの単位で換算を添える。Nani翻訳「450字の英和翻訳なら約2,500回」と同じ考えを、表全体に広げた形。
- **年払いの得は率と金額の両方**（Runway：切り替えに「-20% off」、カードの頭に「Save $36/year」、Team はステッパーの人数で金額が変わる）。取り消し線の旧価格は 4.5:1 を保つ（Runway は 1.86:1。真似しない）。
- **使い道のタブは「入力の見本（チップ3つ）→ 結果」を1組にして約4秒で送り、reduce で止める**（Runway /product の10個）。進み具合と止めるボタンを足す（Runway に無い）。
- **「無料で試す」はゲストで開ける本物の作業画面へ1手**（Runway：app.runwayml.com、フォーム0。Nani翻訳の未ログインの入力欄と同じ考え）。
- **最初の画面の値段は「使う量1あたり」にし、料金のカードから割り算で出せる値にする。どのプランの値かを添える**（LINE WORKS AiNote「1時間あたり198円」＝チームの年額 ¥19,800÷100時間。添えていないので、もっと安いソロ ¥144 と食い違って見える）。カードにも同じ「1時間あたり」を置く（本家は最初の画面だけ）。
- **データを学習に使うかと、残す期間を、料金の行に入れて無料と有料で分ける**（AiNote：フリー「学習利用あり・1年」、有料「学習利用なし・3年／5年」。Rimo はカード全部に「AI学習なし」）。
- **追加の量は同じ単位で、縛りの違う買い方を並べ、上のプランに替える境目も書く**（AiNote は 100分を ¥360・¥400・¥440。境目は書いていない）。
- **AI の「試す」を、登録の前に本物の窓口でできるようにし、台本を渡す**（アイブリー：業種6つのデモ電話にそれぞれ番号・QR・「電話がつながったら以下をお話しください」と言い換え3通りの台本「明日／次の水曜日／6月4日」。Runway のゲストの作業画面、Nani翻訳の未ログインの入力欄と同じ考えを、声の製品に当てた形）。入口ごとに別の印（アイブリーは番号を置き場所で分けて4ページ11本）を持たせ、どこから試されたかが分かるようにする。
- **料金のカードに「〜な方」の札を全部に付け、おすすめの強調の代わりにする**（アイブリー「大事な電話だけ人が出たい方」）。札の地は字が 4.5:1 に届く濃さに（本家の #0a965b は 3.80:1）。
- **機能を用途で区分し、区分の中をプランの段の帯で分ける**（アイブリー「基本プランでできること」5区分×「すべて／スターター以上／…」）。比較表を開かなくても、どのプランから使えるかが読める。ただし比較表と同じ元の値から作る（本家は多言語で食い違う）。
- **無料の段は、製品の単位の量で区切る**（アイブリー「30着電まで」）。日数の試用より、試す間に何が起きるかが分かる。
- **生成の AI は、選ぶだけで結果が出る画面を「試す」にし、選んだ条件を URL に全部残す**（SOUNDRAW：タイル1つで /edit_music?length=180&tempo=…&genre=… に曲の一覧、登録は保存から。Runway のゲストの画面・Nani翻訳の入力欄と同じ1手）。読み込み中は一覧の形の骨組みを出す（SOUNDRAW は青い点だけ）。
- **署名のグラデーションは、ボタンの縁と光・プランの群の色・小見出しに分けて使い、地は暗い3段にする**（SOUNDRAW：#040b13／#0e151f／#17202b、主ボタンだけ平らな黄）。小見出しを文字のグラデーションにするのは inspect が FAIL にするので、作るときは1色。
- **料金表の「対象」の行を列をまたいで束ね、どのプランが自分かを値段より先に決めさせる**（SOUNDRAW の PC 表の2段）。
- **生成の AI は、最初の画面のすぐ下で、その製品で作った出力そのものを大量に流す**（NoLang：2段×36枚・280px、16:9 と 9:16 を混ぜ 81.6s／32s、ホバーで段ごとに止め、押すと元の動画と「これで作る」、reduce で動画まで止める）。止めるボタンを足し、データは見せる数だけ HTML に入れる（本家は1,769件を埋める）。
- **機能一覧の頭を「手元にあるもの → できるもの」の表にする**（NoLang /feature：8行・1行 56px・点線のリーダー、行ごとに詳しいページ）。素材から入る人が、自分の行を1つ選べば済む。
- **年払いは「〇円 / 月相当」を大きく、下に「年額〇円を一括払い・1年ごとに自動更新」を1行**（NoLang：2,680円 / 月相当・年額 32,160円、率 10.07% は札の「10%OFF」と合う）。
- **試せる箱を「誰が試すか」で3タブに分け、どのタブも1手で本物が動く**（ElevenLabs：h1 の下 1178px の箱で、声の球の再生・電話・コードの Run code＝未登録の API に POST）。題で何の道具かを言わない分、箱が説明になる。失敗の文には原因と次の手を書く（本家は「Please try again later.」だけ）。
- **計算機は使う量のつまみ1本で、比較表の「含まれる量」の境で勧めるプランを替える**（ElevenLabs：0〜100 を 0〜9k+ 分に曲げ、~10・~30・~121・~600・~1,800・~6,000 分を超えたら次、9k+ 手前で Enterprise）。少ない側の目盛りを細かくする。つまみには名前と値の読みを付ける（本家は無い）。
- **比較表は製品ごとのタブで、1度に1製品・12行前後**（ElevenLabs：12タブ、TTS は12行、sticky なしで済む。SP は select で1プラン）。
- **声の製品は、事例そのものを読み上げにする**（ElevenLabs「Listen to this article 4:17」＋ SpeakableSpecification）。問い合わせの窓口も自社の声のエージェント（右下「Voice chat」）。
- **ドキュメントの1番目に、コーディングエージェントに貼る1文と、それが何をするか・ソースへのリンク**（ElevenLabs：アカウントもキーも先に要らない）。
- **AI の製品画面は「頼む → 直る」の往復を窓で見せ、左右で同時に替える**（Descript：透過 webm 1312×725・25.53秒で会話4往復と文の変化。Granola・Cursor の DOM の1巡と同じ考え）。動画にするなら止めるボタンと reduce の静止画を付ける（本家は無い）。
- **AI の機能ページは、頼みの文のカードを遅い帯で流し、下に「自分でやりたい人へ」の章を残す**（Descript /underlord：286px・150s で1組、reduce で止める）。止めるボタンを足す。
- **月年の切り替えで、2つの値段を縦に積んで窓で転がす**（Descript：窓 54px・transform .7s・motion-reduce で即替え。買うリンクの interval も一緒に替わる）。得の率は計算できる値に（本家の「up to 35%」は最大 33.3% と合わない。rules 68）。
- **事例は「WITHOUT／WITH」の対で、何が要らなくなったかを h3 ごとに並べる**（Descript /customers/linkedin）。対は HTML の文で組む（本家は画像）。事例のページだけナビの主の行動を「Contact sales」に替える。
- **直す AI は、誤りを本文の字のまま置き、画面に入ったら順に朱で消して上に正しい字を出す**（Shodo：`<ruby><del>…</del><rt>…</rt></ruby>`、遅れ .4＋行×.55＋字×.35秒、線 .35s→字 .3s、reduce では最初から直った形）。画像にしないので読み上げと検索にも残る。Granola・Cursor の DOM の1巡と同じ「本物に近い形」の、文字だけで作る版。
- **量で値段が変わる業務向けは、見積もり機を1つの箱に**：例から選ぶ（種類×ページ×冊）・含む範囲の帯・上限で値段を消して相談（Shodoプリント：19段・例4つ・60万円）。季節で増える使い方は年の合計を12で割って同じ式に通し、年額で答える。ElevenLabs の分数のつまみと同じく、データと式を1か所に持つ。
- **登録の箱を最初の画面の右に置き、約束3行（何ができる・どこで使える・カード不要と所要時間）と1手のボタン**（Shodo：536×364・角 24px）。ヘッダーの主ボタンが /login/ を挟むなら、箱の方を1手少なくする。

- **製品のモックは本番と同じ寸法の画面を作って縮め、共通の部品（サイドバー）は1か所の定義から差し込む**（miibo for カスタマーサポート：1280×820 を枠の幅÷1280 の倍率、5枚に同じ NAV）。見えている間だけ再生し（割合 0.2／0.6）、reduce は完成の形。SP は倍率で字が 9px を切るので、切り出した版に替える（miibo は 0.253倍で 3.3px のまま）。
- **モックが「何を受け取れるか」を、モックの外の札と輪で指す**（miibo：iframe の中が座標を送り、親が輪 +3px と札を置く。札の字は倍率×27 を 10〜13px に収める）。
- **クレジットの料金は、カードに「毎月使えるもの」を製品の単位3つで書き、同じページの単価の表で割って出せる数にする**（Felo：月 15,000 → 約 300 AI画像・最大 500 ページ・約 100 リサーチ。Runway の「1年で何本」、Nani翻訳の「約2,500回」と同じ考えをカードの3つの数に）。換算は通常の単価で出す。割引の単価で出すなら同じ欄に期日（Felo のスライドは 70%OFF の単価で、通常なら 150 ページ）。
- **年額と月額を2枚に並べるなら、年額のカードに「年の合計 — 月額より〇円お得」を1行**（Felo：20,998 円/年 — 月額より 4,190 円 お得。率の札 16% は 16.63% の切り捨て）。年額だけ帯と 38px の持ち上げで強調し、月額のカードには率を書かない。
- **残高が0になっても止まらないものを、カードの最後の1行に書く**（Felo「使い切っても、1日 300 回の Pro 検索はクレジット消費なし」、FAQ で止まるもの＝スライド・画像・動画と、補充の有効期限 90日）。
- **最初の画面を説明のページにせず、登録前に打てるアプリの入力欄と、機能の入口のチップ5つにする**（Felo：箱 768×130px・チップ 32px）。Nani翻訳の未ログインの入力欄と同じ。ただし見える題を h1 にし、入力欄に名前を付ける（Felo は h1 が sr-only、textarea にラベルなし）。
- **上位の1プランは別の LP にし、商品ページの骨格（見出し → 変わること → 価格 → 申し込む）で売る。量の横に「その量で何ができるか」を書く**（イルシル：irusiruslide.com は比較の相手を置かず、「月200枚／10〜20枚の資料なら月10〜20本分」、ボタンの直下に続けたときの年額と解約の条件1文、下に確認事項を常に表示し取り返せないことだけ赤）。換算の仮定は確かめてから出す。
- **生成した物の見本を最初の画面に4枚並べ、SP は自動で送る**（イルシル：2×2・間 16px、SP は最初だけ 1.2秒・以後 2.8秒・触ったら 6秒止める・見えている間だけ・reduce で止める）。編集画面を見せない製品でも「何ができるか」が説明なしで伝わる。

## 反面教師
- 主ボタンの白文字が地 #099bff で 2.94:1、PRO の名前 #24afff が 2.43:1、注記 #7f8b91 が 3.50:1（Nani翻訳）。
- reduce で何も止まらない：声の帯 48s も FAQ の開閉 .27s もそのまま（Nani翻訳）。
- 料金ページに税の表記・比較表・FAQ が無く、上限の細部はホバーの吹き出しの中だけ。価格の桁区切りがページでずれる（料金「1000」、法人「1,000」）（Nani翻訳）。
- 表示 518〜737px 幅に 4〜7.7MB の動画を poster なしで自動再生（Nani翻訳）。
- reduce で、DOM のモックの1巡（約8.6秒）、scroll timeline の12個、札の帯（30s）がすべて動く。止めるボタンも無い（Granola）。
- PC でフッターの「License」の先を 6,158KB 先読みし、料金ページの 44% になる（Granola）。
- SP（iPhone）でも料金のボタンが「Download for Mac」。AggregateRating 4.9／39件を構造化データにだけ書き、画面に出していない。事例の数字（260+ 時間・69%・61%）に時点と数え方が無い（Granola）。
- reduce でも窓の中身が JS で変わり続け（15秒に8回）、mobileWorking* 30個と shimmer 6個が running。止めるボタンも無い（Cursor）。
- SP の料金ページに比較表が無い（PC の 57行が table ごと幅0）。PC では Ultra のカードが出ない（Cursor）。
- 灰の文字が地に足りない：60% 4.07:1（説明 96要素）、50% 3.06:1、40% 2.36:1、リンクの差し色 3.28:1、札 2.9:1（Cursor）。
- 和文の字形を持たない欧文の自前書体だけを指定し、和文は端末の書体に落ちる。「アを構築す／るためのコ」など語の途中の折り返し PC 22か所（Cursor）。
- 事例のページの声 18件から詳細へ行けず、詳細はブログに分かれる。有料のボタンの文言が4枚で4通り（Cursor）。
- 同じ URL の料金が国で丸ごと別の表になり、札「リリース限定 50% OFF」が年払い（$12→$8、33.3%）では合わない。米国の表示で右の画像が壊れて alt「Voice Plans」（Rimo）。
- 白 on #f14c00 3.64:1、主ボタンの左端 #ff6a00 2.87:1。選んだカードの説明 #737373 on #fff6ec 4.44:1（Rimo）。
- 事例一覧で元の JPEG（最大 3,652KB）を 298px の枠に読み 16.93MB。Stripe 1,147KB と reCAPTCHA 836KB×2 を、送信も購入もしないページで読む（Rimo）。
- 機能ページに製品の画面0。事例の詳細に h1 が4つ。ヘルプの検索が何を打っても10件で 0件の画面が無く、ヘルプから製品サイトへ戻る道が無い（Rimo）。
- 有料の試用（3日）が終わるとプレミアム年間 ¥14,220 で自動更新するのを、料金の FAQ の中にだけ書く。構造化データの Offer「Pro Plan (monthly)」1317 が画面のどの値とも合わない（Notta）。
- 事例の一覧で写真を元の大きさ（最大 7008×4672）のまま lazy なしで読み 73.93MB、/web は PNG の写真3枚で 23.6MB（Notta）。
- 役割のタブを reduce でも 17.6秒で送り、止める手段も進み具合も無い。ロゴの帯 40s も reduce で running。SP の最初の画面に Google One Tap が重なる。「40% OFF」#f94d86 は白地で 3.26:1、「導入前」#b1b4c2 は 2.06:1（Notta）。
- 料金ページ 45.97MB のうち、他ページの画像の preload 42本が上位10の9本（DSC02026.webp 11,425KB ほか）。事例一覧は 1600×1072 の PNG で 102.68MB（Runway）。
- 事例の数字「85% cost savings」が本文の「around 5x」と合わず、検索の0件は空の一覧だけ。SP の比較表は動画の4行だけ（Runway）。
- reduce でもロゴの帯（29.8px/秒）と3製品の線（width で約20秒）が動く。取り消し線 1.86:1・プランの説明 #818a9d 3.47:1。最初の画面の題と一文に「video・image」の語が無い（Runway）。
- 最初の画面の主ボタンの白が #00b8c2 で 2.43:1、ラベル 2.28:1、ボタンの帯の白い h3 が #21d0d7 で 1.90:1。導入数の記章・電話番号・費用のグラフの数字が画像の中だけ（LINE WORKS AiNote）。
- 使っていない Adobe Fonts のキット（noto-sans-cjk-jp 3本）をトップで 21,168KB 読み、ページの 77%。料金の3枚が全部「お問い合わせ」で、試すまでにフォーム・申込書のメール・最長7営業日（LINE WORKS AiNote）。
- 事例の一覧のカードに記事の全文（4,352字）を入れて3行で切る。h1 が2つ（LINE WORKS AiNote）。
- 「無料ですぐわかる」料金シミュレーションが、質問5つのあとに名前・会社・メール・電話の5欄を必須にし、送るまで結果を出さない。料金ページに従量の単価（スロット 30円）が無く、ヘルプの Notion の奥だけ（アイブリー）。
- 全ページ右下の 280×280 の浮く広告が、PC で料金のアドバンスの値段に重なる。アドバンスの「/月」が 1440px で折れる。料金ページの h1 がロゴの画像で、構造化データ0（アイブリー）。
- 機能ページの h1 をページの最下部に 10px で置き、見える題は h2。題の頭の一語だけ黄 #f9c81c on #05a260 2.10:1、プランの札の白 on #0a965b 3.80:1。reduce でもロゴの帯 60s と製品の動画 12.83秒が回る（アイブリー）。
- 年払いの得がプランで 15〜50% と違うのに率も年の総額も書かない。「最大65％オフ」のピルが月額（50%）のときも残り、期限の書き方が3通り。JSON-LD の通貨が画面と違う（トップは円、画面は $）（SOUNDRAW）。
- reduce でも傾けた帯 10s と編集の動画 18.64秒が動く。SP だけ UA の判定で PC の 2.8倍の動画（5,042KB）、生成ページのタイルが PNG で 11,164KB（SOUNDRAW）。
- 空のプロンプトでも主ボタンが押せ、入力のチェックより先に登録の窓が出る。主ボタンの白字が #51cf66→#22b8cf で 2.01〜2.38:1、ナビ #15b887 2.42:1（NoLang）。
- 「初月半額」「期間限定 増量」に期限が無く、カード「約30本」と比較表「約30分」、Business の値が3ページで3通り、税の表記0。比較表に Business の列が無く SP では表ごと無い（NoLang）。
- トップの HTML 2,960KB（見本1,769件と画面の辞書）、見本の動画を14本同時に再生して PC 10MB、Mantine の CSS を2本。「ユーザー数 No.1」「日本最大級」に注が無い（NoLang）。
- ヘッダーの「Customers」が /blog?category=customer-stories へ飛ぶのに、開くとタブは「Featured」で事例でない記事が並ぶ。計算機のつまみに名前なし。機能ページの h1 が 15px の灰のラベルで題は h2。箱の中の説明 #a59f97 on #f5f3f1 2.37:1（ElevenLabs）。
- 同じ日の告知がページで3通り（「Ends December 15」・「Meet Eleven v4」・「Ends in 7 days 14:48:15」）。同意の管理を2つ（1,229KB）、タグ込み 44〜53ホスト、ドキュメントは他ページの先読みで 27.09MB。SP のトップで横スクロール（ElevenLabs）。
- 主ボタンの白字が #f73b3b で 3.54:1、MOST POPULAR の赤が #ebebff で 3.16:1、事例の大きな数字が #b8a5ad on #f1eaed で 1.97:1。h1 が 18px の札で 88px の題は h2（Descript）。
- 得の文「Saving up to 35%」がどのプラン（33.3%・31.4%・23.1%）とも合わず、税の表記・年額が無い。比較表の説明 61個はホバーだけで、SP では表ごと出ない。事例の前後の対が画像（Descript）。
- 最初の画面の透過動画 25.53秒に止める手段が無く reduce でも回り、ロゴの帯も style 属性で止まらない。トップ PC の半分 13,568KB が Wistia の動画の切れ端、全ページに Stytch 395KB と One Tap 280KB（Descript）。
- 料金のボタンが4枚とも「無料でShodoを体験する」で、どれも /login/ へ行きプランが渡らない。年次の契約が FAQ にあるのに年額が無い。主ボタンの白字が #e13f84 で 4.00:1（Shodo）。
- SP のヘッダーに行動のボタンが無く、料金は4枚を縦に積んでビジネスの値段が 3,510px。FAQ 12問が開いたままで同じ問いが2回。メディア掲載のページが古い作りで、いちばん新しい記事が約2年前（Shodo）。
- Shodoプリントの YouTube 9.3MB を、reduce でも半分見えたら自動再生。構造化データが3ページとも0（Shodo）。
- 試す前に電話番号が必須の8項目のフォーム、SP のモックの字 3.3px、年払いの得 20.0% を書かない、ナビに料金なし、右下の自社チャットが全ページで約 3.9MB、新製品のサイトから親へ戻る道が無い（miibo）。
- アプリの4ページで Noto Sans JP の TTF を丸ごと3〜4本（16.5〜22.1MB、ページの6〜8割）。「最大 500 ページ」を期間限定の単価で出しカードに期間限定と書かない、月額の「通常 2,990円」の根拠なし、法人の「費用対効果」はクレジット単価で個人とほぼ同じ。料金のタブ3つの1つだけ role が無く押すとログイン、SP でタブが切れる。事例の絞り込み 6/9 が0件（Felo）。
- 本番の HTML に社内のコメント（担当者の名前・会議の日付・「要確認のまま公開中」）が残る。札の画像「最大1/3に短縮」と alt「約70%短縮」が食い違う。PC の料金表でフリー・パーソナルに申し込みのボタンが無い。白 on #e96e28 3.12:1・#ff8b44 2.33:1（イルシル）。
- 試せる箱のページを開いて 1.0秒でログインの引き出しを勝手にかぶせ、Esc で閉じない。同じ Plus がトップ ¥55,000・料金ページ $350.00（税込）。「無料トライアル」が営業への10問。事例12枚が全部 PR TIMES へ。FAQ 78問が開いたままで h1 16px。SP 用の画像 1,582KB を PC で隠して読み、料金の YouTube 1本で 9,261KB（CoeFont）。
