import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about WorldDigital AI's mission to make professional-grade digital marketing accessible to every business through AI automation.",
};

const values = [
  {
    title: "Automation-first",
    description: "We believe the best marketing doesn't need a marketing team managing it daily. We build systems that run themselves.",
    icon: "⚡",
  },
  {
    title: "Results-obsessed",
    description: "We measure ourselves by your ROI, not our deliverables. Every feature we ship is tied to business outcomes.",
    icon: "📈",
  },
  {
    title: "Transparent by default",
    description: "No black boxes. See exactly what your AI is doing, why it's doing it, and what it's costing you.",
    icon: "🔍",
  },
  {
    title: "Built for small business",
    description: "Enterprise-grade technology, accessible pricing. We level the playing field so SMBs can compete with anyone.",
    icon: "🏗️",
  },
];

const differentiators = [
  {
    label: "Speed to launch",
    description: "From signup to live campaigns in under 10 minutes.",
    icon: "⚡",
  },
  {
    label: "Cost efficiency",
    description: "10x more affordable than a traditional agency.",
    icon: "💰",
  },
  {
    label: "Zero learning curve",
    description: "No marketing expertise required. Ever.",
    icon: "🧠",
  },
  {
    label: "Always-on optimization",
    description: "AI optimizes your campaigns 24/7, 365 days a year.",
    icon: "🔄",
  },
];

const team = [
  { name: "Built by marketers", description: "Our team spent years running agency campaigns — we know exactly what was wasting your budget." },
  { name: "Powered by AI", description: "We apply the same large-model AI driving chatGPT-level intelligence to marketing data." },
  { name: "Obsessed with ROI", description: "Every feature is pressure-tested against one question: does this improve ROAS?" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-24 overflow-hidden"
        style={{ background: "linear-gradient(160deg,#0B0F19 0%,#0f172a 100%)" }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "rgba(59,130,246,0.07)", filter: "blur(100px)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge mb-6">Our Story</span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight mb-6">
            Marketing that works{" "}
            <span
              style={{
                background: "linear-gradient(135deg,#60a5fa,#a78bfa)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              while you sleep
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
            WorldDigital AI was founded on a simple observation: small and medium businesses deserve
            the same marketing technology as the Fortune 500 — without the agency fees, the headcount,
            or the complexity.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24" style={{ background: "#111827" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="badge mb-5">Our Mission</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 tracking-tight">
                Democratizing digital marketing through AI
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed text-[15px]">
                <p>
                  For too long, sophisticated digital marketing has been locked behind agency
                  retainers, specialized expertise, and enterprise budgets. The result: big brands
                  dominate online, while small businesses struggle to compete.
                </p>
                <p>
                  We built WorldDigital AI to change that. By automating every step of the campaign
                  lifecycle — from audience research to creative generation to bid optimization — we
                  give any business the competitive edge previously reserved for the few.
                </p>
                <p>
                  Our AI doesn't just run ads. It learns your business, understands your market, and
                  continuously improves performance — the same way an expert marketing team would, but
                  faster, cheaper, and available around the clock.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {differentiators.map(({ label, description, icon }) => (
                <div key={label} className="card-hover p-5">
                  <div className="text-2xl mb-3" aria-hidden="true">{icon}</div>
                  <h3 className="font-semibold text-white text-sm mb-1">{label}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="py-24" style={{ background: "#0B0F19" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="badge mb-4">How We Work</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Built differently, from the ground up
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {team.map(({ name, description }) => (
              <div key={name} className="card-hover text-center p-8">
                <div
                  className="w-12 h-12 rounded-xl mx-auto mb-5 flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg,rgba(59,130,246,0.2),rgba(139,92,246,0.2))",
                    border: "1px solid rgba(59,130,246,0.2)",
                  }}
                >
                  <div className="w-3 h-3 rounded-full" style={{ background: "linear-gradient(135deg,#60a5fa,#a78bfa)" }} />
                </div>
                <h3 className="font-bold text-white mb-3">{name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24" style={{ background: "#111827" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="badge mb-4">What drives us</span>
            <h2 className="text-3xl font-bold text-white tracking-tight">Our values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ title, description, icon }) => (
              <div key={title} className="card-hover text-center p-6">
                <div className="text-3xl mb-4" aria-hidden="true">{icon}</div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg,#1d4ed8,#7c3aed)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(0px)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
            Join thousands of growing businesses
          </h2>
          <p className="text-blue-100 mb-10 text-lg">
            Put your marketing on autopilot and watch your business grow.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/subscribe"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-blue-700 font-semibold rounded-full hover:bg-blue-50 transition-colors shadow-xl"
            >
              Subscribe Now
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link href="/services" className="text-blue-100 font-semibold hover:text-white transition-colors text-sm">
              Explore services →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
