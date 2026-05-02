/**
 * Ad generation helpers — description copy and DALL-E images.
 * All calls route through the central AI service (CHAT_BOT key).
 */

import { logger } from "./logger.js";
import { getAIClient, callAIJson, isAIReady, pingAI } from "./ai.js";

export interface AdGenerationInput {
  businessName: string;
  category: string;
  subcategory: string;
  websiteUrl?: string;
  location?: string;
}

export interface GeneratedAd {
  descriptions: string[];
  imageUrls: string[];
}

export async function generateAdDescriptions(input: AdGenerationInput): Promise<string[]> {
  if (!isAIReady()) throw new Error("AI system is not configured yet.");

  const result = await callAIJson<unknown>(
    [
      {
        role: "user",
        content: `Generate exactly 5 unique, professional ad descriptions for a business.

Business Name: ${input.businessName}
Category: ${input.category}
Subcategory: ${input.subcategory}
${input.location ? `Location: ${input.location}` : ""}

Requirements:
- Exactly 5 descriptions
- Each must be 90 characters or fewer
- Each must be unique
- Ad-focused, compelling, action-oriented
- Generic enough to work across the category/subcategory
- Return ONLY a valid JSON array of 5 strings, no other text

Example format: ["Description 1", "Description 2", "Description 3", "Description 4", "Description 5"]`,
      },
    ],
    { temperature: 0.8, maxTokens: 500 }
  );

  let descriptions: string[] = [];

  if (Array.isArray(result)) {
    descriptions = result as string[];
  } else if (result && typeof result === "object") {
    const obj = result as Record<string, unknown>;
    const firstArray = Object.values(obj).find((v) => Array.isArray(v));
    if (firstArray && Array.isArray(firstArray)) descriptions = firstArray as string[];
  }

  const validated = descriptions
    .filter((d): d is string => typeof d === "string")
    .map((d) => d.slice(0, 90))
    .slice(0, 5);

  if (validated.length < 5) {
    throw new Error(`Expected 5 descriptions, got ${validated.length}`);
  }

  return validated;
}

export async function generateAdImages(input: AdGenerationInput): Promise<string[]> {
  const client = getAIClient();
  if (!client) throw new Error("AI system is not configured yet.");

  const imagePrompt = `Professional digital advertising image for a ${input.subcategory} business in the ${input.category} industry.
Style: clean, modern, premium quality.
Requirements: no humans, no text overlays, no watermarks, leave bottom-right corner clear for logo placement, visually relevant to ${input.subcategory}, high contrast, vibrant colors suitable for digital ads.`;

  const generationPromises = Array.from({ length: 5 }, () =>
    client.images.generate({
      model: "dall-e-3",
      prompt: imagePrompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
      style: "vivid",
    })
  );

  const results = await Promise.allSettled(generationPromises);
  const imageUrls: string[] = [];

  for (const result of results) {
    if (result.status === "fulfilled") {
      const url = result.value.data[0]?.url;
      if (url) imageUrls.push(url);
    } else {
      logger.warn("One image generation failed, using placeholder");
      imageUrls.push(`https://placehold.co/1024x1024/4285C7/FFFFFF?text=Ad+Image`);
    }
  }

  while (imageUrls.length < 5) {
    imageUrls.push(`https://placehold.co/1024x1024/C13A2A/FFFFFF?text=Ad+Image`);
  }

  return imageUrls.slice(0, 5);
}

/** Kept for backward-compatibility with health-check routes */
export async function pingOpenAI(): Promise<boolean> {
  return pingAI();
}
