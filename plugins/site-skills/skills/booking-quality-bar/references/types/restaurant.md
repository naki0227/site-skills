# 飲食（レストラン、カフェの席予約）

## この下位タイプで特に見ること
時間帯の選び方、コースと席のみ、人数の上限、体験を先に選ぶ5段の帯と体験で変わる人数の升・待ちの名簿の時刻の段、席を開ける時刻（毎朝◯時に◯日先）と人数で変わる空きの見せ方、1年先まで受け付ける店の営業日の暦と待ちの名簿、予約しない店の順番待ちの時刻と今日の日付の品書き、1つの建物に部屋がいくつもある店の入口（物で部屋を選ぶ）とほかの部屋の空き、昼夜で品が替わる店の7日×15分の升と時刻で替わるコース（ebica）

## 見本の実測

### TableCheck（https://www.tablecheck.com/ja/japan ・2026-10-26・飲食の予約サービス）
条件：赤坂・懐石・会席料理・2026/11/20 ディナー・2名（12件）。題材の店は日本料理「雲海」（/ja/anaintercontinentaltokyo-unkai）。予約フォームは /ja/shops/<店>/reserve。PC 1440 と SP 390 で計測。

- **検索フォーム**：PC は1本の帯に エリア・駅 → ジャンル → 来店日 → 人数 → 検索（紫 #8e4ae7）。欄の名前 12/18px 600、値 14/22px。SP は全画面の「検索」シートで同じ4つを1つずつ「次へ」、下に固定の検索 358×48。エリア未入力で検索すると赤字「エリア・駅を選択してください」。SP の候補は件数つき（「赤坂 エリア 161件」）、ジャンルのチップも件数つき（「和食 · 84」）。
- **日付**：面 420×643。チップ8つ（日付指定なし・今日・明日・今週末・来週末・来週・7日以内・期間を指定、高さ32px・角999px、選択は地 #f7efff・枠 #8e4ae7）＋1か月カレンダー（升 55×40）。「期間を指定」でカレンダーが消え、開始日・終了日の2つの日付入力になる。URL は `date=…&date_from=…&date_to=…`。
- **時刻**：時刻ではなく時間帯のチップで聞く（時間指定なし・朝食・ブランチ・ランチ・アフタヌーンティー・ディナー・深夜・時間を指定）→ `meal=dinner`。人数は −／＋（40×40）、初期2名 → `num_people=2`。
- **一覧**：PC は 絞り込み列／一覧（clamp(880px, 62svw, 1180px)）／地図。並べ替え4タブ 140×48（標準・距離が近い順・価格が安い順・価格が高い順）、件数「1～12 件を表示 ／ 全 12 件」12px。絞り込みの項目は全部に件数、0件は灰で押せない。カード：写真 200×150（大1＋小3、間2px）、店名 16px 700 紫、駅＋距離＋路線記号、説明 14px #666、ディナー（月 #54268e）とランチ（日 #bf7d33）の1名の目安、タグ最大4つ、**その日の空き時刻ボタン4つ＋「+」**（118×36・#292929・角4px、SP は 71×36）。時刻を押すと `start_date・start_time・num_people` を持って店の予約へ。カードにホバーで地図のピンに紫の輪。並べ替え 954ms・+7KB、個室で絞る 1,089ms・+193KB、どちらも読み直しなし（待つ間は一覧を薄くする）。SP は地図全面＋下から引き出し（角16px・最大 49.5svh）、地図を動かすと「このエリアを検索」。
- **詳細**：写真 544×380＋272×190×4。店名 28/32px 600。右に予約枠 360px・sticky（top 147px、影 0 0 12px rgba(0,0,0,.1)）。SP は下に固定バー 71px（紫のボタン 358×38）→ 引き出し 432px。口コミは無い。地図は MapLibre 680×342（y=1,629）。
- **空き（詳細）**：月カレンダー（升 44.6×48）に 紫の輪 ○／×／「定休日」。**凡例は無い**。日付を押すと +64KB、URL は変わらず時刻だけ差し替え。時刻は3列 96×36、満席は #f7f7f7 地に #bfbfbf で残す。今日が埋まっていると SP のボタンが「明日以降の予約が可能」になり、開くと翌日で開いて黄色の注意1行。「予約する」は白地の枠線ボタン 312×38（黒い時刻ボタンより弱い）。
- **空き（予約フォーム）**：別の仕組み（店のロゴの濃紺ヘッダー・Lato・金 #8e731b）。持ち込んだ大人・日付・時間が入った状態で開く。カテゴリー（テーブル席／個室／テイクアウト）→ 7日×12枠の空き表（升 79×28、○ #5cb85c on #def1de・× 灰・「-」閉店、選んだ枠は緑で塗る）→ プラン（「¥ 20,900 ⇒ ¥ 19,500 (税サ込)」、数量 1〜8）。**画面下の帯（PC 91px／SP 71px）が次の手順を言う**：黄 #ffefd0「カテゴリーを選択してください。」→「コース・プランを選択してください。」→ 緑 #def1de「必要事項を入力して確定画面へお進みください。」。
- **予約前の不安**：数量を選んでも合計は出ない。キャンセル規定は一部のプラン・オプションの説明の※1行（「当日は100%」「2日前から」）だけで、主な会席プランには無い。営業時間・定休日は予約フォーム最上部の「お店からのお知らせ」で初めて出る。支払い（事前決済・仮押さえ・後払い）とキャンセル料の請求元は特商法ページ /ja/policy/payment。
- **データ**：店ページだけ `Restaurant`（acceptsReservations・priceRange "¥15000 - ¥25000"・servesCuisine・geo・`potentialAction: ReserveAction → FoodEstablishmentReservation`）＋`BreadcrumbList`。openingHours・aggregateRating・Offer は無い。トップ・一覧・予約フォームは JSON-LD なし。
- **見た目**：IBM Plex Sans、本文 14/22px 400 が最多、字間 normal。文字 #292929（14.55:1）と #666（5.74:1）、紫は主ボタン・店名・選択の枠だけ（#8e4ae7＝4.9:1）。CSS 変数 1,223、紫 50〜950・灰 50〜950。
- **動き**：色 .3s ease-in-out（136要素）、写真 transform .3s ease、opacity .2s ease-in-out、チップ all 80ms linear、読み込み棒 1.2s、引き出し translateY .2s ease-out。reduce の指定6か所。トップ見出しの虹色の光（4s infinite）は reduce で止まらない。
- **重さ（PC / SP）**：トップ 14.88 / 15.24MB、一覧 13.94 / 14.36MB、店 15.60 / 15.92MB、予約フォーム 4.46 / 4.45MB、特商法 0.60 / 0.65MB。ポータルの3ページとも JS 1本 10.04MB（転送 2.38MB）。地図タイルを地図の無いトップ（781KB）や最初の画面の外の地図（店 1.8MB）でも最初に読む。写真は image.cdn で切って WebP（自動ブラウザでは 400 で、curl で 店 16枚 603KB）。

### Resy（https://resy.com/ ・2026-10-31・飲食の予約サービス・ニューヨーク）
条件：Italian・2026/11/12・2名（一覧 `/cities/new-york-ny/search?date=…&seats=2&facet=cuisine:Italian`）。店は Nonna Dora's Tribeca と Carne Mare。PC 1440 と SP 390 で計測。

- **検索フォーム**：場所は都市で先に決まり、帯は 人数（select 1〜20名、初期2）・日付（101×40、押すと1か月 350×396・升 39×39）・時刻（select 42項目：All Day＋30分刻み）の3つ。変えると URL の `seats=4`・`date=2026-11-19`・`time=1900` を書き換え、一覧だけ差し替える（+2〜3KB、時刻は +128KB）。SP は画面下の固定の帯に赤い字で「2 ｜ Thu, 12 Nov ｜ All Day」＋上に浮いた「地図」。
- **一覧**：左 720px にカード20件、右 720px に固定の地図。カード 211〜221px：写真 約180×180・店名 18px 700（字間 −0.25px）・★と件数・料理・$〜$$$$・地域・説明2行・**空き時刻のボタン4つ**（101×40・#336dde・白 16px 700・角4px、2行目に席の名前 11px「Dining Room／Bar」）＋「…」40×40。時刻を 7:00 PM にすると前後の4つ（6:15〜7:00 PM）に入れ替わる。空きが少ないとベル／「Notify」。SP は3つ＋「…」。絞り込み4つ（42px・角113px、かかっているものは枠 #2a2a2a＋×）、**並べ替えは無い**。値段は $ の段だけ。
- **詳細**：PC 左 799px に店名 44/50px 700（字間 −1px）・Why We Like It・人数と日付と時刻の帯（799×59・sticky）・時刻の格子、右 476px に写真・Maps Embed 474×150・住所。口コミの本文は無い。SP の画面下に予約の固定ボタンは無い。
- **空き**：店ページは Lunch／Dinner の見出しの下に、1日の空き時刻を**全部4列の格子**（192×40、SP 113×40の3列）で並べる（Nonna Dora's 60枠・Carne Mare 31枠）。空きの無い時間帯の終わりに Notify を同じ大きさ（白地・青枠）。店のカレンダーは升を4つに分ける：空き（白地・#336dde 700・淡い輪）／一部（1px dashed #638fe5、予約は sold-out でイベントだけ空き）／休み（取り消し線）／受付の外（#cacaca＋取り消し線、1.64:1）。**凡例は無い**。受付は1年分（`/4/venue/calendar` の end_date が1年後）。時刻が出ないことが多い（Nonna Dora's PC 4回中3回・SP 4回中4回、25秒待って赤い点だけ・文なし）。
- **予約前の不安**：店ページにキャンセル規定も金額も無い。枠を押すと iframe のパネル（700×951）に「Cancellation policy」が出て、**枠の日時から締めを計算**して書く（Carne Mare 5:30 PM：「before Wed, Nov. 11 at 5:30pm」＝24時間前、以後 1名 $25.00＋税）。規定 y=246 は Reserve Now y=886 より上。ただし PC 900px の画面ではボタンが y=926 ではみ出す。規定の無い店（Nonna Dora's）は行ごと無い。FAQ は「確認メールを見て」「店に聞いて」。SP（タッチ）では枠を押して7秒たってもパネルが開かなかった。
- **データ**：店だけ `Restaurant`（address・geo・priceRange "$$$"・servesCuisine・telephone）＋`ReserveAction → FoodEstablishmentReservation`。`urlTemplate` が `"undefined//undefinedundefined"`。openingHours・aggregateRating は無い。
- **見た目**：Beatrice（見出し・ボタン、字間マイナス）＋GT America（本文 18/25.92px）。色は #fff 781・#2a2a2a 376・#336dde 362・#eaeaea 322 回。ボタン白/#336dde 4.79:1、ホバー #2b5cbc。フォーカスは `0 0 0 2px hsla(0,0%,100%,.85), 0 0 0 3px #336dde`（63回）。
- **動き**：ボタン `background .15s ease-out, color .25s ease-out…`（34回）、keyframes 10（skeletonLoading・pulsate 1s など）。prefers-reduced-motion 0。
- **重さ（PC / SP）**：都市トップ 22.63 / 22.71MB、一覧 23.94 / 23.89MB、店 21.92 / 21.79MB、FAQ 19.63 / 19.63MB。全ページで JS 11.5MB（modules.js 4.85MB・転送 1.71MB）、全都市の一覧 JSON `/3/location/config` 3.39MB（転送 153KB）、Amplitude 1.59MB、Stripe 1.15MB、reCAPTCHA 836KB。

### ポケットコンシェルジュ（https://pocket-concierge.jp/ ・2026-11-03・高級店の予約・決済サービス）
条件：六本木・麻布・広尾・2名（一覧 `/restaurants?area=2&page=1&partySize=2`）。店は西麻布 鮨いち（/restaurants/244425）とフロリレージュ。PC 1440 と SP 390 で計測。「予約する」は押していない。

- **検索フォーム**：トップは写真の上に5つ（日付・エリア27項目・人数1〜8・キーワード・検索）各 205×42・角6px。日付は1か月の暦（升 36×36）で**1日だけ**、「クリア」334×42。一覧では9つの欄（＋ジャンル13・時間 11:00〜23:30 の26・価格帯4・座席指定6・即時予約）。URL は `area・page・partySize・date・time`。
- **一覧**：3列のカード 341×366（写真 339×192 lazy、即時予約 12px 600 #1d1a16 on #c1a06c、店名 16px 600、太陽＝ランチ・月＝ディナーの値段の幅 12px 700）。**カードに空き時刻は無く、並べ替えも無い**。日付と時刻を入れると件数だけ減る（97件 → 53件）。見出し h1〜h3 が0。
- **詳細**：左 697px に写真の送り・紹介文（薄れて「記事を展開」）・タブ（コース・情報・アクセス・レビュー）、右に予約の枠 339×770（#342f28、**static で貼り付かない**）。レビューは年代・訪問日・目的・本文で、星は無い。SP は画面下の帯 390×58 と「予約」374×42 → 全画面の予約の面（帯に日付・値段なし）。
- **空き**：暦のデータは `reservationDates`（空きのある日の一覧、56日）と `waitlistDates` だけで残りの数を持たない。暦は升 36×36 の丸、空き＝2px #c1a06c の輪・選んだ日＝金の塗り・無い日＝2.24:1。**凡例は暦の面のすぐ下に常に**（12px「利用可能な座席・ウェイティングリスト」）。日を押すと `AvailabilitySearch` 301ms・約1KBで人数・時刻・座席・コースだけ差し替え、URL に `partySize・date・time・serviceType・seatingType`。**人数のボタンはその日の枠の min〜max の外を押せなくする**（11/5・11/13 は2名だけ、11/12・11/19 は2〜4名）が、1.31:1 で理由の文なし。今日空きが無いと「直近の予約可能日」の2日をボタンで出す。
- **値段**：コースの行は「☾ ¥22,000 / 人」だけで、人数を替えても合計は出ない。「※消費税・サービス料を含みます」「※2.5時間制」はコースの「詳細を見る」の面（頭が金の帯）だけ。
- **予約前の不安**：予約の枠に取り消し・支払いの語が0。規定は店の文「お店からのお願い」の中（フロリレージュ「来店日の3営業日前より予約総額の50%、1営業日前より100%」）か、「こちら」のリンク → `/term#cancel-policy` が `/terms` に転送されて節の印が消え、19ページの PDF（SP はダウンロードのリンクだけ）。規約の既定は 3〜2営業日前 50%・1営業日前と当日 100%・無断 100%、**日数は店休日を含まない**。支払いは予約が成立した時点でカード（スマート決済）。
- **データ**：店だけ `Restaurant`＋`ReserveAction`（urlTemplate は店の URL だけ）＋`BreadcrumbList`、JS で書き込むので curl の HTML には無い。openingHours・aggregateRating・Offer は無い。
- **見た目**：初期値はダーク（端末の設定を見ずに html に class="dark"）。地 #1d1a16・面 #342f28・金 #c1a06c・枠 #736b60・注記 #c9c3ba。金のボタンは #1d1a16 の字で 7.03:1、ライトでは白字で 2.47:1。Open Sans＋Noto Sans JP、本文 14px/20px、注記・値段 12px、字間 normal。
- **動き**：チップ・ボタンは transition 0s でホバーも変わらない。つまみ transform .2s cubic-bezier(.4,0,.2,1)、skeleton-pulse 1.75s infinite。reduce は Font Awesome の印だけ。フォーカスは既定の 1px #101010 で暗い地では見えない。
- **重さ（PC / SP）**：トップ 8.52 / 8.52MB、一覧 10.36 / 10.36MB、店 8.42 / 8.31MB、規約 5.45 / 5.40MB。JS 4.57〜6.38MB（共通 734.js 1,341KB・Stripe 1,149KB・同意管理 UCM.js 521KB を全ページ）、店は Maps の JS 約1.4MB、Google Fonts の CSS 472KB。写真は幅720の1種類。

### Dishoom（https://www.dishoom.com/ ＋ 予約 SevenRooms ・2026-11-08・ロンドンのボンベイ風カフェ13店）
条件：Covent Garden・2026/11/19（木）・2名（`sevenrooms.com/explore/dishoomcoventgarden/reservations/create/search?date=2026-11-19&party_size=2`）。人数 1・4・6・8・10・16 は SevenRooms の公開の API（`/api-yoa/availability/ng/widget/range`、ログイン不要の GET）でも読んだ。枠のボタンは押していない。PC 1440 と SP 390 で計測。

