/**
 * お客様向けツールの文言（日本語）
 *
 *   estimate  … 警備料金シミュレーター（/estimate/）。単価は ../pricing.js
 *   diagnosis … 警備プラン診断（/diagnosis/）
 *   downloads … 資料ダウンロード（/downloads/）。PDF は src/editions/lite/downloads/ に置く
 *   brochure  … 会社案内（印刷用。/brochure/）
 *
 * 診断の scores には、点数を加える警備の slug（services.js の slug）と点数を書く。
 * 合計点がいちばん高い警備を「おすすめ」として表示する。
 * 内容は架空のサンプルです。
 */
import P from "../company-profile";

export default {
  estimate: {
    eyebrow: "ESTIMATE",
    title: "警備料金シミュレーター",
    description: `${P.siteName}の警備料金の目安を、警備の種類・人数・時間帯・日数から計算できます。施設警備・交通誘導警備・雑踏警備などの概算と、見積もり依頼のメール作成に対応。`,
    lead: "警備の種類・人数・時間帯・日数を選ぶと、料金の目安がすぐに分かります。\nそのまま、見積もり依頼のメールも作れます。",
    formTitle: "条件を選ぶ",
    service: "警備の種類",
    servicePlaceholder: "選んでください",
    slot: "時間帯",
    slotNames: {
      day: "日勤（8時間）",
      half: "半日（4時間）",
      night: "夜勤（8時間・深夜割増あり）",
      full: "24時間勤務（深夜割増あり）",
    },
    guards: "警備員の人数",
    guardsUnit: "人",
    qualifiedCount: "うち検定合格警備員の人数",
    qualifiedHint: "高速道路の工事など、法令で検定合格警備員の配置が必要な現場があります。",
    weekdays: "平日の日数",
    holidays: "土日祝日の日数",
    daysUnit: "日",
    visits: "1日の巡回回数",
    visitsUnit: "回",
    nightVisit: "夜間（22時〜翌5時）に巡回する",
    unitHour: (price) => `単価の目安: 警備員1人1時間あたり ${price}`,
    unitVisit: (price) => `単価の目安: 巡回1回あたり ${price}`,

    resultTitle: "料金の目安",
    resultEmpty: "警備の種類と日数を選ぶと、料金の目安が表示されます。",
    subtotal: "小計（税抜）",
    tax: (rate) => `消費税（${Math.round(rate * 100)}%）`,
    total: "合計（税込）",
    perDay: "1日あたり（平日・税抜）",
    days: (n) => `${n}日間`,
    notes: [
      "表示は概算です。正式なお見積もりは、現地を確認したうえでお出しします。",
      "交通費・駐車場代、カラーコーンなどの資機材の費用は、別途となる場合があります。",
      "土日祝日・深夜は割増になります。年末年始などの特別な日程は個別にご相談ください。",
      "表示の金額は架空のサンプルです。",
    ],

    mailTitle: "この条件で見積もりを依頼する",
    mailLead: "お名前などを入力すると、見積もり依頼のメールの下書きができます。入力内容がこのサイトに送信・保存されることはありません。",
    company: "会社名・団体名",
    name: "お名前",
    phone: "電話番号",
    place: "警備の場所（住所・施設名）",
    startDate: "開始のご希望日",
    note: "ご質問・ご要望",
    mailSubject: (service) => `【見積もり依頼】${service}`,
    mailIntro: "警備料金シミュレーターの条件で、見積もりをお願いします。",
    mailConditions: "■ 条件",
    mailEstimate: "■ シミュレーターの概算",
    mailContact: "■ 依頼者",
    blank: "（未記入）",
    toDiagnosis: "どの警備を選べばよいか分からない方は",
    toDiagnosisLink: "警備プラン診断へ",
  },

  diagnosis: {
    eyebrow: "DIAGNOSIS",
    title: "警備プラン診断",
    // {count} には、下の questions の数が自動で入る（質問を増やしても書き直さなくてよい）
    description: `{count}つの質問に答えるだけで、施設・工事現場・イベント・駐車場など、現場に合った警備サービスが分かる${P.siteName}の警備プラン診断です。`,
    lead: "{count}つの質問に答えると、あなたの現場に合った警備サービスをご提案します。",
    progress: (n, total) => `質問 ${n} / ${total}`,
    back: "← 前の質問へ",
    restart: "診断をやり直す",
    resultEyebrow: "RESULT",
    resultTitle: "あなたの現場におすすめの警備",
    secondTitle: "あわせて検討したい警備",
    toService: "サービスの詳細を見る",
    toEstimate: "料金の目安を計算する",
    mailTitle: "この結果をもとに相談する",
    mailSubject: "【ご相談】警備プラン診断の結果について",
    mailIntro: "警備プラン診断の結果をもとに、相談させてください。",
    mailAnswers: "■ 診断の回答",
    mailResult: "■ 診断の結果",
    mailContact: "■ ご連絡先\nお名前:\n会社名・団体名:\n電話番号:\n警備の場所:",
    questions: [
      {
        id: "place",
        q: "守りたい場所はどこですか？",
        options: [
          { label: "ビル・商業施設・病院など", scores: { "facility-security": 3, "safety-security": 1 } },
          { label: "夜間に無人になる工場・倉庫・店舗", scores: { "patrol-security": 3, "facility-security": 1 } },
          { label: "道路・工事現場", scores: { "traffic-security": 3 } },
          { label: "祭り・花火大会・コンサートなどのイベント", scores: { "crowd-security": 3, "safety-security": 1 } },
          { label: "駐車場", scores: { "parking-security": 3, "traffic-security": 1 } },
        ],
      },
      {
        id: "worry",
        q: "いちばん心配なことは何ですか？",
        options: [
          { label: "不審者の侵入・盗難", scores: { "facility-security": 2, "patrol-security": 2 } },
          { label: "車や歩行者の事故", scores: { "traffic-security": 2, "parking-security": 2 } },
          { label: "混雑による転倒・将棋倒し", scores: { "crowd-security": 3 } },
          { label: "危険物の持ち込み", scores: { "safety-security": 3 } },
        ],
      },
      {
        id: "time",
        q: "警備が必要な時間帯は？",
        options: [
          { label: "24時間", scores: { "facility-security": 2 } },
          { label: "夜間・休日だけ", scores: { "patrol-security": 2, "facility-security": 1 } },
          { label: "昼間だけ", scores: { "traffic-security": 1, "parking-security": 1, "safety-security": 1, "crowd-security": 1 } },
        ],
      },
      {
        id: "period",
        q: "期間はどのくらいですか？",
        options: [
          { label: "長期（1年以上）", scores: { "facility-security": 1, "patrol-security": 1, "parking-security": 1 } },
          { label: "数日〜数か月", scores: { "traffic-security": 1, "safety-security": 1 } },
          { label: "1日だけ（イベント当日など）", scores: { "crowd-security": 1, "safety-security": 1 } },
        ],
      },
    ],
    // 診断結果のおすすめ理由（キーは services.js の slug）
    reasons: {
      "facility-security": "警備員が施設に常駐し、出入管理・巡回・防災センター業務で、人の出入りが多い建物を24時間守ります。",
      "patrol-security": "常駐の警備員を置かずに、決めた時間に警備員が巡回します。夜間・休日に無人になる施設の費用を抑えた対策に向いています。",
      "safety-security": "入口での手荷物検査や立入管理で、危険物の持ち込みを防ぎます。イベントや重要な施設に向いています。",
      "traffic-security": "工事現場や道路で、車両と歩行者を安全に誘導します。検定合格警備員の配置にも対応します。",
      "crowd-security": "人の流れを事前に計画し、当日は警察・消防と連携して混雑による事故を防ぎます。",
      "parking-security": "入出庫の誘導と場内の巡回で、駐車場の接触事故やトラブルを防ぎます。",
    },
  },

  downloads: {
    eyebrow: "DOWNLOADS",
    title: "資料ダウンロード",
    description: `${P.siteName}の会社案内・警備サービスの資料をダウンロードできます。社内でのご検討にお使いください。`,
    lead: "社内でのご検討や、稟議の資料にお使いください。",
    brochureTitle: "会社案内（Web版）",
    brochureText: "会社概要・事業内容・対応エリア・お問い合わせ先を、印刷用の1ページにまとめています。ブラウザの印刷機能で「PDF に保存」を選ぶと、PDF の会社案内になります。",
    brochureButton: "会社案内を開く",
    download: "ダウンロード",
    format: "PDF",
    // PDF ファイルの説明（キーはファイル名から .pdf を除いたもの。ここにないファイルはファイル名を表示する）
    files: {
      "service-guide": { title: "警備サービスのご案内", text: "6つの警備サービスの内容と、ご依頼の流れをまとめた資料です。" },
      "company-profile": { title: "会社案内（PDF）", text: "会社概要・沿革・教育体制をまとめた資料です。" },
    },
    contactLead: "資料にない内容は、お気軽にお問い合わせください。",
    contactButton: "お問い合わせ",
  },

  brochure: {
    eyebrow: "COMPANY BROCHURE",
    title: "会社案内",
    description: `${P.legalName.ja}の会社案内（印刷用）。会社概要・警備サービス・対応エリア・お問い合わせ先を1ページにまとめています。`,
    print: "印刷する・PDF で保存",
    printNote: "ブラウザの印刷画面で、送信先（プリンター）に「PDF に保存」を選ぶと、PDF として保存できます。",
    tagline: "人と街の安全を、24時間365日守る警備会社",
    overview: "会社概要",
    services: "事業内容",
    areas: "対応エリア",
    contact: "お問い合わせ",
    rows: {
      name: "社名",
      representative: "代表者",
      founded: "設立",
      capital: "資本金",
      employees: "従業員数",
      license: "警備業の認定",
      address: "所在地",
    },
    mail: "メール",
    phone: "電話",
    web: "Web サイト",
  },
};
