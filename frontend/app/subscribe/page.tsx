"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import { PlatformIcon } from "@/components/PlatformIcon";

const plans = [
  {
    id: "snapchat-monthly",
    platform: "snapchat" as const,
    name: "Snapchat Ads",
    tagline: "Engage Gen Z & Millennials",
    glow: "#FFFC00",
    displayMonthly: 350,
    displayYearly: 3500,
    features: [
      "AI-Generated Ad Creatives",
      "Story & Snap Ad Formats",
      "Gen Z Audience Targeting",
      "Swipe-Up CTA Optimization",
      "Performance Analytics Dashboard",
      "24/7 Campaign Monitoring",
    ],
  },
  {
    id: "meta-monthly",
    platform: "meta" as const,
    name: "Meta Ads",
    tagline: "Facebook & Instagram",
    glow: "#1877F2",
    displayMonthly: 350,
    displayYearly: 3500,
    featured: true,
    features: [
      "Facebook & Instagram Campaigns",
      "AI Ad Copy & Creative",
      "Lookalike Audience Targeting",
      "Retargeting & Remarketing",
      "A/B Testing Automation",
      "Performance Analytics Dashboard",
      "24/7 Campaign Monitoring",
    ],
  },
  {
    id: "google-monthly",
    platform: "google" as const,
    name: "Google Ads",
    tagline: "Search & Display",
    glow: "#EA4335",
    displayMonthly: 350,
    displayYearly: 3500,
    features: [
      "Search & Display Campaigns",
      "AI Keyword Strategy",
      "Smart Bid Optimization",
      "Performance Max Campaigns",
      "Ad Copy Generation",
      "Performance Analytics Dashboard",
      "24/7 Campaign Monitoring",
    ],
  },
];

const addOns = [
  {
    id: "auto-seo-monthly",
    name: "Auto SEO",
    tagline: "Rank on Google, ChatGPT & AI Search",
    icon: "🔍",
    displayMonthly: 99,
    displayYearly: 990,
    description: "Dominate organic search across Google, ChatGPT, Perplexity, and AI-powered search engines. AI-generated SEO content, keyword optimization, and visibility tracking — all automated.",
    features: [
      "AI SEO Content Generation",
      "Google Search Rankings",
      "ChatGPT & Perplexity Visibility",
      "Keyword Research & Tracking",
      "Backlink Opportunity Finder",
      "Monthly SEO Report",
    ],
    highlight: "New",
    highlightColor: "#10B981",
  },
];

const yearlyPlanMap: Record<string, string> = {
  "snapchat-monthly": "snapchat-yearly",
  "meta-monthly": "meta-yearly",
  "google-monthly": "google-yearly",
  "auto-seo-monthly": "auto-seo-yearly",
};

