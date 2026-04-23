import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/blog/NewsletterForm";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Marketing insights, AI trends, and growth strategies for small businesses from the worlddigital.ai team.",
};

const posts = [
  {
    slug: "how-ai-is-changing-digital-advertising",
    category: "AI & Marketing",
    title: "How AI is Changing Digital Advertising for Small Businesses",
    excerpt:
      "The same AI technology that billion-dollar companies use to run their ad campaigns is now available to businesses of any size. Here's what that means for your growth.",
    date: "April 18, 2025",
    readTime: "6 min read",
  },
  {
    slug: "google-ads-vs-meta-ads-2025",
    category: "Ad Strategy",
    title: "Google Ads vs. Meta Ads in 2025: Where Should Your Budget Go?",
    excerpt:
      "With evolving algorithms and shifting consumer behavior, the calculus between search and social has changed. We break down the latest data to help you allocate smarter.",
    date: "April 10, 2025",
    readTime: "8 min read",
  },
  {
    slug: "5-signs-your-ad-campaigns-need-automation",
    category: "Automation",
    title: "5 Signs Your Ad Campaigns Are Crying Out for Automation",
    excerpt:
      "Still managing bids and creatives manually? These five warning signs mean you're leaving money on the table — and spending far too many hours to get there.",
    date: "April 2, 2025",
    readTime: "5 min read",
  },
  {
    slug: "snapchat-ads-hidden-opportunity",
    category: "Platform Deep Dives",
    title: "Snapchat Ads: The Underrated Platform Your Competitors Are Ignoring",
    excerpt:
      "With lower competition and a highly engaged younger demographic, Snapchat Ads offer incredible ROI opportunities — if you know how to use them.",
    date: "March 25, 2025",
    readTime: "7 min read",
  },
  {
    slug: "ai-ad-creative-best-practices",
    category: "Creatives",
    title: "AI-Generated Ad Creatives: Best Practices That Actually Work",
    excerpt:
      "AI can produce thousands of ad variations — but quality and brand alignment still matter. Learn how to get the most out of automated creative generation.",
    date: "March 18, 2025",
    readTime: "6 min read",
  },
  {
    slug: "understanding-roas-for-smbs",
    category: "Analytics",
    title: "Understanding ROAS: A Plain-English Guide for Small Business Owners",
    excerpt:
      "Return on Ad Spend sounds intimidating, but it's the most important metric in digital marketing. Here's everything you need to know without the jargon.",
    date: "March 10, 2025",
    readTime: "4 min read",
  },
];

const categoryColors: Record<string, string> = {
  "AI & Marketing": "#4285C7",
  "Ad Strategy": "#8B5CF6",
  Automation: "#059669",
  "Platform Deep Dives": "#D97706",
  Creatives: "#EC4899",
  Analytics: "#0891B2",
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      {/* Hero */}
      <section
        className="pt-24 pb-12 px-6"
        style={{ background: "linear-gradient(160deg, #FDE8E2 0%, #E8F4FD 100%)" }}
      >
        <div className="max-w-lg mx-auto">
          <div className="eyebrow-line mb-5">Resources</div>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight mb-4">
            Marketing Insights from the Front Lines
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            AI trends, growth strategies, and ad platform insights for ambitious businesses.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="py-12 px-6" style={{ background: "#E8F4FD" }}>
        <div className="max-w-lg mx-auto">
          {/* Featured post */}
          <Link
            href={`/blog/${featured.slug}`}
            className="block mb-8 rounded-2xl overflow-hidden group transition-all hover:shadow-lg"
            style={{ background: "white", border: "1.5px solid rgba(193,58,42,0.2)" }}
          >
            <div
              className="p-7"
              style={{ background: "linear-gradient(135deg, #FDE8E2, #D6E9F5)" }}
            >
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "#C13A2A" }}>
                {featured.category}
              </span>
              <h2 className="text-xl font-black text-gray-900 mt-2 mb-3 group-hover:text-primary transition-colors" style={{ color: "#1A1A1A" }}>
                {featured.title}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">{featured.excerpt}</p>
            </div>
            <div className="px-7 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span>{featured.date}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.readTime}</span>
              </div>
              <span className="inline-flex items-center gap-1 font-semibold text-sm group-hover:gap-2 transition-all" style={{ color: "#C13A2A" }}>
                Read article
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </div>
          </Link>

          {/* Post list */}
          <div className="space-y-4">
            {rest.map(({ slug, category, title, excerpt, date, readTime }) => (
              <Link
                key={slug}
                href={`/blog/${slug}`}
                className="card-hover flex flex-col group"
              >
                <span
                  className="text-xs font-bold uppercase tracking-wider mb-2"
                  style={{ color: categoryColors[category] ?? "#4285C7" }}
                >
                  {category}
                </span>
                <h2 className="font-bold text-gray-900 text-base mb-2 group-hover:text-primary transition-colors leading-snug">
                  {title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-3 line-clamp-2">{excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 px-6" style={{ background: "#EDF5FD" }}>
        <div className="max-w-lg mx-auto text-center">
          <div className="eyebrow-line justify-center mb-4">Newsletter</div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Get Articles in Your Inbox</h2>
          <p className="text-gray-500 text-sm mb-8">
            Weekly insights on AI marketing, ad platform updates, and growth tactics. No spam.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
