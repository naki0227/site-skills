# チケット・イベント（公演、展示、スポーツ）

## この下位タイプで特に見ること
日時と席種、販売段階（先行・一般）、枚数の上限、同じ演目の回の並べ方、手数料の含め方、配慮の回（字幕・音声ガイド）

## 見本の実測
### DICE（https://dice.fm/ ・2026-10-25・チケット販売サービス）
条件：トップ・ロンドンの一覧（/browse/london-54d8a23438fe5d27d500001c）・公演 /event/6a8eff68…（Ministry of Sound・10/30）・ヘルプ /help。PC 1440 と SP 390 で計測。

- **検索**：条件ボタン3つ「場所／日付／価格」が横一列（高さ50px・角8px・#222・12px 700 大文字・padding 12/14/12/10px、PC y=105）。開く・選ぶと 1px の白い枠、選んだ後は「26 OCT ×」。その下にジャンルのタイル（本家 CSS：`min-width:72px;padding:12px;border-radius:8px;background:#222;font-size:11px`）、選ぶと白地＋×、SP では下に下位ジャンルの行が出る。人数・枚数は探す段で聞かない。並べ替えのボタンは無い。
- **日付**：白い面 345×316（SP 幅358px・全画面ではない）、1か月・月曜始まり・過去日は灰。上に白いピル TODAY／TOMORROW／THIS WEEK（高さ32px）。公演のある日の印は無い。選ぶと URL に `?from=2026-10-26&until=2026-10-26`（2,574ms・+236KB）。from／until の2つを持つ＝範囲を表せる形。ジャンルは `/culture/comedy` をパスに足す。
- **価格**：白い面 345×132、黒丸のつまみ2つ、下の黒いピルが「FREE → ANY AMOUNT」と範囲を読む。
- **一覧**：PC 4列・画像 263.5px 四方（角8px）・列の間32px・行の送り 390〜411px。SP は 96px の画像（角8px）＋右に4行・送り120px・右端にハート30px。4行は 題名16/20・日付14/17.5 #f2ef1d・会場・値段（「From £6.50」「Free」「£17.54」の1つ）。件数は出さない。見出しは「Popular Events」→日付を入れると「Upcoming Events」、後半「in London」は白33%（2.77:1）。
- **詳細**：PC は写真 328px（角10px）＋本文 704px、間48px。題名 64px/70.4px 大文字（SP 35px/42px）、会場 24px 白、日付 24px #f2ef1d 字間0.48px（「Fri 30 Oct, 10:30 pm GMT」とタイムゾーンまで）。口コミは無い。地図は埋め込まず「OPEN IN MAPS」（156×32）で外へ。
- **値段と買う枠**：題名の下（PC y=547）に 704×140・#1a1a1a・角10px。「From £36.05」24px 700 白66%＋「The price you’ll pay. No surprises later.」14px＋右にボタン 115×40・角20px。下段「Got a code? ／ For discounts or locked tickets」。SP は枠を画面下に固定（高さ74px）。
- **空き**：見えた値は「From £36.05」1つ。ボタンは #333 に #666（2.2:1）で、中の ◆（`.kqBHKx` 26px・`rotateY 0→360deg rotateZ(45deg)` 5s infinite＋opacity 2s）が回り続け、10秒待っても押せない（PC・SP）。「Got a code?」は電話番号でのログインの窓を開く。券種・残りの画面には届かなかった。ページの文言辞書に「Selling fast」「Sold out」「wait list」（画面では未確認）。
- **予約前の不安**：払い戻し（購入24時間以内／中止・延期は可、開演24時間前以降は不可）は本文の下（PC y=1034、SP y=1128）。枠から487px下で、PC の最初の画面に入らない。支払い方法の表示は公演ページに無い。
- **データ**：`MusicEvent`（startDate・endDate・eventStatus・eventAttendanceMode・image 3枚）＋`Place`/`PostalAddress`/`GeoCoordinates`＋`AggregateOffer`（lowPrice＝highPrice＝36.05 GBP）。券種ごとの `Offer`・availability は無い。他のページは Organization・WebSite・SearchAction だけ。
- **見た目**：トップとヘルプは白地、一覧と公演は黒地（ヘッダーの形は同じ）。色リテラル上位は #fff・#000・#333・白66%・#666・#222。有彩色は CSS 変数で6つ（--brand-yellow #f2ef1d など）、画面に出るのは日付の黄とトップの #4bfa94。書体は ABC Favorit（見出し 350〜400、太字700は12pxの大文字ボタンだけ）、トップ h1 だけ Foggy 106px/88px。ボタンは角20px・12px 700・字間0.72px。
- **動き**：`background-color .3s ease, color .3s ease`（トップで68要素）、`opacity .2s`、下から出る `translateY(100%)→0` .25s `cubic-bezier(.39,.575,.565,1)`。`prefers-reduced-motion` の指定は0件。
- **重さ（PC / SP）**：トップ 14.42 / 13.85MB（動画 3.98MB）、一覧 10.99 / 10.03MB、公演 10.47 / 9.51MB、ヘルプ 8.33 / 7.47MB。JS が7割前後。全ページで Stripe 1.1MB と reCAPTCHA（約840KB）×3 を読む（ヘルプでも）。一覧の写真 30件は imgix の avif で 312KB。

### Shakespeare's Globe（https://www.shakespearesglobe.com/ ・2026-10-29・劇場の自社サイト。席の画面は basket.shakespearesglobe.com）
条件：トップ・What's On（/whats-on/）・公演 The Seagull（/whats-on/the-seagull/、70回）・Globe Theatre Guided Tour（毎日の枠）・規約（/policies/terms-conditions/）。PC 1440 と SP 390 で計測。席の画面はボット対策の確認ページが出るので開いていない。What's On の日付の一覧と絞り込みは、この環境では Algolia が 405 を返し中身を確かめられなかった。

- **検索**：What's On の上に「By Event／By Date」の2つのタブ（選んでいる方が白地、選んでいない方が赤地 #C91517）。By Date は月のチップ（24か月）と日の升 40×53（日 21.6px・曜日 10.8px）の横帯で、**押した日＋7日の8日分**が選ばれる（今日は赤地、間は inRange、終わりは rangeEnd）。選んだ日は URL に残らず `#day` だけ（問い合わせの中で `unixDay>=…`・`<=…+604800`）。絞り込みは Event Type／Venue／Access Type の3つ（react-select 170×38）。SP は「Filter events」で開く。人数の欄は無い。
- **一覧**：劇場ごとの見出し（Globe Theatre・Sam Wanamaker Playhouse）の下にカード。PC 433×615（写真 433×270）・SP 323×483、題 30px（SP 24px）700。カードに値段・次の回・空きは無い。配慮の回の印 AD／R／BSL／CAP は 35×20・12px sans-serif・白 on #797676（4.5:1）。ボタンは「INFO & TICKETS」、会員の先行中は「PRIORITY BOOKING FOR MEMBERS」。
- **詳細**：頭は演目の写真と演目ごとの地の色（The Seagull は red-black #370F10、ツアーは teal-black #17313A）。右下に「PRICES: £89.00 - £5.00」と BOOK NOW 208×60（SP 187×55）、押すと同じページの #book へ飛ぶ。頭が画面から出ると予約の帯が貼り付く：**SP は画面の上（ヘッダー60pxの直下 y=70）に 370×54**、PC は (1220,120) に 200×58。右の DETAILS（350px、red-black 地）に席種ごとの値段幅と手数料（「£89–£29* *includes a £3 per order transaction fee and a £1 per ticket restoration levy」「Standing £10, £5」）。
- **空きと料金（公演日の表）**：DATES & TICKETS は**1行1回**の表。The Seagull は70行（1月14・2月14・3月31・4月11、7.30 PM 43・2.00 PM 27）。土曜の昼夜は同じ日付の行が2つ。行 656×110（SP 351×89）、日付 20px 700（SP 11.52px）、時刻のボタン 120×43（白地・1px #C91517・角4px・16px 700 #000、ホバーで赤地白字 .2s ease-out、SP 120×34・11.52px）、その下に値段の幅「PRICES: £89.00 - £29.00* | STANDING: £5.00, £10.00」13px 700 字間 .5px（SP 11.52px）。**残りは「LIMITED TICKETS」の一言**（70行中1行、13px／SP 8.32px）だけで、残数・席種別の空きは出ない。回の注記「Filmed performance」12px（SP 7.68px）。表の上に手数料の面（656×152・#F9F4F2・16px）。表の長さ PC 7,688px・SP 6,245px。BOOK NOW から表まで PC 4,461px・SP 6,670px 下。
- **空きと料金（毎日の枠＝ガイドツアー）**：FullCalendar 3 の月表示（PC 656×586・升 93×80、SP 351×469・升 50×64）。回のある日に 32×30 の赤い丸（白い矢印、**名前も aria-label も無い**）。92日分（10/29〜1/31、12/25・12/26・1/1 は無し）を HTML に配列で持ち、月送り 72〜81ms・通信なし。時刻・値段・残りはカレンダーに無い。今日は #FCF8E3、TODAY は今月なら押せない。開くと今月なので、過ぎた4週は印なし。頭のボタンは「VIEW DATES」。
- **配慮の回**：リラックス（R）・字幕（CAP）・音声ガイド（AD）を、70行の表の注記と、表の上の3つの「Show dates & times」（212×38・#E30614 on #F9F9F9 4.64:1・開閉 max-height .2s ease-out）の両方で引ける（The Seagull：R 2・CAP 4・AD 2）。Access Scheme に登録した人向け。
- **予約前の不安**：払い戻しなし・**公演48時間前までクレジットに返券**（£10 以下 £2、それより上 £3 の手数料／枚）・48時間を切ったら完売の回だけ再販売・天気に関わらず上演・遅れたら幕間まで待つことがある・6人以上はウェブ不可、はチケットの規約にだけある。公演ページで見えるのは手数料（DETAILS と表の上の面）と16歳未満の同伴だけ。
- **データ**：JSON-LD は5ページとも無い（Event・Offer 無し）。地図の埋め込みも無い。公演日は HTML の行（席の画面の URL は `/<演目の番号>/<回の番号>`）。
- **見た目**：色は名前つきの組（赤10・黒6・白5、`u-*-bg`）。主ボタン #C91517（白字 5.83:1）、小見出しの赤 #E30614。書体は Effra（Adobe Fonts、300/400/700/900）だけ。CSS の font-size は割合（80%・90%・120%）で、SP は全体がおよそ0.8倍、公演日の表だけ 0.58倍。本文の最初の1文字を #C91517・530% の飾り文字にする。
- **動き**：all 200〜300ms ease-out が主。頭の BOOK NOW は fadeInUp 600ms cubic-bezier(.42,.01,.23,1) を 1000ms 遅らせる。ロゴの輪がスクロールの割合で回り、一番下で scale 3.5・50度（GSAP）。**ロゴの回転・スムーズスクロール・動画を JS でも `prefers-reduced-motion` で止める**、CSS も reduce で .01ms。
- **重さ（PC / SP）**：規約の入口 3.65 / 3.76MB、公演 5.51 / 5.19MB、What's On 8.88 / 6.49MB、トップ 9.85 / 8.81MB、ガイドツアー 13.30 / 11.47MB。いちばん重いのは写真（ツアーの JPEG 8.9MB、トップの「?resize=16%2C10」の GIF が 2,985KB のまま）。全ページで OneTrust 850KB・Font Awesome 約500KB・`/wp-json/wp/v2/` 195KB。

### Philharmonie de Paris（https://philharmoniedeparis.fr/en ・2026-11-02・コンサートホールの自社サイト。席の画面は billetterie.philharmoniedeparis.fr＝SecuTix）
条件：トップ・カレンダー（/en/calendar?genreGps=1&types=1 と /en/calendar）・公演 /en/activite/29624（Orchestre de Paris / Klaus Mäkelä、2026年12月2日・3日の2回）・席の画面（perfId=10229442289070）・Subscriptions and discounts（＋仏語の CGV）。PC 1440 と SP 390 で計測。席の画面で枚数を選ぶまでで、Add to cart は押していない。

- **検索**：ヘッダーの「CALENDAR」185×56（角28px・#be244f）から。紺の日付の帯（「MONDAY, 2 NOVEMBER 2026」32px）の右に When｜What｜Advanced filters｜検索。When は白い面 312×534 に**1か月・月曜始まり・日 32×32**、選んだ日は口紅色の丸。**公演のある日の印は無い**。日を押すと 683ms で URL が `?startDate=2026-11-19` になり、「from 19/11/2026 ⊗」のチップ（40px）。**終わりの日は持たない**。What は7項目。人数・枚数は探す段で聞かない。件数「4168 results」は画面の外に置き読み上げだけ。
- **一覧**：日ごとの紺の帯 72px（SP 22.4px）→ 時刻 36px → カード 1368×343（写真 323｜本文 784｜灰 #edeff1 の面 261）。灰の面に会場・**席種6つの値段「€13｜€27｜€42｜€62｜€78｜€88」16px/25px、売り切れた席種だけ取り消し線（400、`aria-label="Unavailable price"`）、残りは 600**・空き・「Info & Tickets」160×40（角20px）。空きは丸 17px＋14px の言葉で3段：GOOD＝何も出さない／LIMITED＝「Last tickets」緑 #238044／NONE＝「Sold Out」「Sold Out – Waiting List」赤 #da2320（11月2日〜の22公演で 13／4／3／2）。値段と空きはカードを出した後に22件分を1回の JSON（`level`・`label`・`buttonType`）でまとめて差し込む。並べ替え・地図は無い。
- **詳細**：写真の頭（題 38px/40px Bold 大文字、SP 22px）の下に**回のチップ**「2 Dec / 8:00 pm / ● Last tickets」（選んだ回は白地、約118×99。空きは 12px）。右に白い枠 432×555（角16px）：日付の select 380×47（24px で「— 8:0」と切れる）→ ● Last tickets → **Book my ticket 380×60**（角30px・18px 600、PC y=687）→ SEAT CATEGORIES AND PRICES（席種6つを2列、色の丸＋「Catégorie 1 €78.00」、売り切れは線）。チップを押すと **349ms・通信 0KB・URL は替わらず**、select と席種の線が替わる（3日は Catégorie 1 も売り切れ）。SP は**紺の帯 80px に Book my ticket 370×60 を画面下に固定**（最初の画面から。帯に日付・値段は無い）。地図は埋め込まない。口コミは無い。
- **買うまでの段**：Book my ticket → **4択のモーダル**（個別の券／定期会員を作る 3〜5公演15%・6公演以上25%／28歳未満 1枚 €9／会員に足す）→ 個別の券は新しいタブで席の画面へ。
- **席の画面**：「1人9枚まで」の説明（14px #1675e1、4.50:1）→ **席種×料金区分の表**（Seat Category｜Tariff｜Unit Price｜Quantity）。席種は左の線 4px の色（1 #ff9090・2 #ffc080・3 #ff90ff・4 #60b0ff。**詳細の丸と同じ色**）。行は「Jeunes de 16 à 27 ans 11.00 EUR」と「Full price 78.00 EUR」。**枚数の select（80×40・角6px）の上限がその席種の残り**（12月2日：Catégorie 1＝1・2＝3・3＝4。残りが9を超える席種は9まで）。数字は画面に書かない。売り切れは「Sold out」ピル（#bc1c00 on 5%、77×32）。枚数を選ぶと約1.5秒・通信 0KB で**「TOTAL　2 TICKETS　136.00 EUR」＋Add to cart の帯が sticky で画面下**（PC 1038×72・SP 358×104、#f4f5ff）。Add to cart（#b3d6fd に黒）は0枚でも同じ色。11月2日の回には区画（1er Balcon impair - courbe など）を選ぶ「Preference」の列があり、座席表は無く自動で割り当て。
- **予約前の不安**：払い戻し不可・**2025-26年から同じか高い席へ公演の48時間前まで交換、手数料は券の10%**・定期会員は1シーズン4回無料・7日前を切った注文はすぐ払う、は**仏語の CGV だけ**。英語の案内は会員の特典に「up to 3 times」と書き回数が合わず、見出しも「SEASON 2025-26」のまま。公式の転売（額面以下・買う人が1枚 €1）は案内の y=4,330 と詳細の y=2,943。席の画面には右下の「General terms & conditions」のリンク（y=1,011）と支払いの印5つだけ。
- **データ**：詳細に**回ごとの `MusicEvent`（2つ）と、席種ごとの `Offer`（price・EUR・券売り場の url・`availability` InStock／OutOfStock・validFrom＝販売開始）**。`"EventStatus"` と大文字で始まり綴りが違う、3日の endDate が空文字。トップ・一覧・案内は JSON-LD 無し。
- **見た目**：紺 #001b3b（白地で 17.21:1）が文字と帯、口紅色 #be244f が押すもの（白字 5.91:1、ホバー #b9204a）、灰の地 #d4d9de・#edeff1、白いカード角16px。見出しは自社の Philharmonique（細い大文字。CALENDAR 90px／SP 50px）、本文は Source Sans Pro（Google Fonts）。券売り場は Montserrat・水色 #b3d6fd で、紺と口紅色は消える。
- **動き**：主ボタンは `transition: all`（0s）で色が一瞬で替わる。CSS は box-shadow .3s ease が主。頭のスライドは自動で、prefers-reduced-motion は自社・券売り場とも0か所。
- **重さ（PC / SP）**：トップ 10.70 / 4.21MB（テーマの中の JPEG 1枚 7,019KB、SP は読まない）、一覧 5.30 / 5.30MB、公演 4.27 / 3.94MB、席の画面 5.70 / 5.53MB（CSS 1本 2,341KB・JS 1,084KB）、案内 3.22 / 3.22MB。どのページにも同意の SDK（sdk.privacy-center.org、展開後 674KB）。sprite.svg 187KB を2つの URL で2回読む。

