# 総合・雑貨（品数が多い店）

## この下位タイプで特に見ること
カテゴリの深さ、絞り込みの項目数、検索のサジェスト、一覧の情報の密度、色や柄の違いを1つの商品にまとめるか別の商品にするか、オンラインと実店舗の在庫の見せ方

## 見本の実測

### 中川政七商店 公式オンラインショップ（https://www.nakagawa-masashichi.jp/ ・2026-10-27 計測・生活雑貨と工芸・日本・ecbeing）
- **位置づけ**：衣・食・住の3つの下に14の種類、その下に93の小分け（＋ギフトセット）。ふきんの小分けだけで94点。実店舗とオンラインの在庫を共有していると、フッターに全ページで書く。
- **一覧**（/shop/c/c020305/ ふきん）：PC 4列（222px・列の間24px・行519px）・SP 2列（157px・24px）。上から パンくず → 灰の面 #ececec に題「ふきん」30px と 1px の黒の線 → ランキング1〜10位（25px の丸、金 #bda770・銀 #a7a8a7・銅 #98795c・4位から #111）→ ピックアップの帯 → 「94の商品」（Noto Sans JP 300・28px）・表示方法2種・並べ替え3種（発売日／価格高い順／安い順、初期値に印なし）→ カード → 「94件あります」。PC は94点を全部1ページ、SP は72点ずつページ送り。画像の lazy は0（PC 186枚・SP 142枚）。
- **カード**：メール便可（金 #c9b22e の画像の札、94点中83点）→ 写真 217×217（右下にお気に入りの丸 34px）→ 名前 16px → 色の名前 13px #989898 → 価格 14px 700「550円（税込）」→ 星と件数（0件も「0.0（0）」）→ **「カートに入れる」222×40** と **「あとで買う」222×40** を縦に。PC は枠だけの #32a2c5、SP は塗り。品切れの10点はボタンの箱が空になるだけで、印も文字も無い。
- **絞り込み**：PC は左の列 196px（題 y=675）、SP はランキングとピックアップの下 y=973。4群＝色10・価格4（このカテゴリにある値だけ。3,000〜6,999円 は出ない）・在庫あり1・ブランドの select 34。**チェックの click でフォームを GET で送り、ページごと読み直して一番上に戻る**（白系で 94→4件、PC +4,185KB・SP +6,826KB、結果は約1,350px 下）。並べ替えは別の URL（/c020305_ssp/）。選んだ条件のチップも「すべて外す」も無い。色ごとの件数は 白4・灰4・赤5・黄9・緑6・青8・紫2・ベージュ1・柄もの52・その他3（合計94＝重なりなし）。
- **0件**：ベージュ系＋7,000〜9,999円 で、件数の見出しも商品の欄も0件の文も無い白い面（高さ 3,947px）。絞り込みの欄には選んだ2つが出ず、外せない。
- **詳細のファーストビュー**：PC は左に写真 640×640、右の列 x=904・幅356 に メール便可 → ブランドの札 → 名前（Noto Sans JP 300・26px）→ 星 4.9（929）→ 880円（30px・700）＋（税込）12px → 品番・付与ポイント・在庫状況（13px）→ 色の行（y=640 から）。SP は写真 390×390 と小窓だけで、名前 y=860・価格 y=966 は 844px の画面の外。写真は17枚（包み6色・布6色・使う場面4・麻1）、小窓を押すと写真の左下に「柳（ヤナギ）」と色の名前。
- **色の行（色ごとに1行・1ボタン）**：右の列に 356×118 の行を色の数だけ（6つ、上に 1px #cbcbcb、上の余白24px、間隔142px）。行は 50×50 の写真・「200 白百合」14px 700・「カートに入れる」170×42（#32a2c5 に白・16px・字間 −0.8px）・「あとで買う」170×41。色を選ぶ手順が無く、行のボタンが色の選択を兼ねる。色の見本の一覧（各色のページへのリンク）は HTML にあるが PC では見えない。色ごとに別の商品ページ（URL と JAN が別）。
- **品切れと店の在庫**：詳細は「在庫状況：なし」「在庫がありません」と「店舗在庫を確認」356×48。窓に「取扱店舗一覧」、地方ごとに開くと「中川政七商店 大井町トラックス店　在庫：あと僅か」（金魚は関東2店・中部1店）、注意「売り切れやお取り置きの可能性がありますので、ご利用店舗までお問い合わせください」。入荷通知のボタンは無い（ナビに「再入荷商品」の一覧）。JSON-LD は OutOfStock。
- **SP の固定**：説明の位置を過ぎると、0.5秒の setTimeout のあと幅75%の「カートに入れる」を下に（bottom −100% → 0 を all .2s、scroll の検知）。押すと「サイズとカラーを選択」の窓に色の行（写真90px・在庫・カートとあとで買う）。
- **カートに入れる**：一覧のカード・詳細の色の行とも、ページは移らず /shop/js/addcart.aspx に POST。押してから PC 177ms・SP 164ms で、ボタンの上に吹き出し 328×56（白・影 0 8px 24px rgba(0,0,0,.2)）「カートに入りました［カートを見る 107×36］×」、ヘッダーのカートに赤 #ca2b2c の数 21px。吹き出しは6秒後も残る。送料無料までの残りは言わない。待ちの見た目は無く（回る印はコメントにしてある）、失敗は alert()。カートのページは robots.txt が禁止で見ていない。
- **買う前の不安**：頭の帯（40px・#f2f2f2）に「11,000円以上で送料・代引き手数料無料」を全ページ（0手）。フッターに全ページ「1配送につき660円（北海道1,650円／沖縄1,870円）」・支払い方法・在庫は店と共有の注意（0手）。メール便可（金の文字のリンク）→ ガイドのメール便の節（1手、ネコポス330円・2点まで・厚さ3cm・日時指定不可）。返品はフッター → ご利用ガイド → 返品・交換（2手）で、「お届けから8日以上経過は不可」と「お届け後7日間」が同じページに並ぶ。発送は2〜3営業日以内。
- **見た目**：地 #fff・文字 #000／#111・面 #f2f2f2 と #ececec・罫 #cbcbcb。彩りはカートの #32a2c5（ホバー #30c9e3）と、印の赤 #ca2b2c・金 #c9b22e だけ。本文は端末の游ゴシック体（ファイルを読まない）、見出しは Google Fonts の Noto Sans JP 300、読み物の見出しは明朝 30px・行間45px・左に 2px #777。動きは .2s cubic-bezier(.215,.61,.355,1)（CSS で257回）。prefers-reduced-motion は CSS に0か所。
- **データ**：詳細は Product（1色分、color 白百合、Offer 1つ）＋AggregateRating＋Review 10件。ProductGroup にしていない。BreadcrumbList は無い（画面のパンくずはある）。一覧とガイドは JSON-LD なし、トップは WebSite＋SearchAction。詳細の img 207枚中 alt 属性なし38・空42。おすすめのリンクは href="javascript:void(0)"。
- **重さ**：PC top 28.04MB / list 26.36MB / item 28.67MB / guide 23.92MB（SP 31.55 / 26.00 / 28.71 / 24.31MB）、解析・広告タグを除いて。**AI チャット（chatbot.ecbeing.io の .NET WASM）が開く前から毎ページ約14.2MB**。海外判定の環境では WorldShopping の画像 3.8MB と JS 1.0MB も（除くと 22.52 / 20.77 / 21.93 / 18.34MB）。load まで PC で一覧 8.7秒・詳細 12.5秒。

### Iittala（https://iittala.com/ ・2026-10-30 計測・ガラスと器・フィンランド・Shopify の自前テーマ・EU 向け EUR）
- **位置づけ**：同じ形を十数色で売る品が多い（Kivi のキャンドルホルダー7色、Aalto の花瓶）。色ごとに別の商品（URL・商品 ID が別、Shopify の選択肢は「Default Title」1つ）。中川政七商店と同じ「色ごとに別ページ」だが、見せ方は反対（中川は詳細に色ごとの行、Iittala は写真の見本）。
- **一覧**（/collections/vases）：PC 4列 338×493（間24px、端まで）・SP 2列 183×384。上から 題「VASES」35px 中央 → 3行の説明 → 下位3つ → 「93 products」（#6d7782）・「Filters ▾」・「Sort ▾」→ 1枠目に黄 #ffc600 の販促 → カード。カードは 写真 336 の正方形（地 #f7f7f7、2枚）→ ブランド＋シリーズ 12px → 名前 14px（色の名前まで）・右に価格 → 会員価格か「New」12px 700。PC はホバーで写真を2枚目へ（opacity .3s cubic-bezier(.4,0,.2,1)）、カート 20×40 とお気に入り 28×36 の印を出す。SP は印を常に出す。品切れはカードに「Out of stock」と「Notify me」。最初に39点、「Showing 39 of 93 products」と「Load more」70×40（押すと 3.56秒・876KB で78点、URL は変わらない）。並べ替えの初期値 Featured。img 113枚中 lazy 85、alt なし0。
- **絞り込み**：PC は右から 720×900、SP は全画面、slide-right .45s cubic-bezier(.22,1,.36,1)。6群（Brand・Color・Collection・Availability・Price・Product type）。Color は11値、最初は3つと件数「Beige (11)・Blue (1)・Brown (5)」と「View more」。価格は数の欄2つと 50〜2500 € の帯。**チェックを押すとページを読み直さずに裏の一覧が変わり**（Blue で 93→1、88KB、約3秒）、下の帯が「Reset all ／ See 1 results」に。URL に条件が残る。閉じると件数の横に「Blue ×」。ページの位置は動かない。
- **詳細のファーストビュー**（Kivi 60mm linen）：PC は左に写真 825×825（2枚、「1 / 2」と ◀ ▶）、右の列 x=961・幅344 に ブランド 14px → 名前 18px 大文字（h1）→ 会員価格 12px 700 → 価格 18px（y=279）→ **黒 #000 の帯 344×40 に「Add to cart」と − 1 ＋**（y=317）→ 高さ 17px の窓で約束の3行（Free returns within 30 days of delivery・包装はカートで・会員は 100 € 以上で送料無料）を約3秒ずつ縦に送る → 「Colour」と系統名 → 見本。SP は名前 y=601・価格 y=681・帯 y=717〜757 で 844px に入る。SP に固定のボタンは無い（帯は購入の列の中だけで sticky）。
- **色の見本**：40×40 の商品写真を 48px 間隔で6つ＋「+1」。選んだ色に 1px の下線、ホバーでも線。**押すとページごと読み直す**（PC 3.51秒・2,868KB）。見本の上の名前は系統名で、品の色とずれる（calluna が「Red」、linen が「Beige」）。
- **品切れ**（Nappula 183mm steel）：見本は opacity .4 で残し押せる（読み上げ「- Unavailable」）。価格の横に「Out of stock」12px 700 #6d7782（白で 4.55）。黒い帯の場所を #ececec の「✉ Notify me」344×51 に替え、押すと中央の窓にメールの欄と目的の1文。入荷の時期は書かない。
- **カートに入れる**：ページは移らない。押して 1.16秒後に右下へトースト 446×56（白・影 0 0 10px rgba(0,0,0,.3)・角6px・fade-in .3s ease-in-out）「… was added to your cart.」を約3.5秒、ヘッダーの袋に黒い丸の数。トーストに role・aria-live は無く、ボタンの文字も変わらない。ドロワーは印を押したときだけ（SP は全画面）。
- **カート**：品の行に − 1 ＋・×・「Gift wrapping (4,90 €/ item)」のチェック → 灰の注「Myiittala members receive free delivery to purchases over 100 €.」→ カード（無料）・割引コード → Order Value ／ Shipping「Calculated at checkout」／ Total → Checkout。送料無料までの残りは言わない。空のときは「YOUR CART IS EMPTY.」24px と「Continue shopping」453×40。
- **買う前の不安**：返品30日はボタンの直下の窓（0手、ただし回る）。送料 9.90 € 一律は /pages/delivery-information だけ（フッターから1手）、届く日は国ごとの表（21か国、4〜10営業日）。会員でない人の送料無料の条件は書いていない。
- **見た目**：地 #fff・文字 #101820・主のボタン #000・写真の地 #f7f7f7・灰の面 #ececec・補う文字 #6d7782・黄 #ffc600 はフッター全体と販促の枠だけ。角は全部0。書体は自前の AINO 1つ（300/400/700、woff2 57KB）。本文 14px／1.35、見出しは大文字 35・24・18px（SP 28・22・16）、字間0。動きはトークン（short .12/.18/.25s、medium .35/.45/.6s、曲線 base (.6,0,0,1)・out (.16,1,.3,1) ほか）、prefers-reduced-motion は12か所で止める。
- **データ**：一覧は CollectionPage・BreadcrumbList・ItemList（Product・Offer）、詳細は WebPage の breadcrumb に BreadcrumbList・Product・Offer・UnitPriceSpecification。ただし詳細のパンくずの道は Home → Gifts → Gifts by price → Gifts under 25 €。画面のパンくずは一覧の一番下。
- **重さ**：PC top 31.55MB / list 10.45MB / item 8.80MB / cart 6.61MB / guide 6.86MB（SP 29.23 / 9.91 / 8.33 / 6.64 / 6.75MB）、解析タグを除く。トップは全面の動画 12.1MB と、`rel=prefetch` で取る商品ページ5つ（1つ約490KB）。**全ページで Shopify の購入手続きの JS を49〜66本先読み**（転送 0.66〜0.73MB）。転送量は top 16.98MB・list 3.86MB・item 2.94MB。

### KINTO 公式オンラインショップ（https://kinto.co.jp/ ・2026-11-02 計測・食器とタンブラー・日本・Shopify Plus・自前のテーマ）
- **位置づけ**：滋賀・彦根の食器とタンブラーのブランド。タンブラー＆ボトルだけで 36点。**色は1つの商品の選択肢**（トラベルタンブラー 500ml は10色）で、中川政七商店・Iittala と逆。シリーズのページ（/collections/travel-tumbler）は写真と読み物の編集ページで、商品は下の「LINE UP」10点だけ。絞り込みのある一覧はカテゴリ（/collections/tumblers）。
- **一覧**：PC 5列（218px・列間28px）・SP 2列（173px・14px、2列／1列の切り替え）。カードは 正方形の写真（白地・左上に 40×40 の丸い印）→ 枠だけの札「NEW」「パーソナライズ可能」10px #c7c7c7 → 名前 13px #989898（2.88:1）→ 値段 12px #c7c7c7（1.69:1、税込の表記なし、色で値段が違う品は「¥3,520〜」）→ 18px の色の丸（2px の白い縁、名前なし）。在庫・評価は出ない。24件ずつ2ページ、27枚中23枚が lazy。
- **絞り込み**：PC は件数「36 ITEMS」（明朝 13px）の右に6群（カラー16・素材3・機能6・在庫・価格・コレクション14）、14px rgba(85,85,85,.75)。押すと 350×505 の窓（1px #989898・影 0 0 6px）、色は2列で丸＋名前。**選んだ瞬間に反映**（0.57秒・122KB・URL に ?filter.v.option.color=）、窓は開いたまま、帯の下に「その他 ×」「すべて解除」、件数「6 ITEMS」。SP は「絞り込み」194×44 と「オススメ」の2つ割りで、群を帯の下に**押し下げで**開く（1行 60px）。並べ替えは9つ、初期値「オススメ」。
- **詳細のファーストビュー**（/products/20941）：PC は左に写真 580×580（9枚・矢印・50×50 の小窓）、右の列 x=830・幅480 に 札 → 「Series: TRAVEL TUMBLER」11px → 名前 21px Light 字間 .12em（y=219）→ ¥3,850 17px＋（税込）10.2px → 「Color : サンドホワイト / No.20901」→ 見本 30×30 ×10 → 容量の select 370×50 → 数量 150×50 → 「刻印する（＋550円～）」と「ADD TO CART」238×48 を並べて（y=551）→「→ 配送について」「→ ラッピングについて」。900px の中に全部入る。SP は名前 y=648、ADD TO CART y=1008（外）。右の列は写真の横で追従し、SP は購入の列を過ぎると 390×89 の「BUY」の帯。
- **色と値段**：10色のうちリミテッド3色 ¥3,850、他7色 ¥3,520。見本を押すと値段・型番（No.20941）・写真・URL（?color=…&variant=…）が替わる（190KB、読み直さない）。色の名前は見本の上に出ず、押した後の行でだけ言う。「リミテッドカラーは1アイテム3点まで」は購入の列でなくページの下（y=1568、12px #ff0000）。HTML の各色に在庫の数（data-quantity="191"）がそのまま入る。
- **品切れ**（/products/40941 蓋、カーキ）：見本は他と同じ見た目で、在庫0は data 属性だけ。押すとボタンの場所が「SOLD OUT」480×48（#f0f0f0 に #989898、2.51）＋「入荷お知らせメール登録」480×50。入荷の時期なし。
- **刻印（パーソナライズ）**：「刻印する」で刻印用の別の商品ページ（/products/20941lab）へ。右半分を #f6f7f7 にし、色10 → 刻印の種類6（65×65）→ テキスト3行（277×41・#989898 の欄）→「確認画面へ」。欄の横に決まり3つ（大文字・数字・記号 * / & . : % ! ? - のみ、1行目だけは可・2行目だけは不可）。刻印入りは発送が2営業日あと（窓とガイドに）、返品不可。
- **カートに入れる**：ボタンは変わらず約1.6秒で /cart へ移る（約10.7MB 読み直し）。HTML に「カートにアイテムが追加されました／カートを見る／買い物を続ける」の窓（368×103）があるのに出ない。
- **カート**：表（Product・Price・Quantity・Total）、数量は「＋ 2 −」と**＋が左**（詳細は「− 1 ＋」）、0.15秒で小計を言い直す。5,500円未満は「送料は次のステップにて表示されます。」10px と「※あと¥1,980で送料無料になります。」13px #c55558（4.36）、以上は「※送料は無料です。」。ギフトラッピング（1つ330円・熨斗なし）、お届け日時の注意、問い合わせ欄（300文字）、赤い10px の注意4行（お客様都合の返品不可ほか）、「ログイン/会員登録して購入」360×47 と「ゲストとして購入」300×47（#989898 に白）。
- **買う前の不安**：送料無料の条件は詳細・カートの頭の 30px の帯（#c7c7c7 に白 13px、1.69）。送料 550円・届く日（平日12:00までは当日発送、刻印入りは2〜3営業日後）は「→ 配送について」の中央の窓（1手、ページは移らない）。支払い（カード・Apple Pay・Google Pay・PayPay・LINE Pay・メルペイ、代引きなし）と返品（客都合不可、不備は到着7日以内）はご利用ガイドの2章・4章だけ（2手）。
- **見た目**：灰の5段だけ（文字 #555 7.46・補助 #989898・薄い #c7c7c7・罫 #e6e6e6・面 #f0f0f0／#f6f7f7）。彩りは送料の残りの #c55558 と制限の #ff0000 だけ。英字は Swis721 Lt BT（woff2 60KB）と baskerville-urw、和文は端末のヒラギノ角ゴ。大きさは 11・12・13・14・17・21px に字間 .12em。動きは opacity の .2s／.4s cubic-bezier(.25,.1,.25,1) が100回以上。reduced-motion の指定は Dawn テーマの残りの3か所だけ。
- **データ**：詳細は Product・Brand・Offer の1組（description に仕様と注意を全部）。一覧・トップ・カートは JSON-LD 0、詳細に画面のパンくずなし。詳細の img 168枚中100枚に alt なし、写真の alt は色の名前か品名の繰り返し。
- **重さ**：PC top 23.59MB / list 19.37MB / item 30.18MB / cart 19.96MB / guide 14.61MB（SP 33.54 / 17.28 / 28.29 / 16.29 / 10.94MB、解析・広告タグを除く）。刻印の見本用の和文 OpenType（FOT-筑紫B丸ゴシック Std B ほか、約4MB×2、Adobe Fonts）を刻印しないページでも読む。JS は毎ページ約9MB（Swiper・Splide・slick・jQuery UI・WOVN・Zoorix・Swym・Klaviyo）。SP のトップは動画 13.8MB。

