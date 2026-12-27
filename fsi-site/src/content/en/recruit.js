/**
 * 採用情報ページの文言（英語）。キーは ../ja/recruit.js とそろえる。
 * 募集職種は ./recruit/jobs.js、社員インタビューは ./recruit/interviews.js（日本語版と slug・順番をそろえる）。
 */
import P from "../company-profile";
import { visible, unique } from "../listUtils";
import JOBS from "./recruit/jobs";
import INTERVIEWS from "./recruit/interviews";

const jobItems = visible(JOBS);
const interviewItems = visible(INTERVIEWS);

export default {
  title: "Careers",
  description: `Careers at ${P.legalName.en}: facility, patrol and traffic control security guards (mainly part-time, daily pay), employee interviews and the selection process.`,

  hero: {
    eyebrow: "RECRUIT",
    title: "Join us in\nprotecting people's safety",
    lead: `Even with no experience, training and support for qualifications will make you a full-fledged guard.\n${P.shortName.en} welcomes everyone who takes pride in keeping others safe.`,
    button: "Apply now",
  },

  stats: {
    eyebrow: "WORK ENVIRONMENT",
    title: "Our Workplace in Numbers",
    items: [
      { value: "420", suffix: "", label: "Guards and staff" },
      { value: "22", suffix: "%", label: "Women among guards" },
      // { value: "86", suffix: "%", label: "Paid leave usage" },   // 方針により載せない
      { value: "100", suffix: "%", label: "Initial training completion" },
    ],
  },

  values: {
    eyebrow: "OUR VALUES",
    title: "Who We Are Looking For",
    items: [
      { icon: "🛡️", title: "Responsible people", text: "We protect people's safety. We value people who follow procedures and see things through." },
      { icon: "🤝", title: "Caring people", text: "We welcome people who treat customers, visitors and colleagues with courtesy and care." },
      { icon: "📚", title: "Lifelong learners", text: "We value the drive to keep improving knowledge and skills through qualifications and training." },
    ],
  },

  jobs: {
    eyebrow: "POSITIONS",
    title: "Open Positions",
    filters: {
      categoryLabel: "Job type",
      typeLabel: "Hiring type",
      all: "All",
      categories: unique(jobItems.map((j) => j.category)),
      types: unique(jobItems.flatMap((j) => j.types)),
    },
    countSuffix: "positions",
    noMatch: "No positions match your filters.",
    none: "There are no open positions at the moment.",
    apply: "Details & apply →",
    detail: {
      back: "← Back to open positions",
      overview: "Job details",
      responsibilities: "Responsibilities",
      requirements: "Requirements",
      preferred: "Preferred qualifications",
      conditions: "Conditions",
      employmentType: "Employment type",
      location: "Location",
      salary: "Salary",
      // Pay is daily (no annual or monthly figures are shown).
      payFormat: (min, max) => `JPY ${min.toLocaleString("en-US")} - ${max.toLocaleString("en-US")} per day (based on experience and qualifications)`,
      workStyle: "Hours and work style",
      hiringType: "Hiring type",
      datePosted: "Posted",
      applyTitle: "Apply for this position",
      applyText: "Please send the position, your name and contact details to the email address on our contact page.",
      applyButton: "How to apply",
      otherJobs: "Other open positions",
      notFound: "This position is closed, or the URL is incorrect.",
      employmentTypes: { FULL_TIME: "Full-time", PART_TIME: "Part-time", CONTRACTOR: "Contract", INTERN: "Internship" },
      dayFlow: "A day in this job",
      dayFlowNote: "An example schedule. It varies by site and shift pattern.",
      applyMailText: "Choose the position and your preferences to create a draft application email.",
      applyMailButton: "Create an application email",
      salaryLink: "Estimate the pay",
    },
    // Rows shown in every job's "Conditions" table. Same order and count as the Japanese file.
    // 有給休暇・育児・介護休業、昇給は、方針により載せない（日本語版と同じ。もとの行はコメントアウト）
    commonConditions: [
      { label: "Days off", value: "Shift-based" },
      // { label: "Days off", value: "Shift-based (110+ days off per year) / paid leave / childcare and nursing leave" },
      { label: "Bonus", value: "Yes (depending on performance)" },
      // { label: "Raises and bonuses", value: "Annual raise / bonus depending on performance" },
      { label: "Benefits", value: "Full social insurance / uniform and equipment provided / qualification support / night and qualification allowances" },
      { label: "Commuting", value: "Fully paid (with a cap)" },
      { label: "Probation", value: "3 months (no change in conditions)" },
    ],

    // Work location (vague, since it depends on the site). Same region as the Japanese file.
    workLocation: {
      text: "Sakai, Osaka and surrounding areas (varies by site)",
      region: "Osaka",
    },
    items: jobItems,
  },

  interviews: {
    eyebrow: "PEOPLE",
    title: "Employee Interviews",
    sub: "We asked our people what makes their work rewarding.",
    more: "Read more",
    close: "Close",
    items: interviewItems,
  },

  benefits: {
    eyebrow: "BENEFITS",
    title: "Benefits & Programs",
    items: [
      { icon: "🏥", title: "Full social insurance" },
      { icon: "🌙", title: "Night and qualification allowances" },
      { icon: "📈", title: "Qualification support" },
      { icon: "👔", title: "Uniform and equipment provided" },
      { icon: "🌴", title: "110+ days off per year" },
      // { icon: "👶", title: "Childcare & nursing leave" },   // 方針により載せない
      { icon: "🎓", title: "Initial and ongoing training" },
      { icon: "🏠", title: "Dormitory and housing (some sites)" },
    ],
  },

  flow: {
    eyebrow: "FLOW",
    title: "Selection Process",
    note: "It usually takes two to four weeks from application to offer.",
    items: [
      { step: "01", title: "Apply", desc: "Contact us with your details", duration: "Anytime" },
      { step: "02", title: "Document screening", desc: "We review your resume", duration: "About 1 week" },
      { step: "03", title: "Interviews (1-2)", desc: "Meet site managers and HR. Site visits available", duration: "About 1-2 weeks" },
      { step: "04", title: "Offer & initial training", desc: "After joining, you complete the legally required initial training before being assigned to a site", duration: "After joining" },
    ],
  },

  tools: {
    eyebrow: "CAREER TOOLS",
    title: "Before you apply",
    items: [
      { to: "/recruit/diagnosis", icon: "🧭", title: "Career Match", text: "Four questions to find the position that suits you" },
      { to: "/recruit/salary", icon: "💴", title: "Salary Simulator", text: "Estimate one month's pay from day and night shifts" },
      { to: "/recruit/qualifications", icon: "🎓", title: "Certification Support", text: "We cover costs and pay allowances for certifications" },
      { to: "/recruit/apply", icon: "✉️", title: "Application Email", text: "Create an application email in a few clicks" },
    ],
  },

  cta: {
    title: "Put your strengths to work on the front line.",
    text: "Feel free to apply.",
    faqText: " You can also check our frequently asked questions.",
    button: "Apply now",
    faq: "View FAQ",
  },
};
