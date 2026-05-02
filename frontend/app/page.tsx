import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PremiumHeroSection } from "@/components/home/PremiumHeroSection";

export const metadata: Metadata = {
  title: "worlddigital.ai — AI-Powered Marketing for Growing Businesses",
  description:
    "Launch high-performing ad campaigns in minutes. AI-powered marketing automation for Google, Meta, and Snapchat — built for small and medium businesses.",
};

const valueProps = [
  {
    title: "AI-Driven, Always-On",
    desc: "Our platform learns your brand, generates creative, and optimizes campaigns 24/7 — no manual setup required.",
  },
  {
    title: "End-to-End Automation",
    desc: "From logo upload to live campaign in minutes. Skip the agencies, the briefs, and the back-and-forth.",
  },
  {
    title: "Built for SMBs",
    desc: "Enterprise-grade marketing tools at a fraction of the cost. Designed for business owners, not marketers.",
  },
];

const offerings = [
  {
    iconSrc: "/icons/icon-search-gear2.png",
    title: "Smart Customer Engagement",
    desc: "Tailored AI responses that turn visitors into customers across every channel.",
  },
  {
    iconSrc: "/icons/icon-lightbulb.png",
    title: "Automated Visual Designs",
    desc: "On-brand creative for ads, social, and stories — generated automatically.",
  },
  {
    iconSrc: "/icons/icon-megaphone.png",
    title: "Automated Ad Campaigns",
    desc: "Launch and optimize ads on Google, Meta, and Snapchat without lifting a finger.",
  },
  {
    iconSrc: "/icons/icon-content.png",
    title: "Content Generation",
    desc: "Captions, copy, and content concepts crafted by AI that knows your voice.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1 ── HERO */}
      <PremiumHeroSection />

      {/* 2 ── ABOUT / VALUE PROPOSITION */}
      <section
        className="relative py-24 px-6 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #FFD9CC 0%, #FFF0EA 35%, #EEF6FF 100%)" }}
      >
        <div
          className="absolute pointer-events-none"
          style={{
            top: "10%", right: "-8%", width: 300, height: 300, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(66,133,199,0.18) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: "5%", left: "-6%", width: 260, height: 260, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(193,58,42,0.15) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <div className="relative max-w-5xl mx-auto text-center">
          <p className="text-sm font-semibold mb-4" style={{ color: "#C13A2A" }}>Why WorldDigital.ai</p>
          <h2
            className="font-black leading-tight mb-5"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", color: "#111827" }}
          >
            Smarter Marketing, Effortless Growth
          </h2>
          <p className="text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-14" style={{ color: "#4B5563" }}>
            We combine innovation and intelligence to help brands grow effortlessly. Our mission is to simplify
            digital marketing with AI-driven solutions that adapt to your goals and deliver real results.
          </p>

          <div className="grid sm:grid-cols-3 gap-6">
            {valueProps.map(({ title, desc }) => (
              <div key={title} className="feature-card text-left">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: "linear-gradient(135deg, rgba(66,133,199,0.15), rgba(193,58,42,0.12))",
                  }}
                >
                  <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
                    <path d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" fill="#C13A2A" />
                  </svg>
                </div>
                <h3 className="font-bold mb-2" style={{ color: "#111827" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 ── WHAT WE OFFER */}
      <section
        className="relative py-24 px-6 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #EEF6FF 0%, #DAEEFF 100%)" }}
      >
        <div
          className="absolute pointer-events-none"
          style={{
            top: "20%", left: "-8%", width: 300, height: 300, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <div className="relative max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold mb-4" style={{ color: "#C13A2A" }}>What We Offer</p>
            <h2
              className="font-black leading-tight mb-5"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", color: "#111827" }}
            >
              Everything You Need to Win Online
            </h2>
            <p className="text-base sm:text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: "#4B5563" }}>
              A complete AI-powered marketing suite that replaces your agency, design team, and ads manager.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {offerings.map(({ iconSrc, title, desc }) => (
              <div key={title} className="feature-card flex flex-col">
                <Image src={iconSrc} alt={title} width={44} height={44} className="object-contain mb-4" />
                <h3 className="font-bold text-sm mb-2" style={{ color: "#111827" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>{desc}</p>
              </div>
            ))}
          </div>

          {/* Sub-CTA to services page */}
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold transition-colors hover:opacity-70"
              style={{ color: "#C13A2A" }}
            >
              See all services
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 4 ── EXPLORE PACKAGES CTA */}
      <section
        className="relative py-24 px-6 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #DAEEFF 0%, #EEF6FF 50%, #FFE4DC 100%)" }}
      >
        {/* Soft blobs */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "-10%", left: "20%", width: 360, height: 360, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(66,133,199,0.2) 0%, transparent 65%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: "-15%", right: "10%", width: 320, height: 320, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(193,58,42,0.2) 0%, transparent 65%)",
            filter: "blur(60px)",
          }}
        />

        <div className="relative max-w-3xl mx-auto text-center">
          <p className="text-sm font-semibold mb-4" style={{ color: "#C13A2A" }}>Get Started</p>
          <h2
            className="font-black leading-tight mb-5"
            style={{ fontSize: "clamp(2.25rem, 5vw, 3.25rem)", color: "#111827" }}
          >
            Explore Our Packages
          </h2>
          <p className="text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-10" style={{ color: "#4B5563" }}>
            Discover AI-powered marketing solutions tailored for every business.
          </p>

          <Link
            href="/subscribe"
            className="inline-flex items-center gap-2 px-12 py-4 rounded-full text-base font-bold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 active:scale-[0.98]"
            style={{
              background: "linear-gradient(to right, #4285C7, #C13A2A)",
              boxShadow: "0 10px 32px rgba(193,58,42,0.3)",
            }}
          >
            Explore Packages
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
