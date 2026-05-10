import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog — WorldDigital.ai",
  description: "Read the latest insights on digital marketing, AI automation, and ad strategy from WorldDigital.ai.",
  robots: { index: false },
  openGraph: {
    title: "Blog — WorldDigital.ai",
    description: "Read the latest insights on digital marketing, AI automation, and ad strategy from WorldDigital.ai.",
    url: "https://worlddigital.ai/blog",
    type: "article",
    siteName: "WorldDigital AI",
    images: [{ url: "https://worlddigital.ai/og-image.jpg", width: 1200, height: 630, alt: "WorldDigital AI — AI-Powered Digital Marketing" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@worlddigitalai",
    title: "Blog — WorldDigital.ai",
    description: "Read the latest insights on digital marketing, AI automation, and ad strategy from WorldDigital.ai.",
    images: ["https://worlddigital.ai/og-image.jpg"],
  },
};

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return (
    <main style={{ background: "linear-gradient(180deg, #FFE4DC 0%, #FFF5F3 15%, white 40%)", minHeight: "100vh" }}>
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-20">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium mb-10 hover:underline" style={{ color: "#4285C7" }}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Blog
        </Link>

        <div className="rounded-3xl p-10 text-center" style={{ background: "white", border: "1px solid #E5EAF2", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
          <div className="w-14 h-14 rounded-2xl mx-auto mb-6 flex items-center justify-center" style={{ background: "linear-gradient(135deg,#4285C7,#C13A2A)" }}>
            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.966 8.966 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <h1 className="text-2xl font-black mb-3" style={{ color: "#111827" }}>Article Coming Soon</h1>
          <p className="text-base mb-2" style={{ color: "#6B7280" }}>
            This article is being prepared and will be published shortly.
          </p>
          <p className="text-sm font-mono px-3 py-1 rounded-lg inline-block mb-8" style={{ background: "#F3F4F6", color: "#9CA3AF" }}>
            /blog/{params.slug}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/blog" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white" style={{ background: "#C13A2A" }}>
              Browse All Articles
            </Link>
            <Link href="/ai-marketing-automation" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold" style={{ background: "#F3F4F6", color: "#374151" }}>
              Explore Our Platform
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
