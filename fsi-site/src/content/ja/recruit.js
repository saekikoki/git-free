/**
 * 採用情報ページの文言（日本語）
 *
 * ★ 募集職種と社員インタビューは、別のファイルに分けてある。
 *     募集職種       … ./recruit/jobs.js
 *     社員インタビュー … ./recruit/interviews.js
 *   足す・消す・直すときは、そのファイルを編集する（書き方と手順は、各ファイルの冒頭に書いてある）。
 *   手順書: docs/CUSTOMIZE_LITE.md の「採用情報の募集職種・社員インタビュー」
 *
 * このファイルには、見出し・数字・福利厚生・選考フローなどが入っている。
 * 職種の絞り込みボタン（職種・採用区分）は、jobs.js の category と types から自動で作られる。
 * 内容はすべて架空のサンプルです。
 */
import P from "../company-profile";
import { visible, unique } from "../listUtils";
import JOBS from "./recruit/jobs";
import INTERVIEWS from "./recruit/interviews";

// hidden: true の職種・インタビューは、ここで取り除かれる（画面・検索・sitemap.xml のどこにも出ない）
const jobItems = visible(JOBS);
const interviewItems = visible(INTERVIEWS);

export default {
  title: "採用情報",
  description: `${P.legalName.ja}の採用情報。施設警備・巡回警備・交通誘導警備の警備員（パート中心・日給制）の募集職種、社員インタビュー、選考フローをご紹介します。`,

  hero: {
    eyebrow: "RECRUIT",
    title: "人の安全を守る仕事を、\n私たちと一緒に",
    lead: `未経験からでも、教育と資格取得の支援で一人前の警備員に。\n${P.shortName.ja}は、安全を守る誇りをもって働くすべての人を歓迎します。`,
    button: "エントリーする",
  },

  stats: {
    eyebrow: "WORK ENVIRONMENT",
    title: "数字で見る職場環境",
    items: [
      { value: "30", suffix: "名", label: "警備員・スタッフ数" },
      { value: "3", suffix: "%", label: "女性の警備員の比率" },
      // { value: "86", suffix: "%", label: "有給休暇の取得率" },   // 方針により載せない（戻すときは // を外す）
      { value: "100", suffix: "%", label: "新任教育の修了率" },
    ],
  },

  values: {
    eyebrow: "OUR VALUES",
    title: "求める人物像",
    items: [
      { icon: "🛡️", title: "責任感のある人", text: "人の安全を預かる仕事です。決められた手順を守り、最後までやり遂げる姿勢を大切にします。" },
      { icon: "🤝", title: "思いやりのある人", text: "お客様・来場者・仲間に、礼儀正しく、丁寧に接することができる人を歓迎します。" },
      { icon: "📚", title: "学び続ける人", text: "資格の取得や研修を通じて、知識と技術を高め続ける意欲を評価します。" },
    ],
  },

  jobs: {
    eyebrow: "POSITIONS",
    title: "募集職種",
    filters: {
      categoryLabel: "職種",
      typeLabel: "採用区分",
      all: "すべて",
      // 絞り込みボタンは、募集職種（./recruit/jobs.js）の category と types から自動で作る
      categories: unique(jobItems.map((j) => j.category)),
      types: unique(jobItems.flatMap((j) => j.types)),
    },
    countSuffix: "件の職種",
    noMatch: "条件に合う職種はありません。",
    // 募集職種が1つもないとき（すべて消した・hidden にした）に出す文
    none: "現在、募集中の職種はありません。",
    apply: "詳細・応募 →",
    // 職種の詳細ページの見出し
    detail: {
      back: "← 募集職種の一覧に戻る",
      overview: "募集要項",
      responsibilities: "仕事内容",
      requirements: "応募資格（必須）",
      preferred: "歓迎する経験・スキル",
      conditions: "勤務条件",
      employmentType: "雇用形態",
      location: "勤務地",
      salary: "給与",
      // 日給制のため、年収・月給は載せない。dailyPay（日給の下限・上限）から作る文。
      // 文を変えたいときは、職種に payText: "日給 12,000円〜（試用期間中は…）" と書いてもよい
      payFormat: (min, max) => `日給 ${min.toLocaleString("ja-JP")}円〜${max.toLocaleString("ja-JP")}円（経験・資格を考慮して決定）`,
      workStyle: "勤務時間・働き方",
      hiringType: "採用区分",
      datePosted: "掲載日",
      applyTitle: "この職種に応募する",
      applyText: "お問い合わせページのメールアドレス宛てに、希望職種・氏名・連絡先をお送りください。",
      applyButton: "応募方法を見る",
      otherJobs: "ほかの募集職種",
      notFound: "この求人は掲載を終了したか、URLが間違っています。",
      employmentTypes: { FULL_TIME: "正社員", PART_TIME: "パート・アルバイト", CONTRACTOR: "契約社員", INTERN: "インターン" },
      dayFlow: "1日の流れ",
      dayFlowNote: "勤務の一例です。現場や勤務の形によって変わります。",
      // 応募メールの作成ページがある版（廉価版）で使う
      applyMailText: "職種と希望を選ぶだけで、応募メールの下書きができます。",
      applyMailButton: "応募メールを作る",
      salaryLink: "給与の目安を計算する",
    },
    // ★ 全職種の「勤務条件」の表に共通で出す行。1行 = 1つの { label: 項目名, value: 内容 }。上から順に並ぶ。
    //   職種ごとに変えたいときは、その職種（./recruit/jobs.js）の conditions に同じ項目名で書くと、職種側が優先される。
    //   使わない行は消す（または行の先頭に // を付ける）。足したいときは、同じ形の行を足す。
    //   ※ 年収・月給は載せない（このサイトは日給制）。給与は職種ごとの dailyPay で書く
    //   ※ 有給休暇・育児・介護休業、昇給は、方針により載せない（下のコメントアウトした行がもとの内容。戻すときは // を外す）
    commonConditions: [
      { label: "休日", value: "シフト制" },
      // { label: "休日・休暇", value: "シフト制（年間休日110日以上）／有給休暇／育児・介護休業" },   // もとの行
      { label: "賞与", value: "あり（業績による）" },
      // { label: "昇給・賞与", value: "昇給あり（年1回）／賞与あり（業績による）" },              // もとの行
      { label: "待遇・福利厚生", value: "各種社会保険完備／制服・装備の貸与／資格取得支援制度／夜勤手当・資格手当" },
      { label: "交通費", value: "全額支給（上限あり）" },
      { label: "試用期間", value: "3か月（待遇の変更なし）" },
    ],

    // ★ 勤務地。現場によって変わるので、住所は書かずに地域で示す（全職種共通）。
    //   職種ごとに変えたいときは、その職種（./recruit/jobs.js）に location: "..." を書く（そちらが優先される）。
    //   region は、Google の求人検索に伝える都道府県（住所の代わり）。text と同じ地域にする
    workLocation: {
      text: "大阪府堺市とその周辺（現場により異なります）",
      region: "大阪府",
    },
    // 募集職種の中身は ./recruit/jobs.js
    items: jobItems,
  },

  interviews: {
    eyebrow: "PEOPLE",
    title: "社員インタビュー",
    sub: "現場で活躍する社員に、仕事のやりがいを聞きました。",
    more: "続きを読む",
    close: "閉じる",
    // インタビューの中身は ./recruit/interviews.js
    items: interviewItems,
  },

  benefits: {
    eyebrow: "BENEFITS",
    title: "福利厚生・制度",
    items: [
      // { icon: "🏥", title: "各種社会保険完備" },
      // { icon: "🌙", title: "夜勤手当・資格手当" },
      { icon: "📈", title: "資格取得支援制度" },
      { icon: "👔", title: "制服・装備の貸与" },
      // { icon: "🌴", title: "年間休日110日以上" },
      // { icon: "👶", title: "育児・介護休業制度" },   // 方針により載せない（戻すときは // を外す）
      { icon: "🎓", title: "新任教育・現任教育" },
      // { icon: "🏠", title: "寮・社宅の制度（一部）" },
    ],
  },

  flow: {
    eyebrow: "FLOW",
    title: "選考フロー",
    note: "エントリーから内定まで、通常2〜4週間程度です。",
    items: [
      { step: "01", title: "エントリー", desc: "お問い合わせ先から必要事項をご連絡ください", duration: "随時" },
      { step: "02", title: "書類選考", desc: "履歴書（職務経歴書）を確認します", duration: "約1週間" },
      { step: "03", title: "面接（1〜2回）", desc: "現場責任者・人事と面談します。現場の見学も可", duration: "約1〜2週間" },
      { step: "04", title: "内定・新任教育", desc: "入社後に、法定の新任教育を受けてから現場に配属されます", duration: "入社後" },
    ],
  },

  // 応募の前に使えるツール（廉価版のみ表示）
  tools: {
    eyebrow: "CAREER TOOLS",
    title: "応募の前に",
    items: [
      { to: "/recruit/diagnosis", icon: "🧭", title: "向いている職種診断", text: "4つの質問で、あなたに合った職種が分かります" },
      { to: "/recruit/salary", icon: "💴", title: "給与シミュレーター", text: "日勤・夜勤の回数から、1か月の給与の目安を計算します" },
      { to: "/recruit/qualifications", icon: "🎓", title: "資格取得支援", text: "費用の負担と手当で、資格の取得を支えます" },
      { to: "/recruit/apply", icon: "✉️", title: "応募メールの作成", text: "項目を選ぶだけで、応募メールが作れます" },
    ],
  },

  cta: {
    title: "あなたの力を、現場で活かしませんか。",
    text: "まずはお気軽にエントリーください。",
    // よくある質問ページがある版（廉価版）だけ、text の後ろに続けて表示する
    faqText: "よくある質問もご覧いただけます。",
    button: "エントリーする",
    faq: "よくある質問を見る",
  },
};
