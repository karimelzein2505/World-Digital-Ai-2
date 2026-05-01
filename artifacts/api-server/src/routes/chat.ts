import { Router } from "express";
import type { Request, Response } from "express";

const router = Router();

/**
 * POST /api/chat
 * Thin proxy → Drogon C++ API (/v1/chat) which handles the actual OpenAI call.
 * The CHAT_BOT API key is held securely in the C++ process environment only.
 */
router.post("/chat", async (req: Request, res: Response) => {
  try {
    const drogonUrl = `http://localhost:${process.env["DROGON_PORT"] || "8000"}/v1/chat`;

    const upstream = await fetch(drogonUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
      signal: AbortSignal.timeout(30_000),
    });

    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(502).json({ error: `Chat proxy error: ${message}` });
  }
});

export default router;
