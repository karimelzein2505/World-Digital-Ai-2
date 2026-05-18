/**
 * AI Media Service — real image generation and capability checks.
 * Image generation: OPENAI_API_KEY (direct fetch, DALL-E 3).
 * Text/caption generation: CHAT_BOT key via callAI().
 */

import { callAI } from "../lib/ai.js";
import { logger } from "../lib/logger.js";

// ── Key resolution ─────────────────────────────────────────────────────────────

const AI_KEY_CANDIDATES = ["CHAT_BOT", "OPENAI_API_KEY", "AI_API_KEY"] as const;

export function getActiveAIKeyName(): string | null {
  for (const k of AI_KEY_CANDIDATES) {
    if (process.env[k]) return k;
  }
  return null;
}

/** Returns the OPENAI_API_KEY for image generation (DALL-E 3). */
function getImageKey(): string | null {
  return process.env["OPENAI_API_KEY"] ?? null;
}

// ── Platform sizing (DALL-E 3 supported sizes only) ───────────────────────────

type DalleSize = "1024x1024" | "1792x1024" | "1024x1792";

const PLATFORM_SIZE: Record<string, DalleSize> = {
  instagram:       "1024x1024",
  instagram_reel:  "1024x1792",
  instagram_story: "1024x1792",
  facebook:        "1024x1024",
  tiktok:          "1024x1792",
  youtube_shorts:  "1024x1792",
  snapchat:        "1024x1792",
  linkedin:        "1792x1024",
  google:          "1792x1024",
};

function platformSize(platform?: string): DalleSize {
  if (!platform) return "1024x1024";
  return PLATFORM_SIZE[platform] ?? "1024x1024";
}

// ── Image generation ──────────────────────────────────────────────────────────

export interface ImageGenerationInput {
  prompt: string;
  platform?: string;
}

export type ImageGenerationOutput =
  | { success: true; imageUrl: string; revisedPrompt?: string; model: string; size: string }
  | { success: false; error: string; code: string };

