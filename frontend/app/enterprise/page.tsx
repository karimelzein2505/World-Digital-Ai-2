"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

// ── Platform brand icons (real logos from /icons/) ────────────────────────────

function PlatformLogo({ src, alt, size = 32 }: { src: string; alt: string; size?: number }) {
  return (
    <div
      className="rounded-xl overflow-hidden flex items-center justify-center bg-white shrink-0"
      style={{ width: size, height: size, border: "1px solid rgba(0,0,0,0.08)" }}
    >
      <Image src={src} alt={alt} width={size} height={size} className="w-[80%] h-[80%] object-contain" />
    </div>
  );
}

// ── Service cards data ────────────────────────────────────────────────────────

const SERVICES = [
  {
    type: "tool" as const,
    icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
    color: "#4285C7",
    title: "AI Content Creation",
    desc: "Generate platform-optimized captions, ad copy, blog posts, and reel scripts in seconds.",
    features: ["Platform-specific captions (9 channels)", "AI reel & video scripts", "Blog post generation with SEO", "Tone & voice customization"],
  },
  {
    type: "tool" as const,
    icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
    color: "#C13A2A",
    title: "DALL-E 3 Image Generation",
    desc: "Generate professional ad visuals and social images — no design skills needed. Download PNG, regenerate with one click.",
    features: ["Platform-aware sizing (1:1, 4:5, 9:16)", "Ad creative generation", "Brand-aligned prompting", "Integrated with publishing queue"],
  },
  {
    type: "tool" as const,
    icon: "M15 10l4.553-2.069A1 1 0 0121 8.868v6.264a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
    color: "#E91E8C",
    title: "AI Reel & Video Ads",
    desc: "Go from script to vertical reel in minutes. AI writes the hook, body, and CTA for TikTok, Reels, and YouTube Shorts.",
    features: ["AI reel script writer", "Vertical video rendering", "Platform-optimized aspect ratios", "Direct to publishing queue"],
  },
  {
    type: "platform" as const,
    logo: "/icons/meta.png",
    color: "#1877F2",
    title: "Meta Ads (Facebook & Instagram)",
    desc: "Launch and manage Facebook and Instagram ad campaigns with AI-generated creatives and audience targeting.",
    features: ["Full Meta Marketing API", "AI ad copy & creative", "Lookalike audience targeting", "Retargeting & remarketing"],
  },
  {
    type: "platform" as const,
    logo: "/icons/google.webp",
    color: "#4285F4",
    title: "Google Ads Management",
    desc: "Automated Google Search and Display campaigns powered by AI keyword research and copy generation.",
    features: ["Search & Display campaigns", "AI keyword & copy generation", "Smart bidding recommendations", "Performance analytics"],
  },
  {
    type: "platform" as const,
    logo: "/icons/tiktok.jpeg",
    color: "#010101",
    title: "TikTok Ads",
    desc: "Reach the fastest-growing audience with AI-generated short-form video scripts and campaign management.",
    features: ["TikTok Ads API integration", "Short-form video ad creation", "AI hook & CTA writing", "Minimum $10/day budget"],
  },
  {
    type: "platform" as const,
    logo: "/icons/snapchat.jpeg",
    color: "#FFCE00",
    title: "Snapchat Ads",
    desc: "Snap Ads that reach the 18–34 demographic with full Snapchat Marketing API integration.",
    features: ["Snapchat Marketing API", "Story & Snap Ad formats", "AI creative & copy", "Minimum $10/day budget"],
  },
  {
    type: "platform" as const,
    logo: "/icons/linkedin.png",
    color: "#0A66C2",
    title: "LinkedIn Ads",
    desc: "B2B advertising at scale. Target professionals by job title, company size, and seniority with AI-written copy.",
    features: ["LinkedIn Campaign Manager", "Professional targeting", "Sponsored Content & InMail", "Minimum $30/day budget"],
  },
  {
    type: "platform" as const,
    logo: "/icons/x.png",
    color: "#000000",
    title: "X (Twitter) Ads",
    desc: "Promoted tweets and X ad campaigns with AI-optimized short-form copy for trending conversations.",
    features: ["X Ads API integration", "Promoted tweet campaigns", "AI short-form copy (280 chars)", "Hashtag & trend targeting"],
  },
  {
    type: "tool" as const,
    icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
    color: "#10B981",
    title: "AI SEO",
    desc: "Automated keyword research, on-page optimization, and AI-generated SEO content to rank higher on Google.",
    features: ["Keyword research & mapping", "On-page optimization audit", "AI-written SEO blog content", "Search Console integration"],
  },
  {
    type: "tool" as const,
    icon: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8",
    color: "#6366F1",
    title: "Multi-Platform Publishing",
    desc: "Schedule and publish to all connected platforms from a single queue with AI-suggested optimal times.",
    features: ["9 platform simultaneous publishing", "Content approval workflow", "Optimal time-slot suggestions", "Content library & history"],
  },
  {
    type: "tool" as const,
    icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    color: "#F59E0B",
    title: "Analytics & Reporting",
    desc: "Unified analytics across Meta, Google, Snapchat, and all connected platforms in one dashboard.",
    features: ["Cross-platform analytics", "Meta, Google & Snapchat data", "Ad spend & ROAS reporting", "Monthly performance reports"],
  },
];

