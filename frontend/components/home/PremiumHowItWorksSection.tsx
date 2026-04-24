const steps = [
  {
    num: "01",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Upload Your Logo",
    desc: "Add your brand identity. Our AI uses it as the visual anchor for every piece of content it creates.",
  },
  {
    num: "02",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: "Select Your Category",
    desc: "Choose your industry and business type. This tells our AI the right tone, messaging style, and offer framing.",
  },
  {
    num: "03",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    title: "Pick Subcategories",
    desc: "Narrow down your niche. The AI tailors campaign angles specifically to your customer segment and offers.",
  },
  {
    num: "04",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    title: "Add Website & Location",
    desc: "Connect your online presence and service area so the AI can personalize campaigns with real business context.",
  },
  {
    num: "05",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Review & Launch",
    desc: "Browse your AI-generated ad descriptions, visuals, and video concepts. Approve and launch in one click.",
  },
];

export function PremiumHowItWorksSection() {
  return (
    <section className="py-24 lg:py-32 px-6" style={{ background: "white" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold mb-3" style={{ color: "#1D7FE8" }}>How It Works</p>
          <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-4" style={{ color: "#111827" }}>
            From business info to live campaign in five simple steps.
          </h2>
          <p className="text-lg" style={{ color: "#4B5563" }}>
            Give WorldDigital.ai the basics. The platform generates the assets, structure, and campaign options you need to launch.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-4">
          {steps.map(({ num, icon, title, desc }, i) => (
            <div key={num} className="relative group">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-10 left-[calc(50%+32px)] right-[-50%] h-px z-0"
                  style={{ background: "linear-gradient(to right, #E5EAF2, transparent)" }}
                />
              )}

              <div
                className="relative z-10 rounded-3xl p-6 flex flex-col items-start transition-all hover:-translate-y-1"
                style={{
                  background: "#F7FAFC",
                  border: "1.5px solid #E5EAF2",
                  boxShadow: "0 2px 12px rgba(15,23,42,0.04)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all group-hover:scale-110"
                  style={{ background: "linear-gradient(135deg,#EEF6FF,#F0F9FF)", color: "#1D7FE8", border: "1px solid #BFDBFE" }}
                >
                  {icon}
                </div>
                <span className="text-[11px] font-black mb-1.5" style={{ color: "#9CA3AF", letterSpacing: "0.08em" }}>{num}</span>
                <h3 className="text-sm font-bold mb-2" style={{ color: "#111827" }}>{title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#6B7280" }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
