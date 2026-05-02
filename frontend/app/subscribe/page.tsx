"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import { PlatformIcon } from "@/components/PlatformIcon";

const yearlyPlanMap: Record<string, string> = {
  "snapchat-monthly":    "snapchat-yearly",
  "meta-monthly":        "meta-yearly",
  "google-monthly":      "google-yearly",
  "all-monthly":         "all-yearly",
  "auto-seo-monthly":    "auto-seo-yearly",
};

const plans = [
  {
    id: "snapchat-monthly",
    platform: "snapchat" as const,
    name: "Snapchat",
    displayMonthly: 350,
    displayYearly: 4200,
    features: [
      "AI-Generated Ad Creatives",
      "Story & Snap Ad Formats",
      "Gen Z Audience Targeting",
      "Swipe-Up CTA Optimization",
      "Performance Analytics",
      "24/7 Campaign Monitoring",
    ],
  },
  {
    id: "meta-monthly",
    platform: "meta" as const,
    name: "Meta",
    displayMonthly: 350,
    displayYearly: 4200,
    features: [
      "Facebook & Instagram Campaigns",
      "AI Ad Copy & Creative",
      "Lookalike Audience Targeting",
      "Retargeting & Remarketing",
      "A/B Testing Automation",
      "Performance Analytics",
      "24/7 Campaign Monitoring",
    ],
  },
  {
    id: "google-monthly",
    platform: "google" as const,
    name: "Google",
    displayMonthly: 350,
    displayYearly: 4200,
    features: [
      "Search & Display Campaigns",
      "AI Keyword Strategy",
      "Smart Bid Optimization",
      "Performance Max Campaigns",
      "Ad Copy Generation",
      "Performance Analytics",
      "24/7 Campaign Monitoring",
    ],
  },
  {
    id: "all-monthly",
    platform: null,
    name: "Google + Meta + Snapchat",
    displayMonthly: 700,
    displayYearly: 8400,
    badge: "Most Popular",
    features: [
      "All Single-Channel Features",
      "Omnichannel Attribution",
      "Cross-Platform Optimization",
      "Priority Account Manager",
      "Unified Analytics Dashboard",
      "Advanced Audience Insights",
      "Dedicated 24/7 Support",
    ],
  },
];

const STANDARD_FEATURES = [
  "AI-Powered Content Creation",
  "Smart Ad Design Automation",
  "Data-Driven Campaign Analytics",
  "Real-Time Optimization",
  "Dedicated 24/7 Support",
];