### Barbican（https://www.barbican.org.uk/ ・2026-11-06・ロンドンの芸術センターの自社サイト。回の升は tickets.barbican.org.uk＝自社の Vue＋Spektrix の在庫）
条件：トップ・What's on（?af[21]=21＝演劇とダンス）・公演 Hamlet Hail to the Thief（89回）・券売り場 /event/225191・Box office & ticketing information。PC 1440 と SP 390 で計測。席の画面（/choose-seats/…）は Spektrix の iframe がこの環境で 403 で、席の図・券種・合計は見ていない。

- **検索（What's on）**：日の見出し（21.25px 700「Fri 6 Nov」）の下に演目のカード（PC 983×224・写真 280 幅、SP 366×433）。演目は回のある日ごとにくり返す（最初の30件のうち Hamlet 23件、続きは「Load More」）。カードに値段・時刻・空きは無い。日付は Today／Next 7 days／Next 30 days のチェックと From／To の1か月の暦（月曜始まり、上演の印なし）。Next 7 days は 115ms で並べ直すが URL に残らない。分野（`af[21]`）は URL に残る。件数・並べ替えなし。
- **回の升（券売り場）**：月ごとの見出し「November 2026　28 dates」（24px 700 #484848＋#636363）の下に、升 176×144（横の送り 186・縦 154・6列・padding 16px・線 1px・角 6px）。SP は 351×84 の1列で、左に日と時刻、右に状態と値段。升の中は「Fri 6」17px 700／「7.45pm」17px 300／「Last few」17px 700／「from £50」17px 300＋→ の丸 22×22。配慮の回は右上に「CAP」「AD」「CHL」14px 700 の枠。升全体が1つのリンク（読み上げは「Choose seats for …, 7.45pm, Captioned, Last few」）。89回の内訳は 19:45 が63・14:30 が25・19:15 が1。
- **空き（規則はソースで確認）**：回の状態は `t===0?"soldout":t/capacity*100<10?"low":"good"`（t は席種の残りの合計、定員 1,152 → 115席以下で「Last few」）。言葉は good＝なし／low＝「Last few」／soldout＝「Sold out」。色は空き #427b42・地 #ebf1eb（4.42:1）、残りわずか #006ebd・地 #e8f0f9（4.61:1）、売り切れ #893434（地は `color-mix(in oklab, 色 10%, white)`）。この演目は Last few 19・空き70・売り切れ0。数と凡例は升に出さない（残り2席の回も114席の回も同じ見た目）。時間指定の催しは別の規則で、日の状態は「残りのある回の数÷回の数 ≤25%」で low、時刻の帯は回ごとに good=1・low=.5・soldout=0 の平均が .75 以上で「plenty left」、0より上で「fewer left」、0で「none left」（読み上げ「2pm–3pm: 3 of 4 times left」）。
- **絞り込み**：月送り ← → 43×43（線 #d14900）と Any time／Any price／Accessibility の3つ（160×43）。選択肢に件数（2.30pm［25］・7.15pm［1］・7.45pm［63］）、件数はほかの絞り込みを掛けた後の数、0件の選択肢は出さず、選べる値が1つになった欄（と月送り）は消える。選ぶと見出しが「25 performances　Clear filters」、月の見出しが「7 dates」。値段で絞ると升に「£35｜8」のチップ（値段 300・残り 700、14px）。開く 71ms・選ぶ 138ms・月送り 52ms、どれも通信 0KB。状態は URL に残らない。SP は ≡ 52×48 の中。
- **値段**：升は券面の「from £30」（席種が1種類なら「£35」）。公演ページは「From £34 (including a £4 transaction fee)」で、同じ最安が £4 ずれる。手数料は1回の注文に £4（映画・Gallery・Pit は £1.50）、会員は無料。この演目は dynamic pricing で、API の値段は £18〜£199 の23種類（1回に7〜9席種）。
- **詳細**：頭の帯とボタンの色が分野の色（演劇 #017e9d、白字 4.70:1）。題 51px 700（SP 34px）、「Check dates & book」225×54・角 8.5px を題の右（y=257）と本文の右（y=1,918）の2か所。SP に固定の帯は無い。PC はスクロールで「About · Accessibility · Related events · Venue」のタブ 1440×50 が上に貼り付く。Accessible performances に AD・CAP・Chilled の日時（券売り場の印と同じ回）。
- **予約前の不安**：返券は開演の24時間前までに知らせればクレジット（12か月）に、1枚 £3。24時間を切った券は劇場が売り切れたあとに売れたら £3 を引いてクレジット。団体は14日前。これは券の案内の開閉「Returning your tickets」の中だけで、券売り場と公演ページに0語。支払いはカード・Google Pay・Apple Pay、現金不可。席の画面の帯は「Some tickets may be reserved for our Access Members」。
- **データ**：JSON-LD は5ページとも0。回は自社の API `/api/v2/instances-info/<event>`（72KB：startUtc・capacity・席種ごとの count と price・字幕などの5属性・販売開始 members／general）を1回読み、月送りと絞り込みは通信なし。
- **見た目**：#333（白地 12.63:1）と全体の橙 #d14900（白字 4.50:1）、分野ごとに10色（art #e60077・cinema #20882a・classical #946f2e・contemporary #402f79・theatre #017e9d・talks #5778a2 ほか）。書体は自社配信の Supreme LL（Black と Light の対比）、本文 17〜19.125px、line-height 1.3、字間 -0.01em。
- **動き**：升のホバーは transition all（0秒）で地が線の色・白字に。公式サイトは opacity 300ms・all .2s ease が主。prefers-reduced-motion は公式サイト・券売り場とも0。トップは 4.6MB の動画が自動で流れる（停止の丸 56px）。
- **重さ（PC / SP）**：券売り場 1.36 / 1.36MB（Vue 593KB・同意 234KB・datadog 150KB）、What's on 2.43 / 2.41MB、案内 2.03 / 2.03MB、トップ 8.91 / 9.01MB（動画 4,619KB）、公演 9.05 / 8.95MB（Google Maps の util.js 312KB を5回など JS 6.7MB）。Drupal の結合 CSS 約 960KB を全ページで読む。

### Concertgebouw（https://www.concertgebouw.nl/en ・2026-11-14・アムステルダムのコンサートホールの自社サイト。券の画面は tix.concertgebouw.nl＝Tix Ticketing）
条件：トップ・Concert schedule（/en/concerts-and-tickets）・公演 Grand Classical Music Fest with Jamai（残り6）・公演 Handel's Messiah（空きあり）・FAQ。PC 1440 と SP 390。券の画面（`/buyingflow/`）と絞り込み後の URL（`?date=` `?genres=` ほか）は robots.txt で禁止なので開いていない（日付を1回押した反応だけ）。

- **入口（トップ）**：写真の頭の下に白い札 560 幅×2（角 24px）。左は言葉の欄 239×42 と「Choose date」185×40、右は質問で選ぶ「Concert matchmaker」464×42（#a6192e）。人数の欄は無い（枚数は券の画面）。
- **一覧**：「468 concerts found」、15件ずつ32ページ。日の見出し 30px 600（右寄せ・左に線）の下にカード 955×289（写真 477 幅・角 24px）。題 24px、「時刻｜ホール｜from €値段」18px 600 を赤の縦線で区切って1行、ボタン「Information and tickets」449×42、その下に状態「Last tickets」「Sold out」18px 600＋丸の印（売り切れはボタンが「More information」に）。SP はカード 358×375〜413、絞り込みは Choose date と Filters の2つ（358×39・12px）。
- **日付**：v-calendar の1か月（公演の印なし・過ぎた日も同じ見た目）。1日を押すと閉じて `?date=2026-11-20`、「Events from Fri, Nov 20 ×」と Remove filters、468 → 449件（その日から先）。範囲の終わりは選べない。データは `POST cms.concertgebouw.nl/api`。
- **券の枠（公演）**：PC は右に 440×336、`position:sticky; top:160px`。日付 30px 600・時刻｜ホール｜「€ from 29,00」16px 600・Find tickets 400×42（別ドメインの券の画面へ）・Save this concert・状態・Other dates（同じ演目の他の日と状態）。枠の地は公演の色（Jamai #e4002b に白字、Messiah #c3d7ee に #3e2b2e）。SP は貼り付かず、下はナビのタブ 390×58 だけ。
- **値段**：席種の表「Category 1+・1・2・3・4」の列の下に 4px の色の線（#a64d79・#3d85c6・#a8e2f1・#8fce00・#38761d、白地に 1.42〜5.56）、行は「Standard」だけ（€69〜€29）。データには 30歳以下・会員など7区分（Messiah）。表の字は PC 12px・SP 8px（指定 10px）。手数料「€ 5 per order」は表の下の注記（値段は手数料抜き）。
- **残り（データで確認）**：公演のデータ（HTML の `__NUXT_DATA__`）に `capacity` と `remaining`。20回を並べると、残り÷定員が 12.2% 以下で `FewTickets`＝「Last tickets」、15.3% 以上で `NoStatus`＝何も出ない、0 で `SoldOut`。数は画面に出さない（残り2も168も同じ）。JSON-LD の Offer は最安1つで、残り6でも `InStock`。
- **予約前の不安**：公演ページ・一覧に refund・exchange は0語。FAQ の開閉に「交換・払い戻しはしない。前日16時までに連絡すればクレジットにできることがある」「売り切れは当日開演の約75分前に券売り場で先着」。販売の締め（`saleEndDate`＝開演）と発売日（`saleDates`）はデータだけ。
- **見た目**：地 #f4f4f2・字 #3e2b2e（11.99:1）・ボタン #e4002b（白字 4.85）・題 #a6192e・小見出し #004f59。公演ごとの色が約30。書体は FuturaTL 1本（自社配信 woff2、83〜163KB）。券の枠の Other dates は赤地に #3e2b2e（2.73:1）、その行の「Last tickets」は赤地に赤（1.00:1）。
- **動き**：ボタンは色と影を 0.2s cubic-bezier(.4,0,.2,1)、開閉は高さ .35s。prefers-reduced-motion は CSS 64ファイルに0。
- **重さ（PC / SP）**：FAQ 2.49 / 2.25MB、トップ 3.87 / 3.20MB、Messiah 5.32 / 5.09MB、一覧 5.65 / 5.87MB（写真は 947×573 の PNG で1枚 570〜760KB）、Jamai 9.05 / 8.79MB（YouTube の iframe を押す前から 4,223KB）。Cookiebot 553KB を全ページで読む。

### Oper Leipzig（https://www.oper-leipzig.de/en ・2026-11-18・歌劇場・バレエ・オペレッタの3部門と2つの劇場の自社サイト。券の画面は tickets.oper-leipzig.de＝Eventim の webshop）
条件：トップ・番組（/en/programm）・演目 Der Nussknacker（13回すべて売り切れ）・演目 Die Fledermaus（空きあり）・約款（/en/oper-leipzig-agb）。PC 1440 と SP 390。券の画面は robots.txt が全面禁止なので開いていない。iF Design の受賞作の一覧と Red Dot に載るサイト（MIR MEDIA）。

- **入口**：検索の欄も人数も無い。番組へはナビの「PROGRAMME / TICKETS」と頭の下の「EVENTS」。頭は左 720px の写真と右 720px の黄 #fff264 の面（題 Knockout 64px/60px 700・一言 PP Eiko 40px/48px 500）。
- **一覧の行**：左に曜・月 20px／日 64px/60px 700（幅 52px）、題 64px/60px 700 大文字、部門｜日時｜会場 PP Eiko 20px/28px、右端に状態。行の高さ 260px（SP 386px）。SP は日の列を消して日時の行の中の「Wed 18.11.2026」だけ、題 40px/44px。
- **状態（`ticket_status`）**：sale＝黄のボタン BUY TICKETS 140×61／remaining＝同じ黄で REMAINING TICKETS 182×61（数なし）／soldout＝ボタンを消して SOLD OUT 20px の字＋TICKET EXCHANGE ⓘ、`has_wishlist` が true の回だけ WARTELISTE ⓘ／free＝ENTRANCE FREE の字／null＝何も出さない（CAST も無し）／event_already_started＝日程に出さない。見た43回で sale 8・remaining 6・soldout 21・free 1・null 1・started 3。
- **日付**：v-calendar（升 60×48・丸 48×48・今日は黄の丸）。上演の印なし、過ぎた日も押せる見た目。1日を押すと 564ms で `?date=2026-11-25`、API `/en/api/events/?page=1&date=…` を1回、その日から先（11/25・26 は回が無いので 11/27 から）。件数は API に `count: 394` があるが画面に出ない。
- **10件ずつ**：`page_size: 10`。末尾に行の形の骨組み（地 #fff7b2）を2つ置き、見えたら page=2。「次へ」のボタンも件数も無い。骨組みの明滅 `loadingBackground` 4s は途中の値（`lighter()`・`rgba(var(--hex),.2)`）が無効で動かない。
- **絞り込み**：GENRES 4（部門）と VENUES 2（劇場）だけ。Leipziger Ballett で `?branch=2`、854ms。SP は FILTER 1つで淡い黄 #fffce6 の面に全部を縦に並べる。値段・時間帯・空きでは絞れない。
- **演目**：頭の「TERMINE & TICKETS」213×61（SP 181×45）は `#tickets` の錨で、PC 4,092px・SP 4,203px 下の日程へ。日程は3回＋SHOW MORE DATES で全部（3→13）。SP に貼り付く券の帯は無い（ヘッダーは下へ読むと translateY(-100%) で隠れる）。
- **売り切れの先**：TICKET EXCHANGE（117×20 の字）は回で絞らない譲り場 /en/selfcare/market（ログインなしで月・演目14・枚数1〜6で絞れ、出品10件）。WARTELISTE はショップの会員のページ。ⓘ の説明は 312×130・地 #fffce6・枠 1px 黒・16px、`translateY(2.3rem)` で下に出て WARTELISTE を覆う。2つの ⓘ で同じドイツ語の1文。
- **値段**：5ページに値段の数字が0。データに `presale_date`（2026-06-02、無料の回は 3000-01-01）と `max_abo_rebate`（Figaro の初日 40）があるが行には出ない。約款「刷られた値段は窓口だけ。ほかの売り手は手数料を足すことがある」。
- **予約前の不安**：約款の1節だけ。払い戻し・交換なし／中止は前売りの手数料を引いて返す／休憩の前に打ち切りは全額／配役の交代は理由にならない／14日の撤回は日の決まった催しの券には無い。券は開演の3時間前から終演の3時間後まで MDV の110区の乗り物の券（トップの News のカード）。
- **データ**：JSON-LD は5ページとも0。番組は HTML に埋めた window.__NUXT__（477〜503KB）と10件ずつの API。
- **見た目**：黒と黄の4段（#fff264・#fff7b2・#fffce6・#fff481）だけ。黒 on #fff264 は 18.14:1。押せないボタンは #bfbfbf（白地 1.84:1）。書体は Knockout 3太さと PP Eiko 2太さ（自社配信 woff2 326〜346KB）。いまのタブを手描きの SVG の楕円（幅 227.8px）で囲む。
- **動き**：`0.41s cubic-bezier(.58,.09,.11,.93)` が32か所。ボタンのホバーは地と字の反転（黄地・黒字 → 黒地・黄字）。prefers-reduced-motion は CSS 54枚・420,819字に0。
- **重さ（PC / SP）**：約款 3.24 / 3.10MB、番組 3.47 / 3.36MB、トップ 4.49 / 3.80MB、Der Nussknacker 7.09 / 5.65MB、Die Fledermaus 7.52 / 5.94MB（頭の元の JPEG 2,189KB を SP でも読む）。どのページも HTML 1.1〜1.35MB・JS 約 2MB。上位10は全部自社のホスト。

