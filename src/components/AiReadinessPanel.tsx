import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import type { AiReadinessAssessment, ApplicantProfile, WorkspaceSection } from "../types/aikikit";
import { formatNaira } from "../utils/financing";

interface AiReadinessPanelProps {
  application: ApplicantProfile;
  allApplications: ApplicantProfile[];
  assessment: AiReadinessAssessment | undefined;
  isLoading: boolean;
  errorMessage: string | null;
  onSelectApp: (id: string) => void;
  onRunAssessment: (app: ApplicantProfile) => Promise<void>;
  onNavigate: (section: WorkspaceSection) => void;
  onMarkMatchedForInvestors: (appId: string) => void;
}

export function AiReadinessPanel({
  application,
  allApplications,
  assessment,
  isLoading,
  errorMessage,
  onSelectApp,
  onRunAssessment,
  onNavigate,
  onMarkMatchedForInvestors,
}: AiReadinessPanelProps) {
  const [matchConfirmed, setMatchConfirmed] = useState(false);

  const handlePublishToInvestors = () => {
    onMarkMatchedForInvestors(application.id);
    setMatchConfirmed(true);
  };

  const tierTone =
    assessment?.readinessTier === "High Readiness"
      ? "text-[#15803D]"
      : assessment?.readinessTier === "Moderate Readiness"
      ? "text-[#B45309]"
      : "text-[#B91C1C]";

  return (
    <div className="space-y-6">
      {/* Cross-Applicant Quick Comparison Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E1D8] bg-white p-3">
        <span className="px-2 text-xs font-medium text-[#5E6D63]">
          Compare Occupation Assessments:
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {allApplications.map((app) => {
            const active = app.id === application.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => {
                  setMatchConfirmed(false);
                  onSelectApp(app.id);
                }}
                className={`max-w-full truncate rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-[#133A27] text-white"
                    : "bg-[#FAF8F4] text-[#3E4C43] hover:bg-[#E8F1EC] hover:text-[#133A27]"
                }`}
              >
                {app.fullName} · {app.industrySector}
              </button>
            );
          })}
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E1D8] pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#9A6F07]">
            Occupation-Specific AI Readiness Review · {application.industrySector} · {application.id}
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-[#133A27] sm:text-3xl">
            {application.fullName} — {application.occupation}
          </h1>
          <p className="mt-1 text-sm text-[#4A5850]">
            {application.equipmentName} · {application.cityOrArea}, {application.state} ·{" "}
            <span className="font-mono font-medium text-[#133A27] tabular-nums">
              {formatNaira(application.equipmentCostNgn)}
            </span>{" "}
            (Illustrative Cost)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            disabled={isLoading}
            onClick={() => onRunAssessment(application)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#133A27] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1B4D35] disabled:cursor-not-allowed disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isLoading ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span>Analysing {application.industrySector}...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 text-[#D4A838]" />
                <span>{assessment ? "Re-run Live AI Assessment" : "Run Live AI Assessment"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Input Snapshot Strip */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E5E1D8] bg-[#E5E1D8] sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white p-4">
          <p className="text-xs text-[#5E6D63]">Trade Experience</p>
          <p className="mt-1 font-mono text-base font-semibold text-[#133A27] tabular-nums">
            {application.experienceYears} Years
          </p>
          <p className="mt-0.5 truncate text-xs text-[#6B7A70]">{application.occupation}</p>
        </div>
        <div className="bg-white p-4">
          <p className="text-xs text-[#5E6D63]">Workspace / Land Access</p>
          <p className="mt-1 truncate text-sm font-semibold text-[#133A27]">
            {application.workspaceVerified ? "Verified Setup" : "Pending Check"}
          </p>
          <p className="mt-0.5 truncate text-xs text-[#6B7A70]">{application.workspaceAccessType}</p>
        </div>
        <div className="bg-white p-4">
          <p className="text-xs text-[#5E6D63]">Illustrative Revenue Lift</p>
          <p className="mt-1 font-mono text-base font-semibold text-[#15803D] tabular-nums">
            {formatNaira(application.currentMonthlyRevenueNgn)} →{" "}
            {formatNaira(application.projectedMonthlyRevenueNgn)}
          </p>
          <p className="mt-0.5 text-xs text-[#6B7A70]">Estimated monthly gross</p>
        </div>
        <div className="bg-white p-4">
          <p className="text-xs text-[#5E6D63]">Illustrative Monthly Surplus</p>
          <p className="mt-1 font-mono text-base font-semibold text-[#133A27] tabular-nums">
            {formatNaira(
              Math.max(0, application.projectedMonthlyRevenueNgn - application.monthlyExpensesNgn)
            )}
          </p>
          <p className="mt-0.5 text-xs text-[#6B7A70]">
            Over {application.desiredTenureMonths}-month tenure
          </p>
        </div>
      </div>

      {/* Error State */}
      {errorMessage && (
        <div className="rounded-xl border border-[#B91C1C]/35 bg-[#FEF2F2] p-5">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]" />
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#991B1B]">
                Live AI Providers Unavailable — Showing Illustrative Sample Data
              </p>
              <p className="text-xs leading-relaxed text-[#7F1D1D]">{errorMessage}</p>
              <div className="rounded-lg border border-[#B91C1C]/20 bg-white/85 p-3 text-xs leading-relaxed text-[#7F1D1D]">
                <p>
                  <span className="font-semibold">Provider status: </span>
                  {errorMessage.includes("GROQ_API_KEY") || errorMessage.includes("No live AI provider")
                    ? "Configure GROQ_API_KEY in Settings > Secrets to enable live Groq readiness assessments (with Gemini retained as an optional fallback when configured)."
                    : "Both primary Groq and configured fallback checks could not complete. Verify GROQ_API_KEY in Settings > Secrets and click Retry Assessment."}
                </p>
                {assessment && (
                  <p className="mt-1.5 text-[#4A5850]">
                    The report below is explicitly marked as illustrative sample data and is not a live AI result.
                  </p>
                )}
              </div>
              <button
                type="button"
                disabled={isLoading}
                onClick={() => onRunAssessment(application)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#B91C1C]/40 bg-white px-3.5 py-1.5 text-xs font-medium text-[#991B1B] hover:bg-[#FEE2E2] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry Live Assessment</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="space-y-5 rounded-xl border border-[#E5E1D8] bg-white p-6" aria-busy="true">
          <div className="flex items-center gap-3 text-sm font-medium text-[#133A27]">
            <RefreshCw className="h-4 w-4 animate-spin text-[#9A6F07]" />
            <span>
              Evaluating {application.fullName}’s {application.occupation.toLowerCase()} track record, customer demand, equipment suitability, and illustrative repayment capacity...
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="h-28 animate-pulse rounded-lg bg-[#F4F0E8]" />
            <div className="h-28 animate-pulse rounded-lg bg-[#F4F0E8]" />
          </div>
          <div className="h-24 animate-pulse rounded-lg bg-[#F4F0E8]" />
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !assessment && !errorMessage && (
        <div className="rounded-xl border border-[#E5E1D8] bg-white p-8 text-center">
          <Sparkles className="mx-auto h-7 w-7 text-[#9A6F07]" />
          <h2 className="mt-3 font-display text-xl font-semibold text-[#133A27]">
            Ready for Occupation-Specific AI Evaluation
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#4A5850]">
            Run the live Groq AI readiness review for {application.fullName} ({application.occupation}) to evaluate trade-specific criteria, {application.equipmentName} suitability, and illustrative cashflow resilience.
          </p>
          <button
            type="button"
            disabled={isLoading}
            onClick={() => onRunAssessment(application)}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#133A27] px-6 py-3 text-sm font-medium text-white hover:bg-[#1B4D35] disabled:cursor-not-allowed disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[#D4A838]" />
            <span>Generate Readiness Assessment Now</span>
          </button>
        </div>
      )}

      {/* Populated AI Assessment Report */}
      {!isLoading && assessment && (() => {
        const isSample = Boolean(
          assessment.isSampleFallback ||
            assessment.providerUsed === "Sample" ||
            assessment.modelUsed?.includes("Illustrative")
        );
        return (
        <div className="space-y-6">
          {isSample && (
            <div className="rounded-xl border border-[#9A6F07]/45 bg-[#FFFBEB] p-4 text-xs leading-relaxed text-[#78350F]">
              <span className="font-semibold text-[#133A27]">Illustrative Sample Data (Not Live AI): </span>
              This report is pre-run or fallback sample data for demonstration walkthroughs. Click{" "}
              <span className="font-semibold">Re-run Live AI Assessment</span> to generate a live evaluation via Groq.
            </div>
          )}

          <div className="rounded-xl border border-[#D4A838]/50 bg-[#F9F3E3] p-4 text-xs leading-relaxed text-[#5C4305]">
            <span className="font-semibold text-[#133A27]">Advisory Notice: </span>
            {assessment.advisoryDisclaimer}
          </div>

          <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E5E1D8] pb-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-baseline gap-4 sm:gap-6">
                <div>
                  <p className="text-xs font-medium text-[#5E6D63]">
                    Readiness Band ({application.industrySector})
                  </p>
                  <h2 className={`mt-1 font-display text-2xl font-semibold ${tierTone}`}>
                    {assessment.readinessTier}
                  </h2>
                </div>
                {typeof assessment.readinessScore === "number" && (
                  <div className="sm:border-l sm:border-[#E5E1D8] sm:pl-5">
                    <p className="text-xs font-medium text-[#5E6D63]">Advisory Readiness Index</p>
                    <p className="mt-1 font-mono text-2xl font-semibold text-[#133A27] tabular-nums">
                      {assessment.readinessScore}
                      <span className="text-sm font-normal text-[#6B7A70]"> / 100</span>
                    </p>
                  </div>
                )}
              </div>
              <div className="text-xs text-[#6B7A70] sm:text-right">
                <p className="font-medium text-[#133A27]">
                  {isSample
                    ? "Source: Illustrative Sample Data"
                    : assessment.providerUsed === "Gemini"
                    ? "Provider: Gemini (Optional Fallback)"
                    : "Provider: Groq (Live AI)"}
                </p>
                <p>Model: {assessment.modelUsed || "Pending"}</p>
                {assessment.assessedAt && (
                  <p className="font-mono tabular-nums">
                    {new Date(assessment.assessedAt).toLocaleString()}
                  </p>
                )}
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#2C3831]">
              {assessment.readinessSummary}
            </p>

            {assessment.occupationCriteriaEvaluated?.length > 0 && (
              <div className="mt-4 border-t border-[#E5E1D8] pt-4">
                <p className="text-xs font-semibold text-[#133A27]">
                  Occupation-Specific Criteria Applied
                </p>
                <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-[#4A5850] sm:grid-cols-2">
                  {assessment.occupationCriteriaEvaluated.map((crit, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono text-[#9A6F07]">0{idx + 1}.</span>
                      <span>{crit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
              <div className="flex items-center gap-2 border-b border-[#E5E1D8] pb-3">
                <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                <h3 className="font-display text-lg font-semibold text-[#133A27]">
                  Applicant Strengths
                </h3>
              </div>
              <div className="mt-4 divide-y divide-[#E5E1D8]">
                {assessment.applicantStrengths.map((s, idx) => (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-sm font-semibold text-[#133A27]">{s.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5850]">{s.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
              <div className="flex items-center gap-2 border-b border-[#E5E1D8] pb-3">
                <AlertTriangle className="h-4 w-4 text-[#B45309]" />
                <h3 className="font-display text-lg font-semibold text-[#133A27]">
                  Potential Risks & Mitigations
                </h3>
              </div>
              <div className="mt-4 divide-y divide-[#E5E1D8]">
                {assessment.potentialRisks.map((r, idx) => (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[#133A27]">{r.risk}</p>
                      <span
                        className={`shrink-0 text-xs font-medium ${
                          r.severity === "Elevated"
                            ? "text-[#B91C1C]"
                            : r.severity === "Moderate"
                            ? "text-[#B45309]"
                            : "text-[#15803D]"
                        }`}
                      >
                        {r.severity} Risk
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5850]">
                      <span className="font-medium text-[#133A27]">Mitigation: </span>
                      {r.mitigation}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E1D8] pb-3">
                <h3 className="font-display text-lg font-semibold text-[#133A27]">
                  Equipment Suitability & Recommendations
                </h3>
                <span className="text-xs font-semibold text-[#15803D]">
                  {assessment.equipmentSuitability.verdict}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#3E4C43]">
                {assessment.equipmentSuitability.rationale}
              </p>
              <ul className="mt-4 space-y-2 border-t border-[#E5E1D8] pt-3 text-xs text-[#4A5850]">
                {assessment.equipmentSuitability.technicalFitNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#133A27]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              {assessment.equipmentSuitability.recommendedAlternatives?.length > 0 && (
                <div className="mt-4 border-t border-[#E5E1D8] pt-3 text-xs">
                  <p className="font-semibold text-[#133A27]">
                    Complementary / Alternative Equipment Options:
                  </p>
                  <ul className="mt-1.5 space-y-1 text-[#4A5850]">
                    {assessment.equipmentSuitability.recommendedAlternatives.map((alt, idx) => (
                      <li key={idx}>· {alt}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E1D8] pb-3">
                <h3 className="font-display text-lg font-semibold text-[#133A27]">
                  Illustrative Repayment Capacity
                </h3>
                <span className="font-mono text-xs font-semibold text-[#133A27] tabular-nums">
                  {formatNaira(assessment.repaymentCapacityAnalysis.estimatedMonthlySurplusNgn)} / mo
                </span>
              </div>
              <div className="mt-3 space-y-3 text-xs leading-relaxed text-[#4A5850]">
                <div>
                  <span className="font-semibold text-[#133A27]">Recommended Cadence: </span>
                  {assessment.repaymentCapacityAnalysis.recommendedCadence}
                </div>
                <div>
                  <span className="font-semibold text-[#133A27]">Sensitivity & Stress Note: </span>
                  {assessment.repaymentCapacityAnalysis.stressTestNote}
                </div>
              </div>
            </section>
          </div>

          <section className="rounded-xl border border-[#E5E1D8] bg-white p-6 space-y-5">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#133A27]">
                  Actionable Recommendations
                </h3>
                <ol className="mt-3 space-y-2 text-sm text-[#3E4C43]">
                  {assessment.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#9A6F07]">
                        0{idx + 1}.
                      </span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {assessment.nextSteps && assessment.nextSteps.length > 0 && (
                <div className="border-t border-[#E5E1D8] pt-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
                  <h3 className="font-display text-lg font-semibold text-[#133A27]">
                    Immediate Next Steps
                  </h3>
                  <ol className="mt-3 space-y-2 text-sm text-[#3E4C43]">
                    {assessment.nextSteps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-0.5 font-mono text-xs font-semibold text-[#15803D]">
                          0{idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>

            <div className="border-t border-[#E5E1D8] pt-4">
              <h3 className="font-display text-lg font-semibold text-[#133A27]">
                Explanation of Assessment
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#425047]">
                {assessment.assessmentExplanation}
              </p>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E5E1D8] bg-[#FAF8F4] p-5">
            <div className="text-sm text-[#3E4C43]">
              {matchConfirmed ? (
                <span className="font-medium text-[#15803D]">
                  Application marked Equipment Matched in the Investor Deal Pool.
                </span>
              ) : (
                <span>
                  Proceed with {application.fullName}’s equipment request to financing simulation or investor review.
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate("simulator")}
                className="rounded-lg border border-[#D5CFC3] bg-white px-4 py-2 text-xs font-medium text-[#133A27] hover:border-[#133A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Simulate Terms
              </button>
              <button
                type="button"
                onClick={() => {
                  handlePublishToInvestors();
                  onNavigate("investor");
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#133A27] px-4 py-2 text-xs font-medium text-white hover:bg-[#1B4D35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Present to Investors</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
        );
      })()}
    </div>
  );
}
