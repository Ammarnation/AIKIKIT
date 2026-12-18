import type {
  AiReadinessAssessment,
  ApplicantProfile,
  EquipmentItem,
  NotificationItem,
  OccupationSector,
} from "../types/aikikit";

export const HERO_WORKSHOP_IMAGE = "/src/assets/images/hero_multisector_workshop_1797605527867.jpg";
export const MUSA_PORTRAIT_PATH = "/src/assets/images/farmer_musa_portrait_1797604699086.jpg";

export const OCCUPATION_SECTORS: {
  sector: OccupationSector;
  workspaceLabel: string;
  workspacePlaceholder: string;
  demandLabel: string;
  demandPlaceholder: string;
  environmentLabel: string;
  environmentPlaceholder: string;
  criteriaNote: string;
}[] = [
  {
    sector: "Fashion & Tailoring",
    workspaceLabel: "Shop / Studio Access & Lease",
    workspacePlaceholder: "e.g. Rented 1-room tailoring shop in Ilorin West with 2 apprentices",
    demandLabel: "Customer Base & Order Volume",
    demandPlaceholder: "e.g. 25–35 bespoke outfits/month + 2 school uniform contracts",
    environmentLabel: "Power & Workspace Setup",
    environmentPlaceholder: "e.g. Grid power + 2.5 kVA inverter backup",
    criteriaNote: "Assessed on garment quality track record, repeat clientele, order backlog, and throughput gain.",
  },
  {
    sector: "Automotive & Diagnostics",
    workspaceLabel: "Workshop / Garage Bay Access",
    workspacePlaceholder: "e.g. Leased 3-bay auto workshop along Tanke Road",
    demandLabel: "Weekly Vehicle Throughput & Services",
    demandPlaceholder: "e.g. 18–25 vehicles serviced weekly (Toyota, Honda, Mercedes)",
    environmentLabel: "Power, Internet & Tooling Readiness",
    environmentPlaceholder: "e.g. Covered service bays, smartphone hotspot for ECU updates",
    criteriaNote: "Assessed on diagnostic skill, bay tenancy, customer vehicle flow, and outsourced-scan savings.",
  },
  {
    sector: "Agriculture",
    workspaceLabel: "Farmland Size & Tenure Access",
    workspacePlaceholder: "e.g. 2.4 hectares secured family lease verified by cooperative",
    demandLabel: "Crops, Seasons & Off-take Buyers",
    demandPlaceholder: "e.g. Dry-season tomatoes, pepper, okra; wet-season maize",
    environmentLabel: "Water Source & Field Conditions",
    environmentPlaceholder: "e.g. Perennial river tributary 40m from plot",
    criteriaNote: "Assessed on farming experience, secure land/water access, crop cycle margins, and cooperative backing.",
  },
  {
    sector: "Welding & Fabrication",
    workspaceLabel: "Fabrication Yard / Shop Access",
    workspacePlaceholder: "e.g. Dedicated roadside metal fabrication shed with secure lockup",
    demandLabel: "Fabrication Contracts & Client Pipeline",
    demandPlaceholder: "e.g. Security gates, burglary proofs, solar mounting frames",
    environmentLabel: "Electrical Supply & Safety Setup",
    environmentPlaceholder: "e.g. Three-phase connection + 5 kVA generator backup",
    criteriaNote: "Assessed on welding certification/portfolio, job backlog, power stability, and material turnover.",
  },
  {
    sector: "Carpentry & Woodwork",
    workspaceLabel: "Woodworking Shop & Storage",
    workspacePlaceholder: "e.g. Covered 40 sqm carpentry workshop with timber rack",
    demandLabel: "Furniture Orders & Interior Clients",
    demandPlaceholder: "e.g. Custom wardrobes, kitchen cabinets, office desks",
    environmentLabel: "Power Supply & Dust Control",
    environmentPlaceholder: "e.g. Stable workshop power and dry timber storage",
    criteriaNote: "Assessed on craftsmanship portfolio, commercial order pipeline, workshop tenancy, and precision gains.",
  },
  {
    sector: "Media & Production",
    workspaceLabel: "Studio / Editing Base Access",
    workspacePlaceholder: "e.g. Shared creative studio + mobile event production setup",
    demandLabel: "Booked Shoots & Retainer Clients",
    demandPlaceholder: "e.g. Weddings, corporate brand videos, commercial product shoots",
    environmentLabel: "Backup Power & Secure Storage",
    environmentPlaceholder: "e.g. Laptop editing workstation + dry gear pelicans",
    criteriaNote: "Assessed on client bookings, portfolio continuity, rental gear replacement savings, and asset security.",
  },
  {
    sector: "Skilled Trades & Artisans",
    workspaceLabel: "Workshop / Service Base Access",
    workspacePlaceholder: "e.g. Established shop, clinic, or mobile service coverage",
    demandLabel: "Existing Customers & Weekly Demand",
    demandPlaceholder: "e.g. Regular neighbourhood & commercial clients",
    environmentLabel: "Operating Utilities & Infrastructure",
    environmentPlaceholder: "e.g. Power, storage, and basic hand tools already owned",
    criteriaNote: "Assessed on trade experience, verifiable customer demand, and productivity lift from the asset.",
  },
];