- **検索フォーム**：人数・日付・時刻の3つを1本の帯（PC 920×66・角 50px、欄の名前 12px＋値 15px／SP 358×52 で「2 ｜ 19 Nov ｜ All Times」）。人数は 1〜16 の一覧（max_guests 16、17名以上は店ページの文だけ）。日付は2か月（面 802×423・升 44×44）、過去と休業日（12/25・26）は灰で押せない、受付は123日先まで、凡例なし。時刻は All Times＋08:00〜22:00 の30分刻み。URL は `date`・`party_size`（人数を替えると +198KB）。
- **一覧（複数店）**：/reservations/ に iframe 584×700。13店を1行ずつ（店名 15px の下線リンク＋住所 12px＋矢印 40×40×2）、升 150×55 を横に送る（PC で5つ半）。**並べ替え・絞り込みは無く、時刻を選んでもどの行も 08:00 から**（13店で558枠）。店の情報 `venue_info` 975KB を一度に読む。
- **詳細**：公式サイトの店ページ（15,110px）。店ごとの物語（Covent Garden は「1949年のボンベイのトーキー」）を、ピンク #f4a6a2 の二重線・砂時計の印・アーチの線画と店の書体で組む。ヘッダーの「Book a table」（133×32、角 9999px）で**右の引き出し**（iframe PC 649×900＝45%・SP 全面、後ろに rgba(196,191,175,.5)）。iframe は押すまで0個で、押してから PC +6.99MB・SP +12.1MB。PC は画面下に節の帯 32px（FOOD & DRINK ◆ RESERVATIONS ◆ VISIT US ◆ FAQS）。口コミなし。
- **空き**：**空いている枠だけ**を 4列 221×55（SP 2列 173×55・間 12px・角 12px・#353839 に白字 11.82:1）、時刻 14px＋時間帯 12px（Breakfast・Christmas Feasting）。11/19・2名は15分刻み65枠のうち book 33 を出し、**request 32（16:15〜21:15 など）は升ごと消す**。理由は升の上の1行（14px）「6pm から 9.30pm はほとんどの席を歩いて来る客に残す」だけ。API の枠には `pacing_covers_remaining`／`pacing_limit`（11:15 は 2/10、15:30 は 64/66）があるが、画面は全部同じ黒。閉じた「Other dates with availability」に前3日と後の日を1日1行（白地・1px 枠の升で形を変え、間に「After Thu 19 Nov」）。空きが0の日は「Simply come along, queues move swiftly.」。
- **人数で変わるもの**：席の時間 `duration` が 1〜2名 90分・4名 105分・6〜8名 120分・10名以上 150分（FAQ の目安と一致）。**4名から同じ時刻に「Christmas Feasting」の枠が並び**（require_credit_card true）、取り消しは「24時間を切る・来ないと £50」、6名からは「72時間を切ると £50」。どれも升の見た目は同じで、画面の升の段には0語（6名で「15:00」と「15:00 Christmas Feasting」が隣に並ぶ）。
- **予約前の不安**：取り消し・遅刻（15分）・席を返す時間（5名以下1.5時間・6名以上2時間）・現金不可は、API の `cancellation_policy`・`policy`（確認の文）だけ。夕方に何人から予約できるかの文が3通り（/reservations/ と店ページ「6pm から6名以上」、FAQ「5.45pm から6名以上、Manchester と Birmingham は例外」、SevenRooms「6pm〜9.30pm は歩いて来る客に」）で、API は Covent Garden・2名で 16:15〜21:15 が無く、Glasgow は FAQ の例外に無いのに 17:00〜21:00 に11枠。店の1日は 06:00 に始まり（start_of_day_time）、ロンドン 01:13 に開くと帯は「7 Nov」、ほかの日の行は「Today 8 Nov」。
- **データ**：店ページに FAQPage（11問）と Organization の department に `Restaurant`（acceptsReservations true・priceRange "££"・openingHoursSpecification・hasMenu）。ReserveAction なし。SevenRooms は JSON-LD 0。
- **見た目**：地 #f0ece0・文字 #353839（10.01:1）の2色が主。SevenRooms を店の色で塗り直す（color_primary・button #353839、地 #f0ece0、罫 #dad6c8、error #aa0e17）。本文 Cheltenham BT、見出し gill-sans-nova の大文字（字間 0.12〜0.26em）、店の題は店ごとの書体（@font-face 31種、店のページでだけ読む）。升は Polymath 14px 500。
- **動き**：色 .15s cubic-bezier(.4,0,.2,1)、ヘッダーの地 .5s、段落 opacity 1s ease-in-out 1s、升 .25s。FAQ は1つだけ開く。reduce の指定は1か所で動画・線画は止まらない。
- **重さ（PC / SP）**：トップ 54.66 / 23.32MB（Mux の動画 43.4MB）、予約 17.55 / 16.75MB、店 23.01 / 13.75MB、SevenRooms の店の面 11.31 / 11.21MB（JS 9.3MB、Stripe 1,148KB・Maps 約1.1MB・FullStory 308KB を空きを見るだけで読む）、FAQ 20.78 / 13.53MB。

### Septime（https://www.septime-charonne.fr/en/ ＋ 予約 Zenchef https://bookings.zenchef.com/results?rid=356354 ・2026-11-16・パリの1店、昼5皿 85€・夜7皿 135€）
条件：2名と4名、2026/11/17〜12/4。値は 2026-11-16 01:04 UTC の API と、Playwright（timezoneId Europe/Paris・Asia/Tokyo・America/New_York）。PC 1440 と SP 390。Reserve の手前で止めた。

- **入口**：トップの右上 BOOKING 79×36 → 右上から #f6f6f6 の板（PC 400×346・SP 320×844、`transform .4s`）。文「Reservations open every day at 10am for the next three weeks.」とボタン BOOK ONLINE 123×34（新しいタブで Zenchef）。一覧・詳細のページは無く、トップが品書き・時間・住所を兼ねる。
- **開ける時刻**：API の `bookable_from` は日ごとに「21日前の 10:00」、締め `bookable_to` は昼 12:00・夜 19:15（最初の回の15分前）。トップ FR／EN は「10h／10am・3週間」、Zenchef の文は「every day, for the next 3 weeks (D+21)」で時刻が無い。開ける前の日（12/7〜）は `closed: true` で、暦では休みと同じ線なし。
- **人数**：1〜8 のボタン 56×56 を横1列（上限は `capacity.max: 8`）。選ぶと日の行が開き、直近の空きの日が選ばれた状態になる（SP 152ms・PC 460ms、+14KB・2本）。空きは食事ごとの `possible_guests`（11/17 昼 [4]・11/18 昼 [3]・12/1 昼 [3〜8]・12/2 昼 [4〜6]・11/30 夜 [5,6]）。2名は2か月に0日、3名・4名・5名・6名は3日、7・8名は1日。
- **暦の輪**：升 40×40・角 240px。この人数で空き＝1px solid 白 .32、別の人数なら空き＝1px dashed .32、満席＝solid .32＋斜線、今日＝2px、休み・開ける前＝線なし（字 .48）、選んだ日＝地 #fff。凡例は無く、2名（0日）のときだけ暦の下に「— Full —」（DM Mono 12px）。輪の線 .32 は #1c1c1b に 2.92:1。
- **次の空き**：暦の上に札「Next availability」（DM Mono 12px・地 白 .24・7.81:1）と 187×68 のチップ3つ（4名：「Tue 17 Tomorrow」「Tue 1 Dec Next month」「Other」）。2名では押せない Today・Tomorrow が残る。
- **時刻**：空いた回だけ、食事の見出し（Déjeuner／Dîner、英語の画面でも仏語）の下に 568×40 の行（線 .64・角 8px・左に緑 #24a83a の点 8×8）。12/1 昼は15分ごと8回のうち上限0の4回を出さず 12:15・12:30・13:00・13:30。空きの無い食事は「Not available for 4」の1行。回の上限 `total_per_slot` 8〜14 は出さない。日を押す 35〜59ms・+14KB、時刻 86〜103ms・0KB。URL は最後まで変わらない。
- **空きなし**：「No online openings for 2 guests over the next 2 months.／Explore other dates or try again later.」。人数を変えれば入れることは破線の輪だけ。
- **予約前の不安**：API に `charge_per_guests` 85（昼）／135（夜）、`enduser_cancelable_before: 86400`（基準 shift）、`confirmation.is_auto: false`、`prepayment_param: null`。Reserve の手前まで画面に0語、店のサイトにも無い。
- **時間帯**：同じ 01:04 UTC・2名で、端末が Paris・New York なら最初のチップ「Mon 16 Today」、Tokyo なら「Sun 15 Yesterday」（過ぎた休みの日）。時刻にパリ時間と書かない。
- **データ**：JSON-LD はトップ・Zenchef とも0。Zenchef は見出し要素も0。地図は Google Maps へのリンクだけ。空きは月の要約 10〜19KB を3か月分先に読み、日の回は選んだ日だけ `getAvailabilities` 14KB。
- **見た目**：店は Prestige Elite（自社配信 woff2 2本 31KB）1本、本文 14px（SP の造り手の列 13px）、白・黒・#f6f6f6 の3色。Zenchef は面 #1c1c1b・地 #2c3037、白の不透明度 .8／.64／.48／.32／.16、DM Sans 14〜16px と DM Mono 12px。押せない Reserve は 白 .48 on 白 .24＝3.17:1。
- **動き**：トップは映像129本を順につなぐ（残り10秒で次を読み、入れ替え。最初は fadeIn 200ms）。fullPage.js 2.9.4 で章に吸い付く。Zenchef は `all .2s ease-in-out`。reduced-motion の指定はどちらも0。
- **重さ（PC / SP）**：トップは読み込み直後 0.65 / 6.26MB、映像を流して 60秒で 28.83 / 18.84MB（映像1本 2000k で 155〜387MB）。Zenchef 4.91 / 4.91MB（JS 2,844KB・CSS 787KB・AWS WAF 873KB・訳の JSON 96KB×2）。

### Disfrutar（https://www.disfrutarbarcelona.com/ ＋ 予約 CoverManager https://www.covermanager.com/reservation/module_restaurant/resaurante-disfrutar/english ・2026-11-20・バルセロナの1店、コース 325€）
条件：2026-11-20 01:00〜02:00 UTC。Playwright（locale en-GB・timezoneId Europe/Madrid）、PC 1440 と SP（iPhone 13）。月送り12回で 2026-11〜2027-12 の `/reservation/highlight` を全部読み、空きの6日を押して人数と時刻の欄まで。時刻は押していない（押すと席を確かめる `/reservs/avaible_reserv_module/` へ進む）。

- **入口**：トップ・どのページも右上に BOOKINGS（黒 1px の線・地は透明）。予約のページ `/bookings` は黒い帯「ONLINE BOOKINGS」1,296×49 → 注意6行（公式だけ・12か月先まで・電話・場所は選べない・人数は変えられない・8歳未満はすすめない）→ GASTRONOMIC OFFER と CALENDAR 416×38 → 凡例の白い帯 1,296×41（y=554）→ iframe 1,296×400（SP 350×650）。
- **営業日の年の暦**（`/calendar`）：jquery.bootstrap.year.calendar で12か月を4列（升 60×31・1か月 440×295、SP は1列で升 50×31・ページ 4,347px）。2018-01-01〜2027-12-31 の3,652日の JSON 591,064 バイトを HTML に埋め込み、Opened #E08633／Closed #fff の2つだけ。今年の1月1日から始まり、11/20 に開くと過ぎた10か月が先に並ぶ。2026 は Opened 227日（月〜金、土は2日）。日を押しても何も起きない。上に「Lunch 12:30h a 13:00h／Dinner 19:15h a 20:00h」。
- **予約の暦**（CoverManager・jQuery UI datepicker）：升 33×27・Verdana 13.86px。complete #ecaca1 に白字（1.91:1）・close_date #000 に #555（2.82:1）・空き #fff・今日 #ccc に白（1.61:1）。凡例は iframe の外のすぐ上（closed／fully booked／available）。月ごとに `/reservation/highlight`（`people=0`、949〜992 バイト）。maxDate 2027-11-20（365日先）。12か月の営業日はすべて complete で、空きは 2027-11-01・09・15〜18 の6日だけ。
- **2つの暦の食い違い**：営業日は 2026-11-20〜2027-11-21 で一致。受付の端より先の営業日 23日（2027-11-22〜）を、年の暦は Opened、予約の暦は close_date の黒にする。毎朝何時に開けるかは書かれない（規約「365 days in advance」）。
- **人数**：開いた時は人数の欄が空（option 0）。日を押すと `/reservation/update_hour_people/` が人数の選択肢と時刻の欄の HTML を返す（265〜332ms）。6日の人数は 4／4／5／4・5／4・5／4・5 で、2名・3名は12か月で0日。言葉の説明は無し。設定 `default_people_motor: "2"`・`activeCalendarColorPeople: "0"`。
- **時刻**：基準 `hoursall` は昼 12:30〜13:30・夜 19:15〜20:30 の15分おき11本。select 333×34（SP 130×34）に空いた1〜5本だけ、昼と夜の見出しなし。4→5名に替えても 11/16 は同じ4本。
- **満席の日**：押せる。時刻の欄が「Unavailable bookings via web for this day.」、Book 696×34 は同じ見た目のまま、57px 下に「Sign up for the waiting list」と Waiting List 696×34。待ちの名簿の有無を昼と夜で別に持つ（11/1・11/9 は昼だけ）。押すと名前・姓・メール・電話・国・郵便番号・人数・時刻の欄（取り消し・値段の語は0）。
- **予約前の不安**：値段はトップ #offers（y=2,631）に Classic 325€・Festival 325€・ワイン 180€、どれも「Price valid until 07/08/2027」（受付は 11/20 まで続く）。取り消しは規約 §3.1（y=1,287）だけ：15日前まで無料、以降と来なかったら €150／名、カード必須、変更は電話（月〜金 10:30〜22:00）。予約のページと部品の最初の画面に cancel の語0（PC・SP）。
- **データ**：JSON-LD 0・h1 0（5ページとも）。部品は開いた時に店の設定 `/reservation/ibox2/0` 207KB。トップの HTML に PHP の print_r の跡（見えない要素）。
- **見た目**：地 #f2f1e2・字 #000、色は年の暦の #E08633 と予約の暦の #ecaca1 だけ。Graphik（自社 woff2、太さごとに別の書体名）本文 18px／予約のページ 14px、足元 10px #a3a196（2.28:1）。部品は Helvetica 14px と Verdana。
- **動き**：ヘッダーが下へのスクロールで縮む（margin-top 30px→0、all .5s、scroll の検知を毎回）。メニュー .5s／.25s ease-in-out。prefers-reduced-motion 0。
- **重さ（PC / SP 同じ）**：トップ 27.43MB（jpeg 26,248KB、原寸 4414×2970 の1枚 8,720KB を幅 416px に、img 524個で lazy 0）・年の暦 1.75MB（HTML 622KB）・予約のページ 6.78MB・部品だけ 4.49MB（Adyen 1,325KB・Stripe 1,184KB・Mercado Pago 318KB を時刻の前から）・規約 1.18MB。

### Padella（https://www.padella.co/ ＋ 予約・順番待ち Dojo https://web.dojo.app/ ・2026-11-24・ロンドンの手打ちパスタ3店、予約を取らない1店と4週間先まで取る2店）
条件：2026-11-24 01:00〜02:00 UTC（ロンドン時間も同じ）。tools/measure.js と tools/flow.js（PC 1440・SP 390、FLOW_SAVE_JSON で GraphQL の応答を保存）。人数・日・時刻・席の場所まで選び、Continue（type=submit）は flow.js が止めたので押していない。

