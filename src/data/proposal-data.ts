import type {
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
    "Publishing helpful monthly videos, challenges, digests, and resident polls for DAMAC residents to grow awareness, strengthen relationships, and highlight sustainability across our communities.",
  photo: {
    src: "/damac-community-1.jpg",
    alt: "Bright landscaped green parkways and walkways across a DAMAC community",
  },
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
      "Publish one engaging sustainability story every month inside the DAMAC Living App.",
      'Share easy, everyday formats (short videos, home challenges, "Did You Know?" digests, and resident polls).',
      "Turn routine app visits into active community participation with minimal effort for internal teams.",
    ],
  },
};

export const SUSTAINABILITY_PILLARS: SustainabilityPillar[] = [
  {
    id: "waste-recycling",
    number: "01",
    title: "Waste & Recycling",
    summary: "Simple home sorting habits.",
    linkedMonth: 1,
    linkedMonthTitle: "Month 01 · Waste-Free Living",
    color: "#15803D",
    iconName: "recycle",
  },
  {
    id: "green-living",
    number: "02",
    title: "Green Living",
    summary: "Low-waste daily routines.",
    linkedMonth: 1,
    linkedMonthTitle: "Month 01 · Waste-Free Living",
    color: "#1F5135",
    iconName: "leaf",
  },
  {
    id: "community-care",
    number: "03",
    title: "Community Care",
    summary: "Neighborhood clean-up drives.",
    linkedMonth: 4,
    linkedMonthTitle: "Month 04 · Quiz & Resident Pulse",
    color: "#4B6E58",
    iconName: "heart",
  },
  {
    id: "ethical-governance",
    number: "04",
    title: "Transparent Goals",
    summary: "Clear community sustainability goals.",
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
    summary: "Habits that lower monthly bills.",
    linkedMonth: 2,
    linkedMonthTitle: "Month 02 · Smart Energy Challenge",
    color: "#1E462C",
    iconName: "zap",
  },
  {
    id: "uae-partnerships",
    number: "08",
    title: "UAE Vision 2050",
    summary: "Supporting UAE sustainability goals.",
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
  },
  {
    month: 2,
    monthLabel: "Month 02",
    formatTag: "Community Challenge",
    themeTag: "Earth Month Energy",
    title: "Earth Month: Smart Energy Challenge",
    description:
      "Invite residents to switch off unused lights, unplug idle devices, and share a bill or photo for rewards.",
  },
  {
    month: 3,
    monthLabel: "Month 03",
    formatTag: "Infographic & Tip",
    themeTag: "Community Sustainability Facts",
    title: "Did You Know? UAE Sustainability Digest",
    description:
      "Three quick visual cards connecting UAE sustainability facts with simple tips for home.",
  },
  {
    month: 4,
    monthLabel: "Month 04",
    formatTag: "Quiz & Resident Poll",
    themeTag: "Community & Mobility",
    title: "Interactive Quiz & Resident Pulse Survey",
    description:
      "Vote on upcoming neighborhood improvements and test household sorting and energy habits.",
  },
];

export const MONTH1_VIDEO = {
  title: "Where Does Your Garbage Go?",
  videoSrc: "/where-does-your-garbage-go.mp4",
  posterSrc: "/month1-video-poster.jpg",
  description:
    "A quick guide showing how everyday sorting at home keeps plastics, paper, and batteries out of landfills—turning small daily habits into a cleaner DAMAC community.",
};

export const MONTH2_CHALLENGE = {
  title: "Earth Month: Smart Energy Challenge",
  imageSrc: "/month2-earth-month.jpg",
  imageAlt: "Earth Month Energy Awareness — Turn Off Lights and Unplug Devices",
  actionTitle: "Monthly Resident Action",
  actionDescription:
    "Unplug idle devices and chargers, switch off unused lights, and compare your April home energy savings.",
  uploadLabel: "Upload Utility Bill (PDF or Screenshot) or Energy-Saving Photo",
  sampleFileName: "April_DEWA_Utility_Bill.pdf",
  confirmation: {
    badge: "Entry Received · DAMAC ChangeMakers",
    title: "Challenge Entry Submitted",
    metrics: [
      { label: "Estimated Savings", value: "~14% Power Saved" },
      { label: "Electricity Cut", value: "~185 kWh Reduced" },
      { label: "Emissions Impact", value: "~75 kg CO₂ Avoided" },
    ],
    standing:
      "Great job! Your household ranks in the top 15% of energy savers in your DAMAC community this month.",
    note: "Illustrative preview — monthly challenge entries are reviewed by the DAMAC Sustainability Team.",
  },
};