export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  {
    id: "eq-industrial-sewing",
    name: "Juki DDL-9000C Direct-Drive Industrial Sewing & Overlock Bundle",
    category: "Fashion & Tailoring",
    recommendedForOccupations: ["Fashion & Tailoring", "Skilled Trades & Artisans"],
    priceNgn: 380000,
    supplierName: "Ilorin Garment Machinery Co.",
    supplierLocation: "Taiwo Road, Ilorin",
    supplierVerified: true,
    warrantyMonths: 24,
    leadTimeDays: 2,
    stockCount: 11,
    imagePath: "/src/assets/images/equip_industrial_sewing_1797605527984.jpg",
    shortSpec: "Energy-saving servo motor · 5,000 SPM · Table + thread stand included",
    description:
      "Commercial direct-drive lockstitch machine paired with a 4-thread overlock serger head. Cuts electricity draw by 60% compared to clutch motors, runs quietly on small shop inverters, and doubles daily garment output.",
    keySpecs: [
      { label: "Max Stitch Speed", value: "5,000 stitches / min" },
      { label: "Motor Drive", value: "Direct-drive silent servo" },
      { label: "Power Draw", value: "Low-wattage (inverter ready)" },
      { label: "Bundle Includes", value: "Steel table + LED light + feet" },
    ],
    idealUseCases: "Bespoke bridal wear, school uniforms, corporate tailoring, ready-to-wear batches",
  },
  {
    id: "eq-auto-diagnostic",
    name: "RoadMaster X8 Pro Bi-Directional OBD-II Diagnostic Scanner",
    category: "Automotive & Diagnostics",
    recommendedForOccupations: ["Automotive & Diagnostics", "Skilled Trades & Artisans"],
    priceNgn: 560000,
    supplierName: "AutoTech Tools Nigeria Ltd.",
    supplierLocation: "Lagos & Ilorin Service Hub",
    supplierVerified: true,
    warrantyMonths: 24,
    leadTimeDays: 3,
    stockCount: 7,
    imagePath: "/src/assets/images/equip_auto_diagnostic_1797605527181.jpg",
    shortSpec: "Wireless VCI · Full ECU coding · 38+ reset functions · 2-yr updates",
    description:
      "Workshop-grade automotive diagnostic tablet with Bluetooth VCI interface supporting Japanese, European, and American vehicles common across Nigeria. Performs live sensor graphing, injector coding, ABS bleeding, and transmission adaptation.",
    keySpecs: [
      { label: "Vehicle Coverage", value: "110+ Asian, EU & US brands" },
      { label: "Functions", value: "Full-system + bi-directional" },
      { label: "Connectivity", value: "Wireless BT VCI + Wi-Fi" },
      { label: "Software", value: "24 months free updates" },
    ],
    idealUseCases: "Check-engine fault tracing, hybrid/ECU diagnostics, fleet maintenance workshops",
  },
  {
    id: "eq-irrigation-pump",
    name: 'Agri-Force H-E 3" Hybrid Irrigation Pump',
    category: "Agriculture",
    recommendedForOccupations: ["Agriculture"],
    priceNgn: 450000,
    supplierName: "Ilorin Agro-Mechanics Ltd.",
    supplierLocation: "Ilorin South, Kwara State",
    supplierVerified: true,
    warrantyMonths: 18,
    leadTimeDays: 3,
    stockCount: 14,
    imagePath: "/src/assets/images/equip_irrigation_pump_1797604698035.jpg",
    shortSpec: "3-inch high-flow intake · 60,000 L/hr · 28m head",
    description:
      "Built for dry-season Fadama and river-tributary irrigation. Includes 12m reinforced suction hose, quick-coupler fittings, and fuel-efficient GX-series engine with spare seal kit.",
    keySpecs: [
      { label: "Flow Capacity", value: "60,000 L / hour" },
      { label: "Total Dynamic Head", value: "28 meters" },
      { label: "Coverage", value: "Up to 3.0 hectares" },
      { label: "Included Kit", value: "12m hose + brass foot valve" },
    ],
    idealUseCases: "Dry-season tomatoes, pepper, okra, leafy greens, and nursery rice",
  },
  {
    id: "eq-welding-inverter",
    name: "ARC 200i Industrial IGBT Inverter Welder & Grinder Kit",
    category: "Welding & Fabrication",
    recommendedForOccupations: ["Welding & Fabrication", "Skilled Trades & Artisans"],
    priceNgn: 420000,
    supplierName: "Apex Metalworks Supply",
    supplierLocation: "Oshodi / Ilorin Depot",
    supplierVerified: true,
    warrantyMonths: 18,
    leadTimeDays: 3,
    stockCount: 9,
    imagePath: "/src/assets/images/equip_welding_inverter_1797605527132.jpg",
    shortSpec: "200A IGBT digital · Generator friendly · Angle grinder + helmet",
    description:
      "Portable heavy-duty inverter arc welder engineered to handle voltage fluctuations on Nigerian site generators. Ships with copper electrode leads, 9-inch angle grinder, and auto-darkening welding helmet.",
    keySpecs: [
      { label: "Output Current", value: "20 – 200 Amps digital" },
      { label: "Duty Cycle", value: "60% @ 200A continuous" },
      { label: "Generator Safe", value: "Built-in AVR surge protection" },
      { label: "Kit Includes", value: "Grinder + copper leads + helmet" },
    ],
    idealUseCases: "Steel gates, solar racking, structural frames, trailer & body fabrication",
  },
  {
    id: "eq-rice-thresher",
    name: "Agri-Pro 500 Motorized Rice & Grain Thresher",
    category: "Agriculture",
    recommendedForOccupations: ["Agriculture"],
    priceNgn: 680000,
    supplierName: "North-Central Agro Tools",
    supplierLocation: "Lafiagi / Edu Corridor, Kwara",
    supplierVerified: true,
    warrantyMonths: 18,
    leadTimeDays: 4,
    stockCount: 9,
    imagePath: "/src/assets/images/equip_rice_thresher_1797604697184.jpg",
    shortSpec: "500 kg/hr throughput · 98.5% clean separation",
    description:
      "Reduces post-harvest paddy shattering and stone contamination. Towable pneumatic wheel frame enables shared fee-for-service income across neighbouring farms.",
    keySpecs: [
      { label: "Throughput", value: "450 – 550 kg / hour" },
      { label: "Grain Loss Rate", value: "< 1.5%" },
      { label: "Power Unit", value: "7.5 HP four-stroke" },
      { label: "Mobility", value: "Pneumatic field wheels" },
    ],
    idealUseCases: "Lowland paddy rice, sorghum, millet, and cowpea threshing",
  },
  {
    id: "eq-carpentry-saw",
    name: 'CraftPro 10" Precision Table Saw & Thickness Planer Bundle',
    category: "Carpentry & Woodwork",
    recommendedForOccupations: ["Carpentry & Woodwork", "Skilled Trades & Artisans"],
    priceNgn: 740000,
    supplierName: "Timberline Machinery Nigeria",
    supplierLocation: "Mushin / Ilorin Dispatch",
    supplierVerified: true,
    warrantyMonths: 24,
    leadTimeDays: 5,
    stockCount: 5,
    schematicType: "carpentry_saw",
    shortSpec: "2,200W cast-iron table saw + 330mm helical thickness planer",
    description:
      "Workshop precision bundle enabling cabinet makers and furniture artisans to achieve factory-straight rip cuts and uniform board thickness without outsourcing planing to sawmills.",
    keySpecs: [
      { label: "Saw Blade", value: '10" carbide-tipped rip/crosscut' },
      { label: "Planer Width", value: "330 mm dual-speed feed" },
      { label: "Table Surface", value: "Precision ground cast iron" },
      { label: "Dust Port", value: "100 mm extraction ready" },
    ],
    idealUseCases: "Fitted wardrobes, modular kitchens, hardwood doors, and office furniture",
  },
  {
    id: "eq-media-kit",
    name: "CreatorPro 4K Mirrorless Camera & Dual COB Studio Light Kit",
    category: "Media & Production",
    recommendedForOccupations: ["Media & Production"],
    priceNgn: 890000,
    supplierName: "LensCraft Pro Gear",
    supplierLocation: "Victoria Island / Nationwide",
    supplierVerified: true,
    warrantyMonths: 18,
    leadTimeDays: 3,
    stockCount: 4,
    schematicType: "media_kit",
    shortSpec: "4K60 body + 24-70mm f/2.8 + 2x 200W bi-color LED + gimbal",
    description:
      "Complete commercial photography and video production rig replacing expensive daily gear rentals for event, commercial, and corporate content creators.",
    keySpecs: [
      { label: "Camera Sensor", value: "Full-frame 4K 10-bit video" },
      { label: "Primary Lens", value: "24-70mm f/2.8 standard zoom" },
      { label: "Lighting", value: "2x 200W COB LED + softboxes" },
      { label: "Stabilization", value: "3-axis motorized gimbal" },
    ],
    idealUseCases: "Commercial product shoots, weddings, documentaries, brand retainers",
  },
];

