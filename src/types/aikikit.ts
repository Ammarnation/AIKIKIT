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

export type EquipmentCategory =
  | "All"
  | "Irrigation"
  | "Land Prep"
  | "Post-Harvest"
  | "Cold Storage"
  | "Processing";

export interface EquipmentItem {
  id: string;
  name: string;
  category: Exclude<EquipmentCategory, "All">;
  priceNgn: number;
  supplierName: string;
  supplierLocation: string;
  supplierVerified: boolean;
  warrantyMonths: number;
  leadTimeDays: number;
  stockCount: number;
  imagePath?: string;
  schematicType?: "drip_kit" | "cassava_grater";
  shortSpec: string;
  description: string;
  keySpecs: { label: string; value: string }[];
  idealCrops: string;
}

export interface FarmerApplication {
  id: string;
  fullName: string;
  phone: string;
  communityLga: string;
  state: string;
  farmingExperienceYears: number;
  experienceSummary: string;
  farmlandHectares: number;
  farmlandAccessType: string;
  farmlandVerified: boolean;
  waterSource: string;
  primaryCrops: string;
  equipmentId: string;
  equipmentName: string;
  equipmentCategory: string;
  equipmentCostNgn: number;
  currentMonthlyRevenueNgn: number;
  projectedMonthlyRevenueNgn: number;
  monthlyExpensesNgn: number;
  desiredTenureMonths: number;
  cooperativeName: string;
  productivityGoal: string;
  portraitPath?: string;
  stage: ApplicationStage;
  fundedAmountNgn: number;
  paidInstallments: number;
  totalInstallments: number;
  submittedAt: string;
  isDemoMusa?: boolean;
}

export interface AiReadinessAssessment {
  readinessTier: "High Readiness" | "Moderate Readiness" | "Early Stage / Needs Support";
  readinessSummary: string;
  applicantStrengths: { title: string; detail: string }[];
  potentialRisks: { risk: string; severity: "Low" | "Moderate" | "Elevated"; mitigation: string }[];
  equipmentSuitability: {
    verdict: "Well Matched" | "Suitable with Conditions" | "Needs Re-scoping";
    rationale: string;
    technicalFitNotes: string[];
  };
  repaymentCapacityAnalysis: {
    estimatedMonthlySurplusNgn: number;
    recommendedCadence: string;
    stressTestNote: string;
  };
  recommendations: string[];
  assessmentExplanation: string;
  advisoryDisclaimer: string;
  assessedAt?: string;
  modelUsed?: string;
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
  monthLabel: string;
  principalNgn: number;
  feeNgn: number;
  totalPaymentNgn: number;
  remainingBalanceNgn: number;
  ownershipPercent: number;
  isHarvestPeak: boolean;
}
