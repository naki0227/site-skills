# コーヒーの焙煎所・ロゴの束を早送りする表紙と相場の帯（手描きの字を何十も持つ店のトップ）
Onyx Coffee Lab（onyxcoffeelab.com、米国アーカンソーの焙煎所、2026-12-17 に解剖）の実測。袋・カップ・看板のために描きためた手描きのロゴ10枚を表紙で 200ms ずつ早送りし、最後に署名「Onyx」を線で描く。ヘッダーの上の黒い帯で、売れている豆に ▲▼ を付けて株価のように流す。Shopify＋jQuery 3.4.1＋ScrollReveal＋Swiper 11＋自前の scroll-ties。

- 色：UI は黒 `#000`・白・creme `#fbfaf3`（body）・toupe `#eee9df`・白の地を章ごとに替え、暗い章は `#191919`、帯と足は黒。有彩色は帯の ▲ `#2c8a1f`（border-bottom 8px）・▼ `#da2f21`（border-top 8px）と、帯で乗ったときの金 `#b8883a`（黒の上 6.62:1）、メニューの上位の豆 `#af8e38` だけ。色は写真と動画が持つ。写真の章の幕は `#0006`、表紙は `#0000004d`＋黒 .2。
- 線と箱：最初の3画面の四辺の枠は2つ。角丸はアーチ（50vw）とチャットだけ、影 0。区切りは地の色の段。
- 文字：見出し Bajern（自前 woff2、ブラックレター寄りの細身）を 8vw＝115.2px（SP 70px 固定）・行 120%・語の間 .32em。産地は Room-205 40px・字間 2px・大文字。本文 Montserrat 14px／24px（PC・SP 同じ、真似しない）、受賞 22px 600、ボタン 14px 600 字間 1px 大文字、帯 12px、小さな行き先 12px・字間 3px 大文字、表紙のボタン 11px・字間 2px。自前 woff2 4本で 185KB＋Google Fonts の Montserrat。
- 構成（PC 14,042px・SP 17,447px）：帯 24 → 表紙 900（全面の動画）→ 3つの型のくり返し：heroSplit（写真の全面・585px）×6、doubleSplit（左右2枚の正方形・772px）×4、textSplit（左右の写真と字・772px）×6 → 途中に arches（上が半円の3枚・999px）、accolades（受賞47件の帯・452px）、testes（声の帯・224px）、misc-grid（入口4枚・648px）→ 足 943。
- **表紙の早送り**：`.rapid-logos .frame` 10枚（手描きの SVG を HTML に直書き、1枚 0.5〜28KB）を setTimeout で 200ms ずつ opacity 1→0。終わったら `.onyx-signature` に anim：パスの stroke-dashoffset を全長から 0 へ 2s・`cubic-bezier(0,1,.76,1)`。さらに 1s 後に説明（opacity 1s）とボタン（1s・遅れ .4s）。実測で 2.1s に描き始め、3.1s に説明。load（3.9s）を待たない。
- **相場の帯**：高さ 24px（`--ticker-height`）の黒。左「News」の知らせ（33.5s・逆向き）、真ん中に姉妹ブランド4つ（いまのブランドに金の上線 2px）、右「Trending Blends」の豆（33.8s）。2つの group を -50% まで linear、2つ目は aria-hidden。両端を mask で 20px／70px 消す。乗ると paused。SP では帯を消してメニューの中へ。
- 1字ずつの見出し：`span.char-clip`（overflow:hidden）の中を translateX(-100%)→0 1.7s ease・opacity 1.1s ease、遅れは語ごとに 0,20,40…ms。`[watch-visibility]` の IO（threshold .3）が visible を付け外しするので出るたびくり返す。背景の `.blur`（backdrop-filter blur(50px)）は visible で opacity 0（.4s ease-out・遅れ .3s）。
- 帯の受賞：Swiper loop・autoplay delay 0・speed 5000・linear で止まらずに流れる。`spacebetween`（小文字）と書いていて効かず、間は 0px。
- 入口4枚：黒い幕（::after height 100%→0）1.5s ease、遅れ 200〜800ms。乗ると写真 scale(1.05) rotate(.5deg) .2s。
- 遊び：`?tilt=true` で偶数番目の要素を全部 rotate(-.2deg)、cookie に30日。
- 重さ：PC 54.03MB・420件（SP 40.70MB）。動画12本 42.2MB（78%）、表紙の 5.78MB は preload="auto"・SP も同じ。写真は WebP＋lazy。JS 7.5MB（決済の部品・チャット・Klaviyo・GTM・Facebook）。
- **反面教師**：1字ずつの見出しの字を全部 aria-hidden に入れ、h2 が8つ読み上げで空 → h2 に aria-label。動画は見えたら play だけで pause しない（下まで行くと11本が画面外で再生）→ 前後 400px だけ再生。reduced-motion が0か所（早送り・帯・受賞の帯・ScrollReveal・止まらない rAF）→ reduce と saveData では早送りを飛ばし帯を止め、止めるボタンも。本文 14px → 16px。メニューの乗ったときの色 1.18:1。トップで登録窓の文 330字と絵文字。
- 訳し方：手で書いた字や印をたくさん持っている店（焙煎所・八百屋の値札・酒蔵のラベル・染め屋の紋・印判店・看板屋）で、表紙をその束の 200ms の早送りにし、最後に店の名前を線で描く。帯には本当の上がり下がり（売れ行き・相場・前日比）を ▲▼ で流す。作例（丸辰青果、架空の大阪・天神橋筋の八百屋）では、段ボールの地に大根のコンテナと値札の写真を重ね、10枚の値札（品名と赤い値段）を早送りしてから屋号「丸辰」を描き、帯に今朝の本場の相場と前日比、鍋の計算機を触れる1つにした。
- 部品：`LPA.stampRoll(root,{interval,onDone})`（子の `[data-lpa-frame]` を1枚ずつ見せて最後に root に .is-done、止める環境では飛ばす）と `LPA.blinds(el,{step})`（字を幕に分け、名前を aria-label で残して1回だけ出す）。帯は既存の `LPA.marquee`、動画は `LPA.nearPlay`。
- **AIっぽさとの線引き**：早送りの束は、その店がもう持っている本物の字（ロゴ・値札・ラベル）だけ。フォントを10種類替えただけの束にしない（作例では値札の品名と値段で、同じ手の字にした）。帯の ▲▼ は本物の数があるときだけで、飾りの「人気」に使わない。