### Wigmore Hall（https://www.wigmore-hall.org.uk/ ・2026-11-22・ロンドンの室内楽ホール（552席）の自社サイト。席の画面も自社の /booking/{番号}＝Tessitura の REST API を Bureau VA が自前でつないだもの）
条件：トップ・What's on・公演（il Pomo d'Oro Choir、11/23 19:30、残り43席）・席を選ぶ画面（同じ回と、売り切れの Sir András Schiff 11/24）・FAQ。PC 1440 と SP 390。席の吹き出しの SELECT SEAT（席を押さえる）と ADD TO BASKET は押していない。ヘッドレスの Chrome の名乗りでは CloudFront が 403 を返すので、名乗りを Chrome 130 にして測った。

- **入口**：検索の欄も人数も無い。トップは季節の頭 1133×630 の写真の回しに「Autumn 2026」と BOOK NOW、What's On の横の回し、件数つきのタグ（Chamber 2447 など）。
- **一覧**：日の見出し h3 42px/54px・字間 3.1px（SP 22px/30px）の下に1行1公演（PC 1400×180〜214、1つおきに地 #f9f9f9）。右の列は BOOK NOW 220×40（黒の塗り、SP 315×40）か SOLD OUT（白地・#c4c4c4 の 1px の枠、押せない）と ♡。12件ずつ、下まで読むと次を読み URL が `?page=2`（PC +206KB）。全部で243件・21ページ、件数は画面に出ない。
- **状態の取り方**：一覧の API（36KB）は状態を持たず、ページを出したあと `POST /api/v1/performances/sales-information` に12公演の番号を送り（16KB）、段ごとの AvailableCount・isSoldOut・受付の始めと終わり（終わりは開演の1時間前、会員の稽古は2時間前）を受け取る。
- **残りの言葉**：JS で `totalAvailableSeatsForConstituent<=5` なら時刻の横に「Limited Availability」（数なし）。お気に入りの一覧だけ 5 より多く 300 未満で「◯ Seats Left」。isSoldOut は残りの数と別：Dudok Quartet 残り4席・Schiff 残り2席（£18 の段だけ）も SOLD OUT。取りやめの回も題の頭の「Cancelled:」と SOLD OUT。
- **状態の8つ（JS）**：ONSALE（Book now／Tickets Available）・SOLDOUT・BOXOFFICE（web の受付の終わりから1時間「Box Office Only」）・PRIORITY（会員の先行の前）・CANCELLED・HIDDEN_BUTTON・LOADING／NA・CUSTOM_MESSAGE。公演ページの表の AVAILABILITY に言葉を1つ。
- **絞り込み**：SHOW FILTERS と CALENDAR は aquamarine #45ffb8 の 300×40。どちらも地 rgba(13,13,13,.5) の窓（Esc で閉じる）。絞り込みは開閉6つ（Genres 9・Learning & Participation 4・Offers 1・Watch 1・Seasons 2・Times of Day 4）と Reset・APPLY。暦は日の升が無く、WHOLE MONTH／STARTING FROM のタブと12か月のボタン。
- **公演ページ**：題 42px の下に BOOK NOW 220×40＋♡、PROGRAMME & SONG TEXT 374×40。PC は y=840、貼り付かない（1,500px 読むと画面の外、ページは 5,419px）。表は DATE／TICKETS「£50 £43 £33 £27 £18」／DURATION／AVAILABILITY。返券の決まりは0語。
- **座席表**：SVG 742×989（viewBox 0 0 270 360）に 552 の rect。1席 21.97px・間 5.49px（SP 10.37px・間 2.59px）。空いている席だけ段の色に太字の番号（1 #7699e0・2 #D07E7E・3 #A1D5A2・4 #C098CA、番号の字との比 6.45〜11.62:1）、ほかは白に #474747 の線を .6。凡例は上に1行で、その回に空きの無い段は凡例から消える（il Pomo d'Oro は £18 が消えて4段）。升に aria-label も役割も無く、キーボードで選べない。
- **吹き出し**：升を押すと 430×124 の吹き出し（席の名 D18・£50.00・Standard/Full・SELECT SEAT 169×40・View seat）、PC 72ms／SP 271ms、通信0。View seat でその席から舞台を撮った写真 640×420（`1-D-18.jpg`）。553枚の一覧を席の画面の HTML（382KB）に持ち、押した1枚だけ読む。
- **おまかせ**：BEST AVAILABLE SEATS のタブに「Price per seat｜Available seats｜Price description｜Number of seat selector」の表。£50.00 20 available・£43.00 15・£33.00 2・£27.00 2・£18.00 0、枚数の欄 217×40。ここだけ残りの数が出る。
- **右の欄**：Selected tickets・Total £0.00・ADD TO BASKET 518×40（押せない間は #807f7f に白、3.99:1）。SP は日時の行と右の欄が消える（display:none）。
- **予約前の不安**：FAQ の開閉（返券は y=3,310px）と規約だけ。返券は開演の2週間前まで、お金でなく口座のクレジット（翌シーズンの 7月31日まで）。売り切れの回は開演まで受け、売れたときだけ、1枚 £2。予約の手数料は無い（規約の Fees は resale £2・exchange £2 の2行）。人気の回は1世帯2枚か4枚まで。
- **データ**：JSON-LD は5ページとも0。座席表は `GET /api/v1/seatmap/{番号}`（14.9KB、空いている席だけの位置と段の値段。セッションが無いと 401）。
- **見た目**：地 concrete #f3f2f2・白い面・#0d0d0d、押すものの面だけ aquamarine #45ffb8、知らせの面 almond #efdbce。書体は SangBleu Kingdom Light（題 60／51／42px・字間 .07em）と Söhne（本文 15px、ボタンとナビは 12px/20px・字間 3px の大文字）、自社配信の woff2 3本 128KB。写真が読めるまで1×1 の JPEG でその写真の1色の地。
- **動き**：ボタンは color・background-color・border-color を .2s ease（黒 → aquamarine に黒い字）。写真は opacity .2s cubic-bezier(.45,.34,.65,.96)。keyframes は marquee・slide-fade-in・spin。prefers-reduced-motion は0。
- **重さ（PC / SP）**：公演 2.70 / 2.75MB、FAQ 2.85、席の画面 2.86、What's on 3.11、トップ 3.55 / 3.61MB。どのページも index.js 1,733KB と Cookiebot 545KB。

### 劇団四季（https://www.shiki.jp/ ・2026-11-27・劇団の自社サイト。暦は自社の Backbone＋JSON の API、予約は entrance.shiki.jp／s.shiki.jp＝robots で禁止のため見ていない）
条件：トップ・公演一覧・作品サイト（ライオンキング）・公演スケジュール（有明四季劇場、2026年12月〜2027年3月）・ご予約に関するご注意・週間スケジュール・SP 版。PC 1440 と SP 390。時刻を押すと予約システムへ移るので、そこで止めた。

- **入口**：日付・人数の検索は無い。トップの頭に「チケット予約・スケジュール・当日券」、公演一覧は地域5つ×作品のカード（状態の箱 #fae5e7「上演中！」＋期間、ボタン「公演スケジュール」「作品紹介」147×30）。値段・空きは一覧に0。
- **月の暦**：7列（月曜はじまり）・升 133×147。1日の升に昼（上）と夜（下）の2段を固定し、1回の公演を 108×41 のボタン（枠 3px・角 6px・地 #f2f2f2・時刻 16px 700）。平日 18:30 だけの日はボタンが下の段だけ。
- **2つの軸**：枠の色＝値段の段（ピーク #c3303c・レギュラー #978524・バリュー #17937b）、右の印＝空き（◎十分な余裕あり・○余裕あり・△空席あり・▽残りわずか・※車いすスペース以外売り切れ・×売り切れ）。升に値段の数字は無い。印は背景画像（ico_N.png）で、読み上げは時刻だけ。レギュラーとバリューの枠の明るさの比 1.04。
- **数**：12月 29回（◎4・○10・△9・▽4・貸切2）。段はピーク8（土日の昼）・レギュラー15（平日の昼・土曜の夕）・バリュー4（平日 18:30）。2月はバリューの5回が全部 ▽、ピークの10回が全部 ◎（安い段から減る）。
- **料金**：暦の真上の開閉に段×会員の6列（S1,S 一般 14,500／13,000／12,000、C 6,000／5,000／4,500）。空きの API `seatRestInfo` の price はレギュラーの回でもピークの値（S1 14,500）で、表と合わない（画面には出ない）。
- **締めで替わる升**：前売りは公演の2日前 23:59（API の `ifr_trm_day`・`ifr_trm_hour`。画面に日時は無い）。前日は印を消して灰の枠の札「発売準備中」、当日は升の地 #ffffcc と赤の札「当日券情報」、過ぎた日は時刻だけ。
- **3つの見え方**：月の暦／複数月（5か月を横に、1日1行・昼夜2列・升 67×43・印だけ、時刻はタブで）／週間（全作品×7日、今日の列が黄色）。どれも同じ空きの値。
- **操作**：月は ‹ › （53×58、#302f2d）・月の帯・キーボードの ← →。連打は 500ms 無視。月を替えると 365〜444ms・15〜22KB の JSON、URL の # が 202701 に。「空席状況は10分ごとに更新」。
- **押したとき**：空きの API（席種ごと：12/3 13:30 は S1 ○・S ◎・A1 ○・A2 ◎・B ▽・C ×、升は ○）を 462ms で読み、確かめる窓なしに予約システムへ。席種ごとの空きは画面に出ない。
- **取り消し**：暦のページに0語。ご予約に関するご注意の6段目「チケットご予約手続き完了後、ご予約の変更、取消、払い戻しなどは一切受けつけておりません。」
- **SP**：作品サイトのボタンは PC 版（viewport 1021px）へ。頭の「スマートフォン版に切り替える」で別 URL（/sp_stage_schedule/）。升 50.6×38・時刻 9px #6e6e6e・凡例 9px・月は select。
- **重さ**：暦 2.93MB（Hannari.ttf 1,101KB を章の題だけに）、トップ 11.72MB（JPEG 8,650KB）、公演一覧 5.34MB（HubSpot のチャット 約 3,030KB）、作品サイト 8.98MB（YouTube 約 3,633KB）。JS は毎回 `bust=現在時刻` でキャッシュを外す。

### ブルーノート東京（https://www.bluenote.co.jp/jp/ ＋ https://reserve.bluenote.co.jp/ ・2026-12-01・ライブとディナーのクラブの自社サイト。予約の画面は 2026-09 に作り直した自前の段で、コットンクラブ・ブルーノート・プレイスと同じ仕組みを data-theme で替える）
条件：トップ・公演スケジュール（12月）・公演ページ（EMMET COHEN）・回の札（/reserve/schedule/exec/4019 → /reserve/plan）・FAQ と変更・キャンセルの規定。PC 1440 と SP 390。回を選んで「次へ進む」（POST /reserve/plan/change）の先の座席エリアとプランは PC だけ。「内容のご確認」（会員のログイン）より先は見ていない。

- **一覧**：日の列（日付 24px Helvetica・曜日 12px、土 #3b66c3・日 赤）＋カード（写真 100×100・題 18px・Music Charge）。空きの印は一覧にもカレンダーのタブにも無く、右端の 24px の「＋」で開く窓（JSON `read_event_info/{id}`）で初めて回ごとの印。今日は黒の札「Tonight」。
- **回の札**：1日 1st・2nd の2枚を2列に固定、390×83・角 12px（SP 342×83 の1列）。1st 24px、Open／Start の2行 16px（12/24 1st は開場 4:30pm・開演 6:00pm＝食事の90分）。左上の印 20px：available #ddc77f（白に 1.67:1）・few #cf3d3d・sold-out #999、SVG は aria-hidden でラジオの値は 20261227_1。選ぶと黒の丸 scale .5→1（.35s）と ✓（clip-path .3s・.2s 遅れ）。凡例は札の上の灰の帯に 12px #808080 と「満席の場合 ⓘ」（電話で2階席・2日前までキャンセルが出る）。「公演当日2:00pm以降は電話」。
- **数**：12月の15公演で回の札 68（売り切れ 48・残りわずか 11・空席あり 9）。
- **過ぎた回**：12/01 に 11/30 の札が残り、JSON は status available／few・is_selectable false、画面は売り切れと同じ灰の地 #cccccc に金の○・赤の△のまま。
- **座席エリア**：席は1つずつでなくエリア16種（カウンター・サイドエリアL／R・アリーナ・ボックス6・4・2名掛・ペアシートC／L／R・サイドボックス・サイドソファー・ステージ真横の3種・臨時席）。札 380×118、名前 18px、値段 18px #808080。12/24 1st で選べたのは4つ。札を押すと右の地図の同じ所が #ddc77f に塗られ、人数の select（46px）が開く。上限は残りでなく1組の上限（カウンター 1〜2・サイドR 1〜6・アリーナ 1〜8、ボックス・ペアは「× 6名掛」の固定）。着席位置は店が決めると注記1文。この段に凡例は出ない。地図は PC 1s・SP .5s cubic-bezier(.52,0,.5,1) で 390→138px に縮んで付いてくる（見えない印 `.seat-map-sentinel`）。
- **値段の単位**：エリアの札は席料だけ（アリーナ ¥2,200）、公演ページは「ミュージックチャージとシートチャージの合計」1名 ¥12,100、12/24 の行は Music Charge＋コースの ¥27,900、右の面の合計÷人数は ¥30,100。
- **右の黒い面**：行ごとに「Music Charge ¥9,900 × 2」「アリーナ ¥2,200 × 2」「◆クリスマスディナーコース ¥18,000 × 2」「合計 ¥60,200 ※消費税・サービス料込み」。プランが1つの日（12/24）は座席を選んだ時点でコースを自動で行に入れる。操作ごとの reserve への通信は0（アリーナ1名 ¥12,100 → 2名 ¥24,200 → QUARTET ¥48,400 → グラス1 ¥51,920）。
- **プラン**：同じ画面の段で、ミュージック・チャージのみ／COURSE-TRIO（3品 ¥7,700）／COURSE-QUARTET（4品 ¥12,100）、1名あたり。グラス ¥3,520・ボトル ¥23,100 は人数に関係なく 0〜9。「予約完了後はプラン変更不可」。
- **取り消し**：/reserve/reserve_change/policy/ の表だけ。予約完了から1週間前まで 10%・2日前 23:59 まで 50%・前日と当日 100%（コースと飲み物は前日の前なら0）。変更は ¥300、席のアップグレードは差額、人数の追加は無料。団体 9〜19名は 30日前 10% から5段。プランの段には「決済完了後のご変更・キャンセルは手数料・キャンセル料が発生」とリンクだけ。前置きの「2日前まで承ります」と表の「前日＆当日 100%」の言い方が食い違う。
- **SP**：右の面が頭に移り（写真・題・日程・Music Charge）、「▼ Reserve」の札で札へ。戻る 約90×55・次へ進む 約250×55 を画面の下に貼る。
- **データ**：5ページとも JSON-LD 0。EN・KO は shutto の機械翻訳。
- **重さ**：回の札 3.49MB（Adobe Fonts 2,423KB＝69%、要求 30）、一覧 7.14MB（書体 3,186KB）、公演ページ 22.34MB（YouTube の iframe 5本を先に読み JS 16,699KB、最初の1本は autoplay=1）、トップ 12.63MB（Facebook の CSS 1,603KB、本文 12px）。

