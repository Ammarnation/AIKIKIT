import type { RepaymentScheduleRow } from "../types/aikikit";

export function formatNaira(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₦${safe.toLocaleString("en-NG")}`;
}

export interface SimulationParams {
  assetCostNgn: number;
  depositPercent: number;
  annualFeePercent: number;
  tenureMonths: number;
  cadence: "equal-monthly" | "cycle-aligned";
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

export function calculateFinancingSimulation(params: SimulationParams): SimulationSummary {
  const assetCostNgn = Math.max(50000, params.assetCostNgn);
  const depositAmountNgn = Math.round(assetCostNgn * (params.depositPercent / 100));
  const financedPrincipalNgn = Math.max(0, assetCostNgn - depositAmountNgn);
  const years = params.tenureMonths / 12;
  const totalFinancingFeeNgn = Math.round(financedPrincipalNgn * (params.annualFeePercent / 100) * years);
  const totalRepaymentNgn = financedPrincipalNgn + totalFinancingFeeNgn;

  const schedule: RepaymentScheduleRow[] = [];
  const baseInstallment = totalRepaymentNgn / params.tenureMonths;

  const weights: number[] = [];
  for (let i = 0; i < params.tenureMonths; i++) {
    const cyclePos = i % 12;
    const isPeakCycle = cyclePos === 2 || cyclePos === 3 || cyclePos === 7 || cyclePos === 8 || cyclePos === 11;
    if (params.cadence === "cycle-aligned") {
      weights.push(isPeakCycle ? 1.3 : 0.78);
    } else {
      weights.push(1);
    }
  }
  const weightSum = weights.reduce((acc, w) => acc + w, 0) || 1;

  let remainingTotal = totalRepaymentNgn;
  let accumulatedFee = 0;
  let peakMonthPaymentNgn = 0;
  let offPeakMonthPaymentNgn = Infinity;

  for (let i = 0; i < params.tenureMonths; i++) {
    const cyclePos = i % 12;
    const isPeakCycle = cyclePos === 2 || cyclePos === 3 || cyclePos === 7 || cyclePos === 8 || cyclePos === 11;
    const isLast = i === params.tenureMonths - 1;
    const rawTotal = isLast
      ? remainingTotal
      : Math.round((totalRepaymentNgn * weights[i]) / weightSum);

    const payment = Math.max(0, rawTotal);
    const feeShare = isLast
      ? Math.max(0, Math.min(payment, totalFinancingFeeNgn - accumulatedFee))
      : Math.min(payment, Math.round((payment * totalFinancingFeeNgn) / Math.max(1, totalRepaymentNgn)));
    accumulatedFee += feeShare;
    const principalShare = Math.max(0, payment - feeShare);

    remainingTotal = Math.max(0, remainingTotal - payment);

    const ownershipPercent = isLast
      ? 100
      : Math.min(
          99,
          Math.round(
            ((assetCostNgn - financedPrincipalNgn * (remainingTotal / Math.max(1, totalRepaymentNgn))) /
              assetCostNgn) *
              100
          )
        );

    if (payment > peakMonthPaymentNgn) peakMonthPaymentNgn = payment;
    if (payment < offPeakMonthPaymentNgn) offPeakMonthPaymentNgn = payment;

    const periodLabel =
      params.cadence === "cycle-aligned"
        ? `Month ${i + 1}${isPeakCycle ? " (Peak Demand)" : " (Standard)"}`
        : `Month ${i + 1}`;

    schedule.push({
      installmentNumber: i + 1,
      periodLabel,
      principalNgn: principalShare,
      feeNgn: feeShare,
      totalPaymentNgn: payment,
      remainingBalanceNgn: remainingTotal,
      ownershipPercent,
      isPeakCycle,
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
