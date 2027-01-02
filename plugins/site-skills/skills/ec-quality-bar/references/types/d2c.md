# 単品・D2C（少ない商品を深く売るブランド）

## この下位タイプで特に見ること
1商品の詳細を LP のように長く作るか、定期購入の見せ方、比較表

## 見本の実測

### Our Place（https://fromourplace.com/ ・2026-10-26 計測・調理器具・US・Shopify）
- **位置づけ**：看板商品 Always Pan を中心にした直営。今は鍋・家電・食器まで広がり /collections/cookware だけで44点あるが、詳細は LP のように長い（PC 高さ 9,503px：買う欄 3,161px → 部位説明 → 拡大写真 → レビュー 2,118px → 動画 → FAQ → Pairs Well With）。Shopify の顧客事例に掲載。
- **一覧**（/collections/cookware）：PC 3列（432px・列間24px・行間48px）・SP 2列（163px・16px・40px）。カードは 正方形の写真（台 #F6F3EB）→ 左上の札（BESTSELLER #6C674D／「$247 SET SAVINGS」#35312E、12px 600 字間0.08em）→ 右下 Quick add（44px）→ 名前（セリフ 16px）→ 入り数「8 piece」→ 一行の説明 → 価格（セールは #AF5A3C、横に「($897 Value)†」）→ 色の丸。12枠に3枠、商品でない読み物のカード（「100-Day Money Back Guarantee」ほか）を混ぜる。最初12点、「LOAD MORE」で12点ずつ（1.31秒・約0.78MB）。件数の表示は無い。並べ替えは Featured 初期値の5種。Quick add は選択の窓を出さず初めの色で入れてドロワーを開く。
- **絞り込み**：「FILTER」（113×32、2px の枠）で PC は左に幅296px の列が開く。SP は全画面シートで下に「SHOW PRODUCTS」。群は MATERIAL 4・COLOR 12＋View more・SIZE・PRICE。**選んだ瞬間に反映**（Titanium で PC 0.45秒・約0.62MB）、URL に ?material=titanium。上に「Applied Filters」の「Titanium ×」と Clear all。**ほかの群の選択肢も減る**（Titanium で COLOR が9色に）。分類のチップ7つ（33px・角丸30px・2px の枠）は帯ごと sticky top:65px。
- **詳細のファーストビュー**：PC は左に写真の列（主写真 764×577＋374px の正方形2列、列ごと sticky）、右の列 x=928・幅464 に 名前（セリフ 36px）→ 一行（20px #60605E）→ 星4.6・40,368件 → $135 → Size → Select Option。900px の中に1枚目の選択肢カードと色まで入り、ADD TO CART は y=1385 で入らない。SP は写真 390×390（4枚スワイプ）→ 名前 24px（y=502）→ $135（y=621）、ADD TO CART は最初から下に固定（358×48）。
- **サイズ**：8.5"・10.5"・12.5" の3つ割り（約149×43、選択中は #35312E の地に白）。中身は別の商品ページへのリンクで、詳細はその2ページの HTML（1.4MB ずつ）を先読みする。
- **単品とセット（選択肢のカード）**：幅464px のカード3枚「単品 $135／Cookware Duo 7点 $239.95（$284 Value・BEST SELLER）／Cookware Set 13点 $359.95（$518 Value・MOST SAVINGS）」。未選択は 2px #D2D5D8 の枠で畳み（113〜129px）、選んだ1枚だけ 3px #35312E の枠で開いて「Color:」と色の丸を出す（195〜203px、grid の .3s ease-in-out）。下に「Add Accessories」のチェックボックスのカード2枚（$99・$49）。Duo を選んでも主写真は単品のまま。
- **色と在庫**：直径30px の丸、外に 1px の輪・内に 3px のすき間、.3s cubic-bezier(.4,0,.2,1)。名前は「Color: Spice」の行で言い直す。選ぶと写真と URL（&variant=）が変わる。**売り切れの色は画面から消す**：8色中3色が JSON-LD で OutOfStock、画面は5色、読み上げ用に「5 of 5 Color options available」。入荷通知の入口は無い。
- **カートボタンの位置**：PC はボタンが流れると、ヘッダーの下（top:64px）に高さ65px の帯（名前・価格・ADD TO CART 184×48）を translateY(-65px)→0 の .15s で下ろす。SP は最初から bottom:0 に固定。
- **カートに入れる**：ページは移らず、PC 約0.56秒・SP 約0.61秒で右から幅422px（SP 全幅）のドロワー。上に「Congrats! You've unlocked free standard shipping」「$165 away from free Perfect Pot Pro 7 qt.」とバー、「$135 | FREE SHIPPING」「$300 | Perfect Pot Pro 7 qt.」の**2段の目標**。数量（高さ32px の − 1 ＋）を増やすと $270・「$30 away」に言い直す。下は Pairs Well With（「17% off when bundling cart items」）→ Add gift note → Subtotal → CONTINUE TO CHECKOUT。送料の行は無い。落ち着いた後の通信 約1.21MB。/cart は robots.txt が禁止。
- **買う前の不安**：「Free shipping $135+／100 day trial／Free returns」を告知バー（40px、3本が回る）・トップの帯（109px）・詳細のボタンの下と3つの印・ドロワーで繰り返す（0手）。ボタンの下の郵便番号（最初から 94104-4901 が入っていた）を押すと欄と「Check Shipping」。返品の条件（発送から100日・送料は返金しない・1つずつ別の箱）はフッター Support → Returns の先だけで、詳細の印「Free Shipping & Returns」はリンクではない。$135 未満の送料の金額は見つからなかった。Klarna「From $23/month」。
- **見た目**：地 #FCFAF6・文字 #35312E（12.36）・説明 #595752／#60605E・ボタンとセール価格 #AF5A3C（白文字 4.83）・札 #6C674D。ドロワーの「Congrats!」だけ #080AE9 の青。見出しは ITC Cheltenham（Light 300 を 48〜60px、行間1.1）、UI は Calibre（ボタン・ナビ・札は 600 大文字・字間0.08em）。動きは cubic-bezier(.4,0,.2,1) が21回、.15s が23回・.3s が4回。prefers-reduced-motion はカートの数の点滅だけを止める1か所。
- **データ**：詳細は ProductGroup（variesBy Color・hasVariant 8、売り切れも Offer に残る）＋AggregateRating（4.6・40,368）＋BreadcrumbList（アプリ「SchemaPlus」）＋FAQPage。一覧は OfferCatalog＋FAQPage。alt の無い img は0。
- **重さ**：PC top 20.93MB / list 17.97MB / item 29.34MB / guide 16.57MB（SP 19.44 / 18.04 / 28.98 / 17.00MB）、解析・広告タグ（約5.3MB）を除いて。JS が毎ページ約12〜15MB（Yotpo 2本・Attentive・bundler・Amplitude・Klaviyo・Klarna・PDQ ほか）、詳細は56ホスト。同意バーは SP 195px（画面の23%）、割引の窓は SP で全画面。

### BASE FOOD（https://shop.basefood.co.jp/ ・2026-10-29 計測・完全栄養食のパンと麺・日本・Next.js 自前＋Stripe）
- **位置づけ**：7シリーズ31品＋スタートセット4。定期便（継続コース：初回20%オフ・2回目以降10%オフ・4週ごと）が主役。色と文字をトークンで持つ（`--bf-text-primary` #2a2a2a・`--bf-text-secondary` #5a5a5a・`--bf-surface-neutral` #f0f1eb・`--bf-button-primary-bg` #fac83c・割引 #f05e88、字の大きさ 10〜60px の14段に行の高さを対で）。書体は Morisawa Fonts の和文ゴシック1つ。
- **一覧**（/products）：絞り込み・並べ替え・件数・ページ送りは無い。六角形の印＋シリーズ名 18px/700＋一行の説明の下に、PC 5列（カード 288×387）・SP 2列（194×334）。カードは包みの写真 145px・名前 22px/700（SP 18px）・「¥204~」18px＋「（税込）」12px・一行の説明 12px #5a5a5a。~ の値は定期便の初回の1袋の値で、一回のみの ¥255 は一覧に出ない。img 113枚中57枚が lazy。
- **詳細のファーストビュー**（/products/basebread/chocolate）：PC は左に小窓9枚の縦の列＋大きな写真の横送り、右の列 x=928・幅432 に シリーズ名 16px → 名前 24px/700（y=162）→「¥204~ /袋（税込）※」20px → 説明 → 星と1,870件 → 種類のカード（y=486）。カートに追加は y=1303 で最初の画面の外。SP は名前 y=754・価格 y=799 で画面に入るが、カートに追加は y=1915。
- **種類（味）**：13味を 100×132 のカード（地 #f0f1eb・角4px・選んだ枠 2px #2a2a2a、名前 14px・価格 12px）で横に並べ、48px の丸い前後ボタンと進み具合の線。中身は別の商品ページへの `<a>`。¥204／¥231／¥186 の違いがカードの中で比べられる。
- **購入方法（定期便と一回）**：「購入方法：」と「※カート内のすべての商品に適用されます」の下に、role="radio" のカード2枚。継続 432×305（2px #2a2a2a、¥204/袋・初回20%OFF・初回限定の栗あん1袋と15,000マイル・4週間ごとに自動でお届け・いつでもスキップ・解約が可能※3・「詳細を見る」＝幅640px の窓）／一回のみ 432×76（2px #c8c8c8、¥255/袋）。色と枠を .15s cubic-bezier(.32,.72,0,1)。※3 は「配送日の5日前まで」。
- **数量と金額**：select 82×56（角いっぱい）、選択肢 0,2,4,…,12,16,20,…,120 の19、**初期値12**。右に札「初回20%OFF」→ 打ち消し ¥3,060（12px）→ ¥2,448（32px/700 #f05e88）→「2回目以降10%OFF：¥2,748」（12px）。16袋で ¥4,080／¥3,264／¥3,664 に通信なしで言い直す。2回目以降は1袋 ¥229（255×0.9 の切り捨て）。
- **最低額**：ボタンの下に「合計金額¥2,600（税込）以上から購入できます」12px/700。12袋（¥2,448）では「今すぐ購入」が disabled（#c8c8c8／#f6f7f2 1.55:1）、16袋で押せる、カートに12袋入れた後は12袋でも押せる（カートと合わせて数える）。足りない金額は言わない。
- **固定の帯**：購入の列を過ぎると（PC スクロール約1,700px、SP 約2,400px）下に出る。PC は 800×76 の丸い帯（#f0f1eb、下から24px）に「商品の特徴」「レビュー」のリンク・小さな写真・名前・¥204~・「数量を選ぶ」261×44、SP は 390×71 の白に名前・価格・「数量を選択」150×44。opacity と y 16px を .15s。押すと購入の列（数量の select）へ戻る。
- **カートに入れる**：ページは移らず、PC 238ms・SP 204ms で下の中央にトースト（309×53、#5a5a5a・白14px・角5px、role="status"・aria-live="polite"、0.35s で入り約4秒）「✓ カートに追加されました／カートを確認」。ヘッダーのカートに袋の数（18×18、#f05e88 に白10px）。カートの絵を縮めて弾ませる keyframes（package-catch・badge-pop .42s）は reduced-motion で止める。
- **カート**（/cart）：古い配色のまま（紺 #00508c・桃 #ff6478・題 #5a5a5a）。品の行に数量の select と「削除」。2,600円未満は紺の帯「合計金額2,600円以上からご購入いただけます。」とレジに進むを薄く（#8cb4dc 2.17:1）。右に「継続コースにする」の切り替えと合計 32px。**送料の行は無い**。一回のみに切り替えると面に「初回¥0、2回目以降¥0お得」と出る。空は「ショッピングカートが空です。」と「買い物を続ける」。
- **買う前の不安**：送料500円（全国一律）・支払い・返品（客都合は不可、不備は到着後2週間以内）はショップのどこにも無く、フッター → 会社サイトの特定商取引法の表示（1手、別のサイト）だけ。届く日は詳細に無い。
- **データ**：JSON-LD はどのページにも0。一覧と詳細は h1〜h3 も0。画面のパンくずはある。詳細の img 134枚中33枚に alt が無く、小窓のボタンの名前が「basebread_chocolate-0」。
- **重さ**：PC top 34.95MB / list 23.06MB / item 23.15MB / cart 20.29MB（SP 30.76 / 22.62 / 22.58 / 20.25MB、解析・広告タグを除く）。JS が毎ページ約17〜19MB、うち Stripe 約3.7MB（トップ・一覧・空のカートでも）、タグの中継 /g-metrics/ 約2.1〜2.3MB、レビュー u-komi 574KB。Morisawa の Web フォントが毎ページ約3MB。トップは動画 5MB を2回。load は item 22.6秒。

### Graza（https://www.graza.co/ ・2026-11-03 計測・オリーブオイル・US・Shopify）
- **位置づけ**：ブルックリンのオリーブオイルの直営。油は実質3種（Drizzle 500ML・Sizzle 750ML・Frizzle）で、形（Squeeze・Glass・Refill Can・Spray）と組（Duo・Trio）を売る。全商品 16件。サイトとしての事例集・受賞は確かめられなかった。
- **一覧**（/collections/all）：PC 4列（321px・列間32px・行間50px）・SP 2列（167px・16px・45px）。カードは 3:4 の写真（角20px）→ 名前 20px → 一行 16px → 値段入りのボタン「Add – $45」317×34。件数・並べ替え・レビュー・在庫の印は無い。指を乗せると2枚目の層（動画）が opacity .25s。16枚中14枚が隠れた autoplay の動画（1080p・7.2Mbps）を持ち、一覧 PC 149MB。
- **絞り込み**：題の下に4つのタブ（ページごと移る、OLIVE OIL で 3.07秒）と、「SELECT FORMAT」の絵つきの丸 48px 4つ（Squeeze・Glass・Refill Can・Spray）。**押した瞬間に反映**し PC 0.64秒・SP 0.74秒、通信 128KB、URL に `?filter.p.m.collection_filters.format=…`、2つ選ぶと「または」。一覧は opacity .25s で薄くなるだけで骨組みは無い。件数は出ない。
- **詳細のファーストビュー**（/products/duo-glass）：PC は左半分に写真 720×900（丸い見本6つ）、右に 題 60px（ITC Garamond Condensed・y=80）→ 値段（y=213）→ 星 4.9・4,568件 → 購入の列 480×614（#FFF4EC・1px の枠・角20px）。**900px の中に形・数・買い方・頻度・ボタン（y=838）・約束の1行まで入る**。SP は写真 390×488 → 題 y=576 → 値段 y=687、ボタンは y=1288 で外、固定の帯は無い。
- **形のカード（Select Product）**：Squeeze／Glass の2枚 215×95（左40%に絵、選んだ方は #9EEF80、Glass の上に「New!」の帯 20px）。中身は別の商品で、押すと 0.15秒で値段・写真・数の札が替わり 2.7MB 読むが、URL は duo-glass のまま、副題も「Drizzle & Sizzle Set」のまま。
- **数のカード**：1・2・3・6組の4枚（間隔10px、数 20px・単位 12px）。上に濃い地 #3C422E の札（Apercu 10px・高さ28px以上）で「+15% Off」「Free Shipping +13% Off」。札は買い方で替わる（1回にすると「+3% Off」）。押すとボタンの文字まで PC 0.05秒。札の率は定期便の率と打ち消し線からの率を足した数（1組：12%＋3% ＝「15%」、実際は $43.98→$37.82 の 14.0%）。
- **買い方**：初めから定期便。One Time Purchase／Subscribe & Save の2行（約56px・点線の区切り・丸 20px）、行の右に打ち消し線と値段 14px。頻度は Every 1・2・3 Months の自前の listbox（32px、開くと height .25s で 96px）。ボタンは「Subscribe – $43.98 $37.82」「Add to cart – $43.98 $42.98」。下に 14px「Skip, Edit or Cancel Anytime」。定期便の率は Duo Glass 1組 12%・2組以上 10%、Duo（Squeeze）10%・7%、単品の Glass 1本 5%・2本以上 10%。
- **値段の中身**：Duo Glass の打ち消し線 $43.98 は、Sizzle Glass $19.99 ＋ Drizzle Glass $22.99 ＝ $42.98 より $1 高い。1回の値段 $42.98 は単品2本の合計と同じ。Squeeze の Duo は $37（$16＋$21）で打ち消し線なし。2・3・6組は $69・$102・$199（Squeeze）、$86・$129・$257.88（Glass）。
- **カートに入れる**：ページを移らず、PC 1.17秒・SP 1.06秒で右から 384px のドロワー（transform .25s ease-in-out、頭は #D1E030 の 60px）。一覧のカードからも 1.04秒。中身は品・「QTY: 1 (−) (+)」・おすすめ5枚の横送り（同じ品が2回ずつ）・Subtotal・Checkout。**送料も送料無料までの残りも無い**。＋で数を2にすると 0.91秒で $37→$74（詳細の「2 Sets」は $69）。数の上限は input の max=10。/cart は空の地に「Back to Shop」とドロワーが開いた状態。
- **状態**：品切れは一覧のボタンが「Sold Out」（disabled、地は #D1E030 のまま・写真もそのまま、商品の .js は available: true）。空のカートは線画と「Looks like your ca(r)t has some issues」と「Shop Olive Oil」。2ページ目で全面の値引きの窓（Alia の「You've got a special discount!」と用途4つのボタン）。
- **買う前の不安**：送料の金額はどこにも無い（配送ポリシーのページは題だけ、FAQ は日数だけ、JSON-LD は1組でも shippingRate 0）。届く日は FAQ に「処理 3〜5日＋配送 3〜6営業日」、米国内だけ。返品は「生もの」で受けない。FAQ は足元から2手。定期便は「up to 19% off」、3回目から小物。
- **配色・文字**：文字は #3C422E の1色、地 #F6E6D9・面 #FFF4EC、主のボタン #D1E030、選んだ状態 #9EEF80。文字と地はどれも 7:1 以上（7.17〜9.65）。ボタンは丸い枠に 6px の市松の影を 4px ずらし、ホバーで前面が translate(4px,4px) .3s。区切りは全部 1px の点線。本文・値段・ボタンはタイプライター体 GT Alpina Typewriter（PC 16px・SP 15px）、題は ITC Garamond Condensed（60〜120px・字間 −1.44〜−3.6px）、札は Apercu。woff2 は1ページ 308KB。
- **データ・重さ**：詳細の JSON-LD は Product＋Offer＋AggregateRating と ProductGroup（4つの量）。一覧は BreadcrumbList。重さ PC：top 96.16MB／list 148.97MB／item 52.23MB／cart 46.72MB／FAQ 48.49MB。メニュー（Shop の中）に隠れた autoplay の動画5本が毎ページ約37MB。reduced motion で再生は止まるが5本とも読む。JS は毎ページ約9MB（詳細では checkout-web の JS 約1.6MB も先読み）。

