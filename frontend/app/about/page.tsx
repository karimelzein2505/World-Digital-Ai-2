import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — WorldDigital.ai",
  description: "Learn how worlddigital.ai is making professional-grade AI digital marketing accessible to every small and medium business.",
};

const stats = [
  { value: "500+", label: "Businesses Served" },
  { value: "3×", label: "Average ROAS" },
  { value: "$2M+", label: "Ad Spend Managed" },
  { value: "24/7", label: "AI Optimization" },
];

const values = [
  {
    title: "Democratizing Digital Marketing",
    description: "We believe every business — from a corner bakery to a growing startup — deserves access to the same sophisticated marketing tools as Fortune 500 companies.",
    color: "#4285C7",
  },
  {
    title: "AI-First, Always",
    description: "From creative generation to bid optimization, every decision in our platform is informed by machine learning — not guesswork.",
    color: "#C13A2A",
  },
  {
    title: "Radical Transparency",
    description: "No mystery fees. No black-box reporting. You see exactly where every dollar goes and exactly what it delivers.",
    color: "#4285C7",
  },
  {
    title: "Built for Business Owners",
    description: "Not for marketers, not for agencies. Designed for the business owner who has 10 minutes, not a 10-person team.",
    color: "#C13A2A",
  },
];

const team = [
  { name: "Alex Rivera", role: "CEO & Co-Founder", initials: "AR", color: "#4285C7" },
  { name: "Sarah Chen", role: "CTO & Co-Founder", initials: "SC", color: "#C13A2A" },
  { name: "Marcus Johnson", role: "Head of AI/ML", initials: "MJ", color: "#10B981" },
  { name: "Priya Nair", role: "Head of Growth", initials: "PN", color: "#8B5CF6" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-20 px-6 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #F8F9FB, #EAF3FB)" }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-15" style={{ background: "radial-gradient(circle, #C13A2A, transparent 70%)", transform: "translate(30%, -30%)" }} />
        </div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#C13A2A" }}>Our Story</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight mb-6">
              Marketing Intelligence for{" "}
              <span style={{ background: "linear-gradient(135deg, #4285C7, #C13A2A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Every Business
              </span>
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-lg">
              WorldDigital.ai was founded with one mission: bridge the gap between small businesses and the sophisticated digital marketing tools that were once only available to large enterprises.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/subscribe" className="btn-primary py-4 px-8 text-base shadow-lg inline-flex items-center gap-2">
                Get Started
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link href="/services" className="py-4 px-8 text-base rounded-full font-semibold border border-gray-200 text-gray-700 hover:border-gray-300 transition-colors">
                Our Services
              </Link>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-5">
            {stats.map(({ value, label }) => (
              <div key={label} className="rounded-2xl p-8 text-center" style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}>
                <p className="text-5xl font-black mb-2" style={{ background: "linear-gradient(135deg, #4285C7, #C13A2A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{value}</p>
                <p className="text-gray-500 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-6" style={{ background: "white" }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Illustration */}
          <div className="rounded-2xl overflow-hidden" style={{ background: "linear-gradient(135deg, #0F172A, #1a2a4a)", minHeight: "360px" }}>
            <div className="p-8 h-full flex flex-col justify-center">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Platform Overview</p>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { label: "Campaigns Live", value: "2,847", color: "#60A5FA" },
                  { label: "Avg. CTR", value: "4.2%", color: "#34D399" },
                  { label: "AI Decisions/hr", value: "12K+", color: "#FBBF24" },
                ].map(({ label, value, color }) => (
                  <div key={label} className="rounded-xl p-4 text-center" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <p className="text-2xl font-black mb-1" style={{ color }}>{value}</p>
                    <p className="text-[10px] text-gray-500">{label}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400">Platform Reach</span>
                  <span className="text-xs text-green-400">Growing</span>
                </div>
                {[
                  { name: "Meta", pct: 42, color: "#1877F2" },
                  { name: "Google", pct: 35, color: "#EA4335" },
                  { name: "Snapchat", pct: 23, color: "#FFFC00" },
                ].map(({ name, pct, color }) => (
                  <div key={name} className="mb-2">
                    <div className="flex justify-between mb-1">
                      <span className="text-[10px] text-gray-500">{name}</span>
                      <span className="text-[10px] text-gray-400">{pct}%</span>
                    </div>
                    <div className="h-1 rounded-full bg-gray-800">
                      <div className="h-1 rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#C13A2A" }}>Our Mission</span>
            </div>
            <h2 className="text-4xl font-black text-gray-900 leading-tight tracking-tight mb-6">
              Leveling the Playing Field for Small Business
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              Large brands spend millions on marketing teams, agencies, and technology. We&apos;ve packaged all of that power into a platform any business owner can use in under 10 minutes.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Our AI handles everything — from writing compelling ad copy to generating professional visuals, selecting the best audiences, optimizing bids, and reporting results. You focus on running your business. We handle making it grow.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6" style={{ background: "#F8F9FB" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#C13A2A" }}>What We Stand For</span>
              <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {values.map(({ title, description, color }) => (
              <div key={title} className="rounded-2xl p-8" style={{ background: "white", border: "1px solid rgba(0,0,0,0.05)", boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}>
                <div className="w-3 h-3 rounded-full mb-5" style={{ background: color }} />
                <h3 className="text-xl font-black text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6" style={{ background: "white" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#C13A2A" }}>Leadership</span>
              <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">The Team Behind the AI</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map(({ name, role, initials, color }) => (
              <div key={name} className="rounded-2xl p-6 text-center" style={{ background: "#F8F9FB", border: "1px solid rgba(0,0,0,0.05)" }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black text-white mx-auto mb-4" style={{ background: `linear-gradient(135deg, ${color}, ${color}aa)` }}>
                  {initials}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{name}</h3>
                <p className="text-gray-500 text-sm">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6" style={{ background: "linear-gradient(135deg, #0F172A, #1a2a4a)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Ready to grow your business?</h2>
          <p className="text-gray-400 text-lg mb-8">Join 500+ businesses already using AI to outperform their competition.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/subscribe" className="py-4 px-10 rounded-full font-bold text-white text-base transition-all hover:opacity-90 shadow-xl" style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}>
              Subscribe Now
            </Link>
            <Link href="/services" className="py-4 px-10 rounded-full font-semibold text-sm text-gray-300 border border-white/10 hover:border-white/20 transition-colors">
              See Our Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
