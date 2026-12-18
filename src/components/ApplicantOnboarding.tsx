import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Sparkles, UserPlus } from "lucide-react";
import {
  EQUIPMENT_CATALOG,
  MUSA_FARMER_DEMO,
  OCCUPATION_SECTORS,
  TUNDE_MECHANIC_DEMO,
  ZAINAB_TAILOR_DEMO,
} from "../data/mockData";
import type { ApplicantProfile, OccupationSector } from "../types/aikikit";
import { formatNaira } from "../utils/financing";

interface ApplicantOnboardingProps {
  selectedApplication: ApplicantProfile;
  preselectedEquipmentId?: string | null;
  onSaveApplication: (app: ApplicantProfile, runAiAfter?: boolean) => void;
}

interface FormState {
  fullName: string;
  phone: string;
  cityOrArea: string;
  state: string;
  occupation: string;
  industrySector: OccupationSector;
  experienceYears: string;
  experienceSummary: string;
  workspaceAccessType: string;
  workspaceVerified: boolean;
  operatingConditions: string;
  primaryActivitiesAndDemand: string;
  equipmentId: string;
  currentMonthlyRevenueNgn: string;
  projectedMonthlyRevenueNgn: string;
  monthlyExpensesNgn: string;
  desiredTenureMonths: string;
  associationOrGuarantor: string;
  productivityGoal: string;
}

function toFormState(app: ApplicantProfile): FormState {
  return {
    fullName: app.fullName,
    phone: app.phone,
    cityOrArea: app.cityOrArea,
    state: app.state,
    occupation: app.occupation,
    industrySector: app.industrySector,
    experienceYears: String(app.experienceYears),
    experienceSummary: app.experienceSummary,
    workspaceAccessType: app.workspaceAccessType,
    workspaceVerified: app.workspaceVerified,
    operatingConditions: app.operatingConditions,
    primaryActivitiesAndDemand: app.primaryActivitiesAndDemand,
    equipmentId: app.equipmentId,
    currentMonthlyRevenueNgn: String(app.currentMonthlyRevenueNgn),
    projectedMonthlyRevenueNgn: String(app.projectedMonthlyRevenueNgn),
    monthlyExpensesNgn: String(app.monthlyExpensesNgn),
    desiredTenureMonths: String(app.desiredTenureMonths),
    associationOrGuarantor: app.associationOrGuarantor,
    productivityGoal: app.productivityGoal,
  };
}

