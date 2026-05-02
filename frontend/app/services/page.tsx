import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Services — worlddigital.ai",
  description: "AI-powered marketing across Google, Meta, and Snapchat. Smart engagement, automated visual design, ad campaigns, content generation, analytics, and Auto SEO.",
};

const capabilities = [
  {
    imgSrc: "/icons/icon-search-gear2.png",
    title: "Smart Customer Engagement",
    desc: "Enhance customer interactions with instant, tailored responses powered by advanced AI solutions.",
  },
  {
    imgSrc: "/icons/icon-lightbulb.png",
    title: "Automated Visual Designs",
    desc: "Generate branded, eye-catching visuals automatically for your marketing campaigns.",
  },
  {
    imgSrc: "/icons/icon-megaphone.png",
    title: "Automated Ad Campaigns",
    desc: "Effortlessly launch, manage, and optimize ads across Google and Meta platforms.",
  },
  {
    imgSrc: "/icons/icon-content.png",
    title: "Automated Content Generation",
    desc: "Create captivating, on-brand content and captions with AI-driven automation tools.",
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
  },
];

export default function ServicesPage() {
  return (
    <main
      style={{
        background: "linear-gradient(180deg, #FFE4DC 0%, #FFF5F3 30%, #EEF9FF 70%, #DAEEFF 100%)",
        minHeight: "100vh",
      }}
    >
      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-16 px-6 text-center overflow-hidden">
        {/* Decorative blobs */}
        <div
          className="absolute top-8 right-12 w-24 h-24 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(193,58,42,0.30) 0%, transparent 70%)", filter: "blur(4px)" }}
        />
        <div
          className="absolute bottom-0 left-10 w-16 h-16 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(66,133,199,0.45) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-sm font-semibold mb-4" style={{ color: "#C13A2A" }}>
            Intelligence Meets Growth
          </p>
          <h1
            className="font-black leading-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "#111827" }}
          >
            Services
          </h1>
          <p className="text-base sm:text-lg leading-relaxed" style={{ color: "#4B5563", maxWidth: 660, margin: "0 auto" }}>
            Transform your marketing with AI precision. From automated campaigns to performance optimization,
            we provide end-to-end services that make your brand stand out and succeed effortlessly.
          </p>
        </div>
      </section>

      {/* ── WHAT WE OFFER ───────────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-sm font-semibold mb-3" style={{ color: "#C13A2A" }}>Our Services</p>
            <h2
              className="font-black leading-tight mb-5"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.75rem)", color: "#111827" }}
            >
              What We Offer
            </h2>
            <p className="text-base leading-relaxed mb-3" style={{ color: "#4B5563" }}>
              Elevate your brand with AI-driven precision. Select your ideal package, and our intelligent
              platform crafts, optimizes, and launches flawless campaigns tailored to your business. Sit
              back and track your brand&apos;s growth in real-time.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>
              WorldDigital.ai offers a comprehensive suite of AI-powered marketing services designed
              specifically for small and medium businesses. Our platform automates the entire marketing
              workflow from creative design to campaign optimization, helping you reach more customers
              while spending less time on manual tasks. Experience professional-grade marketing automation
              that was previously only available to large enterprises.
            </p>
          </div>

          {/* 4-col capability cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {capabilities.slice(0, 4).map(({ imgSrc, title, desc, badge }) => (
              <div
                key={title}
                className="feature-card relative flex flex-col"
              >
                {badge && (
                  <span
                    className="absolute top-4 right-4 text-[9px] font-bold px-2 py-0.5 rounded-full"
                    style={{ background: "#ECFDF5", color: "#059669", border: "1px solid #BBF7D0" }}
                  >
                    {badge}
                  </span>
                )}
                <Image src={imgSrc} alt={title} width={44} height={44} className="object-contain mb-4" />
                <h3 className="font-bold text-sm mb-2" style={{ color: "#111827" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>{desc}</p>
              </div>
            ))}
          </div>

          {/* Remaining capability cards */}
          <div className="grid sm:grid-cols-3 gap-5 mb-10">
            {capabilities.slice(4).map(({ imgSrc, title, desc, badge }) => (
              <div
                key={title}
                className="feature-card relative flex flex-col"
              >
                {badge && (
                  <span
                    className="absolute top-4 right-4 text-[9px] font-bold px-2 py-0.5 rounded-full"
                    style={{ background: "#ECFDF5", color: "#059669", border: "1px solid #BBF7D0" }}
                  >
                    {badge}
                  </span>
                )}
                <Image src={imgSrc} alt={title} width={44} height={44} className="object-contain mb-4" />
                <h3 className="font-bold text-sm mb-2" style={{ color: "#111827" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>{desc}</p>
              </div>
            ))}
          </div>

          {/* CTA button */}
          <div className="text-center">
            <Link
              href="/subscribe"
              className="btn-gradient px-10 py-4 text-base"
            >
              Subscribe Now
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY WORLDDIGITAL ─────────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold mb-3" style={{ color: "#C13A2A" }}>Why Choose Us</p>
            <h2
              className="font-black"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "#111827" }}
            >
              The Power of Smart Marketing
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { title: "Zero agency markup", desc: "Keep your entire budget for ads — not overhead." },
              { title: "AI learns your brand", desc: "Every campaign gets smarter over time based on your performance data." },
              { title: "Platform expertise built in", desc: "Google, Meta, and Snapchat best practices are baked into every campaign." },
              { title: "No contracts required", desc: "Start, pause, or cancel any time — no lock-in, no penalties." },
            ].map(({ title, desc }) => (
              <div key={title} className="card flex items-start gap-4">
                <div
                  className="w-8 h-8 rounded-xl shrink-0 flex items-center justify-center"
                  style={{ background: "rgba(193,58,42,0.1)" }}
                >
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8l3 3 7-7" stroke="#C13A2A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-sm mb-1" style={{ color: "#111827" }}>{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ───────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <h2
            className="font-black mb-5"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)", color: "#111827" }}
          >
            Launch your first campaign today.
          </h2>
          <p className="text-base mb-8" style={{ color: "#4B5563" }}>
            Single-channel plans start at $350/month. Omnichannel is $700/month. No contracts, no setup fees.
          </p>
          <Link
            href="/subscribe"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-all hover:opacity-90"
            style={{ background: "#C13A2A", boxShadow: "0 8px 24px rgba(193,58,42,0.3)" }}
          >
            View Plans &amp; Pricing
          </Link>
        </div>
      </section>
    </main>
  );
}
