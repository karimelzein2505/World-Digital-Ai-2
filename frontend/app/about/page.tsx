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
    description:
      "We believe the best marketing doesn't need a marketing team managing it daily. We build systems that run themselves.",
  },
  {
    title: "Results-obsessed",
    description:
      "We measure ourselves by your ROI, not our deliverables. Every feature we ship is tied to business outcomes.",
  },
  {
    title: "Transparent by default",
    description:
      "No black boxes. See exactly what your AI is doing, why it's doing it, and what it's costing you.",
  },
  {
    title: "Built for small business",
    description:
      "Enterprise-grade technology, accessible pricing. We level the playing field so SMBs can compete with anyone.",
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

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-brand-950 to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge border-brand-700 bg-brand-900/60 text-brand-300 mb-6">Our Story</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6">
            Marketing that works{" "}
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
              while you sleep
            </span>
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto">
            WorldDigital AI was founded on a simple observation: small and medium businesses deserve
            the same marketing technology as the Fortune 500 — without the agency fees, the headcount,
            or the complexity.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="badge mb-4">Our Mission</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Democratizing digital marketing through AI
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  For too long, sophisticated digital marketing has been locked behind agency
                  retainers, specialized expertise, and enterprise budgets. The result: big brands
                  dominate online, while small businesses struggle to compete.
                </p>
                <p>
                  We built WorldDigital AI to change that. By automating every step of the campaign
                  lifecycle — from audience research to creative generation to bid optimization — we
                  give any business the competitive edge that was previously reserved for the few.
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
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{label}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="badge mb-4">What drives us</span>
            <h2 className="text-3xl font-bold text-gray-900">Our values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ title, description }) => (
              <div key={title} className="card text-center">
                <div className="w-10 h-10 rounded-xl bg-brand-100 mx-auto mb-4 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-brand-600" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Join thousands of growing businesses</h2>
          <p className="text-brand-100 mb-8 text-lg">
            Put your marketing on autopilot and watch your business grow.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/subscribe" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-brand-700 font-semibold rounded-xl hover:bg-brand-50 transition-colors">
              Subscribe Now
            </Link>
            <Link href="/services" className="text-brand-100 font-semibold hover:text-white transition-colors text-sm">
              Explore services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