### Fellow（https://fellowproducts.com/ ・2026-11-07 計測・コーヒーの道具（電気ケトル・グラインダー）・US・Shopify 自前のテーマ）
- **位置づけ**：電気ケトル Stagg EKG・グラインダー・コーヒーメーカーを主に、カップ・豆・替えの部品まで約440品。主力の品は「型 × 色」の1ページで深く売る（詳細 PC 高さ 10,260px：購入の列 2,394px → How it works → Take a closer look → What is Studio Edition? → Compare Kettles → Reviews 2,852px → FAQ → You May Also Like）。サイトの事例集・受賞は確かめられなかった。
- **一覧**（/collections/kettles、6品）：PC 4列（323px・列間29px・行間48px）・SP 2列（175px）。カードは 4:5 の写真（地 #e5e7eb）→ 星と評価 14px → 名前 14px → 値段 12px と色見本（直径12px）2つ＋「+8」10px。整備品は黒の札「Refurbished」と枠の「20% off」、打ち消し線と #9d523a の値段と「Save $35」。件数「6 items」12px。上に型ごとの写真カード6枚の横送り「Categories」。main の img 14枚中 10枚 lazy。
- **絞り込み**：「+ Filter & Sort」で左から 400px（SP 386px）の窓が 0.20秒。並べ替えの select（Featured）と「Color / Material」9色に件数「Pink (2)」。色を押すと約 1.5MB 読んで、窓の下に「Apply Filters (2 results)」220×40 と「Remove all」。押して 0.45秒・104KB で反映、URL に sort_by=manual と filter（robots.txt は sort_by を禁止）。反映後は写真がその色の写真に替わるが、色見本は替わらず、星と評価が消える。チップは「Filter & Sort (1)」と「Clear All」だけ。押せるのは 16px の丸だけ。
- **詳細のファーストビュー**：PC 900px に 名前 32px（y=153）・値段 14px（名前の右端）・星「4.6 | 2245 Reviews」・Model・Color 10・保証の窓（Mulberry 290×42 ×2）・在庫「In Stock + Ready to Ship」・数量 117×40 と Add to Cart 479×40（y=719）・分割払い2行まで入る。写真は主 790×820 の下に 394×493 を2列で6枚（最後は 841KB の GIF）。写真の列と購入の列は両方 sticky。SP は名前 y=732、Add to Cart は最初から下に固定。
- **型と色（値段が色で違う）**：Model（Pro／Pro Studio Edition、53×32・143×32、未選択の枠 #e0e0dd）× Color（直径22px、本体と取っ手の2色を半分ずつの丸、間 10px）。木の取っ手の8色 $199.95、Matte Black・White $179.95、Studio $199.95／$229.95。色を押すと 0.27秒・767KB で値段・分割払いの額（$18.05→$16.24/mo）・写真・?variant= が替わる。Studio を押すと、その型に無い8色は幅0で消え2色が残る（言葉の説明なし）。
- **品切れ**（Stagg Pour-Over、3色中2色が品切れ）：Matte White は斜線と opacity .5 で残り、選ぶと灰の点「Sold out」・数量 disabled・白地に黒い枠の「Notify Me When Available」。入荷の時期なし。Polished Steel は見本ごと出ない。
- **カートに入れる**：type="submit"。押して PC 0.40秒で opacity .6、1.14秒で disabled、1.46秒で右から 420px（SP 全幅）のドロワー（<modal-dialog>、role・aria-modal なし、URL に ?modals=cart-drawer-dialog）。同時に Mulberry の iframe の窓「Add Extended Protection」が重なり、**$44.95 の 5 Year が最初から選ばれた状態**、断るのは下の文字のリンク「I don't want to protect my purchase」。保証の無い $29.95 のマグは窓なし。通信 1,583KB。
- **ドロワー**：頭に $75 までのバー 400×10（地 #dfdfdf・#307f0f）と「Add $45.05 to get free US shipping.」、届くと「Congrats, you've got free US ground shipping.」と合計の上に #9d523a の「Shipping　Free」。届く前は Shipping の行が無い。品の行（写真 120×150・Model・Color・数量 116×38・ごみ箱）、＋で PC 1.18〜1.42秒（88〜115KB）で言い直す。「Add Gift Box + Note」、おすすめ（PC「Why Not Add」、SP「You May Also Like」は $200・$400 と丸めた値段）、足元に「200K+ 5 Star Reviews | Easy 30 Day Returns」。/cart は ?modals=cart-drawer-dialog でトップとドロワー。
- **買う前の不安**：告知の帯（回る）の1本と、ボタンの下の「Fast + Free US Shipping｜30-day Returns｜2+ Year Warranty」12px（リンクでない）・Shop Promise の「Free returns」。送料の金額はどこにも無く、案内は「calculated by our carriers at checkout」「1-2 business days」で出荷「up to 10 days」で届く。
- **配色・文字**：地 #fff、文字 #1e1e1f（16.66）、副 #767474（4.65）、差し色 #9d523a（5.67）は値段と送料の行と札だけ。ボタンは #1e1e1f の丸（角 1000px）、ホバー #767474。見出しは Fellow Solar（トップの題 40px 500・字間 −1.6px）、ほかは Söhne 400 の1つの太さで 32・24・14・12・10px。動きはボタン .15s ease-in-out、頭の出し入れ .4s cubic-bezier(.25,.46,.45,.94)。
- **データ・重さ**：詳細は Product・AggregateRating（4.6／2244）・BreadcrumbList・FAQPage、一覧は ItemList・BreadcrumbList。Offer は1つで price $179.95 と sku（$199.95 の色）が食い違う。PC top 21.98MB／list 19.64MB／item 27.63MB／cart 23.50MB／guide 19.46MB。JS 15〜19MB（checkout-web 158本 3.8MB を毎ページ）、詳細は 86ホスト、同じ2書体を13本・約 1.8MB。最初の訪問で中央に 800×600 のメール登録の窓（Attentive）。

### BALMUDA（https://www.balmuda.com/jp/ と https://store.balmuda.com/ ・2026-11-14 計測・家電（トースター・ケトル・扇風機ほか）・日本・自前の CMS＋JSP のストア）
- **位置づけ**：約20の製品を、製品ごとに作り分けた長い製品ページ（The Toaster Pro は PC 高さ 14,602px）で語り、買うのは別ドメインの「商品を購入」の画面（noindex）。製品は Red Dot・iF・グッドデザイン賞を受けているが、サイトの事例集・受賞は確かめられなかった。
- **一覧**（/jp/products/、27枚を1ページ）：カードの幅を3段にする。New の2枚は1列 980px（写真 369px）、Kitchen の先頭の看板2枚は2列 476px（326px）、ほか 309px（215px）の3列。SP は New 350px、ほか2列 167px。カードは 色の点 13px（slick の nav、押すとその色の写真へ、4秒ごとに 700ms cubic-bezier(0,.38,0,.54) で自動送り、指で止まる）→ 名前（SVG 画像、alt なし）→ 値段 16px「¥ 46,200（税込）」→ 説明 12.8px #999 → 「詳しく」（#999 の地に白）と「購入する」（白地に #999）の 120×34・角 22px。絞り込み・並べ替え・件数・送りは無く、6つの線画の分類（New・Kitchen・Air・Lighting・Other・Accessories）が 500ms で章へ飛ぶ。
- **製品ページ（Pro）の最初の画面**：ヘッダー 100px → 製品の帯（9つのタブ、右に「販売店」と緑の「購入」90×32）→ 100日返金の告知の帯 → 全面の写真。PC 900px に値段は無く、値段 ¥46,200 は y=1,838、ページの中の購入は y=1,918。PC は帯が流れて固定の購入なし、SP は上に 390×54 の帯（購入 65×28）が固定。値段は store の API から取り、届くまで opacity 0（DOM 2.92秒 → 値段 3.44秒）、失敗すると出ないまま。
- **選択画面（Pro、KTT03JP）**：単品3色＋期間限定のセット3種×3色の12枚を同じ形のカードで。PC 3列（353×543／セット 353×605、間 10px）、SP 2列（171×382）。カードは 写真 233px（alt は色名）→ 名前 22px → 色 13px「Black × Gold」→ 丸 30px（2px #ddd）→ 値段 31px「¥46,200（税込）」→ **出荷予定日 14.4px #4ba53a「11月14日出荷予定」**。カードのどこを押しても選べ、2px rgba(75,165,58,.976) の枠と丸の緑（.5s／.3s）。値段は 46,200／46,500／49,300／49,000円。「選択して進む」320×54（PC はカードの下 y=2,804、SP は sticky で 351×54）。
- **品切れ**：20の選択画面の83枚のうち、出荷予定72・「完売しました」5・「次回入荷未定」6（2026-11-14）。品切れは `li.not-sale` で pointer-events:none、出荷予定日の行だけ #808080・15.2px。写真・値段・丸はそのまま、入荷通知の入口なし。1枚しか無い画面は、売れていなければ自動で選ぶ。
- **選び忘れ**：選ばずに押すと、題の下に「商品を選択してください。」13px #f00（斜体、role なし）。画面は動かず、PC で下まで送ってから押すとエラーは画面の 2,159px 上（SP 2,534px 上）。
- **色の名前**：同じ色を、製品ページ「ブラック」・一覧の画像と点「blackcopper」・選択画面とカート「Black × Gold」と3通りに呼ぶ。
- **付属品**：選んで進むと「アクセサリを追加」の1画面（5.02秒）。ステンレストレイ＆アミセット ¥2,420 の1枚と「追加」140×46（#999 → #4ba53a、.3s、**最初はオフ**）。「詳しく」は全画面の白い窓（opacity 1s）、閉じるは 50×50 の丸だけで Esc で閉じない。
- **カート**：ページを移る（5.80秒、+3.3MB）。PC は左に品、右の #fafafa の列に **内訳5行（商品合計・ラッピング合計・送料・手数料・合計（税込））、0円の行も出す**、クーポン、「購入手続きへ」280×50、支払い方法5つ。下に「よくある質問」9つ。SP は「購入手続きへ」390×54 を下に固定。数量は 60×32 の箱 → 自前の 1〜10 のリスト（80×250、1行 50px）→ 選ぶとページを読み直す 3.95秒。品の行の下に「メーカー保証を1年間延長」の1行と、ギフトラッピングの窓（シール付き ¥880・ご結婚祝い ¥660・HAPPY HOLIDAYS ¥880・なし（最初）、シール6種は無料）。
- **買う前の不安**：送料は 3,300円以上無料・未満 550円（ご利用ガイドと製品ページの最後）。カートは「送料 ¥0」だけで条件を言わない。返品の日数が場所で 7日（ガイド、破損の連絡）・14日（カートの FAQ、未開封）・30日（返金保証、ガイドは発送日から・製品ページは購入日より）・100日（11月30日までのキャンペーン）と4つ。製品ページの最後に「メーカー保証を1年延長・30日間の返金保証・全国どこでも送料無料」の3つ。発送は13時締めの翌日（ガイドの表）。
- **見た目**：ヘッダー #222、地 #fff と選択画面の #fafafa、文字 #333／#222、押すものは緑 #4ba53a（白字 3.11）と灰 #999（2.85）。緑は CSS に www 57回・store 91回。英字は自前の Gotham、本文は Open Sans＋游ゴシック、飾りは Adobe Fonts の bodoni-pt・baskerville。一覧のカードは3枚ずつ opacity 1s／.9s .22s／.9s .35s・transform .6s cubic-bezier(.15,.72,.56,.98) でずらして出る。prefers-reduced-motion は /jp/toaster/ の CSS だけ。
- **データ**：JSON-LD は6ページとも0。一覧の画像 148枚中 141枚が alt 属性なし、製品ページ 41枚中 15枚。store は lang 空・h1 は選択画面だけ。
- **重さ**：PC top 11.18MB / list 21.39MB / 製品ページ 25.97MB / 選択画面 1.94MB / 空のカート 1.70MB / guide 1.67MB（SP 6.61 / 5.38 / 10.04 / 1.87 / 1.62 / 1.27MB）、解析・広告タグを除いて。www は画像が9割以上（製品ページ PC の画像 24.49MB、1枚 4.43MB の JPEG）、store は ptengine 342KB と Pinterest 160KB が自前より重い。SP のトップは desktop のヒーロー 2,598KB も読む。

### teenage engineering（https://teenage.engineering/store ・2026-11-19 計測・楽器と音響機器・スウェーデン（US の倉庫から出荷）・React の自前のストア）
- **位置づけ**：製品の会社の直営ストア。143品（品切れ 25）を /store に全部並べ、分類 12個のリンクで絞る。OB–4（スピーカー）は8色を別の商品・別の URL にし、色で値段が違う（black $579・red／white $629・gray／ochre／navy／orange $679）。
- **一覧**（/store/audio、27品）：12列の格子に幅2種のタイルを混ぜる。PC 647px（81枚）と 316px（62枚）、写真の枠 647×382／316×382（台 #f5f5f5、角0）、間 横14px・縦33px。SP 354px と 173px（間 8px、写真の台は角丸 約10px）。カードは写真・名前・値段（19.1px、2行）・＋（PC 14.7px 角、hover で scale 1.5、入れている間 1.75。SP 19.9px 角）だけ。品切れは値段の場所に「sold out」と書き＋を消す。値引きは右上に黒の丸い札「-30%」と打ち消し #767676。件数は分類の行の右端「27 products」（SP では出ない）。並べ替え・絞り込みは無い。分類を押すと URL が替わりページの中だけ描き直す（cables で 240KB・20本）。SP の分類は「shop ∨」の select。lazy 134／144。
- **詳細の最初の画面**：PC は左半分が写真の台（2枚・矢印 58×58・点 7px）、右の 480px の列に 名前 y=184（39.7px／300）→ 値段 y=228（39.7px）→「ships from the u.s.」→ 色の名前 → 見本 y=356（44×44 の四角・間 15px）→「add to cart」y=414（480×73、#0f0e12 に #f5f5f5）。SP は grid-template-areas "title" "selectors" "stock buy" で、見本 39px の丸（y=462）、値段 28.7px と在庫の言葉の右に 84×84 の #fab413「buy」（y=524、844px の中）。
- **色と品切れ**：見本は a 要素のリンク、押すと URL・写真・名前・値段が替わる（navy で 41KB・8本）。選んだ色に PC 7px の四角・SP 8px の点、明るい色は 1px #ccc の枠。品切れの色は -45° の斜線 #e5e5e5（navy の上 9.15:1、mind games #fffffc の上 1.26:1）。選ぶと在庫の言葉が「sold out」、ボタンが #0071bb の「notify me」（SP「notify」）。押すと 720×464 の窓：email・「18歳以上で同意」（必須）・ニュースレター（未チェック）・submit。入荷の時期は書かない。見本の名前は sr-only で、指を乗せても出ない。
- **カートに入れる**：押して 25ms でボタンの中をスピナーに、POST 2本（26ms・358ms）、0.78秒で文字が戻る。PC は右下に緑 #006837 の袋 47×90（数入り、/store/checkout へのリンク）が .2s ease-in で上がって残り、ヘッダーの store の記号にも数。SP は下に #0f0e12 の帯（写真・名前・「added to cart」・白い丸の「show」）が .2s で上がり 3.0秒で下がる。中身・合計・送料は入れた場では出ない。/store/checkout は robots.txt が禁止（開いていない）。
- **付属品**：詳細の下に accessories 4枚と related 4枚（同じ OB–4 の別の色、値段つき）。タイルは #f5f5f5 の地に、上に名前と値段・真ん中に写真・下に文字だけの「add to cart」（入ると青 .7）。品切れは「sold out」。
- **買う前の不安**：PC の詳細とフッターに送料の語が0。SP のフッターにだけ「free shipping over $120* ／ 14 day return policy」（21.5px）。terms：$120・€120・1200 SEK 以上は無料（field desk を除く）、それ未満の金額はどこにも無い。返品は受け取りから14日、返送料は客、送料は返さない、保証 12か月。フッターの「returns」の先はメールと注文番号の申し込みフォームで、条件は terms の中。
- **見た目**：灰の段（#e5e5e5〜#272727）と黒 #0f0e12、写真の台 #f5f5f5。彩りは働きに1色ずつ：青 #0071bb（通知・リンク 10回）、緑 #006837（袋）、黄 #fab413（SP の buy）、赤 #c0262c（誤り）。書体は Univers TE（te-20／te-40、Light 300 と Thin 100、woff2 18〜23KB、詳細で計 64KB）、日本語は端末のヒラギノ。大きさは 100vw に係数をかける5段（980px 基準で 9・13・18・27・36、767px 以下は係数が倍）：1440px で 13.2・19.1・26.4・39.7・52.9px、390px で 7.2・10.3・14.3・21.5・28.7px。字間 normal、行間は字の 1.11〜1.15 倍。prefers-reduced-motion は CSS に0。
- **データ**：Product の JSON-LD は JS で後から足す。Offer は SE 6995 SEK・US 629 USD・GB 525 GBP・EU 599 EUR（eligibleRegion）と地域なしの 599 USD（画面の $629 と違う）。BreadcrumbList は store → 品。値段の h2 は HTML で空、products.json を待って PC 2.16秒で出る（最初の描画 1.06秒）。alt の欠け 0、/store の h1 は空。
- **重さ**：PC top 3.50MB / list 1.90MB / item 1.55MB / guide 1.34MB（SP 2.53 / 1.77 / 1.56 / 1.34MB）、解析を除く。毎ページ products.json 464KB（335品・6つの価格表・3つの市場の在庫）と Google タグ 1,106KB。画像は avif の w=768（SP w=480）で1枚 33〜57KB。

