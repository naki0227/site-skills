# レンタル・体験（体験、レンタル、教室、時間指定の入場、定期観光バス・日帰りツアー）

## この下位タイプで特に見ること
所要時間、集合場所、天候による中止、時間で区切った枠（1日の枠の並べ方・1枠の定員・受付の開始と締め・分かれた在庫）、出発日で値段と残り席が替わるツアー（出発日の暦・催行の人数・行程）

## 見本の実測

### Othership（https://www.othership.us/ ・2026-10-27・サウナと氷風呂の時間枠。予約エンジンは Mariana Tek の iframe）
条件：NYC の Flatiron 店・2026-10-28（水）。時間割は othership.marianaiframes.com/iframe/schedule/daily、料金は /iframe/buy/48784。PC 1440 と SP 390 で計測。予約（RESERVE の先）は押していない。

- **検索フォーム**：日付より先に「Select Your Studio」（36/44px 700）で店を選ぶ。地域（22/28px 700）の下に店の行 520×85。選ぶと見出しが店名（36/44px 700）になり、その下に**7日の横帯**（1日 71×76、曜日 30/37px 700 大文字・日付 14px 700、選んだ日に 3px solid #372338 の下線、左右の矢印で1週ずつ）。SP は 1日 29〜42×71・曜日 16px、週送りの矢印は 7×13px。**人数の欄は無い**（1予約1人、連れは Top-Up の券）。URL は `/schedule/daily/48575?activeDate=2026-10-28&locations=48784`。店を押す 112〜130ms・+45KB、日を押す 90〜214ms（その日の枠の JSON 約125KB＋講師の写真で PC +723KB・SP +1,616KB）。
- **結果一覧（1日の時間割）**：時刻順の行。1行 = 時刻 14/20px 700・所要 12/16px #474747・店・講師の丸 62px・枠の名前（下線）・講師・部屋・**状態「56/60 Open」（残り／定員、14/20px 700 #474747）**・RESERVE 180×35（白地・1px solid #372338・13/20px 700 字間 .78px）。行の間隔 PC 117px・SP 220px（縦積み）。Flatiron の水曜は23枠（Free Flow 19・Guided 4）、定員は部屋ごとに 15〜64。**同じ Free Flow を Sauna 1〜6 の部屋ごとに別の行にし、20:00〜21:45 に15分おきの8本**。残り3席の「3/20 Open」も「59/64 Open」と同じ見た目。並べ替えは無く、絞り込みは Instructor・Class Type（49項目）・Rooms（109〜117×35、1px #e1e1e1・角5px）。行に値段は無い。
- **詳細**：枠の名前で同じ画面にダイアログ 605×683（171ms・通信なし）。上の帯 #372338 に 名前・日時（EDT）・「Flatiron · Sauna (Oct) · 60 min.」、下に説明（4行で切る）・講師・店の住所と電話・RESERVE（プラム地）。値段・必要な券・残り席・取り消し期限は無い。SP は題が×に重なり、時刻の後ろに「America/New_York」がそのまま出る。店ページ（/flatiron、12,381px）は h1 72/72px、地図は Google Maps 1296×500 `loading="lazy"`（y=7,645）、「BOOK A SESSION」は地域（NYC 2店）の時間割へ飛ぶ。
- **空きと料金**：空きは行の数字だけ（API の `available_spot_count`／`capacity`、`is_remaining_spot_count_public: true`）。**受付は43枠すべてが開始の14日前の同じ時刻**（`booking_start_datetime`、規約にも「up to 2 weeks in advance」）。キャンセル待ちの枠は API に 10（`waitlist_capacity`）。料金は別ページで券を買う方式。カードの帯（#a24e2b・白 12px 700・字間1px）に**「5 PACK | $57 PER PASS」と1回あたりの値段**、中は価格 36px 700｜回数 30px 700。Single $64（30日失効）→5回 $57→10回 $51→20回 $45、月4回 $42、Off peak $46（平日 7:00〜16:30 の枠だけ。時間割では区別されない）。税の扱いは画面に無い（JSON-LD の説明文にだけ「$135+tax」）。
- **予約前の不安**：規約（/policies）に 2週間前から予約・10〜15分前に到着（扉が閉まったら入れない）・12時間前まで無料で取り消し（以降は券を失う、Intro 2 week は $45）・無断欠席・返金なし など12項目。時間割の行とダイアログには何も出ず、条件が見えるのは店ページの料金カードの「12 HOUR LATE CANCEL WINDOW」だけ。
- **データ**：店ページは `HealthClub`（amenityFeature 4つ・priceRange "$$"・geo・hasMap）。openingHours・ReserveAction・枠の Event は無い。料金ページは `Product`＋`Offer` ×7（画面に無い「NY 100 Class Pack $3600」を含む）。トップの HealthClub はトロントの2店だけ。
- **見た目**：地 #ece8e3・文字 #372338（11.79:1）・主ボタン #dbf572（ライム、#372338 の字で 11.86:1、角30px・1px 黒枠・12px 500 字間1px 大文字）・帯 #a24e2b（白字 5.74:1）。見出しは Lido STF Cond 72/72px（SP 39px）、本文 Founders Grotesk 16/24px。区切りは 1px dashed。予約エンジンの中は白地・#000 と #474747（9.29:1）、プラムは RESERVE の枠とダイアログの帯だけ。
- **動き**：自社 CSS は color／background-color .2s・transform .3s、GSAP ScrollSmoother。予約エンジンは background-color, color 0.35s cubic-bezier(0.075, 0.82, 0.165, 1)（RESERVE のホバーで白地→#372338 地）。prefers-reduced-motion は自社 CSS・予約エンジンとも 0 か所。読み込みの 11.7〜14.3秒後に全画面の割引ダイアログ（時間割の上にも）。
- **重さ（PC / SP）**：トップ 9.75 / 12.34MB（さらに6秒待つと動画で 18.05MB）、時間割 9.49 / 14.89MB、店 12.89 / 15.13MB、料金 8.41 / 13.80MB、規約 6.13 / 8.88MB。どのページにも acsbapp 891KB・予約エンジンの /js 322KB・video.js 582KB（店ページでは4回）。GSAP を 3.13.0 と 3.15.0 の2版。講師の丸 62px に原寸の 0.55〜1.03MB の画像（8枚で 4.30MB）。

### チームラボプラネッツ TOKYO DMM（https://teamlabplanets.dmm.com/ ・2026-10-30・ミュージアムの時間指定入場。自社のチケットストア＋展示ページ https://www.teamlab.art/jp/e/planets/）
条件：2026年11月20日（金）・エントランスパス 11:00 - 11:30・大人2＋子ども1。入場日時は /ticket/admission_date/<32桁>、枚数は /ticket/items/<32桁>。PC 1440 と SP 390 で計測。同意のチェックと、その先（お客様・お支払い情報）には触れていない。

- **検索フォーム**：施設が1つなので検索・一覧は無い。入口は「入場日時の選択」の**価格つきカレンダー**だけで、人数はここで聞かない。PC は2か月を横に（1か月 355px）、3か月目は矢印 50×50 で 790px の帯を transform .5s で送る。SP は3か月を縦に積み、上に月の飛び先。升 PC 51×67・SP 50×62、日 Helvetica 15px 300、**値段「4,800~」12px 300＝その日のエントランスパス（大人）のいちばん安い枠の値段**。印は ○（2px #6abadf の輪）・△（#e57571）・×（#e2e2e2）・休館日は地 #f7f7f7。販売は月ごと（「1月のチケットは10月末頃販売予定」）。日を押すとページ全体を読み直し（PC 1,601ms・SP 1,637ms）、時間枠まで自動で下がる。URL は開くたびに替わる32桁で、日付を持たない。
- **結果一覧（1日の時間枠）**：時間指定なしのプレミアムパス1行（08:00 - 21:00・12,000円）の下に、エントランスパスの**30分ごとの26行**（08:00〜21:00）。行 492×55（SP 334×53）・padding 16・線 1px #d9d9d9・角 4px・間 16px、時刻 14px と値段 14px だけ。**値段は時刻で5段に下がる**（5,200→5,000→4,800→4,600→4,400円）。残りは26行中2行だけ「残り28枚」「残り48枚」14px #f04137（境目は不明）。売り切れ4行は消さず、時刻 #e0e0e0・「売り切れ」#999・pointer-events:none。人数・合計は無い。
- **詳細**：別ドメインの teamlab.art（Next.js・地 #0e0f0e）。全画面の動画（fixed）、頭の「チケット購入」96×30（SP 82×30）が残る。来場案内（y=22,675）に住所・駅3つ・タクシー・シャトルバス・駐車場、地図は埋め込まずリンク。所要は2時間〜2時間半（ヘルプ）。口コミは無い。
- **空きと料金（枚数）**：枠を押すと「枚数の選択」へ（PC 3,580ms・+2,828KB、うち reCAPTCHA 839KB×3）。券種4行（大人 5,200・中高 2,800・子ども 1,500・障がい者割引 2,600円）に 0〜10 の選択 90×50。**選ぶと読み直さずに「大人 5,200円 x 2枚 10,400円」の明細と「合計 11,900円」（20px #444、地 #f2f2f2）**。入場日時「2026/11/20 (金) 11:00 - 11:30」が明細の頭。頭の下に `<progress>` 3px（32→48）。
- **予約前の不安**：枚数の画面に**注意事項7つの同意チェック**（会場の取り違え・膝丈まで水・かかとの無い履き物・学生証・保護者同伴・子ども3名に保護者1名・公式の注意事項）。全部入れるまで「お客様・お支払い情報の入力へ」260×48 は disabled（opacity .2）。**返金不可と日時変更（エントランスパスは入場開始の2時間前まで・3回、プレミアムは当日8時まで）は、入場日時・時間枠・枚数の3画面に0語**。展示ページの来場案内の FAQ、DMM ヘルプ 47958、利用規約 第4・5条にだけある。支払い方法は2か所で食い違う（会員：ヘルプはカード・PayPay・ペイディ、展示ページはカードだけ）。
- **データ**：チケットストアは JSON-LD 無し。展示ページは `Event`（startDate・endDate・住所が空文字、Place の name は null）と `ImageObject`。時間枠はサーバーの HTML（`data-entry_time_id`・`data-ticket_id`）、残りは文字だけ。
- **見た目**：白地・文字 #1f1f1f（16.48:1）・主ボタン #171717・面 #f2f2f2・注記 #999（2.85:1）。システムのヒラギノ角ゴ、数字だけ Helvetica 300。CSS の font-size は 12px 94・14px 82・16px 42。トップの頭は黒地に黄 #fff100（17.83:1）。
- **動き**：ストアはカレンダーの transform .5s と行の矢印 all .4s ease だけ、ボタンのホバーは opacity .85 で即時。teamlab.art は opacity .36s・transform 1s を cubic-bezier(.215,.61,.355,1) で（178回）、keyframes 26。prefers-reduced-motion はどちらも 0。
- **重さ（PC / SP）**：入場日時 0.84 / 0.80MB（自社のファイルは jQuery 85KB と JS 62KB）、トップ 13.13 / 8.48MB（YouTube の base.js 1,630KB を2回）、展示ページ 103.84 / 20.32MB（HLS の mp4 80.4MB・AVIF 18.0MB・reCAPTCHA 4.3MB）、ヘルプ 4.00 / 1.71MB。タグを含めると入場日時でも Google Tag Manager 5本で 3.8MB。

### Lost Shore Surf Resort（https://www.lostshore.com/ ・2026-11-04・エディンバラの波のプールの時間枠。予約エンジンは wave7 の booking.lostshore.com）
条件：Plan & book（/activity-agenda）の 2026-11-02〜08 の週。PC 1440 と SP 390 で計測。升を押したモーダルの＋は押したが（通信なし）、Confirm は押さず、カートに入れていない。

- **検索フォーム**：日付と人数の欄は無い。Plan & book の頭に分類のタブ Surf／Resort／Surfskate（80×53・#f26122・角5px、選んだ物は 2px 黒枠）、絞り込みの帯に **Spaces left（At least 1〜N entries left＝残りの下限）**・Session（12種＋Check all／Uncheck all／Confirm）・View by・Reset、その下に段のチップ 150×29（角15px・13px、12色）。週は › で送り（POST `setAgendaDates`、約330ms、URL は変わらない）、月のボタン 193×47 のメニューに Current week〜8週先。
- **結果一覧（週の升）**：**資源ごとに別の升**（Reef Left - Sessions・Reef Right - Sessions・Beginner lessons・Lessons Reef Left／Right・Surf Weekends、1つ 423px、頭の帯 18px 800 に Reef Left #59c4f6・Reef Right #63c465）。行＝時刻（**1時間 45px**、`position:absolute;top:45px`）、列＝7日（曜日の頭 40×58.6 #dedede、今日は桃色）。**升 40×40・角9px・15px の中に残りの人数だけ**、地は波の段の色。今週 109升（未来 78・過ぎた 31）。過ぎた升は消さずに opacity .5。ホバーで升に #f26122 の輪と吹き出し 229×98（From・To・Spaces left・Price category・Session）。
- **色の切り替え**：View by＝Wave setting（12色）／£ Price category（全部 #00405b、区分は Std の1つ）／availability（#82cf2e・#f0e36b・#ff574d、凡例 Mainly available／Averagely／Mainly unavailable）。描き直し約1,050ms。**availability の境目は画面に無い定員との比**で、Manoeuvres の残り4が緑と赤、Turns の8が黄で Cruiser の7が緑。
- **詳細**：施設側の surf-sessions（7,080px）。60分・プールに20人・10〜15本。9つの波を h3 22px 800・「From £60 (£50 child)」16px 600・説明・Suitable for・Wave height（Thigh to waist〜Head high +）・券の種類（Intermediate／Advanced）の**同じ並び**で。Book now 125×54（SP 319×54）は Air Wave 以外の8つとも同じ /surf-sessions。SP に貼り付く予約の帯は無い。予約エンジン側の surf-sessions に「Lefts or Rights?」（Regular／Goofy × Forehand／Backhand の 2×2）と Winter Surf Safety（7℃・4℃・2℃）。
- **空きと料金（券と数量）**：升を押すと同じ画面のモーダル 992×572（PC 851〜1,354ms、POST `modalBookingVoucherActivity` +1.6KB）。頭に「New booking: Nov. 4, 2026 at 9:00 am」24px と「**10** entries left ● Reef Left - Sessions ［Turns to Tubes］」20px。券の行は ADULT £70.00・CHILD £60.00（#f26122 の値札）と − 41×35／欄 70×34（入力不可）／＋。**大人を10にすると大人・子どもの両方の＋が disabled（opacity .65）＝上限は残りを券種で分け合う**。＋で通信は無く、合計は出ない。下に Cancel・Confirm and continue my bookings 265×42・Confirm and pay 144×42。
- **予約前の不安**：升とモーダルに取り消しの語が0。FAQ の「How do I cancel or amend my booking?」は Surfing ではログインと Cove T&Cs へのリンク、Stay では泊の規定（14日以内なし・15〜28日 50%・28日より前 全額）。活動の規定は Cove T&Cs のページ（本文1行）の先の11ページの PDF（110KB）の 2.3：**7日以内は移動も返金も無し、7日より前は移動・クレジット・全額返金**。支払いは予約時に全額。悪天候は施設が閉まったときだけ返金。冷水の基準は FAQ（数字なし）・予約エンジン（大人の初心者4℃）・PDF（大人のレッスン2℃）で食い違う。
- **データ**：予約エンジンに JSON-LD 無し（枠は `data-available_entries`・吹き出しの HTML・onclick の ID）。施設側は Yoast の WebPage・Organization・BreadcrumbList、用語のページに FAQPage。Event・Offer・Product は無い。
- **SP**：6つの升を1つの横スクロール（2,531/356px）に並べ、最初の升も 399px で土日が切れる。全部見える升は109個中35個、送れる印は無い。
- **見た目**：地 #f5edea・文字 #3d3b33（9.71:1）・主 #f26122（白字 3.23:1）。施設側は PP Mori（400・600・800）、予約エンジンは Helvetica（h1 52px 900 字間 -2.34px、本文・升 15px）。トップの頭の h1 は Open Sans の指定で読めず標準の書体、同じ文の h1 が3つ。過ぎた升の白字は 1.62〜1.85:1。
- **動き**：升は transform・box-shadow・border-color .14s、Book now は .3s。予約エンジンの keyframes 35・reduced-motion 7か所（Bootstrap など）。トップの最初の画面に10%割引の登録の面と Cookie の面が重なる。
- **重さ（PC / SP、展開後）**：トップ 3.91 / 3.37MB、週の升 2.56 / 2.56MB（うち Adyen の決済 SDK 536KB・決済と会員の CSS 313KB）、施設の surf-sessions 4.46 / 4.21MB（PNG 866KB）、エンジンの surf-sessions 3.12MB、FAQ 3.63 / 3.13MB。転送量はトップ 1.18MB・週の升 1.65MB（うち Google Tag Manager 664KB）。

