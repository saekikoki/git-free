/**
 * 採用向けツールの文言（日本語）
 *
 *   salary         … 給与シミュレーター（/recruit/salary/）。金額は ../pricing.js の PAY
 *   apply          … 応募メールの作成（/recruit/apply/）
 *   workstyle      … 向いている職種診断（/recruit/diagnosis/）
 *   qualifications … 資格取得支援（/recruit/qualifications/）
 *
 * 職種の名前・slug は recruit.js の jobs.items を使う。
 * 診断の scores には、点数を加える職種の slug と点数を書く。
 * 制度・金額などの内容は架空のサンプルです。
 */
import P from "../company-profile";

export default {
  salary: {
    eyebrow: "SALARY",
    title: "給与シミュレーター",
    description: `${P.siteName}の警備員の給与の目安を、日勤・夜勤・24時間勤務の回数と手当から計算できます。日給制の1か月のイメージをつかんでから応募できます。`,
    lead: "日勤・夜勤の回数を入れると、1か月の給与の目安が分かります（日給制）。",
    formTitle: "働き方を入れる",
    shifts: {
      day: "日勤（8時間）",
      night: "夜勤（8時間）",
      full: "24時間勤務",
    },
    perShift: (amount) => `1回あたり ${amount}`,
    countUnit: "回 / 月",
    allowancesTitle: "手当",
    allowances: [
      { id: "qualification", type: "count", label: "検定資格の数", unit: "資格", hint: (amount) => `1資格ごとに月 ${amount}` },
      { id: "leader", type: "check", label: "隊長として勤務する", hint: (amount) => `月 ${amount}` },
      { id: "family", type: "check", label: "扶養家族がいる（家族手当）", hint: (amount) => `月 ${amount}` },
    ],
    resultTitle: "給与の目安",
    monthly: "1か月の給与の目安（総支給）",
    // ※ 日給制のため、年収は載せない（サイト全体の規則）
    shiftPay: "勤務の給与",
    allowancePay: "手当",
    shiftCount: (n) => `月の勤務: ${n}回`,
    tooMany: "勤務回数が多すぎます。実際のシフトは、法令で定められた労働時間の範囲で組みます。",
    empty: "勤務の回数を入れると、給与の目安が表示されます。",
    notes: [
      "税金・社会保険料を引く前の、総支給額の目安です。",
      "通勤手当は別に支給します（上限あり）。残業代は含みません。",
      "表示の金額は架空のサンプルです。実際の給与は、職種・経験・配属先によって決まります。",
    ],
    toApply: "応募メールを作る",
    toJobs: "募集職種を見る",
  },

  apply: {
    eyebrow: "ENTRY",
    title: "応募メールの作成",
    description: `${P.siteName}の募集職種への応募メールを、職種・希望の勤務エリア・勤務の希望を選ぶだけで作成できます。`,
    lead: "項目を選ぶと、応募メールの下書きができます。\n入力した内容は、このサイトに送信・保存されません。お使いのメールソフトから送ってください。",
    formTitle: "応募内容",
    job: "希望職種",
    jobPlaceholder: "選んでください",
    hiringType: "採用区分",
    name: "お名前（必須）",
    kana: "ふりがな",
    phone: "電話番号（必須）",
    area: "希望の勤務エリア",
    areaAny: "どこでもよい",
    shift: "希望の勤務",
    shiftOptions: ["日勤のみ", "夜勤もできる", "どちらでもよい"],
    start: "入社の希望時期",
    startOptions: ["すぐにでも", "1か月以内", "3か月以内", "相談したい"],
    qualifications: "お持ちの資格",
    driverLicense: "普通自動車運転免許",
    message: "自己PR・ご質問",
    required: "お名前と電話番号を入れると、メールを作成できます。",
    mailSubject: (job, name) => `【応募】${job || "職種未選択"}（${name || "氏名未記入"}）`,
    mailIntro: "採用情報を拝見し、応募いたします。",
    blank: "（未記入）",
    none: "なし",
    privacy: "ご記入いただいた個人情報は、採用選考のためだけに使います。",
    privacyLink: "個人情報保護方針",
  },

  workstyle: {
    eyebrow: "CAREER DIAGNOSIS",
    title: "向いている職種診断",
    // {count} には、下の questions の数が自動で入る
    description: `{count}つの質問に答えるだけで、施設警備・巡回警備・交通誘導・管制など、あなたに向いている${P.siteName}の職種が分かります。`,
    lead: "{count}つの質問に答えると、あなたに向いている職種が分かります。",
    progress: (n, total) => `質問 ${n} / ${total}`,
    back: "← 前の質問へ",
    restart: "診断をやり直す",
    resultEyebrow: "RESULT",
    resultTitle: "あなたに向いている職種",
    secondTitle: "こちらもおすすめ",
    toJob: "職種の詳細を見る",
    toApply: "この職種に応募する",
    toSalary: "給与の目安を計算する",
    questions: [
      {
        id: "night",
        q: "夜の勤務はできますか？",
        options: [
          { label: "夜勤も大丈夫", scores: { "patrol-guard": 2, "facility-guard": 1, "control-center-operator": 1 } },
          { label: "昼間の勤務がいい", scores: { "traffic-crowd-guard": 1, "administration": 2, "training-instructor": 1 } },
        ],
      },
      {
        id: "active",
        q: "どんな働き方が好きですか？",
        options: [
          { label: "屋外で体を動かしたい", scores: { "traffic-crowd-guard": 2, "patrol-guard": 1 } },
          { label: "屋内で落ち着いて働きたい", scores: { "facility-guard": 1, "control-center-operator": 2, "administration": 1 } },
        ],
      },
      {
        id: "strength",
        q: "得意なことは何ですか？",
        options: [
          { label: "人と話す・案内する", scores: { "facility-guard": 2, "traffic-crowd-guard": 1 } },
          { label: "車の運転", scores: { "patrol-guard": 3 } },
          { label: "パソコン・連絡の調整", scores: { "control-center-operator": 2, "administration": 2 } },
          { label: "人に教える", scores: { "training-instructor": 3 } },
        ],
      },
      {
        id: "experience",
        q: "警備の仕事の経験はありますか？",
        options: [
          { label: "未経験", scores: { "facility-guard": 1, "traffic-crowd-guard": 1, "patrol-guard": 1 } },
          { label: "経験がある", scores: { "training-instructor": 2, "control-center-operator": 1 } },
        ],
      },
    ],
    // 診断結果の理由（キーは recruit.js の jobs.items の slug）
    reasons: {
      "facility-guard": "受付や案内など人と接する場面が多く、未経験から始める人がいちばん多い職種です。",
      "patrol-guard": "車で複数の施設を回ります。運転が好きで、夜の時間を有効に使いたい人に向いています。",
      "traffic-crowd-guard": "屋外で体を動かし、工事現場やイベントの安全を守ります。現場ごとに違う景色を楽しめます。",
      "control-center-operator": "管制センターで、現場からの連絡を受けて指示を出します。落ち着いて正確に伝えられる人に向いています。",
      "training-instructor": "警備の経験を活かして、新しい警備員を育てます。人に教えることが好きな人に向いています。",
      "administration": "勤怠・給与・採用などで、現場の警備員を支えます。日勤で働きたい人に向いています。",
    },
  },

  qualifications: {
    eyebrow: "QUALIFICATIONS",
    title: "資格取得支援",
    description: `${P.siteName}の資格取得支援制度。施設警備・交通誘導・雑踏警備の検定、警備員指導教育責任者などの取得を、費用の負担と手当で支えます。`,
    lead: "警備の仕事は、資格を取るほど任される仕事が広がります。\n費用の負担と手当で、資格の取得を支えます。",
    supportTitle: "支援の内容",
    support: [
      { icon: "💴", title: "受講費用は会社が負担", text: "検定の講習・受験にかかる費用は、会社が負担します（会社が指定する資格）。" },
      { icon: "📈", title: "資格手当", text: "取得した資格に応じて、毎月の資格手当が付きます。" },
      { icon: "📚", title: "勉強会・模擬試験", text: "教育担当による勉強会と模擬試験で、合格までを支えます。" },
      { icon: "🗓️", title: "勤務の調整", text: "講習の日は勤務をお休みにするなど、シフトを調整します。" },
    ],
    listTitle: "取得を支援している主な資格",
    allowance: "資格手当の対象",
    items: [
      { name: "施設警備業務検定（1級・2級）", text: "施設警備の専門的な知識と技能を証明する、警備業法に基づく国家資格です。", allowance: true },
      { name: "交通誘導警備業務検定（1級・2級）", text: "高速道路や、都道府県公安委員会が指定する路線での工事では、合格者の配置が法令で求められます。", allowance: true },
      { name: "雑踏警備業務検定（1級・2級）", text: "祭りや花火大会など、人が集まる場所での事故を防ぐための国家資格です。", allowance: true },
      { name: "警備員指導教育責任者", text: "警備員の教育を担う資格です。営業所ごと、警備業務の区分ごとに選任が必要です。", allowance: true },
      { name: "防災センター要員", text: "自治体によっては、条例で防災センターの勤務者に講習の修了が求められます。", allowance: false },
      { name: "上級救命講習", text: "消防署などで受けられる、心肺蘇生や AED の使い方の講習です。", allowance: false },
    ],
    howTitle: "検定の取り方",
    how: [
      "登録講習機関の講習を受けて、修了考査に合格する",
      "都道府県公安委員会が行う直接検定に合格する",
    ],
    howNote: "当社では、主に講習で取得します。",
    pathTitle: "キャリアの例",
    path: [
      { title: "入社・新任教育", text: "法定の新任教育で、警備の基本を学びます" },
      { title: "現場で経験を積む", text: "先輩と一緒に現場に入り、仕事を覚えます" },
      { title: "2級の検定を取る", text: "担当業務の検定を取り、資格手当が付きます" },
      { title: "1級・指導教育責任者", text: "現場をまとめる立場へ" },
      { title: "隊長・教育担当へ", text: "現場の責任者や、教育の担当として活躍します" },
    ],
    note: "制度・金額は架空のサンプルです。",
    toJobs: "募集職種を見る",
    toSalary: "給与の目安を計算する",
  },
};