### Craighill（https://craighill.co/ ・2026-11-23 計測・机と身の回りの金属の道具・US（ブルックリン）・Shopify 自前のテーマ「Foundry Shopify」）
- **位置づけ**：真鍮・ステンレス・アルミの道具 42品（ItemList）。仕上げ（Finish）で値段が違う品がある（Standing Bowl — Small Round：Polished Aluminum $145／Matte Black・Alpine・Moss $130、Best Wine Key：$98／$128／$148）。色・字・余白・動きを CSS の変数で持つ（--gray-950 #0C0D0D〜--gray-50 #FAFAFA の13段、--orange-500 #FF6600、--motion-duration-fast .15s／md .3s／slow .5s／xl .8s、--motion-ease-out cubic-bezier(.16,1,.3,1)）。どのページも最初に全画面の登録の窓（Alia）。事例集・受賞は確かめられなかった。
- **一覧の写真**：壁 rgb(205,205,203)・台 rgb(246,246,246) の境目を、Home の写真12枚中11枚で高さの 75.1%（213px 中 160 行目）にそろえる（ファイル名に horizon_matched。真上から撮った盆だけ外れる）。詳細の主写真・引き出しの行の写真も同じ線。品の大きさは実寸に比例させない。
- **一覧**（/collections/home、13品）：VIEW 1（PC 3列 453×639・写真 453×567＝4:5・列間 20px、SP 2列 170px）・VIEW 2（1列、左に「(A)」〜「(M)」の記号・名前・3行の箇条、中央に写真 740×925、右に見本と長い説明）・VIEW 3（PC 6列 170×213、SP 3列 110×138、写真だけで名前と値段は指を乗せたとき）。1回に出す数は 12／6／24（PAGE_SIZE）、写真の sizes も替える（VIEW 2 で +1,714KB）。ボタンは「1」「2」「3」の字だけ 6〜8×20px・#A6A7A7（2.41:1）、読み直すと VIEW 1 に戻る。カードは名前 16px（GT Alpina Condensed・大文字）・一行 14px #696969・「$ 98」・「4 colors」。指を乗せると情報を .15s で消して「DISCOVER MORE」と 20px の見本、写真は2枚目へ .3s、見本に指でその色の写真。絞り込みは無く、売り場のタブ5つ（MD Nichrome 50.4px、外は #878888 3.55:1）。SORT は7つのラジオ。件数は画面に無い。LOAD MORE（125×28）で 12 → 24（0.21秒・通信なし）→ 36（0.42秒・?page=2）。品切れは値段の場所に「SOLD OUT」。
- **詳細の最初の画面**：PC は左に写真 728×910（小窓 70×70 を3枚）、右の 462px の列に 売り場名 y=195 → 名前 y=245（MD Nichrome 800・60px・2行）→「$ 145」y=401（16px）→ 3行の利点 → Finish の見本 y=710（32×32 の丸）→ ADD TO CART y=839（462×40・角 500px・白／#0C0D0D 19.46:1、ホバーで #FF6600 2.94:1）。下端 879 で 900px に入る。SP（390×664）は名前が 60px で3行・y=821、値段 y=1,044、ボタン y=1,491。
- **仕上げと在庫**：見本は仕上げの写真の丸。品切れの Matte Black は見本がほかと同じ見た目（opacity 1・線なし）。押すと 0.25秒（SP 0.30秒）・+164KB でボタンが「SOLD OUT」（disabled・opacity .5）、下に同じ幅の「NOTIFY ME WHEN AVAILABLE」462×40（Klaviyo）、値段 $130・写真・URL（?variant=）を替える。値段の書き方が最初の HTML の「$ 145」から JS の「$130」に変わる。入荷の時期なし。一覧のカードは $145 の1つだけで「〜から」なし。
- **SP の固定の帯**：position:fixed・bottom:65px（下のナビ 65px の上）に 390×61・ボタン 350×40。購入のボタンが画面に無い かつ フッターが画面に無いとき（IntersectionObserver 2つ）、translateY(100%)→0 と opacity を .3s。押すと #product-form を requestSubmit()。PC は無い。
- **カートに入れる**：テーマの引き出し（data-free-shipping-threshold 12500）は隠れ、アプリ Rebuy の引き出しが出る。SP の帯から押して 0.11秒で下から出始める（全画面、top を .25s ease-in-out）が中身は空のカートと「$ 125 away」のまま、0.78秒で購入の列のボタンが「ADDED TO CART」、0.97秒で品の行と「$ 81 away from free shipping」・342×4 の棒（#FF6600 on #E4E4E4）35%、1.30秒で上がりきる。＋は 1.43秒で「$ 37 away」、印なし。PC は 718px（画面の半分）を right .25s で約0.42秒。下に「3 - 6 day US delivery／Free US shipping $125+／Complementary returns」。送料の金額は無い。/cart は robots.txt が禁止。
- **買う前の不安**：$125 未満の送料の金額はどこにも無い（/policies/shipping-policy は本文が空、FAQ は「US $125・海外 $250 で無料、海外は手続きで見積もり」）。返品は返品のページ「購入から30日・返送料は客の負担」と、FAQ・詳細の FAQ「到着から30日・無料」、回る3行「Free 30 Day US Returns」、JSON-LD FreeReturn が食い違う。11月23日〜12月24日の注文は45日（FAQ）。発送は FAQ「同日〜翌営業日」、トップと引き出し「3 - 6 day delivery」、JSON-LD 処理 1〜3日＋輸送 3〜7日。
- **データ**：詳細に ProductGroup（hasVariant 4、仕上げごとの availability）・AggregateOffer（130〜145）・OfferShippingDetails（shippingRate 0）・MerchantReturnPolicy（30日・FreeReturn）・FAQPage。weight が value 839・unitCode「lb」（仕様は 1 lb 9 oz）、VideoObject の contentUrl が {"error":"json not allowed for this object"}。パンくずは Home → Products（トップ）→ 名前。指を乗せた写真の alt が「dataVariant_Orange」。
- **動き**：ページの移り変わりは @view-transition（root .15s、主写真に view-transition-name）。reduced motion で長さの変数4つを 0ms、全体 .01ms（20か所）。引き出し（Rebuy）だけ top・right を .25s ease-in-out。
- **重さ**：PC top 38.16MB / list 18.84MB / item 17.80MB / guide 17.29MB（SP 26.77 / 18.06 / 17.53 / 17.74MB）、解析・広告タグを除く。トップは 1080p の動画 19.5MB。どのページも JS 12〜13.6MB（checkout-web 1,661KB・Rebuy 841KB・Alia 778KB・Google タグ3本 約1.4MB）、書体 1.21〜1.31MB、通信 490〜618本。テーマ自身の JS は 101KB・CSS は段ごとの 35本 232KB。

### バーミキュラ（https://shop.vermicular.jp/ ・2026-11-26 計測・鋳物ホーロー鍋・日本（フッターの著作権表示は Aichi Dobby, LTD.）・Next.js の自前の作り）
- **位置づけ**：オーブンポット 2 を「塗りの段（プレミアムマット3色・マット1色・ベーシック4色）×大きさ7（MINI 14cm・18cm浅型・18cm・22cm浅型・22cm・26cm浅型・26cm）×ハンドル2（STANDING／BASIC KNOB＆LID STAND）×箱2（フル／スマート）」で売る。色・大きさ・ハンドルはどれも別の商品の URL（/products/<組>/<品>/）。/api/colorgroup/list は 181組・448品。値段は段で変わらず、大きさとハンドルと箱で変わる（22cm：スタンディング ¥33,660・ベーシックノブ ¥34,870、スマートはどちらも ¥32,450。スタンディングは −¥1,210、ベーシックノブは −¥2,420）。
- **一覧**（/list/oven-pot-2/）：カード1枚＝大きさ×ハンドル×塗りの段で、同じ「22cm セルフスタンディングリッド」が段ごとに3枚。PC 3列 311×480（写真 288×252、列間 13px）・SP 2列 171×336。カードは new の札 → 名前 14.4px → 星と「422 レビュー」10.8px → 「プレミアムマットコーティング 全3色」→ 見本 28px → 「¥32,450〜［税込］」（箱を選べない MINI は「〜」なし）。46枚を1ページ、件数なし、img 231枚に lazy 0。並べ替え5つ（おすすめ順が初期）。
- **絞り込み**：左の列の価格5段は押した瞬間に反映（46 → 26枚、+233KB）、URL ?p_min=30001&p_max=39930（上限を品の最高値に縮める）。品の無い段は disabled で残す。札・件数・すべて外すは無い。SP は「カテゴリーから探す」203×38 → 面の下の「表示する」352×49 で反映。
- **詳細の最初の画面**：PC は名前（25.2px・中央）y=161、主写真 720px、右の 504px の列に「カラー / 名前」y=322・見本3段 → ハンドル y=557 → 値段 ¥33,660（21.6px）y=653 → サイズ7つ y=824 → MY SIZE ASSIST y=933 → 箱と数量の select → カートに追加 y=1,163（243×54・白／#2a2625 14.97）。SP は値段 y=988、ボタン y=1,444、固定の帯なし。主写真の左下の「3D」で色ごとの .glb（2,719KB）を model-viewer で回す（押すまで読まない）。
- **色の見本**：a 要素の中に色の写真 24px と SVG の円。選んだ印は #ccc の円を stroke-dashoffset 314 → 0（GSAP、白との比 1.61）。alt は空で、指を乗せても名前は出ない。押すと 148ms で URL、写真・「カラー / 名前」・商品コードを言い直す（読み直しなし）。大きさを押すと選んだ色を保って別の商品へ（+6.3〜9.5MB）。
- **今でない選択肢**：大きさ・ハンドルの今でない6つは opacity .2（#393332 が白の上で 1.45:1）、指を乗せると 1（.6s）。品切れの印ではない。
- **箱の select**：「スマートパッケージ（-¥1,210）」を選ぶと 648×423 の窓（紙のレシピブックが付かない）と「カートに追加／キャンセル」。キャンセルすると select はスマートのまま値段はフル（¥41,140）のまま。
- **在庫**：448品すべて stockcheckFlg false・stockNum null。品切れ・残り・発送日の言葉は画面に無く、Information の「【 最短翌日発送 】」だけ。
- **カートに入れる**：ボタンは a 要素。POST /api/cart/item/add → PC 0.72秒（SP 0.78秒）で /cart/ へ移り、文字の輪「Loading」（7.5rem・8秒で1回転）、品の行と合計は 2.60秒（SP 3.06秒）・+558KB。数量を2にすると行は 63ms で ¥67,320、合計の塊は一度消えて 3.5秒以内に戻る。合計は税抜・消費税・税込の3行で、送料の行は無く「送料は、お届け先住所入力後に注文内容ページで反映されます。」。
- **PC の浮いた帯**：購入の列を過ぎると position:fixed・85rem×4.375rem（1440px で 1224×63）・下から 2.5rem・影 0 7px 12px -4px #0006 に、名前｜数量・値段・選び直す｜カートに追加・リクラフト。選んだ色・大きさは書かない。SP には無い。
- **買う前の不安**：5,000円以上で送料無料は全ページの 36px の帯。それ未満の金額（関東 80サイズ 550円・北海道 1,639円・沖縄 1,859円、クール便 関東 1,361円）は /pages/guide/ の画像の表だけで、詳細から2手。返品は都合なら7日以内・未使用（送料は客）。包装・熨斗は無料で「備考欄に記入」。
- **データ**：JSON-LD は詳細の Yotpo の Product だけ（aggregateRating 4.8・422、image [""]、offers なし）。BreadcrumbList なし（画面のパンくずはある）。値段は __NEXT_DATA__ にあり最初の HTML に入る。
- **見た目と動き**：#2a2625（147回）・#393332・#e5e5e5・#d9d9d9・#f2f2f2 の茶を帯びた無彩色だけ。html の font-size が 1vw（1440px で 14.4px）で、本文 12.6px・注記 10.8px・最小 10px。動きはほぼ全部 .6s cubic-bezier(.4,0,0,1)、keyframes 420個（モジュールごとに同じ5つ）、Lenis・GSAP、横送りは Swiper と Splide の2つ。prefers-reduced-motion は0か所。
- **重さ**：PC top 27.98MB / list 23.70MB / item 43.14MB / cart 20.97MB（空）/ guide 20.08MB（SP 25.41 / 22.55 / 42.65 / 19.84 / 19.11MB）、解析・広告タグを除く。毎ページ書体 16.1MB（NotoSansJP の可変 TTF 9,309KB・NotoSerifJP-Regular.otf 6,025KB・Inter 786KB、切り分けなし）、全品の JSON 512KB（カートで3回）、Yotpo 979KB。詳細は JPEG 14.9MB・GIF 6.4MB（同じ GIF を _s と _l で 2,735KB ずつ、3D のアイコンの GIF 900KB）。

### Material（https://materialkitchen.com/ ・2026-12-01 計測・まな板と包丁ほかの台所道具・US・Shopify の自前テーマ（t/342、custom.css 443KB）＋ Rebuy の引き出し）
- **位置づけ**：products.json に55品。看板はまな板 The MK Free Board と包丁。セットは中の品ごとに色を選ばせる（The Good Prep Set：Board 3色×Knives 2色の6組、The Midi MK Free Board Duo：4×4 の16組、The Tenugui x Boards Set：3×4）。組の値段は色で変えない。
- **一覧**（/collections/all）：格子でなくカテゴリの棚7段。段の左 480px に見出し（Rom 26px）・1行の説明・View all 165×60、右に Swiper の横送りでカード 352×541（地 #f4f2e3、札は桃 #f1aa7f の丸 14px、名前 14px と値段・打ち消し #9ea59a、下に Quick Add 352×60）。同じ品が2段に出てカード 54 枚。全体の件数は無く、メニューの Shop にだけ「Knives 8」「Sets 9」。「Filter」は All Products／Bestsellers／New Arrivals の3つのリンクで、絞り込みではない。SP はカード 297×333。
- **Quick Add**：押してもカートに入れず、カードの中に 21px の見本・色の名前・「Add to cart ● $52 $41」409×60 を開く。組の多いセットは「Available in 12 Colorways - View Full Details」。開いたら閉じられない。
- **詳細の最初の画面**：値段の行が無く、値段は数量の右のボタン「Add to cart ● $277 $194」（235×60、#1d322d に #cbcac0 8.24:1）の中だけ。名前は h2（Teodor 44px・太さ 100、ページに h1 なし）。PC はボタン y=521、SP は写真が先でボタンが y=832（画面 844）で、SP の最初の画面に値段が無い。詳細の本文に送料・返品・保証の語は0。
- **組の色**：見本 21×21 の丸を品ごとの列に（30px おき、選ぶと下線）、見出し「Board: Ocean」「Knives: Almost Black」14px。押すと 59〜68ms でボタンを言い直し、主写真をその組の写真へ（組ごとに1枚）。URL は替わらない。SP では見出しの色の名前が替わらない（Almost Black のまま）。
- **品切れ**：Cool Neutral の見本は在庫のある色と同じ見た目（枠 1px #cbcac0・disabled なし）。選ぶと購入の列は「Notify me ● $194.00」（地 #cbcac0）、固定の帯は「Out of Stock ● $194.00」（地 #efefef・disabled）で言葉が2つ。値段も打ち消しの無い「.00」の書き方に替わる。Notify me はメールの窓（PC 479×900、SP 359×422）、入荷の時期なし。
- **付け足し**：説明の下の「Add ons:」に Rebuy の行 415×104。右の 101×25 の値段の箱「$88 $110」が、そのままカートに入れるボタン（aria-label「Add the product, The Table Knives to Cart」、画面に Add の語なし）。
- **固定の帯**：購入の列を過ぎると下に、名前・「Board: Shell」「Knives: Almost Black」・下線の「Change Selection」・値段入りのボタン。PC 809×96（ボタン 277×66）、SP 390×151（ボタン 390×62）。transform translateY(1000px)→0 を .4s ease-in-out、足でも出たまま。
- **カート**：頭の「● Cart」で Rebuy の引き出し 484×900（right .25s ease-in-out、223ms）。空でも 444 幅のバーと「You're just $100 away from free shipping on Material collection items.」、おすすめ3枚の「Add」は白／#964726、レビューの数 12px #adb4b2（2.04:1）。「Checkout - $0」と「Shipping, taxes, & promos calculated at checkout」。
- **買う前の不安**：FAQ：US は $100 以上で UPS ground 無料、それ未満の金額は無し。返品は届いて30日、「Orders that exceed $101.00 USD are subject to a $9.95 return fee」（方針のページは「Refund requests that exceed $101.00」）。保証は作りの欠陥に lifetime。告知の帯は3つの言葉を約5秒ごとに回し、送料無料はその3つ目。
- **データ**：詳細に ProductGroup（Offer 1つ・availability "InStock"・hasVariant なし）と Product（AggregateOffer 194〜194・offerCount 6）の2つ。どちらも組ごとの在庫を言わない。一覧・カート・FAQ は JSON-LD 0、BreadcrumbList なし。
- **見た目と動き**：#1d322d（169回）・#cbcac0（130）・#fdfcee（123）・#f4f2e3（47）の4色で、差し色は桃 #f1aa7f（札・告知の帯）。書体は Teodor（thin・light）と Rom の woff2 3本で 126KB。本文 14px。transition は all .3s ease が45回、cubic-bezier(.215,.61,.355,1) が51回。prefers-reduced-motion は0。
- **重さ**：PC top 16.25MB / list 15.32MB / item 16.38MB / cart 10.11MB（空）/ guide 11.04MB（SP 15.00 / 14.90 / 15.73 / 9.43 / 10.36MB）。詳細の JS 8.4MB（274本）、決済の先読み 1,668KB を全ページ、Rebuy 2.85MB、jQuery が2つ（code.jquery 3.6.0 と Rebuy の vendor-jquery）、引き出しの Font Awesome light 185KB。