// 3 Flagship Multi-Sector Demo Applicants
export const ZAINAB_TAILOR_DEMO: ApplicantProfile = {
  id: "APP-FT-2026-008",
  fullName: "Zainab Adeyemi",
  phone: "+234 809 221 5410",
  cityOrArea: "Ilorin West / Taiwo",
  state: "Kwara State, Nigeria",
  occupation: "Fashion Designer & Bespoke Tailor",
  industrySector: "Fashion & Tailoring",
  experienceYears: 6,
  experienceSummary:
    "6 years running Zainab Couture Atelier; trained 4 apprentices and handles bridal aso-ebi, corporate wears, and seasonal school uniform batches.",
  workspaceAccessType: "Rented ground-floor tailoring studio (2-year renewable lease, 2 assistants)",
  workspaceVerified: true,
  operatingConditions: "Grid connection backed by 2.5 kVA inverter; currently bottlenecked on 2 manual domestic machines.",
  primaryActivitiesAndDemand:
    "28–38 bespoke garments monthly plus standing term contracts for two private primary schools.",
  equipmentId: "eq-industrial-sewing",
  equipmentName: "Juki DDL-9000C Direct-Drive Industrial Sewing & Overlock Bundle",
  equipmentCategory: "Fashion & Tailoring",
  equipmentCostNgn: 380000,
  currentMonthlyRevenueNgn: 165000,
  projectedMonthlyRevenueNgn: 340000,
  monthlyExpensesNgn: 120000,
  desiredTenureMonths: 12,
  associationOrGuarantor: "Kwara Fashion & Tailors Guild (Taiwo Chapter)",
  productivityGoal:
    "Eliminate garment finishing outsourcing and double weekly bespoke + uniform delivery speed with silent direct-drive servo stitching.",
  stage: "AI Assessed",
  fundedAmountNgn: 190000,
  paidInstallments: 0,
  totalInstallments: 12,
  submittedAt: "2026-12-15",
  demoTag: "Fashion Designer Demo",
};

