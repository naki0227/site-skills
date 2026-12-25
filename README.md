# site-skills

Web サイトを、AIっぽくなく作り、動きを付け、確かめるためのスキル集。種類ごとのリポジトリで、実在のサイトを毎日解剖して育てている**専用のスキル**を1か所に集めたもの。
最初に使う「どのスキルを使うか選ぶ」スキル（`site-skills`）が、作るものに合うスキルを選ぶ。

**目的**：AIっぽくない、質の高いスキルを集めること。種類ごとのスキルは、実在のサイトで測った値と、そこから引き出した判断（どのサイトの値か）だけでできている。横断のスキルは、それに Web 標準や公式の説明を加え、どれが規範でどれが実測かを分けて書く。出典の無い一般論は入れない。

| スキル | 種類 | 育てているリポジトリ |
|---|---|---|
| `site-skills` | どれを使うか選び、AIっぽくなく作る（種類を問わない20の決まりを含む） | このリポジトリ |
| `web-quality-audit` | 横断：調べる・評価・改善（表示の崩れ、WCAG 2.2、検索と AI からの見つかりやすさ、AdSense、GA4 と Search Console、出典） | このリポジトリ |
| `motion-design` | 横断：動き（ばね・長さ・曲線・ジェスチャー・減らす設定） | このリポジトリ |
| `lp-quality-bar` | LP・特設ページ・ブランドサイトのトップ | `naki0227/lp-anatomy` |
| `ec-quality-bar` | EC（通販） | `naki0227/ec-anatomy` |
| `game-quality-bar` | ゲーム・エンタメ公式 | `naki0227/game-anatomy` |
| `corporate-quality-bar` | コーポレート（会社・採用） | `naki0227/corporate-anatomy` |
| `saas-quality-bar` | SaaS・プロダクト | `naki0227/saas-anatomy` |
| `media-quality-bar` | メディア・読みもの | `naki0227/media-anatomy` |
| `booking-quality-bar` | 予約（宿・飲食・チケット） | `naki0227/booking-anatomy` |

## 使い方
- **Claude Code のプラグインとして入れる**（どのプロジェクトでも使える）：
  ```
  /plugin marketplace add naki0227/site-skills
  /plugin install site-skills@site-skills
  ```
- **1つのプロジェクトにだけ入れる**：`plugins/site-skills/skills/` の中のフォルダを、そのプロジェクトの `.claude/skills/` にコピーする。`site-skills` と使いたいスキルを一緒に入れる。

## 中身
- `plugins/site-skills/skills/`：集めたスキル。`*-quality-bar` は `tools/sync.sh` が元のリポジトリから写す。**ここで直さない**（元のリポジトリで直す）。`site-skills`・`web-quality-audit`・`motion-design` の3つは、このリポジトリで直す。
- `examples/`：スキルで作った使用例（題材はどれも架空）。
- `notes/`：見比べ・整理の記録と、使用例のやり直しの記録（`notes/examples/`）。スキルは読まない。
- `tools/`：写す・確かめる道具。`test-audit.js`・`test-motion.js`・`test-vertical.js` は、検査の道具と動きの部品そのものの試験。
- `SYNCED.md`：どのコミットから写したか。
- `sources.json`：集める元のリポジトリと接頭辞。種類を足すときはここに1行足し、選ぶスキルの表にも1行足す。
- `SYNC.md`：毎日の集め直しの手順。

## ライセンスと出典
- スキル・道具・使用例の HTML は MIT License（`LICENSE`）。
- 使用例の写真（`examples/*/photos/`）は MIT ではなく、それぞれの Creative Commons ライセンス（CC0・CC BY・CC BY-SA）で使っている。一覧は `CREDITS.md`。
- 参考にしたスキル（[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)、[elayadesign/ai-design-skills](https://github.com/elayadesign/ai-design-skills)、どちらも MIT）と、何を取り入れたか・取り入れなかったかも `CREDITS.md` に書いている。taste-skill の「色・書体を配る」仕組みと見た目の決まり、ai-design-skills のフォント・余白・色を固定する決まりは、実測値でスキルを作る方針とぶつかるので取り入れていない。
