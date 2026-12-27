/**
 * company-profile.js - 会社の基本情報（★ 公開前に、実際の会社の情報に書き換えるファイル）
 *
 * 社名・住所・電話番号・メールアドレス・代表者・SNS などは、すべてこのファイルにまとめている。
 * ここを書き換えると、次の場所に自動で反映される。
 *   - ヘッダー・フッターのロゴ、著作権表示、ページのタイトル（サイト名）
 *   - 企業情報ページ（会社概要・アクセス・地図）
 *   - お問い合わせページ、個人情報保護方針の窓口、よくある質問の所在地
 *   - 検索エンジン向けの会社情報（構造化データ）、求人情報の勤務地
 *
 * 現在の値は、すべて架空のサンプルです（実在の会社・住所・人物・認定番号とは関係ありません）。
 * 日本語（ja）と英語（en）の両方がある項目は、両方を書き換えてください。
 */
export default {
  // サイト名（ブラウザのタブ・検索結果・SNS で表示される名前）
  siteName: "FSI-STYLE SECURITY",
  // ロゴの文字（main は白、accent は水色で表示）
  brand: { main: "FSI-STYLE", accent: "SECURITY" },
  // 文中で使う短い呼び名（例: 「FSI-STYLEは、…」）
  shortName: { ja: "FSI-STYLE", en: "FSI-STYLE" },
  // 正式な社名（会社概要・著作権表示・構造化データ）
  legalName: { ja: "FSI-STYLE警備株式会社", en: "FSI-STYLE Security Co., Ltd." },

  representative: {
    ja: { title: "代表取締役社長", name: "山田 太郎" },
    en: { title: "President & CEO", name: "Taro Yamada" },
  },

  // 警備業の認定（警備業法に基づき、都道府県の公安委員会が認定する）。実際の認定番号に書き換える
  // 警備業の認定証の画像（会社概要の「警備業の認定」の行と、認定・資格・保険のページに出す）
  //   1. 画像を public/images/ に置く（例: public/images/security-license.jpg。横 800px 程度・300KB 以下が目安）
  //   2. 下の src に、そのパスを書く（例: "/images/security-license.jpg"）
  //   3. width / height は画像の実際の大きさ（px）に合わせる（読み込み時に文章がずれないようにするため）
  //   src が空（""）のあいだは、画像は表示されない（ファイルを用意するまで空のままでよい）
  //   ※ 個人名・印影など、載せたくない部分は画像を加工して隠してから載せる
  securityLicenseImage: {
    src: "/images/security-license.png",
    width: 750,
    height: 500,
    alt: { ja: "警備業の認定証", en: "Security business certificate" },
  },
  securityLicense: {
    ja: "大阪府公安委員会 認定 第00000000号（サンプル）",
    en: "Certified by the Osaka Prefectural Public Safety Commission, No. 00000000 (sample)",
  },

  // 対応エリア（検索エンジン向けの構造化データで、サービスを提供している地域として伝える）
  //   画面に出す文（「大阪府堺市とその周辺」など）は、faq.js・recruit.js・areas.js にそれぞれ書いてある
  areaServed: [
    { "@type": "City", name: "堺市" },
    { "@type": "AdministrativeArea", name: "大阪府" },
  ],

  // 設立日（YYYY-MM-DD）。会社概要の表示と構造化データに使う
  foundingDate: "1995-04-01",
  capital: { ja: "3,000万円", en: "30 million yen" },
  employees: { ja: "420名（2025年4月時点）", en: "420 (as of April 2025)" },

  // 所在地。street / locality / region / postalCode は検索エンジン向けの住所の部品
  address: {
    postalCode: "590-0000",
    region: { ja: "大阪府", en: "Osaka" },
    locality: { ja: "堺市堺区", en: "Sakai-ku, Sakai" },
    street: { ja: "サンプル町1-2-3 サンプルビル5階", en: "5F Sample Bldg., 1-2-3 Sample-cho" },
    country: "JP",
  },
  // 地図で表示する場所（Google マップで検索する文字列。住所や建物名を入れる）
  mapQuery: "堺市役所",
  // 最寄り駅からの道順
  routes: {
    ja: ["南海高野線「堺東駅」より徒歩5分（サンプル）", "南海本線「堺駅」より車で10分（サンプル）"],
    en: ["5 min walk from Sakaihigashi Station, Nankai Koya Line (sample)", "10 min by car from Sakai Station, Nankai Main Line (sample)"],
  },

  // 連絡先（お問い合わせページ・個人情報保護方針・構造化データ）
  email: "info@example.com",
  // 採用の応募メールの宛先（応募メールの作成ページ /recruit/apply/ で使う）
  recruitEmail: "recruit@example.com",
  privacyEmail: "privacy@example.com",
  phone: "072-000-0000",
  // 海外向けの電話番号表記（英語ページで使う）
  phoneIntl: "+81-72-000-0000",
  businessHours: {
    ja: "受付時間: 平日 9:00〜17:30（土日祝日を除く）／緊急時は24時間対応",
    en: "Hours: Weekdays 9:00-17:30 JST (except weekends and Japanese holidays). 24-hour emergency response.",
  },

  // SNS の URL（https:// から書く）。空のものはフッターに表示しない
  sns: {
    x: "",
    facebook: "",
    linkedin: "",
    youtube: "",
  },
};

// ---- ここから下は、上の情報を組み立てる関数（通常は編集不要） ----

/** 表示用の住所（例: 〒590-0000 大阪府堺市堺区サンプル町1-2-3 …） */
export function formatAddress(profile, lang) {
  const a = profile.address;
  if (lang === "en") {
    return `${a.street.en}, ${a.locality.en}, ${a.region.en} ${a.postalCode}, Japan`;
  }
  return `〒${a.postalCode} ${a.region.ja}${a.locality.ja}${a.street.ja}`;
}

/** 設立日の表示（例: 1995年4月1日 / April 1, 1995） */
export function formatFoundingDate(profile, lang) {
  const [y, m, d] = profile.foundingDate.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return lang === "en" ? `${months[m - 1]} ${d}, ${y}` : `${y}年${m}月${d}日`;
}

/** 設立年（例: "1995"） */
export function foundingYear(profile) {
  return profile.foundingDate.slice(0, 4);
}
