import { getOpenAiClient } from "./ai-client.service.js";
import { env } from "../../config/env.js";

export async function assistantChat(message: string): Promise<{ reply: string }> {
  const client = getOpenAiClient();

  if (!client) {
    return { reply: fallbackAssistant(message) };
  }

  const response = await client.responses.create({
    model: env.openAiModel,
    input: [
      "Esti un asistent personal universal.",
      "Raspunzi scurt, clar si practic.",
      `Mesaj utilizator: ${message}`
    ].join("\n"),
  });

  return { reply: response.output_text?.trim() || fallbackAssistant(message) };
}

function fallbackAssistant(message: string): string {
  const q = message.toLowerCase();
  if (q.includes("urgent") || q.includes("azi")) return "Astazi ai elemente urgente de verificat.";
  if (q.includes("factur") || q.includes("plata")) return "Am detectat cel putin o factura importanta.";
  if (q.includes("sigur") || q.includes("virus") || q.includes("link")) return "Verifica linkurile suspecte inainte sa le deschizi.";
  return "Am notat. Pot analiza emailuri si sugera urmatorul pas.";
}
