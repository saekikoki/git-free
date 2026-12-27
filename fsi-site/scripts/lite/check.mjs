/**
 * check.mjs - 廉価版を公開する前のチェック（npm run check:lite）
 *
 * npm run build:lite のあとに実行する。dist-lite/ の中身を調べて、次を報告する。
 *
 * 【エラー】見つかると終了コード 1 で止まる（デプロイスクリプトもここで止まる）
 *   - 必要なファイルがない（index.html / 404.html / sitemap.xml / robots.txt / feed.xml / ogp.png）
 *   - サイト内のリンク切れ（href="/..." の先のページやファイルがない）
 *   - 画像・CSS・JS の付け忘れ（src="/..." の先のファイルがない）
 *   - <img> に alt（画像の説明）がない
 *   - ページにタイトルか説明文（description）がない
 *   - 構造化データ（JSON-LD）の書き方が壊れている
 *   - --require-site-url を付けたとき: 公開URLが未設定（確認用ビルド）のまま
 *
 * 【注意】表示するが止めない
 *   - 公開URLが未設定（確認用ビルド。検索エンジンに登録されない）
 *   - 会社情報・お問い合わせ先がサンプルのまま（src/content/company-profile.js）
 *   - 見出し（h1）が1ページに1つではない
 *   - サイト内リンクの末尾に「/」がない（転送が1回挟まる）
 *   - タイトルが同じページが複数ある、タイトルや説明文が長すぎる
 *   - 外部サイトへのリンク一覧（リンク先が正しいかは目で確認してください）
 *   - アクセシビリティ（名前のないボタン・リンク、ラベルのない入力欄、見出しの段の飛ばし、重複した id）
 *   - セキュリティ設定（CSP）のないページ、大きさ（width・height）のない画像
 *   - 応募メールの宛先・認定情報・料金の単価がサンプルのまま
 *   - 【エラー】年収・月給・年俸の記載（サイトの規則: 日給制。記事の本文も含む）
 *
 * --strict を付けると、【注意】もエラーとして扱う。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const distDir = path.join(rootDir, "dist-lite");
const strict = process.argv.includes("--strict");
const requireSiteUrl = process.argv.includes("--require-site-url");

const errors = [];
const warnings = [];

if (!fs.existsSync(distDir)) {
  console.error("[check] dist-lite/ がありません。先に npm run build:lite を実行してください。");
  process.exit(1);
}

// ---- 1. 必要なファイル ----
for (const f of ["index.html", "404.html", "sitemap.xml", "robots.txt", "feed.xml", "en/feed.xml", "ogp.png", "favicon.svg", "manifest.webmanifest", "sw.js"]) {
  if (!fs.existsSync(path.join(distDir, f))) errors.push(`必要なファイルがありません: dist-lite/${f}`);
}

// ---- 2. HTML を全部読む ----
function listFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? listFiles(p) : [p];
  });
}
const htmlFiles = listFiles(distDir).filter((f) => f.endsWith(".html"));
const rel = (f) => path.relative(distDir, f).replace(/\\/g, "/");
const read = (f) => (fs.existsSync(path.join(distDir, f)) ? fs.readFileSync(path.join(distDir, f), "utf8") : "");

/** サイト内のパスが、dist-lite の中のファイルに対応するか */
function existsInDist(urlPath) {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  if (clean === "" || clean === "/") return true;
  const target = path.join(distDir, clean);
  if (path.extname(clean)) return fs.existsSync(target);
  return fs.existsSync(path.join(target, "index.html"));
}

const titles = new Map();
const externalLinks = new Set();
const noSlashLinks = new Set();
const h1Problems = [];
const noSizeImages = new Set();
const noCspPages = [];
const a11yProblems = new Map(); // 問題の種類 → ページの一覧

/** タグを取り除いた中身の文字（空白は詰める） */
const innerText = (html) => html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();

function addA11y(kind, page) {
  if (!a11yProblems.has(kind)) a11yProblems.set(kind, new Set());
  a11yProblems.get(kind).add(page);
}

/**
 * アクセシビリティの簡易チェック（読み上げソフトやキーボードで使う人が困る書き方を探す）
 *   - <html lang> がない
 *   - 名前のないボタン・リンク（文字も aria-label もない）
 *   - ラベルのない入力欄（<label for> / <label> で囲む / aria-label のどれもない）
 *   - 見出しの段の飛ばし（h2 の次に h4 など）
 *   - 同じ id が1ページに2つ以上
 */
