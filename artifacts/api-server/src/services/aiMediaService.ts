/**
 * AI Media Service — real image generation and capability checks.
 * Uses getAIClient() (reads CHAT_BOT). Scans additional key candidates for health checks.
 */

import { getAIClient, callAI } from "../lib/ai.js";
import { logger } from "../lib/logger.js";

// ── Key resolution ─────────────────────────────────────────────────────────────

const AI_KEY_CANDIDATES = ["CHAT_BOT", "OPENAI_API_KEY", "AI_API_KEY"] as const;

export function getActiveAIKeyName(): string | null {
  for (const k of AI_KEY_CANDIDATES) {
    if (process.env[k]) return k;
  }
  return null;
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
  const client = getAIClient();
  if (!client) {
    return {
      success: false,
      error: "AI not configured. Set the CHAT_BOT environment variable.",
      code: "AI_NOT_CONFIGURED",
    };
  }

  const size = platformSize(input.platform);

  try {
    const response = await client.images.generate({
      model: "dall-e-3",
      prompt: input.prompt,
      n: 1,
      size,
      quality: "standard",
    });

    const imageUrl = response.data?.[0]?.url;
    if (!imageUrl) {
      return { success: false, error: "Image generation returned no data.", code: "EMPTY_RESPONSE" };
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
      // Fall back to the raw URL if the fetch fails — it may expire but is better than nothing
      persistentUrl = imageUrl;
    }

    return {
      success: true,
      imageUrl: persistentUrl,
      revisedPrompt: response.data?.[0]?.revised_prompt,
      model: "dall-e-3",
      size,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ err }, "DALL-E 3 image generation failed");

    if (msg.includes("billing") || msg.includes("quota") || msg.includes("insufficient_quota")) {
      return {
        success: false,
        error: "OpenAI quota exceeded. Check your billing at platform.openai.com.",
        code: "QUOTA_EXCEEDED",
      };
    }
    if (msg.includes("content_policy") || msg.includes("safety") || msg.includes("policy")) {
      return {
        success: false,
        error: "Image prompt was rejected by the safety filter. Try adjusting your prompt.",
        code: "CONTENT_POLICY",
      };
    }
    if (msg.includes("invalid_api_key") || msg.includes("Unauthorized") || msg.includes("401")) {
      return {
        success: false,
        error: "AI API key is invalid or expired.",
        code: "INVALID_KEY",
      };
    }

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

    // Probe image model availability via model list
    (async (): Promise<[boolean, string | undefined]> => {
      const client = getAIClient();
      if (!client) return [false, "Client unavailable"];
      try {
        const models = await client.models.list();
        const ids = models.data.map((m) => m.id);
        const has = ids.some((id) => id.includes("dall-e") || id.includes("gpt-image"));
        return [has, has ? undefined : "DALL-E model not found in this account"];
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
