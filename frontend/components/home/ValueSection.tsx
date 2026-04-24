import Link from "next/link";

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714a2.25 2.25 0 001.659 1.591L19 14.5M14.25 3.104c.251.023.501.05.75.082M19 14.5l-4.5 4.5M5 14.5L9.5 19" />
      </svg>
    ),
    title: "AI-Generated Creatives",
    desc: "5 unique ad descriptions and images per campaign — generated in seconds.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
      </svg>
    ),
    title: "Multi-Platform Campaigns",
    desc: "One workflow. Three platforms — Meta, Google, and Snapchat.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
    title: "Live Performance Dashboard",
    desc: "Track impressions, clicks, CTR, and spend in real time.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "No Expertise Required",
    desc: "Built for business owners, not marketers. Simple 5-step setup.",
  },
];

export function ValueSection() {
  return (
    <section className="py-24 px-6" style={{ background: "#F8F9FB" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — copy */}
          <div>
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#C13A2A" }}>Why WorldDigital.ai</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6 tracking-tight">
              AI Marketing That Actually Works for Small Business
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-lg">
              Stop wasting budget on agencies that overpromise. Our AI engine generates, optimizes, and manages your digital ad campaigns — 24/7, at a fraction of the cost.
            </p>
            <Link href="/subscribe" className="btn-primary py-4 px-8 text-base inline-flex items-center gap-2 shadow-lg">
              Get Started
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>

          {/* Right — feature grid */}
          <div className="grid grid-cols-2 gap-4">
            {features.map(({ icon, title, desc }, i) => (
              <div
                key={title}
                className="rounded-2xl p-6 transition-shadow hover:shadow-md"
                style={{
                  background: "white",
                  border: "1px solid rgba(0,0,0,0.06)",
                  boxShadow: "0 1px 8px rgba(0,0,0,0.04)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: i % 2 === 0 ? "rgba(193,58,42,0.08)" : "rgba(66,133,199,0.08)",
                    color: i % 2 === 0 ? "#C13A2A" : "#4285C7",
                  }}
                >
                  {icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
