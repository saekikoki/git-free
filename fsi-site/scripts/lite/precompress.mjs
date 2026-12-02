/**
 * precompress.mjs - S3 だけで公開するときのために、ファイルを前もって圧縮する
 *
 * S3 のウェブサイト機能は、ファイルを圧縮せずにそのまま送る（CloudFront は自動で圧縮する）。
 * そこで、文字のファイル（HTML・CSS・JS・SVG・XML など）を gzip で圧縮したものを
 * dist-lite-gz/ に作り、「圧縮済み」の印（Content-Encoding: gzip）を付けて S3 にアップロードする。
 * 転送量が 1/3〜1/5 程度になり、特にスマートフォンでの表示が速くなる。
 *
 * デプロイスクリプト（infra/scripts/lib/upload-lite.sh）から呼ばれる。手で実行する必要はない。
 *   node scripts/lite/precompress.mjs
 *
 * 404.html は圧縮しない（S3 がエラーページとして返すときに、圧縮の印が正しく付かない場合があるため）。
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const srcDir = path.join(rootDir, "dist-lite");
const outDir = path.join(rootDir, "dist-lite-gz");

// 圧縮するファイルの種類（infra/scripts/lib/upload-lite.sh の GZIP_PATTERNS と同じにする）
export const GZIP_EXTENSIONS = [".html", ".css", ".js", ".svg", ".xml", ".json", ".txt", ".webmanifest"];
const SKIP = new Set(["404.html"]);

if (!fs.existsSync(srcDir)) {
  console.error("[precompress] dist-lite/ がありません。先に npm run build:lite を実行してください。");
  process.exit(1);
}

fs.rmSync(outDir, { recursive: true, force: true });

let before = 0;
let after = 0;
let count = 0;

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const src = path.join(dir, e.name);
    const rel = path.relative(srcDir, src);
    const dest = path.join(outDir, rel);
    if (e.isDirectory()) {
      walk(src);
      continue;
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const ext = path.extname(e.name).toLowerCase();
    if (GZIP_EXTENSIONS.includes(ext) && !SKIP.has(rel.replace(/\\/g, "/"))) {
      const data = fs.readFileSync(src);
      const gz = zlib.gzipSync(data, { level: 9 });
      fs.writeFileSync(dest, gz);
      before += data.length;
      after += gz.length;
      count++;
    } else {
      fs.copyFileSync(src, dest);
    }
  }
}

walk(srcDir);
const kb = (n) => `${Math.round(n / 1024)}KB`;
console.log(`[precompress] ${count} 個のファイルを圧縮しました（${kb(before)} → ${kb(after)}）→ dist-lite-gz/`);