export const MONTH3_DIGEST_CARDS: Month3DigestCard[] = [
  {
    id: "digest-1",
    tag: "UAE Milestone",
    imageSrc: "/month3-card1-switch.webp",
    imageAlt: "Hand switching off an indoor wall light switch at dusk in a Dubai villa",
    imageClassName: "object-cover object-right",
    milestone:
      "UAE Net-Zero 2050 brings neighborhoods together around cleaner energy and lower household waste.",
    homeTipTitle: "Practical Home Tip: Everyday Lighting",
    homeTipDetail:
      "Switch off lights when leaving a room and choose LED bulbs for bright, efficient home lighting.",
  },
  {
    id: "digest-2",
    tag: "Clean Energy",
    imageSrc: "/month3-card2-solar.webp",
    imageAlt: "Resident loading a dishwasher in a sunlit kitchen overlooking solar-powered homes",
    imageClassName: "object-cover object-center",
    milestone:
      "Solar parks across the UAE supply clean daytime power to growing residential neighborhoods.",
    homeTipTitle: "Practical Home Tip: Smart Appliance Timing",
    homeTipDetail:
      "Run full loads in your dishwasher and washing machine to make the best use of water and power.",
  },
  {
    id: "digest-3",
    tag: "Sustainable Living",
    imageSrc: "/month3-card3-reusable.webp",
    imageAlt: "Resident packing fresh produce into a reusable canvas tote alongside a refillable steel bottle",
    imageClassName: "object-cover object-center",
    milestone:
      "Dubai and the UAE are phasing out single-use plastic bags to keep neighborhoods and coastlines clean.",
    homeTipTitle: "Practical Home Tip: Reusable Habits",
    homeTipDetail:
      "Carry reusable shopping bags and a refillable bottle on grocery runs and community walks.",
  },
];

export const MONTH4_QUIZ_QUESTIONS: Month4QuizQuestion[] = [
  {
    id: "q1",
    question:
      "Based on Month 01, where should used AA batteries and old phone cables go?",
    options: [
      { id: "recyclables", label: "Recyclables" },
      { id: "organic", label: "Organic / General Waste" },
      { id: "ewaste", label: "E-Waste & Batteries" },
    ],
    correctId: "ewaste",
    explanation:
      "Placing batteries and cables in E-Waste & Batteries keeps hazardous items out of everyday bins.",
  },
  {
    id: "q2",
    question:
      "Which bin takes rinsed plastic water bottles and flattened cardboard boxes?",
    options: [
      { id: "recyclables", label: "Recyclables" },
      { id: "organic", label: "Organic / General Waste" },
      { id: "ewaste", label: "E-Waste & Batteries" },
    ],
    correctId: "recyclables",
    explanation:
      "Clean, dry plastics and cardboard belong in Recyclables so they can be processed properly.",
  },
  {
    id: "q3",
    question:
      "Where should food leftovers go so they do not spoil clean recycling?",
    options: [
      { id: "recyclables", label: "Recyclables" },
      { id: "organic", label: "Organic / General Waste" },
      { id: "ewaste", label: "E-Waste & Batteries" },
    ],
    correctId: "organic",
    explanation:
      "Keeping food scraps in Organic / General Waste protects paper and plastic in your recycling bin.",
  },
  {
    id: "q4",
    question:
      "Which AC setting keeps apartments cool while saving electricity in Dubai?",
    options: [
      { id: "a", label: "24°C on Auto mode" },
      { id: "b", label: "18°C all day and night" },
      { id: "c", label: "19°C with balcony doors open" },
    ],
    correctId: "a",
    explanation:
      "Keeping your AC around 24°C on Auto keeps rooms comfortable with lower electricity use.",
  },
];

