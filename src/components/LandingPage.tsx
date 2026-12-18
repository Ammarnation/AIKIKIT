import { useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  HERO_WORKSHOP_IMAGE,
  MUSA_FARMER_DEMO,
  TUNDE_MECHANIC_DEMO,
  ZAINAB_TAILOR_DEMO,
} from "../data/mockData";
import type { ApplicantProfile, WorkspaceSection } from "../types/aikikit";
import { formatNaira } from "../utils/financing";

interface LandingPageProps {
  onNavigate: (section: WorkspaceSection) => void;
  onLaunchApplicantDemo: (applicantId: string) => void;
}

const TARGET_SECTORS = [
  {
    title: "Fashion Designers & Tailors",
    equipment: "Industrial lockstitch & overlock sewing systems",
  },
  {
    title: "Automobile Mechanics",
    equipment: "OBD-II diagnostic scanners, lifts & workshop tools",
  },
  {
    title: "Carpenters & Furniture Makers",
    equipment: "Precision table saws, planers & finishing tools",
  },
  {
    title: "Welders & Fabricators",
    equipment: "Industrial inverter welders, cutters & grinders",
  },
  {
    title: "Photographers & Videographers",
    equipment: "4K cameras, studio lighting & stabilization gear",
  },
  {
    title: "Farmers & Agro-Processors",
    equipment: "Irrigation pumps, threshers & processing units",
  },
  {
    title: "Skilled Graduates & Technical Artisans",
    equipment: "Starter trade kits for independent service launches",
  },
  {
    title: "Self-Employed Professionals",
    equipment: "Income-generating productive assets across trades",
  },
];

const SHOWCASE_PROFILES: {
  applicant: ApplicantProfile;
  headline: string;
  keyMetricLabel: string;
  keyMetricValue: string;
}[] = [
  {
    applicant: ZAINAB_TAILOR_DEMO,
    headline: "Industrial Sewing & Overlock Bundle",
    keyMetricLabel: "Order Pipeline",
    keyMetricValue: "28–38 outfits/mo",
  },
  {
    applicant: TUNDE_MECHANIC_DEMO,
    headline: "Bi-Directional OBD-II Diagnostic Scanner",
    keyMetricLabel: "Workshop Flow",
    keyMetricValue: "18–25 vehicles/wk",
  },
  {
    applicant: MUSA_FARMER_DEMO,
    headline: 'Agri-Force H-E 3" Hybrid Irrigation Pump',
    keyMetricLabel: "Farmland Access",
    keyMetricValue: "2.4 Hectares",
  },
];

