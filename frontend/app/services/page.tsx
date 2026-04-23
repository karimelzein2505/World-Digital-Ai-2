import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore WorldDigital AI's automated digital marketing services: ads, content, creative design, and smart customer engagement.",
};

const services = [
  {
    category: "Automated Ad Campaigns",
    color: "from-blue-500 to-cyan-400",
    items: [
      {
        title: "Search Ads (Google)",
        description:
          "AI writes, tests, and optimizes your Google Search campaigns — targeting the exact keywords your customers use when they're ready to buy.",
      },
      {
        title: "Social Ads (Meta & Snapchat)",
        description:
          "Reach millions of potential customers on Facebook, Instagram, and Snapchat with AI-crafted campaigns tailored to each platform's unique format.",
      },
      {
        title: "Shopping Campaigns",
        description:
          "Automated product feed management and bid optimization for e-commerce brands running Google Shopping and Meta Catalog ads.",
      },
      {
        title: "Retargeting",
        description:
          "Re-engage visitors who didn't convert with smart retargeting sequences across search and social — automatically triggered by behavior.",
      },
    ],
  },
  {
    category: "Automated Content Generation",
    color: "from-violet-500 to-purple-500",
    items: [
      {
        title: "Ad Copywriting",
        description:
          "AI generates dozens of high-converting headlines, descriptions, and CTAs — then automatically A/B tests to find the winners.",
      },
      {
        title: "Landing Page Copy",
        description:
          "Persuasive, conversion-optimized landing page text aligned with your ad messaging to maximize quality score and conversions.",
      },
      {
        title: "Email Sequences",
        description:
          "Automated lead nurture sequences that turn ad clicks into customers through well-timed, personalized email follow-ups.",
      },
    ],
  },
  {
    category: "Automated Visual Design",
    color: "from-orange-500 to-pink-500",
    items: [
      {
        title: "Display Ads",
        description:
          "AI generates on-brand display ad creatives in all formats — from standard banners to animated HTML5 — automatically sized for every placement.",
      },
      {
        title: "Social Creatives",
        description:
          "Branded social ad creatives at scale. Feed your brand kit and let AI produce beautiful, platform-native images and video thumbnails.",
      },
      {
        title: "Dynamic Creatives",
        description:
          "Personalized ad variants generated at scale — the right creative for the right audience segment, served automatically.",
      },
    ],
  },
  {
    category: "Smart Customer Engagement",
    color: "from-emerald-500 to-teal-500",
    items: [
      {
        title: "Audience Intelligence",
        description:
          "AI builds detailed audience profiles from your first-party data, market signals, and behavioral indicators to improve targeting continuously.",
      },
      {
        title: "Conversion Optimization",
        description:
          "Automated bid adjustments, audience exclusions, and timing optimization that improve conversion rates without manual intervention.",
      },
      {
        title: "Performance Analytics",
        description:
          "Real-time dashboards and automated reporting that surface insights, flag anomalies, and recommend actions — in plain language.",
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-gray-950 to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge border-brand-700 bg-brand-900/60 text-brand-300 mb-6">What we do</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">
            The complete AI marketing{" "}
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
              service stack
            </span>
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed">
            Everything your business needs to run world-class digital marketing — automated,
            optimized, and managed by AI so your team can focus on what they do best.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {services.map(({ category, color, items }) => (
            <div key={category}>
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} shrink-0`} aria-hidden="true" />
                <h2 className="text-2xl font-bold text-gray-900">{category}</h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {items.map(({ title, description }) => (
                  <div key={title} className="card-hover">
                    <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Start automating your marketing today</h2>
          <p className="text-brand-100 mb-8">All services included in every plan. No a la carte pricing.</p>
          <Link href="/subscribe" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-brand-700 font-semibold rounded-xl hover:bg-brand-50 transition-colors">
            Subscribe Now
          </Link>
        </div>
      </section>
    </>
  );
}