### プラネタリアTOKYO（https://planetarium.konicaminolta.jp/planetariatokyo/ ＋ https://ticket-planetarium.konicaminolta.jp/ ・2026-12-05・コニカミノルタのプラネタリウム（有楽町・2ドーム）の自社サイト。券の購入サイトは自前の PHP＋jQuery＋Swiper）
条件：館のトップ・上映スケジュール・作品（流れ星を探して）・券の購入サイト（注意事項 → 日時 → 座席）・FAQ・料金案内・プレミアムシート料金表の PDF。PC 1440 と SP 390。座席の面の「次へ」（./next に席と ch を POST＝押さえ）は押していない。

- **暦（上映スケジュール）**：升 76×70・線 3px・数字 21px。買える日 #cae4ea に ●（#0d2750）、会員の先行の日に ★、一部休止の日に赤い ▲、選んだ日は枠 3px #1593a0。凡例は暦のすぐ下 13px。受付前の日（kmpScheCalenderAdvanceDayOver）と過ぎた日（nonActiveColor）はどちらも #e2e2e2 で印なし。日を押すと admin-ajax.php に POST し、DOME1・DOME2 の回のカード（160×140、時刻 18px／700、ジャンルの帯：特別 #c1681b・プラネタリウム #1a77b2・ヒーリング #a2486d）を横送りで替える。カードに空きの印は無く、行き先は作品のページ。
- **受付の窓**：会員 7日前・一般 5日前の正午12時〜上映15分前。一斉販売の作品は別（なにわ男子の番組は8日分、モネは「毎月15日に翌月分」）。2026-12-05 10時台は、一般の作品が 12/9 まで、一斉販売が 12/12 まで買えた。
- **注意事項の面**：券の購入サイトを開くと最初に出る。題 28px／700・字間 5.6px・#e94830。中の箱を下まで送る（scrollHeight − scrollTop ≤ clientHeight + 10）まで「確認しました」240×60 が #dcdc8d に #bfbfbc（1.29:1）で押せず、ホバーで「最後までスクロールして全文を確認」の吹き出しが 500ms で出る。箱の1行目が赤の「お客様都合での変更・キャンセル不可」、2行目が支払い（クレジット・PayPay）。sessionStorage で同じタブでは2度出さない。
- **日の札**：Swiper の札 143×60（SP 136×60）、PC 4枚・700px 未満 2枚、選んだ札 #005b70 に白。札は 12/05〜2027/03/07 の93枚。売っていない日は回の行の代わりに【注①】〜【注③】の1段落（販売期間外・休館・一斉販売・7日前／5日前の正午）で、どれに当たるかは言わない。選択日の帯 700×80・24px・字間 .2em。
- **回の行**：640×132（SP 340×131）、地 #f2f0ec・枠 1px #cac7ba、「11:35〜12:15の上映回」18px／700。行の中に席の種類の札 115×28・角 13px・17px／700（一般 #161666＝白と 15.7:1、プレミアム #999922＝白と 2.99:1）を縦に積み、それぞれの横に 18px の「◎ 余裕あり」「〇 空席あり」「△ 残りわずか」「× 満席」。行全体が1つのリンクで、プレミアムが×でも押せる。日を替えると getSchedule に POST し、HTML の断片を fadeIn(200)。
- **◎〇△× の境目**：座席の面の数で、チェア席 67／93（72%）と一般シート 143／150（95%）が ◎、銀河シート 6／14（43%）が 〇。境目は画面にも JS にも無い（サーバーが HTML で返す）。5作品×8日の読みで、なにわ男子の番組はプレミアム 24回すべて ×・一般 × 6／△ 2／〇 7／◎ 9。
- **座席の面**：「エリアをご選択後、ご希望の座席（最大10席）を指定」の1行 → STEP.1 ドームの丸い図（画像）にエリアの升 rgba(0,0,255,.2)（DOME1 5・DOME2 8）→ STEP.2 押したエリアだけを 640×643（SP 340×322）に拡大。席の升は空き rgba(81,132,197,.6)・選択 rgba(233,72,48,.6)・購入不可 rgba(80,80,80,.6)・窓口のみ（白に紺の枠）。PC 50×74〜89×91、SP 22×32〜44×46。DOME1 はチェア席 93、DOME2 は一般シート 150・銀河シート ペア 6・シングル 8。
- **席を押した時**：通信なし（JS の配列、79〜109ms）。「選択中の座席 [2席] 2A06（一般シート）」と、選んだ種類の写真と説明（リクライニングできる一般シート／背もたれの倒れないアウトドアチェア）を fadeIn(200)。右に sticky で貼る「ご指定のチケット」470×662 の座席番号・券種枚数・合計は「—」「¥--,---」のまま替わらない。押さえは「次へ」で始まり、失敗した席は文で言って図を読み直す。押さえの時間（購入期限）は何分か書いていない。
- **値段**：券の購入サイトの日時・座席の面に値段は0。料金案内と作品のページの表に、一般 大人 1,600円・こども 1,000円（SOUND DOME・ヒーリング 1,900円）、銀河ペア 4,200〜4,400円／シート・シングル 2,100〜2,200円。窓口は1席 +200円で、全ページの頭に黄緑の帯「オンライン購入は窓口購入より200円お得！」1440×60・#c9c93e。プレミアムは日で S／P の2段で、その暦は PDF（12月は 5・6・12・13・19・20・24〜31日が P）。
- **取り消し**：不可。注意事項の面の1行目・FAQ「いかなる場合でも」。FAQ の同じ答えに旧い「上映開始30分前まで」（2025-08-31まで）と今の「15分前」が並ぶ。当日券は窓口で初回の30分前から、オンラインが完売でも窓口だけの当日券が少しある（座席表の「窓口のみ購入可」）。
- **データ**：JSON-LD は Yoast の BreadcrumbList・Organization・WebPage・WebSite（作品は Person も）で Event・Offer なし。券の購入サイトは html に lang が無く、席の升は div で名前も役割も無い。
- **重さ**：券の日時の面 0.85MB（自前 0.41MB、解析タグを入れると googletagmanager.com だけで 6.13MB）。上映スケジュール 4.35MB、作品 12.78MB（YouTube 8.63MB）、FAQ 7.59MB、館のトップ 25.17MB（JPEG 15.2MB・PNG 8.5MB、横送りの PNG 1枚 3.6MB）。Web フォントなし（見出しは SVG・PNG の画像）。

### 歌舞伎座（https://www.kabuki-bito.jp/ ＋ https://www1.ticket-web-shochiku.com/t/ ＋ https://www.e-tix.jp/shochiku_makumi/ ・2026-12-09・松竹の公式サイト「歌舞伎美人」、券の画面「チケットWeb松竹」〔自前の JSP・POST とセッション〕、一幕見席は e-tix の入口＋Etix）
条件：歌舞伎美人のトップ・チケット発売カレンダー・十二月大歌舞伎の公演ページ・歌舞伎座の劇場ページ・チケットについて、Web松竹の劇場選択 → 公演一覧 → 空席照会（条件から検索・SP の表示切替）、e-tix の入口 → Etix の一覧 → 公演の面（受付前）。PC 1440 と SP 390。ログイン・チケット購入・席の選択はしていない。

- **空席照会**：1つの月の全部の回を1枚の表に。行は公演日×開演時間（12/9〜12/25 の 51行、休演6行は3列目に「休演」で升は「-」）、列は8等級。升 81×31・14px・字はすべて #333（○△× を色で分けない）、行は #fff と #f6f5f4 の縞、等級の見出し #3d648f に白（6.14:1）。第三部（18:00）は15日とも全部 × で3列目に「空席なし」の1語。第一部・第二部の30行は ○154・△58・×28、1等席は30行すべて ○、1階桟敷席は ○ が0。値段は表の上の右の列に等級ごと（17,000〜4,500円）で升には無い。表の上に「リアルタイムでの表示ではありません…タイムラグがあります」（#b54555 on #faecee、4.57:1）。表から買えない。
- **条件から検索**：黄 #e5a71c の開閉 735×51（白い字 2.13:1）を slideToggle（既定 400ms）。曜日7・開演時間3・等級8 の複数選び。何も選んでいない間は「検索する」271×51 が opacity .2・pointer-events:none。土日×14:30 で 51→4行、等級を選ぶと列もその等級だけ。通信0件（JS で隠す）。0件は「指定した条件の公演はございません。条件を変えて再検索してください。」
- **SP の表示切替**：11列を 336px に詰める（等級の見出し 26px 幅・12px、日付が「（木）」で折れる）。見出しの高さが 27px の1.5倍を超えると「表示切替」110×36 が押せ、押すと表を 740px にして公演日・開演時間の列を留め、横に送る（「横スクロール可能」の印が動く）。
- **発売の段**：公演一覧のカードの右の列「取扱状況」に段を日付つきで縦に。売っている公演は「販売中」#396fbf の1語、まだの公演は #cc478c で「12/11 ゴールド会員先行販売／12/12 特別会員先行販売／12/13 松竹歌舞伎会会員先行販売／12/14 一般販売」の4行（1日ずつ）。時刻（販売初日 10:00）は公演ページだけ。窓口は Web の2日後（11/16）。カードの開閉「詳細を見る・チケット購入」（#3d648f、通信0）の中に演目と、見えにくい席（「２・３階の西袖から花道はご覧いただけません」「３階東西１~１５番は…舞台の一部がご覧いただけません」）。
- **チケット発売カレンダー**：公演の日ではなく一般の発売日を月の暦に。升 133×199、札 122×55〜88・11px・#333 on #f2f2da（11.12:1）、中身は「劇場名＋公演名」。会員の先行3段は載せない。札を押すと 890ms で 780×503 の面（rgba(0,0,0,.8)）に「発売日をGoogleカレンダーへ追加」「公演日程をGoogleカレンダーへ追加」の2つ。予定は終日（dates=20261114/20261115）で 10:00 が入らない。月送りはページを読み直す（?ym=202701、2,691ms）。
- **一幕見席**：4階の幕ごとの指定席を、各公演の前日 12:00 に全部の部・幕を一度に開く（e-tix の入口「※すべての部、幕のチケットを販売開始」）。1,500〜4,000円＋1枚 110円の利用料、1人4枚まで、表示から15分で押さえが切れる、完全入れ替え、払戻し不可。Etix の一覧の行 700×160（日 29.4px／700・題 18px #065fae）、受付前は右の列に「受付開始: 12:00 2026/12/09」。2026-12-09 10:14 には 12/10〜12/16 の42行がすべて受付前。12:04 には 12/10 の6行だけが青い「チケット選択」（白 14px）と値段（￥1,500 など）に替わり、残りの数・売り切れの言葉は一覧に0語。2つ目の幕の開演が3つの画面で違う（刺青奇偶：歌舞伎美人 12：02・e-tix 12:02ごろ・Etix 12:00）。
- **上演時間**：公演ページに演目ごとの始まりと終わり、間に「幕間 35分」（第一部 11：00－11：27、幕間35分、12：02－1：36）。<time> 180×60・15px Noto Serif JP、午後も「2：30」と12時間で書く。「12月4日時点での予定」。
- **公演ページ**：題 24px／800、「チケット好評販売中」18px／700 #bfa45a（白に 2.42:1）。日程の下に休演日と「学校団体様がいらっしゃいます」日を部ごと（第一部 11日・18日／第二部 13日／第三部 7日）。U30 当日半額・幕見席の案内。買う入口「チケットWeb松竹」300×50（白 on #bfa45a）は y=7,039（高さ 9,349 の75%）、fixed／sticky の要素0。客席表は劇場ページの画像 700×990 と PDF で、空席照会とつながらない。
- **取り消し**：決済後の変更・キャンセルは一切不可（Web松竹の劇場選択の面）。代わりに公式リセールとチケット保険を公演ページのリンクで案内。
- **データ**：JSON-LD は歌舞伎美人・Web松竹・Etix とも0。Web松竹は面ごとに POST（thsel.do→kosel.do→varef.do）で URL を渡せず、有効時間は約10分。
- **重さ**：歌舞伎美人 1.22〜7.98MB（トップ 7.98MB・JPEG 5.57MB、全ページで広告の JPEG 625KB と style.css 528KB）。Web松竹の3面 1.83MB。e-tix の入口 4.51MB（解析・Facebook・X で 3.6MB、自前 0.77MB）、Etix の一覧 3.08MB（AWS WAF 0.70MB）。

### Berliner Philharmoniker（https://www.berliner-philharmoniker.de/en/ ・2026-12-13・オーケストラの自社サイト〔TYPO3＋Vue／Vite〕。席の画面 ticket.berliner-philharmoniker.de は robots.txt「Disallow: /」で見ていない）
条件：トップ・演奏会の暦 /en/concerts/calendar/・公演ページ（大晦日の演奏会 /en/concert/calendar/57080/）・券の案内 /en/concerts/ticket-info/。同意は「Accept necessary cookies」。