export async function generateMarketingImage(
  input: ImageGenerationInput
): Promise<ImageGenerationOutput> {
  const key = getImageKey();
  if (!key) {
    return {
      success: false,
      error: "Image generation not configured. Set the OPENAI_API_KEY environment variable.",
      code: "AI_NOT_CONFIGURED",
    };
  }

  const size = platformSize(input.platform);

  try {
    const requestBody = {
      model: "dall-e-3",
      prompt: input.prompt,
      n: 1,
      size,
    };

    // Deep diagnostics — log exact request to OpenAI
    console.log("[DALLE3] OPENAI_API_KEY present:", !!key, "| key length:", key.length, "| key prefix:", key.slice(0, 8));
    console.log("[DALLE3] Request URL: https://api.openai.com/v1/images/generations");
    console.log("[DALLE3] Request body:", JSON.stringify(requestBody));

    const apiRes = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${key}`,
      },
      body: JSON.stringify(requestBody),
    });

    const rawBody = await apiRes.text();
    console.log(`[DALLE3] Response status: ${apiRes.status}`);
    console.log("[DALLE3] Response body:", rawBody.slice(0, 500));

    if (!apiRes.ok) {
      logger.error({ status: apiRes.status, body: rawBody }, "DALL-E 3 API error");
      // Always log the full raw error so we can see exactly what OpenAI returned
      console.error(`[DALLE3] FULL ERROR RESPONSE (HTTP ${apiRes.status}):`, rawBody);

      // Try to extract OpenAI's human-readable error message
      let openaiMessage = rawBody;
      try {
        const parsed = JSON.parse(rawBody) as { error?: { message?: string; type?: string; code?: string } };
        if (parsed.error?.message) {
          openaiMessage = parsed.error.message;
          console.error(`[DALLE3] OpenAI error type=${parsed.error.type} code=${parsed.error.code} message=${parsed.error.message}`);
        }
      } catch { /* use raw body */ }

      if (apiRes.status === 401) {
        return { success: false, error: `OPENAI_API_KEY is invalid or expired. OpenAI says: ${openaiMessage}`, code: "INVALID_KEY" };
      }
      if (apiRes.status === 429) {
        return { success: false, error: `OpenAI quota exceeded. Check your billing at platform.openai.com. Details: ${openaiMessage}`, code: "QUOTA_EXCEEDED" };
      }
      if (apiRes.status === 400) {
        // Detect model-access errors from Project API keys (sk-proj-) that haven't enabled DALL-E 3
        const isModelAccess =
          openaiMessage.toLowerCase().includes("does not exist") ||
          openaiMessage.toLowerCase().includes("do not have access") ||
          openaiMessage.toLowerCase().includes("model_not_found") ||
          openaiMessage.toLowerCase().includes("unsupported_value");
        if (isModelAccess) {
          return {
            success: false,
            error: `Your OPENAI_API_KEY does not have DALL-E 3 access. If you are using a Project API key (sk-proj-...), go to platform.openai.com → Your Project → Permissions and enable the 'dall-e-3' model. Or use a standard API key (sk-...) instead. OpenAI says: ${openaiMessage}`,
            code: "MODEL_ACCESS_DENIED",
          };
        }
        return { success: false, error: `Image generation request rejected by OpenAI (400): ${openaiMessage}`, code: "BAD_REQUEST" };
      }
      return { success: false, error: `Image generation failed (HTTP ${apiRes.status}): ${openaiMessage}`, code: "GENERATION_FAILED" };
    }

    const data = JSON.parse(rawBody) as { data?: Array<{ url?: string; revised_prompt?: string }> };
    const imageUrl = data.data?.[0]?.url;
    if (!imageUrl) {
      return { success: false, error: "Image generation returned no URL.", code: "EMPTY_RESPONSE" };
    }

    // Fetch the image from OpenAI's CDN and convert to a persistent base64 data URL.
    // OpenAI CDN URLs expire after ~1 hour, so we store the data directly in MongoDB.
    let persistentUrl: string;
    try {
      const imgRes = await fetch(imageUrl);
      if (!imgRes.ok) throw new Error(`Failed to fetch image: ${imgRes.status}`);
      const buffer = await imgRes.arrayBuffer();
      const b64 = Buffer.from(buffer).toString("base64");
      const contentType = imgRes.headers.get("content-type") ?? "image/png";
      persistentUrl = `data:${contentType};base64,${b64}`;
    } catch {
      // Fall back to the raw URL if the base64 fetch fails
      persistentUrl = imageUrl;
    }

    return {
      success: true,
      imageUrl: persistentUrl,
      revisedPrompt: data.data?.[0]?.revised_prompt,
      model: "dall-e-3",
      size,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ err }, "DALL-E 3 image generation failed");
    return { success: false, error: `Image generation failed: ${msg}`, code: "GENERATION_FAILED" };
  }
}

// ── Capability check ──────────────────────────────────────────────────────────

export interface AICapabilities {
  keyPresent: boolean;
  activeKeyName: string | null;
  textGenerationReady: boolean;
  imageGenerationReady: boolean;
  videoGenerationReady: boolean;
  textGenerationError?: string;
  imageGenerationError?: string;
  videoNote: string;
  checkedAt: string;
}

export async function checkAICapabilities(): Promise<AICapabilities> {
  const keyName = getActiveAIKeyName();
  const keyPresent = !!keyName;
  const checkedAt = new Date().toISOString();

  if (!keyPresent) {
    return {
      keyPresent: false,
      activeKeyName: null,
      textGenerationReady: false,
      imageGenerationReady: false,
      videoGenerationReady: false,
      textGenerationError: "No AI key configured. Set CHAT_BOT, OPENAI_API_KEY, or AI_API_KEY.",
      videoNote: "Video generation requires Sora API access (not yet publicly available).",
      checkedAt,
    };
  }

  const [textResult, imageResult] = await Promise.all([
    // Probe text generation
    callAI([{ role: "user", content: "Reply OK" }], { maxTokens: 5 })
      .then<[boolean, string | undefined]>((r) => [!!r, r ? undefined : "Empty response"])
      .catch<[boolean, string]>((e) => [false, e instanceof Error ? e.message : String(e)]),

    // Probe image key — just check OPENAI_API_KEY is present and models endpoint responds
    (async (): Promise<[boolean, string | undefined]> => {
      const imgKey = getImageKey();
      if (!imgKey) return [false, "OPENAI_API_KEY not set — required for image generation"];
      try {
        const res = await fetch("https://api.openai.com/v1/models", {
          headers: { Authorization: `Bearer ${imgKey}` },
        });
        if (!res.ok) return [false, `OPENAI_API_KEY check failed (HTTP ${res.status})`];
        const data = await res.json() as { data?: Array<{ id: string }> };
        const ids = (data.data ?? []).map((m: { id: string }) => m.id);
        const has = ids.some((id: string) => id.includes("dall-e") || id.includes("gpt-image"));
        return [has, has ? undefined : "DALL-E model not available on this OPENAI_API_KEY"];
      } catch (e) {
        return [false, e instanceof Error ? e.message : String(e)];
      }
    })(),
  ]);

  return {
    keyPresent,
    activeKeyName: keyName,
    textGenerationReady: textResult[0],
    imageGenerationReady: imageResult[0],
    videoGenerationReady: false,
    textGenerationError: textResult[1],
    imageGenerationError: imageResult[1],
    videoNote:
      "Video generation requires Sora API access (not yet publicly available — reel script & storyboard are still generated).",
    checkedAt,
  };
}
