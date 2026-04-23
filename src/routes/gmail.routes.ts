import { Router } from "express";
import { gmailAnalyzeController, gmailDraftReplyController } from "../controllers/gmail.controller.js";

export const gmailRouter = Router();
gmailRouter.post("/analyze", gmailAnalyzeController);
gmailRouter.post("/draft-reply", gmailDraftReplyController);
