/**
 * ★ 募集職種の一覧（英語）。slug は ../../ja/recruit/jobs.js と同じにする（ビルド時に自動で照合される）。
 * 項目の説明・職種を足す手順は日本語版のファイルの冒頭にある。
 * category と types は英語の名前で書く（絞り込みボタンは、ここに書いた名前から自動で作られる）。
 * 日本語版で hidden: true にした職種は、英語版も hidden: true にする。
 * dailyPay・payText・location・conditions も日本語版と同じように書く（金額は同じ数字。conditions は同じ順番・同じ件数）。
 * ★ このサイトは日給制。年収・月給（annual / monthly salary）は書かない。
 */
export default [
  {
    slug: "facility-guard",
    category: "Guards",
    title: "Facility Security Guard (On-site)",
    types: ["No experience needed", "Experienced"],
    desc: "Stationed at buildings, shopping centers and hospitals: entry control, patrols and control center duties.",
    employmentType: "PART_TIME",
    dailyPay: { min: 10000, max: 14000 },
    datePosted: "2025-07-01",
    workStyle: "Shift work (day, night or 24-hour shifts depending on the site) / 8-10 days off per month",
    responsibilities: [
      "Reception and entry/exit control at facility entrances",
      "Patrols inside and outside, checking locks, fire hazards and equipment",
      "Monitoring at the control center and first response in emergencies",
    ],
    requirements: ["Not disqualified under the Security Business Act", "Courteous and able to work in a team"],
    preferred: ["Facility security qualifications", "Customer service or reception experience", "Disaster-prevention center or fire prevention qualifications"],
    dayFlow: [
      { time: "8:30", title: "Start and handover", text: "Receive notes on the previous night from the night-shift guard." },
      { time: "9:00", title: "Reception and access control", text: "Greet visitors and check entry passes." },
      { time: "11:00", title: "Building patrol", text: "Check locks, fire hazards and equipment along a set route." },
      { time: "12:00", title: "Break", text: "Take breaks in turns." },
      { time: "14:00", title: "Control room duties", text: "Monitor security cameras and fire panels and respond to alarms." },
      { time: "17:00", title: "Daily report and handover", text: "Record the day's events and hand over to the night shift." },
    ],
  },
  {
    slug: "patrol-guard",
    category: "Guards",
    title: "Patrol Security Guard",
    types: ["No experience needed", "Experienced"],
    desc: "Patrol multiple sites by car, checking locks and abnormalities.",
    employmentType: "PART_TIME",
    dailyPay: { min: 12000, max: 16000 },
    datePosted: "2025-07-01",
    workStyle: "Shift work centered on nights / 8-10 days off per month / company vehicle provided",
    conditions: [{ label: "Night allowance", value: "Work between 10 pm and 5 am earns a 25% late-night premium on the daily pay" }],
    responsibilities: [
      "Patrol sites on set routes and times",
      "Check locks and unlock/lock, and check for abnormalities",
      "First response and report writing when something is wrong",
    ],
    requirements: ["Standard driver's license (automatic transmission is fine)", "Not disqualified under the Security Business Act"],
    preferred: ["Night work experience", "Security or crime-prevention work experience"],
    dayFlow: [
      { time: "21:00", title: "Start and vehicle check", text: "Check the vehicle and radio and confirm the night's route." },
      { time: "22:00", title: "First round", text: "Visit each facility and check locks, fire hazards and intruders." },
      { time: "0:00", title: "Check-in with control", text: "Report the results and receive the next instructions." },
      { time: "2:00", title: "Break and rest", text: "Take breaks and rest at set times, in turns." },
      { time: "4:00", title: "Second round", text: "Check the facilities again before dawn." },
      { time: "7:00", title: "Report and finish", text: "Complete the report with photos and finish the shift." },
    ],
  },
  {
    slug: "traffic-crowd-guard",
    category: "Guards",
    title: "Traffic & Crowd Control Guard",
    types: ["No experience needed", "Experienced"],
    desc: "Guide vehicles, pedestrians and visitors safely at construction sites and event venues.",
    employmentType: "PART_TIME",
    dailyPay: { min: 10000, max: 15000 },
    datePosted: "2025-07-01",
    workStyle: "Shifts by site (mainly daytime; night work and event days vary) / 8-10 days off per month",
    responsibilities: [
      "Guide vehicles and pedestrians at construction sites",
      "Manage the flow of people at festivals, fireworks displays and concerts",
      "Handle lost children and sick visitors and contact headquarters",
    ],
    requirements: ["Not disqualified under the Security Business Act", "Able to work outdoors"],
    preferred: ["Traffic and crowd control qualifications", "Event staff experience"],
    dayFlow: [
      { time: "7:30", title: "Gather on site and briefing", text: "Confirm the work, guiding positions and signals." },
      { time: "8:00", title: "Start traffic control", text: "Safely guide construction vehicles and pedestrians." },
      { time: "10:00", title: "Breaks in turns", text: "Rotate with colleagues and drink water regularly." },
      { time: "12:00", title: "Lunch break", text: "Break together with the construction lunch break." },
      { time: "13:00", title: "Afternoon guidance", text: "Adjust positions as traffic changes." },
      { time: "17:00", title: "Clear up and report", text: "Put away traffic cones and report on the day." },
    ],
  },

  // ============================================================
  // ▼ 下の3職種は、今は募集していないのでコメントアウト中（日本語版と同じ）。
  //   戻すときは、下の「/*」の行と、いちばん下の「*/」の行を消す。日本語版も一緒に戻すこと。
  // ============================================================
  /*
  {
    slug: "control-center-operator",
    category: "Control & Training",
    title: "Control Center Operator",
    types: ["Experienced"],
    desc: "At the 24-hour control center, receive reports from sites and give instructions in emergencies.",
    employmentType: "FULL_TIME",
    dailyPay: { min: 11000, max: 15000 },
    datePosted: "2025-07-01",
    workStyle: "Shift work (day and night) / 8-10 days off per month / based at the head office control center",
    responsibilities: [
      "Receive and record reports from guards at each site",
      "Instruct guards and contact authorities when an alarm sounds",
      "Assist with shift and placement coordination",
    ],
    requirements: ["Basic PC skills (documents and email)", "Able to communicate accurately and calmly"],
    preferred: ["Experience in security, disaster prevention or call centers", "Experience using radios"],
    dayFlow: [
      { time: "8:45", title: "Handover", text: "Receive the night's events and open cases from the night operator." },
      { time: "9:00", title: "Scheduled check-ins", text: "Receive and record check-ins from guards at each site." },
      { time: "12:00", title: "Break", text: "Take breaks in turns so the center is always staffed." },
      { time: "13:00", title: "Shift coordination", text: "Arrange replacement guards when a site is short-staffed." },
      { time: "15:00", title: "Alarm response drill", text: "Review the dispatch procedure for alarms as a team." },
      { time: "17:30", title: "Records and handover", text: "Organize the day's records and hand over to the night operator." },
    ],
  },
  {
    slug: "training-instructor",
    category: "Control & Training",
    title: "Trainer (Security Guard Training Manager)",
    types: ["Experienced"],
    desc: "Plan and deliver initial and ongoing training for guards.",
    employmentType: "FULL_TIME",
    dailyPay: { min: 13000, max: 19000 },
    datePosted: "2025-07-01",
    workStyle: "Mainly daytime (some weekends depending on the training schedule) / 8-10 days off per month",
    responsibilities: [
      "Plan and teach initial and ongoing training",
      "Visit sites to coach and evaluate guards",
      "Manage training records",
    ],
    requirements: ["Security guard training manager qualification (or willingness to obtain it)", "Enjoys teaching others"],
    preferred: ["3+ years of practical security experience", "Experience in training or education"],
    dayFlow: [
      { time: "9:00", title: "Start and preparation", text: "Prepare materials and equipment for practical training." },
      { time: "10:00", title: "New-guard training lecture", text: "Teach the Security Business Act and the basics of the job." },
      { time: "12:00", title: "Break", text: "" },
      { time: "13:00", title: "Practical training", text: "Practice guiding signals and radio use." },
      { time: "15:00", title: "On-site coaching", text: "Visit sites, observe guards and give advice." },
      { time: "17:00", title: "Training records", text: "Compile training records as required by law." },
    ],
  },
  {
    slug: "administration",
    category: "Administration",
    title: "General Affairs, HR & Accounting",
    types: ["Experienced"],
    desc: "Administration supporting security operations: attendance, payroll, recruiting and contracts.",
    employmentType: "FULL_TIME",
    dailyPay: { min: 11000, max: 15000 },
    datePosted: "2025-07-01",
    workStyle: "Daytime on weekdays / 8-10 days off per month / based at the head office",
    responsibilities: ["Attendance management and payroll for guards", "Recruiting administration and onboarding", "Manage contracts and invoices"],
    requirements: ["2+ years of experience in general affairs, HR or accounting", "Basic PC skills such as spreadsheets"],
    preferred: ["Back-office experience in security or service industries", "Knowledge of social insurance and labor management"],
    dayFlow: [
      { time: "9:00", title: "Start and email", text: "Check messages from sites and business partners." },
      { time: "9:30", title: "Attendance check", text: "Check and total the guards' work records." },
      { time: "12:00", title: "Break", text: "" },
      { time: "13:00", title: "Recruiting administration", text: "Schedule interviews and handle onboarding." },
      { time: "15:00", title: "Contracts and invoices", text: "Review client contracts and monthly invoices." },
      { time: "17:30", title: "Finish", text: "" },
    ],
  },
  */
  // ▲ コメントアウトはここまで
];
