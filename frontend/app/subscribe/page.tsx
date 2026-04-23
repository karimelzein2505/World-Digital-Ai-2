import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing & Plans",
  description:
    "Simple, transparent pricing. No long-term contracts. Pick the plan that fits your business and start automating your marketing today.",
};

const plans = [
  {
    name: "Starter",
    price: 99,
    description: "Perfect for solopreneurs and micro-businesses getting started with digital ads.",
    highlight: false,
    features: [
      "1 business profile",
      "Google Ads automation",
      "Up to $2,000/mo ad spend",
      "AI ad copywriting",
      "Basic analytics dashboard",
      "Email support",
    ],
    cta: "Start with Starter",
  },
  {
    name: "Growth",
    price: 249,
    description: "For growing SMBs ready to scale across multiple platforms with full automation.",
    highlight: true,
    badge: "Most Popular",
    features: [
      "3 business profiles",
      "Google, Meta & Snapchat Ads",
      "Up to $10,000/mo ad spend",
      "AI creatives & copy",
      "Advanced analytics & reporting",
      "Retargeting campaigns",
      "Priority email & chat support",
    ],
    cta: "Start with Growth",
  },
  {
    name: "Scale",
    price: 599,
    description: "Enterprise-grade automation for agencies and high-volume advertisers.",
    highlight: false,
    features: [
      "Unlimited business profiles",
      "All platforms + future additions",
      "Unlimited ad spend",
      "Custom AI model training",
      "White-label reporting",
      "API access",
      "Dedicated account manager",
    ],
    cta: "Start with Scale",
  },
];

const faqs = [
  {
    q: "Do I need to provide a credit card to start?",
    a: "No. You can explore the platform for 14 days free without a payment method. We'll ask for billing details before your first campaign goes live.",
  },
  {
    q: "Can I change my plan later?",
    a: "Yes, anytime. Upgrades take effect immediately. Downgrades apply at the start of your next billing cycle.",
  },
  {
    q: "What happens to my campaigns if I cancel?",
    a: "Your campaigns remain in your connected ad accounts — we just stop managing them. You keep 100% of your data and creative assets.",
  },
  {
    q: "Is the ad spend included in the price?",
    a: "No. Your ad spend is charged directly to your connected Google, Meta, or Snapchat accounts. Our fee covers the platform and AI management only.",
  },
];

export default function SubscribePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(160deg,#0B0F19 0%,#0f172a 100%)" }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "rgba(59,130,246,0.07)", filter: "blur(100px)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge mb-6">Simple pricing</span>
          <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Plans that grow{" "}
            <span
              style={{
                background: "linear-gradient(135deg,#60a5fa,#a78bfa)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              with you
            </span>
          </h1>
          <p className="text-gray-400 text-lg">
            No long-term contracts. No hidden fees. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-16" style={{ background: "#0B0F19" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Loading Plans fidelity state */}
          <div className="flex items-center justify-center gap-2 mb-10">
            <span className="w-3 h-3 rounded-full border-2 border-gray-600 border-t-brand-400 animate-spin inline-block" aria-hidden="true" />
            <span className="text-sm text-gray-500">Loading Plans...</span>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-start">
            {plans.map(({ name, price, description, highlight, features, cta, badge }) => (
              <div
                key={name}
                className="relative rounded-2xl p-8 flex flex-col transition-all"
                style={
                  highlight
                    ? {
                        background: "linear-gradient(135deg,#1d4ed8,#7c3aed)",
                        border: "1px solid rgba(139,92,246,0.4)",
                        boxShadow: "0 0 60px rgba(59,130,246,0.2)",
                        transform: "scale(1.02)",
                      }
                    : {
                        background: "#151C2E",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }
                }
              >
                {badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span
                      className="text-white text-xs font-bold px-4 py-1.5 rounded-full"
                      style={{ background: "linear-gradient(135deg,#3B82F6,#8B5CF6)" }}
                    >
                      {badge}
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white mb-1">{name}</h2>
                  <p className={`text-sm mb-5 ${highlight ? "text-blue-200" : "text-gray-400"}`}>{description}</p>
                  <div className="text-4xl font-black text-white mb-1">
                    ${price}
                    <span className={`text-base font-medium ml-1 ${highlight ? "text-blue-200" : "text-gray-500"}`}>
                      /month
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <svg
                        className="w-4 h-4 mt-0.5 shrink-0 text-accent-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className={`text-sm ${highlight ? "text-blue-100" : "text-gray-300"}`}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/login"
                  className={`w-full text-center py-3 rounded-full font-semibold text-sm transition-all ${
                    highlight
                      ? "bg-white text-blue-700 hover:bg-blue-50"
                      : "btn-primary justify-center"
                  }`}
                >
                  {cta}
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            All plans include a 14-day free trial. No credit card required.{" "}
            <Link href="/help" className="text-brand-400 hover:underline">
              Compare features →
            </Link>
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16" style={{ background: "#111827" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white text-center mb-10">Common questions</h2>
          <div className="space-y-3">
            {faqs.map(({ q, a }) => (
              <div key={q} className="card">
                <h3 className="font-semibold text-white mb-2 text-sm">{q}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
