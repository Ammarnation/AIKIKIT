import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

interface ApplicantPayload {
  fullName?: string;
  communityLga?: string;
  state?: string;
  farmingExperienceYears?: number;
  experienceSummary?: string;
  farmlandHectares?: number;
  farmlandAccessType?: string;
  primaryCrops?: string;
  waterSource?: string;
  equipmentName?: string;
  equipmentCategory?: string;
  equipmentCostNgn?: number;
  currentMonthlyRevenueNgn?: number;
  projectedMonthlyRevenueNgn?: number;
  monthlyExpensesNgn?: number;
  desiredTenureMonths?: number;
  cooperativeName?: string;
  productivityGoal?: string;
}

const ASSESSMENT_SCHEMA = {
  type: "object",
  properties: {
    readinessTier: {
      type: "string",
      enum: ["High Readiness", "Moderate Readiness", "Early Stage / Needs Support"],
      description: "Overall qualitative readiness band for equipment financing.",
    },
    readinessSummary: {
      type: "string",
      description: "Concise 2-sentence plain-language summary of applicant readiness.",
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
      description: "3 to 4 concrete strengths observed in the application.",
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
      description: "2 to 4 realistic operational, climate, or cashflow risks with practical mitigations.",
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
      },
      required: ["verdict", "rationale", "technicalFitNotes"],
    },
    repaymentCapacityAnalysis: {
      type: "object",
      properties: {
        estimatedMonthlySurplusNgn: {
          type: "number",
          description: "Illustrative net monthly cashflow surplus after household/farm costs in Naira.",
        },
        recommendedCadence: { type: "string" },
        stressTestNote: { type: "string" },
      },
      required: ["estimatedMonthlySurplusNgn", "recommendedCadence", "stressTestNote"],
    },
    recommendations: {
      type: "array",
      items: { type: "string" },
      description: "3 to 4 actionable recommendations for the farmer, supplier, or financier.",
    },
    assessmentExplanation: {
      type: "string",
      description: "Clear, transparent narrative explaining how experience, farmland, equipment, and cashflow shaped this assessment.",
    },
    advisoryDisclaimer: {
      type: "string",
      description: "Explicit note stating this AI readiness assessment is advisory only and does not guarantee creditworthiness or automatic approval.",
    },
  },
  required: [
    "readinessTier",
    "readinessSummary",
    "applicantStrengths",
    "potentialRisks",
    "equipmentSuitability",
    "repaymentCapacityAnalysis",
    "recommendations",
    "assessmentExplanation",
    "advisoryDisclaimer",
  ],
};

async function createAiAssessmentWithRetry(ai: GoogleGenAI, prompt: string, retries = 1) {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: prompt,
        system_instruction:
          "You are an agricultural equipment underwriting and smallholder readiness analyst for AikiKit in Kwara State, Nigeria. " +
          "Evaluate each applicant honestly, specifically, and constructively based on Nigerian smallholder agronomy, seasonal rainfall/dry-season irrigation dynamics, cooperative accountability, and asset cashflow economics. " +
          "Always treat all financial projections as illustrative estimates. Never promise guaranteed creditworthiness, never imply automatic loan approval, and always highlight practical operational risks alongside strengths.",
        generation_config: {
          thinking_level: "low",
        },
        store: false,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: ASSESSMENT_SCHEMA,
        },
      });
    } catch (err: unknown) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient = msg.includes("429") || msg.includes("503") || msg.includes("500") || msg.includes("UNAVAILABLE");
      if (!isTransient || attempt === retries) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * Math.pow(2, attempt)));
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "aikikit-api" });
  });

  app.post("/api/assess-applicant", async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      res.status(500).json({
        error:
          "Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to run live AI readiness assessments.",
      });
      return;
    }

    const body = (req.body ?? {}) as ApplicantPayload;
    if (!body.fullName || !body.equipmentName || !body.equipmentCostNgn) {
      res.status(400).json({
        error: "Applicant name, requested equipment, and equipment cost are required for assessment.",
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });

    const prompt = [
      "Analyse this AikiKit equipment financing applicant and return a structured readiness assessment.",
      "",
      `Applicant Name: ${body.fullName}`,
      `Location: ${body.communityLga || "Kwara Corridor"}, ${body.state || "Kwara State, Nigeria"}`,
      `Farming Experience: ${body.farmingExperienceYears ?? 0} years — ${body.experienceSummary || "Not specified"}`,
      `Farmland Access: ${body.farmlandHectares ?? 0} hectares (${body.farmlandAccessType || "Not specified"})`,
      `Water / Agro-ecological Context: ${body.waterSource || "Seasonal rainfall / local water access"}`,
      `Primary Farming Activities & Crops: ${body.primaryCrops || "Mixed smallholder crops"}`,
      `Requested Equipment: ${body.equipmentName} (${body.equipmentCategory || "Agricultural Equipment"})`,
      `Equipment Cost (Illustrative): ₦${Number(body.equipmentCostNgn).toLocaleString("en-NG")}`,
      `Current Illustrative Monthly Revenue: ₦${Number(body.currentMonthlyRevenueNgn || 0).toLocaleString("en-NG")}`,
      `Projected Illustrative Monthly Revenue With Equipment: ₦${Number(body.projectedMonthlyRevenueNgn || 0).toLocaleString("en-NG")}`,
      `Estimated Monthly Farm & Household Expenses: ₦${Number(body.monthlyExpensesNgn || 0).toLocaleString("en-NG")}`,
      `Desired Financing Tenure: ${body.desiredTenureMonths || 12} months`,
      `Cooperative / Community Reference: ${body.cooperativeName || "None listed"}`,
      `Productivity Goal: ${body.productivityGoal || "Improve crop yield and dry-season continuity"}`,
      "",
      "Produce an objective, transparent readiness assessment covering strengths, potential risks, equipment suitability, illustrative repayment capacity, recommendations, and an explanation. Explicitly state in advisoryDisclaimer that this assessment does not guarantee creditworthiness or automatic approval.",
    ].join("\n");

    try {
      const interaction = await createAiAssessmentWithRetry(ai, prompt);
      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: "The AI service returned an empty assessment response. Please retry.",
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json({
        assessment: parsed,
        assessedAt: new Date().toISOString(),
        modelUsed: "Gemini 4 Hydrogen",
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown AI assessment error";
      const status =
        message.includes("API_KEY_INVALID") || message.includes("PERMISSION_DENIED")
          ? 403
          : message.includes("RESOURCE_EXHAUSTED")
          ? 429
          : 500;
      res.status(status).json({
        error: `Unable to complete AI readiness assessment: ${message}`,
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
