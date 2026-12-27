/**
 * 廉価版の設定
 *
 * 掲示板・チャット・ゲーム・ログインへのリンクは持たない。
 * メニュー・フッター・サイトマップのリンクは ./nav.js に書く。
 * 社名・住所・連絡先は src/content/company-profile.js にある。
 */
import HeaderTools from "./HeaderTools";
import * as NAV from "./nav";

export const EDITION = "lite";

// 公開するサイトのURL（末尾の / は不要）。.env.lite の VITE_SITE_URL で設定する。
// 検索エンジン向けの正式URL（canonical）、SNS の共有カード、sitemap.xml、RSS に使う。
//   - deploy-lite.sh / deploy-lite-cdn.sh / cloudformation/deploy.sh は、公開URLを自動で設定してビルドする
//   - 独自ドメインで公開する場合は .env.lite に書く（例: VITE_SITE_URL=https://www.example.co.jp）
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "").replace(/\/+$/, "");

// 公開URLが決まっていないビルド（手元の確認用）は、検索エンジンに登録させない。
// 間違ったURLが検索エンジンに登録されるのを防ぐため。
export const NOINDEX_ALL = !SITE_URL;

// 検索エンジンの所有権確認用のコード（Google Search Console / Bing Webmaster Tools）。
// 各サービスの「HTML タグ」で確認する方法を選ぶと表示される content="..." の中身を貼る。
// 空のままなら何も出力しない。手順は docs/TODO_LAUNCH.md を参照。
export const SEARCH_VERIFICATION = {
  google: "",   // <meta name="google-site-verification" content="ここ">
  bing: "",     // <meta name="msvalidate.01" content="ここ">
};

// 対応する言語（ja = 日本語、en = 英語）
export const LANGS = ["ja", "en"];

// ============================================================
// 廉価版で使う機能のスイッチ（★ 機能を消す・戻すときはここだけを書き換える）
// ============================================================
//   true  … 使う
//   false … 使わない。そのページは作られず、メニュー・フッター・サイトマップ・トップページ・
//           サイト内検索・ほかのページからのボタンも自動で消える。true に戻せば、すべて元どおりになる
// 消したページへのリンクが記事（Markdown）の中にある場合は、npm run check:lite が
// 「リンク切れ」として教えてくれるので、その記事のリンクを直す。
// 詳しい手順は docs/CUSTOMIZE_LITE.md の「機能を消す・戻す」。
export const FEATURES = {
  faq: true,      // よくある質問ページ（/faq）
  search: true,   // サイト内検索（/search）
  rss: true,      // RSS 配信（/feed.xml）
  columns: true,  // コラム（/columns。記事は src/editions/lite/columns/*.md）
  cases: false,    // 導入事例（/cases と事例ごとのページ。トップのスライド、事業・地域ページの「関連する事例」も）

  estimate: false,   // 警備料金シミュレーター（/estimate。メニューの「料金の目安」、スマホの固定ボタンの「料金の目安」も）
  diagnosis: false,  // 警備プラン診断（/diagnosis）
  downloads: true,  // 資料ダウンロード（/downloads）と会社案内（印刷用。/brochure）
  // 採用向けツール: 給与シミュレーター・応募メールの作成・向いている職種診断・資格取得支援（/recruit/...）
  careerTools: false,
  areas: true,          // 対応エリア（/areas と地域ごとのページ）
  glossary: true,       // 警備の用語集（/glossary と用語ごとのページ）
  credentials: false,    // 認定・資格・保険（/company/credentials）
  controlCenter: true,  // トップページの「管制センター」の動きのある表示
  mobileCta: true,      // スマートフォンの画面下に固定の「電話する」などのボタン
  announcements: true,  // 画面上部の期間限定のお知らせ（内容は announcements.js）
  viewTransitions: true, // ページ切り替えのなめらかなアニメーション
  // アプリのように使える機能（PWA）。ホーム画面への追加と、一度開いたページの通信なしでの表示。
  // HTTPS のサイト（CloudFront 版）でだけ動く（S3 だけの HTTP のサイトでは、ブラウザの決まりで動かない）
  pwa: true,
};

// セキュリティ設定（Content Security Policy）。読み込んでよい外部のサイトを決め、
// 不正なスクリプトの実行を防ぐ。ビルド時に全ページの <head> に入れる（scripts/lite/prerender.mjs）。
// 外部のサービス（アクセス解析・動画の埋め込みなど）を追加するときは、ここにドメインを足す。
//   例: script: ["https://www.googletagmanager.com"]
export const CSP_EXTRA = {
  script: [],
  style: [],
  img: [],
  connect: [],
  frame: [],
  font: [],
};

// ---- メニュー・フッター・サイトマップ（中身は ./nav.js）----
// feature を書いたリンクは、FEATURES のその機能がオフなら外す。リンクがなくなった列も外す。
const enabled = (item) => !item.feature || FEATURES[item.feature];
const filterGroups = (groups) =>
  groups.map((g) => ({ ...g, links: g.links.filter(enabled) })).filter((g) => g.links.length > 0);

export const headerNav = NAV.headerNav.filter(enabled);
export const footerNav = filterGroups(NAV.footerNav);
export const sitemap = filterGroups(NAV.sitemap);

// ヘッダー右端に表示する部品（検索・ダークモード・言語切り替え）
export const HeaderExtra = HeaderTools;