export const TUNDE_MECHANIC_DEMO: ApplicantProfile = {
  id: "APP-AU-2026-011",
  fullName: "Tunde Okafor",
  phone: "+234 806 774 3190",
  cityOrArea: "Tanke / Ilorin South",
  state: "Kwara State, Nigeria",
  occupation: "Automobile Mechanic & Mechatronics Technician",
  industrySector: "Automotive & Diagnostics",
  experienceYears: 8,
  experienceSummary:
    "8 years servicing Japanese and European passenger cars; certified graduate of a 4-year mechatronics apprenticeship with 2 junior mechanics.",
  workspaceAccessType: "Leased 3-bay concrete workshop with secure tool room along Tanke Road",
  workspaceVerified: true,
  operatingConditions: "Covered repair bays, compressor & hand tool set owned; pays ₦15,000 per external ECU scan.",
  primaryActivitiesAndDemand:
    "18–25 customer vehicles weekly (Toyota, Honda, Lexus, Mercedes); steady corporate & ride-hailing fleet maintenance.",
  equipmentId: "eq-auto-diagnostic",
  equipmentName: "RoadMaster X8 Pro Bi-Directional OBD-II Diagnostic Scanner",
  equipmentCategory: "Automotive & Diagnostics",
  equipmentCostNgn: 560000,
  currentMonthlyRevenueNgn: 210000,
  projectedMonthlyRevenueNgn: 420000,
  monthlyExpensesNgn: 145000,
  desiredTenureMonths: 12,
  associationOrGuarantor: "NATA Kwara Mechanics Chapter (Tanke Zone)",
  productivityGoal:
    "Retain high-margin electronic fault diagnostics in-house instead of paying external scan technicians ₦60k–₦90k monthly.",
  stage: "Equipment Matched",
  fundedAmountNgn: 280000,
  paidInstallments: 0,
  totalInstallments: 12,
  submittedAt: "2026-12-14",
  demoTag: "Auto Mechanic Demo",
};

