import { useEffect, useState } from "react";
import { AiReadinessPanel } from "./components/AiReadinessPanel";
import { EquipmentMarketplace } from "./components/EquipmentMarketplace";
import { FarmerOnboarding } from "./components/FarmerOnboarding";
import { FinancingSimulator } from "./components/FinancingSimulator";
import { InvestorDashboard } from "./components/InvestorDashboard";
import { LandingPage } from "./components/LandingPage";
import { OperationsStatus } from "./components/OperationsStatus";
import { RepaymentTracker } from "./components/RepaymentTracker";
import { WorkspaceShell } from "./components/WorkspaceShell";
import {
  EQUIPMENT_CATALOG,
  INITIAL_APPLICATIONS,
  INITIAL_ASSESSMENTS,
  INITIAL_NOTIFICATIONS,
  MUSA_DEFAULT_APPLICATION,
} from "./data/mockData";
import type {
  AiReadinessAssessment,
  ApplicationStage,
  FarmerApplication,
  NotificationItem,
  WorkspaceSection,
} from "./types/aikikit";
import { formatNaira } from "./utils/financing";

const STORAGE_KEY = "aikikit_demo_state_v1";

interface PersistedState {
  applications: FarmerApplication[];
  assessments: Record<string, AiReadinessAssessment>;
  notifications: NotificationItem[];
  selectedAppId: string;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (Array.isArray(parsed.applications) && parsed.applications.length > 0) {
        return {
          applications: parsed.applications,
          assessments: parsed.assessments ?? INITIAL_ASSESSMENTS,
          notifications: parsed.notifications ?? INITIAL_NOTIFICATIONS,
          selectedAppId: parsed.selectedAppId ?? parsed.applications[0].id,
        };
      }
    }
  } catch {
    // Fallback to default seed data
  }
  return {
    applications: INITIAL_APPLICATIONS,
    assessments: INITIAL_ASSESSMENTS,
    notifications: INITIAL_NOTIFICATIONS,
    selectedAppId: MUSA_DEFAULT_APPLICATION.id,
  };
}

