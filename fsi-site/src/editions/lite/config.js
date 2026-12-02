/**
 * 廉価版の設定
 *
 * 掲示板・チャット・ゲーム・ログインへのリンクは持たない。
 * label は日本語、labelEn は英語ページ（/en/...）で表示する名前。
 * 社名・住所・連絡先は src/content/company-profile.js にある。
 */
import HeaderTools from "./HeaderTools";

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

// 廉価版で使う機能（共通の画面が、この値を見て表示を切り替える）
export const FEATURES = {
  faq: true,      // よくある質問ページ（/faq）
  search: true,   // サイト内検索（/search）
  rss: true,      // RSS 配信（/feed.xml）
  columns: true,  // コラム（/columns。記事は src/editions/lite/columns/*.md）

  // お客様向けツール: 警備料金シミュレーター（/estimate）・警備プラン診断（/diagnosis）・
  //                    資料ダウンロード（/downloads）・会社案内（/brochure）
  tools: true,
  // 採用向けツール: 給与シミュレーター・応募メールの作成・向いている職種診断・資格取得支援（/recruit/...）
  careerTools: true,
  areas: true,          // 対応エリア（/areas と地域ごとのページ）
  glossary: true,       // 警備の用語集（/glossary と用語ごとのページ）
  credentials: true,    // 認定・資格・保険（/company/credentials）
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

export const headerNav = [
  { label: "事業内容", labelEn: "Services", to: "/services" },
  { label: "導入事例", labelEn: "Cases", to: "/cases" },
  { label: "料金の目安", labelEn: "Pricing", to: "/estimate" },
  { label: "ニュース", labelEn: "News", to: "/news" },
  { label: "企業情報", labelEn: "Company", to: "/company" },
  { label: "採用情報", labelEn: "Careers", to: "/recruit" },
  { label: "お問い合わせ", labelEn: "Contact", to: "/contact" },
];

// ヘッダー右端に表示する部品（検索・ダークモード・言語切り替え）
export const HeaderExtra = HeaderTools;

export const footerNav = [
  {
    heading: "事業内容",
    headingEn: "Services",
    links: [
      { label: "施設警備業務", labelEn: "Facility Security", to: "/services/facility-security" },
      { label: "巡回警備業務", labelEn: "Patrol Security", to: "/services/patrol-security" },
      { label: "保安警備業務", labelEn: "Safety Security", to: "/services/safety-security" },
      { label: "交通誘導警備業務", labelEn: "Traffic Control", to: "/services/traffic-security" },
      { label: "雑踏警備業務", labelEn: "Crowd Control", to: "/services/crowd-security" },
      { label: "駐車場警備業務", labelEn: "Parking Lot Security", to: "/services/parking-security" },
    ],
  },
  {
    heading: "ご依頼の前に",
    headingEn: "Before you ask",
    links: [
      { label: "警備料金シミュレーター", labelEn: "Cost Estimator", to: "/estimate" },
      { label: "警備プラン診断", labelEn: "Security Plan Finder", to: "/diagnosis" },
      { label: "対応エリア", labelEn: "Service Areas", to: "/areas" },
      { label: "資料ダウンロード", labelEn: "Downloads", to: "/downloads" },
    ],
  },
  {
    heading: "企業情報",
    headingEn: "Company",
    links: [
      { label: "会社概要", labelEn: "Company", to: "/company" },
      { label: "認定・資格・保険", labelEn: "Credentials", to: "/company/credentials" },
      { label: "採用情報", labelEn: "Careers", to: "/recruit" },
      { label: "お問い合わせ", labelEn: "Contact", to: "/contact" },
    ],
  },
  {
    heading: "コンテンツ",
    headingEn: "Contents",
    links: [
      { label: "ニュースリリース", labelEn: "News", to: "/news" },
      { label: "コラム", labelEn: "Columns", to: "/columns" },
      { label: "警備の用語集", labelEn: "Glossary", to: "/glossary" },
      { label: "よくある質問", labelEn: "FAQ", to: "/faq" },
    ],
  },
  {
    heading: "その他",
    headingEn: "Others",
    links: [
      { label: "サイト内検索", labelEn: "Site search", to: "/search" },
      { label: "サイトマップ", labelEn: "Sitemap", to: "/sitemap" },
      { label: "個人情報保護方針", labelEn: "Privacy Policy", to: "/privacy" },
    ],
  },
];

export const sitemap = [
  {
    heading: "メインページ",
    headingEn: "Main pages",
    links: [
      { label: "トップページ", labelEn: "Home", to: "/" },
      { label: "企業情報", labelEn: "Company", to: "/company" },
      { label: "認定・資格・保険", labelEn: "Certifications, Qualifications & Insurance", to: "/company/credentials" },
      { label: "対応エリア", labelEn: "Service Areas", to: "/areas" },
    ],
  },
  {
    heading: "採用情報",
    headingEn: "Careers",
    links: [
      { label: "採用情報", labelEn: "Careers", to: "/recruit" },
      { label: "向いている職種診断", labelEn: "Career Match", to: "/recruit/diagnosis" },
      { label: "給与シミュレーター", labelEn: "Salary Simulator", to: "/recruit/salary" },
      { label: "資格取得支援", labelEn: "Certification Support", to: "/recruit/qualifications" },
      { label: "応募メールの作成", labelEn: "Application Email", to: "/recruit/apply" },
    ],
  },
  {
    heading: "ご依頼の前に",
    headingEn: "Before you ask",
    links: [
      { label: "警備料金シミュレーター", labelEn: "Cost Estimator", to: "/estimate" },
      { label: "警備プラン診断", labelEn: "Security Plan Finder", to: "/diagnosis" },
      { label: "資料ダウンロード", labelEn: "Downloads", to: "/downloads" },
      { label: "会社案内（印刷用）", labelEn: "Company Brochure (printable)", to: "/brochure" },
    ],
  },
  {
    heading: "事業内容",
    headingEn: "Services",
    links: [
      { label: "事業内容一覧", labelEn: "All services", to: "/services" },
      { label: "施設警備業務", labelEn: "Facility Security", to: "/services/facility-security" },
      { label: "巡回警備業務", labelEn: "Patrol Security", to: "/services/patrol-security" },
      { label: "保安警備業務", labelEn: "Safety Security", to: "/services/safety-security" },
      { label: "交通誘導警備業務", labelEn: "Traffic Control Security", to: "/services/traffic-security" },
      { label: "雑踏警備業務", labelEn: "Crowd Control Security", to: "/services/crowd-security" },
      { label: "駐車場警備業務", labelEn: "Parking Lot Security", to: "/services/parking-security" },
      { label: "導入事例", labelEn: "Case Studies", to: "/cases" },
    ],
  },
  {
    heading: "ニュース・コラム",
    headingEn: "News & Columns",
    links: [
      { label: "ニュースリリース一覧", labelEn: "All news", to: "/news" },
      { label: "コラム一覧", labelEn: "All columns", to: "/columns" },
      { label: "警備の用語集", labelEn: "Security Glossary", to: "/glossary" },
    ],
  },
  {
    heading: "サポート",
    headingEn: "Support",
    links: [
      { label: "お問い合わせ", labelEn: "Contact", to: "/contact" },
      { label: "よくある質問", labelEn: "FAQ", to: "/faq" },
      { label: "サイト内検索", labelEn: "Site search", to: "/search" },
    ],
  },
  {
    heading: "その他",
    headingEn: "Others",
    links: [
      { label: "個人情報保護への取り組み", labelEn: "Privacy Policy", to: "/privacy" },
      { label: "サイトのご利用について", labelEn: "Terms of Use", to: "/terms" },
    ],
  },
];