- **空きはボタンの言葉**：暦の行と公演ページの日付の行で、紫 #5a1dff（白の字 6.88:1・ホバー #2d00a7）の丸いボタン 43px・角 50px・16px 700 の文言を、presaleButton（9.2KB）が次の順で決める：開演を過ぎた→出さない／無料で埋まった→「Fully booked」／sold_out→「Sold out」／**開演まで1時間を切った→「Tickets available at the box office.」**／発売後で presale_status 1 かつ**残り 1〜100枚→「68 tickets remaining」（1枚は単数）**／発売後→「Buy tickets」／**発売まで24時間を切った→「Advance sales begin in 04:12:09」を1秒ごとに書き換え、0で押せるボタンに差し替え**／それより先→「Advance sales from 13 Feb 27」。押せないものは灰 #f3f3f4 の地・字は濃いまま（16.56:1）・券の絵なし。付け足しの文（「Only available by subscription」16件・「Register here」8件）はボタンの文を丸ごと置き換える。
- **公開の JSON**：/api/presaleinformation/ に 2,431件（英独2言語で 3,297,949 バイト）。presale_status 1（売っている）211件のうち残り 1〜100枚が188件（1〜9枚が110件）。HTML には data-presalebutton と id・開演の時刻だけ置き、JSON が来たら置き換え、取れないと印ごと消す。
- **暦の入口**：‹（44px の丸）・「December」160×43・› と、右に語の検索 470×45・「Filter +」。月の暦（v-calendar・日は直径 約44px の丸・今日は黒）に**催しの有無・空きの印は無い**。日を押すと「× from 24 Dec 26」の札と `#/?start=2026-12-24`、**その日から先**を並べる（2.59秒）。Filter は四角い札17枚（高さ 45px・角 0）で `&tag=…`。タブ「Berliner Philharmoniker／Guest events」で自分の主催と外の主催（券は Eventim 272件・musikadler 113件・Ticketmaster 66件）を分ける。語の検索は Enter まで何もしない（`#/?q=Petrenko`、候補なし、Typesense）。
- **一覧の行**：写真 32%（575×460 の比）＋右に日時と会場 18px・出演者 25px（名前だけ 700）・曲・右下にボタン3つ（Stream 白に灰の枠・Read more 黒・券 紫）。値段は出さない。20件ずつ、下まで送ると＋20。12/13 の先頭20件：Read more 20・Buy tickets 13・N tickets remaining 4・Free admission 2・Stream 5・Register here 1・Sold out 2・Fully booked 1。
- **公演ページ**：写真の上の左に「← Calendar」、右上に紫の「Dates and tickets」（下の券の段へ）。貼り付く跳び先4つ（78px）。Dates and tickets の行は日時 25px 700・会場・**値段の幅「66 to 233 €」25px**・右上に**「Introduction 19:15 with Frederik Hanssen」（開演前の解説）**・紫のボタン（29日 16 tickets remaining／30日 6 tickets remaining／31日 Buy tickets）。上演時間を日ごとに（「31 December ca. 2 hours and 10 minutes (no intermission)」）。
- **トップ**：全面の写真の下に「Read more」と**「17. Dec」「18. Dec」「19. Dec」の紫の札（日付がそのまま買うボタン）**。
- **予約前の不安**：手数料 1枚 €3、オンラインは Visa・Mastercard・PayPal、「tickets already purchased cannot be exchanged or refunded」・行けないときは人に譲る、売り切れの回の Standby は初日の2日前から窓口だけ。どれも券の案内の1ページで、暦・公演ページには無い。発売日の一覧（例 Sat, 13 February 2027, from 12 noon）は JSON の pre_selling_start（2027-02-13 11:00 UTC が48件）と合う。
- **データ**：Organization・PostalAddress だけ。公演ページの JSON-LD は1つあるが読めない（Event・Offer なし）。bunny.net Shield（curl には確認の画面、続けて開くと止まる）。
- **見た目と重さ**：地 #fff・字 #141419・線 #d0d0d1・灰 #727275（4.80:1）、券だけ紫、Offers の帯 #fc0、贈り物の札 #a30054。自前の書体 BPHSans21（見出し 400、h1 65px／SP 35px）と BPHSansText21（本文 18px・ボタン 16px 700）。動きは .6s cubic-bezier(.2,0,.15,1)（42回）、写真 .8s、prefers-reduced-motion の決まりなし。重さ PC 2.65〜8.71MB（暦 8.71MB・公演 5.36MB の最大は空きの JSON 3,221KB、トップ 6.02MB の最大は PNG 1,575KB）、SP 2.43〜7.73MB。

### Everyman Cinema（https://www.everymancinema.com/ ・2026-12-17・英国の映画館チェーン48館〔Webedia の Gatsby＋Theme UI〕。券の段 purchase.everymancinema.com は robots.txt「Disallow: /」で見ていない＝席・値段は無し）
条件：トップ・作品の一覧 /film-listing/・作品ページ（Avengers: Doomsday・The Muppet Christmas Carol）・館の番組 /venues-list/x0x5p-everyman-kings-cross/・FAQ /general-faqs/。ロンドン 01時台に開いた。

- **館を先に**：48館・11地方。作品の一覧も作品ページも館を選ぶまで回が0（「Please select your venue first in order to see showtimes.」）。館の欄は頭の左上（ピン＋「Select your venue ▾」＋黒い吹き出し「Choose your preferred cinema」）と「Showing at」（Baskerville 斜体 24px）の下 552×48。一覧の箱は #212020・見える高さ 300px（中身 2,845px）、検索 282×48（#373636・枠 2px #ee9ca6）は名前の一部で絞って地方の見出しを消す（「ham」→8館）、「Show closest to my location」、選んだ後は先頭に「Deselect Venue」。
- **日のタブ**：「Today／16」「Tomorrow／17」「Next／7 days」の2段 125×60（SP 90×56）・枠 2px #212020・角 8px、選んだ地 #ee9ca6。暦のボタン 130×56（title「Another date」・絵だけ）は上に開く 320×371・地 #eaedef・升 40×40。**上映のある日だけ押せる**：12月は16〜24・26〜28・30（25日休館）、1月は1・2・6・12・19・26、2月への › は disabled。押せない日は opacity .15（1.41:1）。曜日名はブラウザの言語。URL は `?date=2026-12-17`、7日は `?date=2026-12-16&date=2026-12-23`。暦で日を選ぶとどのタブも外れ、ボタンは絵のまま。
- **回のチップ**：a 138.66×48・grid 5列・間 8（SP 181×48・2列）、地 #212020・枠 2px #ee9ca6・角 8・時刻 16px 700 #f7f7f7、ホバーで地 #ee9ca6。残りわずかは中に「ALMOST FULL」8px・字間 3.6px・大文字、aria-label「19:00 Almost full」。売り切れは `span role="button" aria-disabled="true"`＋opacity .45＋下に桃色の「SOLD OUT」の帯。種類で段：Standard showtimes／黒い札 Captioned（SVG 134×22）＋ⓘ 20×20／Baby Club（#4aafac に白 2.62:1）。チップに値段・残りの数・スクリーンは無い。Avengers は7日36回のうち ALMOST FULL 9回。
- **空のとき**：「There are no showtimes on the selected time period」20px＋「Next showtimes on Thursday 17 December」356×48。番組の上に「New showtimes are released on Tuesdays」の帯（538×50・Baskerville 斜体）。日付が替わった後もタブは「Today 16」で空、17日の見出しは「Today」。
- **作品ページ**：h1 48px/60px（SP 32px）＋年齢の丸、上映時間を斜体 16px、「PSE Warning」を本文に。館を選ぶと「Filter by: Showing All」。上映の無い館は空の文だけ（次の回のボタンも近い館も無し）。
- **予約前の不安**：FAQ 51問の中だけ。「All ticket bookings are non-refundable.」、変更は24時間前までにフォーム、£2.50 Remote Booking Fee を1回ごと（窓口と会員は無し、最初の値段に入れない）、cashless、学生・60歳以上の割引、上映前の広告と予告は最大30分。番組と作品のページに値段は0。
- **データ**：館に MovieTheater（amenityFeature 15：35mm・3D・Captioned・Subtitled・Preview・Live Q&A・Throwback・Beyond・Encore・Family Club・Live Broadcast・Baby Club・Toddler Club・Members・Silver Screen）。作品は描いた後に Movie。回の ScreeningEvent は無く、回は curl の HTML に0。
- **見た目と重さ**：炭 #212020（CSS 1,254回）・桃 #ee9ca6（480回）・白・暦の #eaedef・足元 #3c3c3b、Theme UI の readable／visible／contrast の変数。書体は自前の BaskervilleStd 斜体（ナビ 24px・一覧の h1 48px・上映時間）と Roboto 400／700（本文 16px/26.4px）。動きは 300ms（51回）、ナビの下線 scaleX 300ms ease-in-out、FAQ は grid-template-rows 200ms、reduce は FAQ の1つだけ。重さ PC 7.69〜11.92MB・SP 7.40〜9.89MB（全ページ共通の page-data 1,050KB、館は Google Maps を2回）。

### ロームシアター京都（https://rohmtheatrekyoto.jp/ ・2026-12-22・京都市の公共の劇場〔メイン・サウス・ノースの3ホール＋広場〕の自社サイト〔WordPress の独自テーマ・jQuery〕。券の段 www.s2.e-get.jp は robots.txt「Disallow: /」・最初の面がログインで見ていない＝席・空き・合計は無し）
条件：トップ・チケットの一覧 /tickets/?start_date=2027/01/20&genre[]=music・公演ページ /event/156273/（2027-01-31 サウスホールの演奏会）・月間スケジュール /program/・購入方法 /tickets/guide/。

- **検索の欄は3つ**：開催日（readonly の欄 284×38・SP 310×38）・ジャンル（checkbox＋label の札 67.4×38・SP 51.4×38・12px 700・角 3px）・フリーワード。人数・席は聞かない。灰の箱 #f4f4f4（PC 971.6×142）。**札を押すと地がジャンルの色**（音楽 #ff6600・演劇 #cc3333・舞踊 #339933・美術・映像 #006699）になり、一覧・公演ページのジャンルの札も同じ色。送ると GET でページごと読み直し（PC 5.65秒・+2,358KB）。
- **開催日の暦**：jQuery UI の datepicker 261.8×263.1（SP も同じ・全画面にしない）、升 34.2×32.5、年の選択 2016〜2036（yearRange -10:+10）。**minDate も催しの印も無く、過ぎた日も押せる**。送った後、URL に start_date が残るのに**欄だけ空に戻る**（ジャンルの札は残る）。件数の表示なし。**0件は何も言わない**（freeword=zzqq、今日の「先行発売中」「発売前」のタブ）。入力欄と検索のボタン（300×36）は Arial、暦は Verdana。
- **一覧のカード**：PC 3列 329.5px・SP 2列 157.1px。写真の左上に自主事業の札 60×60（SP 36×36・#2ac67d・白と 2.22:1）。題 16px/24px（SP 14px）、開催日、黒の「チケットを購入する」143.9×39（SP 127.6×28・字 12px／SP 10px、押せるのは字の 103.9×17 だけ）、その下に「一般販売日」「先行販売日」の2行（10px）、「公演情報詳細へ」10px。値段・残り・会場は無い。18件ずつ＋もっと見る（ajax）。タブで先行発売中・一般発売中・発売前を分ける。
- **月間スケジュール**：「2026年12月のイベント」20px 700 の右に next 36×36（字は隠す）。押すと target_ym=202701 で読み直し 4.4秒・+2.06MB、前の月へは戻れない。カードに「開催中」の枠の札、観劇サポート・託児の札（#666 に白 10px）。有料・無料の札で絞れる。
- **本日の公演**：トップに**ホール5つの固定の行**（メイン #ea5f73・サウス #5cadc6・ノース #388ecb・ローム・スクエア #e1805e・パークプラザ他 #3d9b79 の札 60×36）。催しの無い行も「本日の催しはございません」と残す。当日券はお知らせ（「【当日券情報】…」）で出す。
- **公演ページ**：題 24px（SP 20px）の下に日付と札（ジャンル・ホール）、跳び先4つ（開催日時・会場／公演・作品について／お問い合わせ／チケット購入・予約、12px 700）。券の段は高さの **70%（PC 4,576/6,536px）・SP 81%（7,311/9,015px）**、SP に貼り付く入口なし。料金は字だけ（全席指定 S 18,000円・A 15,000円）、その※3行目に「チケット購入後のキャンセル・変更・払い戻しはいたしません」。入口は黄 #ffff00 の 316×80（Getttii のロゴ＋下線の #336699、5.59:1）と、窓口・電話・ぴあ・e+ の字。
- **予約前の不安**：手数料はカード・公演ページに0で、購入方法にだけ（セブン 決済 189円／件・発券 127円／枚、郵送 840円）と e-get の入口（電子チケット 77円／枚、発売日は10時から）。ネットは利用登録（無料）が要る。
- **データ**：5ページとも JSON-LD 0。空き・値段の API なし。買うボタンは e-get の公演の番号（`&s=27013141tr`、複数の回は「,」でつなぐ）と gtag の「チケット購入」。
- **見た目と重さ**：白・#282828（14.74:1）・線 #c8c8c8 で、色は種別の札だけ。英字の題は EB Garamond の大文字（h1 38px）、本文は Noto Sans JP 300 14px（13px 未満が PC 75%）。動きは all 0.3s ease-in-out（276回）、「all 0.3s liner」の綴り違い8回、reduced-motion 0、トップの写真は slick の fade 2000ms・4秒ごと。重さ PC 2.48〜5.53MB。**どのページも1位は Google Fonts の CSS 1,044,729 バイト（@font-face 1,144個）で、うち Noto Serif JP の620個は style.css が「Noto Serif Japanese」と書くので使われない**。

### B.LEAGUEチケット（https://ticket.bleague.jp/ ・2026-12-27・プロバスケットボールのリーグの公式の券売サイト〔2026年に作り直し・Next.js＋Panda CSS＋Ark UI〕。55クラブの試合。席を選ぶ段 /purchase/seat は確認の窓の「チケット購入に進む」の先なので、入口の面と HTML の文言の辞書だけ）
条件：トップ・日程 /?search=bySchedule&league=premier&month=2027-01・琉球の試合一覧 /clubs/rg/events・試合 /clubs/rg/events/mCJQB6IXgblA1HWgiJWX（12/30 琉球×三河）・利用規約 /ticket-service-terms。日本時間 2026-12-27 9:30〜11:00。

