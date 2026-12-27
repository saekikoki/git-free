/**
 * announcements.js - 全ページのヘッダーのすぐ下に出す「期間限定のお知らせ」（廉価版）
 *
 * start（表示を始める日）から end（最後に表示する日）まで表示する。日付は日本時間。
 * 今入っているのは、機能を確かめるためのサンプル（公開前に消すか、実際のお知らせに書き換える）。
 *   id       … お知らせごとに違う名前（閉じるボタンで閉じたことを覚えるのに使う）。半角英数字とハイフン
 *   start    … 表示を始める日（YYYY-MM-DD）
 *   end      … 最後に表示する日（YYYY-MM-DD。この日の終わりまで表示）
 *   level    … "info"（通常）か "important"（重要。目立つ色になる）
 *   ja / en  … 文言。link（任意）はサイト内のパス（/news/... など）か https:// から始まる URL
 *   feature  … （任意）config.js の FEATURES の名前。その機能がオフのときは表示しない
 * 期間が重なっている場合は、上に書いたものを1つだけ表示する。
 *
 * ★ 表示の開始はビルドした日で決まる。開始日の当日に表示を始めたい場合は、その日にビルド・公開し直す
 *   （GitHub Actions の自動デプロイを使っていれば、毎日朝に自動でビルドし直す。.github/workflows/lite-deploy.yml）。
 *   終了日を過ぎたお知らせは、ビルドし直さなくても、ブラウザ側で自動的に表示しなくなる。
 * 使い終わったお知らせは、行ごと消してかまわない。
 */
export const ANNOUNCEMENTS = [
  {
    id: "sample-tools-release",
    feature: "estimate", // 料金シミュレーター（FEATURES.estimate）をオフにしたら、このお知らせも出さない
    start: "2025-07-01",
    end: "2026-12-31",
    level: "info",
    ja: { text: "警備料金シミュレーターと警備プラン診断を公開しました。", link: "/estimate", linkLabel: "料金の目安を見る" },
    en: { text: "Our cost estimator and security plan finder are now available.", link: "/estimate", linkLabel: "Try the estimator" },
  },
];

/** 指定した日（YYYY-MM-DD）に表示するお知らせ */
export function activeAnnouncements(today, features = {}) {
  return ANNOUNCEMENTS.filter((a) => a.start <= today && today <= a.end && (!a.feature || features[a.feature]));
}