export default function SubscribePage() {
  const { user } = useAuth();
  const [isYearly, setIsYearly] = useState(false);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [enterpriseOpen, setEnterpriseOpen] = useState(false);
  const [enterpriseForm, setEnterpriseForm] = useState({ company: "", name: "", email: "", phone: "", budget: "", platforms: "", message: "" });
  const [enterpriseSent, setEnterpriseSent] = useState(false);
  const [enterpriseLoading, setEnterpriseLoading] = useState(false);

  const handleChoosePlan = async (planId: string) => {
    if (!user) {
      window.location.href = `/signup?next=/subscribe`;
      return;
    }
    const actualPlan = isYearly && yearlyPlanMap[planId] ? yearlyPlanMap[planId] : planId;
    setLoadingPlan(planId);
    const res = await api.stripe.checkout(actualPlan);
    if (res.ok && res.data.url) {
      window.location.href = res.data.url;
    } else {
      alert(res.error || "Could not start checkout. Please try again.");
      setLoadingPlan(null);
    }
  };

  const handleEnterpriseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnterpriseLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"}/api/v1/enterprise/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enterpriseForm),
      });
      if (res.ok) {
        setEnterpriseSent(true);
      } else {
        alert("Failed to send. Please email us at hello@worlddigital.ai");
      }
    } catch {
      alert("Failed to send. Please email us at hello@worlddigital.ai");
    } finally {
      setEnterpriseLoading(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 px-6 text-center" style={{ background: "linear-gradient(135deg, #F8FAFF, #EFF6FF)" }}>
        <div className="max-w-2xl mx-auto">
          <p className="text-sm font-semibold mb-4" style={{ color: "#C13A2A" }}>Special Offer</p>
          <h1 className="text-5xl lg:text-6xl font-black text-gray-900 mb-5 leading-tight tracking-tight">
            Our Plans &amp; Packages
          </h1>
          <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">
            Unlock exclusive deals on AI-driven marketing solutions...
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full mb-6" style={{ background: "rgba(0,0,0,0.06)" }}>
            <button
              onClick={() => setIsYearly(false)}
              className="px-6 py-2.5 rounded-full text-sm font-bold transition-all"
              style={!isYearly ? { background: "#C13A2A", color: "white" } : { color: "#6b7280" }}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className="px-6 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2"
              style={isYearly ? { background: "#C13A2A", color: "white" } : { color: "#6b7280" }}
            >
              Yearly
            </button>
          </div>
        </div>
      </section>

      {/* Single-channel plans */}
      <section className="py-12 px-6" style={{ background: "#F8FAFF" }}>
        <div className="max-w-2xl mx-auto">
          <div className="space-y-5 mb-5">
            {plans.map(({ id, platform, name, tagline, displayMonthly, displayYearly }) => {
              const displayPrice = isYearly ? Math.round(displayYearly / 12) : displayMonthly;
              const isLoading = loadingPlan === id;
              const simpleFeatures = [
                "AI-Powered Content Creation",
                "Smart Ad Design Automation",
                "Data-Driven Campaign Analytics",
                "Real-Time Optimization",
                "Dedicated 24/7 Support",
              ];

              return (
                <div
                  key={id}
                  className="rounded-2xl p-7 flex flex-col"
                  style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <PlatformIcon platform={platform} size={40} rounded="rounded-xl" />
                    <div>
                      <h2 className="font-black text-gray-900 text-lg">{name}</h2>
                      <p className="text-gray-400 text-sm">{tagline}</p>
                    </div>
                  </div>

                  <p className="text-4xl font-black text-gray-900 mb-4">
                    ${displayPrice} <span className="text-base font-normal text-gray-400">/month</span>
                  </p>
                  {isYearly && <p className="text-xs text-gray-400 -mt-3 mb-4">Billed ${displayYearly}/year</p>}

                  <p className="text-sm font-bold text-gray-700 mb-3">What&apos;s Included:</p>
                  <ul className="space-y-2 mb-6 flex-1">
                    {simpleFeatures.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#4285C7" }} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleChoosePlan(id)}
                    disabled={isLoading}
                    className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
                  >
                    {isLoading ? "Loading..." : "Choose Plan"}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Bundle card */}
          <div
            className="rounded-2xl p-7"
            style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center">
                {(["google", "meta", "snapchat"] as const).map((p, i) => (
                  <div key={p} style={{ marginLeft: i > 0 ? -10 : 0, zIndex: 3 - i, position: "relative" }}>
                    <PlatformIcon platform={p} size={36} rounded="rounded-xl" style={{ border: "2px solid white", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }} />
                  </div>
                ))}
              </div>
              <div>
                <h3 className="font-black text-gray-900 text-lg">Google + Meta + Snapchat</h3>
                <p className="text-gray-400 text-sm">Google + Facebook + Instagram + Snapchat</p>
              </div>
            </div>
            <p className="text-4xl font-black text-gray-900 mb-4">
              ${isYearly ? Math.round(7000 / 12) : 700} <span className="text-base font-normal text-gray-400">/month</span>
            </p>
            {isYearly && <p className="text-xs text-gray-400 -mt-3 mb-4">Billed $7,000/year</p>}
            <p className="text-sm font-bold text-gray-700 mb-3">What&apos;s Included:</p>
            <ul className="space-y-2 mb-6">
              {["AI-Powered Content Creation","Smart Ad Design Automation","Data-Driven Campaign Analytics","Real-Time Optimization","Dedicated 24/7 Support"].map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#4285C7" }} />
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleChoosePlan("all-monthly")}
              disabled={!!loadingPlan}
              className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
              style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
            >
              {loadingPlan === "all-monthly" ? "Loading..." : "Choose Plan"}
            </button>
          </div>
        </div>
      </section>

      {/* Auto SEO Add-on */}
      <section className="py-12 px-6" style={{ background: "#F0F4F8" }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-center mb-8" style={{ color: "#6b7280" }}>
            Add-On Services
          </p>
          {addOns.map(({ id, name, tagline, icon, displayMonthly, displayYearly, description, features, highlight, highlightColor }) => {
            const displayPrice = isYearly ? Math.round(displayYearly / 12) : displayMonthly;
            return (
              <div
                key={id}
                className="rounded-2xl overflow-hidden"
                style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}
              >
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: "rgba(16,185,129,0.1)" }}>
                        {icon}
                      </div>
                      {highlight && (
                        <span className="text-[10px] font-bold px-3 py-1 rounded-full" style={{ background: highlightColor, color: "white" }}>{highlight}</span>
                      )}
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 mb-1">{name}</h2>
                    <p className="text-gray-400 mb-4">{tagline}</p>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6">{description}</p>
                    <div className="mb-6">
                      <span className="text-5xl font-black text-gray-900">${displayPrice}</span>
                      <span className="text-sm text-gray-400 ml-1">/month</span>
                      {isYearly && <p className="text-xs text-gray-400 mt-1">Billed ${displayYearly}/year</p>}
                    </div>
                    <button
                      onClick={() => handleChoosePlan(id)}
                      disabled={loadingPlan === id}
                      className="py-3.5 px-8 rounded-xl text-sm font-bold text-white transition-all disabled:opacity-60"
                      style={{ background: "linear-gradient(to right, #10B981, #059669)" }}
                    >
                      {loadingPlan === id ? "Loading..." : "Add Auto SEO →"}
                    </button>
                  </div>

                  <div className="p-6 rounded-r-2xl flex flex-col justify-center" style={{ background: "#0F172A" }}>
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
                      {features.map(f => (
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
            );
          })}
        </div>
      </section>

      {/* Enterprise */}
      <section className="py-12 px-6" style={{ background: "#F8F9FB" }}>
        <div className="max-w-7xl mx-auto">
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
              <h2 className="text-4xl font-black text-white mb-3">Custom Package for Enterprise</h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                Large ad budgets, multiple locations, custom integrations, dedicated account management. Let&apos;s build a plan for your scale.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
                {["Custom Ad Budget", "Dedicated Account Manager", "Custom Integrations", "SLA & Priority Support"].map(f => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <svg className="w-4 h-4 text-blue-400" viewBox="0 0 16 16" fill="none">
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

      {/* Enterprise contact modal */}
      {enterpriseOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}>
          <div className="w-full max-w-lg rounded-2xl p-8 relative" style={{ background: "white" }}>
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
                <button onClick={() => setEnterpriseOpen(false)} className="mt-6 btn-primary py-3 px-8 text-sm">Close</button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-black text-gray-900 mb-1">Contact Sales</h3>
                <p className="text-gray-500 text-sm mb-6">Tell us about your business and we&apos;ll design a custom plan.</p>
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
                      <input className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" placeholder="Meta, Google, Snapchat..." value={enterpriseForm.platforms} onChange={e => setEnterpriseForm({ ...enterpriseForm, platforms: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Message</label>
                    <textarea rows={3} className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all resize-none" placeholder="Tell us about your marketing goals..." value={enterpriseForm.message} onChange={e => setEnterpriseForm({ ...enterpriseForm, message: e.target.value })} />
                  </div>
                  <button type="submit" disabled={enterpriseLoading} className="w-full py-3.5 rounded-xl font-bold text-sm text-white disabled:opacity-60 transition-all" style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}>
                    {enterpriseLoading ? "Sending..." : "Send Message →"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* FAQ strip */}
      <section className="py-16 px-6" style={{ background: "white" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Frequently Asked Questions</h2>
          <p className="text-gray-500 text-sm mb-8">Have more questions? <Link href="/help" className="font-semibold" style={{ color: "#C13A2A" }}>Visit our Help Center</Link> or email <a href="mailto:hello@worlddigital.ai" className="font-semibold" style={{ color: "#4285C7" }}>hello@worlddigital.ai</a>.</p>
          <div className="space-y-3 text-left">
            {[
              { q: "Is there a setup fee or contract?", a: "No setup fees, no long-term contracts. Cancel anytime, no questions asked." },
              { q: "Do I need marketing experience?", a: "Not at all. Our 5-step setup is designed for business owners, not marketers." },
              { q: "Can I add Auto SEO to an existing plan?", a: "Yes — Auto SEO is an add-on that works standalone or alongside any platform plan." },
              { q: "What happens after I subscribe?", a: "You'll be guided through our AI setup wizard. Campaigns go live within 24 hours." },
            ].map(({ q, a }) => (
              <div key={q} className="rounded-xl p-5" style={{ background: "#F8F9FB", border: "1px solid rgba(0,0,0,0.05)" }}>
                <p className="font-semibold text-gray-900 text-sm mb-1.5">{q}</p>
                <p className="text-gray-500 text-sm">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