### ほぼ日手帳 2027 公式サイト（https://www.1101.com/store/techo/ ・2026-11-06 計測・手帳と文具・日本・自前の作り（カートは別の作りの /store/cart/）・送り先を日本にして計測）
- **位置づけ**：手帳は「カバー × 本体（オリジナル・avec・Planner・day-free・英語版・ONE PIECE 版）× はじまり月」の組で売る。カバーは1つの商品、本体は別の商品で、詳細の窓で組ませる。PC と SP で URL が別（/ja/2027/pc/・/sp/、SP の端末で /pc/ を開くと /sp/ へ移る）。海外の送り先は Global-e で通貨が替わる（米国に判定されると $ 表示と英語の歓迎の窓）。
- **一覧**（/pc/lineup/ 手帳ラインナップ）：268件を1ページ（高さ 42,745px、ページ送りなし、全データ index.json 1.9MB）。PC 4列（白い箱 224px・角 4px・1px #d6d6d6）・SP 2列（183×407）。上から 人気ランキング（タブ7・「24時間ごとに更新」）→ 絞り込みの帯 → 種類の札6（固定）→ 種類ごとの節（説明2行 → 手帳カバー／手帳本体 → カード）。並べ替えは無い。
- **カード**：「2027 NEW」の赤い丸 36×36 → 写真 200×200 → ♡ → 橙の線 4px → 種類 10px → シリーズ 12px 700 → 名前 14px 700 → 札「1月はじまり」「日本語/英語版」10px（#d6d6d6・角 8px）→ **「本体セット 5,170円〜6,160円」「カバーのみ 2,750円」の2行**（本体は1行）。幅は「カバー＋いちばん安い本体 2,420円」〜「＋いちばん高い本体 3,410円」。カードに税込の表記なし。
- **在庫なし**：一覧はカードを灰の面にし、値段は残して「在庫なし」「再販売予定あり」12px（268件中50件）。詳細は「この商品は、再販売を予定しています。詳細が決まり次第、このページでお知らせいたします。」とメールの印だけのボタン（restock_mail）。窓の本体カードは全部灰で「在庫なし」、数量 0、ボタンは灰の「在庫なし」。入荷の時期は書かない。
- **絞り込み**：「在庫がある商品のみ表示」は帯のチェックで**その場で 340ms**（268→218件）、帯に「在庫ありのみ」。ほかは「絞り込み」131×40 で窓（PC 中央 800×542・425ms・下敷き rgba(51,51,51,.5)、SP 左から 373px・185ms）。キーワード＋7群39（手帳タイプ9・種類2・フォーマット4・サイズ3・言語2・はじまり月3・色15）、「絞り込む」で反映（273ms・+137KB、イエローで 19件）。条件は帯に #999 の文字だけ（2.85:1）で、外すのは「すべてクリア」だけ。0件は「該当する商品はありません。」（#f7f7f7）とシリーズの入口8つ。URL は変わらない。
- **種類の札**：6色（オリジナル #24c2d3・カズン #ed627f・HON #2f7ba6・weeks #39b284・day-free #4492e0・５年手帳 #b34333）、PC 960×90 の帯、選んだ札だけ地を塗って白文字（2.16〜5.57:1）。押すと URL を変えずに節まで約 0.84秒で滑る。
- **詳細のファーストビュー**（カラーズ／フレッシュシトロン）：PC は写真 600×600 と小窓 72×72 ×8 と目次の帯（「購入はこちら」200×40・y=878）だけ。**名前 y=971、カートの印 y=3,171、値段 y=3,300**（購入の箱 #f7f7f7・角 8px）。SP は名前 y=616・値段 y=2,528、画面の下に「購入はこちら」の固定の帯。読みもの（本文 16px／28px・写真・YouTube）が先、購入の箱は「関連コンテンツ」「サイズ・仕様」より上、「知っておいてほしいこと」は y=5,710。
- **組み合わせの窓**：カートの印（360×64、文字なし）で 183ms（SP 269ms）、幅 880（SP 全幅）、URL は変わらない、role・aria-modal なし。タブ「カバー&本体セット｜カバーのみ」206×48（選ぶと 2px #ff8733 と #ffe7d6）→ 本体カード 194×267 を7枚横に（セットの値段 12px 700）→ 選んだ組の行「カバー／手帳本体」→ 出荷時期 1~3営業日以内・ラッピング 可・購入特典（終了は赤 12px）→ 数量 62×40 ×3 → 値段 16px 700 →「カートに入れる」376×48（#333、ホバー #ff8733）と「ご注文手続きへすすむ」376×48。**最初に選ばれている本体は7枚で一番高い ONE PIECE 6,160円**（無地 5,610円）。数量を2にしても値段は言い直さない。組の値引きは無い（5,610 = 2,860 + 2,750）。
- **カートに入れる**：押して **1.23秒（SP 1.31秒）は何も変わらない**。そのあと窓の頭のカートに橙の数、ボタンの真上に「✓ 商品が追加されました」224×56（keyframes toast 2.4s cubic-bezier(.445,.05,.55,.95)：scale(.25) と 25% 下から → 10% で原寸 → 95% → 消える）。窓は開いたまま、数量は1に戻る。role="status" なし。
- **カート**（/store/cart/、別の作り・書体は Helvetica Neue／ヒラギノ角ゴ ProN）：**セットが本体とカバーの2行に分かれ**、行ごとに select（1〜20、PC 389ms で言い直す）。削除は窓「この商品をカートから削除します。よろしいですか？」。合計の表に**配送手数料 880円**を最初から（一律・送料無料の条件なし）、出荷目安、合計。「ご注文手続きに進む」450×56（#fff56a に #4d4d4d 7.46:1）、PC は画面の下に合計とボタンの固定の帯。空は「カートの中に商品がございません。」と「お買い物を続ける」。
- **買う前の不安**：支払い方法はフッターに全ページ（0手）。送料・返品・決済はフッター → お買いものガイドのタブ（#/delivery・#/return・#/payment、1手）。国内送料 880円一律・ネコポス 330円、返品は到着14日以内なら客の都合でも可。出荷時期は窓とカートに。詳細の下に「知っておいてほしいこと」＝「あらかじめ知っておいていただきたいことを、マイナス点も含め、お伝えします。」＋4項目（縫製の個体差・ペンホルダーは軸径13.5ミリまで・色とプリントの個体差・別売りのカバー）。
- **見た目**：地 #fff・文字 #333・面 #f7f7f7（角 8px）・罫 #d6d6d6・2番目の線 #adadad。主の色は橙 #ff8733（CSS で73回、ホバー・選んだ状態・線・数の丸。白の上 2.40:1）、印の赤 #c80f0f。書体は端末の書体だけ（-apple-system・Helvetica Neue・ヒラギノ角ゴ ProN・メイリオ・M+ 1p、和文の Web フォントなし）。名前 28px 900（SP 20px）、本文 16px／1.75、カード 10〜14px。動きは .3s のホバー、cubic-bezier(.445,.05,.55,.95)（80回）と (.39,.575,.565,1)（75回）。prefers-reduced-motion は0か所。
- **データ**：JSON-LD は5ページとも0、手帳のページの h1 は空（名前は h2）、パンくずは画面だけ。一覧の img 329枚中 322枚が data-src の遅延、alt は320枚が空。
- **重さ**：PC top 16.30MB / list 14.44MB / item 19.49MB / cart 4.95MB / guide 8.77MB（SP 15.91 / 14.33 / 19.72 / 4.93 / 8.92MB）、解析・広告タグを除く。**画面の外に待機させた空の YouTube の再生枠を毎ページ読み（約 3.7MB）**、詳細は商品紹介の動画と合わせて YouTube だけで 11.2MB。**Global-e の JS・CSS 約 3.4MB を送り先が日本でも毎ページ**。カート自身は 397KB。

### Ferm Living（https://fermliving.com/ ・2026-11-15 計測・家具とインテリア雑貨・デンマーク・Shopify の自前テーマ（Tailwind）・EU 向け EUR）
- **位置づけ**：花瓶だけで88点。**色も大きさも全部別の商品**（products.json の選択肢は全部「Default Title」）。名前は「Mokuri Vase - Small - Clear」と形・大きさ・色を「 - 」でつなぐ。Iittala と同じ「色ごとに別」で、大きさまで別。
- **一覧**（/collections/vases）：PC 4列 336×447（3:4・間16px）・SP 2列 171px。上から 題「Vases」Canela 64px（SP 32）→ 同じ棚の小分類11個の横並び（今のページに下線、SP は横送り）と並べ替えの select 6つ → カード。絞り込み・件数は無く、48点ずつページ番号「1」「2」。並べ替えはページを読み直す（?sort_by=、PC +9.7MB）。
- **カード**：写真 5〜9枚を Embla で送る（PC は点 6px、SP は進みのバー）。1枚目は透過 PNG の品だけ、2枚目から部屋の写真。1枚目だけ eager、srcset 200/400/600。左上に NEW・CERTIFIED（11px 大文字）、右上にハート 40×40、写真の左下に同じ形のほかの色の点（約10px）。名前 14px・500、値段「EUR 99,00」11px 大文字 #545454（7.50:1）、**縁 1px・高さ 48px・幅いっぱいの「+ Add to Cart」**。品切れは同じ形の「Notify me」で、写真も値段も薄くしない。レビュー・在庫数は無い。
- **写真の底の線**：名前に高さの入った花瓶37点の1枚目（600×800）は、**品の下端が全部 y=680〜685**（下から約15%）。同じ形の色ちがいは上端もそろう（Mokuri Small 3色 436〜437）。高い品ほど大きく写るが比例はしない（15cm 0.31・25cm 0.42・50cm 0.78、Virelle 18cm 0.52 は Mokuri 25cm より大きい）。
- **詳細のファーストビュー**（Mokuri Vase - Small - Clear）：PC は左に写真 724×784 を6枚縦に積み（y=104〜4,808、左端に縦の点）、右の列に 名前 h1 y=130（KH Teka 24px・400、色は名前に入れない）→ 値段 y=184 → 色の見本 y=214 → 数量 448×46 y=265 → 「Add to Cart」400×48 #383838 y=320 とハート 48×48 → 「EU delivery within 2-5 days*」y=385 →「Estimated delivery: 17/11-20/11」y=425（字は 40% の灰、2.18:1）→ チェックつきの約束4行 → 開閉3つ（Description が開いている・Details・Delivery & Return）。SP は 390×390 を横に送り、名前 y=506・ボタン y=696 で最初の 844px に入る。
- **色の見本**：&lt;a&gt; で別の商品へ、20×20 の丸を rotate-45、data-hex の単色、間 2px、選んだ色に outline 1px と右端に色の名前。並びは style="order" で明るい色から。**品切れの色も見本は同じ見た目**で、押して読み直すと（PC +6.7MB）ボタンが同じ #383838 のまま「Notify me」、届く日の2行が「**Expected stock date: 27/11/2026**」に替わる。白 #FFFFFF・Clear #FEFDFD の見本はクリームの地に 1.01:1 で、SP の固定の帯では白が見えない。
- **大きさ**：詳細に大きさを選ぶ部品が無い。Small から Large へは下の「Recommended for you」のカードからだけ。構造化データの ProductGroup も hasVariant は色の3つだけ。
- **カートに入れる**：ボタンがすぐ灰 #afafac の「Adding ...」、**PC 0.71秒で右から 504px のドロワー**（1.51秒で入りきる、transform .8s cubic-bezier(.4,0,.2,1)、SP は全幅で 1.02→1.80秒、一覧のカードからは 0.82秒）。焦点はドロワーの「My Cart」へ。role="dialog" aria-modal、中に aria-live 1つ。上に「Spend EUR 51 more and we'll deliver your order for free in the EU.」とバー（両端 EUR 0・EUR 150）、届くと「Congratulations! You will get FREE EU delivery on your order.」。品の行は − 数 ＋・Remove、下に Total・Go to checkout・Go to cart。PC はドロワーの左に幅 326px の「You may also like」5品。送料の金額は無い。
- **固定のボタン**：購入の列が出ると下から帯（PC 69px・SP 149px＝名前・見本・値段・ボタン）、transform .3s, visibility .3s、prefers-reduced-motion で transition: none。
- **カート**（/cart）：左に品と数量、右の箱にバー・Order value・Delivery「Calculated on checkout」・Total・Go to checkout。品の写真が名前の下に約40px に崩れて落ちる。
- **買う前の不安**：「Free shipping on EU orders above €150*」は帯・詳細・ドロワー・カートで0手。**送料の金額は画面のどこにも無く**、詳細の Delivery & Return は「freight prices are calculated by the volume … calculated at check-out」、配送の案内も金額なし。**構造化データにだけ63か国の送料**（EU 26か国 EUR 8・150 以上無料、23か国 EUR 67、デンマークは value 39 を currency "EUR" で）。返品は詳細に書かず、フッター「Returns」→ /pages/cancellation に「14日＋知らせてから14日＝up to 30 days」・返送料は客の負担。構造化データは merchantReturnDays 30・FreeReturn で食い違う。/pages/returns は 404。
- **重なる窓**：Cookiebot の帯 → 数秒で Sleeknote の登録の窓 672×428 → **15秒後に国の窓**「Are you in the right place?」（4つの店と I'll stay、localStorage に記録）。右に UserWay と Ecommerce Europe の印、右下に Clerk の丸。
- **見た目**：地 #fffefa（--color-cream）・一段濃い地 #f7f5ef・字と塗り #383838（11.62:1）・値段 #545454。cashmere #b7a990 など色の名前の変数が12あるが画面にはほとんど出ない。書体は自前の Canela Text（題だけ・400 の1つ）と KH Teka（400/500 と斜体）。行間 1.15 が79回、太さは 400 と 500。動きは Tailwind の cubic-bezier(.4,0,.2,1) で .15〜.3s、ドロワー .8s、メガメニュー .6s。prefers-reduced-motion は5か所。
- **データ**：詳細は BreadcrumbList（Home → 商品の2段）・OfferShippingDetails 63・Product・Offer・MerchantReturnPolicy・ProductGroup。AggregateRating なし。img 137枚すべてに alt。
- **重さ**：PC top 21.00MB / list 22.00MB / item 19.48MB / cart 16.83MB / guide 17.70MB（SP 23.18 / 21.89 / 20.51 / 19.22 / 19.41MB）。JS が毎ページ約16MB、**reCAPTCHA の 846KB を詳細だけで5回**、checkout-web 1,654KB、自前のドメインを通した計測（load.ssc）約1.6MB。

### Snow Peak オンラインストア（https://ec.snowpeak.co.jp/ ・2026-11-18 計測・アウトドアのギア・テーブルウェア・アパレル・日本・自前の作り（Tailwind・w2 の部品））
- **位置づけ**：ギア16の小分け＋アパレル・フード。テーブルウェアは163件で、色違いがもともと別の商品（サーモタンブラーは 470ml・360ml とも12色＝24の商品）。アパレルは色を1つの商品の選択肢にし、URL は ?clr_id=101〜104。robots.txt は User-agent: * に Allow: / だけ。
- **一覧**（/category/01/0111/ テーブルウェア）：PC 3列 264×317（x=406／721／1036、間 51px）・SP 2列 171×205。左の列 234px に件数「163 件」（18px 600）・人気検索キーワード8・カテゴリの木・在庫状況・販売状況・入荷状況・タイプ・タグ。カードは 写真 → 名前 14px 300 → 値段（Inter）＋(税込) 10px。色数・評価は出ない。写真の左上に札「在庫なし」10px 白／#858585（3.69:1）か「雪峰祭限定」。select 3つ 164×44：表示単位（**商品別 ?un=item／カラー別 ?un=fku、初期値カラー別**）・並び（初期値 新着順）・件数（初期値 90）。どれも読み直し（商品別へ 2.03秒）。テーブルウェアは商品別でも 163 → 162。90件ずつ「1 2 次へ」。img 156中 90 を data-src で遅延。
- **絞り込み**：ラジオを選んでも変わらず、黒の「検索」109×38 で ?st=1 へ読み直し（在庫ありで 163 → 96件、PC 5.12秒・2,238KB）。先頭へ戻り、押す前の件数もチップも無い。SP は「絞り込み」163×38 → 全画面、リセット／検索を下に固定。
- **詳細のファーストビュー**（Flexible Insulated Shirt ¥28,600、4色×7サイズ）：**色とサイズの欄がページに無い**。名前 20px 600 → 品番 12px #afafaf（2.19）→ 値段 Inter 20px 600 → ポイント → 星 → **「カートに入れる」516×50 #111**（PC y=400、SP 358×50 y=970＝844px の外）→ 店舗在庫を見る・お気に入り 249×53 → 身長体重からのサイズ（unisize）。写真の小窓の色の名前は写真を替えるだけ。タンブラーは色の欄も他の色へのリンクも購入の列に無く、他の色は y=2,455 から下のおすすめの段だけ。
- **色×サイズの窓**：「カートに入れる」で 0.12秒、600×877・角12px の窓「サイズ・カラーを選択」（SP は全面）。色ごとに 114×137 の写真と色の名前 10px、右にサイズの行（438×55・下に 1px #e0e0e0）。行は サイズ 14px → **「残り3点」「在庫あり」12px #666 と「1-7日お届け予定」** → **「カートに入れる」176×38（黒・角0）** → 32px の灰の丸（お気に入り）。28行で 残り3点10・残り2点9・残り1点2・在庫あり3・SOLDOUT 4（4色とも XXL）。品切れの行は残して「SOLDOUT」と #e0e0e0 の「再入荷を通知する」176×36（押すとログインへ、入荷の時期なし）。選んだ行の印も、行ごとの値段も無い。
- **カートに入れる**：行のボタンで POST /order/api/cart.do?op=add、**PC 0.91秒・SP 0.93秒で窓の頭に #e0e0e0・57px・18px 600 の「カートに商品を追加しました」**（窓の1行目を覆う、role・aria-live なし、約7秒で消える）。ページは移らず、ヘッダーのカートに黒い丸の数。待ちの印は無い。
- **SP の帯**：購入の列（.item-detail-nav-bar-trigger）が上へ抜けると IntersectionObserver（rootMargin −50px）で下に 390×60・rgba(255,255,255,.85)「¥28,600(税込) ♡ 購入」、bottom −60 → 0 を .3s cubic-bezier(.4,0,.2,1)。
- **店の在庫**：詳細とカートの「店舗在庫を見る」→ 窓「店舗在庫検索」→ 色/サイズの select（28通り）→ 8地域のタブと店の名前に「残りわずか」（BLACK/L で12店、53KB）。注意「『在庫あり』でもお取り置き中の品を含む・来店前に電話で」「表示されていない店舗は在庫なし」。
- **カート**（/order/cart）：STEP 01 / 06。頭に「配送予定日が異なる商品は同時に決済できません。」と **「11/19(木) 〜 11/25(水)」**。品の行に カラー・サイズ・数量 select（1〜9、80×44）・店舗在庫を見る・お気に入りに移動・削除。右の #f5f5f5 の面に **商品代金合計／配送料 ¥550／合計（送料込み）**、5,000円を超えると「無料」と 10px の「送料無料」。**送料無料までの残りは言わない**（¥4,290 でも）。数量を替えると読み直し 1.94秒・2,333KB（URL #se_cartgroup-1 で行へ戻る）。空のときは「現在カートは空です。」だけ。
- **買う前の不安**：詳細の本文に「送料」「返品」の語は0。送料はフッター → ショッピングガイド → 配送料（2手、1〜4,999円 550円・5,000円以上無料）。届く日は窓の行に「1-7日お届け予定」（0手）、案内は「平日14時30分までで最短翌日」。返品は2手で「商品到着後8日以内に連絡」（誤配・破損）、客の都合の返送料は客、セール品・使用品は不可、客の都合で何日まで返せるかの日数は無い。代引手数料は7段（330〜4,400円）。
- **見た目**：地 #fff・字 #303030（13.20）・灰の段 #555／#666／#858585／#a8a8a8／#afafaf／#e0e0e0・主のボタン #111／#000。彩りは CSS の赤（Tailwind の #b91c1c）だけで、色は品の写真に任せる。和文は書体の指定なしの sans-serif 300・字間 .02em・行間 1.4、数字と値段だけ Inter 600。段は 20（名前・値段・窓の題）・18・16・14・12・10px。動きは窓 .15s・帯 .3s、どちらも cubic-bezier(.4,0,.2,1)。prefers-reduced-motion は CSS に0か所。横送りは Swiper と slick の両方。
- **データ**：一覧・カートに BreadcrumbList。詳細は Product＋AggregateOffer（lowPrice だけ、availability InStock 1つ、XXL が品切れでも）＋BreadcrumbList。色・サイズごとの Offer・brand・gtin は無い。トップと案内は JSON-LD 0。
- **重さ**：PC top 28.97MB / list 6.25MB / item 10.80MB / cart 6.35MB / guide 7.91MB（SP 26.33 / 6.27 / 10.76 / 6.35 / 7.92MB）、解析タグを除く。トップは画像 22.8MB（バナー1枚 3.3MB の JPEG・2.3MB の PNG）。どのページも JS 4.3〜5.6MB：チャット（zopim 1.2MB）・gdxtag の main.js 1.06MB と widget.js 644KB・Yotpo 約1.1MB（レビュー0件の品でも）・promolayer 340KB を開く前から。トップはスタッフコーディネートの staff-start 1.97MB も。

