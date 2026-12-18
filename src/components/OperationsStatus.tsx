import { CheckCircle2, CircleDot, Truck, UserCheck } from "lucide-react";
import type {
  ApplicantProfile,
  ApplicationStage,
  NotificationItem,
  WorkspaceSection,
} from "../types/aikikit";
import { formatNaira } from "../utils/financing";

interface OperationsStatusProps {
  applications: ApplicantProfile[];
  selectedApplication: ApplicantProfile;
  notifications: NotificationItem[];
  onSelectApp: (id: string) => void;
  onAdvanceStage: (appId: string, nextStage: ApplicationStage) => void;
  onMarkAllRead: () => void;
  onNavigate: (section: WorkspaceSection) => void;
}

const PIPELINE_STAGES: ApplicationStage[] = [
  "Submitted",
  "AI Assessed",
  "Equipment Matched",
  "Investor Funded",
  "Dispatched by Supplier",
  "Active Repayment",
  "Ownership Transferred",
];

export function OperationsStatus({
  applications,
  selectedApplication,
  notifications,
  onSelectApp,
  onAdvanceStage,
  onMarkAllRead,
  onNavigate,
}: OperationsStatusProps) {
  const currentIdx = PIPELINE_STAGES.indexOf(selectedApplication.stage);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E1D8] pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#9A6F07]">
            Platform Administration & Supplier Dispatch Console
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-[#133A27] sm:text-3xl">
            Application Lifecycle & Notifications
          </h1>
          <p className="mt-1 text-sm text-[#4A5850]">
            Track multi-sector applications from AI readiness review through investor funding, supplier fulfillment, and ownership transfer.
          </p>
        </div>
      </div>

      {/* Active Application Lifecycle Stepper */}
      <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
        <div className="flex flex-col justify-between gap-3 border-b border-[#E5E1D8] pb-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs text-[#5E6D63]">
              Selected File:{" "}
              <span className="font-mono font-medium text-[#9A6F07]">{selectedApplication.id}</span>{" "}
              · {selectedApplication.industrySector}
            </p>
            <h2 className="mt-0.5 font-display text-xl font-semibold text-[#133A27]">
              {selectedApplication.fullName} ({selectedApplication.occupation}) —{" "}
              {selectedApplication.equipmentName}
            </h2>
          </div>
          <span className="font-mono text-sm font-semibold text-[#133A27] tabular-nums">
            {formatNaira(selectedApplication.equipmentCostNgn)}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {PIPELINE_STAGES.map((stage, idx) => {
            const done = idx < currentIdx;
            const active = idx === currentIdx;
            return (
              <div
                key={stage}
                className={`rounded-lg border p-3 ${
                  active
                    ? "border-[#133A27] bg-[#E8F1EC]"
                    : done
                    ? "border-[#15803D]/30 bg-[#F4F8F5]"
                    : "border-[#E5E1D8] bg-[#FAF8F4]"
                }`}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-medium">
                  {done ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                  ) : active ? (
                    <CircleDot className="h-3.5 w-3.5 shrink-0 text-[#9A6F07]" />
                  ) : (
                    <span className="font-mono text-[#6B7A70]">0{idx + 1}</span>
                  )}
                  <span className={active ? "font-semibold text-[#133A27]" : "text-[#5E6D63]"}>
                    {done ? "Complete" : active ? "Current" : "Pending"}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-semibold leading-snug text-[#133A27]">{stage}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E1D8] pt-5">
          <p className="text-xs text-[#4A5850]">
            Admin & Supplier Demo Controls for{" "}
            <span className="font-semibold text-[#133A27]">{selectedApplication.fullName}</span>:
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {currentIdx < 2 && (
              <button
                type="button"
                onClick={() => onAdvanceStage(selectedApplication.id, "Equipment Matched")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5CFC3] bg-white px-3.5 py-2 text-xs font-medium text-[#133A27] hover:border-[#133A27] cursor-pointer"
              >
                <UserCheck className="h-3.5 w-3.5 text-[#15803D]" />
                <span>Admin: Approve to Investor Pool</span>
              </button>
            )}
            {currentIdx < 4 && (
              <button
                type="button"
                onClick={() => onAdvanceStage(selectedApplication.id, "Dispatched by Supplier")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5CFC3] bg-white px-3.5 py-2 text-xs font-medium text-[#133A27] hover:border-[#133A27] cursor-pointer"
              >
                <Truck className="h-3.5 w-3.5 text-[#9A6F07]" />
                <span>Supplier: Confirm Workshop/Field Dispatch</span>
              </button>
            )}
            {currentIdx < 5 && (
              <button
                type="button"
                onClick={() => {
                  onAdvanceStage(selectedApplication.id, "Active Repayment");
                  onNavigate("tracker");
                }}
                className="rounded-lg bg-[#133A27] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1B4D35] cursor-pointer"
              >
                Activate Repayment Schedule
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="overflow-hidden rounded-xl border border-[#E5E1D8] bg-white lg:col-span-7">
          <div className="border-b border-[#E5E1D8] px-5 py-4">
            <h2 className="font-display text-lg font-semibold text-[#133A27]">
              All Multi-Sector Applications
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#E5E1D8] bg-[#FAF8F4] text-[#5E6D63]">
                <tr>
                  <th className="px-4 py-3 font-medium">Applicant & Trade</th>
                  <th className="px-4 py-3 font-medium">Equipment</th>
                  <th className="px-4 py-3 text-right font-medium">Cost</th>
                  <th className="px-4 py-3 font-medium">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E1D8]">
                {applications.map((app) => {
                  const isSelected = app.id === selectedApplication.id;
                  return (
                    <tr
                      key={app.id}
                      onClick={() => onSelectApp(app.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? "bg-[#E8F1EC]/70" : "hover:bg-[#FAF8F4]"
                      }`}
                    >
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#133A27]">{app.fullName}</p>
                        <p className="text-[11px] text-[#6B7A70]">
                          {app.occupation} · {app.cityOrArea}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-[#3E4C43]">{app.equipmentName}</td>
                      <td className="px-4 py-3 text-right font-mono font-medium text-[#133A27] tabular-nums">
                        {formatNaira(app.equipmentCostNgn)}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#9A6F07]">{app.stage}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-[#E5E1D8] bg-white lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#E5E1D8] px-5 py-4">
            <h2 className="font-display text-lg font-semibold text-[#133A27]">
              Notification Log
            </h2>
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-xs font-medium text-[#9A6F07] hover:underline cursor-pointer"
            >
              Mark all read
            </button>
          </div>
          <div className="max-h-96 divide-y divide-[#E5E1D8] overflow-y-auto">
            {notifications.map((n) => (
              <div key={n.id} className={`p-4 ${n.read ? "bg-white" : "bg-[#FAF8F4]"}`}>
                <div className="flex items-center justify-between text-[11px] text-[#6B7A70]">
                  <span className="font-medium text-[#9A6F07]">{n.category}</span>
                  <span>{n.timestamp}</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-[#133A27]">{n.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A5850]">{n.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
