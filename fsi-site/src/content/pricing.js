/**
 * pricing.js - 料金シミュレーターと給与シミュレーターの単価（★ 公開前に、実際の金額に書き換えるファイル）
 *
 * 日本語・英語のページで共通の数字だけを置いている（画面の文言は ja/tools.js・ja/careers.js）。
 * 金額はすべて円・税抜。現在の値は架空のサンプルです。
 *
 * ここを書き換えると、次のページの計算に反映される。
 *   - /estimate/        … 警備料金の概算シミュレーター（ESTIMATE）
 *   - /recruit/salary/  … 給与シミュレーター（PAY）
 */

export const ESTIMATE = {
  // 消費税率
  taxRate: 0.1,
  // 深夜（22時〜翌5時）の時間の割増率（1.25 = 25%増し）
  nightRate: 1.25,
  // 土日祝日の割増率（1.1 = 10%増し）
  holidayRate: 1.1,
  // 検定合格警備員を配置するときの加算（1人1日あたり）
  qualifiedPerDay: 3000,
  // 最大値（入力できる上限）
  maxGuards: 50,
  maxDays: 31,
  maxVisits: 12,

  // 勤務の時間帯。hours = 1日の時間数、night = そのうち深夜（22時〜翌5時）の時間数
  slots: {
    day: { hours: 8, night: 0 },    // 日勤（例: 8:00〜17:00）
    half: { hours: 4, night: 0 },   // 半日（4時間）
    night: { hours: 8, night: 7 },  // 夜勤（例: 22:00〜翌7:00）
    full: { hours: 24, night: 7 },  // 24時間勤務
  },

  // 警備の種類ごとの単価。キーは事業内容の slug（src/content/ja/services.js）と同じにする
  //   unit: "hour"  … 警備員1人1時間あたりの単価（price）× 時間 × 人数 × 日数
  //   unit: "visit" … 巡回1回あたりの単価（price）× 回数 × 日数
  //   slots     … 選べる時間帯（上の slots のキー）
  //   qualified … 「検定合格警備員を配置する」を選べるか
  services: {
    "facility-security": { unit: "hour", price: 2800, slots: ["day", "half", "night", "full"], qualified: true },
    "patrol-security": { unit: "visit", price: 3500 },
    "safety-security": { unit: "hour", price: 3000, slots: ["day", "half"], qualified: true },
    "traffic-security": { unit: "hour", price: 2500, slots: ["day", "half", "night"], qualified: true },
    "crowd-security": { unit: "hour", price: 2800, slots: ["day", "half", "night"], qualified: true },
    "parking-security": { unit: "hour", price: 2500, slots: ["day", "half"], qualified: false },
  },
};

export const PAY = {
  // 1回の勤務あたりの給与（基本給＋深夜手当などを含めた目安）
  shifts: {
    day: 11000,    // 日勤（8時間）
    night: 14500,  // 夜勤（8時間・深夜手当込み）
    full: 24000,   // 24時間勤務（仮眠・休憩を含む）
  },
  // 月の手当（キーは ja/careers.js の salary.allowances の id と同じにする）
  allowances: {
    qualification: 5000,  // 検定資格手当（1資格あたり）
    leader: 10000,        // 隊長手当
    family: 8000,         // 家族手当
  },
  // 検定資格手当の対象にできる資格の数の上限
  maxQualifications: 3,
  // 1か月に入力できる勤務回数の上限（日勤・夜勤・24時間の合計）
  maxShifts: 26,
  // 月の勤務回数がこれを超えたら「多すぎる」と表示する（24時間勤務は2回分として数える）
  warnShifts: 23,
};

/** 金額の表示（例: 123,456円 / JPY 123,456） */
export function formatYen(value, lang) {
  const n = Math.round(value).toLocaleString("ja-JP");
  return lang === "en" ? `JPY ${n}` : `${n}円`;
}
