/**
 * listUtils.js - 文言ファイルの「一覧」を扱う小さな関数
 *
 * 募集職種（recruit/jobs.js）や社員インタビュー（recruit/interviews.js）などの一覧で使う。
 */

/**
 * hidden: true を付けた項目を除く。
 * 項目を消さずに、一時的に非表示にしたいとき（募集を一時停止する職種など）に使う。
 * hidden: true を消す（または false にする）と、また表示される。
 */
export function visible(list) {
  return list.filter((item) => !item.hidden);
}

/** 重複を除く（最初に出てきた順は保つ）。職種の絞り込みボタンを、職種の一覧から自動で作るために使う */
export function unique(values) {
  return [...new Set(values.filter(Boolean))];
}
