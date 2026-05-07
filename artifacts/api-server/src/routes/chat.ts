import { Router } from "express";
import type { Request, Response } from "express";
import { logger } from "../lib/logger.js";

const router = Router();

const SYSTEM_PROMPT =
  "You are the AI Growth Operator for WorldDigital.ai, an AI-powered social media marketing platform for small and medium-sized businesses. " +
  "Help users understand how WorldDigital.ai can grow their business through AI content generation and automated ad campaigns across Meta, " +
  "TikTok, Snapchat, Google, Instagram, LinkedIn, YouTube, and X. " +
  "Be concise, friendly, and actionable. Keep responses under 150 words. " +
  "Always guide users toward signing up or booking a demo when relevant.";

// ── POST /api/chat ─────────────────────────────────────────────────────────────
// Calls OpenAI directly using the CHAT_BOT key.
// Accepts { message: "..." } or { messages: [{role, content}] } formats.
router.post("/chat", async (req: Request, res: Response) => {
  const apiKey = process.env["CHAT_BOT"];

  if (!apiKey) {
    logger.warn("Chat endpoint: CHAT_BOT key not configured");
    return res.status(503).json({
      error: "AI Operator is reconnecting. Please try again in a moment.",
    });
  }

  const body = req.body as {
    message?: string;
    messages?: Array<{ role: string; content: string }>;
  };

  const userMessages: Array<{ role: string; content: string }> =
    body.messages ??
    (body.message ? [{ role: "user", content: body.message }] : []);

  if (userMessages.length === 0) {
    return res.status(400).json({ error: "No message provided" });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...userMessages],
        max_tokens: 300,
        temperature: 0.7,
      }),
      signal: AbortSignal.timeout(25_000),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({})) as { error?: { message?: string } };
      logger.error({ status: response.status, errData }, "OpenAI API error in chat");
      return res.status(502).json({
        error: "AI Operator is reconnecting. Please try again in a moment.",
      });
    }

    const data = await response.json() as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply =
      data.choices?.[0]?.message?.content ??
      "I'm here to help! What would you like to know about WorldDigital.ai?";

    logger.info({ replyLength: reply.length }, "Chat response sent");
    return res.json({ reply });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    logger.error({ err }, "Chat endpoint error");

    if (msg.includes("timeout") || msg.includes("abort") || msg.includes("Timeout")) {
      return res.status(504).json({
        error: "AI Operator is taking too long. Please try again in a moment.",
      });
    }

    return res.status(502).json({
      error: "AI Operator is reconnecting. Please try again in a moment.",
    });
  }
});

export default router;
