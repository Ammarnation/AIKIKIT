import { useEffect, useMemo, useState } from "react";
import { EQUIPMENT_CATALOG } from "../data/mockData";
import type { FarmerApplication } from "../types/aikikit";
import { calculateFinancingSimulation, formatNaira } from "../utils/financing";

interface FinancingSimulatorProps {
  selectedApplication: FarmerApplication;
  preselectedEquipmentId?: string | null;
}

export function FinancingSimulator({
  selectedApplication,
  preselectedEquipmentId,
}: FinancingSimulatorProps) {
  const initialEquipment =
    EQUIPMENT_CATALOG.find(
      (e) => e.id === (preselectedEquipmentId || selectedApplication.equipmentId)
    ) ?? EQUIPMENT_CATALOG[0];

  const [equipmentId, setEquipmentId] = useState<string>(initialEquipment.id);
  const [assetCostNgn, setAssetCostNgn] = useState<number>(initialEquipment.priceNgn);
  const [depositPercent, setDepositPercent] = useState<number>(10);
  const [tenureMonths, setTenureMonths] = useState<number>(
    selectedApplication.desiredTenureMonths || 12
  );
  const [annualFeePercent, setAnnualFeePercent] = useState<number>(16);
  const [cadence, setCadence] = useState<"equal-monthly" | "harvest-aligned">("harvest-aligned");

  useEffect(() => {
    if (preselectedEquipmentId) {
      const found = EQUIPMENT_CATALOG.find((e) => e.id === preselectedEquipmentId);
      if (found) {
        setEquipmentId(found.id);
        setAssetCostNgn(found.priceNgn);
      }
    }
  }, [preselectedEquipmentId]);

  const handleEquipmentSelect = (id: string) => {
    setEquipmentId(id);
    const found = EQUIPMENT_CATALOG.find((e) => e.id === id);
    if (found) setAssetCostNgn(found.priceNgn);
  };

  const sim = useMemo(
    () =>
      calculateFinancingSimulation({
        assetCostNgn,
        depositPercent,
        annualFeePercent,
        tenureMonths,
        cadence,
        projectedMonthlyRevenueNgn: selectedApplication.projectedMonthlyRevenueNgn,
        monthlyExpensesNgn: selectedApplication.monthlyExpensesNgn,
      }),
    [
      assetCostNgn,
      depositPercent,
      annualFeePercent,
      tenureMonths,
      cadence,
      selectedApplication.projectedMonthlyRevenueNgn,
      selectedApplication.monthlyExpensesNgn,
    ]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[#E5E1D8] pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#9A6F07]">
            Interactive Lease-to-Own Modeling · Illustrative Figures Only
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-[#133A27] sm:text-3xl">
            Equipment Financing Simulator
          </h1>
          <p className="mt-1 text-sm text-[#4A5850]">
            Model illustrative repayment schedules, harvest-aligned installments, and cashflow coverage against {selectedApplication.fullName}’s estimated farm surplus.
          </p>
        </div>
      </div>

      {/* Prominent Illustrative Label */}
      <div className="rounded-xl border border-[#D4A838]/50 bg-[#F9F3E3] px-4 py-3 text-xs text-[#5C4305]">
        <span className="font-semibold text-[#133A27]">Illustrative Demonstration: </span>
        All amounts, financing fee rates, and surplus coverage ratios shown below are illustrative planning projections and do not constitute a credit offer or binding contract.
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls Column */}
        <section className="space-y-5 rounded-xl border border-[#E5E1D8] bg-white p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-semibold text-[#133A27]">Financing Parameters</h2>

          <div>
            <label htmlFor="sim-equip" className="block text-xs font-medium text-[#3E4C43]">
              Reference Equipment
            </label>
            <select
              id="sim-equip"
              value={equipmentId}
              onChange={(e) => handleEquipmentSelect(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#133A27] focus:border-[#133A27] focus:outline-none"
            >
              {EQUIPMENT_CATALOG.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({formatNaira(item.priceNgn)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="sim-cost" className="font-medium text-[#3E4C43]">
                Equipment Cost (Illustrative)
              </label>
              <span className="font-mono font-semibold text-[#133A27] tabular-nums">
                {formatNaira(assetCostNgn)}
              </span>
            </div>
            <input
              id="sim-cost"
              type="range"
              min={150000}
              max={3000000}
              step={25000}
              value={assetCostNgn}
              onChange={(e) => setAssetCostNgn(Number(e.target.value))}
              className="mt-2 w-full accent-[#133A27]"
            />
            <div className="mt-1 flex justify-between font-mono text-[11px] text-[#6B7A70] tabular-nums">
              <span>₦150k</span>
              <span>₦1.5M</span>
              <span>₦3.0M</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="sim-deposit" className="font-medium text-[#3E4C43]">
                Farmer Commitment Deposit
              </label>
              <span className="font-mono font-semibold text-[#133A27] tabular-nums">
                {depositPercent}% ({formatNaira(sim.depositAmountNgn)})
              </span>
            </div>
            <input
              id="sim-deposit"
              type="range"
              min={0}
              max={25}
              step={5}
              value={depositPercent}
              onChange={(e) => setDepositPercent(Number(e.target.value))}
              className="mt-2 w-full accent-[#133A27]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="sim-fee" className="font-medium text-[#3E4C43]">
                Illustrative Annual Financing & Protection Rate
              </label>
              <span className="font-mono font-semibold text-[#133A27] tabular-nums">
                {annualFeePercent}% p.a.
              </span>
            </div>
            <input
              id="sim-fee"
              type="range"
              min={10}
              max={24}
              step={1}
              value={annualFeePercent}
              onChange={(e) => setAnnualFeePercent(Number(e.target.value))}
              className="mt-2 w-full accent-[#133A27]"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-[#3E4C43]">Repayment Tenure</span>
            <div className="mt-1.5 grid grid-cols-4 gap-2">
              {[6, 9, 12, 18].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTenureMonths(m)}
                  className={`rounded-lg border py-2 font-mono text-xs font-medium transition-colors cursor-pointer ${
                    tenureMonths === m
                      ? "border-[#133A27] bg-[#133A27] text-white"
                      : "border-[#D5CFC3] bg-[#FAF8F4] text-[#133A27] hover:border-[#133A27]"
                  }`}
                >
                  {m} mo
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#3E4C43]">Repayment Cadence</span>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCadence("harvest-aligned")}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  cadence === "harvest-aligned"
                    ? "border-[#133A27] bg-[#133A27] text-white"
                    : "border-[#D5CFC3] bg-[#FAF8F4] text-[#133A27]"
                }`}
              >
                Harvest-Aligned
              </button>
              <button
                type="button"
                onClick={() => setCadence("equal-monthly")}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  cadence === "equal-monthly"
                    ? "border-[#133A27] bg-[#133A27] text-white"
                    : "border-[#D5CFC3] bg-[#FAF8F4] text-[#133A27]"
                }`}
              >
                Equal Monthly
              </button>
            </div>
            <p className="mt-1.5 text-[11px] text-[#6B7A70]">
              Harvest-aligned schedules lower installments during planting months and increase them during harvest windows.
            </p>
          </div>
        </section>

        {/* Output Summary + Table Column */}
        <div className="space-y-6 lg:col-span-7">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#E5E1D8] bg-[#E5E1D8] sm:grid-cols-4">
            <div className="bg-white p-4">
              <p className="text-[11px] text-[#5E6D63]">Financed Principal</p>
              <p className="mt-1 font-mono text-lg font-semibold text-[#133A27] tabular-nums">
                {formatNaira(sim.financedPrincipalNgn)}
              </p>
              <p className="text-[11px] text-[#6B7A70]">Illustrative</p>
            </div>
            <div className="bg-white p-4">
              <p className="text-[11px] text-[#5E6D63]">Avg. Monthly Payment</p>
              <p className="mt-1 font-mono text-lg font-semibold text-[#133A27] tabular-nums">
                {formatNaira(sim.averageMonthlyPaymentNgn)}
              </p>
              <p className="text-[11px] text-[#6B7A70]">
                {cadence === "harvest-aligned"
                  ? `${formatNaira(sim.offPeakMonthPaymentNgn)}–${formatNaira(sim.peakMonthPaymentNgn)}`
                  : "Fixed monthly"}
              </p>
            </div>
            <div className="bg-white p-4">
              <p className="text-[11px] text-[#5E6D63]">Total Illustrative Payback</p>
              <p className="mt-1 font-mono text-lg font-semibold text-[#133A27] tabular-nums">
                {formatNaira(sim.totalRepaymentNgn)}
              </p>
              <p className="text-[11px] text-[#6B7A70]">
                Fee: {formatNaira(sim.totalFinancingFeeNgn)}
              </p>
            </div>
            <div className="bg-white p-4">
              <p className="text-[11px] text-[#5E6D63]">Surplus Coverage</p>
              <p className="mt-1 font-mono text-lg font-semibold text-[#15803D] tabular-nums">
                {sim.debtServiceCoverageRatio ? `${sim.debtServiceCoverageRatio}x` : "—"}
              </p>
              <p className="text-[11px] text-[#6B7A70]">
                vs {formatNaira(sim.estimatedMonthlySurplusNgn)} est. surplus
              </p>
            </div>
          </div>

          <section className="overflow-hidden rounded-xl border border-[#E5E1D8] bg-white">
            <div className="flex items-center justify-between border-b border-[#E5E1D8] px-5 py-4">
              <h2 className="font-display text-lg font-semibold text-[#133A27]">
                Illustrative Repayment & Equity Schedule
              </h2>
              <span className="text-xs text-[#6B7A70]">{tenureMonths} installments</span>
            </div>
            <div className="max-h-[420px] overflow-x-auto overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 border-b border-[#E5E1D8] bg-[#FAF8F4] text-[#5E6D63]">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">#</th>
                    <th className="px-4 py-2.5 font-medium">Period</th>
                    <th className="px-4 py-2.5 text-right font-medium">Installment</th>
                    <th className="px-4 py-2.5 text-right font-medium">Remaining</th>
                    <th className="px-4 py-2.5 text-right font-medium">Ownership</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E1D8]">
                  {sim.schedule.map((row) => (
                    <tr key={row.installmentNumber} className="hover:bg-[#FAF8F4]/70">
                      <td className="px-4 py-2.5 font-mono text-[#6B7A70] tabular-nums">
                        {row.installmentNumber}
                      </td>
                      <td className="px-4 py-2.5 text-[#141C17]">
                        <span>{row.monthLabel}</span>
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono font-medium text-[#133A27] tabular-nums">
                        {formatNaira(row.totalPaymentNgn)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-[#5E6D63] tabular-nums">
                        {formatNaira(row.remainingBalanceNgn)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono font-semibold text-[#9A6F07] tabular-nums">
                        {row.ownershipPercent}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