- **入口**：トップに予約のボタンは0。予約への道は、全ページで1日1回だけ出る窓「GROUP BOOKINGS」（470px、cookie hasVisitedBefore が翌0時まで）の「here」1語で、どの店のページでも Soho の予約へ。店のページは RESERVATIONS（PC y=1,216）の本文リンクと、右の箱の BOOK A TABLE 307×64（白 2px の線・地は透明、y=1,531、貼り付かない）。
- **今日の日付の品書き**：3店のページとトップに「Tuesday 24th November」（トップ 40px／49px・店 24px、Oswald 500）。店で品と値段が違う（Pici £13.5／Soho £13、Pappardelle £16.5／Soho £15.5、パスタ 10・9・9品、パルメザンの注記が Soho だけ逆）。トップの品は Borough Market と同じ。FOOD／DRINK のタブ（22px、選んでいない側は白の 60%）。
- **予約の欄**：1ページに縦の欄（group は店 → 人数 → 日 → 時刻）、欄 358×48（PC 400×48）、前の欄を選ぶまで次は押せない。暦は面 312×374（#003f33）・升 40×40、見出し「11 2026」、選んだ日は「28 11 2026」。開くたびに BookingCalendarAvailability（1日〜翌月1日、空いている日の並びだけ）。2名は 11/24〜30・12/1〜21、7名は 11/28（土）だけ押せない（理由の文なし）。
- **受付の幅**：店のページ「up to 4 weeks」＝ Dojo の bookingMaximumMinutesAhead 40,320分（28日）。端の日（12/21）と、その先が受付前であることは画面に無い（過ぎた日・受付前・満席の日が同じ #196254 on #003f33＝1.66:1）。
- **時刻**：15分ごと、bookingDuration 90 は API だけ（画面に終わりの時刻なし、displayAvailabilitySlotEndTime: true なのに）。select の言葉が「12:00 noon」「12:15 noon」「13:00 PM」。日を選んでから時刻が入るまで SP 247ms・PC 753ms。選ぶと「You are booking for 12:15 local time for Padella」14px。
- **満席の時刻**：API は FULLY_BOOKED_PARTIES で持つが select から消す。Soho 11/28・2名：38枠中16枠（17:00〜20:45）が消え、15:30 の次が 21:00。Shoreditch 同日：34枠中11枠（17:45〜20:15）。空白の理由も順番待ちへの道も出ない。
- **席の場所**（Shoreditch だけ allowAreaSelection）：時刻を選ぶと「Seating area」にチップ（Kitchen Counter 131×36 塗り #3ceac7／Standard Seating 140×36 線、角 8px）と説明1行 14px 500。17:30 は空いた場所が1つ（areasAvailable 1）。API の場所は6つ（Bakery・Bar Counter・Counter Seating・Covered Terrace ほか、それぞれ説明つき）。
- **人数の上限**：Shoreditch は予約 1〜6・問い合わせ 7〜30（enabled false）で本文「7名からはメール、22名まで」と一致。Soho は予約 1〜7・問い合わせ 6〜99 で、本文「7名からはメール」と食い違う。団体は3品のセット £40pp。
- **順番待ち**（予約を取らない Borough Market）：店先の QR 11:00／席 11:30／遠隔 11:45、夜 16:30／17:00／17:15。遠隔は店から 2km 以内、6名まで、スマホが無ければ店の人へ。Shoreditch・Soho も混んだ時だけ順番待ち。JSON-LD は Borough も acceptsReservations "True" で、ReserveAction の先は順番待ちのアプリ。
- **予約前の不安**：取り消し・預かりの語は公式の4ページと Dojo の画面に0（API の bookingConfigurationWithMenus は slots［］・menus null）。遅れ「10分お待ちします」は Shoreditch のページだけ。Shoreditch は paymentAccountId あり・規約 URL あり、Soho は両方 null。1回目に開くと「This restaurant is not accepting online bookings currently.」（2回目から欄が出た）。
- **営業の時間**：公式の本文・JSON-LD・Dojo の operatingTimes が5か所で食い違う（Soho 昼 15:45／Dojo 15:30、Soho 木〜土 23:00／22:30、Shoreditch 夜 22:00／21:45 ほか）。Dojo の close は最後に入れる時刻に近い値で、店ごとに意味がそろわない（Shoreditch は close 21:45 で最後の枠 21:30、Soho は close 22:30 で最後の枠 22:30）。
- **見た目**：公式は地 #000・字 #fff の2色、Oswald（題）と Roboto Condensed 18px／25.74px（本文）、品書きは白 2px の枠。Dojo は地 #001a15・欄の線 #196254・主 #3ceac7（Continue 358×44 角 40px、字 #001a15 で 11.9:1）、Roobert（otf 75KB×2）。
- **動き**：トップの全画面の動画 timelapse.mp4（13.6MB、autoplay・loop、止める手段なし）。窓 .25s（opacity と top）。prefers-reduced-motion 0。
- **重さ（PC）**：トップ 1.59MB（webp 3枚 1,101KB、動画は別）・店 1.08MB・Borough 0.89MB。Dojo 7.72MB（SP 8.12MB）：JS 1本 6,395KB、全言語の文言 321KB を3回、ロゴ PNG 123KB、Font Awesome 4.7 の CSS。

### sketch（https://sketch.london/ ＋ 予約 SevenRooms https://www.sevenrooms.com/explore/sketch-the-gallery/reservations/create/search/ ・2026-11-28・ロンドンの1つの建物に5つの部屋〔三つ星・午後のお茶と夕食・朝食・バー〕）
条件：the Gallery・2026/12/12（土）・2名（ほかに 1・4・6・10名、11/28・12/24・1/11・3/6）。時間帯 Europe/London。PC 1440 と SP 390。制作は Credit に「Design and build by HATO」。
- **トップ**：雪の上に5つの物（three.js、表面は部屋の内装の柄）。触れるとほかの物が薄くなり、部屋の名前が MAD Serif Fill 144px／172.8px で重なる（「the Gallery」＋「Brasserie – Afternoon Tea / Dinner」）。押せる印は無く canvas でキーボードから移れない。予約の入口は右上の「RESERVATIONS & MENUS」1つ（18px・1px #000 の縁）。押すと5部屋×時間帯×曜日の表（9行、行ごとに Menu・Book）まで 5,345ms。JSON-LD 0・lang 空。
- **部屋のページ**（/the-gallery）：写真でなく白い皿。押すと料理の切り抜きが落ちて積もる（matter-js）。右の縦2段（ポット＝お茶／ナイフとフォーク＝夕食）で料理が入れ替わる。BOOK で 468×246 の窓に「Afternoon Tea」「Dinner」の2つだけ、ボタンの字が「CLOSE BOOK」に替わる。
- **予約の面**：公式の /book/<部屋>/<時間帯> に SevenRooms を iframe で（22.17MB）。人数・日・時刻の丸い帯 920×67、下に枠の升を時刻順に4列（221×55・角 12px・#f8c0ba、SP 173×55 の2列）。升の2行目が枠の名前（Festive Afternoon Tea・Bar Counter・Dinner）で、18:00 に Bar Counter と Dinner が並ぶ。升の読み上げは字のまま（空きの数なし）。
- **満席の枠**：API の request の枠（12/12・2名は63本中33本）を升から消す。14:00 の次が 16:30、19:00 の次が 21:30。消えた理由は言わず、最後に Alert Me の白い升が1つ。API は15分ごとの上限と残り（pacing_limit・pacing_covers_remaining：18:00 は 30 のうち 6）を持つが、升はみな同じ色。
- **人数**：欄は 1〜10名（max_guests 10）。12/12 の画面の枠は 1名 29・2名 30・4名 28・6名 16・10名 0（お茶は 1名 16・2名 18・4名 21 本で、人数が少ないほうが少ない）。10名は「There is no availability that meets your search criteria.」と「Submit a request」、下にほかの日の枠。11名からの道は予約の面に無い。選んだ人数の字は #fff on #f8c0ba＝1.59:1。
- **暦**：2か月、升 44×44 の丸。休みは disabled（12/25・1月の月曜）、aria-label「Saturday, December 12, 2026, selected」。凡例なし。日を押して応答まで 1,807ms・24KB。受付は今日〜2027-07-15（valid_dates 224日）。
- **日の境目**：2026-11-28 01:05（ロンドン）に日付なしで /book/ を開くと既定の日が 27 Nov で「We are closed on Fri 27 Nov. Book one of these upcoming dates.」。valid_dates は 11-28 から。
- **ほかの部屋・ほかの日**：枠の下に畳みが2つ。「Availability within our other salons」で同じ日・同じ人数の Glade と Parlour の枠（93KB）、「Other dates with availability」で近い日の枠（84KB）。どの部屋をまたぐかは URL の venues=。
- **枠の窓**：升を押すと0通信で窓（600 幅・角 24px）。写真・「Sat 12 Dec • 11:00」・About（Adult £130・Child £65）・Cancellation Policy の全文（48時間前・「the full price of the menu which is £130」）・Select。2名の額 £260（computed 26000）と締めの日時は無い。席の時間（お茶 120分・夕食 105分）は API だけ。12/24 は24時間前、同じ「11:00 Festive Afternoon Tea」の升が2つずつ（54升、違いは写真だけ）。Reservations Policy の札は「clicking here」の1行。
- **営業時間と枠**：部屋のページの「Dinner Fri-Sat: 17:30 - 22:00」に対し、枠は 22:15・22:30 まで予約でき、22:45・23:00 が request。
- **体験の券**（/experiences/<部屋>）：売り切れを題名に「- SOLD OUT」と書き足し、追加の日も題名に「| New Date Added」。値段は「£95 per person」と単位なしの「£100」「£30」が混ざる。
- **重さ**：top 6.37MB・部屋 5.66MB・予約の面 17.30MB（SevenRooms 単体）・/book/ 22.17MB・体験 8.92MB。予約の面は部屋の写真を PNG 3枚（1,978＋1,728＋1,699KB）、枠を選ぶ前に Stripe 1,194KB と Google Maps。公式は全ページで vendor.js 1,796KB と全部屋の results.json 506KB、トップは WhatsApp のウィジェットを2版（496＋488KB）。prefers-reduced-motion は0回。

### The Fat Duck（https://thefatduck.co.uk/ ＋ 予約 SevenRooms https://www.sevenrooms.com/explore/thefatduck/reservations/create/search ・2026-12-02・イギリス ブレイの三つ星1店、献立7つを前払いの券で売る）
条件：2026/12/2・12/12・12/13・2027/1/13〜1/17・2/14・3/3・3/20、主に2名（3/3 は 1・2・4・6名）。時間帯 Europe/London、計測は 01:05〜02:00。値段は本家のページが読むのと同じ SevenRooms の公開の GET（`/api-yoa/availability/ng/widget/range`）。枠の窓の Select は押していない（席を押さえる段の手前で止めた）。PC 1440 と SP 390。制作はフッターに The Place Beyond。
- **献立と日**：7つの献立（À La Carte・Fable Tree・Journey・Mindful・Topsy-Turvy・Top Seat・Lavender House）がそれぞれ札の絵（380×1000 のカルーセル）とページを持つ。予約の段に献立の欄は無く、人数（1〜6）・日・時刻だけ。どの献立かは日で決まる（12月の夜 Fable Tree £475・昼 £395、12/2 の昼は同じ 12:00 に Little Fable Tree £295 も並ぶ、1/14（木）Topsy-Turvy £365、3/3 À La Carte £265 と Journey £365）。
- **升**：221×55・角 12px・#3b5941 に白 15px 500（7.8:1）を4列（SP 2列）。2行目は枠の説明があれば献立の名前（12px で「The Fable Tree Christ…」と切れる）、無ければ「£365.00/person」、値段も無ければ空白（1/13 の 17:30・21:00）。名前と値段は同じ升に並ばない。request の枠は升ごと消し（12/12 は17枠中16）、最後に白の「Alert Me」221×55。
- **枠の窓**：幅 600・角 24px、通信0で開く。「Thu 14 Jan • 18:45 • £365.00/person」の1行、About、Cancellation Policy、Select 552×54。人数分の合計は無い。
- **人数**：3/3 の夜、1名は Top Seat の1枠 £650（飲み物とサービス料込み）、2名は8枠、4名は5枠・6名は1枠で The Journey の cost が £182.50。窓の本文の太字1文「50% of the menu price is payable at the time of booking, with the remaining 50% payable on the day」だけが理由で、升の額が前払いの額に替わる。詳細のページは「Payment in full in advance」、FAQ も全額。
- **暦**：2か月・升 44×44 の丸、受付の日 80日（12/2〜2027/3/31、月曜休み、火曜は 12/8・12/15 の昼だけ、12/21〜1/1 休み）。凡例なし。日を押して 188ms・51KB。
- **日の境目**：ロンドン 01:05 に開くと日の欄「1 Dec」・「We are fully booked for this day」、下の行「Today 2 Dec」（start_of_day_time 06:00）。
- **EXPERIENCES のタブ**：献立の札ごとに、空きの無い日は「No availability on this date」の下に「Next available date Thursday 14 Jan」と時刻5つ。
- **予約前の不安**：取り消しは FAQ・窓・API とも「7日を切る・来ない＝返金なし」の文だけで日付は無い。サービス料は FAQ が任意の 15%、SevenRooms の設定が 12.0。値段の幅は FAQ「£285〜£365」、枠は £265〜£650。受付の告知は「January and February 2027」のまま 3/31 まで受付中。
- **埋め込み**：一覧・詳細・予約の3ページに同じ iframe（`date=2025-09-18&venues=thefatduck,hindshead` の固定、詳細でも献立は選ばれない、隣のパブの空きも読む）。高さ 800px 固定で中は 1,602〜1,750px、SP の幅 306px。JSON-LD 0。
- **見た目**：サイトは紙の地 #fffdfa（紙の写真 334KB）・本文 #212529（15.19:1）・黒の Book a Table、赤 #ff0000 の斜体 22px の小見出し（3.94:1）。書体は Cormorant Garamond の1つを字間（0.2〜0.25em）と斜体で段にする。予約の段は SevenRooms の灰と店の緑 #3b5941、頭の帯 #585e59。
- **動き**：GSAP SplitText で語ごとに y→0・0.5s・stagger 0.15、scrub で大きな語を x ±200%、雲と鳥は left・top を動かす。reduce の指定なし。
- **重さ（PC / SP）**：トップ 35.22 / 35.09MB（ニュースの写真 10.8MB の1枚）、一覧 25.41 / 25.41MB、詳細 31.50 / 31.34MB、予約 16.41 / 15.07MB、FAQ 7.25MB。予約の段の無いトップ・FAQ でも embed.js 2,337KB を読む。

