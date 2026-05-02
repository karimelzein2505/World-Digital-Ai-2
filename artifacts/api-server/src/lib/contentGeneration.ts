import { openaiConfig } from "./config.js";
import { logger } from "./logger.js";

export interface BusinessProfileInput {
  businessName: string;
  websiteUrl?: string;
  destinationUrl?: string;
  category?: string;
  description?: string;
  targetAudience?: string;
  location?: string;
  mainOffer?: string;
  brandTone?: string;
}

export interface ContentGenerationInput {
  contentType: string;
  platforms: string[];
  campaignGoal: string;
  offer: string;
  tone: string;
  audience: string;
  extraInstructions?: string;
  businessProfile: BusinessProfileInput;
}

export interface GeneratedContent {
  title: string;
  caption: string;
  shortCaption: string;
  longCaption: string;
  hashtags: string[];
  cta: string;
  destinationUrl: string;
  imagePrompt: string;
  reelScript: string;
  shotList: string[];
  platformVersions: Record<string, string>;
  suggestedPostingTime: string;
}

function buildPrompt(input: ContentGenerationInput): string {
  const bp = input.businessProfile;
  const dest = bp.destinationUrl || bp.websiteUrl || "";

  return `You are a premium social media marketing AI for WorldDigital.ai, creating content that promotes customer businesses.

BUSINESS DETAILS:
- Business Name: ${bp.businessName}
- Category: ${bp.category || "General Business"}
- Description: ${bp.description || ""}
- Location: ${bp.location || ""}
- Main Offer: ${bp.mainOffer || ""}
- Target Audience: ${bp.targetAudience || input.audience}
- Brand Tone: ${bp.brandTone || input.tone}
- Destination URL: ${dest}

CAMPAIGN REQUEST:
- Content Type: ${input.contentType}
- Platforms: ${input.platforms.join(", ")}
- Campaign Goal: ${input.campaignGoal}
- Offer/Product: ${input.offer}
- Tone: ${input.tone}
- Audience: ${input.audience}
${input.extraInstructions ? `- Extra Instructions: ${input.extraInstructions}` : ""}

IMPORTANT: 
- All content promotes ${bp.businessName}, not WorldDigital.ai
- The CTA link MUST be: ${dest}
- Content is published FROM WorldDigital.ai's social accounts but promotes ${bp.businessName}
- Keep it authentic, platform-native, and engaging

Generate a complete marketing content package. Respond ONLY with valid JSON matching this exact structure:
{
  "title": "short internal title for this content",
  "caption": "main caption (150-250 chars)",
  "shortCaption": "short version (50-80 chars)",
  "longCaption": "detailed version (300-500 chars) for LinkedIn/Facebook",
  "hashtags": ["hashtag1", "hashtag2", "hashtag3", "hashtag4", "hashtag5"],
  "cta": "Call to action text (e.g. Learn More, Book Now, Order Now)",
  "destinationUrl": "${dest}",
  "imagePrompt": "detailed image generation prompt for DALL-E or Midjourney",
  "reelScript": "complete reel/short video script with scene descriptions",
  "shotList": ["shot 1 description", "shot 2 description", "shot 3 description"],
  "platformVersions": {
    "instagram": "Instagram-optimized caption with emojis",
    "facebook": "Facebook post text",
    "tiktok": "TikTok caption with trending hooks",
    "linkedin": "LinkedIn professional version",
    "x": "X/Twitter version under 280 chars",
    "youtube_shorts": "YouTube Shorts description"
  },
  "suggestedPostingTime": "Best posting time recommendation"
}`;
}

function fallbackContent(input: ContentGenerationInput): GeneratedContent {
  const bp = input.businessProfile;
  const dest = bp.destinationUrl || bp.websiteUrl || "";
  const name = bp.businessName;

  return {
    title: `${name} — ${input.contentType}`,
    caption: `Discover what ${name} has to offer. ${input.offer}. Visit us today!`,
    shortCaption: `${name} — ${input.offer}`,
    longCaption: `Looking for ${bp.category || "great services"}? ${name} is here to help. ${bp.description || ""} ${input.campaignGoal}. Don't wait — visit us now!`,
    hashtags: [`#${name.replace(/\s/g, "")}`, `#${bp.category?.replace(/\s/g, "") || "Business"}`, "#Marketing", "#LocalBusiness", "#AI"],
    cta: "Learn More",
    destinationUrl: dest,
    imagePrompt: `Professional marketing image for ${name}, showcasing ${input.offer}, ${bp.category} business, clean modern style`,
    reelScript: `[Scene 1] Open on ${name} logo\n[Scene 2] Show ${input.offer}\n[Scene 3] Happy customers\n[CTA] Visit ${dest}`,
    shotList: [`${name} logo/branding shot`, `Product/service showcase: ${input.offer}`, "Customer testimonial or lifestyle shot", `CTA screen: ${dest}`],
    platformVersions: {
      instagram: `✨ ${name} — ${input.offer}\n\n${input.campaignGoal}\n\n🔗 Link in bio`,
      facebook: `${name} is excited to share: ${input.offer}.\n\n${input.campaignGoal}\n\nVisit us: ${dest}`,
      tiktok: `POV: You just discovered ${name} 👀 ${input.offer} #fyp #viral`,
      linkedin: `Excited to share that ${name} is offering ${input.offer}. ${bp.description || ""} Learn more at ${dest}`,
      x: `${name}: ${input.offer}. ${dest}`,
      youtube_shorts: `${name} | ${input.offer} | ${bp.category || "Business"} | ${dest}`,
    },
    suggestedPostingTime: "Tuesday–Thursday, 10am–12pm or 7pm–9pm local time",
  };
}

export async function generateContent(input: ContentGenerationInput): Promise<GeneratedContent> {
  const apiKey = openaiConfig.apiKey;

  if (!apiKey) {
    logger.warn("OPENAI_API_KEY not configured — using fallback content");
    return fallbackContent(input);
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
        messages: [
          { role: "system", content: "You are a premium AI marketing content creator. Always respond with valid JSON only." },
          { role: "user", content: buildPrompt(input) },
        ],
        temperature: 0.8,
        max_tokens: 1500,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      logger.error({ status: response.status, err }, "OpenAI API error");
      return fallbackContent(input);
    }

    const data = (await response.json()) as { choices: Array<{ message: { content: string } }> };
    const raw = data.choices[0]?.message?.content;
    if (!raw) return fallbackContent(input);

    const parsed = JSON.parse(raw) as GeneratedContent;
    if (!parsed.destinationUrl) {
      parsed.destinationUrl = input.businessProfile.destinationUrl || input.businessProfile.websiteUrl || "";
    }
    return parsed;
  } catch (err) {
    logger.error({ err }, "Content generation failed");
    return fallbackContent(input);
  }
}