export function ApplicantOnboarding({
  selectedApplication,
  preselectedEquipmentId,
  onSaveApplication,
}: ApplicantOnboardingProps) {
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
      const equip = EQUIPMENT_CATALOG.find((e) => e.id === preselectedEquipmentId);
      setForm((prev) => ({
        ...prev,
        equipmentId: preselectedEquipmentId,
        industrySector: equip ? equip.recommendedForOccupations[0] : prev.industrySector,
      }));
    }
  }, [preselectedEquipmentId]);

  const sectorConfig =
    OCCUPATION_SECTORS.find((s) => s.sector === form.industrySector) ?? OCCUPATION_SECTORS[0];

  // Put equipment matching the selected occupation first, followed by other verified equipment
  const sortedEquipment = useMemo(() => {
    const matching = EQUIPMENT_CATALOG.filter((e) =>
      e.recommendedForOccupations.includes(form.industrySector)
    );
    const others = EQUIPMENT_CATALOG.filter(
      (e) => !e.recommendedForOccupations.includes(form.industrySector)
    );
    return { matching, others };
  }, [form.industrySector]);

  const chosenEquipment =
    EQUIPMENT_CATALOG.find((e) => e.id === form.equipmentId) ?? EQUIPMENT_CATALOG[0];

  const handleSectorChange = (sector: OccupationSector) => {
    const firstRecommended =
      EQUIPMENT_CATALOG.find((e) => e.recommendedForOccupations.includes(sector)) ??
      EQUIPMENT_CATALOG[0];
    setForm((prev) => ({
      ...prev,
      industrySector: sector,
      equipmentId: firstRecommended.id,
    }));
  };

  const handleLoadPreset = (preset: ApplicantProfile) => {
    setIsNewMode(false);
    setErrors({});
    setSavedNotice(null);
    setForm(toFormState(preset));
  };

  const handleStartBlank = () => {
    setIsNewMode(true);
    setErrors({});
    setSavedNotice(null);
    const preEquip = preselectedEquipmentId
      ? EQUIPMENT_CATALOG.find((e) => e.id === preselectedEquipmentId)
      : undefined;
    const defaultSector: OccupationSector = preEquip
      ? preEquip.recommendedForOccupations[0]
      : "Welding & Fabrication";
    const rec =
      preEquip ??
      EQUIPMENT_CATALOG.find((e) => e.recommendedForOccupations.includes(defaultSector)) ??
      EQUIPMENT_CATALOG[0];
    setForm({
      fullName: "",
      phone: "+234 ",
      cityOrArea: "",
      state: "Kwara State, Nigeria",
      occupation: "",
      industrySector: defaultSector,
      experienceYears: "4",
      experienceSummary: "",
      workspaceAccessType: "",
      workspaceVerified: false,
      operatingConditions: "",
      primaryActivitiesAndDemand: "",
      equipmentId: preselectedEquipmentId ?? rec.id,
      currentMonthlyRevenueNgn: "140000",
      projectedMonthlyRevenueNgn: "290000",
      monthlyExpensesNgn: "105000",
      desiredTenureMonths: "12",
      associationOrGuarantor: "",
      productivityGoal: "",
    });
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      nextErrors.fullName = "Enter the applicant's full name (at least 3 characters).";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = "Enter a valid phone number (10–15 digits).";
    }
    if (!form.cityOrArea.trim()) {
      nextErrors.cityOrArea = "Enter the city, district, or area.";
    }
    if (!form.occupation.trim()) {
      nextErrors.occupation = "Enter the applicant's specific occupation or trade title.";
    }
    const exp = Number(form.experienceYears);
    if (!Number.isFinite(exp) || exp < 0 || exp > 60) {
      nextErrors.experienceYears = "Enter valid years of trade experience (0–60).";
    }
    if (!form.experienceSummary.trim() || form.experienceSummary.trim().length < 15) {
      nextErrors.experienceSummary = "Describe skills and work history (at least 15 characters).";
    }
    if (!form.workspaceAccessType.trim()) {
      nextErrors.workspaceAccessType = "Specify shop, garage, studio, or land access.";
    }
    if (!form.primaryActivitiesAndDemand.trim()) {
      nextErrors.primaryActivitiesAndDemand = "Describe current clients, orders, or output demand.";
    }
    const curRev = Number(form.currentMonthlyRevenueNgn);
    const projRev = Number(form.projectedMonthlyRevenueNgn);
    const expCost = Number(form.monthlyExpensesNgn);
    if (!Number.isFinite(curRev) || curRev < 0) {
      nextErrors.currentMonthlyRevenueNgn = "Enter a valid non-negative Naira amount.";
    }
    if (!Number.isFinite(projRev) || projRev <= 0) {
      nextErrors.projectedMonthlyRevenueNgn = "Enter estimated monthly revenue with equipment.";
    }
    if (!Number.isFinite(expCost) || expCost < 0) {
      nextErrors.monthlyExpensesNgn = "Enter valid monthly operating and living costs.";
    }
    if (!form.productivityGoal.trim() || form.productivityGoal.trim().length < 12) {
      nextErrors.productivityGoal = "Explain how this equipment increases productivity or income.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildApplicationPayload = (): ApplicantProfile => {
    const isUpdatingExisting = !isNewMode;
    return {
      id: isUpdatingExisting
        ? selectedApplication.id
        : `APP-AK-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 899))}`,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      cityOrArea: form.cityOrArea.trim(),
      state: form.state.trim() || "Nigeria",
      occupation: form.occupation.trim(),
      industrySector: form.industrySector,
      experienceYears: Number(form.experienceYears),
      experienceSummary: form.experienceSummary.trim(),
      workspaceAccessType: form.workspaceAccessType.trim(),
      workspaceVerified: form.workspaceVerified,
      operatingConditions: form.operatingConditions.trim() || "Standard local power & workspace setup",
      primaryActivitiesAndDemand: form.primaryActivitiesAndDemand.trim(),
      equipmentId: chosenEquipment.id,
      equipmentName: chosenEquipment.name,
      equipmentCategory: chosenEquipment.category,
      equipmentCostNgn: chosenEquipment.priceNgn,
      currentMonthlyRevenueNgn: Number(form.currentMonthlyRevenueNgn),
      projectedMonthlyRevenueNgn: Number(form.projectedMonthlyRevenueNgn),
      monthlyExpensesNgn: Number(form.monthlyExpensesNgn),
      desiredTenureMonths: Number(form.desiredTenureMonths),
      associationOrGuarantor: form.associationOrGuarantor.trim() || "Independent Skilled Worker",
      productivityGoal: form.productivityGoal.trim(),
      portraitPath: isUpdatingExisting ? selectedApplication.portraitPath : undefined,
      stage: isUpdatingExisting ? selectedApplication.stage : "Submitted",
      fundedAmountNgn: isUpdatingExisting ? selectedApplication.fundedAmountNgn : 0,
      paidInstallments: isUpdatingExisting ? selectedApplication.paidInstallments : 0,
      totalInstallments: Number(form.desiredTenureMonths),
      submittedAt: isUpdatingExisting
        ? selectedApplication.submittedAt
        : new Date().toISOString().slice(0, 10),
      demoTag: isUpdatingExisting ? selectedApplication.demoTag : undefined,
    };
  };

  const handleSubmit = (e: FormEvent, runAiAfter: boolean) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = buildApplicationPayload();
    setIsNewMode(false);
    setSavedNotice(
      runAiAfter
        ? `Saved ${payload.fullName}'s (${payload.occupation}) application and running occupation-specific AI review.`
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
      {/* Header & 3 Cross-Sector Demo Presets */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E1D8] pb-5 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-[#9A6F07]">
            Skilled Worker Onboarding & Equipment Request
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-[#133A27] sm:text-3xl">
            {isNewMode
              ? "New Skilled Worker Application"
              : `Applicant Profile: ${selectedApplication.fullName}`}
          </h1>
          <p className="mt-1 text-sm text-[#4A5850]">
            Select an occupation and industry sector to tailor equipment recommendations and live AI assessment criteria.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleLoadPreset(ZAINAB_TAILOR_DEMO)}
            className="rounded-lg border border-[#D5CFC3] bg-white px-3 py-2 text-xs font-medium text-[#133A27] hover:border-[#133A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Demo: Tailor (₦380k)
          </button>
          <button
            type="button"
            onClick={() => handleLoadPreset(TUNDE_MECHANIC_DEMO)}
            className="rounded-lg border border-[#D5CFC3] bg-white px-3 py-2 text-xs font-medium text-[#133A27] hover:border-[#133A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Demo: Mechanic (₦560k)
          </button>
          <button
            type="button"
            onClick={() => handleLoadPreset(MUSA_FARMER_DEMO)}
            className="rounded-lg border border-[#D5CFC3] bg-white px-3 py-2 text-xs font-medium text-[#133A27] hover:border-[#133A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Demo: Farmer (₦450k)
          </button>
          <button
            type="button"
            onClick={handleStartBlank}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#133A27] bg-[#FAF8F4] px-3 py-2 text-xs font-medium text-[#133A27] hover:bg-[#E8F1EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>New Applicant</span>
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
            <p className="text-xs text-[#991B1B]/80">{Object.keys(errors).length} field(s) require attention.</p>
          </div>
        </div>
      )}

      <form onSubmit={(e) => handleSubmit(e, false)} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {/* Section 1: Occupation & Identity */}
          <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-[#133A27]">
              01. Occupation, Industry & Identity
            </h2>
            <p className="mt-1 text-xs text-[#5E6D63]">{sectorConfig.criteriaNote}</p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="industrySector" className="block text-xs font-medium text-[#3E4C43]">
                  Industry Sector *
                </label>
                <select
                  id="industrySector"
                  value={form.industrySector}
                  onChange={(e) => handleSectorChange(e.target.value as OccupationSector)}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm font-medium text-[#133A27] focus:border-[#133A27] focus:bg-white focus:outline-none"
                >
                  {OCCUPATION_SECTORS.map((s) => (
                    <option key={s.sector} value={s.sector}>
                      {s.sector}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="occupation" className="block text-xs font-medium text-[#3E4C43]">
                  Specific Occupation / Trade *
                </label>
                <input
                  id="occupation"
                  type="text"
                  value={form.occupation}
                  onChange={(e) => setForm({ ...form, occupation: e.target.value })}
                  placeholder="e.g. Fashion Designer, Auto Mechanic, Welder"
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#141C17] focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.occupation && <p className="mt-1 text-xs text-[#B91C1C]">{errors.occupation}</p>}
              </div>

              <div>
                <label htmlFor="fullName" className="block text-xs font-medium text-[#3E4C43]">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="e.g. Zainab Adeyemi"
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
                  placeholder="+234 800 000 0000"
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 font-mono text-sm text-[#141C17] focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.phone && <p className="mt-1 text-xs text-[#B91C1C]">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="cityOrArea" className="block text-xs font-medium text-[#3E4C43]">
                  City / Business District *
                </label>
                <input
                  id="cityOrArea"
                  type="text"
                  value={form.cityOrArea}
                  onChange={(e) => setForm({ ...form, cityOrArea: e.target.value })}
                  placeholder="e.g. Tanke / Ilorin South"
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#141C17] focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.cityOrArea && <p className="mt-1 text-xs text-[#B91C1C]">{errors.cityOrArea}</p>}
              </div>

              <div>
                <label htmlFor="association" className="block text-xs font-medium text-[#3E4C43]">
                  Trade Guild / Cooperative / Reference
                </label>
                <input
                  id="association"
                  type="text"
                  value={form.associationOrGuarantor}
                  onChange={(e) => setForm({ ...form, associationOrGuarantor: e.target.value })}
                  placeholder="e.g. Tailors Guild, NATA Chapter, Cooperative"
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#141C17] focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Section 2: Trade-Specific Experience & Capacity */}
          <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-[#133A27]">
              02. Skills, Workspace Access & Customer Demand
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="expYears" className="block text-xs font-medium text-[#3E4C43]">
                  Years of Trade Experience *
                </label>
                <input
                  id="expYears"
                  type="number"
                  min={0}
                  max={60}
                  value={form.experienceYears}
                  onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 font-mono text-sm tabular-nums focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.experienceYears && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.experienceYears}</p>
                )}
              </div>

              <div>
                <label htmlFor="operatingConditions" className="block text-xs font-medium text-[#3E4C43]">
                  {sectorConfig.environmentLabel}
                </label>
                <input
                  id="operatingConditions"
                  type="text"
                  value={form.operatingConditions}
                  onChange={(e) => setForm({ ...form, operatingConditions: e.target.value })}
                  placeholder={sectorConfig.environmentPlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="workspaceAccess" className="block text-xs font-medium text-[#3E4C43]">
                  {sectorConfig.workspaceLabel} *
                </label>
                <input
                  id="workspaceAccess"
                  type="text"
                  value={form.workspaceAccessType}
                  onChange={(e) => setForm({ ...form, workspaceAccessType: e.target.value })}
                  placeholder={sectorConfig.workspacePlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.workspaceAccessType && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.workspaceAccessType}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="demand" className="block text-xs font-medium text-[#3E4C43]">
                  {sectorConfig.demandLabel} *
                </label>
                <input
                  id="demand"
                  type="text"
                  value={form.primaryActivitiesAndDemand}
                  onChange={(e) => setForm({ ...form, primaryActivitiesAndDemand: e.target.value })}
                  placeholder={sectorConfig.demandPlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.primaryActivitiesAndDemand && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.primaryActivitiesAndDemand}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="expSummary" className="block text-xs font-medium text-[#3E4C43]">
                  Skills & Work History Summary *
                </label>
                <textarea
                  id="expSummary"
                  rows={3}
                  value={form.experienceSummary}
                  onChange={(e) => setForm({ ...form, experienceSummary: e.target.value })}
                  placeholder="Describe training, apprentices or staff managed, repeat contracts, and current bottlenecks..."
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2 text-sm focus:border-[#133A27] focus:bg-white focus:outline-none"
                />
                {errors.experienceSummary && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.experienceSummary}</p>
                )}
              </div>
            </div>
          </section>

          {/* Section 3: Occupation-Recommended Equipment & Cashflow */}
          <section className="rounded-xl border border-[#E5E1D8] bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-[#133A27]">
              03. Recommended Equipment & Illustrative Cashflow
            </h2>
            <p className="mt-1 text-xs text-[#5E6D63]">
              Equipment options are automatically prioritized for <span className="font-semibold text-[#133A27]">{form.industrySector}</span>. Financial estimates are illustrative.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="equipmentId" className="block text-xs font-medium text-[#3E4C43]">
                  Select Productive Equipment *
                </label>
                <select
                  id="equipmentId"
                  value={form.equipmentId}
                  onChange={(e) => setForm({ ...form, equipmentId: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-3 py-2.5 text-sm font-medium text-[#133A27] focus:border-[#133A27] focus:bg-white focus:outline-none"
                >
                  <optgroup label={`Recommended for ${form.industrySector}`}>
                    {sortedEquipment.matching.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} — {formatNaira(item.priceNgn)} ({item.supplierName})
                      </option>
                    ))}
                  </optgroup>
                  {sortedEquipment.others.length > 0 && (
                    <optgroup label="Other Marketplace Equipment">
                      {sortedEquipment.others.map((item) => (
                        <option key={item.id} value={item.id}>
                          [{item.category}] {item.name} — {formatNaira(item.priceNgn)}
                        </option>
                      ))}
                    </optgroup>
                  )}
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
                  Projected Revenue With Equipment (₦/mo) *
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
                  Est. Monthly Operating & Living Costs (₦) *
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
                  Preferred Ownership Tenure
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
                  Productivity Impact & Repayment Rationale *
                </label>
                <textarea
                  id="goal"
                  rows={2}
                  value={form.productivityGoal}
                  onChange={(e) => setForm({ ...form, productivityGoal: e.target.value })}
                  placeholder="How will this asset expand output, save outsourcing fees, or enable higher-value work?"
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
            <p className="text-xs font-medium text-[#9A6F07]">{form.industrySector}</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#133A27]">
              {form.fullName.trim() || "New Skilled Worker"}
            </h3>
            <p className="mt-1 text-xs text-[#5E6D63]">
              {form.occupation.trim() || "Occupation pending"} · {form.cityOrArea || "Location"}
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
                <span>Save & Run Live AI Assessment</span>
              </button>
              <button
                type="submit"
                className="w-full rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-4 py-2.5 text-sm font-medium text-[#133A27] hover:border-[#133A27] transition-colors cursor-pointer"
              >
                Save Application Only
              </button>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-[#6B7A70]">
              AI assessment adapts automatically to {form.industrySector} criteria and provides transparent decision support without guaranteeing approval.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
