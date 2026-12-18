import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

const GROQ_CHAT_COMPLETIONS_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODELS_URL = "https://api.groq.com/openai/v1/models";
const PROVIDER_TIMEOUT_MS = 20000;
const MODELS_CACHE_TTL_MS = 10 * 60 * 1000;

const PREFERRED_GROQ_MODELS = [
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "llama-3.3-70b-versatile",
  "qwen/qwen3-32b",
  "llama-3.1-8b-instant",
];

interface ApplicantPayload {
  id?: string;
  fullName?: string;
  cityOrArea?: string;
  state?: string;
  occupation?: string;
  industrySector?: string;
  experienceYears?: number;
  experienceSummary?: string;
  workspaceAccessType?: string;
  operatingConditions?: string;
  primaryActivitiesAndDemand?: string;
  equipmentName?: string;
  equipmentCategory?: string;
  equipmentCostNgn?: number;
  currentMonthlyRevenueNgn?: number;
  projectedMonthlyRevenueNgn?: number;
  monthlyExpensesNgn?: number;
  desiredTenureMonths?: number;
  associationOrGuarantor?: string;
  productivityGoal?: string;
}

interface ValidatedAssessment {
  readinessScore: number;
  readinessTier: "High Readiness" | "Moderate Readiness" | "Early Stage / Needs Support";
  occupationCriteriaEvaluated: string[];
  readinessSummary: string;
  applicantStrengths: { title: string; detail: string }[];
  potentialRisks: { risk: string; severity: "Low" | "Moderate" | "Elevated"; mitigation: string }[];
  equipmentSuitability: {
    verdict: "Well Matched" | "Suitable with Conditions" | "Needs Re-scoping";
    rationale: string;
    technicalFitNotes: string[];
    recommendedAlternatives: string[];
  };
  repaymentCapacityAnalysis: {
    estimatedMonthlySurplusNgn: number;
    recommendedCadence: string;
    stressTestNote: string;
  };
  recommendations: string[];
  nextSteps: string[];
  assessmentExplanation: string;
  advisoryDisclaimer: string;
}

interface ProviderSuccessResult {
  assessment: ValidatedAssessment;
  assessedAt: string;
  providerUsed: "Groq" | "Gemini";
  modelUsed: string;
  fallbackUsed: boolean;
  primaryFailureReason?: string;
}

