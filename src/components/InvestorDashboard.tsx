import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import type {
  AiReadinessAssessment,
  ApplicantProfile,
  OccupationSector,
  WorkspaceSection,
} from "../types/aikikit";
import { formatNaira } from "../utils/financing";

interface InvestorDashboardProps {
  applications: ApplicantProfile[];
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
  const [sectorFilter, setSectorFilter] = useState<"All" | OccupationSector>("All");
  const [pledgeTarget, setPledgeTarget] = useState<ApplicantProfile | null>(null);
  const [pledgeAmount, setPledgeAmount] = useState<number>(150000);
  const [pledgeError, setPledgeError] = useState<string | null>(null);
  const [pledgeSuccess, setPledgeSuccess] = useState<string | null>(null);

  const availableSectors = useMemo(() => {
    const set = new Set<OccupationSector>();
    applications.forEach((a) => set.add(a.industrySector));
    return ["All" as const, ...Array.from(set)];
  }, [applications]);

  useEffect(() => {
    if (sectorFilter !== "All" && !availableSectors.includes(sectorFilter)) {
      setSectorFilter("All");
    }
  }, [availableSectors, sectorFilter]);

  const filteredApps = useMemo(() => {
    if (sectorFilter === "All") return applications;
    return applications.filter((a) => a.industrySector === sectorFilter);
  }, [applications, sectorFilter]);

  const totalCommitted = applications.reduce((sum, a) => sum + a.fundedAmountNgn, 0);
  const totalRequested = applications.reduce((sum, a) => sum + a.equipmentCostNgn, 0);
  const activeAssets = applications.filter(
    (a) =>
      a.stage === "Active Repayment" ||
      a.stage === "Dispatched by Supplier" ||
      a.stage === "Ownership Transferred"
  ).length;

  const openPledgeModal = (app: ApplicantProfile) => {
    const remaining = Math.max(0, app.equipmentCostNgn - app.fundedAmountNgn);
    setPledgeError(null);
    setPledgeTarget(app);
    setPledgeAmount(remaining > 0 ? remaining : 0);
  };