const STATS = [
  { value: "9+", label: "Ad Platforms" },
  { value: "$10", label: "Min. Daily Ad Budget" },
  { value: "AI", label: "Content Generation" },
  { value: "24/7", label: "Automated Publishing" },
];

const BUDGET_PLATFORMS = [
  { name: "Meta (Facebook & Instagram)", min: "$10/day", logo: "/icons/meta.png" },
  { name: "Google Ads",                  min: "$10/day", logo: "/icons/google.webp" },
  { name: "TikTok Ads",                  min: "$10/day", logo: "/icons/tiktok.jpeg" },
  { name: "Snapchat Ads",                min: "$10/day", logo: "/icons/snapchat.jpeg" },
  { name: "X (Twitter) Ads",             min: "$10/day", logo: "/icons/x.png" },
  { name: "YouTube Ads",                 min: "$10/day", logo: "/icons/youtube.png" },
  { name: "LinkedIn Ads",                min: "$30/day", logo: "/icons/linkedin.png", note: "LinkedIn platform requirement" },
];

// ── Visual platform showcase data ──────────────────────────────────────────────

const PLATFORM_LOGOS = [
  { src: "/icons/meta.png",      alt: "Meta",      contain: true  },
  { src: "/icons/google.webp",   alt: "Google",    contain: true  },
  { src: "/icons/tiktok.jpeg",   alt: "TikTok",    contain: false },
  { src: "/icons/snapchat.jpeg", alt: "Snapchat",  contain: false },
  { src: "/icons/linkedin.png",  alt: "LinkedIn",  contain: false },
  { src: "/icons/x.png",         alt: "X",         contain: false },
  { src: "/icons/youtube.png",   alt: "YouTube",   contain: false },
  { src: "/icons/instagram.webp", alt: "Instagram", contain: false },
];

// ── Main component ─────────────────────────────────────────────────────────────

