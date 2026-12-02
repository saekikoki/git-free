/**
 * optimize-images.mjs - 画像を軽い形式（WebP・AVIF）に変換する（npm run images:lite）
 *
 * public/images/ の中の PNG・JPEG を探して、同じ場所に .webp と .avif を作る。
 * あわせて、画像の大きさ（幅・高さ）を src/editions/lite/data/images.json に書き出す。
 * ニュース・コラムの Markdown で使った画像は、ビルドのときに次のように変わる（scripts/lite/markdown.mjs）。
 *   ![説明](/images/foo.png)
 *   → <picture> で AVIF → WebP → PNG の順に、ブラウザが使える一番軽いものを表示する
 *   → width・height を付けて、読み込んだときに文章がずれないようにする
 *
 * 使い方（プロジェクトのフォルダで）:
 *   npm install --save-dev sharp   … 初回だけ（画像を変換するライブラリ）
 *   npm run images:lite            … 画像を追加・差し替えたら実行
 *   変換した画像と images.json は Git に入れてよい（ビルドのたびに変換しなくて済む）。
 *
 * 元の画像より新しい .webp / .avif がすでにあれば、変換を省く。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const imagesDir = path.join(rootDir, "public", "images");
const outFile = path.join(rootDir, "src", "editions", "lite", "data", "images.json");

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error(
    "\n[images] 画像を変換するライブラリ sharp が入っていません。次のコマンドで入れてから、もう一度実行してください。\n" +
      "  npm install --save-dev sharp\n"
  );
  process.exit(1);
}

function listImages(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return listImages(p);
    return /\.(png|jpe?g)$/i.test(e.name) ? [p] : [];
  });
}

const isFresh = (target, source) => fs.existsSync(target) && fs.statSync(target).mtimeMs >= fs.statSync(source).mtimeMs;
const toUrl = (file) => "/" + path.relative(path.join(rootDir, "public"), file).replace(/\\/g, "/");

const files = listImages(imagesDir);
const info = {};
let converted = 0;

for (const file of files) {
  const base = file.replace(/\.(png|jpe?g)$/i, "");
  const webp = `${base}.webp`;
  const avif = `${base}.avif`;
  const meta = await sharp(file).metadata();

  if (!isFresh(webp, file)) {
    await sharp(file).webp({ quality: 80 }).toFile(webp);
    converted++;
  }
  if (!isFresh(avif, file)) {
    await sharp(file).avif({ quality: 55 }).toFile(avif);
    converted++;
  }

  // 元より大きくなった形式は使わない（小さな画像では起こることがある）
  const size = fs.statSync(file).size;
  info[toUrl(file)] = {
    width: meta.width,
    height: meta.height,
    ...(fs.statSync(webp).size < size ? { webp: toUrl(webp) } : {}),
    ...(fs.statSync(avif).size < size ? { avif: toUrl(avif) } : {}),
  };
}

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(info, null, 2) + "\n");
console.log(`[images] ${files.length} 枚の画像を確認し、${converted} 個のファイルを作りました → ${path.relative(rootDir, outFile)}`);