### 東京スカイツリー（https://www.tokyo-skytree.jp/ ・2026-11-07・展望台の時間指定入場。予約エンジンは LINKTIVITY の official-ticket.tokyo-skytree.jp）
条件：東京スカイツリー®Eチケット（天望デッキ／デッキ＆回廊）・2026年11月7日〜21日。日時と人数は /ja/skytree/product/prod_agohj36oxb2vvei5jvjfwaowhu?planId=SKYTREE-EG9BH-1 の1ページ。PC 1440 と SP 390 で計測。「注文へ進む」は押さず、プロフィールの欄には入力していない。

- **検索フォーム**：施設が1つなので検索は無い。入口のチケット一覧（/ja/home）は商品の棚で、カード8枚に最安の大人の値段1つ（Eチケット 1,800円・ナイトビュー 2,400円…）、日付・人数の部品は無い。検索欄はラベルなし。
- **1ページの縦の段**：日付を選択（1か月の暦）→プランを選択→30分の枠→人数を選択（6券種）→プロフィール（会員登録の8欄）。右に貼り付く要約 360×242（top 80px、プラン・日時・合計・注文へ進む）。**日を押すとプランの段へ（PC scrollY 0→652）、枠を押すと人数の段へ（→1,683）自動で送る**。SP は日を押すと暦の段が閉じ、見出しは「日付を選択」のままで選んだ日が出ない。
- **暦（価格カレンダー）**：升 92.3×64（SP 50.8×64）＝日付の帯 24px＋「¥2,800」14px 400 #464e4d。単位は暦の下の「※表示価格は大人料金」12px #6b7573 だけで、段の凡例は無い。**天望デッキの大人は 2,000・2,200・2,600・2,800・3,200円の5段**（92日で 4・39・9・20・14日、土日は 2,800 か 3,200 だけ）。回廊つきは常に +1,200、こどもは半額。今日の帯は #586260 に赤 #f53020 の字（1.60:1）、押せない日 #a0aca9 on #e8e8e8（1.91:1）。日を押して 113ms・通信 0KB（92日×28枠×2プランを calendar API で最初に 1,404KB 読む）。
- **30分の枠**：197×42・3列・間 12px・角 8px・1px #d1d1d6、印は SVG の ○ と △ だけ（文字・aria-label・凡例なし）。**残りが30を超えれば ○、1〜30 で △、0 で disabled**（ソース `n>30?ALLOCABLE:n>0?LIMITED:SOLD_OUT`、`Ft=30`）。API は枠ごとの `allotment_quantity`（11/7 10:00 デッキ 24・回廊つき 101）を返すが、画面は2つに丸める。過ぎた枠と端の売っていない枠は出さない（11/7 は22枠、11/21 は25枠）。△ は空いている 1,874枠のうち 108枠（5.8%）。選んだ枠は #1a68c1 に白字（5.53:1）。
- **プランと料金表**：カード 302×140 に「大人 (15歳以上) 2,800 円」、選んだ日の値段に替わる。「料金表を見る」で「11月21日 (土)」の6券種×2プランの表。選んだプランが売り切れたら別のプランへ切り替えて知らせる文がソースにある（`planAutoSwitchNotice`）。
- **人数と合計**：6券種の ±（32×32）。上限は API の `max_capacity_inclusive: 8` で、8人で ＋ が止まるが文は無い。合計（税込）は PC の右の面と **SP の画面下の帯 390×111**（合計と注文へ進む。日付と枠は無い）。「注文へ進む」は人数か枠が無い間 #8fbcf0 に白字（1.98:1）で理由なし。
- **混雑予想（公式サイト /ticket/congestion/）**：曜日7列×時刻13行（9〜21時）の表 810×815、升 106×60（SP 35×41）。**段は5つで、升に人形を 1・2・3・5・7人描き、線の色を #185dac→#58b2dc→#75ca7f→#fcd154→#d94f4f、地を同じ色の10%に**（クラス名も c-kon1・2・3・5・7）。日本語以外のページは灰の5段（白・#e4e4e4・#afafaf・#676767・#333）にし、人形の数だけで読める。凡例は「空」#185dac から「混」#c94343 への色の帯。予約エンジンの枠には出ない。91升は段1が9・2が35・3が19・5が17・7が6（金土日の17〜18時）。
- **予約前の不安**：予約エンジンの1ページに取り消し・返金・変更が0語（プランの詳細 648×766 にも無い）。規定は API の `cancel_policy` にあり、注文の確認画面（ログインの先）で使う。公式サイトの変更・キャンセル（開閉 808×54 の中）：31日前まで0%・30日前から入場開始時間まで20%・過ぎたら100%、**購入後59分以内は無料**。日時・券種の変更は不可（取り消して買い直す）、人数を減らすのは窓口で1枚 300円。窓口で買うと1枚 500円の発券料。
- **データ**：公式のチケット・料金は ProductGroup＋AggregateOffer（lowPrice 1800・highPrice 4800、天望デッキ 1800〜3600）。暦の92日（11/7〜2/6）に 1,800 は無く最安 2,000、最高 3,200。予約エンジンは JSON-LD 0、`html lang="en"`、title「Skytree」。トップは TouristAttraction（geo・containsPlace 天望デッキ／天望回廊）。
- **見た目**：公式は #333（178）・#5b5b5b（119）・青 #185dac（51・地 35）・黄 #fcd154（チケット購入、#333 の字で 8.66:1）、英字は Quicksand 60px。予約エンジンは Noto Sans JP、本文 14/21px・16/24px、値段 20/30px 600 #1a68c1、字間 normal、文字 #222726（15.15:1）・#464e4d（8.55:1）。
- **動き**：予約エンジンは opacity・transform .3s ease、段の開閉 `grid-template-rows .3s ease-in-out, opacity .3s ease-in-out`、枠の border-color .2s、reduce 0。公式は opacity .15s ease-in（19）、reduce で `--transition-duration:.1s`（止めずに速く）。
- **重さ（PC / SP）**：トップ 11.48 / 9.63MB、チケット一覧 16.04 / 16.05MB、チケット・料金 6.99 / 6.55MB、日時と人数 15.38 / 15.78MB、変更・キャンセル 2.77 / 2.51MB。**予約エンジンは Noto Sans JP を切らずに4本（各 2.1MB、計 8.69MB）**を一覧でも読む。プランの写真は PNG 1,285KB・1,202KB、ロゴ 618KB。公式は Google Fonts の切れ端41本で 853KB、写真153枚のうち145枚が lazy。

### はとバス（https://www.hatobus.co.jp/ ・2026-11-15・定期観光バスと日帰り・宿泊のバスツアー。暦も予約の入口も自社のドメイン）
条件：トップ・コース検索結果（東京観光・2026/11/22・2席）・コース A5317（昼の東京観光）と B1601（2階建てオープンバスの夜）・/guide/cancel。加えて /tokyo に並ぶ 20 コースの 11月の暦を HTML で数えた。PC 1440 と SP 390。暦の日を1度押して開く会員の窓より先は押していない（/reservation は robots.txt で禁止）。

- **検索フォーム**：トップの写真の左に札 468×494、左に縦のタブ 74×119（すべて・東京観光・日帰り・宿泊、SP は外国語ツアーで5つ）。出発日は「から」「まで」の 161×40 が2つで、jQuery UI の datepicker を2か月（476×245、升 31.8×31.7）。始まりを押すと「まで」にも同じ日が入る。人数は「条件を追加」の中の「空席」1席〜12席（人ではなく席の数）。送ると GET の URL に14の引数でページを読み直す（SP 8,427ms・+1,325KB）。SP では札が上から 1,323px。
- **結果一覧**：「該当するコースは33件です」。検索した日と席の数は一覧に書き戻されない。カード 1145×386（SP 360×946）＝写真 386×257・6行の表（コース番号・設定日・バスタイプ・出発時間・出発地・食事）・札 10px 太字 on #ffec53・右の箱「料金（大人1名）」と値段 24px #e60021 の**幅**（11,100円～12,500円）。その日の値段・残り・合計は出ない。並べ替えは select（新着・安い・高い・おすすめ・人気）。地図は無い。
- **詳細**：h1 30px 500（SP 23px）、写真の送り、要約（設定日の文・料金の幅・最少運行人数）、行程は時刻つきの縦の列（「東京駅丸の内南口 10:10発 →《車窓》… → 神宮外苑銀杏並木（散策／40分）→ … → 16:40着予定」、入場料込みの所は赤・緑の字）。PC は右に約 338×378 の面（枠 5px #f0f0f0、sticky top 15px）、SP は下の帯 360×67（ボタン 330×47、白 on #ea1835 4.49:1）。どちらも暦 `#anc_calendar` へ跳ぶだけ。
- **暦（料金と空席状況）**：1か月の升 107×141（SP は1日1行 390×51）に「日 15px・状態の行 13px 700・値段 13px 700 #222・札 86×20 11px」。札は 空席あり #39a4da（白字 2.80:1）／残りN 席 #fe415b（3.43:1）／満席 rgba(51,51,51,.6)（3.69:1）。今日は升ごと #f0f0f0 に「受付終了」（2.19:1）、運休日は値段が「-」。ホバーで地 #ffec53（transition なし）。**凡例なし**。月送りはページを読み直す（空の引数20個＋`display_date=2026-12`、PC 6,502ms・+2,120KB）。日を押すと会員の勧めの窓 1008×435 が出て、選んだ日・値段・人数・取り消しは出ない。SP の暦は過ぎた日も1行ずつで、押せる最初の行が見出しから 864px 下。
- **残りの段**：20コース・11月で、札 154 のうち 空席あり 134・残りN 15・満席 5。数字が出たのは残り 1・2・3・4・5・6・8・9 席だけで、10 席からは「空席あり」。境目は画面に無い。
- **催行**：募集型（番号 R…）は、最少催行人員に届いた日だけ状態の行に「催行確定」（13px 700 #e60021）、中止は升ごと灰の「催行中止」、ほかに「催行未定」。あと何名かは出ない。定期観光は「1名さまより出発」で状態の行は空。
- **複数便**：ＴＯＫＹＯパノラマドライブ（A1301）は升に「出発時間 3」と番号だけ。時刻は暦の下の9つの組（1組 10〜17 便）の表で探す。
- **予約前の不安**：コースのページは「キャンセル料についてはこちら」の1行。決まりは /guide/cancel で、**コース番号の頭の字**で2つ：A・B・C は定期観光（払戻手数料 1席 100円＝2日前まで／200円＝前日から出発前、Web のカード払いは1時間前まで取り消せる）、F・H・N・P・R・S・W などは募集型（日帰り 10日前・宿泊 20日前から取消・変更料、表は申し込みの画面の中）。受付は「ご乗車日2ヶ月前の同日、午前9:30より」「出発の1時間前まで」「予約なしでも当日空席があれば乗れる」（暦より下の文）。
- **データ**：5ページとも JSON-LD 0、`<html lang>` 空。暦はサーバーの HTML、升は `<a class="calendar01__tile" event_date="20261117" reservable="1">`。頭と足は /api/documents/header・footer で後から読み、途中で印刷用の h2「【印刷用】」28px が見えることがある。
- **見た目**：白地・#333・罫 #e0e0e0・赤 #e60021（値段・日曜）と #ea1835（ボタン）・黄 #ffec53（札・ホバー）。Noto Sans JP 1本、本文 14px／25.2px、letter-spacing normal。Bootstrap 4 を丸ごと含む app.css 583KB（圧縮なし）。
- **動き**：Bootstrap の 0.15s ease-in-out、自社のボタンと暦のホバーは transition なし、写真の送り transform 0.6s ease-in-out、keyframes 0、reduce 16（Bootstrap の書き方のまま）。
- **重さ（PC / SP）**：トップ 11.37 / 10.03MB（JPEG 7.8MB、PC 用と SP 用の写真を両方、PNG 828KB）、検索結果 3.53 / 3.51MB、コース 4.28 / 4.28MB と 4.07 / 4.10MB（Facebook の SDK 540KB）、規定 2.42 / 2.42MB。全ページで jquery-ui.js 509KB（.min でない）と app.css 583KB。

### SHIBUYA SKY（https://www.shibuya-scramble-square.com/sky/ ・2026-11-19・展望施設の時間指定入場。予約エンジンは LINKTIVITY の白ラベル shibuyasky-ticket.triplabo.jp。東京スカイツリーと同じエンジン）
条件：トップ・チケット購入（/sky/ticket/）・購入画面（日本語 prod_agqbzk…・英語 prod_agqchh…）・FAQ。2026-11-19（木）10時台、PC 1440 と SP 390。日・プラン・枠・人数（8まで）は押したが、注文へ進むは押していない。

- **入口**：公式トップの動画の下の白い箱 1024px に営業時間（15:00 - 22:30・最終入場21:20）と**オープン状況**（日付・日の出 6:18・日の入 16:35・屋上／屋内／ルーフトップバーの OPEN／CLOSE、札 200×80）。チケットの棚に WEB 2,700円（14:59まで）・3,400円（15:00以降）、窓口 3,000・3,700円、「WEBで完売の場合、窓口も完売」、購入のボタンは国内在住（日本語のみ）と international の2つで別の商品。
- **1ページの縦の段**：写真の送り → h1 28px 700 → 「「△」は残りわずか」18px → 日付 → プラン → 時刻の枠 → 人数 → キャンセルポリシー → おすすめ。右に貼り付く要約 360×242（sticky top 80px）、SP は下の帯 390×111（sticky bottom 0）。
- **暦**：升 92×72（SP 51×72）に SVG の ○ #309536・△ #e97500・✕ #a0aca9、凡例は暦の下の1行。開いた時に GET /calendar を1回（11/19〜2027/2/28 の102日、データは 11/20〜12/03 の14日）。**日・プラン・枠・人数の操作は API 0本・0KB**、＋ の反応 44〜61ms（SP 44〜47ms）。日の △ は日の合計の残り（11/20 は 4 で △）。
- **△ の境目**：ソースで `n>30?ALLOCABLE:n>0?LIMITED:SOLD_OUT`（`Ft=30`）。日も枠も同じ。API には枠の残り（11/20 10:40 は 1、11/29 10:00 は 121）があるが画面は印だけ。
- **プラン（時刻で値段の段）**：「入場チケット〜14:59」2,700円（15枠）と「15:00〜」3,400円（19枠、最後だけ 21:00〜21:20）。カード 302×140 を写真の下端に重ね、選ぶと砂色の地に黒字、写真が昼から夜景に替わる。**15:00〜 は 11/20〜11/29 の10日とも19枠すべて売り切れ**（11/30 から 3〜11 枠）。売り切れのプランは題が #a0aca9・値段の代わりに「売り切れ」。「料金表を見る」で選んだ日の2つの値段。境目の理由（日の入）は購入画面に無い。
- **枠**：197×42（SP 157×42）・3列（SP 2列）・角 8px・1px #d1d1d6。売り切れは #eef1f0 地に ✕ で消さずに残す（disabled・not-allowed）。選んだ枠は #ae9f86 地に #000（8.1:1）。
- **人数と合計**：券種は大人1つ（小人は窓口だけ）。−／＋ 32×32、上限 `max_capacity_inclusive: 8`。開いた時点で #e97500 14px「最少購入数は1点です。数量をご確認ください。」、8枚で「購入上限に達しました」に替わり ＋ が disabled（スカイツリー 2026-11-07 では文なしと記録）。合計は「詳細」の開閉で 3,400円 ×3＝10,200円。
- **予約前の不安**：**購入画面の人数の段のすぐ下（PC y=2402）にキャンセルポリシーの全文**：前日まで無料・当日は不可・**指定の入場時刻に屋上が閉鎖なら当日中は無料（自分で手続き、入場後・日付が変わった後は不可、46階は営業）**・1回の決済単位で一部だけの取り消しは不可。選んだ日の締めの日付は出ない。FAQ 44問（MORE／CLOSE）に日時変更不可・窓口券は取り消し不可・入場後の払い戻しなし。スカイツリーの買う1ページは取り消しの語0。
- **食い違い**：窓口の値段は「15:00までの入場」、WEB は「14:59まで」。最後の枠だけ21分。営業時間を替えた当日（11/19）は暦が ✕ だけで理由はトップと棚のお知らせ。
- **データ**：5ページとも JSON-LD 0、公式の h1 は空文字。site-schema に `primary_color: "#ae9f86"`（エンジンの既定 #00a17b を置き換え）。商品の API に cancel_policy・ご利用の流れ（20分の入場時間・滞在無制限・再入場不可）。
- **見た目**：公式は黒 #000・#1f1f1f の地に白い箱、砂色 #ae9f86（白字 2.59:1）、Noto Sans JP 16px／行間 2.5／字間 0.96px、題は Noto Serif JP ExtraLight 48px 字間 3px、英字は Outfit。購入画面は #f9f9f9 の地・#222726（15.15:1）・Noto Sans JP 1本・行間 1.5・字間 normal。
- **動き**：公式 `all 500ms cubic-bezier(0.23,1,0.32,1)`、エンジンの段の開閉 `grid-template-rows .3s ease-in-out, opacity .3s ease-in-out`、reduce はどちらも0。
- **重さ（PC / SP）**：トップ 32.16 / 29.59MB（動画 8.8MB・背景 PNG 2.8MB・Instagram の写真）、チケット購入 8.67 / 8.32MB、購入画面 17.54 / 16.22MB（Noto Sans JP 4太さ 8.73MB・reCAPTCHA 846KB×3）、英語の購入画面 9.03 / 7.75MB、FAQ 5.09 / 4.04MB。