### East Fork（https://eastfork.com/ ・2026-11-21 計測・器と台所の道具・米国ノースカロライナ州アッシュビル・Shopify の自前のテーマ（Tailwind）・USD）
- **位置づけ**：同じ形の器（The Mug・Everyday Bowl など）を15の釉薬の色で売り、4・8個の組（Pack Size）を値引きする。一覧（/collections/pottery）は80品。釉薬に「Core／Seasonal／Limited」の系統がある。
- **一覧**：PC 4列（1マス 360px・写真 323×323・余白 18px）、SP 2列。マスの境は 1px の黒の線、角丸・影なし。カードは 札（Best Seller #c7cbac・New #c8d6e8・Save 10% #ddd3c6、12px）→ 白地の品だけの写真 → **釉薬の丸を7つ（SP 5つ）と「+5」** → 名前 Quincy CF 18px・800 → 値段 18px（組は打ち消し線と「More pack sizes available」11px #666）。丸を押すとカードの写真だけその色に（PC 0.31秒・SP 0.23秒、移らない）。PC は指を乗せると2枚目の写真が opacity .15s と、右下に＋ 36×36（visibility）、SP は＋ 25×25 を常に。7・8枚目の場所に2列ぶんの読みもの「Made in Asheville」。40件ずつ、下まで送ると残り40件を足す。並べ替えの初期値は Featured。件数は同じ URL で「80 Products」と「83 Products」の2通りを見た（products.json は80）。
- **絞り込み**：PC は Filter で左に 358px の列（一覧は3列に）、SP は全画面の窓と下に「CLEAR ALL」「SHOW 80 PRODUCTS」。7群＝Color 22（22px の丸だけ・名前は読み上げのみ）・Collections 6・Price（$0〜$828）・Type 10・Finish 2・Pattern 3・Material 1。**選んだ瞬間に反映**（PC 0.81秒・SP 0.57秒）し、URL に ?filter.v.m.custom.colorway=…、残りの品に無い値は消える（Nocturne で Collections 6→2・Type 10→8）。80 → 40（Nocturne）→ 5（＋Mugs）。上に「Applied Filters」「Clear All」と札。**色の札は丸と × だけ**。色で絞るとカードの写真もその色。在庫ありで絞る項目は無い。
- **一覧の＋**：「+ Quick add The Mug」を押すと、PC はカードの中で写真の下から選ぶ面（色12・Single／4 Pack・数量・ADD TO CART 211×44）、SP は全画面の面。ボタンは選んだ色で塗る。
- **詳細のファーストビュー**（/products/everyday-bowl-pack）：PC はパンくず3段 y=163 → 左に 583×583 の写真2枚の横送り、右 x=888 幅532 に 名前 Quincy CF 36px／40px・700（y=221）→ $158 と打ち消し $176（#767676）と Shop Pay 4回払い → Pack Size（Single 86×32・4-Pack・8-Pack の丸い札、下に「Save 10%」「Save 15%」10px #ab614a）→「Color: Amaro」と系統の札 10px → 見本 34px（円 28px）を 46px 間隔 → − ＋ 53×53 とボタン 342×53（y=594〜647）→「Ships within 3-5 business days. • Return Policy • Shipping Policy」12px 太字 #767676。PC は最初の画面にボタンまで入る。SP はボタンが外で、購入の列を過ぎると下に固定の帯（名前・値段・色・組・ボタン 150×40、translate と opacity .4s cubic-bezier(.3,0,0,1)）。
- **ボタンの地＝選んだ釉薬の色**：style="--btn-bg:#ab614a;--btn-fg:#fff" を色ごとに持ち、background-color .2s で塗り替える。字の白・黒も色ごと：Amaro 白 4.63・Blue Ridge 黒 6.04・Black Mountain 白 16.10・Heron 黒 6.84・Longleaf 白 6.73・Nocturne 白 15.70（どれも 4.5 以上）。固定の帯・一覧の＋の面のボタンも同じ色。ホバーは color-mix で 80%。
- **見本と在庫**：品切れ（.oos）と「この組に無い」（.unavailable-in-pack）は **白 50% の丸と白 1.25px の斜線を重ね、CSS の order 9998 で列の最後へ**。title「Morel (Out of Stock)」。選ぶと 0.47秒でボタンの場所が「This pottery is out of stock, but we plan to make more soon.」・メールの欄・NOTIFY ME 532×41 に（入荷の時期なし）。「この組に無い」色を押すと単品の別ページへ移る（+2,951KB）。色ごと・組ごとの在庫数を HTML の variant-inventory に持つ（Nocturne 8-Pack は 3）が、残りわずかの印は出さない。色を押して 0.06〜0.27秒でボタンの色・値段・URL（?variant=、robots.txt は ?variant= を禁止）を替え、読み直さない。
- **最初に選ばれる色**：届いた HTML は在庫のある Amaro に checked を付けるのに、フォームの hidden の id は先頭の Eggshell / 4-Pack（品切れ）。JS が 1.84秒までに Eggshell に戻し、開くとボタンの代わりに入荷通知の欄が出ている。
- **組の値段**：4-Pack $158（打ち消し $176 ＝ 単品 $44 × 4、10.2%・Save 10%）、8-Pack $299（$352 ＝ $44 × 8、15.1%・Save 15%）。Single は別の商品で、札を押すとページを移り、パンくずは「Everyday Bowl Pack」のまま残る。
- **カートに入れる**：固定の帯のボタンを押すと 0.11秒で POST /cart/add.js、**0.64秒で右から 576px のドロワーが滑り出すが、0.92秒までは中身が空のカートの絵と「Nothing added yet.」**（SP は 1.14秒から）。ヘッダーは先に「Cart (1)」。帯のボタンは文字も disabled も変わらない（購入の列のボタンには「Adding...」・opacity .3 の状態がある）。ドロワーは role="dialog"・aria-modal="true"、焦点は色の radio に残る。行は写真 128×128・名前 20px・「Amaro / 4-Pack」・$158 と打ち消し $176・− ＋ 28×28・「QTY: 1」・REMOVE、「Add a Gift Message」、下に Subtotal と CONTINUE SHOPPING／CHECKOUT 251×41、「Shipping, taxes and discounts will be displayed in the checkout」。**送料の行も送料無料の残りも無い**。＋は 0.63秒で数、1.07秒で小計。CHECKOUT は寄付（$5／$10／$15）を開くボタン。/cart はトップの上にドロワーを開いた形で返る。
- **買う前の不安**：送料の金額は詳細・ドロワー・FAQ のどこにも無く、FAQ は「calculated based on shipping address and weight」。FAQ の1つ目は「Free Shipping on Orders $150+」で期間が 2026年5月14〜18日（終わった催し）。**発送は詳細で「3-5 business days」、FAQ で「10-14 business days」**。返品は到着から30日・返送料は客の負担・新品同様のみ、割れは1週間以内に写真でメール。店での受け取りは無い。ニュースレターの窓に「free shipping on your first order」。
- **データ**：詳細は ProductGroup に Product 30（InStock 14・OutOfStock 16、画面と一致）・variesBy color と size。AggregateRating は ratingValue・reviewCount が空の文字。shippingDetails・返品の値は無い。一覧に CollectionPage・BreadcrumbList・ItemList。画像の alt は色・形・縁まで（「a cool white color featuring iron speckles and an unglazed rim」）。
- **見た目**：地は白、線と字は黒、テーマの色は clay #f8f4ed／#f6eae3 と頭の帯 #635c38（Longleaf の釉薬の色）だけで、色は品と釉薬に任せる。書体は Galano Classic（文・題 58px 600）・Quincy CF（品の名前と値段）・Toma（手書きの大文字のボタン）。ロゴは scroll のたびに scrollY を見て 400〜2200px で1字ずつ器の絵に替わる（reduced motion を見ない）。
- **重さ**：PC で top 14.30MB・list 17.04MB・item 12.14MB・cart 13.97MB・guide 10.98MB（解析タグを除く）。どのページも JS 9.3〜9.7MB、うち購入手続きの先読み checkout-web 1,661KB（85本・2,637KB）、Swym（欲しいもの）の JS 375KB を3回（2つの置き場から）、Shopify Forms 745KB、Contentsquare 583KB。写真は webp と JPEG XL、一覧の img は全部 lazy。タグ込みで詳細 18.39MB（Google タグ 4,016KB）。

### Heath Ceramics（https://www.heathceramics.com/ ・2026-11-25 計測・器とタイルと台所の道具・米国カリフォルニア州サウサリート・Shopify の自前のテーマ（t/199、Web Components）・USD）
- **位置づけ**：1948年からの窯の直営。同じ形の器（Dinner Plate・Cereal Bowl など）を 4〜15 の釉薬で売り、釉薬を「Limited Edition」と「Core」の2段に分ける。ほかの作り手の道具（Weck の蓋・木のトング・Heath Flatware）も同じ店で売る。products.json は1,498品、色の選択肢を持つ品は少なく（2つ以上は95品）、釉薬ごとに別の商品にして見本でつなぐ。
- **一覧**（/collections/all-dinnerware、57品）：PC 3列（カード 354px・列の間 135px・行の間 54px）、SP 2列（174.5px・9px）。写真 354×356 の下に 1px #d1ccc6 の線（指を乗せると #52483d へ border-color .15s）。名前 BentonSans-Bold 14px → 値段 14px（釉薬で違っても1つ、Dinner Plate は「$58」）→ 線の名前 13px #9a8d81 → 18px の丸を6つと「+ 6 more」。**自分の窯の品にだけ写真の左に縦の「MADE BY HEATH」**（SVG 7×109・#b8b1aa・PC のみ。/cart のおすすめ12品では器3つだけに付き、Weck・木のトング・Heath Flatware には無い）。件数「57 PRODUCTS」10px 字間 0.8px。1・2・3 のページ送り。6・12枚ごとに 1333×600 の読みもの。上に種類の横送り（Bowls 17・Plates 21 と小さな数）。品切れの品は値段の場所に「Sold out」、名前に釉薬（「Coupe Dinner Bowl in Turmeric」）。
- **絞り込み**：「Filter ＋」152×38 で右から 700×880 の白い面（SP 全画面）、.25s ease-in-out。群は LINES 7・AVAILABILITY 2・PRICE（$0〜$618）・COLOR FAMILY 12（30px の丸だけ）。**チェックした瞬間に、面は開いたまま裏の一覧が替わる**（Out of stock で 57 → 17、PC 680ms・SP 601ms・読み直さない）。SP の「Apply Filters」は押す前に替わっている。上に条件の札と Clear All。**件数が品の数と合わない**（57品で In stock 276、White 71 products）。URL に sort_by=manual が付く（robots.txt が禁止する形）。並べ替え9つ、初期値 Featured。
- **詳細のファーストビュー**（/products/dinner-plate-1）：PC は左に写真 637×637（2枚を縦に積む）、右の列は sticky。Coupe Line（Schoolbook 18px 下線）→ h1 Schoolbook 36px（SP 24px）→ 値段 14px 太 → 3行の説明 → Color（Limited 3・Core 9、30px の丸を 43px ごと）と右に説明の面 327×216 #eae4dd → 数 118×48 と「Add to cart — $185」538×48（y=749、#52483d に #f7f0ea 7.91:1）→ SAFE SHIPPING・30 DAY RETURNS（y=912）。SP のボタンは y=1,062、下に固定の帯（数＋ボタン 114×48）。
- **釉薬の見本**：見本は a 要素で href は釉薬ごとの別の商品。**指を乗せると右の面が「その釉薬の名前・SKU・説明1〜2文・作る期間の1文」に替わり、離すと戻る**（値段・ボタンは替えない）。押すと 107〜201ms（SP 565〜622ms）で値段・ボタンの文言・写真・URL（pushState）・title を替え、読み直さない（最初の1回 +1,311KB）。期間の1文は釉薬ごとに違う（Indigo は「2026 Annual Edition のために作った」、Lunar Mist は「2027 Annual Edition で期間限定」、Skogmoss は「冬のコレクションで期間限定」、Core は「available year round」）。Limited の段の i は「These pieces are here for a limited time.」。SP は面が無く、名前の横の i で同じ説明。
- **値段**：Dinner Plate は Indigo $185・Lunar Mist $130・Skogmoss $119・Core 9つ $58。一覧のカードは $58 だけ、**/products/dinner-plate-1 を開くと variants の先頭の Indigo（$185・Limited）が選ばれる**。ボタンの文言に金額（「Add to cart — $58」）。
- **品切れ**：見本は opacity .5 と ×（押せる）。購入のボタンは「Sold Out」disabled #b8b1aa に #f7f0ea（1.88:1）。**SP の固定の帯のボタンは品切れでも #26211b の暗い地のまま**。入荷通知・次に焼く時期は無く、面は「available year round」のまま。
- **カートに入れる**：type=submit（flow.js が止まるので押していない）。cart.js は入れた後に右から 466px の引き出しを開く（SP は全幅）。カートの印で開いた空の引き出しは 159ms で動き出し 296ms で止まる、幕 rgba(0,0,0,.7) opacity .25s、Esc と幕で閉じる。空は「Your shopping cart is empty」だけ。数の変更は /cart/change で引き出し・カート・頭の数を差し替え、読み上げの領域あり。/cart は「My Cart (0)」とおすすめ12品。送料の行・送料無料の語は無い。
- **買う前の不安**：詳細の SAFE SHIPPING・30 DAY RETURNS から案内の該当の問いへ1手。**送料の金額はどこにも無く**「calculated at checkout」（UPS Ground、重さと届け先）。発送は 3-5 business days。**年末の締め切りを祝日ごとに3地域（East・West・California）と店の受け取り3店の日付で表に**（Christmas：East 12/11・West 12/15・California 12/18、Sausalito の受け取り 12/21）。ギフトの包装はしない理由を書く（三角の紙の詰め物 ExpandOS と包み紙が合わない）。割れは届いて5日以内に写真で。返品は30日、$200 を超える現金の返金は郵送の小切手。
- **データ**：JSON-LD は5ページとも0。パンくずは文字だけ（BentonSans-Bold 12px #d1ccc6、1.41:1）。詳細の写真の alt は表と裏で同じ。見本に aria-label「View Dinner Plate in Sand」と aria-current。
- **見た目**：地 #f7f0ea、頭の帯と h1 #26211b、本文と PC のボタン #52483d、注記 #9a8d81（2.86:1）、面 #eae4dd、線 #d1ccc6。角丸・影なし。書体は自前の woff2 6本 85KB（Schoolbook-Regular・BentonSans の4太さ・Grotesque MT Bold Extended）。動きは background-color .3s・border-color .15s ease-in-out・重ね .25s ease-in-out、cubic-bezier(.72,.16,.345,.875) が23回。prefers-reduced-motion 7か所。
- **重さ**：PC で top 21.30MB・list 16.95MB・item 16.47MB・cart 14.69MB・guide 14.84MB（SP 13.45〜16.05MB）。どのページも JS 10.6〜11.2MB、うち Freshchat（チャット）約3.8MB・UserWay（読み上げ補助）1.3MB・購入手続きの先読み 1.7MB・OneTrust 0.8MB。HTML は 0.8〜2.1MB（style 17本・約320KB を埋める）。詳細の画像は SP で 199KB。

### Schoolhouse（https://schoolhouse.com/ ・2026-11-29 計測・照明・金物・寝具・家具・米国オレゴン州ポートランド（2026-02-13 に Hudson Valley Lighting Group が買収）・Shopify の Dawn 15.4.1 を手直し・USD）
- **位置づけ**：照明・取っ手やフックなどの金物・寝具・ラグを1つの店で売る。金物は「仕上げ×長さ」を1つの商品の選択肢にし、寝具は「色×大きさ」。見た品は Edgecliff Pull（仕上げ7×長さ5のうち30通り、$36〜$104、全部在庫あり）と、品切れの確認に Stillwater Quilt（色5×大きさ3、15通りのうち5通りが品切れ）。
- **一覧**（/collections/all-hardware、78品・24品ずつ4ページ）：PC 4列（カード 257×365・間 8px）、SP 2列（178×278・間 4px）。写真 1:1・地 #efefef・327px の webp を lazy（22/24）。名前 Roboto 13px（SP 12px）→ 値段 16px → 20px の丸い見本（飾り：span で名前なし、押しても写真は替わらない）。値段は寸法・仕上げで違う品だけ幅（Somerset Pull「$24 - $44」）、セールは左上 55×25 の #911717 の札と打ち消し。名前のリンクに見えない「- go to product …」を足す。
- **絞り込み**：PC は左の列 260px に Availability・Category・Color/Finish・Size・Price。**Color/Finish は品ごとの仕上げ名でなく metafield の系統（Beige・Black・Brass / Gold・Nickel / Silver など15）で、Black で絞ると 1,341ms・64KB で「53 of 78 products」になり、カードの写真が -NB（真鍮）から -TB（黒）の写真に替わる**。見本の並びは替わらない。系統の値が空の32品が「null (32)」として項目に出る。Size は全長・径・高さの数が1つの欄に20以上。選んだ条件は丸い札と Remove all。並べ替えの初期値 Best selling、9つ。SP は右から全面の窓。
- **詳細のファーストビュー**：PC は左に縦の小さな写真 104px と大きな写真 615×615、右の列に名前（Sentinel 40px、y=279）・値段 18px（y=341）・Color の行（右に選んだ名前）と **64×64 の金属の地肌を撮った丸い見本**（間 24px、選ぶと外側 3px あけて 1px の輪 .1s）・長さのボタン 70〜79×36（y=669）・「In stock and ready to ship」・数量 142×47 とボタン 288×47 #3f7a4a（y=776）。SP はボタン y=1,135、固定の帯なし。パンくずなし。
- **仕上げ×長さと値段**：真鍮（Natural Brass）と黒が基準で、Oil Rubbed Bronze・Polished Nickel・Satin Copper・Satin Nickel は 4.5" $36→$38、6.5" $39→$41、8.5" $49→$52、10.5" $72→$76、12.5" $99→$104（+$2〜+$5）。長さを押すと 60〜322ms・13KB で値段・URL（?variant=）・SKU（SH104003→SH104005）・閉じた Specifications の全長と芯々（6.5" で 6.0"、8.5" で 8.0"）が替わり、写真は替わらない。長さのボタンの並びは 6.5" 8.5" 4.5" 10.5" 12.5"。
- **黒が2つ**：True Black（4.5〜8.5"、品番 -TB）と Black（10.5"・12.5"、-BK）の見本がほぼ同じ黒。8.5" のまま Black を押すと、値段が消え、6.5・8.5・4.5" が打ち消し線（#121212 の 60%）、314ms でボタンが「Currently unavailable」opacity .5（白字 2.05:1）、URL の variant が外れる。読み上げは「Variant sold out or unavailable」。SP では写真も真鍮のまま。
- **品切れ**（Stillwater Quilt）：Twin を打ち消し線で残して押せる。選ぶと在庫の行が「Sold out」、値段は残り（$299.00 USD の打ち消しと $239.20・20% OFF）、ボタンは同じ緑の「Notify me」。開いた時点は在庫のある Alder Green / Full/Queen。
- **カートに入れる**：ボタンは type=submit（flow.js が止まるので押していない）。ソースは cart-drawer。カートの印で開く空の引き出しは右から 400px、「Your cart is empty」・黒い Continue shopping・ログインの1行・Bestsellers の写真1枚。
- **買う前の不安**：詳細の開閉4つ（Product Details・Specifications・Shipping and Returns・Resources の PDF 3つ）。**送料の金額はどこにも無く**「calculated at checkout」、送り先は本土48州。送料無料は寝具だけ（オリーブの帯と寝具の詳細の「Free shipping」）。返品は発送日から30日・未使用・未取り付け、**返送料は /policies/refund-policy にだけ「注文額の18%を返金から引く」**、詳細は「Return shipping fee applies」、フッターの RETURNS（/pages/returns）は問い合わせの入力欄だけ。
- **データ**：詳細に ProductGroup の JSON-LD（hasVariant 30、Product ごとに gtin・sku・Offer の price と availability、variesBy なし）。JSON として読める。全ページに Organization（sameAs が空の文字列9つ）。写真の alt は17枚のうち1枚目だけ。
- **見た目**：地 #fff、字 #121212 と 75%（8.42:1）・68%、暗い帯 #2c2c2c、告知の赤 #911717（帯・セールの札）、オリーブ #42482e（2本目の帯）、カートの緑 #3f7a4a（白字 5.13:1）。書体は見出しと品名 Sentinel 400（PC 62・40・28px）、ほかは Roboto（16px 本文・字間 0.6px・行間 1.8）。角丸・影なし。動きは --duration-short .1s〜extended 3s の変数、写真の opacity .4s cubic-bezier(.25,.46,.45,.94)、帯の文の入れ替え .25s、prefers-reduced-motion は CSS に9か所。
- **重さ**：PC で top 12.35MB・list 11.67MB・item 15.47MB・cart 11.29MB・guide 11.03MB（SP 10.93〜14.17MB）。JS が毎ページ 9.3〜10.1MB（checkout-web 1.67MB・Rebuy 841KB・Zendesk 770＋436KB・Contentsquare 583KB）。詳細だけ Instagram のギャラリー（slpht.net）の写真が転送 2.26MB。一覧の画像は 380KB。

