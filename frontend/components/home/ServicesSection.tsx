import Link from "next/link";

export function ServicesSection() {
  return (
    <section className="py-14 px-6" style={{ background: "#EDF5FD" }}>
      <div className="max-w-lg mx-auto">
        {/* AI robot illustration placeholder */}
        <div
          className="rounded-2xl mb-10 flex items-center justify-center overflow-hidden"
          style={{
            background: "linear-gradient(135deg,#EDF5FD,#D6E9F5)",
            border: "1px solid rgba(0,0,0,0.06)",
            minHeight: "220px",
          }}
        >
          {/* Simplified robot / AI illustration in SVG */}
          <svg viewBox="0 0 300 200" className="w-full max-w-xs" aria-hidden="true">
            {/* Screen/monitor */}
            <rect x="40" y="40" width="130" height="90" rx="8" fill="white" stroke="#e5e7eb" strokeWidth="2" />
            <rect x="40" y="40" width="130" height="20" rx="8" fill="#f3f4f6" />
            <circle cx="55" cy="50" r="3" fill="#ef4444" />
            <circle cx="65" cy="50" r="3" fill="#fbbf24" />
            <circle cx="75" cy="50" r="3" fill="#34d399" />
            {/* Pie chart in monitor */}
            <circle cx="105" cy="95" r="25" fill="none" stroke="#4285C7" strokeWidth="10" strokeDasharray="39 39" strokeDashoffset="0" />
            <circle cx="105" cy="95" r="25" fill="none" stroke="#C13A2A" strokeWidth="10" strokeDasharray="24 54" strokeDashoffset="-39" />
            {/* Bar chart */}
            <rect x="145" y="100" width="12" height="20" rx="2" fill="#C13A2A" />
            <rect x="162" y="85" width="12" height="35" rx="2" fill="#4285C7" />
            {/* Robot body */}
            <rect x="190" y="60" width="60" height="70" rx="12" fill="white" stroke="#e5e7eb" strokeWidth="2" />
            {/* Robot head */}
            <rect x="198" y="34" width="44" height="34" rx="8" fill="#4285C7" />
            {/* Robot eyes */}
            <circle cx="210" cy="48" r="5" fill="white" />
            <circle cx="210" cy="48" r="3" fill="#1a1a1a" />
            <circle cx="230" cy="48" r="5" fill="white" />
            <circle cx="230" cy="48" r="3" fill="#1a1a1a" />
            {/* Robot mouth */}
            <rect x="208" y="58" width="24" height="4" rx="2" fill="white" opacity="0.6" />
            {/* Robot screen/chest */}
            <rect x="198" y="75" width="44" height="30" rx="4" fill="#EDF5FD" />
            <rect x="204" y="80" width="14" height="2" rx="1" fill="#C13A2A" />
            <rect x="204" y="85" width="20" height="2" rx="1" fill="#4285C7" />
            <rect x="204" y="90" width="10" height="2" rx="1" fill="#C13A2A" />
            {/* Arms */}
            <rect x="172" y="65" width="20" height="8" rx="4" fill="white" stroke="#e5e7eb" strokeWidth="1.5" />
            <rect x="248" y="65" width="20" height="8" rx="4" fill="white" stroke="#e5e7eb" strokeWidth="1.5" />
            {/* Speech bubble */}
            <rect x="220" y="18" width="65" height="24" rx="6" fill="#C13A2A" />
            <polygon points="230,42 240,42 235,48" fill="#C13A2A" />
            <rect x="228" y="25" width="10" height="2" rx="1" fill="white" />
            <rect x="228" y="30" width="18" height="2" rx="1" fill="white" />
          </svg>
        </div>

        {/* Eyebrow */}
        <div className="eyebrow-line mb-4">AI-Powered Marketing</div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-5">
          Smarter Campaigns, Real Results — All in One Click
        </h2>

        {/* Body */}
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
          Discover how WorldDigital.ai leverages artificial intelligence to craft data-driven marketing
          campaigns that deliver measurable results. From optimizing content and automating performance
          to boosting brand growth, our AI engine helps your business thrive effortlessly — so you can
          focus on what matters most.
        </p>

        {/* CTA */}
        <Link href="/subscribe" className="btn-gradient inline-flex items-center gap-2 py-3.5 px-7">
          Watch Now
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