function checkAccessibility(name, html, isNoindexPage) {
  if (!/<html\b[^>]*\blang="[a-z-]+"/i.test(html)) addA11y("<html> に lang（言語）がありません", name);

  const body = html.replace(/<head>[\s\S]*?<\/head>/, "").replace(/<script\b[\s\S]*?<\/script>/g, "");

  for (const m of body.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) {
    if (!/\baria-label(ledby)?="[^"]+"/.test(m[1]) && !innerText(m[2])) addA11y("名前（文字・aria-label）のないボタンがあります", name);
  }
  for (const m of body.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    if (/\baria-hidden="true"/.test(m[1]) || /\btabindex="-1"/.test(m[1])) continue;
    if (!/\baria-label(ledby)?="[^"]+"/.test(m[1]) && !innerText(m[2]) && !/<img\b[^>]*\balt="[^"]+"/.test(m[2])) {
      addA11y("名前（文字・aria-label）のないリンクがあります", name);
    }
  }

  const labelFor = new Set([...body.matchAll(/<label\b[^>]*\bfor="([^"]+)"/g)].map((m) => m[1]));
  for (const m of body.matchAll(/<(input|select|textarea)\b([^>]*)>/g)) {
    const attrs = m[2];
    if (/\btype="(hidden|submit|button|reset)"/.test(attrs)) continue;
    if (/\bdisabled=""/.test(attrs) && /\btype="checkbox"/.test(attrs)) continue; // Markdown のチェックリスト（飾り）
    if (/\baria-label(ledby)?="[^"]+"/.test(attrs)) continue;
    const id = (attrs.match(/\bid="([^"]+)"/) || [])[1];
    if (id && labelFor.has(id)) continue;
    const before = body.slice(0, m.index);
    if (before.lastIndexOf("<label") > before.lastIndexOf("</label>")) continue; // <label> の中にある
    addA11y("ラベルのない入力欄があります", name);
  }

  if (!isNoindexPage) {
    let prev = 0;
    for (const m of body.matchAll(/<h([1-6])\b/g)) {
      const level = Number(m[1]);
      if (prev && level > prev + 1) {
        addA11y("見出しの段が飛んでいます（例: h2 の次が h4）", name);
        break;
      }
      prev = level;
    }
  }

  const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dup.length) addA11y(`同じ id が1ページに2つ以上あります（${[...new Set(dup)].slice(0, 3).join(", ")}）`, name);
}