export const MUSA_FARMER_DEMO: ApplicantProfile = {
  id: "APP-AG-2026-014",
  fullName: "Musa Abdullahi",
  phone: "+234 803 412 8890",
  cityOrArea: "Patigi / Edu Corridor",
  state: "Kwara State, Nigeria",
  occupation: "Smallholder Crop Farmer",
  industrySector: "Agriculture",
  experienceYears: 7,
  experienceSummary:
    "7 years cultivating dry-season tomatoes, tatase pepper, okra, and wet-season maize along the Niger River floodplains; previously rented pumps weekly.",
  workspaceAccessType: "2.4 hectares secured family & community lease (verified by cooperative head)",
  workspaceVerified: true,
  operatingConditions: "Year-round perennial tributary stream 40m from plot boundary.",
  primaryActivitiesAndDemand: "Dry-season tomatoes, pepper, okra; wet-season maize sold to Ilorin & Bida wholesalers.",
  equipmentId: "eq-irrigation-pump",
  equipmentName: 'Agri-Force H-E 3" Hybrid Irrigation Pump',
  equipmentCategory: "Agriculture",
  equipmentCostNgn: 450000,
  currentMonthlyRevenueNgn: 115000,
  projectedMonthlyRevenueNgn: 265000,
  monthlyExpensesNgn: 85000,
  desiredTenureMonths: 12,
  associationOrGuarantor: "Patigi Smallholder Irrigation Cooperative",
  productivityGoal:
    "Replace costly pump rentals (₦18,000/week) and expand dry-season vegetable cultivation from 0.8 ha to the full 2.4 ha plot.",
  portraitPath: MUSA_PORTRAIT_PATH,
  stage: "Active Repayment",
  fundedAmountNgn: 450000,
  paidInstallments: 4,
  totalInstallments: 12,
  submittedAt: "2026-12-10",
  demoTag: "Smallholder Farmer Demo",
};

export const INITIAL_APPLICATIONS: ApplicantProfile[] = [
  ZAINAB_TAILOR_DEMO,
  TUNDE_MECHANIC_DEMO,
  MUSA_FARMER_DEMO,
];

