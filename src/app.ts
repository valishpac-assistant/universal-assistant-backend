import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { healthRouter } from "./routes/health.routes.js";
import { assistantRouter } from "./routes/assistant.routes.js";
import { gmailRouter } from "./routes/gmail.routes.js";

export function createApp() {
  const app = express();
  app.use(cors({ origin: env.appOrigin === "*" ? true : env.appOrigin }));
  app.use(express.json());

  app.use("/health", healthRouter);
  app.use("/assistant", assistantRouter);
  app.use("/gmail", gmailRouter);

  app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(err);
    res.status(500).json({ success: false, error: "Internal server error" });
  });

  return app;
}