- **入口は2枚のタブ**「クラブからさがす」「日程からさがす」（160×160・選ぶと枠 #B21920）。クラブは55のロゴ（98×94）を PREMIER／ONE／NEXT の3つのタブ（106×48）で分ける。**人数・席・値段は入口で聞かない**（人数は席の段の窓「仮押さえの条件」で初めて聞く、と文言の辞書）。
- **日程の暦**：Ark UI の date-picker。試合のある日だけ白 #fff・影2枚・角4px・Inter 14px 700 の `<a href="/events/date/2026-12-30">`（SP 46×46・PC 72.3×72.3）、無い日は地と同じで aria-label「Not available.」。今月は「‹」が disabled。条件は URL に search・league・month。日の一覧は試合7つの間に駐車券3つが同じカードで混ざる。
- **試合のカード**（白・角12px・影 0 4px 4px -4px #0c0c0d0d, 0 16px 32px -4px #0c0c0d1a）：リーグ名 12px #747474 → HOME のロゴ｜日付 blgHudson 24px＋曜日 12px・時刻 Inter 14px 700・赤い VS 32px｜AWAY のロゴ → HOME／AWAY 10px と略称 16px 700 → 会場の略称 12px と県 10px → **262×44 の丸いボタン1本に「確認する｜空席あり ○」**。状態は7つ：空席あり（#B21920、ホバー #94151B）・空席なし ✕（#000）・「02/20(土)販売開始」12px（#000）・まもなく販売開始（「自動で表示が切り替わります（最大約1分）」）・準備中・販売終了・中止（「確認する」なし）。状態の API を待つ間は灰の丸に回る印。値段は一覧に0。
- **空きの2値**：カードごとに2本の API（general と resale の席種ごとの残り）を読み、**どちらかに1枚でもあれば「空席あり」**。12/30 琉球×三河は定価 0/5,839（26席種すべて0）でリセール1枚だけでも「空席あり ○」。三河 12/27 は 12/2,912（0.41%）、鹿児島 1/31 は 2,576/2,867（90%）で同じ言葉と色。琉球の一覧は13試合で26本の API。
- **絞り込み**は「アウェーゲームも表示する」のスイッチ（44×24・background .2s ease-in-out）1つ。琉球は19枚→34枚、URL は替わらない。並べ替えなし。
- **試合のページ**：黒い斜めの地に同じカード（ボタンなし）→ クラブの広告 → クラブの文 → **初観戦の方にオススメ席**（recommendedSeatCategoryIds があるときだけ、調べた21試合のうち7試合。カード 280 幅：席からの写真・名前 16px 700・値段 Inter 18px 700＋「円/枚〜」12px・こども 10px #747474・カードの中の「チケットをさがす」240×44。A東京 1/1 はデータ3つで画面は1枚）→ 会場（住所と Google マップへのリンク）→ 購入前のご注意 → 下に貼り付く白い帯（上に影 0 2px 30px #0000001a）の「チケットをさがす」（PC 526×44）。
- **確認の窓**：帯のボタンで必ず開く。幕 #00000099、白い箱 角16px、「⚠ ご確認ください」、本文はクラブの「購入前のご注意」と同じ文で**1行目が取り消し不可**（A東京「いかなる場合でも払戻し対応はいたしません」・鹿児島「変更、キャンセルはいたしかねます」）、下に「チケット購入に進む」（赤 294×44）と「もどる」（白・黒い縁）。押すと purchase-process:create（POST）が走り /purchase/seat の「席種からさがす｜会場マップからさがす」へ。
- **先行の段と上限**（試合の API）：鹿児島 1/31 は 12/14〜12/17 の毎日 12:00 にファンクラブの段位 11・9・7・4 以上、12/18 12:00 に一般とリセール。枚数の上限は 12/14〜 4枚・12/18〜 10枚。宇都宮 12/27 は 10枚→2枚→6枚、三河 12/27 は 999→4→999、千葉J 1/25 は 4→20。**画面に段は出ず**、カードはログインしていない人の次の販売日だけ。
- **席の段から先（文言の辞書で読んだ・画面では見ていない）**：人気順／価格順、絞り込み（一人当たりの価格・指定席／自由席／車いす席・クーポン）、席種のカードに「残りわずか」「売切れ」、会場マップの凡例「空席・在庫なし・仮押さえ中・リセール席・車いす席」、「※ 表示価格に手数料は含まれていません」「円〜＋手数料」、仮押さえ期限、購入手続き（1/4〜4/4）、合計にシステム手数料・発券手数料・コンビニ決済手数料・内消費税。
- **予約前の不安**：取り消し不可は試合のページと確認の窓（席の前）。手数料の額は4段目まで0。規約 第7条「理由の如何を問わず…キャンセルはお受けできません」、第9条：中止のときは主管者が払い戻し、返すのは券の代金とシステム手数料だけ。未就学児の膝上の決まりはクラブの文でクラブごとに違う。
- **データ**：JSON-LD 0、title は全ページ「B.LEAGUEチケット」。API は api.ticket.bleague.jp（試合・在庫・クラブの themeColor・会場の「列」「番」「GATE」の呼び名）。HTML に56の名前空間の文言の辞書（seat 11,554字・final 9,175字）が毎ページ入る。
- **見た目と重さ**：黒・白・#B21920 の3つ、色の変数152。PC は左 40% の黒い柱（固定）＋真ん中 576px の1列。書体は blgHudson（英字の題・日付・VS）・Inter（数字・値段）・Noto Sans JP（@font-face 124片）。字の段 10〜72px の15段、和文は .02em・1.5。動きは .15s cubic-bezier(.4,0,.2,1)・fade-in .15s・scale-in .95→1・引き出し .5s cubic-bezier(.32,.72,0,1)、reduced-motion 0。クラブの英字の名前 14px はクラブの色で、55のうち10が白の地で 3:1 未満（仙台 1.33・琉球 1.78）。重さ PC 2.53〜2.86MB（JS 1.3〜1.6MB・woff2 525〜1,018KB）。

### Opéra national de Paris（https://www.operadeparis.fr/en ・2026-12-30・パリ国立オペラの自社サイト〔DREAM ON と AREA 17 が 2015 年に作った骨組み、Pikaday・jQuery〕。券の段 billetterie.operadeparis.fr〔SecuTix〕は DataDome の確認で 403 になり見ていない）
条件：トップ /en・シーズンの一覧 /en/programme/season-26-27・公演 Don Giovanni（21回）・発売の暦 /en/useful-information/opening-calendar・行けなくなったとき /en/useful-information/you-can-no-longer-attend-a-performance。PC 1440・SP 390、日本時間 2026-12-30 10:00〜。

- **公演ページの入口は1つ**：頭の白い箱（OPERA・題 52px・作曲家・会場と期間・「from €38 to €205」・3h20）の下に「View prices and book」476×50（#050505・14px の大文字・角 2px）。SP は同じ言葉を画面下に固定 360×50（`component-reservation-sticky`）。押すと URL に `#calendar`、同じページの `<dialog>` の引き出し（PC は右 864px＋幕 rgba(0,0,0,.75)、SP は下から全面）。回の行は開いたときに JSON `…/don-giovanni/performances`（38KB・通信 +2KB）を読み、**273ms** で21行。
- **回の行**（1行1回・区切りは 1px #ddd）：左に日付の数字 GT Super Display 128px/1、右に曜日・月 16px/21px と時刻 #767676、下に札。右に**10の席種（Optima・Cat. 1〜9）を2段組**（column-count 2・間 40px）で「• Cat. 1　185 €」14px、点の色は席種ごとの `--bullet-color`（Optima #BCAA61・Cat. 1 #E46567・2 #68A6D3・3 #E292B7・4 #9DD5F5・5 #AB8FD9・6 #73B69D・7 #F4B93F・8 #C6DF87・9 #6E4B3F）。**空いていない席種は消さず、点 #ccc・字 #767676**（取り消し線なし）。その下に「Room plan in 3D」とボタン 452×50。行の高さは発売前 158・ふつう 265・売り切れ 493〜551px。
- **回の状態は札とボタンで5通り**（21回）：発売前 1（灰の札「Pre-opening (under 28 only)」＋灰の箱 #ddd に #757575「ON SALE 07/01/2027 FROM 12 PM」3.39:1）・売り切れ 2（赤 #b40000 の札「Sold out」＋黒「CREATE AN ALERT」→ ログイン、下に Arop の会員の箱）・売り切れ＋譲り場 2（さらに縁のボタン「BOOK ON THE TICKET EXCHANGE PLATFORM」→ bourse.operadeparis.fr）・残りわずか 3（淡い赤 #ffc6c6 の札「Last seats」、空いた席種は 2・2・5）・ふつう 13（空いた席種 6〜9、札なし）。初日「Opening Show」・楽日「Finale」・音声ガイドの絵は灰の札。**Last seats に数は無い**。5月以降は Cat. 8・9（€38・€17）が全部灰。
- **JSON の形**：`rows[].categories[]` に color・title・price・discounted_price・disabled、`tags[]` に theme（grey・full・limited）、`actions[]` に type（CTABook・alert・CTAOption・CTAOpenToSaleAt）。画面の札とボタンはこの値をそのまま描く。
- **シーズンの一覧**：76件を24件ずつ（`/en/ajax/programming/season-26-27?page=1` JSON 39KB）。カード 292.5×613〜675 の4列：写真 263×302・ジャンル 14px 大文字 字間 1px #757575・題 30px・副題・会場（劇場の絵）・期間・ボタン 263×50。ボタンの言葉は3つ（Book 13・See availability 8・縁の箱「On sale 05 Jan 2027 from 2:30 p.m」3）。**JSON に price「from €38 to €205」（14/24件）があるのにカードには出さない**。並べ替えなし。
- **日付の絞り込み**：Pikaday の1か月（升 43×40、月曜始まり、過ぎた日は灰）。**1回押すとその日からシーズンの終わりまで**（12/31 → URL `/dates-1798675200+1816992000`＝2027-07-31、797ms）。ALL FILTERS のボタンが「72 RESULTS」に替わり、黒いチップ「FROM 1/10/2027 ×」。チップ OPERA は URL `/shows-opera`。Price は €0〜€300 のつまみ2つ。人数・枚数は聞かない。
- **暦の引き出し**（頭の Calendar）：PC 右 960px・SP 全面。升 56×60、**催しのある日に 4×4 の黒い点**（`td.has-event::after`・bottom 25%）、今日は黒い丸、前後の月は地 #f5f5f5。Today／Next week のチップ、Next week で7日を黒い帯（両端が丸）、「9 RESULTS」。下に選んだ日の催し（日付と時刻を GT Super で、写真・札・ジャンル・題）。
- **予約前の不安**：引き出しに取り消し・交換・手数料は0語（頭の開閉は Accessibility だけ）。条件は別のページ：交換は1枚 €10・48時間前まで、譲り場は額面まで・売れたら 2.5%、取り消しの保険は証明ありで 100%・なしで 80%、郵送 €4／追跡つき €8。当日の割引（開演30分前から窓口で U28 €35・65歳以上 €70）は公演ページの開閉の中。
- **データ**：JSON-LD は5ページとも WebPage だけ（Event・Offer 0）。地図は埋め込まない。値段の表のページ（seating-plans-and-prices）に演目×10席種の値段と同じ色の凡例、席の図は pacifa3d の 3D の iframe（+696KB、空きは出ない）。
- **見た目と重さ**：白・#050505・#757575 の無彩色に、色は状態の札（#b40000・#ffc6c6）と席種の色だけ。書体は GT Super Display と Whyte（太さはファイルで替え、font-weight は normal）。引き出しは keyframes open-animation .3s（768px 以上で translateX、未満で translateY）、ボタンの色 .2s、reduced-motion 0。重さ PC：トップ 12.57MB（SoundCloud 2,663KB）・一覧 7.21・公演 8.95（頭の動画 829KB）・発売の暦 5.98・規定 5.63MB。全ページに app.css 1,528KB とクッキーの窓 Axeptio 1,475KB。

## 真似る型
見本は DICE（販売サービス）・Shakespeare's Globe（劇場の自社サイト）・Philharmonie de Paris（コンサートホールの自社サイト＋SecuTix）・Barbican（芸術センターの自社サイト＋Spektrix）・Concertgebouw（コンサートホールの自社サイト＋Tix）・Oper Leipzig（歌劇場の自社サイト＋Eventim）・Wigmore Hall（室内楽ホールの自社サイト＋自前の席の画面＋Tessitura）の7つ。型31〜34 は劇団四季、型35〜38 はブルーノート東京（ライブとディナーのクラブ・自前の予約の段）、型39〜43 はプラネタリアTOKYO（プラネタリウムの自前の券の購入サイト）、型44〜49 は歌舞伎座（歌舞伎美人＋チケットWeb松竹＋一幕見席の Etix）。型50〜55 は Berliner Philharmoniker（オーケストラの自社サイトの暦と公演ページ・空きはボタンの言葉）。型56〜61 は Everyman Cinema（映画館チェーン・館を先に選ぶ・日のタブと回のチップ）。型67〜70 は B.LEAGUEチケット（スポーツのリーグの券売サイト・行動と状態の1本のボタン・試合のカードの型・先行の段と上限）。
1. **値段は手数料込みで出し、含んだことを1文で添える**。DICE は「From £36.05」の下に「The price you'll pay. No surprises later.」、Globe は「£89–£29*」の * で「£3 per order・£1 per ticket を含む、立ち見は除く」を DETAILS と公演日の表の上の面（656×152）の2か所で言う。作るときは、合計の下に内訳の1行を置く。
2. **公演日がいくつもある演目は、1行1回の表**（Globe：行 656×110、日付・時刻のボタン 120×43・値段の幅 13px 700、同じ日の2回は2行）。DICE は1公演1ページなので表が無い。作るときは、行に「日付・時刻のボタン・席種ごとの値段（と残り）」を並べ、配慮の回の印も行に入れる。
3. **買う入口は1つにして、題名のすぐ下に置き、SP は画面に貼り付ける**。DICE は題名の下（y=547）の枠で、SP は画面下 74px に固定。Globe は頭の右下（y=675）で、SP は**画面の上**に 370×54。どちらも値段（DICE「From £36.05」、Globe「PRICES: £89.00 - £5.00」）を入口の横に出す。 Philharmonie は右の白い枠 432×555 の Book my ticket 380×60（y=687）で、SP は画面下の紺の帯 80px（値段は入れていない）。
4. **日付は「始まり」と「終わり」の範囲で持つ**。DICE は URL に `?from=…&until=…`、Globe は選んだ日＋7日（`unixDay` の範囲）。作るときは URL に from／until で残す（Globe は残らなかった）。 Philharmonie は `startDate` だけで終わりを持たない。
5. **毎日ある枠（ツアー・体験）は月のカレンダーに印**（Globe：升 93×80、休みの日は印なし、データは HTML に持って月送りで通信しない）。DICE のカレンダーには印が無かった。作るときは印に回の数・最初の時刻・残りを入れ、読み上げの名前を付ける。
6. **配慮の回（字幕・音声ガイド・リラックス）は、行の印と種類ごとの絞り込みの両方で引ける**（Globe：表の注記と3つの開く枠）。印は本文と同じ書体で、14px 以上。

7. **一覧の段で、席種ごとの値段を全部並べ、売り切れた席種だけ取り消し線で残す**（Philharmonie：「€13｜€27｜€42｜€62｜€78｜€88」16px/25px、線は 400＋`aria-label="Unavailable price"`、残りは 600。Globe は行に値段の幅「£89.00 - £29.00*」、DICE は「From」の1つ）。作るときは値段の幅だけで済ませず、どの席種が残っているかまで一覧で見せる。
8. **同じ演目の回が少ない（2〜5回）なら、題の下に「日・時刻・空き」のチップ**を並べ、押すと読み直さずに右の枠の空きと席種を替える（Philharmonie：約118×99、349ms・0KB）。回が多いなら Globe の1行1回の表。
9. **席の画面は「席種×料金区分」の行で、枚数の上限をその席種の残りの数にする**（Philharmonie：上限 1・3・4、1人9枚まで）。上限を数字でも横に書く（本家は書かない）。枚数を選んだら「◯枚　合計」と買うボタンの帯を画面下に貼り付ける（PC 1038×72・SP 358×104）。
10. **席種は1つの色を持ち、詳細と席の画面で同じ色を使う**（Philharmonie：1 #ff9090・2 #ffc080・3 #ff90ff・4 #60b0ff、詳細の丸 16px と席の画面の左の線 4px）。
11. **構造化データは回ごとの Event に、席種ごとの Offer と availability（InStock／OutOfStock）を入れる**（Philharmonie。DICE は AggregateOffer だけ、Globe は無し）。

12. **回の多い演目（数十回）は、月ごとの見出しの下に升を並べ、升の地と線の色で状態を3つに分ける**（Barbican：176×144・6列、SP 351×84 の1列。空き #427b42／残りわずか #006ebd／売り切れ #893434、地は同じ色の10%。升の中は「日・時刻・状態の一語・値段」の4行）。Globe の1行1回の表（行 656×110）より、89回が PC 3,611px に収まる。
13. **「残りわずか」は残り÷定員の比1つで決め、境目を凡例に書く**（Barbican：<10%＝1,152席の115席以下。本家は凡例を出さない）。時間指定の催しは「残りのある回の数÷回の数 ≤25%」で日を、時刻の帯は回の状態の平均で full／half／none。
14. **絞り込みの選択肢に件数を付け、0件の選択肢と、値が1つしか無い欄は出さない。値段で絞ったら、升にその値段の残りを数で出す**（Barbican：「2.30pm［25］」、選ぶと「25 performances　Clear filters」。£35 で絞ると升に「£35｜8」）。
15. **回のデータは1回の JSON で持ち、月送り・絞り込みは通信0で返す**（Barbican：instances-info 72KB、月送り 52ms・絞り込み 71〜138ms）。Globe のガイドツアーの暦も同じく HTML に持って月送りで通信しない。

