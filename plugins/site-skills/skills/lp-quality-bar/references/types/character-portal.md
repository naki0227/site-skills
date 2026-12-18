# キャラクターの会社・6色の章の色と、肩に飾りの座るボタン（仲間の多い会社の総合トップ）
サンリオ公式サイト（sanrio.co.jp、2026-12-18 に解剖）の実測。キャラクター・グッズ・ムービー・デジタル・スポット・ニュース・会員の7つの入口を、同じ部品の形のまま章ごとに色だけ替えて並べる。WordPress＋jQuery 3.6.0＋GSAP 3.11.1（ScrollTrigger）＋Swiper 8.4.2＋Vue 2.7.10。

- 色：`:root` に6色（sky `#8bd0dd`・pink `#e383a8`・purple `#cda1dc`・yellow `#f2d36b`・green `#91dea9`・red `#f08080`）と、それぞれの字の色（-text）。sky と pink は -a・-b・-c の淡い段（`#B5E5EF`・`#E2F2F7`・`#F0F9FA`／`#f0c1d3`・`#ffeaf7`・`#fdf5fa`）まで。`[data-theme="pink"]{--c-pagetheme:var(--pink);…}` を章の箱に付け（HTML に43か所）、部品は `var(--c-pagetheme)`・`var(--c-text-main)`・`var(--c-primary-c)` を読むだけ。字は `#777`（白地 4.48:1）の1色、注記 `#a2a2a2`。CSS の出現は #fff 303・#e383a8 89・#ddd 42・#777 29・#8bd0dd 28。
- 線と箱：四辺の枠は最初の3画面で2つ。区切りは章の色の -c の淡い丸（650px、SP 350px）と余白。写真は角 10px、札 8px、ボタン 80px。影はほぼ無し。
- 文字：Montserrat（英字の題・日付）＋Noto Sans JP、Google Fonts。html 62.5%。章の題は「線のアイコン 44×27 → 英字 52px 500 字間 .01em（SP 30px）→ 和文 17px 500 #a2a2a2（SP 11px）」の3段を中央に。本文 15px／23px 字間 .12em（SP 13px／20px）、表紙の題 20px、札 12px 700（SP 10px）、ボタン 16px 700。大きさは PC 11段。
- 構成（PC 10,327px）：ヘッダー 195（ロゴ 101＋ナビ 94）→ 表紙 709（中央 640×360 の札に左右が覗く送り＋重要なお知らせ3件）→ キャラクター 560（点線の弧、SP は9か所のダイヤル）→ グッズ 1,165 → ムービー 861 → デジタル 1,766 → スポット 1,001 → ニュース 573 → 会員 1,808。どの章も「題 → 一覧 →〇〇 TOP」。
- **肩に飾りの座るボタン**：幅 440px・角 80px。左上に章の物の SVG（character 47×41・goods 51×36・movie 45×55・spots は内側 2.5rem・news 119×80 で後ろへ）。乗ると地が scaleX 0→1 .4s、字が translateY(−250%) へ抜けて2つ目（`content: attr(label)`）が 250%→0 .4s、矢印が `arrow 1s cubic-bezier(0,1,.5,1)`（0→190%→51% で −150%→0）。
- **時刻のあいさつ**：ログインの確かめの後に `hour>=3&&hour<11 ? 'おはようございます' : hour>=11&&hour<19 ? 'こんにちは' : 'こんばんは'`。ヘッダーのログインの下の吹き出し（縁 2px・角 4px・閉じる×）。
- **表紙の送り**：Swiper を3つ controller で同期。autoplay 5000ms・speed 700・loop。点に SVG の円（r 20・周 125.6）を足し stroke-dashoffset 125.6→0 を 5s linear＝残り時間。題は gsap で .2s で消し y30→0 .3s。乗ると絵 scale(1.1)。
- **ダイヤル（SP）**：9か所の席を 40° ごと、Swiper fade・speed 800・autoplay 3000ms、`currentDeg += 360/席の数`。顔は scale 0→1 .6s、丸の地はキャラの色（data-character-color 8色）へ 1s ease-out、後ろの点線の円は 60s で1周。
- **誕生日の袖**：今日が誕生日のキャラを fixed で右下（bottom 50px・right −40px、250px／SP 166px）と左下に。`sideChara 5s linear infinite`（20〜40% で ±50% まで出て ±33°）、左は 2s 遅れ。会員の章に入ると ScrollTrigger で opacity 0。押したことを localStorage に年ごとに残す。
- その他：NEW の札 `new-bounce 5s`（90% 止まり、91〜97% で2回 −4%）、背景の丸は `data-parallax="y"` で 200px（SP 100px）の scrub、ナビの開いている章は白いつまみ（6px の -c の縁・角 8px 8px 0 0）。
- 重さ：PC 13.00MB・159件（SP 13.48MB）、解析込み約 19.7MB（GTM 4.75MB・Facebook 1.09MB・TikTok 627KB ほか8社）。styles.css 1.06MB（全ページ共通 33,989行）・vendor.js 748KB・HTML 717KB（インライン SVG 229）・scripts.js 551KB。表紙の特集は 1280×720 の PNG（最大 745KB）。img 172 のうち lazy 47・srcset 2。
- **反面教師**：表紙の特集の札（a に img だけ）の alt が空で名前が無い（alt="" 100・alt 無し 60）。reduced-motion 0か所・止めるボタン無し。白い字を淡い6色に（yellow 1.47:1・green 1.59:1・sky 1.73:1・pink 2.60:1）、英字の題 `#71C6D6` は 1.95:1。本文 15px・SP 13px、13px 未満が 27%／31%。Vue の `{{chara.birthday_text}}` が動く前に見える。
- 訳し方：仲間（キャラ・車両・品種・店舗・選手）が多く、それぞれに色と記念日がある会社や施設。色を章の data-theme にし、ボタンの肩に章の物を座らせ、仲間はダイヤルで回し、今日が記念日の仲間を袖から覗かせる。作例（潮見市電、架空の路面電車）では、9両の塗色を章の色とダイヤルの地に、竣工日を袖から覗く車両に、ボタンの肩にパンタグラフ、表紙の送りを方向幕の巻き取りにした。
- 部品：data-theme の6色は CSS 変数だけで足りる（部品にしない）。`LPA.dial(root,{interval,pause,onChange})`（席を 360/N° ずつ回し、選んだ席を真上に）と `.lpa-rollbtn`（字が巻き上がり、肩に飾りの座るボタン）。送りの残り時間の輪は既存の `LPA.ringIndex`、表紙の送りは `LPA.centerSlider`。
- **AIっぽさとの線引き**：章ごとの多色は、題材の物に本当に色があるとき（キャラの色・車両の塗色・品種の色）だけ。色を「章を区別するため」だけに配ると、配色の無難なパステルになる。札の字は白にしない（-b の地に -t の字）。