export default function EnterprisePage() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = await fetch("/api/v1/enterprise/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message, company: "", phone: "", budget: "", platforms: "" }),
      });
      if (res.ok) setSent(true);
      else setError("Failed to send. Please email us at support@worlddigital.ai");
    } catch { setError("Network error. Please email us at support@worlddigital.ai"); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen" style={{ background: "#FAFBFC" }}>

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section style={{ background: "linear-gradient(135deg,#0F172A 0%,#1E293B 60%,#1D4ED8 100%)", padding: "100px 24px 80px" }}>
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
          <p className="text-lg leading-relaxed mb-10 mx-auto" style={{ color: "rgba(255,255,255,0.72)", maxWidth: 620 }}>
            AI-powered content creation, paid advertising, SEO, video ads, and cross-platform publishing — all automated in one platform built for growing businesses.
          </p>
          <button
            onClick={() => setQuoteOpen(true)}
            className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl text-base font-black text-white transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg,#4285C7,#C13A2A)", boxShadow: "0 8px 32px rgba(193,58,42,0.35)" }}
          >
            Get a Tailored Quote
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────────────────────── */}
      <section style={{ background: "#fff", borderBottom: "1px solid #E2E8F0", padding: "24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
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
              One platform that handles everything from content to conversions — no agency markups, no patchwork of tools.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(({ title, desc, features, ...rest }) => (
              <div
                key={title}
                className="rounded-2xl p-6 transition-all hover:shadow-lg hover:-translate-y-0.5"
                style={{ background: "white", border: "1px solid #E2E8F0" }}
              >
                <div className="mb-4">
                  {rest.type === "platform" ? (
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center overflow-hidden"
                      style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)" }}
                    >
                      <Image
                        src={(rest as { logo: string }).logo}
                        alt={title}
                        width={36}
                        height={36}
                        className="w-[80%] h-[80%] object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${(rest as { color: string }).color}12` }}>
                      <svg width={20} height={20} fill="none" viewBox="0 0 24 24" stroke={(rest as { color: string }).color} strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d={(rest as { icon: string }).icon} />
                      </svg>
                    </div>
                  )}
                </div>
                <h3 className="text-base font-black mb-2" style={{ color: "#0F172A" }}>{title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#64748B" }}>{desc}</p>
                <ul className="space-y-1.5">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs" style={{ color: "#374151" }}>
                      <svg className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke={(rest as { color: string }).color} strokeWidth={2.5}>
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

      {/* ── Ad Platform Budget Requirements ──────────────────────────────────── */}
      <section style={{ padding: "0 24px 72px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div className="rounded-2xl p-8" style={{ background: "white", border: "1px solid #E2E8F0" }}>
            <h2 className="text-xl font-black mb-2" style={{ color: "#0F172A" }}>Transparent Ad Budget Requirements</h2>
            <p className="text-sm mb-6" style={{ color: "#64748B" }}>
              We pass your budget directly to the ad platform — no markup, no hidden fees. Platform minimums apply:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {BUDGET_PLATFORMS.map(({ name, min, logo, note }) => (
                <div key={name} className="rounded-xl p-4" style={{ background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-white" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                      <Image src={logo} alt={name} width={24} height={24} className="w-[80%] h-[80%] object-contain" />
                    </div>
                    <p className="text-xs font-bold leading-tight" style={{ color: "#374151" }}>{name}</p>
                  </div>
                  <p className="text-base font-black" style={{ color: "#0F172A" }}>{min}</p>
                  {note && <p className="text-[10px] mt-0.5" style={{ color: "#9CA3AF" }}>{note}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Visual Platform Showcase (replaces code terminal) ─────────────────── */}
      <section style={{ padding: "0 24px 72px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black mb-3" style={{ color: "#0F172A" }}>One Platform. Every Channel.</h2>
            <p className="text-base" style={{ color: "#64748B", maxWidth: 480, margin: "0 auto" }}>
              WorldDigital.ai connects to every major ad and social platform — managing content, campaigns, and reporting from one place.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden" style={{ background: "linear-gradient(135deg,#0F172A,#1a2a4a)", border: "1px solid rgba(255,255,255,0.08)" }}>
            {/* Top platform logo strip */}
            <div className="flex items-center justify-center gap-3 px-8 py-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              {PLATFORM_LOGOS.map(({ src, alt }) => (
                <div key={alt} className="w-10 h-10 rounded-xl flex items-center justify-center bg-white shrink-0" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                  <Image src={src} alt={alt} width={28} height={28} className="w-[75%] h-[75%] object-contain" />
                </div>
              ))}
            </div>

            {/* Metrics grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-8">
              {[
                { label: "Posts Generated",      value: "1,247",   sub: "this month",   color: "#60A5FA" },
                { label: "Active Campaigns",      value: "38",      sub: "across 7 platforms", color: "#34D399" },
                { label: "Avg. ROAS",             value: "4.2×",    sub: "return on ad spend", color: "#FBBF24" },
                { label: "Platforms Connected",   value: "9",       sub: "simultaneous",  color: "#F472B6" },
              ].map(({ label, value, sub, color }) => (
                <div key={label} className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <p className="text-[10px] uppercase tracking-widest mb-2 font-semibold" style={{ color: "rgba(255,255,255,0.45)" }}>{label}</p>
                  <p className="text-3xl font-black mb-1" style={{ color }}>{value}</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{sub}</p>
                </div>
              ))}
            </div>

            {/* Capability rows */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px" style={{ borderTop: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.04)" }}>
              {[
                { icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z", title: "AI Content Generation", desc: "Captions, scripts, and ad copy for every platform in seconds", color: "#60A5FA" },
                { icon: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8",                                                                            title: "Multi-Platform Publishing", desc: "Schedule and publish to 9 channels simultaneously",          color: "#34D399" },
                { icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", title: "Analytics & Reporting",      desc: "Unified dashboard with real-time spend and performance data", color: "#FBBF24" },
              ].map(({ icon, title, desc, color }) => (
                <div key={title} className="p-6 flex gap-4 items-start" style={{ background: "rgba(15,23,42,0.6)" }}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}18` }}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold mb-0.5 text-white">{title}</p>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── API Integration & Tokens ──────────────────────────────────────────── */}
      <section style={{ padding: "0 24px 72px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4" style={{ background: "rgba(16,185,129,0.1)", color: "#10B981" }}>Developer Access</span>
            <h2 className="font-black mb-4" style={{ fontSize: "clamp(1.6rem,3vw,2.25rem)", color: "#0F172A" }}>Enterprise API & Integrations</h2>
            <p className="text-sm leading-relaxed" style={{ color: "#64748B", maxWidth: 560, margin: "0 auto" }}>
              Connect WorldDigital.ai's AI content, ad management, and SEO capabilities directly into your own systems with our REST API.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            {[
              { title: "Content Generation API", color: "#4285C7", icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z", desc: "Generate platform-optimized captions, ad copy, and blog posts programmatically. Specify platform, tone, and keywords via API.", badge: "REST" },
              { title: "Ad Campaign API",         color: "#C13A2A", icon: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z",                                                              desc: "Create, pause, and manage campaigns on Google, Meta, Snapchat, and TikTok from your own dashboard or CRM.", badge: "REST" },
              { title: "SEO & Publishing API",    color: "#10B981", icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",                                                              desc: "Submit URLs for SEO analysis, retrieve keyword rankings, trigger blog post generation, and publish via webhook.", badge: "REST + Webhooks" },
              { title: "Analytics API",           color: "#6366F1", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", desc: "Pull spend, impressions, clicks, and conversion data across all platforms into your own BI tools or client reports.", badge: "REST" },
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

          {/* API token info */}
          <div className="rounded-2xl p-6" style={{ background: "linear-gradient(135deg,rgba(66,133,199,0.06),rgba(16,185,129,0.04))", border: "1px solid rgba(66,133,199,0.15)" }}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex-1">
                <h3 className="font-black text-sm mb-1" style={{ color: "#0F172A" }}>Get Your Enterprise API Token</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#64748B" }}>
                  API access is available on Enterprise plans. Contact us to receive your credentials, review the full API reference, and get white-glove onboarding.
                </p>
              </div>
              <button
                onClick={() => setQuoteOpen(true)}
                className="px-6 py-3 rounded-xl text-sm font-bold text-white whitespace-nowrap hover:opacity-90 transition-opacity"
                style={{ background: "linear-gradient(135deg,#4285C7,#10B981)" }}
              >
                Request API Access →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Enterprise contact CTA ────────────────────────────────────────────── */}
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
              <button
                onClick={() => setQuoteOpen(true)}
                className="px-8 py-3.5 rounded-2xl text-sm font-bold text-white transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg,#4285C7,#C13A2A)" }}
              >
                Contact Enterprise Sales
              </button>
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

      {/* ── Get a Tailored Quote Modal ────────────────────────────────────────── */}
      {quoteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}>
          <div className="w-full max-w-md rounded-2xl p-8 relative" style={{ background: "white", boxShadow: "0 24px 64px rgba(0,0,0,0.18)" }}>
            <button
              onClick={() => { setQuoteOpen(false); setSent(false); setForm({ name: "", email: "", message: "" }); setError(null); }}
              className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              style={{ color: "#6B7280" }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {sent ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "#ECFDF5" }}>
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#059669" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-black mb-2" style={{ color: "#111827" }}>Inquiry Sent!</h3>
                <p className="text-sm" style={{ color: "#6B7280" }}>Our team will be in touch within 24 hours.</p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-black mb-1" style={{ color: "#111827" }}>Get a Tailored Quote</h2>
                <p className="text-sm mb-6" style={{ color: "#9CA3AF" }}>Tell us about your business and marketing goals.</p>
                {error && <div className="mb-4 px-4 py-3 rounded-xl text-sm text-red-700 border border-red-200 bg-red-50">{error}</div>}
                <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Your Name</label>
                    <input required className="w-full px-3 py-2.5 rounded-xl text-sm border outline-none" style={{ border: "1px solid #E5EAF2" }} placeholder="Jane Smith" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Email Address</label>
                    <input required type="email" className="w-full px-3 py-2.5 rounded-xl text-sm border outline-none" style={{ border: "1px solid #E5EAF2" }} placeholder="jane@company.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Tell us about your goals</label>
                    <textarea required className="w-full px-3 py-2.5 rounded-xl text-sm border outline-none resize-none" style={{ border: "1px solid #E5EAF2" }} rows={4} placeholder="Platforms you need, monthly budget, business goals..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
                  >
                    {loading ? "Sending…" : "Send Inquiry"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

    </main>
  );
}
