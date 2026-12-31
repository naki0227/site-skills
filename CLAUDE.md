# site-skills

- 目的は、AIっぽくない質の高いスキルを集めること。集めたスキルに、出典（どのサイトの値か）の無い一般論が混ざっていたら、元のリポジトリで直すよう報告する。
- 根拠は「規範（Web 標準・公式の説明）」「実測（どのサイトの値か）」「手順」に分けて書く。種類ごとのスキルは実測だけ、横断のスキルは一次資料の規範も持つ。
- Webサイト・ページ・画面を作る・直すときは、まず `.claude/skills/site-skills/SKILL.md` で使うスキルを選ぶ。
- このリポジトリで手で直すスキルは `site-skills`（選ぶ・作る）・`web-quality-audit`（調べる・評価・改善）・`motion-design`（動き）の3つ。`plugins/site-skills/skills/` のほかのスキルは手で直さない。元のリポジトリ（`sources.json`）で直し、`tools/sync.sh` で写す。
- 集め直しを頼まれたら `SYNC.md` の手順に従う。
- 種類を足すときは、`sources.json`・選ぶスキルの表（`plugins/site-skills/skills/site-skills/SKILL.md`）・`README.md` の表をそろえて直す。
- 使用例の `README.md` は、いまの形の説明だけを書く（題材・考えの一文・主の色・触れる1つ・検査の結果）。やり直しの記録は `notes/` に置く。
- 使用例に写真を足したら、`examples/<slug>/photos/credits.json` に出典を書き、`node tools/credits.js` で `CREDITS.md` を作り直す。写真は CC0・CC BY・CC BY-SA だけ。
- push 前に `node tools/catalog.js --check` と `node tools/credits.js --check` を通す。横断のスキルの道具を直したら `node tools/test-audit.js`・`node tools/test-motion.js`・`node tools/test-vertical.js`・`node tools/test-base.js` も通す。このリポジトリは main に直接 push してよい。
- このリポジトリは公開。参考にした SNS の投稿の作者名・アカウント名は、ファイルにもコミット文にも書かない。「デザイン解説の Instagram リール」のように書く。
