/**
 * AI Media Service — real image generation and capability checks.
 * Image generation: CHATGPT_IMAGE_LATEST or OPENAI_API_KEY (direct fetch, gpt-image-1).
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

/** Returns the image generation API key.
 *  Preference: CHATGPT_IMAGE_LATEST → OPENAI_API_KEY
 */
function getImageKey(): string | null {
  return process.env["CHATGPT_IMAGE_LATEST"] ?? process.env["OPENAI_API_KEY"] ?? null;
}

/** Returns the name of whichever image key is active (for diagnostics). */
function getImageKeyName(): string {
  if (process.env["CHATGPT_IMAGE_LATEST"]) return "CHATGPT_IMAGE_LATEST";
  if (process.env["OPENAI_API_KEY"]) return "OPENAI_API_KEY";
  return "none";
}

// ── Platform sizing (gpt-image-1 supported sizes) ─────────────────────────────

type ImageSize = "1024x1024" | "1536x1024" | "1024x1536";

const PLATFORM_SIZE: Record<string, ImageSize> = {
  instagram:       "1024x1024",
  instagram_reel:  "1024x1536",
  instagram_story: "1024x1536",
  facebook:        "1024x1024",
  tiktok:          "1024x1536",
  youtube_shorts:  "1024x1536",
  snapchat:        "1024x1536",
  linkedin:        "1536x1024",
  google:          "1536x1024",
};

function platformSize(platform?: string): ImageSize {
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
  const keyName = getImageKeyName();
  if (!key) {
    return {
      success: false,
      error: "Image generation not configured. Set the CHATGPT_IMAGE_LATEST or OPENAI_API_KEY environment variable.",
      code: "AI_NOT_CONFIGURED",
    };
  }

  const size = platformSize(input.platform);

  try {
    const requestBody = {
      model: "gpt-image-1",
      prompt: input.prompt,
      n: 1,
      size,
    };

    console.log("[gpt-image-1] image key:", keyName, "| present:", !!key, "| key prefix:", key.slice(0, 8));
    console.log("[gpt-image-1] Request body:", JSON.stringify(requestBody));

    const apiRes = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${key}`,
      },
      body: JSON.stringify(requestBody),
    });

    const rawBody = await apiRes.text();
    console.log(`[gpt-image-1] Response status: ${apiRes.status}`);
    console.log("[gpt-image-1] Response body:", rawBody.slice(0, 500));

    if (!apiRes.ok) {
      logger.error({ status: apiRes.status, body: rawBody }, "gpt-image-1 API error");
      console.error(`[gpt-image-1] FULL ERROR (HTTP ${apiRes.status}):`, rawBody);

      let openaiMessage = rawBody;
      try {
        const parsed = JSON.parse(rawBody) as { error?: { message?: string; type?: string; code?: string } };
        if (parsed.error?.message) {
          openaiMessage = parsed.error.message;
          console.error(`[gpt-image-1] error type=${parsed.error.type} code=${parsed.error.code} message=${parsed.error.message}`);
        }
      } catch { /* use raw body */ }

      if (apiRes.status === 401) {
        return { success: false, error: `OPENAI_API_KEY is invalid or expired. OpenAI says: ${openaiMessage}`, code: "INVALID_KEY" };
      }
      if (apiRes.status === 429) {
        return { success: false, error: `OpenAI quota exceeded. Check your billing at platform.openai.com. Details: ${openaiMessage}`, code: "QUOTA_EXCEEDED" };
      }
      if (apiRes.status === 400) {
        const isModelAccess =
          openaiMessage.toLowerCase().includes("does not exist") ||
          openaiMessage.toLowerCase().includes("do not have access") ||
          openaiMessage.toLowerCase().includes("model_not_found") ||
          openaiMessage.toLowerCase().includes("unsupported_value");
        if (isModelAccess) {
          return {
            success: false,
            error: `Your OPENAI_API_KEY does not have gpt-image-1 access. Go to platform.openai.com → Your Project → Permissions and enable the 'gpt-image-1' model. OpenAI says: ${openaiMessage}`,
            code: "MODEL_ACCESS_DENIED",
          };
        }
        return { success: false, error: `Image generation request rejected by OpenAI (400): ${openaiMessage}`, code: "BAD_REQUEST" };
      }
      return { success: false, error: `Image generation failed (HTTP ${apiRes.status}): ${openaiMessage}`, code: "GENERATION_FAILED" };
    }

    // gpt-image-1 always returns b64_json — no separate URL download needed
    const data = JSON.parse(rawBody) as { data?: Array<{ b64_json?: string; url?: string; revised_prompt?: string }> };
    const b64 = data.data?.[0]?.b64_json;
    if (!b64) {
      return { success: false, error: "Image generation returned no image data.", code: "EMPTY_RESPONSE" };
    }

    const persistentUrl = `data:image/png;base64,${b64}`;

    return {
      success: true,
      imageUrl: persistentUrl,
      revisedPrompt: data.data?.[0]?.revised_prompt,
      model: "gpt-image-1",
      size,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ err }, "gpt-image-1 image generation failed");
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

    // Probe image key — check CHATGPT_IMAGE_LATEST / OPENAI_API_KEY and models endpoint
    (async (): Promise<[boolean, string | undefined]> => {
      const imgKey = getImageKey();
      const imgKeyName = getImageKeyName();
      if (!imgKey) return [false, "CHATGPT_IMAGE_LATEST (or OPENAI_API_KEY) not set — required for image generation"];
      try {
        const res = await fetch("https://api.openai.com/v1/models", {
          headers: { Authorization: `Bearer ${imgKey}` },
        });
        if (!res.ok) return [false, `${imgKeyName} check failed (HTTP ${res.status})`];
        const data = await res.json() as { data?: Array<{ id: string }> };
        const ids = (data.data ?? []).map((m: { id: string }) => m.id);
        const has = ids.some((id: string) => id.includes("gpt-image") || id.includes("dall-e"));
        return [has, has ? undefined : "gpt-image-1 model not available on this OPENAI_API_KEY"];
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