const ASSESSMENT_SCHEMA = {
  type: "object",
  properties: {
    readinessScore: {
      type: "number",
      description:
        "Advisory readiness index from 0 to 100 reflecting operational & cashflow readiness only. Never implies guaranteed creditworthiness or automatic approval.",
    },
    readinessTier: {
      type: "string",
      enum: ["High Readiness", "Moderate Readiness", "Early Stage / Needs Support"],
      description: "Overall qualitative readiness band for productive equipment financing.",
    },
    occupationCriteriaEvaluated: {
      type: "array",
      items: { type: "string" },
      description:
        "3 to 5 occupation-specific criteria evaluated for this trade (e.g. for tailors: garment order backlog & stitch capacity; for mechanics: bay access & vehicle scan demand; for farmers: land tenure & water continuity).",
    },
    readinessSummary: {
      type: "string",
      description: "Concise 2-sentence plain-language summary of applicant readiness tailored to their occupation.",
    },
    applicantStrengths: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          detail: { type: "string" },
        },
        required: ["title", "detail"],
      },
      description: "3 to 4 concrete strengths observed in the applicant's trade and profile.",
    },
    potentialRisks: {
      type: "array",
      items: {
        type: "object",
        properties: {
          risk: { type: "string" },
          severity: { type: "string", enum: ["Low", "Moderate", "Elevated"] },
          mitigation: { type: "string" },
        },
        required: ["risk", "severity", "mitigation"],
      },
      description: "2 to 4 realistic operational, market, or cashflow risks specific to this trade with practical mitigations.",
    },
    equipmentSuitability: {
      type: "object",
      properties: {
        verdict: {
          type: "string",
          enum: ["Well Matched", "Suitable with Conditions", "Needs Re-scoping"],
        },
        rationale: { type: "string" },
        technicalFitNotes: {
          type: "array",
          items: { type: "string" },
        },
        recommendedAlternatives: {
          type: "array",
          items: { type: "string" },
          description: "1 to 2 complementary or alternative equipment suggestions suited to the applicant's occupation.",
        },
      },
      required: ["verdict", "rationale", "technicalFitNotes", "recommendedAlternatives"],
    },
    repaymentCapacityAnalysis: {
      type: "object",
      properties: {
        estimatedMonthlySurplusNgn: {
          type: "number",
          description: "Illustrative net monthly cashflow surplus after business & household costs in Naira.",
        },
        recommendedCadence: { type: "string" },
        stressTestNote: { type: "string" },
      },
      required: ["estimatedMonthlySurplusNgn", "recommendedCadence", "stressTestNote"],
    },
    recommendations: {
      type: "array",
      items: { type: "string" },
      description: "3 to 4 actionable recommendations for the skilled worker, supplier, or financier.",
    },
    nextSteps: {
      type: "array",
      items: { type: "string" },
      description: "2 to 4 immediate practical next steps before financing commitment and supplier dispatch.",
    },
    assessmentExplanation: {
      type: "string",
      description: "Transparent narrative explaining how occupation-specific factors, demand, equipment utility, and cashflow shaped this assessment.",
    },
    advisoryDisclaimer: {
      type: "string",
      description: "Explicit statement that this AI readiness assessment is advisory only and does not guarantee repayment or automatic creditworthiness.",
    },
  },
  required: [
    "readinessScore",
    "readinessTier",
    "occupationCriteriaEvaluated",
    "readinessSummary",
    "applicantStrengths",
    "potentialRisks",
    "equipmentSuitability",
    "repaymentCapacityAnalysis",
    "recommendations",
    "nextSteps",
    "assessmentExplanation",
    "advisoryDisclaimer",
  ],
};

const SYSTEM_INSTRUCTION =
  "You are an occupation-aware equipment financing readiness analyst for AikiKit, a multi-sector productive asset platform in Nigeria. " +
  "Tailor your evaluation strictly to the applicant's specific occupation and industry rather than using a generic template: " +
  "- For fashion designers/tailors: evaluate garment production experience, repeat customers/order pipeline, workshop/power setup, and output uplift from industrial sewing machinery. " +
  "- For automobile mechanics: evaluate technical diagnostic skill, garage bay tenancy, weekly vehicle traffic, and cost savings/revenue from in-house diagnostic equipment. " +
  "- For farmers/agro-processors: evaluate cultivation experience, verified farmland and water access, seasonal harvest dynamics, and equipment match. " +
  "- For welders, carpenters, photographers, and other artisans: evaluate trade mastery, workshop/studio access, client demand, power/maintenance realities, and asset productivity fit. " +
  "Treat all financial projections as illustrative estimates. Never guarantee repayment or imply automatic creditworthiness or approval.";

const JSON_CONTRACT_INSTRUCTION =
  "Return ONLY a single valid JSON object (no markdown fences, no commentary) matching these exact keys and types:\n" +
  JSON.stringify(
    {
      readinessScore: "integer between 0 and 100 (advisory readiness index only, not a credit guarantee)",
      readinessTier: '"High Readiness" | "Moderate Readiness" | "Early Stage / Needs Support"',
      occupationCriteriaEvaluated: ["3 to 5 occupation-specific criteria evaluated"],
      readinessSummary: "Concise 2-sentence summary tailored to this trade",
      applicantStrengths: [{ title: "string", detail: "string" }],
      potentialRisks: [{ risk: "string", severity: '"Low" | "Moderate" | "Elevated"', mitigation: "string" }],
      equipmentSuitability: {
        verdict: '"Well Matched" | "Suitable with Conditions" | "Needs Re-scoping"',
        rationale: "string",
        technicalFitNotes: ["string"],
        recommendedAlternatives: ["string"],
      },
      repaymentCapacityAnalysis: {
        estimatedMonthlySurplusNgn: "number",
        recommendedCadence: "string",
        stressTestNote: "string",
      },
      recommendations: ["3 to 4 actionable recommendations"],
      nextSteps: ["2 to 4 immediate next steps before equipment dispatch"],
      assessmentExplanation: "string",
      advisoryDisclaimer: "string explicitly stating advisory non-guarantee status",
    },
    null,
    2
  );

