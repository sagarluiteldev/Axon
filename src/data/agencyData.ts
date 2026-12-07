export interface SolutionItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  metric: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  cardHeadline: string;
  cardCaption: string;
  mediaKey: string;
}

export interface CaseStudyItem {
  slug: string;
  category: string;
  date: string;
  title: string;
  client: string;
  industry: string;
  metricHighlight: string;
  originChannel: string;
  destinationOutcome: string;
  mediaKey: string;
  challenge: string;
  approach: string;
  results: Array<{ label: string; value: string }>;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  bio: string;
  mediaKey: string;
}

export interface OpenPosition {
  slug: string;
  title: string;
  summary: string;
  department: string;
  location: string;
  type: string;
  workModel: string;
  experience: string;
  salary: string;
  deadline: string;
  responsibilities: string[];
  requirements: string[];
}

export interface InsightArticle {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  mediaKey: string;
  body: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CLIENT_MARKS = [
  "NORTHLINE",
  "VERDANT",
  "SOLARIS",
  "KINETIC",
  "VELOUR",
  "MONOLITH",
  "AURELIA",
  "STRATOS",
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: "attribution",
    title: "End to end attribution on every dollar",
    description:
      "Track every impression, landing page click, and closed CRM deal live, with server side telemetry from first touch to repeat purchase.",
    deliverables: ["Server side CAPI & GA4", "Warehouse native MER dashboards", "Incrementality holdout tests"],
    metric: "98.4% signal match rate",
  },
  {
    id: "paid-media",
    title: "Full funnel paid media architecture",
    description:
      "Structured acquisition systems across Paid Search, Meta, TikTok, and YouTube engineered around contribution margin rather than vanity ROAS.",
    deliverables: ["Consolidated account structures", "Weekly creative angle sprints", "Automated bid pacing scripts"],
    metric: "4.2x blended scaling MER",
  },
  {
    id: "cro",
    title: "Conversion design that scales with spend",
    description:
      "High velocity landing pages, offer testing, and checkout UX experiments shipped every sprint to lift conversion rate as budgets grow.",
    deliverables: ["Dedicated campaign landing pages", "Checkout & bundle split tests", "Heatmap & session diagnostics"],
    metric: "+38% avg conversion lift",
  },
  {
    id: "seo",
    title: "Compounding technical SEO & editorial hubs",
    description:
      "Programmatic landing pages, clean schema architecture, and authority content built to capture high intent organic demand.",
    deliverables: ["Technical crawl & Core Web Vitals", "Programmatic comparison hubs", "Bottom of funnel editorial SEO"],
    metric: "1.2M+ qualified organic visits",
  },
  {
    id: "retention",
    title: "Lifecycle retention built for repeat revenue",
    description:
      "Automated email, SMS, and loyalty cohorts calibrated to turn first time buyers into profitable long term customers.",
    deliverables: ["Klaviyo behavioral flows", "Post purchase replenishment loops", "VIP cohort reactivation"],
    metric: "42% revenue from retention",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Audit & Telemetry",
    description:
      "We begin by mapping your current acquisition channels, identifying attribution blind spots, and auditing landing page leakage. One onboarding week sets the baseline for every sprint ahead.",
    cardHeadline: "Five clear steps take your pipeline from first audit to steady compounding growth.",
    cardCaption: "Attribution modeling flags wasted ad spend before budgets scale into the wrong channel.",
    mediaKey: "process1",
  },
  {
    number: "02",
    title: "Channel Architecture",
    description:
      "With unit economics mapped, we structure paid media tiers, creative testing budgets, and SEO clusters around CAC payback rather than surface impressions.",
    cardHeadline: "Budget allocation engineered around contribution margin.",
    cardCaption: "Every channel receives strict blended MER thresholds and weekly creative refresh targets.",
    mediaKey: "process2",
  },
  {
    number: "03",
    title: "Creative & Funnel Build",
    description:
      "Designers, motion editors, and engineers ship modular ad concepts and dedicated conversion pages tailored to each audience angle.",
    cardHeadline: "Creative sprints shipped weekly without agency bottlenecks.",
    cardCaption: "Modular hooks, UGC edits, and high speed landing pages launch in tight testing loops.",
    mediaKey: "process3",
  },
  {
    number: "04",
    title: "Launch & Live Pacing",
    description:
      "Campaigns deploy with automated anomaly alerts monitoring CPA spikes, creative fatigue, and broken tracking events around the clock.",
    cardHeadline: "Always on pacing across every active ad account.",
    cardCaption: "Real time anomaly monitoring adjusts bids and rotates fresh creative before performance dips.",
    mediaKey: "process1",
  },
  {
    number: "05",
    title: "Scale & Compound",
    description:
      "Winning creatives graduate into evergreen scaling campaigns while retention flows and organic hubs lift lifetime value quarter after quarter.",
    cardHeadline: "Compounding acquisition backed by transparent live dashboards.",
    cardCaption: "Monthly executive reviews tie every creative asset directly to net new revenue.",
    mediaKey: "process2",
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "kestrel-botanics-paid-scaling",
    category: "Paid Media & CRO",
    date: "October 14, 2026",
    title: "Turning one hero SKU into a 4.2x blended growth engine",
    client: "Kestrel Botanics",
    industry: "Direct to Consumer Skincare",
    metricHighlight: "A modular creative engine cut blended CPA 37% while scaling monthly spend.",
    originChannel: "Channels: Meta, Google Shopping, TikTok",
    destinationOutcome: "Outcome: +284% net revenue in 90 days",
    mediaKey: "case1",
    challenge:
      "Kestrel Botanics hit a hard efficiency ceiling at $45k monthly ad spend. Rising CPMs and a single generic product page caused CAC to outpace first order margin.",
    approach:
      "We deployed server side conversion telemetry, consolidated campaigns into contribution margin tiers, shipped 24 modular ad hooks per month, and launched three angle specific advertorial landing pages.",
    results: [
      { label: "Net Revenue Growth", value: "+284%" },
      { label: "Blended CPA Drop", value: "37%" },
      { label: "Blended MER", value: "4.2x" },
      { label: "Checkout Conversion Lift", value: "+44%" },
    ],
  },
  {
    slug: "meridian-cloud-demand-capture",
    category: "SEO & Demand Gen",
    date: "September 08, 2026",
    title: "Rebuilding B2B pipeline velocity across North America and UK",
    client: "Meridian Cloud",
    industry: "Enterprise SaaS",
    metricHighlight: "Qualified SQL volume doubled on schedule with 41% lower cost per demo.",
    originChannel: "Channels: LinkedIn ABM, Technical SEO",
    destinationOutcome: "Outcome: 1.2M qualified organic visits",
    mediaKey: "case2",
    challenge:
      "Meridian Cloud relied heavily on outbound SDRs while their inbound organic presence stalled behind legacy competitors across US, UK, and DACH search markets.",
    approach:
      "We engineered a programmatic integration hub of 180 high intent pages paired with LinkedIn ABM retargeting synced directly to HubSpot deal stages.",
    results: [
      { label: "Qualified Organic Visits", value: "1.2M" },
      { label: "Cost per SQL Reduction", value: "41%" },
      { label: "Pipeline Velocity Lift", value: "2.1x" },
      { label: "Inbound Demo Share", value: "64%" },
    ],
  },
  {
    slug: "halo-athleisure-peak-scaling",
    category: "Lifecycle & Retention",
    date: "August 22, 2026",
    title: "Scaling peak season conversion through a 4x holiday surge",
    client: "Halo Athleisure",
    industry: "Modern Apparel Retail",
    metricHighlight: "Email and SMS flows drove 42% of peak Q4 revenue with zero list fatigue.",
    originChannel: "Channels: Klaviyo Flows, Paid Retargeting",
    destinationOutcome: "Outcome: 4.1x peak seasonal ROAS",
    mediaKey: "case3",
    challenge:
      "During prior seasonal peaks, Halo Athleisure over discounted to move inventory, eroding gross margin and triggering high unsubscribe rates across email cohorts.",
    approach:
      "We rebuilt 11 behavioral lifecycle flows, launched VIP early access tiers, and synchronized Klaviyo audience segments with Meta dynamic catalog ads.",
    results: [
      { label: "Retention Revenue Share", value: "42%" },
      { label: "Peak Seasonal ROAS", value: "4.1x" },
      { label: "Repeat Purchase Rate", value: "+51%" },
      { label: "Gross Margin Gain", value: "+9.4%" },
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "daniel",
    name: "Daniel Brooks",
    role: "Chief Growth Officer",
    email: "daniel@axon.io",
    bio: "Daniel has managed over $140M in profitable paid acquisition across North American and UK consumer and SaaS brands, focusing on incrementality testing and clean unit economics.",
    mediaKey: "team1",
  },
  {
    id: "david",
    name: "David Chen",
    role: "VP Paid Media",
    email: "david@axon.io",
    bio: "David leads media buying systems across Google, Meta, and TikTok, architecting multi market scaling frameworks with strict contribution margin guardrails.",
    mediaKey: "team2",
  },
  {
    id: "elena",
    name: "Elena Vasquez",
    role: "CEO & Co-Founder",
    email: "elena@axon.io",
    bio: "Elena founded Axon to bridge creative direction and financial analytics so marketing teams report directly in net revenue instead of vanity clicks.",
    mediaKey: "team3",
  },
  {
    id: "nolan",
    name: "Nolan Grant",
    role: "Chief Analytics Officer",
    email: "nolan@axon.io",
    bio: "Nolan oversees server side tracking, warehouse native attribution, and automated anomaly alerts powering every client dashboard.",
    mediaKey: "team4",
  },
  {
    id: "hannah",
    name: "Hannah Bennett",
    role: "Head of Conversion Design",
    email: "hannah@axon.io",
    bio: "Hannah directs landing page architecture, rapid A/B experimentation, and editorial brand systems engineered to convert cold traffic efficiently.",
    mediaKey: "team5",
  },
];

export const OPEN_POSITIONS: OpenPosition[] = [
  {
    slug: "senior-performance-strategist",
    title: "Senior Performance Strategist",
    summary:
      "Architect multi channel acquisition budgets and keep high velocity creative testing clean, measurable, and profitable.",
    department: "Paid Media",
    location: "New York, US",
    type: "Full time",
    workModel: "Hybrid",
    experience: "Senior",
    salary: "$135,000 to $165,000 / year",
    deadline: "January 30, 2027",
    responsibilities: [
      "Own acquisition strategy and weekly pacing across 4 to 6 high growth brand accounts.",
      "Partner directly with creative directors to translate performance telemetry into winning briefs.",
      "Design incrementality tests and contribution margin reporting frameworks for executive teams.",
    ],
    requirements: [
      "4+ years scaling Meta, Google Search, and YouTube budgets above $100k/month.",
      "Strong fluency in server side tracking, MER modeling, and cohort payback.",
      "Clear written communication and direct client leadership experience.",
    ],
  },
  {
    slug: "conversion-rate-designer",
    title: "Conversion & Motion Designer",
    summary:
      "Design high converting landing pages, modular ad concepts, and interactive funnels backed by live split test telemetry.",
    department: "Creative & CRO",
    location: "London, UK",
    type: "Full time",
    workModel: "Remote",
    experience: "Mid to Senior",
    salary: "£72,000 to £88,000 / year",
    deadline: "January 24, 2027",
    responsibilities: [
      "Design editorial landing pages and checkout experiments in Figma with clean responsive systems.",
      "Produce rapid motion ad variants built to hold thumb stop attention in the first three seconds.",
      "Collaborate with front end engineers to ship A/B variants on weekly sprint cycles.",
    ],
    requirements: [
      "Portfolio demonstrating measurable conversion improvements for e commerce or SaaS brands.",
      "Strong typographic hierarchy, grid discipline, and motion pacing skills.",
      "Comfort interpreting heatmaps, funnel drop off data, and test significance.",
    ],
  },
  {
    slug: "analytics-attribution-engineer",
    title: "Analytics & Attribution Engineer",
    summary:
      "Build resilient server side event pipelines, warehouse models, and automated CPA anomaly detectors for our agency stack.",
    department: "Analytics",
    location: "New York, US",
    type: "Full time",
    workModel: "Hybrid",
    experience: "Mid to Senior",
    salary: "$145,000 to $180,000 / year",
    deadline: "February 12, 2027",
    responsibilities: [
      "Deploy server side GTM, Meta CAPI, and Enhanced Conversions across client storefronts.",
      "Maintain SQL attribution models connecting ad spend APIs with Shopify and HubSpot revenue.",
      "Automate Slack anomaly alerts when event match quality or CPA drifts beyond guardrails.",
    ],
    requirements: [
      "3+ years working with SQL, TypeScript, BigQuery or Snowflake, and marketing APIs.",
      "Deep hands on experience debugging tracking loss across iOS and cookie restricted browsers.",
    ],
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "contribution-margin-over-platform-roas",
    category: "Attribution",
    date: "November 14, 2026",
    readTime: "6 min read",
    title: "Why contribution margin beats platform ROAS at every budget tier",
    excerpt:
      "Ad platforms routinely claim overlapping credit for the same buyer. Here is how our clients calibrate true incremental spend.",
    author: "Daniel Brooks",
    mediaKey: "insight1",
    body: [
      "When a brand crosses $50k in monthly paid media, in platform ROAS stops acting as a reliable compass. Meta, Google, and TikTok each optimize for last touch or modeled view through credit, resulting in claimed revenue that frequently exceeds total storefront sales.",
      "At Axon, we anchor every weekly pacing meeting around Marketing Efficiency Ratio (MER) and net contribution margin after COGS, shipping, and payment fees. Platform numbers remain diagnostic signals for creative ranking, never the final scoreboard.",
      "By combining geo lift holdouts with server side event matching, teams unlock the confidence to push budget into prospecting channels that look understated inside ad managers yet drive measurable lift in branded search and direct orders.",
    ],
  },
  {
    slug: "modular-creative-sprints-for-paid-social",
    category: "Creative Strategy",
    date: "October 29, 2026",
    readTime: "5 min read",
    title: "How modular creative sprints eliminate ad fatigue before CPA spikes",
    excerpt:
      "Treating creative production as an engineering system lets lean growth teams test 20+ angles weekly without blowing production budgets.",
    author: "Hannah Bennett",
    mediaKey: "insight2",
    body: [
      "Most ad accounts do not suffer from targeting issues; they suffer from creative starvation. Modern algorithmic media buying relies on creative diversity to unlock fresh pockets of audience demand.",
      "Instead of shooting expensive one off hero films once a quarter, we break every concept into interchangeable components: opening 3 second visual hooks, problem agitation blocks, product proof demonstrations, and direct offer closes.",
      "Each week we rotate winning body scripts with fresh hooks and dedicated landing pages, preserving thumb stop ratio and stabilizing CPA as spend climbs.",
    ],
  },
  {
    slug: "server-side-telemetry-blueprint-2026",
    category: "Analytics",
    date: "November 02, 2026",
    readTime: "7 min read",
    title: "The 2026 server side telemetry blueprint for global e commerce",
    excerpt:
      "Browser signal loss quietly taxes paid acquisition by 15% to 25%. Clean first party infrastructure recovers bidding accuracy fast.",
    author: "Nolan Grant",
    mediaKey: "insight3",
    body: [
      "Browser privacy restrictions and ad blockers strip client side pixels of crucial purchase signals. When algorithms lose conversion feedback, CPA drifts upward and retargeting pools shrink.",
      "Moving event collection to a first party server container with hashed customer parameters restores event match quality above 90% while keeping consent enforcement strictly compliant across North American and European regulations.",
      "Once server telemetry is paired with warehouse level CRM syncs, bidding algorithms optimize for high LTV orders rather than low margin discount hunters.",
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "How quickly can Axon launch our first growth sprint?",
    answer:
      "Onboarding and server side telemetry auditing take 7 business days. Your first creative tests, restructured campaigns, and conversion experiments go live in week two.",
  },
  {
    question: "Do we keep full ownership of our ad accounts, tracking, and creative files?",
    answer:
      "Yes, 100%. Every ad account, server side GTM container, Figma design system, and raw video asset lives inside your organization's own infrastructure from day one.",
  },
  {
    question: "What monthly ad spend level is the best fit for your team?",
    answer:
      "We work best with consumer and B2B brands investing at least $25,000 per month across paid acquisition, or teams preparing to scale aggressively into North American and European markets.",
  },
  {
    question: "How do you report performance each week?",
    answer:
      "Every client receives a live warehouse connected dashboard tracking blended MER, contribution margin, CAC payback, and creative win rates, paired with a concise Loom walkthrough every Monday.",
  },
];
