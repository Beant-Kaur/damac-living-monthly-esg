export type ProposalTabId =
  | "overview"
  | "plan"
  | "workflow"
  | "commercials"
  | "assumptions";

export type EditorialMonthNumber = 1 | 2 | 3 | 4;

export interface SustainabilityPillar {
  id: string;
  number: string;
  title: string;
  summary: string;
  linkedMonth: EditorialMonthNumber;
  linkedMonthTitle: string;
  color: string;
  iconName:
    | "recycle"
    | "leaf"
    | "heart"
    | "shield"
    | "car"
    | "sun"
    | "zap"
    | "globe";
}

export interface EditorialMonthMeta {
  month: EditorialMonthNumber;
  monthLabel: string;
  formatTag: string;
  themeTag: string;
  title: string;
  description: string;
}

export interface Month3DigestCard {
  id: string;
  tag: string;
  imageSrc: string;
  imageAlt: string;
  imageClassName: string;
  milestone: string;
  homeTipTitle: string;
  homeTipDetail: string;
}

export interface Month4QuizQuestion {
  id: string;
  question: string;
  options: { id: string; label: string }[];
  correctId: string;
  explanation: string;
}

export interface Month4SurveyQuestion {
  id: "carpool" | "ev" | "events";
  topic: string;
  question: string;
  options: { id: string; label: string }[];
}

export interface WorkflowStage {
  stageNumber: string;
  stageCode: string;
  title: string;
  ownerLabel: string;
  overview: string;
  teamRoleKey: "sustainability" | "damac";
  accent: "emerald" | "charcoal" | "gold";
  optional?: boolean;
}

export interface CommercialStageRowValues {
  hours: string;
  amount: string;
}

export interface CommercialValues {
  stage1Hours: string;
  stage1Amount: string;
  stage2Hours: string;
  stage2Amount: string;
  stage3Hours: string;
  stage3Amount: string;
  stage4Hours: string;
  stage4Amount: string;
  stage5Hours: string;
  stage5Amount: string;
  packageAmountOverride: string;
  packagesCount: 12 | 24;
  currency: "AED" | "USD";
}

export interface AssumptionCardItem {
  id: "inclusions" | "exclusions" | "payment";
  title: string;
  badge: string;
  placeholderBullets: string[];
}