### 地中美術館（https://benesse-artsite.jp/art/chichu.html ・2026-11-23・ミュージアムの15分ごとの日時指定入場。公式サイト → eventos の購入日画面 → 別ドメインの暦の iframe の3階建て）
条件：通常入館、PC 1440 と SP 390。暦は web.admin-benesse-artsite.com/calendar/3 を直接も開いて測った。購入日画面の「購入に進む」の窓は flow.js の止め（「購入」）に当たるので押さず、時刻の枠の画面は見ていない。
- 入口：公式の「美術館予約」（/general-information.html）は施設の行17（写真 125×83・名前 18px・オンラインと窓口の値段 14px・「チケット購入」192×54 枠 #599dd7・字 #3d9fd2＝2.96:1）。時刻で定員のある6施設だけ、名前の横に赤い［時間毎定員あり］18px #ff0000。日付・人数の欄は無い。
- 施設のページ：右の灰色の面にインフォメーション（開館 10:00〜17:00・最終入館 16:00・月曜休館・平日 オンライン 2,500円／窓口 2,800円・土日祝 2,700円／3,000円・15歳以下無料）と「オンラインチケットの購入はこちら」254×30（PC y=397、SP y=1,104）。すぐ下に赤い2行「※日時指定の予約制です」「※オンラインチケット完売時は、当日の窓口販売もありません」。SP の下の帯なし。
- 読む窓：購入日画面を開くと「チケット購入前にお読みください」（カフェは入館後の1行）。ボタンは「購入に進む」200×43 #1976d2、Esc でも外を押しても閉じない。同じ文がページに3回。
- 暦：升 PC 117.1×69・SP 44.3×74。日付 12px #7f8287（3.86:1）、◯ #5b9aed（2.88:1）・△ #f85e5e（3.11:1）・× #c2c2c2 on #f2f3f5（1.60:1）・休館は 34×21 の札 11px。凡例は暦の下に3つ（休館は無い）。升は button だが aria-label なし、印は alt の無い img、月送りも alt の無い img 20×20。
- 空きの API：月ごとに1本（/api/v1/facility-calendar-ticket/3?year=&month=、約3KB）、日ごとに is_close_date・stock_status（1 受付中・2 わずか・3 売り切れ）・price（null）。△ の境目は API にも画面にも無い。11月は過ぎた日20日と売り切れ2日がどちらも 3 で同じ ×。月送りは 788〜884ms（PC）でページは読み直さない。日を押すと postMessage で親に day・date・middleCategoryId を渡し、URL には残らない。
- 受付の始まり：文は「2カ月前の第二金曜10:00～予約時間まで」。API の sale_start_at（2026年11月分 9/11・12月分 10/9・1月分 11/13・2月分 12/11、どれも10:00）。受付前の月（is_ticket_public false）は升を消して「この月のチケットは販売開始前です。2026年12月11日（金）10:00 販売開始予定です。」（PC 900×193・SP 358×261、凡例も消える）。API が空のときの JS の式（2か月前の1日＋1週の金曜）は、1日が土曜の月（2026年8月・2027年5月）に第一金曜を出す。
- 休館の言い分け：2027/1/12〜3/19 の長期メンテナンス休館（公式の開館カレンダーのお知らせ）も、月曜と同じ「休館」の札。2月は全日休館なのに受付前の面は 12/11 の販売開始だけを言う。
- 上限：同一時間に8名分（15歳以下も数える）、9名以上は時間をずらして分ける（購入日画面の文。数量の欄のそばかは見ていない）。ナイトプログラム付き（金・土）3,700円は別の券。
- 取り消し：予約時間の30分前まで・手数料なし・日時変更は取り消して取り直す（例「11:00 の場合は 10:30 まで」）。購入日画面の開閉の中（見出し PC y=2,227・SP y=3,030）だけで、暦と施設のページに0語。FAQ は「各チケットに記載されているキャンセル期限内」と値を書かない。窓口で買った券は払い戻しなし。
- 重さ：トップ 15.33MB（YouTube の埋め込み、待つほど増える）・美術館予約 2.58MB・施設 3.57MB・購入日画面 10.81MB（Google Fonts の CSS 4,107KB：Noto Serif JP の css2 562KB を4回、使っていない明朝）・FAQ 2.20MB（Cloudflare の確かめ）。公式の和文は FONTPLUS のイワタ UD 明朝で、ページごと 440〜502KB。構造化データは購入日画面の WebSite だけ。

### アンネ・フランクの家（https://www.annefrank.org/en/ ・2026-11-26・ミュージアムの15分ごとの時間指定入場。公式サイト → 券の店 tickets.annefrank.org〔Ticketcounter〕）
条件：PC 1440 と SP 390。券の店は券種と人数・暦・枠まで。Continue／Add to cart は押していない（押すと枠を15分押さえる：`ReservationLifeTimeInMinutes: 15`・`QuoteUsingTimeSlotLeasing: true`）。
- 受付の開き方：「Every Tuesday at 10am CET, all tickets become available for a visit six weeks later.」を公式の Tickets と Choose your ticket（y=844、Buy Tickets は y=1480）に。測った木曜 11/26 は API の受付の最後が 2027-01-10（日）＝11/24（火）に、6週間後の月〜日の7日を開けている。券の店の暦はこの文を出さない（言葉の表に「10:00 am CEST」の文があるが非表示。冬は CET）。待ちの名簿は無い（「There is no waiting list」）。
- 券種と人数を先に：8券種のカード 636×90（2列・間 24px・枠 1px #000）に −／＋ 40×38（#e6394e）。1枚以上で「Choose date & time」178×38 が #e9e6e3 から #e6394e（白字 4.15:1）。無効の理由の文は無い。大人は「€ 16.50 ~ € 17.00」（API で 2027-01-01 から 17.0）。値段は € 1.00 の予約料込み、かごの Transaction fee € 0,00。
- 暦：jQuery UI の1か月、升 PC 108×64・SP 47×48、枠 1px #000。過ぎた日＝opacity .3＋取り消し線（約1.9:1）、空き＝白、売り切れ＝rgba(230,57,78,.35)、受付前＝rgba(0,0,0,.65) に白字（7.0:1）、今日＝升の下に赤い三角。凡例は暦の真下に2つ（売り切れ・Not yet available）。11/26 は売り切れ 11/27〜29・12/7、1月は 11〜31日が受付前。月送り 337ms・calendar-info の JSON 1本（1〜5KB）でページは読み直さない。
- 枠：日を押すと同じ場所が枠の一覧に替わる（題「Tuesday, 08th of December 2026」＋Change date）。15分ごとに全部（12/8 は 9:00〜20:45 の48本、17:00 閉館の 12/25 は28本）、PC 4列 186×57.8・SP 1列 366×57.8。右に券の印と残りの数、50 以上は「50+」（`FakeMaxCapacityCap: 50`）。売り切れの枠も「0」で残し opacity .35（2.08:1）。12/8 は押せる枠が 18:45 以降の10本（23・23・50+・50+・44・42・50+…）。1枠の定員は API で 3〜78 とばらつくが画面に出ない。
- 人数と枠：12/25 10:45 の残り1は、大人1名なら押せ、2名なら押せない。押せない見た目は売り切れと同じで、理由の文は無い。
- 返金：「We do not reschedule tickets or give refunds」は Choose の Buy Tickets の 142px 下（PC 18px・SP 14px）と Tickets・FAQ・約款 2.3 条。例外は避難で出て同じ日か翌日に入り直せないとき（2.6 条）。券の店の4つの段には0語。偽サイトの注意は Choose の桃色の面（y=602、買うボタンより上）。
- 重さ：公式 2.47〜3.22MB（毎ページ screen.css と print.css が同じ 494KB・解析 piwik 503KB・調査の ki.js 264KB）、券の店 4.22MB（日を選ぶ前に Google Pay 1.6MB）。日の枠の API 156KB は券種9つに同じ48本を繰り返す。構造化データは Article だけ。書体は Graphik 8本（woff2 1本 約36KB）と Merriweather。

### Sky Lagoon（https://www.skylagoon.com/ ・2026-11-30・アイスランドの温泉の30分ごとの時間指定入場。予約は公式サイトの中の自前の段 /booking/…、運営 Pursuit）
条件：PC 1440 と SP 390。日付と人数 → 時刻 → アップグレード → 追加 → 連絡先（Guest Information）まで。連絡先は何も入れず、Continue to Review and Pay は押していない。
- 段：線6本（日付・時刻・アップグレード・追加・連絡先・支払い）。PC は左半分が写真で「Your Selection」の白い面（400px・角16）を重ね、右に段。SP は下に貼り付く帯（取り消しの1行・「1x Saman」の開閉・Go back／Continue）。
- 日付と人数（Who and When?）：Adults → Youth (12-14 years)（「MUST BE AT LEAST 12 YEARS TO ENTER.」）→ 暦。± 32×32 角40 #70744e。大人は25で + が止まり、理由は無い。暦は mobiscroll の1か月、升 46×46・丸 30×30。今日が選ばれた状態で始まり、押せないのは過ぎた日だけ。› は2028年2月まで止まらず、15か月が全部押せる。升に値段も空きも無く、日を押しても空きの API は呼ばない。
- 時刻（What Time?）：← 12 December → と「Time / Total Price」の見出し、30分ごとの行 368×55（白・角16・影 0 4px 48px 3px rgba(193,193,193,.25)、14px 700）。右端で状態を言い分ける：売っている＝「Best Price」（#cca36e、2.33:1）＋人数分の合計＋✓ の丸 32×32／残りが人数より少ない＝値段と ✓ を消して「2 available」（白い升のまま、押すと 1px の縁が付くだけで選ばれない）／売り切れ＝取り消し線の時刻＋「Sold Out」（升なし #b4b4b4、1.89:1）／締め切り後＝「Online booking is too close to departure time」（main.js）。
- 枠のデータ：GetPricingAndInventoryMulti/<日> に1枠ずつ capacity（Saman 50〜54・Sér 25〜28）と availability（0〜54）。12/12 の Saman 10:30 は 54 中 8 でも画面は値段だけ。応答 351,784字を時刻の段に入るたびに2回、1枠を4回ずつ・8つの券を毎回。← → の日替えは 344KB。
- 枠の時間：11/30 は 10:00〜18:30 の18本（営業 10〜21時、最後の枠は閉館の2時間半前）、12/24 は 9:00〜15:30 の14本、1/1 は 22本、7/15 は 8:00〜20:30 の25本。
- 値段：12日分を調べて、Saman 大人 14,990／16,990／17,990 ISK の3段、Sér は 17,990〜22,490 で別の動き方（差額は 3,000 か 4,500）。Youth は大人のちょうど半分。どの日の、どの枠も isOffPeakPricing: true で、売っている行は全部「Best Price」。同じ日の中で枠ごとに値段が違う日は0。
- 一覧（/packages/）：カード3枚、「FROM $125.56 / ADULT」「$62.78 / YOUTH」（最安の日の値を当日の率で USD に）。違いは「Compare Sky Lagoon Passes」の窓、9行×2列の丸の ✓ と ×（下の3行が Sér だけ）、最後に Prices From。
- アップグレードの段：写真つきの1枚「Upgrade to Sér?」に「UPGRADE FOR $50.26」（大人2名 × 3,000 ISK の差額の合計。1名の差額は出ない）、Upgrade と No Thanks。追加の段は PER PERSON の値段と「Add and Continue」「Skip and Continue」。
- 選んだ内容の面：時刻を選ぶと Time と Total (to pay)、Pass Details を開くと「Adult 2 x $142.32」「Charges billed in USD」。ただし日付と人数の画面では、大人を2にして 12/12 を押しても「30/11/2026・1 Adult」のまま、Continue の後に替わる（SP の帯も「1x Saman」のまま）。
- 通貨：ISK が基で、右上の選びで USD・EUR・GBP など8つ。率は /api/currencyexchange/getrates/（18.5KB）。米国から開くと USD が既定。
- 取り消し：「Free cancellation up to 24 hours in advance.」は日付と人数の段だけ（PC は Continue の上、SP は帯の1行目）。時刻・アップグレード・追加・連絡先の4段は0語。規約は人数で5段（1〜10名 24時間・11〜25名 72時間・26〜50名 96時間・51〜100名 2週間・101名〜 12週間）なのに、25名まで選べる画面の文は「24 hours」のまま。遅れて着くと券は無効（規約1項）。
- 体験の順番：トップと体験のページに7段（Laug・Kuldi・Ylur・Súld・Mýkt・Gufa・Saft）の開閉。1行 920×75、段ごとに地の色が違う（#c1c3b2・#cca36e・#dbd5cd・#70744e・#f3f3f3・#333334・#fff）、番号の輪、開くと題と写真の2列で .5s ease-in。
- 相談の吹き出し（AI の Sólrún）が、PC の時刻・アップグレードの段で Continue と No Thanks の上に重なる。
- 重さ：体験 24.99MB（動画5本 18.6MB）・トップ 18.85MB（動画3本 12.65MB、PC も SP 用の動画を読む）・規約 5.63・一覧 5.24・暦 4.79（SP 4.17）。全ページで main.js 2.42MB（React）。書体は Google Fonts の Caudex と Public Sans で 58KB。構造化データに Offer は無い。

