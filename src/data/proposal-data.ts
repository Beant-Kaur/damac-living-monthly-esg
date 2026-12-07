import type {
  AssumptionCardItem,
  CommercialValues,
  EditorialMonthMeta,
  Month3DigestCard,
  Month4QuizQuestion,
  Month4SurveyQuestion,
  SustainabilityPillar,
  WorkflowStage,
} from "@/types/proposal";

export const HERO_CONTENT = {
  title: "DAMAC Living App: Monthly Sustainability Series",
  subtitle:
    "Publishing high-impact monthly videos, community challenges, digests, and resident polls for DAMAC residents to raise sustainability awareness, strengthen resident relationships, and enhance DAMAC's reputation.",
  caption: "DAMAC Hills & Lagoons Green Living",
  photos: [
    {
      id: "damac-hills",
      src: "/damac-community-1.jpg",
      label: "DAMAC Hills Parks",
      alt: "Landscaped green parkways and residential walkways at DAMAC Hills",
    },
    {
      id: "damac-lagoons",
      src: "/damac-community-2.jpg",
      label: "DAMAC Lagoons",
      alt: "Aerial view of DAMAC Lagoons waterfront residences surrounded by palms and greenery",
    },
  ],
};

export const WHY_IT_MATTERS = {
  sectionTitle:
    "Why Bringing Monthly Sustainability Stories to the DAMAC Living App Matters",
  problem: {
    title: "The Problem",
    bullets: [
      "Residents are not yet aware of DAMAC's sustainability vision.",
      "DAMAC Living App users currently log in only for bills and notices.",
      "No sustainability content reaches residents through the app today.",
    ],
  },
  solution: {
    title: "Our Proposed Solution",
    bullets: [
      "Publish one engaging sustainability content piece every month inside the DAMAC Living App to raise awareness and strengthen DAMAC's reputation.",
      'Rotate practical, easy-to-enjoy formats (short videos, community challenges, "Did You Know?" digests, and resident polls).',
      "Turn passive app logins into active community participation with zero burden on internal teams.",
    ],
  },
};

export const SUSTAINABILITY_PILLARS: SustainabilityPillar[] = [
  {
    id: "waste-recycling",
    number: "01",
    title: "Waste & Recycling",
    summary: "Smart home sorting guides.",
    linkedMonth: 1,
    linkedMonthTitle: "Month 01 · Waste-Free Living",
    color: "#15803D",
    iconName: "recycle",
  },
  {
    id: "green-living",
    number: "02",
    title: "Green Living",
    summary: "Daily low-carbon home habits.",
    linkedMonth: 1,
    linkedMonthTitle: "Month 01 · Waste-Free Living",
    color: "#1F5135",
    iconName: "leaf",
  },
  {
    id: "community-care",
    number: "03",
    title: "Community Care",
    summary: "Inclusive neighborhood eco drives.",
    linkedMonth: 4,
    linkedMonthTitle: "Month 04 · Quiz & Resident Pulse",
    color: "#4B6E58",
    iconName: "heart",
  },
  {
    id: "ethical-governance",
    number: "04",
    title: "Ethical Governance",
    summary: "Transparent sustainability goals.",
    linkedMonth: 4,
    linkedMonthTitle: "Month 04 · Quiz & Resident Pulse",
    color: "#2F3E34",
    iconName: "shield",
  },
  {
    id: "green-mobility",
    number: "05",
    title: "Green Mobility",
    summary: "Carpooling and EV commuting.",
    linkedMonth: 4,
    linkedMonthTitle: "Month 04 · Quiz & Resident Pulse",
    color: "#43534A",
    iconName: "car",
  },
  {
    id: "clean-energy",
    number: "06",
    title: "Clean Energy",
    summary: "Smart lights and solar awareness.",
    linkedMonth: 2,
    linkedMonthTitle: "Month 02 · Smart Energy Challenge",
    color: "#2E5A3E",
    iconName: "sun",
  },
  {
    id: "utility-savings",
    number: "07",
    title: "Utility Savings",
    summary: "Eco-habits cutting monthly bills.",
    linkedMonth: 2,
    linkedMonthTitle: "Month 02 · Smart Energy Challenge",
    color: "#1E462C",
    iconName: "zap",
  },
  {
    id: "uae-partnerships",
    number: "08",
    title: "UAE Partnerships",
    summary: "UAE Net-Zero 2050 alignment.",
    linkedMonth: 3,
    linkedMonthTitle: "Month 03 · Community Facts",
    color: "#163020",
    iconName: "globe",
  },
];

