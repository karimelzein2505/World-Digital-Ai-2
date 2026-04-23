import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog Article",
  description: "Read the latest insights on digital marketing and AI automation from WorldDigital AI.",
};

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-brand-600 font-medium hover:underline mb-8">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Blog
        </Link>
        <div className="card text-center py-20 text-gray-500">
          <p className="text-lg font-medium mb-2">Article: {params.slug}</p>
          <p className="text-sm">Full article content is managed through the CMS and loaded via the API.</p>
        </div>
      </div>
    </div>
  );
}
