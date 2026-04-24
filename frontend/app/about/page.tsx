import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — WorldDigital.ai",
  description: "Learn how worlddigital.ai is making professional-grade AI digital marketing accessible to every small and medium business.",
};

const differentCards = [
  {
    icon: (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <circle cx="14" cy="14" r="10" /><path strokeLinecap="round" strokeLinejoin="round" d="M9 14l3 3 7-7" />
      </svg>
    ),
    title: "AI-Driven Marketing",
    description: "Our AI analyzes your business and market to craft hyper-targeted campaigns that convert.",
  },
  {
    icon: (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <rect x="4" y="4" width="20" height="20" rx="5" /><path strokeLinecap="round" d="M9 14h10M14 9v10" />
      </svg>
    ),
    title: "End-to-End Automation",
    description: "From creative generation to campaign optimization, everything runs on autopilot 24/7.",
  },
  {
    icon: (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 20l5-7 5 5 4-6 6 8" />
      </svg>
    ),
    title: "Cost-Effective Plans",
    description: "Professional-grade marketing tools starting at $350/month — a fraction of agency costs.",
  },
  {
    icon: (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <circle cx="14" cy="10" r="5" /><path strokeLinecap="round" strokeLinejoin="round" d="M6 24c0-4 4-7 8-7s8 3 8 7" />
      </svg>
    ),
    title: "No Expertise Needed",
    description: "Designed for business owners, not marketers. Set up in under 10 minutes with no tech skills required.",
  },
  {
    icon: (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 4v4m0 12v4M4 14h4m12 0h4M7 7l3 3m8 8l3 3M7 21l3-3m8-8l3-3" />
      </svg>
    ),
    title: "Real-Time Optimization",
    description: "Our AI continuously monitors and adjusts your campaigns to maximize performance and ROI.",
  },
  {
    icon: (
      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <rect x="4" y="8" width="20" height="14" rx="4" /><path strokeLinecap="round" d="M10 8V6a2 2 0 014 0v2" />
      </svg>
    ),
    title: "Performance Insights",
    description: "Live dashboards show exactly where every dollar goes and what results it delivers — no black boxes.",
  },
];

