# 見つかるか：検索・AI の検索・エージェント・広告の審査

各行の終わりに、公式（規範）・実測・調査（だれかの集計）のどれかを書く。2026-12-25 に確認。
**ここにあることを全部しても、順位や引用が増えるとは言えない。** 言えるのは「読めない・取り違えられる原因を消した」まで。

## 1. 先に答え：AI の検索のために、別のことはしなくてよい
- Google は、AI による概要や AI モードに出るための特別な書き方・印・ファイルは要らず、ふつうの検索の決まりがそのまま当てはまるとしている。`llms.txt` も要らない（公式：[生成 AI の検索向けの最適化](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)）。
- `llms.txt` を置いているサイトは 28% あったが、そのうち 97% は一度も取りに来られていなかった（調査：[Ahrefs 13.7万サイト](https://ahrefs.com/blog/llmstxt-study/)）。解剖済みの103件では29件にあった（実測）。置いても害は無いが、ほかの直しより先にしない。
- だから順番は、**①最初の HTML で読める → ②止めていない → ③中身が答えになっている → ④機械に意味が伝わる**。

## 2. 最初の HTML に本文を入れる
`node scripts/findable.js <URL>` の `js-only` が、JavaScript を動かす前と後の文字数を比べる。

| だれが来るか | JavaScript を動かすか | 出典 |
|---|---|---|
| Googlebot | 動かす。ただし取り込みと描画は別の段で、後になることがある | 公式：[JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) |
| GPTBot・ClaudeBot など AI のボットの多く | 動かさない（2024-12 の時点。今も同じとは限らない） | 調査：[Vercel・MERJ](https://vercel.com/blog/the-rise-of-the-ai-crawler) |
| GA4 のタグ | ボットは数えない。人の訪問は JavaScript が動いたときだけ | `analytics.md` 1 |
| AdSense のクローラー（`Mediapartners-Google`） | 公式の説明に、動かすとも動かさないとも見つからなかった（未確認） | 公式：[クローラーについて](https://support.google.com/adsense/answer/99376) |

- 解剖済みの103件（LP 66・通販 19・予約 18）のトップを測ると、**96件（93%）は、画面に出る文字の半分以上が最初の HTML にあった**。残り7件のうち4件は、入口の動画や3Dのあるブランドサイトだった（実測）。
- 作り方は、サーバーで描く（SSR）・先に書き出す（SSG・プリレンダ）・素の HTML のどれでもよい。Google も、全部のボットが JavaScript を動かすわけではないので、SSR とプリレンダは今も良い考えだとしている（公式：同上）。
- 後から JavaScript で足してよいもの：絞り込みの反映、残りの数、開閉、動き。**最初から入れておくもの：題、本文、値段、住所と時間、商品や記事へのリンク、`<title>`・description・canonical・構造化データ。**
- リンクは `<a href="…">`。`onclick` だけの要素は、たどってもらえない（公式：同上）。
- 無いページは 404 を返す。「見つかりません」を 200 で返さない（soft 404）。

### 「HTML で書いたサイトは AdSense の審査に通る」は正しいか
- **半分だけ正しい。** 審査の条件は、独自で役に立つ中身、迷わず動けるナビ、クローラーが入れること。HTML で書いてあるかは条件に無い（公式：[サイトの準備](https://support.google.com/adsense/answer/7299563)・[参加の条件](https://support.google.com/adsense/answer/9724)）。
- HTML で書くと消えるのは、「クローラーには空のページに見える」という原因1つ。静的なサイトは文章の多い読みものであることが多く、通りやすく見えるのはそのせいもありうる（推測）。
- 審査の前に見る順：①独自の中身がページごとにあるか（ツールやゲームだけのページなら、遊び方・しくみ・考えを文章で）②`curl` で取った HTML に本文があるか ③`robots.txt` で `Mediapartners-Google`（広告を合わせる）と `Google-Display-Ads-Bot`（サイトを確かめる）を名前で止めていないか（`User-agent: *` の決まりは `Mediapartners-Google` には効かない。公式：[クローラーについて](https://support.google.com/adsense/answer/99376)） ④メニュー・問い合わせ・プライバシーポリシーへ全部のページから行けるか ⑤工事中・中身の無いページが残っていないか。

## 3. 止める・入れるを決める
| 名前 | 何のため | 止めると |
|---|---|---|
| `Googlebot`・`Bingbot` | 検索 | 検索に出ない |
| `OAI-SearchBot` | ChatGPT の検索 | ChatGPT の検索の答えに出ない |
| `Claude-SearchBot` | Claude の検索 | Claude の検索の質が下がりうる |
| `ChatGPT-User`・`Claude-User` | 人が頼んだときに見に来る | そのページを読んで答えられない（`ChatGPT-User` は robots.txt が当てはまらないことがある） |
| `GPTBot`・`ClaudeBot`・`CCBot`・`Google-Extended` | 学習など | 検索には響かない |

出典（公式）：[OpenAI](https://developers.openai.com/api/docs/bots)・[Anthropic](https://support.claude.com/en/articles/8896518)・[Google](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers)。
- **「AI を止める」とひとまとめにしない。** 学習は止めて検索は入れる、ができる。決めるのは持ち主なので、勝手に変えず、選べる形で出す。
- 解剖済みの103件で、検索のボットを止めているところは 0件、学習のボットを止めているところは 2件（実測）。
- `robots.txt` で許していても、CDN や WAF が止めていることがある。サーバーの記録で 200 を返しているかを見る。
- 出し方を減らす：`nosnippet`・`max-snippet`・`data-nosnippet` は、検索の抜き出しだけでなく、AI による概要・AI モードの材料にも効く（公式：[robots meta タグ](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)）。AI だけに出さない、はこの印ではできない。

## 4. 中身：競合と比べて決める
**検索の言葉ごとに、実際に開いて比べる。** 一般的な改善策から始めない。
```
言葉：　　　　したいこと：知りたい／比べたい／行きたい／したい
| | 1位 | 2位 | 3位 | こちら |
| 題と、最初の画面で答えているか | | | | |
| 答えの種類（表・手順・写真・値段・動画） | | | | |
| そこにしか無いもの（自分で測った値・写真・体験・資料） | | | | |
| だれが書いたか・いつ直したか | | | | |
| 無いもの | | | | |
```
検索の画面そのもの（AI による概要、地図、動画、買い物の枠）も書く。順位は、人・場所・時刻で変わるので、見た日と条件を残す。

Google が挙げている自問から、言い切れるものだけ（公式：[役に立つ、信頼できる、人のための内容](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)）：
- **独自の情報**：自分で調べた・測った・撮った・使ったものがあるか。他のページの言い換えだけでないか。
- **網羅**：読み終えて、もう一度検索し直さなくて済むか。文字数の目標は無い。
- **専門性と経験**：だれが、どうやって知ったかが書いてあるか。
- **正確さ**：数字と引用に出典があるか。すぐ分かる間違いが無いか。
- **題**：中身を言い表し、大げさでないか。

書き方：
- 題（`<title>`）はページごとに変え、相手が探す言葉と、そのページにしか無い物（品名・場所・年）を入れる。
- 見出しを読むだけで話の筋が分かるようにする。1つの段落に1つの答え。
- description は、押す前に「自分のための答えがある」と分かる1〜2文。順位を上げるためではなく、選んでもらうために書く。
- 内部のリンクは、行き先の題をそのまま言う。「こちら」にしない。
- 同じ相手・同じ答えのページを増やさない。言葉だけ替えたページを並べない。

## 5. 機械に意味を伝える
- 構造化データ（JSON-LD）は、画面に見えていることだけを書く。種類は中身で選ぶ：店 `LocalBusiness`、商品 `Product`＋`Offer`、記事 `Article`、催し `Event`、求人 `JobPosting`、道順 `BreadcrumbList`。
- 解剖済みの103件のうち、トップに JSON-LD があるのは44件。多い型は WebSite 34・Organization 24・SearchAction 15・BreadcrumbList 14（実測）。無くても検索には出る。AI の検索のためにも必須ではない（公式：1 と同じ）。
- 最初の HTML に書く。JavaScript で足すと、動かさないボットに見えない。
- 出したら[リッチリザルト テスト](https://search.google.com/test/rich-results)で確かめる。書いたからといって、必ず表示されるわけではない。
- `<html lang="ja">`、canonical、更新日（中身を直したときだけ変える）、画像の `width`・`height`。

## 6. 画面を操作するエージェント
人の代わりにブラウザを動かす AI は、画面の画像・HTML・アクセシビリティツリーの3つを読む（公式：[web.dev](https://web.dev/articles/ai-agent-site-ux)）。**人のためのアクセシビリティと、ほぼ同じことをすればよい。**
- 押す物は `<button>`・`<a>`、入力欄は `<label for>`。`<div onclick>` は押せると分からない。
- 置き場所を動かさない。読み込みで押す所がずれると、違う物を押す。
- 見えない膜を重ねない。8px 四方以下の押す所は読み飛ばされる。
- 購入・送信の前には、確かめる段を置く。
- 解剖済みの103件では、`<div>` などで作ったボタンが 22件、名前の無い入力欄が 18件、読み込み中のずれが 26件にあった（実測）。
- WebMCP（サイトの操作を道具として渡す仕組み）は提案の段階。本番の前提にしない。

## 7. よく言われるが、しないこと
| 言われること | 理由 |
|---|---|
| AI のために文章を細切れにする・言い換えを並べる | Google は要らないとしている（1 の出典） |
| 見えない文字に言葉を詰める | スパムの決まりに触れる（公式：[スパムに関するポリシー](https://developers.google.com/search/docs/essentials/spam-policies)） |
| FAQ を無理に足す | 実際に聞かれた問いが無いなら、読む人のじゃまになる |
| 日付だけ新しくする | 中身を直していないなら、うそになる |
| 「必ず上がる」施策の一覧を上から当てる | そのサイトで測った問題から始める（`analytics.md` 5） |