16. **PC の公演ページは、右の券の枠を sticky にし、日付・時刻・場所・最安値・主ボタン・状態・同じ演目の他の日を1枚に入れる**（Concertgebouw：440×336・top 160px・日付 30px、Other dates に日付・時刻・状態・View concert）。SP は同じ中身を画面下の帯に（本家は無い）。枠の中の字は全部、枠の地に 4.5:1 以上（本家の Other dates は 2.73:1 と 1.00:1）。
17. **一覧のカードは「時刻｜ホール｜〜から値段」を1行にし、状態の札をボタンのすぐ下に置く。売り切れはボタンの言葉を替える**（Concertgebouw：18px 600、区切りは赤の縦線 2px、「Last tickets」「Sold out」18px 600、売り切れは「More information」）。札には残りの数を入れる（本家は入れない）。
18. **日を1つ押したら「その日から先」で絞り、条件をチップと × で一覧の上に、件数を替えて出す**（Concertgebouw：「Events from Fri, Nov 20 ×」・Remove filters・468→449）。終わりの日も選べるなら DICE の from／until（型4）にそろえる。
19. **公演ごとに頭と券の枠の地の色を替え、主ボタンの色は替えない**（Concertgebouw：Jamai #e4002b の枠に白い線のボタン、Messiah #c3d7ee の枠に #e4002b の塗りのボタン）。

20. **回の状態は行の右端の同じ場所で、ボタンの言葉と有無で言い分ける。売り切れはボタンを消して次の手を並べる**（Oper Leipzig：BUY TICKETS 140×61／REMAINING TICKETS 182×61 は同じ黄 #fff264 と黒枠 1.5px、SOLD OUT は 20px の字で TICKET EXCHANGE と WARTELISTE、無料は ENTRANCE FREE、売らない回は空。Concertgebouw は売り切れでボタンを「More information」に替える）。作るときは REMAINING に数と色を足し（本家は数なし）、譲り場はその回で絞って開く。
21. **一覧の日付は題と同じ大きさで左の列に立てる**（Oper Leipzig：日 64px/60px 700・曜と月 20px、列 52px。SP は列を消して日時の行の中だけ）。数十回の演目が並ぶ全体の番組で、日の切れ目が目で追える。
22. **番組の一覧は10件ずつ、末尾に行と同じ形の骨組みを置き、見えたら次を読む**（Oper Leipzig：`page_size: 10`、骨組みの地 #fff7b2）。作るときは骨組みの下に「続きの10件」のボタンと残りの数を置く（本家は無い）。
23. **絞り込みは部門と劇場の2つに絞り、URL に残す。SP は1つのボタンで全部の選択肢を1枚の面に縦に出す**（Oper Leipzig：GENRES 4・VENUES 2、`?branch=2`、854ms、FILTER の面は #fffce6）。
24. **演目の頭に日程への錨のボタン、日程は3回＋全部を出すボタン**（Oper Leipzig：TERMINE & TICKETS 213×61 → #tickets、SHOW MORE DATES で 3→13）。作るときは SP に回と合計の帯を貼り付ける（本家は無い）。

25. **座席表は、空いている升だけ段の色に番号を重ね、売れた升は白に細い線**（Wigmore Hall：1席 21.97px・間 5.49px、番号は太字で色との比 6.45〜11.62:1）。色が見分けにくくても番号で段がわかる。作るときは升を button にして「D列18番・£50・空き」と読ませ、SP は升を指で押せる大きさにするか段を先に選ばせる（本家は SP 10.37px で、名前も無い）。
26. **凡例には、その回に空きのある段だけを並べる**（Wigmore Hall：il Pomo d'Oro の回は £18 の段が消えて4段）。凡例に並ぶ値段＝いま買える値段になる。消したことは1行で言う（本家は言わない）。
27. **升を押したら、席の名・値段・券の種類・選ぶボタン・「その席からの眺め」を1つの吹き出しに**（Wigmore Hall：430×124、PC 72ms、通信0。眺めは席ごとの写真 553枚を一覧で持ち、押した1枚だけ 640×420 で読む）。写真が無いなら、席の位置から舞台と柱の線を描き、隠れる割合を数で書く。
28. **座席表の隣に「おまかせ」のタブを置き、段ごとの行に残りの数と枚数の欄**（Wigmore Hall：BEST AVAILABLE SEATS、£50.00 20 available・£33.00 2 available、枚数 217×40）。席の位置にこだわらない人は升を見ずに済む。0席の段は行ごと外す（本家は枚数の欄を残す）。
29. **一覧と状態を分けて読む**：一覧は状態なしの API（12件 36KB）でキャッシュし、出したあとに公演の番号の束で状態だけ取る（Wigmore Hall：POST sales-information 16KB）。
30. **web の受付の終わり（開演の1時間前）と、その後の言葉を決めておく**（Wigmore Hall：終わりから1時間は「Box Office Only」、返った席は Book now に戻る）。行と公演ページの両方に出す。

31. **1日の升に昼と夜の2段を固定し、夜だけの日もボタンを下の段に置く**（劇団四季：升 133×147・ボタン 108×41。同じ高さを横に追えば平日の夜だけの日が分かる）。
32. **1つの公演のボタンに、値段の段と空きの2つの軸を重ねる。ただし段は色だけにせず、升に段の言葉か最安の値段も入れる**（劇団四季：枠の色3つ＋右の印6つ。本家は色だけで、レギュラーとバリューの明るさの比 1.04）。
33. **前売りの締め・前日・当日・過ぎた日で升の見た目を替え、印を消した升に次の手の札を付ける**（劇団四季：2日前 23:59 で締め、前日「発売準備中」、当日は黄色の地と「当日券情報」）。締めの日時は凡例に書く（本家は API だけ）。
34. **同じ空きの値から、月の暦・数か月の表・全作品の週の表の3つを作る**（劇団四季：月間 133×147／複数月 67×43 の印だけ／週間で今日の列を黄色）。月は URL の # とキーボードの ← → で動かす。

35. **1日2回の公演は、回の札を2列に固定し、札の中に開場と開演を2行で**（ブルーノート東京：390×83・1st 24px・Open／Start 16px）。開場から開演までが食事の時間なので両方を出す。過ぎた回は印を外して「終演」に（本家は灰の地に○△のまま）。
36. **席を1つずつでなくエリアで売るなら、エリアの札と地図を同期し、選んだエリアを地図で塗る**（ブルーノート東京：16種、札 380×118、地図は #ddc77f）。着席位置は店が決めると札の下に1文。札の値段は1名の合計（入場料＋席料＋必須の食事）と内訳にする（本家は席料だけ）。
37. **1組の人数の上限はエリアごとの select の選択肢で持ち、上限の理由を横に書く**（ブルーノート東京：カウンター 1〜2・サイドR 1〜6・アリーナ 1〜8、ボックスは固定。理由は公演ページの「[1～6名様]」だけ）。
38. **右の面に「単価×人数」の行と合計を、選ぶたびに通信なしで替え、その日に必須の食事は座席を選んだ時点で行に入れる**（ブルーノート東京：¥9,900×2・¥2,200×2・¥18,000×2＝¥60,200）。合計の下に取り消し料を日付と円で（本家は別ページの率の表だけ）。

39. **回の行に席の種類ごとの札を縦に積み、札ごとに「記号＋言葉」の4段を出す**（プラネタリアTOKYO：札 115×28、「◎ 余裕あり／〇 空席あり／△ 残りわずか／× 満席」18px）。言葉が付くので凡例が要らない。作るときは札ごとに押せるボタンにし、×の札は押せない見た目に次の手（窓口の当日券）を添える（本家は行全体が1つのリンク）。
40. **取り消し不可や支払いの手段は、券の購入の最初の面の1行目に赤で**（プラネタリアTOKYO：注意事項の面、最後まで送るまで「確認しました」が押せず、押そうとすると理由の吹き出し）。読ませる面を置くなら、押せない理由をボタンのところで言い、2度目は出さない（sessionStorage）。
41. **席の数が百を超えるドームやホールは、全体の図でエリアを押させ、そのエリアだけを拡大して1席ずつ**（プラネタリアTOKYO：DOME2 164席を8エリア、拡大 640×643）。SP の升は 44px に届くまでエリアを細かく分ける（本家は 22×32 から）。
42. **席を選んだら、その席の種類の写真と一言をその場で出す**（プラネタリアTOKYO：「リクライニングできる一般シート」「背もたれは倒れないアウトドアチェア」、選んだ種類の分だけ fadeIn 200ms）。席の種類で体験が違う題材（寝ころぶ席・ペア席）で効く。
43. **オンラインで買う得（窓口との差額）は、全ページの頭の帯で1文**（プラネタリアTOKYO：「オンライン購入は窓口購入より200円お得！」1440×60）。差額を数で言う。

44. **1つの月の回を「日×部」の行、「等級」の列の1枚の表にし、部ごと売り切れた行に言葉を1つ足す**（歌舞伎座の空席照会：51行×8列・升 81×31、第三部の15行に「空席なし」）。作るときは ○△× に地の色と残りの数を付け、升を押せば席の画面へ（本家は表から買えず、記号の色も同じ）。
45. **表の絞り込みは曜日・開演時間・等級の複数選びで、通信なしで行と列の両方を隠す。何も選ばない間は検索のボタンを押せない見た目に、0件は次の手の文**（歌舞伎座：曜日7・時刻3・等級8、51→4行、opacity .2）。作るときは件数を出し、選んだら即座に絞る（本家は「検索する」を押す2手）。
46. **会員の先行から一般までの発売の段を、公演のカードに「日付＋段の名」で縦に並べる**（歌舞伎座：ゴールド→特別→歌舞伎会→一般を1日ずつ）。作るときは時刻も書き、過ぎた・いま・次を見た目で分ける（本家は4行とも同じ桃色で時刻なし）。
47. **券の発売日を公演の日とは別の月の暦に置き、札から発売日と公演期間を予定に足せるようにする**（歌舞伎美人の発売カレンダー：札 122×55・#f2f2da、Googleカレンダーのボタン2つ）。作るときは会員の段も札にし、予定は 10:00 からの時刻つきに（本家は一般だけ・終日）。
48. **上演時間を演目ごとの始まりと終わり・幕間の分で書き、1幕だけの安い席を観劇の前日の決まった時刻に全部の幕を一度に開く**（歌舞伎座：幕間35分、一幕見席は前日 12:00・1,500〜4,000円）。幕の開演は1つのデータから全部の画面に出す（本家は3画面で 12:00〜12:02 と食い違う）。
49. **見えにくい席の番号と、客層の違う回（学校団体）を、買う前の画面に書く**（歌舞伎座：「３階東西１~１５番は…舞台の一部がご覧いただけません」は公演一覧の開閉、学校団体の日は公演ページ）。作るときは空席の表の行と客席表の席にも印を付ける。

50. **空きを、買うボタンの言葉で言う。残りの数は少ないときだけ、線を決めて出す**（Berliner Philharmoniker：残り 1〜100枚で「68 tickets remaining」、101枚以上は「Buy tickets」、1枚は単数。○△× の凡例を読ませない）。席数の少ないホールは線を席数に合わせて下げる。
51. **押せない状態もボタンの場所に残し、理由を言葉にする**（Berliner Philharmoniker：「Sold out」「Fully booked」〔無料の回〕「Tickets available at the box office.」〔開演1時間前から〕「Advance sales from 13 Feb 27」。灰 #f3f3f4・字は濃いまま 16.56:1・券の絵を外す）。売り切れの下に当日券（Standby）の1行を足す（本家は別ページ）。
52. **発売の24時間前から、ボタンの中で秒読みし、0で押せるボタンに差し替える**（Berliner Philharmoniker：「Advance sales begin in 04:12:09」を setInterval 1000ms で字だけ書き換え）。24時間より先は日付だけ。
53. **日付そのものを買うボタンにする**（Berliner Philharmoniker：トップの全面の写真の下に「17. Dec」「18. Dec」「19. Dec」を券のボタンと同じ紫で）。公演ページの右上の「Dates and tickets」と上の日付の札は下の日付の行へ跳ぶ。
54. **日付の行に値段の幅・開演前の解説の時刻・上演時間を日ごとに**（Berliner Philharmoniker：「66 to 233 €」「Introduction 19:15」「31 December ca. 2 hours and 10 minutes (no intermission)」）。手数料と取り消しの決まりも値段の下に1行で（本家は券の案内だけ）。
55. **暦のタブで、自分で売る催しと、ホールを借りた外の主催を分ける**（Berliner Philharmoniker：Berliner Philharmoniker／Guest events。外の主催は Eventim・Ticketmaster など別の店）。外の主催の行のボタンは「主催者の窓口へ」と行き先を言う。
56. **日の入口は「今日・明日・この先7日」のタブと暦のボタン。タブは語と日付の2段**（Everyman：125×60・SP 90×56・選んだ地 #ee9ca6、暦 130×56）。暦で選んだ日（範囲）はボタンに字で残す（本家は絵のまま、タブも全部外れる）。
57. **暦は上映のある日だけ押せるようにし、月送りは番組の出ている月で止める。選んだ日は URL に、範囲は2つの値で**（Everyman：12月 13日・1月 6日だけ、2月の › は disabled、`?date=…&date=…`）。押せない日は opacity でなく字の色と線で分ける（本家 1.41:1）。
58. **回は時刻のチップを grid に並べ、状態をチップの中に字で、読み上げの名前にも入れる。売り切れは押せない要素に**（Everyman：138.66×48・5列・SP 2列、「19:00 Almost full」、span role="button" aria-disabled）。字は 13px 以上に（本家 8px）し、「残り◯席」の数と境目を出す。
59. **同じ作品の同じ日の回を、種類（普通・字幕・赤ちゃん連れ）で段に分け、段の頭に札とⓘ**（Everyman：Standard showtimes／Captioned／Baby Club＋Captioned）。
60. **空の答えに次の回の日へのボタン、番組の上に次の番組を出す曜日**（Everyman：「Next showtimes on Thursday 17 December」・「New showtimes are released on Tuesdays」）。作るときは最初の時刻と次に出す日付まで書く。
61. **館の多いチェーンは館を先に選ばせ、選んだ館を頭の左上に残す。一覧の箱に検索・現在地・地方の見出し**（Everyman：48館・11地方・名前の一部で絞ると見出しを消す・Deselect Venue）。選んだ館に上映が無いときは近い館の回へつなぐ（本家は空の文だけ）。
62. **種別（ジャンル）の色を、絞り込みの札の「選んだ地」と一覧・公演ページの札で同じ色にする**（ロームシアター京都：音楽 #ff6600・演劇 #cc3333・舞踊 #339933・美術・映像 #006699、札 67.4×38・角 3px）。色は白い字と 4.5:1 に届く濃さに（本家の音楽 2.94:1・自主事業 2.22:1）。
63. **「今日」は会場（ホール）の行を固定して並べ、催しの無い会場も行を残して「催しはございません」と言う**（ロームシアター京都のトップ：5行・札 60×36・ホールごとの色）。毎日見る人が行の場所を覚えられる。
64. **一覧の1件に、買う入口と詳細の入口を分け、販売日を先行と一般の2行で**（ロームシアター京都：143.9×39 の黒い買うボタンの下に「一般販売日」「先行販売日」）。押せる範囲はボタンの箱全体に（本家は字の 103.9×17）、日付は 13px 以上に。
65. **検索の条件（開催日・ジャンル・語）と月を GET の URL に置く**（ロームシアター京都：`?start_date=2027/01/20&genre[]=music&freeword=`・`?target_ym=202701`）。読み直した後は欄にも値を戻し、「2027年1月20日から・音楽：8件」と件数を1行で（本家は日付の欄が空に戻り、件数も無い）。
66. **発売の状態でタブを分ける（先行発売中・一般発売中・発売前）**（ロームシアター京都）。0件のタブには「いま◯◯の公演はありません。次は◯月◯日」を出す（本家は空）。

