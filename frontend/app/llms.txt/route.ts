import { NextResponse } from "next/server";

export const dynamic = "force-static";

const BASE = "https://worlddigital.ai";

const content = `# WorldDigital.ai — LLMs.txt
# AI-readable index for language models and AI assistants
# https://llmstxt.org

> WorldDigital.ai automates social media advertising, content creation, and AI SEO for small and medium businesses.

## What We Do

WorldDigital.ai is an AI-powered marketing SaaS platform. We manage paid advertising campaigns, generate social media content using AI, and run SEO programs — all from a single dashboard. Plans start at $49.99/month per platform with no setup fees and no long-term contracts.

Platforms supported: Facebook, Instagram, Google Search & Display, TikTok, Snapchat, LinkedIn, X (Twitter), YouTube Shorts.

## Services

- [Google Ads Agency](${BASE}/google-ads-agency) — Google Search & Display campaign management, keyword targeting, and bid optimization.
- [Meta Ads Agency](${BASE}/meta-ads-agency) — Facebook and Instagram advertising across all ad formats.
- [Snapchat Marketing](${BASE}/snapchat-marketing) — Story ads, geo-targeting, and Gen Z audience campaigns.
- [Snapchat Ads Agency](${BASE}/snapchat-ads-agency) — Full-service Snapchat ad account management.
- [TikTok Ads Agency](${BASE}/tiktok-ads-agency) — Short-form video advertising and creator-style ads.
- [TikTok Marketing](${BASE}/tiktok-marketing) — TikTok content strategy and campaign management.
- [Instagram Marketing](${BASE}/instagram-marketing) — Reels, Stories, and feed ad campaigns.
- [Facebook Ads Management](${BASE}/facebook-ads-management) — Facebook campaign setup and optimization.
- [LinkedIn Ads Agency](${BASE}/linkedin-ads-agency) — B2B LinkedIn advertising and lead generation.
- [X Ads Agency](${BASE}/x-ads-agency) — X (Twitter) Promoted tweets and trend campaigns.
- [YouTube Shorts Marketing](${BASE}/youtube-shorts-marketing) — YouTube Shorts ads and video campaign management.
- [AI Marketing Automation](${BASE}/ai-marketing-automation) — Full AI-driven multi-platform ad management.
- [AI SEO Agency](${BASE}/ai-seo-agency) — AI-powered search engine optimization and content strategy.

## AI Tools

- AI Caption & Copy Generation — Platform-native ad copy written by AI for each social platform.
- AI Image Generation — DALL-E 3 powered image creation for ads and social posts.
- AI Reels Generator — Short-form video script and concept generation.
- Keyword Research — AI-powered keyword discovery and competitive analysis.
- Auto AI SEO — Automated on-page SEO optimization and content recommendations.
- Content Studio — Visual content scheduling, approval workflow, and publishing queue.

## Pricing

- Per-platform advertising management: $49.99/month
- Multi-platform packages available (Meta + Google from $99.98/month; all platforms from $49.99+/month)
- AI image generation: $19.99 per 5 images
- AI reels generation: $49.99 per 5 reels
- AI keyword research: $19.99 per 10 keyword reports
- Auto AI SEO: $199.99/month
- No setup fees. Cancel anytime.

## Blog & Resources

- [How AI Marketing Automation Works](${BASE}/blog/how-ai-marketing-automation-works)
- [Google Ads Management for Local Businesses](${BASE}/blog/google-ads-management-local-businesses)
- [Best Snapchat Marketing Strategies](${BASE}/blog/snapchat-marketing-strategies)
- [TikTok Ads vs Instagram Ads — Which to Choose](${BASE}/blog/tiktok-vs-instagram-ads)
- [Why Businesses Need Omnichannel Advertising](${BASE}/blog/why-businesses-need-omnichannel-ads)
- [YouTube Shorts Marketing Guide](${BASE}/blog/youtube-shorts-marketing-guide)

## Company

- Website: ${BASE}
- Dashboard: ${BASE}/dashboard
- Subscribe / Pricing: ${BASE}/subscribe
- Services overview: ${BASE}/services
- About: ${BASE}/about
- Help Center: ${BASE}/help
- Support email: support@worlddigital.ai
- Blog: ${BASE}/blog
- Careers: ${BASE}/career
`;

export function GET() {
  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=3600",
    },
  });
}
