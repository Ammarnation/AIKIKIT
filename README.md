# AikiKit

**Multi-Sector AI-Powered Equipment Financing Platform**

AikiKit connects skilled workers, asset investors, and verified equipment suppliers around productive, income-generating machinery. Instead of forcing artisans and entrepreneurs into generic cash loans, AikiKit evaluates occupation-specific readiness, settles equipment purchases directly with vetted suppliers, and tracks lease-to-own repayments until full asset ownership transfers to the worker.

---

## Core Capabilities

- **Multi-Sector Worker Onboarding (`ApplicantOnboarding`)**: Skilled workers across Fashion & Tailoring, Automotive & Diagnostics, Agriculture, Welding & Fabrication, Carpentry & Woodwork, Media & Production, and general Skilled Trades document their hands-on experience, workspace/land access, customer demand, and equipment needs.
- **Occupation-Specific Live AI Readiness Review (`AiReadinessPanel`)**:
  - Powered primarily by **Groq** (`https://api.groq.com/openai/v1/chat/completions`, resolving active models such as `openai/gpt-oss-120b` and `openai/gpt-oss-20b`), with **Gemini** (`gemini-4-hydrogen` / `gemini-3.5-flash-lite`) retained as an optional fallback when configured.
  - Evaluates trade-specific criteria and returns validated structured JSON containing an advisory readiness index (`0–100`), readiness band, strengths, operational/cashflow risks with mitigations, equipment suitability, illustrative repayment capacity, recommendations, immediate next steps, and an explicit non-guarantee disclaimer.
  - Automatically coalesces duplicate concurrent requests and falls back to clearly labelled **Illustrative Sample Data** if live providers are unavailable—never presenting sample records as live AI output.
- **Verified Equipment Marketplace (`EquipmentMarketplace`)**: Searchable, category-filtered catalog of productive equipment with technical specs, warranty details, supplier dispatch lead times, and direct handoff into onboarding or financing simulation.
- **Interactive Financing Simulator (`FinancingSimulator`)**: Models commitment deposits, annual financing/protection rates, `6 / 9 / 12 / 18`-month tenures, and both Equal Monthly and Revenue-Cycle Aligned repayment schedules with reconciled principal/fee amortization and ownership equity progression.
- **Investor Dashboard (`InvestorDashboard`)**: Cross-sector deal flow showing AI readiness status (explicitly distinguishing live AI runs from illustrative sample records), funding progress bars, sector filters, and validated illustrative funding pledge simulation.
- **Repayment & Asset Ownership Tracker (`RepaymentTracker`)**: Tracks cumulative worker equity (`% Owned`), installment ledger status, remaining balance, and milestone completion toward 100% title transfer.
- **Operations & Notification Log (`OperationsStatus`)**: End-to-end application lifecycle stepper (`Submitted` → `AI Assessed` → `Equipment Matched` → `Investor Funded` → `Dispatched by Supplier` → `Active Repayment` → `Ownership Transferred`) and platform activity log.

---

## Pre-Configured Multi-Sector Demo Profiles

1. **Zainab Adeyemi** — *Fashion Designer & Bespoke Tailor* (Ilorin West) requesting a Juki DDL-9000C Direct-Drive Industrial Sewing & Overlock Bundle (`₦380,000`).
2. **Tunde Okafor** — *Automobile Mechanic & Mechatronics Technician* (Tanke, Ilorin South) requesting a RoadMaster X8 Pro Bi-Directional OBD-II Diagnostic Scanner (`₦560,000`).
3. **Musa Abdullahi** — *Smallholder Crop Farmer* (Patigi / Edu Corridor) requesting an Agri-Force H-E 3" Hybrid Irrigation Pump (`₦450,000`).

You can also register any new skilled worker with a custom occupation directly from **Worker Application → New Applicant** and run a live AI readiness assessment.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide Icons
- **Backend API**: Express (`server.ts`) serving both `/api/*` routes and Vite/static assets on port `3000`
- **AI Integration (Server-Side Only)**:
  - Primary: Groq OpenAI-compatible Chat Completions API (`GROQ_API_KEY`)
  - Optional Fallback: `@google/genai` Interactions API (`GEMINI_API_KEY`)

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` (or configure secrets in your hosting environment / AI Studio **Settings → Secrets**):

```env
GROQ_API_KEY="YOUR_GROQ_API_KEY"
GEMINI_API_KEY="YOUR_OPTIONAL_GEMINI_API_KEY"
APP_URL="http://localhost:3000"
```

> **Security Note:** Never commit `.env` or expose `GROQ_API_KEY` or `GEMINI_API_KEY` in client-side code. Both keys are read exclusively on the Express server (`server.ts`).

### 3. Run in Development

```bash
npm run dev
```

The app and API server run together at `http://localhost:3000`.

### 4. Type-Check, Build & Production Start

```bash
npm run lint    # Runs tsc --noEmit
npm run build   # Builds frontend bundle into dist/
npm start       # Serves built app and /api/* routes via server.ts
```

---

## Project Structure

```text
├── server.ts                         # Express server, /api/health & /api/assess-applicant (Groq + Gemini fallback)
├── index.html                        # HTML entry point and metadata
├── .env.example                      # Environment variable template (no secrets)
└── src/
    ├── App.tsx                       # Root workspace state, localStorage persistence, AI assessment client
    ├── types/aikikit.ts              # Shared TypeScript domain interfaces
    ├── data/mockData.ts              # Multi-sector equipment catalog, 3 demo applicants & sample fallbacks
    ├── utils/financing.ts            # Naira formatting & reconciled lease-to-own schedule math
    └── components/
        ├── LandingPage.tsx           # Public multi-sector overview
        ├── WorkspaceShell.tsx        # Sidebar navigation, applicant switcher & notifications
        ├── ApplicantOnboarding.tsx   # Multi-sector worker application & validation
        ├── AiReadinessPanel.tsx      # Live AI readiness report & sample fallback UI
        ├── EquipmentMarketplace.tsx  # Filterable supplier catalog & spec modal
        ├── FinancingSimulator.tsx    # Interactive tenure & cadence modeling
        ├── InvestorDashboard.tsx     # Cross-sector deal flow & illustrative pledge simulator
        ├── RepaymentTracker.tsx      # Installment ledger & asset ownership progression
        ├── OperationsStatus.tsx      # Stage workflow controls & activity log
        └── EquipmentVisual.tsx       # Equipment imagery & technical schematic fallbacks
```

---

## Advisory & Demonstration Notice

All financial projections, illustrative pledges, repayment schedules, and sample walkthrough records in AikiKit are for decision-support and demonstration purposes only. AI-generated readiness scores and tiers are advisory analyses and do **not** represent guaranteed creditworthiness, repayment assurance, or automatic financing approval.
