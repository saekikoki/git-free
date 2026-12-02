/**
 * mail.js - メールの下書き（mailto: リンク）を作る
 *
 * 廉価版はサーバーがないので、入力フォームの内容を送信できない。
 * その代わりに、入力した内容を本文に入れた「メールの下書き」を、利用者のメールソフトで開く。
 * 入力内容がこのサイトのサーバーに送られることはない。
 */

/** 件名と本文を入れた mailto: の URL を作る（改行は決まりどおり CRLF にする） */
export function mailtoUrl(to, subject, body) {
  const crlf = String(body).replace(/\r?\n/g, "\r\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(crlf)}`;
}

/** 「項目: 値」の行を作る。値が空の行は「（未記入）」にする */
export function mailLines(rows, blank) {
  return rows.map(([label, value]) => `${label}: ${value === "" || value == null ? blank : value}`).join("\n");
}
