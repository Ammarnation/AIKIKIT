import { useEffect, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Sparkles, UserPlus } from "lucide-react";
import { EQUIPMENT_CATALOG, MUSA_DEFAULT_APPLICATION } from "../data/mockData";
import type { FarmerApplication } from "../types/aikikit";
import { formatNaira } from "../utils/financing";

interface FarmerOnboardingProps {
  selectedApplication: FarmerApplication;
  preselectedEquipmentId?: string | null;
  onSaveApplication: (app: FarmerApplication, runAiAfter?: boolean) => void;
}

interface FormState {
  fullName: string;
  phone: string;
  communityLga: string;
  state: string;
  farmingExperienceYears: string;
  experienceSummary: string;
  farmlandHectares: string;
  farmlandAccessType: string;
  farmlandVerified: boolean;
  waterSource: string;
  primaryCrops: string;
  equipmentId: string;
  currentMonthlyRevenueNgn: string;
  projectedMonthlyRevenueNgn: string;
  monthlyExpensesNgn: string;
  desiredTenureMonths: string;
  cooperativeName: string;
  productivityGoal: string;
}

function toFormState(app: FarmerApplication): FormState {
  return {
    fullName: app.fullName,
    phone: app.phone,
    communityLga: app.communityLga,
    state: app.state,
    farmingExperienceYears: String(app.farmingExperienceYears),
    experienceSummary: app.experienceSummary,
    farmlandHectares: String(app.farmlandHectares),
    farmlandAccessType: app.farmlandAccessType,
    farmlandVerified: app.farmlandVerified,
    waterSource: app.waterSource,
    primaryCrops: app.primaryCrops,
    equipmentId: app.equipmentId,
    currentMonthlyRevenueNgn: String(app.currentMonthlyRevenueNgn),
    projectedMonthlyRevenueNgn: String(app.projectedMonthlyRevenueNgn),
    monthlyExpensesNgn: String(app.monthlyExpensesNgn),
    desiredTenureMonths: String(app.desiredTenureMonths),
    cooperativeName: app.cooperativeName,
    productivityGoal: app.productivityGoal,
  };
}

