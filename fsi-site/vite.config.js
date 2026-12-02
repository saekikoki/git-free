// vite.config.js
//
// ビルドするエディション（版）を --mode で切り替える。
//   --mode lite      → 廉価版（src/editions/lite）。DB・API不要、S3静的ホスティング用
//   それ以外（既定） → フル版（src/editions/full）。API Gateway + Lambda + DynamoDB
//
// ソース中の `@edition/...` は、選ばれたエディションのフォルダに解決される。
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";
import liteMarkdownPlugin from "./scripts/lite/markdown.mjs";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

/**
 * 廉価版だけ、index.html の <head> の先頭に「表示テーマ（ライト/ダーク）」を決める短い処理を入れる。
 * 画面が表示される前に実行するので、白い画面が一瞬見える（ちらつく）のを防げる。
 *   1. 以前に自分で切り替えたことがあれば、その設定（localStorage）
 *   2. なければ、端末の設定（ダークモードかどうか）
 */
function liteThemePlugin() {
  // 3. 文字サイズ（ヘッダーの Aa ボタンで選んだもの。標準以外のときだけ <html data-font="l|xl">）
  const script =
    "(function(){try{var d=document.documentElement,t=localStorage.getItem('fsi-theme');" +
    "if(!t){t=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}" +
    "d.dataset.theme=t;var f=localStorage.getItem('fsi-font');if(f==='l'||f==='xl'){d.dataset.font=f}}catch(e){}})();";
  return {
    name: "lite-theme",
    transformIndexHtml() {
      return [
        { tag: "meta", attrs: { name: "color-scheme", content: "light dark" }, injectTo: "head-prepend" },
        // アプリのようにホーム画面に追加するための設定（PWA。manifest.webmanifest は prerender.mjs が作る）
        { tag: "link", attrs: { rel: "manifest", href: "/manifest.webmanifest" }, injectTo: "head" },
        { tag: "link", attrs: { rel: "apple-touch-icon", href: "/favicon.svg" }, injectTo: "head" },
        { tag: "script", children: script, injectTo: "head-prepend" },
      ];
    },
  };
}

export default defineConfig(({ mode, isSsrBuild }) => {
  // mode に応じた .env ファイルを読み込む
  const env = loadEnv(mode, process.cwd(), "");

  const edition = mode === "lite" ? "lite" : "full";
  const apiTarget = env.VITE_API_TARGET || "http://localhost:3001";

  // ビルドした日（日本時間）。お知らせバナーの表示期間の判定に使う（src/editions/lite/today.js）
  const buildDate = process.env.LITE_BUILD_DATE || new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);

  return {
    define: {
      __BUILD_DATE__: JSON.stringify(buildDate),
    },
    // liteMarkdownPlugin: ニュース・コラムの Markdown をビルド時に HTML に変換する
    plugins: [react(), liteMarkdownPlugin(), ...(edition === "lite" ? [liteThemePlugin()] : [])],
    resolve: {
      alias: {
        "@edition": path.resolve(rootDir, `src/editions/${edition}`),
      },
    },
    build: {
      // フル版は dist/、廉価版は dist-lite/ に出力（両方を同時に保持できる）
      // （事前HTML化用のビルドは package.json の build:lite で --outDir .ssr-lite を指定）
      outDir: edition === "lite" ? "dist-lite" : "dist",
      // 廉価版は「どのページがどの JS を使うか」の一覧（manifest.json）を出し、
      // 事前HTML化のときにページごとの先読み（modulepreload）を入れる。使い終わったら消す
      manifest: edition === "lite" && !isSsrBuild,
    },
    ssr: {
      // CommonJS 形式のライブラリは、事前HTML化用のファイルにまとめて取り込む
      noExternal: ["react-router-hash-link"],
    },
    server: {
      // 廉価版はAPIを使わないのでプロキシ不要
      proxy: edition === "lite" ? undefined : {
        "/api": {
          target: apiTarget,
          changeOrigin: true,
        },
      },
    },
  };
});