export const EDITORIAL_MONTHS: EditorialMonthMeta[] = [
  {
    month: 1,
    monthLabel: "Month 01",
    formatTag: "Educational Video",
    themeTag: "Waste-Free Living",
    title: "Where Does Your Garbage Go?",
    description:
      "Short animated video showing UAE household waste separation across Recyclables, Organic / General Waste, and E-Waste & Batteries.",
  },
  {
    month: 2,
    monthLabel: "Month 02",
    formatTag: "Community Challenge",
    themeTag: "Earth Month Energy",
    title: "Earth Month: Smart Energy Challenge",
    description:
      "Interactive resident energy-saving challenge inviting households to unplug idle devices, switch off lights, and share proof.",
  },
  {
    month: 3,
    monthLabel: "Month 03",
    formatTag: "Infographic & Tip",
    themeTag: "Community Sustainability Facts",
    title: "Did You Know? UAE Sustainability Digest",
    description:
      "Visual digest cards pairing UAE sustainability milestones with practical home energy and waste habits.",
  },
  {
    month: 4,
    monthLabel: "Month 04",
    formatTag: "Quiz & Resident Poll",
    themeTag: "Community & Mobility",
    title: "Interactive Quiz & Resident Pulse Survey",
    description:
      "Resident pulse poll and quick household sustainability check covering sorting rules, energy habits, carpooling, and EV readiness.",
  },
];

export const MONTH1_VIDEO = {
  title: "Where Does Your Garbage Go?",
  videoSrc: "/where-does-your-garbage-go.mp4",
  posterSrc: "/month1-video-poster.jpg",
  description:
    "Shows residents how putting everything into one bin sends valuable resources to landfills, while three simple daily habits at home—rinsing & flattening recyclables, keeping food waste separate, and setting aside batteries & e-waste—give materials a second life.",
  customizationNote:
    "Illustrative example — final monthly videos will be custom-produced with DAMAC-tailored messages and community guidelines.",
};

export const MONTH2_CHALLENGE = {
  title: "Earth Month: Smart Energy Challenge",
  imageSrc: "/month2-earth-month.jpg",
  imageAlt: "Earth Month Energy Awareness — Turn Off Lights and Unplug Devices",
  actionTitle: "Monthly Resident Action",
  actionDescription:
    "Unplug idle devices and chargers, switch off unused lights, and track your household's April electricity savings.",
  proofSlots: [
    {
      id: "bill-comparison",
      title: "Before & After Monthly Utility Bill Comparison",
      subtitle: "Compare March vs. April DEWA usage to verify energy reduction.",
      sampleName: "April_vs_March_DEWA_Bill.jpg",
    },
    {
      id: "device-photo",
      title: "Unplugged Devices / Energy-Saving Photo",
      subtitle:
        "Share a snapshot of switched-off room lights or unplugged standby chargers.",
      sampleName: "Home_Standby_Unplugged.jpg",
    },
  ],
};

