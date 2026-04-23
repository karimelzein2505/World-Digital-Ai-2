import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore worlddigital.ai's AI-powered digital marketing services: Google Ads, Meta Ads, and Snapchat Ads automation for growing businesses.",
};

const services = [
  {
    category: "Google Ads",
    icon: "G",
    iconColor: "#EA4335",
    iconBg: "white",
    iconBorder: "1.5px solid #e5e7eb",
    items: [
      {
        title: "Search Campaigns",
        description: "AI writes, tests, and optimizes your Google Search campaigns — targeting exact keywords your customers use.",
      },
      {
        title: "Smart Bidding",
        description: "Automated bid strategies that maximize conversions within your budget, continuously optimized.",
      },
      {
        title: "Keyword Management",
        description: "AI-powered keyword research, expansion, and negative keyword management to reduce wasted spend.",
      },
      {
        title: "Performance Max",
        description: "Automated campaign that serves your ads across all Google channels for maximum reach.",
      },
    ],
  },
  {
    category: "Meta Ads",
    icon: "𝕄",
    iconColor: "white",
    iconBg: "#1877F2",
    items: [
      {
        title: "Facebook & Instagram",
        description: "Reach millions of potential customers across Facebook and Instagram with precisely targeted ads.",
      },
      {
        title: "Lookalike Audiences",
        description: "AI builds lookalike audiences from your best customers to find new prospects automatically.",
      },
      {
        title: "Dynamic Creatives",
        description: "AI generates ad copy, visuals, and variants tailored to your brand — then tests them automatically.",
      },
      {
        title: "Retargeting",
        description: "Re-engage visitors who didn't convert with smart retargeting sequences across Facebook & Instagram.",
      },
    ],
  },
  {
    category: "Snapchat Ads",
    icon: "👻",
    iconColor: "#1a1a1a",
    iconBg: "#FFFC00",
    items: [
      {
        title: "Story & Snap Ads",
        description: "AI-crafted Snap ads built for mobile-first experiences that capture the Snapchat audience.",
      },
      {
        title: "AR Lens Campaigns",
        description: "Engage younger audiences with innovative augmented reality ad experiences.",
      },
      {
        title: "Goal-Based Bidding",
        description: "Optimize campaigns for your specific objectives — awareness, app installs, or conversions.",
      },
      {
        title: "Audience Insights",
        description: "Deep audience analytics to understand your Snapchat audience and refine targeting.",
      },
    ],
  },
];

const whyUs = [
  { title: "No agency overhead", description: "Skip the account managers, strategy decks, and monthly retainers." },
  { title: "All platforms, one dashboard", description: "Google, Meta, Snapchat — managed together in a single view." },
  { title: "AI that learns your brand", description: "The longer you use it, the smarter it gets about your specific business." },
  { title: "Transparent reporting", description: "Every metric, every decision, every dollar — fully visible." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-24 pb-12 px-6"
        style={{ background: "linear-gradient(160deg, #FDE8E2 0%, #E8F4FD 100%)" }}
      >
        <div className="max-w-lg mx-auto">
          <div className="eyebrow-line mb-5">What We Do</div>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight mb-6">
            AI-Powered Marketing Services
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Everything your business needs to run world-class digital marketing — automated,
            optimized, and managed by AI across Google, Meta, and Snapchat Ads.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-12 px-6" style={{ background: "#E8F4FD" }}>
        <div className="max-w-lg mx-auto space-y-10">
          {services.map(({ category, icon, iconColor, iconBg, iconBorder, items }) => (
            <div key={category}>
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-base font-black shrink-0"
                  style={{
                    background: iconBg,
                    color: iconColor,
                    border: iconBorder,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  }}
                >
                  {icon}
                </div>
                <h2 className="text-xl font-black text-gray-900">{category}</h2>
              </div>
              <div className="space-y-3">
                {items.map(({ title, description }) => (
                  <div key={title} className="card-hover">
                    <h3 className="font-semibold text-gray-900 mb-1.5">{title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="py-12 px-6" style={{ background: "#EDF5FD" }}>
        <div className="max-w-lg mx-auto">
          <div className="eyebrow-line mb-5">Why worlddigital.ai</div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-8">Why Choose Us?</h2>
          <div className="space-y-3">
            {whyUs.map(({ title, description }) => (
              <div key={title} className="feature-card">
                <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/subscribe" className="btn-gradient inline-flex items-center gap-2 py-3.5 px-7">
              Subscribe Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