### BAO London（https://baolondon.com/ ＋ 予約 SevenRooms https://www.sevenrooms.com/explore/baokingscross/reservations/create/search ・カラオケ https://www.sevenrooms.com/explore/baoktv/reservations/create/search?venues=baocity,baoborough,baomary,baonoodleshop,baobattersea ・2026-12-06・ロンドンの台湾料理7店〔予約を取らない Soho を含む〕とカラオケ個室6部屋）
条件：2026/12/10（木）、人数 2・4・6・8・9（Kings Cross）と 2・4・6・12・20（カラオケ）。時間帯 Europe/London、計測は 01:10〜02:30。空きは本家の面が読むのと同じ SevenRooms の公開の GET（`/api-yoa/availability/ng/widget/range`・`/widget/experiences/range`）。時刻の升は押していない。PC 1440 と SP 390。
- **店の一覧（/bookings/bookings/）**：題 59px（SP 38px）の下に「We take bookings of up to 6 people.」と、歩いて来る客の席を多く残す1文、橙の枠の「Go to group bookings」。7店のカード（写真 317×234・角 12px、3列、SP 1列）の右上に赤 #f20000 の丸い札 61×26（SP 54×23）。予約を取らない Soho だけ札の言葉が「Walk-in only」（同じ赤・同じ形）。店の名前 22px、住所 14px #999（2.7:1）。札を押すと店ページへ行かずに SevenRooms の iframe（PC 1216×729、SP 354×721）を幕 rgba(0,0,0,.2) の上に開き、開くだけで 10.8MB（SP 11.7MB）。
- **店ページ（/restaurant/bao-kings-cross/）**：頭に7店の建物の絵の札 84×84（角 12px、名前 12px）を白い板に並べ、店から店へ直接移れる。動画の全面（Mux の HLS、PC だけ 2.0MB）に店名 59px。次の面に建物の等角の絵と住所、丸い枠の「Book a table・Delivery・Click & collect」（#7d7d7d、3.9:1）、月〜日の7列の営業時間（「12-10pm All Day」）。個室の面は部屋の等角の絵・「View in VR」・「Capacity and duration：12名・2時間」・「Call for Service」のボタンの説明・黒い「Book the Mezzanine room」320×46。
- **予約の面（SevenRooms）**：人数・日・時刻の丸い帯 920×67、その下に店の1文「up to 8 guests in the main restaurant and 16 in the Private Dining Room」と「Availability, Allergens and Accessibility」の札。升は黒 221×55・角 12px の4列で、同じ時刻に4つ（Christmas Menu・Counter - Christmas Menu・Counter Seating・Main Dining Room）。2名の 12/10 は 33時刻×4＝132本。API の request（満席）16本（12:45〜13:45・18:30・21:45・22:00）は升ごと消え、12:30 の次が 14:00。6名・8名は Counter の2種が消えて39本、上に「For your party size, we offer group booking spaces, which can be booked below.」。9名は Group Dining の4本だけ。
- **席の時間**：API の duration は2名で 60分（〜16:45）・75分（17:00〜17:45）・90分（18:00〜）、6名は終日 120分。画面には出ない。pacing_covers_remaining は 6〜20 で、升は同じ黒。
- **カラオケ（baoktv の GROUP DINING のタブ）**：5店を1つの面で探し、店の名前の下に部屋の札（等角の部屋の絵 320×224・部屋の名前・「Fully Private」・「10 Seated • 10 Standing」・説明3行・「Min Spend: £35」・時刻の升 178×55 を4つ＋「9 More times」）。同じ部屋が人数で2つの札に分かれる（Off Peak 2〜4名・Peak 5〜10名）。人数を替えても13の札は全部残り、札ごとに3通り：時刻の升／「No availability on this date」＋「Next available date Sunday 13 Dec」と次の日の升／「Select a party size of 5 or higher to view availability」（20名では「10 or lower」）。最後の升は「Contact Us」。2名：升のある札1・人数で外れる8・空きなし4。6名：6・5・2。20名：1・12・0。店の並びは升のある店が上に来る（2名は Battersea、20名は City が先頭）。タブを押すと API を42〜62本。
- **カラオケの値段**：£35 を1人の最低の飲食代として先に払い、2時間の中で飲食に充てる（部屋代なし）。FAQ には「木〜土の4名以下は1組 £150」。子どもの会の札だけ £15。
- **予約前の不安**：FAQ は店の取り消し「1時間前まで」、遅れは15分。SevenRooms の各升の cancellation_policy は「no less than 3 hour prior」。カラオケは24時間前まで全額返金（3〜5営業日）、24時間を切ると返金なし、人数を減らしても最初の人数の最低額。予約できる人数は一覧「6名まで」、FAQ「Marylebone・Borough 6名、City・Shoreditch 8名」、Kings Cross の予約の面「8名」、部品の設定 max_guests 16。受付は FAQ「3か月先まで」、部品の maxDaysOut 90。
- **部屋の定員の食い違い**：公式の部屋の札「Max」と FAQ と SevenRooms の札で、New York 10／12／12、Paris Texas 16／14／16、Pixel 14／12／14、Control 10／8／10。Taipei の最少は公式「11」、SevenRooms「15 or higher」。
- **日の境目**：ロンドン 01:13 に開くと日の欄が「5 Dec」で「We are closed on Sat 5 Dec. Book one of these upcoming dates.」、下に「Today 6 Dec」の行（Dishoom・sketch・The Fat Duck と同じ SevenRooms の振る舞い）。
- **データ**：JSON-LD 0（公式・SevenRooms とも）。地図は SevenRooms の面で Google Maps の埋め込み。
- **見た目**：地 #f9f9f5、字 #000（19.9:1）、札の赤 #f20000 に白（4.4:1）、group の橙 #ffa800（1.83:1）、カラオケは黒の地に放射状の赤→黄（#f20000→#ffc700）を字に切り抜いた題 36px。書体は Brown（自前の woff2 6本）1つ、大きさは clamp() で 11〜59px。予約の面は SevenRooms の Polymath。
- **動き**：トップは main の scroll-snap（y mandatory、面ごとに 100lvh）で5面。hover は opacity 0.15s cubic-bezier(.4,0,.2,1)。FAQ は Radix の開閉（高さの keyframes）。reduce は transition を消す1か所だけ。
- **重さ（PC / SP）**：トップ 2.94 / 2.43MB（うち JSON 1,531KB＝ほかのページのデータの先読み 10本以上）、一覧 3.07 / 2.75MB、店 6.81 / 3.62MB（動画 2.0MB は PC だけ）、予約の面 11.55 / 11.53MB（JS 9.1MB、Stripe 1,210KB・Maps・FullStory 310KB）、FAQ 2.73 / 2.41MB。

### Central（https://centralrestaurante.com.pe/ ＋ 予約 mesa 24/7 https://central.mesa247.pe/reservas/central ・2026-12-10・リマ・バランコの1店、体験2つ〔Menú Degustación 1630 PEN・Inmersión Central 3653 PEN〕）
条件：Menú Degustación・2名・2026-12-17（木）。人数 1・2・4・6 と Inmersión は予約の画面が読むのと同じ公開の GET（`/reservas/_api/v2cal/flexible-search`・`/v2cal/search`）で読んだ。時刻を押した先の個人情報の面までを、GET 以外の通信を止めて見た。計測 01:00〜02:00 UTC（リマは 12/9 の夜）。PC 1440 と SP 390。
- **段**：体験 → 人数 → 日 → 時刻 → 個人情報の5段。API は Zona（Sala 1・Sala 3 Nueva・Sala 2・Privado）も返すが、面は飛ばす。URL は5段とも `/reservas/central` のまま。PC は帯 1440×76（ぼかし 30px）に5つの段の名前を等分に置き、選び終えた段は名前が値に替わる（「Menú Degustación」「2 Personas」「Jueves, 17 de Diciembre」「12:45 PM」）。SP は帯 390×80 に「Hora 4/5」（16px Bold＋12px #7a7a7a）と「Menú Degustación · 2 Personas · Dic 17 · Elige Hora」（12px）。押して次の面まで 41〜100ms、通信は体験 2KB・時刻 5〜10KB・暦 79KB。
- **体験と人数**：体験のカード 800×105（2px の白い輪・角 15px、名前 Manrope 20px、説明 16px、値段は説明の文の末尾「1630 PEN」で API の price は "0.00"）。体験を選ぶと `available_paxs` が Menú [1〜6]・Inmersión [2〜6] で、人数の丸 40×40（SP 38×38）をその数だけ出す。7名以上は升を作らず、体験と人数の面の下に1行でメールへ。
- **暦**：v-calendar 2.4.1、PC は2か月・SP は1か月、日の升 36×36・18px。空き＝白い輪、休み・過ぎた日・満席＝rgba(135,135,135,.6) の取り消し線（同じ見た目、約2.1:1）、凡例なし。日の状態は 2026-07-01〜2027-04-30 の304日を一度に取る（79KB）。Menú・2名は空き 113日・待ちの名簿だけ 6日（12/9・12/26・12/28〜30・1/2）・待ちも無い満席 4日（12/24・25・31・1/1）。人数で待ちの日が 1名 9日・4名 5日・6名 7日と変わる。Inmersión は1名だと 119日すべて待ちだけ（升に1が無いので出会わない）。
- **待ちの名簿**：暦の右上の「Ver lista de espera」（目の印・1px の白い輪の丸い枠）で待ちの日を足す。足した日は空きと同じ白い輪になり、ボタンは「Ocultar lista de espera」（目に斜線）に替わる。
- **時刻**：日を押すと同じ面の暦の下に2段。「Hora」は1行の升（PC 250×36・SP 102×36、角 22px、15px／30px）、「Hora con lista de espera」は2行の升（246×55.8・SP 98×48.6、下に「Lista de espera」）。色は同じで、見出しと2行目の言葉で分ける。12/17・2名は昼 12:45〜13:30 の4枠が空き、夜 19:00〜20:30 の7枠が待ち、18:45（満席・待ちなし）は升ごと消す。ホバーは地を黒に。升を押すと確かめの面なしに個人情報の面へ。
- **締め**：枠ごとに `max_bookable_timestamp`。昼の4枠は 10:45（最初の 12:45 の2時間前）、夜は各回の1時間前で最後は 18:15、Inmersión（10:00・16:00・17:30）は48時間前。画面には書かず、過ぎた枠が消える。
- **予約前の不安**：個人情報の1つ目の面（居住国・都市・言葉・アレルギーが必須で、入れる前から赤い枠）の「CONTINUAR」の先に、`schedule-data` の「Políticas de Cancelación de Reservas: Menú Degustación」「S/ 3,260.00」（2名×1,630）、7日前（cancellation_hours 168）からの変更・取り消しは1名 S/ 1630、カードは保証だけ・確かめに S/ 1 か USD 1 を一時的に引く、当日の支払いは自由。決済は Izipay（payment_type "D"）。入力の面は5分で作り直す（「04:43 min」）。規約のリンク /terminos-y-condiciones.html は 404、公式の /terms に取り消しの語0。
- **公式との食い違い**：公式の /reservations は体験3つ（Theobromas Lab を含む）・1〜6名・「Reservas disponibles hasta finales de Marzo 2027」、予約の画面は体験2つ・Inmersión 2〜6名・4/30 まで空き。営業の夜は公式 19:00 から、枠は 18:45 から。
- **データ**：公式は Restaurant（award 3件・openingHoursSpecification 昼 12:45〜13:30／夜 19:00〜20:30・OfferCatalog の Offer 3つ〔eligibleQuantity 1〜6、price なし〕・acceptsReservations に予約の画面の URL）。予約の画面は Restaurant＋ReserveAction（priceRange "S/ 568"）。入力 14 のうち 11 がラベルなし、画像 6 つとも alt なし。
- **見た目**：公式は地 #f2f2f2・字 #222（14.21:1）、PP Editorial New Ultralight（本文 14px／20px・題の斜体 32px）と PP Editorial Sans（10px・字間 1.5px の大文字）。予約の画面は頭 #000 67px、海・岩・雪・苔の4枚の写真の背景（webp 314KB）に、rgba(0,0,0,.3) の面＋backdrop-filter blur(30px)・角 24px・余白 40px、字 #fff、Manrope（TTF 4本）。
- **動き**：公式は動画4本（autoplay・muted・loop なし・poster なし・preload auto）、reduce 0。予約の画面は Bootstrap の .15s ease-in-out の色の切り替えだけで、段の差し替えに動きなし。
- **重さ（PC / SP）**：公式トップ 17.00 / 17.54MB（動画 16.1MB、開いて12秒で 26MB）、/reservations 10.60 / 10.61MB（動画 9.6MB）、予約の画面 4.25 / 4.34MB（Izipay で払う店なのに Kushki 623KB・Culqi 545KB を最初の面で読む）、/terms 1.18 / 1.15MB。

### 権八（https://gonpachi.jp/ ＋ 予約 トレタ https://yoyaku.toreta.in/gonpachi-nishiazabu/ → gonpachi-nishiazabu.toreta.at ・2026-12-14・東京などの和食11店〔蕎麦・串6、寿司2、海苔手巻き1、天ぷら1、海苔手巻き・串1〕）
条件：西麻布店（260席・11:30〜27:30）・大人2名と7名・12/15・12/19・12/24。空きの読み出し（_serverFn への POST、中身は store・year・month・seats だけ）は通し、席種を選んだ所で止めた。計測 2026-12-14 10時ごろ（日本時間）。
- **入口**：公式の店舗一覧は業態の見出しの下に3列のカード（写真 453×302）で、行の順は全店同じ「SHOP PAGE → WEB RESERVATION → TEL｜MAP」（Archivo 14px 700、SP 12px、WEB RESERVATION 185×21）。予約を取らない原宿は行の代わりに「ご予約は承っておりません / We're walk-in only」、電話の無い那須は TEL の行が無い。9店は yoyaku.toreta.in、渋谷だけ reserve.toretaasia.com。店舗一覧のページのナビの「WEB予約」は浅草吾妻橋の予約へ（選んでいない店の予約に飛ぶ）。
- **予約の入口**：写真 800×356・店名 24px・「ネット予約は24時間いつでも受付中です。」・緑のボタン「内容を確認して予約開始」398×60（#1ea941 に白、3.09:1）。押すと /select（92〜115ms、23本 202〜243KB）。店の URL の行が「http://www.gonpachi.jp/nishiazab」で切れ、別のページ（ビールのコース）へ移る。
- **お願い**：入力の前に8項目（満席でも電話なら・連日の仮の予約は取り消す・席は選べない・2時間制・別々の会計は不可・1か月より先と大口は電話かメール・15分遅れで取り消しの扱い・名前は日本語か英語）を日英（一部韓）で。最初は約140px で切ってぼかし「スクロールして続きを読む」。同意の印は無い。SP で「ご予約内容［必須］」は y=375。
- **人数**：1本の欄 358×56（角 10px）を縦線 1px×36px で「大人｜お子様」に分ける。大人 1〜7名・子ども 0〜7名。大人を選ぶまで日付の欄は disabled、選ぶと今月と来月の枠を2本読む（SP +81KB／PC +185KB）。
- **暦**：欄の中に1か月、升 40×40・16px、日曜 #d93b32・土曜 #458de4、選んだ日は緑の丸。過ぎた日・29日先より後（12/14 に 1/13 以降）・その人数で空きの無い日を、同じ灰 #bbbfc4（1.85:1）で disabled、凡例なし。2名は30日すべて空き、7名は12月の 19・25・29・31日が押せず、空きのある日も昼 11:30〜15:00 だけ（1日 1〜15枠）。
- **時刻**：15分刻み・1枠2時間（endSeconds−startSeconds＝7200 で全枠同じ）、11:30〜24:45 開始の最大54枠。最後の 24:45＋2時間＝26:45 は店の Food L.O.。日を押すと時刻を1つ自動で選ぶ（12/15 は 17:00、12/19 は 16:00、12/24 は 15:30＝どれも夕方の空白の直前）。升は 3×3 の9つだけ（114×44、PC 195×44、角 10px、14px 700、空き＝白地に緑の字 3.09:1）：選んだ時刻を真ん中に、前の空き4つと後ろの空き4つ、足りない所は「-」（#e8eaeb 地・押せない）。押した升が新しい真ん中になる。空いていない時間は詰めて並べ、12/19 は「16:00」の右が「22:15」で印は無い。
- **付近の日付の空席状況**：升の下の開閉（350×41）。選んだ日の3日前〜7日後の11行（338×52：「12/21（月）」＋札「空席あり／空席なし」＋›）。開いても 0KB（読んだ月の枠から作る、58〜79ms）。行を押すとその日へ。7名で 12/24 を選ぶと 12/25・12/29・12/31 が「空席なし」。
- **席種と送る**：席種の欄は「指定なし」1つだけだが、押すまで「この条件で連絡先の入力へ」358×62 は #a5ddb3 に白字（1.54:1）で押せない。押すと #1ea941。
- **予約前の不安**：西麻布店の公式にも予約の面にもキャンセルの決まりは無い。17時以降の最低料金 1名 1,500円（税込 1,650円）は公式の MENU だけ。トレタの規約 第3条：店の規定に従う、キャンセルプロテクションの店は予約時にカードの与信枠を取り来店から7日ほどで解放、デビットカードはすぐ引き落として数日〜数週間で返す。
- **データ**：公式は Yoast の Organization・WebPage・BreadcrumbList だけで Restaurant なし。予約の面は JSON-LD なし。空きの応答は枠の一覧（businessDate・startSeconds・endSeconds・startAt）で残りの数は無い（12月・2名 468枠 83KB、1月 593枠 106KB）。コースは空（seatOnlyWhenNoCourses）。
- **見た目**：公式は黒い帯 #191919・紙の地紋（画面で #e3e0d8）・Noto Serif JP（章の題 28px 600 字間 2px、英字の添え 15.4px、本文 14px／25.2px）。予約の面は Noto Sans JP の自前 woff2 2本・Tailwind 4・緑 #1ea941・線 #dddfe1・字 #303236。
- **動き**：公式は Divi の .3s・all .2s ease-in-out、@keyframes 72、reduce の指定 0。予約の面は Tailwind の既定 150ms cubic-bezier(.4,0,.2,1)、reduce 5か所。
- **重さ（PC / SP）**：トップ 31.70 / 30.13MB（Noto Serif JP の丸ごとのファイル10本 27.1MB：ttf 7.82MB・woff 4.31MB・woff2 2.7〜3.1MB×5）、店舗一覧 13.35 / 11.91MB（書体 9.22MB）、西麻布店 5.49 / 5.40MB（地図 1.59MB、書体は 251KB）、予約の面 3.79 / 3.80MB（main.bundle 1.92MB）、規約 4.94 / 4.93MB。

