/**
 * トップページの文言（英語）。キーは ../ja/home.js とそろえる。
 */
import P from "../company-profile";

export default {
  title: `${P.siteName} | Facility, Patrol & Event Security`,
  description: `${P.siteName} is a security company providing facility, patrol, safety, traffic control, crowd control and parking lot security. Trained guards keep facilities, roads and events safe 24/7.`,

  hero: {
    eyebrow: "SECURITY SERVICES",
    titleLine1: "Keeping people and cities safe,",
    titleAccent: "24 hours a day",
    lead: "From facilities and roads to events and parking lots.\nTrained guards protect the safety and peace of mind of every site.",
    primaryButton: "Our services",
    secondaryButton: "Contact us",
  },

  services: {
    eyebrow: "SECURITY SERVICES",
    title: "Our Services",
    sub: "Six security services that keep every site safe",
  },

  achievements: {
    title: "Our Track Record",
    sub: "Keeping a wide range of sites safe and secure",
    carouselLabel: "Case study slider",
    carouselRole: "carousel",
    prev: "Previous case",
    next: "Next case",
    dot: "Case",
    stats: [
      { id: "sites", value: "480", unit: "+", label: "Contracted sites" },
      { id: "guards", value: "420", unit: "", label: "Security guards" },
      { id: "satisfaction", value: "98", unit: "%", label: "Customer satisfaction" },
      { id: "years", value: "30", unit: " yrs", label: "In business" },
    ],
  },

  columns: {
    heading: "Columns",
    more: "View all columns",
  },

  control: {
    eyebrow: "CONTROL CENTER",
    title: "Our control center watches over every site, 24/7",
    lead: "Connected to guards at every site, our control center checks the situation day and night and gives instructions the moment something goes wrong.",
    clock: "Current time (JST)",
    status: "Normal operation",
    stats: [
      { id: "sites", label: "Active sites", unit: "" },
      { id: "guards", label: "Guards on duty", unit: "" },
      { id: "reports", label: "Reports today", unit: "" },
      { id: "response", label: "Avg. response time", unit: " sec" },
    ],
    logTitle: "Latest reports",
    logs: ["{site}: patrol completed, all clear", "{site}: scheduled check-in received", "{site}: lock check completed", "{site}: shift handover completed", "{site}: access log received"],
    sites: ["Mall A", "Office B", "Warehouse C", "Worksite D", "Parking E", "Hospital F", "Factory G", "Venue H"],
    note: "* For illustration only. Figures and reports do not reflect actual operations.",
    more: "About our control center",
    // リンク先の記事を news-archive に移したため、リンクを外している（"" だとリンクは表示されない）。
    // 戻すときは、記事を news/ に戻してから下の行を有効にする。
    // moreLink: "/news/2025-07-01-control-center",
    moreLink: "",
  },

  tools: {
    eyebrow: "TOOLS",
    title: "Helpful Tools",
    sub: "Check estimated costs and the right service for your site before you ask",
    items: [
      { to: "/estimate", feature: "estimate", icon: "🧮", title: "Cost Estimator", text: "Estimate costs from guards, shifts and days" },
      { to: "/diagnosis", feature: "diagnosis", icon: "🧭", title: "Security Plan Finder", text: "Four questions to find the right service" },
      { to: "/areas", feature: "areas", icon: "🗾", title: "Service Areas", text: "Check the areas we cover on the map" },
      { to: "/downloads", feature: "downloads", icon: "📄", title: "Downloads", text: "Print or save our brochure as a PDF" },
    ],
  },
};
