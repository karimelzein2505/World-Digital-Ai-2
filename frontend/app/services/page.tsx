import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore WorldDigital AI's automated digital marketing services: ads, content, creative design, and smart customer engagement.",
};

const services = [
  {
    category: "Automated Ad Campaigns",
    gradient: "linear-gradient(135deg,#3B82F6,#06b6d4)",
    items: [
      {
        title: "Search Ads (Google)",
        description: "AI writes, tests, and optimizes your Google Search campaigns — targeting the exact keywords your customers use when they're ready to buy.",
      },
      {
        title: "Social Ads (Meta & Snapchat)",
        description: "Reach millions of potential customers on Facebook, Instagram, and Snapchat with AI-crafted campaigns tailored to each platform's unique format.",
      },
      {
        title: "Shopping Campaigns",
        description: "Automated product feed management and bid optimization for e-commerce brands running Google Shopping and Meta Catalog ads.",
      },
      {
        title: "Retargeting",
        description: "Re-engage visitors who didn't convert with smart retargeting sequences across search and social — automatically triggered by behavior.",
      },
    ],
  },
  {
    category: "Automated Content Generation",
    gradient: "linear-gradient(135deg,#8B5CF6,#a855f7)",
    items: [
      {
        title: "Ad Copywriting",
        description: "AI generates dozens of high-converting headlines, descriptions, and CTAs — then automatically A/B tests to find the winners.",
      },
      {
        title: "Landing Page Copy",
        description: "Persuasive, conversion-optimized landing page text aligned with your ad messaging to maximize quality score and conversions.",
      },
      {
        title: "Email Sequences",
        description: "Automated lead nurture sequences that turn ad clicks into customers through well-timed, personalized email follow-ups.",
      },
    ],
  },
  {
    category: "Automated Visual Design",
    gradient: "linear-gradient(135deg,#f97316,#ec4899)",
    items: [
      {
        title: "Display Ads",
        description: "AI generates on-brand display ad creatives in all formats — from standard banners to animated HTML5 — automatically sized for every placement.",
      },
      {
        title: "Social Creatives",
        description: "Branded social ad creatives at scale. Feed your brand kit and let AI produce beautiful, platform-native images and video thumbnails.",
      },
      {
        title: "Dynamic Creatives",
        description: "Personalized ad variants generated at scale — the right creative for the right audience segment, served automatically.",
      },
    ],
  },
  {
    category: "Smart Customer Engagement",
    gradient: "linear-gradient(135deg,#10b981,#14b8a6)",
    items: [
      {
        title: "Audience Intelligence",
        description: "AI builds detailed audience profiles from your first-party data, market signals, and behavioral indicators to improve targeting continuously.",
      },
      {
        title: "Conversion Optimization",
        description: "Automated bid adjustments, audience exclusions, and timing optimization that improve conversion rates without manual intervention.",
      },
      {
        title: "Performance Analytics",
        description: "Real-time dashboards and automated reporting that surface insights, flag anomalies, and recommend actions — in plain language.",
      },
    ],
  },
];

const whyUs = [
  { title: "No agency overhead", description: "Skip the account managers, strategy decks, and monthly retainers." },
  { title: "All platforms, one dashboard", description: "Google, Meta, Snapchat — managed together in a single view." },
  { title: "AI that learns your brand", description: "The longer you use it, the smarter it gets about your specific business." },
  { title: "Transparent reporting", description: "Every metric, every decision, every dollar — fully visible." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-24 overflow-hidden"
        style={{ background: "linear-gradient(160deg,#0B0F19 0%,#0f172a 100%)" }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "rgba(139,92,246,0.07)", filter: "blur(100px)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge mb-6">What we do</span>
          <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
            The complete AI marketing{" "}
            <span
              style={{
                background: "linear-gradient(135deg,#60a5fa,#a78bfa)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              service stack
            </span>
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto">
            Everything your business needs to run world-class digital marketing — automated,
            optimized, and managed by AI so your team can focus on what they do best.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-24" style={{ background: "#0B0F19" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {services.map(({ category, gradient, items }) => (
            <div key={category}>
              <div className="flex items-center gap-4 mb-8">
                <div
                  className="w-10 h-10 rounded-xl shrink-0"
                  style={{ background: gradient }}
                  aria-hidden="true"
                />
                <h2 className="text-2xl font-bold text-white">{category}</h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {items.map(({ title, description }) => (
                  <div key={title} className="card-hover">
                    <h3 className="font-semibold text-white mb-2">{title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-24" style={{ background: "#111827" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="badge mb-4">The power of smart marketing</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Why choose WorldDigital AI?</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyUs.map(({ title, description }) => (
              <div key={title} className="card-hover text-center p-6">
                <div
                  className="w-10 h-10 rounded-xl mx-auto mb-4 flex items-center justify-center"
                  style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.15)" }}
                >
                  <div className="w-3 h-3 rounded-full" style={{ background: "linear-gradient(135deg,#60a5fa,#a78bfa)" }} />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loading Plans placeholder + CTA */}
      <section className="py-24" style={{ background: "#0B0F19" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Loading Plans placeholder (fidelity state) */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-10"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)" }}
          >
            <span className="w-3 h-3 rounded-full border-2 border-gray-500 border-t-brand-400 animate-spin inline-block" aria-hidden="true" />
            Loading Plans...
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
            Start automating your marketing today
          </h2>
          <p className="text-gray-400 mb-10 text-lg">
            All services included in every plan. No à la carte pricing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/subscribe" className="btn-primary text-base py-3.5 px-8">
              Subscribe Now
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link href="/about" className="text-sm font-semibold text-gray-400 hover:text-white transition-colors">
              Learn about us →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