### 天のめし（https://tennomeshi.com/ ＋ 予約 ebica https://booking.ebica.jp/webrsv/vacant/e014009386/32799?isfixshop=true&language=ja ・2026-12-16・京都の天ぷら2店〔祇園本店・三条河原町店〕）
条件：祇園本店・大人2名／6名／7名／1名・12/16〜12/29。同意 → 升 → コースのカード → コースの窓まで。「このコースを予約する」とお客様情報は押していない・入れていない。計測 2026-12-16 10時ごろ（日本時間）。
- **公式の入口**：右下に position:fixed の「ご予約はこちら Book Here」（PC 130×130・SP 80×80）があるのに、開幕の巻物（#op）が上に重なり、押せるのは PC で scrollY 13,189px（14.7画面）・SP で 17,600px（26.5画面、それまで opacity 0）から。押すと #store（PC 28,170px）。店ごとの「reserve」152×39 は y 28,400。SKIP は cookie accessdate が今日のとき（同じ日の2回目）だけ出る。開幕の TEMPURA の丸（146×146）が実は SKIP と同じ処理で、押すと 1,187ms で 13,349px。ebica へ直行する「予約する reservation」（地 #716458）は CSS が残り、HTML ではコメントアウト。
- **お店からのお願い（STEP 1）**：閉じた本文＋「全文を表示する」、同意の欄［必須］。1行目が系列の店へのリンク「京都天ぷら天のめし 三条河原町店／近隣の店舗はこちら！」。120分制・人数の変更は前日まで・当日の取り消しと人数変更は「キャンセル料」（額なし）。
- **人数**：大人 select 1〜14（三条河原町は 1〜15）・子供の select。欄の直下に 12px「15名以上の予約は問合せください」。
- **週×時刻の升**：今日から7日×15分ごと41行（11:00〜21:00、API の time_unit 15・time_type 1／2 で境目 15:00）＝287升を、max-height 400px・overflow-y auto の箱に。表は 1,410px、日の見出し 48px は貼り付く。升 44×24（SP 34.7×24）・角 6px。○ #eb874d on #fff0d9（2.31:1）、× #bfbfbf on #f0f0f0（1.61:1）、選ぶと #eb874d に白の ✓。凡例は表の真上に3つ（○予約可能・×空席なし・- 予約時間外、12px #656770）。タブ すべて・ランチ・ディナー（SP 114×36）。前週／翌週で在庫 7本＋時刻 1本（+102KB）。
- **在庫のデータ**：日ごとの /booking/v2_1/stocks（約15KB）に人数 1〜14 × 41枠の sets（その人数で入れる組の数）。画面は0なら×・1以上なら○で、数は出さない。2週間 574枠の×：1名 0%・2名 3.5%・4名 9.8%・6名 18.1%・8名 27.4%・10〜14名 44.1%。12/16 は 7名で39枠×、8名では夜の19枠だけ×（人数が増えると空く時刻がある）。
- **人数を替えると**：選んでいた升が外れ、STEP 3 は「上で予約条件を指定すると予約可能なコースが表示されます」へ戻る（6名で 127ms、升の塗り替えに通信なし）。
- **コース（STEP 3）**：升を押すと /booking/courses?date&time（人数は送らない）。12:00 は6枚（席だけ・9,350・7,150・テイスティング 4,950・ベジタブル 4,950・ランチ限定 3,300円）、18:00 は4枚（ランチの2つが消える）。公式のメニューの「LUNCH ONLY（OPEN〜15:00）」と同じ線。カードは写真・名前・「7,150円 (税込)」・説明1行・›、li に role="button"。
- **コースの窓**：全画面。写真 → 名前 18px 700 → 値段 → コース内容（閉じた本文）→ 注意事項(必読)（赤い「アレルギーについて」「キャンセルポリシー」：コースの当日キャンセル・人数減はお料理代を全額）→ 下に貼り付く「このコースを予約する」199×40（#232531 に白 15.21:1）。席だけの窓は5行＋「ディナータイムは別途サービス料10%（税込）」——この1行はコースの窓と公式のメニューに無い。
- **予約日の窓**：欄 358×44 を押すと中央の白い窓。升 35×35 の丸、月送り 48×48、今日 #eb874d、過ぎた日 #d0d0d0。受付は 2026-12-16〜2027-03-16（90日）で端の月の › が disabled。暦に空きの印は無い。
- **予約前の不安**：合計は無い（コースは1名の値段だけ、人数を掛けた額もサービス料も出ない）。支払いの語なし。STEP 4 の「お店からのお得な情報をメールで受け取る［必須］」は「はい」が初めから選ばれている。「予約内容を確認する」358×56 は必須がそろうまで #f0f0f0 に #bfbfbf（1.61:1）で、上に必須の文が9行並ぶ。
- **言語**：祇園は公式のリンクが language=ja、三条河原町は指定なしで端末の言語（en-US では英語）。
- **データ**：公式は Yoast の CollectionPage・BreadcrumbList・WebSite だけで Restaurant なし、h1〜h3 0、img 114枚のうち alt なし 92。ebica は JSON-LD 0・h1 1・h2 5。API は config_vacancies（お願いの文・人数の上限）・stocks・times・courses・max_stay_time（"300"、courses の stay_time は 120）・祝日の JSON。
- **見た目**：公式は地 #f2f3ec＋和紙の画像、色の指定は7つだけ（#000・#fff・#868686・#716458・#33271d・#1c1c1c）。Shippori Mincho B1＋Zen Kaku Gothic Antique、大きさは calc(n / 1280 × 100vw)（SP は ÷375）で 10〜36px の13段、縦書きの指定 65。ebica は Noto Sans JP 16/24px・#44403c（10.27:1）・橙 #eb874d・PC は幅 900px の白い面に地 #eeeeee。
- **動き**：公式は GSAP 3.12.5＋ScrollTrigger の scrub 125本・pin 5、Lenis 1.1.9（PC だけ、duration 1.2・easeOutQuart）、keyframes 19、reduce の指定 0。ebica は色の 150ms。
- **重さ（PC / SP）**：公式トップ 14.48 / 15.87MB に加えて HTML 10.98MB（転送 8.19MB）——Instagram の 42px の印の SVG の pattern に 2497×2497 の PNG 8.17MB を base64 で。Google Fonts の CSS 1,124KB。ebica 祇園 5.53 / 5.54MB（GTM 2,092KB＋Facebook 1,216KB で6割）、三条河原町 5.55MB。

### Côte Brasserie（https://www.cote.co.uk/ ＋ 自前の予約の面 https://www.cote.co.uk/book-a-table/step1〔Next.js のサーバーアクション、在庫は OpenTable〕・2026-12-19・英国のフレンチ・ブラッスリー69店）
条件：Covent Garden（OpenTable 175638）・12/19（土）と 12/23（水）・1〜13・20・24名。場所→人数→日→時刻まで。CONTINUE は押していない（押すと POST /book-a-table に `{"restaurant_id","party_size","date_time","reservation_attribute"}` を送る＝OpenTable の席の押さえと同じ形。Playwright で送らずに止めて読んだ）。計測 2026-12-19 英国時間の朝。
- **欄**：Location → Guests → Date → Time の4つを縦に（PC 346×48・SP 342×48・線 1px #101e49・字 16px／500・ラベル 12px）。店を選ぶまで下の3つはラベルも欄も #2b2f88 の50%（実効 #9595bb、2.78:1）。選んでいる欄は地が blue に反転。初期値は 2 people・今日・19:00。CONTINUE 282×44 は時刻を選ぶまで灰。
- **面の出し方**：欄を押すと、PC は右半分の写真（720×768）の上に 688×736 の面が開く（線 1px、頭に「Select location／guests／date／time」18px）。SP は下から 452px の引き出し（取っ手 104×4・上は灰の幕）。選ぶと面が閉じて写真に戻る。
- **場所の面**：検索欄と 69 店のボタン 336×48 をアルファベット順。押した時点で1日分の空き（2名 23.5KB・人数で 7.7〜24.7KB・0.5〜1.3秒）と、祝日の営業時間・人数の上限 20・曜日ごとの営業時間を別々のサーバーアクションで取る。日付は "2026-12-19T12:00" を基準に1日分。
- **時刻の面**：営業時間の15分ごとの升を全部並べる（土曜 08:00〜22:30 の59・水曜 08:00〜21:30 の55、最後は閉店の30分前）。空いていない升は `border-dashed opacity-40 cursor-not-allowed` で押せない。2名の 12/19 は 37升が実線（API の times 37件と一致）、11:45〜14:00 と 16:00〜18:45 の22升が破線。開くと選んでいる時刻の位置まで送られている。
- **人数で替わる空き**（12/19）：1名 39・2名 37・3〜4名 26・5名 23・6名 22・7〜8名 20・9〜11名 14・12名 15・13名 11・20名 8升（59升のうち）。
- **時刻を黙って替える**：今の時刻が空いていないと、一番近い空き時刻に替える（19:00 → 4名 20:15・13名 21:45・20名 22:30、20名で 12/24 にすると 22:30 → 21:30）。面にも欄にも何も出ない。
- **人数の面**：1 person〜20 people と「More than 20 people」。押すと 21〜150 のボタンに広がる。21名からは題が「Make an enquiry」と3行の文（over 20・48 hours’ notice）に替わり、日付が 12/19 → 12/21（48時間後）へ動く。
- **暦**：react-calendar に線の升（PC 高さ 50・SP 48×48、隣と -1px 重ねる）。過ぎた日は 40%、選んだ日は反転。13か月（2026年12月〜2027年12月）で › が止まる。空き・休みの印は無い。
- **取り消し**：API の取り消しの決まりは 9名まで `{}`、10名から全部の升で `{"type":"Hold"}`。予約の面には0語。FAQ はカードを預けて 48時間前・1名 £10、規約は 72時間前・1名 £10、人数を減らすのは FAQ で 24時間前。21名からの返事は面で「48 hours’ notice」、FAQ で「2 working days」。FAQ は「外の席を選べる」と言うが欄が無く、空きの席の区分は Indoor の1つ（Covent Garden は outsideArea: true、69店のうち43店）。
- **店の一覧**：地図（MapLibre＋LocationIQ のタイル 1.53MB）に 69 の同じ印。場所で探すと「TOP 3 CLOSEST LOCATIONS」（Oxford 0.2・Newbury 24.4・Henley 21.2 mi で近い順でない）と69店の名前。カードや空きは無い。
- **店のページ**：写真の全面に店の名 60px（SP 36px）・住所・電話・BOOK NOW。BOOK NOW 4つのうち2つは ?brasserieId=175638、大晦日の催しは &date=2026-12-31 まで入れて予約の面を開く。JSON-LD Restaurant に休日の営業時間4日と acceptsReservations。
- **見た目**：blue #101e49・beige #fffbee（15.56:1）・見出しの brown #82563a（6.07:1）の3色。書体は SangBleu Versailles（題 60／30／24px）と SangBleu Sunrise（18／16／12px）を next/font で4本 214KB、太さは1つずつ。動きは色の .15s・メニューの幕 .2s・押さえを待つ点 1.5s、reduce の指定は1か所。
- **重さ（PC / SP）**：予約の面 2.71 / 2.70MB、トップ 6.22 / 5.24MB、店 7.60 / 6.58MB、一覧 6.62 / 7.61MB、FAQ 4.74 / 4.91MB。予約の面以外は Freshworks のチャット 2,029KB が乗る。SP は予約の暦を開いた数秒後に Exponea のニュースレターの窓が下 60% を覆い、日の升が押せなかった。

### Mugaritz（https://www.mugaritz.com/en/ ＋ 自前の予約の段 https://reservas.mugaritz.com/reservas-detalles/nueva-reserva/en〔jQuery の pickadate 3・Vue・Cloudflare Turnstile〕・2026-12-23・スペイン・バスク、エレンテリアの1店、コース €319）
条件：2026-12-23 は季節（2026年は5月1日〜10月25日）の外。人数 1・2・6・14・15・30、日 2027-01-08・05-07・05-08・05-10・06-04 を読んだ。名前・連絡先・カードの欄には触れていない。PC 1440 と SP 390 で計測。
- **最初の窓**：予約の段を開いて 600ms 後（300ms で灰の幕が fadeIn、さらに 300ms で opacity）に 600×434 の窓（角 8px・余白 40px）。題「Welcome to Mugaritz’s booking system.」32/40px、本文 16/20.8px で前金を5つ言う：1人 €145・コースは飲み物なしで €319（税込）・会計から引く・日を変えるか人に譲れる・返さない。ボタンは1つ「Understood」157×44・24px・黒・角 100px。SP は右上に × も。
- **欄の順**：人数（input type=number・min 0・初期値 0・450×28・下線 1px）→ 日付。**人数が0の間は日付の欄が disabled**。人数を変えると placeholder を「Checking availability...」にして POST ajax-disabled-days-new（comensales）、272〜388ms で返ると暦が自分で開く。人数の (i) 24×24 は fadeToggle 300ms で「1卓14人まで、超えると2卓以上を並べ、前金はコースの税抜の50%」。
- **暦**：pickadate 278×327・升 36×36・月曜はじまり・年の select は100年分（1977〜）・Today と Close。押せない日は #ededed に #969696（2.53:1）、選んだ日は #5280ff に黒（5.89:1）。凡例は無い。
- **押せない日の作り方**：disable を全部 → flip → 昨日まで → 返ってきた日。返ってきたのは今月の残りの9日（2026-12-23〜31）だけで、人数 1〜30 で同じ。結果 **2027-01-01 から先は季節の外も休みの月〜木も全部押せる**。押すと ajax-available-hours が `{"estado":"disponible","horas":[]}`（5日とも）を返し、画面は「Booking time*」と凡例だけで文は0。
- **時刻の札**（CSS と JS から。季節の外で画面では札0）：高さ 28px・余白 9px 12px 8px・縁 1px #000・角 60px・間 16px。ホバー #ededed、選ぶと縁と字が #5280ff（白地 3.57:1）。**満席は同じ大きさで縁だけ dashed**（estado が completa、または 15:00 前で comida_completa・15:00 以後で cena_completa）。凡例は札の下に常に「○ Available／点線の○ Waitlist available」12px・印 8×8。時刻は 昼 12:30・12:45、夜 20:00・20:15 の4つ（左の柱にも同じ）。昼夜は時刻の16時で分けて隠し欄 turno_reserva 1／2。
- **待ちの名簿**：満席の札を押すと「There is no availability on the desired dates」の箱と「Add to the waiting list」（縁 1px・角 100px・14px）。押すと Date from*・Date to* の2つの暦（Clear つき・ajax-disabled-days-lista-espera）で幅を聞き、始まりを選ぶと終わりの min がその日になり、空なら同じ日が入る。名簿はカードの4欄（番号・種類5つ・期限・CCV）が必須。
- **左の柱**：320px・#f7f7f7・角 8px・余白 24px に、2026 SEASON（5/1〜10/25）・CONTACT（電話の受付が11〜4月は月〜金、5〜10月は水〜日）・TIMETABLE（到着の時刻4つと Friday, Saturday and Sunday noon and evening）・LOCATION。見出し 12px、本文 14px/18.9px。SP は欄の下へ回り、画面の下に暦の印の黒い丸 48×48 とメニュー 56×56 の帯。
- **予約前の不安**：前金の決まりは4か所で言い方が違う。窓（上）・送信の上の青い字の箱（#5280ff 14px、白地 3.57:1。「正当な不可抗力を除き返さない・取り消しは確認のメールに返信か電話」）・カードの (i)（「申し込みの時点では請求しない」、cancellation policy のリンクは href=“” で行き先が無い）・FAQ（人数の変更は48時間前まで、以後は €145／人を失う。無断は日を変えることも譲ることもできない。「2065 season」の打ち間違いと途中で切れた文）。カードはこのページの input に直に入れる（jquery.creditCardValidator で Luhn を確かめる）。送信の前に Turnstile。
- **データ**：サイトは Yoast の WebPage・BreadcrumbList・WebSite だけで Restaurant も ReserveAction も無い。予約の段は JSON-LD 0・html lang=""・欄 27 のうちラベルなし 16・h1〜h3 0。14人を超えた注意（#aviso10）は、ページに無い #num-ninos を足すので NaN になり出ない。
- **見た目**：サイトは CSS 変数に5色（--amarillo #ffff52・--cyan #80ffff・--verde #87ff87・--rojo #ff4b4b・--azul #5180ff）、字は黒、ボタンは黒の丸い札。書体は ABC Diatype 1つ（woff2 68KB、予約の段では "Mugaritz" の名前で同じ字）。トップの h1 80/84px・字間 -3.2px（SP 32/33.6px）、メニュー 24px。トップは画面を縦に割った幕（黄の文の面／写真の面）で、--curtain-x を GSAP で 0.5s power2.inOut に 50 → 0／100。黄の面の青い字は白に mix-blend-mode: difference。
- **重さ（PC / SP）**：トップ 6.31 / 4.34MB、体験 11.06 / 8.86MB（頭の動画 5,038KB）、予約の段 4.03 / 4.01MB（Turnstile 3.2MB）、FAQ 3.61 / 3.61MB。サイトの3ページは reCAPTCHA の recaptcha__ja.js 866KB を3回読む（2.60MB、フォームの無いトップでも）。予約の段は使わない Google Fonts の CSS を3本。

