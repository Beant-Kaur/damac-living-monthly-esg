import type {
  CommercialValues,
  EsgPillar,
  Week1Step,
  Week2Question,
  Week3DigestCard,
  Week4Question,
  WeekNumber,
  WorkflowStage,
} from "@/types/proposal";

export const HERO_CONTENT = {
  title: "DAMAC Living App: Monthly ESG Series",
  subtitle:
    "High-impact monthly videos, interactive games, surveys, and regional ESG activations for 100,000+ DAMAC residents.",
};

export const STRATEGIC_IMPERATIVE = {
  problem: {
    title: "The Problem: Underused Stakeholder Channel",
    description:
      "The DAMAC Living App is a direct channel to residents, but it is not yet used to its full potential to engage them in the ESG journey.",
    bullets: [
      {
        label: "Stakeholder Gap",
        detail: "Customers stay disconnected from DAMAC's ESG vision.",
      },
      {
        label: "Transactional Usage",
        detail: "100K+ users log in only for bills and notices.",
      },
      {
        label: "Missed Brand Opportunity",
        detail: "A high-reach owned channel adds little to DAMAC's ESG profile.",
      },
    ],
  },
  solution: {
    title: "Proposed Solution: Monthly ESG Content Series",
    description:
      "Publish engaging monthly ESG content on the DAMAC Living App to raise sustainability awareness and strengthen DAMAC's reputation.",
    bullets: [
      {
        label: "Structured Engagement",
        detail: "Monthly touchpoints turning passive users into active participants.",
      },
      {
        label: "Varied Touchpoints",
        detail: "Educational clips, gamified challenges, and feedback surveys etc.",
      },
      {
        label: "Reputational Lift",
        detail: "Positions DAMAC as UAE's community ESG leader.",
      },
    ],
  },
};

export const ESG_PILLARS: EsgPillar[] = [
  {
    id: "waste-recycling",
    number: "01",
    title: "Waste & Recycling",
    summary: "Smart home sorting guides.",
    linkedWeek: 1,
    linkedWeekTitle: "Week 1 · Waste-Free Week",
    color: "#15803D",
  },
  {
    id: "green-living",
    number: "02",
    title: "Green Living",
    summary: "Daily low-carbon home habits.",
    linkedWeek: 1,
    linkedWeekTitle: "Week 1 · Waste-Free Week",
    color: "#1F5135",
  },
  {
    id: "community-care",
    number: "03",
    title: "Community Care",
    summary: "Inclusive neighborhood eco drives.",
    linkedWeek: 4,
    linkedWeekTitle: "Week 4 · Diversity & Mobility",
    color: "#4B6E58",
  },
  {
    id: "ethical-governance",
    number: "04",
    title: "Ethical Governance",
    summary: "Transparent ESG community goals.",
    linkedWeek: 4,
    linkedWeekTitle: "Week 4 · Diversity & Mobility",
    color: "#2F3E34",
  },
  {
    id: "green-mobility",
    number: "05",
    title: "Green Mobility",
    summary: "Carpooling and EV commuting.",
    linkedWeek: 4,
    linkedWeekTitle: "Week 4 · Diversity & Mobility",
    color: "#43534A",
  },
  {
    id: "clean-energy",
    number: "06",
    title: "Clean Energy",
    summary: "Smart AC and solar awareness.",
    linkedWeek: 2,
    linkedWeekTitle: "Week 2 · Energy Month",
    color: "#2E5A3E",
  },
  {
    id: "utility-savings",
    number: "07",
    title: "Utility Savings",
    summary: "Eco-habits cutting monthly bills.",
    linkedWeek: 2,
    linkedWeekTitle: "Week 2 · Energy Month",
    color: "#1E462C",
  },
  {
    id: "uae-partnerships",
    number: "08",
    title: "UAE Partnerships",
    summary: "Gulf Net-Zero 2050 alignment.",
    linkedWeek: 3,
    linkedWeekTitle: "Week 3 · Gulf ESG Facts",
    color: "#163020",
  },
];

