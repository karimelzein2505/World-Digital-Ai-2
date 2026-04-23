import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Help & FAQ",
  description:
    "Find answers to common questions about WorldDigital AI, or contact our support team for personalized help.",
};

const categories = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: "🚀",
    faqs: [
      {
        q: "How do I get started with WorldDigital AI?",
        a: "Sign up, choose a plan, connect your ad accounts (Google, Meta, or Snapchat), upload your logo, select your business category, and we'll launch your first automated campaigns in minutes.",
      },
      {
        q: "What ad platforms does WorldDigital AI support?",
        a: "We currently support Google Ads, Meta Ads (Facebook & Instagram), and Snapchat Ads. We're actively adding more platforms — TikTok Ads and LinkedIn Ads are on the roadmap.",
      },
      {
        q: "Do I need an existing ad account?",
        a: "No. If you don't have existing accounts, we guide you through creating them during onboarding. You'll need to connect them to our platform so we can manage campaigns on your behalf.",
      },
      {
        q: "How long does setup take?",
        a: "Most businesses go from signup to live campaigns in under 10 minutes. Our onboarding is designed to require zero prior marketing knowledge.",
      },
    ],
  },
  {
    id: "billing",
    title: "Billing & Plans",
    icon: "💳",
    faqs: [
      {
        q: "What's included in each plan?",
        a: "All plans include full access to our AI campaign management platform. The differences are in the number of business profiles, ad spend limits, and support level. See our Pricing page for a full feature comparison.",
      },
      {
        q: "Is the ad spend included?",
        a: "No. Your ad budget goes directly to Google, Meta, or Snapchat. Our fee covers the AI platform that manages your campaigns — not the media spend itself.",
      },
      {
        q: "Can I cancel anytime?",
        a: "Yes. Cancel with one click from your account settings. There are no contracts and no cancellation fees. Your campaigns remain live in your ad accounts but will no longer be AI-managed.",
      },
      {
        q: "Do you offer refunds?",
        a: "We offer a 14-day free trial, so you can verify results before being charged. After the trial, subscriptions are non-refundable for the current billing period.",
      },
    ],
  },
  {
    id: "campaigns",
    title: "Campaigns & Performance",
    icon: "📊",
    faqs: [
      {
        q: "How does the AI optimize my campaigns?",
        a: "Our AI continuously analyzes performance data — impressions, clicks, conversions, and costs — and makes real-time adjustments to bids, audiences, and creatives to improve your results.",
      },
      {
        q: "How long before I see results?",
        a: "Most campaigns see initial data within 24-48 hours of launch. AI optimization becomes more effective after 7-14 days as the model learns from your specific campaign data.",
      },
      {
        q: "Can I make manual changes to my campaigns?",
        a: "Yes. You can always access your ad accounts directly and make changes. However, our AI will continue optimizing — we recommend discussing significant manual changes with our support team to avoid conflicts.",
      },
      {
        q: "What happens if my campaign underperforms?",
        a: "Our AI will automatically adjust strategy. If performance issues persist, you'll receive a notification and can open a support ticket for human review.",
      },
    ],
  },
];

export default function HelpPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-gray-950 to-gray-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge border-brand-700 bg-brand-900/60 text-brand-300 mb-6">Help Center</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">
            How can we{" "}
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
              help you?
            </span>
          </h1>
          <div className="relative">
            <input
              type="search"
              placeholder="Search help articles..."
              className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-400 text-sm"
              aria-label="Search help articles"
            />
            <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section id="faq" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {categories.map(({ id, title, icon, faqs }) => (
            <div key={id} className="mb-14 last:mb-0">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl" aria-hidden="true">{icon}</span>
                <h2 className="text-xl font-bold text-gray-900">{title}</h2>
              </div>
              <div className="space-y-4">
                {faqs.map(({ q, a }) => (
                  <details key={q} className="card group">
                    <summary className="flex items-center justify-between cursor-pointer font-medium text-gray-900 text-sm list-none">
                      {q}
                      <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <p className="mt-3 text-gray-500 text-sm leading-relaxed">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}

          {/* Contact CTA */}
          <div className="mt-12 card bg-brand-50 border-brand-100 text-center p-10">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Still have questions?</h3>
            <p className="text-gray-500 text-sm mb-6">
              Our team typically responds within 2 business hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="mailto:support@worlddigital.ai" className="btn-primary">
                Email Support
              </a>
              <Link href="/login" className="btn-secondary">
                Login to open a ticket
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
