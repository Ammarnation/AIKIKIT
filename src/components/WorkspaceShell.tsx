import { useState, type ReactNode } from "react";
import {
  Activity,
  Bell,
  Calculator,
  ClipboardList,
  Landmark,
  Menu,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
  X,
} from "lucide-react";
import type { FarmerApplication, NotificationItem, WorkspaceSection } from "../types/aikikit";
import { formatNaira } from "../utils/financing";

interface WorkspaceShellProps {
  activeSection: Exclude<WorkspaceSection, "landing">;
  onNavigate: (section: WorkspaceSection) => void;
  applications: FarmerApplication[];
  selectedAppId: string;
  onSelectApp: (id: string) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onResetDemo: () => void;
  children: ReactNode;
}

const NAV_ITEMS: {
  id: Exclude<WorkspaceSection, "landing">;
  label: string;
  roleHint: string;
  icon: typeof ClipboardList;
}[] = [
  { id: "apply", label: "Farmer Application", roleHint: "Applicant", icon: ClipboardList },
  { id: "assessment", label: "AI Readiness Review", roleHint: "Gemini AI", icon: Sparkles },
  { id: "marketplace", label: "Equipment Marketplace", roleHint: "Suppliers", icon: Store },
  { id: "simulator", label: "Financing Simulator", roleHint: "Terms", icon: Calculator },
  { id: "investor", label: "Investor Dashboard", roleHint: "Financiers", icon: Landmark },
  { id: "tracker", label: "Repayment & Ownership", roleHint: "Asset Equity", icon: TrendingUp },
  { id: "operations", label: "Status & Operations", roleHint: "Admin", icon: Activity },
];

export function WorkspaceShell({
  activeSection,
  onNavigate,
  applications,
  selectedAppId,
  onSelectApp,
  notifications,
  onMarkAllRead,
  onResetDemo,
  children,
}: WorkspaceShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const activeNav = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];
  const selectedApp = applications.find((a) => a.id === selectedAppId) ?? applications[0];

  return (
    <div className="flex min-h-screen bg-[#FAF8F4] text-[#141C17]">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Workspace Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-68 flex-col justify-between border-r border-[#E5E1D8] bg-[#133A27] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
            <button
              type="button"
              onClick={() => onNavigate("landing")}
              className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-white cursor-pointer"
            >
              <ShieldCheck className="h-5 w-5 text-[#D4A838]" />
              <span>AikiKit</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md p-1.5 text-white/75 hover:bg-white/10 lg:hidden"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Active Applicant Switcher */}
          <div className="border-b border-white/15 px-5 py-4">
            <label htmlFor="active-applicant-select" className="block text-[11px] font-medium text-white/70">
              Active Farmer File
            </label>
            <select
              id="active-applicant-select"
              value={selectedApp?.id ?? ""}
              onChange={(e) => onSelectApp(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-white/20 bg-[#0B2418] px-3 py-2 text-xs font-medium text-white focus:border-[#D4A838] focus:outline-none"
            >
              {applications.map((app) => (
                <option key={app.id} value={app.id}>
                  {app.fullName} — {formatNaira(app.equipmentCostNgn)}
                </option>
              ))}
            </select>
            {selectedApp && (
              <p className="mt-2 truncate text-[11px] text-white/75">
                {selectedApp.stage} · {selectedApp.communityLga}
              </p>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1 p-3" aria-label="Workspace modules">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === activeSection;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                    isActive
                      ? "bg-white text-[#133A27] font-semibold"
                      : "text-white/85 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon className={`h-4 w-4 shrink-0 ${isActive ? "text-[#9A6F07]" : "text-white/70"}`} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span
                    className={`ml-2 shrink-0 text-[11px] ${
                      isActive ? "text-[#5E6D63]" : "text-white/55"
                    }`}
                  >
                    {item.roleHint}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-white/15 p-4">
          <button
            type="button"
            onClick={onResetDemo}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-3 py-2 text-xs font-medium text-white/90 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Demo Data</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate("landing")}
            className="w-full rounded-lg px-3 py-2 text-center text-xs text-white/75 hover:text-white transition-colors cursor-pointer"
          >
            Back to Public Overview
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Contextual Workspace Top Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#E5E1D8] bg-white px-5 py-3.5 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg border border-[#E5E1D8] p-2 text-[#133A27] hover:bg-[#FAF8F4] lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden sm:inline text-[#6B7A70]">AikiKit Workspace</span>
              <span className="hidden sm:inline text-[#C5BFB2]">/</span>
              <span className="truncate font-semibold text-[#133A27]">{activeNav.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative inline-flex items-center gap-2 rounded-lg border border-[#E5E1D8] bg-[#FAF8F4] px-3 py-2 text-xs font-medium text-[#133A27] hover:border-[#133A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-expanded={notifOpen}
            >
              <Bell className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Activity</span>
              {unreadCount > 0 && (
                <span className="font-mono text-[11px] font-semibold text-[#9A6F07] tabular-nums">
                  ({unreadCount})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate("assessment")}
              className="rounded-lg bg-[#133A27] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1B4D35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              AI Readiness
            </button>

            {/* Notifications Popover */}
            {notifOpen && (
              <div className="absolute right-0 top-12 z-40 w-80 sm:w-96 rounded-xl border border-[#E5E1D8] bg-white shadow-lg">
                <div className="flex items-center justify-between border-b border-[#E5E1D8] px-4 py-3">
                  <span className="text-xs font-semibold text-[#133A27]">Platform Notifications</span>
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="text-xs font-medium text-[#9A6F07] hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="max-h-80 divide-y divide-[#E5E1D8] overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="p-4 text-xs text-[#6B7A70]">No notifications yet.</p>
                  ) : (
                    notifications.slice(0, 6).map((n) => (
                      <div key={n.id} className={`p-3.5 ${n.read ? "bg-white" : "bg-[#FAF8F4]"}`}>
                        <div className="flex items-center justify-between gap-2 text-[11px] text-[#6B7A70]">
                          <span className="font-medium text-[#9A6F07]">{n.category}</span>
                          <span>{n.timestamp}</span>
                        </div>
                        <p className="mt-1 text-xs font-semibold text-[#133A27]">{n.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#4A5850]">{n.detail}</p>
                      </div>
                    ))
                  )}
                </div>
                <div className="border-t border-[#E5E1D8] px-4 py-2.5 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      setNotifOpen(false);
                      onNavigate("operations");
                    }}
                    className="text-xs font-semibold text-[#133A27] hover:underline cursor-pointer"
                  >
                    Open Full Status Log
                  </button>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Main Scroll Viewport */}
        <main className="mx-auto w-full max-w-[1200px] flex-1 p-5 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