export default function SubscribePage() {
  const { user } = useAuth();
  const [isYearly, setIsYearly] = useState(false);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [enterpriseOpen, setEnterpriseOpen] = useState(false);
  const [enterpriseForm, setEnterpriseForm] = useState({
    company: "", name: "", email: "", phone: "", budget: "", platforms: "", message: "",
  });
  const [enterpriseSent, setEnterpriseSent] = useState(false);
  const [enterpriseLoading, setEnterpriseLoading] = useState(false);
  const [enterpriseError, setEnterpriseError] = useState<string | null>(null);

  const handleChoosePlan = async (monthlyPlanId: string) => {
    if (!user) {
      window.location.href = `/signup?next=/subscribe`;
      return;
    }
    const actualPlan = isYearly && yearlyPlanMap[monthlyPlanId]
      ? yearlyPlanMap[monthlyPlanId]
      : monthlyPlanId;
    setLoadingPlan(monthlyPlanId);
    setCheckoutError(null);
    const res = await api.stripe.checkout(actualPlan);
    if (res.ok && res.data.url) {
      window.location.href = res.data.url;
    } else {
      setCheckoutError(res.error || "Could not start checkout. Please try again.");
      setLoadingPlan(null);
    }
  };

  const handleEnterpriseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnterpriseLoading(true);
    setEnterpriseError(null);
    try {
      const res = await fetch("/api/v1/enterprise/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enterpriseForm),
      });
      if (res.ok) {
        setEnterpriseSent(true);
      } else {
        setEnterpriseError("Failed to send. Please email us at hello@worlddigital.ai");
      }
    } catch {
      setEnterpriseError("Network error. Please email us at hello@worlddigital.ai");
    } finally {
      setEnterpriseLoading(false);
    }
  };

  return (
    <main
      style={{
        background: "linear-gradient(180deg, #FFE4DC 0%, #FFF5F3 30%, #EEF9FF 70%, #DAEEFF 100%)",
        minHeight: "100vh",
      }}
    >
      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-12 px-6 text-center overflow-hidden">
        <div
          className="absolute top-8 right-12 w-24 h-24 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(193,58,42,0.30) 0%, transparent 70%)", filter: "blur(4px)" }}
        />
        <div
          className="absolute bottom-0 left-10 w-16 h-16 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(66,133,199,0.45) 0%, transparent 70%)" }}
        />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-sm font-semibold mb-4" style={{ color: "#C13A2A" }}>Special Offer</p>
          <h1
            className="font-black leading-tight mb-4"
            style={{ fontSize: "clamp(2.5rem, 6vw, 3.75rem)", color: "#111827" }}
          >
            Our Plans &amp; Packages
          </h1>
          <p className="text-base sm:text-lg mb-8" style={{ color: "#4B5563" }}>
            Unlock exclusive deals on AI-driven marketing solutions for every channel.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full" style={{ background: "rgba(0,0,0,0.06)" }}>
            <button
              onClick={() => setIsYearly(false)}
              className="px-6 py-2.5 rounded-full text-sm font-bold transition-all"
              style={!isYearly ? { background: "#C13A2A", color: "white" } : { color: "#6B7280" }}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className="px-6 py-2.5 rounded-full text-sm font-bold transition-all"
              style={isYearly ? { background: "#C13A2A", color: "white" } : { color: "#6B7280" }}
            >
              Yearly{" "}
              <span
                className="ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                style={{
                  background: isYearly ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.08)",
                  color: isYearly ? "white" : "#6B7280",
                }}
              >
                Save 20%
              </span>
            </button>
          </div>

          {checkoutError && (
            <div className="mt-5 max-w-md mx-auto px-4 py-3 rounded-xl text-sm text-red-700 border border-red-200 bg-red-50">
              {checkoutError}
            </div>
          )}
        </div>
      </section>

      {/* ── 4-COLUMN PLAN CARDS ─────────────────────────────────────────────── */}
      <section className="py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {plans.map(({ id, platform, name, displayMonthly, displayYearly, features, badge }) => {
              const isLoading = loadingPlan === id;
              const isOmni = id === "all-monthly";

              return (
                <div
                  key={id}
                  className="rounded-2xl p-6 flex flex-col relative"
                  style={{
                    background: "white",
                    border: isOmni ? "2px solid #C13A2A" : "1px solid rgba(0,0,0,0.08)",
                    boxShadow: isOmni
                      ? "0 4px 24px rgba(193,58,42,0.12)"
                      : "0 2px 16px rgba(0,0,0,0.06)",
                  }}
                >
                  {badge && (
                    <span
                      className="absolute top-4 right-4 text-[9px] font-bold px-2 py-0.5 rounded-full text-white"
                      style={{ background: "#C13A2A" }}
                    >
                      {badge}
                    </span>
                  )}

                  {/* Icon */}
                  <div className="mb-4">
                    {platform ? (
                      <PlatformIcon platform={platform} size={44} rounded="rounded-xl" />
                    ) : (
                      <div className="flex -space-x-2">
                        {(["google", "meta", "snapchat"] as const).map((p) => (
                          <div key={p} className="rounded-xl border-2 border-white" style={{ zIndex: 1 }}>
                            <PlatformIcon platform={p} size={32} rounded="rounded-lg" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Name */}
                  <h2 className="font-black text-sm mb-1" style={{ color: "#111827" }}>{name}</h2>

                  {/* Price */}
                  <p className="font-black mb-1" style={{ fontSize: "clamp(1.6rem, 3vw, 2rem)", color: "#111827" }}>
                    ${isYearly ? displayYearly.toLocaleString() : displayMonthly}
                    <span className="text-xs font-normal ml-1" style={{ color: "#9CA3AF" }}>
                      /{isYearly ? "year" : "month"}
                    </span>
                  </p>

                  {isYearly && (
                    <p className="text-[10px] font-semibold mb-3" style={{ color: "#059669" }}>
                      Save 20% vs monthly
                    </p>
                  )}

                  <div className="h-px mb-4" style={{ background: "#F0F0F0" }} />

                  {/* Features */}
                  <ul className="space-y-2 mb-6 flex-1">
                    {features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-xs" style={{ color: "#6B7280" }}>
                        <svg className="w-3.5 h-3.5 shrink-0 mt-0.5" viewBox="0 0 14 14" fill="none">
                          <circle cx="7" cy="7" r="6" fill={isOmni ? "rgba(193,58,42,0.1)" : "rgba(66,133,199,0.1)"} />
                          <path d="M4 7l2 2 4-4" stroke={isOmni ? "#C13A2A" : "#4285C7"} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleChoosePlan(id)}
                    disabled={!!loadingPlan}
                    className="w-full py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
                  >
                    {isLoading ? "Loading…" : "Choose Plan"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── AUTO SEO ADD-ON ─────────────────────────────────────────────────── */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-center mb-8" style={{ color: "#9CA3AF" }}>
            Add-On Service
          </p>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}
          >
            <div className="grid lg:grid-cols-2">
              <div className="p-8">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: "rgba(16,185,129,0.1)" }}>🔍</div>
                  <span className="text-[10px] font-bold px-3 py-1 rounded-full text-white" style={{ background: "#10B981" }}>New</span>
                </div>
                <h2 className="text-2xl font-black mb-1" style={{ color: "#111827" }}>Auto SEO</h2>
                <p className="text-sm mb-4" style={{ color: "#9CA3AF" }}>Rank on Google, ChatGPT &amp; AI Search</p>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "#4B5563" }}>
                  Dominate organic search across Google, ChatGPT, Perplexity, and AI-powered search engines.
                  AI-generated SEO content, keyword optimization, and visibility tracking — all automated.
                </p>
                <div className="mb-6">
                  <span className="text-3xl font-black" style={{ color: "#111827" }}>
                    ${isYearly ? "990" : "99"}
                  </span>
                  <span className="text-sm ml-1" style={{ color: "#9CA3AF" }}>/{isYearly ? "year" : "month"}</span>
                </div>
                <button
                  onClick={() => handleChoosePlan("auto-seo-monthly")}
                  disabled={!!loadingPlan}
                  className="py-3.5 px-8 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
                  style={{ background: "linear-gradient(to right, #10B981, #059669)" }}
                >
                  {loadingPlan === "auto-seo-monthly" ? "Loading…" : "Add Auto SEO →"}
                </button>
              </div>
              <div className="p-6 flex flex-col justify-center" style={{ background: "#0F172A" }}>
                <p className="text-xs font-semibold mb-4" style={{ color: "#6B7280" }}>SEO Performance Preview</p>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[
                    { label: "Organic Traffic", value: "+142%", color: "#10B981" },
                    { label: "Keyword Rankings", value: "Top 10", color: "#60A5FA" },
                    { label: "AI Search Visibility", value: "ChatGPT ✓", color: "#A78BFA" },
                    { label: "Backlinks", value: "+38 this mo", color: "#FBBF24" },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.05)" }}>
                      <p className="text-[9px] uppercase tracking-wider mb-1" style={{ color: "#6B7280" }}>{label}</p>
                      <p className="text-sm font-black" style={{ color }}>{value}</p>
                    </div>
                  ))}
                </div>
                <ul className="space-y-2">
                  {["AI SEO Content Generation", "Google Search Rankings", "ChatGPT & Perplexity Visibility", "Keyword Research & Tracking", "Monthly SEO Report"].map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs" style={{ color: "#9CA3AF" }}>
                      <svg className="w-3 h-3 shrink-0" viewBox="0 0 12 12" fill="none">
                        <circle cx="6" cy="6" r="5" fill="rgba(16,185,129,0.15)" />
                        <path d="M3.5 6l2 2 3-3" stroke="#10B981" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ENTERPRISE ──────────────────────────────────────────────────────── */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div
            className="rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #0F172A, #1a2a4a)", border: "1px solid rgba(66,133,199,0.2)" }}
          >
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #4285C7, transparent 70%)" }} />
            </div>
            <div className="relative z-10">
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#93C5FD" }}>Enterprise</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 mb-3">Custom Package for Enterprise</h2>
              <p className="text-base mb-8 max-w-xl mx-auto" style={{ color: "#9CA3AF" }}>
                Large ad budgets, multiple locations, custom integrations, dedicated account management.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
                {["Custom Ad Budget", "Dedicated Account Manager", "Custom Integrations", "SLA & Priority Support"].map(f => (
                  <div key={f} className="flex items-center gap-2 text-sm" style={{ color: "#D1D5DB" }}>
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7" fill="rgba(96,165,250,0.15)" />
                      <path d="M5 8l2 2 4-4" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </div>
                ))}
              </div>
              <button
                onClick={() => setEnterpriseOpen(true)}
                className="inline-flex items-center gap-2 py-4 px-10 rounded-full font-bold text-white text-base transition-all hover:opacity-90"
                style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
              >
                Contact Sales
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── ENTERPRISE MODAL ────────────────────────────────────────────────── */}
      {enterpriseOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
        >
          <div
            className="w-full max-w-lg rounded-2xl p-8 relative max-h-[90vh] overflow-y-auto"
            style={{ background: "white" }}
          >
            <button
              onClick={() => setEnterpriseOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              style={{ color: "#6B7280" }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {enterpriseSent ? (
              <div className="text-center py-10">
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "#ECFDF5" }}>
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-xl font-black mb-2" style={{ color: "#111827" }}>Message Sent!</h3>
                <p style={{ color: "#6B7280" }}>Our enterprise team will be in touch within 24 hours.</p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-black mb-1" style={{ color: "#111827" }}>Enterprise Inquiry</h2>
                <p className="text-sm mb-6" style={{ color: "#6B7280" }}>Tell us about your business and we&apos;ll get back to you within 24 hours.</p>
                {enterpriseError && (
                  <div className="mb-4 px-4 py-3 rounded-xl text-sm text-red-700 border border-red-200 bg-red-50">{enterpriseError}</div>
                )}
                <form onSubmit={handleEnterpriseSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Company</label>
                      <input required className="input-light" placeholder="Acme Corp" value={enterpriseForm.company} onChange={e => setEnterpriseForm({ ...enterpriseForm, company: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Your Name</label>
                      <input required className="input-light" placeholder="Jane Smith" value={enterpriseForm.name} onChange={e => setEnterpriseForm({ ...enterpriseForm, name: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Email</label>
                    <input required type="email" className="input-light" placeholder="jane@company.com" value={enterpriseForm.email} onChange={e => setEnterpriseForm({ ...enterpriseForm, email: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Phone</label>
                    <input type="tel" className="input-light" placeholder="+1 (555) 000-0000" value={enterpriseForm.phone} onChange={e => setEnterpriseForm({ ...enterpriseForm, phone: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Monthly Budget</label>
                      <input className="input-light" placeholder="e.g. $5,000–$10,000" value={enterpriseForm.budget} onChange={e => setEnterpriseForm({ ...enterpriseForm, budget: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Platforms</label>
                      <input className="input-light" placeholder="Google, Meta, Snapchat" value={enterpriseForm.platforms} onChange={e => setEnterpriseForm({ ...enterpriseForm, platforms: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Message</label>
                    <textarea required className="input-light resize-none" rows={4} placeholder="Tell us about your marketing goals..." value={enterpriseForm.message} onChange={e => setEnterpriseForm({ ...enterpriseForm, message: e.target.value })} />
                  </div>
                  <button
                    type="submit"
                    disabled={enterpriseLoading}
                    className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
                  >
                    {enterpriseLoading ? "Sending…" : "Send Inquiry"}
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
