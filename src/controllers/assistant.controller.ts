import { Request, Response } from "express";
import { z } from "zod";
import { assistantChat } from "../services/ai/ai-chat.service.js";

const chatSchema = z.object({ message: z.string().min(1) });

export async function assistantChatController(req: Request, res: Response) {
  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success: false, error: "Invalid request body" });

  const result = await assistantChat(parsed.data.message);
  return res.json({ success: true, reply: result.reply });
}
