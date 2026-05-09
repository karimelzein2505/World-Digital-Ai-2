import type { MetadataRoute } from "next";

const BASE = "https://worlddigital.ai";
const now = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // ── Core ────────────────────────────────────────────────────────────────
    { url: BASE,                                changeFrequency: "weekly",  priority: 1.0,  lastModified: now },
    { url: `${BASE}/about`,                     changeFrequency: "monthly", priority: 0.7,  lastModified: now },
    { url: `${BASE}/services`,                  changeFrequency: "monthly", priority: 0.8,  lastModified: now },
    { url: `${BASE}/career`,                    changeFrequency: "monthly", priority: 0.6,  lastModified: now },
    { url: `${BASE}/help`,                      changeFrequency: "monthly", priority: 0.6,  lastModified: now },
    { url: `${BASE}/blog`,                      changeFrequency: "weekly",  priority: 0.8,  lastModified: now },
    { url: `${BASE}/login`,                     changeFrequency: "yearly",  priority: 0.4,  lastModified: now },
    { url: `${BASE}/signup`,                    changeFrequency: "yearly",  priority: 0.5,  lastModified: now },
    { url: `${BASE}/build`,                     changeFrequency: "monthly", priority: 0.7,  lastModified: now },

    // ── SEO Landing Pages ───────────────────────────────────────────────────
    { url: `${BASE}/ai-marketing-automation`,   changeFrequency: "monthly", priority: 0.95, lastModified: now },
    { url: `${BASE}/ai-seo-agency`,             changeFrequency: "monthly", priority: 0.95, lastModified: now },
    { url: `${BASE}/meta-ads-agency`,           changeFrequency: "monthly", priority: 0.95, lastModified: now },
    { url: `${BASE}/facebook-ads-management`,   changeFrequency: "monthly", priority: 0.9,  lastModified: now },
    { url: `${BASE}/instagram-marketing`,       changeFrequency: "monthly", priority: 0.9,  lastModified: now },
    { url: `${BASE}/google-ads-agency`,         changeFrequency: "monthly", priority: 0.95, lastModified: now },
    { url: `${BASE}/snapchat-ads-agency`,       changeFrequency: "monthly", priority: 0.9,  lastModified: now },
    { url: `${BASE}/snapchat-marketing`,        changeFrequency: "monthly", priority: 0.85, lastModified: now },
    { url: `${BASE}/tiktok-ads-agency`,         changeFrequency: "monthly", priority: 0.9,  lastModified: now },
    { url: `${BASE}/tiktok-marketing`,          changeFrequency: "monthly", priority: 0.85, lastModified: now },
    { url: `${BASE}/linkedin-ads-agency`,       changeFrequency: "monthly", priority: 0.9,  lastModified: now },
    { url: `${BASE}/x-ads-agency`,              changeFrequency: "monthly", priority: 0.85, lastModified: now },
    { url: `${BASE}/youtube-shorts-marketing`,  changeFrequency: "monthly", priority: 0.85, lastModified: now },

    // ── Blog Strategy Pages ─────────────────────────────────────────────────
    { url: `${BASE}/blog/how-ai-marketing-automation-works`,                                    changeFrequency: "yearly", priority: 0.8,  lastModified: now },
    { url: `${BASE}/blog/google-ads-management-local-businesses`,                               changeFrequency: "yearly", priority: 0.8,  lastModified: now },
    { url: `${BASE}/blog/essential-strategies-for-effective-digital-marketing-in-2026`,         changeFrequency: "yearly", priority: 0.8,  lastModified: now },
    { url: `${BASE}/blog/best-google-ads-automation-tool`,                                      changeFrequency: "yearly", priority: 0.8,  lastModified: now },
    { url: `${BASE}/blog/snapchat-marketing-strategies`,                                        changeFrequency: "yearly", priority: 0.75, lastModified: now },
    { url: `${BASE}/blog/tiktok-vs-instagram-ads`,                                              changeFrequency: "yearly", priority: 0.75, lastModified: now },
    { url: `${BASE}/blog/why-businesses-need-omnichannel-ads`,                                  changeFrequency: "yearly", priority: 0.75, lastModified: now },
    { url: `${BASE}/blog/youtube-shorts-marketing-guide`,                                       changeFrequency: "yearly", priority: 0.75, lastModified: now },

    // ── AI / LLM discoverability ────────────────────────────────────────────
    { url: `${BASE}/llms.txt`,                  changeFrequency: "monthly", priority: 0.5, lastModified: now },

    // ── Legal ───────────────────────────────────────────────────────────────
    { url: `${BASE}/privacy-policy`,            changeFrequency: "yearly", priority: 0.3, lastModified: now },
    { url: `${BASE}/terms-and-conditions`,      changeFrequency: "yearly", priority: 0.3, lastModified: now },
    { url: `${BASE}/cookies-policy`,            changeFrequency: "yearly", priority: 0.2, lastModified: now },
  ];
}