### Big Mamma Group・Pink Mamma（https://www.bigmammagroup.com/en ＋ 予約 SevenRooms https://www.sevenrooms.com/explore/pinkmamma/reservations/create/search?venues=eastmamma,pinkmamma,obermamma,mammaprimiparis,pizzeriapopolarebourse,libertinoparis ・2026-12-26・ヨーロッパなどのイタリアン多店舗、パリ 9区の1店〔4階建て、予約と予約なしの席〕）
条件：日本時間 12/26 10:00 前後（パリ 02:00）。公式は Nuxt＋Sanity。SevenRooms は 2名・11名、12/26〜2/4 の41日を API で読み、窓は 2名 1/9 19:30・11名 1/9 21:45 まで（Selectionner は押していない）。PC 1440 と SP 390。
- **一覧（/italian-restaurants/france/paris）**：題「Book, Delivery, Privatisation」110px（Book だけ濃い）→ 国の丸い札 11（10px・枠 .5px）→ 町の斜体 6 → LIST／MAP → カード 9枚3列。カードは写真の全面に名前 35px 大文字・「4.7 ★★★★★ (54865)」・住所・札（NEW・BAR・CLICK & COLLECT）・MENU と「Book a table」95×36（角 3px）。**予約を取らない2店（La Felicità・No Entry）は同じ場所が「See more」**。値段と空きはカードに0。
- **人数で3つの入口**：店のページの「Bookings, Privatisations, and everything else」に箱4つ（題 Lora 26px）：With or without reservation (up to 10 guests)／Big Groups (11 - 25 guests)〔ボタンは party_size=11 と venues に1店を足した SevenRooms〕／Private Hire (26+ guests)〔問い合わせ〕／Gift Vouchers。**SevenRooms の人数の欄は 1〜25名を1本で並べ**（max_guests 25）、11名を選ぶと黙って団体の枠に替わる：1/9 は 45升のうち 12:15・15:00・21:45 の3つ、升の2行目「GROUP MENU 55 €」、席 180分、窓の題「SHARING IS CARING」で 1名 €65。合計（11×65）はどこにも出ない。
- **条件の帯**：PC 918×66・角 50px に Personnes・Date・Heure（各 306×66、名前 12px #707070・値 15px）。SP は 358×72 の1本の札（虫めがね・2・25 déc.・Tous les horaires）→ 押すと「Rechercher une réservation」の全画面（3段、日付は1か月の暦が開いた状態、下に Rechercher）。
- **既定の日と受付**：start_of_day_time 06:00 で、パリ 02:00 に開くと既定の日は前日の「25 déc.」と「Nous sommes fermés le ven. 25 déc.」（sketch 2026-11-28 と同じ）。暦（PC 2か月）は今日から90日押せる（valid_dates 12/26〜3/25、maxDaysOut 90）が、升が押せるのは 1/24 まで。**1/30 のような受付前の日も満席と同じ「Aucune disponibilité ne correspond à vos critères de recherche.」**。受付の言い方は「30 jours à l’avance」（面）・「30 days in advance at 9:00am」（店の FAQ）・「one month in advance」（問い合わせの FAQ）の3通り。
- **時刻の升**：221×55・角 12px・#11563f に白 15px（8.65:1）を4列、押せる時刻だけ（1/9 の2名で 45升中22）。シフトは平日 昼 60分（12:00〜14:15）／夜 90分、土日は ALL DAY 90分。升のデータは15分ごとの pacing_limit 100 と残り 31〜100 を持つが画面に出さない。どの升も require_credit_card true・cost 0（save_for_later）。
- **ほかの店**：venues= の6店で「Disponibilité à nos autres adresses」を開くと、5店が写真 92×92・名前・住所の行と、横に送る升 150×55（縁 1px・角 12px）。升の2行目に席の場所「COMPTOIR／INTÉRIEUR / INTERIOR／TERRASSE」（East Mamma）・「Comptoir / Counter／Salle intérieure／Terrasse」（Ober Mamma）。上には「Si vous ne trouvez pas…, réserver une table chez Mamma Primi」の1行と「Autres dates disponibles」（3日分）。
- **窓と取り消し**：升を押すと 600幅の「Reservation Details」：写真 552×270 → 日時 → 英語の注意（15分で席を回す・席の場所は選べない）→ 同じ内容の仏語 → **一番下に「Politique d’annulation」48時間前まで、遅い取り消しと無断は 1名15€**（checkout-details の policy と同じ文）→ Selectionner 552×54。店の FAQ「CANCELLATION POLICY」は「no-show fees may apply」で数字なし。
- **営業時間**：店のページの7日の表で今日（土曜）を枠で囲む。JSON-LD の OpeningHoursSpecification・SevenRooms のシフトと同じ値。
- **データ**：店のページに Restaurant・OpeningHoursSpecification・AggregateRating（4.7・54,865）、問い合わせに FAQPage、一覧は0。SevenRooms の面は en-GB でもフランス語（default_language_code fr）。/en/italian-restaurants/pink-mamma は 500。
- **見た目**：Tailwind の bean #321108 と floral #FFFDF4（16.9:1）、差し色 plum #802965。題とボタンは Instrument Serif（字間 −3%）、本文 Lora 200 16/20.8px、札は Red Hat Display 600 大文字 10〜16px（3書体で woff2 88KB）。動きは marquee 120s linear と予約の引き出し .3s cubic-bezier(.25,0,0,1)、reduced-motion の規則 0。
- **重さ（PC / SP）**：トップ 9.82 / 9.17MB、一覧 8.04 / 7.88MB、店 9.03 / 8.15MB、SevenRooms 30.29 / 27.36MB（店の写真の PNG 7枚で 18.8MB）、問い合わせ 6.82 / 6.86MB。公式はどのページも HTML 2.1〜2.2MB（Nuxt の payload）と reCAPTCHA 866KB を3回。

### 京鼎樓（https://jin-din-rou.net/ ＋ 予約 トレタ https://reserve.toretaasia.com/jindinrou8 → jindinrou8.toreta.at ・2026-12-31・台湾の小籠包の7ブランド34店〔日本30・台湾2・ベトナム1・タイ1〕）
条件：公式の店舗検索・恵比寿本店・アレルギーのページと、トレタの入口だけ。入口の「内容を確認して予約開始」は押すと /select（robots.txt で Disallow）に移るので、その先（暦・時刻）は見ていない。計測 2026-12-31 10時ごろ（日本時間）。
- **店舗検索**：日付・人数は無く、地域とブランドだけ。地域は見出し3つ（東・西・海外、明朝・朱 18px）の下に都道府県のラジオを件数つきで「全て（17）」「東京（8）」…（行 26px・16px）。ブランドはロゴの升 150×102（SP 172×117）×7 のチェックボックス、選ぶと朱 2px の縁。どちらも押すと GET で読み直し（PC：地域 5,507ms・+11,615KB、ブランド 4,858ms・+5,876KB。SP：1,381ms）、結果の見出し「検索結果 該当件数 8 件」（件数は朱 32px、SP 18px）まで自動で送る。地域の件数はブランドを選んでも変わらない。東京＋鼎's は「該当する店舗はありませんでした。」の1行だけ。
- **SP の地域**：3地域とも閉じた開閉で、開くのは 30×30 の丸いボタン（字・aria-label・aria-expanded なし）だけ。見出しを押しても開かない。開くと 0→166px。
- **店のカード**：角 40px・#f9f7f3、PC 1098×612。写真 406×274（SP 310×209）、店名 ten-mincho 24px（SP 20px）字間 .1em、住所・Google map のリンク。朱の丸いボタン2本「03-6382-8552」（字は番号そのもの・tel:）と「WEBで予約」各 200×50（SP 153×46）。その下に朱 14px の注記「※ご予約受付 ランチ：1月11日〜/ディナー：12月10日〜」（アトレ中野）・「電話受付時間：10:00〜15:00／17:30〜」（恵比寿本店）。営業時間は縦の罫の表で「■年末年始」の段に 12/30・12/31・1/1・1/2〜 を1行ずつ。黒 #484848 の「店舗詳細・メニュー」210×50。
- **予約の手段（34店）**：電話＋トレタ 22（reserve.toretaasia.com 20・yoyaku.toreta.in 2）、電話＋トレタ以外の WEB予約 1、電話だけ 7、どちらも無し 4。無い店はボタンを出さないだけで、言葉で言わない。
- **予約の入口の札**：全ページの右下に雲の形の朱の札「店舗詳細 ご予約はこちら」170×142（SP 123×105、fixed 右20・下30、z-index 1000、字 15px 500 字間 .15em、ホバーで形だけ scale(1.09) .5s）。行き先は店舗検索。店のページでは同じ形の小さな札2枚「電話予約」「Web予約」104×87（SP 91×75、間 10px）に替わり、tel: とその店のトレタへ。
- **店のページ**：店名2行（明朝）→ 写真と紹介 → 目次6つ → おすすめメニュー6件（題に【予約受付開始】冬の忘新年会コース など）＋もっと見る → メニュー一覧の札5つ（頭の字を白い丸に入れた朱の札 281×60・SP 172×90：グ・コ・平・休・季、中身は PDF）→ 店舗情報 → アクセス → 新着 → アレルギー。
- **トレタの入口**：写真・店名・「ネット予約は24時間いつでも受付中です。…」・緑 #1ea941 の「内容を確認して予約開始」（白字 3.1:1）・住所の箱（公式の URL は古い shop_ebisu.html のまま）。5.89MB、Stripe の js 1,250KB を入口で読む。暦は権八の項を参照。
- **予約前の不安**：キャンセル・前払い・席の時間の上限は公式にもトレタの入口にも0語。恵比寿本店は 12/31・1/1 を 11:00〜21:00 と書きながら、同じ表の定休日は「年末年始」。コースの値段は画像と PDF の中だけ。
- **データ**：店のページだけ Restaurant・PostalAddress・OpeningHoursSpecification。一覧は CollectionPage で ItemList なし。title は同じ句を2回つないでいる。
- **見た目**：地 #f1eae0・カード #f9f7f3・字 #3a3a3a・朱 #a8000f（白字 7.35:1）・黒いボタン #484848・金 #a09050。書体は Typekit の ten-mincho（題・店名）と noto-sans-cjk-jp（本文 14px・注記 12px が字数の大半）。
- **動き**：せいろの湯気の keyframes（yuge_tr：translate(100px,-100px) scale(1.1) で消える、yuge_bl、opening_yuge_all：scale .75→1.7・rotate 3deg）、beat（1→1.02→1）。transition は all .5s が28回、イージング cubic-bezier(.33,1,.68,1) 19回。barba＋GSAP。reduce の指定 0。
- **重さ（PC / SP）**：トップ 59.34 / 59.99MB（Typekit 10本 46.9MB：日本語のページで noto-sans-tc・-sc・-cjk-kr・gowun-batang・adobe-kaiti も読む）、一覧 36.14 / 36.37MB、恵比寿本店 35.48 / 36.11MB、アレルギー 22.37 / 23.18MB、トレタの入口 5.89 / 5.89MB。全ページで背景の動画 2,052KB（SP 2,888KB）。

## 真似る型
見本：TableCheck・Resy・ポケットコンシェルジュ・Dishoom・Septime・Disfrutar・Padella・sketch・The Fat Duck・BAO London・Central・権八・天のめし・Côte Brasserie・Mugaritz・Big Mamma（Pink Mamma）・京鼎樓。

1. **一覧のカードに、その日の空き時刻を4つのボタンで並べ、「+」「…」で残りへ。** 押すと日付・時刻・人数を持って予約へ進む（TableCheck 118×36・SP 71×36／Resy 101×40・SP 3つ）。時刻を指定したら、その前後の4つに入れ替える（Resy：7:00 PM で 6:15〜7:00 PM）。ポケットコンシェルジュはカードに時刻を出さず件数だけ減らす（97→53件）ので、作るときは時刻のボタンの型にする。
2. **席の種類で在庫が分かれるなら、時刻ボタンの2行目に席の名前を書く。**（Resy：11px「Dining Room／Bar／Patio」。TableCheck は予約フォームでカテゴリーを先に、ポケットコンシェルジュは時刻の下の「座席指定」チップ 96×34 で選ぶ）
3. **人数・日付・時間（帯）を1本の帯にし、URL に残す。** 飲食は時間帯で聞く（TableCheck `meal=dinner`・ポケットコンシェルジュ `serviceType=DINNER`）か、All Day＋30分刻み（Resy `time=1900`）。店ページの予約の状態も URL に持つ（ポケットコンシェルジュ：partySize・date・time・serviceType・seatingType の5つ）。SP は画面下の帯（TableCheck 71px／ポケットコンシェルジュ 58px）。
4. **店ページは1日の空き時刻を全部、格子で並べる。** 4列 192×40（Resy）・3列 96×36（TableCheck）・4列 73×34（ポケットコンシェルジュ）。空きの無い時間帯には「空いたら知らせる」を時刻と同じ大きさで（Resy の Notify・ポケットコンシェルジュの空席通知）。日を替えたら読み直さずに時刻だけ差し替える（TableCheck +64KB・ポケットコンシェルジュ 301ms・約1KB）。
5. **人数のボタンは、その日の枠で入れない数を押せなくし、理由を1行書く。**（ポケットコンシェルジュ：min〜max の外を disabled、11/5 は2名だけ・11/12 は2〜4名。ただし 1.31:1 で理由なし——作るときは 3:1 以上と「この日は2名だけ」）
6. **取り消しの条件は、枠の日時から計算した「◯月◯日 ◯時まで無料」で出す。**（Resy：「before Wed, Nov. 11 at 5:30pm」。TableCheck は「当日は100%」の※だけ）。日数を営業日で数える店なら、定休日を除いて日付にする（ポケットコンシェルジュの規約：3〜2営業日前 50%・1営業日前 100%、店休日を含まない）。どの見本も枠を選ぶ前の店ページには出ない（Dishoom：枠ごとに「24時間」「24時間を切ると £50」「72時間を切ると £50」が API にあり、升の画面は0語）——作るときは合計のすぐ下に1行。
7. **カレンダーの升は、空き・一部・休み・受付外を見た目で分け、凡例を暦の面の中に置く。**（Resy の4つ。TableCheck は ○・×・定休日の3つで、どちらも凡例なし。ポケットコンシェルジュは金の輪・ウェイティングリストの2つを暦のすぐ下 12px に常に）。今日空きが無ければ、直近の空きの日を2つボタンで出す（ポケットコンシェルジュ「直近の予約可能日」）。
8. **夜の店は暗い地にして、色は押すもの・選んだものだけに使う。**（ポケットコンシェルジュ：地 #1d1a16・面 #342f28・金 #c1a06c、金の上の字は #1d1a16 で 7.03:1）。金や淡い色の上に白字を置かない（ライトで 2.47:1）。初めは端末の明暗の設定に従う。
9. **受付しない時間帯（歩いて来る客の席）は升ごと消し、空白の位置と升の上に理由を1行で書く。**（Dishoom：11/19・2名は 16:00 の次が 21:30、理由は升の上の 14px「6pm〜9.30pm は歩いて来る客に残す」だけ。空きが0なら「並んで入れる」と次の手を言う）。受付の時間帯の文は、空きのデータから作る（Dishoom は3つのページで境目が 17:45・18:00・18:00〜21:30 と違った）。
10. **人数で席の時間が変わるなら、人数の欄のそばに「6名・2時間の席」と出す。**（Dishoom：duration 90／105／120／150分は API と FAQ だけ。ポケットコンシェルジュの「※2.5時間制」もコースの詳細の面だけ）
11. **同じ時刻に条件の違う枠（カード預かり・コース）が並ぶなら、升の2行目に条件を書き、形か色を変える。**（Dishoom：4名から「15:00」と「15:00 Christmas Feasting」が同じ黒の 221×55。Resy の席の名前 11px の2行目と同じ置き方で、預かり・料金も書く）
12. **複数店の一覧は店ごとに横へ送る行にし、選んだ時刻の升から始める。**（Dishoom：13店・升 150×55・矢印 40×40。どの行も 08:00 から始まり558枠を送らせる）
13. **予約の部品は店の2色で塗り、店ページの中の引き出しで開き、iframe は押してから読む。**（Dishoom：SevenRooms を #353839／#f0ece0 に。引き出し PC 649px・SP 全面）

