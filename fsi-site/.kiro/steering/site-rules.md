# サイト全体の規則（このプロジェクトで文言・データを書くときは必ず守る）

## 給与の書き方（日給制）

- 会社は**日給制**。**年収・月給・年俸は、サイトのどこにも書かない**（募集職種、社員インタビュー、記事、FAQ、構造化データ、英語ページも同じ）
- 給与は**日給**で書く。募集職種は `dailyPay: { min, max }`（円）。自由な文にしたいときは `payText`
- Google 求人検索用の構造化データ（JobPosting）の給与の単位は `DAY`（`seo.js`）
- 禁止語（年収・年俸・月給・annual/yearly salary など）は、`npm run build:lite`（`getContentErrors()` in `src/editions/lite/entry-server.jsx`）と `npm run check:lite`（HTML 全体）が検出して**エラーで止める**
- 給与シミュレーター（`/recruit/salary/`）は、日給 × 回数の「1か月の目安」だけを出し、年収は出さない
- 書き換えて禁止語を足さないこと。給与の話が出たら、日給と、手当（夜勤・資格など）で説明する
