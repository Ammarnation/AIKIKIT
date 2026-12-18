import type { RepaymentScheduleRow } from "../types/aikikit";

export function formatNaira(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₦${safe.toLocaleString("en-NG")}`;
}

export interface SimulationParams {
  assetCostNgn: number;
  depositPercent: number; // e.g., 10
  annualFeePercent: number; // illustrative platform & asset protection rate, e.g., 16
  tenureMonths: number; // 6..24
  cadence: "equal-monthly" | "harvest-aligned";
  projectedMonthlyRevenueNgn?: number;
  monthlyExpensesNgn?: number;
}

export interface SimulationSummary {
  assetCostNgn: number;
  depositAmountNgn: number;
  financedPrincipalNgn: number;
  totalFinancingFeeNgn: number;
  totalRepaymentNgn: number;
  averageMonthlyPaymentNgn: number;
  peakMonthPaymentNgn: number;
  offPeakMonthPaymentNgn: number;
  estimatedMonthlySurplusNgn: number;
  debtServiceCoverageRatio: number | null;
  schedule: RepaymentScheduleRow[];
}

const MONTH_NAMES = [
  "Month 1 (Dry Season)",
  "Month 2 (Dry Season)",
  "Month 3 (Early Harvest)",
  "Month 4 (Early Harvest)",
  "Month 5 (Planting)",
  "Month 6 (Mid-Season)",
  "Month 7 (Wet Growth)",
  "Month 8 (Main Harvest)",
  "Month 9 (Main Harvest)",
  "Month 10 (Post-Harvest)",
  "Month 11 (Dry Prep)",
  "Month 12 (Dry Harvest)",
];

export function calculateFinancingSimulation(params: SimulationParams): SimulationSummary {
  const assetCostNgn = Math.max(50000, params.assetCostNgn);
  const depositAmountNgn = Math.round(assetCostNgn * (params.depositPercent / 100));
  const financedPrincipalNgn = Math.max(0, assetCostNgn - depositAmountNgn);
  const years = params.tenureMonths / 12;
  const totalFinancingFeeNgn = Math.round(financedPrincipalNgn * (params.annualFeePercent / 100) * years);
  const totalRepaymentNgn = financedPrincipalNgn + totalFinancingFeeNgn;

  const schedule: RepaymentScheduleRow[] = [];
  const baseInstallment = totalRepaymentNgn / params.tenureMonths;

  // Build weights for harvest-aligned vs equal-monthly
  const weights: number[] = [];
  for (let i = 0; i < params.tenureMonths; i++) {
    const cyclePos = i % 12;
    const isHarvestPeak = cyclePos === 2 || cyclePos === 3 || cyclePos === 7 || cyclePos === 8 || cyclePos === 11;
    if (params.cadence === "harvest-aligned") {
      weights.push(isHarvestPeak ? 1.35 : 0.75);
    } else {
      weights.push(1);
    }
  }
  const weightSum = weights.reduce((acc, w) => acc + w, 0) || 1;

  let cumulativePaid = depositAmountNgn;
  let remainingTotal = totalRepaymentNgn;
  let peakMonthPaymentNgn = 0;
  let offPeakMonthPaymentNgn = Infinity;

  for (let i = 0; i < params.tenureMonths; i++) {
    const cyclePos = i % 12;
    const isHarvestPeak = cyclePos === 2 || cyclePos === 3 || cyclePos === 7 || cyclePos === 8 || cyclePos === 11;
    const isLast = i === params.tenureMonths - 1;
    const rawTotal = isLast
      ? remainingTotal
      : Math.round((totalRepaymentNgn * weights[i]) / weightSum);

    const payment = Math.max(0, rawTotal);
    const feeShare = Math.round((payment * totalFinancingFeeNgn) / Math.max(1, totalRepaymentNgn));
    const principalShare = Math.max(0, payment - feeShare);

    remainingTotal = Math.max(0, remainingTotal - payment);
    cumulativePaid += principalShare;

    const ownershipPercent = isLast
      ? 100
      : Math.min(99, Math.round(((assetCostNgn - (financedPrincipalNgn * (remainingTotal / Math.max(1, totalRepaymentNgn)))) / assetCostNgn) * 100));

    if (payment > peakMonthPaymentNgn) peakMonthPaymentNgn = payment;
    if (payment < offPeakMonthPaymentNgn) offPeakMonthPaymentNgn = payment;

    const label =
      i < MONTH_NAMES.length
        ? MONTH_NAMES[i]
        : `Month ${i + 1}${isHarvestPeak ? " (Harvest)" : ""}`;

    schedule.push({
      installmentNumber: i + 1,
      monthLabel: label,
      principalNgn: principalShare,
      feeNgn: feeShare,
      totalPaymentNgn: payment,
      remainingBalanceNgn: remainingTotal,
      ownershipPercent,
      isHarvestPeak,
    });
  }

  const estimatedMonthlySurplusNgn =
    params.projectedMonthlyRevenueNgn !== undefined && params.monthlyExpensesNgn !== undefined
      ? Math.max(0, params.projectedMonthlyRevenueNgn - params.monthlyExpensesNgn)
      : 0;

  const avg = Math.round(baseInstallment);
  const debtServiceCoverageRatio =
    estimatedMonthlySurplusNgn > 0 && avg > 0
      ? Number((estimatedMonthlySurplusNgn / avg).toFixed(2))
      : null;

  return {
    assetCostNgn,
    depositAmountNgn,
    financedPrincipalNgn,
    totalFinancingFeeNgn,
    totalRepaymentNgn,
    averageMonthlyPaymentNgn: avg,
    peakMonthPaymentNgn,
    offPeakMonthPaymentNgn: offPeakMonthPaymentNgn === Infinity ? avg : offPeakMonthPaymentNgn,
    estimatedMonthlySurplusNgn,
    debtServiceCoverageRatio,
    schedule,
  };
}
