export type ProposalTabId = "overview" | "weekly" | "workflow" | "commercials";

export type WeekNumber = 1 | 2 | 3 | 4;

export interface EsgPillar {
  id: string;
  number: string;
  title: string;
  summary: string;
  linkedWeek: WeekNumber;
  linkedWeekTitle: string;
  color: string;
}

export interface Week1Step {
  id: string;
  stepLabel: string;
  title: string;
  description: string;
  homeTip: string;
}

export interface Week2Question {
  id: string;
  question: string;
  options: { id: string; label: string }[];
  correctId: string;
  explanation: string;
}

export interface Week3DigestCard {
  id: string;
  tag: string;
  milestone: string;
  homeTipTitle: string;
  homeTipDetail: string;
}

export interface Week4Question {
  id: "carpool" | "ev" | "events";
  topic: string;
  question: string;
  options: { id: string; label: string }[];
}

export interface WorkflowStage {
  stageNumber: string;
  stageCode: string;
  title: string;
  overview: string;
  innovaAction: string;
  damacAction: string;
  accent: "emerald" | "charcoal" | "gold";
}

export interface CommercialValues {
  coreInvestment: string;
  researchFrequency: string;
  researchInvestment: string;
  formattingFrequency: string;
  formattingInvestment: string;
  annualInvestment: string;
}
