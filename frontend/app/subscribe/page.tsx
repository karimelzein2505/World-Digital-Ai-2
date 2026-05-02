"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import { PlatformIcon } from "@/components/PlatformIcon";

// ─── Plan definitions ──────────────────────────────────────────────────────────
const singlePlans = [
  {
    id: "snapchat-monthly",
    platform: "snapchat" as const,
    name: "Snapchat Ads",
    tagline: "Engage Gen Z & Millennials",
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
    name: "Meta Ads",
    tagline: "Facebook & Instagram",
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
    name: "Google Ads",
    tagline: "Search & Display",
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
];

const yearlyPlanMap: Record<string, string> = {
  "snapchat-monthly": "snapchat-yearly",
  "meta-monthly":     "meta-yearly",
  "google-monthly":   "google-yearly",
  "meta-google-monthly": "meta-google-yearly",
  "all-monthly":      "all-yearly",
  "auto-seo-monthly": "auto-seo-yearly",
};

const STANDARD_FEATURES = [
  "AI-Powered Content Creation",
  "Smart Ad Design Automation",
  "Data-Driven Campaign Analytics",
  "Real-Time Optimization",
  "Dedicated 24/7 Support",
];

// ─── Component ────────────────────────────────────────────────────────────────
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
    <>
      {/* ── Hero ──────────────────────────────────────────────────────────────── */}
      <section className="pt-28 pb-8 px-6 text-center" style={{ background: "linear-gradient(135deg, #F8FAFF, #EFF6FF)" }}>
        <div className="max-w-2xl mx-auto">
          <p className="text-sm font-semibold mb-3" style={{ color: "#C13A2A" }}>Special Offer</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-4 leading-tight tracking-tight">
            Our Plans &amp; Packages
          </h1>
          <p className="text-gray-500 text-base sm:text-lg mb-7 max-w-xl mx-auto">
            Unlock exclusive deals on AI-driven marketing solutions for every channel.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full" style={{ background: "rgba(0,0,0,0.06)" }}>
            <button
              onClick={() => setIsYearly(false)}
              className="px-6 py-2.5 rounded-full text-sm font-bold transition-all"
              style={!isYearly ? { background: "#C13A2A", color: "white" } : { color: "#6b7280" }}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className="px-6 py-2.5 rounded-full text-sm font-bold transition-all"
              style={isYearly ? { background: "#C13A2A", color: "white" } : { color: "#6b7280" }}
            >
              Yearly <span className="ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: isYearly ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.08)", color: isYearly ? "white" : "#6b7280" }}>Save 20%</span>
            </button>
          </div>

          {/* Global checkout error */}
          {checkoutError && (
            <div className="mt-5 max-w-md mx-auto px-4 py-3 rounded-xl text-sm text-red-700 border border-red-200 bg-red-50">
              {checkoutError}
            </div>
          )}
        </div>
      </section>

      {/* ── Single-channel plans ──────────────────────────────────────────────── */}
      <section className="py-10 px-6" style={{ background: "#F8FAFF" }}>
        <div className="max-w-2xl mx-auto space-y-5">
          {singlePlans.map(({ id, platform, name, tagline, displayMonthly, displayYearly, features }) => {
            const isLoading = loadingPlan === id;

            return (
              <div
                key={id}
                className="rounded-2xl p-7 flex flex-col"
                style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <PlatformIcon platform={platform} size={40} rounded="rounded-xl" />
                  <div className="min-w-0">
                    <h2 className="font-black text-gray-900 text-lg leading-tight">{name}</h2>
                    <p className="text-gray-400 text-sm truncate">{tagline}</p>
                  </div>
                </div>

                {isYearly ? (
                  <p className="text-4xl font-black text-gray-900 mb-4">
                    ${displayYearly.toLocaleString()} <span className="text-base font-normal text-gray-400">/year</span>
                  </p>
                ) : (
                  <p className="text-4xl font-black text-gray-900 mb-4">
                    ${displayMonthly} <span className="text-base font-normal text-gray-400">/month</span>
                  </p>
                )}

                <p className="text-sm font-bold text-gray-700 mb-3">What&apos;s Included:</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5" style={{ background: "#4285C7" }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleChoosePlan(id)}
                  disabled={!!loadingPlan}
                  className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
                  style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
                >
                  {isLoading ? "Loading…" : "Choose Plan"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Bundle plans ─────────────────────────────────────────────────────── */}
      <section className="py-10 px-6" style={{ background: "#EFF6FF" }}>
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-center mb-6" style={{ color: "#6b7280" }}>
            Multi-Channel Bundles
          </p>

          <div className="space-y-5">
            {/* Meta + Google bundle */}
            <div
              className="rounded-2xl p-7"
              style={{ background: "white", border: "1px solid rgba(66,133,199,0.2)", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center">
                  {(["google", "meta"] as const).map((p, i) => (
                    <div key={p} style={{ marginLeft: i > 0 ? -10 : 0, zIndex: 2 - i, position: "relative" }}>
                      <PlatformIcon platform={p} size={36} rounded="rounded-xl" style={{ border: "2px solid white", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }} />
                    </div>
                  ))}
                </div>
                <div className="min-w-0">
                  <h3 className="font-black text-gray-900 text-lg leading-tight">Google + Meta</h3>
                  <p className="text-gray-400 text-sm">Search, Display & Social</p>
                </div>
                <span className="ml-auto text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0" style={{ background: "rgba(66,133,199,0.1)", color: "#4285C7" }}>Save $200/mo</span>
              </div>

              {isYearly ? (
                <p className="text-4xl font-black text-gray-900 mb-4">
                  $6,000 <span className="text-base font-normal text-gray-400">/year</span>
                </p>
              ) : (
                <p className="text-4xl font-black text-gray-900 mb-4">
                  $500 <span className="text-base font-normal text-gray-400">/month</span>
                </p>
              )}

              <ul className="space-y-2 mb-6">
                {STANDARD_FEATURES.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5" style={{ background: "#4285C7" }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleChoosePlan("meta-google-monthly")}
                disabled={!!loadingPlan}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
                style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
              >
                {loadingPlan === "meta-google-monthly" ? "Loading…" : "Choose Plan"}
              </button>
            </div>

            {/* All 3 platforms bundle */}
            <div
              className="rounded-2xl p-7 relative overflow-hidden"
              style={{ background: "white", border: "2px solid #C13A2A", boxShadow: "0 4px 24px rgba(193,58,42,0.12)" }}
            >
              <div className="absolute top-4 right-4">
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white" style={{ background: "#C13A2A" }}>Most Popular</span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center">
                  {(["google", "meta", "snapchat"] as const).map((p, i) => (
                    <div key={p} style={{ marginLeft: i > 0 ? -10 : 0, zIndex: 3 - i, position: "relative" }}>
                      <PlatformIcon platform={p} size={36} rounded="rounded-xl" style={{ border: "2px solid white", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }} />
                    </div>
                  ))}
                </div>
                <div className="min-w-0">
                  <h3 className="font-black text-gray-900 text-lg leading-tight">Omnichannel</h3>
                  <p className="text-gray-400 text-sm">Google + Meta + Snapchat</p>
                </div>
              </div>

              {isYearly ? (
                <p className="text-4xl font-black text-gray-900 mb-4">
                  $8,400 <span className="text-base font-normal text-gray-400">/year</span>
                </p>
              ) : (
                <p className="text-4xl font-black text-gray-900 mb-4">
                  $700 <span className="text-base font-normal text-gray-400">/month</span>
                </p>
              )}

              <ul className="space-y-2 mb-6">
                {[...STANDARD_FEATURES, "Omnichannel Attribution Dashboard", "Priority Account Manager"].map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5" style={{ background: "#C13A2A" }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleChoosePlan("all-monthly")}
                disabled={!!loadingPlan}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
                style={{ background: "linear-gradient(to right, #C13A2A, #991b1b)" }}
              >
                {loadingPlan === "all-monthly" ? "Loading…" : "Choose Plan"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Auto SEO Add-on ───────────────────────────────────────────────────── */}
      <section className="py-12 px-6" style={{ background: "#F0F4F8" }}>
        <div className="max-w-2xl mx-auto lg:max-w-5xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-center mb-8" style={{ color: "#6b7280" }}>
            Add-On Services
          </p>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}
          >
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-7 lg:p-8">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ background: "rgba(16,185,129,0.1)" }}>
                    🔍
                  </div>
                  <span className="text-[10px] font-bold px-3 py-1 rounded-full text-white" style={{ background: "#10B981" }}>New</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-1">Auto SEO</h2>
                <p className="text-gray-400 mb-4">Rank on Google, ChatGPT &amp; AI Search</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Dominate organic search across Google, ChatGPT, Perplexity, and AI-powered search engines. AI-generated SEO content, keyword optimization, and visibility tracking — all automated.
                </p>
                <div className="mb-6">
                  {isYearly ? (
                    <>
                      <span className="text-4xl font-black text-gray-900">$990</span>
                      <span className="text-sm text-gray-400 ml-1">/year</span>
                    </>
                  ) : (
                    <>
                      <span className="text-4xl font-black text-gray-900">$99</span>
                      <span className="text-sm text-gray-400 ml-1">/month</span>
                    </>
                  )}
                </div>
                <button
                  onClick={() => handleChoosePlan("auto-seo-monthly")}
                  disabled={!!loadingPlan}
                  className="py-3.5 px-8 rounded-xl text-sm font-bold text-white transition-all disabled:opacity-60 hover:opacity-90"
                  style={{ background: "linear-gradient(to right, #10B981, #059669)" }}
                >
                  {loadingPlan === "auto-seo-monthly" ? "Loading…" : "Add Auto SEO →"}
                </button>
              </div>

              <div className="p-6 lg:rounded-r-2xl flex flex-col justify-center" style={{ background: "#0F172A" }}>
                <p className="text-xs font-semibold text-gray-400 mb-4">SEO Performance Preview</p>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[
                    { label: "Organic Traffic", value: "+142%", color: "#10B981" },
                    { label: "Keyword Rankings", value: "Top 10", color: "#60A5FA" },
                    { label: "AI Search Visibility", value: "ChatGPT ✓", color: "#A78BFA" },
                    { label: "Backlinks", value: "+38 this mo", color: "#FBBF24" },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.05)" }}>
                      <p className="text-[9px] text-gray-500 mb-1 uppercase tracking-wider">{label}</p>
                      <p className="text-sm font-black" style={{ color }}>{value}</p>
                    </div>
                  ))}
                </div>
                <ul className="space-y-2">
                  {["AI SEO Content Generation", "Google Search Rankings", "ChatGPT & Perplexity Visibility", "Keyword Research & Tracking", "Backlink Opportunity Finder", "Monthly SEO Report"].map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-gray-400">
                      <svg className="w-3 h-3 shrink-0 text-green-400" viewBox="0 0 12 12" fill="none">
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

      {/* ── Enterprise ────────────────────────────────────────────────────────── */}
      <section className="py-12 px-6" style={{ background: "#F8F9FB" }}>
        <div className="max-w-5xl mx-auto">
          <div
            className="rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #0F172A, #1a2a4a)", border: "1px solid rgba(66,133,199,0.2)" }}
          >
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #4285C7, transparent 70%)" }} />
            </div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 mb-4">
                <svg className="w-5 h-5 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="text-xs font-semibold tracking-widest uppercase text-blue-300">Enterprise</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Custom Package for Enterprise</h2>
              <p className="text-gray-400 text-base sm:text-lg mb-8 max-w-xl mx-auto">
                Large ad budgets, multiple locations, custom integrations, dedicated account management.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
                {["Custom Ad Budget", "Dedicated Account Manager", "Custom Integrations", "SLA & Priority Support"].map(f => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <svg className="w-4 h-4 text-blue-400 shrink-0" viewBox="0 0 16 16" fill="none">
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

      {/* ── Enterprise modal ──────────────────────────────────────────────────── */}
      {enterpriseOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}>
          <div className="w-full max-w-lg rounded-2xl p-8 relative max-h-[90vh] overflow-y-auto" style={{ background: "white" }}>
            <button
              onClick={() => setEnterpriseOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {enterpriseSent ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(16,185,129,0.1)" }}>
                  <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm">Our enterprise team will reach out within 24 hours.</p>
                <button onClick={() => setEnterpriseOpen(false)} className="mt-6 py-3 px-8 rounded-xl text-sm font-bold text-white" style={{ background: "#C13A2A" }}>Close</button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-black text-gray-900 mb-1">Contact Sales</h3>
                <p className="text-gray-500 text-sm mb-6">Tell us about your business and we&apos;ll design a custom plan.</p>

                {enterpriseError && (
                  <div className="mb-4 px-4 py-3 rounded-xl text-sm text-red-700 border border-red-200 bg-red-50">
                    {enterpriseError}
                  </div>
                )}

                <form onSubmit={handleEnterpriseSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Company Name *</label>
                      <input required className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" placeholder="Acme Corp" value={enterpriseForm.company} onChange={e => setEnterpriseForm({ ...enterpriseForm, company: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Your Name *</label>
                      <input required className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" placeholder="Jane Smith" value={enterpriseForm.name} onChange={e => setEnterpriseForm({ ...enterpriseForm, name: e.target.value })} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Email *</label>
                      <input required type="email" className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" placeholder="jane@acme.com" value={enterpriseForm.email} onChange={e => setEnterpriseForm({ ...enterpriseForm, email: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Phone</label>
                      <input type="tel" className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" placeholder="+1 555 000 0000" value={enterpriseForm.phone} onChange={e => setEnterpriseForm({ ...enterpriseForm, phone: e.target.value })} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Monthly Ad Budget</label>
                      <select className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all bg-white" value={enterpriseForm.budget} onChange={e => setEnterpriseForm({ ...enterpriseForm, budget: e.target.value })}>
                        <option value="">Select range</option>
                        <option>$1K – $5K</option>
                        <option>$5K – $20K</option>
                        <option>$20K – $50K</option>
                        <option>$50K+</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Platforms Needed</label>
                      <input className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" placeholder="Meta, Google, Snapchat…" value={enterpriseForm.platforms} onChange={e => setEnterpriseForm({ ...enterpriseForm, platforms: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Message</label>
                    <textarea
                      rows={3}
                      className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all resize-none"
                      placeholder="Tell us about your goals…"
                      value={enterpriseForm.message}
                      onChange={e => setEnterpriseForm({ ...enterpriseForm, message: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={enterpriseLoading}
                    className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all disabled:opacity-60 hover:opacity-90"
                    style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
                  >
                    {enterpriseLoading ? "Sending…" : "Send Message"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