let cachedGroqModels: { models: string[]; fetchedAt: number } | null = null;
const inFlightAssessments = new Map<string, Promise<ProviderSuccessResult>>();

function isConfiguredKey(value: string | undefined, placeholder: string): value is string {
  return Boolean(value && value.trim().length > 0 && value.trim() !== placeholder);
}

function cleanString(value: unknown, maxLen = 600): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function sanitizeNumber(value: unknown, fallback = 0): number {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

function withTimeout<T>(promise: Promise<T>, ms: number, timeoutMessage: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(timeoutMessage)), ms);
    promise
      .then((val) => {
        clearTimeout(timer);
        resolve(val);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function stripJsonFences(rawText: string): string {
  const trimmed = rawText.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenced?.[1]) {
    return fenced[1].trim();
  }
  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  return trimmed;
}

function nonEmptyStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter((item) => item.length > 0);
}

function parseAndValidateAssessment(rawText: string): ValidatedAssessment {
  const jsonText = stripJsonFences(rawText);
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error("AI provider returned malformed JSON output.");
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("AI provider output was not a JSON object.");
  }

  const obj = parsed as Record<string, unknown>;

  const validTiers = ["High Readiness", "Moderate Readiness", "Early Stage / Needs Support"] as const;
  const readinessTier = validTiers.includes(obj.readinessTier as (typeof validTiers)[number])
    ? (obj.readinessTier as ValidatedAssessment["readinessTier"])
    : null;
  if (!readinessTier) {
    throw new Error("AI assessment missing valid readinessTier.");
  }

  const rawScore = Number(obj.readinessScore);
  if (!Number.isFinite(rawScore)) {
    throw new Error("AI assessment missing numeric readinessScore.");
  }
  const readinessScore = Math.max(0, Math.min(100, Math.round(rawScore)));

  const readinessSummary = typeof obj.readinessSummary === "string" ? obj.readinessSummary.trim() : "";
  const assessmentExplanation =
    typeof obj.assessmentExplanation === "string" ? obj.assessmentExplanation.trim() : "";
  const advisoryDisclaimer =
    typeof obj.advisoryDisclaimer === "string" ? obj.advisoryDisclaimer.trim() : "";

  if (!readinessSummary || !assessmentExplanation || !advisoryDisclaimer) {
    throw new Error("AI assessment missing summary, explanation, or advisory disclaimer.");
  }

  const occupationCriteriaEvaluated = nonEmptyStringArray(obj.occupationCriteriaEvaluated);
  const recommendations = nonEmptyStringArray(obj.recommendations);
  const nextSteps = nonEmptyStringArray(obj.nextSteps);

  if (occupationCriteriaEvaluated.length === 0 || recommendations.length === 0 || nextSteps.length === 0) {
    throw new Error("AI assessment missing criteria, recommendations, or next steps.");
  }

  if (!Array.isArray(obj.applicantStrengths) || obj.applicantStrengths.length === 0) {
    throw new Error("AI assessment missing applicantStrengths.");
  }
  const applicantStrengths = obj.applicantStrengths
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const s = item as Record<string, unknown>;
      const title = typeof s.title === "string" ? s.title.trim() : "";
      const detail = typeof s.detail === "string" ? s.detail.trim() : "";
      return title && detail ? { title, detail } : null;
    })
    .filter((item): item is { title: string; detail: string } => item !== null);

  if (applicantStrengths.length === 0) {
    throw new Error("AI assessment applicantStrengths entries were invalid.");
  }

  if (!Array.isArray(obj.potentialRisks) || obj.potentialRisks.length === 0) {
    throw new Error("AI assessment missing potentialRisks.");
  }
  const validSeverities = ["Low", "Moderate", "Elevated"] as const;
  const potentialRisks = obj.potentialRisks
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const r = item as Record<string, unknown>;
      const risk = typeof r.risk === "string" ? r.risk.trim() : "";
      const mitigation = typeof r.mitigation === "string" ? r.mitigation.trim() : "";
      const severity = validSeverities.includes(r.severity as (typeof validSeverities)[number])
        ? (r.severity as "Low" | "Moderate" | "Elevated")
        : "Moderate";
      return risk && mitigation ? { risk, severity, mitigation } : null;
    })
    .filter(
      (item): item is { risk: string; severity: "Low" | "Moderate" | "Elevated"; mitigation: string } =>
        item !== null
    );

  if (potentialRisks.length === 0) {
    throw new Error("AI assessment potentialRisks entries were invalid.");
  }

  if (!obj.equipmentSuitability || typeof obj.equipmentSuitability !== "object") {
    throw new Error("AI assessment missing equipmentSuitability.");
  }
  const eqObj = obj.equipmentSuitability as Record<string, unknown>;
  const validVerdicts = ["Well Matched", "Suitable with Conditions", "Needs Re-scoping"] as const;
  const verdict = validVerdicts.includes(eqObj.verdict as (typeof validVerdicts)[number])
    ? (eqObj.verdict as ValidatedAssessment["equipmentSuitability"]["verdict"])
    : null;
  const rationale = typeof eqObj.rationale === "string" ? eqObj.rationale.trim() : "";
  const technicalFitNotes = nonEmptyStringArray(eqObj.technicalFitNotes);
  const recommendedAlternatives = nonEmptyStringArray(eqObj.recommendedAlternatives);

  if (!verdict || !rationale || technicalFitNotes.length === 0) {
    throw new Error("AI assessment equipmentSuitability fields were incomplete.");
  }

  if (!obj.repaymentCapacityAnalysis || typeof obj.repaymentCapacityAnalysis !== "object") {
    throw new Error("AI assessment missing repaymentCapacityAnalysis.");
  }
  const repObj = obj.repaymentCapacityAnalysis as Record<string, unknown>;
  const estimatedMonthlySurplusNgn = Number(repObj.estimatedMonthlySurplusNgn);
  const recommendedCadence =
    typeof repObj.recommendedCadence === "string" ? repObj.recommendedCadence.trim() : "";
  const stressTestNote =
    typeof repObj.stressTestNote === "string" ? repObj.stressTestNote.trim() : "";

  if (!Number.isFinite(estimatedMonthlySurplusNgn) || !recommendedCadence || !stressTestNote) {
    throw new Error("AI assessment repaymentCapacityAnalysis fields were incomplete.");
  }

  return {
    readinessScore,
    readinessTier,
    occupationCriteriaEvaluated,
    readinessSummary,
    applicantStrengths,
    potentialRisks,
    equipmentSuitability: {
      verdict,
      rationale,
      technicalFitNotes,
      recommendedAlternatives,
    },
    repaymentCapacityAnalysis: {
      estimatedMonthlySurplusNgn: Math.round(estimatedMonthlySurplusNgn),
      recommendedCadence,
      stressTestNote,
    },
    recommendations,
    nextSteps,
    assessmentExplanation,
    advisoryDisclaimer,
  };
}

