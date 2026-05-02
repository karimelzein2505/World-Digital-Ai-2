import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PlatformIcon } from "@/components/PlatformIcon";

export const metadata: Metadata = {
  title: "Services — worlddigital.ai",
  description:
    "AI-powered marketing across Google, Meta, and Snapchat. Smart engagement, automated visual design, ad campaigns, content generation, analytics, and Auto SEO.",
};

/* ── Capability cards ───────────────────────────────────────────────────────── */
const capabilities = [
  {
    imgSrc: "/icons/icon-search-gear2.png",
    title: "Smart Customer Engagement",
    desc: "AI analyzes your audience and delivers personalized messaging at the right time, on the right platform — maximizing every touchpoint.",
  },
  {
    imgSrc: "/icons/icon-lightbulb.png",
    title: "Automated Visual Design",
    desc: "Generate professional ad visuals per campaign — brand-consistent, platform-optimized, and ready to run without a designer.",
  },
  {
    imgSrc: "/icons/icon-megaphone.png",
    title: "Automated Ad Campaigns",
    desc: "From campaign structure to bid strategy to targeting — our AI sets it all up and optimizes continuously to maximize your return.",
  },
  {
    imgSrc: "/icons/icon-content.png",
    title: "Automated Content Generation",
    desc: "Create distinct ad copy variations per campaign, tailored to your business voice, industry, and the platform you're advertising on.",
  },
  {
    imgSrc: "/icons/icon-sparkle.png",
    title: "AI Video & Reel Concepts",
    desc: "Get AI-generated storyboard concepts for short-form video ads — ideal for Snapchat Stories, Instagram Reels, and more.",
  },
  {
    imgSrc: "/icons/icon-analytics-time.png",
    title: "Analytics Dashboard",
    desc: "Unified cross-platform performance reporting. Track impressions, clicks, CTR, CPC, conversions, and ROAS — all in one place.",
  },
  {
    imgSrc: "/icons/icon-performance.png",
    title: "Auto SEO Add-On",
    desc: "Automated SEO content, keyword tracking, and AI-search optimization for Google, ChatGPT, and Perplexity visibility.",
    badge: "$99/month add-on",
    badgeColor: "#059669",
    badgeBg: "#ECFDF5",
    badgeBorder: "#BBF7D0",
  },
];

/* ── Stats ──────────────────────────────────────────────────────────────────── */
const stats = [
  { value: "99%", label: "Campaign Accuracy" },
  { value: "3×", label: "Average ROI" },
  { value: "24/7", label: "AI Optimization" },
  { value: "$12M+", label: "Ad Spend Managed" },
];

