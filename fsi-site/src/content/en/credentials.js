/**
 * 認定・資格・保険のページの文言（英語）。キーは ../ja/credentials.js とそろえること。
 */
import P from "../company-profile";

export default {
  eyebrow: "CREDENTIALS",
  title: "Credentials & Insurance",
  description: `${P.legalName.en}'s security business certification, number of qualified staff, insurance coverage and memberships.`,
  lead: "So that you can request our services with confidence, we publish our certifications, qualifications and insurance.",
  asOf: "As of April 1, 2025 (sample)",

  licenseTitle: "Security business certification",
  licenseText: "Under the Security Business Act, a security business must be certified by the prefectural public safety commission.",
  officesTitle: "Offices",
  offices: [
    { name: "Head office & control center", address: "Chiyoda-ku, Tokyo (sample)" },
    { name: "Yokohama office", address: "Nishi-ku, Yokohama, Kanagawa (sample)" },
    { name: "Saitama office", address: "Omiya-ku, Saitama (sample)" },
    { name: "Chiba office", address: "Chuo-ku, Chiba (sample)" },
  ],

  staffTitle: "Qualified staff",
  staffNote: "People holding more than one qualification are counted for each.",
  staffHead: { name: "Qualification", count: "Staff" },
  staff: [
    { name: "Facility Security Certification, Grade 1", count: 12 },
    { name: "Facility Security Certification, Grade 2", count: 48 },
    { name: "Traffic Control Security Certification, Grade 1", count: 15 },
    { name: "Traffic Control Security Certification, Grade 2", count: 62 },
    { name: "Crowd Control Security Certification, Grade 1", count: 6 },
    { name: "Crowd Control Security Certification, Grade 2", count: 30 },
    { name: "Security Guard Training Manager", count: 14 },
    { name: "Disaster Prevention Center Staff", count: 85 },
    { name: "Advanced Life-Saving Course", count: 120 },
  ],
  countUnit: "",

  insuranceTitle: "Insurance",
  insurance: [
    { name: "Security business liability insurance", text: "Covers injury or damage to clients or third parties caused by an accident during security work.", limit: "Up to 500 million yen per accident, bodily injury and property damage (sample)" },
    { name: "Bailee's liability insurance", text: "Covers loss of or damage to keys and items entrusted to us.", limit: "Up to 10 million yen per accident (sample)" },
    { name: "Supplementary workers' accident insurance", text: "Adds to statutory workers' accident insurance if a guard is injured at work.", limit: "—" },
  ],
  insuranceHead: { name: "Insurance", text: "Coverage", limit: "Limit" },

  otherTitle: "Certifications & memberships",
  others: [
    { name: "ISO 9001 quality management certification (sample)", text: "Our system for maintaining security quality is certified by a third party." },
    { name: "Member of the prefectural security business association (sample)", text: "We take part in training and information exchange through the local association." },
  ],

  educationTitle: "Training system",
  educationText: "In addition to statutory new-guard and in-service training, we provide site-specific training for each assignment. See Certification Support under Careers for how we help guards get certified.",
  toQualifications: "Certification support",
  toCompany: "Company overview",
};