14. **席を毎朝決まった時刻に◯日先まで開けるなら、入口と暦の両方に同じ文で書き、開ける前の日の升に「◯日 10:00 に開く」を出す。**（Septime：API は「21日前の 10:00」。トップは時刻つき、Zenchef の文は時刻なし、12/7 は休みと同じ線なし）
15. **人数を先に聞き、暦の升の線の形で「この人数で空き（実線）」「別の人数なら空き（破線）」「満席（斜線）」を分け、凡例を暦の面に常に置く。**（Zenchef 40×40。凡例が無く、線は 2.92:1——作るときは 3:1 以上。破線の日を押すと「3名なら空き」と出す）
16. **人数を選んだら、直近の空きの日を選んだ状態で開き、暦の上に空きの日を2つ言葉つきのチップで出す。**（Zenchef：「Next availability」の札と 187×68 の「Tue 17 Tomorrow」「Tue 1 Dec Next month」。空きの無い人数では押せないチップを残さない）
17. **時刻は空いた回だけを食事の見出しで分けて縦の行にし、空きの無い食事は見出しの下に「4名では空きなし」の1行。**（Zenchef：568×40・緑の点 8×8、12/1 昼は8回中4回だけ）。空きが全く無いときは人数と範囲を言い、人数を変えれば入れる日の数まで書く（Zenchef は「2 guests over the next 2 months」まで）。
18. **カードの預かり・取り消しの締め・店の確認待ちがあるなら、時刻を選んだ時点で「340€ を預かる／11/30 12:15 まで無料／店が確かめて返事」を予約ボタンの上に。**（Zenchef：API に 85€／名・86400秒・is_auto false、画面は Reserve の手前まで0語）
19. **「今日」は店の時間帯の暦の日で決め、時刻に店の時間帯を書く。**（Zenchef：端末が東京だと「Sun 15 Yesterday」。Dishoom の 06:00 区切りと同じ食い違い）
20. **1年先まで受け付ける店は、今日の月から12か月を1枚に並べ、休み・満席・空き・まだ開けていない日を同じ暦の4つの見た目で分ける。**（Disfrutar：営業日の年の暦 60×31 を12か月4列で持つが、今年の1月から始まり Opened／Closed の2つだけ。空きは別の CoverManager の暦で、白の意味が逆になり、受付の端より先の営業日23日を休みと同じ黒にした）
21. **日を先に選ばせるなら、その日に残る卓の人数を言葉で書き、人数ごとに入れる日の数を一覧で言う。**（Disfrutar：12か月の空き6日は 4名か5名だけで2名は0日だが、人数の欄に 4 しか出ないことで気づくしかない。Septime の破線の輪・ポケットコンシェルジュの disabled と同じ穴）
22. **満席の日も押せるようにし、時刻の欄のすぐ下に待ちの名簿を昼と夜で分けて置く。**（Disfrutar：Book の 57px 下に Waiting List 696×34、昼・夜の受け付けを `waiting_list_lunch／dinner` で別に持つ。ただし押せない Book が同じ見た目で残る）
23. **コースの値段に「◯月◯日の席まで」の有効期限を添え、受付の幅がそれを越えるなら、選んだ日の値段を出す。**（Disfrutar：「Price valid until 07/08/2027」325€、受付は 2027-11-20 まで）

24. **品書きに今日の日付を入れ、店ごとに中身と値段を持ち、予約の入口のそばに置く。**（Padella：3店とトップに「Tuesday 24th November」、Pici £13.5／Soho £13。ただし予約の入口とは離れている——作るときは予約のボタンのすぐ下に「今朝の品書き ◯月◯日」）
25. **予約を取らない店（時間帯）は、並ぶ方法ごとに始まる時刻を書き分ける。**（Padella Borough Market：店先の QR 11:00・席 11:30・遠隔 11:45、夜 16:30・17:00・17:15、遠隔は 2km 以内・6名まで。作るときは予約の画面の満席の時間帯からも、この案内へつなぐ）
26. **席の場所は、選んだ時刻の空きでチップにし、選んだ側の説明を1行出す。**（Dojo・Padella Shoreditch：131×36／140×36、17:30 は場所が1つ。作るときはチップに残りの卓の数と「この時刻はカウンターだけ」を）
27. **大人数の道（メール・セット）と予約の人数の上限を同じ数にする。**（Padella Shoreditch：予約 1〜6・問い合わせ 7〜。Soho は予約 1〜7 で本文の「7名から」と食い違う）
28. **知らせの窓は1日1回にし、閉じたら翌0時まで出さない。ただし予約の入口を窓の中だけに置かない。**（Padella：cookie hasVisitedBefore。トップの予約の入口は窓の「here」だけで、閉じると0）

29. **1つの建物に部屋（店）がいくつもあるなら、入口で部屋を物か写真の部分で選ばせ、触れたら部屋の名前と時間帯を大きく出す。押せる印を付け、キーボードでも移れるようにする。**（sketch：5つの物・名前 144px・ほかを薄く。印も読み上げも無いのは直す）
30. **同じ建物のほかの部屋の空きを、同じ日・同じ人数で枠の下に出し、ほかの日も並べる。**（sketch の SevenRooms：「Availability within our other salons」93KB・「Other dates with availability」84KB。Dishoom の複数店の行〔型12〕と同じ考えで、部屋が同じ建物なら畳んだ1面でよい）
31. **時間帯の違う枠（お茶・夕食・バーの席）を1日の時刻順に混ぜて並べ、升の2行目で区別する。**（sketch：221×55、18:00 に Bar Counter と Dinner。Resy の席の名前〔型2〕と同じ置き場所）
32. **部屋のページの予約は、時間帯だけを選ぶ小さな窓にし、押したボタンを「閉じる」の字に替える。**（sketch：BOOK → 468×246 に Afternoon Tea／Dinner、字は CLOSE BOOK）

33. **日で献立が決まる店は、時刻の升に「時刻・献立の名前・1名の値段」の3行を必ず入れる。**（The Fat Duck：升 221×55 の2行目が名前か値段のどちらか一方か空白。1/13 は同じ日に3通り。sketch の枠の名前〔型31〕に値段を足す）
34. **同じ時刻に2つの献立が並ぶなら、同じ時刻の升を隣に置いて名前と値段で分ける。**（The Fat Duck 12/2 の昼：12:00 に Fable Tree £395 と Little Fable Tree £295。本家は値段が升に無い）
35. **1名だけの席（カウンター・厨房の前）は、人数を1にしたときだけ出る別の枠にし、含むもの（飲み物・サービス料）を枠の1行目に書く。**（The Fat Duck：3/3 は1名だけ Top Seat £650 の1枠）
36. **人数で前払いの割合が変わるなら、升の額は献立の値段のままにし、人数の欄のそばと合計の面に「今払う額・当日払う額」を出す。**（The Fat Duck：4名から升が £182.50〔半額〕に替わり、理由は窓の本文の太字1文だけ）
37. **献立ごとのページに置く予約の部品は、その献立を選んだ状態で開き、献立の札には「次に空いている日」と時刻を出す。**（The Fat Duck：3ページに同じ iframe〔date=2025-09-18 の固定〕。EXPERIENCES のタブだけ「Next available date Thursday 14 Jan」）

38. **予約を取らない店も一覧から外さず、予約の札と同じ場所・同じ形に「Walk-in only」と書く。**（BAO London：7店のカードの右上の札 61×26、Soho だけ言葉が替わる。Padella の店先の待ちと同じ考えで、押した先は店ページか並ぶ案内にする）
39. **店ページの頭に、ほかの店へ移る札を建物の絵で並べる。**（BAO London：7店の札 84×84・名前 12px を白い板に並べ、一覧へ戻らずに店を替える）
40. **人数で部屋が使えないときは札を消さず、使える人数の範囲を札の中で言う。**（BAO London のカラオケ：「Select a party size of 5 or higher to view availability」「10 or lower」。空きなしは「No availability on this date」と次の空きの日の升で、言い分けが3通り）
41. **同じ部屋を人数で値段や時間の違う2つの枠に分けるなら、名前に「Off Peak／Peak」を付けて並べ、人数の範囲を札に書く。**（BAO London：Off Peak 2〜4名・Peak 5〜10名。札の「10 Seated • 4 Standing」のように範囲と定員が混ざると読めない）
42. **最低の飲食代で部屋を売るなら、1人の額・何時間か・部屋代が無いこと・飲食に充てることを札の1行にまとめる。**（BAO London：「2-hour session with NO ROOM HIRE / Simply £35/person min spend on food & drink」。FAQ だけにある「木〜土の4名以下は £150」は札に入れる）

43. **コースや体験が人数・時刻・締めを決める店は、体験を1段目に置き、選んだ体験で人数の升の数を替える。**（Central：Menú 1〜6名・昼4枠と夜8枠・締め2時間前／Inmersión 2〜6名・10:00・16:00・17:30・締め48時間前。人数を先に聞くと、Inmersión の1名は119日すべて待ちの名簿だけの暦になる）
44. **段の帯の名前を、選んだ値に置き換える。SP は「4/5」と、選んだ値を「·」でつないだ1行にする。**（Central：PC 1440×76 に「Menú Degustación／2 Personas／Jueves, 17 de Diciembre／12:45 PM」、SP「Hora 4/5」＋12px の1行。確かめの面が無くても選んだものが常に見える）
45. **時刻の升を「空き」と「待ちの名簿」の2段の見出しで分け、待ちの升は2行目を言葉にする。満席で待ちも取らない枠だけ升を消す。**（Central：「Hora」250×36 と「Hora con lista de espera」246×55.8・2行目「Lista de espera」、18:45 だけ消す。Disfrutar の待ちの名簿〔型22〕を、時刻ごとに持つ形）
46. **枠ごとに web の締めを持ち、締めの時刻を升か段の題の横に書く。**（Central：昼は最初の回の2時間前 10:45 に4枠いっせい、夜は1時間前・最後 18:15、Inmersión は48時間前。本家は書かずに消すだけ）
47. **保証の額を「1名の取り消し料×人数」で出し、取り消しの締めと1つの面にまとめ、時刻の升のすぐ下（個人情報の前）に置く。**（Central：S/ 3,260.00・7日前から1名 S/ 1630・カードは保証だけ・S/ 1 の確かめ。本家は個人情報の面の先。型18 の Zenchef と同じく時刻を選んだ時点に）
48. **待ちの名簿の日を切り替えで暦に足すなら、足した日を空きと別の見た目（点線の輪など）にし、凡例を暦の下に置く。**（Central：「Ver lista de espera」で足した日が空きと同じ白い輪になり、押して時刻の段を見るまで分からない）

49. **1日の枠が多い店は、時刻の升を選んだ時刻を真ん中にした 3×3 の9つにし、押した升を新しい真ん中にする。空白の時間を詰めるなら、そこに「◯:◯〜◯:◯ 満席」の行を挟む。**（トレタ・権八 西麻布：54枠を 114×44 の9つ・3段 152px に。前後4つずつ、足りない所は「-」。12/19 は「16:00」の隣が「22:15」で空白の印は無い）
50. **暦の下に、選んだ日の前3日・後7日を1行ずつ並べ、空きの有無を札で出す。読んだ月の枠から作り、通信を足さない。行を押すとその日に替わる。**（トレタ・権八 西麻布：11行 338×52、0KB。札は「空席あり／なし」だけなので、作るときは昼夜や残りの枠の数を足す）
51. **1枠の長さを滞在の決まりと同じにし、最後の枠をラストオーダーから逆算する。**（権八 西麻布：1枠2時間＝お願いの「2時間制」、最後 24:45 開始＋2時間＝Food L.O. 26:45）
52. **入力の前に読ませる店のお願いは、140px 前後で切って下をぼかし、続きはボタンで開く。入力の面の頭を SP の最初の画面に入れる。**（トレタ：8項目・日英韓、「ご予約内容」は SP で y=375）
53. **選べる値が1つしかない欄（席種「指定なし」など）は、選んだ状態で出す。**（トレタ・権八 西麻布の弱点：押すまで送るボタンが #a5ddb3 に白字 1.54:1 で押せず、理由も書かない）

54. **昼夜で品が替わる店は、7日×15分の升を1枚の表にし、表の箱に高さの上限を付けて中だけ送る。時間帯のタブ（すべて・昼・夜）で行を絞り、境目は品が替わる時刻にする。**（ebica・天のめし 祇園：287升・箱 400px・升 44×24／SP 34.7×24・日の見出しは貼り付く。タブの境目 15:00＝公式の「LUNCH ONLY（OPEN〜15:00）」）
55. **時刻を押してから、その時刻で出せるコースだけを出す。**（ebica・天のめし：12:00 は6枚、18:00 はランチ限定 3,300円とテイスティング 4,950円が消えて4枚。コースを先に選ばせて時刻で戻す手間が無い）
56. **コースの窓の「注意事項(必読)」に取り消しの決まりを額で書き、決めるボタンの直上に置く。サービス料のように入口（席だけ・コース）で変わらない条件は、全部の窓と合計に書く。**（ebica・天のめし：コースの窓「当日キャンセル・人数減はお料理代を全額」。弱点：夜のサービス料10%が席だけの窓にしか無い）
57. **人数を替えたら、選んだ時刻がその人数でも空いていれば残し、×になったときだけ外して1行で言う。**（ebica・天のめしの弱点：人数を替えると時刻とコースが消え、選び直し。在庫は全人数分を先に持っているので、残すかどうかは通信なしで決められる）
58. **系列の店へ、予約の画面の1行目からつなぐ。言語は公式のリンクで固定する。**（ebica・天のめし 祇園：お願いの1行目「近隣の店舗はこちら！」→三条河原町。弱点：三条河原町へのリンクに language が無く、端末の言語で開く）

59. **欄を上から順に開け、選んだ欄の面を写真の場所に開く。**店を選ぶまで人数・日・時刻を薄くし、押した欄は地を反転。PC は右半分の写真を面に替え、SP は下からの引き出しにして、選びながら4つの値が見えている。（Côte Brasserie：欄 346×48、面 688×736、SP 452px）
60. **空いていない時刻は消さずに、破線と40%の薄さで押せなくする。**営業時間の升を全部並べるので、昼の2時間が埋まっていることが形で分かる。（Côte Brasserie：土曜 59升のうち2名で37が実線。消す店は sketch・BAO London・Padella。Septime の暦の破線の輪と同じ見せ方）
61. **人数の上限の先を、問い合わせの形に替えて同じ面に残す。**題と3行の文を替え、受け付けに要る日数を日付の欄にそのまま当てる。（Côte Brasserie：21名から「Make an enquiry」、48時間で 19日→21日）
62. **店のページの予約のボタンに、店の番号と催しの日を入れて予約の面を開く。**（Côte Brasserie：?brasserieId=175638&date=2026-12-31。開くと店と日が入っている）
63. **人数でカードを預ける決まりに替わるなら、その人数を選んだ時点で欄の下に額と締めを出す。**（Côte Brasserie の弱点：API は10名から Hold、面に0語。Dishoom の SevenRooms も 4名から £50 の預かりの枠を同じ升で並べた）

