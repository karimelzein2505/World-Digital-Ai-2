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
    period: "month",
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
    period: "month",
    description: "For growing SMBs ready to scale across multiple platforms with full automation.",
    highlight: true,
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
    badge: "Most Popular",
  },
  {
    name: "Scale",
    price: 599,
    period: "month",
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
      <section className="pt-32 pb-16 bg-gradient-to-b from-gray-950 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge border-brand-700 bg-brand-900/60 text-brand-300 mb-6">Simple pricing</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Plans that grow{" "}
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
              with you
            </span>
          </h1>
          <p className="text-gray-400 text-lg">
            No long-term contracts. No hidden fees. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 items-start">
            {plans.map(({ name, price, period, description, highlight, features, cta, badge }) => (
              <div
                key={name}
                className={`rounded-2xl border p-8 flex flex-col relative ${
                  highlight
                    ? "bg-brand-600 border-brand-500 shadow-xl shadow-brand-500/20 scale-[1.02]"
                    : "bg-white border-gray-200 shadow-sm"
                }`}
              >
                {badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-accent-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">{badge}</span>
                  </div>
                )}
                <div className="mb-6">
                  <h2 className={`text-xl font-bold mb-1 ${highlight ? "text-white" : "text-gray-900"}`}>{name}</h2>
                  <p className={`text-sm mb-5 ${highlight ? "text-brand-100" : "text-gray-500"}`}>{description}</p>
                  <div className={`text-4xl font-black mb-1 ${highlight ? "text-white" : "text-gray-900"}`}>
                    ${price}
                    <span className={`text-base font-medium ml-1 ${highlight ? "text-brand-200" : "text-gray-400"}`}>
                      /{period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <svg
                        className={`w-4 h-4 mt-0.5 shrink-0 ${highlight ? "text-accent-300" : "text-accent-500"}`}
                        fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"
                      >
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className={`text-sm ${highlight ? "text-brand-100" : "text-gray-600"}`}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/login"
                  className={`w-full text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                    highlight
                      ? "bg-white text-brand-700 hover:bg-brand-50"
                      : "bg-brand-600 text-white hover:bg-brand-700"
                  }`}
                >
                  {cta}
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-400 mt-8">
            All plans include a 14-day free trial.{" "}
            <Link href="/help" className="text-brand-600 hover:underline">
              Compare features in detail
            </Link>
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Common questions</h2>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <div key={q} className="card">
                <h3 className="font-semibold text-gray-900 mb-2">{q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
