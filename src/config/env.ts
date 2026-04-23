import dotenv from "dotenv";
dotenv.config();

export const env = {
  port: Number(process.env.PORT || 4000),
  appOrigin: process.env.APP_ORIGIN || "*",
  openAiApiKey: process.env.OPENAI_API_KEY || "",
  openAiModel: process.env.OPENAI_MODEL || "gpt-4.1-mini",
};

export const hasOpenAi = Boolean(env.openAiApiKey);