### Mill（https://www.mill.com/ ・2026-12-05 計測・生ごみを一晩で粉にする家電・US・SvelteKit＋Storyblok の自前のストア、決済と品番は Shopify）
- **位置づけ**：本体2機種（Mill Essential $999・白のみ／Mill Plus $1,149〜$1,299・白・黒・ステンレス）と、交換フィルター・延長保証。製品ページ /food-recycler と買う画面 /configure/food-recycler を分け、ナビの Shop もトップの Shop Mill も買う画面へ。カテゴリの一覧は無い（/shop・/products は 404）。
- **比べる画面**（/compare）：2列、写真の枠 320×320。品の高さは Plus 266px・Essential 221px（1.20、実寸 27"：23"＝1.17）、底は y=629／621。名前の下に値段 28px・「or $104/mo. for 12 mo.」16px・Buy now 97×52（#240d02）→ ?product=mill-plus&bin_color=white&warranty=none。色の丸は見るだけ（銀の下に +$150 10px）。下にふた・ロック・フィルター（$114 per replacement／$59 per refill）・容量・高さを左右同じ行に。
- **詳細の最初の画面**：右の列 416px に評価（4.8 / 5・3,519 reviews）・h1 40px・説明 18px #867f77（3.91:1）・効能6つ・Pick your Mill のカード2枚（416×128／148、枠 2px #edeae0 → #0e0501、角 16px、.15s）。値段はカードの右とボタンの中だけ。機種を選ぶまで Color・Protect・Add to Cart は親の opacity .15×.4（.06）で disabled、ボタンは「Add to Cart」のまま。押すと 120〜157ms で URL に機種と色。
- **色**：radiogroup の中に段2つ「Classic（White・Black $1,149）｜Premium（Stainless Steel +$150）」、段の名前 10px、見本 44×44（中の丸 40）、all .15s cubic-bezier(.74,0,.32,1)。押すと bin_color と履歴が1つ増え（pushState）、150ms で写真がその色の7枚に。Mill Plus のカードを押した最初の色はステンレス（$1,299）。在庫の言葉は全色「Ships in 1 - 3 business days」、在庫の値は HTML に無い。
- **定期便の組**：カードの中に「Best value」の札と Mill + Filter Subscribe & Save（from $1,099 <s>$1,149</s>・Save 10% on every filter: $102.60・new one sends every 12 months・Pay when we send it, cancel anytime）と Mill Only。出たときは上が最初から選ばれる。新しい窓で17回開いて出たのは10回（PC・SP どちらでも出ない回がある）。出ない回はボタンが $50 高い。Mill Only で URL に &filter_sub=none。カートでは本体の行が「<s>$999</s> $949」と、別の行「Start Subscription Carbon Filter Essential $0」、Savings -$50。
- **保証**：2 Years「Included with purchase」（最初から選ばれる）と 4 Years「2 additional years powered by Extend」$199 のカード（416×99・角 20px）。4年を選ぶと URL は warranty=2-year、ボタン「Add to Cart – $1,348」。カートでは保証の行の名前も「Mill Plus」、頭の帯は「2 year warranty」のまま。
- **浮くボタン**：機種を選んだ後、主のボタンが画面の下にあるあいだだけ PC 220〜231×56（x≈1087, y=828）・SP 220×56（y=772）で浮く。主が画面に入るか通り過ぎると opacity 0。
- **入れた後**：ボタンの字がスピナー（155〜222ms）、引き出しは無く /cart へ 2.19〜2.77秒、品の行は 2.54〜3.07秒（5回）。カートは頭に「90-day returns・2 year warranty・Free shipping」、行は写真・名前・色と Change・数（「1」の字だけで変えられない）・値段、右の Order Summary に Tax: Added at checkout／Shipping: Free／Total と Checkout（#240d02、空のとき #d8d8d8 に #fdfdfc 1.40:1）、下に Shop Pay の月額。
- **買う前の不安**：送料は無料と詳細・カートで行で言う。返品は「90-day returns」と FAQ「we'll pick it up for free within 90 days」だが、条件のページは会員（service plan）向けの /legal/90-day-money-back-guarantee（2024-06-25）だけで、/faq は別ドメインのヘルプへ。月々の額は組み立て・トップ「$83/mo（0% APR）」「$96/mo」、比べる画面「$95」「$104」（×12 で +$141・+$99）。
- **データ**：Product の JSON-LD は組み立ての画面だけ（AggregateRating 4.8／3,519、AggregateOffer 999〜1299・offerCount 4・priceCurrency "usd" の小文字、availability なし）。トップと比べる画面に見える h1 なし。値段・品番・写真・出荷の目安は HTML のデータ（unitAmountMinor・sku・galleryAssets・shippingWindow）に最初から入っている。
- **見た目と動き**：地 #fffef9・字 #240d02／#0e0501・補足 #7c6e67・枠 #edeae0・ボタン #0a5c3a（白 8.06:1）と #0b8150、札 #d6f4dd。CSS の変数は ds- の8系統 95色。書体は Rhymes Text（トップの題 80px）・MNKYJane（買う所）・Jane（ナビ）。字間はほぼ全部が負。reduced-motion は3か所だけ。トップは約10〜11秒で「Tell us what brought you to Mill, and get $50 off.」の窓。
- **重さ**：PC top 12.77MB / list 4.84MB / item 10.09MB / cart 4.11MB / guide 4.01MB（SP 12.16 / 4.80 / 8.41 / 4.19 / 4.12MB、解析・広告のタグ約 2.5MB は含まない）。トップの動画 5.2MB・詳細の mp4 3.4MB、JS 毎ページ 3.4〜4.7MB（Friendbuy 3本 約1.1MB・Osano・Refiner を空のカートと法務のページでも）。比べる画面の 37×36 の銀の見本 SVG が 608KB。

### Ghia（https://drinkghia.com/ ・2026-12-09 計測・ノンアルコールの食前酒と缶のスプリッツ・US・Shopify の自前テーマ（t/243、Tailwind）＋ Klaviyo・Rebuy）
- **位置づけ**：瓶の食前酒（Original・Berry）と缶の Le Spritz 5味・Le Fizz・組と小物。缶は味ごとに別の商品で、1つの商品の中に本数のバリエーション 12・16・24・48・96（$60・$80・$108・$192・$360）。/cart は中身を持たず、カートは右のドロワー。どのページも開いて数秒で全面の割引の窓（Klaviyo）とクッキーの窓が重なる。
- **一覧**（/collections/le-spritz）：12件を1ページ、件数・送り・絞り込みなし。PC 4列（カード 320×413、写真 320×320）・SP 2列（175×320）。カードは 写真（黒い地）・札（#f0e87b 9px 高さ21、右に切り欠き 7.8px）・名前（FHA 22px 大文字）・値段 13px（PC は名前の右、SP は下）・一言 12px・星 12px。6枚目の後に2列分の宣伝の面。上に7つのカテゴリの札（高さ28・11px、押すと別のコレクションへ読み直し）と SORT BY（FEATURED 初期・BEST SELLING・PRICE 2つ）。
- **カードからその場で**：PC は指を乗せると写真の下に小窓（How Many 12〜96・One Time $60／Subscribe & Save 15% $51・ADD TO CART、字は 12px）。SP は写真の右下 32×32 の＋で下からシート（最大 80dvh・角 14px 14px 0 0・translateY .3s cubic-bezier(.32,.72,0,1)）に、詳細と同じ 札・名前・味の見本・本数・買い方・View full details・ADD TO BAG。
- **詳細の最初の画面**：PC は左半分に写真 720×828（8枚）、右の列 540px に 札・h1 44px（y=191）・副題と ★5 (3)・味の見本・本数・買い方のカード2枚・ADD TO BAG（540×42、y=532）まで入る。SP は写真 390×390、h1 36px y=561、ADD TO BAG y=973（画面の外）。名前の横に値段は無く、値段はカードの中だけ。
- **味の見本**：a の中の SVG 48×48 を5つ。mask で缶の写真を味ごとに違う形（四つ葉・ひし形・盾など）に切り抜き、外の縁（#651c32）を stroke-opacity 0→1 .25s で出す。押すと別の商品のページへ読み直し、本数は既定の12に戻る。見本の名前は title だけ。
- **本数の札**：50×36・15px・枠 #651c3266、選ぶと地 #651c32（.15s）。札の上の1行を「12 Picnic ready ($5.00/Can)」「16 Soirée savior ($5.00/Can)」「24 One for every hour of the day ($4.50/Can)」「48 Should last a while, probably won’t ($4.00/Can)」「96 Vroom vroom ($3.75/Can)」と言い直し、URL に ?variant=。定期便を選ぶと1缶の値段も割り引いた値（96本 $3.18/Can）。PC の反応 51〜53ms。
- **一回と定期便**：白のカード 540×44 を2枚（間 6px・角 2px）。定期便は「Save 15%」の札（#2f4be5・11px・18px 高）と「$51 <s>$60</s>」。選ぶと「15% off this order ◆ Free shipping ◆ Skip or cancel anytime」と間隔の select（2・4（初期）・6・8 weeks・2・3 Months）が開く。変更の締め切りは詳細に無い。
- **固定の帯**：購入の列が画面の外で、フッターが見えていないとき、下から translateY .3s。PC 89px（写真 60・名前 32px・「$60 · How many: 12 · One-time purchase」・CHANGE ▾ 180px・ADD TO BAG）、SP 119px。CHANGE で帯の上に本数と買い方のパネル（aria-expanded、外を押すか Escape で閉じる）。検知は scroll と resize（IntersectionObserver ではない）。
- **カート**：右のドロワー（opacity .15s・中身 translateX .3s・後ろ黒 .4）。頭 62px「YOUR CART」、その下に「You’re $60 away from free shipping.」13px、ゲージ 高さ6・地 rgb(101 28 50/.12)・塗り #cf355b、右端に 20px の丸とトラックの絵、下に 11px「Free shipping $60+」。定期便の品が1つでもあれば額によらず送料無料にする（handleRewards のソース）。空なら YOUR CART IS EMPTY と SHOP BESTSELLERS の3品（$38・$115 <s>$165</s>・$75）と◇の＋。入れると先にドロワーを開いてから /cart/add を送り、返ってきた sections で描き直す（ソース。form の submit なので押していない）。
- **品切れ**：缶は全部在庫あり。組の色（After Hours Set の Positano）が品切れで、select の行に印なし。選ぶとボタンが同じ #cf355b の「NOTIFY ME WHEN AVAILABLE」になり、「$148 $125」の行が消える。入荷の時期なし。
- **買う前の不安**：$60 の額はドロワーにだけ。$60 未満の送料の額はどのページにも見当たらない。FAQ：NJ と NV から出荷・多くは1〜3日、年末の締め切りを地域ごとに（本土48州 Wed 12/16・2-Day Fri 12/18 など）、返品は受けない（傷む品のため）、送り先は US 50州。上の帯「Order by Dec 16 to arrive by Christmas」。
- **データ**：テーマの ProductGroup に Offer 1つ（$60・InStock）と AggregateRating 5.0／3。hasVariant なし（$80〜$360 と定期便の値は出ない）。Okendo の Product に review 3件。パンくずなし。一覧・トップ・カート・FAQ に JSON-LD なし。
- **見た目と動き**：地 #fef6ee・字 #651c32（11.12:1）・ボタン #cf355b（生成りの字 4.55:1、ホバー #c42953）・上の帯 #b6cfd0・札 #f0e87b・Save の札 #2f4be5。星の件数は 60% の色で 3.71:1。書体は FHA Condensed French NC（題・品名、大文字）と Vivey 22 Positive（本文）で、どちらも base64 で HTML の <style> に（20KB・17KB）。選ぶ部品 .15s cubic-bezier(.4,0,.2,1)、帯・ドロワー .3s、流れる帯 40s linear。reduced-motion で全体を .01ms にし流れる帯を止める。「Pause all motion」のボタンあり。
- **重さ**：PC top 13.27MB / list 11.13MB / item 25.53MB / cart 10.30MB / guide 10.72MB（SP 14.63 / 12.08 / 25.55 / 9.69 / 10.98MB）。詳細の説明の段の GIF 3枚で 11.6MB（SP 12.5MB）。JS は毎ページ約 9MB（Shop Pay の checkout-web 1,684KB・Rebuy 851KB・506.io 477KB・Klaviyo 約 2.2MB）。


### rhode（https://www.rhodeskin.com/ ・2026-12-13 計測・スキンケアと色もの（リップ・頬紅）・US・Shopify の自前テーマ（t/1335）＋ Rebuy・Okendo・Klaviyo）
- **位置づけ**：45品。peptide lip tint は 9色×香りあり／なしで 15 の商品（どれも Default Title の1品番、$20）。大きさ違い（glazing mist big 2.7 oz $30／little 1.0 oz $20）だけ1つの商品のバリエーション。
- **一覧**（/collections/shop）：45品を1ページ、絞り込みなし。PC 3列（432×523・列間 40px・行間 25px）と 2列（668×809）、SP 2列（175×289・間 8px）と 1列（358×458）を、件数「45 products」の横の四角の印で切り替え（未選択 opacity .5、読み直すと初期に戻る）。カードの左上に品の系統名（NN Rektorat Heavy の小文字、PC 約 48px）、右上に 10px の札（unscented・only at rhode・new）か賞の丸、写真の地 #f5f5f5、星と件数・名前（14px 太字大文字）と値段・一行の説明。SP の2列だけ説明の代わりに「BUY - $20.00」のボタン。PC で指を乗せると着けた写真に替わり、下に白い丸い札「BUY STRAWBERRY - $16.00」。1枚目は編集の写真のタイル。
- **並べ替え**：featured（初期）・name a-z／z-a・price low/high・newest first の6つ。押すとその場で並び替え、URL は変えない。SP は下からのシート（後ろは白の半透明にぼかし）。カテゴリの札7つ（40px の丸い端、選んだ札だけ #67645e の地）は別 URL で、一覧を開いた時点でほかの6つの HTML（計 13.3MB）を先読みする。
- **詳細の最初の画面**：PC は左に写真 727px（角 12px、縦の小窓4つ）、右の面 #f1f0ed に h1「peptide lip tint」57.6px（字間 −.04em）・賞の丸・一行・星 4.5 (16,770)・説明 15.3px／24.3px・「Shade: toast - rose taupe ▾」・見本2段・ボタン（563×49、y=689）・Afterpay の1行。SP は写真 337×459 と次の写真の端 21px だけで、名前 y=699・ボタン y=1151。
- **色の見本**：32px の丸・間 12px を「Scented」9・「Unscented」6 の2段に（段の名前 16.2px）。選んだ丸は ::after で 125% の 1px #67645e の輪。押すと 250ms 以内に URL・題・説明・写真が替わり、読み直さない（兄弟の色の HTML 1.4〜3.8MB を詳細を開いた時点で先読み）。指を乗せても何も替わらない。
- **ボタンの色**：購入ボタンの地を品ごとの色の値にする（HTML の style。toast #b37368・pbj #823b34・ribbon #e37998・pretzel #c38094・jelly bean #e99bc3・espresso #673f33・raspberry jelly #811b48）。字は白で、9色中6色が 4.5:1 に届かない（jelly bean 2.11・ribbon 2.82・toast 3.77）。文は「BUY LIP TINT - <b>$20.00</b>」。
- **品切れ**：丸に 135° の三重の斜線（#67645e 1px・地 2px・#67645e 1px の linear-gradient）。押せて、その色のページでボタンが「SOLD OUT - $20.00」になる（地は色のまま、字だけ #67645e。sweet pea #f48ca2 で 2.56:1）。色の窓の行には「sold out」の札。HTML には waitlist・soldout・preorder_closed の3つの形がある。大きさの四角は枠と字を #67645e80 にして size-strike.svg を重ねる。
- **固定の帯**：PC は「SCENTED PEPTIDE LIP TINT」18.88px・色の select（240×40）・「BUY - $20.00」（238×49、地は選んだ色）。translateY(120%)→0 を .7s cubic-bezier(.76,0,.24,1)。SP は「toast」と「BUY - $20.00」だけ。帯の select を開くと帯をしまって下から色の一覧（段の見出し・丸・名前・説明・sold out の札）。
- **カート**：購入ボタンは submit なので押していない。空の引き出しは PC 右から max(42.5rem, 47.25vw)＝680px（transform .3s ease-in-out）、SP は四辺 16px 空けた 358×812 の角丸の面。上から「Your cart is currently empty」・ゲージ（481×10、1px #84827e の枠・角 5px）・「add $45.00 more for FREE shipping」（届くと「Free standard shipping unlocked」）・「Complete your rhode ROUTINE」の1品（色の select と「ADD - $24.00」）・subtotal・包み「rhode wrap / ADD GIFT BAG」・CHECKOUT。
- **買う前の不安**：$45 は上の帯・ゲージ・FAQ の表の3か所。$45 未満の送料（米国本土 $6.95）は FAQ にだけ。FAQ は6つの札に38の問い：国ごとの送料と無料の額、出荷 1〜3 営業日、年末の締め切り（米国 12/9 8:59 AM PT など）、返品は30日以内に問い合わせ。詳細の購入の列の下に送料・返品の行は無い。
- **データ**：Product の JSON-LD が2つ（片方の name が「… — Default Title」、price "20.00" と "20.0"）、AggregateRating 4.5／16770 は色をまたいで同じ数。shippingDetails・hasMerchantReturnPolicy なし。一覧に ItemList なし。
- **見た目と動き**：字・線は #67645e（白で 5.9、#f1f0ed で 5.17）、面 #f1f0ed、地 #fff、選んでいない段の字 #acaaa5（2.04）。書体は Swiss（Swiss 721 系）と系統名の NN Rektorat Heavy の2つ。大きさは vw の式で連続して変わる。ボタンのホバーは上下左右の三角の当たり判定で、入ってきた辺から clip-path .25s ease で塗る。reduced-motion は2か所だけ。
- **重さ**：PC top 30.06MB / list 45.38MB / item 52.57MB / cart 15.38MB / guide 15.98MB（SP 23.64 / 36.54 / 48.62 / 15.65 / 16.16MB）。詳細の HTML 25.9MB・一覧の HTML 20.9MB は先読みのため。JS は毎ページ約 9〜10MB（checkout-web 1,695KB・Rebuy 1,213KB・Kustomer 819KB・Osano 684KB・Seel 666KB）。

