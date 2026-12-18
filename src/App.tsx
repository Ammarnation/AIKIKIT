import { useEffect, useRef, useState } from "react";
import { AiReadinessPanel } from "./components/AiReadinessPanel";
import { ApplicantOnboarding } from "./components/ApplicantOnboarding";
import { EquipmentMarketplace } from "./components/EquipmentMarketplace";
import { FinancingSimulator } from "./components/FinancingSimulator";
import { InvestorDashboard } from "./components/InvestorDashboard";
import { LandingPage } from "./components/LandingPage";
import { OperationsStatus } from "./components/OperationsStatus";
import { RepaymentTracker } from "./components/RepaymentTracker";
import { WorkspaceShell } from "./components/WorkspaceShell";
import {
  buildIllustrativeFallbackAssessment,
  EQUIPMENT_CATALOG,
  INITIAL_APPLICATIONS,
  INITIAL_ASSESSMENTS,
  INITIAL_NOTIFICATIONS,
  ZAINAB_TAILOR_DEMO,
} from "./data/mockData";
import type {
  AiReadinessAssessment,
  ApplicantProfile,
  ApplicationStage,
  NotificationItem,
  WorkspaceSection,
} from "./types/aikikit";
import { formatNaira } from "./utils/financing";

function isValidAssessmentPayload(raw: unknown): raw is AiReadinessAssessment {
  if (!raw || typeof raw !== "object") return false;
  const a = raw as Partial<AiReadinessAssessment>;
  return (
    typeof a.readinessScore === "number" &&
    Number.isFinite(a.readinessScore) &&
    typeof a.readinessTier === "string" &&
    typeof a.readinessSummary === "string" &&
    a.readinessSummary.trim().length > 0 &&
    Array.isArray(a.applicantStrengths) &&
    a.applicantStrengths.length > 0 &&
    Array.isArray(a.potentialRisks) &&
    a.potentialRisks.length > 0 &&
    Boolean(a.equipmentSuitability && typeof a.equipmentSuitability.rationale === "string") &&
    Boolean(
      a.repaymentCapacityAnalysis &&
        typeof a.repaymentCapacityAnalysis.estimatedMonthlySurplusNgn === "number"
    ) &&
    Array.isArray(a.recommendations) &&
    a.recommendations.length > 0 &&
    Array.isArray(a.nextSteps) &&
    a.nextSteps.length > 0
  );
}

const STORAGE_KEY = "aikikit_demo_state_v3";

interface PersistedState {
  applications: ApplicantProfile[];
  assessments: Record<string, AiReadinessAssessment>;
  notifications: NotificationItem[];
  selectedAppId: string;
}

function normalizeCachedAssessments(
  raw: Record<string, AiReadinessAssessment> | undefined
): Record<string, AiReadinessAssessment> {
  if (!raw || typeof raw !== "object") return INITIAL_ASSESSMENTS;
  const normalized: Record<string, AiReadinessAssessment> = {};
  for (const [id, entry] of Object.entries(raw)) {
    if (!entry || typeof entry !== "object") continue;
    const looksLikeSample = Boolean(
      entry.isSampleFallback ||
        entry.providerUsed === "Sample" ||
        entry.modelUsed?.includes("Illustrative")
    );
    if (looksLikeSample && INITIAL_ASSESSMENTS[id]) {
      normalized[id] = {
        ...INITIAL_ASSESSMENTS[id],
        ...entry,
        readinessScore:
          typeof entry.readinessScore === "number"
            ? entry.readinessScore
            : INITIAL_ASSESSMENTS[id].readinessScore,
        nextSteps:
          Array.isArray(entry.nextSteps) && entry.nextSteps.length > 0
            ? entry.nextSteps
            : INITIAL_ASSESSMENTS[id].nextSteps,
        providerUsed: "Sample",
        isSampleFallback: true,
        modelUsed: INITIAL_ASSESSMENTS[id].modelUsed,
      };
    } else if (looksLikeSample) {
      normalized[id] = {
        ...entry,
        providerUsed: "Sample",
        isSampleFallback: true,
      };
    } else {
      normalized[id] = entry;
    }
  }
  return normalized;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (Array.isArray(parsed.applications) && parsed.applications.length > 0) {
        return {
          applications: parsed.applications,
          assessments: normalizeCachedAssessments(parsed.assessments),
          notifications: parsed.notifications ?? INITIAL_NOTIFICATIONS,
          selectedAppId: parsed.selectedAppId ?? parsed.applications[0].id,
        };
      }
    }
  } catch {
    // Fallback to default multi-sector seed data
  }
  return {
    applications: INITIAL_APPLICATIONS,
    assessments: INITIAL_ASSESSMENTS,
    notifications: INITIAL_NOTIFICATIONS,
    selectedAppId: ZAINAB_TAILOR_DEMO.id,
  };
}