export const WEEKLY_OVERVIEW: {
  week: WeekNumber;
  weekLabel: string;
  formatTag: string;
  themeTag: string;
  title: string;
  description: string;
}[] = [
  {
    week: 1,
    weekLabel: "Week 1",
    formatTag: "Educational Video",
    themeTag: "Waste-Free Week",
    title: "How to Recycle at Home",
    description:
      "Short visual guide showing UAE waste sorting and daily plastic reduction habits for residents.",
  },
  {
    week: 2,
    weekLabel: "Week 2",
    formatTag: "Mini-Game & Quiz",
    themeTag: "Energy Month",
    title: "Smart Cooling & Energy Challenge",
    description:
      "Quick interactive trivia testing efficient AC temperature habits and household power savings.",
  },
  {
    week: 3,
    weekLabel: "Week 3",
    formatTag: "Infographic & Tip",
    themeTag: "Gulf ESG Facts",
    title: "Did You Know? UAE Sustainability Digest",
    description:
      "Bite-sized visual cards highlighting regional green milestones and practical eco-living tips.",
  },
  {
    week: 4,
    weekLabel: "Week 4",
    formatTag: "Resident Survey",
    themeTag: "Diversity & Mobility",
    title: "Green Community & Commute Pulse",
    description:
      "Short resident poll gathering feedback on shared carpooling, EV readiness, and inclusive events.",
  },
];

export const WEEK1_VIDEO_STEPS: Week1Step[] = [
  {
    id: "step-1",
    stepLabel: "Part 1 of 3",
    title: "Sort Clean Everyday Recyclables",
    description:
      "Place empty plastic water bottles, clean paper, and flattened cardboard boxes into your community recycling bin.",
    homeTip: "Keep a small second bin beside your kitchen counter for easy sorting.",
  },
  {
    id: "step-2",
    stepLabel: "Part 2 of 3",
    title: "Keep Food Waste & Liquids Separate",
    description:
      "Give bottles and containers a quick empty and rinse so food scraps do not spoil clean paper and plastics.",
    homeTip: "Clean, dry items keep the whole building's recycling batch usable.",
  },
  {
    id: "step-3",
    stepLabel: "Part 3 of 3",
    title: "Cut Daily Single-Use Plastics",
    description:
      "Swap disposable shopping bags and water bottles for reusable bags and refillable bottles on daily errands.",
    homeTip: "Keep reusable bags near your front door so you never forget them.",
  },
];

export const WEEK2_QUIZ_QUESTIONS: Week2Question[] = [
  {
    id: "q1",
    question:
      "Which AC temperature keeps your home comfortable while saving electricity in the UAE?",
    options: [
      { id: "a", label: "24°C on Auto fan mode" },
      { id: "b", label: "18°C all day and night" },
      { id: "c", label: "19°C with balcony doors open" },
    ],
    correctId: "a",
    explanation:
      "Setting your thermostat around 24°C on Auto keeps rooms cool while avoiding unnecessary AC compressor work.",
  },
  {
    id: "q2",
    question:
      "During peak afternoon sunlight, what simple step helps your rooms stay cooler?",
    options: [
      { id: "a", label: "Leave bright ceiling lights turned on" },
      { id: "b", label: "Close curtains or blinds on sunny windows" },
      { id: "c", label: "Set the AC to maximum fan speed only" },
    ],
    correctId: "b",
    explanation:
      "Closing curtains or blinds on sun-facing windows blocks direct heat so your AC uses less power.",
  },
  {
    id: "q3",
    question:
      "What should you do with the AC when heading out for several hours?",
    options: [
      { id: "a", label: "Leave it at the coldest setting" },
      { id: "b", label: "Switch off cooling in unused rooms or raise the temperature" },
      { id: "c", label: "Keep every bedroom cooled at 20°C" },
    ],
    correctId: "b",
    explanation:
      "Raising the thermostat or switching off cooling in empty rooms prevents wasted household electricity while you are away.",
  },
  {
    id: "q4",
    question:
      "Which routine home habit helps lower overall household power consumption?",
    options: [
      { id: "a", label: "Clean AC filters regularly and turn off unused appliances" },
      { id: "b", label: "Keep chargers and standby screens running 24/7" },
      { id: "c", label: "Block air vents inside empty hallways" },
    ],
    correctId: "a",
    explanation:
      "Clean AC filters help air flow freely with less effort, and switching off idle appliances saves steady household energy.",
  },
];