64. **人数を入れるまで日付の欄を押せなくし、入れたら押せない日を人数で取り直して暦を自分で開く。**（Mugaritz：人数0の間 disabled、入れると placeholder「Checking availability...」→ 272〜388ms で暦が開く。Zenchef・Septime の人数が先〔型15〕と同じ順）
65. **到着の時刻を昼夜2つずつの丸い札にし、満席の札は消さずに縁を点線にして、押すと待ちの名簿の箱を出す。凡例を札の下に常に。**（Mugaritz：28px・角 60px・間 16px、12:30・12:45／20:00・20:15、凡例 12px「○ Available／点線 Waitlist available」。Côte の破線〔型60〕と同じく形で残す）
66. **待ちの名簿は1日でなく日付の幅（この日から・この日まで）で聞き、始まりを選んだら終わりの最小をその日にする。**（Mugaritz：Date from・Date to、空なら同じ日が入る。Disfrutar の昼夜の名簿〔型22〕・Central の待ちの升〔型45〕より広く取れる）
67. **前金の決まりは、予約の段の入口で1度、5つ（1人いくら・全額・会計から引く・日を変える／譲る・返さない）をまとめて言う。ただし後の段にも同じ文で置く。**（Mugaritz の最初の窓 600px・ボタン1つ。弱点は、送信の上・カードの (i)・FAQ で言い方が違い、人数の変更の48時間は FAQ だけ）
68. **季節で開く店は、暦の押せる日を季節と開く曜日で決め、季節・到着の時刻・電話の受付の時間を欄の横の柱に置く。**（Mugaritz の柱 320px・#f7f7f7 の「2026 SEASON From May 1st to October 25th」。弱点は、暦が季節の外の1月も休みの月〜木も押せて、時刻が0のとき文が0）

69. **人数で入口を3つ（席だけ・団体のセット・貸切）に分け、境目の人数を箱の題に書く。団体の入口は人数を付けて予約の面を開き、面の人数の欄にも同じ境目の行を入れる。**（Big Mamma の店のページ：up to 10／11 - 25／26+ の箱、団体のボタンは party_size=11。弱点は、SevenRooms の欄が 1〜25名の1本で、11名で黙って「GROUP MENU 55 €」の枠に替わり、合計を出さないこと。BAO London の「Select a party size of 5 or higher」と同じく、境目は欄の中で言う）
70. **多店舗は、選んだ店が埋まった時に同じ日のほかの店の升を同じ形で並べる開閉を置き、升の2行目に席の場所を書く。**（Big Mamma／SevenRooms venues=6店：写真 92×92 の店の行と升 150×55、2行目 COMPTOIR・TERRASSE。sketch の「ほかの部屋」の畳み・Flight Club の姉妹の店の窓と同じ流れ）
71. **予約を取らない店も一覧に残し、ボタンの言葉だけ替える（Book a table／See more）。**（Big Mamma のパリ 9店のうち2店。BAO London の「Walk-in only」の札・Padella の順番待ちと同じく、予約なしの店を消さない）

72. **多店舗の予約の入口は、全ページの右下に固定した1つの札にし、店を選ぶ前のページでは店舗検索へ、店のページでは「電話」と「その店の予約」の2枚に替える。**（京鼎樓：雲形の朱 170×142・SP 123×105 → 店のページで 104×87 の2枚。ホバーは形だけ scale(1.09)。権八はナビの「WEB予約」が1店の予約へ飛んだ——店を選ぶ前の入口は店舗検索へ）
73. **店のカードの予約の手段は、電話番号そのものを字にしたボタンと「WEBで予約」を同じ大きさ・同じ色で並べ、受付の条件（受付開始日・電話の受付時間）をすぐ下に朱の注記で書く。**（京鼎樓：200×50 の2本・SP 153×46、注記 14px #a8000f）。WEB予約の無い店は、ボタンを消すだけにせず、同じ場所に「予約は電話だけ」「予約なし」と書く（京鼎樓の弱点：34店のうち11店は何も言わずにボタンが無い）
74. **店舗検索の地域は、大きな地域の見出しの下に都道府県を件数つきのラジオで並べ、「全て（N）」を先頭に。**（京鼎樓：東・西・海外の3つ、「全て（17）」「東京（8）」）。件数はほかの絞り込み（ブランド）に合わせて替え、0件の時はどの組み合わせで0件かと、1つ外すボタンを出す（京鼎樓の弱点：件数は固定、0件は1行だけ）
75. **品書きの札は、頭の1字を丸に入れて種類を見分けさせ、平日と休日のランチを分ける。**（京鼎樓：グ・コ・平・休・季、281×60 の朱の札）

## 反面教師
- 34店の店舗検索に日付・人数が無く、空いている店を探すには店ごとにトレタを開くしかない。地域・ブランドを押すたびに読み直す（PC 5.5秒・+11.6MB）（京鼎樓）。
- 定休日の欄に「年末年始」と書きながら、同じ表で 12/31・1/1 の営業時間を出す（京鼎樓 恵比寿本店）。休みは日付で書く。
- SP の地域の開閉を 30×30 の字の無いボタンだけにし、見出しを押しても開かない（京鼎樓）。
- 日本語のページで中・韓の書体まで Typekit で読み、書体だけで 46.9MB（京鼎樓）。
- 過ぎた日・受付前・その人数で満席の日を同じ灰 #bbbfc4（1.85:1）にし、凡例も無い（トレタ・権八 西麻布）。
- 予約の面の店の URL が切れて別のページへ飛ぶ、店を選んでいないページのナビの「WEB予約」が1店の予約へ飛ぶ（権八）。
- 数量を選んでも合計を出さない（TableCheck の予約フォーム）。人数×単価の合計（税サ込）を時刻の下に常に出す。
- キャンセル規定をプラン説明の※1行に散らし、主なプランには書かない（TableCheck）。合計のすぐ下に、日付で「◯月◯日まで無料」と1行で出す。
- 空きの印（○・×・定休日）に凡例が無い（TableCheck の詳細）。
- 満席の時刻 #bfbfbf on #f7f7f7＝1.72:1、空き表の ○ 2.10:1・× 1.63:1（TableCheck）。
- 「予約する」を白地の枠線にして、黒い時刻ボタンより弱くする（TableCheck、312×38）。
- お知らせ文（「日曜のディナーは休業」）と空きの表示（11/22(日) 夜に○）が食い違う（TableCheck）。休業は空きの元データから出す。
- 予約フォームの入力欄 84 のうち 52 にラベルが無い（TableCheck）。
- 金額をどこにも出さない（Resy：$〜$$$$ の段だけ。キャンセル料 $25 だけが金額）。コースのある店は1名と人数分の合計を出す。
- 規定を枠を押したパネルの中にだけ置き、規定の無い店は行ごと消す（Resy）。店ページに1行、料金の無い店も「料金はかかりません」と書く。
- 予約ボタンがパネルの下で画面の外（Resy：iframe 951px／画面 900px、ボタン y=926）。
- 空き時刻の読み込みが止まっても、点の動きだけで文を出さない（Resy：25秒待って4回中3回出ない）。
- 構造化データの予約 URL が壊れている（Resy：`"undefined//undefinedundefined"`）。
- 一覧のカードに空き時刻も並べ替えも無い（ポケットコンシェルジュ：日付と時刻で件数が 97→53 に減るだけ）。
- コースの行が「¥22,000 / 人」だけで人数分の合計が無く、税サ込は詳細の面の中だけ（ポケットコンシェルジュ）。
- 規定のリンクが PDF の規約に転送されて節の印 `#cancel-policy` が消え、SP はダウンロードのリンクだけ（ポケットコンシェルジュ）。
- 押せない人数・ランチを #342f28 on #1d1a16＝1.31:1 にして理由を書かない（ポケットコンシェルジュ）。
- PC の予約の枠が貼り付かず、紹介文・FAQ・レビューを読み終えたところに入口が無い（ポケットコンシェルジュ：2,000px 送ると y=-1,855）。
- 暗い地でフォーカスがブラウザ既定の 1px #101010（ポケットコンシェルジュ）。
- 受付しない時間帯の境目を、ページごとに違う文で書く（Dishoom：6pm／5.45pm／6pm〜9.30pm、API はどれとも違う）。
- 残りの席数（pacing 2/10）とカード預かり・£50 の条件を持っているのに、升を全部同じ黒にする（Dishoom）。
- 複数店の行がどれも開店の時刻から始まり、夜の枠まで行ごとに送らせる（Dishoom：13店・558枠）。
- 店の1日の始まり（06:00）で既定の日を決め、下の行は暦の「Today」と言う（Dishoom：深夜 01時に「7 Nov」と「Today 8 Nov」）。
- 空きを見るだけの段で Stripe・地図・操作記録を読む（Dishoom の SevenRooms：1,148KB・約1.1MB・308KB）。
- 暦の輪の破線（別の人数なら空き）に凡例も説明も無く、押しても何も出ない（Zenchef・Septime）。
- 預かり 85€／名・24時間前・店の確認待ちを Reserve の先まで出さない（Zenchef・Septime）。
- 席を開ける時刻（10:00）を予約の画面の文から落とし、開ける前の日を休みと同じ見た目にする（Zenchef・Septime）。
- 人数・日・時刻を選んでも URL が変わらず、戻る・共有ができない（Zenchef）。
- 店のトップの全画面の映像を止める手段がなく、60秒で 28.83MB を読む（Septime）。
- 同じサイトの2つの暦で色の意味を逆にする（Disfrutar：年の暦は白＝Closed、予約の暦は白＝available・黒＝closed）。
- 年の暦を今年の1月から始め、過ぎた10か月を営業日と同じ色で塗る（Disfrutar の /calendar）。
- 満席 #fff / #ecaca1＝1.91:1・休み #555 / #000＝2.82:1・今日 #fff / #ccc＝1.61:1（CoverManager・Disfrutar）。
- 取り消し（15日前・€150／名）と値段（325€）を、予約のページにも部品にも出さない（Disfrutar：規約 §3.1 とトップの #offers だけ）。
- 時刻を選ぶ前から決済の SDK 3つ（2.8MB）を読む（CoverManager・Disfrutar）。
- 満席の時刻を select から黙って消し、夜の空白の理由を言わない（Dojo・Padella Soho：11/28 は 15:30 の次が 21:00、16枠）。
- 時刻を「12:15 noon」「13:00 PM」、日を「28 11 2026」、暦の見出しを「11 2026」と書く（Dojo）。
- 過ぎた日・受付前の日・満席の日を同じ #196254 on #003f33（1.66:1）にする（Dojo）。
- トップの予約の入口が、1日1回の窓の中の「here」1語だけで、どの店から開いても Soho の予約（Padella）。
- 営業の時間を公式の本文・JSON-LD・予約の設定で別々に持ち、5か所で食い違う（Padella・Dojo）。
- 取り消し・遅れ・預かりの語が予約の画面に0（Dojo・Padella。遅れの10分は Shoreditch のページだけ）。
- 予約の画面で JS 1本 6,395KB と全言語の文言 321KB×3 を読む（Dojo）。
- 満席の枠を升ごと消し、消えた時間の理由を言わない。API の残りの人数も升に出さない（sketch の SevenRooms：12/12・2名は63本中33本、14:00 の次が 16:30。18:00 は残り6でも同じ色）。
- 日付なしで開くと、店の夜中に既定の日が昨日になり「closed」と出る（sketch：ロンドン 01:05 に「We are closed on Fri 27 Nov.」、受付は 11/28 から）。
- 取り消し料を1人分の値段で書き、人数分の額と締めの日時を出さない（sketch：「£130」、2名の computed は £260）。
- 同じ中身の枠を同じ時刻に2つ並べる（sketch：12/24 の「11:00 Festive Afternoon Tea」×2、違いは写真だけ）。
- 体験の売り切れ・追加の日を題名に書き足し、値段の単位を混ぜる（sketch の Experiences：「- SOLD OUT」「| New Date Added」、「£95 per person」と「£100」）。
- 予約の面で部屋の写真を PNG で 5.4MB、枠を選ぶ前に決済の SDK 1,194KB（sketch の SevenRooms）。
- 升の2行目を、献立の名前・1名の値段・空白のどれかにして、同じ日に混ぜる（The Fat Duck 1/13）。名前と値段を並べる。
- 人数で前払いの割合が変わるのに、升の額を前払いの額に替えて献立の値段に見せる（The Fat Duck：4名で £182.50）。
- FAQ の値段の幅・前払いの割合・サービス料・受付の月が、予約のデータと食い違う（The Fat Duck：£285〜£365 と £265〜£650、全額と半額、15% と 12.0、「1・2月」と 3/31 まで）。
- 予約の iframe を高さ 800px 固定にして中を 1,602px にし、升を枠の中で送らせる（The Fat Duck）。
- 予約できる人数の上限・部屋の定員・取り消しの締めを、一覧・部屋の札・FAQ・予約の部品に別々に書いて食い違う（BAO London：上限 6／6・8／8／16、New York の部屋 10／12／12、取り消し「1時間前」と「3時間前」）。1か所の値から全部を出す。
- 予約の札を押すと店ページを飛ばして 10.8MB の予約の部品を開く。札は 61×26（SP 54×23）で 44px に届かない（BAO London）。
- 満席の時刻（API の request）を升ごと消し、昼の 12:45〜13:45 が抜けた理由を言わない（BAO London の SevenRooms。sketch と同じ）。
- 席の時間（2名 60・75・90分、6名 120分）をデータに持つのに、升にも確認の文にも出さない（BAO London）。
- 取り消し料と保証の額を、個人情報の必須の欄の先の面にだけ置く。公式の規約に0語、予約の画面の規約のリンクは 404（Central の mesa 24/7）。
- 待ちの名簿の日を足すと空きの日と同じ白い輪にし、休み・過ぎた日・満席を同じ灰の取り消し線（約2.1:1）にする。凡例なし（Central）。
- 公式の体験の一覧と予約の画面で、体験の数・人数・受付の終わりが食い違う（Central：3 対 2、1〜6 対 2〜6、「3月末まで」対 4/30）。
- まだ入れていない必須の欄を最初から赤い枠で出す（Central の個人情報の面）。
- Izipay で払う店の予約の画面で、使わない Kushki と Culqi の JS 1.17MB を最初の面から読む（Central の mesa 24/7）。
- 公式の「ご予約はこちら」を開幕の動きの下に重ね、PC で 13,189px・SP で 17,600px スクロールするまで押せなくする。巻物を飛ばす SKIP は同じ日の2回目だけ（天のめし）。予約の入口は最初の画面で押せる所に。
- SNS の 42px の印に 2497×2497 の PNG を base64 で埋め、HTML を 10.98MB にする（天のめし）。
- 在庫のデータに人数ごとの残りの組の数（sets）を持つのに、升は○×だけで、○ 2.31:1・× 1.61:1 と薄い（ebica・天のめし）。
- 合計を出さず、夜のサービス料10%を「席だけ」の窓の1行にだけ書く。席だけの取り消しは「キャンセル料」とだけで額が無い（ebica・天のめし）。
- 必須のメールの案内の欄で「はい」を初めから選んでおく（ebica・天のめし）。
- 人数・日を替えたとき、選んでいた時刻を一番近い空き時刻に黙って替える（Côte Brasserie：19:00 → 13名で 21:45、20名で 22:30。面にも欄にも何も出ない）。替えたら欄の下に1行で言う。
- カードを預ける人数（10名から）・取り消しの締め（FAQ 48時間・規約 72時間・人数を減らす 24時間）・大人数の返事（48 hours・2 working days）を3か所に別々に書き、予約の面には0語（Côte Brasserie）。
- FAQ が「予約のときに外の席を選べる」と言うのに、予約の面に席の区分の欄が無い（Côte Brasserie：43店が outsideArea）。
- 場所で探した「近い3店」を距離の順に並べない（Côte Brasserie：24.4 mi が 21.2 mi より先）。
- SP で予約の暦を開いている最中にニュースレターの窓を出し、日の升を覆う（Côte Brasserie の Exponea「Free glass of fizz?」）。
- 季節の外の日も休みの曜日も押せて、押すと時刻の段が凡例だけになり文が0（Mugaritz：押せない日の一覧は今月の残りの9日だけ、2027年はどの日も horas が0）。季節の外は押せなくし、暦の上に「次の季節の予約は◯月◯日から」、0件の日は近い日を出す。
- 前金の決まりを4か所で違う言い方にし、FAQ に打ち間違い（「2065 season」）と途中で切れた文（Mugaritz）。
- カードの番号と CCV を自前のページの input に直に入れ、(i) の規定のリンクは行き先が無い（Mugaritz）。
- 規定の字を青 #5280ff 14px（白地 3.57:1）にし、押せない日を #969696 on #ededed（2.53:1）にする（Mugaritz）。
- 受付前の日を暦で押せるままにし、押すと満席と同じ「Aucune disponibilité…」を返す。受付の言い方も面・店の FAQ・問い合わせの FAQ で3通り（Big Mamma／SevenRooms：暦は90日、取れるのは30日）。
- 取り消しの数字（48時間・1名15€）を時刻の窓の一番下（英仏の注意の後）にだけ置き、FAQ は「fees may apply」と数字を言わない（Big Mamma）。
