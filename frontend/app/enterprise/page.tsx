import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Enterprise AI Marketing Platform — WorldDigital.ai",
  description:
    "WorldDigital.ai's enterprise-grade AI marketing platform automates content creation, paid ads, SEO, and publishing across every major channel — at a fraction of agency cost.",
  alternates: { canonical: "https://worlddigital.ai/enterprise" },
  openGraph: {
    title: "Enterprise AI Marketing Platform — WorldDigital.ai",
    description:
      "AI-powered marketing automation for growing businesses. Content, ads, SEO, publishing, and analytics — all in one platform.",
    url: "https://worlddigital.ai/enterprise",
    type: "website",
    images: [{ url: "https://worlddigital.ai/og-image.jpg", width: 1200, height: 630, alt: "WorldDigital AI Enterprise" }],
  },
};

const SERVICES = [
  {
    icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
    color: "#4285C7",
    title: "AI Content Creation",
    desc: "Generate platform-optimized captions, ad copy, blog posts, and reel scripts in seconds. Our AI understands your brand voice and produces ready-to-publish content tailored to each channel.",
    features: ["Platform-specific captions (9 channels)", "AI reel & video scripts", "Blog post generation with SEO optimization", "Tone & voice customization", "Up to unlimited AI generations/month"],
  },
  {
    icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
    color: "#C13A2A",
    title: "DALL-E 3 Image Generation",
    desc: "Generate professional, platform-sized ad visuals and social images directly inside Content Studio — no design skills needed. Download PNG, regenerate with one click.",
    features: ["Platform-aware sizing (1:1, 4:5, 9:16)", "Ad creative generation", "Brand-aligned prompting", "Instant PNG download", "Integrated with publishing queue"],
  },
  {
    icon: "M15 10l4.553-2.069A1 1 0 0121 8.868v6.264a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
    color: "#E91E8C",
    title: "AI Reel & Video Ads",
    desc: "Go from script to vertical reel in minutes. AI writes the hook, body, and CTA — then our video engine renders the finished asset ready for TikTok, Reels, and YouTube Shorts.",
    features: ["AI reel script writer", "Vertical video rendering engine", "Platform-optimized aspect ratios", "One-click regenerate", "Direct to publishing queue"],
  },
  {
    icon: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z",
    color: "#1877F2",
    title: "Meta Ads (Facebook & Instagram)",
    desc: "Launch and manage Facebook and Instagram ad campaigns without leaving your dashboard. AI-generated creatives, audience targeting, and budget management — all automated.",
    features: ["Full Meta Marketing API integration", "AI ad copy & creative", "Audience targeting (age, gender, location, radius)", "Daily budget & duration control", "Real-time campaign status"],
  },
  {
    icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
    color: "#4285F4",
    title: "Google Ads Management",
    desc: "Automated Google Search and Display campaigns powered by AI keyword research and copy generation. Connect your Google Ads account and let the platform handle campaign creation.",
    features: ["Google Search & Display campaigns", "AI keyword & ad copy generation", "Smart bidding recommendations", "Performance analytics dashboard", "MCC multi-account support"],
  },
  {
    icon: "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3",
    color: "#FF0033",
    title: "TikTok Ads",
    desc: "Reach the fastest-growing audience with TikTok advertising. AI-generated short-form video scripts, creative assets, and campaign management — optimized for TikTok's algorithm.",
    features: ["TikTok Ads API integration", "Short-form video ad creation", "AI hook & CTA writing", "Audience & interest targeting", "Minimum $10/day budget"],
  },
  {
    icon: "M20 2H4C2.9 2 2 2.9 2 4v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z",
    color: "#FFFC00",
    title: "Snapchat Ads",
    desc: "Snap Ads that reach the 18–34 demographic where they actually spend time. Full Snapchat Marketing API integration with AI creative generation and managed campaign delivery.",
    features: ["Snapchat Marketing API", "Story & Snap Ad formats", "AI creative & copy", "Demographic targeting", "Minimum $10/day budget"],
  },
  {
    icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z",
    color: "#0A66C2",
    title: "LinkedIn Ads",
    desc: "B2B advertising at scale. Target professionals by job title, company size, industry, and seniority with AI-written ad copy optimized for LinkedIn's business audience.",
    features: ["LinkedIn Campaign Manager integration", "Professional audience targeting", "Sponsored Content & Message Ads", "B2B lead generation focus", "Minimum $30/day budget (platform requirement)"],
  },
  {
    icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
    color: "#000000",
    title: "X (Twitter) Ads",
    desc: "Promoted tweets and X ad campaigns with AI-optimized short-form copy. Reach trending conversations and build brand awareness across the X platform.",
    features: ["X Ads API integration", "Promoted tweet campaigns", "AI short-form copy (280 char)", "Hashtag & trend targeting", "Brand awareness & engagement objectives"],
  },
  {
    icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
    color: "#10B981",
    title: "AI SEO",
    desc: "Automated keyword research, on-page optimization recommendations, and AI-generated SEO content. Rank higher on Google without hiring an agency — starting at $199.99/mo.",
    features: ["Keyword research & opportunity mapping", "On-page optimization audit", "AI-written SEO blog content", "Google Search Console integration", "Monthly ranking reports"],
  },
  {
    icon: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8",
    color: "#FF0000",
    title: "Multi-Platform Publishing",
    desc: "Schedule and publish to all connected platforms from a single queue. AI suggests optimal posting times, and the system handles format conversion automatically.",
    features: ["9 platform simultaneous publishing", "Content approval workflow", "Optimal time-slot suggestions", "Format auto-conversion per platform", "Content library & history"],
  },
  {
    icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    color: "#6366F1",
    title: "Analytics & Reporting",
    desc: "Unified analytics across Meta, Google, Snapchat, and all connected platforms. Track reach, engagement, ad spend, ROAS, and content performance from one dashboard.",
    features: ["Cross-platform analytics dashboard", "Meta, Google & Snapchat data", "Content performance tracking", "Ad spend & ROAS reporting", "Monthly performance reports"],
  },
];

