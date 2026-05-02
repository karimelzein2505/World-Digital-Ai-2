"use client";

import Link from "next/link";
import Image from "next/image";
import { PlatformIcon } from "@/components/PlatformIcon";
import { DashboardShowcase } from "@/components/home/DashboardShowcase";

const pricingChips = [
  { platform: "snapchat" as const, label: "Snapchat", price: "$350/mo" },
  { platform: "meta" as const,     label: "Meta",     price: "$350/mo" },
  { platform: "google" as const,   label: "Google",   price: "$350/mo" },
];

export function PremiumHeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #A8DAFF 0%, #C8EEFF 20%, #EEF9FF 45%, #FFF0EA 75%, #FFD9CC 100%)",
        minHeight: "100svh",
        paddingTop: 80,
      }}
    >
      {/* ── Decorative blobs ────────────────────────────────────────────────── */}
      {/* Pink/red blob top-right */}
      <div
        className="absolute top-16 right-10 w-20 h-20 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(193,58,42,0.35) 0%, rgba(193,58,42,0.1) 60%, transparent 80%)", filter: "blur(2px)" }}
      />
      {/* Blue dot left middle */}
      <div
        className="absolute top-1/2 left-12 w-10 h-10 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(66,133,199,0.55) 0%, rgba(66,133,199,0.2) 60%, transparent 80%)", transform: "translateY(-50%)" }}
      />

      {/* ── Floating platform icons ─────────────────────────────────────────── */}
      {/* Snapchat — top left */}
      <div className="absolute top-28 left-[6vw] hidden sm:block pointer-events-none" style={{ transform: "rotate(-8deg)" }}>
        <PlatformIcon platform="snapchat" size={56} rounded="rounded-2xl" />
      </div>
      {/* Instagram — bottom left */}
      <div className="absolute bottom-32 left-[5vw] hidden sm:block pointer-events-none" style={{ transform: "rotate(6deg)" }}>
        <PlatformIcon platform="instagram" size={56} rounded="rounded-2xl" />
      </div>
      {/* Facebook — right middle */}
      <div className="absolute top-1/2 right-[7vw] hidden lg:block pointer-events-none" style={{ transform: "translateY(-80px) rotate(5deg)" }}>
        <PlatformIcon platform="facebook" size={60} rounded="rounded-2xl" />
      </div>
      {/* Google — right lower */}
      <div className="absolute top-1/2 right-[6vw] hidden lg:block pointer-events-none" style={{ transform: "translateY(40px) rotate(-4deg)" }}>
        <PlatformIcon platform="google" size={56} rounded="rounded-2xl" />
      </div>

      {/* ── Hero text ───────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-16 pb-10 text-center">
        {/* Red tagline */}
        <p
          className="text-sm font-semibold mb-5 tracking-wide"
          style={{ color: "#C13A2A" }}
        >
          Transform Your Business with AI-Driven Marketing
        </p>

        {/* Main headline */}
        <h1
          className="font-black leading-tight mb-7"
          style={{
            fontSize: "clamp(2.2rem, 5.5vw, 3.75rem)",
            color: "#111827",
            letterSpacing: "-0.02em",
          }}
        >
          Effortless Campaigns, Stunning Content, and Real Results All In One Platform
        </h1>

        {/* Body */}
        <p
          className="text-base sm:text-lg leading-relaxed mb-8 mx-auto"
          style={{ color: "#374151", maxWidth: 600 }}
        >
          Boost your brand in just 5 simple steps. Provide your logo, business category,
          subcategory, website URL, and physical location, and our AI-driven platform will
          craft and launch tailored marketing campaigns. Relax and watch your business grow
          effortlessly.
        </p>

        {/* Platform pricing chips */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {pricingChips.map(({ platform, label, price }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1.5 px-5 py-3 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.75)",
                border: "1px solid rgba(255,255,255,0.9)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              <PlatformIcon platform={platform} size={32} rounded="rounded-xl" />
              <span className="text-[10px] font-bold text-gray-500">{price}</span>
            </div>
          ))}
          {/* Omnichannel chip */}
          <div
            className="flex flex-col items-center gap-1.5 px-5 py-3 rounded-2xl"
            style={{
              background: "rgba(255,255,255,0.75)",
              border: "1px solid rgba(255,255,255,0.9)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            }}
          >
            <div className="flex -space-x-1.5">
              {(["google", "meta", "snapchat"] as const).map((p) => (
                <div key={p} className="rounded-lg overflow-hidden border border-white" style={{ width: 20, height: 20 }}>
                  <PlatformIcon platform={p} size={20} rounded="rounded-none" />
                </div>
              ))}
            </div>
            <span className="text-[10px] font-bold text-gray-500">$700/mo</span>
          </div>
        </div>

        {/* CTA */}
        <Link
          href="/subscribe"
          className="inline-flex items-center justify-center px-10 py-4 rounded-full text-base font-bold text-white transition-all hover:opacity-90 active:scale-[0.98]"
          style={{
            background: "#C13A2A",
            boxShadow: "0 8px 28px rgba(193,58,42,0.35)",
          }}
        >
          Subscribe Now
        </Link>
      </div>

      {/* ── Dashboard carousel ───────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 pb-16">
        <DashboardShowcase />
      </div>
    </section>
  );
}
