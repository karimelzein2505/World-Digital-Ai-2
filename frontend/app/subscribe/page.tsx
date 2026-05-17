"use client";

import { useState } from "react";
import Link from "next/link";

const AD_BUDGET_MINIMUMS = [
  { platform: "Google Ads",   min: "$10/day ($300/mo)",  note: "Search & Display campaigns" },
  { platform: "Meta Ads",     min: "$5/day ($150/mo)",   note: "Facebook & Instagram" },
  { platform: "Snapchat Ads", min: "$5/day ($150/mo)",   note: "Story & Snap ad formats" },
  { platform: "TikTok Ads",   min: "$20/day ($600/mo)",  note: "In-Feed & TopView" },
  { platform: "LinkedIn Ads", min: "$10/day ($300/mo)",  note: "Sponsored Content & InMail" },
  { platform: "X Ads",        min: "$5/day ($150/mo)",   note: "Promoted posts & trends" },
];

export default function SubscribePage() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ company: "", name: "", email: "", phone: "", budget: "", platforms: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = await fetch("/api/v1/enterprise/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) setSent(true);
      else setError("Failed to send. Please email us at support@worlddigital.ai");
    } catch {
      setError("Network error. Please email us at support@worlddigital.ai");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ background: "linear-gradient(160deg, #FDE8E2 0%, #EEF6FF 50%, #E8F4FD 100%)", minHeight: "100vh" }}>

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-6" style={{ background: "rgba(66,133,199,0.12)", color: "#4285C7" }}>
            Enterprise & Agencies
          </div>
          <h1 className="text-4xl sm:text-5xl font-black leading-tight mb-5" style={{ color: "#0F172A" }}>
            Custom AI Marketing<br />for Your Business
          </h1>
          <p className="text-lg leading-relaxed mb-10" style={{ color: "#64748B", maxWidth: 520, margin: "0 auto 2.5rem" }}>
            Full-service AI advertising, content automation, and SEO management — tailored to your
            goals, budget, and platforms. No one-size-fits-all plans.
          </p>
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-bold text-base transition-all hover:opacity-90"
            style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)", boxShadow: "0 8px 32px rgba(193,58,42,0.3)" }}
          >
            Get a Custom Quote
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-10 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z", title: "AI Content & Ads", desc: "Captions, ad copy, blog posts, and DALL-E 3 visuals generated at scale.", color: "#4285C7" },
              { icon: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z", title: "Multi-Platform Ads", desc: "Google, Meta, Snapchat, TikTok, LinkedIn, X — managed and optimized by AI.", color: "#C13A2A" },
              { icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z", title: "AI SEO", desc: "AI-written content, on-page optimization, and Search Console integration.", color: "#10B981" },
            ].map(({ icon, title, desc, color }) => (
              <div key={title} className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${color}18` }}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                  </svg>
                </div>
                <h3 className="font-black text-sm mb-1" style={{ color: "#0F172A" }}>{title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#64748B" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad budget minimums */}
      <section className="py-10 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl overflow-hidden" style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)" }}>
            <div className="px-6 py-4" style={{ borderBottom: "1px solid #F1F5F9" }}>
              <h2 className="font-black text-base" style={{ color: "#0F172A" }}>Ad Platform Budget Minimums</h2>
              <p className="text-xs mt-0.5" style={{ color: "#94A3B8" }}>
                Platform-enforced minimums — separate from the WorldDigital.ai management fee
              </p>
            </div>
            <table className="w-full">
              <thead>
                <tr style={{ background: "#F8FAFC" }}>
                  <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-wide" style={{ color: "#64748B" }}>Platform</th>
                  <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-wide" style={{ color: "#64748B" }}>Minimum Budget</th>
                  <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-wide hidden sm:table-cell" style={{ color: "#64748B" }}>Formats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {AD_BUDGET_MINIMUMS.map(({ platform, min, note }) => (
                  <tr key={platform} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3.5 text-sm font-semibold" style={{ color: "#0F172A" }}>{platform}</td>
                    <td className="px-6 py-3.5 text-sm font-bold" style={{ color: "#4285C7" }}>{min}</td>
                    <td className="px-6 py-3.5 text-xs hidden sm:table-cell" style={{ color: "#94A3B8" }}>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-6 py-4" style={{ background: "rgba(66,133,199,0.03)", borderTop: "1px solid #F1F5F9" }}>
              <p className="text-xs" style={{ color: "#94A3B8" }}>
                * Ad spend goes directly to the platform. The management fee covers strategy, AI creative, and optimization. Contact us for bundle pricing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-6 text-center">
        <div className="max-w-lg mx-auto">
          <h2 className="text-2xl font-black mb-3" style={{ color: "#0F172A" }}>Ready to grow with AI?</h2>
          <p className="text-sm mb-8" style={{ color: "#64748B" }}>Tell us your goals and we&apos;ll build a custom plan around your budget and platforms.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setOpen(true)}
              className="px-7 py-3.5 rounded-full text-white font-bold text-sm transition-all hover:opacity-90"
              style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
            >
              Request a Custom Quote
            </button>
            <Link
              href="/enterprise"
              className="px-7 py-3.5 rounded-full font-bold text-sm transition-all hover:bg-slate-100"
              style={{ background: "white", color: "#374151", border: "1px solid #E2E8F0" }}
            >
              Learn About Enterprise
            </Link>
          </div>
        </div>
      </section>

      {/* Enterprise contact modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div
            className="w-full max-w-lg rounded-2xl p-8 overflow-y-auto"
            style={{ background: "white", maxHeight: "90vh", boxShadow: "0 24px 64px rgba(0,0,0,0.18)" }}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.08)", color: "#374151" }}
            >✕</button>

            {sent ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: "rgba(22,163,74,0.1)" }}>
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#16A34A" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-xl font-black mb-2" style={{ color: "#111827" }}>Inquiry Sent!</h2>
                <p style={{ color: "#6B7280" }}>Our team will be in touch within 24 hours.</p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-black mb-1" style={{ color: "#111827" }}>Request a Custom Quote</h2>
                <p className="text-sm mb-6" style={{ color: "#9CA3AF" }}>Tell us about your business and marketing goals.</p>
                {error && (
                  <div className="mb-4 px-4 py-3 rounded-xl text-sm text-red-700 border border-red-200 bg-red-50">{error}</div>
                )}
                <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Company</label>
                      <input required className="w-full px-3 py-2.5 rounded-xl text-sm border outline-none" style={{ border: "1px solid #E5EAF2" }} placeholder="Acme Corp" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Your Name</label>
                      <input required className="w-full px-3 py-2.5 rounded-xl text-sm border outline-none" style={{ border: "1px solid #E5EAF2" }} placeholder="Jane Smith" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Email</label>
                    <input required type="email" className="w-full px-3 py-2.5 rounded-xl text-sm border outline-none" style={{ border: "1px solid #E5EAF2" }} placeholder="jane@company.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Phone</label>
                    <input type="tel" className="w-full px-3 py-2.5 rounded-xl text-sm border outline-none" style={{ border: "1px solid #E5EAF2" }} placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Monthly Budget</label>
                      <input className="w-full px-3 py-2.5 rounded-xl text-sm border outline-none" style={{ border: "1px solid #E5EAF2" }} placeholder="e.g. $2,000–$5,000" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Platforms</label>
                      <input className="w-full px-3 py-2.5 rounded-xl text-sm border outline-none" style={{ border: "1px solid #E5EAF2" }} placeholder="Google, Meta, Snapchat" value={form.platforms} onChange={e => setForm({ ...form, platforms: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Message</label>
                    <textarea required className="w-full px-3 py-2.5 rounded-xl text-sm border outline-none resize-none" style={{ border: "1px solid #E5EAF2" }} rows={4} placeholder="Tell us about your marketing goals..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
                  >
                    {loading ? "Sending…" : "Send Inquiry"}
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