export const MONTH3_DIGEST_CARDS: Month3DigestCard[] = [
  {
    id: "digest-1",
    tag: "UAE Milestone",
    imageSrc: "/month3-card1-switch.webp",
    imageAlt: "Hand switching off an indoor wall light switch at dusk in a Dubai villa",
    imageClassName: "object-cover object-right",
    milestone:
      "UAE Net-Zero 2050 commits communities across the Emirates to cleaner energy and lower everyday emissions.",
    homeTipTitle: "Practical Home Tip: Everyday Lighting",
    homeTipDetail:
      "Switch off lights when leaving a room and choose LED bulbs for warm, bright, energy-saving home lighting.",
  },
  {
    id: "digest-2",
    tag: "Clean Energy",
    imageSrc: "/month3-card2-solar.webp",
    imageAlt: "Resident loading a dishwasher in a sunlit kitchen overlooking solar-powered homes",
    imageClassName: "object-cover object-center",
    milestone:
      "Large-scale solar parks across the Gulf are supplying more clean daytime power to residential neighborhoods.",
    homeTipTitle: "Practical Home Tip: Smart Appliance Timing",
    homeTipDetail:
      "Run full loads in your dishwasher and washing machine so every cycle makes the best use of water and power.",
  },
  {
    id: "digest-3",
    tag: "Sustainable Living",
    imageSrc: "/month3-card3-reusable.webp",
    imageAlt: "Resident packing fresh produce into a reusable canvas tote alongside a refillable steel bottle",
    imageClassName: "object-cover object-center",
    milestone:
      "Dubai and the wider UAE are phasing out single-use plastic bags to protect coastlines and desert habitats.",
    homeTipTitle: "Practical Home Tip: Reusable Habits",
    homeTipDetail:
      "Pack reusable shopping totes and a refillable bottle before heading out for groceries or community walks.",
  },
];

export const MONTH4_QUIZ_QUESTIONS: Month4QuizQuestion[] = [
  {
    id: "q1",
    question:
      "Based on our Month 01 recycling video, which bin should used household AA batteries and old phone cables go into?",
    options: [
      { id: "recyclables", label: "Recyclables" },
      { id: "organic", label: "Organic / General Waste" },
      { id: "ewaste", label: "E-Waste & Batteries" },
    ],
    correctId: "ewaste",
    explanation:
      "Keeping batteries and cables in E-Waste & Batteries prevents hazardous materials from entering standard household bins.",
  },
  {
    id: "q2",
    question:
      "Where should clean rinsed plastic water bottles and flattened cardboard boxes go at home?",
    options: [
      { id: "recyclables", label: "Recyclables" },
      { id: "organic", label: "Organic / General Waste" },
      { id: "ewaste", label: "E-Waste & Batteries" },
    ],
    correctId: "recyclables",
    explanation:
      "Clean, dry plastics and flattened cardboard go into Recyclables so materials can be sorted and reused.",
  },
  {
    id: "q3",
    question:
      "Where do food scraps and soiled paper packaging belong so they do not contaminate clean recycling?",
    options: [
      { id: "recyclables", label: "Recyclables" },
      { id: "organic", label: "Organic / General Waste" },
      { id: "ewaste", label: "E-Waste & Batteries" },
    ],
    correctId: "organic",
    explanation:
      "Separating food scraps into Organic / General Waste protects clean paper and plastics in the recycling stream.",
  },
  {
    id: "q4",
    question:
      "Which AC temperature keeps your home comfortable while cutting unnecessary electricity waste in the UAE?",
    options: [
      { id: "a", label: "24°C on Auto fan mode" },
      { id: "b", label: "18°C all day and night" },
      { id: "c", label: "19°C with balcony doors open" },
    ],
    correctId: "a",
    explanation:
      "Setting your thermostat around 24°C on Auto keeps rooms cool while avoiding unnecessary AC compressor work.",
  },
];