### Fishwife（https://eatfishwife.com/ ・2026-12-17 計測・缶詰の魚（ツナ・燻製の鮭・いわし・ムール貝・鯖・鱒）とキャビア・US・Shopify の自前テーマ（t/287、Tailwind の tw- 付き）＋ Okendo・Klaviyo・Friendbuy ほか）
- **位置づけ**：味ごとに別の商品にした「3缶組」（$32〜$39）と、7缶の詰め合わせ The Starter Pack（贈答缶つき $88／なし $78）が中心。ecomm.design に載る。黒 #010101・cream #FFFCF3・sun #FDCD62 と、ラベルの絵から取った sky #73C3F5・deepblue #397CC0・rouge #F04A49・kelp #3BA76B を Tailwind の色名にしている。
- **一覧**（/collections/tinned-fish）：19品を1ページ。PC 4列（カード 300×487・列間 24px・行間 48px）・SP 2列（165×276）。カードは 1px #010101 の枠・角は上 12px／下 24px、写真 298×298（地 rgba(1,1,1,.03)、指で2枚目へ opacity .3s）→ 星と数字 → 名前（Recoleta 24px／32px 600、SP 14px）→ ボタン（300×40、角丸 70px）。**値段も何缶かもカードに無い**（「(3-Pack)」は画像の alt だけ）。件数・並べ替え・送りは無い。札は「BESTSELLER!」（cream / #397CC0、4.25:1）と「OUT OF STOCK」（cream / 黒）、14px 600 字間 1.4px。
- **品切れ**：品切れ7枚は在庫ありの12枚の後ろへ回す。ボタンを「See Options ▾」（aria-expanded の開閉）にし、押すとボタンの上に cream の板が max-height .25s ease で伸びて「Tell me when it's back! →」（メールの窓）と「Visit Product Page →」の2行。在庫ありのカードのボタン「Shop Now」は詳細へのリンクで、カートには入れない。画面で品切れなのに公開の /products/〇〇.js では available:true の品が3つ（理由は確かめられなかった）。
- **絞り込み**：題の下に魚の種類の札6つ（Salmon・Tuna・Trout・Mussels・Mackerel・Sardines、隠した checkbox＋label、Albert Sans 20px・高さ 39px・角丸 4px、選ぶと sun の地 .3s）。押した瞬間に取り直し、同じ群は「または」（Salmon 5品 255KB → ＋Tuna 10品 699KB）、URL に ?filter.p.m.custom.collection_filter_type=… が残る。件数と「全部外す」は無い。上の段の売り場の札7つは別の一覧へのリンクで、いまの売り場を sun で塗る。
- **詳細の最初の画面**：PC は左に写真の列（sticky、下 80px。主写真 554×554）、右の購入の列 x=749・幅 551（sticky、上 80px）に星 4.9（389件）→ 名前 40px／44px → 説明2段 → 選択の欄 → 数 133×64＋ボタン 405×64（y=603）→ 届く日の枠。**PC は名前の下に値段が無く**（選択の欄とボタンの中だけ）、SP は名前の下に「$88」。SP のボタンは y=1,184 で、元のボタンが上へ抜けると下に 240×36 の固定のボタンが出る（単品のツナで計測）。
- **贈答缶の選択**：開閉の details（549×52、角丸 12）に丸の選択2行「With Gift Tin - $88」「The Starter Pack - $78」。$78 の組は品切れだが行に印は無く、選ぶと URL が ?variant= に替わり、ボタンが白い地の「Sold Out - Tell me when it's back」になる（1.6秒・82KB）。単品の味でも「3-Pack with Gift Box」（$1 高い）と「3-Pack」の2組で、計測の日は箱の組だけ品切れ。
- **味の札と定期便**（Albacore Tuna in Olive Oil）：名前の下に「$32 • 3 Pack」（26px 600）→「Choose Your 3-Pack」の札の列（1枚 約114×167、缶の写真＋名前。いまの品だけ sun の地と黒い枠、左右の矢印で送る）。札を押すと別の商品のページへ丸ごと移る（2.5秒・6.6MB、SP も同じ）。買い方は枠2つ「One-Time Purchase $32」「Subscribe <s>$32</s> $28.80」（10%引き）。Subscribe を選ぶと枠の中に間隔の select（30／60／90日）、名前の下が「$28.80 • 3 Pack」、ボタンが「Add to Cart - <s>$32</s> $28.80」に替わる。
- **カート**：/cart は /?open_cart（トップ）へ飛んで引き出しを開く。カートのページは無い。引き出しは PC 右から 448px・SP 全幅、地 cream。上から「Your Cart」→ 残り額「$36 from free shipping!」（14px）→ 両端に「$0」「$75」を書いたゲージ（中 #73c3f5 を width %、.3s cubic-bezier(.4,0,.2,1)、外 1px の黒・角丸 16px。$39 で 52%、$75 以上で「Heck yeah! Shipping's on us!」100%）→ 行（写真・名前・「$39.00 • 3 Pack」・一回の買い方なら「Subscribe & Save 10%」のリンク・数 32×28・REMOVE）→「May We Recommend」1品ずつ → 配送の保険の切り替え（初めは切、$32 で $0.98）→ 合計 → Checkout → 4回払い。入れて 3.5秒待って 13.9MB、＋で 358KB。
- **買う前の不安**：送料無料 $75 は流れる帯の3つの文の1つ（回るので出ていない時がある）と引き出し。届く日はボタンの下の Shop Promise「Arrives as soon as Mon, Dec 21 to 67025 / Expected before Christmas」（0手）。発送は「3営業日以内」、返品は受けない（いわしの初回だけ気に入らなければ返金、キャビアは 12/22〜1/1 返金・再送なし）が FAQ の開閉の中だけ。詳細の質問3つに送料・返品は無い。
- **トップの比べる表**：同業でなく贈り物の定番（ワインとチーズ・ろうそくと靴下・ギフトカード）と 4列×6行で比べ、自分の列だけ緑の地と縁。
- **データ**：詳細に Product・Brand・Offer・AggregateRating（4.9／389）。Offer は $88・InStock の1つだけで、url が「https://eatfishwife.comhttps:/products/the-starter-pack」と2重につながっている。BreadcrumbList もパンくずも無い。一覧に ItemList 無し。
- **見た目と動き**：書体は自前の Recoleta（OTF 3本 689KB、見出し・本文・ボタン）と Albert Sans（woff2 246KB、札・ナビ・帯）。ボタンは指で translate(5px,-5px) と box-shadow -5px 5px 0 #010101（.2s linear）、押すと戻る。品切れの開閉 .25s ease、札の色 .3s。流れる帯は no-preference の中だけ動く。
- **重さ**：PC top 15.70MB / list 16.08MB / item 42.49MB（動画5本 23.4MB はスクロールで読む。スクロールなし 17.0MB）/ cart 13.89MB / guide 12.91MB（SP 13.52 / 14.21 / 17.60 / 12.82 / 12.61MB）。外のホスト 36〜43、checkout-web 1,708KB・割引の窓 747KB・Square 506KB・Friendbuy 501KB・Klaviyo 486KB を毎ページ。

### Fly By Jing（https://flybyjing.com/ ・2026-12-21 計測・四川の辣油（chili crisp）とたれ・即席麺・贈り物の組・US・Shopify の自前テーマ（t/84、Tailwind＋Alpine.js）＋ Rebuy・Okendo・Klaviyo・Gorgias・Alia・Inveterate（会員）ほか）
- **位置づけ**：味ごとに瓶のラベルの色（Original 赤・Mild 青・Sweet + Spicy 紫・Xtra Crunchy 緑）を決め、その色を詳細の段の地（赤 #AB2328・紫 #662E91・緑 #046135・橙 #FC521C・黄 #FFFF00）にも使う。定期便でなく「会員」の2割引を値段の見せ方の芯にしている。事例集・受賞は確かめられなかった。
- **一覧**（/collections/shop）：33品を4つの段（SAUCES & PANTRY・NOODLES・GIFT SETS・MERCH）に分けて1ページ（PC 10,030px）。PC 4列（カード 271×550、間 27.5px、地 #7B181B・角 44px）・SP 2列（179×470、角 35.2px）。カードは写真 259px 角 → 名前（JeanLuc 29.4px 大文字）→ 一言 → 「$30.00+」→ SHOP NOW → **下に黒い帯（271×68、SimHei 16px）「MEMBERS GET 20% OFF ／ <s>$30.00+</s> $24.00+」**。セール中の組は帯が「MEMBERS GET 5% OFF $72.00 → $68.40」に替わる。帯は JS が後から足す（class に membership-injected）。絞り込み・並べ替え・件数は無く、段へのアンカーの帯だけ（SP は 390×43 で sticky）。
- **贈り物の札**（トップの ALL GIFTS、年末だけ）：PRICE 4つ（All・$25 & under・$25–$50・$50–$100）× FOR 5つ（Everyone・Stocking Stuffers・Heat Lovers・Non Spicy・The Hard to Shop For）。札は高さ 48px・角 999px・Muoto 20px、選ぶと地 #FFE6A8・字 #8D2126（7.21:1）、aria-pressed。押してから 55ms で 17→6品、通信なし（カードの data-price と data-tags を見るだけ）、URL は替わらない。**0件になる組の札を disabled・aria-disabled・opacity .35 にする**。0件の文「Nothing in that combo」＋「CLEAR FILTERS」。SP は同じ項目を select 2つにする。カードのボタンは、選ぶ物の無い品が「ADD TO CART」、大きさを選ぶ品が「CHOOSE」、品切れが「SOLD OUT」（並びの最後）。
- **詳細の最初の画面**（Original Sichuan Chili Crisp）：PC は左に写真 651×651（黄の丸の矢印 50px、108px の小窓6）、右の列 x=788 に名前（78.4px、行間 0.8）→ 星（2461）→ 説明 → 大きさ 2×2（212×67）→ 買い方2行（543×58）→ 数 → ADD TO CART（367×76、黄 #FFFF00）が **y=919（画面 900px の外）**。値段は名前の下に無く、買い方の行の中だけ。SP は名前 y=566・値段 y=1,149・ボタン y=1,331（368×60）で、固定の帯は無い。下にタブ（Ingredients・Nutrition Facts・Shipping）、印6つ、5つの瓶を辛さの順に並べた画像（HEAT O METER、1200×168）。
- **大きさと会員**：2-Pack $30.00／3-Pack $42.75／4-Pack $54.00／16 oz. $32.00。押すと URL に ?variant=、買い方の2行「ONE-TIME PURCHASE」「JOIN MEMBERSHIP & SAVE MORE」の値段が同時に替わる（会員はどの大きさもちょうど8割：$24.00・$34.20・$43.20・$25.60）。**1本あたりの値段はどこにも無い**（本数で割ると $15.00・$14.25・$13.50）。会員の決まり（年会費・間隔）は購入の列に書かれていない。選んだ大きさは地 #fff・字 #000 に反転、ほかは地 #AB2328・枠 1px #fff。
- **品切れ**：Tribute Peppers は詳細でボタンが「SOLD OUT」disabled、入荷通知のアプリ（backinstock.useamp.com）は読むが欄は出ない。一覧では同じ品に印が無く「SHOP NOW」のまま。Creamy Sesame Noodles は一覧の写真に「SOLD OUT」の星形の札。
- **カートに入れる**（トップの贈り物のカードで計測。詳細のボタンは type=submit で flow.js が止まった）：押して 63ms（SP 99ms）でボタンが disabled・opacity .6 → 0.91秒（SP 0.83秒）で「ADDED ✓」→ 1.26秒（SP 1.22秒）で右から緑の引き出し（PC 600px・SP 357px）。焦点は PC で body のまま、SP は「Close (esc)」へ。外枠は fixed inset-0 で role／aria-modal なし、隠れた見出しが「Your cart - undefined items」。
- **引き出しの中**：一番上の黒い箱（角 22px）に「You're $19 away from free shipping」「Spend $100 and get $25 in store credit」、白いゲージに黄の埋まり、$75 にトラック・$100 に箱の丸い印。**$75 の印がゲージの約4割の位置で、$56 で width 29.87%（$0〜$75 を4割、$75〜$100 を6割で数える。線形でない）**、width .4s ease。品の行（− 1 ＋・Remove）→ 贈り物のメッセージの欄 → Subtotal → 「Shipping & taxes calculated at checkout」→ CHECK OUT（橙 #FC521C に白 3.30:1。SP はチャットの丸 168×54 が右半分に重なる）。
- **買う前の不安**：送料無料 $75 は流れる帯（0手）と詳細の Shipping タブ（1手、$75 未満は $8 一律、アメリカ本土だけ）。**/policies/shipping-policy は「over $65」で食い違う**。返品は届いて7日以内にメール、取り替えか返金（FAQ・返金のきまり）。年末の締め切りはトップの大きな写真の直下「HOLIDAY 2-DAY SHIPPING CUTOFF 12/22」。
- **入口の窓**：詳細を開いて数秒で紫の全面の窓（Alia）「UNLOCK 20% OFF ／ How spicy do you like it?」と5段のボタン（Fire・Hot・Medium・Mild・Sweet）＋「No, thanks」。JS 751KB・絵 581KB＋479KB。
- **データ**：ProductGroup の hasVariant に4つの Product（gtin・sku・Offer・InStock）、Okendo が同じ @id の ProductGroup に AggregateRating 4.9／2461。会員の値段はデータに無い。Organization の sameAs が null 17個、BreadcrumbList 無し。
- **見た目と動き**：見出し・ボタンは自前の JeanLuc（詰まった太い大文字、h1 行間 0.8）、本文は Publico 22px／1.45（SP 17.6px）、値段の数字と会員の帯に SimHei（woff2 2,883KB、数字の後ろに空きが出て「$30. 00」）。年末のトップは Muoto と筆記体（Pinyon Script）を足す。流れる帯（translate3d(-50%) linear）・回る星形（rotate 5s linear）・のこぎりの縁（15s cubic-bezier(.36,.45,.63,.53)）は prefers-reduced-motion: no-preference の中。ボタン .15s、opacity .2s cubic-bezier(.215,.61,.355,1)。
- **重さ**：PC top 14.69MB / list 17.82MB / item 18.55MB / cart 10.99MB / guide 13.17MB（SP 13.10 / 16.78 / 17.90 / 11.31 / 12.33MB）。JS がどのページも 10.3〜11.7MB（画像の約4倍）。大きい順に SimHei 2,883KB・checkout-web 1,734KB・Rebuy 858KB・Alia 751KB。tools/inspect.js でトップは FAIL 4（絵文字・書体5種）・WARN 21。

### Bellroy（https://bellroy.com/ ・2026-12-25 計測・財布と鞄と旅の小物・オーストラリア（表示は米国・US ドル）・自前の作り（Tailwind v4・自前の web components・品の JSON は products.bellroy.com）＋ Stripe）
- **位置づけ**：薄い財布から始まった直営。財布の一覧 /products/category/wallets に37点。デザインの事例集・受賞は確かめられなかった（フッターに B Corporation の印）。
- **一覧**：PC 4列（カード 286×420〜441・間 3px・地 #F7F7F7）、SP 2列。左に絞り込みの列 238px。カードは 写真 286×252 → 札（Bestseller・New・Value Set、12px/700 #CD4C20 の白地・角 5.25px）→ 名前 13px＋版の名前 #666 → 値段 13px/700（素材で違えば「$69 – $95」）→ 色の丸 19px（間 10px、12色ははみ出して切れる）→ 最後の行 12px #666「Billfold / 5 – 12+ cards, flat bills, coins」（型 ／ 入る物）。見本を押すと写真とリンク（?color=navy&material=…）が替わり、ページの URL は替わらない。右上 124×23 の「inside view」（11px/800・字間 1.65px、指を乗せると出る）を押すと写真が開いた中に替わり「CLOSE ×」。Apex の系統だけカードの地 #4E4E4E・白い字。格子の中に「Free shipping available」と Outlet の札のカード。件数「37 items sorted by」、並べ替え4つ（Most popular 初期）、ページ送りなしで全部（img 66枚中 64枚 lazy）。
- **絞り込み**：Storage 8（Holds <5 cards・5–10・10+・Coins・Folded bills・Flat bills・Passport・Keys）・Color 10（28px の丸）・Material 2（Contains leather・Leather-free）・Edition 3。押してすぐ効き、Holds 10+ cards で 129ms に URL が ?filter[filter_storage]=cards_10ormore（+16KB）。色で絞るとカードの見本がその色だけ（Hide & Seek 12→3）になり写真もその色に。0件になる色は薄くして × を重ね押せない（Storage の箱には件数も×も無い）。SP は「Filters」で全画面の面、下に「SHOW 9 RESULTS」と件数入りのボタン（362×34）。
- **詳細のファーストビュー**（/products/note-sleeve-wallet）：PC は左に写真、右の列の真ん中ぞろえで 名前 31.5px/800（y=232）→ $95 21px（y=284）→「Free Shipping Available!」12px/700 #5E7C7A（リンクでない）→ Material & color の面（幅456、rgba(247,247,247,.8)）→ ADD TO CART 428×52（y=828、900px に入る）→「Ships within 2 business days」。SP はボタンが y=1142 で最初の画面の外、固定の帯も無い。
- **素材と色**：見本を素材の段に分け、段の見出しに値段「Premium leather (US$95)」7色・「Leather alternative (US$95)」1色。見本は品の写真 74×74（角 3.5px、1px #666、選ぶと #CD4C20）＋名前 11px。押すと写真と URL（?color=&material=）が替わる。指を乗せても何も替わらない。別の段（INNOVERA™）は別の商品ページへ移る。
- **品切れ**：JSON-LD の Offer 11 のうち OutOfStock 4（Burnt Umber・Cocoa・Hazelnut・Sienna）。画面では3色を見本から消し、Burnt Umber だけ在庫ありと同じ見た目で残す。押すとボタンが「That color has sold out. Sign up to be notified when it’s back in stock.」とメールの欄に替わり、「Free Shipping Available!」も消える。
- **カートに入れる**：ボタンの字が3つの点（keyframes：50% で opacity .4・scale .3）、約 0.06秒で右から 435px（SP 351px）の引き出しが transform .5s linear で出る。中身は品の行（色・仕上げ・数の select・値段）・SUBTOTAL・GO TO CHECKOUT（SP は上に Stripe Link の緑のボタン）。送料の行・送料無料までの残りは無い。role／aria-modal なし、焦点は Close へ。/cart はトップへ戻る。押した後 1.5秒までに +7.1MB（SP +6.2MB）。
- **買う前の不安**：詳細の開閉「3-year warranty and extended returns」に「until January 31 2027 to return this item」。案内（フッター → Shipping & Returns、2手）：米国は送料無料、2営業日で発送、返品は届いて30日（心変わりは返送の送料が客の負担）、11/1〜12/31 の買い物は 2027/1/31 まで。年末の締め切りを国・地域×Regular／Express／Overnight の表で日付と時刻（計測では GMT+9 で出た）。電話の窓口は置かない理由のページがある。
- **見た目**：地 #FFF と #F7F7F7、字 #333（11.79〜12.63）、差し色 #CD4C20 の1つ（白の字で 4.52）、Apex の #4E4E4E。書体は GT Ultra（自前の woff2 5本 222KB、Light を 400・Regular を 700 に当てる）、根 14px・本文 13px。動きは既定 .15s cubic-bezier(.4,0,.2,1)、引き出しだけ .5s linear。reduced-motion は4か所。
- **データ**：JSON-LD は詳細だけで "@type":"product"・"offer" と小文字、availability「InStock」、BreadcrumbList・AggregateRating なし。値段・色は HTML の雛形「#[sku.price]」を JS で埋める。
- **重さ**：PC top 22.72MB / list 9.50MB / item 9.78MB / guide 8.03MB（SP 21.01 / 9.01 / 8.72 / 7.68MB）。どのページも Stripe の JS 4.09MB と checkout の JS 761KB を最初から読む。トップは品の JSON 4本で 6.19MB。画像は imgix の avif。

