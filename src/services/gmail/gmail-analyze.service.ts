import { getOpenAiClient } from "../ai/ai-client.service.js";
import { env } from "../../config/env.js";

export async function analyzeEmail(input: { from?: string; subject?: string; body?: string; }) {
  const text = [input.from, input.subject, input.body].filter(Boolean).join("\n\n");
  const client = getOpenAiClient();

  if (!client) return fallbackAnalyze(text);

  const response = await client.responses.create({
    model: env.openAiModel,
    input: [
      "Analizeaza emailul si raspunde strict JSON.",
      "classification: invoice|reply|promo|suspicious|other",
      "summary: scurt in romana",
      "needs_reply: boolean",
      text,
    ].join("\n"),
  });

  try {
    return JSON.parse(response.output_text || "");
  } catch {
    return fallbackAnalyze(text);
  }
}

function fallbackAnalyze(text: string) {
  const lower = text.toLowerCase();
  if (lower.includes("factura") || lower.includes("orange")) {
    return { classification: "invoice", summary: "Pare o factura.", needs_reply: false };
  }
  if (lower.includes("confirm") || lower.includes("intalnire")) {
    return { classification: "reply", summary: "Pare un email care asteapta raspuns.", needs_reply: true };
  }
  if (lower.includes("reduceri") || lower.includes("sale")) {
    return { classification: "promo", summary: "Pare un email promotional.", needs_reply: false };
  }
  if (lower.includes("urgent") || lower.includes("click")) {
    return { classification: "suspicious", summary: "Emailul poate fi riscant.", needs_reply: false };
  }
  return { classification: "other", summary: "Email analizat.", needs_reply: false };
}