export const INITIAL_ASSESSMENTS: Record<string, AiReadinessAssessment> = {
  "APP-FT-2026-008": {
    readinessScore: 84,
    readinessTier: "High Readiness",
    occupationCriteriaEvaluated: [
      "Tailoring craft experience & apprentice supervision (6 years)",
      "Active garment demand & institutional school uniform contracts",
      "Studio tenancy & inverter backup power compatibility",
      "Output uplift from direct-drive industrial lockstitch & overlock bundle",
    ],
    readinessSummary:
      "Zainab Adeyemi shows strong operational readiness based on 6 years of tailoring experience, verified studio tenancy, and standing school uniform contracts. Upgrading from manual domestic machines directly removes her primary finishing bottleneck.",
    applicantStrengths: [
      {
        title: "Diversified Garment Order Pipeline",
        detail: "Combines 28–38 bespoke outfits per month with recurring term contracts for two private primary schools.",
      },
      {
        title: "Low-Power Servo Machine Compatibility",
        detail: "Direct-drive servo motor draws roughly 60% less energy than legacy clutch motors, matching her existing 2.5 kVA inverter.",
      },
      {
        title: "Guild Accountability & Staffing",
        detail: "Backed by the Kwara Fashion & Tailors Guild and supported by two shop assistants to absorb higher daily stitch volume.",
      },
    ],
    potentialRisks: [
      {
        risk: "Seasonal spikes in bespoke tailoring demand around holidays",
        severity: "Moderate",
        mitigation: "Anchor base monthly installments on recurring school uniform cashflow rather than peak festive bookings alone.",
      },
      {
        risk: "Fabric price inflation compressing fixed-quote margins",
        severity: "Low",
        mitigation: "Collect 50% material deposits upfront on bulk uniform orders before cutting.",
      },
    ],
    equipmentSuitability: {
      verdict: "Well Matched",
      rationale:
        "The Juki DDL-9000C direct-drive lockstitch and overlock bundle matches her studio power capacity and immediately replaces outsourced overlock finishing.",
      technicalFitNotes: [
        "5,000 SPM speed supports batch school uniform runs",
        "Silent servo drive avoids generator noise in a ground-floor retail shop",
      ],
      recommendedAlternatives: [
        "Industrial Steam Iron & Pressing Table (complementary finishing upgrade)",
        "4-Thread Heavy-Duty Overlock Serger standalone unit",
      ],
    },
    repaymentCapacityAnalysis: {
      estimatedMonthlySurplusNgn: 220000,
      recommendedCadence: "Equal monthly installments over 12 months",
      stressTestNote:
        "Illustrative surplus of ₦220,000/mo covers an estimated ~₦33,000/mo installment with substantial cushion even during slower post-holiday months.",
    },
    recommendations: [
      "Keep a simple order book separating material deposits from labour profit.",
      "Schedule quarterly servo belt and oil lubrication checks with Ilorin Garment Machinery Co.",
      "Consider adding a commitment deposit of 10% to shorten total financing fee cost.",
    ],
    nextSteps: [
      "Verify studio lease and 2.5 kVA inverter capacity during supplier pre-delivery check.",
      "Confirm Juki DDL-9000C delivery slot with Ilorin Garment Machinery Co.",
      "Present verified profile to AikiKit investors for remaining equipment allocation.",
    ],
    assessmentExplanation:
      "Evaluated against tailoring-specific criteria—garment throughput capacity, repeat commercial contracts, and inverter power fit—Zainab's bottleneck is equipment speed rather than customer demand. All cashflow figures remain illustrative estimates.",
    advisoryDisclaimer:
      "Illustrative decision-support analysis only. This assessment does not guarantee repayment or constitute automatic creditworthiness or loan approval.",
    assessedAt: "2026-12-15T10:00:00.000Z",
    providerUsed: "Sample",
    modelUsed: "Illustrative Sample Data (Click Re-run for Live AI)",
    isSampleFallback: true,
  },
  "APP-AU-2026-011": {
    readinessScore: 86,
    readinessTier: "High Readiness",
    occupationCriteriaEvaluated: [
      "Mechatronics & multi-brand mechanical repair experience (8 years)",
      "Leased 3-bay concrete workshop access & existing basic tooling",
      "Weekly vehicle bay traffic & fleet maintenance demand (18–25 cars/wk)",
      "Direct fee savings from eliminating outsourced OBD-II ECU scans",
    ],
    readinessSummary:
      "Tunde Okafor presents strong trade readiness driven by 8 years of workshop experience, a 3-bay garage along Tanke Road, and consistent weekly vehicle volume. Owning a bi-directional scanner converts outsourced diagnostic expenses into retained workshop revenue.",
    applicantStrengths: [
      {
        title: "Immediate Cost Replacement Economics",
        detail: "Eliminates ₦60,000–₦90,000 monthly fees paid to external diagnostic specialists at ₦15,000 per scan.",
      },
      {
        title: "Verified Workshop & Apprenticeship Team",
        detail: "Operates a dedicated 3-bay facility with 2 junior mechanics, enabling parallel mechanical work while running ECU diagnostics.",
      },
      {
        title: "Trade Association Reference",
        detail: "Recognized member of the Tanke Zone NATA chapter with fleet and ride-hailing repeat clientele.",
      },
    ],
    potentialRisks: [
      {
        risk: "Annual software subscription renewals after Year 2",
        severity: "Low",
        mitigation: "Set aside ₦8,000/month from diagnostic fees into a tool-maintenance reserve ahead of Month 24.",
      },
      {
        risk: "Accidental workshop drop or moisture damage to tablet scanner",
        severity: "Moderate",
        mitigation: "Enforce locked tool-room check-in procedures and protective rugged casing during under-hood testing.",
      },
    ],
    equipmentSuitability: {
      verdict: "Well Matched",
      rationale:
        "The RoadMaster X8 Pro covers the Japanese, European, and American brands dominating Tunde's 18–25 weekly vehicle intake.",
      technicalFitNotes: [
        "Wireless Bluetooth VCI reduces cable wear around engine bays",
        "Includes 24 months of software updates covering full 12-month tenure",
      ],
      recommendedAlternatives: [
        "2-Post Hydraulic Workshop Lift (Phase 2 expansion once scanner is paid off)",
        "Digital Battery & Alternator Load Tester",
      ],
    },
    repaymentCapacityAnalysis: {
      estimatedMonthlySurplusNgn: 275000,
      recommendedCadence: "Equal monthly installments over 12 months",
      stressTestNote:
        "Just 4–5 in-house diagnostic scans per month at standard local rates cover the entire illustrative monthly asset payment.",
    },
    recommendations: [
      "Log every vehicle VIN scanned and fee billed to track scanner payback directly.",
      "Assign VCI dongle custody to Tunde or senior bay lead at close of business.",
      "Bundle electronic fault printouts into fleet maintenance invoices for ride-hailing clients.",
    ],
    nextSteps: [
      "Confirm NATA Tanke Zone chapter reference and 3-bay garage inspection.",
      "Schedule RoadMaster X8 Pro software activation with AutoTech Tools Nigeria Ltd.",
      "Finalize 12-month repayment simulation and publish to Investor Deal Flow.",
    ],
    assessmentExplanation:
      "Assessed on automotive workshop criteria—bay capacity, vehicle traffic, and outsourced scan leakage—Tunde's equipment request unlocks immediate unit economics improvement. Financial projections remain illustrative.",
    advisoryDisclaimer:
      "Illustrative decision-support analysis only. This assessment does not guarantee repayment or constitute automatic creditworthiness or loan approval.",
    assessedAt: "2026-12-14T14:20:00.000Z",
    providerUsed: "Sample",
    modelUsed: "Illustrative Sample Data (Click Re-run for Live AI)",
    isSampleFallback: true,
  },
  "APP-AG-2026-014": {
    readinessScore: 81,
    readinessTier: "High Readiness",
    occupationCriteriaEvaluated: [
      "Smallholder horticultural & maize cultivation continuity (7 years)",
      "Verified 2.4-hectare farmland tenure & cooperative endorsement",
      "Year-round water proximity (perennial tributary 40m from plot)",
      "Dry-season crop expansion & rental fee elimination economics",
    ],
    readinessSummary:
      "Musa Abdullahi demonstrates solid agricultural readiness backed by 7 years of cultivation experience, 2.4 hectares of cooperative-verified land, and direct access to a perennial water source. Replacing weekly pump rentals enables full-plot dry-season vegetable production.",
    applicantStrengths: [
      {
        title: "Reliable Perennial Water Access",
        detail: "Plot sits 40 meters from a year-round tributary stream, avoiding costly borehole drilling.",
      },
      {
        title: "Immediate Pump Rental Savings",
        detail: "Eliminates ~₦18,000/week in seasonal pump hire while tripling irrigated dry-season area from 0.8 ha to 2.4 ha.",
      },
      {
        title: "Cooperative Verification",
        detail: "Endorsed by Patigi Smallholder Irrigation Cooperative with established Ilorin and Bida wholesale off-take.",
      },
    ],
    potentialRisks: [
      {
        risk: "Petrol/diesel price spikes or mid-season pump seal wear",
        severity: "Moderate",
        mitigation: "Include spare impeller/seal kit at delivery and schedule preventive oil changes every 50 operating hours.",
      },
      {
        risk: "Post-harvest perishability on dry-season tomatoes and pepper",
        severity: "Moderate",
        mitigation: "Stagger planting rows by 2 weeks and pre-book wholesale crates ahead of peak harvest.",
      },
    ],
    equipmentSuitability: {
      verdict: "Well Matched",
      rationale:
        'The Agri-Force H-E 3" Hybrid Irrigation Pump delivers 60,000 L/hr and 28m head, comfortably serving 2.4 hectares at a 40m intake distance.',
      technicalFitNotes: [
        "3-inch discharge handles multi-furrow vegetable irrigation",
        "Local spare parts and service support available via Ilorin Agro-Mechanics Ltd.",
      ],
      recommendedAlternatives: [
        "Solar-Direct Submersible Drip Kit (if transitioning to lower-fuel drip laterals)",
        "Agri-Pro 500 Rice Thresher (for wet-season grain diversification)",
      ],
    },
    repaymentCapacityAnalysis: {
      estimatedMonthlySurplusNgn: 180000,
      recommendedCadence: "Revenue-cycle aligned installments weighted toward dry-season vegetable harvests",
      stressTestNote:
        "Eliminated rental savings alone cover nearly half of an illustrative monthly installment before factoring in expanded 2.4 ha harvest output.",
    },
    recommendations: [
      "Align higher installments with Months 3–4 and Months 8–9 harvest peaks.",
      "Store pump in locked compound overnight when not actively irrigating.",
      "Complete 1-hour supplier commissioning & maintenance training upon delivery.",
    ],
    nextSteps: [
      "Maintain cooperative harvest log alongside monthly installment tracking.",
      "Complete scheduled 50-hour oil & seal inspection via Ilorin Agro-Mechanics Ltd.",
    ],
    assessmentExplanation:
      "Evaluated on smallholder agronomic criteria—verified land tenure, perennial water availability, and dry-season price dynamics—Musa's pump directly unlocks uncultivated dry-season acreage. All figures are illustrative.",
    advisoryDisclaimer:
      "Illustrative decision-support analysis only. This assessment does not guarantee repayment or constitute automatic creditworthiness or loan approval.",
    assessedAt: "2026-12-10T09:15:00.000Z",
    providerUsed: "Sample",
    modelUsed: "Illustrative Sample Data (Click Re-run for Live AI)",
    isSampleFallback: true,
  },
};