### Away（https://www.awaytravel.com/ ・2026-12-29 計測・スーツケースと旅の鞄・US（ニューヨーク創業、表示は米国・US ドル、右上に一番近い店「San Francisco: Hayes Valley」）・Shopify の自前テーマ（t/1686、Tailwind）＋ GemPages（案内）・Klaviyo・Friendbuy・Intelligems・Tolstoy・Automizely の返品の道具）
- **位置づけ**：1つの形（Carry-On）を大きさ5つ×色9〜12で売る直営。詳細の写真に「Wirecutter Our Pick 2025」の印。事例集・受賞は確かめられなかった。
- **一覧**（/collections/luggage、42点を1ページ）：PC 4列 356×613（写真 356×476＝3:4、地 #e2e2e2）・SP 2列 193×352、隙間 5px。カードは名前 18px（SP 16px）・星と数・値段 16px・「in 9 colors」14px、中央ぞろえ。色の見本はカードに無い。印は右上の丸（SERIES 3 #66413e・Wirecutter）、左上「20% OFF WITH CODE」#bd1835、PC だけ左下に「compare」（2つ選ぶと「Select 2 products to compare size and features.」の枠、HTML の文言で確認）。集まりごとの段（Best sellers・Series 3・Topside・Softside…）に見出しと1行の説明。写真 96枚中 89枚 lazy、カードの写真は alt=""。
- **絞り込み**：「FILTER」（SP「FILTER & SORT」）で右から 403px（SP 370px）の窓、URL に ?modals=filter-drawer-dialog。COLOR 12（20px の丸と名前の箱 98×100 の3列）・SIZE 3・MATERIAL 3・COLLECTION 7、SIZE 以下の選択肢に1行の説明（Carry-On：Cabin size suitcases that fit most airline overhead bins）。選ぶと「APPLY (42)」の数だけ先に替わる：Green で (31) まで PC 1.01秒・SP 0.86秒、さらに Carry-On で (16) まで 0.84／0.80秒。その間、窓を丸ごと描き直す。並べ替えは Featured（初期）・Best selling・Price 2つ。
- **詳細のファーストビュー**（/products/carry-on-3-coast-blue）：PC は左に写真 864×807（#e3e3e3・固定）、右の列に パンくず y=199 → 名前 32px/500/-1.28px＋「in Coast Blue」y=221 → 星 4.7 (38) → $328 18px（y=291）→ Shop Pay 分割 → COLOR: と見本 29px×9（y=437、間 12px）→ PERSONALIZE と「ADD TO CART - $328」各 222×52・角丸 80px（y=556）→「Delivered as soon as Dec 30」（y=648）→ 荷札の形の「Missed shipping? We’ve got you. Available for pickup or same-day courier.」と一番近い店の電話 → 組の品「Add both - $576」。SP は名前 24px y=138、見本 y=655（8つで折り返し）、ボタン y=845（画面の1px 下）。
- **色と在庫**：色ごとに別の商品（/products/carry-on-3-cherry-red）。見本に指を乗せると大きな写真だけその色に替わり、COLOR: と URL は替わらない。押すと PC 0.30秒・SP 0.37秒で URL が替わる。見本は transform .2s ease、hover と選択で scale(1.1)、選択に hover で 1.2。前の型 /products/carry-on は1商品に色18（JSON の値段 $220〜$295）、画面の見本8つのうち6つに斜線、既定の Jet Black が品切れで最初の画面の購入の列がメールの欄と NOTIFY ME 404×52 に替わる。見本の下に「New」「Sale」の札。レビューは色をまたいで集め、行に「Originally posted on The Carry-On 3 in Chocolate Brown」。
- **大きさを選ばせる**：購入の列の下に「Fits overhead on most major airlines」「5-7 outfits」「3-5 days」、詳細の下の「Compare Sizes」で5つ（Carry-On 3 22"〜Trunk 3 31.3"）を人（Model is 5’8”）の横に同じ縮尺で並べ、上に寸法、下に「Fits overhead / Most popular / Long trips…」と日数の札（3-5 days〜3+ weeks）。航空会社の窓（右から 662px）：40社×2つの大きさ、行 44px・奇数行 #f7f4f1、Carry-On は40社 ✓・Bigger は30社 ✓・10社 ×、「Enter Airline」で1字ごとに絞り、0件は「Sorry, there are no results for "zzz"」。測った空港（JFK・EWR・LGA・STN・LGW・LHR）と「accurate as of November 2025」、測れなかった19社に **。
- **カートに入れる**：0.15秒で右から途中まで（中は「Loading...」）、開いたと取れるまで PC 0.44秒・SP 0.53秒、中身まで約2秒。幅 403px（SP 370px）。「Item Added!」→ 品の行 → 水色 #e4f5fd の「LifetimeCare™ Pro $35」のチェック → VIEW CART（PC 黒・SP 白地）→ 年末の飾り5つ（OrnamentSwayIn 1〜1.3s）→ 入れた色（Cherry Red）の品だけのおすすめ。SP の固定の帯 390×80 は 1,200px 送って下から、PC の帯 1440×80（#d6d9df80・blur 15px、段への札と「The Carry-On 3 in Coast Blue Edit」）は scrollY≈4,000 で上から、どちらも transform/opacity .3s ease。
- **カート**：「Your Cart 2」（おまけを数に含む）。品の行に数（− 1 ＋）と LifetimeCare Pro $35 のチェック。「Free gift」の段に Holiday Dust Bag を勝手に入れ、Size: Carry-On／Checked の2つの箱（150×52）で選ばせる（window.gwpData：thresholdCents 100）。合計の箱：Subtotal・Shipping FREE・Total → ＋ Add gift message（Lyon Display の斜体 #721d34）→ CHECK OUT → Shop Pay・PayPal・G Pay。おすすめ8点は全部入れた色。
- **名入れ**：PERSONALIZE は &lt;a&gt; で ?view=psn-away の別の画面。4段、1段目は THE CARRY-ON 3 - $50 ／ LUGGAGE TAG - $10、3段目は3字まで（字を入れるまで NEXT は押せない）。上に「personalized items cannot be exchanged or returned. Arrives in up to 7 days.」、下に進みの棒（#0038ff）・「1 / 4 steps」・「Subtotal incl. monogram: $378」。
- **買う前の不安**：詳細の下の約束3つ（Easy returns：100 days on unused items／Free shipping over $100*／LifetimeCare）。返品の案内まで Warranty を開いて Learn more の2手（フッターから1手）。案内の FAQ に「original shipping fees are non-refundable」「up to two weeks for us to issue your refund」。送料の案内ページは見つけられなかった（/pages/shipping は 404）。
- **データ**：詳細に Product（aggregateRating 4.72／reviewCount 36、画面は (38)）・Offer（USD 328.0・InStock）・BreadcrumbList。トップの Organization の hasMerchantReturnPolicy は merchantReturnDays 100・returnFees ReturnFeesCustomerResponsibility で、画面の「Free returns」と逆に読める。一覧は ItemList・FAQPage。
- **見た目**：字 #111（白地で 18.88）、詳細の台 #e3e3e3、上の帯は紺 #072d51 と砂色 #f7f4f2 が入れ替わる、SALE #d31b3b、フッターの社名 #721d34。書体は Graphik（Regular・Medium）＋ Replica Mono（「FULL PRODUCT DETAILS →」）＋ Lyon Display の斜体（「Recommended for you」）。一覧の h1 56px/400/-0.04em、ナビとラベルは 14px/500/.05em の大文字、ボタン 16px/500 大文字・角丸 80px。イージングは cubic-bezier(.4,0,.2,1) が 43回、下への印は 54px が 2s infinite で跳ね prefers-reduced-motion で止まる。
- **重さ**：PC top 16.53MB / list 13.50MB / item 15.70MB / cart（空）12.42MB / guide 13.15MB（SP 17.79 / 11.98 / 15.98 / 12.33 / 13.11MB）。どのページも JS 8.7〜9.9MB（checkout-web 1,637KB・Friendbuy 1,090KB・Intelligems 496KB ほか）、画像は 0.1〜0.7MB。詳細は model-viewer 3.3.0（881KB）と HTML 1,092KB、下の段は送るまで描かない（送る前 4,296px・後 15,930px）。

### Brightland（https://brightland.co/ ・2027-01-02 計測・カリフォルニアのオリーブオイル・酢・蜂蜜・US・Shopify の自前テーマ（t/348）＋ Rebuy・Okendo・Klaviyo・Alia・Corso・Superfiliate・UserWay）
- **位置づけ**：油は実質2種（Awake・Alive）＋香りの油4・酢4・蜂蜜を、1本・2本組・4本組と定期便で売る直営。瓶と札の意匠は SDCO Partners の仕事として The Dieline（2018・2022）と Fast Company が取り上げた。サイトとしての受賞・事例集は確かめられなかった。Graza（同じオリーブオイル）と比べられる2つ目の見本。
- **一覧**（/collections/oils-vinegars、21品を1ページ）：PC 4列 326px・横 14px・行の送り 596px、SP 2列 169px・横 12px（21枚目だけ 350px の1列）。カードは 写真（1200×1466 を scale(1.1)、2枚目が opacity .2s で入れ替わる）→ 左上の札（9px 700 大文字、白地に 1px #1B1B1B、「OCT 2025 HARVEST」「BEST SELLER」「ALMOST GONE」「LOW STOCK」「SOLD OUT」、2つなら縦に積む）→ 名前 Advercase 22px 300 → 一言 13px → 星と「4.9/5」→ 「ADD TO CART — $38」326×39（11px 500 字間 .88px、ホバーで黒地に白 .15s、SP「ADD — $38」10px）。件数・並べ替え・絞り込みは無く、売り場は6つのタブの帯（1440×66、sticky top:99px、今のタブに 2px の下線）。画像 96枚中 87枚が lazy。
- **カードから入れる**：ボタンを押すと上に「ONE-TIME $38」43px と「SUBSCRIBE &amp; SAVE 10% <s>$38</s> $34.20」42px の2行が 0.24秒で開き、行を押して 1.27秒でドロワー。
- **品切れ**：初期の並びで品切れ5品を 16〜20枚目にまとめ、21枚目は在庫のある「LOW STOCK」。名前と一言を #665F5A（白の上 6.27:1）に薄くし、ボタンを同じ枠の「NOTIFY ME WHEN AVAILABLE」に替える。詳細（Lucid）は定期便の箱と本数のカードを選べるまま、ボタンを「SOLD OUT」（#B8B2AD に白 2.10:1）にし、下に白の「NOTIFY ME WHEN AVAILABLE」。入荷の時期は書かない。
- **詳細のファーストビュー**（/products/awake）：PC は左 656px の写真（1枚目 656×753＋2列×4）、右 656px の購入の列（sticky）に 名前 34px（y=152）→ 星「4.9/5 559 Reviews」→ $34.20 24px 700 #A61F67・<s>$38</s>・「Save 10%」#F6BE00 → 説明 → 油の2択（y=433）→ 定期便の箱（y=545）→ 本数のカード（y=671〜885）。900px に本数のカードまで入り、ボタンは y=1277。SP は写真 343×422 の横送り（9枚）→ 名前 y=572 → 値段 y=640、ボタンは y=1432 だが、固定の帯が最初から下にある。
- **買い方**：「Choose Your Frequency:」の下に2つの箱。定期便（初期・2px #0A0200・地 #F5EEE4）の中に「Buy more and save:」と 1・2・4本のカード（200×214、上に「Most Popular」「Best Value」#F6BE00、下の帯「Save 10/15/20%」、選んだカードは白地・帯は黒に白字）と間隔の select（毎月・2か月・3か月、初期値 3か月）と「Easily pause, change flavors, or cancel anytime.」11px。1回の箱は閉じて「from $38」、中は 1本 $38・2本 $72.20（5%）・4本 $136.80（10%）。定期便は $34.20・$64.60・$121.60（10/15/20%）、どれも元の値段に掛けた本当の率。箱の頭に「$32.30 / bottle」。2本組を押すと 0.2秒で 上の値段・箱の頭・1本あたり・ボタン「Add to Cart — $64.60 <s>$76</s>」・固定の帯が全部替わる（通信なし、URL は変わらない）。2本組は「数量2」でかごに入る。
- **中身の違う油**：Awake（点 #E56A54）・Alive（#0061A0）を 324×56 の2つのボタン、香りの油は 2×2 の4つ。中身は &lt;a href="/products/alive"&gt; でページごと移る（URL・構造化データ・レビューがその油に）。選んだ方は 2px の枠・地 #F5EEE4。
- **固定の帯**：PC は 760×79 を bottom:24px に浮かせ、購入のボタンが画面の上に出た後（scroll 1400〜）に translateY(119px)→0 .25s ease-in-out。SP は 390×79 を bottom:0、0〜450 で出ていて、購入の列が見えている 600〜1350 は消える。中身は 写真・「Awake ×2」・下線の「Deliver every month」・$64.60 <s>$76</s>・「Add to Cart」。SP では UserWay の丸（44×44、x=325・y=787）がボタン（x=282・y=785・98×39）に重なり、真ん中を押すと UserWay が受ける。
- **カートに入れる**：ページを移らず、PC 1.31秒（約245KB）・SP 1.03秒で右から 680px（SP 390px）のドロワー。頭に「Free Shipping on orders $100+」#A61F67 の帯 →「You are $35.40 away from free shipping!」と棒（HTML に2段目の文はあるが額は未設定）→ 行（写真 96・名前・一言・「Deliver every month ⌄」の select〔1・2・3か月と One-time purchase〕・<s>$76.00</s> $64.60・数量 − 2 ＋〔max=349〕・Remove）→ 1回の行のときだけ Rebuy のおすすめ10枚（Pizza Oil が $28・$56・$112 で3枚）→「Total <s>$76</s> $64.60」と「Saved $11.40」の札 → 贈り物のメモ → 手続き。開いて 0.2秒は「CHECKOUT →」、約2.7秒で Corso が「Checkout + Delivery Guarantee $0.98」の行を足してボタンを「CHECKOUT+」に替え、保証なしは下の下線の文字に回す。/cart はトップと同じ中身（27.65MB）。空のときは「Your cart is empty.」と「SHOP BEST SELLERS」と4品。
- **買う前の不安**：「Free Shipping Over $100」を告知の帯・ボタンの下・ドロワーで繰り返す（0手）。$100 未満の送料の額はどこにも無い（/policies/shipping-policy は題だけ）。ボタンの下の「100% Happiness Guarantee」は押せず、FAQ（フッターから2手）と refund-policy は「返品・交換は受けない（final sale）、壊れた品は替える」で食い違う。発送は在庫品 1〜3営業日、海外へは送らない、定期便の変更は次の発送の2日前まで。鮮度は札「OCT 2025 HARVEST」と FAQ（収穫 10〜12月、瓶に収穫日と BB〔瓶詰めから2年〕、開けたら60日）。
- **見た目**：地 #FDFAF7・字 #0A0200（19.77）、値段・告知の帯・棒・Saved の札 #A61F67（白の上 6.97）、得の札 #F6BE00（字 12.02）、選んだ面 #F5EEE4、本数の帯 #EAE1D5、薄い字 #665F5A、枠 #CDC5B9。題は Advercase 300（トップ 54px・一覧 40px・詳細 34px・カード 22px、SP 32・35・25・22px）、UI は CircularXX（450・700・900、自前の woff2）。transition は .2s 61回・.15s 56回・.4s 41回、ease-in-out 182回。reduced motion 11か所（流れる帯を止める）。
- **データ・重さ**：詳細は Product＋Offer（38.00・InStock・gtin・sku）を2回と、AggregateRating（4.9／559）だけの Product。定期便・組の値段、shippingDetails、返品は無い。一覧・FAQ は BreadcrumbList だけ。重さ PC：top 27.80MB／list 15.44MB／item 16.81MB／cart 27.65MB／FAQ 14.81MB（SP 26.29／15.09／16.44／26.17／14.73MB）。どのページも JS 約12MB（checkout-web 1,642KB・Rebuy 861KB・Alia 761KB・Corso 433KB・Klaviyo の窓 344KB）。トップは autoplay の mp4 6本 11.7MB。2ページ目から Alia の全面の割引の窓が最初の画面を覆う。

