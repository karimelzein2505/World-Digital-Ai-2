"use client";

import Link from "next/link";
import { PlatformIcon } from "@/components/PlatformIcon";

const campaigns = [
  { platform: "google" as const, name: "Summer Sale — Search", impressions: "8.4K", ctr: "3.2%", change: 18, color: "#1D7FE8" },
  { platform: "meta" as const, name: "Brand Awareness — Feed", impressions: "12.1K", ctr: "2.8%", change: 24, color: "#0866FF" },
  { platform: "snapchat" as const, name: "Gen Z Launch — Stories", impressions: "5.7K", ctr: "4.1%", change: 31, color: "#FFFC00" },
];

function ProductMockup() {
  return (
    <div className="relative w-full max-w-[540px] select-none">
      {/* Main dashboard card */}
      <div
        className="rounded-3xl p-6 relative z-10"
        style={{
          background: "white",
          boxShadow: "0 32px 80px rgba(15,23,42,0.14), 0 0 0 1px rgba(15,23,42,0.04)",
        }}
      >
        {/* Dashboard header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Campaign Overview</p>
            <p className="text-base font-bold text-gray-900">Active Campaigns</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span
              className="text-xs font-bold px-3 py-1 rounded-full"
              style={{ background: "#ECFDF5", color: "#059669" }}
            >
              3 Live
            </span>
          </div>
        </div>

        {/* Campaigns */}
        <div className="space-y-3 mb-5">
          {campaigns.map((c, i) => (
            <div
              key={c.name}
              className="flex items-center justify-between p-3 rounded-2xl transition-all"
              style={{ background: i === 0 ? "#F0F7FF" : "#F9FAFB" }}
            >
              <div className="flex items-center gap-3">
                <PlatformIcon platform={c.platform} size={32} rounded="rounded-xl" />
                <div>
                  <p className="text-sm font-semibold text-gray-800 leading-tight">{c.name}</p>
                  <p className="text-xs text-gray-400">CTR {c.ctr}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900">{c.impressions}</p>
                <p className="text-xs font-semibold" style={{ color: "#059669" }}>+{c.change}%</p>
              </div>
            </div>
          ))}
        </div>

        {/* Analytics row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Impressions", value: "26.2K", sub: "+22% vs last wk" },
            { label: "Clicks", value: "834", sub: "+17% vs last wk" },
            { label: "Avg CTR", value: "3.3%", sub: "+0.8 pts" },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-2xl p-3 text-center"
              style={{ background: "#F7FAFC", border: "1px solid #E5EAF2" }}
            >
              <p className="text-base font-black text-gray-900">{m.value}</p>
              <p className="text-[10px] font-medium text-gray-400">{m.label}</p>
              <p className="text-[10px] font-semibold mt-0.5" style={{ color: "#059669" }}>{m.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Floating AI generation card */}
      <div
        className="absolute -top-4 -right-4 lg:-right-8 rounded-2xl p-4 z-20"
        style={{
          background: "white",
          boxShadow: "0 16px 48px rgba(15,23,42,0.14), 0 0 0 1px rgba(15,23,42,0.04)",
          width: 200,
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,#1D7FE8,#C93434)" }}>
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-800">AI Generating</p>
            <p className="text-[10px] text-gray-400">5 ad visuals...</p>
          </div>
        </div>
        <div className="space-y-2">
          {[78, 45, 92].map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="flex-1 h-2 rounded-full" style={{ background: "#F0F4F8" }}>
                <div
                  className="h-2 rounded-full"
                  style={{
                    width: `${w}%`,
                    background: i === 0 ? "linear-gradient(to right,#1D7FE8,#C93434)" : i === 1 ? "#1D7FE8" : "#059669",
                  }}
                />
              </div>
              <span className="text-[10px] font-bold text-gray-500">{w}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating platform chip */}
      <div
        className="absolute -bottom-4 -left-4 lg:-left-8 rounded-2xl p-3 z-20 flex items-center gap-2"
        style={{
          background: "white",
          boxShadow: "0 12px 36px rgba(15,23,42,0.12), 0 0 0 1px rgba(15,23,42,0.04)",
        }}
      >
        <div className="flex items-center -space-x-1.5">
          {(["google", "meta", "snapchat"] as const).map((p) => (
            <div key={p} className="border-2 border-white rounded-xl" style={{ zIndex: 1 }}>
              <PlatformIcon platform={p} size={28} rounded="rounded-xl" />
            </div>
          ))}
        </div>
        <div>
          <p className="text-xs font-bold text-gray-800">3 Platforms</p>
          <p className="text-[10px] text-gray-400">Synced & Live</p>
        </div>
      </div>

      {/* Soft glow behind */}
      <div
        className="absolute inset-0 -z-10 scale-110 blur-3xl opacity-30 rounded-full"
        style={{ background: "linear-gradient(135deg,#BFDBFE,#FECACA)" }}
      />
    </div>
  );
}

export function PremiumHeroSection() {
  return (
    <section
      className="relative overflow-hidden pt-24 pb-20 lg:pt-32 lg:pb-28 px-6"
      style={{ background: "linear-gradient(160deg, #F7FAFC 0%, #EEF6FF 50%, #F7FAFC 100%)" }}
    >
      {/* Subtle grid bg */}
      <div
        className="absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage: "linear-gradient(#E5EAF2 1px, transparent 1px), linear-gradient(90deg, #E5EAF2 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div className="max-w-xl">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
              style={{ background: "#EEF6FF", color: "#1D7FE8", border: "1px solid #BFDBFE" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              AI-Powered Marketing Automation
            </div>

            <h1
              className="font-black leading-[1.06] tracking-tight mb-6"
              style={{ fontSize: "clamp(2.5rem, 5vw, 3.75rem)", color: "#111827" }}
            >
              Launch high-performing ad campaigns{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #1D7FE8, #C93434)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                in minutes, not weeks.
              </span>
            </h1>

            <p className="text-lg leading-relaxed mb-8" style={{ color: "#4B5563" }}>
              WorldDigital.ai helps growing businesses create ads, generate visuals, launch campaigns, and track performance across Google, Meta, and Snapchat — all from one simple dashboard.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Link
                href="/subscribe"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90 active:scale-[0.98] shadow-lg"
                style={{ background: "#C93434", boxShadow: "0 8px 24px rgba(201,52,52,0.3)" }}
              >
                Start Your First Campaign
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/subscribe"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold transition-all hover:bg-gray-50"
                style={{ color: "#374151", border: "1.5px solid #E5EAF2", background: "white" }}
              >
                View Plans
              </Link>
            </div>

            <p className="text-sm" style={{ color: "#9CA3AF" }}>
              No marketing team required. No long contracts. Starting at{" "}
              <span className="font-semibold" style={{ color: "#374151" }}>$350/month.</span>
            </p>
          </div>

          {/* Right — product mockup */}
          <div className="hidden lg:flex justify-end">
            <ProductMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
