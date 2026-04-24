"use client";

const descriptions = [
  "Transform your business with precision marketing — reaching customers where it matters most, at exactly the right moment.",
  "Grow your brand with AI-powered campaigns tailored to your industry, audience, and goals. No experience needed.",
  "Launch ads that convert. Our AI writes the copy, designs the visuals, and optimizes in real time.",
];

const visuals = [
  { label: "Visual 1", style: { background: "linear-gradient(135deg,#1D7FE8 0%,#0F4C8A 100%)" } },
  { label: "Visual 2", style: { background: "linear-gradient(135deg,#C93434 0%,#7F1D1D 100%)" } },
  { label: "Visual 3", style: { background: "linear-gradient(135deg,#059669 0%,#064E3B 100%)" } },
  { label: "Visual 4", style: { background: "linear-gradient(135deg,#7C3AED 0%,#4C1D95 100%)" } },
  { label: "Visual 5", style: { background: "linear-gradient(135deg,#EA580C 0%,#7C2D12 100%)" } },
];

export function ProductShowcaseSection() {
  return (
    <section className="py-24 lg:py-32 px-6" style={{ background: "white" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold mb-3" style={{ color: "#1D7FE8" }}>What Gets Generated</p>
          <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-4" style={{ color: "#111827" }}>
            Generate the campaign assets your business needs.
          </h2>
          <p className="text-lg" style={{ color: "#4B5563" }}>
            Every campaign produces five ad descriptions, five visual creatives, and optional video concepts — ready to review and launch.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Panel 1 — Descriptions */}
          <div
            className="rounded-3xl p-6"
            style={{ background: "#F7FAFC", border: "1.5px solid #E5EAF2" }}
          >
            <div className="flex items-center gap-2 mb-5">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: "#EEF6FF", color: "#1D7FE8" }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Ad Descriptions</p>
                <p className="text-xs text-gray-400">5 per campaign</p>
              </div>
            </div>
            <div className="space-y-3">
              {descriptions.map((d, i) => (
                <div
                  key={i}
                  className="p-3 rounded-2xl text-xs leading-relaxed transition-all"
                  style={{
                    background: i === 0 ? "white" : "rgba(255,255,255,0.5)",
                    border: i === 0 ? "1.5px solid #1D7FE8" : "1px solid #E5EAF2",
                    color: "#374151",
                    boxShadow: i === 0 ? "0 2px 12px rgba(29,127,232,0.1)" : "none",
                  }}
                >
                  {d}
                  {i === 0 && (
                    <div className="mt-2 flex justify-end">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "#EEF6FF", color: "#1D7FE8" }}>Selected</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Panel 2 — Visuals */}
          <div
            className="rounded-3xl p-6"
            style={{ background: "#F7FAFC", border: "1.5px solid #E5EAF2" }}
          >
            <div className="flex items-center gap-2 mb-5">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: "#FEF2F2", color: "#C93434" }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Visual Creatives</p>
                <p className="text-xs text-gray-400">5 per campaign</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {visuals.slice(0, 4).map((v, i) => (
                <div
                  key={v.label}
                  className="aspect-square rounded-2xl flex items-center justify-center relative overflow-hidden transition-all"
                  style={{
                    ...v.style,
                    outline: i === 0 ? "2.5px solid #C93434" : "none",
                    outlineOffset: "2px",
                  }}
                >
                  <svg className="w-6 h-6 opacity-30" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {i === 0 && (
                    <div className="absolute bottom-1.5 right-1.5 w-5 h-5 rounded-full bg-white flex items-center justify-center">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12" stroke="#C93434" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div
              className="mt-2 rounded-2xl overflow-hidden aspect-[5/2] flex items-center justify-center"
              style={visuals[4].style}
            >
              <svg className="w-5 h-5 opacity-30" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              </svg>
            </div>
          </div>

          {/* Panel 3 — Package */}
          <div
            className="rounded-3xl p-6 flex flex-col"
            style={{ background: "linear-gradient(160deg, #111827, #1E2D4E)", border: "1.5px solid rgba(255,255,255,0.05)" }}
          >
            <div className="flex items-center gap-2 mb-5">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.1)", color: "white" }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-white">Your Campaign</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>Ready to launch</p>
              </div>
            </div>

            <div className="space-y-3 flex-1">
              {[
                { label: "5 ad descriptions", icon: "✓", done: true },
                { label: "5 visual creatives", icon: "✓", done: true },
                { label: "Video/reel concepts", icon: "✓", done: true },
                { label: "Platform: Meta + Google", icon: "✓", done: true },
                { label: "Budget optimization", icon: "◉", done: false },
              ].map(({ label, icon, done }) => (
                <div key={label} className="flex items-center gap-3">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0"
                    style={{
                      background: done ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.08)",
                      color: done ? "#34D399" : "rgba(255,255,255,0.3)",
                    }}
                  >
                    {icon}
                  </span>
                  <span className="text-sm" style={{ color: done ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.3)" }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="mt-6 p-4 rounded-2xl flex items-center justify-between"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div>
                <p className="text-white font-black text-xl">$350</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>/month, single channel</p>
              </div>
              <div
                className="px-4 py-2 rounded-full text-sm font-bold"
                style={{ background: "linear-gradient(90deg,#1D7FE8,#C93434)", color: "white" }}
              >
                Add to Cart
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