### GoBoat（https://goboat.co.uk/en ・2026-12-04・ロンドンの電動ボートの貸し出し〔1艘に8人まで、時間で借りる〕。予約は自前の段 booking.goboat.co.uk〔React＋GraphQL〕）
条件：PC 1440 と SP 390。場所 → 種類 → 1. Boats & hours → 2. Date & time の時刻を選ぶまで。PC の1回目の歩きで時刻の段の Next を押し、10分の押さえ（booking_reserve）を1件作った（01:13:54 UTC に自然に外れたのを読み直して確かめた）。その後は flow.js の通信の止めで Next の手前で止めた。
- 段：場所（写真カード4枚）→ 種類（Canary Wharf は Pod・Comfort・Cruise・Classic）→ 1. Boats & hours → 2. Date & time → 3. Extras → 4. Checkout。段の帯は白・角12px・高さ41px、いまの段は黄 #FFDF63、字 10px。URL は最後まで ?country=…&selected=<場所ID> のまま。
- 艘と時間：人数は聞かない。± は黄の大きな升、真ん中に「1 boat」、下に「Room for up to 8 people」。上限は API の maxBoatCount（Canary Wharf 6・Kingston 2）で画面に文は無い。時間は丸い札（SP 160×54.5・18px 600）の2行目に「From £」：Kingston・Classic 1h £59／2h £99／3h £139／4h £179／5h £219、Canary Wharf・Classic £49／£84／£119、Pod は 2h だけ £99。値段は1艘あたり。
- 暦：react-calendar の1か月。升 PC 74×50・SP 47×50、縁 1px #2E3D5C・角4px。押せる日の数字の下に 12×4px の帯、色は getBusinessDays の capacity（空きの割合）で <30 橙 #FF8800／<60 黄／それ以上 緑 #77a846。凡例なし。Pod の12月は capacity 81.8〜100 で29日とも緑。過ぎた日と休み（12/24・25）は同じ #b6bbc4。Kingston は12月が全部灰（冬は閉まる、理由の文なし）。日を押すと getTimeslots 1回 9.2KB、升が出るまで 883ms。
- 時刻：15分ごとの升を4列（PC 123×44 角7px・SP 75×33 角4px）。値段が替わる所で点線の見出し「£99」「£179」「£229」（20px 600）を挟み、面を3つに分ける。12/5（土）Pod 2h は 12:00〜14:45 £99（12枠）・15:00〜17:45 £179（12枠）・18:00〜22:00 £229（17枠）。残り1（lowAvailabilityAlertThreshold 1）は升の上に赤 #e55457 の札「1 left」14px と赤い縁 2px。0 は灰の disabled。2時間だと閉まる時刻を過ぎる 20:15〜22:00 の8枠も同じ灰。選んだ枠は黄の地。
- 合計の面：PC 406px の紺 #44525F、白い 2px の縁、見出しの行の両端に三角の切り込みと点線（乗船券の形）。最初から「1 boat • 2 hours -」「Total incl. VAT -」「VAT -」を出しておき、時刻を選ぶと £99、Extras の段で「December 5, 2026 14:00 - 16:00」と VAT £16.5、白い帯「Your departure time is reserved」と黄の輪の時計（10分）。SP は下に貼り付く「Your booking」の引き出し。
- 押さえ：Date & time の Next で recordSessionActivity・booking_reserve（status AwaitingPayment・名前もメールも空・reservedTimeslotExpires は10分後）・booking_createBookingPaymentIntent。押さえの間、ほかの人の画面ではその枠が0艘になった。押す前の画面に押さえの言葉は無い。
- 取り消し：48時間前まで変更か同額のクーポン、現金は返さない。48時間を切る・来ないは全額を失う。店が取り消したときだけ全額を返す。天気は別ページ：雨・雪は出す、雷は2週間以内に振り替え、強い風は上限の内なら客の取り消しは全額を失う（上限の数は書かない）。予約の段の1〜2段に取り消しの言葉は0語（水色の箱は15分前に着く・飲酒・冬のチーズ）。API の決まり「2021」は項目ごとの締め（変更・取り消し 48時間）を持つ。
- 値段の食い違い：公式の場所のページは Taster Cruise £65・Scenic Sail £89・The Winter Pod Experience £199、トップは「Per person from £10」。予約の段の From と合わない。
- 書体：Faro（予約の段は可変の woff2 1本 32KB を4つの名前で、公式は Faro-Lucky-Variable）。公式の h1 67px・h2 50px・h3 40px（600）、予約の段の問い 24px 700。
- 動き：段の切り替えは framer-motion の横滑り（進むと右から・戻ると左から、spring 0.7秒）。prefers-reduced-motion は予約の段で0か所。
- 重さ：場所のページ PC 16.25MB（4K の .mov から作った HLS 4.76MB、SP も同じ）・トップ 11.5MB／8.28MB・予約の段 4.68MB（Stripe v3 1.21MB と場所の写真の原寸 1.00MB を何も選ぶ前に）。構造化データは WebSite・WebPage・BreadcrumbList だけで Offer・LocalBusiness は0。

### LAAX（https://www.laax.com/en ・2026-12-08・スイスのスキー場のリフト券〔1日券・午後券・2〜14日券〕。券の店 shop.laax.com、値段は PriceNow の日ごとの動的価格 api.pricenow.dev）
条件：PC 1440 と SP 390。公式トップ → 店の入口 → 1日券 → 複数日券 → 規約。Next は POST /api/checkout でかごを作るので flow.js で止めた（次の段 Additional offers の頭と「Total Amount Incl. Tax CHF 130.00」まで見えた）。
- 入口：公式トップは動画の上に「Tickets ｜ LAAX Map」の箱と「Book now and get the best price.」、下に LAAX Live「Opens at 08:30.」「In 6 h 20 min」・LIFTS PLANNED 9・FIRST LIFTS 08:30・SNOW DEPTH 40 cm・FRESH SNOW 0 cm、線ごとの「Opens 18 December 2026」、雪崩 1 Low。店の入口は券のタブ5つと、選ぶ前から「Tue, Dec 8, 2026 ／ 1 adult ／ Edit ／ CHF 72.00 ／ Next」を入れた即買いの箱。券のカード8枚に値段は無い。
- 暦：1か月、升 52×52・角 4px、日付 16px 500 の下に値段 12px 400 #51525c（CHF は付けず、下に「Prices shown in CHF for 1 day」12px）。値段は選んだ人数・年齢・長さの合計（大人1の 12/19 は 74、大人2の午後券は 130、大人2子ども2は 200.00）。過ぎた日 opacity .6。升の aria-label に値段（「Saturday, December 19th, 2026, CHF74.00」）。受付は今日〜2027-04-11（季節の終わり）、5〜7月も送れて数字だけの升。在庫は unlimited で売り切れの升は無い。
- 値段：1日券 大人の125日は CHF 57.00〜97.00（12月 60〜97・2月 77〜97・4月 57〜68.5）、曜日の平均は月 75.9〜土 81.8。午後券（11:45 から）は 12/31 で 97 → 87.5。年齢の比（12/8〜10）は Teen 0.67・Senior 0.90・Child 0.35。店の年齢は Adult 18〜63・Teen 13〜17・Senior 64〜99・Child 6〜12、規約は6歳未満無料でシニアの段なし。
- 値段の札：合計の右に 60px の3段の帯（左20% #f6dedd・中 #dd9a97・右20% #b43c41）と縦の印（interpolatedPercent で translate、.3s ease-in-out）、「A rather low / normal price」12px（言葉だけ赤）と ⓘ。言葉は percentile と境 0.2・0.8（1日券 大人は 73.00／113.50、午後券 66.00／102.00、2日券 136.50／208.50）。12/16 の 60.00 は rather low、12/8 の 72.00 は percentile 0.20 で normal。今季の最高 97.00 は上の境に届かず「rather high」は出ない。
- Price statistics の窓（ⓘ）：「CHF 72.00 is a normal price」、境の帯と値、「Prices on the validity date typically range between CHF 73.00 and CHF 113.50. The earlier you book, the lower the price.」、過去30日の棒（11/7 の 55.50 → 12/7 の 72.00、軸 0〜80）、理由の札2枚「… the closer the usage date gets」「… the higher the expected or realized demand」。PC は真ん中の窓、SP は下からの引き出し。
- 複数日券：開いたときから今日〜明日の2日を選び、升は「その日から始める2日券」の合計。範囲の両隣の升だけ値段が札（#fbefee・赤い縁・角 9999px・30.97×16・12px）、凡例「Additional day」。12/19〜21・大人2の 474.00 に 12/18「+93」・12/22「+181」。始まりだけ押した時点の札（+134.5・+152.5）は足す額でなく合計で、合計の欄は前の範囲の 127.50 のまま、Next は disabled（opacity .6）。
- 人：行ごとに ± の数（40px）・年齢の選択（下に「Ages between 18 and 63」）・ごみ箱、「Add person」は点線の帯。SP は暦を「Configuration ／ Tue, Dec 8, 2026 ／ 1 adult ／ Edit」の1行に畳み、Edit で下から引き出す（245ms）。
- データ：validities（1か月の minPrice・isAvailable・capacity、4.9KB）・form（説明・proceedButton の色）・distribution（0.2KB）・development（30日）。URL の ?formState= に日・人・長さ。日を押して 170ms・+9KB、終わりの日を押すと +74KB。Offer の構造化データは price 0・priceValidUntil 今日。
- 予約前の不安：券の面（約1,300字）に cancel・refund・Flex・weather・keycard が0語。規約（BGB Tickets、ドイツ語の PDF だけ）：券は日付固定、日付の変更は Flex+（オンラインで 1名1日 CHF 5）を付けたときだけで、同じ季節に同等以上を買い直して申し出る。買い間違いは24時間以内。悪天候・運休は返金も延長もなし。けが・病気は医師の証明で返す。キーカードが無いと別に費用。季節の外れ（11/29〜12/18・4/6〜14）は「Further information」の窓だけ。
- 書体と色：公式は GeistSans（h1 72px 600 -1.8px、SP 28px）、店は Inter（h1 36px 700・合計 18px 600）。店の赤は primary の段（選んだ日 #b43c41・Next #9f1f2b・範囲 #fbefee）、公式の赤は #b30019。Next の色は券ごとに CMS（1日券 灰 #f4f4f5・複数日券 赤）。
- 重さ：公式トップ PC 10.18MB（古いサイトの JS 1.7MB・CSS 821KB を同時に）・店の入口 7.53MB・1日券 4.51MB・複数日券 4.68MB（券のページごとに入口の RSC を4本先読み）・規約 1.63MB。

### Flight Club（https://flightclubdarts.com/ ・2026-12-12・英国のソーシャル・ダーツ〔レーン oche を60分・90分借りる、1レーン12人まで・2〜36人〕。予約は公式サイトの中の自前の Next.js の段 /uk/book/darts/、空きと値段は DesignMyNight）
条件：PC 1440 と SP 390。トップ → 体験の4枚 /uk/book/ → 店 /uk/london-shoreditch/ → 予約の段 → FAQ。名前・電話・メールの欄に入れず NEXT STEP は押していない（2段目 Add Food & Drinks は見ていない）。時刻の札を押して右の合計が替わるまでを Playwright で確かめ、押さえ・カートの通信は出ていない。
- 検索フォーム：Select location・Group size／Select date・Select time の2列（欄 294×52・間 24px・地 #f6eddb・枠なし・角 0、ラベル 14px 475）。SP は1列。店は select で英国17店を「London, Shoreditch」（町＋通り）。人数は 2〜36、37人からは Large Events の問い合わせ。時刻は30分ごとで店の営業時間から作る（Shoreditch の木曜 11:00〜00:30 の28個）。4つとも初期値は空。ボタン 612×64・角 32・#00a479。
- 暦：react-datepicker の1か月（286×318、升 32×32・間 4px・角 0）。日を値段の段で塗る：Off-Peak は #fdecee の地に #892650 の枠と字、Standard は #eff7fa に #327295、凡例「● Off-Peak £ ● Standard £」を月名の下。2027年1月は日〜火が Off-Peak・水〜土が Standard、12月は27〜29日だけ Off-Peak。過ぎた日は押せない（aria-label「Not available …」）。
- 時刻の升：選んだ店を先頭に同じ町の4店を行に（Shoreditch → Bloomsbury・Islington・Victoria）。5分ごと（1月12日 火 は 11:00〜23:00 の145枠×4店で札532枚、12月17日 木 は空きのある時刻だけ123枚）。札 106px（送り 114px）・枠 2px #f6eddb・角 6px、時刻 14px 太字の下に長さの丸い札2つ「90 mins / £14pp」「60 mins / £10pp」（78×48・枠 2px #d8b464・角 32px）。頼んだ時刻を真ん中に寄せて開く（15:00 なら 14:50〜15:10 の5枚、translate3d(-5265px)）。片方の長さだけ空かない札は opacity .4・pointer-events none で残す（12/17 で204枚中18枚）。ホバー地 #c0ddcf・押すと #00a479。
- 値段：1人あたり。Shoreditch・4人・1/12（Off-Peak）90分 £14・60分 £10、6人・12/17（Standard）£17・£13。同じ日の中では時刻で替わらない。一覧の札「From £9pp」、店の「BOOK DARTS FROM £10PP」。
- 合計：右の YOUR SELECTION（Where・Who・When・Time・Cost）。札を押すと Time「15:00 / 90 mins」・Cost「£56.00」（£14×4）。PC は lg:sticky top-8、SP は一番下で貼り付かない。
- 空きが無いとき：12/17 19:00・6人は升の上に「No availability within 2hrs of your desired time at your chosen venue.」（i の丸＋#f6eddb の帯）と、21:30 からの札。同じ検索で姉妹の Electric Shuffle の窓（写真＋斜体「… our sister brand, Electric Shuffle, has availability for your group.」＋「LET'S SHUFFLE」）、裏で姉妹の3店の空きも同じ形で読む。12/15（火）・4人は4行とも「We only take Social Darts - One oche bookings of at least 6 on 15 December」（人数の欄は2から選べ、探してから言う）。
- 人数の決まり（FAQ）：月火の16時から4人・水〜金の16時からと土曜終日は6人・12月は毎日6人。1レーン12人まで、13人から2レーン、25人から3レーン。
- 答えの速さ：1/12・4人で 4.6秒、12/17・6人で 15.6〜23.7秒。待つ間は「Just a moment. We're checking availability for you...」の1行（骨組みなし）。札を押してから合計まで 4.1秒（server action fetchDurationOptionsForTimeslot）。URL に ?venue=…&groupSize=…&date=…&time=… が付くが、開いても自動では探さない。
- 予約前の不安：探すボタンの下「Before you book, here's a few things to know.」から9行の窓（60か90分・家族の回・店ごとの値段・早めに来る・いつでも注文・48時間前まで取り消し変更で全額返金・現金不可・37人から Events・FAQ）。FAQ：遅刻は15分まで待ち、満席の日は枠を失い返金なし。前払いで内金だけの形は無い。17時から18歳以上。
- 店のページ：「BOOK DARTS FROM £10PP」1つ。祭りの営業時間（7行）と特別な日（5行）の2つの箱、今日の曜日の行だけ #937a44・600。地図は Google の埋め込みでなく描いた webp（駅4つ・歩いて5分と10分の円）。構造化データは LocalBusiness/BarOrPub/EntertainmentBusiness・ReserveAction・Menu（PDF 2つ）・amenityFeature・paymentAccepted。
- 書体と色：Bebas Neue（題 80px 700・章 88/64/52px）・Jost（本文 18/32 475・ボタン 16px 600 字間 2.4px）・斜体の Kepler Std（Adobe Fonts、28〜32px）。地 #f6eddb・箱 #fffaf3・金 #d8b464・緑 #00a479・ワイン #580d0f。緑のボタン #fffaf3/#00a479 は 3.07:1。prefers-reduced-motion は CSS に0。
- 重さ：トップ PC 11.26MB（動画 3.08MB・JS 約4.97MB・Zendesk 1.31MB）、店 11.83MB、体験の一覧 5.52MB、予約の段 5.60MB（写真 73KB）、FAQ 6.56MB。空きの答えは 0.74MB（4店×5分の全時刻）＋姉妹の店 0.42MB。