## 真似る型
見本17（Our Place・BASE FOOD・Graza・Fellow・BALMUDA・teenage engineering・Craighill・バーミキュラ・Material・Mill・Ghia・rhode・Fishwife・Fly By Jing・Bellroy・Away・Brightland）から。
1. **買い方の選択肢は、幅いっぱいのラジオカードか行にし、選んだ1つに条件や次の選択を出す。**Our Place は単品／セット3枚（464px、未選択 113〜129px、選んだ1枚 195〜203px に色）、BASE FOOD は継続／一回の2枚（432px、305px／76px）、Graza は1回／定期便の2行（約56px・点線の区切り、行の右に値段）で、定期便を選ぶと頻度の選択が出る。未選択の枠は 3:1 以上にする（Our Place #D2D5D8 1.47・BASE FOOD #c8c8c8 1.67 は足りない。Graza は #3C422E の 1px で足りる）。
2. **選ぶ段を「形 → 数 → 買い方」と同じ形のカードで重ね、最初の画面（PC 900px）に全部入れる。**Graza：形 215×95 の2枚・数 4枚・買い方 2行・ボタン y=838。数のカードは「1・2・3・6組」、上の札に得を書く。札は実際に安くなる率か円にする（Graza は2つの率を足した数で 1〜1.5 ポイント大きい）。
3. **金額は、比べる元を打ち消し線か「Value」で横に置き、選ぶたびに通信なしで言い直す。ボタンの文字にも合計を入れる。**Our Place「$239.95（$284 Value）」、BASE FOOD「¥3,060（打ち消し）¥2,448、2回目以降 ¥2,748」、Graza「Subscribe – $87.96 $77.40」（0.05秒）。比べる元は、実際に別々に買う合計にする（Graza の $43.98 は単品2本の合計 $42.98 より $1 高い＝反面教師）。
4. **SP でも購入のボタンを下に固定する。**Our Place は最初から 358×48、BASE FOOD は購入の列を過ぎてから 390×71、Fellow は最初から 390×59 と、列を過ぎてから上に「名前・選んだ型と色・値段」の 390×61。Graza は固定なしでボタンが y=1288（反面教師）。出すなら IntersectionObserver で、押したら購入の列へ戻す。
5. **カートに入れてもページを移らない。**Our Place はドロワー（422px、2段の目標）、BASE FOOD はトースト（role="status"、約4秒）、Graza はドロワー（384px、詳細から 1.17秒・一覧のカードから 1.04秒）、Fellow はドロワー（420px、1.46秒、頭に $75 までのバーと残りの金額）。4つとも送料の金額を言わない（反面教師）。
6. **定期便の条件は、選ぶカードの中か購入のボタンの直下に書く。**BASE FOOD の「4週間ごとに自動でお届け／いつでもスキップ・解約が可能（配送日の5日前まで）」、Graza の 14px「Skip, Edit or Cancel Anytime」。変更の締め切りの日数まで書く（Graza に無い）。
7. **品数が少ないなら、一覧は全部を1ページに出し、カードに値段入りのボタンを置く。**Graza：16件・「Add – $45」317×34、BASE FOOD：31品を1ページ。ただし件数は出す（3つとも件数なし）。
8. **文字を1色にして、地を2段に分ける。**Graza：#3C422E、ページ #F6E6D9・購入の列とドロワー #FFF4EC、どの組み合わせも 7:1 以上。Fellow：#1e1e1f と #767474 の2段、写真の地 #f5f5f5／#e5e7eb、差し色 #9d523a は値段と送料の行だけ。
9. **色で値段が違う品は、色を押した瞬間に値段・分割払いの額・URL を言い直し、一覧は「〜から」で一番安い値段にする。**Fellow：$199.95／$179.95 を 0.27秒で。一覧が $199.95 で「〜から」なし、比べる表と JSON-LD が $179.95 なのは反面教師。
10. **二つの軸（型×色）は、上の軸で選べない下の値を消し、消したことを1行で言う。**Fellow：Studio Edition で10色→2色（言葉なし）。
11. **本体と取っ手の2つの素材は、1つの丸を半分ずつ塗った見本で見せる。**Fellow：直径22px、選ぶと外にもう1つの輪。
12. **色・セットごとのカードに、値段と出荷予定日を1行ずつ書き、品切れも同じ位置に残して行の言葉を替える。**BALMUDA：12枚の各カードに 31px の値段と 14.4px 緑の「11月14日出荷予定」、品切れは「完売しました」（もう作らない）と「次回入荷未定」を分けて #808080。直すなら、品切れの写真を薄くし、次の日付か通知の入口を付ける。
13. **選択肢の格子では、カード全体を押せるようにし、選んだら枠と丸の2つで言う。SP は進むボタンを sticky で残す。**BALMUDA：2px の緑の枠と 30px の丸（.5s／.3s）、SP 351×54。選び忘れの知らせはボタンの真上に（BALMUDA は 2,159px 上で反面教師）。
14. **付属品は、選んだ後に1つだけ、最初はオフで勧める。**BALMUDA：「追加」140×46 の灰 → 緑 .3s、押さなければ本体だけ。Fellow の保証の窓が最初から選ばれていたのと逆。
15. **カートの内訳は、0円の行（包み・送料・手数料）も消さずに5行で出す。**BALMUDA：商品合計・ラッピング合計・送料・手数料・合計（税込）。ただし送料が条件つきなら、条件と残りも同じ所に（BALMUDA は「送料 ¥0」だけ）。
16. **一覧のカードの幅を段に分け、どのカードにも「詳しく」と「購入する」を並べる。**BALMUDA：980・476・309px、120×34 の2つ。長い製品ページを読まない人も1手で選ぶ画面へ行ける。
17. **色で値段が違う品を色ごとに別の商品にするなら、一覧も色ごとのタイルにして値段を出し、詳細では四角の見本1列で行き来させる。**teenage engineering：OB–4 の8色、$579／$629／$679、見本 PC 44px の四角・SP 39px の丸、選んだ色に 7px の四角。Fellow（型9）は1つの商品の中で色を替える。どちらでも、押した瞬間に値段を言い直す。
18. **品数が少ない店の一覧は、幅2種のタイルを混ぜ、カードは写真・名前・値段・＋の4つにする。品切れは値段の場所に「sold out」と書いて＋を消す。**teenage engineering：PC 647／316px、SP 354／173px、名前と値段は同じ 19.1px。件数は分類の行の右端に。
19. **入れた反応は、押した瞬間のスピナーと、画面の端の数入りの印で返す。SP は下の帯に写真・名前・「見る」を3秒。**teenage engineering：25ms・0.78秒・右下の袋 47×90（.2s ease-in）・SP の帯 3.0秒。ただし印から中身と合計と送料無料の残りへ1手で届かせる（本家は届かない）。
20. **SP の詳細では、値段と在庫の言葉の右に正方形の買うボタンを置き、写真・見本・値段・ボタンを最初の画面に入れる。**teenage engineering：84×84 の #fab413、y=524。

21. **品の写真は、壁と台の境目を全部の品で同じ高さにし、一覧・詳細・カートの行で同じ写真を使う。**Craighill：12枚中11枚が高さの 75.1%（壁 rgb(205,205,203)・台 rgb(246,246,246)）、6列に並べると1本の棚に見える。品の大きさは比例させなくてよい。
22. **品数の少ない一覧に、表示の切り替えを3つ持つ（3列で名前と値段／1列で写真と説明／6列で写真だけ）。1回に出す数も表示ごとに変える。**Craighill：VIEW 1／2／3、PC 3・1・6列、12／6／24品。ボタンは 44px にし、選んだ表示を覚える（Craighill は 6〜8×20px で、読み直すと戻る）。
23. **カードに指を乗せたら、名前と値段を「次の手」と見本に入れ替え、見本に指を乗せたらその色の写真にする。タッチの画面では入れ替えない。**Craighill：.15s で入れ替え、写真は .3s cubic-bezier(.16,1,.3,1)。
24. **SP の固定の帯は、購入のボタンとフッターの2つを IntersectionObserver で見て、どちらも画面に無いときだけ出す。下にナビがあるならその上に積む。**Craighill：bottom:65px に 390×61、.3s。押すと同じフォームを requestSubmit()。

25. **色が多い品は、色を系統の段（塗り・仕上げ）で組み、段の名前を見本の上に書く。一覧のカードも段ごとに分け「全3色」と数を書く。**バーミキュラ：詳細は「プレミアムマット3｜マット1」と「ベーシック4」の2行を縦線で区切る。段で値段が違わないなら、カードの値段は同じでよい。
26. **大きさを替えても、選んだ色を保つ。**バーミキュラ：ピンクで 26cm を押すと 26cm のピンク（大きさのリンクの href を今の色に合わせて書き替える）。Craighill・teenage engineering の色ごとの商品でも同じにする。
27. **PC の長い製品ページは、購入の列を過ぎたら下に浮いた帯で名前・数量・値段・カートに追加をまとめる。**バーミキュラ：1224×63・下から 40px・影 0 7px 12px -4px #0006。帯には選んだ色・大きさも書く（本家は書かない）。SP にも出す（本家は SP に無い）。
28. **色ごとの 3D の模型は、主写真の角のボタンから開き、押したときだけ読む。**バーミキュラ：.glb 2,719KB を model-viewer で。ボタンのアイコンは GIF 900KB にしない（SVG で足りる）。

29. **組の中の品ごとに色を選ばせるなら、品ごとに見本の列と「品名: 色」の見出しを置き、組ごとに1枚の写真を撮る。組の値段は色で変えない。**Material：The Good Prep Set は Board 3色×Knives 2色の6組、見本 21px・30px おき、押して 59〜68ms でボタンと写真を言い直す。Duo は 4×4 の16組。見出しは SP でも言い直す（Material は SP で替わらない）。
30. **固定の帯に、名前・品ごとに選んだ色・「選び直す」・値段入りのボタンを1本で出す。**Material：PC 809×96、SP 390×151、translateY .4s。品切れの組の言葉は購入の列と同じにし（Material は Notify me と Out of Stock で割れる）、足では引っ込める。
31. **値段はボタンの中（「● 元の値段 今の値段」）と、名前の下の行の両方に書く。**Material はボタンの中だけで、SP の最初の画面に値段が無い（ボタン y=832／844）。
32. **一覧のカードの「すぐ入れる」は、押してもカートに入れず、カードの中で見本と値段入りのボタンを開く。組の多いセットは見本を並べず「12通り」と書いて詳細へ。**Material：Quick Add → 21px の見本と 409×60 のボタン、または「Available in 12 Colorways - View Full Details」。開いたら閉じられるようにする（Material は閉じられない）。

33. **いちばん上の選択（機種・大きさ）を選ぶまで、下の段（色・保証・ボタン）を薄くして押せなくする。薄さは字が読める .4 までにし、ボタンに何を選ぶかを書く。**Mill：.15×.4（.06）で眠らせ、カードを押すと 120〜157ms で開く。本家は読めず、ボタンも「Add to Cart」のまま（rules の13）。
34. **色の値段の段を見本の上に「Classic｜Premium」と書き、差額を見本の下と読み上げに出す。比べる画面の丸にも同じ差額を。**Mill：見本 44px、「Stainless Steel, +$150 upcharge」。最初の色は定番の安い方に（Mill はステンレス＝高い方で開く）。
35. **品が2〜3つの比べる画面では、写真の品を実寸の比で並べ、底をそろえ、下に同じ行を左右同じ位置に。**Mill /compare：266:221（実寸 27:23）、底 y=629／621、5行。Buy now は機種と色を URL で組み立ての画面へ渡す。
36. **消耗品の定期便は、本体の買い方の中の1行にし、本体の値引き・消耗品の割引・頻度・払う時・止め方を同じ行に書く。最初は選ばない。**Mill：「Mill + Filter Subscribe & Save from $1,099 <s>$1,149</s>／Save 10% on every filter／new one sends every 12 months／Pay when we send it, cancel anytime」。本家は最初から選ばれ、開くたびに出たり出なかったりする（反面教師）。
37. **保証は「含まれる年数」を選んだカードと、延長の値段を書いたカードの2枚にする。選んだ組（機種・色・保証・定期便）は全部 URL に。**Mill：2 Years Included／4 Years $199、?product=…&bin_color=…&warranty=…&filter_sub=none。値の名前は中身どおりに（warranty=2-year が4年を指すのは直す）。

38. **同じ品の量の違いを札にし、札の上の1行で「量・その量の名前・1単位の値段」を言い直す。定期便を選んだら、1単位の値段も割り引いた値に替える。**Ghia：「12 Picnic ready ($5.00/Can)」→「96 Vroom vroom ($3.75/Can)」、定期便の96本で $3.18/Can。合計はカード、単位はこの1行と分ける。量の名前は、その量で何ができるか（ピクニック・夜会・1日）にする。
39. **固定の帯は、選んだ組を「値段 · 量 · 買い方」の1行で言い直し、「選び直す」で帯の上に同じ札を開く。**Ghia：PC 89px・SP 119px、CHANGE ▾ は aria-expanded、外か Escape で閉じる、フッターが見えたら隠す。型27（バーミキュラ）・型30（Material）と同じく、帯にも選んだものを書く。検知は IntersectionObserver で（Ghia は scroll の検知）。
40. **味（色）ごとに別の商品にした品は、見本の輪郭を味ごとに変える。**Ghia：48×48 の SVG の mask 5形。写真の色が似ていても輪郭で見分けられる。名前は title だけでなく、見本の左の行を指を乗せたときに言い直す（Ghia は言い直さない）。
41. **一覧のカードの「すぐ入れる」は、PC は指を乗せた小窓、SP は＋で下からのシートにし、どちらも詳細と同じ選び方（量・買い方）を同じ順で出す。**Ghia：小窓の字 12px、シート最大 80dvh・.3s cubic-bezier(.32,.72,0,1)・View full details。小窓の字は 14px 以上に（Ghia は 12px）。

42. **色を別の商品にしても、詳細では見本を性質の段（香りあり／なし、本藍／生葉のように）に分けて1つの面に並べ、押したら読み直さずに URL・名前・説明・写真を替える。**rhode：32px の丸・間 12px、Scented 9／Unscented 6、250ms 以内に URL。段で値段は同じ（$20）。行き先を先読みするなら HTML 丸ごとでなく品の JSON にする（反面教師）。
43. **購入ボタンと固定の帯のボタンの地を、選んだ色の値にする。字は白と濃い色のうち比の高いほうを色ごとに選ぶ。**rhode は字を白に固定して9色中6色が 4.5:1 未満（jelly bean 2.11・ribbon 2.82・toast 3.77）。真似るときは色ごとに比を計算する。
44. **ボタンの文を「動詞＋系統＋値段」の1行にし、品切れも同じ形で動詞だけ替える。**rhode：「BUY LIP TINT - $20.00」（値段だけ太字）→「SOLD OUT - $20.00」、SP の一覧のカード「BUY - $20.00」。
45. **選んだ丸は外に 125% の細い輪、品切れの丸は 135° の三重の斜線（線1px・地2px・線1px）。品切れの丸も押せるようにし、そのページでボタンを品切れの言葉に替える。**rhode の CSS。色の窓の行にも「sold out」の札を付ける。
46. **一覧のカードの左上に品の系統名を大きな字（PC 約 48px）で置き、同じ形の容れ物が並んでも系統で見分けさせる。列の切り替えは PC 3⇄2・SP 2⇄1 にし、SP 2列では説明を外して値段入りのボタンを置く。**rhode の一覧（175×289 と 358×458）。

47. **品切れの品は一覧から消さず最後へ回し、カードのボタンを開閉に替えて「入荷を知らせる」「詳細を見る」の2つを出す。**Fishwife：19品中7品を在庫ありの後ろへ、「See Options ▾」で cream の板が max-height .25s で伸びる。ただしカードには値段を残す（Fishwife は値段0）。
48. **味（色）違いを別の商品にした品は、名前と値段のすぐ下に「選ぶ札の列」を置き、いまの品の札を地の色で塗る。**Fishwife：「Choose Your 3-Pack」・札 約114×167・sun の地と黒い枠。押してもページを移らず入れ替えるとなお良い（Fishwife は 2.5秒・6.6MB の移動）。
49. **定期便を選んだら、名前の下の値段とボタンの値段の両方を、元の値段の打ち消し線つきで言い直し、間隔の select は選んだ枠の中にだけ出す。**Fishwife：$32 → $28.80・30／60／90日。選ぶ前の枠には約束3行。
50. **カートの引き出しの一番上に、残り額の一文と、両端に金額を書いたゲージを置き、届いたら文を替える。**Fishwife：「$43 from free shipping!」42% → 「Heck yeah! Shipping's on us!」100%。地との比が低い色のゲージは 1px の外枠で形を取る（sky / cream 1.89）。一回の買い方で入れた行にだけ定期便へ上げるリンクを置く。

51. **会員（定期便）の値段を、一覧の全部のカードの下に帯で出し、詳細では買い方の行の中で大きさごとに言い直す。**Fly By Jing：カード 271×550 の下に 271×68 の黒い帯「MEMBERS GET 20% OFF ／ <s>$30.00+</s> $24.00+」、セール中の組は率と文を替える（5%）。詳細は 543×58 の2行（1回 $30.00／会員 $24.00）、3-Pack で $42.75／$34.20。ただし名前の下にも値段を置き、組なら1本あたりも書く（Fly By Jing はどちらも無い）。
52. **贈り物の売り場は「値段×相手」の札を2列に置き、押した瞬間に並べ替え、0件になる組の札を薄くして押せなくする。SP は同じ項目を select に。**Fly By Jing：48px の札、55ms で 17→6品、opacity .35＋disabled＋aria-disabled、0件の文と CLEAR FILTERS。URL には残す（Fly By Jing は残らず、一覧にも無い）。
53. **カードから入れるボタンは、押した瞬間に薄くし、入ったら文で言い、そのあと引き出しを出す。選ぶ物がある品はボタンの文を「CHOOSE」に替えて詳細へ。**Fly By Jing：63ms で opacity .6、0.91秒「ADDED ✓」、1.26秒で引き出し。
54. **カートの一番上で、送料無料とその次のおまけの2つの目標を1本のゲージに印で並べ、残りの額を1文で言う。目盛りは線形に。**Fly By Jing：「You're $19 away from free shipping」＋「Spend $100 and get $25 in store credit」、$75 と $100 に丸い印。ただし $75 の印が4割の位置で線形でない（直すなら $75 を 75% に）。