67. **行動と状態を1本の丸いボタンに入れ、縦線で区切る**（B.LEAGUEチケット：「確認する｜空席あり ○」262×44、あり #B21920・なし #000・販売開始日は右側を 12px の日付に、状態を読む間は同じ形の灰に回る印）。状態の言葉は3つ以上に分け、リセールは定価と別の言葉にする（本家は2値）。
68. **試合（回）のカードを1つの型にして、一覧・日の一覧・詳細の頭で同じものを使う**（B.LEAGUEチケット：日付 24px・時刻 14px・VS 32px を真ん中の柱、HOME と AWAY を左右）。
69. **暦は催しのある日だけを `<a>` の浮いた升にし、無い日は平らで読み上げに「なし」**（B.LEAGUEチケット：SP 46×46・PC 72×72、今月より前は送れない）。日の一覧の URL を /events/date/YYYY-MM-DD にして共有できる。
70. **販売の段（会員の段位ごとの先行・一般）と枚数の上限を、試合ごとのデータに持つ**（B.LEAGUEチケット：段位 11→9→7→4→一般を毎日 12:00、上限 4枚→10枚）。カードには次の販売日を「01/08(金)販売開始」とボタンの中に出し、上限は数える段の手前で言う。
71. **回の行に全部の席種と値段を並べ、空いていない席種は消さずに字を灰に落とす。色の点だけで空きを言わない**（Opéra national de Paris：10席種を2段組 14px、空き無しは点 #ccc・字 #767676。点の色は Cat. 4 #9DD5F5 が白の地で 1.58:1、灰の点 1.61:1 とほぼ同じなので、見分けの手がかりは字の濃さ 20.38 対 4.54）。作るときは取り消し線か「売り切れ」の言葉も足す（Philharmonie の型7）。
72. **回の状態は左の札（今の様子）と、ボタン（次の手）に分け、売り切れの回にだけ譲り場の2本目を足す**（Opéra national de Paris：Sold out＋Create an alert、Last seats＋Book、売り切れで出品のある回は縁の「Book on the ticket exchange platform」。行の高さで状態の重さも変わる 158／265／493〜551px）。
73. **公演ページの主ボタン「値段を見て予約」1つから、同じページの引き出しで回を出し、回の中身は開いたときに JSON で読む**（Opéra national de Paris：476×50、`#calendar`、38KB・273ms。SP は同じボタンを画面下 360×50 に固定）。
74. **回の多い演目は、日付を大きな数字1つ（128px）で読ませ、曜日・月・時刻を右に小さく**（Opéra national de Paris：21回、数字 128px/1・曜日と月 16px・時刻 #767676）。
75. **催しの暦は、催しのある日に小さな点を打ち、選んだ日・範囲の催しを暦の下に時刻つきで並べる。Today・Next week の近道で範囲を塗る**（Opéra national de Paris：点 4px・今日は黒い丸・Next week は黒い帯、件数をボタンに「9 RESULTS」）。

## 反面教師
- 残りが「LIMITED TICKETS」の一言だけで、SP は 8.32px。席種ごとの残りは席の画面まで出ない（Globe）。
- SP の公演日の表の字が 11.52px、注記が 7.68px（Globe。PC の 0.58倍に縮む）。
- BOOK NOW から公演日の表まで PC 4,461px・SP 6,670px（Globe。間に出演・ほかの演目・配慮の回）。
- 返券（48時間前まで・クレジットのみ・1枚 £2〜£3）が規約のページにしか無い（Globe）。
- 月カレンダーの印が名前の無い 32×30 の丸で、時刻も残りも無い。開くと過ぎた4週から（Globe のツアー）。
- 選んでいるタブが白、選んでいないタブが赤で、逆に見える（Globe の By Event／By Date）。
- 買うボタンが読み込み中（◆ が回る・#666／#333＝2.2:1）のまま止まり、券種に届けない（DICE。PC・SP とも10秒待って変化なし）。
- 割引コードを入れる前に電話番号のログインを求める（DICE「Got a code?」）。
- 払い戻しの条件が買う枠より下（DICE：枠は y=563、条件は y=1034／Globe：公演ページに無く規約だけ）。枠の中に1行で入れる。
- 日付のカレンダーに、公演のある日の印が無い（DICE。押す前に空きの有無が分からない）。Globe の What's On の日の帯にも印は無い。
- 1ページ 10MB 前後。決済とボット対策を全ページで読み、文字だけのヘルプでも 8.33MB（DICE）。
- 一覧の見出しの後半が白33%（2.77:1）、件数も並べ替えも無い（DICE）。
- 残りが少ないことを緑 #238044 の「Last tickets」で言う。写真の上のチップでは 12px・3.48:1（Philharmonie）。少ないは赤い側の色で、数で言う。
- 席の画面に残りの数も払い戻しの条件も無い。上限は select を開くまで分からず、払い戻し不可・48時間前の交換・手数料10%は仏語の CGV だけ（Philharmonie）。合計の帯の下に、回の日時から計算した交換の締めを1行で出す。
- 予約の入口の後に4択のモーダルがもう1段あり、個別の券は新しいタブで開く（Philharmonie）。いちばん多い選択肢は直接、ほかは文字のリンクに下げる。
- SP の固定の帯がボタンだけで、どの回の、いくらの券か書かない（Philharmonie：80px）。DICE のように値段を入れる。
- 日付の select が自分の幅に収まらない（Philharmonie：24px・380px で「— 8:0」）。
- 暦に公演の印が無く、`startDate` だけで終わりの日を持たない（Philharmonie）。
- 英語の案内と販売条件で交換の回数が食い違う（Philharmonie：3回と4回）。規定は1か所から引く。
- 升の値段は券面（「from £30」）、公演ページは手数料込み（「From £34 (including a £4 transaction fee)」）で、同じ回の最安がずれる（Barbican）。どちらも同じ規則で出し、手数料は合計の下の1行に。
- 返券の締め（24時間前・クレジット・1枚 £3）が券の案内の開閉の中だけで、券売り場と公演ページに0語（Barbican）。回を選んだ面に、その回の日時から計算した締めを出す。
- 「Last few」に数も凡例も無く、残り2席の回も114席の回も同じ見た目（Barbican）。
- What's on が演目を日ごとにくり返し（30件中23件が同じ演目）、値段・空き・件数が無い。日付の範囲が URL に残らず、暦に上演の印が無い（Barbican）。
- 公演ページで Google Maps の util.js（312KB）を5回読む（Barbican、地図関係で約 5MB）。押すまで読まない。
- SP の公演ページに予約の固定の帯が無い（Barbican：ボタンは y=384 と 1,837 だけ）。
- 公演のデータに定員と残り（`capacity`・`remaining`）を持つのに、画面は「Last tickets」の一言だけで、境目（12.2〜15.3% の間）も凡例も無い（Concertgebouw）。残り2も168も同じ見た目。
- 券の枠の Other dates が赤地に #3e2b2e（2.73:1）、その行の「Last tickets」は赤地に赤（1.00:1）で見えない（Concertgebouw）。
- SP の席種の表が 8px、SP に券の固定の帯が無い（Concertgebouw：Find tickets は y=586 に1つ、下はナビのタブだけ）。
- 値段の表に出る料金区分は Standard だけで、データにある 30歳以下・会員の区分（7区分）は注記の言葉だけ（Concertgebouw）。
- 公演ページに払い戻しの語が0。交換・払い戻し不可と「前日16時までならクレジット」は FAQ の開閉だけ（Concertgebouw）。
- YouTube の iframe を押す前から 4,223KB 読み、写真を 947×573 の PNG（570〜760KB）で配る（Concertgebouw）。
- 一覧・演目の5ページに値段の数字が0。2名でいくらかは別ドメインのショップに移るまで分からない（Oper Leipzig）。
- REMAINING TICKETS と BUY TICKETS が同じ黄・同じ高さで、違いは言葉と幅（182／140px）だけ。数も境目も無い（Oper Leipzig）。
- データに発売日（`presale_date`）と会員の割引（`max_abo_rebate` 40）を持つのに、行に出さない（Oper Leipzig）。
- ⓘ の説明（312×130）が開くと下の WARTELISTE を覆い、2つの ⓘ で同じドイツ語の文（英語版。Oper Leipzig）。
- 売り切れの行の TICKET EXCHANGE が、その回で絞っていない譲り場の入口に飛ぶ（Oper Leipzig）。
- 次の10件を骨組みが見えたときだけ読み、ボタンが無い。キーボードでは届かない（Oper Leipzig）。
- 骨組みの明滅の keyframes に無効な値（`lighter()`・`rgba(var(--hex),.2)`）で動かない（Oper Leipzig）。
- HTML の約 500KB が埋め込んだ番組のデータ、実行時の CSS で同じ色の宣言が94回、頭の写真は元の JPEG 2,189KB（Oper Leipzig）。
- 残りの数がおまかせのタブにしか出ない。一覧と公演ページは残り43席の回も271席の回も「BOOK NOW」「Tickets Available」で、5席以下だけ数なしの「Limited Availability」（Wigmore Hall）。
- 残り2〜4席の回が SOLD OUT（isSoldOut が残りの数と別）、取りやめの回も SOLD OUT。何が残り、どこで買えるかを言わない（Wigmore Hall）。
- 座席表の升に名前も役割も無く、キーボードで選べない。SP の升は 10.37px で、日時と合計の欄も消える（Wigmore Hall）。
- 升に値段が無く、段は枠の色だけ。レギュラー #978524 とバリュー #17937b の明るさの比 1.04 で、色の見え方によって段が分からない（劇団四季）。
- 空きの印が背景画像で、ボタンの読み上げは「13:30」だけ（劇団四季）。
- 時刻を押すと確かめる窓なしに予約システムへ。席種ごとの空き（S1 ○・C ×）は API にあるのに画面に出ず、取り消しできないことも暦のページに0語（劇団四季）。
- 前売りの締め（2日前 23:59）が画面に無く、前日の升は API に印を持つのに「発売準備中」とだけ出す（劇団四季）。
- 作品サイトからは PC 版（viewport 1021px）に着き、SP 版は別 URL で時刻 9px・升 50.6×38（劇団四季）。
- エリアの札の値段が席料だけ（¥2,200）で、公演ページは入場料との合計（¥12,100）、必須のコースの日の1名は ¥30,100。同じ席が3つの単位（ブルーノート東京）。
- 過ぎた回（11/30）が売り切れと同じ灰の地に○△を付けたまま残る（ブルーノート東京：JSON は is_selectable false）。
- 取り消し料が予約の直後から 10% なのに、回・座席・プランの段と合計の面に率も日付も無い（ブルーノート東京）。
- 公演ページが YouTube の iframe 5本を押す前から読み 22.34MB（ブルーノート東京）。
- 席を選んでも右に貼った「ご指定のチケット」の座席番号・枚数・合計が「—」「¥--,---」のまま。値段は券の購入サイトに0で、日で替わるプレミアムの値段は PDF の暦（プラネタリアTOKYO）。
- 押さえの時間（購入期限）を何分と書かない。「期限が切れると解放」だけ（プラネタリアTOKYO）。
- 日の札を93枚並べ、売っていない日は長い注意の段落だけ。暦も受付前の日と過ぎた日が同じ灰色で印なし（プラネタリアTOKYO）。受付前の升に開く日時を書く。
- プレミアムの札が白に #999922 で 2.99:1。回の行全体が1つのリンクで、×の席の種類も押せる（プラネタリアTOKYO）。
- 空席照会の ○△× がすべて同じ #333 で、△ の境目も残りの数も無い。表から買えず、公演一覧に戻ってログインし直す（歌舞伎座）。
- 面が POST とセッションで、空席の表の URL を人に渡せず、戻るボタンも使えない（チケットWeb松竹：約10分で無効）。
- 状態の字「チケット好評販売中」と買うボタンが #bfa45a と白で 2.42:1、条件から検索の黄 #e5a71c と白で 2.13:1。買う入口は公演ページの高さの75%の所で、SP に貼り付く入口なし（歌舞伎美人）。
- 発売カレンダーに一般の発売日しか無く、Googleカレンダーの予定が終日（歌舞伎美人）。
- SP の空席照会が11列を 336px に詰め、等級の見出し 26px 幅・日付が折れる（チケットWeb松竹）。部を先に選ばせて1部ぶんの表にする。
- 空きの JSON を全件（2,431件・英独2言語・3.2MB）暦と公演ページのたびに読み、取れないとボタンごと消える（Berliner Philharmoniker）。見えている回の分だけ聞き、取れなければ「Buy tickets」に戻す。
- 月の暦の日に催しの有無も空きの印も無い（Berliner Philharmoniker：どの日も同じ 約44px の丸）。
- 取り消し不可・1枚 €3 の手数料・売り切れの後の Standby が、暦にも公演ページにも無く券の案内だけ（Berliner Philharmoniker）。
- 語の検索が Enter まで何もせず候補も出ない。SP で「Need a gift?」の札が値段の行に重なる。prefers-reduced-motion の決まりが無い（Berliner Philharmoniker）。
- 日付が替わった深夜もタブは「Today 16」のまま選ばれて回が0、Tomorrow 17 を押すと17日の見出しが「Today」。タブと見出しで「今日」が1日ずれる（Everyman Cinema）。語に日付を添え、同じ時計で決める。
- 状態の字「ALMOST FULL」8px・境目も数も無し、売り切れは opacity .45（2.69:1）、暦の押せない日は opacity .15（1.41:1）、桃の枠 #ee9ca6 は白の地で 2.11:1（Everyman Cinema）。
- 値段が番組に0、£2.50 の手数料と払い戻しなしは FAQ の51問の中だけ。作品ページは館を選ぶまで回が0で、上映の無い館では次の手が無い（Everyman Cinema）。
- 暦が過ぎた日も催しの無い日も押せ、年を2016〜2036から選べる。検索の後に日付の欄だけ空に戻り、0件は何も言わない（ロームシアター京都 の jQuery UI datepicker）。
- 一覧にも公演ページにも空き・残り・値段の幅が無く、買う入口は robots で全面禁止・ログインが最初の外の店（ロームシアター京都 → e-get）。券の段は公演ページの70%（SP 81%）で SP に貼り付く入口なし。
- Google Fonts を古い css?family= の形で3書体・13の太さ・subset=japanese で読み、CSS だけで 1,044,729 バイト。うち Noto Serif JP の620個は名前の書き違いで使わない（ロームシアター京都）。
- 空きが「空席あり／空席なし」の2値で、定価 0/5,839 でもリセール1枚で「空席あり ○」、残り 0.41% も 90% も同じ言葉と色（B.LEAGUEチケット）。定価の残りの割合で「残りわずか」を、定価0でリセールだけなら「定価の席なし・リセール◯枚」を分ける。
- 一覧に値段が0で、試合のページもオススメ席のある試合（21のうち7）だけ。手数料の額は購入手続きの4段目まで0（B.LEAGUEチケット）。
- 日の一覧に駐車券が試合と同じカード・同じ「空席あり」で混ざる。クラブの英字の名前がクラブの色 14px で、55のうち10が白の地で 3:1 未満。title が全ページ同じ・JSON-LD 0（B.LEAGUEチケット）。
- 回の引き出しに取り消し・交換・手数料が0語で、交換 €10・譲り場 2.5%・保険 100%/80% は別のページだけ。「Last seats」に数が無く、空いた席種が2でも5でも同じ札。一覧のカードに値段が出ない（JSON にはある）。JSON-LD は WebPage だけ。reduced-motion 0（Opéra national de Paris）。
