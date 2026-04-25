import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — worlddigital.ai",
  description: "Marketing intelligence for every business. Learn how worlddigital.ai is leveling the playing field for small businesses with AI-powered marketing automation.",
};

const differentiators = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "AI-Driven Marketing",
    desc: "Our AI generates content, designs visuals, and optimizes campaigns continuously — without manual intervention.",
    color: "#1D7FE8",
    bg: "#EEF6FF",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "End-to-End Automation",
    desc: "From logo upload to live campaign, every step is automated. No complex setup, no technical expertise required.",
    color: "#059669",
    bg: "#ECFDF5",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Cost-Effective Plans",
    desc: "Agency-quality results at a fraction of the cost. Single-channel plans start at $350/month with no hidden fees.",
    color: "#C93434",
    bg: "#FEF2F2",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    title: "No Expertise Needed",
    desc: "Built for business owners, not marketing professionals. If you can describe your business, you can launch a campaign.",
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Real-Time Optimization",
    desc: "Our system monitors performance 24/7 and automatically reallocates budget to what&apos;s working best.",
    color: "#EA580C",
    bg: "#FFF7ED",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Performance Insights",
    desc: "Clear, jargon-free reporting across all platforms. Know your impressions, clicks, CTR, and conversions at a glance.",
    color: "#0891B2",
    bg: "#ECFEFF",
  },
];

const values = [
  { title: "Democratizing Digital Marketing", desc: "Every business — regardless of size or budget — deserves access to professional marketing. We built WorldDigital.ai to make that possible." },
  { title: "AI-First, Always", desc: "We don't bolt AI onto legacy systems. Our platform was designed AI-first, from the ground up, so automation is core — not a feature." },
  { title: "Radical Transparency", desc: "No surprise fees. No agency markups. Clear pricing, clear reporting, and clear communication — always." },
  { title: "Built for Business Owners", desc: "Not for marketers. Not for tech teams. Built for the person running the business who needs results without the complexity." },
];

const timelineSteps = [
  { num: "01", title: "Upload your brand assets", desc: "Add your logo and business details. Our AI uses this to anchor every piece of content it generates." },
  { num: "02", title: "Select your platforms", desc: "Choose from Google, Meta, Snapchat, or all three. We optimize placement based on your audience." },
  { num: "03", title: "Review AI-generated content", desc: "Browse your five ad descriptions and five visual creatives. Approve what you love." },
  { num: "04", title: "Launch and track", desc: "Go live in one click. Monitor performance across all platforms from your unified analytics dashboard." },
];

