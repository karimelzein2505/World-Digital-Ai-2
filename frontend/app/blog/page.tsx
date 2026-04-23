import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Marketing insights, AI trends, and growth strategies for small businesses from the WorldDigital AI team.",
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

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-gray-950 to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge border-brand-700 bg-brand-900/60 text-brand-300 mb-6">Resources</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Marketing insights{" "}
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
              from the front lines
            </span>
          </h1>
          <p className="text-gray-400 text-lg">
            AI trends, growth strategies, and ad platform insights for ambitious businesses.
          </p>
        </div>
      </section>

      {/* Blog posts */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured post */}
          <Link href={`/blog/${featured.slug}`} className="block card-hover mb-10 overflow-hidden group">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="bg-gradient-to-br from-brand-600 to-brand-800 p-10 flex items-center">
                <div>
                  <span className="text-xs font-bold text-brand-200 uppercase tracking-wider">{featured.category}</span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-3 group-hover:text-brand-200 transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-brand-100 text-sm leading-relaxed">{featured.excerpt}</p>
                </div>
              </div>
              <div className="p-10 flex flex-col justify-between">
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                  <span>{featured.date}</span>
                  <span>·</span>
                  <span>{featured.readTime}</span>
                </div>
                <span className="inline-flex items-center gap-2 text-brand-600 font-semibold text-sm">
                  Read article
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </div>
            </div>
          </Link>

          {/* Post grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map(({ slug, category, title, excerpt, date, readTime }) => (
              <Link key={slug} href={`/blog/${slug}`} className="card-hover flex flex-col group">
                <span className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-3">{category}</span>
                <h2 className="font-semibold text-gray-900 text-lg mb-2 group-hover:text-brand-600 transition-colors flex-1">
                  {title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">{excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{date}</span>
                  <span>·</span>
                  <span>{readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