  const handleConfirmPledge = () => {
    if (!pledgeTarget) return;
    const remaining = Math.max(0, pledgeTarget.equipmentCostNgn - pledgeTarget.fundedAmountNgn);
    if (remaining <= 0) {
      setPledgeError("This equipment target is already 100% funded.");
      return;
    }
    if (!Number.isFinite(pledgeAmount) || pledgeAmount <= 0) {
      setPledgeError("Enter an illustrative pledge amount greater than ₦0.");
      return;
    }
    const rounded = Math.round(pledgeAmount);
    if (rounded > remaining) {
      setPledgeError(
        `Pledge amount cannot exceed the remaining equipment target of ${formatNaira(remaining)}.`
      );
      return;
    }

    onCommitIllustrativeFunding(pledgeTarget.id, rounded);
    setPledgeError(null);
    setPledgeSuccess(
      `Recorded illustrative demo pledge of ${formatNaira(rounded)} toward ${pledgeTarget.fullName}’s ${pledgeTarget.equipmentName}.`
    );
    setPledgeTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E1D8] pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#9A6F07]">
            Asset Financier Portal · Multi-Industry Deal Flow (Illustrative)
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-[#133A27] sm:text-3xl">
            Investor & Asset Financing Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#4A5850]">
            Diversify across skilled sectors—tailoring, auto diagnostics, fabrication, media, and agriculture—with direct supplier settlement and AI readiness analysis.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-[#D4A838]/50 bg-[#F9F3E3] px-4 py-3 text-xs text-[#5C4305]">
        <span className="font-semibold text-[#133A27]">Simulation Notice: </span>
        Portfolio metrics, target returns, and funding pledges in this view are illustrative demonstration records—no real financial settlement occurs.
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
          <p className="mt-1 text-xs text-[#6B7A70]">of {formatNaira(totalRequested)} requested</p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-[#5E6D63]">Industries Represented</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-[#133A27] tabular-nums">
            {availableSectors.length - 1} Sectors
          </p>
          <p className="mt-1 text-xs text-[#6B7A70]">{activeAssets} asset(s) currently deployed</p>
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

      {/* Industry Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold text-[#133A27]">
          Cross-Sector Equipment Opportunities
        </h2>
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E5E1D8] bg-white p-1">
          {availableSectors.map((sector) => {
            const active = sectorFilter === sector;
            return (
              <button
                key={sector}
                type="button"
                onClick={() => setSectorFilter(sector)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-[#133A27] text-white"
                    : "text-[#4A5850] hover:bg-[#FAF8F4] hover:text-[#133A27]"
                }`}
              >
                {sector}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {filteredApps.length === 0 ? (
          <div className="rounded-xl border border-[#E5E1D8] bg-white p-8 text-center">
            <p className="font-display text-lg font-semibold text-[#133A27]">
              No applications match the selected sector
            </p>
            <p className="mt-1 text-xs text-[#5E6D63]">
              Reset the sector filter to inspect all available multi-sector financing opportunities.
            </p>
            <button
              type="button"
              onClick={() => setSectorFilter("All")}
              className="mt-4 rounded-lg border border-[#D5CFC3] px-4 py-2 text-xs font-medium text-[#133A27] hover:border-[#133A27] cursor-pointer"
            >
              Show All Sectors
            </button>
          </div>
        ) : (
          filteredApps.map((app) => {
            const pct = Math.min(100, Math.round((app.fundedAmountNgn / app.equipmentCostNgn) * 100));
            const remaining = Math.max(0, app.equipmentCostNgn - app.fundedAmountNgn);
            const ai = assessments[app.id];
            const isSampleAi = Boolean(
              ai &&
                (ai.isSampleFallback ||
                  ai.providerUsed === "Sample" ||
                  ai.modelUsed?.includes("Illustrative"))
            );
            const surplus = Math.max(0, app.projectedMonthlyRevenueNgn - app.monthlyExpensesNgn);

            return (
              <article key={app.id} className="rounded-xl border border-[#E5E1D8] bg-white p-6">
                <div className="flex flex-col justify-between gap-4 border-b border-[#E5E1D8] pb-4 lg:flex-row lg:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E6D63]">
                      <span className="font-semibold text-[#9A6F07]">{app.industrySector}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[#5E6D63]">{app.id}</span>
                      <span aria-hidden="true">·</span>
                      <span>{app.cityOrArea}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#133A27]">{app.stage}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#133A27]">
                      {app.fullName} ({app.occupation}) — {app.equipmentName}
                    </h3>
                    <p className="mt-1 text-xs text-[#4A5850]">
                      {app.experienceYears} yrs experience · {app.workspaceAccessType} · {app.associationOrGuarantor}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 sm:gap-6 shrink-0">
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
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold text-[#133A27]">
                            AI Readiness: {ai.readinessTier}
                            {typeof ai.readinessScore === "number" ? ` (${ai.readinessScore}/100)` : ""}
                          </span>
                          <span className={isSampleAi ? "font-medium text-[#9A6F07]" : "font-medium text-[#15803D]"}>
                            {isSampleAi
                              ? "Illustrative Sample Data"
                              : `Live ${ai.providerUsed || "AI"} Assessment`}
                            {" · "}
                            {ai.equipmentSuitability.verdict}
                          </span>
                        </div>
                        <p className="mt-1.5 leading-relaxed text-[#4A5850]">{ai.readinessSummary}</p>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E5E1D8] bg-[#FAF8F4] px-3.5 py-2.5 text-xs">
                        <span className="text-[#5E6D63]">
                          Run live AI assessment to inspect {app.industrySector.toLowerCase()} readiness factors.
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
          })
        )}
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
                <p className="text-xs font-medium text-[#9A6F07]">
                  {pledgeTarget.industrySector} · Illustrative Funding Simulation
                </p>
                <h3 className="font-display text-lg font-semibold text-[#133A27]">
                  Fund {pledgeTarget.fullName}’s Equipment
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPledgeError(null);
                  setPledgeTarget(null);
                }}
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
                  min={1}
                  max={Math.max(1, pledgeTarget.equipmentCostNgn - pledgeTarget.fundedAmountNgn)}
                  step={25000}
                  value={Number.isFinite(pledgeAmount) ? pledgeAmount : ""}
                  onChange={(e) => {
                    const val = e.target.value === "" ? NaN : Number(e.target.value);
                    setPledgeAmount(val);
                    setPledgeError(null);
                  }}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] px-3 py-2 font-mono text-sm font-semibold text-[#133A27] tabular-nums focus:border-[#133A27] focus:outline-none"
                />
                {pledgeError && <p className="mt-1.5 text-xs text-[#B91C1C]">{pledgeError}</p>}
                <div className="mt-2 flex flex-wrap gap-2">
                  {[100000, 150000, pledgeTarget.equipmentCostNgn - pledgeTarget.fundedAmountNgn]
                    .filter(
                      (v, i, arr) =>
                        v > 0 &&
                        v <= Math.max(0, pledgeTarget.equipmentCostNgn - pledgeTarget.fundedAmountNgn) &&
                        arr.indexOf(v) === i
                    )
                    .map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setPledgeAmount(preset);
                          setPledgeError(null);
                        }}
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
                  onClick={() => {
                    setPledgeError(null);
                    setPledgeTarget(null);
                  }}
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
