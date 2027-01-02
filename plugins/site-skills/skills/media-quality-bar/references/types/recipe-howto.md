# レシピ・ハウツー（レシピ、手順の説明）

## この下位タイプで特に見ること
材料と手順の組み方、工程の途中から材料と要約を呼び戻せるか、手順の写真、Recipe の構造化データ、台所で読むための切り替え（画面を消さない・写真を隠す）、量の単位

## 見本の実測
### King Arthur Baking（https://www.kingarthurbaking.com/ ・2026-10-27 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、カテゴリ「Bread」（/recipes/bread・525件）、ふつうのレシピ（/recipes/mini-apple-pies-recipe・手順17・高さ 10,852px）、長いレシピ（/recipes/pain-de-campagne-country-bread-recipe・手順17・合計21時間5分）。Drupal＋React の部品（検索・保存・メモ）。選んだ理由：材料と手順の2列・体積とグラムの併記・Bake Mode。サイトのデザインでの受賞は確かめられなかった（同じ会社のポッドキャストが 2026年 Webby 賞）。
- **2列の組み**：記事の頭のあと、地 #f8f5f0 の帯の上に、左 材料の列 325px（padding 70px 10px 70px 0）、右 手順の白い面 785px（padding 70px 115px、文の幅 522px）。SP は材料 → 手順の1列（手順の面 padding 40px 10px 40px 30px）。材料の列は固定しない（position:static）。
- **手順の文字**：20px／31.2px（1.56）・brandon-grotesque 300（段落 390）・字間 0.256px、手順の間 20px。SP 18px／28.08px。リード（18px／28px）より手順のほうが大きい。
- **番号**：ol.list--numbers に CSS の counter。::before が 20×20px の丸・1px #000・数字 14px、左 28px の余白。17手順のうち4手順は段落の頭に太字の小見出し（To make the filling:）。
- **材料**：ul の各行 18px／28.08px・左 35px、印は ::before の 12×1px・#da1a32、行の間 20px。グループ名（Filling／Crust／For finishing）は p 18px・500。量は「3 1/2 cups (397g)」の形で体積が先・グラムがかっこ。長いレシピの脚注は「For best results, measure ingredients by weight.」。材料名が店の商品へのリンク（data-sku・data-price）。
- **記事の頭**：写真の横送り（PC 795×530 を3枚・SP 330×220）→ 左 805px：パンくず 12px 大文字・字間 1.504px → 題 Para Supreme 60px／64.8px（SP 32px）→「Updated on September 30, 2026」16px 斜体 → 星と件数 → リード。右 489px：書き手（顔 70px・RECIPE BY 11px）→ 時間（HANDS-ON／BAKE／TOTAL TIME：札 12px 字間 1.504px＋値 Para Supreme 20px／24px、間 32px）→ YIELD → 5つの操作（SAVE／PRINT／SHARE／NOTES／LIVE CHAT、32px の丸＋12px）。公開日は画面に無い。
- **台所の切り替え**：手順の見出しの右に「Hide images」（18px の下線リンク、押すと手順の写真が消え Show images）。見出しの下、上下 2px #cbcbcb の罫の間に「Bake Mode」（46×24 のつまみ＋Para Supreme 18px＋説明 15px 斜体）。中身は NoSleep.js：navigator.wakeLock.request('screen')、無い端末は見えない動画を流す。
- **手順の写真**：手順の中に 1024×684（width/height・lazy）を2枚、表示 522×349（SP 355×237）。ブログへの「Learn more」の札（141×95）も手順の中。
- **目次**：無い（PC 10,852px／10,297px）。ページ内リンクはリードの tips → #bakers-tips、星 → #review-section の2つ。左端の縦のシェアだけがスクロールについてくる。
- **記事の終わり**：手順の面の中で Tips from our Bakers（ul・3項目）→ My Notes（自分用のメモ・React 240KB）→ Baker's Resources（リンク9本）。面の外で 店の4点 → メール登録 → Recommended Recipes 4本 → レビュー（Yotpo・1360×1380）。「次はこれ」の1本は無い。
- **一覧**：頭 地 #eae3d1・478px（題 60px・説明 20px／31.2px・写真）→ 分類の札 213×92・角 12px・「Bread (525)」の件数つき、いまの札は #e25c2a に白文字（3.62:1）→ FILTER BY 6項目＋SORT → カード 4列（325×317・枠 1px #c1c1c1・写真 323×218 に width/height 無し・題 Para Supreme 20px／24px・星と件数）30件 → ページ送り 1〜18（Para Supreme 24px）。カードのホバーは影 0 4px 12px rgba(0,0,0,.1) を .2s と題 #da1a32。ページ送りは href の無い button で、URL の ?page=2 は history で書く。配られた HTML にカードは無い（JS が描く）。
- **SP**：操作の帯を下に固定（390×78・SAVE／PRINT／SHARE／NOTES／LIVE CHAT）、body に padding-bottom 78px。
- **広告と同意**：他社の広告は 0。自社の帯「Our Best Products」1130×214、SHOP THIS RECIPE（315×37・#da1a32）。Osano の同意 PC 1440×92・SP 390×152（約4秒で出る）。メール登録のポップアップ 1180×793（画面の72%）を記事の途中で出し、写真は 1400×1400 の JPEG 1,126KB を全ページで読む。
- **データ**：JSON-LD に Recipe（recipeIngredient・recipeInstructions・prepTime PT1H15M など ISO の時間・recipeYield ["24","24 mini pies"]・nutrition・aggregateRating）。ただし datePublished が "September 9, 2026 at 7:13pm"（ISO 8601 でない）、dateModified 無し、recipeInstructions は文字列の配列（HowToStep でない）。長いレシピの author は Organization。ダークモード 0、viewport は拡大を止めていない。
- **色と動き**：#da1a32 367回・#fff 318・#000 289・#f8f5f0 97。transition は .2〜.3s の ease、:hover 516か所に (hover:hover) 0、reduced-motion 2か所。
- **重さ**：解析を除く PC top 12.04MB／list 5.77MB／article 8.67MB／long 8.88MB（SP 10.02／5.52／7.58／7.80MB）。全部込み article PC 13.28MB・192リクエスト・44ホスト（GTM 3.47MB）、top 17.31MB・77ホスト（YouTube の埋め込み 3.68MB を最初から読む）。CSS 600KB 台を2本。SP の article で CLS 0.0851（3.6秒、文字の差し替え）。

### 白ごはん.com（https://www.sirogohan.com/ ・2026-10-30 計測）
PC 1440×900 / SP 390×844（iPhone の UA）。見たページ：トップ、分類「おかず」（/okazu/・831件を1ページ）、ふつうのレシピ（/recipe/nikujaga/・工程2節・写真21枚）、長いレシピ（/recipe/kuromame/・工程6節・3〜4時間煮る）。PC と SP は別 HTML（iPhone・Android の UA は 302 と JS で /sp/ へ）。選んだ理由：大まかな流れ・SP の材料を呼び戻す丸いボタン・材料の印・工程の中の量の色。受賞・事例集は確かめられなかった。
- **本文**：PC 箱 800px（1行 約50字）・16px／26.88px（1.68）・工程の段落の間 21px。SP 箱 342px（左右 24px・約24字）・**14px／21px**・段落の間 24px。文字 #000／地 #fff。注記は「※」で始める 13px／18.2px。注意は #900（8.92:1）。
- **題と見出し**：PC は NGT P明朝 300（ngt.woff 676KB・全字）。題 34px／47.6px・字間 .13em、節（材料・作り方）29px／49.3px・字間 .1em・下に 1px #707070、工程の節 24px／40.8px・.1em・番号 28px。SP は全部ゴシック 700（題 17px、節 16px）。
- **記事の頭**：題 → 分類の札3（12px・1px #a9a59c・角 2px。3つ目が「冷蔵で3〜4日保存可能」）→ 写真 800×532 → 「調理時間：40分」19px 700 ＋「▸ 大まかな流れをチェック」（14px 700・1px #a9a59c・角 100px・193×41）＋動画へ → 説明 437px｜お気に入り 7024件・メモ・キーワード8・シェア3・印刷 320px。公開日・更新日・書き手は画面に無い。
- **大まかな流れ**：工程を2組（下ごしらえ2行／調理と仕上げ6行）に縮めた要約。PC は remodal（白・角 7px・内 40px・影 0 0 10px 5px rgba(0,0,0,.1)）、組の名前は 14px 700 に下半分 #fffd96 のマーカー、組の間に 1px #e5e5de。中身は HTML に最初から入っている。見出しの目次は無い（PC 8,674px・SP 11,780px）。
- **SP の材料の呼び戻し**：右下に 60×60 の丸2つ（「材料を見る」「大まかレシピ」・#ebe7ce・12px／18px 700・右 15px）。少しスクロールすると出る。押すと白いシート（max-height 60vh・暗幕 rgba(0,0,0,.2)）が下から出る。シートは bottom を .5s で動かす（transform でない）。下に固定の広告の帯の高さを JS で測り、丸いボタンを帯の上（高さ×倍率＋60px）へ逃がす。材料の HTML はシート用にもう一度書いている。flow.js：開く 169ms・閉じる 55ms。
- **材料**：h2 の下に 358px の列2つ。● 具（ul.disc-list）、○ 水（circle-list）、A 合わせ調味料（::before に "A"・Helvetica 700・padding-left 1.25em。B・C もある）。「じゃが芋（男爵芋）　…　500g（3〜4個ほど）」とグラムが先・個数はかっこ。名前はキーワード検索へのリンク。
- **工程**：.howto-block ＞ h3（番号は icomoon のアイコンフォント .icon-num01::before・speak:none。ol でない）＋ p ＋ 写真の ul。写真は元 448×298（width/height あり・lazy 無し）を PC 195×130 で4枚／行、SP 342×227 で1列。工程の中で量をもう一度書き、.bg（地 #fffadf・padding 4px 2px・太字）で目立たせる（肉じゃが3か所・黒豆4か所。「A の調味料（砂糖大さじ3、…）」と組の名前で呼ぶ）。長い黒豆は工程の1節目が「はじめに黒豆の煮方のまとめ」（1：1：6 を #900 太字で一行）。
- **記事の終わり**：動画（YouTube 800×450・最初から読む）＋「上のレシピに戻る」→ 補足（四辺 1px #e5e5de の箱・内 34px・最後に「レシピ更新情報：…(2025.5)」）→ お気に入り・メモ → パンくず → 広告2 → キーワード → 関連（PC 右の列4本・SP 縦長 100×150 の6本）→ ランキング10 → 献立・特集。次の1本の大きな導線と書き手の紹介は無い。
- **一覧**：題 34px NGT＋手描きのアイコン → 説明 14px → 節へのページ内リンクの帯（7つ・地 #f6f5f0・1px #e5e5de・角 3px）→ 節ごとに 2:3 のカード5列（li 19%＋右 1%、a に padding-top 148.333%・img absolute・object-fit cover。縦長に撮った別カット 209×314 を 152×225）。題 14px／16.8px・下線。読み込むと opacity 0→1・1s。831件を1ページ・PC 52,092px、ページ送り無し。class は lazyload だが src に直書きで全部読む（webp 8,864KB）。
- **広告と同意**：記事の本文の間は材料の直後の1枠（728px）だけ、工程の途中には挟まない。下に固定の広告 PC 1440×90・SP 390×122（50px スクロールで出る）。SP は下のタブ 51px（字 9px）と合わせて画面の下 173px（20%）が固定。日本からは同意の画面無し（Funding Choices 171〜180KB は読む）。CLS：記事 PC 0.0067・SP 0、トップ PC 0.286（3.0秒に本文が動く）・SP 0.083（送りを jQuery の left で動かす）。
- **データ**：JSON-LD 0件。microdata の Recipe は name・image・description だけ（材料・手順・時間・日付無し）。PC はパンくずの BreadcrumbList。og:type article。PC の viewport は width=1024・min-width 1024px、SP の HTML は device-width、SP の canonical は PC の URL。ダーク・文字サイズの切り替え無し。
- **色と動き**：#e5e5de 39回・#fff 34・#000 25・#f6f5f0 13（右の列 27%）・#c6bda0 12（ボタンの地・黒文字 11.19:1）・#a9a59c 10（札と丸いボタンの枠）。:hover 25 に (hover:hover) 0、reduced-motion 0、:focus-visible 0。トップの送りは6秒・autoHover・止めるボタン無し。
- **重さ**：measure.js（AdSense・yads は含む）PC top 6.09MB／list 15.41MB／article 11.25MB／long 11.83MB（SP 3.29／3.56／8.87／8.06MB）。全部込みの転送 article PC 4.73MB・271リクエスト・48ホスト（自社 2,051KB・YouTube 980KB）。記事の上位は YouTube の JS 1,630KB・920KB、ngt.woff 676KB、Facebook 558KB。

### Great British Chefs（https://www.greatbritishchefs.com/ ・2026-11-04 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類「Chicken recipes」（/collections/chicken-recipes・難しさの合計 345本）、ふつうのレシピ（/recipes/crab-burritos-recipe・材料21・手順11・組3）、長いレシピ（/recipes/raspberry-peach-melba-mille-feuille-…・材料22・手順18・組4・頭に動画）。同意の画面は「Reject all」で閉じてから測った。一覧の絞り込みと Load more は robots.txt が断る /api を動かすので押していない。選んだ理由：手順ごとの材料の枠と Metric／Imperial の切り替え、シェフを軸にした組み。The Good Web Guide Awards 2018 の Website of the Year。
- **手順の材料の枠**：手順の段落の下に ul（550px・左 40px・上 15px 下 16px・1px rgba(47,47,47,.1)・内 15px・行 15.2px）で、その手順で使う材料と量だけを書き直す。article 11手順のうち8、long 18手順のうち8（材料を使わない手順には付けない）。合計を割る：材料の列「14 fresh habanero chillies」→ 手順5「7」と手順6「7」、水「3l」→「1l」と「2l」。枠の中身は JSON-LD に入らない。
- **単位の切り替え**：材料の見出しの直下に「METRIC」「IMPERIAL」（h3・Lato 700 13.6px 大文字・選んだ側に下線）とつまみ（div role="button"・32×10.4px・白い玉の left を .25s linear で 16.8px）。材料の列と手順の枠が同時に替わる（200g → 7 1/16 oz、1l → 2 1/8 pints）。手順の文の中の「1 litre」「220°C」、long の「12cm x 30cm」は替わらない。localStorage に isMetricProbablyPreferred。つまみは tabIndex -1 で Tab が届かず、aria-pressed も無い。
- **本文**：手順の段落 PC 550px・SP 326px、Lato 400 15.2px／25px・#3e3e3e・下 16px（SP も 15.2px）。番号は div.float-left 27px の列に右寄せ・PT Serif 25.6px・#47af9d、本文は左 40px。ol は 0。
- **材料**：箱 322px（1px rgba(47,47,47,.1)・内 16px）→「Ingredients」PT Serif 21.6px → 単位 → 行（15.2px／24px・上下 4px）「200g of kohlrabi, (or jicama), peeled…」量が先、材料名は #0895c1 でその材料の分類 /collections/kohlrabi-recipes へ（21行中12）。組は h4・Lato 500 15.2px・#47af9d・大文字、組の間に 1px の罫。下に SAVE／PRINT／SHOPPING LIST（288×38）と Equipment。材料の列は固定しない。
- **記事の頭**：h1 PT Serif 500 25.6px／30.72px・中央（SP も 25.6px）→「by シェフ」（#ff8300 下線）→ 写真 859×572｜区分・難しさ・人数（Main・Easy・4）→ 時間「1 hour 40 minutes plus overnight soaking」（long「3 hours plus cooling time」）→ 星 → JUMP TO RECIPE（button 174×33・1px #3e3e3e、押すと約700ms で材料の箱へ。# は変わらない）→ リード（15.2px／24px）と本の出典 →「First published in 2026」（年だけ）→ DISCOVER MORE の札。SP はリードの後に「Not feeling this? See related recipes.」。
- **3列**：材料 322px｜手順 590px｜シェフの紹介 376px（モノクロ 374×249・名前・15.2px／25px の文）と sticky の広告 300×600。Related Recipes 5枚（232×155）は材料より前。
- **記事の終わり**：最後の手順の写真 550×367 → ニュースレター → Get in touch（コメントはログイン）→ You may also like（429×286 と 656×437 の混ぜ組み、レシピ・分類・読みもの）。次の1本の大きな導線は無い。
- **一覧**：h1 → 全幅写真 1440×720 → 説明5段落（レシピへのリンク10本）→ 関連の分類5枚 → 左 200px の絞り込み（「Easy (272)」「Main (265)」と件数を項目の中に、隠した checkbox）｜4列×2段＝8枚（aspect-3/2・250×167・題 PT Serif 16px／22.4px・by 13.6px #6a6a6a）→「Load more」（div・href 無し）。格子は JS が API から描く。h1 3つ、SP は絞り込み無し・横送りの1行、PC CLS 0.194。
- **トップ**：動画 1440×810（mp4 3,729KB・autoplay・loop・controls 無し）→「This week on Great British Chefs」→ 左に h1「Recommended this week」と特集名、右に今週のシェフ1人（写真 665×444・紹介・レシピ6枚）→ 縦長の動画カード 279×498 の送り。
- **広告と同意**：consentmanager の窓（PC 約500×500・SP 約350×590、全体をぼかす、「up to 494 third parties」、Accept／Reject／Settings を同じ形で）。JS 488KB＋191KB。広告：記事の PC はヘッダーの上 1440×260・右 300×600 sticky・下に固定 1440×110、SP は手順の間に 300×250 の枠4つと下に固定 390×110（ヘッダーと合わせて画面の 22%）。枠は高さを先に取り CLS は article PC 0.0134・SP 0.0488。自社の本の帯を記事に3回（SVG の object を HTML に9つ、PC の 241KB を3回読む）。
- **データ**：JSON-LD は @type ["Article","Recipe"]・datePublished と dateModified が同じ "2026-08-19T08:42:26"（時差無し）・totalTime だけ・recipeYield 無し・HowToStep 11（組の HowToSection 無し）・author の url が相対。og:type website。ダーク 0。
- **色と文字**：#3e3e3e（10.70:1）に役割の色3つ：緑 #47af9d（番号・組名・2.66:1）、橙 #ff8300（シェフ名・2.47:1）、青 #0895c1（材料名と分類・3.45:1）。Lato（300・400・400i・700）と PT Serif 400 を Google Fonts から。:hover 62 に (hover:hover) 11、reduced-motion 1、カードのホバーで skeleton-pulse 1.4s infinite。
- **重さ**：measure.js（広告を除く・展開後）PC top 9.20MB／list 4.91MB／article 5.47MB／long 5.16MB（SP 5.42／4.68／4.88／4.84MB）。全ページで自社 JS 1,918KB と Stripe 1,145KB。全部込みの転送 article PC 3,445KB・111件・23ホスト、SP 2,396KB・86件・11ホスト。写真は srcset と width/height で大きさが合っている。