export function buildIllustrativeFallbackAssessment(app: ApplicantProfile): AiReadinessAssessment {
  const existing = INITIAL_ASSESSMENTS[app.id];
  if (existing) {
    return {
      ...existing,
      providerUsed: "Sample",
      isSampleFallback: true,
      modelUsed: "Illustrative Sample Data (Live AI Providers Unavailable)",
    };
  }

  const surplus = Math.max(0, app.projectedMonthlyRevenueNgn - app.monthlyExpensesNgn);
  return {
    readinessScore: app.experienceYears >= 4 ? 76 : 64,
    readinessTier: app.experienceYears >= 4 ? "Moderate Readiness" : "Early Stage / Needs Support",
    occupationCriteriaEvaluated: [
      `${app.occupation} hands-on experience (${app.experienceYears} years)`,
      `Workspace / facility access: ${app.workspaceAccessType}`,
      `Customer demand & active pipeline in ${app.cityOrArea}`,
      `Productive fit of ${app.equipmentName}`,
    ],
    readinessSummary: `Illustrative sample placeholder for ${app.fullName} (${app.occupation}) shown because live AI providers could not be reached. Please re-run once live AI connectivity is restored for a tailored evaluation.`,
    applicantStrengths: [
      {
        title: "Documented Trade Background",
        detail: `${app.experienceYears} years of operational experience in ${app.industrySector}.`,
      },
      {
        title: "Defined Equipment Use Case",
        detail: app.productivityGoal || `Requested ${app.equipmentName} to expand output capacity.`,
      },
    ],
    potentialRisks: [
      {
        risk: "Live AI risk profiling pending provider availability",
        severity: "Moderate",
        mitigation: "Re-run live Groq AI assessment before presenting this application for investor allocation.",
      },
    ],
    equipmentSuitability: {
      verdict: "Suitable with Conditions",
      rationale: `Illustrative placeholder match for ${app.equipmentName} in ${app.industrySector}. Verify power, workspace fit, and supplier warranty prior to dispatch.`,
      technicalFitNotes: [
        `Operating setup noted: ${app.operatingConditions || "Standard workshop conditions"}`,
        "Pending live AI technical review once provider responds",
      ],
      recommendedAlternatives: ["Verify complementary accessories with partner supplier"],
    },
    repaymentCapacityAnalysis: {
      estimatedMonthlySurplusNgn: surplus,
      recommendedCadence: `Equal monthly installments over ${app.desiredTenureMonths} months`,
      stressTestNote:
        "Calculated directly from applicant's self-reported projected revenue minus monthly operating expenses (illustrative sample placeholder).",
    },
    recommendations: [
      "Verify workshop tenancy, customer demand logs, and supplier warranty terms.",
      "Re-run live AI assessment once API connectivity is available.",
    ],
    nextSteps: [
      "Click Re-run Live AI Assessment when Groq or Gemini provider is available.",
      "Review terms in the Financing Simulator before investor matching.",
    ],
    assessmentExplanation:
      "This is an illustrative sample fallback generated locally only because both live AI providers failed. It must not be treated as a live AI assessment.",
    advisoryDisclaimer:
      "ILLUSTRATIVE SAMPLE FALLBACK ONLY (NOT LIVE AI). Does not guarantee repayment, creditworthiness, or financing approval.",
    assessedAt: new Date().toISOString(),
    providerUsed: "Sample",
    modelUsed: "Illustrative Sample Data (Live AI Providers Unavailable)",
    isSampleFallback: true,
  };
}

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "3 Cross-Sector Demo Profiles Ready for Live AI Review",
    detail:
      "Inspect Zainab Adeyemi (Fashion Designer, ₦380k), Tunde Okafor (Auto Mechanic, ₦560k), and Musa Abdullahi (Farmer, ₦450k) with occupation-specific Groq AI analysis.",
    timestamp: "Today · 09:30",
    category: "Application",
    read: false,
  },
  {
    id: "notif-2",
    title: "Supplier Stock Confirmed Across 6 Equipment Categories",
    detail:
      "Ilorin Garment Machinery Co. and AutoTech Tools Nigeria confirmed stock readiness for 2–3 day dispatch.",
    timestamp: "Yesterday · 15:20",
    category: "Supplier",
    read: false,
  },
  {
    id: "notif-3",
    title: "Installment #4 Logged for Musa Abdullahi",
    detail:
      'Illustrative asset ownership reached 40% on Agri-Force H-E 3" Hybrid Irrigation Pump in Patigi.',
    timestamp: "3 days ago",
    category: "Repayment",
    read: true,
  },
];