55. **財布・小物は「何が入るか」で絞らせ、カードの最後の行で同じ言葉を言う。**Bellroy：Storage 8項目（Holds <5 cards・5–10・10+・Coins・Folded bills・Flat bills・Passport・Keys）と、カードの 12px の行「Billfold / 5 – 12+ cards, flat bills, coins」。
56. **カードごとに「中を見る」を置き、そのカードの写真だけを開いた中に替える。**Bellroy：右上 124×23「inside view」（指を乗せると出る、タッチの画面では最初から出す）→「CLOSE ×」。詳細へ行かずに中の段を比べられる。
57. **色で絞ったら、カードの見本と写真をその色だけにし、今の条件で0件になる色は×と薄さで残して押せなくする。SP は面の下のボタンに件数。**Bellroy：Green で 12色→3色、「SHOW 9 RESULTS」。
58. **系統の違う品は、一覧のカードと詳細の地の色を系統ごとに替えて続ける。**Bellroy：Apex だけ #4E4E4E の地に白の字（版の名前 #BFBFBF で 4.53:1）。

59. **大きさの違う同じ形は、寸法・何日の旅か・何着入るか・乗り物に入るかの4つで言い直し、全部を同じ縮尺で並べる。**Away：購入の列の下に「Fits overhead on most major airlines」「5-7 outfits」「3-5 days」、Compare Sizes で5つを人の横に同じ縮尺、上に寸法・下に日数の札。
60. **「入るか」は測った表で答え、検索で1字ごとに絞る。測った場所・時期・測れなかった行を表の下に書く。**Away：航空会社 40社×2つの大きさ（✓／×）、「Enter Airline」、0件は「Sorry, there are no results for "zzz"」、JFK ほか6空港・November 2025・** の19社。
61. **色ごとに別の商品でも、見本に指を乗せた時点で大きな写真だけその色にし、名前・URL は押すまで替えない。**Away：見本 29px、scale(1.1)／選択に hover で 1.2・.2s ease、押して URL まで 0.30秒。
62. **入れた後のおすすめは、入れた色の品だけで組む。上乗せは1つのチェックにする。**Away：Cherry Red を入れると引き出しとカートのおすすめ8点が全部 Cherry Red、上乗せは LifetimeCare Pro $35 だけ。
63. **おまけはカートに勝手に入れ、選ぶこと（大きさ）だけを残す。**Away：Free gift の段の Holiday Dust Bag に Carry-On／Checked の2つの箱。
64. **名入れは別の画面の段にし、段の数・名入れ込みの小計・返品できないこと・届く日数を全部の段で出す。字を入れるまで次へは押せなくする。**Away：?view=psn-away、「1 / 4 steps」「Subtotal incl. monogram: $378」、3字まで、Arrives in up to 7 days。
65. **定期便と1回を2つの大きな箱にし、選んだ箱の中にだけ本数のカード（1・2・4本）と間隔を出す。カードの率は元の値段に掛けた本当の率にする。**Brightland：定期便 10/15/20%（$38→$34.20・$76→$64.60・$152→$121.60）、1回 0/5/10%、箱の頭に「$30.40 / bottle」。Graza の札（定期便の率と打ち消し線からの率を足した「15%」、実際は 14.0%）と違い、札と値段が合う。
66. **選んだ組（名前×本数・間隔・値段）を、固定の帯とカートの行まで同じ言葉で持ち運び、カートの行でも買い方を選び直させる。**Brightland：帯「Awake ×2 ／ Deliver every month ／ $64.60 <s>$76</s>」、ドロワーの行の select に 1・2・3か月と One-time purchase。
67. **収穫（搾った・焙煎した）日を、一覧のカードと詳細の写真の同じ札に出し、鮮度の説明（いつ採るか・開けたら何日）を案内で同じ言葉にする。**Brightland：「OCT 2025 HARVEST」9px 700、FAQ に収穫 10〜12月・BB は瓶詰めから2年・開けたら60日。

## 反面教師
- 返品の構造化データ（returnFees: ReturnFeesCustomerResponsibility）が画面の「Free returns」と逆に読め、星の数も JSON-LD 36・画面 (38)（Away）。画面と同じ値を同じ所から書き出す。
- PC の固定の帯が写真17枚の段の後（scrollY≈4,000）まで出ず、その間は購入のボタンが画面に無い（Away。SP は 1,200px で出る）。
- 引き出しを「Loading...」の空で開き、品が出るまで約2秒（Away）。押した品・色・値段は手元にあるので先に描く。
- 前の型の詳細を既定の色（品切れ）で開き、最初の画面の購入の列が入荷通知の欄になる（Away /products/carry-on：8色中6色が品切れ）。
- 購入ボタンを品の色で塗るのに字を白に固定し、9色中6色で 4.5:1 に届かない。品切れの灰の字も 2.56（rhode）。色ごとに白と濃い字の比を比べて選ぶ。
- 見本とカテゴリの札を読み直さずに替えるために、行き先のページの HTML を丸ごと先読みする。詳細 52.57MB（HTML 25.9MB、15色ぶん）、一覧 45.38MB（rhode）。差し替えに要る値（写真・説明・値段・在庫・色）だけを、指が乗ったときに読む。
- SP の詳細の最初の画面が写真だけで、名前は y=699・ボタンは y=1151。固定の帯にも品名が無い（rhode）。
- 星の件数 16,770 を色をまたいで同じ数で出し、色ごとの評価に見える（rhode）。
- 品切れの組の色を select の中で印なしに並べ、選ぶとボタンが同じ赤のまま「NOTIFY ME WHEN AVAILABLE」に替わり、値段の行が消える。入荷の時期も無い（Ghia：After Hours Set の Positano、2026-12-09）。
- 送料無料の額（$60）をドロワーにだけ書き、$60 未満の送料の額をどこにも書かない（Ghia）。
- 説明の段の動く絵を GIF 3枚（11.6MB）で置く（Ghia）。動画にして画面に入ったときだけ再生する。
- 売り切れの色を画面から消し、入荷通知も無い。8色中3色が見えない（Our Place）。丸を残して斜線、選んだら入荷通知に（Allbirds の型）。
- 一覧に件数が無い。44点を12点ずつ LOAD MORE、絞っても何点か出ない（Our Place）。
- セットを選んでも主写真が単品のまま（Our Place）。
- ドロワーの目標の文字と札だけ、配色の外の青 #080AE9（Our Place）。
- サイズ違いを別の商品ページにし、その HTML を1.4MBずつ先読みする。詳細 29.3MB・56ホスト（Our Place）。
- 未選択の選択肢カードの枠 #D2D5D8／白が 1.47 で、選べる部品の境目として弱い（Our Place）。
- SP の最初の画面を割引の窓（全画面）と同意バー（195px）が覆う。reduced-motion で動画も告知バーの回転も止まらない（Our Place）。
- 送料500円が詳細にもカートにも無く、会社サイトの特定商取引法の表示にだけある（BASE FOOD）。
- 最低額（¥2,600）に届かないとき、ボタンを押せなくするだけで足りない金額を言わない。数量の初期値12がその最低額を下回る（BASE FOOD）。
- 一回のみに切り替えたカートで「初回¥0、2回目以降¥0お得」と出る（BASE FOOD）。差額は今の買い方にかかわらず金額で出す。
- カートだけ古い配色（紺 #00508c・桃 #ff6478 2.86:1）で、詳細と見た目が変わる（BASE FOOD）。
- 小さな見出しの黄 #fac83c／白 1.57、押せない「今すぐ購入」1.55（BASE FOOD）。
- JSON-LD が0、一覧と詳細に h1 も無い。決済の Stripe 約3.7MB をトップと空のカートでも読む（BASE FOOD）。
- 打ち消し線の $43.98 が単品2本の合計 $42.98 より $1 高く、1回の「割引」は別々に買うのと同じ（Graza）。
- 数の札「+15% Off」が定期便の率と打ち消し線からの率を足した数で、実際は 14.0%。定期便の率は1組 12%・2組以上 10% で、多く買うほど下がる（Graza）。
- カートで1組を2にすると $74、詳細の2組は $69。同じ量で $5 の差を言わない（Graza）。カートの数でも組の値段を当てるか、差を出す。
- 形を替えても URL と副題が替わらず、2.7MB を読み直す（Graza）。
- 一覧の16枚中14枚とメニューに、隠れた autoplay の動画。一覧 149MB、毎ページ約37MB。reduced motion でも読む（Graza）。動画は指を乗せたとき・開いたときに src を入れる。
- 品切れのボタンが主のボタンと同じ地 #D1E030 のまま、写真もそのまま（Graza）。
- 数の札と「New!」が 10px（Graza）。
- 入れると 1.46秒で、別会社の保証の窓が「5 Year $44.95」を最初から選んだ状態でドロワーに重なり、断るのは小さな文字のリンク（Fellow）。付け足しの有料の品は最初は選ばず、購入の列の未チェックの欄にする。
- 押して 0.40秒で opacity .6 にするだけで、文字も印も変わらず 1.14秒まで押せる（Fellow）。
- 絞り込みで押せるのは 16px の丸だけで、反映後に色の名前のチップが無く、星が消え、色見本は替わらない（Fellow）。
- 同じ商品の品切れの色で、1色は斜線で残し、1色は見本ごと消す（Fellow の Stagg Pour-Over）。
- SP のドロワーのおすすめが「$200」「$400」と丸めた値段で、詳細の $199.95 と違う（Fellow）。
- 約束の3行「Fast + Free US Shipping｜30-day Returns｜2+ Year Warranty」と「Free returns」がリンクでない（Fellow）。
- 選び忘れのエラー「商品を選択してください。」を、題の下に 13px #f00・role なしで出し、画面を動かさない。下まで送って押すと PC で 2,159px 上（BALMUDA）。ボタンの真上か、SP は固定の帯の中に。
- 品切れのカードが写真・値段・丸をそのままにして押せないだけ、入荷通知も無い（BALMUDA）。
- 同じ色を製品ページ・一覧・選択画面で「ブラック」「blackcopper」「Black × Gold」と3通りに呼ぶ（BALMUDA）。
- 製品ページの最初の画面（PC）に値段が無く（y=1,838）、PC は固定の購入も無い。値段は API から取って届くまで透明（3.44秒）、失敗すると出ない（BALMUDA）。値段は HTML に書く。
- 選ぶ → 付属品 → カート → 数量がすべてページの移動で 5.02秒・5.80秒・3.95秒、待ちの印なし（BALMUDA）。
- 返品の日数が 7・14・30・100日（キャンペーン）と場所で違い、30日の起点も「発送日から」と「購入日より」で違う（BALMUDA）。1つの表にまとめる。
- JSON-LD 0、一覧の画像 141/148 に alt が無く、製品名が SVG の画像（BALMUDA）。
- 値段が HTML に無く、335品ぶんの products.json 464KB を読んでから 2.1秒で入る。Product の JSON-LD も後から足し、地域なしの Offer $599 が画面の $629 と違う（teenage engineering）。
- PC に送料の語が0、$120 未満の送料の金額はどこにも無い。返品のリンクの先は申し込みフォームで、条件は terms の中（teenage engineering）。
- 品切れの通知の窓に入荷の時期が無い。明るい色の品切れの斜線が 1.26:1 で見えない。見本の色の名前が指を乗せても出ない（teenage engineering）。
- SP の本文 14.3px・色の名前 10.3px・一覧の＋ 19.9px 角、件数は SP で消える（teenage engineering）。
- 入れた後の袋と帯が数と名前だけで、中身・合計・送料無料までの残りへは /store/checkout に移るしかない（teenage engineering）。
- 入れて 0.11秒で出る引き出しが空のカートのまま、品と残りに替わるのは 0.97秒。＋は 1.43秒、どちらも印なし。テーマの引き出しを隠してアプリの引き出しを足し、2つを毎ページ読む（Craighill）。
- 品切れの仕上げの見本がほかと同じ見た目で、押すまで品切れとわからない。入荷の時期も無い（Craighill の Matte Black）。
- $125 未満の送料の金額がどこにも無く、送料の案内のページは本文が空。返品は「購入から30日・返送料は客」と「到着から30日・無料」が並び、発送の日数も3通り（Craighill）。
- 一覧の値段が一番安い仕上げの値段だけで「〜から」が無い。値段の書き方が「$ 145」と「$130」で揺れる（Craighill）。
- SP の詳細の名前が 60px で3行になり、値段が y=1,044（Craighill）。SP では名前を小さくして値段を最初の画面に入れる。
- 今でない大きさ・ハンドルを opacity .2（1.45:1）にし、読めず、品切れとも見分けがつかない（バーミキュラ）。
- 448品に在庫・残り・発送日の言葉が無く「最短翌日発送」だけ（バーミキュラ）。組み合わせごとに発送日を出す（BALMUDA の型12）。
- 箱の select で窓を出し、キャンセルすると select はスマート・値段はフルのままずれる（バーミキュラ）。窓をやめ、値段を言い直して注意は1行に。
- カートに追加でページを移り、品と合計が出るのは 2.60〜3.06秒。送料の行が無い（バーミキュラ）。
- 送料の金額が案内のページの画像の表だけ（バーミキュラ）。
- 和文の書体を切らずに毎ページ 15.3MB、詳細は同じ GIF を2つの大きさで読む（バーミキュラ）。
- 値段の行が無く、値段は「Add to cart」のボタンの中だけ。SP の最初の画面に値段が入らない（Material）。
- 品切れの組の見本が在庫のある色と同じ見た目。選ぶと購入の列は「Notify me」、固定の帯は「Out of Stock」、値段の書き方も「$194.00」に替わる。入荷の時期なし（Material）。
- 付け足しの値段の箱がそのままカートに入れるボタンで、画面に「Add」の語が無い（読み上げだけ）（Material）。
- 「Filter」が3つのリンクで絞れず、一覧に件数が無い。Quick Add を開いたら閉じられない（Material）。
- 送料無料の条件が「$100 or more」「over $100」「$100+」「on Material collection items」と4通り、$100 未満の送料の金額はどこにも無い（Material）。
- 定期便の組が開くたびに出たり出なかったりし（17回中10回）、出ない回はボタンが $50 高い。出た回は最初から選ばれている（Mill）。
- 同じ $999 の月々が、組み立てとトップは $83（0% APR）、比べる画面は $95（Mill）。
- 4年の保証を入れても、カートの帯は「2 year warranty」、保証の行の名前は本体と同じ「Mill Plus」、URL は warranty=2-year（Mill）。
- 「90-day returns」の条件のページが無く、sitemap の90日返金の条件は会員向けの古い文。カートの数量は「1」の字だけで変えられない（Mill）。
- 一覧の19枚のカードに値段が無く、何缶組かも画像の alt にしか無い（Fishwife）。
- 贈答缶の有無の丸の行で、品切れの $78 の組に印が無く、選ぶとボタンが白い Sold Out に替わって初めて分かる。PC の詳細は名前の下にも値段が無い（Fishwife）。
- 味の札を押すたびにページを丸ごと読み直す（2.5秒・6.6MB）。/cart はトップ（10.1MB）を読み直して引き出しを開く（Fishwife）。
- Offer の url が「https://eatfishwife.comhttps:/products/…」と2重で、Offer は1つの組だけ。画面で品切れの品が公開の .js では available:true（Fishwife）。
- 返品を受けないことが FAQ の開閉の中だけで、詳細の質問にも購入の列にも無い（Fishwife）。
- SP の詳細の最初の画面に値段もボタンも無く（値段 y=1,149・ボタン y=1,331）、固定の帯も無い。PC もボタンが y=919 で画面の外（Fly By Jing）。
- 2・3・4本組に1本あたりの値段が無い（$15.00・$14.25・$13.50 は割らないと分からない）（Fly By Jing）。
- 送料無料の額が、帯・タブ・引き出しは $75、送料のきまりのページは $65 と食い違う（Fly By Jing）。
- 2つの目標のゲージで $75 の印が4割の位置にあり、$56 で 29.87%。目盛りが線形でない（Fly By Jing）。
- 値段の数字のためだけに中文の書体 SimHei 2,883KB を一覧と詳細で読み、数字の後ろに空きが出る（Fly By Jing）。
- 引き出しに role／aria-modal が無く PC で焦点が移らない。隠れた見出しが「undefined items」。CHECK OUT は白 on #FC521C 3.30:1 で、SP はチャットの丸が重なる（Fly By Jing）。
- 詳細を開いて数秒で全面の割引の窓が購入の列を覆う（Alia、JS と絵で約1.8MB）（Fly By Jing）。
- 詳細で SOLD OUT の品が一覧では印なしの「SHOP NOW」。入荷通知のアプリは読むが欄を出さない（Fly By Jing）。
- SP の詳細でカートのボタンが y=1142（844px の外）、下へ送っても固定の帯が出ない（Bellroy）。
- 品切れの4色のうち3色を見本から消し、1色は在庫ありと同じ見た目で残す。押して初めて sold out と分かる（Bellroy）。
- 引き出しに送料の行が無い。JSON-LD の型が小文字の product・offer。国を国旗の絵文字で言う（Bellroy）。
- 一覧・案内・空のかごでも支払いの JS（Stripe 4.09MB）を最初から読む（Bellroy）。
- SP の固定の帯のボタン（x=282・y=785・98×39）に UserWay の丸（44×44）が重なり、真ん中を押すと UserWay が受ける（Brightland）。帯を出している間は浮いている丸を帯の上へ上げる。
- ドロワーを開いて約2.7秒後に、手続きのボタンを有料の配送の保証（$0.98）つきの「CHECKOUT+」に替え、保証なしを下の下線の文字に回す（Brightland、Corso）。付け足しは外した状態で、ボタンを途中で替えない。
- ボタンの下の「100% Happiness Guarantee」と、FAQ・refund-policy の「返品・交換は受けない（final sale）」が食い違い、$100 未満の送料の額がどこにも無い（Brightland）。