### JUNGLIA OKINAWA（https://junglia.jp/ ・2026-12-18・沖縄北部のテーマパークの日付指定の入場券＋アトラクションの30分ごとの時間指定パス。券の店は自社の ticket.junglia.jp〔Vue の SPA・API /websiteapi/…〕）
条件：PC 1440 と SP 390。公式トップ → 券の店の暦 → 12/25（金）の一覧 → 1Day の詳細・やんばるトルネードの時間の窓 → 公式の営業カレンダー → 規約。＋−は押したが、購入に進む・カートに入れるは押していない（＋−は通信なし）。
- 検索フォーム：券の店の入口は1か月の暦だけ（人数も種類も聞かない）。升 103.7×64（SP 49.7×64）・1px #eceef3・角 8px、日付 18px 700 #36415d、下に ○ か ×。曜日の札 12px 700（土 #204ef0・日 #f33260、祝日の色なし）。凡例「◯ 販売中のチケットあり」「✕ 販売可能なチケットなし」14px 700。範囲は 4か月先（2026-12-18〜2027-04-18 の122日、売る日112・× 10、× は 12/21 と1月からの月曜。祝日・繁忙の月曜は ○）。
- 値段：24日分の一覧を API で読み、どの日も同じ（1Day 大人 6,930・子供 4,950、パーク&スパ 9,390／6,160、ふらっと 2,970／1,980）。日で替わるのは並ぶ券の数（17〜30）と、年末年始7日だけのロイヤル（26,400〜29,700）。だから暦は ○× の2値で、API も日ごとに stock の真偽しか持たない。
- 結果一覧（券の段）：URL は /ticket/item?date_id=… で、新しいタブでも同じ一覧が開く。頭に「〜を選択中」の帯（1px #c6a131・字 #c6a131 16px 700＝2.46:1）と「日程再選択」。種類の段 738×50（#efefef・角 8px 8px 0 0）が7つ（入場券・オプション【プレミアム パス】・スパ・沖縄県民限定・障害のある方向け・パーキング・販売終了）、店の設定 isTicketListCollapsed: true で全部閉じて出る。売り切れの券は「販売終了」の段へ集める。カードの値段は priceMax（大人）だけで区分名なし、一覧の頭の 12px の箱が「区分ごとの価格は各チケットを選択すると」。
- 時間枠：時間枠のある券（ロイヤル・パス12種）だけカードに「予約可能時間を見る」150×33（SP 132×32、#c6a131 に #f8f8f8＝2.31:1）。押すと 835〜860ms で窓（PC は中央 768px、SP は下からの面）。題「予約可能時間（後から選択可）」、30分の行 318×49 に radio・時刻・右端の印。印はソース `eG=(e,t=5)=>e===0?"✖️":e>t?"◯":String(e)`、t は店の設定 stockLowThreshold: 5。やんばるトルネード 12/25 は18枠で残り 0・0・41・44・44・44・51×5・67・0×6。「詳細を見る」で選んだ枠を詳細の select に入れて移る（select の側は「【販売終了】」の字だけで数は出ない）。
- 詳細（枚数）：区分の行（大人（12才以上）¥6,930（税込）・子供（4～11才）¥4,950（税込）、パスは「一律料金」）に ＋− 34×34（SP 32×32・2px #c6a131 の丸、aria-label なし）。上限は product_sales_quantity 10（「合計10枚まで購入可能」）で、10枚で ＋ が黙って止まる。1枚以上で「含まれるもの」の下に「日程／合計金額 ¥67,320（税込）」（大人9・子供1）。貼り付かない。「購入に進む」738×63・角 0・18px 700。詳細の URL /ticket/item/<ID>#detail を直接開くと COMMON-ERROR-00014。
- 営業時間：公式の別ページ /calendar。7列の升に日付 48px（Cormorant Infant）と Park 10:00 - 17:00・Spa 13:00 - 20:00・Restaurant - 17:30 の3行（14px）、休みは3行とも「休業」。SP は1日1行の表と5日ごとの「もっと見る ＋」。券の暦とつながっていない（券の暦の × の理由は券の店では分からない）。
- 予約前の不安：1Day の詳細に取り消しの語0。パスとロイヤルは説明の箇条に「ご購入後にお客様都合でのキャンセル・変更はできません」。買う直前の注意事項（API の purchaseDisclaimer）に「カートに入れた時点では商品は確保されません。購入完了画面が表示された時点で確保」。交通事情（航空便の欠航・高速道路や主要国道の閉鎖）の払い戻し、公共交通が止まった悪天候の払い戻し、もとの日の翌日から90日後までの日付の変更は、規約の中だけ。
- データ：JSON-LD はどのページにも0。facilityInfo が色（primary #C6A131・footer #005341、JS の既定 #5e77f6 を上書き）と表示の設定を渡す、何館も入る券の店の土台。
- 見た目：公式は Shippori Mincho B1（本文 16px 600）＋英字 Cormorant Infant（CALENDAR 80px、SP 37.44px）、地 #005844・字 #02271f・金 #c6a131・「チケット購入」#ea580c（白字 3.56:1）。券の店は Noto Sans JP 1つ、白・#212529（15.43:1）・#efefef に金 #C6A131 を1つ。
- 動き：公式のボタンは background-color .3s cubic-bezier(.4,0,.2,1)、keyframes 14。券の店の段は background .3s、窓は vfm-slide-up、keyframes 27（Toastify 22）。prefers-reduced-motion はどちらも0。
- 重さ（PC / SP）：公式トップ 31.82 / 26.97MB（動画 10,665KB、下まで送ると 48.9MB）、券の店の暦 3.60 / 3.60MB（自前の JS 1,862KB、外のタグ 約8.5MB を足すと 11.7MB）、暦で日を押して +5.93 / +5.64MB、詳細へ +0.11 / +0.15MB、営業カレンダー 12.75 / 10.89MB（トップの TOPICS の PNG 5.75MB を読む）、規約 7.94 / 7.13MB。

### Rijksmuseum（https://www.rijksmuseum.nl/en ・2026-12-21・アムステルダムの国立美術館の時間指定入場。券の店は同じドメインの /en/tickets〔Nuxt の /_ticketshop/〕に、券売りの Enviso の web components〔shadow DOM〕を載せる）
条件：Entrance Museum・大人2名。PC 1440 と SP 390 で計測（tools/measure.js・flow.js・Playwright）。日時の段の Continue（3. Overview でかごを作る）は押していない。

- **検索フォーム（券の段）**：日付より先に券の数。入口の「Plan your visit」に券2行（展示つき／常設のみ）、右に橙 #CC4C28 の「Tickets」95×50。押すと同じページの下に7種の券の行（Adults｜From €25・18歳以下 Free・Museum Pass・EYCA From €12,50 ほか）。− ＋ は 50×50、行の間 110px（SP は部品 148×80・行の間 96px）。0 の − は灰で押せない。上限は API の maximumTicketQuantity（大人15・18歳以下5）で画面に言葉なし。「From €25」は値段の表示でなく券の名前の文字（price 25.0）。右下に貼り付く箱の「Choose date and time」200×50（SP は下の帯 390×82）。0枚でも帯は橙で出ている。
- **段**：1. Tickets → 2. Date, Time and Extras → 3. Overview → 4. Your info → 5. Payment。3〜5 はタブが DOM にあり大きさ0で、2段だけが見える。
- **空きと料金（日時の段）**：1か月の暦（升 70×70・23.3px、SP 50×60）。2か月の並びは入れ物が 766px 以上のときだけで、PC 1440 でも1か月。過ぎた日は地なし・取り消し線・aria-disabled。空いている日は #40474F、選んだ日は rgba(0,0,0,.5)＋白の下線。日の値段の欄（enviso-prices-per-day）は display:none。開いた時は今日と最初の枠（9:00）を選んだ状態で、Continue は白、日を押すと #CC4C28。時間枠は 1時間ごとに8つ（9:00〜15:00 開始、最後だけ 15:30〜17:00 の90分）、193×61・3列（SP 175.5×58・2列）。選ぶと黒地＋白の下線、background-color .2s linear。
- **残り**：capacities の quantity が枠の残り（12/21 は 1,342〜1,702、12/24〜1/2 は 1,761〜1,939）、totalQuantity はどの枠も 12,000（日に 96,000）。枠の中に残りの span と「1548 tickets remaining.」を描いて display:none、枠に last-tickets-percentage="25"。残り÷12,000 は 11〜16% だが印は出ない。休館日なし（12/25・1/1 も枠あり）。暦は availabledays を quantity=0 で引き、人数で変わらない。
- **反応**：日を押すと capacities（その日と翌日）を 0.50〜0.64秒・+2KB。月を送ると availabledays 1か月を 0.51秒・+3KB。券の段を開くまで +515KB、日時の段へ +108KB。
- **見出しの書式**：英語の画面でも端末の言語で組む。en「Available time slots for Monday, December 21, 2026」、ja「Available time slots for 2026年December月27日Sunday」、時刻も「9:00 AM - 10:00 AM」→「9:00 - 10:00」で枠の列が3→4に替わる。
- **追加の品**：日時を選ぶと暦の下にガイドツアー（€7,50 per person・English・日に60人で 12/21 は残り51、画面に数なし）の札と「Add to order」。データは「入場から7時間のうちの枠」「数は本の券と同じに」（MustMatch）。
- **値段**：展示のページの箱に Adults €25／From 2027 €26,50／Students €12,50。FAQ は2027年の日へ移すと差額 €1,50。券の店は日を選んでも値段も合計も出さない。EYCA の半額は FAQ €12.50・券の店 €12,50・英語版の案内 €11,25（「vanaf 2027」とオランダ語が残る）。
- **予約前の不安**：券と日時の段の見える文に refund・cancel・non-refundable が0語。FAQ の開閉に「paid tickets are non-refundable」（無料券だけ取り消せる）と、日の変更は問い合わせのフォームで2〜5営業日前まで。規約は「Right of withdrawal」で、入場券が対象外の1文は最後。日時の段の売り文句は「Choose your start time below. We are open until 5 PM」1行。
- **データ・重さ**：5ページとも JSON-LD なし、地図の埋め込みなし。PC 2.69〜3.10MB・SP 2.24〜2.64MB。写真は焦点の座標つきで幅ごとに切った webp（元 8192×5464 → 1440×432 が 104KB）。いちばん重いのは券の店の JS 723KB。書体は自前の RijksText 1つ（woff2 30KB）。公式 CSS の券の部品の大きさの変数6つが「[object Object]」。

### 蒸 -五箇サウナ-（https://musu-sauna.com/ ・2026-12-25・京都・京丹後の古民家の貸切アウトドアサウナ〔1日3部の時間枠・1組貸切〕。公式は自作のサイト〔GSAP・Lenis・FONTPLUS〕、予約は宿の予約エンジン CHILLNN〔www.chillnn.com/ja/181b7e8da682e5、GraphQL api.chillnn.com〕）
条件：日帰りのプラン・大人1名（既定）→4名、2026/12/26（土）、ほかに 12/30・1/7・1/11・2/23 の枠のデータ。PC 1440・SP 390（予約の面は iPhone 13）。2/4（オプション）で止めた。SANKOU! 掲載（制作 Adriatic）。

- **入口**：公式トップのどの位置でも、上に貼り付く 574×54 の黒い帯（#251c19・角 15px、SP 322×43）に白い札「料金表」「ご予約」（90×34・角 7px）と天気。札を押すと帯がそのまま窓（574×616）になる。「ご予約」の窓は 514×90 の札3つ：サウナの空きを見る（CHILLNN のプランへ新しいタブ）・サウナ付きの宿泊プラン・LINE。
- **天気の一言**：weatherapi.com の current を5つに分け「今日もサウナ日和」（晴れ・曇り）「雨でもサウナ日和」「雪でもサウナ日和」、取れないと「--°C 天気情報を取得できませんでした」。気温は TikTok Sans 14px。SP は天気の行だけ 10秒 linear で横に流れる。
- **料金表**：季節のタブ（4月-10月 3時間制 9:00/12:30/16:00・11月-3月 2.5時間制 10:00/13:00/16:00）× 平日（月木金）・祝日（土日祝）× 1〜6人。列は「1枠貸切料金」と「1人あたり」、同じ値段の人数を縦に結合（夏 1〜2人 ¥16,000・冬 1〜3人 ¥20,000、+3,500/人）。**12/25 に開くと夏のタブで開く**。見出しは #22a57f 14px 700（白地 3.11:1）。
- **日付の段（CHILLNN）**：全画面の面（中身 640px）にプラン・人数（大人1名）・日付(日帰り) の行、下に貼り付く合計 ¥0 と「予約を進める」133×48（押せない間 #8e918f on #c8ccc9＝1.96:1）、段の輪 1/4。日付は下から出る1か月の暦、升 50×64 に ○／× だけ（× #8e918f 3.18:1）。値段は無いのに注は「料金は…お部屋の最低価格です」。今日は ×（当日は電話）、火・水は ×、12/30（水）は ○、1月 23日・2月 21日・3月と4月は全部 ×（プラン名「2月末まで受付」、› は押せる）。月送り 608〜765ms。
- **時間帯の段**：日を押すと面に「時間帯 未選択（必須）」が増える。時間帯は「オプション」（貸切サウナ基本料金）で、毎日 季節×平日休日×3部＝12枚のカードを並べ、売らない枠（季節違い・曜日違い・埋まり）を全部「満枠」の同じ灰色に。12/26 は9枚が満枠で、押せる3枚は 10〜12枚目（13:00 の ＋ が PC で y=2,119px）。＋ 36×36 → 654〜709ms で合計 ¥22,000、2枠で ¥44,000。データの冬・休日の第一部は名前 10:00~12:30・startAt 12:00 endAt 13:00。
- **○の中身**：12/26 は3部、12/30 は1部、1/7（木）は1部、1/11・2/23 は3部。暦はどれも同じ ○。
- **人数と合計**：大人の select 1〜6 だけ（子ども0）。値段は団体あたり（GROUP）で、4名でも合計 ¥22,000（公式の表は ¥25,500）。4人目からの 3,500円は枠の「詳細」の文で「当日現地」と言うだけ。
- **選んだ枠の見え方**：PC は「貸切サウナ基本料金 / 【ウィンターシーズン】11月1日から［休日］13:00~15:30｜…（3名まで同一料金） × 1」、SP は「【ウィン… ×1」で時刻が切れる。内訳は「滞在日」と「時間帯 ¥22,000」で時刻なし。
- **オプション（2/4）**：BBQ ¥0~（文は現地 2,000円）、釜炊きお米 3〜6合 ¥2,800〜4,600、お肉 ¥3,500／海鮮 ¥2,500（「1週間前予約」「2人前以上」、前日の 12/26 でも 2〜6 を選べる）、ヴィヒタ ¥3,300（2本まで）。
- **予約前の不安**：取り消しは 5〜7日前 20%・2〜4日前 30%・前日 50%・当日 100%（API cancelPolicy beforeDays 8/5/2/1/0）。公式 FAQ・プランの文・API はそろうが、予約の面と時間帯の段に0語、施設の欄は3段と「…」。窓口は時刻で3つ（基本 web・前日18時から LINE・当日は電話、「予約サイトでは×でも当日に限り空きがあることも」）。公式と CHILLNN で、休み（不定休／火水）・支払い（現金可／レンタル品は不可）・時刻（/info/ 10:00~18:30、プランのページ 15:00~24:00・~10:30）・子ども（歓迎／キッズポリシー 0〜6歳 4,000円）が食い違う。
- **データ**：公式は JSON-LD 0（h1 は2つ目の章）。CHILLNN は LodgingBusiness。セッションの部屋は「ダミー　蒸イベント用 ②」、checkInOutPolicy 15:00/24:00/10:30 は宿の既定のまま。日・枠・人数を押すたび GraphQL の mutation でサーバーのセッションを書き換える。
- **見た目・動き**：地 #f3f3f2・字 #211815（15.68:1）・帯 #251c19・緑 #22a57f／#5ec4a6、ご利用案内の章だけ #eeebe2。秀英角ゴシック銀 B（本文 PC 16px・字間 .06em・行間 1.75、SP 13.5px・注 11.4px）、数字は TikTok Sans。btn_move（rotate .5deg ↔ -1.2deg の2コマ）と GSAP の steps(1)・steps(2) で紙芝居の揺れ、Lenis lerp .12、reduce は CSS で全部 1ms。CHILLNN に移ると地は白・書体は Noto Sans JP／system-ui・ボタンは黒。
- **重さ（PC / SP）**：公式トップ 15.43 / 14.30MB（JPEG 6.2MB・墨の飛沫の GIF 2.4MB・地図2種）、CHILLNN 施設 12.69 / 12.67MB、プランの一覧 9.84MB、プラン 11.45MB、詳細 4.86 / 4.82MB。CHILLNN はどのページでも vendor-reservation.js 6,625KB と Google Fonts の CSS 784KB。

### カップヌードルミュージアム 横浜（https://www.cupnoodles-museum.jp/ja/yokohama/ ・2026-12-29・手作り体験「チキンラーメンファクトリー」の回の予約〔1日8回・各回48人・所要70分・2人1組〕。公式は WordPress の独自テーマ、予約は同じドメインの Vue 2 の SPA /reservation/yokohama/ と JSON の API）
条件：ログインなしの日時の段（STEP.1）と、回を押した後の「予約にはユーザーアカウントが必要です」の画面まで。人数の段は reservation.js の文と決まりから読んだ。この日（12/29）は年末年始の休館の初日。総合プロデュースは佐藤可士和（公式のコンセプトのページ）。事例集の掲載は確かめられなかった。

