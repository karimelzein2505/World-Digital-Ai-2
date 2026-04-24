import type { Metadata } from "next";
import Link from "next/link";
import { PlatformIcon } from "@/components/PlatformIcon";

export const metadata: Metadata = {
  title: "Services — worlddigital.ai",
  description: "Full-stack AI marketing across every channel. Smart engagement, automated visual design, ad campaigns, content generation, video concepts, analytics, and Auto SEO.",
};

const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
    title: "Smart Customer Engagement",
    desc: "AI analyzes your audience and delivers personalized messaging at the right time, on the right platform — maximizing every touchpoint.",
    color: "#1D7FE8",
    bg: "#EEF6FF",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Automated Visual Design",
    desc: "Generate five professional ad visuals per campaign — brand-consistent, platform-optimized, and ready to run without a designer.",
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Automated Ad Campaigns",
    desc: "From campaign structure to bid strategy to targeting — our AI sets it all up and optimizes continuously to maximize your return.",
    color: "#C93434",
    bg: "#FEF2F2",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Automated Content Generation",
    desc: "Five distinct ad copy variations per campaign, tailored to your business voice, industry, and the platform you're advertising on.",
    color: "#059669",
    bg: "#ECFDF5",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    title: "AI Video & Reel Concepts",
    desc: "Get AI-generated storyboard concepts for short-form video ads — ideal for Snapchat Stories, Instagram Reels, and more.",
    color: "#EA580C",
    bg: "#FFF7ED",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Analytics Dashboard",
    desc: "Unified cross-platform performance reporting. Track impressions, clicks, CTR, CPC, conversions, and ROAS — all in one place.",
    color: "#0891B2",
    bg: "#ECFEFF",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: "Auto SEO Add-On",
    desc: "Automated SEO content, keyword tracking, and AI-search optimization for Google, ChatGPT, and Perplexity visibility. Available as a $99/month add-on.",
    color: "#059669",
    bg: "#ECFDF5",
    badge: "Add-On $99/mo",
  },
];

const platforms = [
  {
    platform: "google" as const,
    name: "Google",
    desc: "Search, Display, and Performance Max campaigns targeting high-intent buyers.",
    price: "$350/mo",
    color: "#1D7FE8",
    bg: "#EEF6FF",
  },
  {
    platform: "meta" as const,
    name: "Meta",
    desc: "Facebook + Instagram ads for brand awareness, retargeting, and social reach.",
    price: "$350/mo",
    color: "#0866FF",
    bg: "#EEF6FF",
  },
  {
    platform: "snapchat" as const,
    name: "Snapchat",
    desc: "Stories and Snap Ads for Gen Z and visual-first audience campaigns.",
    price: "$350/mo",
    color: "#FFAA00",
    bg: "#FFFBEB",
  },
  {
    platform: "meta" as const,
    name: "Omnichannel",
    desc: "All three platforms unified under one dashboard at one flat price.",
    price: "$700/mo",
    color: "#C93434",
    bg: "#FEF2F2",
    isBundle: true,
  },
];

export default function ServicesPage() {
  return (
    <main style={{ background: "#F7FAFC" }}>
      {/* Hero */}
      <section
        className="pt-28 pb-20 px-6 text-center"
        style={{ background: "linear-gradient(160deg, #F7FAFC 0%, #EEF6FF 60%, #F7FAFC 100%)" }}
      >
        <div className="max-w-3xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
            style={{ background: "#EEF6FF", color: "#1D7FE8", border: "1px solid #BFDBFE" }}
          >
            What We Do
          </div>
          <h1 className="text-5xl lg:text-6xl font-black leading-tight mb-5" style={{ color: "#111827" }}>
            Full-stack AI marketing
            <br />
            <span style={{ background: "linear-gradient(90deg,#1D7FE8,#C93434)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              across every channel.
            </span>
          </h1>
          <p className="text-xl leading-relaxed mb-8" style={{ color: "#4B5563" }}>
            From content generation to campaign launch to performance optimization — WorldDigital.ai handles every layer of your digital marketing, automatically.
          </p>
          <Link
            href="/subscribe"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90"
            style={{ background: "#C93434", boxShadow: "0 8px 24px rgba(201,52,52,0.3)" }}
          >
            Start for $350/month
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6" style={{ background: "white" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-sm font-semibold mb-3" style={{ color: "#1D7FE8" }}>Our Services</p>
            <h2 className="text-4xl font-black leading-tight" style={{ color: "#111827" }}>
              Everything your marketing needs, in one platform.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {services.map(({ icon, title, desc, color, bg, badge }) => (
              <div
                key={title}
                className="rounded-3xl p-7 relative transition-all hover:-translate-y-0.5"
                style={{ background: "#F7FAFC", border: "1px solid #E5EAF2", boxShadow: "0 2px 12px rgba(15,23,42,0.04)" }}
              >
                {badge && (
                  <span
                    className="absolute top-5 right-5 text-[10px] font-bold px-2.5 py-1 rounded-full"
                    style={{ background: "#ECFDF5", color: "#059669", border: "1px solid #BBF7D0" }}
                  >
                    {badge}
                  </span>
                )}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: bg, color }}
                >
                  {icon}
                </div>
                <h3 className="text-base font-bold mb-2" style={{ color: "#111827" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Breakdown */}
      <section className="py-24 px-6" style={{ background: "#F7FAFC" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-sm font-semibold mb-3" style={{ color: "#1D7FE8" }}>Platform Coverage</p>
            <h2 className="text-4xl font-black leading-tight" style={{ color: "#111827" }}>
              Choose your channel or run them all.
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-5">
            {platforms.map(({ platform, name, desc, price, color, bg, isBundle }) => (
              <div
                key={name}
                className="rounded-3xl p-6 flex flex-col transition-all hover:-translate-y-0.5"
                style={{
                  background: "white",
                  border: isBundle ? `1.5px solid #FECACA` : "1px solid #E5EAF2",
                  boxShadow: isBundle ? "0 8px 24px rgba(201,52,52,0.08)" : "0 2px 12px rgba(15,23,42,0.04)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: bg }}
                >
                  <PlatformIcon platform={platform} size={32} rounded="rounded-xl" />
                </div>
                <h3 className="font-bold mb-1.5" style={{ color: "#111827" }}>{name}</h3>
                <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: "#6B7280" }}>{desc}</p>
                <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: "#E5EAF2" }}>
                  <span className="text-base font-black" style={{ color: "#111827" }}>{price}</span>
                  <Link
                    href="/subscribe"
                    className="text-xs font-bold px-3 py-1.5 rounded-full transition-all hover:opacity-90"
                    style={{
                      background: isBundle ? "#C93434" : bg,
                      color: isBundle ? "white" : color,
                      border: isBundle ? "none" : `1px solid ${color}30`,
                    }}
                  >
                    Select
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6" style={{ background: "white" }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-5" style={{ color: "#111827" }}>
            Launch your first campaign today.
          </h2>
          <p className="text-lg mb-8" style={{ color: "#4B5563" }}>
            Single-channel plans start at $350/month. Omnichannel coverage for $700/month. No contracts, no setup fees, no agency markup.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/subscribe"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-all hover:opacity-90"
              style={{ background: "#C93434", boxShadow: "0 8px 24px rgba(201,52,52,0.3)" }}
            >
              View Plans & Pricing
            </Link>
            <Link
              href="/help"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold transition-all hover:bg-gray-50"
              style={{ color: "#374151", border: "1.5px solid #E5EAF2", background: "white" }}
            >
              Have Questions?
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
