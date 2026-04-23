import { Request, Response } from "express";
import { z } from "zod";
import { analyzeEmail } from "../services/gmail/gmail-analyze.service.js";
import { createDraftReply } from "../services/gmail/gmail-draft.service.js";

const analyzeSchema = z.object({
  from: z.string().optional(),
  subject: z.string().optional(),
  body: z.string().optional(),
});

const draftSchema = z.object({
  from: z.string().optional(),
  subject: z.string().optional(),
  body: z.string().optional(),
  language: z.string().optional(),
  tone: z.string().optional(),
});

export async function gmailAnalyzeController(req: Request, res: Response) {
  const parsed = analyzeSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success: false, error: "Invalid request body" });
  const result = await analyzeEmail(parsed.data);
  return res.json({ success: true, ...result });
}

export async function gmailDraftReplyController(req: Request, res: Response) {
  const parsed = draftSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success: false, error: "Invalid request body" });
  const result = await createDraftReply(parsed.data);
  return res.json({ success: true, ...result });
}