- **入口**：検索欄は無い。トップの体験のカードの赤い「予約方法」120×39（14px・600・角 0）→ 詳細の #eee の箱の「予約する」120×39 → 予約の画面、の3手。予約の画面の頭は段の帯 140×75×4（今の段だけ赤 #ff0000 の地）と「新規予約」36px・字間 .1em。
- **日×回の表**：行＝日（過ぎた日は消し、明日 12/30 から 3/31 まで 92行）、列＝回（10:15〜16:15 の8回）。升 146×50 に残席の数そのもの（18px・受付中は赤、満席は #979797 の「0」、受付前は空白、開催なしは「-」、学校の申込で埋まった回は「✕」）。休館日は8升を結んで「休 館 日」、行の頭 146×50 を #979797・白の字。4か月の行は高さ 50vh（PC 449px・中身 4,724px）の箱に積み、月の札は箱の中の位置へ飛ぶだけ（46〜87ms・通信 0）。
- **在庫の単位**：1回48人＝調理台24組の2人1組。受付中 552回の残席はすべて偶数（奇数 0）。満席 86回、残り10未満 20回（class は付くのに色は同じ赤、違いはホバーの地 #ffe4e4 だけ）。8回とも0の日は 1/3・1/4・1/10。
- **鮮度**：月の札の右に「2026年12月29日(火) 10:10 時点」と 120×34 の「再読み込み」（#d8d8d8・12px・600）。押すと 1.5秒で4か月ぶん 286KB を取り直す。
- **SP**：8列をやめ、日の帯の下に回を1行ずつ（348×38・「10:15 〜 11:25」14px と残席 18px）。月は select（348×31・16px）。4か月の全部の回が 421px の箱の中で中身 26,405px。本文 12px。
- **回を押した後**：72ms で /new/ へ。頭に「日時 : 2027年01月06日(水) 16:15 〜 17:25」を 28px 級で復唱し、「日付を選択しなおす」の枠のボタン、会場、そこからアカウントの登録（メール）とログイン。
- **人数（JS）**：中学生以上 1,200円・小学4〜6年 600円・小学1〜3年 600円・車いす・障がい者手帳。上限は min(残席, 20)、車いすは min(残席, wheelchair_rest＝各回4)。1人は不可（TOTAL_ONE）、小学1〜3年は中学生以上と同数以下、1人3件まで。エラーの文に数を差し込む（「合計 %VALUE% 人以内としてください」）。料金は当日3階の受付で払う。
- **受付の窓と取り消し**：「体験を希望される日の3カ月前の同日10:00から前日18:00まで」＋例外2つ（同日が休館日→翌開館日、同日が無い月→翌月最初の開館日、FAQ に例「7/31 → 5月の最初の開館日」）。同じ言い回しが詳細・予約の画面・FAQ の3か所。変更・取り消しはシステムで当日9:00まで、電話で前日18:00まで。キャンセル待ちは無く、出た空きは当日受付へ。取り消し料の言葉は無い。
- **本日の状況**：詳細に /api/json/congestion.json から回ごとの4段（空席あり・残りわずか・満席・終了、パークは 入場可能・満員）。休館日は欄ごと消え、頭の帯が「本日は休館日です」（赤の全幅 50px・20px・600）。この日の JSON は休館日なのに8回とも FREE。
- **データ**：JSON-LD は5ページとも0。/api/calendar/?store_id=1 は month が 12・1・2 は数、3 だけ "3"。押せる升は href も tabindex も無い a（466＋20個）で Tab で届かない。JS に「所要時間 : 90分」の古い文（画面は 70分）。
- **見た目・動き**：黒・白・名前の色 red（app.css 51・reservation.css 43）と灰の4段 #4a4a4a・#979797・#d8d8d8・#eee、淡い赤 #ffe4e4、土曜 #4a90e2。赤は空き・注記・日祝・ボタンの地を兼ねる（白地 4.00:1）。書体は端末（SF Pro JP → ヒラギノ角ゴ）で Web フォントは FontAwesome だけ。html の font-size を 640px で 12px → 1320px で 18px に伸ばし rem で決める。題 36px・400・字間 .1em。transition は .1s cubic-bezier(.55,.085,.68,.53)、keyframes は fa-spin だけ、reduced-motion 0。
- **重さ（PC / SP）**：トップ 3.52 / 2.96MB（建物の写真 1,158KB）、料金 1.01MB、詳細 7.08 / 7.26MB（YouTube の iframe 4,622KB）、予約 2.16MB（reservation.js 700KB・ando_momofuku3.png 693KB・API 286KB）、FAQ 1.05MB。どのページにも googletagmanager.com 1,628KB が足される（measure.js の合計には入らない）。

### TOKYO NODE（https://www.tokyonode.jp/ ・2027-01-02・虎ノ門ヒルズの展覧会「ヨシロットン展 彼方との交信／BEYOND EARTH」〔2026-10-30〜2027-01-11〕の時間指定入場。公式は Webflow、展覧会の特設サイト /sp/yoshirotten/〔GSAP・ScrollTrigger・Lenis〕、日時指定の券は森ビルの券の画面 www.hills-ticket.com/TN/order/…〔Next.js〕）
条件：有料の入場券はローチケと Klook（外部）で、自社の画面で売るのは屋上「ビヨンドアースガーデン」の無料の日時指定券だけ。2027-01-04（月）18:30・一般4枚まで選び、「お客様情報の入力へ」は押していない。事例集の掲載は確かめられなかった。

- **オープン状況**：特設サイトの KV の直下に「● 本日 （1/2 Sat.）」「● 明日の予定 （1/3 Sun.）」、その下に場所ごとの行（PC 585×66・#16121d・行の間 4px、SP 280×97〜109）×3：名前（10.9px、SP 10px）・状態の札（OPEN #ff4f00／CLOSED #545454、49×19・角 11px）・「営業時間 10:00 — 18:00　最終 17:30」（15.2px poppins 500）。CLOSED の行は時刻を隠す。この日は展覧会 OPEN・屋上の昼の展示 OPEN（10:00—17:00 最終16:30）・屋上の夜の庭 CLOSED。下に「今後の開館予定はこちら」（PDF）。
- **開館の値の出どころ**：Google スプレッドシートの gviz を script で読む（列 A〜M・10秒で打ち切り）。今日は Intl.DateTimeFormat の timeZone Asia/Tokyo で決め、その行と次の行を出す。status が UNDECIDED の日は日ごと hidden、読めなければ章ごと hidden、読んでいる間は aria-busy。
- **3段の開閉**：入場日 → 入場時間 → チケット枚数を1枚の画面に。段の見出し（h1、PC 21px・SP 18px・太さ 656）はまだの段 #ccc、開いた段 #171917、選び終えると太さ 457 で選んだ値（「2027年01月04日(月)」「18:30 - 19:00」）に替わる。中身は opacity・max-height の .3s。URL は替わらない。日を押して 122〜152ms、枠を押して 84〜94ms で次の段が開き、通信は増えない。
- **暦**：PC 2か月を横（2つ目は margin-left 14px）、SP 1か月（2つ目を display:none）。升は正方形（PC 35.6px・SP 51px、数字 13px）で、線は box-shadow 5本の #ededed。見た目は5つ：空き（白・#171917）、残りわずか（数字の下に幅4px・高さ3px の赤 #f04137 の三角）、売り切れ（#bfbfbf に幅27px の斜線 rotate(135deg)）、受付なし（#ccc）、空白（#f7f7f7）。選んだ日は #171917 に白。凡例は「Sold out」「Close」の2つ。1月は 4〜8・10・11日だけ空き（9日 土 は受付なし、12日以降は会期の外）。月送りの矢印は使えないと visibility:hidden。
- **枠**：17:30〜21:30 を30分ずつ8枠。札 515×90（SP 358×90）・padding 30・線 1px #e6e6e6・角 6px、選ぶと線が #171917、売り切れは #f7f7f7 の地に #ccc。中身は隠した radio（value="2027-01-04T18:30:00+09:00"）。
- **枚数**：「チケットの枚数を選択してください。」「4枚まで選択可能です。」の4が ＋ を押すたびに 3・2・1・0 と減る。数の入れ物 115×39・線 1px #bfbfbf・角 20px・18px、− は0で、＋ は4で押せない（rgba(16,16,16,.3)）。
- **右の箱**：PC 300px・#f7f7f7・角 6px・padding 24、sticky ではなく右の列の頭。券の名前（15px・字間 2px）→ 日時 → 「一般 4枚 0円」→ 合計（16px・太）→「お客様情報の入力へ」252×40（0枚の間は #ededed／#ccc で押せず、1枚から #171917）。SP は枚数の段の下に置くだけで固定しない。
- **予約前の不安**：無料の券は「予約した時間枠の開始1分前まで」取り消し・日時の変更ができる（注意の長文の■と、暦の上の赤い箱 rgba(240,65,55,.1) の1行目）。有料の券は「ご購入後のキャンセル・払い戻し・券種や曜日変更は一切いたしかねます」で、券のページの下の注意事項と FAQ の1問目だけ。天気で屋上が閉まったら払い戻さず、会期中の未使用券で後日入れる。注意の長文（■の見出し9つ）が暦の上にあり、暦は PC で y=2,418px。
- **料金（有料・外部で売る）**：平日／土日祝の2列×4区分（一般 2,200／2,500円・大学生 1,800／2,000円・高校生/中学生 1,300／1,500円・小学生 600／800円）、プレミアム 15,000円・限定1,000枚。当日券なし。
- **一覧**：公式のイベント一覧は 1px #1e1e1e の線の格子。PICKUP 2件（左の画像 720px＋右に「開催中」の黒い札・題・丸い札・会期・「チケット購入はこちら」）、MORE は PC 5列・タブレット 3列・SP 2列で、割り切れない分を斜線の空の升（elastic_item）で埋める。並べ替え・絞り込み・日付は無い。状態の札は HTML では「終了」で JS が書き換える。
- **予約の入口**：特設サイトの右下 3rem に固定の橙の丸い札「チケット購入はこちら」239×46（SP は下の真ん中 220×42）。ホバーで橙の面を .8・blur(.2rem)、矢印が右へ抜けて左から次が入る（.4s）。
- **データ**：JSON-LD は5ページとも0。券の画面は noindex、翻訳は WOVN（4言語）、公式は shutto 翻訳。
- **見た目・動き**：特設は #09030d・#eaeaea・#ff4f00 の3色（変数 --col-orange が var() で44回）、字は MB101（モリサワ）と poppins、--font-rem: calc(3px + .546875vw) に倍率。出てくる動きは GSAP の .6s・power2.out・.16s ずつ・start "top 85%"・y 3rem（画像 4rem）。Lenis は lerp .08・respectReducedMotion:false。prefers-reduced-motion は3つの画面の CSS で0か所。券の画面は白・#171917・#f04137、書体は端末、太さ 457・656。コントラスト：OPEN の札 #eaeaea／#ff4f00 2.74:1、まだの段の見出し #ccc／#fff 1.61:1。
- **重さ（PC / SP）**：トップ 28.82 / 22.34MB（YouTube 約17.4MB）、イベント一覧 7.78 / 7.94MB、特設 6.26 / 6.43MB（woff2 2,809KB・Google マップ）、券の画面 4.87 / 4.84MB（JS 4,048KB、chunk 1本 2,636KB、GMO の token.js を最初から）、券のページ 3.07 / 3.03MB（woff2 2,366KB）。

## 真似る型
（見本：TOKYO NODE・カップヌードルミュージアム 横浜・蒸 -五箇サウナ-・Rijksmuseum・JUNGLIA OKINAWA・Othership・チームラボプラネッツ・Lost Shore Surf Resort・東京スカイツリー・はとバス・SHIBUYA SKY・地中美術館・アンネ・フランクの家・Sky Lagoon・GoBoat・LAAX・Flight Club。2つ以上で同じだったことを先に、1つだけの型は出典を添えて書く。）

1. **枠は時刻順に全部並べ、満員・過ぎた枠も消さずに残す。** 1日なら時刻の行（Othership：23行・行の間 117px／プラネッツ：26行・492×55）、1週間を見せるなら行＝時刻・列＝7日の升（Lost Shore：1時間 45px・升 40×40）。満員・過ぎた枠の文字は 4.5:1 以上にする（プラネッツ #e0e0e0＝1.32:1、Lost Shore の opacity .5 で白字 1.62〜1.85:1 は直す）。
2. **在庫が場所で分かれるなら、場所ごとに別の行・別の升にする。** Othership：Sauna 1〜6 を別の行／Lost Shore：Reef Left・Reef Right・教室を別の升（423px、頭の帯に名前と色）。日付より先に場所を選ばせる形もある（Othership の店）。SP は升を幅に収めて場所をタブで替える（Lost Shore の横 2,531px は反面教師）。
3. **残りは数で。** Othership 全行「56/60 Open」、Lost Shore 升の中に残りの数、プラネッツは一部の行だけ「残り28枚」。東京スカイツリーは API に数があるのに ○（31以上）と △（1〜30）に丸め、凡例も無い（反面教師）。作るときは全部の枠に数を出し、少ない枠は色と言葉を替え、境目を数で凡例に書く（Lost Shore の availability は定員との比で、同じ4が緑と赤）。
4. **人数は「残りの下限」として枠を絞る。** Lost Shore：At least 1〜N entries left。作るときは人数の欄からそのまま下限にし、足りない枠は押せなくして理由を出す。
5. **枠を選んだら、その場で券種ごとの単価と数量、上限は残りの数。合計もそこで出す。** Lost Shore：モーダルに ADULT £70／CHILD £60、上限は残り10を共有（合計は無い）／プラネッツ：次の画面で「単価 x 枚数」と合計。Othership は1予約1人で値段が別ページ（反面教師）。
6. **取り消しの期限は、枠の日時から日付に直して合計のすぐ下に。** 3つとも枠の画面に無い（Othership：規約の12時間前／プラネッツ：入場2時間前・3回はヘルプだけ／Lost Shore：7日は PDF の 2.3 だけ）。
7. **段・種類の色で升を塗るなら、説明のページも同じ色と同じ列にそろえる。** Lost Shore：12色のチップ・9つの波を Wave height・Suitable for・From £ の同じ並び。色の数は増やしすぎない（12色に似た色の組が3つ）。升の中にも段の短い名前を入れる。
8. **日付で値段が変わるなら、日を選ぶ前に升に最安値を出す。時刻で変わるなら行ごとに値段。**（プラネッツ：升に「4,400~」、5,200→4,400円の5段／東京スカイツリー：升 92×64 に「¥2,800」、大人は5段、回廊つきは常に +1,200・こどもは半額で、升は大人1種で足りる。Othership の Off peak $46 は時間割に出ず反面教師）
9. **時間指定の無い上の券は、枠の表の頭に1行で。**（プラネッツ：プレミアムパス 08:00 - 21:00・12,000円）
10. **当日の困りごと（足元・年齢・泳力・水温）は申し込みのそばで確認にし、数字は1か所に決める。**（プラネッツ：7項目の同意、全部入れるまでボタン opacity .2／Lost Shore：7歳以上・25m・冬の 7℃・4℃・2℃ が3か所で食い違う）
11. **受付の開き方と週の送り方を、枠のそばに書く。**（Othership：開始の14日前の同時刻・画面に無い／プラネッツ：月ごとに販売／Lost Shore：8週先までの週のメニュー。週は URL に残らない）
12. **体のくせで選ぶもの（左右・利き足）は、升の横に小さな表で。**（Lost Shore：「Lefts or Rights?」 Regular／Goofy × Forehand／Backhand の 2×2）
13. **日→種類→枠→人数を1ページの縦の段にし、選ぶと次の段の頭へ送る。選んだ内容は貼り付く面に。閉じた段の見出しには選んだ値を書く。**（東京スカイツリー：日で scrollY 652、枠で 1,683、右の面 360×242。SP は閉じた見出しが「日付を選択」のままで反面教師）
14. **混みぐあいの升は、人形の数と色の2つで段を重ねる。**（東京スカイツリーの混雑予想：曜日×時刻の升に 1・2・3・5・7人、地は同じ色の10%。日本語以外のページは灰5段でも読める）。作るときは予約の枠の升にも同じ段を小さく重ねる（本家は別のサイト）。

15. **出発日で値段と残りが替わるツアーは、1か月の升に「大人1名の値段」と「状態の札」を2段で積み、平日と土日祝の2つの値段をそのまま升の数字にする。**（はとバス：升 107×141、値段 13px 700、札 86×20 の3色、今日は升ごと灰で「受付終了」、運休は「-」）。作るときは札の残りを全部の日に数で出し（はとバスは 1〜9 だけ）、凡例を暦の上に1行で。
16. **人数で催行するツアーは、届いた日に「催行確定」を升の頭に出し、届いていない日は「あと◯名で催行」を。**（はとバス：募集型の升に「催行確定」13px 700 #e60021・「催行中止」は升ごと灰。あと何名かは出ない）。
17. **行程は時刻つきの縦の列で、降りて歩く長さ（散策／40分）・車窓・入場料込みの所を書き分ける。**（はとバス：10:10発 → … → 16:40着予定、入場料込みは赤・緑の字）。
18. **人数は「席の数」で聞く（3歳以上は1席）。出発日は「から」「まで」の範囲で。**（はとバス：空席 1席〜12席、出発日 161×40 が2つ）。作るときは範囲と席の数を一覧の頭に書き戻し、カードに範囲の日ごとの値段と残りと合計を出す。