export default function App() {
  const initial = loadInitialState();

  const [section, setSection] = useState<WorkspaceSection>("landing");
  const [applications, setApplications] = useState<FarmerApplication[]>(initial.applications);
  const [assessments, setAssessments] = useState<Record<string, AiReadinessAssessment>>(
    initial.assessments
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(initial.notifications);
  const [selectedAppId, setSelectedAppId] = useState<string>(initial.selectedAppId);
  const [preselectedEquipmentId, setPreselectedEquipmentId] = useState<string | null>(null);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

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
    applications.find((a) => a.id === selectedAppId) ?? applications[0] ?? MUSA_DEFAULT_APPLICATION;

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

  const runAiAssessment = async (app: FarmerApplication) => {
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch("/api/assess-applicant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(app),
      });
      const data = (await res.json()) as {
        assessment?: AiReadinessAssessment;
        assessedAt?: string;
        modelUsed?: string;
        error?: string;
      };

      if (!res.ok || !data.assessment) {
        throw new Error(data.error || "Failed to generate AI readiness assessment.");
      }

      const fullAssessment: AiReadinessAssessment = {
        ...data.assessment,
        assessedAt: data.assessedAt,
        modelUsed: data.modelUsed,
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
        `Gemini AI Readiness completed for ${app.fullName}`,
        `Assessed as "${fullAssessment.readinessTier}" for ${app.equipmentName} (${formatNaira(
          app.equipmentCostNgn
        )}).`,
        "AI Assessment"
      );
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unexpected error contacting AI service.";
      setAiError(message);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveApplication = (app: FarmerApplication, runAiAfter = false) => {
    setApplications((prev) => {
      const exists = prev.some((item) => item.id === app.id);
      if (exists) {
        return prev.map((item) => (item.id === app.id ? app : item));
      }
      return [app, ...prev];
    });
    setSelectedAppId(app.id);
    setPreselectedEquipmentId(null);
    pushNotification(
      `Application saved for ${app.fullName}`,
      `Requested ${app.equipmentName} (${formatNaira(app.equipmentCostNgn)}) in ${app.communityLga}.`,
      "Application"
    );

    if (runAiAfter) {
      setSection("assessment");
      void runAiAssessment(app);
    }
  };

  const handleMarkMatchedForInvestors = (appId: string) => {
    setApplications((prev) =>
      prev.map((item) => {
        if (item.id !== appId) return item;
        if (item.stage === "Submitted" || item.stage === "AI Assessed") {
          return { ...item, stage: "Equipment Matched" };
        }
        return item;
      })
    );
    const target = applications.find((a) => a.id === appId);
    if (target) {
      pushNotification(
        `${target.fullName} published to Investor Deal Flow`,
        `${target.equipmentName} (${formatNaira(target.equipmentCostNgn)}) is ready for financier allocation.`,
        "Investor"
      );
    }
  };

  const handleCommitIllustrativeFunding = (appId: string, amountNgn: number) => {
    let targetName = "";
    let reachedFull = false;

    setApplications((prev) =>
      prev.map((item) => {
        if (item.id !== appId) return item;
        const nextFunded = Math.min(item.equipmentCostNgn, item.fundedAmountNgn + amountNgn);
        reachedFull = nextFunded >= item.equipmentCostNgn;
        targetName = item.fullName;
        const nextStage: ApplicationStage = reachedFull ? "Investor Funded" : item.stage;
        return {
          ...item,
          fundedAmountNgn: nextFunded,
          stage: nextStage,
        };
      })
    );

    if (targetName) {
      pushNotification(
        `Illustrative pledge recorded for ${targetName}`,
        reachedFull
          ? `${formatNaira(amountNgn)} demo pledge reached 100% asset target. Ready for supplier dispatch.`
          : `${formatNaira(amountNgn)} demo pledge added toward equipment funding target.`,
        "Investor"
      );
    }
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

  const handleLaunchMusaDemo = () => {
    setSelectedAppId(MUSA_DEFAULT_APPLICATION.id);
    setSection("assessment");
    if (!assessments[MUSA_DEFAULT_APPLICATION.id]) {
      void runAiAssessment(
        applications.find((a) => a.id === MUSA_DEFAULT_APPLICATION.id) ?? MUSA_DEFAULT_APPLICATION
      );
    }
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setApplications(INITIAL_APPLICATIONS);
    setAssessments(INITIAL_ASSESSMENTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setSelectedAppId(MUSA_DEFAULT_APPLICATION.id);
    setPreselectedEquipmentId(null);
    setAiError(null);
  };

  const handleNavigate = (next: WorkspaceSection) => {
    setSection(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (section === "landing") {
    return (
      <LandingPage onNavigate={handleNavigate} onLaunchMusaDemo={handleLaunchMusaDemo} />
    );
  }

  return (
    <WorkspaceShell
      activeSection={section}
      onNavigate={handleNavigate}
      applications={applications}
      selectedAppId={selectedApplication.id}
      onSelectApp={(id) => {
        setSelectedAppId(id);
        setAiError(null);
      }}
      notifications={notifications}
      onMarkAllRead={() =>
        setNotifications((prev) => prev.map((item) => ({ ...item, read: true })))
      }
      onResetDemo={handleResetDemo}
    >
      {section === "apply" && (
        <FarmerOnboarding
          selectedApplication={selectedApplication}
          preselectedEquipmentId={preselectedEquipmentId}
          onSaveApplication={handleSaveApplication}
        />
      )}

      {section === "assessment" && (
        <AiReadinessPanel
          application={selectedApplication}
          assessment={assessments[selectedApplication.id]}
          isLoading={aiLoading}
          errorMessage={aiError}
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
          onSelectApp={(id) => setSelectedAppId(id)}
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
          onSelectApp={(id) => setSelectedAppId(id)}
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