### Hawkins New York（https://www.hawkinsnewyork.com/ ・2026-12-03 計測・器・卓上の布・金物・寝具・米国ニューヨーク州ハドソン・Shopify の自前テーマ（schema_name HNY、Boost の絞り込み・Rebuy の引き出し・Redo の Checkout+）・USD）
- **位置づけ**：自社のデザインと他社の9ブランド（Fog Linen・Libeco など）を同じ一覧に並べる。卓上の布は1色＝1つの商品（Simple Linen Napkin は13色・13の URL・各 $22、20"×20" の1枚売り、Ivory と Flax が品切れ）。自社の品に印は無い（FAQ に「majority … designed by Hawkins New York」）。
- **一覧**（/collections/table-linens、162品）：PC 4列（カード 287×371・写真 1:1）、SP 2列。名前 Gotham Medium 16px（行間 19.2px）と値段 16px #3d4246 を1行に、その下に Gotham Light 16px の「Add to Cart +」（121×16、文字だけ）。新着は直径 60px の 1px #111 の丸に「NEW」10px を -13° 傾けて写真の左上。指を乗せると写真を data-img-alt の「卓に置いた写真」（-styled）へ入れ替える（transition なし）。540px の jpg を lazy（110枚中94）。48ずつ、下で自動で足して URL を ?page=4 に。件数「Showing 48 of 162 products.」は sr-only だけ。**名前に色が入らない**（「Dot Linen Napkin, Set of 4」が Flax と Navy で2枚、Green で絞ると「Simple Linen Napkin」が3枚同じ名前。alt には色がある）。
- **Quick Add**：「Add to Cart +」で写真の下半分に #f9f8f6 の小窓（display の切り替え、動きなし）。名前を大文字・字間 1.48px、「Color  Flax」、**同じ形の別の商品を色の丸として並べ**、枠だけの「ADD TO CART - $52」255×61。
- **絞り込み**：PC は題の左の 60px の丸（スライダーの絵）、SP は「Filter + Sort」の文字。左から 368px の窓に SORT 4（Newest・HNY Fave・Price 2つ）・CATEGORIES 6・BRAND 9・PRICE（2つの欄とつまみ）・COLOR 12（品の色名でなく color_family の系統、丸 14px）。Green を押して 0.63秒で 162 → 25品、URL に ?pf_t_color=color_family%3Agreen、窓は開いたまま（PC +1,327KB）。条件の札は無く、群ごとの Clear と Clear All。
- **詳細のファーストビュー**：PC は左に小窓 97px×5 と 600×600 の写真、右の列に名前 60px（y=235、2行）・星「16 Reviews」・値段 $22.00（y=458）・「Color: Olive」（y=528）と丸（y=571）・数量・「Add to Bag」447×50 #111（y=762）。SP は名前 30px（y=664）・値段 y=748・丸 y=860・ボタン y=1,051。SP の固定の帯は 211px（名前・Color Sky・「ADD TO BAG - $22.00」）を transform .3s で下から出すが、y=2,500 ではまだ隠れ、y=4,000 で出る。
- **色の丸**：23×23・間 15px（12で折り返し）。色は全ページで /pages/swatches を fetch して作る style（色の名前→値の辞書。店じゅうの色名を1か所で持つ）。選んだ丸は内側に白 4px＋外側 3px あけた 1px #111 の輪（29px）、押した直後は Bootstrap の青 3px も重なる。**PC で押すと別の商品のページへ読み直し（+1,051〜1,503KB）、SP は移らずに写真・「Color: Sky」・variant id・帯を替えるが URL は前の色のまま。** 品切れの Ivory・Flax は丸が同じ見た目（HTML に13色の available を持つのに）、選ぶとボタンが同じ黒の「OUT OF STOCK - NOTIFY ME」、時期なし。White の丸は PC #e7e7e7（1.24:1）、SP #fff（1.00:1）。
- **カートに入れる**（tools/flow.js で入れた。購入手続きには進まない）：押すとボタンが白地に黒字。674ms で右から 500px の引き出し（right .25s ease-in-out）が「Your cart is empty!」で開き、863ms で品の行、945ms に role=status「1 Sky Simple Linen Napkin added to cart.」（SP は全面、748ms → 988ms）。行は写真 90px・名前・− 1 ＋・$22.00（数2でも1つの値段）。**「You May Also Like」は同じナプキンのほかの6色**（各「ADD」218×40）。ギフトの一言のチェック、「Subtotal (1 item) $22.00」。主のボタンは黒い「Checkout+ | $24.98」（返品の保険 $2.98 込み）、下に枠だけの「Checkout without free returns」。＋で小計が $44.00 になるまで 1.43秒、その時点でボタンは $24.98 のまま、4秒後に $46.98。送料無料までの残りは引き出しに無い。
- **カートのページ**（/cart）：「Your Cart」60px の下に「Psst - add $155.00 to your cart to get shipping on us.」16px、金額だけ地 #f7e4d6（字 #111・15.31:1）。CHECKOUT は枠だけのボタン（Checkout+ はページには無い）。
- **買う前の不安**：送料は「$80 未満 $8／$199 までは注文額の10%／$199 以上無料」（FAQ。割引前の額で計算、家具・大きなラグは Surcharge $50〜$350）。全ページの頭に 40px の #8d0319 の帯「FREE GROUND SHIPPING FOR ORDERS $199+ | SOME EXCLUSIONS APPLY」。詳細の開閉「Shipping & Returns」（1手）に Standard 4–7 business days「$8.00–$18.99 or FREE SHIP $199+」の表と、Checkout+ $2.98／返送料は返金から引く。FAQ に「Why isn't all of your shipping free?」を1問立て、小さな店の事情として答える。返品は30日・未使用・元の箱、SALE・季節の飾り・ろうそくなどは返品不可。
- **データ**：ProductGroup（hasVariant 1、variesBy なし）に Offer $22.0・InStock・gtin12、AggregateRating 5.0／16（Okendo）。手書きの Product の JSON-LD 2つは改行入りで読めない。MerchantReturnPolicy は 30日・returnFees が空の文字列。詳細にパンくずなし（一覧・案内には BreadcrumbList）。写真の alt は1枚ずつ書き分ける（「Detailed view of simple linen napkin in olive」）。
- **見た目**：地 #fff、字 #111（18.88:1）・本文 #212529、ナビの上の段 #757575（4.61）、告知の帯 #8d0319、小窓と下の地 #f9f8f6、Psst #f7e4d6。書体は Gotham の Medium と Light（自前の woff2、235KB）だけで、題 60px（SP 30px）から印 10px まで。ボタンは大文字・字間 1.48px・角丸なし・影なし。動きはボタン .15s、引き出し .25s、SP の帯 .3s。prefers-reduced-motion はテーマの CSS に0か所。
- **重さ**：PC で top 17.91MB・list 16.21MB・item 15.10MB・cart 10.73MB・guide 12.39MB（SP 10.93〜17.90MB）。JS が毎ページ 9.2〜11.1MB（購入手続きの先読み 1.68MB・Rebuy 841KB・Forms 756KB・Redo 397KB）。トップは 1.63MB の HTML を2回。詳細の HTML 754KB は13色の商品の JSON を含む。写真は一覧 2.9MB・詳細 1.9MB。

### Tekla（https://teklafabrics.com/ ・2026-12-07 計測・寝具とタオルと寝間着・デンマーク コペンハーゲン・Next.js（App Router）＋Medusa の API＋Contentful の自前の作り・送り先 US／USD で表示）
- **位置づけ**：掛けカバーは1色＝1つの商品（Percale duvet cover は23色・23の URL）。1つの商品の中は寸法14（JSON-LD の ProductGroup に14の Product、値段 $230〜$455）。/cart は 404 で、カートは右の引き出しだけ。
- **一覧**（/bed/duvet-covers、34件）：PC 4列（340×425・4:5・間 16px）、SP 2列（171×214）。3枚目に 2×2 の部屋の写真の枠（右下に 48px の「+」）。カードは印（New・Bestseller 12px）・名前 14px・値段の幅「$230 - $455」・「23 colours」。**名前に色が無く、34件中24件が「Percale duvet cover・$230 - $455・23 colours」**。alt も同じ名前。指を乗せると寄りの2枚目（ラベルとボタンの接写）と ‹ ›（1枚に4枚）。「Showing 32 of 34 products」「Show more」。写真は avif 384w・lazy で計 565KB。
- **絞り込み**：「Filter」で右から 628px の窓（SP 全面）、後ろはぼかし。Sort 4・Colour 10（系統名を2列の四角）・Pattern 4・Fabric 5・Size 15（cm）・Price。選んでも一覧は替えず、**1.56秒でボタンを「View 9 products」に言い直し、札「Blue ×」をボタンの上に**。押すと 2.0秒で 34 → 9件、URL ?color=blue、入口は「Filter (1)」。
- **詳細のファーストビュー**：PC は左 678×848 の写真5枚、右の列にパンくず y=92・名前 18px/300 y=145 と値段の幅（同じ行の右端）・色の名前の行 y=212・見本3段 y=253/314/375・勧める寸法 y=509/569/629（行 60px）・View all sizes y=670・ボタン 452×44 #5c5c5c y=754・約束4行 y=806〜970（12px）。SP は写真 390×488 の下端 y=604 に 306×44 の「Select size」の帯を重ね、名前は y=703。帯は送ると vy=95 → 16（sticky）で画面の上に付き、押すと寸法の窓が下から。
- **見本**：Solid 12・Stripes 8・Checks 3 の段、写真 26×26 を 36×37 の a に、選んだ色に 1px #181818 の下線。**指を乗せると色の名前の行（「French Blue – Light dusty blue shade」）と大きな写真だけその色に替え、値段・寸法・URL は替えない**。離すと戻る。詳細は開いた時点で23色のページを ?_rsc= で先読み（1本約 390KB・計 9,049KB）。押すと別の商品のページへ。
- **寸法**：US では「Recommended sizes (in):」に Twin/Twin XL $360・Full/Queen $440・King/Cal King $455 の3行（国の名前）。残り11はインチ（55x79 $230 〜 102x87 $440）で「View all sizes」の 628px の窓（SP は窓の中の「View more sizes +」）。**行を押すと値段の幅 → $360、ボタン「Select size」→「Add to cart」、URL ?size=179x226、行の右端に 28px の − 1 ＋**。ボタンの地は選ぶ前も後も #5c5c5c。
- **カートに入れる**（入れるところまで。手続きには進まない）：ボタンは何も言わず、Medusa の POST /store/carts（74ms）→ POST line-items（715ms）→ GET（1,540ms）の後、2.01秒（SP 1.32秒）で右上に 376px のトースト「Added to cart!」と「See the cart」（toast-bounce-in .36s cubic-bezier(.22,1,.36,1)）。小計・送料は言わない。メルマガの窓（Klaviyo）が寸法の窓の上に出てボタンをふさいだ。
- **引き出し**：628px、**骨組み3組で開いて中身まで 2.72秒（SP 2.53秒）**。「Cart (1)」「You qualify for free shipping!」（ゲージなし）、行は写真 140×175・Colour・Size・Price（12px）・− 1 ＋・Move to wishlist。＋で約2.5秒後に小計 $720.00、行の「Price:」も $720.00 に。合計は Subtotal (incl. import duties)・Estimated shipping cost Free・Tax「To be determined」#707070・Duties「Included – No extra fees for import to the U.S.」、ボタン「Checkout ／ Estimated total: $360.00」。
- **買う前の不安**：ボタン直下の4行で0手：Estimated delivery: 10-12 December／Free shipping over $250 - all duties and tariffs included／Complimentary gift wrapping／Free exchanges／Need assistance?。案内（/shipping-and-returns）に US の FedEx Standard 15 USD・Express 35 USD、年末の締め切り（12:00 CET：Denmark 12/22・Express Nordic/EU 12/21・Express outside EU 12/18・Economy EU 12/17・Economy outside EU 12/16）、返品・交換は30日（交換は送料無料、返品はラベル代を返金から引く、11/4〜12/25 の注文は 1/31 まで）。
- **データ**：ProductGroup（productGroupID PD-HS・variesBy size）に14の Product、各 Offer に値段・USD・InStock・url ?size=。BreadcrumbList あり。AggregateRating・MerchantReturnPolicy なし。詳細の写真5枚の alt は空、見本の写真は色の名前。
- **見た目**：地 #f6f6f6、字 #181818（16.43:1）、ボタン #5c5c5c に白字（6.69:1）、補足 #707070（4.58:1）、線 #ececec・#e3e3e3、押せない − #c4c4c4。色相0。書体は unica77（自前の woff2、300 と 400、142KB）で題 32px から印 12px・規約 10px まで太さ 300。動きは .15s cubic-bezier(.4,0,.2,1)・開閉 .3s ease-out・トースト .36s。prefers-reduced-motion は3か所。
- **重さ**：PC で top 11.72MB（1080p の動画 5,957KB）・list 5.50MB・item 14.25MB（RSC の先読み 9,049KB）・guide 4.61MB（SP 4.39〜12.56MB）。毎ページ gtm.js 692KB・同意の otBannerSdk.js 510KB・Nosto・Klaviyo。

### Labour and Wait（https://labourandwait.co.uk/ ・2026-12-11 計測・掃除と台所の道具・食品・浴室・服・文具など生活道具の店・英国ロンドン（店4か所）・Shopify の自前のテーマ（schema_name「Labour and Wait」、theme_store_id null）・GBP）
- **位置づけ**：products.json で 651 品・10の売り場（Household・Kitchen・Larder・Bathroom・Outdoor・Clothing・Accessories・Stationery・Hobbies・Books）と Old Town の服。選択肢（Colour など）を持つ品は 120、Colour の選択肢は 30。色違いを別の商品にする品もある（Hurricane Lamp Red／Olive、Enamel Lampshade Black・Green・Grey）。
- **売り場の色**：CSS の変数 --color-highlight を売り場の一覧のページでだけ替え、値段・左の売り場名と後ろの点（.35rem、opacity .12s）・カードの＋（23px）がその色になる（Household #704b09・Kitchen #bb021e・Larder #d7b3a3・Bathroom #0895a4・Outdoor #006730・Clothing #626768・Accessories #0d2682・Stationery #ff6927・Hobbies #ddb510・Books #673366）。詳細・カート・案内は初期値の #272324。**紙 #ECEDEA の上の比は Larder 1.64・Hobbies 1.67・Stationery 2.45・Bathroom 3.06 で、4色が値段の字として足りない**。
- **一覧**（/collections/household、155品）：PC 3列（278×403、写真 278×278・角丸 15.44px・地 #CBCDC4、間 30.88px）、SP 2列（173×291、間 14.39px）。カードは写真・名前（Gill Sans MT Display Bold 15.44px・大文字・字間 3.24px）・＋・「Price ……… £90.00」の点線の値段だけ。名前の行に min-height 7ch で値段の行の高さをそろえる。＋は選択肢の無い在庫ありの品だけ（12枚中9枚）。**品切れ（Screwdriver Set）は＋が消えるだけで札は無い**。件数「155 products」は HTML にあるが隠す。並べ替えは無い（robots.txt が sort_by を禁止）。12枚ずつ下へ行くと読み足す（infinite-scroll）。
- **絞り込み**：「FILTER +」（PC 116×40・SP 361×44）を押すと、同じ行に丸い札（枠 1px・大文字・字間 .21rem）が1行で横に流れる。項目は小分け1つで札16（Tools 42・Cleaning 37 …）。**押すとすぐ読み直し（2.56秒、?filter.p.m.filter.subcategory=Lighting、12→8枚）、適用のボタンも窓も無い**。札の件数「(8 products)」は読み上げだけ。
- **詳細のファーストビュー**：PC は左 586×586 の写真（この品は1枚）、右の列に名前 y=281・値段 y=325・色の select y=355（278×35、枠 #777472、角丸 7.72px）・**ADD TO BAG の丸 100×100 y=421**。SP は写真 361×361、名前 y=483、ボタン 94×94 y=628〜722 で、**PC も SP も最初の画面にボタンまで入る**。数量は visually-hidden で選べない。
- **色と在庫**：select の中で品切れの色（Bright Green、在庫0）に印は無い。選ぶとボタンが同じ丸の枠だけの「NOTIFY ME」になり、上に「OUT OF STOCK」と斜体の1文。?variant= に replaceState し、同じ URL を fetch して在庫の表だけ .32s で差し替える（8.06秒・+391KB）。写真は替わらない。
- **店ごとの在庫**：詳細の下に「SHOP AVAILABILITY」を開いた状態で、Covent Garden・Marylebone・Shoreditch・Workroom の4行。字は Sold Out／Low／Good（見た4品で 0／1〜2／5以上）、右に 10px の red・orange・green の点。数は出さない。下に「確実なのはネットで買って店で受け取ること」の1文。
- **カートに入れる**（ソースで確認。agents.md が台本での買い物の操作を禁じるので押していない）：/cart/add.js へ fetch、ページは移らない。**600ms 後に同じ丸を ADDED の輪（地を抜いて枠 .2rem）にし、4,000ms で戻す**。頭のかごの数に cartFill 1.8s。ドロワー・トーストは無い。入れた数が在庫と同じになると SOLD OUT。カートの画面に送料・送料無料までの残りは無い。
- **買う前の不安**：詳細に送料・返品の字は無い。頭の INFORMATION（1手）の10の段（大文字の名前＋斜体の問い「Changed your mind?」）。英国本土の送料は注文額で7段：£29.99 まで £7.00・£49.99 まで £6・£74.99 まで £5・£99.99 まで £4・£124.99 まで £3・£149.99 まで £2・£150 から無料、1mを超える品は £20.00 の加算で無料にならない。返品は14日、11月18日からの購入は1月14日まで。
- **データ**：詳細に Product・Brand と色ごとの Offer 4つ（OutOfStock を含む、?variant= の URL）。shippingDetails・hasMerchantReturnPolicy・BreadcrumbList は無い。トップと一覧は h1〜h3 が無い。
- **見た目**：PC は外枠 #474442 の上に紙 #ECEDEA（角丸 2rem）を左右 72px あけて置く。字 #272324（13.21:1）。書体は Gill Sans MT の Medium と Display Bold（自前の woff2 2本 132KB）で、名前・値段・見出し・ボタンを全部 1rem（calc(14px + 0.1dvw)＝15.44px）にし、太さ・大文字・字間（.21rem と .0625rem）で分ける。動きは opacity の .12s・.18s・.32s・.8s（ease-in-out）とボタンの 240ms。
- **重さ**：PC で top 6.32MB・list 5.94MB・item 5.15MB・cart（空）4.81MB・guide 5.03MB（SP 4.82〜6.19MB）。どのページも JS が 4.48〜4.67MB で、Shopify の checkout-web の1本 1,693KB が空のカートにも載る。テーマ自前の JS は約 115KB、一覧の写真は 643KB。