export const MONTH4_SURVEY_QUESTIONS: Month4SurveyQuestion[] = [
  {
    id: "carpool",
    topic: "Shared Carpooling",
    question:
      "Would your household be interested in a verified community carpooling group for regular trips?",
    options: [
      { id: "yes", label: "Yes, we would join" },
      { id: "maybe", label: "Maybe, depending on route & timing" },
      { id: "no", label: "No, we do not need carpooling" },
    ],
  },
  {
    id: "ev",
    topic: "EV Readiness",
    question:
      "What electric-vehicle (EV) feature is most helpful in your community?",
    options: [
      { id: "bays", label: "More shared EV charging bays" },
      { id: "info", label: "Clearer EV parking & charging guidance" },
      { id: "future", label: "Not an EV driver yet, good for future" },
    ],
  },
  {
    id: "events",
    topic: "Inclusive Events",
    question:
      "Which community sustainability gathering would you enjoy attending with family or neighbors?",
    options: [
      { id: "cleanup", label: "Neighborhood green walk & planting day" },
      { id: "workshop", label: "Family recycling & eco-craft workshop" },
      { id: "swap", label: "Community book, toy, or clothing swap" },
    ],
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    stageNumber: "01",
    stageCode: "Stage 01 · Ideation",
    title: "Ideation",
    ownerLabel: "Co-created with DAMAC Community Managers",
    overview:
      "DAMAC Sustainability Team and DAMAC Community Managers select each month's neighborhood topic together.",
    teamRoleKey: "sustainability",
    accent: "emerald",
  },
  {
    stageNumber: "02",
    stageCode: "Stage 02 · Asset Creation",
    title: "Asset Creation",
    ownerLabel: "End-to-end production by DAMAC Sustainability Team",
    overview:
      "Produces monthly videos, energy challenges, digests, and resident polls using DAMAC visual brand guidelines.",
    teamRoleKey: "sustainability",
    accent: "charcoal",
  },
  {
    stageNumber: "03",
    stageCode: "Stage 03 · Quality Gate",
    title: "Quality Gate",
    ownerLabel: "Reviewed & approved by DAMAC Corporate Communications",
    overview:
      "Streamlined messaging and accuracy review before release to residents.",
    teamRoleKey: "damac",
    accent: "gold",
  },
  {
    stageNumber: "04",
    stageCode: "Stage 04 · Marketing Review",
    title: "Marketing Review (If Necessary)",
    ownerLabel: "Optional design & brand check by DAMAC Marketing",
    overview:
      "Triggered only when layout adjustments or campaign design alignment are needed.",
    teamRoleKey: "damac",
    accent: "gold",
    optional: true,
  },
  {
    stageNumber: "05",
    stageCode: "Stage 05 · Live Release",
    title: "Live Release",
    ownerLabel: "Published on DAMAC Living App with monthly reporting",
    overview:
      "Hands off app-ready creative for launch and delivers monthly resident participation summaries.",
    teamRoleKey: "sustainability",
    accent: "emerald",
  },
];

export const TEAM_OWNERSHIP_CARDS = [
  {
    id: "sustainability-team",
    title: "DAMAC Sustainability Team",
    summary:
      "Leads topic curation with Community Managers, handles end-to-end production (videos, challenges, digests, polls), formats assets to app specifications, and compiles monthly participation reporting.",
    tone: "emerald" as const,
  },
  {
    id: "damac-stakeholders",
    title: "DAMAC Community, Comms & App Team",
    summary:
      "Provides brand and visual specifications, aligns community priorities via Community Managers, completes Corporate Communications approval (plus optional Marketing design review), and publishes inside the DAMAC Living App.",
    tone: "charcoal" as const,
  },
];

export const DEFAULT_COMMERCIAL_VALUES: CommercialValues = {
  stage1Hours: "",
  stage1Amount: "",
  stage2Hours: "",
  stage2Amount: "",
  stage3Hours: "",
  stage3Amount: "",
  stage4Hours: "",
  stage4Amount: "",
  stage5Hours: "",
  stage5Amount: "",
  packageAmountOverride: "",
  packagesCount: 12,
  currency: "AED",
};

export const PROJECT_ASSUMPTIONS: AssumptionCardItem[] = [
  {
    id: "inclusions",
    title: "Scope Inclusions",
    badge: "Included",
    placeholderBullets: [
      "1 turnkey monthly sustainability activation across Ideation, Asset Creation, Quality Gate, optional Marketing Review, and Live Release handoff.",
      "Community Manager topic alignment, UAE sustainability fact verification, and DAMAC Living App formatting.",
      "Monthly resident engagement and participation reporting summary.",
    ],
  },
  {
    id: "exclusions",
    title: "Exclusions",
    badge: "Excluded",
    placeholderBullets: [
      "DAMAC Living App core IT engineering, backend feature changes, or push-notification server infrastructure.",
      "Paid external media promotion or out-of-home advertising buys.",
      "Third-party physical event logistics, printed signage production, or prize fulfillment costs.",
    ],
  },
  {
    id: "payment",
    title: "Payment Agreement",
    badge: "100% Upfront",
    placeholderBullets: [
      "100% upfront payment upon internal IoM and contract approval.",
      "Covers the selected annual package volume (12 Packages for 1 release/month or 24 Packages for 2 releases/month).",
      "Billing currency (AED or USD) finalized on internal budget sign-off.",
    ],
  },
];
