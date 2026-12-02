/**
 * markdown.mjs - 廉価版のニュース・コラム（Markdown）を、ビルド時に HTML に変換する Vite プラグイン
 *
 * vite.config.js から読み込まれる。ブラウザでは動かない（変換に使う marked はブラウザに送らない）。
 *
 * 読み込み方は2通り（src/editions/lite/newsLoader.js が使う）:
 *   import meta from "./news/xxx.md?meta"  → 見出し・日付・カテゴリ・要約だけ（一覧に使う。軽い）
 *   import body from "./news/xxx.md"       → 本文の HTML と、検索用の飾りのない文章（記事を開いたときに読む）
 *
 * 書き方の間違い（title がない、日付の形式が違う、など）は、ビルドを止めてファイル名と内容を表示する。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** 先頭の「---」で囲まれた部分を key: value として読み取る */
export function parseFrontMatter(raw) {
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { meta: null, body: text };
  const meta = {};
  for (const line of match[1].split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    // "..." や '...' で囲んだ値は外側の引用符を外す
    if (/^(["']).*\1$/.test(value)) value = value.slice(1, -1);
    meta[key] = value;
  }
  return { meta, body: match[2] };
}

/** Markdown の本文から、説明文や検索に使う「飾りのない文章」を作る */
export function toPlainText(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~|-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * HTML 中のサイト内リンクの末尾に「/」を付け、外部リンクは新しいタブで開くようにする。
 *   href="/contact"      → href="/contact/"
 *   href="https://..."   → target="_blank" rel="noopener noreferrer" を付ける
 */
function fixLinks(html) {
  return html.replace(/<a href="([^"]*)"/g, (all, href) => {
    if (/^https?:\/\//.test(href)) return `<a href="${href}" target="_blank" rel="noopener noreferrer"`;
    if (!href.startsWith("/") || href.startsWith("//")) return all;
    const [, p, rest] = href.match(/^([^?#]*)(.*)$/);
    const last = p.split("/").pop();
    const fixed = p.endsWith("/") || /\.[a-z0-9]+$/i.test(last) ? p : `${p}/`;
    return `<a href="${fixed}${rest}"`;
  });
}

// 画像の大きさと、軽い形式（WebP・AVIF）の有無。npm run images:lite（scripts/lite/optimize-images.mjs）が作る
const IMAGE_INFO_FILE = fileURLToPath(new URL("../../src/editions/lite/data/images.json", import.meta.url));

function readImageInfo() {
  try {
    return JSON.parse(fs.readFileSync(IMAGE_INFO_FILE, "utf8"));
  } catch {
    return {};
  }
}

/**
 * 画像の表示を速くする（表示速度の改善）
 *   - 画面に近づいてから読み込む（loading="lazy"）、読み込み中も画面を止めない（decoding="async"）
 *   - 大きさ（width / height）を付けて、読み込んだときに文章がずれないようにする
 *   - WebP・AVIF の画像があれば <picture> にして、対応するブラウザには軽い画像を送る
 * 大きさと軽い形式の情報は、npm run images:lite を実行したときに作られる（未実行なら前の2つだけ）。
 */
function optimizeImages(html) {
  const info = readImageInfo();
  return html.replace(/<img ([^>]*?)src="([^"]+)"([^>]*)>/g, (all, before, src, after) => {
    const i = info[decodeURI(src)] || info[src];
    let img = `<img loading="lazy" decoding="async" ${before}src="${src}"${after}>`;
    if (!i) return img;
    if (i.width && i.height && !/\bwidth=/.test(all)) img = img.replace("<img ", `<img width="${i.width}" height="${i.height}" `);
    const sources = [
      i.avif && `<source type="image/avif" srcset="${i.avif}">`,
      i.webp && `<source type="image/webp" srcset="${i.webp}">`,
    ].filter(Boolean).join("");
    return sources ? `<picture>${sources}${img}</picture>` : img;
  });
}

/**
 * Markdown ファイル1つを変換する。間違いがあれば Error を投げる。
 * @returns {{ meta: object, html: string, text: string }}
 */
export function compileMarkdown(raw, filePath) {
  const fileName = path.basename(filePath);
  const where = path.relative(process.cwd(), filePath).replace(/\\/g, "/");
  const isEn = fileName.endsWith(".en.md");
  const slug = fileName.replace(/\.en\.md$|\.md$/, "");

  if (!SLUG_RE.test(slug)) {
    throw new Error(`${where}: ファイル名には半角英小文字・数字・ハイフン(-)だけを使ってください`);
  }
  const { meta, body } = parseFrontMatter(raw);
  if (!meta) {
    throw new Error(`${where}: 先頭に「---」で囲んだ設定（title / category / date）がありません`);
  }
  const required = isEn ? ["title"] : ["title", "category", "date"];
  const missing = required.filter((k) => !meta[k]);
  if (missing.length) throw new Error(`${where}: ${missing.join(", ")} がありません`);
  for (const key of ["date", "updated"]) {
    if (meta[key] && !DATE_RE.test(meta[key])) {
      throw new Error(`${where}: ${key} は 2025-07-01 の形式で書いてください（今: ${meta[key]}）`);
    }
  }

  const text = toPlainText(body);
  const html = optimizeImages(fixLinks(marked.parse(body, { gfm: true, breaks: true, async: false })));
  // 一覧・検索結果・SNS 用の短い説明。summary がなければ本文の先頭から作る
  const excerpt = meta.summary || (text.length > 120 ? `${text.slice(0, 120)}…` : text);

  if (meta.draft && !["true", "false"].includes(meta.draft)) {
    throw new Error(`${where}: draft は true か false で書いてください（今: ${meta.draft}）`);
  }

  return {
    meta: {
      title: meta.title,
      category: meta.category || "",
      date: meta.date || "",
      updated: meta.updated || "",
      summary: meta.summary || "",
      excerpt,
      image: meta.image || "",
      author: meta.author || "",
      draft: meta.draft === "true",
    },
    html,
    text,
  };
}

/** 今日の日付（日本時間の YYYY-MM-DD）。LITE_BUILD_DATE を指定すると、その日としてビルドする */
export function buildDateJst() {
  return process.env.LITE_BUILD_DATE || new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}

/**
 * 公開しない記事か（下書き・予約公開）
 *   draft: true            … 下書き。公開しない
 *   date が今日より後の日付 … 予約公開。その日になってからビルドすると公開される
 * 英語版（*.en.md）は日本語版に合わせるので、ここでは判定しない。
 */
export function isHidden(meta, today = buildDateJst()) {
  if (meta.draft) return true;
  return Boolean(meta.date) && meta.date > today;
}

/** Vite プラグイン本体 */
export default function liteMarkdownPlugin() {
  // 開発サーバー（npm run dev:lite）では、下書き・予約公開の記事も表示する（書きながら確認できるように）
  let showHidden = false;
  return {
    name: "lite-markdown",
    enforce: "pre",
    configResolved(config) {
      showHidden = config.command === "serve";
    },
    load(id) {
      const [file, query = ""] = id.split("?");
      if (!file.endsWith(".md")) return null;
      const raw = fs.readFileSync(file, "utf8");
      let result;
      try {
        result = compileMarkdown(raw, file);
      } catch (err) {
        this.error(`\n[ニュース・コラムの書き方に間違いがあります]\n  ${err.message}\n`);
      }
      // 下書き・予約公開の記事は、ビルドに中身を入れない（null にする。newsLoader.js が一覧から外す）
      if (!showHidden && !file.endsWith(".en.md") && isHidden(result.meta)) {
        return "export default null;";
      }
      const data = /(^|&)meta(&|$)/.test(query) ? result.meta : { html: result.html, text: result.text };
      return `export default ${JSON.stringify(data)};`;
    },
  };
}
