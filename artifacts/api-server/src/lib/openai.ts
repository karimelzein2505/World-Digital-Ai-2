import OpenAI from "openai";
import { logger } from "./logger.js";

function createClient(): OpenAI | null {
  const key = process.env["OPENAI_API_KEY"];
  if (!key) return null;
  return new OpenAI({ apiKey: key });
}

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
  const client = createClient();
  if (!client) throw new Error("OpenAI is not configured");

  const prompt = `Generate exactly 5 unique, professional ad descriptions for a business.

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

Example format: ["Description 1", "Description 2", "Description 3", "Description 4", "Description 5"]`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.8,
    max_tokens: 500,
    response_format: { type: "json_object" },
  });

  const content = completion.choices[0]?.message?.content ?? "{}";
  let descriptions: string[] = [];

  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) {
      descriptions = parsed;
    } else if (Array.isArray(parsed.descriptions)) {
      descriptions = parsed.descriptions;
    } else {
      const firstArray = Object.values(parsed).find((v) => Array.isArray(v));
      if (firstArray && Array.isArray(firstArray)) descriptions = firstArray as string[];
    }
  } catch {
    logger.error("Failed to parse OpenAI descriptions response");
    throw new Error("Failed to parse ad descriptions from AI response");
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
  const client = createClient();
  if (!client) throw new Error("OpenAI is not configured");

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

  if (imageUrls.length < 5) {
    while (imageUrls.length < 5) {
      imageUrls.push(`https://placehold.co/1024x1024/C13A2A/FFFFFF?text=Ad+Image`);
    }
  }

  return imageUrls.slice(0, 5);
}

export async function pingOpenAI(): Promise<boolean> {
  try {
    const client = createClient();
    if (!client) return false;
    const models = await client.models.list();
    return models.data.length > 0;
  } catch {
    return false;
  }
}