export const MONTH4_SURVEY_QUESTIONS: Month4SurveyQuestion[] = [
  {
    id: "carpool",
    topic: "Shared Carpooling",
    question:
      "Would your household join a verified DAMAC resident carpool for regular commutes?",
    options: [
      { id: "yes", label: "Yes, we would join", baseVotes: 48 },
      { id: "maybe", label: "Maybe, depending on route & timing", baseVotes: 37 },
      { id: "no", label: "No, we do not need carpooling", baseVotes: 15 },
    ],
  },
  {
    id: "ev",
    topic: "EV Readiness",
    question:
      "Which EV upgrade would help your neighborhood most?",
    options: [
      { id: "bays", label: "More shared EV charging bays", baseVotes: 56 },
      { id: "info", label: "Clearer EV parking & charging signs", baseVotes: 24 },
      { id: "future", label: "Not an EV driver yet, good for later", baseVotes: 20 },
    ],
  },
  {
    id: "events",
    topic: "Community Gatherings",
    question:
      "Which neighborhood sustainability activity would your family enjoy most?",
    options: [
      { id: "cleanup", label: "Shaded walking trail & planting day", baseVotes: 44 },
      { id: "workshop", label: "Family recycling & eco-craft workshop", baseVotes: 34 },
      { id: "swap", label: "Community book, toy, or clothing swap", baseVotes: 22 },
    ],
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    stageNumber: "01",
    stageCode: "Stage 01 · Ideation",
    title: "Ideation",
    ownerLabel: "DAMAC Sustainability Team & Community Managers",
    overview:
      "Select each month's resident topic together with community managers.",
    teamRoleKey: "sustainability",
    accent: "emerald",
  },
  {
    stageNumber: "02",
    stageCode: "Stage 02 · Asset Creation",
    title: "Asset Creation",
    ownerLabel: "DAMAC Sustainability Team",
    overview:
      "Create monthly videos, challenges, digests, and polls using DAMAC visual standards.",
    teamRoleKey: "sustainability",
    accent: "charcoal",
  },
  {
    stageNumber: "03",
    stageCode: "Stage 03 · Quality Gate",
    title: "Quality Gate",
    ownerLabel: "DAMAC Corporate Communications",
    overview:
      "Review messaging clarity and community alignment before release.",
    teamRoleKey: "damac",
    accent: "gold",
  },
  {
    stageNumber: "04",
    stageCode: "Stage 04 · Marketing Review",
    title: "Marketing Review (If Necessary)",
    ownerLabel: "DAMAC Marketing",
    overview:
      "Optional design and layout check whenever brand updates are needed.",
    teamRoleKey: "damac",
    accent: "gold",
    optional: true,
  },
  {
    stageNumber: "05",
    stageCode: "Stage 05 · Live Release",
    title: "Live Release",
    ownerLabel: "DAMAC Living App Team & Sustainability Team",
    overview:
      "Publish on the DAMAC Living App and share monthly participation results.",
    teamRoleKey: "sustainability",
    accent: "emerald",
  },
];

export const TEAM_OWNERSHIP_CARDS = [
  {
    id: "sustainability-team",
    title: "DAMAC Sustainability Team",
    summary:
      "Picks monthly topics with community managers, produces videos, challenges, digests, and polls, formats app assets, and tracks monthly resident participation.",
    tone: "emerald" as const,
  },
  {
    id: "damac-stakeholders",
    title: "DAMAC Community, Comms & App Team",
    summary:
      "Shares brand guidelines, aligns neighborhood priorities through community managers, approves copy via Corporate Communications (and Marketing if needed), and publishes inside the app.",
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

export const PROJECT_ASSUMPTIONS_PLACEHOLDER =
  "Project assumptions and payment terms will be added here.";