### 釜浅商店（https://kama-asa.co.jp/ ・2026-12-14 計測・包丁と料理道具・日本 東京・合羽橋（パリ・ブルックリンにも店）・Shopify の Focal 10.1.1 に自前の custom-*.css 13本・JPY。米国からは /ja-us/ へ 302 で送られて USD になるので ?country=JP を付けて計測）
- **位置づけ**：包丁 75品・料理道具 216品。左利きは別の商品（包丁の一覧の 75品のうち 10）。寸法は1つの商品の選択肢（V金1号 牛刀：180〜300mm の5つ、¥16,720〜¥29,480）。自社の品に ORIGINAL の丸（48px）。
- **一覧**（/collections/houcho-all）：PC 4列 224×350・SP 2列 174×291。カードは白・角丸 15px・影 0 0 5px rgba(0,0,0,.3)。写真（正方形、幅300 の webp・lazy）→ 左上に利き手の札（#c7c7c7 の丸・手の絵＋「右／左」12px 太字、#383838 で 6.94:1、両刃は札なし）→ 右上に ORIGINAL → 名前 12px 太字 → 値段 13px（寸法が複数なら「より」）→ GIFT WRAPPING（#888 に白 12px、3.54:1）→ 売り切れ（枠 1px）。品切れも消さずに並べる（1ページ目 24枚中5枚）。並べ替えの初期は「アルファベット順, A-Z」。1ページ 24枚・4ページの番号送り。
- **絞り込み**：10項目の開閉（種類・用途・**何本目の包丁？（最初の1本 18・2本目におすすめ 11・こだわり・専用包丁 43）**・**手入れのしやすさ（錆びにくい・扱いやすい 54・しっかり手入れして育てる 18）**・利き手（両 28・右 36・左 10）・刃の造り・価格・産地・ステンレス・鋼）。**押すとすぐ 75→18 製品（PC 0.44秒・SP 0.41秒）、読み直さず URL に ?filter.p.m.custom.level=**。0件の選択肢も (0) で残す。SP は上の固定の帯「フィルター｜並び替え」（y=168・52px）から左の引き出し（347px）、下に固定の「結果を見る」（押すと閉じるだけ）、頭に「フィルター ①」「全てをクリアする」、閉じると帯の「フィルター」に点。SP で引き出しを開いて約9秒でメルマガの窓がかぶり、選択肢を押せなくなる。
- **詳細のファーストビュー**（/products/fujitake-v1-gyuto）：白い面（1200px・角丸 15・影、地は白）の左に写真 490×490（7枚・小窓 106px）、右に名前 y=346（27px・字間 1.89px）・値段 y=387（16px、税込の字なし）・寸法 y=491・数 y=632・銘入れの注意3段落・銘入れの2つの欄・**カートに入れる y=1151（画面 900px の外）**。SP は名前 y=689、ボタン y=1536。固定の帯は PC が頭の下 88px（写真・名前・値段・215×48 のボタン）、SP が下 76px、.25s。
- **寸法と在庫**：寸法のボタン 94×48（内側 7px 20px・角丸 10px・枠 1px #383838）、選んだら #383838 に白。**品切れ（210mm）は字 .5 と右下がりの 1px #e1e1e1 の線で残して押せる。押すと 0.13秒で値段 ¥17,600・「売り切れ」の札・写真がその寸法の写真・ボタンが #efefef の「売り切れ」（disabled）・下に「売り切れ品の再入荷通知を受け取る」、URL に ?variant=**。HTML に「こちらのサイズは店舗限定販売です。下記フォームよりお問い合わせください。」の段落も持つ（この品では隠れたまま）。
- **銘入れ（無料・包丁だけ）**：購入の列の中に、注意3段落（日時指定不可・入れた字のまま・キャンセル返品不可）→ 必須の select「銘入れ場所」6行（選択してください・なし・A 英語筆記体・B 漢字 or カタカナ or 英語筆記体・C・D、日英2言語）→ 1行の文字の欄（maxlength なし・字数の表示なし）。字数の決まり（刃 A/C：筆記体 20字、ツバ B/D：漢字カナ 3字／筆記体 5字）と A〜D の写真は 2,000px 以上下の説明の中。発送は1週間〜10日後、年内は 12/22 8:00 まで。
- **売り場の色**：包丁＝淡い地 #dae1e2（トップのタブ #dfe3e3、一覧の頭 #dce5ea）と濃い段 #99abb8、料理道具＝#eae4d2 と #a28f74。**トップのタブ（628×81・角丸 15 15 0 0）→ 詳細の説明の地（.product-content__wrapper.-houcho／-tool）→ 濃い段 → チェックの印の SVG まで売り場ごとに替える**。濃い段に白い字は 2.37・3.13 で足りない。字・ボタンは全部 #383838（白の上 11.73）。
- **詳細の下**：POINT 01〜03 の白い面 → 種類・用途・材質・産地の4行それぞれに「同じ商品を見る」（一覧の絞り込みへ）→ スペック（刃の持続性・研ぎやすさの 1〜5 の目盛り、**画像で字が無い**）→ 商品詳細（寸法ごとに「180mm:全長300mm／刃渡り180mm」、重さ 166〜270g）→ 銘入れについて → レビュー（Judge.me、0件）→ よくあるご質問3つ（研ぎ直しの案内）。
- **カートに入れる**（ソースで確認。flow.js が type=submit で止めた）：cartType "drawer"。右から幅 89vw・max-width 400px、transform .6s cubic-bezier(.75,0,.175,1)、後ろの黒 .3。空は「カート内に商品がありません」「商品をさがす」と注文メモ。カートのページは #efefef の地に白い面。送料・送料無料までの残りの部品はどこにも無い。
- **買う前の不安**：送料は国内一律 1,210円（送料無料の額なし）、代引き手数料 330〜1,100円の4段。2〜4営業日で発送・発送から1〜4日、署名と対面で渡す。返品は到着5日以内・自己都合は返送費と再送費を負担・銘入れは不可。**詳細とカートに送料の字は無く、フッターの「配送・送料について」で1手（ご利用ガイドからは「こちら」で2手）**。年末の締め切りはお知らせの帯（3件を回す）の Learn more の窓。
- **データ**：詳細に Product・寸法ごとの Offer 5（OutOfStock を含む、JPY、sku は JAN）・Brand・BreadcrumbList。aggregateRating・shippingDetails・hasMerchantReturnPolicy は無い。一覧に h1 が無い。alt の無い画像は 0。
- **見た目**：見出し・ボタン・札は Noto Sans Japanese（Shopify の CDN、太さ 400 の woff2 1本 2,021KB。700 は合成）、本文は端末の游ゴシック 16px／行間 29px。字間は大きさごとの変数（27px は 1.89px＝.07em、13px は .65px）。英字の章の題 21px・字間 4.2px の横に日本語 15px。動きは引き出し .6s、帯 .25s、開閉 .2s、ホバー .3s、写真の画面は4秒ごと。
- **重さ**：PC で top 20.65MB・list 11.13MB・item 14.76MB・cart（空）10.50MB・guide 11.10MB（SP 10.07〜16.78MB）。どのページも JS 6.1〜8.8MB・和文フォント 2.02MB・HTML 1.6〜1.9MB（Globo Form Builder の設定 約1MB をインラインで）、checkout-web の JS 1,695KB が空のカートにも載る。一覧の写真は 717KB。トップは Instagram の写真が約 4.6MB。

### 能作 公式オンラインショップ（https://www.shopnousaku.com/ ・2026-12-18 計測・錫と真鍮の器・酒器・花器・日本 富山県高岡市・makeshop（GigaPlus）に自前のテンプレートと CSS）
- **位置づけ**：錫100%の器が中心の贈り物の店。売り場は酒器6・テーブルウェア6・インテリア7・コラボ12、ほかにセット商品3・ギフトシーン11・価格帯6の入口。大きさ（S・M・L）・2ヶセット・桐箱入は別の商品。名入れできる品は名前の頭に「名入れ可｜」（カップ・タンブラーの1ページ目48件中31件）。
- **一覧**（/view/category/cup_tumbler）：PC 4列 251px（写真 251×313＝4:5・列の間 25px・行 436px）、SP 2列 193px（写真 193×239・列の間 5px）。カードは写真・名前（PC 14px／SP 11px・300・#444）・値段（14px／11px・#000「16,500円（税込）」）だけ。「SOLD OUT」は写真の右上に #B5B5B5 の地に白 13px（2.05:1）、写真は薄くしない（KAGO で48枚中2枚）。alt は48枚とも空・lazy は0。件数「48件 / 66件」12px #999（2.85:1）、1ページ48件で数字のページ送り（SP で 3.66秒・+868KB の読み直し）。**絞り込みは無い**。並べ替えは文字リンク4つ（価格の低い順・高い順・おすすめ順・新着順、12px #777）で、選んだ並びに印が無い。押すとページごと読み直し（SP 3.14秒）。
- **詳細のファーストビュー**（/view/item/000000000067 名入れ可｜kubile - S）：PC は左に写真 680×850（4枚・slick の fade・sticky）、右の列 x=891・幅365 に 名入れ可の札 → 名前（Noto Serif JP 300・30px・y=167）→ 値段（26px・字間 2.6px「7,700 円（税込）」＋ポイント 12px）→ 数量 50×50 → **カートに入れる 292×58 #555（7.46:1）y=345** → SNSやメールで贈る（AnyGift）292×32 → 名入れ注文はこちら（1,100円／個）292×83 #888 → **ラッピング（必須）の select 365×50 y=631**。SP は名前 y=641・ボタン 169×46 y=727（画面の中）・select y=959。選ぶ欄がボタンの下にある。
- **包装の選択（必須の select と条件の行）**：ラッピング6択（なし・包装のみ・包装紙とリボン・内のし・外のし＝無料、錫チャーム +550円）。選んだ物に合わせて data-condition で次の行を出す：包装のみ→包装紙の色2択、リボン→包装紙×リボンの色4択、内のし・外のし→包装紙の色2択＋表書き・水引13択（十本結び切り4・蝶結び7・法事用3）、チャーム→種類6択（シルバー／ゴールド×梅結び・ダリア・季節限定）。熨斗の名前（textarea 最大60字・2行、連名は「・」）と表書き（その他、20字）の欄は、どれを選んでもいつも出ている。
- **選択肢の窓**：条件の行（365×51・枠 #E0E0E0・角丸 4px・右に「選択してください ＞」#888）を押すと、窓 600×590（SP 351）・角丸 12px・影 0 10px 30px rgba(0,0,0,.2)・下敷き rgba(0,0,0,.4) が fadeIn 150ms。選択肢は 576×76・角丸 8px・**写真 50×50 と「包装紙シルバー×リボンレッド」**。選ぶと閉じて、行に写真と名前が入る。role なし・Esc で閉じない・後ろは body を position:fixed で止める。店の JS が makeshop のボタンの列を 500ms 後に「行＋窓」へ組み替える。
- **値段の言い直し**：錫チャームを選ぶと名前の下の値段が 7,700 → 8,250 円（何を足したかの言葉は無い）。
- **名入れ**：別の商品「名入れ代 1,100円」をカートに足す。1か所・最大2行・レーザー・側面だけ、書体は明朝・ゴシック・行書・筆記体の4つ（縦横の見本写真11枚）、！？☆♡は不可、名入れした品は返品・キャンセル不可。
- **未選択で押す**：「ラッピング（※原則、商品ごとに個別包装です）を選択してください。」の窓（幅500・OK）。欄の近くには何も出ない。
- **カートに入れる**：ページは移らず、PC 339ms・SP 352ms で真ん中に 600×156（SP 312×219）の窓「商品がカートに追加されました。」＋買い物を続ける 220×51 #707070／カートを見る #330000（13px 700）。jQuery の fadeIn。何を・いくつ・合計は言わない。ヘッダーに 16px の丸 #F23E0C の数。焦点はボタンのまま。
- **カート**（/view/cart）：4列の表（商品情報・価格（税込）・数量・小計、見出し #F6F6F6）。選択肢を全部の行で書き、**使わなかった熨斗の名前・表書きの行が空の灰色の帯で残る**。数量の欄と「更新」（押すまで替わらない）。「あと<span>￥3,300</span>で送料無料になります」（金額だけ #F56943、3.01:1）。商品合計の帯 #F2EFEB（送料の行なし）。買い物を続ける #707070 ／ ご購入手続きへ進む #B48C0F（白の字 3.13:1）、どちらも 320×68。空は「カートに商品はありません」だけ。
- **買う前の不安**：全ページの頭の帯（PC 11px・SP 9px）に「11,000円以上　全国送料無料／平日14:00までのご注文で当日発送可能」（0手）。全ページの下に**発送の休業日の暦2か月**（休業日 #EEE・今日 #EEE7D3。12/29〜1/3 と土日・祝日）と送料・支払いの要約。送料の額（1,100円・北海道 1,540・沖縄 1,760・代引 330・後払い 440）と返品（届いて7日・不良だけ・名入れ不可）はご利用ガイドだけ（1手）。届く日はどこにも出ない（ガイドに「初めは3営業日後、最短で翌日」）。ガイドの手順の文（「買い物カゴのページへ移動」「修正ボタン」）が実際の画面（窓・「更新」）と違う。
- **データ**：詳細に Product の JSON-LD が2つ（1つ目に gtin と Offer、availability・brand なし。2つ目は説明が店の説明）。BreadcrumbList・AggregateRating なし。トップの h1 が空。
- **見た目**：見出し Noto Serif JP 300（名前 30px・一覧の題 26px 字間 .1em）、本文とボタン Noto Sans JP 300（本文 14px・SP 13.52px）。select の中だけ Arial。色は黒・#444・#555 と灰の段、色は4か所（カートの数 #F23E0C・送料の残り #F56943・手続きの金 #B48C0F・必須 #E02020）。トップの写真は Splide の fade・2,000ms・cubic-bezier(.81,.09,.89,.84)・4秒ごと。reduced-motion の対応なし。
- **重さ**：PC で top 6.59MB・list 6.77MB・item 8.79MB・cart（空）4.07MB・guide 4.75MB（SP 3.97〜8.61MB）。詳細の JS 4.87MB のうち AnyGift の store.js 1,547KB・Stripe 1,238KB、どのページも u-komi 584KB・ZenClerk 583KB・Amazon Pay 354KB・和文2書体の woff2 1.3〜1.7MB。jQuery を2つ（3.5.1・3.7.1）。トップの inspect は FAIL 5 / WARN 11（本文 13px・SP 12px、枠線 47）。