for (const file of htmlFiles) {
  const name = rel(file);
  const html = fs.readFileSync(file, "utf8");
  const isNoindexPage = /<meta[^>]*name="robots"[^>]*content="noindex"/.test(html);

  // ★ サイト全体の規則: このサイトは日給制。年収・月給・年俸は、どのページにも書かない（記事の本文も含む）
  const payWord = html.match(/年収|年俸|月給|annual (?:salary|income|pay)|yearly (?:salary|income|pay)|monthly salary/i);
  if (payWord) errors.push(`${name}: 「${payWord[0]}」と書かれています。このサイトは日給制なので、年収・月給は載せません（日給で書いてください）`);

  // タイトル・説明文
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1]?.trim();
  const desc = (html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/) || [])[1] || "";
  if (!title) errors.push(`${name}: <title> がありません`);
  else {
    titles.set(title, [...(titles.get(title) || []), name]);
    if (title.length > 60) warnings.push(`${name}: タイトルが長すぎます（${title.length}文字。検索結果で途中までしか表示されません）`);
  }
  if (!desc) errors.push(`${name}: 説明文（meta description）がありません`);
  else if (desc.length > 160) warnings.push(`${name}: 説明文が長すぎます（${desc.length}文字。160文字程度までが目安）`);

  // 見出し（h1）は1ページに1つ
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1 && !isNoindexPage) h1Problems.push(`${name}（${h1}個）`);

  // 構造化データの書き方
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      errors.push(`${name}: 構造化データ（JSON-LD）の書き方が壊れています`);
    }
  }

  // <img> の alt と大きさ
  for (const img of html.match(/<img\b[^>]*>/g) || []) {
    if (!/\balt="/.test(img)) errors.push(`${name}: alt のない画像があります → ${img.slice(0, 80)}`);
    if (!/\bwidth="/.test(img) || !/\bheight="/.test(img)) noSizeImages.add(`${name}`);
  }

  // セキュリティ設定（CSP）
  if (!/<meta http-equiv="Content-Security-Policy"/.test(html)) noCspPages.push(name);

  // 見やすさ・使いやすさ（アクセシビリティ）
  checkAccessibility(name, html, isNoindexPage);

  // リンク・読み込みファイル
  for (const m of html.matchAll(/<(a|link|script|img)\b[^>]*?\b(href|src)="([^"]+)"/g)) {
    const [, tag, attr, url] = m;
    if (url.startsWith("//")) { externalLinks.add(`https:${url}`); continue; }
    if (/^https?:\/\//.test(url)) {
      // 共有ボタン・地図・フォントなど、決まった外部サービスは一覧に出さない
      if (!/(maps\.google|google\.com\/maps|fonts\.g|twitter\.com\/intent|facebook\.com\/sharer|linkedin\.com\/sharing)/.test(url)) {
        externalLinks.add(url);
      }
      continue;
    }
    if (!url.startsWith("/")) continue; // mailto: tel: # など
    if (!existsInDist(url)) {
      errors.push(`${name}: ${attr === "src" ? "ファイルが見つかりません" : "リンク切れ"} → ${url}`);
      continue;
    }
    // 末尾に「/」がないサイト内リンク（ファイルへのリンクは除く）
    const p = url.split(/[?#]/)[0];
    if (tag === "a" && p !== "/" && !p.endsWith("/") && !path.extname(p)) noSlashLinks.add(`${url}（${name} など）`);
  }
}

// ---- 3. 公開URL・会社情報 ----
const home = read("index.html");
const isPreviewBuild = /<meta[^>]*name="robots"[^>]*content="noindex"/.test(home);
if (isPreviewBuild) {
  const msg = "公開URL（VITE_SITE_URL）が未設定の確認用ビルドです。全ページが検索エンジンに登録されない設定になっています。公開はデプロイスクリプト（deploy-lite.sh など）で行ってください。";
  if (requireSiteUrl) errors.push(msg);
  else warnings.push(msg);
}

const contact = read("contact/index.html");
const company = read("company/index.html");
if (contact.includes("info@example.com")) warnings.push("お問い合わせのメールアドレスが仮の info@example.com のままです（src/content/company-profile.js の email）。");
// 仮の電話番号（072-000-0000。以前のサンプルの 03-0000-0000 も見る）。入力欄の例（000-0000-0000）は対象外
if (/(?:072-000-0000|03-0000-0000)/.test(contact)) warnings.push("お問い合わせの電話番号が仮の 072-000-0000 のままです（src/content/company-profile.js の phone）。");
if (/サンプル/.test(company)) warnings.push("企業情報にサンプルの内容が残っています（src/content/company-profile.js と src/content/ja/company.js）。");

const recruitApply = read("recruit/apply/index.html");
if (recruitApply.includes("recruit@example.com")) warnings.push("応募メールの宛先が仮の recruit@example.com のままです（src/content/company-profile.js の recruitEmail）。");
if (/（サンプル）|\(sample\)/.test(read("company/credentials/index.html"))) warnings.push("認定・資格・保険のページにサンプルの内容が残っています（src/content/ja/credentials.js と company-profile.js の securityLicense）。");
if (read("estimate/index.html").includes("架空のサンプル")) warnings.push("警備料金シミュレーターの単価がサンプルのままです（src/content/pricing.js。書き換えたら src/content/ja/tools.js の notes の「架空のサンプル」の行も消す）。");

for (const [kind, pages] of a11yProblems) {
  const list = [...pages];
  warnings.push(`[アクセシビリティ] ${kind}: ${list.slice(0, 5).join(", ")}${list.length > 5 ? ` ほか${list.length - 5}件` : ""}`);
}
if (noCspPages.length) warnings.push(`セキュリティ設定（CSP）のないページがあります: ${noCspPages.slice(0, 5).join(", ")}`);
if (noSizeImages.size) warnings.push(`大きさ（width・height）のない画像があります。読み込んだときに文章がずれます。npm run images:lite を実行すると記事の画像に付きます: ${[...noSizeImages].slice(0, 5).join(", ")}`);

if (h1Problems.length) warnings.push(`見出し（h1）が1つではないページがあります: ${h1Problems.slice(0, 5).join(", ")}${h1Problems.length > 5 ? " ほか" : ""}`);
if (noSlashLinks.size) warnings.push(`末尾に「/」がないサイト内リンクがあります（転送が1回挟まります）: ${[...noSlashLinks].slice(0, 5).join(", ")}`);

for (const [title, files] of titles) {
  // 日本語ページと、その英語ページ（文言が同じもの）の組は問題ない
  const isLangPair = files.length === 2 && files.some((f) => files.includes(`en/${f}`));
  if (files.length > 1 && !isLangPair) {
    warnings.push(`同じタイトルのページが ${files.length} 件あります「${title}」: ${files.join(", ")}`);
  }
}

// ---- 結果 ----
// 自分のサイトの URL（canonical・hreflang など）は外部リンク一覧から除く
const siteUrl = (home.match(/<link[^>]*rel="canonical"[^>]*href="(https?:\/\/[^/"]+)/) || [])[1];
const externals = [...externalLinks].filter((u) => !siteUrl || !u.startsWith(siteUrl)).sort();

console.log(`\n[check] ${htmlFiles.length} 個の HTML を確認しました`);
if (externals.length) {
  console.log(`\n[check] 外部サイトへのリンク（${externals.length} 件。リンク先が正しいか確認してください）`);
  for (const u of externals) console.log(`  - ${u}`);
}
if (warnings.length) {
  console.log(`\n[check] 注意（${warnings.length} 件）`);
  for (const w of warnings) console.log(`  ! ${w}`);
}
if (errors.length) {
  console.log(`\n[check] エラー（${errors.length} 件）`);
  for (const e of errors) console.log(`  ✗ ${e}`);
}

const failed = errors.length > 0 || (strict && warnings.length > 0);
console.log(failed ? "\n[check] NG: 上のエラーを直してから公開してください。\n" : "\n[check] OK: 公開できる状態です。\n");
process.exit(failed ? 1 : 0);
