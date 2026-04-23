import Link from "next/link";

export function PromotionsSection() {
  return (
    <section className="py-14 px-6" style={{ background: "#E8F4FD" }}>
      <div className="max-w-lg mx-auto text-center">
        <div className="eyebrow-line justify-center mb-5">Promotions</div>
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-6">
          Where Your Brand Shines
        </h2>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
          WorldDigital.ai promotes your business across Google Ads, Meta Ads (Facebook &amp;
          Instagram), and Snapchat Ads — the most powerful platforms in digital marketing. With
          optimized campaigns on Google Search, Display Ads, Meta&apos;s social network, and
          Snapchat&apos;s high-engagement audience, your brand achieves maximum visibility, stronger
          engagement, and higher ROI. Our AI-powered advertising platform ensures precise targeting
          and smart automation, helping your business effortlessly connect with local and global
          audiences across every major channel. Experience smarter marketing that works for
          you—24/7.
        </p>
        <Link
          href="/subscribe"
          className="inline-flex items-center justify-center py-3.5 px-10 rounded-full font-semibold text-white text-sm transition-all hover:opacity-90 active:scale-[0.98]"
          style={{
            background: "linear-gradient(to right, #4285C7, #C13A2A)",
            boxShadow: "0 4px 16px rgba(66,133,199,0.25)",
          }}
        >
          Subscribe Now
        </Link>
      </div>
    </section>
  );
}
