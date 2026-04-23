import OpenAI from "openai";
import { env, hasOpenAi } from "../../config/env.js";

let client: OpenAI | null = null;

export function getOpenAiClient(): OpenAI | null {
  if (!hasOpenAi) return null;
  if (!client) client = new OpenAI({ apiKey: env.openAiApiKey });
  return client;
}
