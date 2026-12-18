import { useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { HERO_IMAGE_PATH, MUSA_DEFAULT_APPLICATION, MUSA_PORTRAIT_PATH } from "../data/mockData";
import type { WorkspaceSection } from "../types/aikikit";
import { formatNaira } from "../utils/financing";

interface LandingPageProps {
  onNavigate: (section: WorkspaceSection) => void;
  onLaunchMusaDemo: () => void;
}

export function LandingPage({ onNavigate, onLaunchMusaDemo }: LandingPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [musaError, setMusaError] = useState(false);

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
            <a href="#how-it-works" className="hover:text-[#133A27] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              How It Works
            </a>
            <a href="#musa-scenario" className="hover:text-[#133A27] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Musa’s Case
            </a>
            <a href="#participants" className="hover:text-[#133A27] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Participants
            </a>
            <button
              type="button"
              onClick={() => onNavigate("marketplace")}
              className="hover:text-[#133A27] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Equipment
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
                  Kwara State Agricultural Pilot · Productive Asset Financing
                </p>
                <h1
                  className="font-display font-semibold tracking-tight text-[#133A27]"
                  style={{ fontSize: "clamp(2.25rem, 3.8vw, 3.5rem)", lineHeight: 1.08, textWrap: "balance" }}
                >
                  Productive equipment for skilled farmers, financed into ownership.
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-[#425047]">
                  AikiKit connects smallholder farmers who have proven land access and agricultural skill with asset investors and verified equipment suppliers. Instead of uncollateralized cash loans, financing buys real tools directly from suppliers and transfers full ownership to the farmer as harvest repayments complete.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onLaunchMusaDemo}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#133A27] px-6 py-3 text-sm font-medium text-white hover:bg-[#1B4D35] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133A27]"
                  >
                    <span>Explore Musa’s Live Case</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("apply")}
                    className="rounded-lg border border-[#D5CFC3] bg-white px-5 py-3 text-sm font-medium text-[#133A27] hover:border-[#133A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit Farmer Application
                  </button>
                </div>
                <p className="text-xs text-[#5E6D63]">
                  Live Gemini AI readiness analysis · Real-time financing simulator · Illustrative pilot figures
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-[#E5E1D8] bg-[#E8F1EC]">
                {!heroError ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Irrigated smallholder vegetable and maize farmland in Kwara State, Nigeria"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] items-center justify-center bg-[#133A27] p-8 text-white">
                    <p className="font-display text-2xl">Kwara State Dry-Season Irrigation Corridor</p>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-6 text-white">
                  <p className="text-xs font-medium text-[#F4D37E]">Patigi & Edu Agricultural Belt · Kwara State</p>
                  <p className="mt-1 text-sm leading-snug text-white/95">
                    Dry-season irrigation turns single-harvest rain-fed plots into year-round vegetable and grain production.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column illustrative impact strip below hero */}
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#E5E1D8] bg-[#E5E1D8] lg:grid-cols-4">
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-[#5E6D63]">Flagship Asset Cost (Illustrative)</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[#133A27] tabular-nums">
                {formatNaira(450000)}
              </p>
              <p className="mt-1 text-xs text-[#6B7A70]">3" Hybrid Irrigation Pump</p>
            </div>
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-[#5E6D63]">Illustrative Lease-to-Own</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[#133A27] tabular-nums">
                12 Months
              </p>
              <p className="mt-1 text-xs text-[#6B7A70]">Harvest-aligned installments</p>
            </div>
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-[#5E6D63]">Direct Equipment Procurement</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[#133A27] tabular-nums">
                100%
              </p>
              <p className="mt-1 text-xs text-[#6B7A70]">Disbursed to verified suppliers</p>
            </div>
            <div className="bg-white p-5">
              <p className="text-xs font-medium text-[#5E6D63]">Ownership Transfer</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold text-[#9A6F07] tabular-nums">
                Full Title
              </p>
              <p className="mt-1 text-xs text-[#6B7A70]">Transferred upon final payment</p>
            </div>
          </div>
        </section>

        {/* Section 1: How AikiKit Works */}
        <section id="how-it-works" className="border-t border-[#E5E1D8] bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#9A6F07]">01. How AikiKit Works</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#133A27]" style={{ textWrap: "balance" }}>
                Asset-backed financing designed around farming cycles, not paperwork collateral.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="border-t border-[#133A27] pt-5">
                <p className="font-mono text-xs font-medium text-[#9A6F07]">Step 01</p>
                <h3 className="mt-2 text-lg font-semibold text-[#133A27]">Farmer Onboarding</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                  Farmers document crop experience, land lease or cooperative backing, water access, and exact machinery needed.
                </p>
              </div>
              <div className="border-t border-[#E5E1D8] pt-5">
                <p className="font-mono text-xs font-medium text-[#9A6F07]">Step 02</p>
                <h3 className="mt-2 text-lg font-semibold text-[#133A27]">AI Readiness Analysis</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                  Gemini evaluates operational strengths, seasonal risks, equipment fit, and illustrative cashflow coverage—with full transparency and no automatic loan promises.
                </p>
              </div>
              <div className="border-t border-[#E5E1D8] pt-5">
                <p className="font-mono text-xs font-medium text-[#9A6F07]">Step 03</p>
                <h3 className="mt-2 text-lg font-semibold text-[#133A27]">Investor & Supplier Match</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                  Financiers fund verified equipment requests directly. Certified Kwara suppliers dispatch warrantied tools straight to the farm gate.
                </p>
              </div>
              <div className="border-t border-[#E5E1D8] pt-5">
                <p className="font-mono text-xs font-medium text-[#9A6F07]">Step 04</p>
                <h3 className="mt-2 text-lg font-semibold text-[#133A27]">Repayment to Ownership</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                  Higher dry-season harvests fund scheduled installments. Every payment builds verifiable equity until 100% ownership transfers to the farmer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Scenario - Musa from Kwara State */}
        <section id="musa-scenario" className="border-t border-[#E5E1D8] bg-[#FAF8F4] py-16">
          <div className="mx-auto max-w-[1240px] px-6">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="h-full overflow-hidden rounded-xl border border-[#E5E1D8] bg-white">
                  {!musaError ? (
                    <img
                      src={MUSA_PORTRAIT_PATH}
                      alt="Musa Abdullahi standing in his irrigated crop plot in Kwara State"
                      referrerPolicy="no-referrer"
                      onError={() => setMusaError(true)}
                      className="h-full min-h-[320px] w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[320px] items-center justify-center bg-[#E8F1EC] p-8 text-[#133A27]">
                      <p className="font-display text-xl">Musa Abdullahi · Patigi, Kwara State</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-white p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E6D63]">
                    <span className="font-medium text-[#9A6F07]">Featured Pilot Scenario</span>
                    <span aria-hidden="true">·</span>
                    <span>{MUSA_DEFAULT_APPLICATION.communityLga}</span>
                    <span aria-hidden="true">·</span>
                    <span>{MUSA_DEFAULT_APPLICATION.state}</span>
                  </div>
                  <h2 className="mt-3 font-display text-3xl font-semibold text-[#133A27]" style={{ textWrap: "balance" }}>
                    Musa Abdullahi needs a ₦450,000 irrigation pump to unlock dry-season harvests.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#425047]">
                    Musa has 7 years of farming experience and verified access to 2.4 hectares beside a year-round Niger tributary. Because he rents pumps at high weekly rates, he can only irrigate 0.8 hectares during dry months. Financing his own pump lets him cultivate all 2.4 hectares and pay down ownership from increased yield.
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-6 border-y border-[#E5E1D8] py-5 sm:grid-cols-3">
                    <div>
                      <p className="text-xs text-[#5E6D63]">Equipment Needed</p>
                      <p className="mt-1 font-mono text-lg font-semibold text-[#133A27] tabular-nums">
                        {formatNaira(450000)}
                      </p>
                      <p className="text-xs text-[#6B7A70]">3" Hybrid Pump</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5E6D63]">Farmland Access</p>
                      <p className="mt-1 font-mono text-lg font-semibold text-[#133A27] tabular-nums">
                        2.4 Hectares
                      </p>
                      <p className="text-xs text-[#6B7A70]">Cooperative verified</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5E6D63]">Illustrative Revenue Lift</p>
                      <p className="mt-1 font-mono text-lg font-semibold text-[#15803D] tabular-nums">
                        ₦115k → ₦265k
                      </p>
                      <p className="text-xs text-[#6B7A70]">Estimated monthly</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onLaunchMusaDemo}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#133A27] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1B4D35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Run Live AI Assessment for Musa</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("investor")}
                    className="rounded-lg border border-[#D5CFC3] bg-[#FAF8F4] px-4 py-2.5 text-sm font-medium text-[#133A27] hover:border-[#133A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Investor Deal Card
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("simulator")}
                    className="rounded-lg border border-[#D5CFC3] bg-white px-4 py-2.5 text-sm font-medium text-[#3E4C43] hover:border-[#133A27] hover:text-[#133A27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Simulate ₦450k Terms
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Four Core User Groups */}
        <section id="participants" className="border-t border-[#E5E1D8] bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium text-[#9A6F07]">02. Platform Architecture</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#133A27]">
                  Four workspaces built around real asset deployment.
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#4A5850]">
                Inspect every participant journey inside the interactive AikiKit demonstration workspace.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-[#FAF8F4] p-7">
                <div>
                  <p className="text-xs font-medium text-[#5E6D63]">01 · Farmers & Applicants</p>
                  <h3 className="mt-2 text-xl font-semibold text-[#133A27]">
                    Apply with farm context, not urban bank statements
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                    Guided onboarding captures experience, plot size, water access, and cooperative endorsement, paired with transparent AI readiness feedback and an ownership tracker.
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate("apply")}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#133A27] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>Open Farmer Application</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-[#FAF8F4] p-7">
                <div>
                  <p className="text-xs font-medium text-[#5E6D63]">02 · Investors & Asset Financiers</p>
                  <h3 className="mt-2 text-xl font-semibold text-[#133A27]">
                    Fund verifiable tools with structured readiness insight
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                    Review Gemini-analysed strengths, agronomic risks, and illustrative repayment schedules before allocating capital directly to supplier-verified equipment.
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

              <div className="flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-[#FAF8F4] p-7">
                <div>
                  <p className="text-xs font-medium text-[#5E6D63]">03 · Equipment Suppliers</p>
                  <h3 className="mt-2 text-xl font-semibold text-[#133A27]">
                    Direct fulfillment from verified Kwara agro-dealers
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                    Suppliers list warrantied irrigation pumps, threshers, power tillers, and cold storage units, confirm stock readiness, and log farm-gate dispatch.
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate("marketplace")}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#133A27] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>Browse Equipment Marketplace</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-[#FAF8F4] p-7">
                <div>
                  <p className="text-xs font-medium text-[#5E6D63]">04 · Platform Operations & Administration</p>
                  <h3 className="mt-2 text-xl font-semibold text-[#133A27]">
                    End-to-end verification, dispatch, and ownership ledger
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5850]">
                    Monitor each application from submission and AI assessment through investor funding, supplier dispatch, installment tracking, and final asset transfer.
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate("operations")}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#133A27] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>Open Operations & Status</span>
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
              Demonstration platform for productive agricultural equipment financing starting in Kwara State, Nigeria. All financial figures, yield estimates, and funding pledges in this preview are illustrative only and do not represent live financial transactions or guaranteed credit approval.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-white/85">
            <button type="button" onClick={() => onNavigate("apply")} className="hover:text-white cursor-pointer">
              Farmer Application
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
        <div className="mx-auto mt-8 flex max-w-[1240px] items-center justify-between border-t border-white/15 px-6 pt-6 text-xs text-white/65">
          <span>AikiKit Productive Asset Platform · Kwara State Pilot</span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#D4A838]" />
            <span>Server-side AI Readiness Analysis Enabled</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
