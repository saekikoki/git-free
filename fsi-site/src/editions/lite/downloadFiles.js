/**
 * downloadFiles.js - 資料ダウンロード（/downloads/）に並べる PDF の一覧
 *
 * src/editions/lite/downloads/ に PDF を置くと、ビルド時に自動で一覧に入る。
 *   例: src/editions/lite/downloads/service-guide.pdf
 * 資料の名前と説明は src/content/{ja,en}/tools.js の downloads.files に、
 * ファイル名（.pdf を除いたもの）をキーにして書く。書いていないファイルはファイル名を表示する。
 * ファイル名は半角英小文字・数字・ハイフンにすること（URL の一部になるため）。
 */

// ビルド時にフォルダの中の PDF を探して、公開用の URL を受け取る（パターンは書き換えないこと）
const FILES = import.meta.glob("./downloads/*.pdf", { query: "?url", import: "default", eager: true });

export const downloadFiles = Object.entries(FILES)
  .map(([filePath, url]) => {
    const file = filePath.split("/").pop();
    return { key: file.replace(/\.pdf$/i, ""), file, url };
  })
  .sort((a, b) => a.key.localeCompare(b.key));
