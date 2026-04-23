import Link from "next/link";

export function ValueSection() {
  return (
    <section className="py-14 px-6" style={{ background: "#E8F4FD" }}>
      <div className="max-w-lg mx-auto">
        {/* Eyebrow */}
        <div className="eyebrow-line mb-5">About Us</div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-5">
          Revolutionizing Digital Marketing with Smart, Automated AI Solutions
        </h2>

        {/* Body */}
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
          WorldDigital.ai redefines digital marketing by offering AI-driven automation tailored for
          small and medium businesses. Our intuitive platform handles everything—creative design,
          content generation, and ad campaign optimization—across Google, Meta, and Snapchat Ads.
          Leave the complexity to us while you focus on your vision. Experience seamless growth
          powered by smart automation.
        </p>

        {/* CTA */}
        <Link href="/subscribe" className="btn-gradient inline-flex items-center gap-2 py-3.5 px-7">
          Our AI Marketing Plan
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
