/**
 * nav.js - 廉価版のメニュー・フッター・サイトマップのリンク
 *
 * label は日本語、labelEn は英語ページ（/en/...）で表示する名前。
 * feature を書いたリンクは、config.js の FEATURES のその機能が false のとき自動で表示しない。
 *   例: { label: "導入事例", to: "/cases", feature: "cases" }
 *       → FEATURES.cases を false にすると、このリンクは消える（true に戻すと出る）
 * 項目を一時的に消したいだけなら、行の先頭に // を付けてコメントにしてもよい（// を消せば戻る）。
 *
 * ※ config.js から読み込まれるので、このファイルからは config.js を読み込まないこと。
 */

// ヘッダーのメニュー（左から順に並ぶ）
export const headerNav = [
  { label: "事業内容", labelEn: "Services", to: "/services" },
  { label: "導入事例", labelEn: "Cases", to: "/cases", feature: "cases" },
  { label: "料金の目安", labelEn: "Pricing", to: "/estimate", feature: "estimate" },
  { label: "ニュース", labelEn: "News", to: "/news" },
  { label: "企業情報", labelEn: "Company", to: "/company" },
  { label: "採用情報", labelEn: "Careers", to: "/recruit" },
  { label: "お問い合わせ", labelEn: "Contact", to: "/contact" },
];

// フッターのリンク（列ごと。中のリンクがすべて消えた列は、列ごと表示しない）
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
      { label: "導入事例", labelEn: "Case Studies", to: "/cases", feature: "cases" },
    ],
  },
  {
    heading: "ご依頼の前に",
    headingEn: "Before you ask",
    links: [
      { label: "警備料金シミュレーター", labelEn: "Cost Estimator", to: "/estimate", feature: "estimate" },
      { label: "警備プラン診断", labelEn: "Security Plan Finder", to: "/diagnosis", feature: "diagnosis" },
      { label: "対応エリア", labelEn: "Service Areas", to: "/areas", feature: "areas" },
      { label: "資料ダウンロード", labelEn: "Downloads", to: "/downloads", feature: "downloads" },
    ],
  },
  {
    heading: "企業情報",
    headingEn: "Company",
    links: [
      { label: "会社概要", labelEn: "Company", to: "/company" },
      { label: "認定・資格・保険", labelEn: "Credentials", to: "/company/credentials", feature: "credentials" },
      { label: "採用情報", labelEn: "Careers", to: "/recruit" },
      { label: "お問い合わせ", labelEn: "Contact", to: "/contact" },
    ],
  },
  {
    heading: "コンテンツ",
    headingEn: "Contents",
    links: [
      { label: "ニュースリリース", labelEn: "News", to: "/news" },
      { label: "コラム", labelEn: "Columns", to: "/columns", feature: "columns" },
      { label: "警備の用語集", labelEn: "Glossary", to: "/glossary", feature: "glossary" },
      { label: "よくある質問", labelEn: "FAQ", to: "/faq", feature: "faq" },
    ],
  },
  {
    heading: "その他",
    headingEn: "Others",
    links: [
      { label: "サイト内検索", labelEn: "Site search", to: "/search", feature: "search" },
      { label: "サイトマップ", labelEn: "Sitemap", to: "/sitemap" },
      { label: "個人情報保護方針", labelEn: "Privacy Policy", to: "/privacy" },
    ],
  },
];

// サイトマップのページ（/sitemap/）
export const sitemap = [
  {
    heading: "メインページ",
    headingEn: "Main pages",
    links: [
      { label: "トップページ", labelEn: "Home", to: "/" },
      { label: "企業情報", labelEn: "Company", to: "/company" },
      { label: "認定・資格・保険", labelEn: "Certifications, Qualifications & Insurance", to: "/company/credentials", feature: "credentials" },
      { label: "対応エリア", labelEn: "Service Areas", to: "/areas", feature: "areas" },
    ],
  },
  {
    heading: "採用情報",
    headingEn: "Careers",
    links: [
      { label: "採用情報", labelEn: "Careers", to: "/recruit" },
      { label: "向いている職種診断", labelEn: "Career Match", to: "/recruit/diagnosis", feature: "careerTools" },
      { label: "給与シミュレーター", labelEn: "Salary Simulator", to: "/recruit/salary", feature: "careerTools" },
      { label: "資格取得支援", labelEn: "Certification Support", to: "/recruit/qualifications", feature: "careerTools" },
      { label: "応募メールの作成", labelEn: "Application Email", to: "/recruit/apply", feature: "careerTools" },
    ],
  },
  {
    heading: "ご依頼の前に",
    headingEn: "Before you ask",
    links: [
      { label: "警備料金シミュレーター", labelEn: "Cost Estimator", to: "/estimate", feature: "estimate" },
      { label: "警備プラン診断", labelEn: "Security Plan Finder", to: "/diagnosis", feature: "diagnosis" },
      { label: "資料ダウンロード", labelEn: "Downloads", to: "/downloads", feature: "downloads" },
      { label: "会社案内（印刷用）", labelEn: "Company Brochure (printable)", to: "/brochure", feature: "downloads" },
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
      { label: "導入事例", labelEn: "Case Studies", to: "/cases", feature: "cases" },
    ],
  },
  {
    heading: "ニュース・コラム",
    headingEn: "News & Columns",
    links: [
      { label: "ニュースリリース一覧", labelEn: "All news", to: "/news" },
      { label: "コラム一覧", labelEn: "All columns", to: "/columns", feature: "columns" },
      { label: "警備の用語集", labelEn: "Security Glossary", to: "/glossary", feature: "glossary" },
    ],
  },
  {
    heading: "サポート",
    headingEn: "Support",
    links: [
      { label: "お問い合わせ", labelEn: "Contact", to: "/contact" },
      { label: "よくある質問", labelEn: "FAQ", to: "/faq", feature: "faq" },
      { label: "サイト内検索", labelEn: "Site search", to: "/search", feature: "search" },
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