export function FarmerOnboarding({
  selectedApplication,
  preselectedEquipmentId,
  onSaveApplication,
}: FarmerOnboardingProps) {
  const [form, setForm] = useState<FormState>(() => toFormState(selectedApplication));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [isNewMode, setIsNewMode] = useState(false);

  useEffect(() => {
    if (!isNewMode) {
      setForm(toFormState(selectedApplication));
    }
  }, [selectedApplication, isNewMode]);

  useEffect(() => {
    if (preselectedEquipmentId) {
      setForm((prev) => ({ ...prev, equipmentId: preselectedEquipmentId }));
    }
  }, [preselectedEquipmentId]);

  const chosenEquipment =
    EQUIPMENT_CATALOG.find((e) => e.id === form.equipmentId) ?? EQUIPMENT_CATALOG[0];

  const handleLoadMusa = () => {
    setIsNewMode(false);
    setErrors({});
    setSavedNotice(null);
    setForm(toFormState(MUSA_DEFAULT_APPLICATION));
  };

  const handleStartBlank = () => {
    setIsNewMode(true);
    setErrors({});
    setSavedNotice(null);
    setForm({
      fullName: "",
      phone: "+234 ",
      communityLga: "",
      state: "Kwara State, Nigeria",
      farmingExperienceYears: "4",
      experienceSummary: "",
      farmlandHectares: "1.5",
      farmlandAccessType: "Leased farmland with community confirmation",
      farmlandVerified: false,
      waterSource: "",
      primaryCrops: "",
      equipmentId: preselectedEquipmentId ?? EQUIPMENT_CATALOG[0].id,
      currentMonthlyRevenueNgn: "95000",
      projectedMonthlyRevenueNgn: "220000",
      monthlyExpensesNgn: "75000",
      desiredTenureMonths: "12",
      cooperativeName: "",
      productivityGoal: "",
    });
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      nextErrors.fullName = "Enter the farmer's full name (at least 3 characters).";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = "Enter a valid phone number (10–15 digits).";
    }
    if (!form.communityLga.trim()) {
      nextErrors.communityLga = "Enter the community or Local Government Area.";
    }
    const exp = Number(form.farmingExperienceYears);
    if (!Number.isFinite(exp) || exp < 0 || exp > 60) {
      nextErrors.farmingExperienceYears = "Enter valid farming years (0–60).";
    }
    if (!form.experienceSummary.trim() || form.experienceSummary.trim().length < 15) {
      nextErrors.experienceSummary = "Briefly describe past farming history (at least 15 characters).";
    }
    const ha = Number(form.farmlandHectares);
    if (!Number.isFinite(ha) || ha <= 0 || ha > 500) {
      nextErrors.farmlandHectares = "Farmland size must be greater than 0 hectares.";
    }
    if (!form.farmlandAccessType.trim()) {
      nextErrors.farmlandAccessType = "Specify land tenure or lease access.";
    }
    if (!form.primaryCrops.trim()) {
      nextErrors.primaryCrops = "List the primary crops or farming activities.";
    }
    const curRev = Number(form.currentMonthlyRevenueNgn);
    const projRev = Number(form.projectedMonthlyRevenueNgn);
    const expCost = Number(form.monthlyExpensesNgn);
    if (!Number.isFinite(curRev) || curRev < 0) {
      nextErrors.currentMonthlyRevenueNgn = "Enter a valid non-negative Naira amount.";
    }
    if (!Number.isFinite(projRev) || projRev <= 0) {
      nextErrors.projectedMonthlyRevenueNgn = "Enter estimated revenue after equipment adoption.";
    }
    if (!Number.isFinite(expCost) || expCost < 0) {
      nextErrors.monthlyExpensesNgn = "Enter valid monthly farm and household expenses.";
    }
    if (!form.productivityGoal.trim() || form.productivityGoal.trim().length < 12) {
      nextErrors.productivityGoal = "Explain how this equipment improves output or income.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildApplicationPayload = (): FarmerApplication => {
    const isUpdatingExisting = !isNewMode;
    return {
      id: isUpdatingExisting
        ? selectedApplication.id
        : `APP-KW-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 899))}`,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      communityLga: form.communityLga.trim(),
      state: form.state.trim() || "Kwara State, Nigeria",
      farmingExperienceYears: Number(form.farmingExperienceYears),
      experienceSummary: form.experienceSummary.trim(),
      farmlandHectares: Number(form.farmlandHectares),
      farmlandAccessType: form.farmlandAccessType.trim(),
      farmlandVerified: form.farmlandVerified,
      waterSource: form.waterSource.trim() || "Seasonal rainfall & nearby water point",
      primaryCrops: form.primaryCrops.trim(),
      equipmentId: chosenEquipment.id,
      equipmentName: chosenEquipment.name,
      equipmentCategory: chosenEquipment.category,
      equipmentCostNgn: chosenEquipment.priceNgn,
      currentMonthlyRevenueNgn: Number(form.currentMonthlyRevenueNgn),
      projectedMonthlyRevenueNgn: Number(form.projectedMonthlyRevenueNgn),
      monthlyExpensesNgn: Number(form.monthlyExpensesNgn),
      desiredTenureMonths: Number(form.desiredTenureMonths),
      cooperativeName: form.cooperativeName.trim() || "Independent Smallholder",
      productivityGoal: form.productivityGoal.trim(),
      portraitPath: isUpdatingExisting ? selectedApplication.portraitPath : undefined,
      stage: isUpdatingExisting ? selectedApplication.stage : "Submitted",
      fundedAmountNgn: isUpdatingExisting ? selectedApplication.fundedAmountNgn : 0,
      paidInstallments: isUpdatingExisting ? selectedApplication.paidInstallments : 0,
      totalInstallments: Number(form.desiredTenureMonths),
      submittedAt: isUpdatingExisting
        ? selectedApplication.submittedAt
        : new Date().toISOString().slice(0, 10),
      isDemoMusa: isUpdatingExisting ? selectedApplication.isDemoMusa : false,
    };
  };

  const handleSubmit = (e: FormEvent, runAiAfter: boolean) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = buildApplicationPayload();
    setIsNewMode(false);
    setSavedNotice(
      runAiAfter
        ? `Saved ${payload.fullName}'s application and launching AI Readiness Analysis.`
        : `Saved ${payload.fullName}'s equipment financing application.`
    );
    onSaveApplication(payload, runAiAfter);
  };

  const illustrativeSurplus = Math.max(
    0,
    Number(form.projectedMonthlyRevenueNgn || 0) - Number(form.monthlyExpensesNgn || 0)
  );

  return (
    <div className="space-y-6">
      {/* Header & Quick Demo Presets */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E1D8] pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#9A6F07]">Farmer Onboarding & Equipment Request</p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-[#133A27] sm:text-3xl">
            {isNewMode ? "New Equipment Financing Application" : `Applicant Profile: ${selectedApplication.fullName}`}
          </h1>
          <p className="mt-1 text-sm text-[#4A5850]">
            Capture farming history, farmland access, equipment selection, and illustrative cashflow estimates for AI readiness review.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleLoadMusa}
            className="rounded-lg border border-[#D5CFC3] bg-white px-3.5 py-2 text-xs font-medium text-[#133A27] hover:border-[#133A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Load Musa Demo (₦450k)
          </button>
          <button
            type="button"
            onClick={handleStartBlank}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#133A27] bg-[#FAF8F4] px-3.5 py-2 text-xs font-medium text-[#133A27] hover:bg-[#E8F1EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>New Farmer Form</span>
          </button>
        </div>
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2.5 rounded-lg border border-[#15803D]/30 bg-[#E8F1EC] px-4 py-3 text-sm text-[#133A27]">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" />
          <span>{savedNotice}</span>
        </div>
      )}

      {Object.keys(errors).length > 0 && (
        <div className="flex items-start gap-2.5 rounded-lg border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-semibold">Please complete the highlighted fields before continuing.</p>
            <p className="text-xs text-[#991B1B]/80">
              {Object.keys(errors).length} field(s) require attention.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={(e) => handleSubmit(e, false)} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Form Column */}
        <div className="space-y-6 lg:col-span-8">
          {/* Section 1: Identity & Location */}
          <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-[#133A27]">
              01. Farmer Identity & Kwara Location
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="block text-xs font-medium text-[#3E4C43]">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="e.g. Musa Abdullahi"
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#141C17] focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.fullName && <p className="mt-1 text-xs text-[#B91C1C]">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-[#3E4C43]">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+234 803 000 0000"
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 font-mono text-sm text-[#141C17] focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.phone && <p className="mt-1 text-xs text-[#B91C1C]">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="communityLga" className="block text-xs font-medium text-[#3E4C43]">
                  Community / LGA *
                </label>
                <input
                  id="communityLga"
                  type="text"
                  value={form.communityLga}
                  onChange={(e) => setForm({ ...form, communityLga: e.target.value })}
                  placeholder="e.g. Patigi / Edu Corridor"
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#141C17] focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.communityLga && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.communityLga}</p>
                )}
              </div>

              <div>
                <label htmlFor="cooperativeName" className="block text-xs font-medium text-[#3E4C43]">
                  Cooperative / Farmer Group
                </label>
                <input
                  id="cooperativeName"
                  type="text"
                  value={form.cooperativeName}
                  onChange={(e) => setForm({ ...form, cooperativeName: e.target.value })}
                  placeholder="e.g. Patigi Smallholder Irrigation Cooperative"
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#141C17] focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Section 2: Farmland & Farming Activity */}
          <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-[#133A27]">
              02. Experience, Farmland Access & Crops
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="expYears" className="block text-xs font-medium text-[#3E4C43]">
                  Years of Farming Experience *
                </label>
                <input
                  id="expYears"
                  type="number"
                  min={0}
                  max={60}
                  value={form.farmingExperienceYears}
                  onChange={(e) => setForm({ ...form, farmingExperienceYears: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 font-mono text-sm tabular-nums focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.farmingExperienceYears && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.farmingExperienceYears}</p>
                )}
              </div>

              <div>
                <label htmlFor="hectares" className="block text-xs font-medium text-[#3E4C43]">
                  Active Farmland Size (Hectares) *
                </label>
                <input
                  id="hectares"
                  type="number"
                  step="0.1"
                  min={0.1}
                  value={form.farmlandHectares}
                  onChange={(e) => setForm({ ...form, farmlandHectares: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 font-mono text-sm tabular-nums focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.farmlandHectares && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.farmlandHectares}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="farmlandAccessType" className="block text-xs font-medium text-[#3E4C43]">
                  Land Tenure & Verification Details *
                </label>
                <input
                  id="farmlandAccessType"
                  type="text"
                  value={form.farmlandAccessType}
                  onChange={(e) => setForm({ ...form, farmlandAccessType: e.target.value })}
                  placeholder="e.g. 2.4 ha secured family lease verified by cooperative head"
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.farmlandAccessType && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.farmlandAccessType}</p>
                )}
              </div>

              <div>
                <label htmlFor="primaryCrops" className="block text-xs font-medium text-[#3E4C43]">
                  Primary Crops & Activities *
                </label>
                <input
                  id="primaryCrops"
                  type="text"
                  value={form.primaryCrops}
                  onChange={(e) => setForm({ ...form, primaryCrops: e.target.value })}
                  placeholder="e.g. Dry-season tomatoes, pepper, maize"
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.primaryCrops && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.primaryCrops}</p>
                )}
              </div>

              <div>
                <label htmlFor="waterSource" className="block text-xs font-medium text-[#3E4C43]">
                  Water Source / Site Context
                </label>
                <input
                  id="waterSource"
                  type="text"
                  value={form.waterSource}
                  onChange={(e) => setForm({ ...form, waterSource: e.target.value })}
                  placeholder="e.g. Perennial stream 40m from plot"
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="experienceSummary" className="block text-xs font-medium text-[#3E4C43]">
                  Farming Track Record Summary *
                </label>
                <textarea
                  id="experienceSummary"
                  rows={3}
                  value={form.experienceSummary}
                  onChange={(e) => setForm({ ...form, experienceSummary: e.target.value })}
                  placeholder="Describe crop cycles managed, past equipment usage, and market channels..."
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.experienceSummary && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.experienceSummary}</p>
                )}
              </div>
            </div>
          </section>

          {/* Section 3: Equipment & Illustrative Economics */}
          <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-[#133A27]">
              03. Equipment Requirement & Illustrative Cashflow
            </h2>
            <p className="mt-1 text-xs text-[#5E6D63]">
              All revenue and repayment figures entered here are illustrative planning estimates, not guaranteed outcomes.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="equipmentId" className="block text-xs font-medium text-[#3E4C43]">
                  Select Marketplace Equipment *
                </label>
                <select
                  id="equipmentId"
                  value={form.equipmentId}
                  onChange={(e) => setForm({ ...form, equipmentId: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2.5 text-sm font-medium text-[#133A27] focus:border-[#133A27] focus:bg-white focus:outline-none"
                >
                  {EQUIPMENT_CATALOG.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — {formatNaira(item.priceNgn)} ({item.supplierName})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="curRev" className="block text-xs font-medium text-[#3E4C43]">
                  Current Illustrative Monthly Revenue (₦) *
                </label>
                <input
                  id="curRev"
                  type="number"
                  min={0}
                  step={5000}
                  value={form.currentMonthlyRevenueNgn}
                  onChange={(e) => setForm({ ...form, currentMonthlyRevenueNgn: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 font-mono text-sm tabular-nums focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.currentMonthlyRevenueNgn && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.currentMonthlyRevenueNgn}</p>
                )}
              </div>

              <div>
                <label htmlFor="projRev" className="block text-xs font-medium text-[#3E4C43]">
                  Projected Monthly Revenue With Equipment (₦) *
                </label>
                <input
                  id="projRev"
                  type="number"
                  min={0}
                  step={5000}
                  value={form.projectedMonthlyRevenueNgn}
                  onChange={(e) => setForm({ ...form, projectedMonthlyRevenueNgn: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 font-mono text-sm tabular-nums focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.projectedMonthlyRevenueNgn && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.projectedMonthlyRevenueNgn}</p>
                )}
              </div>

              <div>
                <label htmlFor="expenses" className="block text-xs font-medium text-[#3E4C43]">
                  Est. Monthly Farm & Household Costs (₦) *
                </label>
                <input
                  id="expenses"
                  type="number"
                  min={0}
                  step={5000}
                  value={form.monthlyExpensesNgn}
                  onChange={(e) => setForm({ ...form, monthlyExpensesNgn: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 font-mono text-sm tabular-nums focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.monthlyExpensesNgn && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.monthlyExpensesNgn}</p>
                )}
              </div>

              <div>
                <label htmlFor="tenure" className="block text-xs font-medium text-[#3E4C43]">
                  Preferred Lease-to-Own Tenure
                </label>
                <select
                  id="tenure"
                  value={form.desiredTenureMonths}
                  onChange={(e) => setForm({ ...form, desiredTenureMonths: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 font-mono text-sm focus:border-[#133A27] focus:bg-white focus:outline-none"
                >
                  <option value="6">6 Months</option>
                  <option value="9">9 Months</option>
                  <option value="12">12 Months</option>
                  <option value="18">18 Months</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="goal" className="block text-xs font-medium text-[#3E4C43]">
                  Productivity & Repayment Plan *
                </label>
                <textarea
                  id="goal"
                  rows={2}
                  value={form.productivityGoal}
                  onChange={(e) => setForm({ ...form, productivityGoal: e.target.value })}
                  placeholder="How will this tool expand planted area, eliminate rental costs, or reduce spoilage?"
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.productivityGoal && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.productivityGoal}</p>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Right Summary & Submit Column */}
        <div className="space-y-5 lg:col-span-4">
          <div className="sticky top-20 rounded-xl border border-[#E5E1D8] bg-white p-6">
            <p className="text-xs font-medium text-[#9A6F07]">Application Summary</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#133A27]">
              {form.fullName.trim() || "New Applicant"}
            </h3>
            <p className="mt-1 text-xs text-[#5E6D63]">
              {form.communityLga || "Kwara State"} · {form.farmlandHectares || "0"} ha
            </p>

            <div className="mt-5 space-y-3 border-y border-[#E5E1D8] py-4 text-sm">
              <div className="flex items-start justify-between gap-3">
                <span className="text-[#5E6D63]">Equipment</span>
                <span className="text-right font-medium text-[#133A27]">{chosenEquipment.name}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#5E6D63]">Asset Price (Illustrative)</span>
                <span className="font-mono font-semibold text-[#133A27] tabular-nums">
                  {formatNaira(chosenEquipment.priceNgn)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#5E6D63]">Verified Supplier</span>
                <span className="text-right text-xs font-medium text-[#141C17]">
                  {chosenEquipment.supplierName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#5E6D63]">Est. Monthly Surplus</span>
                <span className="font-mono font-semibold text-[#15803D] tabular-nums">
                  {formatNaira(illustrativeSurplus)}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={(e) => handleSubmit(e, true)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#133A27] px-4 py-3 text-sm font-medium text-white hover:bg-[#1B4D35] transition-colors cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#D4A838]" />
                <span>Save & Run Gemini AI Assessment</span>
              </button>
              <button
                type="submit"
                className="w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-4 py-2.5 text-sm font-medium text-[#133A27] hover:border-[#133A27] transition-colors cursor-pointer"
              >
                Save Application Only
              </button>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-[#6B7A70]">
              Submitting creates an editable demonstration record in your browser session and sends only structured farm context to the server-side Gemini endpoint when AI review is triggered.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