export default function AboutPage() {
  return (
    <main style={{ background: "#F7FAFC" }}>

      {/* Mission Hero — full-bleed, bold */}
      <section className="relative overflow-hidden pt-32 pb-28 px-6">
        {/* Layered gradient background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(29,127,232,0.12) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 100%, rgba(201,52,52,0.08) 0%, transparent 70%), #F7FAFC",
          }}
        />
        {/* Decorative grid lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#1D7FE8 1px, transparent 1px), linear-gradient(90deg, #1D7FE8 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        {/* Floating accent blobs */}
        <div
          className="absolute top-10 right-[8%] w-72 h-72 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(29,127,232,0.10) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-0 left-[5%] w-56 h-56 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(201,52,52,0.08) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Eyebrow */}
          <div className="flex justify-center mb-8">
            <span
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest"
              style={{
                background: "linear-gradient(90deg, rgba(29,127,232,0.1), rgba(201,52,52,0.1))",
                border: "1px solid rgba(29,127,232,0.2)",
                color: "#1D7FE8",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "#1D7FE8" }}
              />
              Our Mission
            </span>
          </div>

          {/* Main headline — two-line, max drama */}
          <h1
            className="text-center font-black leading-[1.05] tracking-tighter mb-8"
            style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", color: "#0A0F1E" }}
          >
            Every business deserves
            <br />
            <span
              style={{
                background: "linear-gradient(100deg, #1D7FE8 0%, #6B4FE8 45%, #C93434 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              a fighting chance.
            </span>
          </h1>

          {/* Subtext */}
          <p
            className="text-center text-xl leading-relaxed max-w-2xl mx-auto mb-14"
            style={{ color: "#4B5563" }}
          >
            For too long, enterprise-grade marketing has been gated behind big budgets and agency contracts.
            We built WorldDigital.ai to tear that wall down — putting the same AI firepower in the hands
            of every ambitious founder, retailer, and local business.
          </p>

          {/* Three bold stat pills */}
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: "Businesses served", value: "500+", color: "#1D7FE8" },
              { label: "Ad spend managed", value: "$12M+", color: "#6B4FE8" },
              { label: "Average client ROI", value: "3×", color: "#C93434" },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                className="flex items-center gap-3 px-6 py-3 rounded-2xl"
                style={{
                  background: "white",
                  border: "1px solid #E5EAF2",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                }}
              >
                <span
                  className="text-2xl font-black"
                  style={{ color }}
                >
                  {value}
                </span>
                <span className="text-sm font-medium" style={{ color: "#6B7280" }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 px-6" style={{ background: "white" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-semibold mb-3" style={{ color: "#C93434" }}>Our Story</p>
              <h2 className="text-4xl font-black leading-tight mb-5" style={{ color: "#111827" }}>
                Built to bridge the gap between small businesses and enterprise marketing.
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "#4B5563" }}>
                WorldDigital.ai was founded with one mission: give every business owner access to the marketing tools previously reserved for companies with large budgets and dedicated teams.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "#4B5563" }}>
                We saw businesses paying thousands to agencies for unclear results. So we built a platform that automates the entire process — content creation, visual design, campaign launch, and real-time optimization — in a single guided workflow.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Businesses served", value: "500+" },
                { label: "Ad spend managed", value: "$12M+" },
                { label: "Average client ROI", value: "3×" },
                { label: "Retention after 6 months", value: "94%" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="rounded-3xl p-6 text-center"
                  style={{ background: "#F7FAFC", border: "1px solid #E5EAF2" }}
                >
                  <p className="text-3xl font-black mb-1" style={{ color: "#111827" }}>{value}</p>
                  <p className="text-xs" style={{ color: "#6B7280" }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-24 px-6" style={{ background: "#F7FAFC" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold mb-3" style={{ color: "#1D7FE8" }}>Why We&apos;re Different</p>
            <h2 className="text-4xl font-black leading-tight" style={{ color: "#111827" }}>
              What makes WorldDigital.ai different
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {differentiators.map(({ icon, title, desc, color, bg }) => (
              <div
                key={title}
                className="rounded-3xl p-7 transition-all hover:-translate-y-0.5"
                style={{ background: "white", border: "1px solid #E5EAF2", boxShadow: "0 2px 16px rgba(15,23,42,0.05)" }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: bg, color }}
                >
                  {icon}
                </div>
                <h3 className="text-base font-bold mb-2" style={{ color: "#111827" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-6" style={{ background: "white" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-sm font-semibold mb-3" style={{ color: "#1D7FE8" }}>What We Stand For</p>
            <h2 className="text-4xl font-black leading-tight" style={{ color: "#111827" }}>Our core values</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {values.map(({ title, desc }, i) => (
              <div
                key={title}
                className="rounded-3xl p-8"
                style={{ background: "#F7FAFC", border: "1px solid #E5EAF2" }}
              >
                <div className="flex items-start gap-4">
                  <span
                    className="text-2xl font-black shrink-0"
                    style={{ color: i % 2 === 0 ? "#1D7FE8" : "#C93434", lineHeight: 1 }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold mb-2" style={{ color: "#111827" }}>{title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6" style={{ background: "#F7FAFC" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-sm font-semibold mb-3" style={{ color: "#1D7FE8" }}>The Process</p>
            <h2 className="text-4xl font-black leading-tight" style={{ color: "#111827" }}>
              From sign-up to live campaign in four steps.
            </h2>
          </div>
          <div className="space-y-4">
            {timelineSteps.map(({ num, title, desc }, i) => (
              <div
                key={num}
                className="flex items-start gap-6 p-7 rounded-3xl"
                style={{ background: "white", border: "1px solid #E5EAF2", boxShadow: "0 2px 12px rgba(15,23,42,0.04)" }}
              >
                <span
                  className="text-3xl font-black shrink-0 leading-none"
                  style={{ color: i % 2 === 0 ? "#1D7FE8" : "#C93434" }}
                >
                  {num}
                </span>
                <div>
                  <h3 className="text-lg font-bold mb-1.5" style={{ color: "#111827" }}>{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6" style={{ background: "white" }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-5" style={{ color: "#111827" }}>
            Ready to start your first AI campaign?
          </h2>
          <p className="text-lg mb-8" style={{ color: "#4B5563" }}>
            Join 500+ businesses already growing with WorldDigital.ai. No agency, no complexity — just results.
          </p>
          <Link
            href="/subscribe"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-bold text-white transition-all hover:opacity-90"
            style={{ background: "#C93434", boxShadow: "0 8px 24px rgba(201,52,52,0.3)" }}
          >
            Start Your First Campaign
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
