import { Router } from "express";
import { assistantChatController } from "../controllers/assistant.controller.js";

export const assistantRouter = Router();
assistantRouter.post("/chat", assistantChatController);