export default function App() {
  const initial = loadInitialState();

  const [section, setSection] = useState<WorkspaceSection>("landing");
  const [applications, setApplications] = useState<ApplicantProfile[]>(initial.applications);
  const [assessments, setAssessments] = useState<Record<string, AiReadinessAssessment>>(
    initial.assessments
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(initial.notifications);
  const [selectedAppId, setSelectedAppId] = useState<string>(initial.selectedAppId);
  const [preselectedEquipmentId, setPreselectedEquipmentId] = useState<string | null>(null);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const inFlightAssessmentRef = useRef<string | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        applications,
        assessments,
        notifications,
        selectedAppId,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [applications, assessments, notifications, selectedAppId]);

  const selectedApplication =
    applications.find((a) => a.id === selectedAppId) ?? applications[0] ?? ZAINAB_TAILOR_DEMO;

  const pushNotification = (
    title: string,
    detail: string,
    category: NotificationItem["category"]
  ) => {
    const newItem: NotificationItem = {
      id: `notif-${Date.now()}`,
      title,
      detail,
      timestamp: "Just now",
      category,
      read: false,
    };
    setNotifications((prev) => [newItem, ...prev]);
  };

  const runAiAssessment = async (app: ApplicantProfile) => {
    if (inFlightAssessmentRef.current) {
      return;
    }
    inFlightAssessmentRef.current = app.id;
    setAiLoading(true);
    setAiError(null);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 30000);

    try {
      const res = await fetch("/api/assess-applicant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(app),
        signal: controller.signal,
      });
      const data = (await res.json()) as {
        assessment?: AiReadinessAssessment;
        assessedAt?: string;
        providerUsed?: "Groq" | "Gemini";
        modelUsed?: string;
        fallbackUsed?: boolean;
        error?: string;
      };

      if (!res.ok || !data.assessment) {
        throw new Error(data.error || "Failed to generate live AI readiness assessment.");
      }

      if (!isValidAssessmentPayload(data.assessment)) {
        throw new Error("Live AI service returned an incomplete assessment structure.");
      }

      const fullAssessment: AiReadinessAssessment = {
        ...data.assessment,
        assessedAt: data.assessedAt ?? new Date().toISOString(),
        providerUsed: data.providerUsed ?? "Groq",
        modelUsed: data.modelUsed,
        fallbackUsed: Boolean(data.fallbackUsed),
        isSampleFallback: false,
      };

      setAssessments((prev) => ({ ...prev, [app.id]: fullAssessment }));
      setApplications((prev) =>
        prev.map((item) =>
          item.id === app.id && item.stage === "Submitted"
            ? { ...item, stage: "AI Assessed" }
            : item
        )
      );
      pushNotification(
        `${fullAssessment.providerUsed} AI Readiness completed for ${app.fullName}`,
        `${app.industrySector} review (${fullAssessment.readinessScore}/100 · ${fullAssessment.readinessTier}) for ${app.equipmentName} (${formatNaira(
          app.equipmentCostNgn
        )}).`,
        "AI Assessment"
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error && err.name === "AbortError"
          ? "Request timed out while waiting for the AI readiness service. Showing illustrative sample data below."
          : err instanceof Error
          ? err.message
          : "Unexpected error contacting AI service.";
      setAiError(message);

      setAssessments((prev) => {
        const current = prev[app.id];
        if (current && !current.isSampleFallback) {
          return prev;
        }
        return {
          ...prev,
          [app.id]: buildIllustrativeFallbackAssessment(app),
        };
      });
    } finally {
      window.clearTimeout(timeoutId);
      inFlightAssessmentRef.current = null;
      setAiLoading(false);
    }
  };

  const handleSaveApplication = (app: ApplicantProfile, runAiAfter = false) => {
    const previous = applications.find((item) => item.id === app.id);
    const underwritingChanged =
      previous &&
      (previous.equipmentId !== app.equipmentId ||
        previous.industrySector !== app.industrySector ||
        previous.occupation !== app.occupation ||
        previous.experienceYears !== app.experienceYears ||
        previous.currentMonthlyRevenueNgn !== app.currentMonthlyRevenueNgn ||
        previous.projectedMonthlyRevenueNgn !== app.projectedMonthlyRevenueNgn ||
        previous.monthlyExpensesNgn !== app.monthlyExpensesNgn ||
        previous.desiredTenureMonths !== app.desiredTenureMonths);

    setApplications((prev) => {
      const exists = prev.some((item) => item.id === app.id);
      if (exists) {
        return prev.map((item) => (item.id === app.id ? app : item));
      }
      return [app, ...prev];
    });
    if (underwritingChanged) {
      setAssessments((prev) => {
        const next = { ...prev };
        delete next[app.id];
        return next;
      });
    }
    setSelectedAppId(app.id);
    setPreselectedEquipmentId(null);
    pushNotification(
      `Application saved for ${app.fullName} (${app.occupation})`,
      `Requested ${app.equipmentName} (${formatNaira(app.equipmentCostNgn)}) in ${app.cityOrArea}.`,
      "Application"
    );

    if (runAiAfter) {
      setSection("assessment");
      void runAiAssessment(app);
    }
  };

  const handleMarkMatchedForInvestors = (appId: string) => {
    const target = applications.find((a) => a.id === appId);
    if (!target) return;
    if (target.stage !== "Submitted" && target.stage !== "AI Assessed") {
      return;
    }

    setApplications((prev) =>
      prev.map((item) =>
        item.id === appId ? { ...item, stage: "Equipment Matched" } : item
      )
    );
    pushNotification(
      `${target.fullName} published to Investor Deal Flow`,
      `${target.industrySector}: ${target.equipmentName} (${formatNaira(
        target.equipmentCostNgn
      )}) ready for financier allocation.`,
      "Investor"
    );
  };

  const handleCommitIllustrativeFunding = (appId: string, amountNgn: number) => {
    const target = applications.find((a) => a.id === appId);
    if (!target || !Number.isFinite(amountNgn) || amountNgn <= 0) return;

    const remaining = Math.max(0, target.equipmentCostNgn - target.fundedAmountNgn);
    const appliedAmount = Math.min(remaining, Math.round(amountNgn));
    if (appliedAmount <= 0) return;

    const nextFunded = target.fundedAmountNgn + appliedAmount;
    const reachedFull = nextFunded >= target.equipmentCostNgn;
    const nextStage: ApplicationStage = reachedFull ? "Investor Funded" : target.stage;

    setApplications((prev) =>
      prev.map((item) =>
        item.id === appId
          ? {
              ...item,
              fundedAmountNgn: nextFunded,
              stage: nextStage,
            }
          : item
      )
    );

    pushNotification(
      `Illustrative pledge recorded for ${target.fullName}`,
      reachedFull
        ? `${formatNaira(appliedAmount)} demo pledge reached 100% asset target. Ready for supplier dispatch.`
        : `${formatNaira(appliedAmount)} demo pledge added toward equipment funding target.`,
      "Investor"
    );
  };

  const handleAdvanceStage = (appId: string, nextStage: ApplicationStage) => {
    const target = applications.find((a) => a.id === appId);
    setApplications((prev) =>
      prev.map((item) => {
        if (item.id !== appId) return item;
        return {
          ...item,
          stage: nextStage,
          fundedAmountNgn:
            nextStage === "Dispatched by Supplier" || nextStage === "Active Repayment"
              ? item.equipmentCostNgn
              : item.fundedAmountNgn,
        };
      })
    );
    if (target) {
      pushNotification(
        `${target.fullName} updated to "${nextStage}"`,
        `Workflow stage updated for ${target.equipmentName} (${target.id}).`,
        nextStage === "Dispatched by Supplier" ? "Supplier" : "Application"
      );
    }
  };

  const handleRecordIllustrativePayment = (appId: string) => {
    const target = applications.find((a) => a.id === appId);
    if (!target) return;

    const nextPaid = Math.min(target.totalInstallments, target.paidInstallments + 1);
    const completed = nextPaid >= target.totalInstallments;

    setApplications((prev) =>
      prev.map((item) =>
        item.id === appId
          ? {
              ...item,
              paidInstallments: nextPaid,
              fundedAmountNgn: item.equipmentCostNgn,
              stage: completed ? "Ownership Transferred" : "Active Repayment",
            }
          : item
      )
    );

    pushNotification(
      `Illustrative installment #${nextPaid} recorded for ${target.fullName}`,
      completed
        ? `Final installment complete — 100% illustrative ownership transferred for ${target.equipmentName}.`
        : `${nextPaid} of ${target.totalInstallments} installments logged on ${target.equipmentName}.`,
      "Repayment"
    );
  };

  const handleLaunchApplicantDemo = (applicantId: string) => {
    const target = applications.find((a) => a.id === applicantId) ?? applications[0];
    if (!target) return;
    setSelectedAppId(target.id);
    setAiError(null);
    setSection("assessment");
    if (!assessments[target.id]) {
      void runAiAssessment(target);
    }
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setApplications(INITIAL_APPLICATIONS);
    setAssessments(INITIAL_ASSESSMENTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setSelectedAppId(ZAINAB_TAILOR_DEMO.id);
    setPreselectedEquipmentId(null);
    setAiError(null);
  };

  const handleSelectApp = (id: string) => {
    setSelectedAppId(id);
    setAiError(null);
    setPreselectedEquipmentId(null);
  };

  const handleNavigate = (next: WorkspaceSection) => {
    setSection(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (section === "landing") {
    return (
      <LandingPage
        onNavigate={handleNavigate}
        onLaunchApplicantDemo={handleLaunchApplicantDemo}
      />
    );
  }

  return (
    <WorkspaceShell
      activeSection={section}
      onNavigate={handleNavigate}
      applications={applications}
      selectedAppId={selectedApplication.id}
      onSelectApp={handleSelectApp}
      notifications={notifications}
      onMarkAllRead={() =>
        setNotifications((prev) => prev.map((item) => ({ ...item, read: true })))
      }
      onResetDemo={handleResetDemo}
    >
      {section === "apply" && (
        <ApplicantOnboarding
          selectedApplication={selectedApplication}
          preselectedEquipmentId={preselectedEquipmentId}
          onSaveApplication={handleSaveApplication}
        />
      )}

      {section === "assessment" && (
        <AiReadinessPanel
          application={selectedApplication}
          allApplications={applications}
          assessment={assessments[selectedApplication.id]}
          isLoading={aiLoading}
          errorMessage={aiError}
          onSelectApp={handleSelectApp}
          onRunAssessment={runAiAssessment}
          onNavigate={handleNavigate}
          onMarkMatchedForInvestors={handleMarkMatchedForInvestors}
        />
      )}

      {section === "marketplace" && (
        <EquipmentMarketplace
          onSelectForApplication={(equipId) => {
            const equip = EQUIPMENT_CATALOG.find((e) => e.id === equipId);
            setPreselectedEquipmentId(equip?.id ?? null);
            handleNavigate("apply");
          }}
          onSimulateEquipment={(equipId) => {
            setPreselectedEquipmentId(equipId);
            handleNavigate("simulator");
          }}
        />
      )}

      {section === "simulator" && (
        <FinancingSimulator
          selectedApplication={selectedApplication}
          preselectedEquipmentId={preselectedEquipmentId}
        />
      )}

      {section === "investor" && (
        <InvestorDashboard
          applications={applications}
          assessments={assessments}
          onSelectApp={handleSelectApp}
          onNavigate={handleNavigate}
          onCommitIllustrativeFunding={handleCommitIllustrativeFunding}
        />
      )}

      {section === "tracker" && (
        <RepaymentTracker
          application={selectedApplication}
          onRecordIllustrativePayment={handleRecordIllustrativePayment}
          onNavigate={handleNavigate}
        />
      )}

      {section === "operations" && (
        <OperationsStatus
          applications={applications}
          selectedApplication={selectedApplication}
          notifications={notifications}
          onSelectApp={handleSelectApp}
          onAdvanceStage={handleAdvanceStage}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((item) => ({ ...item, read: true })))
          }
          onNavigate={handleNavigate}
        />
      )}
    </WorkspaceShell>
  );
}