function isNonChatGroqModel(modelId: string): boolean {
  const lower = modelId.toLowerCase();
  return (
    lower.includes("whisper") ||
    lower.includes("tts") ||
    lower.includes("orpheus") ||
    lower.includes("guard") ||
    lower.includes("embed") ||
    lower.includes("playai")
  );
}

async function resolveGroqModels(groqApiKey: string): Promise<string[]> {
  if (cachedGroqModels && Date.now() - cachedGroqModels.fetchedAt < MODELS_CACHE_TTL_MS) {
    return cachedGroqModels.models;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(GROQ_MODELS_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${groqApiKey}`,
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`Groq models check returned ${res.status}`);
    }
    const payload = (await res.json()) as {
      data?: Array<{ id?: string; active?: boolean }>;
    };
    const availableIds = (payload.data ?? [])
      .filter((m) => m.id && m.active !== false && !isNonChatGroqModel(m.id))
      .map((m) => m.id as string);

    const ordered: string[] = [];
    for (const preferred of PREFERRED_GROQ_MODELS) {
      if (availableIds.includes(preferred)) {
        ordered.push(preferred);
      }
    }
    for (const id of availableIds) {
      if (!ordered.includes(id)) {
        ordered.push(id);
      }
    }

    if (ordered.length > 0) {
      const selected = ordered.slice(0, 3);
      cachedGroqModels = { models: selected, fetchedAt: Date.now() };
      return selected;
    }
  } catch {
    // Fall back to curated production defaults if model discovery fails
  } finally {
    clearTimeout(timer);
  }

  return PREFERRED_GROQ_MODELS.slice(0, 3);
}

async function callGroqSingleAttempt(
  groqApiKey: string,
  model: string,
  prompt: string
): Promise<ValidatedAssessment> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PROVIDER_TIMEOUT_MS);

  try {
    const res = await fetch(GROQ_CHAT_COMPLETIONS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${groqApiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        max_completion_tokens: 1800,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: `${SYSTEM_INSTRUCTION}\n\n${JSON_CONTRACT_INSTRUCTION}`,
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      let detail = `Groq HTTP ${res.status}`;
      try {
        const parsedErr = JSON.parse(errBody) as { error?: { message?: string } };
        if (parsedErr?.error?.message) {
          detail = `${res.status} ${parsedErr.error.message}`;
        }
      } catch {
        // Keep status message
      }
      const err = new Error(detail) as Error & { statusCode?: number };
      err.statusCode = res.status;
      throw err;
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string | null } }>;
    };
    const rawContent = data.choices?.[0]?.message?.content?.trim();
    if (!rawContent) {
      throw new Error("Groq returned an empty assessment response.");
    }

    return parseAndValidateAssessment(rawContent);
  } catch (err: unknown) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new Error(`504 Groq model ${model} timed out after ${PROVIDER_TIMEOUT_MS / 1000}s.`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function runGroqAssessment(
  groqApiKey: string,
  prompt: string
): Promise<{ assessment: ValidatedAssessment; modelUsed: string }> {
  const models = await resolveGroqModels(groqApiKey);
  let lastError: unknown;

  for (let mIdx = 0; mIdx < models.length; mIdx++) {
    const model = models[mIdx];
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const assessment = await callGroqSingleAttempt(groqApiKey, model, prompt);
        return { assessment, modelUsed: model };
      } catch (err: unknown) {
        lastError = err;
        const msg = err instanceof Error ? err.message : String(err);
        const status = (err as { statusCode?: number })?.statusCode;

        // Auth/permission failures shouldn't retry across models
        if (status === 401 || status === 403 || msg.includes("Invalid API Key")) {
          throw err;
        }

        const isTransient =
          status === 429 ||
          (typeof status === "number" && status >= 500) ||
          msg.includes("timed out") ||
          msg.includes("malformed JSON") ||
          msg.includes("missing");

        if (attempt === 0 && isTransient) {
          await sleep(700);
          continue;
        }
        break;
      }
    }
  }

  throw lastError ?? new Error("Groq assessment failed.");
}

async function runGeminiFallbackAssessment(
  geminiApiKey: string,
  prompt: string
): Promise<{ assessment: ValidatedAssessment; modelUsed: string }> {
  const ai = new GoogleGenAI({
    apiKey: geminiApiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });

  const candidates = [
    {
      model: "gemini-4-hydrogen",
      label: "Gemini 4 Hydrogen",
      generation_config: { thinking_level: "low" as const },
    },
    {
      model: "gemini-3.5-flash-lite",
      label: "Gemini 3.5 Flash Lite",
      generation_config: undefined,
    },
  ];

  let lastError: unknown;
  for (let idx = 0; idx < candidates.length; idx++) {
    const candidate = candidates[idx];
    try {
      const interaction = await withTimeout(
        ai.interactions.create({
          model: candidate.model,
          input: prompt,
          system_instruction: SYSTEM_INSTRUCTION,
          ...(candidate.generation_config ? { generation_config: candidate.generation_config } : {}),
          store: false,
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: ASSESSMENT_SCHEMA,
          },
        }),
        PROVIDER_TIMEOUT_MS,
        `503 ${candidate.model} timed out due to temporary high demand.`
      );
      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        throw new Error("Gemini returned an empty assessment response.");
      }
      const assessment = parseAndValidateAssessment(rawText);
      return { assessment, modelUsed: candidate.label };
    } catch (err: unknown) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const canTryNext =
        msg.includes("429") ||
        msg.includes("RESOURCE_EXHAUSTED") ||
        msg.includes("503") ||
        msg.includes("500") ||
        msg.includes("UNAVAILABLE") ||
        msg.includes("timed out") ||
        msg.includes("malformed JSON");
      if (!canTryNext || idx === candidates.length - 1) {
        throw err;
      }
    }
  }
  throw lastError ?? new Error("Gemini fallback assessment failed.");
}

function buildOccupationPrompt(body: ApplicantPayload): string {
  const fullName = cleanString(body.fullName, 120);
  const occupation = cleanString(body.occupation, 120) || "Skilled Worker";
  const industrySector = cleanString(body.industrySector, 100) || "Skilled Trades & Artisans";
  const cityOrArea = cleanString(body.cityOrArea, 120) || "Nigeria";
  const state = cleanString(body.state, 80) || "Nigeria";
  const experienceYears = sanitizeNumber(body.experienceYears, 0);
  const experienceSummary = cleanString(body.experienceSummary, 800) || "Not specified";
  const workspaceAccessType = cleanString(body.workspaceAccessType, 400) || "Not specified";
  const operatingConditions =
    cleanString(body.operatingConditions, 400) || "Standard local operating setup";
  const primaryActivitiesAndDemand =
    cleanString(body.primaryActivitiesAndDemand, 600) || "Not specified";
  const equipmentName = cleanString(body.equipmentName, 200);
  const equipmentCategory = cleanString(body.equipmentCategory, 100) || "Productive Equipment";
  const equipmentCostNgn = sanitizeNumber(body.equipmentCostNgn, 0);
  const currentMonthlyRevenueNgn = sanitizeNumber(body.currentMonthlyRevenueNgn, 0);
  const projectedMonthlyRevenueNgn = sanitizeNumber(body.projectedMonthlyRevenueNgn, 0);
  const monthlyExpensesNgn = sanitizeNumber(body.monthlyExpensesNgn, 0);
  const desiredTenureMonths = Math.max(3, Math.min(36, sanitizeNumber(body.desiredTenureMonths, 12)));
  const associationOrGuarantor = cleanString(body.associationOrGuarantor, 200) || "None listed";
  const productivityGoal =
    cleanString(body.productivityGoal, 600) || "Expand output and reduce outsourcing costs";

  return [
    "Analyse this AikiKit multi-sector equipment financing applicant using occupation-specific criteria.",
    "",
    `Applicant Name: ${fullName}`,
    `Occupation / Trade: ${occupation}`,
    `Industry Sector: ${industrySector}`,
    `Location: ${cityOrArea}, ${state}`,
    `Trade Experience: ${experienceYears} years — ${experienceSummary}`,
    `Workspace / Land / Facility Access: ${workspaceAccessType}`,
    `Operating Conditions (Power, Water, Utilities): ${operatingConditions}`,
    `Existing Customers, Demand & Activities: ${primaryActivitiesAndDemand}`,
    `Requested Equipment: ${equipmentName} (${equipmentCategory})`,
    `Equipment Cost (Illustrative): ₦${equipmentCostNgn.toLocaleString("en-NG")}`,
    `Current Illustrative Monthly Revenue: ₦${currentMonthlyRevenueNgn.toLocaleString("en-NG")}`,
    `Projected Illustrative Monthly Revenue With Equipment: ₦${projectedMonthlyRevenueNgn.toLocaleString("en-NG")}`,
    `Estimated Monthly Operating & Living Costs: ₦${monthlyExpensesNgn.toLocaleString("en-NG")}`,
    `Desired Financing Tenure: ${desiredTenureMonths} months`,
    `Trade Association / Cooperative / Guarantor: ${associationOrGuarantor}`,
    `Productivity & Income Goal: ${productivityGoal}`,
    "",
    "Produce an occupation-specific readiness assessment containing an advisory readinessScore (0-100), readinessTier, exact occupation criteria evaluated, readinessSummary, applicantStrengths, potentialRisks with severity & mitigation, equipmentSuitability + complementary equipment recommendations, illustrative repaymentCapacityAnalysis, actionable recommendations, immediate nextSteps, transparent assessmentExplanation, and an explicit non-guarantee advisoryDisclaimer.",
  ].join("\n");
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    const groqConfigured = isConfiguredKey(process.env.GROQ_API_KEY, "MY_GROQ_API_KEY");
    const geminiConfigured = isConfiguredKey(process.env.GEMINI_API_KEY, "MY_GEMINI_API_KEY");
    res.json({
      ok: true,
      service: "aikikit-api",
      providers: {
        primary: "groq",
        groqConfigured,
        geminiConfigured,
      },
    });
  });

  app.post("/api/assess-applicant", async (req, res) => {
    const groqApiKey = process.env.GROQ_API_KEY;
    const geminiApiKey = process.env.GEMINI_API_KEY;
    const groqConfigured = isConfiguredKey(groqApiKey, "MY_GROQ_API_KEY");
    const geminiConfigured = isConfiguredKey(geminiApiKey, "MY_GEMINI_API_KEY");

    if (!groqConfigured && !geminiConfigured) {
      res.status(503).json({
        error:
          "No live AI provider key is configured on the server. Add GROQ_API_KEY (primary) in Settings > Secrets to run live readiness assessments.",
        groqConfigured: false,
        geminiConfigured: false,
      });
      return;
    }

    const body = (req.body ?? {}) as ApplicantPayload;
    const fullName = cleanString(body.fullName, 120);
    const equipmentName = cleanString(body.equipmentName, 200);
    const equipmentCostNgn = sanitizeNumber(body.equipmentCostNgn, 0);

    if (!fullName || !equipmentName || equipmentCostNgn <= 0) {
      res.status(400).json({
        error: "Applicant name, requested equipment, and valid equipment cost are required for assessment.",
      });
      return;
    }

    const prompt = buildOccupationPrompt(body);
    const requestSignature = crypto.createHash("sha256").update(prompt).digest("hex");

    const executeAssessment = async (): Promise<ProviderSuccessResult> => {
      let groqFailureReason: string | undefined;

      if (groqConfigured) {
        try {
          const { assessment, modelUsed } = await runGroqAssessment(groqApiKey, prompt);
          return {
            assessment,
            assessedAt: new Date().toISOString(),
            providerUsed: "Groq",
            modelUsed,
            fallbackUsed: false,
          };
        } catch (err: unknown) {
          groqFailureReason = err instanceof Error ? err.message : "Groq request failed";
        }
      } else {
        groqFailureReason = "GROQ_API_KEY is not configured";
      }

      if (geminiConfigured) {
        const { assessment, modelUsed } = await runGeminiFallbackAssessment(geminiApiKey, prompt);
        return {
          assessment,
          assessedAt: new Date().toISOString(),
          providerUsed: "Gemini",
          modelUsed,
          fallbackUsed: true,
          primaryFailureReason: groqFailureReason,
        };
      }

      throw new Error(groqFailureReason || "Primary Groq AI provider failed and Gemini fallback is not configured.");
    };

    try {
      let pending = inFlightAssessments.get(requestSignature);
      if (!pending) {
        pending = executeAssessment().finally(() => {
          inFlightAssessments.delete(requestSignature);
        });
        inFlightAssessments.set(requestSignature, pending);
      }

      const result = await pending;
      res.json(result);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown AI assessment error";
      const status =
        message.includes("401") ||
        message.includes("403") ||
        message.includes("API_KEY_INVALID") ||
        message.includes("PERMISSION_DENIED")
          ? 403
          : message.includes("429") || message.includes("RESOURCE_EXHAUSTED")
          ? 429
          : message.includes("503") || message.includes("504") || message.includes("timed out")
          ? 503
          : 502;

      res.status(status).json({
        error: `Unable to complete live AI readiness assessment: ${message}`,
        groqConfigured,
        geminiConfigured,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexPath = path.join(distDir, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send("Application build not found.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AikiKit server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
