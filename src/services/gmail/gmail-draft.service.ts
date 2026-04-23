import { getOpenAiClient } from "../ai/ai-client.service.js";
import { env } from "../../config/env.js";

export async function createDraftReply(input: {
  from?: string;
  subject?: string;
  body?: string;
  language?: string;
  tone?: string;
}) {
  const client = getOpenAiClient();

  if (!client) {
    return { draft_text: "Salut, confirm. Multumesc.", language: input.language || "ro", tone: input.tone || "scurt" };
  }

  const response = await client.responses.create({
    model: env.openAiModel,
    input: [
      "Genereaza un raspuns scurt si util la email.",
      "Raspunde strict JSON cu cheile: draft_text, language, tone.",
      `Language: ${input.language || "ro"}`,
      `Tone: ${input.tone || "scurt"}`,
      `From: ${input.from || ""}`,
      `Subject: ${input.subject || ""}`,
      `Body: ${input.body || ""}`,
    ].join("\n"),
  });

  try {
    return JSON.parse(response.output_text || "");
  } catch {
    return { draft_text: response.output_text || "Salut, confirm. Multumesc.", language: input.language || "ro", tone: input.tone || "scurt" };
  }
}
