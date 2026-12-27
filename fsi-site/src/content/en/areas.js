/**
 * 対応エリアの文言（英語）。キー・slug・pref は ../ja/areas.js とそろえること。
 */
import P from "../company-profile";

export default {
  eyebrow: "SERVICE AREAS",
  title: "Service Areas",
  description: `${P.siteName} service areas: facility security, patrol, traffic control and crowd control in Sakai, Osaka and the surrounding areas.`,
  lead: "We provide security services in Sakai, Osaka and the surrounding areas.",
  mapTitle: "Map of service areas",
  mapHint: "Select a colored area to open its page.",
  legend: {
    page: "Service area",
    partial: "Available on request",
    none: "Not covered",
  },
  listTitle: "Browse by area",
  partial: [],
  partialTitle: "Available on request",
  partialText: "Other parts of Osaka Prefecture and nearby prefectures may be covered depending on the location and type of work. Please feel free to ask.",
  more: "View area details",

  labels: {
    office: "Responsible office",
    cities: "Main areas covered",
    services: "Available services",
    response: "Emergency response",
    features: "About this area",
    cases: "Our work in this area",
    faq: "FAQ",
    others: "Other service areas",
    ctaTitle: (name) => `Contact us about security in ${name}`,
    ctaText: "Site visits and quotes are free of charge.",
    ctaEstimate: "Estimate the cost",
    ctaContact: "Contact us",
  },

  items: [
    {
      slug: "sakai",
      pref: 27,
      name: "Sakai",
      title: "Security Services in Sakai and Nearby",
      summary: "Centered on Sakai, home to our head office, and its neighbors. From commercial facilities and factories to traffic control at road works.",
      lead: "In Sakai, Osaka, home to our head office, and the surrounding areas, we cover facility security for commercial and office buildings, patrols of factories and warehouses along the coast, traffic control at road works, and crowd control at festivals and events.",
      office: { name: "Head office & control center", address: "Sakai-ku, Sakai, Osaka (sample)" },
      cities: [
        "Sakai (all 7 wards)",
        "Takaishi, Izumi and Izumiotsu",
        "Osakasayama, Matsubara and Habikino",
        "Southern Osaka City (Suminoe, Sumiyoshi, etc.)",
        "Other parts of Osaka Prefecture (on request)",
      ],
      services: ["facility-security", "patrol-security", "safety-security", "traffic-security", "crowd-security", "parking-security"],
      response: "Our control center in Sakai dispatches the nearest patrol guard. Within Sakai, arrival takes about 30 minutes (sample).",
      features: [
        "The coastal area has many factories and warehouses, so most requests are for patrols that cover several sites left unattended at night and on holidays. We check locks and send reports with photos.",
        "With road works on main roads, large retail parking lots, and local festivals and events, we plan traffic control and crowd control together, starting from meetings with the local police and fire department.",
      ],
      cases: ["road-construction-traffic", "factory-night-patrol"],
      faq: [
        { q: "Do you cover areas outside Sakai?", a: "Yes. We cover neighboring cities such as Takaishi, Izumi and Osakasayama. Other areas depend on the location and type of work, so please contact us." },
        { q: "Can I request one-day security?", a: "Yes. We accept one-day requests for events and construction. Please contact us as soon as the date is set." },
      ],
    },
  ],
};