19. **時刻の境目で値段が替わる入場は、境目で券を2つに分け、券のカードに単価と境目の理由を書く。高い側の枠には日の入などの時刻の線を引く。**（SHIBUYA SKY：〜14:59 2,700円／15:00〜 3,400円、選ぶと写真が夜景に。15:00〜 は10日先まで売り切れ。理由の日の入 16:35 はトップにだけ）。作るときは安い側から先に勧めず、売り切れの券もカードに「売り切れ」で残す。
20. **施設の事情（屋上・屋外の閉鎖）で替わる取り消しの決まりは、ふつうの締めと同じ箱で、買う1ページの中に。**（SHIBUYA SKY：前日まで無料・当日不可・入場時刻に屋上閉鎖なら当日中は無料、人数の段の下）。作るときは選んだ日から締めの日付を計算し、閉鎖の条件（風速など）を数で書き、今日の開閉はトップの入口に出す。
21. **受付の範囲の空きを1回で読み、日・券・枠・人数の操作は通信なしでその場で替える。**（SHIBUYA SKY：/calendar 1回で102日、操作の API 0本・＋ の反応 44〜61ms）。逆の例ははとバス・プラネッツ（規則26）。

22. **受付前の月は升を出さず、開く日時を1文で言う。日時はデータから、文の決まり（「2か月前の第二金曜」）と式を突き合わせる。**（地中美術館：「この月のチケットは販売開始前です。2026年12月11日（金）10:00 販売開始予定です。」、API の sale_start_at。式の予備は1日が土曜の月に1週ずれる）。作るときは受付前の月に休館の日もまとめて言う（本家の2月は全日休館なのに販売開始だけ）。
23. **時刻で定員のある施設を、施設の一覧の段で札にして分ける。**（地中美術館：17行のうち6行に［時間毎定員あり］18px）。作るときは札に1枠の定員（「1枠8名まで」）を入れる。
24. **完売したら窓口でも買えないことを、入口のボタンのすぐ下に書く。**（地中美術館：「※オンラインチケット完売時は、当日の窓口販売もありません」PC y=431、ボタン y=397 の下）。オンラインと窓口の値段は同じ行に並べる（2,500円／2,800円）。

25. **毎週決まった曜日・時刻に「◯週間後の1週間」を開く受付は、その1文を暦の頭に置き、受付前の升に開く日時を入れる。**（アンネ・フランクの家：火曜 10:00 CET に6週間後の月〜日。文は公式の2ページだけで、券の店の暦は「Not yet available」の黒い升だけ）。作るときは「1/11〜1/17 は 12/1（火）10:00 に開く」を升か凡例に。夏時間で書き方（CET／CEST）が替わるなら季節に合わせる。地中美術館の「◯月◯日 10:00 販売開始予定」（型22）の週ごと版。
26. **暦の升は「過ぎた日・空き・売り切れ・受付前」を4つの見た目にし、凡例を暦の真下に。**（アンネ・フランクの家：opacity .3＋取り消し線／白／赤 .35／黒 .65 に白字、凡例2つは真下）。地中美術館・Concertgebouw のように過ぎた日を売り切れと同じにしない（規則38）。空きと過ぎた日も凡例に入れる（本家は2つだけ）。
27. **残りの数は出し、多いときは上限で丸める（「50+」）。**（アンネ・フランクの家：23・44・42 は数、50 以上は「50+」）。○△ に丸める東京スカイツリー・SHIBUYA SKY より、少ない所が細かく読める。
28. **人数を先に決めて、入れない枠を押せなくするなら、売り切れと見た目を分けて理由を枠の中に。**（アンネ・フランクの家：残り1の枠は2名だと押せないが、売り切れと同じ灰で理由なし）。作るときは「残り1・2名は不可」。
29. **返金なし・変更なしは、買うボタンのすぐ下の1行と、かごの合計の下の両方に。**（アンネ・フランクの家：Choose の Buy Tickets の 142px 下にはあるが、券の店に直接来ると0語）。

30. **時刻の行の右端で、枠の状態を言葉で言い分ける。人数より少ない枠は、売り切れとも売っている枠とも別の見た目に。**（Sky Lagoon：値段／「2 available」／取り消し線＋Sold Out／「Online booking is too close to departure time」。アンネ・フランクの家は人数より少ない枠が売り切れと同じ灰、Sky Lagoon は売っている枠と同じ白で押しても選ばれない。どちらも理由が無い）。作るときは「2名分だけ・人数を減らすと選べます」と書き、押せない見た目にする（規則34）。
31. **上位の券は、途中の1段で「選んだ人数の差額の合計」で勧め、断るボタンを同じ段に。**（Sky Lagoon：「UPGRADE FOR $50.26」＝大人2名 × 3,000 ISK、Upgrade と No Thanks）。作るときは1名の差額も添え、日で差額が替わる（Sky Lagoon は 3,000 と 4,500）なら選んだ日の値で。
32. **券の違いは1枚の比べる表で、最後の行に大人と子どもの値段。**（Sky Lagoon：9行×2列の丸の ✓／×、Prices From）。一覧のカードは「FROM … / ADULT」「/ YOUTH」の2行で単位を言う。
33. **体験の順番は、段ごとに地の色を替えた開閉で縦に積む。**（Sky Lagoon：7段 920×75、#c1c3b2 → #cca36e → #dbd5cd → #70744e → #f3f3f3 → #333334 → #fff、番号の輪、.5s ease-in）。字と地の比は段ごとに確かめる（#353536 on #cca36e 5.27・白 on #70744e 4.89）。
34. **時刻の画面の頭に前後の日の矢印。暦に戻らずに日を替える。**（Sky Lagoon：← 12 December →、1回 344KB の API）。作るときは受付の範囲の空きを先に持ち、矢印の反応を通信なしに（型21）。

35. **物を借りる予約は、人数でなく台・艘の数と1台の定員を聞き、上限も書く。値段は1台あたり。**（GoBoat：「1 boat」と「Room for up to 8 people」、上限は API に 6・2 とあるのに画面に無い）。作るときは数を増やすと定員の行も「16 people」に替え、上限で ＋ が止まったら次の手（窓口・問い合わせ）を1行で。
36. **時間を選ばせる札の2行目に、その長さの最安値「From」。**（GoBoat：1 hour From £59 … 5 hours From £219）。台の数を増やしたら From も掛けた値に替える（GoBoat は替えない）。
37. **時刻で値段が替わる升は、値段の段の見出し（点線と値段）で面を区切り、升には時刻だけ。**（GoBoat：£99・£179・£229 の3つの面）。作るときは見出しに段の理由（朝・昼・夕、日の入の後）と、選んだ台の数・長さを掛けた合計を書く。
38. **残りが少ない枠の札は、境の数を設定で持ち、升の上に出す。札の場所はどの升にも空けて行の高さをそろえる。**（GoBoat：lowAvailabilityAlertThreshold 1 で「1 left」赤 14px。札のある升だけ下がり、行がそろわない）。
39. **暦の日の数字の下に、空きの割合の細い帯（12×4px）を3色で。境の数と凡例を暦の真下に。**（GoBoat：<30 橙・<60 黄・以上 緑、凡例なし。Pod の12月は全部 81.8 以上で差が出なかった）。境は題材の混み方に合わせ、全部の日が同じ色になる境にしない。
40. **合計の面は最初の画面から同じ場所に貼り、値の欄を「-」で待たせて1行ずつ埋める。紙の券の形（切り込み・点線）にする。**（GoBoat：乗船券の形の面、Extras の段で出航〜帰着の時刻まで入る）。
41. **追加の品を選ばせる前に枠を押さえ、残り時間を合計の面に秒で出す。押さえが始まることは、押させる前のボタンの真上に1行で。**（GoBoat：Extras に入ると10分の押さえと時計。前の段の Next の上には何も無い）。

42. **日ごとに値段が替わる券は、暦の升に「選んだ人数・年齢・長さの合計」を出し、人を足すたびに全部の升を替える。単位の行も人数で替える。**（LAAX：大人1の 12/19 は 74、大人2の午後券は 130。単位の行は「for 1 day」のままで反面教師）。型8（升に大人1名の最安）は人数を選ぶ前の形、こちらは人数を選んだ後の形。
43. **その日の値段が「安いか高いか」を、同じ券の値段の幅の中の位置で言う。言葉3段（安め・ふつう・高め）と細い帯の印、境の値を数で。**（LAAX：60px の3段の帯、境 20%・80%、1日券は 73.00／113.50）。作るときは境を今季の値段から取り、全部の段が出る境にする（LAAX は上の境 113.50 が今季の最高 97.00 より上で「高め」が出ない）。
44. **値段の札から、その日の券の過去30日の値段の推移と、上がる理由2つを開ける。**（LAAX：55.50 → 72.00 の棒31本、「the closer the usage date gets」「the higher the expected or realized demand」、「The earlier you book, the lower the price.」）。作るときは軸を値の幅で取り、上がった額を数で書く（LAAX は軸 0〜80 で差が見えない）。
45. **続けて使う日数の券は、範囲の両隣の升に「1日延ばすと足される額」の札。**（LAAX：12/19〜21・大人2の 474.00 に +93・+181、凡例「Additional day」）。終わりを選ぶ前は合計を「—」に、札は足す額だけにそろえる（LAAX は始まりだけのとき前の範囲の 127.50 と、合計の値に「+」を付けた札）。
46. **入口に今日の運行を数で：開く時刻と残り時間・動く線の数・雪。線ごとに「◯月◯日から」。**（LAAX：Opens at 08:30.・In 6 h 20 min・9・40 cm・0 cm、Fuorcla – Vorab Opens 18 December 2026）。
47. **店の入口に、今日・1名を入れた即買いの箱を置き、合計と次へを最初から出す。**（LAAX：Tue, Dec 8, 2026 ／ 1 adult ／ Edit ／ CHF 72.00 ／ Next）。

48. **場所（店・レーン）を何か所も持つ体験は、店を1つ選ばせても同じ町の店を全部、行にして空きを並べる。選んだ店を先頭に。**（Flight Club：Shoreditch を選ぶと4店の行。飲食の Dishoom の13店の行〔restaurant 型12〕と同じ考え）。行はどれも頼んだ時刻を真ん中に寄せて開く（Dishoom は 08:00 から始まる）。
49. **時刻の札1枚に、借りる長さの札を縦に2つ積み、1人あたりの値段を添える。空かない長さは消さず薄く残す。**（Flight Club：「90 mins / £14pp」「60 mins / £10pp」78×48、opacity .4）。作るときは「空きなし」と言葉も添える（薄さだけでは理由がわからない）。
50. **暦の日を値段の段（安い日・ふつうの日）の色で塗り、凡例を月名の下に。値段そのものは時刻の札に。**（Flight Club：Off-Peak #892650／Standard #327295。日ごとの値段を升に書く LAAX の型42 と違い、段が2つなら色で足りる）。凡例に段ごとの「◯円から」を書く。
51. **頼んだ時刻の前後2時間に空きが無ければ1行で言い、いちばん近い時刻から札を並べる。それでも無ければ系列のほかの店へ回す。**（Flight Club：「No availability within 2hrs …」の帯と 21:30 からの札、姉妹の Electric Shuffle の窓）。回すときは窓でふさがず、行の下に並べる。
52. **人数の下限が曜日・時刻・月で替わるなら、理由の文に日付を入れて店ごとの行に出す。**（Flight Club：「… at least 6 on 15 December」）。作るときは、日と人数を選んだ時点で欄の下に出し、下限より少ない人数ではその時刻の札を押せなくする（本家は探した後に言う）。
53. **探すボタンのすぐ下に、決まりの窓への1行を置き、取り消し・支払い・遅刻を数行に。**（Flight Club：「Before you book, here's a few things to know.」→ 9行、48時間前・現金不可）。窓に入れた決まりは、札を選んだ後の合計の下にも日時に直して出す。

54. **値段が日で変わらない入場券は、暦を「売っている／売っていない」の2値にし、日で替わる「並ぶ券」は次の一覧で。**（JUNGLIA：24日分で値段は同じ、升 103.7×64 に日付と ○×、日で替わるのは券の数 17〜30）。値段が日で変わるなら型8・42。
55. **時間枠は一覧のカードから窓で先に見せ、窓で選んだ枠を詳細の選択へ持っていく。窓の題に「後から選べる」と書く。**（JUNGLIA：「予約可能時間を見る」→「予約可能時間（後から選択可）」の窓 → 「詳細を見る」で select にその枠）。詳細の側でも残りの印を同じ決まりで出す（JUNGLIA は詳細の select に数が無い）。
56. **カートが在庫を押さえないなら、そう書く。押さえるなら押す前に書く（型41）。**（JUNGLIA：「カートに入れた時点では商品は確保されません。購入完了画面が表示された時点で確保」）。

- **（Rijksmuseum）日を押すまで次へのボタンを弱い色で開き、押すと強い色に。** 今日と最初の枠を選んだ状態で開いても Continue は白、日を押すと #CC4C28。作るときは弱い間に足りないものを1行で言う。
- **（Rijksmuseum）値段が年で替わるなら、券の行の値段を選んだ日で替える。** 本家は券の名前に「From €25」を書き込み、2027年の €26,50 は展示のページの箱と FAQ だけ。

57. **予約の入口を、貼り付く1本の帯に「料金表」と「ご予約」の2つだけ置き、押すと帯がそのまま窓になる。天気で替わる施設は、帯に今日の気温と天気に合わせた一言を。**（蒸：574×54・#251c19・札 90×34、weatherapi.com の5つの天気に「今日も／雨でも／雪でもサウナ日和」）。作るときは雨の日の中止と返金の決まりへ、その一言からつなぐ。
58. **季節で時間と値段が替わる貸切は、季節のタブ×平日・休日×人数の表に「1枠の合計」と「1人あたり」を並べ、同じ値段の人数はセルを結合する。タブは今日の季節で開く。**（蒸：夏 1〜2人・冬 1〜3人を結合。本家は12月に夏のタブで開く）。
59. **日を選んだら、その日に売る枠だけを時間帯の段に並べ、＋でその場の合計を替える。続けて2枠を選べるなら枠ごとに行を分ける。**（蒸〔CHILLNN〕：＋ 36×36・654〜709ms・¥22,000 → ¥44,000。本家は季節違いの9枚も「満枠」で並べる）。暦の升には空いている部の数（「3部」「1部」）。
60. **「◯名まで同じ値段、◯人目から +◯円」の貸切は、人数を選んだら超えた分を合計に足し、今払う額と当日の額を分けて出す。**（蒸の弱点：4名でも合計 ¥22,000、公式の表は ¥25,500）。
61. **受付の窓口が時刻で替わる（web・前日◯時から LINE・当日は電話）なら、予約のページの頭と、暦の × の日の両方に書く。**（蒸：プランの文の頭だけ）。

62. **日×回の表の升に、残席の数をそのまま置き、満席・受付前・開催なし・休みを升の形で分ける。何か月ぶんも1つの箱に積むなら、月の札は箱の中の位置へ飛ぶだけにする。**（カップヌードルミュージアム：92行×8回、升 146×50・18px、0＝灰・空白＝受付前・「-」＝開催なし・休館日は8升を結んで「休 館 日」、箱 50vh、札 46〜87ms・通信 0。型3と同じく数で出す）。ただし SP は全部の回を箱に入れず（421px に 26,405px は反面教師）、日を先に選ばせる。
63. **体験が組（2人1組・1艘・1レーン）で進むなら、在庫と人数の決まりをその単位で持つ。1人の申し込みを断るなら、その理由（ペアで作る）を表の上で言う。**（カップヌードルミュージアム：残席はいつも偶数・TOTAL_ONE「お1人でのお申し込みはできません。」は人数の段で初めて出る／GoBoat：1艘に8人まで／Flight Club：1レーン12人まで）。
64. **表の鮮度を「◯年◯月◯日 ◯:◯ 時点」と「再読み込み」で言う。**（カップヌードルミュージアム：月の札の右に時点と 120×34 のボタン、押すと 1.5秒で取り直し）。
65. **選んだ回は、次の画面の頭で大きく復唱し、すぐ下に選びなおす手を置く。アカウントの入口はその下。**（カップヌードルミュージアム：「2027年01月06日(水) 16:15 〜 17:25」28px 級＋「日付を選択しなおす」）。
66. **人数の上限は回ごとに残りから決め、車いすなど別に数える在庫は別の上限にする。エラーの文には通る数を差し込む。**（カップヌードルミュージアム：min(残席,20)・車いす min(残席,4)、「合計 %VALUE% 人以内としてください」）。
67. **天気や催しで開く場所が替わる施設は、予約の画面の前（詳細の頭）に「本日」と「明日の予定」を場所ごとに1行で出す。閉まる行は時刻を消し、未定の日は出さない。**（TOKYO NODE：OPEN #ff4f00／CLOSED #545454 の札・営業時間・最終入場の行×3、UNDECIDED の日は hidden。値は係が更新するスプレッドシートから Asia/Tokyo の今日で引き、読めなければ章ごと隠す。作るときは札の字を 13px 以上・4.5:1 以上にし、決める時刻〔「16時に決めます」〕を書く）
68. **日・枠・枚数は1枚の画面の段にし、選び終えた段の見出しを選んだ値に替える。**（TOKYO NODE の hills-ticket：「入場日」→「2027年01月04日(月)」、太さ 656→457、まだの段は #ccc。見出しを押せば開き直せる。作るときは、まだの段の見出しも 4.5:1 にする）
69. **暦の升に、空き・残りわずか・売り切れ・受付なし・空白の見た目を分け、凡例を暦の下に置く。**（TOKYO NODE：残りわずかは数字の下の赤い三角 4×3px、売り切れは斜線、受付なしは #ccc、空白は #f7f7f7。凡例は Sold out・Close の2つで、残りわずかの凡例は無い＝足す）
70. **1回に買える上限を先に数で言い、足すたびにその数を減らす。**（TOKYO NODE：「4枚まで選択可能です。」が 4→0、0で ＋ が止まる。Rijksmuseum は上限で黙って止まる＝反面教師）
71. **件数の少ない一覧の格子は、列の数で割り切れない分を空の升で埋めて、線の格子を崩さない。**（TOKYO NODE のイベント一覧：5・3・2列に合わせて斜線の升を足す）

