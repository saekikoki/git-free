/**
 * 警備の用語集の文言（英語）。キー・slug は ../ja/glossary.js とそろえること。
 */
import P from "../company-profile";

export default {
  eyebrow: "GLOSSARY",
  title: "Security Glossary",
  description: `Japanese security terms in plain language: the Security Business Act, Type 1 and 2 security, guard certification and more.`,
  lead: "Plain-language explanations of terms worth knowing when you request security or start working as a guard in Japan.",
  filterLabel: "Filter terms",
  filterPlaceholder: "Type a term (e.g. certification)",
  noMatch: "No matching terms.",
  count: (n) => `${n} terms`,
  labels: {
    related: "Related terms",
    services: "Related services",
    back: "← Back to the glossary",
    note: "These are summaries of the law. Please check the original legislation or the competent authorities for exact details.",
  },

  items: [
    {
      slug: "security-business-act",
      term: "Security Business Act",
      reading: "",
      short: "The Japanese law that sets the rules for running a security business and for guard training and certification.",
      body: [
        "The Security Business Act was enacted in 1972 to ensure that security work is carried out properly. It covers certification of security businesses, who may not work as a guard, guard training, and rules on uniforms and protective equipment.",
        "To run a security business, a company must be certified by the prefectural public safety commission. Certified companies must register each office and train their guards as the law requires.",
        `${P.siteName} is also certified by the public safety commission (the certification number is on the company page).`,
      ],
      services: [],
      terms: ["type-1-security", "type-2-security", "statutory-training", "guard-certification"],
    },
    {
      slug: "type-1-security",
      term: "Type 1 security (facilities)",
      reading: "",
      short: "Security that prevents theft and other incidents at offices, homes, parking lots, amusement parks and other facilities.",
      body: [
        "The Security Business Act divides security work into four types. Type 1 covers watching for and preventing theft and other incidents at facilities such as offices, homes, entertainment venues, parking lots and amusement parks.",
        "On-site facility security, patrols of several facilities, safety security such as bag checks, airport security and alarm-based security all fall under Type 1.",
      ],
      services: ["facility-security", "patrol-security", "safety-security"],
      terms: ["type-2-security", "disaster-prevention-center", "bag-check"],
    },
    {
      slug: "type-2-security",
      term: "Type 2 security (traffic & crowds)",
      reading: "",
      short: "Security that prevents accidents where people and vehicles crowd, such as construction sites and events.",
      body: [
        "Type 2 covers watching for and preventing injuries and other accidents in places crowded with people or vehicles, or where passage is dangerous.",
        "Traffic control at construction sites and parking lots and crowd control at festivals and fireworks displays fall under Type 2.",
      ],
      services: ["traffic-security", "crowd-security", "parking-security"],
      terms: ["assignment-standard", "guard-certification"],
    },
    {
      slug: "type-3-security",
      term: "Type 3 security (transport)",
      reading: "",
      short: "Security that prevents theft and other incidents involving cash, precious metals or artworks in transit.",
      body: [
        "Type 3 covers watching for and preventing theft and other incidents involving cash, precious metals, artworks, nuclear materials and similar items in transit, such as cash-in-transit services.",
        `${P.siteName} does not provide Type 3 security.`,
      ],
      services: [],
      terms: ["type-1-security", "type-4-security"],
    },
    {
      slug: "type-4-security",
      term: "Type 4 security (bodyguards)",
      reading: "",
      short: "Security that watches for and prevents physical harm to a person.",
      body: [
        "Type 4 covers watching for and preventing physical harm to a person from close by, commonly known as bodyguard work.",
        `${P.siteName} does not provide Type 4 security.`,
      ],
      services: [],
      terms: ["type-1-security", "type-3-security"],
    },
    {
      slug: "guard-certification",
      term: "Security guard certification",
      reading: "",
      short: "A national certification of a guard's knowledge and skills, with Grade 1 and Grade 2 for each type of work.",
      body: [
        "Security guard certification is a national qualification under the Security Business Act. There are six types: facility security, traffic control, crowd control, airport security, valuables transport and transport of nuclear and other hazardous materials, each with Grade 1 and Grade 2.",
        "You can obtain it by completing a course at a registered training institution and passing the final test, or by passing the direct examination held by the prefectural public safety commission.",
        "At some sites, the law requires certified guards to be assigned (assignment standards).",
      ],
      services: ["facility-security", "traffic-security", "crowd-security"],
      terms: ["assignment-standard", "chief-security-instructor"],
    },
    {
      slug: "assignment-standard",
      term: "Certified guard assignment rules",
      reading: "",
      short: "The rule that certified guards must be assigned to certain sites.",
      body: [
        "Some security work has such serious consequences if an accident happens that certified guards must be assigned.",
        "For example, traffic control on expressways and on roads designated by the prefectural public safety commission requires guards certified in traffic control. Designations differ by prefecture, so we check them for each site.",
      ],
      services: ["traffic-security"],
      terms: ["guard-certification", "type-2-security"],
    },
    {
      slug: "chief-security-instructor",
      term: "Guard Training Manager",
      reading: "",
      short: "The person responsible for planning and delivering guard training. One must be appointed for each office.",
      body: [
        "A security guard training manager plans and delivers training for guards. Security companies must appoint one for each office and for each type of security work (Types 1 to 4).",
        "To qualify, a person completes a course held by the prefectural public safety commission, passes the final test and receives a certificate.",
      ],
      services: [],
      terms: ["statutory-training", "security-business-act"],
    },
    {
      slug: "statutory-training",
      term: "Statutory guard training",
      reading: "",
      short: "Training that security companies must give guards, with hours and content set by law.",
      body: [
        "Security companies must provide guards with training of the hours and content set by law.",
        "People becoming guards receive new-guard training before they start work. Working guards receive in-service training every fiscal year to keep their knowledge and skills up to date.",
        `In addition to statutory training, ${P.siteName} provides site-specific training for each assignment.`,
      ],
      services: [],
      terms: ["chief-security-instructor", "security-business-act"],
    },
    {
      slug: "disaster-prevention-center",
      term: "Disaster prevention center",
      reading: "",
      short: "A control room in a large building that monitors and operates fire safety equipment and security cameras.",
      body: [
        "A disaster prevention center is a room in a large building or commercial facility where fire alarms, sprinklers, security cameras and other equipment are monitored and operated in one place. When something goes wrong, announcements and reports to the authorities are made from here.",
        "In Tokyo and elsewhere, local ordinances require control-room staff to complete a course. In facility security, guards often handle control-room operations.",
      ],
      services: ["facility-security"],
      terms: ["type-1-security"],
    },
    {
      slug: "bag-check",
      term: "Bag check",
      reading: "",
      short: "Checking at the entrance of an event or facility that no dangerous or prohibited items are brought in.",
      body: [
        "A bag check is safety security work at the entrance of an event venue or important facility, checking visitors' bags for dangerous or prohibited items.",
        "Security guards do not have special powers like police officers, so bag checks are carried out with visitors' cooperation. We announce the checks in advance and design the number of lanes to keep waiting times short.",
      ],
      services: ["safety-security", "crowd-security"],
      terms: ["type-1-security"],
    },
  ],
};
