import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Plans & Packages",
  description:
    "Choose your AI-powered marketing plan. Snapchat Ads, Meta Ads, Google Ads, or all platforms combined — simple transparent pricing for every business.",
};

const plans = [
  {
    id: "snapchat",
    name: "Snapchat Ads",
    subtitle: "Snapchat Ads",
    price: 350,
    icon: "👻",
    iconBg: "#FFFC00",
    includes: [
      "AI-Generated Ad Creatives",
      "Targeted Audience Setup",
      "Campaign Optimization",
      "Performance Analytics",
      "24/7 Support",
    ],
  },
  {
    id: "meta",
    name: "Meta Ads",
    subtitle: "Meta Ads",
    price: 350,
    icon: "𝕄",
    iconBg: "#1877F2",
    iconColor: "white",
    includes: [
      "Facebook & Instagram Ads",
      "AI-Generated Ad Creatives",
      "Lookalike Audience Targeting",
      "Campaign Optimization",
      "Performance Analytics",
      "24/7 Support",
    ],
  },
  {
    id: "google",
    name: "Google Ads",
    subtitle: "Google Ads",
    price: 350,
    icon: "G",
    iconBg: "white",
    iconColor: "#EA4335",
    iconBorder: "1.5px solid #e5e7eb",
    includes: [
      "Search & Display Campaigns",
      "AI-Optimized Bidding",
      "Keyword Strategy",
      "Ad Copy Generation",
      "Performance Analytics",
      "24/7 Support",
    ],
  },
  {
    id: "all",
    name: "Google + Meta + Snapchat",
    subtitle: "All Platforms",
    price: 700,
    icon: "🌐",
    iconBg: "linear-gradient(135deg, #4285C7, #C13A2A)",
    badge: "Best Value",
    includes: [
      "All 3 Platform Campaigns",
      "AI-Generated Ad Creatives",
      "Cross-Platform Audience Targeting",
      "Unified Analytics Dashboard",
      "Campaign Optimization",
      "Priority 24/7 Support",
    ],
  },
];

export default function SubscribePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-24 pb-10 px-6 text-center"
        style={{ background: "linear-gradient(160deg, #FDE8E2 0%, #E8F4FD 100%)" }}
      >
        <div className="max-w-lg mx-auto">
          <div className="eyebrow-line justify-center mb-4">Special Offer</div>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4 leading-tight">
            Our Plans &amp; Packages
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
            Choose a plan that fits your business needs and start growing with AI-powered marketing.
          </p>

          {/* Monthly / Yearly toggle */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded-full mb-8"
            style={{ background: "rgba(0,0,0,0.06)" }}
          >
            <span
              className="px-5 py-2 rounded-full text-sm font-semibold text-white"
              style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
            >
              Monthly
            </span>
            <span className="px-5 py-2 rounded-full text-sm font-medium text-gray-500 cursor-pointer hover:text-gray-700 transition-colors">
              Yearly
            </span>
          </div>
        </div>
      </section>

      {/* Video embed placeholder */}
      <section className="px-6 pb-2" style={{ background: "#E8F4FD" }}>
        <div className="max-w-lg mx-auto">
          <div
            className="rounded-2xl overflow-hidden flex items-center justify-center"
            style={{
              background: "#1a1a1a",
              aspectRatio: "16/9",
              border: "1px solid rgba(0,0,0,0.1)",
            }}
          >
            {/* Video player UI mockup */}
            <div className="flex flex-col items-center gap-3 text-white">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                style={{ background: "rgba(255,255,255,0.15)", border: "2px solid white" }}
              >
                <svg className="w-7 h-7 ml-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-sm text-gray-300">Watch Our Introduction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-12 px-6" style={{ background: "#E8F4FD" }}>
        <div className="max-w-lg mx-auto space-y-5">
          {/* Loading state fidelity */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <span
              className="w-3 h-3 rounded-full border-2 border-gray-300 inline-block"
              style={{ borderTopColor: "#C13A2A", animation: "spin 0.8s linear infinite" }}
              aria-hidden="true"
            />
            <span className="text-sm text-gray-500">Loading Plans...</span>
          </div>

          {plans.map(({ id, name, subtitle, price, icon, iconBg, iconColor, iconBorder, badge, includes }) => (
            <div key={id} className="plan-card relative">
              {badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span
                    className="text-white text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap"
                    style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
                  >
                    {badge}
                  </span>
                </div>
              )}

              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-black shrink-0"
                  style={{
                    background: iconBg,
                    color: iconColor || "#1a1a1a",
                    border: iconBorder,
                  }}
                >
                  {icon}
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 text-base">{name}</h2>
                  <p className="text-sm text-gray-500">{subtitle}</p>
                </div>
              </div>

              {/* Price */}
              <div className="mb-5">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-black text-gray-900">${price}</span>
                  <span className="text-gray-500 text-sm mb-1.5">/month</span>
                </div>
              </div>

              {/* What's included */}
              <div className="mb-6">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  What&apos;s Included
                </p>
                <ul className="space-y-2.5">
                  {includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <svg className="w-4 h-4 shrink-0 mt-0.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <circle cx="8" cy="8" r="7.5" stroke="#C13A2A" strokeWidth="1" />
                        <path d="M5 8.5l2 2 4-4" stroke="#C13A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-sm text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <Link
                href="/login"
                className="w-full py-3.5 rounded-full font-bold text-sm text-white flex items-center justify-center transition-all hover:opacity-90"
                style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
              >
                Choose Plan
              </Link>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </>
  );
}