export const WEEK3_DIGEST_CARDS: Week3DigestCard[] = [
  {
    id: "digest-1",
    tag: "Regional Milestone",
    milestone:
      "UAE Net-Zero 2050 commits communities across the Emirates to cleaner energy and lower everyday emissions.",
    homeTipTitle: "Practical Home Tip: Everyday Lighting",
    homeTipDetail:
      "Switch off lights when leaving a room and choose LED bulbs for warm, bright, energy-saving home lighting.",
  },
  {
    id: "digest-2",
    tag: "Clean Energy",
    milestone:
      "Large-scale solar parks across the Gulf are supplying more clean daytime power to residential neighborhoods.",
    homeTipTitle: "Practical Home Tip: Smart Appliance Timing",
    homeTipDetail:
      "Run full loads in your dishwasher and washing machine so every cycle makes the best use of water and power.",
  },
  {
    id: "digest-3",
    tag: "Sustainable Living",
    milestone:
      "Dubai and the wider UAE are phasing out single-use plastic bags to protect coastlines and desert habitats.",
    homeTipTitle: "Practical Home Tip: Reusable Habits",
    homeTipDetail:
      "Pack reusable shopping totes and a refillable bottle before heading out for groceries or community walks.",
  },
];

export const WEEK4_SURVEY_QUESTIONS: Week4Question[] = [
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
    stageCode: "Stage 01 · Ideate",
    title: "ESG Curation",
    overview: "Monthly UAE sustainability theme selection.",
    innovaAction: "Innova Team: Scans regional ESG intelligence.",
    damacAction: "DAMAC Team: Sets ChangeMakers priorities.",
    accent: "emerald",
  },
  {
    stageNumber: "02",
    stageCode: "Stage 02 · Build",
    title: "Asset Creation",
    overview: "Interactive mobile ESG asset production.",
    innovaAction: "Innova Team: Produces videos plus interactive polls.",
    damacAction: "DAMAC Team: Supplies brand visual specs.",
    accent: "charcoal",
  },
  {
    stageNumber: "03",
    stageCode: "Stage 03 · Align",
    title: "Quality Gate",
    overview: "Streamlined monthly brand approval gate.",
    innovaAction: "Innova Team: Submits pre-sized creative pack.",
    damacAction: "DAMAC Team: Grants single fast sign-off.",
    accent: "gold",
  },
  {
    stageNumber: "04",
    stageCode: "Stage 04 · Activate",
    title: "Live Release",
    overview: "In-app launch across 100K+ resident feeds.",
    innovaAction: "Innova Team: Measures participation metrics.",
    damacAction: "DAMAC Team: Publishes live inside Living App.",
    accent: "emerald",
  },
];

export const DEFAULT_COMMERCIAL_VALUES: CommercialValues = {
  coreInvestment: "",
  researchFrequency: "",
  researchInvestment: "",
  formattingFrequency: "",
  formattingInvestment: "",
  annualInvestment: "",
};

export const HIGH_LEVEL_USER_GUIDE = [
  {
    step: "1",
    title: "Start on Overview",
    summary:
      "Read why the DAMAC Living App ESG series matters and click any of the 8 ESG Pillars to see how each topic connects to the monthly plan.",
  },
  {
    step: "2",
    title: "Explore Week 1 to Week 4",
    summary:
      "Open Weekly Plan and click Week 1, Week 2, Week 3, or Week 4 to try the exact proposed video guide, energy quiz, UAE fact cards, and resident poll.",
  },
  {
    step: "3",
    title: "Review How Teams Work Together",
    summary:
      "Open How It Works to see the 4 simple monthly steps shared between the Innova Team and the DAMAC Team from planning to live launch.",
  },
  {
    step: "4",
    title: "Customize Fees in Commercials",
    summary:
      "Open Commercials and click any box marked [Insert] to type your AED or USD pricing right on the page before or during a client meeting.",
  },
];