export default function ServicesPage() {
  return (
    <main className="overflow-x-hidden" style={{ background: "#F7FAFC" }}>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section
        className="relative pt-28 pb-24 px-6 text-center overflow-hidden"
        style={{ background: "linear-gradient(160deg, #F7FAFC 0%, #EEF6FF 55%, #FFF0F0 100%)" }}
      >
        {/* Decorative glows */}
        <div
          className="absolute -top-20 -left-20 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(29,127,232,0.12) 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-10 -right-10 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(201,52,52,0.10) 0%, transparent 70%)" }}
        />
        {/* Grid bg */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(#E5EAF2 1px, transparent 1px), linear-gradient(90deg, #E5EAF2 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
            style={{ background: "#EEF6FF", color: "#1D7FE8", border: "1px solid #BFDBFE" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            Intelligence Meets Growth
          </div>

          <h1
            className="font-black leading-tight mb-6"
            style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", color: "#111827" }}
          >
            Services
          </h1>

          <p
            className="leading-relaxed mb-10 mx-auto"
            style={{ fontSize: "clamp(1rem, 2.5vw, 1.2rem)", color: "#4B5563", maxWidth: 620 }}
          >
            Transform your marketing with AI precision. From automated campaigns to performance
            optimization, we provide end-to-end services that make your brand stand out and succeed
            effortlessly.
          </p>

          {/* Quick price chips */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {[
              { platform: "snapchat" as const, label: "Snapchat", price: "$350/mo" },
              { platform: "meta" as const,     label: "Meta",     price: "$350/mo" },
              { platform: "google" as const,   label: "Google",   price: "$350/mo" },
            ].map(({ platform, label, price }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 rounded-2xl"
                style={{ background: "white", border: "1px solid #E5EAF2", boxShadow: "0 2px 8px rgba(15,23,42,0.06)" }}
              >
                <PlatformIcon platform={platform} size={24} rounded="rounded-lg" />
                <span className="text-sm font-semibold text-gray-700">{label}</span>
                <span className="text-xs font-bold" style={{ color: "#9CA3AF" }}>{price}</span>
              </div>
            ))}
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-2xl"
              style={{ background: "white", border: "1.5px solid #FECACA", boxShadow: "0 2px 8px rgba(201,52,52,0.08)" }}
            >
              <div className="flex -space-x-1">
                {(["google", "meta", "snapchat"] as const).map((p) => (
                  <PlatformIcon key={p} platform={p} size={20} rounded="rounded-md" />
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-700">Omnichannel</span>
              <span className="text-xs font-bold" style={{ color: "#C93434" }}>$700/mo</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/subscribe"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90 active:scale-[0.98]"
              style={{ background: "#C93434", boxShadow: "0 8px 24px rgba(201,52,52,0.28)" }}
            >
              Explore All Services
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/help"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold transition-all hover:bg-gray-50"
              style={{ color: "#374151", border: "1.5px solid #E5EAF2", background: "white" }}
            >
              Have Questions?
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHAT WE OFFER ────────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-28 px-6" style={{ background: "white" }}>
        <div className="max-w-6xl mx-auto">

          {/* Section header */}
          <div className="max-w-2xl mx-auto text-center mb-6">
            <p className="text-sm font-semibold mb-3" style={{ color: "#1D7FE8" }}>Our Services</p>
            <h2
              className="font-black leading-tight mb-5"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.75rem)", color: "#111827" }}
            >
              What We Offer
            </h2>
            <p className="text-base leading-relaxed" style={{ color: "#4B5563" }}>
              WorldDigital.ai gives your business a complete AI marketing team — generating content,
              launching campaigns, optimizing budgets, and reporting results automatically across every
              major ad platform.
            </p>
          </div>

          {/* Divider */}
          <div className="max-w-xs mx-auto mb-14">
            <div className="h-px" style={{ background: "linear-gradient(to right, transparent, #E5EAF2, transparent)" }} />
          </div>

          {/* Capability cards — 2-col on md+ */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-5">
            {capabilities.map(({ imgSrc, title, desc, badge, badgeColor, badgeBg, badgeBorder }) => (
              <div
                key={title}
                className="rounded-3xl p-7 flex gap-5 transition-all hover:-translate-y-0.5 relative"
                style={{
                  background: "#F7FAFC",
                  border: "1.5px solid #E5EAF2",
                  boxShadow: "0 2px 16px rgba(15,23,42,0.04)",
                }}
              >
                {badge && (
                  <span
                    className="absolute top-5 right-5 text-[10px] font-bold px-2.5 py-1 rounded-full"
                    style={{ background: badgeBg, color: badgeColor, border: `1px solid ${badgeBorder}` }}
                  >
                    {badge}
                  </span>
                )}
                <div className="shrink-0 mt-0.5">
                  <Image
                    src={imgSrc}
                    alt={title}
                    width={52}
                    height={52}
                    className="object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold mb-2 leading-snug" style={{ color: "#111827" }}>{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS / SMART MARKETING ──────────────────────────────────────────── */}
      <section className="py-24 lg:py-28 px-6" style={{ background: "white" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left */}
            <div>
              <p className="text-sm font-semibold mb-3" style={{ color: "#C93434" }}>Why Choose Us</p>
              <h2
                className="font-black leading-tight mb-5"
                style={{ fontSize: "clamp(1.8rem, 4vw, 2.75rem)", color: "#111827" }}
              >
                The Power of Smart Marketing
              </h2>
              <p className="text-base leading-relaxed mb-8" style={{ color: "#4B5563" }}>
                WorldDigital.ai replaces the complexity of agency work, platform management, and content
                production with a single AI-powered system that never stops optimizing.
              </p>
              <ul className="space-y-4">
                {[
                  { title: "Zero agency markup", desc: "Keep the budget for your ads, not overhead." },
                  { title: "Platform expertise built in", desc: "Google, Meta, and Snapchat best practices are baked into every campaign." },
                  { title: "AI that learns your brand", desc: "Every campaign gets smarter over time based on your performance data." },
                  { title: "No contracts required", desc: "Start, pause, or cancel any time — no lock-in." },
                ].map(({ title, desc }) => (
                  <li key={title} className="flex items-start gap-3">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: "#FEF2F2" }}
                    >
                      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                        <path d="M2.5 6l2.5 2.5 4.5-5" stroke="#C93434" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{title}</p>
                      <p className="text-sm" style={{ color: "#6B7280" }}>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — stats ring */}
            <div className="flex flex-col items-center">
              {/* Accuracy ring */}
              <div className="relative mb-8">
                <div
                  className="w-48 h-48 rounded-full flex flex-col items-center justify-center"
                  style={{
                    background: "white",
                    border: "8px solid #FEF2F2",
                    boxShadow: "0 0 0 4px #FECACA, 0 16px 48px rgba(201,52,52,0.14)",
                  }}
                >
                  <svg
                    className="absolute inset-0 w-full h-full -rotate-90"
                    viewBox="0 0 200 200"
                    style={{ transform: "rotate(-90deg)" }}
                  >
                    <circle cx="100" cy="100" r="88" fill="none" stroke="#F3F4F6" strokeWidth="8" />
                    <circle
                      cx="100" cy="100" r="88" fill="none"
                      stroke="url(#accGrad)" strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 88 * 0.99} ${2 * Math.PI * 88}`}
                    />
                    <defs>
                      <linearGradient id="accGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#C93434" />
                        <stop offset="100%" stopColor="#1D7FE8" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <p className="text-5xl font-black" style={{ color: "#111827" }}>99%</p>
                  <p className="text-xs font-semibold" style={{ color: "#9CA3AF" }}>Accuracy</p>
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                {stats.map(({ value, label }) => (
                  <div
                    key={label}
                    className="rounded-2xl p-5 text-center"
                    style={{ background: "#F7FAFC", border: "1px solid #E5EAF2" }}
                  >
                    <p className="text-3xl font-black mb-1" style={{ color: "#111827" }}>{value}</p>
                    <p className="text-xs" style={{ color: "#6B7280" }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────────── */}
      <section
        className="py-24 px-6"
        style={{ background: "linear-gradient(135deg, #0F172A 0%, #1a2a4a 100%)" }}
      >
        <div className="max-w-2xl mx-auto text-center relative">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at center, rgba(29,127,232,0.12) 0%, transparent 65%)" }}
          />
          <div className="relative z-10">
            <p className="text-sm font-semibold mb-4" style={{ color: "#60A5FA" }}>Get Started</p>
            <h2
              className="font-black leading-tight mb-5 text-white"
              style={{ fontSize: "clamp(1.9rem, 4vw, 2.75rem)" }}
            >
              Launch your first campaign today.
            </h2>
            <p className="text-base leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.6)" }}>
              Single-channel plans start at $350/month. Omnichannel coverage is $700/month. No
              contracts, no setup fees, no agency markup.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/subscribe"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-all hover:opacity-90 active:scale-[0.98]"
                style={{ background: "#C93434", boxShadow: "0 8px 28px rgba(201,52,52,0.35)" }}
              >
                View Plans &amp; Pricing
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/help"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold transition-all"
                style={{
                  color: "rgba(255,255,255,0.85)",
                  border: "1.5px solid rgba(255,255,255,0.18)",
                  background: "rgba(255,255,255,0.06)",
                }}
              >
                Have Questions?
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
