import { Award, CheckCircle2, Circle, PlusCircle } from "lucide-react";
import type { ApplicantProfile, WorkspaceSection } from "../types/aikikit";
import { calculateFinancingSimulation, formatNaira } from "../utils/financing";

interface RepaymentTrackerProps {
  application: ApplicantProfile;
  onRecordIllustrativePayment: (appId: string) => void;
  onNavigate: (section: WorkspaceSection) => void;
}

export function RepaymentTracker({
  application,
  onRecordIllustrativePayment,
  onNavigate,
}: RepaymentTrackerProps) {
  const sim = calculateFinancingSimulation({
    assetCostNgn: application.equipmentCostNgn,
    depositPercent: 10,
    annualFeePercent: 16,
    tenureMonths: application.totalInstallments || 12,
    cadence: "equal-monthly",
  });

  const paidCount = Math.min(application.paidInstallments, sim.schedule.length);
  const currentRow = paidCount > 0 ? sim.schedule[paidCount - 1] : null;
  const ownershipPercent = paidCount === 0 ? 10 : currentRow ? currentRow.ownershipPercent : 100;
  const totalPaidNgn =
    sim.depositAmountNgn +
    sim.schedule.slice(0, paidCount).reduce((sum, r) => sum + r.totalPaymentNgn, 0);
  const remainingTotalNgn = currentRow ? currentRow.remainingBalanceNgn : sim.totalRepaymentNgn;
  const isCompleted = paidCount >= sim.schedule.length;

  const isRepaymentActive =
    application.stage === "Active Repayment" ||
    application.stage === "Ownership Transferred" ||
    paidCount > 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E1D8] pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#9A6F07]">
            Asset Equity & Repayment Ledger · {application.industrySector} · {application.id}
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-[#133A27] sm:text-3xl">
            Repayment & Asset Ownership Tracker
          </h1>
          <p className="mt-1 text-sm text-[#4A5850]">
            {application.fullName} ({application.occupation}) · {application.equipmentName} (
            {formatNaira(application.equipmentCostNgn)} illustrative)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {!isCompleted ? (
            <button
              type="button"
              onClick={() => onRecordIllustrativePayment(application.id)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#133A27] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#1B4D35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PlusCircle className="h-4 w-4 text-[#D4A838]" />
              <span>Record Demo Installment #{paidCount + 1}</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#E8F1EC] px-4 py-2.5 text-xs font-semibold text-[#15803D]">
              <Award className="h-4 w-4" />
              <span>100% Ownership Transferred</span>
            </span>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-[#D4A838]/50 bg-[#F9F3E3] px-4 py-3 text-xs text-[#5C4305]">
        <span className="font-semibold text-[#133A27]">Illustrative Ledger: </span>
        Repayment installments and ownership percentages demonstrate AikiKit’s universal lease-to-own progression for any financed equipment. Recording a demo installment updates simulation state only.
      </div>

      {!isRepaymentActive && (
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#E5E1D8] bg-white p-5 sm:flex-row sm:items-center">
          <div className="text-xs text-[#4A5850]">
            <p className="font-semibold text-[#133A27]">Current Stage: {application.stage}</p>
            <p className="mt-0.5">
              Once investor funding reaches 100% and the supplier dispatches the equipment, scheduled repayments begin. You can still test the ownership progression using the demo installment button above.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("investor")}
            className="rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3.5 py-2 text-xs font-medium text-[#133A27] hover:border-[#133A27] whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Funding Progress
          </button>
        </div>
      )}

      {/* Ownership Progress & KPIs */}
      <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#5E6D63]">Cumulative Worker Ownership Equity</p>
            <p className="mt-1 font-mono text-3xl font-semibold text-[#133A27] tabular-nums">
              {ownershipPercent}% Owned
            </p>
          </div>
          <div className="text-xs text-[#5E6D63] sm:text-right">
            <p>
              Installments Completed:{" "}
              <span className="font-mono font-semibold text-[#133A27] tabular-nums">
                {paidCount} / {sim.schedule.length}
              </span>
            </p>
            <p className="mt-0.5">
              Title Custodian:{" "}
              {isCompleted ? application.fullName : "AikiKit Asset Trust (Lease-to-Own)"}
            </p>
          </div>
        </div>

        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[#ECE8DF]">
          <div
            className="h-full rounded-full bg-[#133A27] transition-all duration-300"
            style={{ width: `${ownershipPercent}%` }}
          />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#E5E1D8] pt-5 sm:grid-cols-4">
          <div>
            <p className="text-[11px] text-[#6B7A70]">Commitment Deposit (10%)</p>
            <p className="mt-1 font-mono text-base font-semibold text-[#133A27] tabular-nums">
              {formatNaira(sim.depositAmountNgn)}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#6B7A70]">Illustrative Total Paid</p>
            <p className="mt-1 font-mono text-base font-semibold text-[#15803D] tabular-nums">
              {formatNaira(totalPaidNgn)}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#6B7A70]">Remaining Illustrative Balance</p>
            <p className="mt-1 font-mono text-base font-semibold text-[#133A27] tabular-nums">
              {formatNaira(remainingTotalNgn)}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#6B7A70]">Next Scheduled Payment</p>
            <p className="mt-1 font-mono text-base font-semibold text-[#9A6F07] tabular-nums">
              {isCompleted
                ? "Completed"
                : formatNaira(sim.schedule[paidCount]?.totalPaymentNgn ?? 0)}
            </p>
          </div>
        </div>
      </section>

      {isCompleted && (
        <section className="rounded-xl border border-[#15803D]/40 bg-[#E8F1EC] p-6">
          <div className="flex items-start gap-4">
            <Award className="mt-0.5 h-6 w-6 shrink-0 text-[#15803D]" />
            <div>
              <p className="text-xs font-semibold text-[#15803D]">
                Illustrative Asset Ownership Transfer Complete
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold text-[#133A27]">
                Full Title Transferred to {application.fullName}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#2C3831]">
                All {sim.schedule.length} illustrative installments for the {application.equipmentName} ({application.id}) are marked complete. Full unencumbered ownership rests with {application.fullName}.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Installment Ledger Table */}
      <section className="overflow-hidden rounded-xl border border-[#E5E1D8] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E1D8] px-5 py-4">
          <h2 className="font-display text-lg font-semibold text-[#133A27]">
            Installment & Equity Ledger (Illustrative)
          </h2>
          <span className="text-xs text-[#6B7A70]">Structured lease-to-own schedule</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E5E1D8] bg-[#FAF8F4] text-[#5E6D63]">
              <tr>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">#</th>
                <th className="px-4 py-3 font-medium">Period</th>
                <th className="px-4 py-3 text-right font-medium">Installment</th>
                <th className="px-4 py-3 text-right font-medium">Balance After</th>
                <th className="px-4 py-3 text-right font-medium">Ownership</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E1D8]">
              {sim.schedule.map((row, idx) => {
                const paid = idx < paidCount;
                const isNext = idx === paidCount;
                return (
                  <tr
                    key={row.installmentNumber}
                    className={paid ? "bg-[#F4F8F5]" : isNext ? "bg-[#FAF8F4]" : "bg-white"}
                  >
                    <td className="px-4 py-3">
                      {paid ? (
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#15803D]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Paid</span>
                        </span>
                      ) : isNext ? (
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#9A6F07]">
                          <Circle className="h-3.5 w-3.5" />
                          <span>Next Due</span>
                        </span>
                      ) : (
                        <span className="text-[#6B7A70]">Scheduled</span>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-[#5E6D63] tabular-nums">
                      {row.installmentNumber}
                    </td>
                    <td className="px-4 py-3 text-[#141C17]">{row.periodLabel}</td>
                    <td className="px-4 py-3 text-right font-mono font-medium text-[#133A27] tabular-nums">
                      {formatNaira(row.totalPaymentNgn)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-[#5E6D63] tabular-nums">
                      {formatNaira(row.remainingBalanceNgn)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-[#9A6F07] tabular-nums">
                      {row.ownershipPercent}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