export function LandingPage({ onNavigate, onLaunchApplicantDemo }: LandingPageProps) {
  const [heroError, setHeroError] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#141C17]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#E5E1D8] bg-[#FAF8F4]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-6 py-4">
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight text-[#133A27] whitespace-nowrap shrink-0"
          >
            AikiKit
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3E4C43]">
            <a
              href="#how-it-works"
              className="hover:text-[#133A27] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#sectors"
              className="hover:text-[#133A27] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sectors
            </a>
            <a
              href="#scenarios"
              className="hover:text-[#133A27] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Live Demos
            </a>
            <button
              type="button"
              onClick={() => onNavigate("marketplace")}
              className="hover:text-[#133A27] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Marketplace
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate("apply")}
              className="rounded-lg bg-[#133A27] px-4 py-2 text-sm font-medium text-white hover:bg-[#1B4D35] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133A27]"
            >
              Open Platform
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Split */}
        <section className="mx-auto max-w-[1240px] px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-8 lg:col-span-6">
              <div className="space-y-5">
                <p className="text-xs font-medium tracking-wide text-[#9A6F07]">
                  Multi-Sector Equipment Financing · Skilled Workers, Investors & Suppliers
                </p>
                <h1
                  className="font-display font-semibold tracking-tight text-[#133A27]"
                  style={{ fontSize: "clamp(2.25rem, 3.8vw, 3.5rem)", lineHeight: 1.08, textWrap: "balance" }}
                >
                  Productive tools for skilled workers, financed into ownership.
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-[#425047]">
                  AikiKit bridges the equipment-access gap for tailors, auto mechanics, carpenters, welders, media creators, farmers, and skilled artisans. Occupation-specific AI evaluates applicant readiness, investors fund verified assets directly from suppliers, and workers build toward full ownership through structured repayments.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onLaunchApplicantDemo(ZAINAB_TAILOR_DEMO.id)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#133A27] px-6 py-3 text-sm font-medium text-white hover:bg-[#1B4D35] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133A27]"
                  >
                    <span>Explore Multi-Sector AI Demo</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("apply")}
                    className="rounded-lg border border-[#D5CFC3] bg-white px-5 py-3 text-sm font-medium text-[#133A27] hover:border-[#133A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Apply for Equipment
                  </button>
                </div>
                <p className="text-xs text-[#5E6D63]">
                  Occupation-specific AI readiness assessment · Verified supplier catalog · Illustrative demonstration data
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-[#E5E1D8] bg-[#E8F1EC]">
                {!heroError ? (
                  <img
                    src={HERO_WORKSHOP_IMAGE}
                    alt="Skilled tailor working at an industrial sewing machine alongside workshop technicians"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] items-center justify-center bg-[#133A27] p-8 text-white">
                    <p className="font-display text-2xl">Productive Assets Across Skilled Trades</p>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-6 text-white">
                  <p className="text-xs font-medium text-[#F4D37E]">Cross-Industry Productive Asset Access</p>
                  <p className="mt-1 text-sm leading-snug text-white/95">
                    From industrial sewing machines and OBD-II diagnostic scanners to irrigation pumps and inverter welders.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column illustrative impact strip below hero */}
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#E5E1D8] bg-[#E5E1D8] lg:grid-cols-4">
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-[#5E6D63]">Target Industries</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[#133A27] tabular-nums">
                6+ Sectors
              </p>
              <p className="mt-1 text-xs text-[#6B7A70]">Tailoring, auto, trades & agro</p>
            </div>
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-[#5E6D63]">Illustrative Asset Range</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[#133A27] tabular-nums">
                ₦380k – ₦890k
              </p>
              <p className="mt-1 text-xs text-[#6B7A70]">Revenue-generating equipment</p>
            </div>
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-[#5E6D63]">Direct Supplier Settlement</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[#133A27] tabular-nums">
                100%
              </p>
              <p className="mt-1 text-xs text-[#6B7A70]">Asset-first procurement model</p>
            </div>
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-[#5E6D63]">Ownership Pathway</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[#9A6F07] tabular-nums">
                Full Title
              </p>
              <p className="mt-1 text-xs text-[#6B7A70]">Transferred after final payment</p>
            </div>
          </div>
        </section>

        {/* Section 1: How AikiKit Works */}
        <section id="how-it-works" className="border-t border-[#E5E1D8] bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#9A6F07]">01. How AikiKit Works</p>
              <h2
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#133A27]"
                style={{ textWrap: "balance" }}
              >
                Connecting skilled workers, investors, and equipment suppliers around real asset productivity.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="border-t border-[#133A27] pt-5">
                <p className="font-mono text-xs font-medium text-[#9A6F07]">Step 01</p>
                <h3 className="mt-2 text-lg font-semibold text-[#133A27]">Occupation Onboarding</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                  Applicants select their trade, document hands-on experience, workshop or land access, customer demand, and the exact tool needed.
                </p>
              </div>
              <div className="border-t border-[#E5E1D8] pt-5">
                <p className="font-mono text-xs font-medium text-[#9A6F07]">Step 02</p>
                <h3 className="mt-2 text-lg font-semibold text-[#133A27]">Occupation-Aware AI Review</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                  AI evaluates trade-specific criteria—garment volume for tailors, bay flow for mechanics, or plot access for farmers—without automatic credit guarantees.
                </p>
              </div>
              <div className="border-t border-[#E5E1D8] pt-5">
                <p className="font-mono text-xs font-medium text-[#9A6F07]">Step 03</p>
                <h3 className="mt-2 text-lg font-semibold text-[#133A27]">Investor & Supplier Match</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                  Financiers review cross-sector opportunities and fund verified equipment directly through partner suppliers for workshop or field delivery.
                </p>
              </div>
              <div className="border-t border-[#E5E1D8] pt-5">
                <p className="font-mono text-xs font-medium text-[#9A6F07]">Step 04</p>
                <h3 className="mt-2 text-lg font-semibold text-[#133A27]">Repayment to Ownership</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                  Higher business output funds structured installments. Ownership equity accrues with each payment until full asset title transfers to the worker.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Target Trades & Beneficiaries */}
        <section id="sectors" className="border-t border-[#E5E1D8] bg-[#FAF8F4] py-16">
          <div className="mx-auto max-w-[1240px] px-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium text-[#9A6F07]">02. Who AikiKit Serves</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#133A27]">
                  Built for productive skill across every essential trade.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("marketplace")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#133A27] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Browse Multi-Sector Equipment</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E5E1D8] bg-[#E5E1D8] sm:grid-cols-2 lg:grid-cols-4">
              {TARGET_SECTORS.map((item, idx) => (
                <div key={item.title} className="bg-white p-6">
                  <p className="font-mono text-xs text-[#9A6F07]">0{idx + 1}</p>
                  <h3 className="mt-2 text-base font-semibold text-[#133A27]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A5850]">{item.equipment}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Three Live Cross-Sector Demonstrations */}
        <section id="scenarios" className="border-t border-[#E5E1D8] bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#9A6F07]">03. Multi-Sector Live Demonstrations</p>
              <h2
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#133A27]"
                style={{ textWrap: "balance" }}
              >
                See how AI readiness and equipment recommendations adapt by occupation.
              </h2>
              <p className="mt-2 text-sm text-[#4A5850]">
                Launch any of the three pre-configured applicants below to inspect tailored AI readiness assessments, equipment fits, and illustrative repayment schedules.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {SHOWCASE_PROFILES.map(({ applicant, headline, keyMetricLabel, keyMetricValue }) => (
                <article
                  key={applicant.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-[#FAF8F4] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5E6D63]">
                      <span className="font-medium text-[#9A6F07]">{applicant.industrySector}</span>
                      <span className="font-mono text-[#133A27] tabular-nums">
                        {formatNaira(applicant.equipmentCostNgn)}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold text-[#133A27]">
                      {applicant.fullName}
                    </h3>
                    <p className="text-xs font-medium text-[#4A5850]">
                      {applicant.occupation} · {applicant.cityOrArea}
                    </p>

                    <p className="mt-3 text-sm font-medium text-[#133A27]">{headline}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A5850]">
                      {applicant.productivityGoal}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#E5E1D8] py-3.5 text-xs">
                      <div>
                        <p className="text-[#6B7A70]">{keyMetricLabel}</p>
                        <p className="mt-0.5 font-semibold text-[#133A27]">{keyMetricValue}</p>
                      </div>
                      <div>
                        <p className="text-[#6B7A70]">Est. Revenue Lift</p>
                        <p className="mt-0.5 font-mono font-semibold text-[#15803D] tabular-nums">
                          {formatNaira(applicant.currentMonthlyRevenueNgn)} →{" "}
                          {formatNaira(applicant.projectedMonthlyRevenueNgn)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onLaunchApplicantDemo(applicant.id)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#133A27] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#1B4D35] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Run AI Assessment</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate("investor")}
                      className="rounded-lg border border-[#D5CFC3] bg-white px-3.5 py-2.5 text-xs font-medium text-[#133A27] hover:border-[#133A27] whitespace-nowrap cursor-pointer"
                    >
                      Investor View
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Three Core Participants */}
        <section className="border-t border-[#E5E1D8] bg-[#FAF8F4] py-16">
          <div className="mx-auto max-w-[1240px] px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#9A6F07]">04. Core Platform Workspaces</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#133A27]">
                Purpose-built tools for skilled workers, investors, and equipment suppliers.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-white p-7">
                <div>
                  <p className="text-xs font-medium text-[#5E6D63]">01 · Skilled Workers</p>
                  <h3 className="mt-2 text-xl font-semibold text-[#133A27]">
                    Apply with trade proof and demand
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                    Register your occupation, experience, workspace access, and equipment requirements, then track repayments toward asset ownership.
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate("apply")}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#133A27] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>Open Worker Registration</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-white p-7">
                <div>
                  <p className="text-xs font-medium text-[#5E6D63]">02 · Investors & Financiers</p>
                  <h3 className="mt-2 text-xl font-semibold text-[#133A27]">
                    Fund diversified productive assets
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                    Compare deals across tailoring, auto diagnostics, welding, carpentry, media, and agriculture with transparent AI readiness reports.
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate("investor")}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#133A27] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>Open Investor Dashboard</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-white p-7">
                <div>
                  <p className="text-xs font-medium text-[#5E6D63]">03 · Equipment Suppliers</p>
                  <h3 className="mt-2 text-xl font-semibold text-[#133A27]">
                    Fulfill verified asset orders directly
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                    List warrantied machinery across categories, match equipment to applicant trades, and confirm dispatch upon funding allocation.
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate("marketplace")}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#133A27] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>Open Supplier Marketplace</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E5E1D8] bg-[#133A27] py-12 text-white">
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 px-6 md:flex-row md:items-center">
          <div className="max-w-lg space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#D4A838]" />
              <span className="font-display text-lg font-semibold">AikiKit</span>
            </div>
            <p className="text-xs leading-relaxed text-white/80">
              Multi-sector productive equipment financing demonstration platform. All financial figures, projected earnings, and demo pledges shown are illustrative only and do not represent live financial transactions or guaranteed creditworthiness.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-white/85">
            <button type="button" onClick={() => onNavigate("apply")} className="hover:text-white cursor-pointer">
              Worker Registration
            </button>
            <button type="button" onClick={() => onNavigate("assessment")} className="hover:text-white cursor-pointer">
              AI Readiness
            </button>
            <button type="button" onClick={() => onNavigate("marketplace")} className="hover:text-white cursor-pointer">
              Marketplace
            </button>
            <button type="button" onClick={() => onNavigate("investor")} className="hover:text-white cursor-pointer">
              Investor Portal
            </button>
            <button type="button" onClick={() => onNavigate("tracker")} className="hover:text-white cursor-pointer">
              Ownership Tracker
            </button>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-[1240px] flex-col gap-2 border-t border-white/15 px-6 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <span>AikiKit · Multi-Sector Productive Asset Financing</span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#D4A838]" />
            <span>Occupation-Aware Live AI Enabled</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