### Ottolenghi（https://ottolenghi.co.uk/ ・2026-11-08 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、分類「Mains」（/pages/mains-recipes）、ふつうのレシピ（/pages/recipes/fried-aubergines-zhoug-date-molasses・材料14行・手順4）、長いレシピ（/pages/recipes/parsnip-pear-tarte-tatin・材料13行・手順10）。Shopify のテーマ（制作 STUDIO GRAFT）。同意は Preferences → Reject all で閉じてから測った。選んだ理由：写真と題を割る記事の頭・材料の砂の面・細い数字の手順・大小を混ぜた一覧・赤い面に白い切り絵の食材辞典。受賞・事例集は確かめられなかった。
- **記事の頭**：grid 55fr 45fr・min-height calc(100vh − ヘッダー − 帯)。左に写真 744×993（1000×1334 を cover、上と左だけ 15px 空け、スライド）、右は上に丸いボタン4つ（80×44・地 #fcf7f2・角 40px）、下に NEW（50px の赤い丸）→ 題 h1 56px／56px 400 #cd001a・text-wrap:balance（SP 34.13px・写真の上）→ 罫 1px #f9f2ec → Serves 4 as a side／Prep 20 min／Cook 50 min（14px・space-between、SP は縦3行）。本から取った回だけ右下に本の表紙 100px。日付・書き手は画面に無い。
- **リード**：24px／28.8px 300・幅 900px 中央（SP 21.57px／25.88px で 13行）。
- **材料**：380px の面（地 #fcf7f2・内 40px 45px、SP 330px・内 20px）。table の2列で量の td 80px・nowrap、行 14px／18.2px・上下 6px。組の見出しは em の斜体・#1b1b1b80（3.27:1）・下に 1px 16% の罫。量はグラム・ml が先、さじは tsp／tbsp。自社で売る品だけ #cd001a の店へのリンク（article 2・long 6）。PC は面が sticky top 40px（long：面 649px＜手順 1,479px で効く。article：同じ高さで効かない）。
- **手順**：ol を counter で、::before に 22px 300 #cd001a・min-width 25px。文字 Riforma 300・18px／23.4px（1.3）・幅 825px（1行 約110字）、罫 1px #f9f2ec（白地 1.11:1）と上 30px・間 45px。SP 15px／19.5px・300・間 30px。工程の量は文の中だけ。
- **一手ずつ（Follow Mode）**：全画面の grid（header／steps／footer、PC は写真｜手順）、scroll-snap-type:y mandatory、まだの手順 opacity .25 を .5s、ホイールは 100ms debounce で1手、Back／Next step、進み具合の線（width を %）、開くと navigator.wakeLock.request()・visibilitychange で取り直し・閉じたら release。ただし入口 .js-recipe-follow-start が調べた6本とも無く、手順も「All done」だけ（data-steps="0"）。
- **目次**：無い（PC 4,941px／6,237px、本文の見出しは Ingredients と Method の2つ）。
- **記事の終わり**：Cooking notes（Commentify・Login で投稿）→ Share with friends（48px の丸5つ）→ You may also like（地 #f9f2ec・縦長 380/507・正方形・横長 582/435 を混ぜた横送り、幅 27.5%／45%）→ Instagram 6枚。次の1本の導線・同じ分類の一覧は無い。
- **一覧**：「← RECIPES」11px .08em と題 56px 赤｜説明 18px 300。Masonry 4列・間 30px、14枚に大 675×675 ×2・縦長 323×516 ×4・正方形 323×323 ×8。題 18px 300、ホバーで色 .2s と写真 scale(1.025) .2s。NEW の丸を写真の角に −10px。Load more（button 130×38）で +14枚・33〜71ms・URL が ?page=2→3→4。カードは配る HTML に0枚で、Storefront API の metaobjects を 250件ずつ3回（643件・470KB）取ってブラウザで分類に絞る。写真 1000px を 323px に・width/height 無し・alt 空 9／14。
- **絞り込み**（/pages/recipes）：上の帯に MEAL/COURSE 15・COLLECTION 6・MAIN INGREDIENT 8・SEASON/OCCASION 8・BOOK 13（12px .12em 大文字）。開くと地 #fcf7f2 に2列（771ms）。項目は button の中に四角の div（aria-pressed 無し）。選ぶと ?filter.main_ingredient=Aubergines（再読み込みで残る）、帯の下に選んだ名前と CLEAR ALL。件数は出ない。SP はアコーディオン。
- **トップ**：全幅スライド 1410×754（題 78px 白・小さなラベル）→ What to cook this week 3本 → レストランの帯（YouTube の背景動画2本で 8.5MB）→ 特集4本（頭に 6px の赤い点）→ 商品 → Substack の登録 → Foodipedia（282×440 の #cd001a に白い切り絵の食材5枚）。
- **広告と同意**：他社の広告 0。Pandectes の同意の最初の面は Accept と Preferences だけで、Reject all は Preferences の中（PC 1440×436）の href の無い a、黒い幕で本文を止める。記事を開いて約6秒で Klaviyo の窓を2枚重ねる（写真 2,466KB＋1,790KB の JPEG）。CLS PC 0.022〜0.025・SP 0.0004〜0.0013。
- **データ**：Recipe の JSON-LD は6本中3本が JSON として読めない（末尾のカンマ・生の改行）。読めるものも prepTime・cookTime・recipeYield・dateModified 無し、datePublished は日付だけ、author は Organization。og:image は http の .heic（*/* なら 2962×3950 の JPEG 1,695KB）。og:type website。lang="en"・ダーク 0。
- **色と文字**：#cd001a 85回・#fff 84・#f9f2ec 36・#fcf7f2 25・#1b1b1b。#cd001a は白地 5.82:1・砂 5.46:1。書体 Riforma（Lineto）の 300 と 400 の2つ（woff2 93KB）、大きさは Bootstrap の RFS（h1 1200px で 78px、h2 56px）、本文 18px（SP 15px）・行の高さ 1.3。
- **動き**：矢印リンクの下線 ::after scaleX .3s、カード color .2s＋scale(1.025) .2s、ボタン background-color .3s、スクロールで fadeIn .5s cubic-bezier(.37,0,.63,1)。:hover 149 に (hover:hover) 3、自前の部品に reduced-motion 0。
- **重さ**：measure.js PC top 21.49MB／list 11.59MB／article 16.73MB／long 13.42MB（SP 18.90／11.22／11.24／9.17MB）。全ページで checkout-web の JS 1,637KB。全部込み article PC 20,741KB・339件・23ホスト（自社 11,572KB・Klaviyo の写真 4,256KB・GTM 2,132KB）。

### dancyu（https://dancyu.jp/ ・2026-11-15 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、「プロが教えるレシピ」の一覧（/recipe/・5,068件・19本×ページ）、ふつうのレシピ（/recipe/2026_00011091.html・材料5行・手順2・高さ 8,035px）、長いレシピ（/recipe/2026_00011025.html・材料16行・手順4・写真5・高さ 10,378px）。プレジデント社の食の雑誌の Web（Movable Type・lazysizes・Swiper）。同意の窓は出なかった（日本からの表示）。選んだ理由：写真に食い込む白い紙の記事の頭・マスキングテープを貼った生成りの材料の面・2px の枠の番号の手順・縦書きの日付と赤い下線のカード。受賞・事例集は確かめられなかった。
- **記事の頭**：全幅の写真 1440×570（SP 390×366）の下端に、幅 1000px の白い紙（上 −80px・内 45px 50px・下の罫 2px #e5e5e5、SP 366px・−30px）を重ね、中に 題 h1 34px／46px 700 中央（SP 23px／30px）→ 日付 14px Lato 700 #cc0700（SP 13px）→ 「連載：」とリンク 14px → リード 15px／26px（SP 14px／25px）。書き手と更新日は頭に無い（書き手は最後の箱、更新日は JSON-LD の dateModified だけ）。再配信の回は本文の頭に「2022年10月10日に配信した連載…からの再配信です」の small。
- **本文**：箱 PC 1000px・15px／24px（1行 約66字）、段落の下 25px。SP 343px（左右 23.4px）・14px／22.4px（約24字）。書体は游ゴシック Medium →ヒラギノ角ゴ Pro W3 →メイリオの端末の書体、数字と日付だけ Lato 700（Google Fonts・14KB）。Morisawa の TypeSquare を読み、リュウミン M-KL と丸アンチック M を class で使える。
- **見出し**：「”料理名”のつくり方」h2 28px／54px 700、下 14.6% だけ #e06a66 の帯（linear-gradient で下線、SP 21px／38px）。
- **材料**：地 #f5efda の面（PC 1000px・上下 20px、SP 内 20px）の上中央に、灰 rgba(0,0,0,.12) のマスキングテープの SVG（74×35・上 −20px）。左 184px に鍋のアイコンと「材料（2人分）」#cc0700 700、2px dotted #ccc の縦罫、右に table（th 名前・td 量）13px／24px（SP は見出しが上・12px／20px）。組は「★ 寿司飯」「・ 米」「A」「├ 米酢」「└ 塩」を文字で描く。注の「＊1」「＊2」は面の外の右寄せ 12px。人数の切り替え・単位の切り替え・材料のチェックは無い。
- **手順**：h2 の中に i（40×40・2px #000 の枠・Lato 22px 700）と span（22px 700・上の罫が枠からのびる）、本文は p 15px／24px（SP は i 32px・18px）。ol 0。工程の量は文の中だけ（地の色なし）。写真は工程の直後に 900×600（元 1440px 前後）。長いレシピでも目次・いまの手順の印は無い。
- **追従ヘッダー**：700px を過ぎて下へ送ると、1秒後に白い帯（PC 60px・SP 50px）が上から出て「連載名 15px｜題 22px 700」を1行で出す（transform translateY .5s cubic-bezier(.23,1,.32,1)・影 10px 10px 60px rgba(4,0,0,.08)）。上へ送ると帯は消え、200px を過ぎた所ではふつうのヘッダーが出る。window.onscroll で毎回 setTimeout。
- **記事の終わり**：黒い「この連載のほかのレシピを見る」480×54 → 教える人（地 #f5f2eb・赤 50px の罫を左に食い出させる・写真 120px）→ 掲載誌の注と本の帯（表紙・ISBN・770円・購入）→ 文と写真のクレジット 12px → 書き手の箱（2px #000 の枠、写真の角に −45° の黒い線2本、本文 13px／22px）→ #タグ 17px 700 → シェア（赤い丸 54px ×3）→ 「この連載の他の記事」（料理写真の全幅の帯に、−5° に傾けた白い札と 48px 白の連載名、カード3枚が帯から下へはみ出す）→ 赤 #950500 の全幅「編集部のおすすめ」6本（うち AD の札4本）→ 関連する記事 6本。
- **一覧**：頭は地 #f5efda に h1 36px と件数「5,068件」Lato 30px（SP 28px・16px）。1本目は全幅の写真 1320×704 に白い 446px の札（題 26px／34px）、以下 3列 380px（SP 2列 165px）。カードの写真 380×253、右の外に縦書きの日付（rotate(90deg)・Lato 13px #cc0700、SP 9px）、札の下に 2px #cc0700 の罫。連載名 14px → 題 20px／26px 700 → 要約 13px／19px #4c4c4c。題と要約は HTML の時点で「...」で切る（alt も切れる）。1枚に a が2つ（写真と札）。ページ送りは ?page=2〜11 の番号（SP 15×21px）で、2ページ目の canonical は /recipe/。rel=next 無し。
- **トップ**：全幅スライド（Swiper・自動 8秒・速さ 800ms、白い札 516px「今週のおすすめ」・矢印をかざすと円の線を stroke-dasharray 154 で描く）→ 予約購読の帯 → ピックアップ（地 #f5efda の面を斜めに敷き、写真と白い札を左右に組み替え）→ 食いしん坊倶楽部 → イベント（#950500 に日本地図の線、縦書きの見出し）→ 入部の帯 → 連載（写真の全幅の帯）→ キーワード → 編集部のおすすめ（#950500）→ 人気のキーワード。
- **広告と同意**：PC は記事の下に 300×250 が1つ。SP は記事の頭の下 390×100・タグの下 390×174・記事の下 390×250・300×250 の4つ。Teads・Yahoo!・AdSense・GPT・GeoEdge、Google の Funding Choices を読む（窓は出なかった）。CLS PC 0.047・SP 0.261（ナビと .contents が広告の高さで押される）。画像 38枚中 31枚に width/height 無し、loading=lazy 0（lazysizes の data-src）。
- **データ**：JSON-LD に Article（author Person・datePublished／dateModified に時差あり）・BreadcrumbList・Recipe。Recipe は name・image（URL の末尾に空白）・recipeYield・recipeIngredient だけで、article は recipeInstructions も無い。long は HowToStep 4つ。時間・author・nutrition 無し、材料に「&emsp;├ 米酢：大さじ3（＊1）」「★ 寿司飯：」がそのまま入る。og:type は記事でも website。ダーク 0・reduced-motion 0。
- **色と文字**：#fff 148・#000 133・#cc0700 108・#f5efda 13・#ccc 12・#262626 10・#e5e5e5 10・#e06a66 8・#4c4c4c 6・#f5f2eb 4・#950500 2。#cc0700 は白地 5.84:1・#f5efda 5.07:1、白／#950500 9.13:1、#e06a66 は線だけ（白地 3.27:1）。font-size は px と rem の2回書き、15段（9〜36px）。
- **動き**：transition は全部 cubic-bezier(.23,1,.32,1)（opacity .5s .1s ×14・color .5s ×12・background-color .5s ×10・transform .5s ×5・all .8s ×6）。カードは写真 scale3d(1.1) .8s と札の地が #cc0700・字が白に .5s。lazysizes の写真は opacity 2s。メニューの3本線は keyframes で ×に。:focus は検索欄だけ・(hover:hover) 0。
- **重さ**：measure.js PC top 21.29MB／list 5.36MB／article 8.09MB／long 8.96MB（SP 21.25／5.25／8.22／9.25MB）。トップは JPEG 20,054KB：写真を PC 用 m〜.jpg と SP 用 mm〜.jpg の両方読む（同じ写真で 541KB＋584KB、SP 用のほうが重い）。全部込み article PC 11,669KB（展開）・145件・51ホスト（自社 4,050KB・GTM 1,536KB・AdSense 1,176KB・GPT 1,067KB・Facebook 804KB・Yahoo! 647KB・Piano 491KB・Teads 451KB）。

### Nadia（https://oceans-nadia.com/ ・2026-11-19 計測）
PC 1440×900 / SP 390×844（全部込みは iPhone 13 の 390×664）。見たページ：トップ、食材の一覧（/recipe/tag/大根・区画11）、ふつうのレシピ（/user/500550/recipe/537439・材料9・手順4・高さ 3,973px）、読みもの（/user/10022/article/7254・編集部のコラム・レシピ3品・11,848px）。料理家（Nadia Artist）が載せるレシピのサイト（Next.js・CSS Modules）。同意の窓は出なかった（日本から）。選んだ理由：地に白い紙を積む型・作り手の吹き出しのリード・材料と手順の線と番号・用語集へのリンク・PC→スマホの QR・一覧の区画へ飛ぶ札。受賞・事例集は確かめられなかった。
- **画面の型**：地 #f8f3ea に白 #fefefe の紙（角 12px・内 40px、PC は本文 744px＋間 20px＋右の柱 336px の 1100px）。紙と紙の間 16px、記事は材料・作り方・ポイント・作ってみた！・質問をそれぞれ別の紙に。ヘッダー白 80px・影 0 0 6px rgba(160,131,91,.3)。
- **記事の頭**：分類の札（60×20・12px 700・白／rgba(255,172,91,.8)）→ 題 h1 28px／44.8px 700 #462416（SP 20px）→ 写真 500×500・角 6px（SP 390 全幅、LCP 804ms／964ms）→ お気に入り 500×52（数入り）→ 行動5つ（スマホで見る・シェア・印刷・埋め込む・メール、13px 700）→ 時間の札「20分」13px 700・地 #eee7dd＋「目安。コンロでの加熱時間を含みます。」15px／24px → 説明の吹き出し（1px #eeddc5・角 4px・内 10px・15px／24px、下に 10px の三角のしっぽ。SP ではしっぽの下に料理家の箱）。日付は紙の下の右に「更新日」「投稿日」13px。
- **材料**：h2「材料」20px／32px＋「（3〜4人分）」15px 400。ul＞li flex・内 14px 0・16px／25.6px・下 1px #eeddc5（白地 1.33:1）。組の列 40px（印 12px 700）・名前 calc(50% − 16px)・量 40% 右寄せ。SP は内 12px・15px。材料の後に「! 安全に料理をするための注意事項」13px（橙の丸 18px）。人数・単位の切り替え・チェック無し。SP の材料の見出しは y＝2,084px（844px の 2.5画面目）。
- **手順**：ul（ol でない）＞li・内 14px 0・下の線（最後は無し）。番号 span 26×27・地 #462416・白 12px 700・角 4px、列 40px。写真 100×100・角 4px を文の右（SP は 326×326 を文の下）。文の中の料理用語を /wordlist/細切り へ（1px dashed rgba(70,36,22,.5)・下 2px）。材料と作り方の紙の間に 300×250 の広告2つ。
- **読みもの**：題の上に「公開日」「更新日」の札（13px 700・白／#462416）と日付。リードは地 rgba(70,36,22,.1)・内 20px・右上に 15px の折り返しの角（border の三角）。本文 632px・16px／28.8px・段落の下 16px。h2 24px／38.4px・下 4px #ffedb6 に ::after で左 20% の #ffc500、h3 20px／30px・左 5px #ffc500。保存のボタン 400×62＋桃 #ffcdcd の吹き出しを頭と終わりに2回。目次無し（h2 に scroll-margin-top 80px はある、id 無し）。
- **記事の終わり**：レシピはポイント → 料理の基礎のスライド → レシピID・更新日・投稿日 → 作ってみた！の投稿（500×50・角 50px）→ 質問（編集部への問い合わせ）→ パンくず2段。右の柱は料理家（写真・Artist の札 #ff828d・プロフィール／レシピ一覧）と「いま見ているレシピで夕飯が決まる！」の献立の誘い。次の1本の大きな導線は無い。
- **一覧**：h1 24px／40.8px、説明の面。区画へ飛ぶ札6（a・高さ 44px・角 50px・#f5a000・白 14px・#section-0〜5、SP は2列）。人気4本は地 #fff9e2・1px #eeddc5・角 6px で、小見出しに蛍光ペン（linear-gradient(transparent 65%, #ffef87 65%)・15px 700 #744b3b）。区画の h2 20px・下 4px #462416、カードは3列・写真 203×203、写真の下端に「作ってみた！ 38件」の帯（12px 700・rgba(65,33,10,.6)）、題 15px／21px 700 を 3行（63px）で止める。最後に切り方の札15（料理の基礎へ）。区画ごと6本で、全件の一覧もページ送りも無い。SP で区画の札を押すと全画面広告（#google_vignette）が先に出た。
- **広告と同意**：PC は下に固定 1440×90。SP は上のアプリの誘い 54px＋下のアプリ 40px＋下の広告 116px＝390×664 の 32%。CLS PC 0.0026・SP 0.0017（枠を先に取る）。Funding Choices を読むが窓は出ない。PR の札 白／#9bce00 1.87:1。
- **データ**：Recipe（recipeIngredient・HowToStep 4・画像4種・cookTime／totalTime PT20M・author Person・LikeAction）と BreadcrumbList（2段）。recipeYield "0人分"、datePublished "2026-11-19 07:11:04"（T・時差無し）、手順の text に a タグ。コラムは Article（ISO・+09:00）に加えて中身の無い Recipe、一覧も ItemList と Recipe。og:type は website。ダーク 0・reduced-motion 0・:focus-visible 0。「スマホで見る」の QR の窓（360×371・閉じる #966233）は Esc で閉じない。
- **色と文字**：変数 67個、上位は --baseBrown #462416 135・--yellowL #ffc500 84・--orange #f5a000 62・--borderColor #eeddc5 48・--baseBrown-opa1 43・--lightBrown #966233 36。#462416 は白 13.78:1・地 12.46:1、白／#f5a000 2.12:1（主なボタン全部）、ナビの #a0968f 2.89:1。書体はヒラギノ角ゴ Pro → メイリオ（Web フォント 0）、html 62.5% の rem で 1.6rem ×220・1.4rem ×212。
- **動き**：all .2s ×190（かざすと opacity .7〜.8）、all .6s ease-in-out ×15、ラジオとチェックの印 transform .4s cubic-bezier(.45,1.8,.5,.75)。:hover 419 の多くを @media (hover:hover)（148）の中に。keyframes 25（窓の fade・アプリの slide-up .5s）。
- **重さ**：measure.js PC top 2.80MB／list 7.93MB／article 12.79MB／long 15.94MB（SP 2.31／8.36／9.90／8.31MB）。article PC の全部込み 11,378KB・766応答・160ホスト・自社 1,809KB（16%）。JS 11,207KB（prebid を2版・apstag 2回・yads 5回）、画像は AVIF で 156KB。トップは広告を読まず 86リクエスト。

### キャンプ飯（LOGOS・https://www.campjo.com/campmeshi ・2026-11-23 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/campmeshi・278本）、分類「メイン料理」（/campmeshi/recipe/3・105本）、ふつうのレシピ（/campmeshi/290・材料19行・手順5＋完成・高さ 8,127px）、長いレシピ（/campmeshi/241・材料33行・手順14＋完成・14,607px。103本の手順の数を数えて一番多いもの）。アウトドア用品の会社の自前の CMS（jQuery・Swiper）。同意の窓は出ない。選んだ理由：黄の額縁と鉛筆画・手順を追う縦の点・材料と使用アイテムの2列。Web Design Clip に載っている。受賞は確かめられなかった。
- **額縁**：#wrapper に border 15px #ffff01（SP 10px）、ヘッダーは白 112px（SP 64px）・下に 1px #000、右上に同じ黄の 64×64 のメニュー。足もとも黄。色は黒・白・黄の3つで、黄は面にだけ使い字には使わない（黒／黄 19.56:1）。
- **記事の頭**：中央に「#0290」12.8px 700 → 題 h2 27.2px 700 → 副題 12.8px 700 → 札（span・1px・角 3.2px・内 4.8px 12.8px）→ 写真 987×658・角 3px。日付・時間・書き手は無い。人数は材料の見出し「材料（3人分）」だけ。
- **材料｜使用アイテム**：987px の箱・上下 2px・左右の間に 1px の縦線、左右 444px。見出し 18.72px 800・中央・上下 18.72px・下に 2px dashed。材料は div を並べ「キャベツ…３枚」と名前と量を「…」でつなぐ（16px・行 22px、組は「〈肉団子〉」の行）。使用アイテムは店の商品ページへ、下に「※このページの後半にも…」9.6px を #productsarea へ。箱の左上の線に鉛筆画 125×99 を −30px 重ね、右下にトングの絵。SP は1列。
- **手順**：section#stepN ごとに 写真 761×508（3:2・角 3px）→ 文の箱（左 32px・上 16px）→「Step N」h3 18.72px 700 下線 → 文 p 14.4px・行の高さ normal（20px）。手順の間 48px、section の padding-top 112px／margin −112px で固定ヘッダーの分を飛び先で空ける。完成は id="complete" の「Complete!」。ol 0。SP は写真 333×222・文の箱の左 0。
- **縦の点（目次）**：#cd-vertical-nav を fixed・left 40px・top 50%。window.onload で section の数だけ li＞a href="#stepN" を足し、最後に COMPLETE。点は 17px・1px #000 を scale(.6)、間に 1px×10px の線。いまの手順は a.is-selected で点 scale(1)・黒、ラベル「STEP 1」11.2px の opacity 0→1（transform .2s・background-color .5s）。scroll のたびに全 section の位置を測り、画面の真ん中がある section を選ぶ。押すと jQuery で 600ms 送る（# は変わらない）。手順14でも 367px の高さに収まる。SP は display:none。
- **記事の終わり**：PRODUCT 今回使用したロゴス製品（Swiper・カード 277×222・名前 14px・「￥4,565 (税込)」12px）→ 前後の2本（通し番号の前と後ろ、434×130＝写真 194×130＋番号＋題 14.4px 700、2本の間に 1px）→「一覧に戻る」150×42 黒 → 番組の宣伝 → 関連6本（3列 342px・.fadein で opacity と translateY 20px .5s）。
- **一覧と絞り込み**：札13（a href="#"・12.8px 700）を複数選ぶと JS が style に黒地を書く（aria-pressed 無し）→「検索」（div 175×44 黒）で POST /search、#recipelist を JSON から描き直す（+2KB・URL は変わらない）。「リセット」は #e9eaec。/recipe/3 のように分類を選んだ状態の URL もある。カード 3列 342px（写真 270×173・角 3px・#0303 12.8px・題 16px 700・札）、最初の6枚の後ろを「もっと見る」で全部出す（6 → 278）。写真のホバーは scale(1.1)・.3s cubic-bezier(.215,.61,.355,1)。件数・0件の文・並べ替え無し。
- **トップ**：鍋の鉛筆画（PNG 1531×1772・5,027KB を 766×887）・英字の題 OUTDOOR COOKING RECIPE・縦書きの「キャンプ飯。」（PNG）・黄の丸 160px「278 現在のレシピ数」（transition 1s cubic-bezier(.38,.01,.54,1.41)＝行き過ぎて戻る）→ RANKING（集計期間「11/10 〜11/23」・写真の右下に「RANKING 1」の札：白・2px の枠・上の縁だけ太い）→ 全レシピ。
- **広告と同意**：他社の広告 0。自社の宣伝は使用アイテム・PRODUCT・番組・会員。500px 送ると共有の黄の帯（PC 右端 80×192・SP 左下 176×59＝3%）。ABOUT の窓は Esc で閉じない。CLS 記事 PC 0.172・SP 0、トップ PC 0.183（img 45／374枚とも width/height 無し）。
- **データ**：JSON-LD 0（Recipe 無し）。BreadcrumbList の microdata だけ。og:title が同じ会社の別のサイトの名前（「…│まめ知識│キャンプ場ドットコム」）、og:image の URL の前に空白、og:type website。題が h2（h1 はロゴ）。画像 45枚：寸法 0・lazy 0・alt 無し 18。ダーク・文字サイズ 0。* に word-break:break-all（「キャン／プ飯」と語の途中で折れる）。
- **文字**：欧文 urw-din（Adobe Fonts）、和文は font-family に指定が無く端末の書体。ボタンだけ見出ゴMB31。大きさは rem と em が混ざって 10段（27.2・18.72・17.6・16・14.4・12.8・12・11.2・9.6px）。読み込むが使っていない garamond-premier-pro。
- **動き**：写真 scale(1.1) .3s、.fadein .5s、点 .2s／.5s、丸 1s の行き過ぎ、jQuery の送り 600ms。keyframes 0・prefers-reduced-motion 0・:focus 0・(hover:hover) 0。
- **重さ**：measure.js PC top 89.48MB／list 42.16MB／article 20.51MB／long 20.14MB（SP も同じ値：画像の出し分け無し）。全部込みの転送 article PC 21,517KB・95件・16ホスト（自社 72%）、top 91,810KB・382件。上位は Font Awesome Pro の all.min.js 4,990KB（使用0・gzip 無し・Cache-Control no-cache）、閉じた ABOUT の窓の絵 i_9.png 3,165KB と i_12.png 2,680KB を全ページ、Adobe Fonts の和文の動的分割 features=ALL 2.4〜4.0MB×2。トップは 278本の写真（600×400・約 340KB）を全部読む。

### ミツカン おうちレシピ（https://www.mizkan.co.jp/ouchirecipe/ ・2026-11-27 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、食材「大根」（/ouchirecipe/tag/?id=3-6&category=recipe&genre=zairyo・326件・40件ずつ）、ふつうのレシピ（/recipe/?menu_id=701912 串おでん・材料20・手順5・高さ 10,179px）、切り方の基本（/basic/cut/・18種）、だし巻き卵（menu_id=1194）。ほかに詳細検索（/search/detail/）と半月切り（/basic/cut/hangetsugiri/）。
- **記事の頭**：題 h1 32px 700・字間 .1em・中央（SP 20px）→ 写真 720×540 ｜ 右 373px を2つに割った「調理時間 30分」「エネルギー 455kcal」（ラベル #093 16px・数 Lato 700 28px／28px・SP 20px、間に縦の点線）→「※エネルギーは1人前の値」13px → 点線 → 分類の札5（#093 の文字だけ）→ 会員のお気に入りのボタン。日付・作者・リードは頭に無い。
- **材料**：PC 左 456px・地 #f5f5f5・行 52px（li）・左右 24px（SP 15px）・下に白 1px。見出しの行 50px に「材料」21px 700 #093 と「4 人分」（数 Lato 26px 500）。組の見出し「＜鶏だんご材料＞」14px も 50px の行。名前 14px 700 は検索へのリンク（下線・ホバーで #093 .4s）、量は右 30% で右揃え・全角「１００ｇ」。
- **手順**：右 637px、15px／30px（2.0）・上 24px 下 22px・左 44px、PC 1行 約37字。番号は 28px の丸（#093 に白・Lato 700 16px）を上から 44px に translateY(-50%)。手順の間は ::after の 2px の点線 linear-gradient(90deg,#ccc 2px,transparent 0,transparent 4px) を 7px×2px。ul と span の全角数字で ol 0。SP は材料 1,688px の後（手順は上から 2,990px）。
- **前の手順への印**：手順の文の「①の煮汁に…②のベーコン巻き」を span.number.num1〜num20 で。中の「１」は font-size:0、::after に content "1"・18×18・1px #093 の丸・11px。押せない。串おでん 4個・だし巻き卵 2個・ほか2本は 0。
- **用語から基本へ**：手順の「半月に切り」→ /basic/cut/hangetsugiri/（写真 286×214 を2枚・右上に橙 #ec870e の丸の番号・1文・「切り方の基本 一覧」）。料理の基本は11の下のページ（切り方・火加減・計量・保存・冷凍ほか）。レシピ4本で用語のリンクは1つだけ。写真の alt は空。
- **記事の終わり**：手順の下に「ミツカンメニューチームより」（枠 1px #093・角 6px・内 20px・14px／25.2px 700 #093）→ 栄養6項目（エネルギー・タンパク質・脂質・炭水化物・野菜量・食塩相当量、数 Lato 700 24px）→ 作り手の面（#e0f3e6）→ キーワード → 「ひき肉を使ったレシピ」「大根を使ったレシピ」「八方だしを使ったレシピ」各4本＋一覧へ → 季節の人気・新着 → 過去に閲覧した。次の1本・前後は無い。シェアは右端 fixed 44px の丸4つ（a に href 無し・alt 空）。
- **一覧**：h2「#大根」→ 札2（レシピ／特集）→「326件」→ カード PC 4列（写真 285×212・角 6px・題 16px 700）、SP 2列（172×128・14px）。カードは写真と料理名だけ。写真は元の大きさ（3960×2790 を 301×212）・寸法と loading 無し。ページ送りの href が /2021_Renewal/… で毎回 301、rel=next 無し。
- **詳細検索**：SP はキーワード・メイン食材・料理のジャンル・目的・商品の5区画が閉じて並び、下に「7849 件・条件クリア・検索する」を固定。チェックの change ごとに /qssearch.jsp を ajax で取り件数だけ替える（豚肉で 579件）。開閉の見出しは h2（tabIndex -1・aria 無し）で Tab が届かない。PC は全部開いた形。
- **季節**：地の色 #fff3b1 を recipebg.css（188B）1つに、題の左右の水彩の絵を img_illustration_0N（01〜05 が残る）に分け、テンプレートに触らずに替える。絵の alt は「イラレ１」。
- **データ**：Recipe の JSON-LD は全レシピにあるが、見た4本中3本が手順の text の生の改行で JSON として読めない。手順は HowToStep 1つに「[１]…[５]」をつなげる。recipeIngredient に "" が3つ（組の見出しの位置）。datePublished は4本とも "2026-11-26"（作った日）・dateModified 無し。og:image は全ページ共通の /og.jpg、og:site_name に記事の題。
- **色と字と動き**：#093 469回・#333 196・#fff 153・#ccc 152・#f5f5f5 56・#ec870e 20。#093 は白地 3.75:1 で 14px の一言・番号の白にも使う。数は全部 Lato（Web フォントは Lato 4種 27KB だけ）、和文はヒラギノ／游ゴシック。transition は .4s cubic-bezier(.165,.84,.44,1) が 340回・同じ曲線の .8s が 70回、reduced-motion 0。
- **重さ**：measure.js PC top 13.72MB／list 33.77MB／article 15.88MB／long 11.02MB（SP 14.05／34.44／16.48／11.55MB）。全部込みの転送 article PC 15,722KB・227件・33ホスト、画像 13,123KB（83%）、自社 13,432KB、GTM 1,718KB。会社のサイト全体の bundle.css 1.11MB（8,623規則のうち .ouchirecipe 3,594）、同じ絵を img- と img_ の2つの名前で読む。LCP は lazy の頭の写真（2764×2072）で PC 2,272ms、SP の CLS 0.304。

### みんなのきょうの料理（NHKエデュケーショナル・https://www.kyounoryouri.jp/ ・2026-12-01 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、食材「里芋」の一覧（/search/recipe?keyword=里芋・347品・20品ずつ）、ハンバーグ（/recipe/606807_…・材料17行・手順6・高さ 7,006px）、ローストチキン（/recipe/3740_…・手順13・8,024px）。PC は viewport width=1200、SP は同じ URL で UA ごとに別 HTML（user-scalable=0）。
- **記事の頭**：「きょうの料理レシピ」14px 700 → 題 h1 28px／42px 700 #e7336e・下に 1px #e7336e（SP は写真に白 20px）→ 説明 16px／24px（880px・約55字）→ 写真 880×495・角 10px → 「写真: 内藤 貞保」12px 右寄せ → 左 250px に講師（顔 100px の丸・「講師」・名前 18px 700）｜右にボタン2（btn-3d 285×45）とエネルギー・塩分・調理時間（Montserrat 14px／30px）。数の下に注 12px：「＊1人分（ソースは全量を計算。）」「＊たまねぎを冷ます時間、冷蔵庫で休ませる時間は除く。」。日付は頭に無い。
- **材料**：dl の入れ子で組を段に。item1 0・item2 36px・item3 70px（【肉ダネ】→【A】→ パン粉）、組の名前は #e7336e。1行 42px・1px #ccc（SP 44px・#f3f3f2）、Montserrat＋Meiryo 14px／21px 700（SP 15px）。量の無い「・砂糖」「・塩」「・こしょう」「・米油」を空の量で4行。列は 250px で static（手順 1,773px に対し 840px）。
- **手順**：610px（番号 40px＋間 20px＋文 550px・約39字）。番号は 40×40・3px #e7336e の輪・Montserrat 700 20px。文は PC 14px／21px 700（全文太字）、SP 16px／24px 400。文の中の前の手順は 20×20・2px の輪（span で押せない、ハンバーグで5つ）。コツは「!」26px の輪＋「ポイント」18px 700＋色の太字（ハンバーグ 6手順中4・ローストチキン 13手順中6）。div の並びで ol 0、手順の写真 0。下に「全体備考」（1px #e7336e・角 10px）。
- **記事の終わり**：全体備考 → 放送の行「きょうの料理レシピ　2026/11/11　大原千鶴の技あり！定番おかず」（style の直書き・16px）→ マイレシピ・わたしメモ・タグ（/login/ へ）・印刷・シェア → このレシピをつくった人（顔 160px）→ つくったコメント（読者の写真 160px と文、同じ写真を 0×0 でもう1枚ずつ）→ Taboola 661px（自社の記事と他社の広告が同じカードで「スポンサー」の札だけ違う）→ もう一品検索 → PR → ランキング。次の1本は無い。
- **一覧**：h1「里芋 の レシピ一覧347品」。タブ「一覧／放送日順／人気順」は order_type=0／1／4 のリンク（150×52・角 10px 10px 0 0・18px、選ぶと線 #e7336e で下を白にして地とつなぐ）、右に「1〜20品を表示 / 全347品」12px。ページは &pg=2〜18 と rel="next"。カード 660px：写真 160×160 の枠に 284×160 を置いて左右を切る → 題 20px 700 #e7336e → 講師・kcal・時間 12px → 説明 14px → 「2016/10/25 きょうの料理レシピ」→ 右上にハートと登録数。左 200px の絞り込み7区画（高さ 1,539px）。CLS PC 0.038。
- **トップ**：Swiper の5枚（1枚目は PR）→「最新の放送レシピ」写真 372px の下端に wave_top_recipe.png 20px を repeat-x、題 26px #e7336e の span に linear-gradient(#fff 60%,#fff999 60%)、講師の丸 110px を写真の下端に重ねる。
- **広告と同意**：SP は材料の前に「広告の後にレシピが続きます」＋300×250（min-height 250px）、材料の見出しと最初の組の名前（約58px）を見せたところで Taboola の「レシピを見る」が切り、下に Taboola の束。押すとページが 7,581 → 11,652px。PC は題の上 728×90・右の列 300×250 を3枚・下に固定 728×90（画面の10%）。CLS PC 0.187（右の列 0.067・下の帯 0.120）、SP 0.002。お知らせの窓は sweetalert2（jsdelivr の @11、版を固定しない）。
- **データ**：Recipe の JSON-LD は datePublished "2026-11-11"（放送日）・dateModified 無し・totalTime PT30M、recipeIngredient が "・合いびき肉 300g"…"・塩 "（「・」と末尾の空白、組の名前は落ちる）、HowToStep の text に "**2**のたまねぎ"。recipeYield・nutrition・BreadcrumbList 無し。見出しは h1 → h3（h2 無し）。
- **色と字と動き**：#e7336e 448回・#333 329・#ccc 199・#8bb836 166・#ff3333 95・#fcc 67。#e7336e は白地 4.12:1 で 14px の組の名前とポイントの文にも、健康キッチンの #8bb836 は 2.33:1。和文は Meiryo 先頭、数は Montserrat（Google Fonts を @import・35KB）。CSS に @charset が無く「游ゴシック」が "æ¸¸ã‚´ã‚·ãƒƒã‚¯" に化けて効かない。transition は .4s 1か所と .3s の色だけ、keyframes・reduced-motion・(hover:hover)・:focus-visible 0。押せるものは btn-3d（1px＋下 4px・角 9px、ホバーで地 #e7336e）。
- **重さ**：measure.js PC top 10.76MB／list 15.79MB／article 22.48MB／long 18.68MB（SP 12.20／14.11／15.66／14.18MB）。記事の転送 21,154KB・897件・161ホスト、自社 2,039KB（9.6%）。上位は yads.c.yimg.jp 4,852KB・geoedge 2,709KB（grumi.js を4回）・vidstat.taboola 2,272KB。講師の顔 3109×3109（725KB）を 100px と 160px に。全ページ共通の main.css 550KB と Google CSE 399KB。

### AJINOMOTO PARK（味の素株式会社・https://park.ajinomoto.co.jp/ ・2026-12-05 計測）
PC 1440×900 / SP 390×844。見たページ：トップ、主菜の一覧（/search/recipe/?type=MAIN・4,499件・20件ずつ）、中華屋さんの肉野菜炒め（/recipe/card/706807/・材料14行・手順4・高さ 3,529px）、読みもの「ぶりの照り焼き」（/contents/magazine/card/513789/・5節＋埋め込みのレシピ・15,311px）。Astro の島と microCMS。選んだ理由：材料／つくり方の札が現在地を追う・白い帯の題・縦書きの分類と日付。事例集への掲載・受賞は確かめられなかった。
- **地と面**：レシピと一覧は生成り #faf6ea、読みものは桃 #fceae1 の地に、角の丸い白い面（レシピは左のカード 400px＋右の面 835px、読みものは 850px・内 64px 30px）。棚ごとに地の色を替えて部品は同じ。
- **記事の頭（レシピ）**：写真 400×267 → 上の一言 16px → 題 24px／36px 700（SP 22px）→ リード 294px と縦の罫と時間の列 60px（時計＋Poppins 16px「15」＋「分」）→ 栄養の枠を横送り → 「LINEに保存」「マイレシピに保存 2766」（1px #333・角 8px・影 2px 2px #333・ホバーで地 #eee .2s）→ 「このレシピを印刷する」（/print/ の別ページ 44KB）。公開日・更新日は画面に無い。
- **材料／つくり方の札**：PC は右の面の上に横の札（75×44・92×44＋赤い縁の「保存♡」）、SP は左 40px の縦書きの列（writing-mode:vertical-lr・13px・sticky top 106px、入口の列が隠れると 50px）。いまの節の札に #ee1c26 の 5px の点（PC は字の左・SP は字の上）。a に aria-current は無い。
- **材料**：table の tr を flex にし、th（材料名・14px・内 12px 16px 12px 10px）と td（量・右寄せ・max-width 154px）。行 45px。区切りは linear-gradient で #dedac8 を 2px 塗り 3px 空ける（周期 5px・高さ 2px）。組の印「A」は 20×20 の黒い丸に白 12px（print-color-adjust:exact）、手順の文の中でも同じ丸。材料名 14行中13行が /search/recipe/?word=〈材料名〉 へのリンク。
- **手順**：ul._howto と span の番号（ol 0）。番号 Poppins 20px／130% 700・幅 22px。PC は番号＋文 288px（16px／24px）と写真 320×213 を横に、SP は文 14px／21px の下に写真を左 34px 入れて。文の中の切り方「短冊切り」は解説ページへのリンク。前の手順は「（１）の」の文字だけ。写真の sizes は 50vw で 320px の表示に 800w（108KB）。読みものの中に埋め込んだレシピの手順だけは ol。
- **読みもの**：連載名の札（白地・下だけ 1px #333）→ 題 28px／42px 700 を行ごとの白い帯（span・内 0 8px 2px）→ ハッシュタグ3 → 写真 700×467 の右上に白い札「FOOD｜2026.11.27」→ 「← #25｜#26」。本文 660px・16px／32px（約41字）、h2 は文字 20px／30px 700 と左の 4×20 #ff9872 の棒。写真とキャプション（14px／21px #736868）だけ 790px。話し手は顔 50px を浮かせ、名前 700 のあとに言葉を続ける。INDEX は頭に1回（上下 1px #333・5節・矢印の黒い丸 16px）で固定もいまの節も無い。右の列 400px は 2,200px で終わる。
- **一覧とカード**：一覧は h1 に「人気レシピ／4,499件／主菜」14px 700、レシピ／コンテンツは button と aria-selected、カード 5列 240×240（SP 2列 158px）、右上に時間の札（#ffffffb3・blur 1px・角 0 0 0 12px・Poppins 14px）、題 12px／18px 700。ページ送りは「1 2 3 4 … 225・次へ」が全部 button で href 無し（?page=2 はサーバーが返す）。トップのカードは写真（角 12px・360:240）の下端に白い帯の題を −13px 重ね、右の 30px の列に縦書きで分類（Poppins 600 12px #736868・下に #ffda61 の 8px の帯）と日付。かざすと写真 scale(1.1) .2s・順位の数字 rotate(−25deg)。
- **データ**：Recipe の JSON-LD は recipeInstructions が文字列の配列で頭に「（１）」、recipeIngredient に組の印「A」がそのまま（"A「Cook Do®」オイスターソース 大さじ1"）、datePublished＝dateModified＝2020-06-22T08:42:55.000Z、author は Organization。og:image は全ページ /ogp.png。読みものは BlogPosting の headline に「 | コンテンツ | 【味の素パーク】」、BreadcrumbList の name に生の改行。
- **色と字と動き**：変数で持つ。--black #333（参照 235）・--gray-subtext #736868（118・白 5.37:1・#fceae1 4.60:1）・--gray-line #dedac8（98）・--ajinomotored #ee1c26（35・白 4.35:1 で「ログイン」などの字にも）。書体は「Local Noto Sans」（local("Noto Sans JP") を先に、無ければ Google Fonts の Noto Sans JP 100..900）と Poppins。:hover 229 に hover:hover 0、reduced-motion は Astro の画面遷移だけ、:focus-visible 97。
- **重さ**：measure.js PC top 3.13MB／list 4.18MB／article 2.44MB／long 3.68MB（SP 2.33／3.36／2.11／2.76MB）。Noto Sans JP の woff2 が 743〜1,030KB（36〜50ファイル）、その CSS だけで 114KB。一覧は商品活用術の 960×540 PNG 661KB を preload。写真は全部 width/height 無しで LCP の写真も lazy、CLS は article PC 0.216・long PC 0.259。広告枠と同意のバナーは無い。

### オレンジページnet（株式会社オレンジページ・https://www.orangepage.net/ ・2026-12-09 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（12,604px）、食材「白菜」の一覧（/recipes/ingredients/野菜/葉もの/白菜・336件・16ページ）、レシピ「Bigライオンオムライス」（/recipes/305995・材料17行・手順5・PC 7,671px／SP 16,040px）、読みもの「黄金比率で作る『基本のタルトタタン』」（/food/series-food/golden-ratio-basic-sweet/335741・11,047px）。レシピは Next.js＋Tailwind v4（/recipes/_next・RSC）、トップと読みものは WordPress。選んだ理由：材料の灰の面・下準備と調理の時間の見出し・クックモード・SP 下の帯。事例集への掲載・受賞は確かめられなかった。
- **記事の頭**：分類の札（12px・枠 1px）→ 題 40px／52px 600（SP 24px／32px 500）と下に 1px #000 の罫、題の右下に星「0(0件)」と「更新日 2026/12/8」（公開日は画面に無い）→ ハッシュタグ7（14px #727272）→ 広告 728×90 → 写真 600×500（6:5）＋「撮影 高杉純」「他の写真も見る」→ リード 600px 16px／24px（SP 14px／20px）→ 時間と栄養の箱 600×106 #f1f1f1（難易度・調理時間・下準備・費用目安・カロリー・塩分、札 12px・値 16px 300）と「※費用や栄養素は1/6量で算出しています。」12px（4〜6人分）→ 保存（件数）・印刷・共有・おすすめの献立のピル（高さ 34px・1px #727272）。作った人は PC 右列の枠（題を枠線に切り込む）、SP はクックモードの上。
- **クックモード**：材料の面の直前・右寄せ。つまみ 42×24（#727272 → #fa8c42、丸 18px、background-color と transform 0.1s cubic-bezier(0.4,0,0.2,1)）、下に「画面が暗くなりません」13px。label の中の sr-only の checkbox。入れると navigator.wakeLock.request('screen') を呼ぶ（PC・SP で確かめた）。
- **材料**：面 900×772・#f1f1f1・padding 10px 50px 30px（SP 20px 16px）、見出し「材料」32px 500＋（4〜6人分）20px。行は flex で名前と量を左右に、padding 10px 0 5px・下に 1px #fff、行 40px（SP 14px／20px・36px）。量は「茶碗4杯分(約600g)」「1枚(約300g)」。組（卵液・トッピング用）は h3 16px 600 と左に 1px #727272 の縦線・字下げ 16px。面の下に「安全に調理していただくために」・買い物リストに入れる・材料コピー（高さ 30px）。
- **作り方**：h2「作り方」32px／48px と右へ伸びる 1px の罫 → h3「下準備 ⏱15分」（24px＋14px の時間）と「・」の行 → h3「調理 ⏱20分」→ li（padding 18px 0 16px 27px・下に 1px dashed #727272）に黒い丸の番号・h4 18px 500 の手順の題・文 16px／24px（幅 665px、SP も 16px）・右に写真 180×120（SP は文の下 334×223）。前の手順は「【2】」の字。コツは灰の箱の上辺に白い「Point」の札。最後に「初出 オレンジページ 2017年5/2売号」右寄せ。
- **読みもの（WordPress）**：h1 が2つ（1つ目は連載の帯の画像 900×356 だけ）、日付 2026.12.2、題 32px／48px 700 #262626、黄 #ffe57a の帯に枠つきの h2「タルトタタンの黄金比率」50px／80px と4つの量の箱（#f9c158）、本文 16px／27.2px（SP 14px／23.8px）、h3 20px 700 を #f9c158（白地 1.64:1）・#f78da7（2.25:1）の字、手順は黄の丸の①と右に写真 299px（a〜d の字）。
- **SP 下の帯**：390×50・#caddd4、保存する／材料を見る／レシピ検索／AIレシピ検索。「材料を見る」は材料の見出しへスクロールするだけ（y=1,293px）でシートは開かず、手順に戻る入口も無い。
- **記事の終わり**：今、あなたにオススメ（Taboola 4列×2、他社の PR と自社のレシピが同じ形）→ Review（星・投稿）→ 質問 → 料理のきほん3枚 → 「鶏もも肉を使ったレシピ」「オムライスのレシピ」の横送り2本（材料の軸と料理の軸）→ おすすめ料理家・メニュー・食材。次の1本を1つに決めた導線は無い。右列は作った人・人気レシピランキング（順位は Barlow italic を写真の右上に重ねる）・Special topics（PR）・今日の献立（主菜1＋副菜・汁物、kcal つき、上を半円に切り出す）・雑誌の最新号。
- **一覧**：h1 40px／52px 500 中央「白菜人気レシピ！…336選」→ 説明 600px → 絞り込みの札5 → 絞り込み検索（#fbf4e6）→「白菜のレシピ (336件) 更新日 2026/11/30」と価格の注記 → 新着順／人気順（a・?sort=pop、選んだ側 600 #262626）→ ページ送り 1〜5 … 16（数字は href の無い button、Next だけ a ?page=2#result）→ カード 3列 290×376（写真 aspect-ratio 6/5・ハートと保存数の白い丸・顔 46px と名前・題 16px／24px 500・時間 kcal 塩分 約○円 14px・タグ 12px）。ホバーは写真だけ scale(1.2) を 0.5s ease-in-out。
- **広告と同意**：article PC は 728×90・材料の下に 300×250 ×2・右列 300×250 ×3・Taboola、SP は 390×325 ×3。読みもの PC は本文中 900×280 と画面下に固定 1440×90（SP 116px）、CLS PC 0.338（article は 0.021）。同意のバナーは出ない（fundingchoicesmessages 458KB は読む）。
- **データ**：Recipe の JSON-LD に HowToStep 5つ（どれも image）、prepTime PT15M・cookTime PT20M・totalTime PT35M、nutrition は calories と sodiumContent "2.4 g"（画面の塩分）、recipeYield "その他"、recipeIngredient に組の名前と量の欠け。BreadcrumbList 5段。og:type website。読みものは Article＋Recipe で dateModified が datePublished より前。ダークモード 0、reduced-motion 6、:hover 162 に hover:hover 12。
- **色と字**：変数 --color-text #262626・--color-subtext #727272（白 4.81:1）・--color-bgGray #f1f1f1・--color-lightOrange #fbf4e6・--color-orange #f60（CSS に7回、ロゴは画像）。CSS の色リテラル上位 #fff 120・#000 46・#727272 39・#5889ac 26（AIレシピ検索、白字 3.76:1）。書体は Google Fonts の css2 1本で Noto Sans JP 100..900・Jost・Barlow italic・Poppins・Montserrat・Zen Kaku Gothic Antique（その CSS 909KB）。見出しは「小さな日本語の札＋大きな英字（Jost）＋右へ伸びる罫」。
- **重さ**：measure.js PC top 19.77MB／list 18.42MB／article 17.97MB／long 13.60MB（SP 18.42／17.62／16.73／12.94MB）。article PC は 84ホスト・598リクエスト・展開後 22.0MB（自社 9.6MB）。上位は Taboola loader.js 1,353KB と、画面で 0×0 の img が読む原寸 JPEG（1000×1200・789KB／687KB／619KB）。表示されるカードは ?w=316 で縮小して読む。本家トップの inspect は FAIL 1（pageerror）・WARN 15（ピル 76・1画面の塊 中央値17・変な折り返し 69）。

### クラシル（運営会社のリンクは kurashiru.co.jp・https://www.kurashiru.com/ ・2026-12-13 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（7,116px）、材料で探す ＞ 野菜（/video_categories/140・333ページ）、レシピ「白菜と豚肉のうま煮」（材料12行・手順9・PC 11,382px／SP 19,503px）、レシピ「材料5つでバラのアップルパイ」（12個分・手順5・11,265px）。React と vanilla-extract（ハッシュのクラス名）、Web フォント 0。
- **記事の頭**：動画が先（PC 560×560 を記事の列 696px の中央・SP 390 角、poster・muted・preload="auto"・右上に「ミュートを解除」・右下に 0:46）→ h1 24px／31.2px 700「…　レシピ・作り方」（SP は 17px で動画の上、「レシピ・作り方」を外す）→ 14px #595959 の説明1行 →「調理時間 **20**分」「費用目安 **400**円」（数字だけ 17px 700）→ 星 16px×5・4.56・(3,200)・たべれぽの写真3 → 保存 292×52 #ededed のピル「保存 182.4K件」→ 紹介文 17px／25px（SP 14px／21px を2行で止め「すべて見る」）。画面に日付も書き手も無い（JSON-LD だけ datePublished 2018-11-24・dateModified 2026-12-12）。
- **材料**：h2「材料（2人前）」20px 700＋2px #ededed の罫に ::after で左 30% の 2px #f3765e。直下に「分量の調整」（28px の丸・14px 700・−／「2人前」17px＋12px／＋、aria-label「人数を減らす／増やす」）と 12px #595959「料理の時間や火加減など、手順も分量に合わせて調整してくださいね。」。押して約1秒で量が替わり、見出しも「（3人前）」に。2→3人前で小さじ2→大さじ1・小さじ1/2→小さじ2/3・大さじ1/2→小さじ2と1/3、4人前でひとつまみ→ふたつまみ・大さじ1と1/3。手順の文の中の量・時間は替わらない。「12個分」のレシピには調整が出ない。行は flex で左右・padding 8px 0・2px dotted #ededed・17px／25px、名前は食材の分類か検索へのリンク。組「(A)」の行は左 12px 下げて 4px #ededed の帯。「代用OK」の札 10px 600 白／#f3765e（2.78:1）。
- **手順の切り出し**：PC は grid 2列（338px・列 20px・行 32px）、SP は1列で文が先・動画が後。各手順に 338px 角（角 8px・地 #000）の video を preload="none" と背景の1コマで置き、56px の丸を押すと**レシピ全体の動画を startOffset から**流す（step-1 は 4秒から、currentSrc は全体の webm／SP は HLS master-high.m3u8）。手順ごとのファイルは無い。下に role="slider"（aria-valuemin 4・max 9.5）と残りの秒 12px 700、線は高さ 4px で --progress を境に白と #4e4d4d の linear-gradient、つまみ 12px は left:clamp(6px,var(--progress),calc(100% - 6px))。矢印キーでは進まない。JSON-LD の HowToStep 1〜8 に Clip（startOffset・endOffset・url "?t=4"）、区間は 4–9.5・9.5–12・12.5–20.5…43–46.5。手順の前に「調理の前に準備しましょう！」の箱（HowToStep 0・Clip 無し）。ポイントは #fff5e1・角 4px・12px の札 #f07d2d（2.53:1）を1行で止めて開く。
- **台所の道具**：手順の見出しの直下に「料理モード」（28px の丸・14px 700・「ボタンを押すと、時間が経っても画面が暗くならなくなります。」12px・つまみ 56×28 角 30px #ccc→#f3775f、丸 22px を translateX(28px)、225ms cubic-bezier(.55,.085,.68,.53)）。押すと navigator.wakeLock.request('screen')。つまみは div で tabIndex −1。SP は見出しの右に「動画を非表示」163×34（1px #595959 のピル）：手順の区画 4,042px → 1,114px。SP の右下に 60×60 #f3765e の「材料」（bottom calc(5% + 100px)）→ 右から幅 351px の引き出し（頭 50px #ededed「材料／閉じる」、translateX(100%→0) 0.3s ease、中でも人数を替えられる）。role="dialog" 無し・フォーカスは移らない・Esc で閉じない。
- **記事の終わり**：コツ・ポイント（1行）→ 栄養価（1人前）を2列 → たべれぽ：AI要約（#fff5e1 の面・「※ユーザーの声をAIが自動で要約しています」・要所を太字）→ 写真 216px 角の声3件（48px の顔・日付・星・「761人のユーザーが参考になった」12px #b2b2b2）→ よくある質問（もっと見る（5件）、FAQPage 無し）→ 関連・人気のカテゴリ。PC の右の柱 300px（sticky）：関連するレシピ5（85px 角）→ 記事をよむ → 人気ランキング（2・3位を blur して鍵）。SP は記事 9,941px の後に 8,831px の棚、パンくずは最後。
- **一覧**：h1 28px／36.4px「野菜のレシピ・作り方」→ 説明 16px → 人気の横送り（152px 角×4）→ 216px 角・角 8px の3列（SP 175px 2列）、右上 20px の印（動画／レシピカード）、題 15px 700 2行・作り手・星と件数。公式の動画とクリエイターのレシピカードを同じ形で混ぜる。絞り込みは右の柱の 78×32 のピル（カテゴリ5・ジャンル5）で、押すと ?dish=main が URL に付く（aria-pressed 無し）。?page=2〜333・rel="next"・canonical は1ページ目。JSON-LD は BreadcrumbList・ItemList。
- **広告と同意**：article PC は見えた iframe 8（頭の下 696×86 は min-height 90px を先に取り CLS 0.0011）・下に固定 1440×90。SP は 10（300×250・390×325）と下に固定 320×100／453×116、24秒後に広告と横送りの枠が入り CLS 0.6298。Funding Choices 223KB×2 を読むが日本からは窓が出ない。viewport は maximum-scale=1.0, user-scalable=no。
- **データ**：Recipe（prepTime PT0M・cookTime PT20M・recipeYield ["2","2人前"]・nutrition・aggregateRating 4.56／3200・video の VideoObject）、og:type food・og:image 800×800。img 77枚中 width 無し 73。
- **色と字**：色は 27 の変数（var() の回数：#000 61・#fff 56・#b2b2b2 54・#ededed 39・#595959 26・#f3765e 13）。書体は -apple-system…Hiragino…Meiryo だけ。型はクラス1つで大きさ・太さ・字間・行間を当てる10個（24/130% bold・20 bold .15px・17 bold・14 bold・17/150% 400 .5px・14/150% .25px・14 bold 1px・12/130% .4px・12 bold 1px・10/100% 600）、手順の文だけ 16px／25px。#b2b2b2 の「すべて見る」2.12:1。prefers-reduced-motion・prefers-color-scheme の規則 0。
- **重さ**：measure.js PC top 9.39MB／list 10.27MB／article 19.55MB（1,355件）／long 16.48MB（SP 7.43／7.86／15.92／13.39MB）。article の転送は PC 7,347KB・1,998件・324ホスト（自社 3,259KB＝44%）、SP 8,975KB・1,230件・255ホスト（自社 5,561KB のうち頭の動画の HLS 2,651KB）。上位は自社 bundle 795KB・prebid 651KB・flux 637KB・browsi 449KB、apstag 360KB を2回・yads 328KB を3回。手順の切り出しを押すと SP +2.2MB、PC +18KB。トップの inspect：FAIL 7／WARN 10（本文 11px・13px未満 54%・題の絵文字・SP の横スクロール）。

### キッコーマン ホームクッキング（キッコーマン株式会社・https://www.kikkoman.co.jp/homecook/ ・2026-12-17 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（7,743px）、連載「基本の和食、おうちの和ごはん」のお品書き（/homecook/washoku/・109本・3,950px）、主菜の検索結果（?kind=201・3,843件・15件／ページ）、ふつうのレシピ「基本の肉じゃが」（/search/recipe/00004691/・材料9・手順3・7,335px）、長いレシピ「鶏の照り焼き」（/washoku/001/・7工程・13,100px）。ふつうのレシピ 9,919本（recipe_sub.json の件数）は共通の型、/washoku/ は別の CSS（style.min.css 70KB）と別の書体で組んだ連載（クレジット「デザイン・コーディング／Concent, inc.」）。選んだ理由：工程ごとに「やること」と「なぜ」を見た目で分けた組み、縦書きの短冊のお品書き。事例集・受賞は確かめられなかった。
- **1工程の5段（基本の和食）**：h3「1. 肉の下処理をする」Zen Kaku Gothic Bold 34px／51px（SP 26px／39px）→ 枠 2px #000 の箱に「やること」だけを Bold 18px／30.6px（内 17px 18px）→ 写真 596×400（1192×800・番号つきの組写真を1枚に焼く・上 40px）→ h4 Shippori Mincho SemiBold 28px／42px（SP 20px／30px）で「なぜ」の一言（「まずマイナスの要素を取り除きます」「肉にはさわらずグッと我慢」）→ 理由の段落 18px／30.6px を1〜3（7工程で13段落）。HowToStep の text は箱の文と同じで、理由は構造化データに入らない。
- **本文**：808px（x 316〜1124・1行約44字）・18px／30.6px（1.7）#000・段落の上 20px。SP 350px（左右 20px）・16px／27.2px。強調は #ff3600 の "Zen Kaku Gothic Bold"（weight 400 のまま太字の書体を別名で登録）を1本に26か所、うち導入に7つ。
- **記事の頭（基本の和食）**：連載の題（SVG 2行）→ 写真 1440×553（2048×786・SP は別画像 640×246・width/height 無し）の右上に縦書きの短冊の h1（Shippori Mincho Medium 46px／52.9px・枠 3px・内 12px 8px・地 #fff、SP 30px）→ 一言 h2 明朝 36px／54px（SP 26px／39px）「焼くのは片面だけ。たれを絡めたら、あとは煮るように火を通します」→ 導入4段落＋●3つ → 目次。数字（熱量・塩分・時間）は工程7の後に16px の1行だけ。日付と書き手は最後のクレジット（監修・料理／撮影／文／デザイン・コーディング／編集担当・「本ページ公開時（2022年5月）」14px／21px）。
- **記事の頭（ふつうのレシピ）**：題の帯（#f2f2f2・30px／42px 500 #333 中央、SP 20px）→ 動画 582×388（YouTube の iframe）｜リード 16px 700 → マイレシピ登録（20件まで）→ 調理時間・エネルギー・塩分の箱 192×96（地 #eaf1d7／#ffe9e9／#dff0f7、名前 16px の #1e8e00／#d50000／#196db4、値 20px 700）＋たんぱく質・脂質・食物繊維・糖質・野菜量 114×74（#f5f5f5）→ ※ 14px #666「栄養計算値は3人分とし、煮汁を65％摂取した場合の値です。」→ 札7（#e96600 の枠と字 12px、健康の札は #00a081「食物繊維1/2日分」「主菜でゆる減塩」）。日付・書き手は画面に無い（「料理： キッコーマンHC」だけ）。
- **材料と手順（ふつうのレシピ）**：材料 860px の1列、行は上下 17.6px・1px #ddd、名前｜量の左右振り分け、量は「3個（約450g）」個数が先。自社の商品だけ #e96600 Bold のリンク＋▶。手順は 36×36・#e96600・角 5px・白 24px 700 の番号（3.30:1）、文 800px 16px／25.6px、右に写真 273×182（348×232・lazy）、手順1は写真無し。SP は番号 32px・写真は文の下 314×209。
- **目次（基本の和食のみ）**：導入の後に地 #f2f2f2・内 32px・2列（356px）で8項目（材料＋7工程、h3 と同じ言葉）、行 Bold 16px／24px・下 1px #d3d3d3・右に下向きの矢印 12×7、ホバー #707070。固定しない・いまの位置を示さない。飛び先 #anc01〜08 を HowToStep の url にも入れる。固定ヘッダー 81px の下に見出しが隠れる。
- **記事の終わり（基本の和食）**：「鶏の照り焼きのレシピだけ見る」（302×46・枠 2px・Bold 18px、ホバーで ::after の黒が width 0→100% .3s）でふつうのレシピのページ（/search/recipe/00053411/）へ → ヘルシーポイント（596px・上下に弧の飾り 172×53.5・「２～３カ所（15～20g）取り除くだけで80～100kcal（鶏皮換算）減」）→ 使った調味料（地 #f2f2f2・2列：名前 Bold 18px＋なぜこの料理にこれか 16px／24px＋商品写真 166×222）→ クレジット → こちらもおすすめ（横送り 384×286・右上に縦書きの札 16px・矢印は span の img）。シェアは無い。
- **お品書き（一覧）**：写真のカードを使わず、料理名だけの縦書きの短冊。地 #f2f2f2・縦書きの h2「お品書き」明朝 28px → タブ 8（button・明朝 22px・下 2px、sticky top 81px／SP 46px・SP は 4×2段）→ 短冊 66×470（h3 60×464・枠 3px・明朝 28px・頭に 6px の黒丸）を1行8本（SP 57×310・5本）。最初に見えるのは PC 8本・SP 10本、「もっと見る」596×55・地 #000（p 要素・tabIndex −1）。ホバーで ::before の黒が height 0→100% .3s、字と丸が白。分類：肉16・魚介15・野菜32・卵・豆腐8・ご飯・麺16・汁物3・お正月6・その他13。タブの切り替えは中身の opacity .6s・通信 0KB。上の送りは4枚のフェード（7.6秒後、以後10秒ごと）＋写真を 10s linear で scale(1.2)、停止ボタン（aria-pressed）。
- **検索結果（ふつうの一覧）**：h1「【主菜】のレシピ検索結果3843件」30px → 「1〜15件／3843件」＋並び替え → カード3列（写真 3:2・題 16px 700・時間／kcal／塩分のアイコンの行・札）｜右の列におすすめのまとめ → ページ送り 40×40 の丸（いまは #e96600 に白）→ 絞り込みはページの下（フリーワード・種類・主材料の開閉、件数の帯と「この条件で検索」・入力 254）。結果は search-kikkoman.dga.jp の JSON を JS で描く。
- **広告と同意**：他社の広告 0、同意の画面無し。アプリの帯（860×133・#e96600・角 10px）、グループの店のバナー 285×70。Sprocket の問いかけ（SP で左下に固定 230×39、module-survey 1,431KB）。ふつうのページは検索の帯が上に固定 PC 1440×116・SP 390×126（画面の15%）。CLS（下まで）：お品書き PC 0.203・SP 0.748、鶏の照り焼き PC 0.253・SP 0.487、トップ SP 0.465、肉じゃが SP 0.239。メイン画像・送りに width/height も aspect-ratio も無い。
- **データ**：ふつうのレシピは Recipe（author Person「キッコーマン ホームクッキング」・datePublished 無し・totalTime PT20M・recipeYield「2～3人分」・NutritionInformation の sodiumContent 472mg（画面は塩分 1.2g）・additionalProperty 野菜量・HowToStep は text だけ・VideoObject）。基本の和食は Recipe（@id・mainEntityOfPage・datePublished 2022-05-30・author Person「小田真規子」・publisher Organization・HowToStep に position・name・url #anc・image）。BreadcrumbList は見た5ページとも無し。ダーク・文字サイズ・画面を消さない切り替えは無し。
- **色と字**：基本の和食の CSS は色が7種（#000 32・#fff 18・#f2f2f2 6・#d3d3d3 4・#707070 3・rgba(0,0,0,.2) 2・#ff3600 1）。ふつうのレシピは #e96600 186・#fff 151・#ddd 65・#333 61・#f08300 30。書体は基本の和食が Shippori Mincho（Regular・Medium・SemiBold の woff2）と Zen Kaku Gothic Antique（Regular・Bold の TTF）を別 family 名で（明朝＝名前・一言・なぜ・タブ、ゴシック＝やること・本文）、ふつうのページは 游ゴシック体 → ヒラギノ角ゴ Pro → メイリオ。reduced-motion 0、和食の :focus-visible 0、(hover:hover) 0。
- **重さ**：measure.js PC top 4.98MB／list 11.77MB／search 3.25MB／article 9.83MB／long 12.13MB（SP 6.54／14.09／5.52／12.44／14.18MB）。long は書体だけで 8,459KB（ShipporiMincho-Medium.woff2 3,250KB・ZenKakuGothicAntique-Regular.ttf 2,315KB・Bold.ttf 2,270KB・SemiBold 625KB、サブセット無し）。article は全レシピの一覧 recipe_sub.json 2,584KB（9,919本・転送 288KB）と YouTube（base.js 1,965KB ほか）を最初から。転送（下まで・解析込み）article 4,891KB・167件・37ホスト、long 10,419KB・144件・32ホスト（自社 81%）。

### DELISH KITCHEN（株式会社エブリー・https://delishkitchen.tv/ ・2026-12-21 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（7,767px）、豚肉の一覧（/categories/458・6,743品・225ページ・10,035px）、ふつうのレシピ「豚肉のにんにくしょうが焼き」（/recipes/349381776545678399・材料9・手順4・7,919px）、4品のまとめ記事（/articles/3320・9,158px）。Nuxt の同じ型で中身の幅 940px（x 250〜1190）。選んだ理由：手順ごとに動画を持つレシピを PC で「動画｜情報」「手順｜材料」の2段に割った組みと、6,743品の一覧を左の絞り込みと札で歩かせる作り。事例集・受賞は確かめられなかった。
- **記事の頭**：左に正方形の動画 588×588（video.js・preload="none"・poster）｜右 312px（間 40px）に一言「ごはんがすすむ♪」20px／26px 700 #000 → 料理名 h1 28px／39.2px **400** #4a4a4a → ★4.4（117件）・調理時間「約20分」・費用目安「300円 前後」を左右振り分け（名前 12px・値 16px 700）→ お気に入り 312×40（枠 1px #000・角 8px）→ 説明 14px／24.5px → 栄養6項目の箱 312×100（枠 1px #d3d3d3・角 10px・2列）→「※1人分あたり」「※費用目安はレシピ全体での金額となります。」12px #8e8e93。日付・書き手は頭に無い。SP は h1 を1行の 18px 700 にして動画の上、動画の下に「無料アプリで開く」350×53（#ffd200）。
- **手順と材料**：手順 588px を 274px の正方形2列（間 40px）：写真（動画・角 4px）→ 番号 17px 700 → 文 16px／24px #000（1行17字）。材料は右 300px：h2「材料 【2人分】」18px → 行 16px（上下 12px・下 1px #e5e5ea）、名前｜量の左右振り分け、量は「4枚(160g)」。組は「☆たれ」16px 700 の小見出しで、手順で「☆を加えて」と呼ぶ。材料の列は固定しない。SP は材料が先、手順は番号 15px を左・文 14px／21px・写真 332×332 に「アプリで手順動画を見る」（ウェブで手順の動画は見られない）。
- **まとめ記事（long）**：写真 588×330 → h1 24px／31.2px → 「作成日: 2026/12/20」16px → 導入 16px／24px → 1品ごとに 写真 260px｜見出し 16px 600・左罫 6px #ffd200・★・説明 14px 300・時間とカロリーの箱（2つ＋栄養5つの小さな行）・「レシピ詳細を見る」588×40 → 材料 → 手順（番号 16px 600・文 14px／21px・点線 1px #c7c7cc）→「ポイント」の枠 → よくある質問。4品・SP 12,688px に目次が無い。PC の右 300px の列は空いたまま。
- **記事の終わり**：レビュー 4件（2列・写真 112px）→「もっと見る」（90px の箱で2行に折れる）→ つくったに追加 → このレシピの作成者（枠 1px #c7c7cc・角 8px・内 24px：顔 60px の丸・名前 16px・肩書の一言・「管理栄養士」・紹介 2行）→ 国内No.1 の箱（比べた期間と調べた会社の注 11px）→ 材料の基本 3束 → その他のおすすめ 9（220×220 に白い題）→ 関連特集 → 関連カテゴリ → パンくず（ページの下）。シェア 0。
- **一覧**：左 200px：詳細カテゴリ 6＋もっと見る・献立カテゴリ 6（主食／主菜／副菜／汁物／おやつ／その他、95×34 の枠のボタン）・ジャンル 7・こだわり条件・調理器具（どれもリンク）｜右 688px：写真 534×356 → h1 24px → 説明 14px／21px 300 →「6743品 (1/225ページ)」14px 700 中央＋点線 → 束（定番 6・ランキング・一覧 ほか）。カードは 217×217（角 6px）→ 題 14px 700 →「395kcal・約120分」12px #8e8e93 → #札。1ページ 36枚・ページ送り 1〜7（いまは #ffd200）・rel="next"。SP は 168px の2列。トップは「材料から探す／料理名から探す」のタブ（選んだ方の上辺 6px #ffd200・18px 700）。
- **広告と同意**：同意の画面無し。SP の記事は本文に6枠（336×280×4・320×100・250）を入れ物で高さを先に取り、CLS 0.00003（PC 0.0049）。PC は下に 728×90 を固定、本文の枠 470×0 が4つ空く。SP は上にアプリの誘い 390×66、下に広告 390×50（116px＝13.7%）、右下に 205×48 のボタン。SP の記事は 169ホスト（ヘッダービディング：pb.js 748KB・prebid 651KB・apstag 361KB）。
- **データ**：Recipe（@graph・recipeYield「2人分」・cookTime／totalTime PT1200S・prepTime PT0M・NutritionInformation 6・AggregateRating・Review・author Person＋url・HowToStep 4 に text／image／url #step-video-N）・ItemList・BreadcrumbList・WPHeader・WPFooter。**video は null**（VideoObject 0）。まとめ記事の Article は datePublished 2026-12-20・dateModified 2026-12-11。viewport に user-scalable=no。ダーク 0・reduced-motion 0・:focus-visible 1。
- **色と字**：#000 157・#8e8e93 117・#fff 78・#c7c7cc 60・#ffd200 36・#f3f3f3 28・#e5e5ea 24・#4a4a4a 11・#198a52 4（帯）。#fff／#198a52 4.38:1、#8e8e93 3.26:1、注意書きのリンク #c7c7cc 1.68:1。書体は system-ui → Hiragino Kaku Gothic ProN（Webフォント 0）、body 14px／19.6px **300**。動きは background .1s linear と video.js の opacity だけ。
- **重さ**：measure.js PC top 7.47MB／list 7.56MB／article 15.63MB／long 13.75MB（SP 9.94／16.29／26.46／15.37MB）。article の最大は作成者の顔 5,557KB（3435×3435 を 60px に）、レビューの写真 original 786／595／580／568KB。転送（読み込み＋4秒）article PC 1,862KB・27ホスト、SP 1,820KB・169ホスト。FCP PC 344ms・SP 324ms。

### キユーピー とっておきレシピ（キユーピー株式会社・https://www.kewpie.co.jp/recipes/ ・2026-12-25 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（8,391px）、野菜の一覧（/recipes/ingredient/vegetables/・5,501件・12件×459ページ・4,665px）、ふつうのレシピ「生ハムとベリーとモッツァレラチーズのブーケサラダ」（/recipes/recipe/QP10012738/・材料9・手順4・8,359px）、食材の解説「卵を知る」（/recipes/knowledge/article/1/・h2 7・8,485px）。中身の幅 1040px（x 200〜1240）、PC は html に min-width 1079px、SP は html の font-size 3.73333vw（390px で 14.56px）。選んだ理由：1人分の4つの値（調理時間・エネルギー・食塩相当量・野菜摂取量）を記事の頭・一覧のカード・並べ替えのキーに同じ形で通し、材料を「家庭の単位｜グラム」の2列に分けている。事例集・受賞歴は確かめられなかった。
- **記事の頭**：題 h1 40px／60px **400** #e4002b・字間 0.75px（771px で2行）＋右に丸いボタン4（お気に入り一覧・最近見たレシピ・レシピ印刷・メール送信、46px・字 10px）→ 写真 770×578（slick で2枚・縮小 110×82）｜右 235px の欄：上下 1px dashed #e4002b・内 34.75px、4行 15px／25.5px（アイコン 27px）、「※エネルギー・食塩相当量・野菜摂取量は1人分の値」13px／22.1px → お気に入り登録 235×58（枠 3px #ff8710・19px 700）。説明は写真の下に全幅 15px／30px。日付・著者は無い。SP は題 24.96px、4つの値を2×2・12.48px、注 11.44px。
- **材料と作り方**：#f9f9f9 の箱 1040px を 516｜515 に割る（間 1px #ddd・列の内 35px）。h3「材料（4人分）」「作り方」20px／35px #e4002b。材料の行は高さ 45px・下 1px dashed #dedede、列は 空の td（組の印用）→ 名前 th 300px → 家庭の単位 77px（右 1px dashed #dedede）→ グラム 66px（左 20px）：「1パック｜50g」「4個（小）｜36g」、商品は「適量」でグラム無し。いちご・りんご・ブルーベリーの名前は「〜を知る」の記事へのリンク。手順は p の左 30px に番号 24px #e4002b（absolute）・文 15px／24px（幅 415px）・上下 10px、工程の写真 350×262 は文と同じ 30px 内側（alt 空）。栄養成分（6行）と使った商品は同じ灰の箱をもう1つ。SP は材料が先、番号 16.64px・文 14.56px。
- **解説（long）**：h2 30px #e4002b 中央・上下 1px solid #e4002b・内 15px／12px・下の余白 72px、h3 30px／42.3px #333 400。2列のとき写真 502px｜文 500px で本文 16px／32px、1列は 15px／30px。ゆで時間の節：680×453 の写真に 6〜13分の8段を4×2（赤い札に白抜きの分数）→「[条件] 卵はMサイズ（殻つき61〜62g）」→ 表 1040×475（104px 中央｜935px・内 14.75px 22px・線 1px #ddd）→「※卵の個体差、冷蔵庫の温度…」12px。目次は無い。
- **記事の終わり**：栄養成分と使った商品（会員登録の画像バナー 454×212）→ X・Facebook・LINE の丸 45px → メールで送る（モーダル）→「ベビーリーフを活用しよう」「同じ分類」「同じ商品」のカード各4（同じ 510×176 の形）→ 素材について（イチゴを知る）→ 関連カテゴリの札 → 探す帯（素材・レシピカテゴリー・商品カテゴリー）。著者・次の記事・購読の誘いは無い。
- **一覧**：h1「野菜のレシピ」「5501件」の2行 40px 中央 → 札10（105×33・枠 1px 赤・角 20px）→ 並べ替えの帯 #f2f2f2 1040×49：おすすめ・人気順・調理時間が短い・カロリーが低い・塩分が少ない・野菜摂取量が多い（いま 700 #333・赤の下線、ほか #aaa 14px）、SP はセレクト 154×31 → カード 2列 510×176（間 30／20）：写真 235×176 → 題 18px／30.6px → 4つの値 13px／26px → 使った商品（19×56 の写真＋名前 12px）→ 下 1px #ddd。ページ送り 36×36（いまは赤地に白）。PC の並べ替えはページを読み直す（flow.js：4,322ms・+845KB）。JSON-LD は ItemList。
- **トップ**：1440×327 の写真（/recipes_src/calendar/img/12.jpg を月ごとに差し替え）の上に h1 34px 700 白・検索 約452×50（ボタン 157px #e4002b）・語の札10 →「レシピを探す」（素材・カテゴリー・商品の3つを開閉、開くと灰の面に6つの入口・90ms）→「12月25日のおすすめレシピ」h2 30px：9品のモザイク、列 509｜244｜244・間 22px、大 509×354／小 244×170（角 8px）、大が左→右→左。札「CM」「人気」「新着」66×20（枠 1px 赤・角 10px・写真の左上に −10px）、カードの下に属する特集へのリンク 14px 赤。SP は大 373×259・小 179×125 の2列・左右 8px。
- **データ**：Recipe（name・image・description・totalTime・recipeCategory・keywords 22・recipeIngredient 9〔名前だけ〕・recipeYield・nutrition〔calories だけ〕・author〔url がロゴの png〕）＋BreadcrumbList。recipeInstructions・datePublished・dateModified が無い。og:type website。meta description の末尾に「（調理時間20分、エネルギー184kcal、食塩相当量0.7g、野菜摂取量22g）」。print.css（1,087B）でナビ・関連・フッターを消し写真の高さ 254px。prefers-reduced-motion 0、prefers-color-scheme 1か所。
- **動き**：丸いボタンの ::after に 150%×450%・角 50% の赤い楕円、left −200% → hover／focus で top −100%・left −20%（.65s ease）、字 color .5s ease .08s、矢印 border-color .4s ease .185s。お気に入りは押すと心の絵 28→34→28px（.3s）。SP はスクロールでヘッダー 67px を隠し「お気に入り一覧・最近見たレシピ・レシピ検索」の帯 74px を上に固定。
- **重さ**：top PC 9.62MB／SP 9.53MB（158リクエスト）、list 7.01／7.01MB、article 5.93／5.77MB（160）、long 8.32／8.31MB。style.css 883KB（会社全体・45,648行・非圧縮。レシピのページだけ style_recipe_detail.css 148KB に替える）、BaseFont-JP の woff 2本 1,107KB（woff2 でなく字も絞らない）、12月の写真 721KB、Yext の検索部品 551KB、同意の JS 388＋163＋135×2KB。同意の帯は PC 約88px・SP 約194px（画面の約23%）。広告は無い。
- **色**：#e4002b（style.css 431回・白地 4.85:1）を題・見出し・番号・罫・札・ボタンに。#333（12.63:1）、灰 #f9f9f9・#f2f2f2・#ddd、橙 #ff8710 はお気に入りだけ（白地 2.41:1）。選んでいない並べ替え #aaa／#f2f2f2 は 2.08:1。

### BALMUDA The Recipe（バルミューダ株式会社・https://www.balmuda.com/jp/recipe/ ・2026-12-29 計測）
PC 1440×900 / SP 390×844。見たページ：トップ（/jp/recipe/・5,746px）、トースターのレシピ（/jp/toaster/recipes・91品を1ページ・16,529px）、ふつうのレシピ「パプリカのマリネサンド」（/jp/toaster/recipes/038・材料5・手順4・8,214px）、読みもの「A Tasty Story #07 小さな家のチーズ＆チップス」（/jp/recipe/story/007・10,061px）。家電メーカーが製品（トースター・オーブンレンジ・ケトルなど7つ）ごとに持つレシピ集で、一覧と記事は製品のサイトの中にあり、上に製品の帯（タブ9・販売店・購入 #4ba53a）が付く。選んだ理由：一覧の料理写真が全部「白い丸皿・灰の地・真上から」でそろい、プロのレシピにスタンプの印と顔の丸を重ね、材料の表の前に材料を並べた写真を置く。事例集・受賞歴は確かめられなかった。
- **記事の頭**：題 h1 28.8px／行の高さ 100px・**400**・#333（本文の列より 120px 左の x 230）→ 写真 全幅 1440×675（元 1280×600 を引きのばす・alt 空）、右上に「SIGNATURE RECIPE」の印 151×151 を top −20px で帯にはみ出させる → 作り手の顔 160px の丸＋作り手の言葉 18px／32.4px（幅 791px）＋名前と肩書き 18px #999（2.85:1）＋共有3つ。日付・時間・人数は頭に無い。SP は題 22.4px、写真 390×333、印 117px、顔 70px。
- **材料と作り方**：本文の列 740px。材料を白い地に間をあけて並べて真上から撮った写真 740×740（SP 351）→ h3「材料」28.8px／51.84px・上 64px・下 1px #ddd＋「2人分」19.2px #999 → table 名前 300px｜量 440px・**14.4px／28.8px #666**・上下 8px・下 1px dashed #ebebeb（SP 12.8px／19.2px）。「作り方」の横に「調理時間 30分」19.2px #999。手順は div（ol でない）に CSS の counter、番号は ::before 40px 700 **#ccc（1.61:1）**を left −64px・top −27.2px、文 18px／32.4px #333・幅 676px（約37字）。SP は番号 32px #000 を文の上に、文 16px／28.8px。温度とモードは文の中（「クラシックモード230°Cで20分」）、手順1の下に「!」＋機種の注意のリンク 16.2px。手順の写真は無い。
- **目次**：無い。PC は製品の帯（タブ9＋販売店・購入）、SP は「BALMUDA The Toaster ▾」＋販売店＋購入の帯が上に残る（transform .3s）。
- **記事の終わり**：#f4f4f4 の面に白い箱 880px の作り手の紹介（名前 25.6px・紹介 18px #666）→「SNSでシェアする」の帯 #fcfcfc 173px → パン・ベーコンの写真の地に「こちらのレシピもおすすめ」h2 34.24px＋札 235×407 ×4（写真 235×216・顔の丸 71px を margin-top −42px・題 18px／25.2px・作り手 12.8px #999・ホバーで影 .3s）。4枚は読み込みごとに同じ製品から無作為に替わる → ピル 240×44（1px #444・角 22px）「トースターのレシピ一覧」「The Recipe トップ」→ ニュースメール → 製品の帯・購入・特典・販売店（記事の後ろに約3,500px の売り場）。
- **一覧**：masonry.pkgd・980px・4列・間 20px に、大きな札 470×630（写真 470×470・題 22.4px）14枚と小さな札 225×305（写真 225×225・題 14.4px）。作り手の顔の丸を写真の下端にまたがせる（大 120px・小 66px）、印は SIGNATURE 31品（大 114px・小 66px）・Salamander 8品、NEW は左上の斜めの帯 #fb4b60。途中に読みもののタイル（470 の枠・RECOMMENDED・詳しく／続きを読む）。入口は頭のダイヤルの絵＋「モードごとのレシピを見る」300×50 の開閉 → #toastmode など。件数・ページ送り無し（91品を一度に）。SP は大小の差が消えて 169×289 の2列・15,689px。
- **トップ**：スライド3枚 1440×700（下の端を弧に）→ 手書きの「Recipe」の画像＋説明 24px／43.2px 中央 → 丸い皿の切り抜き PNG の横送り → 今月のおすすめ（写真 965px｜面 475px・「December」＋細い「12」＋「月」・題 26px 700・白いピル）。月の写真は .section--recommend.month--1〜12 に y2026m1〜m12.jpg を1年分 CSS に書いて替える → RECIPE by PRODUCT（製品の札7・202×146）→ SIGNATURE RECIPE（紙の地＋大きな印・札 321×431）。
- **読みもの（long）**：手書きの「A Tasty Story」（黄 #f0b81f 系）→ #07（bodoni の斜体）→ 題 55px／77px serif → リード 18px／32.4px 中央 → 「Text by」＋書き手 → クレヨンの絵 740×488 → 段落4つ（serif 18px／32.4px・幅 740px）の頭に em のドロップキャップ（float・2.8rem／3.25rem・palt・字間 −0.12em）、間に写真 全幅3枚（fadeInUp 1s）→ 終わりに黒いボタン「チーズ＆チップスのレシピ」（/jp/toaster/recipes/060）＋「トースターのレシピを全て見る」→ #01〜#11 の帯。
- **広告と同意**：広告の枠 0。同意の窓は右下に固定 400×149（SP 338×149・画面の 15.3%・材料に重なる）・rgba(34,34,34,.8)・字 11px。選ぶ前に googletagmanager 3本（展開 1,701KB）と teads 4本を読む。
- **データ**：JSON-LD 0・microdata 0（Recipe も BreadcrumbList も無い・4ページとも）。og:type website・og:image はレシピごと・canonical 無し。img に src・width・height が無く、data-mobile／data-desktop／data-retina を JS が選んで入れる → CLS 記事 PC 0.267／SP 0.412、トップ SP 0.753。alt 空：記事 13/16・一覧 49/53・トップ 61/82。
- **文字**：英字 gotham（自前 woff2）、和文 "Open Sans","YuGothic_Family","YuGothic","Hiragino Kaku Gothic ProN"（Webフォントで和文を読まない）、読みものは serif と Typekit の bodoni・baskerville。太さは題も見出しも 400。
- **動き**：.scrollLoader.fadeInUp に .loaded で fadeInUp 1s、画像 opacity 1s、札のホバー box-shadow .3s（0 16px 28px rgba(0,0,0,.22), 0 25px 55px rgba(0,0,0,.21)）、ボタンのホバー width 180→200px（all .2s）。皿の横送りは setInterval 10ms（SP 30ms）ごとに jQuery animate で left −3px（PC 300px/秒）、止める手段無し。reduced-motion は CSS 全体で1か所。
- **重さ**：measure.js PC top 5.71MB／list 6.93MB／article 3.77MB／long 5.20MB（SP 10.08／10.83／3.23／4.24MB）。CSS は link の media で PC 用と SP 用に分けても両方読み、記事で 1,402KB（toaster の desktop.css 687KB＋mobile.css 454KB）。一覧とおすすめの写真を品ごとのクラスの background-image にしたので、写真の URL 563本が CSS の中。SP のトップは皿の切り抜き PNG（1枚 400〜590KB）で PNG 5,802KB、今月の写真が SP 1,659KB（PC 549KB）。ニュースメールの帯の地 782KB が記事・一覧・読みものの1位。
- **色**：#fff・#333（12.63:1）・#666（5.74:1）・#999（2.85:1）・#ddd・#ccc・#f4f4f4・トップの灰 #eeede8／#f2f0ec。彩りは購入の #4ba53a（白の字 3.11:1・ホバー #2b9417）と NEW の #fb4b60、読みものの黄 #f0b81f だけ。

### FOODIE（三越伊勢丹グループ・https://mi-journey.jp/foodie/ ・2027-01-02 計測）
PC 1440×900 / SP 390×664（iPhone 13）。見たページ：トップ（/foodie/・7,076px）、レシピの一覧（/list/?recipe=all・4,423px）、ふつうのレシピ「白菜と鶏肉のクリーム煮」（/115617/・手順6・19,128px）、長いレシピ「太巻き寿司」（/116558/・手順8・下ごしらえ4品・37,603px）。百貨店の食のメディア（WordPress）の中の「プロのレシピ・調理法」。店のシェフや料理教室の講師のレシピを、撮影・文・制作の名前を入れた明朝の記事にする。
- **本文**：680px（右に 280px の列・間 40px）・1行 約40字。游明朝（PC・Webフォント無し）／Noto Serif JP（SP・Google Fonts）16px／**36px（2.25）**・字間 1px・#000、段落の間 30px。h2 28px／47.6px 600、h3・h4 22px／39.6px 700。SP は 16px／27.2px（1.7）・段落の間 15px・h2 20.8px・h3 18.72px。
- **記事の頭**：日付 14px（SP **9.36px**）＋分類の札「# レシピ」12px #333 地に白 → 題（h1 の中の span）32px／48px 600・字間 2px（SP 20.8px）→ 40px×1px #505050 の罫 → 共有4（Facebook・X・LINE・はてな）→ 頭の写真 680×511。更新日は画面に無い（WebPage の dateModified 2026-12-06 だけ）。料理家の名前は頭に無く、リードの後の「〇〇さんのレシピ一覧＞＞」と本文の最後。
- **組み立て**：リード → 目次 → h2「3つのポイント」＋#f9f9f9 の箱（内側 40px）に【ポイント①〜③】h3 22px と写真 600×451 → h2 レシピ → 材料をバットと小鉢に並べた真上の写真 → h3「＜材料＞（2人分）」の ul（::before「〇」・16px／28.8px）→ 注の段落 → h3「＜作り方＞」→ h4「1.」〜「6.」（ol でない）それぞれ写真 600×451＋文＋料理家の言葉「」→ h2【実食】→ 料理家の紹介。
- **下ごしらえのリンク**（long）：材料の【具材】の「焼き穴子」「桜でんぶ」「椎茸とかんぴょうの甘煮」「厚焼き玉子」と【寿司飯】が、手順 1〜4・6 の h4 の中の a id（#topic02-1〜）へのリンク。手順の中に #f9f9f9 の箱で小さな「＜材料＞（4尾分）」「＜作り方＞」。リンクの u に style="font-size:1.7rem" の直書き。
- **目次**：頭の写真とリードの後（y 1,546px）に #f9f9f9 の箱 680×318 で1回だけ。h2 の5つを「▼」付きで 12.8px／22.4px 700 #003893。固定・いまの節の印は無い（long の 37,603px でも）。
- **SP の下の帯**：レシピのページだけ position:fixed の 390×68（上 1px #ccc・影 0 -4px 12px -4px rgba(0,0,0,.18)）。「レシピ一覧」（a）「関連レシピ」「レシピカテゴリー」「旬の食材」（button）の4つ・97×67・手描きの絵 66×36＋11px 600。button は全画面のシートを translate 0 100%→0 で **.4s cubic-bezier(0.17,0.67,0.18,1)** 上げ、transition は .is-open の側だけなので閉じると一瞬で消える。body:has(.is-open) に overflow:hidden。関連は記事の食材1つ（#鶏肉）で10本、カテゴリーは details の開閉6つ（食材12・肉6・野菜19・料理の種類11・調理法6・イベント11）、旬は「冬の食材」7本。開いているボタンは地 #e7e7e7、aria-expanded・Esc 無し。
- **記事の終わり**：料理家の紹介 → 撮影・文・制作（上下 1px #ccc・内側 30px・SP 12.48px）→「※掲載日時点のもの」14px → 三越・伊勢丹オンラインストアの売れ筋4品 → #333 の帯「この記事を見たひとは、こんな記事にも興味をもっています。」20px 700 → 関連3枚（200px）。次の記事・終わりの共有は無い。
- **一覧**：h1 28px＋40px の罫 → 分類のチップ8（選んだ側 #a2a2a2 の地に白 **2.55:1**）→「人気のレシピ」「旬の食材」の3枚の送り（213×160・autoplay 3000・speed 600・loop）→「新着レシピ」2列 → MORE（240×40・右に線）。件数・ページの番号無し。入口 /list/?tag=recipe は http:// を通る 301 を2回。
- **トップ**：送り 640×544 を左右に覗かせる → 2段（新着10本｜右の列 280px：人気のカテゴリー・Ranking・自社の画像の帯9・Picks）→ 英字 32px＋和文 14px＋40px の罫の棚4（Recipes・Gifts・Sweets・Buyers Recommend）×4枚 → 売れ筋。h1 はサイトの説明の13px の1行。写真 80枚に寸法無しで CLS PC 0.258。
- **広告と同意**：記事の中に広告の枠 0（右の列と記事の後に自社の売り場の帯）。同意の窓（datasign）は左下 360×176（SP 351×176）・「確認する」#976a1f（白 4.78:1）・× 29×29。SP では窓の箱（y 456〜644）が下の帯（y 596〜664）に重なり、帯のボタンを押すと窓が受ける。同意の道具 1,338KB（external_services.json 908KB・cmp_ui.js 418KB）がどのページも重さの1位・2位。
- **データ**：Yoast の graph（WebPage・BreadcrumbList 2段・Organization）＋別の script で Recipe（name・description・image 1枚・datePublished "2026-11-20"・recipeIngredient 9・recipeCuisine・recipeCategory 1つの文字列・recipeYield "2"・HowToStep 6（text＋image）・totalTime PT1H・author Person）。材料に「・塩…小さじ1/2」。og:type article・canonical は https の絶対 URL。
- **重さ**：measure.js PC top 7.20MB／list 7.58MB／article 8.34MB／long 8.51MB（SP 7.65／8.27／8.67／8.48MB）。JPEG が 5割強（関連・ランキングの札に原寸 750px を 200〜280px で）、SP は Noto Serif JP の woff2 で +687〜885KB。記事の CLS は PC 0.006・SP 0.000。
- **色と動き**：#fff・#333（12.63:1）・#000・#ccc・#f9f9f9・#505050・#e1e3e6。彩りは写真と、目次のリンク #003893（#f9f9f9 で 10.04:1）だけ。動きは a:hover opacity .5 を all .3s（22か所）、三本線 400ms cubic-bezier(1,0,0,1)、keyframes 3（fade-in・fade-up 0.8s・nav-open）、reduced-motion 0。

## 真似る型
見本17（King Arthur Baking・白ごはん.com・Great British Chefs・Ottolenghi・dancyu・Nadia・キャンプ飯・ミツカン おうちレシピ・みんなのきょうの料理・AJINOMOTO PARK・オレンジページnet・クラシル・キッコーマン ホームクッキング・DELISH KITCHEN・キユーピー とっておきレシピ・BALMUDA The Recipe・FOODIE）から。作るときの出発点。
- 記事の頭に「時間」を大きく置き、その横に要約を開くボタン（King Arthur Baking：HANDS-ON／BAKE／TOTAL TIME の欄、白ごはん.com：「調理時間：40分」19px 700＋「大まかな流れをチェック」）。要約は工程を2組（下ごしらえ／調理と仕上げ）・8行前後に縮める（白ごはん.com）。
- 工程を読みながら材料を見られるようにする。PC は材料の列を手順の横に（King Arthur Baking：材料 325px・手順の面 785px。固定はしない）、SP は右下の丸いボタン（60px）から下のシート（max 60vh）で呼び戻す（白ごはん.com）。作るときは PC の材料の列を sticky にする（2サイトとも固定していない）。
- 工程の中で、その工程で使う量をもう一度書く。文の中に書いて地の色で目立たせる（白ごはん.com：.bg 地 #fffadf）か、手順の下に枠で書き直す（Great British Chefs：550px の枠・11手順のうち8）。合計の量は使う手順ごとに割る（同：14本 → 7本と7本）。
- 単位の切り替えは材料の見出しの直下に置き、材料の列・工程の枠・工程の文の中の量を一度に替える。button 2つと aria-pressed で、選んだ側を覚える（Great British Chefs の Metric／Imperial は文の中が替わらず、Tab も届かない）。日本向けは「グラム ⇔ 計量スプーン」、粉と削り物は重さのまま。
- 材料名は、その材料の分類一覧へのリンクにする（Great British Chefs：21行中12）。書き手（シェフ）は題の下・材料の横・トップの「今週」の3か所に（同）。
- 材料名から、その食材の解説記事へもつなぐ（キユーピー：いちご・りんご・ブルーベリー →「〜を知る」）。解説は「条件 → 段階の比較の図 → 表 → 注」の順に組む（同「卵を知る」：[条件] Mサイズ61〜62g → 6〜13分の8段の写真 → 104｜935px の表 →「※個体差…」12px）。記事の終わりにも「素材について」の箱。
- 材料の量は「家庭の単位｜グラム」の別の列にする（キユーピー：名前 300px｜単位 77px｜グラム 66px・間は 1px dashed #dedede・行 45px）。量る人も量らない人も1つの表で読め、グラムの列だけ目で追える。
- 1人分の値（時間・エネルギー・食塩相当量・野菜摂取量など）は、記事の頭の題の横に縦に並べて「※…は1人分の値」と注で言い切り、一覧のカードにも同じ順・同じアイコンで出し、並べ替えのキーにも使う（キユーピー：頭 235px の欄 15px、カード 13px、並べ替え「塩分が少ない」「野菜摂取量が多い」。meta description にも同じ4つ）。
- トップの最初の見出しに今日の日付を入れ、大小のモザイクで今日の献立を出す。カードの下に、その品が属する特集へのリンクを1行（キユーピー：「12月25日のおすすめレシピ」・大 509×354／小 244×170・間 22px）。
- 材料は組に分けて印を付ける（白ごはん.com：● 具・○ 水・A 合わせ調味料。King Arthur Baking：Filling／Crust の組名）。工程では組の名前と量をもう一度書き、量を地の色で目立たせる（白ごはん.com：.bg 地 #fffadf）。
- 量はグラムを先に（白ごはん.com：「500g（3〜4個ほど）」、King Arthur Baking は「3 1/2 cups (397g)」の体積が先。日本向けはグラムが先）。
- 手順の文字はリードより大きく、段落の間を広く（King Arthur Baking：20px／31.2px、白ごはん.com PC：16px／26.88px・段落の間 21px）。SP でも本文は 16px を保つ（白ごはん.com SP の 14px は小さい）。
- 工程の写真はその節の直後に、表示の倍の大きさで揃える（白ごはん.com：元 448×298 を PC 195×130・SP 342×227、King Arthur Baking：1024×684 を 522×349）。番号は ol と counter（King Arthur Baking の丸 20px）。
- 一覧のカードは比率の箱で写真の寸法を決める（白ごはん.com：2:3・padding-top 148.333%、縦長に撮った別カット）。
- 保存の目安・時短のような使う人の条件を、分類の札と同じ形で題の下に置く（白ごはん.com：「冷蔵で3〜4日保存可能」）。
- 手順の見出しのそばに、画面を消さない切り替え（Wake Lock）と、手順の写真の出し入れ（King Arthur Baking）。手順を1つずつ全画面で送る形にするなら、scroll-snap で1手ずつ・まだの手順は opacity .25・下に戻る／次へと進み具合の線（Ottolenghi の Follow Mode。入口のボタンを必ず出す）。
- 記事の頭は写真と題を 55:45 に割って画面の高さいっぱいに置き、題の下は「量・下ごしらえ・加熱」の時間の1行だけ（Ottolenghi：min-height calc(100vh − 帯)・題 56px・14px の3つ）。
- 材料は量の列を固定幅（80〜96px）にした2列で、砂色の面に。手順より短いときだけ sticky が効くので、面の高さと手順の高さを比べて決める（Ottolenghi：380px・top 40px）。
- 手順の番号は数字だけを細く色で（counter・22px 300）、手順の間は罫と 45px（Ottolenghi）。罫は白地で 1.3:1 以上（同 #f9f2ec は 1.11:1）。
- 一覧は大きな札（2列×2段）・縦長・正方形を混ぜ、間 30px（Ottolenghi：14枚に 2・4・8）。絞り込みと「もっと見る」は URL（?filter.〜・?page=2）に残す（同）。件数と aria-pressed は足す。
- 分類の入口を、ブランドの一色の面に白い切り絵の食材の札にする（Ottolenghi の Foodipedia：282×440）。

- 記事の頭は全幅の料理写真の下端に白い紙を食い込ませ（−80px・SP −30px）、紙の中に題・日付（数字の書体と色）・連載・リードを中央に積む。紙の幅は本文の箱と同じにする（dancyu：1000px・内 45px 50px）。
- 材料の面は生成りの地に、上の中央へ半透明のテープ（rgba(0,0,0,.12)・74×35・上 −20px）を貼って「台所に貼った紙」にする。左の見出しの列（184px・アイコン・人数）と右の表を点線で分ける（dancyu：#f5efda・2px dotted #ccc）。組と注は文字の「├」「＊1」で描かず、組の見出し行と注の番号の対応で組む。
- 手順の番号は四角の枠（40×40・2px・数字の書体）と見出しの語を並べ、見出しの上の罫を枠からのばす（dancyu）。数字は ol の counter で出す。
- 読み進めたら、上に「連載名｜題」の細い帯（50〜60px）を出し、上へ送ると隠す。出すのは IntersectionObserver で記事の頭が見えなくなったときにし、待ち時間は置かない（dancyu は 700px と 1秒の setTimeout を毎回の scroll で）。
- 一覧のカードの日付は写真の右の外に縦書きで、色は分類の色（dancyu：rotate(90deg)・Lato 13px #cc0700）。札の下に 2px の色の罫を引き、かざすと札の地をその色に・写真を 1.1 倍（.5s／.8s・cubic-bezier(.23,1,.32,1)）。SP の日付は 12px 以上に（dancyu は 9px）。
- 記事の終わりは「同じ連載の他の回」を料理写真の全幅の帯に載せ、傾けた札（−5°）と連載名を大きく、カード3枚を帯から下へはみ出させる（dancyu）。教える人（料理家）と書いた人（編集者）を別の箱で並べる（同）。

- 時間の札の横に「何を含む時間か」を1文で（Nadia：「20分」13px 700・地 #eee7dd＋「目安。コンロでの加熱時間を含みます。」）。白ごはん.com の「調理時間」・King Arthur Baking の HANDS-ON／TOTAL と並べ、合計の時間を1つ出すなら中身を書く。
- リード（料理の説明）は作り手の言葉にし、吹き出しのしっぽを作り手の名前へ向ける（Nadia：1px #eeddc5・角 4px・10px の三角を ::before と ::after で重ねる）。
- 材料は「組の列 40px・名前 50%・量 40% 右寄せ」の3列、行は内 14px と 1px の線だけ（Nadia）。量の列を広く取ると「大さじ3（なくてもOK）」まで1行に入る。SP で材料の見出しが2画面を超えないよう、材料の前には時間と説明だけを置く（Nadia は 2.5画面目）。
- 手順の文の中の料理用語（細切り・面取り）を、点線の下線で用語の説明へつなぐ（Nadia：1px dashed・字の色の 50%・/wordlist/）。
- PC で開いたレシピを台所のスマホへ渡す QR のボタンを、写真の下の行動の列に（Nadia の「スマホで見る」・360px の窓）。dialog・Esc・戻り先を付ける。
- 食材の一覧は、頭に「区画へ飛ぶ札」（高さ 44px・SP は2列）を並べ、区画を 6本ずつで止める。カードの題は 3行の高さで止めて下の行をそろえる（Nadia：15px／21px・63px）。写真の下端に作った人の数の帯（12px 700・rgba(65,33,10,.6)）。

- 手順の数だけ点を縦に並べて左に固定し、いまの手順を示す（キャンプ飯：left 40px・top 50%、点 17px を scale(.6)、いまの点は scale(1)・黒、ラベル「STEP 3」11.2px を opacity で出す、点の間に 1px の線、手順14でも高さ 367px）。拾うのは IntersectionObserver（rootMargin −50% 0 −50% 0）で aria-current="step"、SP は下に「STEP 3／7」の帯と進み具合の線（キャンプ飯は SP で消す）。King Arthur Baking・Great British Chefs・dancyu は長い手順でも目次も印も無かった。
- 材料の横の列に「使う道具」を同じ箱で並べ（キャンプ飯：987px・上下 2px・真ん中 1px・見出しの下 2px dashed）、手順の後に同じ道具を名前と値段で並べ直す（PRODUCT・「￥4,565 (税込)」12px）。店の宣伝が読む流れの中に入り、他社の広告を置かずに済む（キャンプ飯は他社の広告 0）。
- 手順は「写真 3:2 → Step N の下線 → 文」で、文の箱を写真の左から 32px 入れる（キャンプ飯：写真 761×508・Step 18.72px 700）。文は 17px 以上に（同 14.4px は小さい）。
- 全部の回に通し番号を振り、記事の頭・カード・前後の2本で同じ番号を出す。記事の終わりの前後は番号の前と後ろ（キャンプ飯：「#0290」、#0289｜#0291 の 434×130・間に 1px）。
- 画面を一色の 15px の枠で囲み（SP 10px）、右上のメニューと足もとを同じ色の面に。色は黒・白・その1色だけで、その色を字に使わない（キャンプ飯：#ffff01、黒／黄 19.56:1）。
- 料理の写真と別に、道具を鉛筆で描いた絵を、箱の線や見出しの角に重ねる（キャンプ飯：材料の箱の左上 125×99・右下のトング・一覧の題の右の鍋 215×206）。絵は小さく表示の2倍まで（キャンプ飯のトップの鍋は 5,027KB の PNG）。
- 人気の回には集計期間を書き、写真の角に番号の札を差す（キャンプ飯：「集計期間： 11/10 〜11/23」、白・2px・上の縁だけ太い札）。

- 記事の頭は写真の横に2つの数だけを大きく置く（ミツカン：時間とエネルギー、Lato 700 28px・ラベル 16px・間に縦の点線、下に「※1人前の値」13px）。何を数えるかは題材で選ぶ（時間は King Arthur Baking・白ごはん.com・Nadia と共通）。
- 手順の文の中で前の手順を指すときは、丸い小さな印（18〜22px・1px の線）で番号を書き、その手順の id へのリンクにする（ミツカン：「①の煮汁に」の印は押せない。押せるようにして飛んだ先を .4s 光らせる）。
- 手順の間は枠ではなく 2px の点線で切る（ミツカン：linear-gradient(90deg,#ccc 2px,transparent 0,transparent 4px) を 7px×2px）。材料は地の色の面と白い 1px（ミツカン：#f5f5f5・行 52px・量は右 30%）。
- 記事の終わりは「使った材料ごと」の棚を4本ずつ、材料と商品の数だけ（ミツカン：ひき肉・大根・八方だし）。そのうえで次の1本の面を先に置く（ミツカンには無い）。
- 絞り込みは選ぶたびに件数を出し、SP は件数・条件クリア・検索の帯を下に固定（ミツカン：7,849件 → 579件）。見出しは button と aria-expanded で（同は h2 で Tab が届かない）。
- 季節で替わる地の色と絵は、小さな CSS 1つと番号つきの画像に分け、テンプレートを触らずに替える（ミツカン：recipebg.css 188B の #fff3b1、img_illustration_01〜05）。

- 材料の組は dl の入れ子で段にし、2段目 36px・3段目 70px 字下げ、組の名前【肉ダネ】【A】をブランドの色で（みんなのきょうの料理）。手順の文でも同じ【】で呼ぶ。白ごはん.com の ● ○ A の印、King Arthur Baking の組名と並べ、組の中にさらに組（ソースの中の【B】）があるときは段で見せる。
- 前の手順を指す印は、手順の番号の輪と同じ形を縮めて（40px・3px → 20px・2px）文の中に置く（みんなのきょうの料理：ハンバーグで5つ。ミツカンの 18px の丸と同じ考え）。2サイトとも押せないので、a にして手順の id へ飛ばし、着いた手順を光らせる。
- 手順の下にコツを「ポイント」として分ける：「!」の輪 26px＋「ポイント」18px＋色の太字1〜2行（みんなのきょうの料理：6手順中4・13手順中6）。作業の文は細字のまま、太字はポイントだけ（同 PC は作業の文まで 700）。
- 数の下に「何を含み何を除くか」の注を 12〜13px で（みんなのきょうの料理：「＊たまねぎを冷ます時間、冷蔵庫で休ませる時間は除く。」「＊1人分（ソースは全量を計算。）」。Nadia の「目安。コンロでの加熱時間を含みます。」と同じ）。
- レシピの出どころ（放送日・回・連載）を1行で持ち、一覧のカードにも同じ行を出す（みんなのきょうの料理：「2026/11/11　大原千鶴の技あり！定番おかず」「2016/10/25 きょうの料理レシピ」）。本家は記事の終わりだけなので、作るときは題の下に置き datePublished と合わせる。
- 並べ替えのタブを URL のリンクに（みんなのきょうの料理：一覧／放送日順／人気順＝order_type=0／1／4、横に「1〜20品を表示 / 全347品」、&pg=N と rel="next"）。選んだタブは線の色を替えて下を地とつなぐ（150×52・角 10px 10px 0 0）。
- 写真の下に撮影者の名前を 12px で右寄せ（みんなのきょうの料理：「写真: 内藤 貞保」）。
- 押せるものは影を使わず「1px の線＋下だけ 4px」（みんなのきょうの料理の btn-3d：角 9px・高さ 45px、ホバーで地をブランドの色に）。押したときは下の線を 2px にして 2px 沈める。

- 目次の代わりに「材料・つくり方」の札を置き、いまの節に印を付ける。PC は面の上の横の札、SP は左 40px の縦書きの列を sticky に（AJINOMOTO PARK：赤 5px の点・top 106px → 50px）。札は a に aria-current="true" を足す（本家は点の見た目だけ）。キャンプ飯の手順ごとの縦の点・白ごはん.com の材料を呼び戻す丸と並べ、レシピの短さで選ぶ（手順4なら節の札、手順14なら手順の点）。
- 材料の行の区切りは罫線でなく、2px を塗り 3px 空ける点線（AJINOMOTO PARK：#dedac8・高さ 2px・行 45px・量の列 max 154px）。組の印は 20px の黒い丸の字で、手順の文の中でも同じ丸で呼び、印刷でも消えないよう print-color-adjust:exact（同）。
- 手順の写真の代わりに右の列が空くときは、その手順で使う量をその列に書き直してよい（作例 2026-12-05。白ごはん.com・Great British Chefs の量の書き直しを列にした形）。
- 棚（レシピ・一覧／読みもの）ごとに地の色だけを替え、部品は同じにする（AJINOMOTO PARK：#faf6ea／#fceae1）。
- 題を行ごとの白い帯（padding 0 8px 2px・box-decoration-break:clone）にして写真や色の地に重ね、カードでは写真の下端に −13px 食い込ませる。分類は字を濃い灰のまま下に 8px の色の帯（AJINOMOTO PARK のトップ・読みもの）。

- 作り方の中を「下準備」と「調理」の2つの見出しに分け、見出しの横に時間を書く。prepTime・cookTime と同じ値に（オレンジページnet：24px の見出し＋「15分」「20分」＝PT15M・PT20M。King Arthur Baking の HANDS-ON／BAKE、白ごはん.com の2組の流れと同じ考えを、手順の中の見出しにした形）。
- 材料は灰の面（#f1f1f1）に白い 1px の罫、組は左 1px の縦線と字下げ（オレンジページnet：行 40px・padding 10px 50px 30px。ミツカンの #f5f5f5 と白い罫と同じ）。面の右上に「クックモード」のつまみと「画面が暗くなりません」（同：42×24・0.1s・Wake Lock）。
- 栄養の注記に「何人分の何分の1か」を書く（オレンジページnet：「※費用や栄養素は1/6量で算出しています。」4〜6人分。みんなのきょうの料理の「＊1人分」、ミツカンの「※1人前の値」と同じ）。
- SP の下の帯に「材料を見る」（オレンジページnet：390×50・#caddd4・4つ）。跳んだ後に「手順に戻る」を出す（本家は跳ぶだけ。作例 2026-12-09 で足した）。
- 手順は点線 1px で区切り、番号は黒い丸、手順の題 18px を文の上に、写真は右 180×120・SP は文の下に全幅。コツは灰の箱の上辺に札を重ねる（オレンジページnet の「Point」）。最後に初出の号を1行（同：「初出 オレンジページ 2017年5/2売号」）。
- 記事の終わりの横送りを「材料の軸」と「料理の軸」の2本にする（オレンジページnet：「鶏もも肉を使ったレシピ」「オムライスのレシピ」）。そのうえで次の1本を1つ大きく置く（本家には無い）。

- 手順ごとの動画は、手順ごとにファイルを作らず、1本の動画の区間（何秒から何秒）で持つ。手順の横の小さな枠で押すと全体の動画をその秒から流し、JSON-LD の HowToStep に Clip（startOffset・endOffset・?t= の url）を書く（クラシル：step-1 は 4〜9.5秒、押すまで preload="none"）。線は role="slider" にして矢印キーで動かす（本家は動かない）。
- 人数の −/+ は材料の見出しの直下に置き、量を台所の言葉のまま計算し直す（クラシル：2→3人前で小さじ2→大さじ1、ひとつまみ→ふたつまみ、大さじ1と1/3）。見出しの「（3人前）」も替え、「時間や火加減は量に合わせて」の注を 12px で1行。「個分」のように計算できないレシピはボタンを出さない。
- SP は手順の途中から材料を呼び戻す丸を右下に固定し（クラシル：60px・bottom calc(5% + 100px)）、右から引き出しを 0.3s で出す。引き出しの中でも人数を替えられるようにし、role="dialog"・フォーカスの移動・Esc を足す。
- 手順の写真や動画が長くする SP では、手順の見出しの横に「動画を非表示」を置く（クラシル：手順の区画 4,042px → 1,114px）。
- 文字の型はクラス1つに大きさ・太さ・字間・行間をまとめ、6つの大きさ×太さで10個に止める（クラシル：24/20/17/14/12/10）。見出しの罫は灰 2px の左 30% だけ主の色にし、主の色は罫と台所の道具だけに使う（クラシル：#ededed＋#f3765e）。

- 工程を「h3（番号と動作）→ 枠の箱にやることだけ → 写真 → 明朝の小見出しで“なぜ”の一言 → 理由の段落」の5段に組み、構造化データの HowToStep には箱の文だけを入れる（キッコーマン 基本の和食：箱 2px・Bold 18px、なぜ 28px／SP 20px、7工程で理由13段落）。みんなのきょうの料理の「ポイント」（作業の文は細字・コツは色の太字）と同じく、手順とコツを見た目で分ける型。
- 読みものの版と「レシピだけ」の版を1つのボタンでつなぐ（キッコーマン：「〜のレシピだけ見る」302×46 で共通の型のページへ）。同じページで理由を畳む形にするなら button と aria-pressed で。逆向き（レシピ→読みもの）の導線も置く（キッコーマンには無い）。
- 一覧の選ぶ所を、料理名だけの縦書きの短冊にする（キッコーマン お品書き：66×470・明朝 28px・1行8本・SP 57×310 で5本、タブ8は sticky）。写真は上の送りと新着の横送りに任せる。短冊の幕はホバーで上から .3s（作るときは transform:scaleY で）。
- 数字は3つ（時間・熱量・塩分）を色の地で大きく、残りの栄養5つを灰色で小さく、下に「何人分で、煮汁を何％とった値か」の注（キッコーマン ふつうのレシピ：192×96 と 114×74・※ 14px）。Nadia・みんなのきょうの料理の「何を含む時間か」の注と同じ考え。
- ひと手間の効き目を数字で書く（キッコーマン：ヘルシーポイント「15～20g 取り除くだけで80～100kcal減」）。使った調味料は「なぜこの料理にこれか」を3行で（同：生しょうゆは「調理して初めて火に当たる」）。
- 作った人を職能ごとに全部書き、JSON-LD の author も監修者の個人名にする（キッコーマン 基本の和食：監修・料理／撮影／文／デザイン・コーディング／編集担当、author「小田真規子」）。

- レシピの頭は「正方形の動画 588px｜情報 312px」の2列。312px に一言（20px 700）→ 料理名の2段の題、評価・時間・費用の3つ、保存のボタン、説明、栄養6項目の箱と「※1人分あたり」「※費用目安はレシピ全体」（DELISH KITCHEN）。料理名の方を強く組む（本家の h1 は 400・#4a4a4a で一言に負ける）。
- 手順は 274px の正方形の写真（動画）を2列、番号 17px・文 16px／24px、材料は右に 300px（DELISH KITCHEN）。King Arthur Baking の材料 325px と同じ「手順の横に材料」。作るときは材料の列を sticky に（DELISH も固定していない）。
- 費用の目安を時間と並べて頭に置き、何の金額かを注で書く（DELISH KITCHEN：「300円 前後」＋「※費用目安はレシピ全体での金額」）。
- 何品もまとめた記事は、1品ずつその場で材料と手順を全部出し、見出しに 6px の色の左罫、時間とカロリーの箱、「レシピ詳細を見る」（DELISH KITCHEN の4品のまとめ）。頭に品の目次を足す（本家には無い）。

- 材料の表の前に、材料を白い地に間をあけて並べて真上から撮った1枚を、本文の列と同じ幅の正方形で置く（BALMUDA The Recipe：740×740・SP 351×351）。何を何個そろえるかが表を読む前に分かる。写真が無いときは、材料の名前と量を量に比例した丸で並べた図にしてよい（作例 2026-12-29）。
- 一覧の料理写真は、同じ皿・同じ地・同じ角度で撮りそろえる。店や料理人のレシピも同じ撮り方にする（BALMUDA The Recipe：91品すべて白い丸皿・灰の地・真上から）。大小の札を混ぜても並びが崩れない。
- 一覧は大きな札と小さな札を 2:1 の格子で混ぜる（BALMUDA The Recipe：980px に 470（2×2）と 225（1×1）・間 20px、91品のうち 14 を大きく）。SP は大きさをそろえた2列。
- 作り手の顔の丸を写真の下端にまたがせ、監修・プロのレシピには印（スタンプ）を写真の右上に重ねる。大きさは札の大きさに合わせて段にする（BALMUDA The Recipe：顔 160／120／66／71px、印 151／114／66px。店のレシピは顔の代わりに店のロゴ）。
- 道具のレシピは、道具の「モード」の言葉で一覧に入らせる。ダイヤルの絵の下に「モードごとのレシピを見る」の開閉を置き、モードごとの節へ飛ばす（BALMUDA The Recipe：300×50 → トースト・チーズトースト・ベーカリー・サワードウ…）。
- 今月のおすすめは12か月分を先に用意し、月のクラスで替える（BALMUDA The Recipe：month--1〜12 と y2026m1〜m12.jpg を1年分）。月は「December」と細い大きな数字で見せる。SP 用の画像を PC 用より重くしない（同：SP 1,659KB・PC 549KB）。
- 読みものの終わりに、その料理のレシピへのボタンを置き、一覧の中に読みもののタイルを挟んで、両方向につなぐ（BALMUDA The Recipe：A Tasty Story #07 →「チーズ＆チップスのレシピ」、一覧に 470 の枠の読みものタイル）。読みものだけ明朝にし、段落の頭に2行分のドロップキャップ（2.8rem／3.25rem・palt・字間 −0.12em）。

- レシピを「ポイント3つ → 材料の写真 → 材料 → 作り方 → 実食 → 料理家」の順の記事にする。ポイントは地の色の箱（680px・内側 40px）に h3「【ポイント①】…」と写真と段落で、作る前に「なぜそうするか」を読ませる（FOODIE：2本とも3つ）。
- 長いレシピは、材料の中の「下ごしらえで作る物」を、その作り方の手順へのリンクにし、手順の中に小さな材料と作り方の箱を置く（FOODIE の太巻き寿司：具材4品と寿司飯 → 手順 1〜4・6）。行き先を「作り方へ」と書き、飛んだ先を一瞬示す（本家には無い）。
- SP のレシピの下に 68px の帯で「一覧・関連・分類・旬」を置き、押すと全画面のシートを .4s cubic-bezier(.17,.67,.18,1) で下から上げる。関連は記事の食材1つで10本、分類は details の開閉（FOODIE）。作るときは aria-expanded・Esc・閉じたらボタンへ戻るを足し、目次も帯に入れる。
- 記事の終わりに、撮影・文・制作の名前を上下 1px の罫で挟んで置き、「掲載日時点の情報」の注をその下に（FOODIE）。

## 反面教師
- 単位のつまみが div role="button"・tabIndex -1、手順の文の中の量と温度は替わらない、換算が「7 1/16 oz」（Great British Chefs）。
- 手順18・SP 15,224px で目次もいまの手順の印も無い。手順を div の番号で書き ol 0（Great British Chefs）。
- 同意の窓が 494社を並べて全体をぼかし、閉じても SP の下に 110px の広告（ヘッダーと合わせて 22%）（Great British Chefs）。
- 自社の本の帯を1本に3回、SVG の object を9つ（Great British Chefs）。
- Recipe の datePublished を "September 9, 2026 at 7:13pm" と書く・dateModified 無し・手順を文字列の配列で持つ（King Arthur Baking）。
- 一覧のページ送りが href の無い button（King Arthur Baking）。
- 手順の途中で画面の72%を覆うメール登録のポップアップ、その写真 1,126KB を全ページで読む（King Arthur Baking）。
- 高さ 1万px・手順17でも目次も材料の固定も無い（King Arthur Baking）。
- 材料を p＋br、手順を文字の「1.」で書き、Recipe の構造化データも無い（北欧、暮らしの道具店のレシピ記事。オウンドメディアの中のレシピ）。
- PC と SP を別 URL・別 HTML に分け、UA で /sp/ に送る。PC の HTML は viewport width=1024（白ごはん.com）。
- Recipe の構造化データが microdata の name・image・description だけで、材料・手順・時間・日付が無い。JSON-LD 0件（白ごはん.com）。
- 工程の番号をアイコンフォントの ::before（speak:none）で描き、ol で持たない（白ごはん.com）。
- SP の本文 14px／21px・下のタブ 9px、固定の広告とタブで画面の下 20%（白ごはん.com）。
- 一覧 831件を1ページ（PC 52,092px・15.41MB）、lazyload の class なのに src 直書き（白ごはん.com）。
- YouTube の埋め込みを最初から読む（白ごはん.com：記事で転送 約1MB・展開 3.5MB）。
- Follow Mode（手順を1つずつ・Wake Lock）を全レシピに配るのに入口のボタンが無く、手順も入っていない（Ottolenghi）。
- 分類の一覧が全レシピ 643件の JSON（470KB）を取ってから絞り、カードを HTML に1枚も配らない（Ottolenghi）。
- Recipe の JSON-LD が6本中3本で JSON として読めない（末尾のカンマ・生の改行）、時間と量が無い（Ottolenghi）。
- 同意の最初の面に Reject が無く、記事を開いて6秒で全面の窓を2枚重ねる（写真 4.2MB）（Ottolenghi）。
- SP の手順 15px／19.5px（1.3）・300、手順の罫 1.11:1（Ottolenghi）。
- 本文 PC 15px／24px を 1000px の箱で 1行 約66字、SP 14px。材料 SP 12px・一覧の縦書きの日付 SP 9px・ページ送りの数字 SP 15×21px（dancyu）。
- 手順の番号を h2 の中の i で描き ol 0、長いレシピでも目次・いまの手順の印が無い（dancyu）。
- Recipe の JSON-LD に手順が無い回がある（article）。時間・author 無し、材料に「&emsp;├」「★」の記号がそのまま入る、image の URL の末尾に空白（dancyu）。
- 写真を PC 用と SP 用の2枚とも読む（is-pc／is-sp を display で隠すだけ）。トップ 21.29MB の 94% が JPEG（dancyu）。
- SP に広告を4枠、高さが決まらず CLS 0.261。画像 38枚中 31枚に寸法無し（dancyu）。
- 一覧の題と要約を HTML の時点で「...」で切る。カード1枚に a が2つで Tab が倍、2ページ目の canonical が1ページ目（dancyu）。
- 主なボタン（会員登録・レシピ一覧・作ってみた！・区画の札）が白／#f5a000 で 2.12:1、分類の札 1.64:1（Nadia）。
- SP の固定の帯が 390×664 の 32%（上のアプリ 54px・下のアプリ 40px・下の広告 116px）。区画の札を押すと全画面広告が先に出る（Nadia）。
- Recipe の recipeYield "0人分"・日付に T と時差が無い・手順の text に a タグ。一覧とコラムも Recipe と名乗る（Nadia）。
- 手順が ul と span の番号で ol 0。QR の窓が Esc で閉じない・:focus-visible 0・reduced-motion 0（Nadia）。
- レシピ1本で 160ホスト・転送 11.4MB、自社は 16%（Nadia）。
- トップに全レシピ 278本のカードを書き、写真を全部読んで「もっと見る」で隠すだけ（キャンプ飯：89.48MB・JPEG 64.9MB）。
- 使っていない Font Awesome Pro 4,990KB を gzip 無し・no-cache で全ページ、閉じた窓の絵 5.8MB の PNG を全ページ（キャンプ飯）。
- 手順の文 14.4px・行の高さ normal、注記 9.6px、* に word-break:break-all で語の途中で折れる（キャンプ飯）。
- 手順を追う縦の点を SP で消す。Recipe の JSON-LD 0・題が h2・材料が div・手順が ol でない・日付も時間も無い、og:title が別のサイトの名前（キャンプ飯）。
- 分類の札と「検索」が a href="#" と div、選んだ札は style の書き換えだけ、結果は POST で URL に残らず件数も出ない（キャンプ飯）。
- Recipe の JSON-LD が4本中3本で手順の text の生の改行により読めない、手順を HowToStep 1つにつなげる、recipeIngredient に "" が3つ、datePublished が全レシピでページを作った日（ミツカン おうちレシピ）。
- 頭の写真（LCP）に loading="lazy"・2764×2072 を 720×540 に・寸法無し、SP の CLS 0.304。一覧の写真 3960×2790 を 301×212 に、一覧1ページ 33.77MB（ミツカン おうちレシピ）。
- 手順が ul と全角数字の span、前の手順の印が font-size:0 と ::after で押せない、材料の組の h3 を ul の中に置く（ミツカン おうちレシピ）。
- 詳細検索の開閉が h2（tabIndex -1）、シェアの a に href 無し・img の alt 空、季節の絵の alt「イラレ１」（ミツカン おうちレシピ）。
- 一覧のページ送りが古いパス（/2021_Renewal/…）で毎回 301、会社のサイト全体の CSS 1.11MB と jquery-latest（v1.11.1）を全ページ（ミツカン おうちレシピ）。
- SP でレシピの本文を材料の見出しの直後（約58px）で畳み、「レシピを見る」の下に Taboola の記事と広告を続ける。押すとページが 4,071px 伸びる。材料の前にも「広告の後にレシピが続きます」と 300×250（みんなのきょうの料理）。
- PC の手順の文が全部 14px／21px 700、ポイントも同じ太さで作業とコツの差が色だけ（みんなのきょうの料理）。
- 手順13・1,773px でも目次・いまの手順の印・材料の固定が無い（みんなのきょうの料理のローストチキン）。
- Recipe の recipeIngredient に「・」と末尾の空白、量の無い4行、手順の text に **2**。人数・栄養・dateModified 無し（みんなのきょうの料理）。
- PC は viewport width=1200、SP は同じ URL で UA ごとに別 HTML・user-scalable=0（みんなのきょうの料理。白ごはん.com は別 URL）。
- CSS に @charset が無く、font-family の「游ゴシック」が化けて効かない（みんなのきょうの料理 main.css 562,924B）。
- 講師の顔 3109×3109・725KB を 100px と 160px に。記事 161ホスト・自社 9.6%、PC の CLS 0.187（みんなのきょうの料理）。
- 一覧のページ送りが全部 button で href も rel="next" も無い。?page=2 はサーバーが返すのに画面からつながらない（AJINOMOTO PARK）。
- レシピの手順が ul と span の数字、JSON-LD の手順の頭に「（１）」、材料に組の印「A」が文字のまま。同じサイトの読みものに埋め込んだレシピだけ ol（AJINOMOTO PARK）。
- レシピの画面に公開日・更新日が無く、JSON-LD は datePublished と dateModified が同じ 2020-06-22（AJINOMOTO PARK）。
- LCP の写真に loading="lazy"、全部の写真に width/height 無しで CLS 0.17〜0.26。SP の手順とリードが 14px／21px（AJINOMOTO PARK）。
- 15,311px の読みものの目次が頭に1回だけで固定もいまの節も無く、右の列は 2,200px で終わって残りが空く（AJINOMOTO PARK）。
- 読みものの小見出しを淡い黄 #f9c158 の字（白地 1.64:1）・桃 #f78da7（2.25:1）にする（オレンジページnet）。
- 画面で 0×0 の img が原寸の JPEG（1000×1200・789KB ほか）を読む。表示する側は ?w=316 を別に読む（オレンジページnet）。
- 長い記事の PC で広告の差し込みが CLS 0.338、画面の下を 1440×90 の固定広告が覆う（オレンジページnet）。
- Recipe の recipeYield "その他"・塩分を sodiumContent・組の名前を材料に・dateModified が公開より前（オレンジページnet）。
- 他社の PR（海外の出会い・保険）を自社のレシピと同じカードの形でレシピの直後に並べる（オレンジページnet の Taboola）。
- SP で 24秒後に広告と横送りの枠が入り CLS 0.6298、viewport で拡大を止める（maximum-scale=1.0, user-scalable=no）。料理モードのつまみは div・tabIndex −1、材料の引き出しは role="dialog" 無しで Esc で閉じない、手順の線の role="slider" は矢印キーで進まない。画面に日付も書き手も無い。記事 PC 1,998件・324ホストで自社は 44%（クラシル）。
- 連載の書体を全字のまま配り、1ページで 8,459KB（Zen Kaku Gothic Antique は無圧縮の TTF 2本 4,585KB）。メイン画像に width/height が無く、SP の CLS がお品書き 0.748・鶏の照り焼き 0.487（キッコーマン 基本の和食）。
- 「もっと見る」が p 要素（tabIndex −1）、おすすめの送りの矢印が span の img でキーボードで押せない。:hover 26 に (hover:hover) 0・:focus-visible 0・reduced-motion 0 で、10秒のズームが止まらない（キッコーマン 基本の和食）。
- 全 9,919本の一覧 JSON（2,584KB）をレシピのページごとに読む。ふつうのレシピは datePublished も画面の日付も無く、author が Person「キッコーマン ホームクッキング」（キッコーマン）。
- 60px の作成者の顔に 3435×3435・5,557KB の JPEG（記事 PC の36%）。SP の手順の動画4つを「アプリで手順動画を見る」に回し、上下の固定の帯 116px（13.7%）＋右下のボタン。動画のレシピなのに Recipe の video が null、まとめ記事の dateModified が公開の9日前。地の文が weight 300・SP の手順 14px、注意書きのリンク #c7c7cc（1.68:1）、viewport で拡大を止める（DELISH KITCHEN）。
- 公開日・更新日が画面にも JSON-LD にも無く、Recipe に recipeInstructions が無い・材料は名前だけ・author.url がロゴの png。SP は html の font-size を 3.73333vw にして、値 12.48px・注 11.44px まで縮む（キユーピー とっておきレシピ、2026-12-25）。
- JSON-LD 0（Recipe も BreadcrumbList も無い）・日付がどこにも無い・手順が div と counter（ol でない）。img に src も寸法も書かず JS で入れて記事の CLS SP 0.412。材料の表 14.4px #666 が手順 18px #333 より小さく薄く、手順の番号 #ccc は 1.61:1。PC 用と SP 用の CSS を両方読んで 1,402KB、写真の URL 563本を CSS に（BALMUDA The Recipe、2026-12-29）。
- SP の同意の窓（351×176）の箱が、レシピの下の固定の帯に 48px 重なり、帯のボタンを押すと窓が受ける。目次は 12.8px の太字で本文より小さく、37,603px のレシピでも1か所だけ。SP の日付 9.36px（2.4vw）・クレジット 12.48px。選んだチップ #a2a2a2 に白 2.55:1（FOODIE）。
- 同意の道具の JSON 908KB と JS 418KB を毎ページ（どのページも重さの1位・2位）。一覧の送りを 3秒ごとに自動で送り止める手段も reduced-motion も無い。トップの写真 80枚に寸法無しで CLS 0.258（FOODIE）。
