---
name: media-quality-bar
description: メディア・ブログ・読みもののサイトを作る・直すときの品質基準。実在のメディアを解剖して得た、本文の組み方（幅・文字の大きさ・行間）・記事の頭と終わり・目次・図表やコードの組み方・一覧・広告と同意の扱い・構造化データの型を、下位タイプ別（ニュース／オウンドメディア／レシピ・ハウツー／技術ブログ）に持つ。記事ページ、ブログ、オウンドメディア、ニュースサイト、記事一覧を作る・直すときに使う。
---

# メディア品質基準

目標は、記事を最後まで気持ちよく読め、読み終えたら次の1本に自然に進める水準。広告や同意のバナーが読書を邪魔しない。
見た目をコピーするのではなく、解剖した**流れと判断**を、作るものに合わせて翻訳する。

## 使い方
1. 下の表で、作るものに一番近い下位タイプを選ぶ。
   - 最初の画面（ファーストビュー）は、型の数値より先に `references/first-screen.md`（ユーザーに本物か作例か当ててもらった15回の結果：雰囲気を1つの言葉で決めて写真・字・構図をそろえる、キャッチコピーを文にしない、など）に合わせる。
2. `references/viewpoints.md` を読み、作る画面ごとに、そこに並ぶ問いへの答えを先に決める。
3. 選んだ下位タイプの `references/types/<slug>.md` を読み、見本の実測値を出発点にする。見本がまだ無い下位タイプは、近い下位タイプの見本を使う。
4. `references/rules.md`（サイトをまたいで効いていること）に反していないか確かめながら作る。
5. 仕上げに `references/checklist.md` を全部確かめる。

## 下位タイプを選ぶ
| 下位タイプ | 向く題材 | 見本（解剖したサイト） | ファイル |
|---|---|---|---|
| ニュース | 新聞・ニュースサイト | ProPublica、The Markup、Grist、Tansa、The 19th、東洋経済オンライン、Canary Media、nippon.com、The Pudding、Bellingcat、Kontinentalist、The Spinoff、The Trace、Mother Jones、Inside Climate News、Coda Story、The Texas Tribune | `types/news.md` |
| オウンドメディア | 企業・ブランド・財団の読みもの | 北欧、暮らしの道具店、Quanta Magazine、YAMAP MAGAZINE、ほぼ日、Works in Progress、Linear Now、Google Design、Emergence Magazine、サイボウズ式、Noema Magazine、MUBI Notebook、IDEO、AIGA Eye on Design、SSENSE Editorial、Ableton Blog、Notion Blog | `types/owned.md` |
| レシピ・ハウツー | レシピ、手順の説明 | King Arthur Baking、白ごはん.com、Great British Chefs、Ottolenghi、dancyu、Nadia、キャンプ飯（LOGOS）、ミツカン おうちレシピ、みんなのきょうの料理、AJINOMOTO PARK、オレンジページnet、クラシル、キッコーマン ホームクッキング、DELISH KITCHEN、キユーピー とっておきレシピ、BALMUDA The Recipe、FOODIE | `types/recipe-howto.md` |
| 技術ブログ | 開発者のブログ・技術記事 | メルカリエンジニアリング、LINEヤフー Tech Blog、DeNA Engineering、Smashing Magazine、SmartHR Tech Blog、The Fly Blog、CyberAgent Developers Blog、Josh W. Comeau、Visional Engineering Blog、Increment、pixiv inside、Zenn、ICS MEDIA、GMO Developers、KINTO Tech Blog、PFN Blog、LIGブログ | `types/tech-blog.md` |

## このスキルの範囲
- 記事ページと一覧の読みやすさ・回遊。トップ1枚の見た目は `lp-quality-bar` の「読みもの・エディトリアル」の型。
- どのスキルを使うか迷ったら `site-skills` で選ぶ。