### IKEUCHI ORGANIC 公式通販（https://www.ikeuchi.org/ ・2026-12-22 計測・オーガニックコットンのタオル・寝具・ベビー・日本 愛媛県今治市・futureshop にブランドサイトの WordPress。海外から開くと WorldShopping の窓と帯が全ページに出るので、worldshopping と shutto の通信を止めて計測）
- **位置づけ**：タオルの品番（オーガニック120・330・520・732・960・エアー…）を厚み・肌触り・吸水で選ばせる店。売り場 /c/bath/gr20（バスタオル）は18件。品の受賞（オーガニック120 の 2024 グッドデザイン賞）は詳細の章にある。
- **一覧**（/c/bath/gr20）：PC 3列 240px（写真 238×238＝1:1・列の間 15px・カード 444px）、SP 2列 171px（写真 169×169・列の間 6px）。カードは写真・一言＋名前（AXISラウンド 50 コンデンス L 16px）・値段（Gidole 15px #959595、3.00:1）・「カートに入れる」か「詳細を見る」（色で値段が違う品）・**札を同じ順で4つ：厚み（薄手・中厚手・厚手）→ 大きさ（大判・コンパクト）→ 肌触り（しっかり・やわらか）→ 吸水（吸水性・乾きやすい）**、2行目に eギフト。札は 11px 700・白・地 #ADA485（2.49:1）・高さ 22px。件数「18 件中 1 - 18 件表示」、並べ替えは字のリンク4つ（初期値 おすすめ順）、1ページ。**格子は読み物（特徴・人気ランキング・サイズから選ぶ・肌触り・用途から選ぶ・シリーズ別）の後ろの PC y=13,942・SP y=16,062**。目次の4つ（374×50）に格子への飛び先は無い。カードの写真の alt は空、遅延は data-layzr（141枚）。
- **絞り込み**：PC は左の列の「商品を探す」180×40 #262626、SP は 348×42。真ん中の窓（SP 338幅、248〜282ms）に キーワード・価格・並び順・カテゴリ8・色15（「ホワイト」は ホワイト・ホワイトショコラ・ナチュラル をまとめた値）・サイズ5・**厚み3・肌触り4・吸水性・乾きやすさ3**・在庫なしを表示しない。下に固定の黒い帯に「絞り込み」。押すまで反映せず、GET /p/search?tag=…（SP 7.48秒・+4.75MB、PC 6.15秒・+6.34MB）。結果は「バスタオル 薄手 乾きやすい商品一覧」「4件中 1-4件表示」で、読み物なしに格子が y≈428 に来る。
- **一覧から入れる窓**：色が2つ以上で値段が1つの品は、カードの「カートに入れる」で 1000×480 の窓（後ろ rgba(0,0,0,.7)、PC 1.29秒・SP 1.37秒）。中は詳細と同じ色の行（写真 64×64・色名・「在庫切れ」「残りわずか」・ボタン 150×41・ハート）。ページは移らない。
- **詳細のファーストビュー**（/c/bath/gr20/og120-BT）：最初の画面は名前 h1 30px（y=267）・一言・説明の文（15px・行 30px）・写真 619×413。**購入の列は2つ目の h1 y=1,128、値段 y=1,285、色の行 y=1,444〜（SP 値段 y=2,477・行 y=2,642）**。補うのは position:fixed の小箱：PC 右上 260×160（x=1160 y=167）に名前・「¥ 5280 税込」・カートに入れる 220×42、SP は下 260×42。押すと a[href="#cartArea"] で 1.55〜1.59秒で列へ。小箱の値段は「,」も「〜」も無く、列の「¥ 5,280 税込 〜」と書き方が違う。写真は 500×500 と小さな写真 56×56 が11枚、小さな写真の下に色の名前。
- **色の行**：行 400×77（品切れ 101）。左から 64×64 の色の写真・色名 15px・値段とボタン（150×43）・ハート。**色ごとに値段が違う：ホワイト ¥5,280・アイボリー／ライトピンク／ミント／グレイ ¥5,720・ネイビー ¥6,160**。品切れ（ホワイト・アイボリー）も上の順のまま残し、ボタンを白地・枠の「再入荷お知らせ」に、下に「在庫切れ」12px。色を選ぶ操作は無く、行のボタンがそのまま入れる。数量の欄は無い。色の写真を押しても大きな写真は替わらない。
- **カートに入れる**：/p/cart へ移る（URL /cart まで PC 6.24秒、カートの描画まで SP 8.1秒・+9.0MB、PC 7.96秒・+6.4MB）。ヘッダーの数 0→1。
- **カート**：品の行 700×190（数量は select 1〜9・10+）、その下に右寄せ 16px「あと ¥ 5,280 で 送料無料 です。」（色・ゲージなし）、右に合計の面 240×557 #F7F7F7（送料の行は無い）。**下に「ついでにお買い上げされる商品はありませんか？」の値段帯4枚：¥1,000未満・¥1,000台・¥2,000台・¥3,000台の商品**。「カートに入った状態では、商品の在庫は確保されていません。」
- **買う前の不安**：頭の黒い帯「年内の出荷は、12/24(木）のご注文まで」（0手）。送料無料 ¥11,000 以上（一配送先、北海道・沖縄は 541円）・宅配便 880円・北海道／沖縄 1,320円・ネコポス 310円・レターパックライト 430円は案内のページ（2手）。**7日間返品保証：会員だけ・受け取りから7日・使用後の返品もOK（おひとり様1回）・送料は客**。届く日の日付はどこにも無い。
- **データ**：詳細に ProductGroup（brand・aggregateRating 5.00／12件・variesBy color・hasVariant 6）、色ごとに price と availability が画面と一致。variant の image は 100px。送料・返品の値は無い。BreadcrumbList の1つ目の @id が URL の2重。
- **見た目**：字 #262626・面 #F7F7F7・線 #CCCCCC・印 #ACA279（94回）。見出しは AXISラウンド 50 コンデンス L（font.realtype.jp の script 133KB）、値段は Gidole（woff2 52KB）、本文は 游ゴシック体 Medium 15px 500・字間 .075em・行 27px（SP は html 2.666vw で 15.6px）。ボタンは #262626 に矢印の SVG を背景で置き、ホバーで background-position を 0.3s（88回）。PC だけ指を追う 20px の丸（#cursor、margin・top・left 0.2s cubic-bezier(.215,.61,.355,1)）。reduced-motion の対応なし。
- **重さ**：PC で top 22.54MB・list 10.51MB・item 12.86MB・cart（空）7.51MB・guide 5.95MB（SP もほぼ同じ。WorldShopping ありでは 24.51／12.57／14.91／9.50MB）。詳細の JS 5.86MB（AnyGift の store.js 1,550KB・Stripe 1,250KB・webstore.js 703KB・チャット 1.1MB・GTM 2.47MB）。main.css 629KB を2回（@import から）、slick と ScrollTrigger も2か所から読む。画像の URL は使う大きさごと（行 w=100・一覧 w=400・詳細 w=800、一部 JPEG XL）。トップの inspect は FAIL 1 / WARN 15。

### マルヒロオンラインショップ（https://store.hasamiyaki.jp/ ・2026-12-26 計測・波佐見焼の器（HASAMI・BARBAR ほか）・日本 長崎県波佐見町・MakeShop に自前のテーマ、ガイドは同じホストの WordPress）
- **位置づけ**：同じ形を9〜12色で売る器（SEASON 01 ブロックマグ ビッグ 9色・2,640円）と、コラボ・ストア限定の色を別の商品（【ストア限定】【数量限定】を名前に入れる）にして並べる店。色は1つの商品の select（KINTO と同じ側）。
- **組み方**：PC は中身を 900px の1列（シェル 950px＝clamp(12px, .833vw, 16px) × 79.17、1920px で 1,267px へ広がる）。右下に固定のボタン 112×145（HOME・ALL ITEM・CART・CATEGORY、1px #040000・角 8.4px）。SP は上 390×40 と下 390×52 の黒い帯（HOME・よみもの・ALL ITEM・CART・CATEGORY）を固定。
- **一覧**（/view/category/mug、29件）：PC 4列 216×216・隙間 12px、SP 2列 164px。頭に1px の黒枠の「マグ・カップ・ソーサー / 人気アイテム」198px×3枚（格子にも同じ品がもう一度出る）。カードは 写真（左下にブランド 8.4px #666、右上に白い丸のハート 25px）→ 名前 見出ゴ 12px／18px → 値段 #f00 11px → 「〇在庫あり」12px（29枚中1枚）。品切れは写真の左上に黄緑 #d4ff06 の「SOLD OUT」でカードは残す。件数「検索結果 29件」11px、「« 前へ 1 次へ »」。絞り込みは無く、ナビの アイテム14・カテゴリ7・価格帯・ギフト8場面で入る。並べ替え select 148×36（おすすめ順・新着順・価格低い順・価格高い順・商品名）は読み直し 4.55秒、人気アイテムの3枚は先頭に残る。
- **詳細のファーストビュー**（/view/item/000000000017）：PC は左に写真 447×447（29枚、1枚目は9色を積んだ写真）、右の列 x=748・幅 422 に ブランド 8px → 名前 16px（y=307）→ ￥2,640（税込）16px → 色・柄 select 230×36（y=449）→ ■ラッピング（必須）220×50（y=527）→ 数量 → カートに入れる 422×42 #f00・白字 12px（y=687、最初の画面に入る）。SP は写真 390×390 の下で名前 y=765、ボタン y=1,145、固定の購入ボタンは無い。購入の列の後に所属のパンくず14行（PC）、説明のタブは y=1,226。
- **色**：select に9色の名前。選んでも写真・URL・値段は替わらない。select に品切れの印は無い（今日は9色とも在庫あり）。JSON-LD の9つの Product は全部 InStock・同じ1枚目の画像。
- **包みの段（MakeShop のカスタム選択に条件）**：HTML に14欄、最初に見えるのは ■ラッピング（しない・単品で包む・ほかの商品と包む）だけ。「単品で包む」→ 紙袋（不要／+110円）・メッセージカード（不要／5種 +110円）・包装紙。包装紙は 340×60 の帯（「選択してください ＞」#888）を押すと窓（幅350・角16px・fadeIn 150ms）に 326×76 の行7つ（柄の写真 50×50：白・HASAMI TOWN・melt・はさみやき・もぐもぐごっくん・長崎サンタ＆マリア・無し ※熨斗対応不可）。柄を選ぶと帯に 36×36 の見本と名前が残り、熨斗（必須、10択）が出る。「無し」で熨斗が消える。「ほかの商品と包む」→ 同梱グループ（1つ目／2つ目以降）→ グループ A〜E・命名カード（+55円）。
- **足りないまま押す**：remodal の窓（PC 500×141・SP 370×141）で「■メッセージカードを選択してください。」の1つだけ（紙袋も空）。色を選ばずに押すと「オプションを選択してください。」。
- **カートに入れる**：ページは移らず、灰 rgba(0,0,0,.6) の上に白い窓 560×174（SP 370×228）「商品がカートに追加されました。」16px、赤「カートを見る」・黒「購入手続きへ進む」244×50（SP は 330×50 を縦に）。自動では消えない。固定のボタンの CART に赤い丸の数。
- **カート**（/view/cart）：表（商品情報・数量・価格）、行の写真 50×50 は9色を積んだ1枚目のまま（字は「色・柄：レッド」「■ラッピング: しない」）。右に #f5f5f5 の面で「合計金額: 2,640円（税込）」と赤い「購入手続きへ進む」175×42。**送料の行も送料無料までの残りも無い**。空は「カートに商品がありません。」だけ。
- **買う前の不安**：全ページの上の帯「11,000円(税込) 以上ご購入で、送料無料!! (北海道・沖縄を除く)」11px（0手）。発送休止の帯はトップが黄緑 #d4ff06（赤の見出し）、詳細とカートが黒地に赤い丸の「！」で「[年末年始発送休止期間：12/24～1/7] ※年内出荷分の受付は終了しました。12/22(火)正午以降のご注文受付分は、年明け1/8(木)以降順次出荷いたします。」。送料はガイド（/blog/user-guide/ の「04 配送料について」）の11地域の表（税別、九州 616円〜北海道 2,926円、2手）。出荷は通常3営業日以内、届く日の指定は翌6営業日後から。返品は初期不良・破損・間違いだけ到着後7日以内。
- **データ**：JSON-LD は詳細の ProductGroup だけ（hasVariant 9、Offer は price・priceCurrency・availability・url）。brand.name が「洋」、category が「価格帯 ＞ ～3,000円(税込)」。店のページに h1 が無い（名前も題も h2）。写真の alt は全部品名だけ。
- **見た目**：字 #040000／#000、地 #fff、線 1px #000、押すもの・値段・（必須）は #f00（白と 4.00:1）、お知らせと SOLD OUT は #d4ff06。見出しと名前は MFW-PMidashiGoMB31Pr6N-Bold、本文は MFW-PGothicBBBPr6N-Regular（morisawafonts.net の動的サブセット）。段の変数 10・12・14・16・18・22px（最小 8px）、字間 .55px、行 1.7。リンクの色 600ms cubic-bezier(.19,1,.22,1)、ボタンの地 .3s。
- **重さ**：PC で top 12.60MB・list 6.28MB・item 18.37MB・cart（空）5.43MB・guide 4.80MB（SP 12.60／6.27／18.30／5.43／2.89MB）。詳細の JS 8.75MB の大半は説明の YouTube 2本（開いた時点で読む、転送 2.38MB）。毎ページ CSS 約2MB（Google Fonts の Noto Sans JP 9段＋Outfit の CSS 991KB、店で使うのは1か所）・モリサワ 1.7〜2.0MB・Flaticon のアイコンのフォント 462KB・レビューの u-komi 584KB。

### かまわぬ公式オンラインストア（https://kamawanu-store.jp/ ・2026-12-30 計測・手ぬぐい・風呂敷・ハンカチ・日本 東京 代官山（1987年〜、柄は約1,400種類）・Shopify の Focal 11.1.0 を手直し（theme_store_id null）・JPY）
- **位置づけ**：手ぬぐいだけで 488品（在庫あり 296・在庫切れ 192）。柄も色も1つずつ別の商品（バリエーションは全品1つ、「矢がすり 小 赤」「あったか冬景色 薄水色」と名前に色）。同じ柄のほかの色は詳細の関連タグ「赤」→ /collections/color-red でしかつながらない。
- **入口**：トップの写真の画面（1440×691）のすぐ下に「カテゴリ｜色｜モチーフ から探す」の3つのタブ（各 400px・高さ 44px、地 #f5f4f7、選んだタブは紺 #002c57）、中身は丸 68px の8つ。ナビの「色・モチーフ・用途から探す」、一覧の左の列でも同じ3つの言葉。丸の下の名前が 68px の列で「ホーム・キ／ッチン雑貨」と語の途中で折れる。
- **一覧**（/collections/tenugui）：題 36px（SP 26px）の明朝 → 説明5行 → 下の売り場の箱12（162×70）→ PC 4列 246×320（写真 246・行の間 368px）、SP 2列 177×241。1ページ 20枚・番号送り 25ページ、**件数は画面に無い**。カードは 写真（width=300・lazy）→ 左上の札（白地・1px #5b5b5b・字 #585a5e 12px、品切れは #5b5b5b に白の SOLD OUT）→ 名前 Zen Old Mincho 14px・700 → 値段 14px＋（税込）11px。**並べ替えの初期値「オススメ」で1ページ目 20枚中 15枚が SOLD OUT**（冬限定・干支）、モチーフ「動物」では 20枚中 19枚。
- **絞り込み**（PC は左の列 305px に常に、SP は「絞り込む｜並び替え」の帯から左の引き出し 347px＋紺の「結果を見る」）：在庫（あり 296・切れ 192、ほかの条件で数え直す）・商品・販売タイプ15（NEW・新色・復刻・春夏秋冬限定 など件数つき）・**色10＝50×50 の丸（conic-gradient の1色、件数なし、縁なし：黄 #fae24a は白と 1.31）**・**モチーフ7＝50×50 の丸に、その系統の手ぬぐいの柄を丸く切った画像（古典＝青海波・現代・動物・植物・食べ物・縁起・生活・文化）、件数なし**・用途4（暮らす 286・身に纏う 84・飾る 249・贈る 127）・再入荷予定のつまみ・金額。押すとすぐ、読み直さずに格子だけ替えて 0.32秒（+449KB）、URL に ?filter.p.m.custom.garayuki=gid://…。選んだ条件は列の頭に #f5f5f5 の「× 青」、2つ目から「全てをクリアする」。選んだ丸は白 2px＋黒 2px の二重の輪。
- **詳細のファーストビュー**（/products/06039056 矢がすり 小 赤 ¥1,430）：PC は小窓 60×60 を左に縦6枚、写真 556×556（12枚）、右の列に札 → 名前 24px 明朝 400（y=380）→ 値段 24px 明朝 700（y=432、前に見えない「セール価格」）→ 商品番号 → 「発送までの目安については<u>こちら</u>」（ガイドへ1手）→ 個数 147×28 → カートに入れる 405×52・紺 #00294d・白 12px・角丸 30px（y=617、最初の画面に入る）。SP はボタン y=895（画面 844px）、PC・SP とも固定の帯なし。**「お一人様3枚まで」は説明の1行目だけで、input の max は空**。
- **柄の意味**：説明の先頭に「矢絣文様に込められた願い」を小見出し3つ（出戻らない・幸運を射止める・真っ直ぐ未来へ進む）、続けて贈る場面5つ。関連タグ10（古典・縁起・贈る・結婚祝い・海外ギフト・ビジネス・赤 など）で一覧へ戻す。
- **品切れ**（/products/06165151）：同じ場所・同じ 405×52・同じ紺のボタンが「再入荷通知を登録する」に替わり、個数の欄が消える。押すと灰の幕に白い窓 460×404（別アプリ gw-modal、メールの欄・**黒**の「通知する」）。入荷の時期は書かない。
- **カートに入れる**（ソースで確認。type=submit で flow.js が止めた）：cartType "drawer"、幅 89vw・max-width 400px、transform .6s cubic-bezier(.75,0,.175,1)。ご利用ガイドの文で、引き出しは「数量と金額を確かめて『カートへ移動』」。空は「カートが空です」＋紺の「買い物を続ける」160×52。テーマに free-shipping-bar の部品はあるが、出るかは確かめられなかった。
- **買う前の不安**：送料無料 11,000円以上は上の帯の3件を回す1つ。**ゆうパケット（ポスト投函）全国一律 330円＝てぬぐい・小風呂敷・ハンカチ 6枚まで（有料ラッピングなら4枚）・角形A4・厚さ 2.5cm**、ゆうパック 60サイズ（てぬぐい約10枚）704〜1,364円・80サイズ（約30枚）924〜1,914円・額向け 160サイズ 1,848〜4,158円の13地域の表（ご利用ガイド、詳細から「こちら」で1手）。発送は3営業日以内、返品は不良・誤配のみ到着後8日以内、再配達手数料 550円。支払いはカード・Apple Pay・Google Pay・PayPay・au PAY・d払い・楽天ペイ・Paidy（代引き・振込なし）。
- **データ**：Product（Offer 1・InStock・priceValidUntil・sku）・Brand・BreadcrumbList（ホーム／品名、売り場の段なし）。aggregateRating・shippingDetails・hasMerchantReturnPolicy なし。name の末尾に全角の空白。トップに h1 が2つ。
- **見た目**：字 #333（12.63）、押すもの紺 #00294d（白 14.74）、帯 #002c57、差し色なし。見出し・品名・値段は Zen Old Mincho（Google Fonts）、本文は秀英角ゴシック銀（Adobe Fonts）14px（SP 13px）・字間 .06em・行 1.7。動きは opacity .3s ease-in-out（19か所）、引き出し .6s cubic-bezier(.75,0,.175,1)、prefers-reduced-motion は1か所だけ。
- **重さ**：PC で top 24.70MB・list 23.10MB・item 31.85MB・cart（空）23.00MB・guide 22.54MB（SP item 43.15MB）。**秀英角ゴシック銀を features=ALL の3本（3,343〜3,401KB）＝10.13MB を毎ページ**、詳細の注染の GIF 14.48MB（loading の指定なし）、YouTube の埋め込み 約2.9MB、checkout-web 1,639KB、同じ order-status.js を2回（871KB×2）、チャット（channel.io）1.1MB。一覧の写真は 551KB（SP 275KB）。

## 真似る型
（見本12：中川政七商店・Iittala・Ferm Living は色ごとに別の商品（Ferm Living は大きさまで別）、KINTO は色を1つの商品の選択肢にしている。ほぼ日手帳はカバーと本体を組で売る。Snow Peak は器は色ごとに別の商品、服は色×サイズを1つの商品にして窓の行で選ばせる。East Fork は釉薬の色×組（4・8個）を1つの商品にし、単品は別の商品。Heath Ceramics は釉薬ごとに別の商品にして見本でつなぎ、釉薬の系統（Limited・Core）で値段が違う。Schoolhouse は金物を仕上げ×長さで1つの商品にし、仕上げで値段が違う。Hawkins New York は卓上の布を1色＝1つの商品にして、詳細の丸・一覧の Quick Add・引き出しのおすすめの3か所でほかの色へつなぐ。マルヒロオンラインショップは色を1つの商品の select にし、ストア限定の色・コラボを別の商品にする。かまわぬは柄も色も1つずつ別の商品にし、柄の系統と色を一覧の左の列の丸で絞らせる）
1. **色や柄の違いは、一覧では色ごとに1枚のカードにする**。名前に色の名前まで入れる（中川：ふきん94点、Iittala：「Vase 160mm clear」と「Vase 160 mm Finnish sand」を別のカード）。カードからそのまま入れられるようにする（中川：222×40 の「カートに入れる」、Iittala：ホバーで出る袋の印 20×40、SP は常に）。
2. **詳細では、同じ形のほかの色に、写真か色の行で1手で届かせる**。色が10未満なら 40×40 の写真の見本を並べ、選んだ色に下線（Iittala）。色ごとに在庫とボタンを持たせたいなら、色ごとの行 356×118 にボタンを置く（中川）。どちらも、押してもページを読み直さずに写真・在庫・URL を替える（両店とも読み直す＝直す）。
3. **品切れの色も消さない**。見本は薄く（Iittala：opacity .4）、行なら「在庫がありません」と書き（中川）、ボタンの場所を同じ幅の次の行動に替える（Iittala：灰 #ececec の「Notify me」344×51、中川：「店舗在庫を確認」356×48 から店ごとの在庫）。入荷の時期は両店とも書かないので、作るときは書く（Ferm Living は品切れの詳細で届く日の行を「Expected stock date: 27/11/2026」に替える。ただし見本は在庫ありと同じ見た目＝直す）。
4. **カートに入れた反応は押した場所の近くか画面の端で返し、ヘッダーの数を増やす**（中川：0.17秒でボタンの上に 328×56 の吹き出し、Iittala：1.16秒で右下に 446×56 のトースト）。両店とも送料無料までの残りを言わないので、作るときは反応の中で言う。
5. **送料の条件はボタンの近くか全ページの頭に**（中川：40px の帯に「11,000円以上で送料・代引き手数料無料」、Iittala：ボタンの直下の窓に会員の条件）。金額も詳細かカートに書く（Iittala はカートで「Calculated at checkout」＝直す）。
6. **色ごとに値段が違うなら、見本を押したら値段・型番・URL を同じ行で言い直し、ページは読み直さない**（KINTO：「Color : サンドホワイト / No.20901」と ¥3,850 → ¥3,520・No.20941・?color=&variant=、190KB）。一覧では値段の幅を出す（KINTO の「¥3,520〜」は高い色を隠す）。数量の制限がある色は購入の列に書く（KINTO の「3点まで」は y=1568＝反面教師）。
7. **絞り込みは群を横に並べ、押すと小窓、選んだ瞬間に反映して窓は開いたまま**（KINTO：6群・350×505・0.57秒・件数「36 → 6 ITEMS」とチップ）。SP は帯の下に押し下げで開く（KINTO：194×44 と並べ替えの2つ割り、1行 60px）。Iittala のドロワー、中川政七商店の読み直しより手が少ない。
8. **名入れ・刻印は、詳細でカートのボタンと同じ大きさで並べ、入力は別の面に分けて、使える文字・行の決まり・発送の遅れ・返品不可を欄の前に書く**（KINTO：「刻印する（＋550円～）」238×48、刻印の面は #f6f7f7、決まり3つ、刻印入りは2営業日あとの発送）。
9. **カートの小計の下に「あと¥〇〇で送料無料」を金額で**（KINTO：13px #c55558、5,500円、0.15秒で言い直す、届いたら「送料は無料です」）。中川政七商店・Iittala は言わないので、総合・雑貨の見本では KINTO だけ。送料の金額も同じ所に書く（KINTO は「次のステップ」＝反面教師）。

10. **組で売る品（カバーと中身、本体と付属）は、一覧のカードに「組の値段の幅」と「単品の値段」を2行で出す**（ほぼ日手帳：「本体セット 5,170円〜6,160円」「カバーのみ 2,750円」、カード 224px）。幅はいちばん安い組と高い組。税込の表記もカードに書く（ほぼ日はカードに無い）。
11. **組の選び方は「セット｜単品」のタブと中身のカードで選ばせ、選んだ組を行で言い直し、出荷時期・ラッピングを同じ面に置く**（ほぼ日手帳：窓 880px・0.18秒、タブ 206×48、本体カード 194×267 を7枚、行「カバー／手帳本体」）。最初の中身は一番よく組まれる物にし、一番高い物にしない（ほぼ日は ONE PIECE 6,160円＝直す）。数を変えたら合計を言い直す（ほぼ日は言い直さない）。カートでは組を1行にまとめる（ほぼ日は2行に割れる）。
12. **在庫ありの切り替えは窓に入れず、一覧の帯でその場で反映し、件数と条件を出す**（ほぼ日手帳：340ms で 268→218件、帯に「在庫ありのみ」）。項目が多い群は窓で選んで適用ボタン（ほぼ日：7群39、273ms）。条件は1つずつ外せるようにする（ほぼ日は「すべてクリア」だけ）。
13. **品の弱いところは「知っておいてほしいこと」として、マイナス点から先に書く**（ほぼ日手帳：「マイナス点も含め、お伝えします」＋4項目、ペンの軸径 13.5ミリなど数字で）。置き場所はボタンの近くにする（ほぼ日は y=5,710）。

14. **一覧の1枚目の写真は品だけの透過の写真にし、全部の品の底を同じ線に置いて大きさを比べさせる**（Ferm Living：37枚の下端が 800px の y=680〜685、2枚目から部屋の写真）。作るときは高さか直径を実寸に比例させる（Ferm Living は比例しない＝15cm 0.31・25cm 0.42）。
15. **色も大きさも別の商品にするなら、詳細の名前と値段のすぐ下に色の見本と大きさのボタンを並べ、どちらも1手で届かせる**（Ferm Living：色は 20px の見本 y=214 と右端の色の名前。大きさの部品は無く、おすすめのカードからだけ＝直す）。明るい色の見本には 35% 以上の縁（Ferm Living の白は 1.01:1）。
16. **品切れの品の詳細は、ボタンの直下の届く日の行を入荷予定日に置き換える**（Ferm Living：「Estimated delivery: 17/11-20/11」→「Expected stock date: 27/11/2026」、ボタンは同じ位置・同じ色の「Notify me」）。日付の字は本文の濃さで（Ferm Living の届く日は 40% の灰・2.18:1）。

17. **色×サイズの組を1行ずつにし、行に残りの数・届く日数・ボタンを置いて、選ぶ手と入れる手を1つにする**（Snow Peak：行 438×55 に「残り3点」「1-7日お届け予定」12px と 176×38 の「カートに入れる」、4色×7サイズで28行。中川政七商店の色の行 356×118 と同じ型をサイズまで広げた形）。行は窓に隠さず購入の列に出す（Snow Peak は「カートに入れる」を押すまで見えず、SP のボタンは y=970＝直す）。品切れの行は残して、ボタンの場所を入荷の手にし、入荷の時期を書く（Snow Peak は時期なし・ログインへ＝直す）。
18. **一覧に「品ごと／色ごと」の切り替えを URL で持ち、件数を数え直す**（Snow Peak：select「商品別 ?un=item／カラー別 ?un=fku」、初期値カラー別）。色を1つの商品にしている品で効き、色ごとに別の商品にしている品では差が出ない（テーブルウェア 163 → 162）。切り替えは読み直さずにその場で（Snow Peak は 2.03秒の読み直し）。
19. **店の在庫は、選んだ色・サイズで地域のタブに分け、在庫のある店だけを「残りわずか」などで並べ、取り置きの注意と「出ていない店は在庫なし」を1文ずつ添える**（Snow Peak：8地域・BLACK/L で12店・53KB。中川政七商店の地方ごとの開閉、土屋鞄製造所の14店の ○／× と同じ型）。

20. **カートのボタンの地を、選んだ色（釉薬・塗り）にし、字の白・黒を色ごとに決めて全色で 4.5:1 以上にする**（East Fork：詳細 342×53・固定の帯・一覧の＋の面のボタンとも。Amaro 白 4.63・Heron 黒 6.84・Nocturne 白 15.70、background-color .2s）。品の色そのものが選ぶ理由の店で、選んだ色をボタンでもう一度見せる。
21. **品切れの色の見本は、白 50% の幕と斜線を重ねて残し、列の最後へ回す**（East Fork：CSS の order 1／9998、title「(Out of Stock)」）。在庫のある色が先に並ぶ。押したらボタンの場所を入荷通知に替え、入荷の時期を書く（East Fork は書かない＝直す）。最初に選ぶ色は在庫のある色にし、HTML と JS で同じにする（East Fork は HTML の Amaro を JS が品切れの Eggshell に戻す＝直す）。
22. **組（4・8個）の打ち消し線は「単品 × 数」、札の率は実際の率**（East Fork：$158／$176・10.2%「Save 10%」、$299／$352・15.1%「Save 15%」。ドロワーの行にも元値）。単品を別の商品にするなら、組の札から移ったときにパンくずと見出しを単品にする（East Fork はパンくずが古い）。
23. **一覧のカードに色の丸を7つ（SP 5つ）と「+残りの数」、押すとカードの写真だけ替える**（East Fork：0.31秒・移らない）。色で絞ったらカードの写真もその色に。カードの＋は、PC はカードの中・SP は全画面で色と組を選ばせる。
24. **絞り込みは選んだ瞬間に反映し、URL に残し、残りの品に無い値は消すか押せなくする**（East Fork：0.81秒・Collections 6→2）。色の札には色の名前も出す（East Fork は丸だけ＝直す）。

25. **釉薬（色）の見本を系統で2段に分け、段の名前の横に i を付けて系統の意味を1文で言う**（Heath Ceramics：Limited Edition 3・Core 9、「These pieces are here for a limited time.」）。系統で値段が違う品（$119〜$185 と $58）では、高い理由が段の名前で伝わる。
26. **見本に指を乗せたら、横の面にその色の名前・品番・説明・作る期間を出し、離したら選んでいる色に戻す。値段とボタンは押すまで替えない**（Heath Ceramics：面 327×216、作る期間の1文は「通年」「2026年の限定版」「冬の期間限定」と色ごと）。SP は名前の横の i で同じ説明を開く。
27. **自分で作った品と仕入れの品を同じ一覧に並べるなら、自分の品にだけ同じ場所に同じ印を付ける**（Heath Ceramics：写真の左に縦の MADE BY HEATH、SVG 7×109。Weck の蓋・木のトングには無い）。印の字は本家（#b8b1aa・1.88:1）より濃く。
28. **年末の締め切りを、祝日ごとに地域と受け取り方の日付の表で出す**（Heath Ceramics：Christmas の East 12/11・West 12/15・California 12/18、店の受け取り 12/21）。作るときは、詳細とカートから1手で、届け先を選ぶと日付が出る形に。
29. **見本を押したら、ボタンの文言に今の金額を入れて言い直す**（Heath Ceramics：「Add to cart — $185」→「— $58」、107〜201ms）。SP の固定の帯も同じ文言と状態にそろえる（Heath は品切れで帯だけ暗いまま＝直す）。

30. **仕上げの見本は、その仕上げの金属の地肌を撮った丸い写真にし、選んだ名前を行の右に出す**（Schoolhouse：64×64・間 24px、Satin と Polished、Brass と Copper の違いを写真で見せる。選ぶと外側 3px あけて 1px の輪 .1s）。作るときは見本の下にも名前を出し、白い仕上げの縁が地に溶けないようにする（Schoolhouse の縁 #121212 の 15% は 1.38:1）。
31. **仕上げの絞り込みは系統（Brass / Gold・Black・Nickel / Silver）にまとめて数を添え、選んだらカードの写真をその系統の仕上げの写真に替える**（Schoolhouse：Black (53)、1.34秒で -NB の写真が -TB に。Tracksmith も色で絞るとカードの写真と見本がその色に）。系統の値が空の品を「null」で出さない（Schoolhouse の反面教師）。
32. **寸法で選ぶ金物は、寸法を押したら値段・品番・寸法の表（全長・芯々・出っ張り）を同じ場所で言い直す**（Schoolhouse：6.5" で SH104003・芯々 6.0"、8.5" で SH104005・8.0"）。作るときは、付け替えでいちばん要る芯々（穴の間隔）をボタンに書き、全長は表へ。寸法は小さい順に並べる（Schoolhouse は 6.5" 8.5" 4.5" … の作った順＝直す）。
33. **仕上げで値段を変えるなら、基準の仕上げとの差を小さく一定の刻みにし、一覧は幅で出す**（Schoolhouse：真鍮・黒が基準、ほか4つが +$2〜+$5（約5%）、一覧「$24 - $44」）。
34. **作っていない組（その仕上げにその寸法が無い）は出さないか、品切れと別の見た目にする。見た目が同じ仕上げを、寸法ごとに別の名前の見本に割らない**（Schoolhouse の反面教師：True Black 4.5〜8.5" と Black 10.5"・12.5" の2つの黒、8.5" で Black を押すと値段が消えて Currently unavailable。本当の品切れ（Stillwater Quilt）は値段を残して Notify me）。

35. **色ごとに別の商品にした品は、同じ形のほかの色へ3か所でつなぐ：詳細の色の丸、一覧のカードの小窓、カートの引き出しのおすすめ**（Hawkins New York：丸 23px×13、Quick Add の丸、引き出しの「You May Also Like」に同じナプキンの6色）。ナプキン・器のように色を混ぜて揃える品で、もう1色を足す手が1つになる。詳細の丸を押したら読み直さずに写真・名前・在庫・URL を替える（Hawkins は PC で読み直し・SP は URL が前の色＝直す。型2・6 と同じ）。
36. **一覧のカードの名前に色の名前を入れる**（Hawkins の反面教師：Green で絞ると「Simple Linen Napkin」が同じ名前・同じ値段で3枚）。名前の下に「Sage・セージ」の行を足すか、見出しを「— Sage」で終える。
37. **カードの「入れる」は、写真の下半分に出す小窓で、同じ形のほかの色（別の商品）を丸で選ばせ、ボタンに値段を入れる**（Hawkins：#f9f8f6 の小窓、「ADD TO CART - $52」255×61）。小窓は opacity と transform で .2s 出す（Hawkins は display の切り替え）。
38. **送料を注文額の段（定額・注文額の割合・無料）で決め、全部を無料にしない理由を1行で書く**（Hawkins：$80 未満 $8・$199 まで 10%・$199 以上無料、FAQ「Why isn't all of your shipping free?」）。残りはカートで「add $155.00」と金額だけ地の色を付けて言い（#f7e4d6）、引き出しにも同じ一行を出す（Hawkins はページだけ＝直す）。
39. **品切れの色の丸を描き分けるための在庫は、もう詳細の HTML にある**（Hawkins：13色の available を JSON で持つ）。丸に斜線と読み上げの「品切れ」を付け、選んだらボタンを別の見た目の入荷の手にして時期を書く（型3・21 と同じ）。
40. **件数は画面に出す**（Hawkins：「Showing 25 of 25 products.」は sr-only だけ）。読み上げの文と同じ値を、題の横に「162品中 25品」で。
41. **店じゅうの色の名前と色の値を1か所の辞書にする**（Hawkins：/pages/swatches から全ページで style を作る。Olive #6c6c4f、Sky #b2dbe2 など）。同じ色名がどの品でも同じ丸になる。明るい色（White #e7e7e7・Ivory #edede3）には 35% 以上の縁を足す（Hawkins は 1.24:1・SP で 1.00:1＝直す）。

42. **色を柄の段（無地・縞・格子）に分け、段の名前を見本の行頭に置く**（Tekla：Solid 12・Stripes 8・Checks 3、見本 26×26、段の間 61px）。23色を1列に並べず、柄で先に絞らせる。
43. **見本に指を乗せたら色の名前の行と大きな写真だけをその色に替え、値段・寸法・URL は押すまで替えない**（Tekla：「French Blue – Light dusty blue shade」。Heath Ceramics の型26と同じ）。色の名前に短い説明を「–」で添える。先読みは指を乗せた見本だけにする（Tekla は23色を全部先読みして 9,049KB）。
44. **寸法が多い品は、送り先の国の名前で3行だけ勧め、残りは窓で寸法の数字のまま。行ごとに値段**（Tekla の US：Twin/Twin XL $360・Full/Queen $440・King/Cal King $455、残り11はインチ）。
45. **寸法を選んだら、値段の幅を1つの値段に、ボタンの言葉を「選ぶ」から「入れる」に、URL に ?size= を、選んだ行の中に数の − 1 ＋ を出す**（Tekla：$230 - $455 → $360・?size=179x226）。ボタンの地も選ぶ前と後で変える（Tekla は両方 #5c5c5c）。
46. **絞り込みの窓は選んでも一覧を替えず、窓のボタンに件数を入れて言い直し、選んだ条件を札にしてボタンの上に置く**（Tekla：「View 9 products」と「Blue ×」、押すと 34 → 9件・?color=blue・入口「Filter (1)」）。
47. **購入のボタンの直下に、届く日・送料無料の額と関税・包装・交換・相談を1行ずつ置いて0手で読ませる**（Tekla：Estimated delivery 10-12 December ほか4行、12px）。カートでは小計・送料・税・関税を行で分け、ボタンに見込みの合計を入れる（「Checkout ／ Estimated total: $360.00」）。

48. **売り場ごとに1色を決め、変数1つで一覧の値段・＋・売り場名の点だけを塗る。詳細とカートは土台の色に戻す**（Labour and Wait：--color-highlight を Household #704b09・Kitchen #bb021e など10色）。色は紙の上で 4.5 以上のものに限る（Labour and Wait の Larder 1.64 は直す）。
49. **一覧の値段を「Price ……… £90.00」の点線でつなぎ、名前の行の高さをそろえて値段の行を同じ高さに置く**（Labour and Wait：min-height 7ch、3枚とも y=695）。値段の数字は太い字で、ラベルは細い字。
50. **絞り込みの項目が1つ（売り場の中の小分け）なら、「FILTER +」1つで同じ行に札を横に流し、押せばすぐ絞る**（Labour and Wait：札16、2.56秒、窓・適用のボタンなし）。件数は札の中に見える字で出す（Labour and Wait は読み上げだけ＝直す）。
51. **カートのボタンを直径 100px（SP 94px）の丸にして、PC・SP とも最初の画面に入れ、状態は同じ丸のまま地と枠で替える**（Labour and Wait：黒の地＝入れる、指を乗せる・ADDED＝地を抜いた枠、SOLD OUT＝灰の枠、NOTIFY ME＝黒い枠。ADDED は 600ms 後から 4秒）。
52. **店を持つ店は、詳細の下に店ごとの在庫を1行ずつ「Sold Out・Low・Good」の言葉と点で出し、数は出さず、表の下に次の行動（ネットで買って店で受け取る）を1文で**（Labour and Wait：4か所、Low は 1〜2、Good は 5 以上。色を替えたら表だけ .32s で入れ替え）。Snow Peak の型19（地域のタブ）より店が少ない店に向く。
53. **送料を注文額で細かい段にし、次の段までの差を小さくする**（Labour and Wait：£7 から £1 ずつ7段、£150 で無料、1m を超える品は £20 加算）。段はカートの合計の下に出す（Labour and Wait は案内のページの中だけ＝直す）。Hawkins New York の型38（定額・割合・無料の3段）と同じ考え。

54. **絞り込みに、店の人が最初に聞く問いを項目にして、種類・用途と同じ段に置く**（釜浅商店：「何本目の包丁？」最初の1本 18・2本目 11・こだわり 43、「手入れのしやすさ」錆びにくい 54・育てる 18）。押せばすぐ絞り（0.44秒）、0件の選択肢も (0) で残す。
55. **左利き・右利きで形が違う品は別の商品にし、カードの左上に利き手の札を置く。どちらでも使える品は札を出さない**（釜浅商店：#c7c7c7 の丸に手の絵＋「右／左」12px 太字、6.94:1。75品のうち左 10）。
56. **売り場ごとに淡い地と濃い段の2色を決め、トップのタブ → 一覧の頭 → 詳細の説明の地 → 印の絵まで同じ色で続ける**（釜浅商店：包丁 #dae1e2／#99abb8、料理道具 #eae4d2／#a28f74）。Labour and Wait の型48（一覧だけで止める）より、詳細でも売り場が分かる。濃い段の字は 4.5 を確かめる（釜浅商店は白で 2.37・3.13＝直す）。
57. **品切れの寸法は斜線で残して押せるようにし、押したら値段・写真・URL をその寸法に替えて、ボタンの場所を「売り切れ」と再入荷通知に**（釜浅商店：0.13秒・?variant=・#efefef の「売り切れ」）。店に在庫があるなら「店舗限定販売です。お問い合わせください」の段落に替える（釜浅商店は HTML に持つ）。
58. **名入れ（銘入れ）を購入の列の中で「場所」と「字」の2つの欄で受け、欄の上に日時指定不可・入れた字のまま・返品不可を置く**（釜浅商店：無料・場所 A〜D と「なし」、必須）。字数の決まりは場所を選んだときに欄の下に出し、入れた字を数える（釜浅商店は 2,000px 下の説明の中だけ＝直す）。
59. **仕様の表で、寸法ごとに全長・刃渡り・重さを1行ずつ書き、詳細の下の属性（種類・用途・材質・産地）の行ごとに「同じ商品を見る」で一覧の絞り込みへ戻す**（釜浅商店：180mm 全長300mm 166g …300mm 全長430mm 270g）。
60. **贈り物の包装は必須の選択にし、選んだ包装に要る欄だけを続けて出す**（能作：ラッピング6択の必須 select → 包装紙の色・リボンの色・表書きと水引・チャームの種類を条件で1〜2行。亀屋良長も熨斗を必須の select）。選ぶ欄はカートのボタンより上に置き、選ばずに押したら欄の下で言う（能作の反面教師：ボタンが上にあり、真ん中の窓で言う）。熨斗の名前の欄は、熨斗を選んだときだけ出す。
61. **包装紙とリボンの組み合わせは、見本の写真つきの選択肢で選ばせ、選んだ後も行に写真と名前を残す**（能作：576×76 の行に 50×50 の写真、選ぶと条件の行に写真と「包装紙シルバー×リボンレッド」）。窓にするなら role="dialog" と Esc で閉じる（能作は無い）。
62. **有料の包装や名入れを選んだら、名前の下の値段をその場で言い直し、何を足したかを1行で書く**（能作：錫チャーム +550円で 7,700 → 8,250 円、足したものの言葉は無い）。名入れは器の購入の列の中で決め、別の商品にしない（能作の反面教師：「名入れ代 1,100円」を別にカートへ）。

63. **色で値段が違う品は、色を1行ずつにし、行に色の写真・名前・その色の値段・在庫の言葉・ボタンを置いて、選ぶ手と入れる手を1つにする**（IKEUCHI ORGANIC：行 400×77、写真 64×64、ボタン 150×43。ホワイト ¥5,280・淡い色 ¥5,720・ネイビー ¥6,160）。品切れの行も順を変えずに残し、ボタンを白地・枠の「再入荷お知らせ」に替える。一覧のカードは「詳細を見る」と値段に「〜」。Snow Peak（型17）と同じ形。
64. **店の人が最初に聞く問い（厚み・大きさ・肌触り・吸水）を、全部のカードに同じ順の札で出し、絞り込みの群にも同じ言葉を使う**（IKEUCHI ORGANIC：札 11px 700・高さ 22px、薄手→大判→しっかり→乾きやすい。窓の群 厚み3・肌触り4・吸水性・乾きやすさ3）。札の地は白の字で 4.5:1 に届く濃さにする（本家 #ADA485 は 2.49:1）。
65. **色が2つ以上で値段が1つの品は、一覧の「入れる」で色の行の窓を出し、ページを移さない**（IKEUCHI ORGANIC：1000×480、後ろ rgba(0,0,0,.7)、PC 1.29秒）。窓の行は詳細の行と同じ部品にする。
66. **読み物で始まる長い詳細には、名前・値段・ボタンの小箱を固定で置き、押したら購入の列へ送る**（IKEUCHI ORGANIC：PC 右上 260×160・y=167、SP 下 260×42、押すと 1.55秒で列へ）。小箱の値段は列と同じ書き方にし、色で値段が違えば幅で書く（本家は「¥ 5280」と「¥ 5,280 税込 〜」で違う）。
67. **カートで送料無料の残りを金額で言ったら、その残りを埋める品を値段帯の入口で探させる**（IKEUCHI ORGANIC：「あと ¥ 5,280 で 送料無料 です。」の下に ¥1,000未満・¥1,000台・¥2,000台・¥3,000台 の4枚）。
68. **使ったあとの返品を受けるなら、条件（会員・日数・回数・送料）を1行ずつ書く**（IKEUCHI ORGANIC：受け取りから7日・使用後もおひとり様1回・送料は客・会員だけ）。作るときはボタンの下にも1行出す（本家は詳細から「返品特約について」で1手）。

69. **包みの欄は、包むを選んだときだけ出す。初めは「包まない」を選んでおき、包み方ごとに要る欄だけを続ける**（マルヒロオンラインショップ：HTML 14欄のうち最初は2欄、「単品で包む」で紙袋・メッセージカード・包装紙、「ほかの商品と包む」で同梱グループ。能作の60と同じ形）。
70. **選べない組み合わせは、選択肢の名前で先に言い、選んだら次の欄を消す**（マルヒロオンラインショップ：包装紙の「無し ※熨斗対応不可」で熨斗の欄が消える）。
71. **入れた後の窓に、次の手を2つ（カートを見る・手続きへ）並べ、自動で消さない**（マルヒロオンラインショップ：560×174、244×50 の赤と黒。能作 600×156 も同じ窓）。作るときは窓の中で品の合計と送料無料までの残りも言う。
72. **価格帯と贈る場面を、アイテム・カテゴリと同じナビの第1階層に置く**（マルヒロオンラインショップ：価格帯4段・ギフト8場面）。刻みは店の中で1通りに。
73. **PC は中身を1列の幅にし、右下にどのページでも同じ固定のボタン（一覧・カート）を置き、SP は下の帯にする**（マルヒロオンラインショップ：PC 112×145 に4つ、SP 390×52 に5つ）。寸法は1つの単位（clamp(12px, .833vw, 16px)）から割り出す。
74. **発送休止は、全ページの同じ位置の帯で、休止の期間・受付を締めた日時・次に出す日を1文で言う**（マルヒロオンラインショップ：12/24〜1/7・12/22(火)正午・1/8(木)。IKEUCHI ORGANIC「年内の出荷は、12/24(木）のご注文まで」）。

75. **柄・模様を売る店は、柄の系統の絞り込みを「その系統の品の柄を丸く切った見本＋名前」にする**（かまわぬ：50×50 の丸7つ、古典＝青海波・動物・植物・食べ物・縁起ほか、3列、選ぶと白 2px＋黒 2px の二重の輪、押して 0.32秒で格子だけ替わり URL に残る）。トップの入口も同じ言葉の3つのタブ（カテゴリ｜色｜モチーフ、各 400px）にそろえる。丸には件数を添える（かまわぬは無い＝直す）。
76. **柄の名前を品名の頭に置き、詳細の説明の先頭に柄に込めた願いを3つ・贈る場面を5つ書き、贈る理由の言葉を関連タグにして一覧へ戻す**（かまわぬ：矢がすり「出戻らない・幸運を射止める・真っ直ぐ未来へ進む」、タグ「贈る」「結婚祝い」「ビジネス」）。
77. **薄い品（布・紙）は、ポスト投函に入る数と送料を枚数で言う**（かまわぬ：てぬぐい 6枚（包むなら4枚）まで全国一律 330円、60サイズは約10枚）。作るときは詳細のボタンの下とカートで「あと○枚まで同じ送料」と数える（かまわぬはガイドの表だけ）。

## 反面教師
- 色の見本を押すとページごと読み直す（Iittala：3.51秒・2,868KB）。見本の上の名前を系統名にして品の色とずらす（calluna を「Red」）。
- 送料が一律 9.90 € なのに、カートは「Calculated at checkout」で、金額は配送の案内のページだけ。送料無料は会員の条件しか書かない（Iittala）。
- 返品・包装・送料の約束の3行を、高さ 17px の窓で約3秒ずつ回す（Iittala）。見えない時間ができる。
- カートに入れてから反応まで 1.16秒、トーストに role も aria-live も無い（Iittala）。
- 購入手続きの JS を全ページで49〜66本先読みし、トップでは商品ページ5つも先読みする（Iittala）。
- カートの地 #32a2c5 に白の文字で 2.95:1、ホバー #30c9e3 で 1.98:1。メール便可の金 2.12、順位の金銀 2.35・2.39（中川政七商店）。主の行動の地は白で 4.5 以上に。
- 絞り込みのたびにページを読み直して一番上に戻る。選んだ条件のチップが無い（中川政七商店）。
- 絞り込みの0件が白い面だけで、選んだ条件が欄から消えて外せない（中川政七商店）。
- 一覧の品切れは、ボタンが消えるだけで印が無い（中川政七商店、94点中10点）。
- SP の詳細の最初の画面に名前も価格も無い（中川政七商店、名前 y=860）。
- 買い物に要らない AI チャットの WASM 約14.2MB を毎ページ先読みする（中川政七商店、ページの5〜6割）。
- 返品の期限を「8日以上経過は不可」と「7日間」の2通りで書く（中川政七商店）。
- 一覧の名前 #989898（2.88）・値段 #c7c7c7（1.69）・札 10px で、比べる情報が読めない。購入のボタンも #989898 に白 2.88（KINTO）。
- 品切れの色の見本が押すまで他と同じ見た目（KINTO）。在庫0を HTML の data 属性にだけ持つ。
- カートに入れると約1.6秒無反応でページごと /cart へ移る。用意した知らせの窓を使わない（KINTO）。
- カートの数量が「＋ n −」で、詳細の「− n ＋」と逆（KINTO）。
- 刻印の見本の書体（約4MB×2）を刻印しないページでも読む（KINTO）。
- PC の詳細の最初の画面に名前・値段・ボタンが無い。読みものを先にし、値段 y=3,300・カートの印 y=3,171（ほぼ日手帳）。SP も値段 y=2,528。
- カートの印・入荷メールのボタンが印だけで文字が無い（ほぼ日手帳：360×64）。
- 組み合わせの窓の最初の本体が一番高い品（ONE PIECE 6,160円）。数量を2にしても値段を言い直さない。押して 1.23秒何も変わらない（ほぼ日手帳）。
- 組で選んだのに、カートで本体とカバーの2行に割れ、本体だけ数を変えられる（ほぼ日手帳）。
- 主のボタンのホバーが #ff8733 に白 2.40、種類の札 #24c2d3 に白 2.16、条件の文字 #999 2.85（ほぼ日手帳）。
- 空の YouTube の再生枠（約 3.7MB）と、送り先が日本でも Global-e（約 3.4MB）を毎ページ読む。絞り込みの条件が URL に残らない。JSON-LD が0（ほぼ日手帳）。
- 品切れの色の見本が在庫ありと同じ見た目で、押してページを読み直すまでわからない（Ferm Living：+6.7MB）。白と Clear の見本がクリームの地に 1.01:1（Ferm Living）。
- 大きさ（Small・Large）を選ぶ部品が詳細に無い（Ferm Living）。
- 送料の金額を画面に1つも書かず、構造化データにだけ63か国分ある。返品は「14日＋14日」を「up to 30 days」と書き、返送料は客の負担なのに構造化データは FreeReturn・30日（Ferm Living）。
- 絞り込みも件数も無く、並べ替えのたびに約9MB 読み直す（Ferm Living：花瓶88点）。
- 開いて15秒で国の窓、その前にクッキーと登録の窓が重なる。reCAPTCHA の 846KB を詳細だけで5回読む（Ferm Living）。
- 色とサイズの欄を詳細のページに置かず、「カートに入れる」で開く窓の中だけにする。SP のボタンは y=970 で最初の画面の外（Snow Peak）。
- 窓の行のボタンを押して 0.91秒は何も変わらず、出た帯が窓の1行目を覆う。押した行に印が無く、帯に role も無い（Snow Peak）。
- カートで送料 ¥550 は金額で言うが、5,000円までの残りを言わない。数量を変えるたびに読み直し 1.73〜1.94秒・約2MB（Snow Peak）。
- 絞り込みは「検索」で 5.12秒の読み直し、先頭へ戻り、押す前の件数もチップも無い（Snow Peak）。
- 12色のタンブラーを色ごとに別の商品にし、詳細から他の色へは y=2,455 のおすすめの段だけ（Snow Peak）。
- ナビ #a8a8a8（2.38）・品番 #afafaf（2.19）・札 白／#858585（3.69）。和文の書体を指定しない。prefers-reduced-motion が0か所（Snow Peak）。
- チャット・gdxtag・Yotpo・promolayer を開く前から毎ページ約4MB、トップのバナー1枚 3.3MB（Snow Peak）。
- 開くと品切れの色が選ばれ、ボタンの代わりに入荷通知の欄が出る。HTML は在庫のある色に checked を付けているのに、hidden の id が先頭の品切れの組で、JS がそちらへ戻す（East Fork：1.84秒）。
- カートのドロワーが空のカートの絵と「Nothing added yet.」で滑り出し、0.28秒後に中身へ替わる。押した帯のボタンは変わらない（East Fork）。
- 送料の金額が詳細・ドロワー・FAQ のどこにも無く、FAQ の1つ目が終わった催し（2026年5月の「$150 以上で送料無料」）の条件。発送の日数が詳細で 3-5、FAQ で 10-14 business days（East Fork）。
- 「この組に無い」色の見本を押すと、断りなく単品の別ページへ移り、パンくずが組の名前のまま残る（East Fork）。
- 在庫数を HTML に持つのに、残り3でも何も言わない。絞り込みの色の札が丸と × だけ。一覧の件数が 80 と 83 の2通り（East Fork）。
- 同じ「欲しいもの」の JS（Swym 375KB）を2つの置き場から3回、購入手続きの先読み 85本・2.64MB を全ページで読む。ロゴの切り替えを scroll のたびに計算し、reduced motion でも替える（East Fork）。
- 一覧のカードは $58 だけなのに、詳細を開くと variants の先頭の $185（限定の Indigo Landscape）が選ばれ、URL もその商品に替わる（Heath Ceramics）。
- 品切れの釉薬は「Sold Out」disabled（#b8b1aa に #f7f0ea 1.88:1）で入荷通知も次に焼く時期も無く、説明の面は「available year round」のまま。SP の固定の帯のボタンだけ品切れでも暗い地（Heath Ceramics）。
- 絞り込みの件数が品の数と合わない（57品の一覧で In stock 276・White 71 products）。押すと URL に robots.txt が禁止する sort_by=manual が付く（Heath Ceramics）。
- 送料の金額がどこにも無く「calculated at checkout」。JSON-LD が5ページとも0、パンくず 12px #d1ccc6（1.41:1）、写真の alt が表と裏で同じ（Heath Ceramics）。
- チャット（Freshchat 約3.8MB）・読み上げ補助（UserWay 1.3MB）・購入手続きの先読み（1.7MB）を全ページで、HTML に CSS 約320KB を埋める（Heath Ceramics）。
- 見た目が同じ黒を True Black（4.5〜8.5"）と Black（10.5"・12.5"）の2つの見本に割り、8.5" のまま Black を押すと値段が消えて「Currently unavailable」（opacity .5、白字 2.05:1）。在庫のある True Black へ移さない（Schoolhouse）。
- 作っていない組と品切れを同じ打ち消し線にし、読み上げも「Variant sold out or unavailable」（Schoolhouse）。
- 長さのボタンを 6.5" 8.5" 4.5" 10.5" 12.5" の作った順に並べ、ボタンは全長・芯々は閉じた開閉の中（Schoolhouse）。
- 仕上げの系統の絞り込みに、値の空の32品が「null (32)」として出る（Schoolhouse）。
- 返品の送料「注文額の18%」が方針ページの中だけで、詳細は「Return shipping fee applies」、フッターの RETURNS は問い合わせの欄だけ。送料の金額はどこにも無い（Schoolhouse）。
- SP で仕上げを替えても横送りの写真が替わらず、カートのボタンは y=1,135 で固定の帯も無い（Schoolhouse）。
- 一覧のカードの見本が名前の無い飾りで、押しても指を乗せても何も起きない（Schoolhouse）。
- 詳細の色の丸を押すと、PC は別の商品のページへ +1.0〜1.5MB の読み直し、SP は写真と欄だけ替えて URL が前の色のまま（Hawkins New York）。
- 品切れの色の丸が在庫ありと同じで、選ぶとボタンが同じ黒の「OUT OF STOCK - NOTIFY ME」、時期なし（Hawkins New York）。
- 一覧の件数を sr-only にだけ書き、カードの名前に色が無い（Hawkins New York）。
- 引き出しが「Your cart is empty!」で開いて 189ms 後に品の行。主のボタンが返品の保険込みの「Checkout+ | $24.98」、数を増やすとボタンの金額が4秒遅れ、行の値段は1つの値段のまま（Hawkins New York）。
- 送料無料までの残りをカートのページにだけ書き、引き出しでは言わない（Hawkins New York）。
- Product の JSON-LD 2つが改行入りで読めず、MerchantReturnPolicy の returnFees が空（Hawkins New York）。
- 一覧のカードの名前に色が無く、34件中24件が「Percale duvet cover・$230 - $455・23 colours」。alt も同じ（Tekla。Hawkins New York と同じ）。
- カートに入れてもボタンが何も言わず、API 3本を待って 2.01秒後にトースト。See the cart の引き出しは骨組みで 2.72秒、＋で小計が替わるまで約2.5秒。行の「Price:」が数2で合計になる（Tekla）。
- 詳細が23色のページを全部先読みして 9,049KB（14.25MB の63%）。メルマガの窓が寸法の窓の上に出て、カートのボタンをふさぐ（Tekla）。
- 売り場の色10色のうち4色が、一覧の値段の字として紙の上で 4.5 に届かない（Labour and Wait：Larder #d7b3a3 1.64・Hobbies #ddb510 1.67・Stationery #ff6927 2.45・Bathroom #0895a4 3.06）。
- 一覧の品切れのカードに札が無く、＋が消えるだけ。件数も札の数も画面に出ない（Labour and Wait）。
- 色の select の中で品切れの色に印が無く、選ぶまで分からない。カートの画面に送料も送料無料までの残りも無い（Labour and Wait）。
- 空のカートの画面にも Shopify の手続きの JS 1,693KB が載り、どのページも JS が 4.5MB を超える（Labour and Wait。テーマ自前の JS は約 115KB）。
- 詳細の PC の最初の画面にカートのボタンが入らない（y=1151、画面 900px。上に銘入れの注意3段落と2つの欄）。SP は y=1536（釜浅商店）。
- 銘入れの文字の欄に maxlength も字数の表示も無く、字数の決まりは 2,000px 以上下の説明の中（釜浅商店）。
- 送料（一律 1,210円）が詳細にもカートにも無く、フッターから1手・ご利用ガイドからは「こちら」で2手（釜浅商店）。
- 太さ 400 の和文フォント 2.02MB・フォームのアプリの設定 約1MB を埋めた HTML・checkout-web 1.7MB を全ページで読む（釜浅商店。一覧の写真は 717KB）。スペックの目盛りが画像で字が無い。米国からは /ja-us/ へ 302 で USD に送られ、送り先を戻す窓が無い（釜浅商店）。
- 包装を選ばずにカートのボタンを押すと、真ん中の窓で言う。選ぶ欄はボタンより下にある（能作）。欄をボタンより上に置き、欄の下で言う。
- 熨斗の名前と表書きの欄が、熨斗を選ばなくても出ていて、カートに中身の無い灰色の帯で残る（能作）。
- 送料の額と届く日が詳細にもカートにも無く、ガイドだけ。ガイドの手順の文も画面と食い違う（能作：「買い物カゴのページへ移動」「修正」）。
- 一覧の格子が読み物の後ろの PC y=13,942・SP y=16,062。目次に格子への飛び先が無い（IKEUCHI ORGANIC）。格子を題のすぐ下に置き、読み物は格子の後ろへ。絞り込みの結果のページ（読み物なし・格子 y≈428）の形を売り場の一覧にも使う。
- 詳細の購入の列が PC y=1,128・SP y=2,642 で、固定の小箱の値段の書き方が列と違う（IKEUCHI ORGANIC）。
- カートに入れると /p/cart へ移り 6〜8秒。色の行を見比べて2色目を入れるには詳細へ戻る（IKEUCHI ORGANIC）。
- 値段 #959595（3.00:1）・札 白 on #ADA485（2.49:1）・eギフト 2.03:1。同じ main.css 629KB を2回読む。詳細で使わない Stripe 1.25MB（IKEUCHI ORGANIC）。
- 色の select を替えても写真・URL・値段が替わらず、カートの行の写真も9色を積んだ1枚目（マルヒロオンラインショップ）。select の値に色ごとの写真の番号を結ぶ。
- カートに送料の行も送料無料までの残りも無い。11地域の送料の表はガイドの4章目だけ（マルヒロオンラインショップ）。
- 必須の欄が足りないとき、窓で1つずつしか言わない（マルヒロオンラインショップ：紙袋とメッセージカードが空でメッセージカードだけ。能作も同じ窓）。
- 詳細の購入の列のすぐ後に所属のパンくず14行（マルヒロオンラインショップ）。JSON-LD の brand が「洋」、店のページに h1 が無い。
- 値段・（必須）・カートのボタンの字に #f00（白と 4.00:1）を 9〜12px で使う。黄緑の帯の赤い見出し 3.45:1（マルヒロオンラインショップ）。
- 品切れのカードを残す一覧の初期の並べ方「オススメ」で、1ページ目 20枚中 15枚が SOLD OUT。件数も画面に無い（かまわぬ）。初期の並べ方は在庫のある品を先にし、格子の上に「○品（在庫あり○）」。
- 色の絞り込みの丸に縁が無く、黄 #fae24a（白と 1.31）・ピンク 1.47・グレー 1.73 が地に溶ける。色とモチーフの丸に件数が無い（かまわぬ）。
- 「お一人様3枚まで」を説明の1行目にだけ書き、個数の＋が止まらない。品切れの再入荷通知の窓のボタンが店の紺でなく黒で、入荷の時期も無い（かまわぬ）。
- 秀英角ゴシック銀の features=ALL の3本 10.13MB と、loading 指定なしの GIF 14.48MB で、どのページも 22〜43MB（かまわぬ）。