## 反面教師
- 押せる回が href も tabindex も無い a で、キーボードで表に入れない（カップヌードルミュージアム：466＋20個）。升は button にし、日・時刻・残りを読み上げさせる。
- 空きの数字・注記・日曜祝日・お知らせを同じ赤 #ff0000 で塗る。残り10未満の class があるのに色が同じ（カップヌードルミュージアム）。
- 人数の決まり（1人不可・低学年は大人と組む）と取り消しの締めが、アカウントを作った後の段まで出ない。取り消し料の有無も書かない（カップヌードルミュージアム）。
- その日に売らない枠（季節違い・曜日違い）を「満枠」で並べ、本当に埋まった枠と同じ灰色。押せる枠が 10〜12枚目（蒸〔CHILLNN〕、12/26）。
- 暦の ○ が、3部空いた日も1部の日も同じ。注は「お部屋の最低価格」なのに升に値段なし（蒸）。
- SP で選んだ枠の行が「【ウィン… ×1」で切れ、時刻が見えない。内訳にも時刻なし、日帰りなのに「滞在日」（蒸）。
- 宿の予約エンジンの既定（チェックイン 15:00~24:00・キッズポリシー・歯ブラシとパジャマの設備）が日帰りのサウナのページに残る（蒸〔CHILLNN〕）。
- 詳細の URL を直接開くとエラー（JUNGLIA：/ticket/item/<ID>#detail → COMMON-ERROR-00014）。日付が画面の中だけにある。一覧の ?date_id=… と同じく詳細にも日を入れる。
- 一覧のカードの値段が大人の値段で、区分名が無い。子供の値段はカードに無い（JUNGLIA：¥6,930 だけ、頭に 12px の「区分ごとの価格は各チケットで」）。
- 券の暦に営業時間が無く、営業の暦に空きが無い。どちらも4か月先を持つのに別のサイト（JUNGLIA）。
- 10枚目で ＋ が黙って止まり、合計は貼り付かず SP では手元から見えない。取り消し・交通事情の払い戻し・90日の日付の変更が1Day の詳細に0語（JUNGLIA）。
- 金の主ボタンの白字 2.31:1、＋− に名前なし、券の店の自前 2.2MB に外のタグ 約8.5MB（JUNGLIA）。
- 空きの答えまで最大 23.7秒、待つ間は1行の文だけで骨組みなし（Flight Club、12/17・6人）。選んだ店の答えを先に出し、ほかの店は後から足す。待つ間は店の数だけ札の形の骨組みを。
- 人数の下限（12月は6人から）を探した後に4行とも言う。欄では2人から選べる（Flight Club）。
- 条件の入った URL を開いても探さない（Flight Club の ?venue=…&groupSize=…&date=…&time=…）。
- 5分刻みで1店1日145枚の札を横に送らせる（Flight Club）。同じ値段なら15分か30分で見せる。
- SP で合計の面が一番下（約3,300px 下）。札を押しても合計が画面の外（Flight Club）。SP は下に貼り付く1行の合計を。
- 枠の行にも詳細にも、値段・必要な券・取り消し期限が無い（Othership）。枠を選んだら、合計と「◯月◯日 ◯時まで無料」を同じ枠の中に出す。
- 安い時間帯の値段（Off peak $46、平日 7:00〜16:30）が時間割の枠に出ない（Othership）。対象の枠の値段に割引を自動で入れて見せる。
- 残り3席と59席が同じ見た目（Othership、14px 700 #474747）。残りが定員の2割以下なら色と言葉（「あと3席」）を替える。
- 共有した URL（`?activeDate=…&locations=…`）を直接開くと条件が外れ、今日の地域全体に戻る。店ページのボタンも店の ID を渡さない（Othership）。
- SP の週送りの矢印が 7×13px、ダイアログの題が閉じるボタンに重なる、タイムゾーン名をそのまま出す（Othership）。
- 62px の丸に原寸の写真（0.55〜1.03MB）を読み、日を替えるたび SP で +1.6MB（Othership）。
- 同じ店ページに電話番号が2つ（381-0172 と 381-1699）（Othership）。
- 返金不可・日時変更の締め（2時間前・3回）が、入場日時・時間枠・枚数の3画面に無い（プラネッツ）。選んだ枠から締めの時刻を計算し、合計のすぐ下に出す。
- 価格カレンダーの凡例に ○ が無く（△ × ■ の3つ）、PC では凡例がカレンダーの下（プラネッツ）。○ #6abadf 2.16:1・△ #e57571 2.95:1。
- 日を押すたびにページ全体を読み直し（約1.6秒）、URL は開くたびに替わる32桁で日付を持たない（プラネッツ）。
- 支払い方法の説明が展示ページとヘルプで食い違う（プラネッツ）。
- 展示ページの Event の startDate・endDate・住所が空文字（プラネッツ）。
- モーダルに合計・税・取り消しの条件が無く、活動の取り消し（7日）は空のページの先の11ページの PDF だけ。FAQ の取り消しは泊の規定（14日・28日）で、活動と取り違えやすい（Lost Shore）。
- 空きの色の境目が画面に無い定員との比で、同じ残り4が緑と赤になる（Lost Shore）。境目を数で決めて凡例に書くか、「4/20」と定員を添える。
- SP で升を横に 2,531px 並べ、最初の升も 399px で土日が切れる（Lost Shore）。7列を幅に収め、場所はタブで替える。
- 波の説明の Book now 8つが同じ一覧へ飛び、波を渡さない（Lost Shore）。
- 週の升のページで決済の SDK（Adyen 536KB）と会員・決済の CSS を読む（Lost Shore）。
- 白字 on #f26122 が 3.23:1（Book now・値札・Confirm）、Cookie のボタン 2.79:1（Lost Shore）。
- 枠の残りを ○ と △ の2つに丸め、凡例も aria-label も無い（東京スカイツリー：API の残りの数があるのに、30以下を △ にするだけ）。
- 買う1ページに取り消し・返金が0語で、規定は確認画面と公式サイトの開閉の中（東京スカイツリー）。31日前・30日前の日付と、購入後59分の猶予を合計の下に。
- 今日の帯の赤い字が #586260 の上で 1.60:1、押せない「注文へ進む」が白字 on #8fbcf0 で 1.98:1、8人で ＋ が止まっても理由が無い（東京スカイツリー）。
- 公式の「1,800円～」と JSON-LD の lowPrice 1800 が予約の暦の92日に無い（最安 2,000円）（東京スカイツリー）。
- 予約エンジンが和文の書体を切らずに4本 8.69MB 読み、商品の棚でも読む（東京スカイツリー）。
- 暦の日を押すと会員登録の勧めの窓（1008×435）が先に出て、選んだ日・値段・人数・取り消しの締めが出ない（はとバス）。日を押したら貼り付く面に合計と締めを出し、会員かは申し込みの画面で聞く。
- 便の多い日の升に「出発時間 3」と番号だけを入れ、時刻は暦の下の9つの組の表で探させる（はとバス A1301）。時刻をそのままボタンで並べる。
- 取り消しの決まりがコース番号の頭の字（A・B・C＝定期観光／F・H・R…＝募集型）で替わるのに、コースのページは「こちら」のリンク1行（はとバス）。種別の言葉と、選んだ日から計算した締めの表をコースのページに。
- 月送りでページ全体を読み直す（はとバス：PC 6.5秒・+2.1MB、URL に空の引数20個）。2か月分を1度に持ち、その場で替える。
- SP の1日1行の暦で、過ぎた日・空の日も行を取る（はとバス：押せる最初の行が 864px 下）。SP のチャットの窓 185×85 が予約の帯に 47px 重なる（はとバス）。
- 一覧に検索した日付と席の数を書き戻さず、カードの値段は幅（はとバス）。
- 暦の札の白字 11px が 2.80:1（空席あり #39a4da）、受付終了 2.19:1（はとバス）。
- 5ページとも JSON-LD 0・lang 空、全ページで未圧縮の jQuery UI 509KB と CSS 583KB、コースのページで Facebook の SDK 540KB（はとバス）。
- API に枠の残り（1・2・121…）があるのに ○ と △ に丸め、残り1と30が同じ △（SHIBUYA SKY、境目は30で東京スカイツリーと同じ）。
- 何もしていない時から注意の色で「最少購入数は1点です」を出す（SHIBUYA SKY）。注文へ進むを押した時か、0のまま枠を選んだ時に出す。
- 規定が「ご来場日前日まで」の文だけで、選んだ日の締めの日付が出ない。15:00 の境目の理由（日の入）が購入画面に無い（SHIBUYA SKY）。
- 窓口は「15:00までの入場」、WEB は「14:59まで」と境目の書き方が違い、最後の枠だけ 21:00〜21:20（SHIBUYA SKY）。
- 公式の購入ボタンが白字 on #ae9f86 で 2.59:1（購入画面は同じ色に黒字で 8.1:1）、トップに動画 8.8MB と背景 PNG 2.8MB（SHIBUYA SKY）。
- 過ぎた日と売り切れの日が同じ ×（#c2c2c2 on #f2f3f5＝1.60:1）、長期メンテナンスも月曜も同じ「休館」の札（地中美術館）。過ぎた日は印なしで地を薄く、売り切れは字を添え、休みの札に理由（改修・藍建て）を書く。
- 暦に入る前の窓のボタンが「購入に進む」で、Esc でも外を押しても閉じない（地中美術館）。言葉は「読んだ」に、Esc と × で閉じる。
- 暦の升に aria-label が無く印は alt の無い img、月送りは button でない img（地中美術館）。
- 人数の足りない枠（12/25 10:45・残り1を2名で）が売り切れと同じ灰で、理由が無い（アンネ・フランクの家）。
- 受付前の升が「Not yet available.」だけで、いつ開くかは公式の別ページの文（アンネ・フランクの家。店の非表示の文は CEST、公式は CET）。
- 過ぎた日（opacity .3）と売り切れの枠（.35）の字が 1.9:1・2.08:1（アンネ・フランクの家）。
- 日を選ぶ前に Google Pay 1.6MB、毎ページ print.css 494KB を screen.css と別に読む。枠の API が券種9つに同じ48本を繰り返して 156KB（アンネ・フランクの家）。
- 「Your Selection」（PC）と下の帯（SP）が、Continue を押すまで最初の値（30/11/2026・1 Adult）のまま。大人3・Youth 1・12/3 にしても「1x Saman」（Sky Lagoon）。押すたびに替える。
- 「Best Price」が売っている全部の枠に付く（Sky Lagoon：12日分で isOffPeakPricing が全部 true、同じ日の枠の値段は全部同じ）。印は比べて差のある枠だけ。
- 日で値段が3段（14,990／16,990／17,990 ISK）替わるのに、暦の升に値段も空きも無く、15か月先まで全部押せる（Sky Lagoon）。升に大人1名の値段の段と、入れる枠の無い日の印を。
- 取り消しの1行「24 hours」が人数で替わらない（Sky Lagoon：規約は 11〜25名 72時間、画面は25名まで選べる）。時刻から先の4段に0語。
- 相談の吹き出しが予約の段の Continue と No Thanks に重なる（Sky Lagoon、PC）。予約の段では閉じた印だけに。
- 時刻の段の Next が、言葉なしに10分の押さえと支払いの準備（booking_reserve・createBookingPaymentIntent）を作る（GoBoat）。押す前に「次へ進むと◯分押さえます」。
- 取り消し（48時間前まで・クーポンのみ・現金なし）が、予約の段の Boats & hours・Date & time に0語。API が項目ごとの締め 48 を持つのに、選んだ日時からの「◯月◯日 14:00 まで」を出さない（GoBoat）。
- 閉まる時刻までに戻れない枠（2時間で 20:15〜22:00）が、0艘の売り切れと同じ #b6bbc4（1.93:1）で理由なし。過ぎた日と休みの日も同じ灰。冬に閉まる場所（Kingston）は12月の31日が全部灰で理由なし（GoBoat）。
- 公式の値段（£65・£89・£199、「Per person from £10」）が予約の段の From（£49・£84・£99…）と合わない（GoBoat）。
- 暦の帯の境（30・60）が混み方に合わず、Pod の12月は29日とも緑。帯 #77a846 は白の上 2.81:1、「1 left」は白字 on #e55457 3.66:1・14px、段の帯の字 10px（GoBoat）。
- 予約の段で何も選ぶ前に Stripe v3 1.21MB と場所の写真の原寸 1.00MB、場所のページは 4K の動画から作った HLS 4.76MB を SP にも（GoBoat）。
- 1日券の 72.00 が下の境 73.00 より安いのに「normal」、上の境 113.50 は今季の最高 97.00 より上で「rather high」が125日のどこにも出ない（LAAX）。
- 複数日券で始まりだけ押すと、合計の欄が前の範囲の 127.50 と「rather low」のまま、両隣の「+134.5」「+152.5」は足す額でなく合計（LAAX）。
- 暦の単位の行「Prices shown in CHF for 1 day」が人数を言わない（升は2名の合計）。季節の外れ（リフトと斜面が少ない）は「Further information」の窓だけで、升に印なし。季節の後の5〜7月も送れて理由なし（LAAX）。
- 取り消し・Flex+（CHF 5）・悪天候は返さない・6歳未満無料・キーカードの費用が券の面に0語、規約はドイツ語の PDF だけ。Next は言葉なしにかごを作る。Next の色が券で違う（灰と赤）（LAAX）。
- 過ぎた日 opacity .6（約 2.6:1）、SP の値段・注記 12px が本文の70%。Offer の price が 0。英語の店の Cookie の窓がドイツ語（LAAX）。
- 時間枠の残りの数を枠の中に描きながら display:none で隠し、8枠を同じ見た目で並べる（Rijksmuseum：残り 1,342〜1,939・定員 12,000・last-tickets-percentage="25" を持つ）。
- 英語の画面の日付を端末の言語の書式で組み、「2026年December月27日Sunday」と混ざる（Rijksmuseum の Enviso）。
- 券の段・日時の段に値段の合計も払い戻しなしも0語。上限（大人15）で ＋ が黙って止まり、0枚でも次へのボタンが橙（Rijksmuseum）。
- 有料の券は外部（ローチケ・Klook）で日時も空きも公式に無く、払い戻し「一切不可」は券のページの下と FAQ だけでボタンの近くに無い（TOKYO NODE）。
- 状態の札の字が 10〜10.9px・#eaeaea／#ff4f00 で 2.74:1、券の画面のまだの段の見出し #ccc／#fff 1.61:1、押せないボタン 1.37:1（TOKYO NODE）。
- SP の券の画面で、日時・枚数・合計の箱とボタンを枚数の段の下に置くだけで固定しない。暦の上に注意の長文（■9つ）があり、暦まで PC で 2,418px（TOKYO NODE）。
- 特設の Lenis が respectReducedMotion:false、3つの画面の CSS に prefers-reduced-motion が0か所。構造化データ0（TOKYO NODE）。