const STATS = [
  { value: "9+", label: "Ad Platforms" },
  { value: "$10", label: "Min. Daily Ad Budget" },
  { value: "AI", label: "Content Generation" },
  { value: "24/7", label: "Automated Publishing" },
];

const PLANS = [
  {
    name: "Starter",
    price: "$99",
    period: "/mo",
    features: ["1 platform (Meta or Google)", "AI captions & content", "Publishing queue", "Analytics dashboard", "Email support"],
    color: "#4285C7",
    href: "/subscribe?plan=starter",
  },
  {
    name: "Growth",
    price: "$199",
    period: "/mo",
    features: ["3 platforms", "AI image & reel generation", "Full content studio", "Ad campaign management", "Priority support"],
    color: "#C13A2A",
    href: "/subscribe?plan=growth",
    featured: true,
  },
  {
    name: "Scale",
    price: "$350+",
    period: "/mo",
    features: ["All platforms", "Unlimited AI generations", "Custom integrations", "Dedicated account manager", "White-glove onboarding"],
    color: "#0F172A",
    href: "/subscribe?plan=enterprise",
  },
];

export default function EnterprisePage() {
  return (
    <main className="min-h-screen" style={{ background: "#FAFBFC" }}>

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section style={{ background: "linear-gradient(135deg,#0F172A 0%,#1E293B 60%,#1D4ED8 100%)", padding: "80px 24px 72px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-6" style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.85)", border: "1px solid rgba(255,255,255,0.15)" }}>
            Enterprise AI Marketing Platform
          </div>
          <h1 className="text-4xl sm:text-5xl font-black leading-tight mb-6" style={{ color: "#FFFFFF" }}>
            Everything Your Business Needs to{" "}
            <span style={{ background: "linear-gradient(90deg,#60A5FA,#34D399)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Dominate Every Channel
            </span>
          </h1>
          <p className="text-lg leading-relaxed mb-8 mx-auto" style={{ color: "rgba(255,255,255,0.72)", maxWidth: 640 }}>
            AI-powered content creation, paid advertising, SEO, video ads, and cross-platform publishing — all automated in one platform built for growing businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/subscribe"
              className="px-8 py-3.5 rounded-2xl text-sm font-black text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg,#4285C7,#C13A2A)" }}
            >
              Start Free Trial
            </Link>
            <a
              href="mailto:support@worlddigital.ai?subject=Enterprise Demo Request"
              className="px-8 py-3.5 rounded-2xl text-sm font-bold transition-all hover:opacity-90"
              style={{ background: "rgba(255,255,255,0.08)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              Book a Demo
            </a>
          </div>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────────────────────── */}
      <section style={{ background: "#fff", borderBottom: "1px solid #E2E8F0", padding: "24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <p className="text-3xl font-black" style={{ color: "#0F172A" }}>{value}</p>
                <p className="text-xs font-semibold mt-1" style={{ color: "#64748B" }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services grid ─────────────────────────────────────────────────────── */}
      <section style={{ padding: "72px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black mb-3" style={{ color: "#0F172A" }}>Every Tool You Need, Built In</h2>
            <p className="text-base" style={{ color: "#64748B", maxWidth: 520, margin: "0 auto" }}>
              No patchwork of tools, no agency markups. One platform that handles everything from content to conversions.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(({ icon, color, title, desc, features }) => (
              <div
                key={title}
                className="rounded-2xl p-6 transition-all hover:shadow-lg hover:-translate-y-0.5"
                style={{ background: "white", border: "1px solid #E2E8F0" }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 flex-shrink-0" style={{ background: `${color}12` }}>
                  <svg width={20} height={20} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                  </svg>
                </div>
                <h3 className="text-base font-black mb-2" style={{ color: "#0F172A" }}>{title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#64748B" }}>{desc}</p>
                <ul className="space-y-1.5">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs" style={{ color: "#374151" }}>
                      <svg className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ad Platform Minimum Budgets ─────────────────────────────────────── */}
      <section style={{ padding: "0 24px 72px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div className="rounded-2xl p-8" style={{ background: "white", border: "1px solid #E2E8F0" }}>
            <h2 className="text-xl font-black mb-2" style={{ color: "#0F172A" }}>Transparent Ad Budget Requirements</h2>
            <p className="text-sm mb-6" style={{ color: "#64748B" }}>
              We pass your budget directly to the ad platform — no markup, no hidden fees. Platform minimums apply:
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { platform: "Meta (Facebook & Instagram)", min: "$10/day", color: "#1877F2" },
                { platform: "Google Ads", min: "$10/day", color: "#4285F4" },
                { platform: "TikTok Ads", min: "$10/day", color: "#000000" },
                { platform: "Snapchat Ads", min: "$10/day", color: "#FFCE00" },
                { platform: "X (Twitter) Ads", min: "$10/day", color: "#000000" },
                { platform: "YouTube Ads", min: "$10/day", color: "#FF0000" },
                { platform: "LinkedIn Ads", min: "$30/day", color: "#0A66C2", note: "LinkedIn platform requirement" },
              ].map(({ platform, min, color, note }) => (
                <div key={platform} className="rounded-xl p-4" style={{ background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                  <div className="w-8 h-8 rounded-lg mb-2 flex items-center justify-center" style={{ background: `${color}15` }}>
                    <div className="w-3 h-3 rounded-full" style={{ background: color }} />
                  </div>
                  <p className="text-xs font-bold mb-0.5" style={{ color: "#374151" }}>{platform}</p>
                  <p className="text-base font-black" style={{ color: "#0F172A" }}>{min}</p>
                  {note && <p className="text-[10px] mt-0.5" style={{ color: "#9CA3AF" }}>{note}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ───────────────────────────────────────────────────────────── */}
      <section style={{ padding: "0 24px 72px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black mb-3" style={{ color: "#0F172A" }}>Simple, Transparent Pricing</h2>
            <p className="text-base" style={{ color: "#64748B" }}>No contracts. Cancel anytime.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {PLANS.map(({ name, price, period, features, color, href, featured }) => (
              <div
                key={name}
                className="rounded-2xl p-6 flex flex-col"
                style={{
                  background: featured ? "linear-gradient(135deg,#0F172A,#1E293B)" : "white",
                  border: featured ? "2px solid #4285C7" : "1px solid #E2E8F0",
                  boxShadow: featured ? "0 8px 32px rgba(66,133,199,0.18)" : undefined,
                }}
              >
                <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: featured ? "rgba(255,255,255,0.6)" : "#64748B" }}>{name}</p>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-black" style={{ color: featured ? "#fff" : "#0F172A" }}>{price}</span>
                  <span className="text-sm" style={{ color: featured ? "rgba(255,255,255,0.5)" : "#94A3B8" }}>{period}</span>
                </div>
                <ul className="space-y-2 mb-6 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm" style={{ color: featured ? "rgba(255,255,255,0.8)" : "#374151" }}>
                      <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={href}
                  className="w-full py-3 rounded-xl text-sm font-bold text-center transition-all hover:opacity-90 block"
                  style={{
                    background: featured ? "linear-gradient(135deg,#4285C7,#C13A2A)" : `${color}15`,
                    color: featured ? "#fff" : color,
                  }}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── API Integration & Tokens ────────────────────────────────────────── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4" style={{ background: "rgba(16,185,129,0.1)", color: "#10B981" }}>Developer Access</span>
            <h2 className="font-black mb-4" style={{ fontSize: "clamp(1.6rem,3vw,2.25rem)", color: "#0F172A" }}>Enterprise API & Integrations</h2>
            <p className="text-sm leading-relaxed" style={{ color: "#64748B", maxWidth: 560, margin: "0 auto" }}>
              Connect WorldDigital.ai's AI content, ad management, and SEO capabilities directly into your own systems with our REST API. Ideal for agencies, developers, and multi-location businesses.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            {[
              { title: "Content Generation API", color: "#4285C7", icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z", desc: "Generate platform-optimized captions, ad copy, and blog posts programmatically. Specify platform, tone, target audience, and keywords via API.", badge: "REST" },
              { title: "Ad Campaign API",         color: "#C13A2A", icon: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z",                                                              desc: "Create, pause, and manage campaigns on Google, Meta, Snapchat, and TikTok from your own dashboard or CRM without touching ad managers.", badge: "REST" },
              { title: "SEO & Publishing API",    color: "#10B981", icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",                                                              desc: "Submit URLs for SEO analysis, retrieve keyword rankings, trigger blog post generation, and publish directly to your CMS via webhook.", badge: "REST + Webhooks" },
              { title: "Analytics API",           color: "#6366F1", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", desc: "Pull spend, impressions, clicks, and conversion data across all platforms into your own BI tools, dashboards, or client reports.", badge: "REST" },
            ].map(({ title, color, icon, desc, badge }) => (
              <div key={title} className="rounded-2xl p-6" style={{ background: "white", border: "1px solid #E5EAF2" }}>
                <div className="flex items-start gap-4 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}15` }}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d={icon} /></svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-black text-sm" style={{ color: "#0F172A" }}>{title}</h3>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold" style={{ background: `${color}15`, color }}>{badge}</span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "#64748B" }}>{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Code snippet */}
          <div className="rounded-2xl overflow-hidden mb-10" style={{ background: "#0F172A", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex items-center gap-3 px-5 py-3" style={{ background: "rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full" style={{ background: "#EF4444" }} />
                <span className="w-3 h-3 rounded-full" style={{ background: "#F59E0B" }} />
                <span className="w-3 h-3 rounded-full" style={{ background: "#10B981" }} />
              </div>
              <span className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.4)" }}>generate-caption.js</span>
            </div>
            <pre className="px-6 py-5 text-sm overflow-x-auto" style={{ color: "#E2E8F0", lineHeight: 1.7, margin: 0 }}>
              <code>{`// Generate a platform-specific marketing caption
const response = await fetch("https://worlddigital.ai/api/v1/content/generate", {
  method: "POST",
  headers: {
    "Authorization": "Bearer YOUR_API_TOKEN",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    platform: "instagram",
    topic: "Summer sale — 30% off all products",
    tone: "Friendly & Approachable",
    maxHashtags: 5,
  }),
});

const { caption, hashtags, cta } = await response.json();
// → caption: "☀️ Summer is here and so are the savings! ..."
// → hashtags: ["SummerSale", "ShopNow", "SmallBusiness", ...]
// → cta: "Shop Now"`}</code>
            </pre>
          </div>

          {/* API token info */}
          <div className="rounded-2xl p-6" style={{ background: "linear-gradient(135deg,rgba(66,133,199,0.06),rgba(16,185,129,0.04))", border: "1px solid rgba(66,133,199,0.15)" }}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex-1">
                <h3 className="font-black text-sm mb-1" style={{ color: "#0F172A" }}>Get Your Enterprise API Token</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#64748B" }}>
                  API access is available on Enterprise plans. Contact us to receive your credentials, review the full API reference, and get white-glove onboarding from our engineering team.
                </p>
              </div>
              <a
                href="mailto:support@worlddigital.ai?subject=Enterprise API Access"
                className="px-6 py-3 rounded-xl text-sm font-bold text-white whitespace-nowrap hover:opacity-90 transition-opacity"
                style={{ background: "linear-gradient(135deg,#4285C7,#10B981)" }}
              >
                Request API Access →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Enterprise contact CTA ──────────────────────────────────────────── */}
      <section style={{ padding: "0 24px 80px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div
            className="rounded-3xl p-10 text-center"
            style={{ background: "linear-gradient(135deg,#0F172A,#1E293B)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <h2 className="text-2xl font-black mb-3" style={{ color: "#fff" }}>Need a Custom Enterprise Plan?</h2>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.65)", maxWidth: 480, margin: "0 auto 1.5rem" }}>
              For teams managing multiple brands, franchise locations, or high-volume ad spend — we build custom packages with dedicated support and white-label options.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="mailto:support@worlddigital.ai?subject=Enterprise Plan Inquiry"
                className="px-8 py-3.5 rounded-2xl text-sm font-bold text-white transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg,#4285C7,#C13A2A)" }}
              >
                Contact Enterprise Sales
              </a>
              <Link
                href="/subscribe"
                className="px-8 py-3.5 rounded-2xl text-sm font-bold transition-all hover:opacity-90"
                style={{ background: "rgba(255,255,255,0.08)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}
              >
                View All Plans
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
