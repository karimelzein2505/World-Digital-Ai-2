import { Router } from "express";
import type { Request, Response } from "express";

const router = Router();
const DROGON = `http://localhost:${process.env["DROGON_PORT"] ?? "8000"}`;

// ── GET /api/debug ─────────────────────────────────────────────────────────────
// Proxies to C++ /v1/debug and returns chatbot health status.
router.get("/debug", async (_req: Request, res: Response) => {
  try {
    const upstream = await fetch(`${DROGON}/v1/debug`, {
      signal: AbortSignal.timeout(5_000),
    });
    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(502).json({ server_working: false, error: message });
  }
});

// ── POST /api/chat ─────────────────────────────────────────────────────────────
// Thin proxy → C++ Drogon which reads CHAT_BOT and calls OpenAI.
// Accepts both { message: "..." } and { messages: [...] } formats.
router.post("/chat", async (req: Request, res: Response) => {
  console.log("[Chat proxy] POST /api/chat →", DROGON + "/v1/chat");

  try {
    const upstream = await fetch(`${DROGON}/v1/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
      signal: AbortSignal.timeout(30_000),
    });

    const data = await upstream.json();
    console.log("[Chat proxy] C++ responded:", upstream.status);
    res.status(upstream.status).json(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[Chat proxy] ERROR:", message);
    res.status(502).json({ error: `Chat proxy error: ${message}` });
  }
});

export default router;