const processSteps = [
  {
    num: "01",
    title: "AI-Driven Marketing",
    description:
      "Drive real results with our AI-first marketing solutions. Our system continuously learns from your campaign data to improve targeting, creative performance, and bidding strategies — ensuring every dollar works harder for your business.",
  },
  {
    num: "02",
    title: "End-to-End Automation",
    description:
      "From the moment you sign up, our AI takes over the entire marketing workflow. We generate ad copy, design visuals, select audiences, manage bids, and report results — all without you lifting a finger.",
  },
  {
    num: "03",
    title: "Cost-Effective Plans",
    description:
      "Maximize ROI without breaking the budget. Our plans are priced for small and medium businesses, giving you access to enterprise-grade tools at a fraction of what you'd pay an agency or in-house team.",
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
      <section className="pt-28 pb-16 px-6 relative overflow-hidden text-center" style={{ background: "linear-gradient(135deg, #F8FAFF 0%, #FEF9F8 100%)" }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full opacity-30 blur-3xl" style={{ background: "#4285C7" }} />
          <div className="absolute top-10 right-10 w-24 h-24 rounded-full opacity-20 blur-3xl" style={{ background: "#C13A2A" }} />
        </div>
        <div className="max-w-2xl mx-auto relative">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-8 h-px" style={{ background: "#C13A2A" }} />
            <span className="text-sm font-semibold" style={{ color: "#C13A2A" }}>Smarter Growth with AI</span>
            <span className="w-8 h-px" style={{ background: "#C13A2A" }} />
          </div>
          <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight mb-5">
            About Us
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-lg mx-auto">
            We&apos;re on a mission to make professional-grade AI marketing accessible to every business — big or small.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6" style={{ background: "white" }}>
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px" style={{ background: "#C13A2A" }} />
            <span className="text-sm font-semibold" style={{ color: "#C13A2A" }}>Our Story</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight mb-6">
            Welcome to worlddigital.ai — Where Innovation Meets Opportunity
          </h2>
          <div className="space-y-4 text-gray-500 text-base leading-relaxed">
            <p>
              WorldDigital.ai was founded with one mission: bridge the gap between small businesses and the sophisticated digital marketing tools that were once only available to large enterprises.
            </p>
            <p>
              Large brands spend millions on marketing teams, agencies, and technology. We&apos;ve packaged all of that power into a platform any business owner can use in under 10 minutes. Our AI handles everything — from writing compelling ad copy to generating professional visuals, selecting the best audiences, optimizing bids, and reporting results.
            </p>
            <p>
              You focus on running your business. We handle making it grow. Today, we serve 500+ businesses across dozens of industries, managing over $12 million in ad spend with an average return on ad spend 3× above industry benchmarks.
            </p>
          </div>
        </div>
      </section>

      {/* What Makes Different */}
      <section className="py-20 px-6" style={{ background: "#F8FAFF" }}>
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px" style={{ background: "#C13A2A" }} />
            <span className="text-sm font-semibold" style={{ color: "#C13A2A" }}>About company</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight mb-10">
            What Makes worlddigital.ai Different
          </h2>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {differentCards.map(({ icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl p-5"
                style={{ background: "white", border: "1px solid rgba(66,133,199,0.1)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: "rgba(66,133,199,0.08)", color: "#4285C7" }}>
                  {icon}
                </div>
                <h3 className="font-black text-gray-900 text-sm mb-1.5">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
          <Link
            href="/subscribe"
            className="inline-flex items-center gap-2 py-3.5 px-8 rounded-full font-bold text-base text-white transition-all hover:opacity-90 shadow-lg"
            style={{ background: "#4285C7" }}
          >
            Subscribe Now
          </Link>
        </div>
      </section>

      {/* Seamless Process */}
      <section className="py-20 px-6" style={{ background: "white" }}>
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px" style={{ background: "#C13A2A" }} />
            <span className="text-sm font-semibold" style={{ color: "#C13A2A" }}>How We Work</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight mb-10">
            Our Seamless Process
          </h2>
          <div className="space-y-6">
            {processSteps.map(({ num, title, description }) => (
              <div
                key={num}
                className="relative rounded-2xl p-7 overflow-hidden"
                style={{ background: "#F8FAFF", border: "1px solid rgba(66,133,199,0.1)" }}
              >
                <div
                  className="absolute -right-4 -bottom-4 text-9xl font-black select-none leading-none pointer-events-none"
                  style={{ color: "rgba(66,133,199,0.07)", fontSize: "140px" }}
                  aria-hidden="true"
                >
                  {num}
                </div>
                <p className="text-sm font-black mb-2 relative z-10" style={{ color: "#4285C7" }}>{num}</p>
                <h3 className="text-xl font-black text-gray-900 mb-3 relative z-10">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed relative z-10">{description}</p>
              </div>
            ))}
            <div className="mt-6">
              <Link
                href="/subscribe"
                className="inline-flex items-center gap-2 py-3.5 px-8 rounded-full font-bold text-base text-white transition-all hover:opacity-90 shadow-lg"
                style={{ background: "#4285C7" }}
              >
                Our AI Marketing Plan
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section className="py-20 px-6" style={{ background: "#FEF9F8" }}>
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px" style={{ background: "#C13A2A" }} />
            <span className="text-sm font-semibold" style={{ color: "#C13A2A" }}>Promotions</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight mb-5">
            Where Your Brand Shines
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-lg">
            Reach your customers wherever they spend their time. Our AI-powered campaigns run across Google, Meta (Facebook & Instagram), and Snapchat — giving your brand maximum visibility at every touchpoint.
          </p>
          <Link
            href="/subscribe"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-base text-white transition-all hover:opacity-90 shadow-lg"
            style={{ background: "#C13A2A", boxShadow: "0 6px 24px rgba(193,58,42,0.3)" }}
          >
            Subscribe Now
          </Link>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6" style={{ background: "white" }}>
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px" style={{ background: "#C13A2A" }} />
            <span className="text-sm font-semibold" style={{ color: "#C13A2A" }}>Leadership</span>
          </div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-10">The Team Behind the AI</h2>
          <div className="grid grid-cols-2 gap-5">
            {team.map(({ name, role, initials, color }) => (
              <div
                key={name}
                className="rounded-2xl p-6 text-center"
                style={{ background: "#F8FAFF", border: "1px solid rgba(66,133,199,0.1)" }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black text-white mx-auto mb-4"
                  style={{ background: `linear-gradient(135deg, ${color}, ${color}aa)` }}
                >
                  {initials}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{name}</h3>
                <p className="text-gray-500 text-sm">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
