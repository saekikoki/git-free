/**
 * 認定・資格・保険のページ（/company/credentials/）の文言（日本語）
 *
 * 警備業の認定番号は ../company-profile.js の securityLicense に書く（ここでは書かない）。
 * 人数・保険の金額・認証などは、すべて架空のサンプルです。公開前に、実際の内容に書き換えてください。
 * 持っていない認証・加入していない保険は、行ごと消してください（事実と違う内容は載せないこと）。
 */
import P from "../company-profile";

export default {
  eyebrow: "CREDENTIALS",
  title: "認定・資格・保険",
  description: `${P.legalName.ja}の警備業の認定、有資格者の人数、加入している保険、所属団体などをまとめています。`,
  lead: "安心してご依頼いただけるよう、認定・資格・保険の状況を公開しています。",
  asOf: "2025年4月1日時点（サンプル）",

  licenseTitle: "警備業の認定",
  licenseText: "警備業を営むには、警備業法に基づき、都道府県公安委員会の認定を受ける必要があります。",
  officesTitle: "営業所",
  offices: [
    { name: "本社・管制センター", address: "東京都千代田区（サンプル）" },
    { name: "横浜営業所", address: "神奈川県横浜市西区（サンプル）" },
    { name: "さいたま営業所", address: "埼玉県さいたま市大宮区（サンプル）" },
    { name: "千葉営業所", address: "千葉県千葉市中央区（サンプル）" },
  ],

  staffTitle: "有資格者の人数",
  staffNote: "人数は、同じ人が複数の資格を持つ場合もそれぞれ数えています。",
  staffHead: { name: "資格", count: "人数" },
  staff: [
    { name: "施設警備業務検定 1級", count: 12 },
    { name: "施設警備業務検定 2級", count: 48 },
    { name: "交通誘導警備業務検定 1級", count: 15 },
    { name: "交通誘導警備業務検定 2級", count: 62 },
    { name: "雑踏警備業務検定 1級", count: 6 },
    { name: "雑踏警備業務検定 2級", count: 30 },
    { name: "警備員指導教育責任者", count: 14 },
    { name: "防災センター要員", count: 85 },
    { name: "上級救命講習 修了", count: 120 },
  ],
  countUnit: "名",

  insuranceTitle: "加入している保険",
  insurance: [
    { name: "警備業者賠償責任保険", text: "警備中の事故で、お客様や第三者にけがや損害を与えた場合に備える保険です。", limit: "対人・対物 1事故あたり 最大5億円（サンプル）" },
    { name: "受託者賠償責任保険", text: "お預かりした鍵や物品の紛失・破損に備える保険です。", limit: "1事故あたり 最大1,000万円（サンプル）" },
    { name: "労働災害の上乗せ保険", text: "警備員が業務中にけがをした場合に、労災保険に上乗せして補償します。", limit: "—" },
  ],
  insuranceHead: { name: "保険", text: "内容", limit: "補償の上限" },

  otherTitle: "認証・所属団体",
  others: [
    { name: "品質マネジメントシステム ISO 9001 認証（サンプル）", text: "警備の品質を保つための仕組みについて、第三者の認証を受けています。" },
    { name: "○○県警備業協会 会員（サンプル）", text: "地域の警備業協会に加盟し、研修や情報交換に参加しています。" },
  ],

  educationTitle: "教育の体制",
  educationText: "法定の新任教育・現任教育に加えて、配属する現場ごとの研修を行っています。資格取得の支援については、採用情報の「資格取得支援」をご覧ください。",
  toQualifications: "資格取得支援を見る",
  toCompany: "会社概要へ",
};
