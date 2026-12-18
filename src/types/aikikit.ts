export type WorkspaceSection =
  | "landing"
  | "apply"
  | "assessment"
  | "marketplace"
  | "simulator"
  | "investor"
  | "tracker"
  | "operations";

export type ApplicationStage =
  | "Submitted"
  | "AI Assessed"
  | "Equipment Matched"
  | "Investor Funded"
  | "Dispatched by Supplier"
  | "Active Repayment"
  | "Ownership Transferred";

export type OccupationSector =
  | "Fashion & Tailoring"
  | "Automotive & Diagnostics"
  | "Agriculture"
  | "Welding & Fabrication"
  | "Carpentry & Woodwork"
  | "Media & Production"
  | "Skilled Trades & Artisans";

export type EquipmentCategory =
  | "All"
  | "Fashion & Tailoring"
  | "Automotive & Diagnostics"
  | "Agriculture"
  | "Welding & Fabrication"
  | "Carpentry & Woodwork"
  | "Media & Production";

export interface EquipmentItem {
  id: string;
  name: string;
  category: Exclude<EquipmentCategory, "All">;
  recommendedForOccupations: OccupationSector[];
  priceNgn: number;
  supplierName: string;
  supplierLocation: string;
  supplierVerified: boolean;
  warrantyMonths: number;
  leadTimeDays: number;
  stockCount: number;
  imagePath?: string;
  schematicType?: "carpentry_saw" | "media_kit";
  shortSpec: string;
  description: string;
  keySpecs: { label: string; value: string }[];
  idealUseCases: string;
}

export interface ApplicantProfile {
  id: string;
  fullName: string;
  phone: string;
  cityOrArea: string;
  state: string;
  occupation: string;
  industrySector: OccupationSector;
  experienceYears: number;
  experienceSummary: string;
  workspaceAccessType: string;
  workspaceVerified: boolean;
  operatingConditions: string;
  primaryActivitiesAndDemand: string;
  equipmentId: string;
  equipmentName: string;
  equipmentCategory: Exclude<EquipmentCategory, "All">;
  equipmentCostNgn: number;
  currentMonthlyRevenueNgn: number;
  projectedMonthlyRevenueNgn: number;
  monthlyExpensesNgn: number;
  desiredTenureMonths: number;
  associationOrGuarantor: string;
  productivityGoal: string;
  portraitPath?: string;
  stage: ApplicationStage;
  fundedAmountNgn: number;
  paidInstallments: number;
  totalInstallments: number;
  submittedAt: string;
  demoTag?: string;
}

export interface AiReadinessAssessment {
  readinessScore: number;
  readinessTier: "High Readiness" | "Moderate Readiness" | "Early Stage / Needs Support";
  occupationCriteriaEvaluated: string[];
  readinessSummary: string;
  applicantStrengths: { title: string; detail: string }[];
  potentialRisks: { risk: string; severity: "Low" | "Moderate" | "Elevated"; mitigation: string }[];
  equipmentSuitability: {
    verdict: "Well Matched" | "Suitable with Conditions" | "Needs Re-scoping";
    rationale: string;
    technicalFitNotes: string[];
    recommendedAlternatives: string[];
  };
  repaymentCapacityAnalysis: {
    estimatedMonthlySurplusNgn: number;
    recommendedCadence: string;
    stressTestNote: string;
  };
  recommendations: string[];
  nextSteps: string[];
  assessmentExplanation: string;
  advisoryDisclaimer: string;
  assessedAt?: string;
  providerUsed?: "Groq" | "Gemini" | "Sample";
  modelUsed?: string;
  fallbackUsed?: boolean;
  isSampleFallback?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  category: "Application" | "AI Assessment" | "Investor" | "Supplier" | "Repayment";
  read: boolean;
}

export interface RepaymentScheduleRow {
  installmentNumber: number;
  periodLabel: string;
  principalNgn: number;
  feeNgn: number;
  totalPaymentNgn: number;
  remainingBalanceNgn: number;
  ownershipPercent: number;
  isPeakCycle: boolean;
}
