import { useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import type { AiReadinessAssessment, FarmerApplication, WorkspaceSection } from "../types/aikikit";
import { formatNaira } from "../utils/financing";

interface InvestorDashboardProps {
  applications: FarmerApplication[];
  assessments: Record<string, AiReadinessAssessment>;
  onSelectApp: (id: string) => void;
  onNavigate: (section: WorkspaceSection) => void;
  onCommitIllustrativeFunding: (appId: string, amountNgn: number) => void;
}

export function InvestorDashboard({
  applications,
  assessments,
  onSelectApp,
  onNavigate,
  onCommitIllustrativeFunding,
}: InvestorDashboardProps) {
  const [pledgeTarget, setPledgeTarget] = useState<FarmerApplication | null>(null);
  const [pledgeAmount, setPledgeAmount] = useState<number>(150000);
  const [pledgeSuccess, setPledgeSuccess] = useState<string | null>(null);

  const totalCommitted = applications.reduce((sum, a) => sum + a.fundedAmountNgn, 0);
  const totalRequested = applications.reduce((sum, a) => sum + a.equipmentCostNgn, 0);
  const activeAssets = applications.filter(
    (a) => a.stage === "Active Repayment" || a.stage === "Dispatched by Supplier" || a.stage === "Ownership Transferred"
  ).length;

  const openPledgeModal = (app: FarmerApplication) => {
    const remaining = Math.max(0, app.equipmentCostNgn - app.fundedAmountNgn);
    setPledgeTarget(app);
    setPledgeAmount(remaining > 0 ? remaining : 50000);
  };

  const handleConfirmPledge = () => {
    if (!pledgeTarget || pledgeAmount <= 0) return;
    onCommitIllustrativeFunding(pledgeTarget.id, pledgeAmount);
    setPledgeSuccess(
      `Recorded illustrative demo pledge of ${formatNaira(pledgeAmount)} toward ${pledgeTarget.fullName}’s ${pledgeTarget.equipmentName}.`
    );
    setPledgeTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E1D8] pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#9A6F07]">
            Asset Financier Portal · Kwara Pilot Deals (Illustrative)
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-[#133A27] sm:text-3xl">
            Investor & Asset Financing Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#4A5850]">
            Review farmer applications paired with Gemini readiness analysis and fund verified equipment directly through partner suppliers.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-[#D4A838]/50 bg-[#F9F3E3] px-4 py-3 text-xs text-[#5C4305]">
        <span className="font-semibold text-[#133A27]">Simulation Notice: </span>
        Portfolio totals, target returns, and funding pledges in this view are illustrative demonstration records—no real financial settlement occurs.
      </div>

      {pledgeSuccess && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#15803D]/30 bg-[#E8F1EC] px-4 py-3 text-sm text-[#133A27]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" />
            <span>{pledgeSuccess}</span>
          </div>
          <button
            type="button"
            onClick={() => setPledgeSuccess(null)}
            className="text-xs text-[#5E6D63] hover:text-[#133A27] cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Portfolio KPIs */}
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#E5E1D8] bg-[#E5E1D8] lg:grid-cols-4">
        <div className="bg-white p-5">
          <p className="text-xs text-[#5E6D63]">Illustrative Capital Pledged</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-[#133A27] tabular-nums">
            {formatNaira(totalCommitted)}
          </p>
          <p className="mt-1 text-xs text-[#6B7A70]">
            of {formatNaira(totalRequested)} requested
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-[#5E6D63]">Active Equipment Deals</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-[#133A27] tabular-nums">
            {applications.length}
          </p>
          <p className="mt-1 text-xs text-[#6B7A70]">{activeAssets} deployed in field</p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-[#5E6D63]">Illustrative Target Yield</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-[#9A6F07] tabular-nums">
            14% – 16% p.a.
          </p>
          <p className="mt-1 text-xs text-[#6B7A70]">Asset-backed, illustrative</p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-[#5E6D63]">Direct Supplier Settlement</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-[#15803D] tabular-nums">
            100%
          </p>
          <p className="mt-1 text-xs text-[#6B7A70]">Zero unverified cash disbursement</p>
        </div>
      </div>

      {/* Deal Cards */}
      <div className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#133A27]">
          Available & Active Equipment Opportunities
        </h2>

        <div className="grid grid-cols-1 gap-5">
          {applications.map((app) => {
            const pct = Math.min(100, Math.round((app.fundedAmountNgn / app.equipmentCostNgn) * 100));
            const remaining = Math.max(0, app.equipmentCostNgn - app.fundedAmountNgn);
            const ai = assessments[app.id];
            const surplus = Math.max(0, app.projectedMonthlyRevenueNgn - app.monthlyExpensesNgn);

            return (
              <article
                key={app.id}
                className="rounded-xl border border-[#E5E1D8] bg-white p-6"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[#E5E1D8] pb-4 lg:flex-row lg:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E6D63]">
                      <span className="font-mono font-medium text-[#9A6F07]">{app.id}</span>
                      <span aria-hidden="true">·</span>
                      <span>{app.communityLga}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#133A27]">{app.stage}</span>
                      {app.isDemoMusa && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#9A6F07]">Featured Kwara Scenario</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#133A27]">
                      {app.fullName} — {app.equipmentName}
                    </h3>
                    <p className="mt-1 text-xs text-[#4A5850]">
                      {app.farmingExperienceYears} yrs experience · {app.farmlandHectares} ha ({app.farmlandAccessType}) · {app.cooperativeName}
                    </p>
                  </div>

                  <div className="flex items-center gap-6 shrink-0">
                    <div>
                      <p className="text-[11px] text-[#6B7A70]">Asset Target (Illustrative)</p>
                      <p className="font-mono text-xl font-semibold text-[#133A27] tabular-nums">
                        {formatNaira(app.equipmentCostNgn)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#6B7A70]">Est. Monthly Surplus</p>
                      <p className="font-mono text-xl font-semibold text-[#15803D] tabular-nums">
                        {formatNaira(surplus)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-3 lg:col-span-7">
                    <p className="text-sm leading-relaxed text-[#3E4C43]">{app.productivityGoal}</p>

                    {ai ? (
                      <div className="rounded-lg border border-[#E5E1D8] bg-[#FAF8F4] p-3.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#133A27]">
                            AI Readiness: {ai.readinessTier}
                          </span>
                          <span className="text-[#5E6D63]">
                            Equipment Fit: {ai.equipmentSuitability.verdict}
                          </span>
                        </div>
                        <p className="mt-1.5 leading-relaxed text-[#4A5850]">{ai.readinessSummary}</p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between rounded-lg border border-[#E5E1D8] bg-[#FAF8F4] px-3.5 py-2.5 text-xs">
                        <span className="text-[#5E6D63]">
                          Live Gemini readiness assessment has not been run for this session yet.
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectApp(app.id);
                            onNavigate("assessment");
                          }}
                          className="inline-flex items-center gap-1 font-semibold text-[#133A27] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Sparkles className="h-3.5 w-3.5 text-[#9A6F07]" />
                          <span>Run AI Review</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#3E4C43]">Illustrative Funding Progress</span>
                        <span className="font-mono font-semibold text-[#133A27] tabular-nums">
                          {formatNaira(app.fundedAmountNgn)} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#ECE8DF]">
                        <div
                          className="h-full rounded-full bg-[#133A27] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="mt-1.5 font-mono text-[11px] text-[#6B7A70] tabular-nums">
                        {remaining > 0
                          ? `${formatNaira(remaining)} remaining to complete asset purchase`
                          : "100% illustrative funding allocated · Ready for supplier dispatch"}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {remaining > 0 ? (
                        <button
                          type="button"
                          onClick={() => openPledgeModal(app)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#133A27] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#1B4D35] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>Commit Illustrative Pledge</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            onSelectApp(app.id);
                            onNavigate("tracker");
                          }}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#15803D] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#166534] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>Track Asset Ownership</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          onSelectApp(app.id);
                          onNavigate("assessment");
                        }}
                        className="rounded-lg border border-[#D5CFC3] bg-white px-3.5 py-2.5 text-xs font-medium text-[#133A27] hover:border-[#133A27] whitespace-nowrap cursor-pointer"
                      >
                        Inspect File
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Pledge Simulation Modal */}
      {pledgeTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-xl border border-[#E5E1D8] bg-white p-6">
            <div className="flex items-start justify-between gap-3 border-b border-[#E5E1D8] pb-3">
              <div>
                <p className="text-xs font-medium text-[#9A6F07]">Illustrative Funding Simulation</p>
                <h3 className="font-display text-lg font-semibold text-[#133A27]">
                  Fund {pledgeTarget.fullName}’s Equipment
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPledgeTarget(null)}
                className="rounded p-1 text-[#6B7A70] hover:text-[#133A27] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="rounded-lg bg-[#FAF8F4] p-3.5 text-xs">
                <p className="font-semibold text-[#133A27]">{pledgeTarget.equipmentName}</p>
                <p className="mt-1 text-[#5E6D63]">
                  Remaining target:{" "}
                  <span className="font-mono font-semibold text-[#133A27] tabular-nums">
                    {formatNaira(Math.max(0, pledgeTarget.equipmentCostNgn - pledgeTarget.fundedAmountNgn))}
                  </span>
                </p>
              </div>

              <div>
                <label htmlFor="pledge-amount" className="block text-xs font-medium text-[#3E4C43]">
                  Illustrative Pledge Amount (₦)
                </label>
                <input
                  id="pledge-amount"
                  type="number"
                  min={25000}
                  max={Math.max(25000, pledgeTarget.equipmentCostNgn - pledgeTarget.fundedAmountNgn)}
                  step={25000}
                  value={pledgeAmount}
                  onChange={(e) => setPledgeAmount(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] px-3 py-2 font-mono text-sm font-semibold text-[#133A27] tabular-nums focus:border-[#133A27] focus:outline-none"
                />
                <div className="mt-2 flex gap-2">
                  {[100000, 150000, pledgeTarget.equipmentCostNgn - pledgeTarget.fundedAmountNgn]
                    .filter((v, i, arr) => v > 0 && arr.indexOf(v) === i)
                    .map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setPledgeAmount(preset)}
                        className="rounded border border-[#D5CFC3] bg-[#FAF8F4] px-2.5 py-1 font-mono text-[11px] text-[#133A27] hover:border-[#133A27] cursor-pointer"
                      >
                        {formatNaira(preset)}
                      </button>
                    ))}
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-[#6B7A70]">
                Demo notice: Confirming updates the platform’s illustrative funding progress and notification trail. No real payment is processed.
              </p>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setPledgeTarget(null)}
                  className="rounded-lg border border-[#D5CFC3] px-4 py-2 text-xs font-medium text-[#3E4C43] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmPledge}
                  className="rounded-lg bg-[#133A27] px-4 py-2 text-xs font-medium text-white hover:bg-[#1B4D35] cursor-pointer"
                >
                  Confirm Demo Pledge
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
