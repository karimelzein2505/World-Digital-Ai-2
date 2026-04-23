import Link from "next/link";

const platforms = [
  { name: "Snapchat", price: "$350", color: "#FFFC00", bg: "#FFF9E6", icon: "👻" },
  { name: "Meta", price: "$350", color: "#0866FF", bg: "#E8F0FF", icon: "𝕄" },
  { name: "Google", price: "$350", color: "#EA4335", bg: "#FEE8E6", icon: "G" },
  { name: "All", price: "$700", color: "#8B5CF6", bg: "#EDE9FE", icon: "🌐" },
];

export function HeroSection() {
  return (
    <section
      className="relative pt-16 overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #FDE8E2 0%, #EAF3FB 45%, #D6E9F5 100%)",
        minHeight: "100svh",
      }}
    >
      {/* Floating social icons — decorative */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Snapchat top-left */}
        <div
          className="absolute top-28 left-6 w-12 h-12 rounded-xl shadow-lg flex items-center justify-center text-xl animate-[float_6s_ease-in-out_infinite]"
          style={{ background: "#FFFC00" }}
        >
          👻
        </div>
        {/* Facebook top-right */}
        <div
          className="absolute top-32 right-8 w-10 h-10 rounded-lg shadow-lg flex items-center justify-center text-white font-black text-lg animate-[float_7s_ease-in-out_0.5s_infinite]"
          style={{ background: "#1877F2" }}
        >
          f
        </div>
        {/* Instagram mid-left */}
        <div
          className="absolute top-1/2 left-4 w-9 h-9 rounded-lg shadow-lg flex items-center justify-center animate-[float_8s_ease-in-out_1s_infinite]"
          style={{
            background: "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",
          }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </div>
        {/* Google mid-right */}
        <div
          className="absolute top-1/2 right-4 w-9 h-9 rounded-full shadow-lg flex items-center justify-center text-xs font-black animate-[float_9s_ease-in-out_1.5s_infinite]"
          style={{ background: "white", color: "#EA4335" }}
        >
          G
        </div>
        {/* Red blob top-right */}
        <div
          className="absolute top-16 right-0 w-32 h-32 rounded-full opacity-30"
          style={{ background: "#C13A2A", filter: "blur(50px)" }}
        />
        <div
          className="absolute bottom-48 left-0 w-40 h-40 rounded-full opacity-20"
          style={{ background: "#4285C7", filter: "blur(60px)" }}
        />
      </div>

      <div className="relative max-w-lg mx-auto px-6 pt-16 pb-10 text-center">
        {/* Eyebrow */}
        <p className="eyebrow-line justify-center mb-5" style={{ color: "#C13A2A" }}>
          Transform Your Business with AI-Driven Marketing
        </p>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight mb-5">
          Effortless Campaigns, Stunning Content, and Real Results All In One Platform
        </h1>

        {/* Body */}
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
          Boost your brand in just 5 simple steps. Provide your logo, business category, subcategory,
          website URL, and physical location, and our AI-driven platform will craft and launch tailored
          marketing campaigns. Relax and watch your business grow effortlessly.
        </p>

        {/* Platform pricing badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {platforms.map(({ name, price, color, bg, icon }) => (
            <div
              key={name}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-full"
              style={{ background: bg, border: `1px solid ${color}22` }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-base shadow-sm"
                style={{ background: bg }}
              >
                {icon}
              </div>
              <span className="text-xs font-bold" style={{ color }}>
                {price}
                <span className="text-[9px] font-normal text-gray-500">/month</span>
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link href="/subscribe" className="btn-primary text-base py-4 px-10 shadow-xl">
          Subscribe Now
        </Link>

        {/* Carousel dots */}
        <div className="flex items-center justify-center gap-1.5 mt-6">
          <div className="w-5 h-1.5 rounded-full" style={{ background: "#C13A2A" }} />
          <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
          <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
          <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
        </div>
      </div>

      {/* Analytics dashboard mockup */}
      <div className="mx-4 sm:mx-auto sm:max-w-lg mb-0">
        <div
          className="rounded-2xl overflow-hidden shadow-2xl"
          style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)" }}
        >
          {/* Dashboard header */}
          <div className="px-4 pt-3 pb-2" style={{ borderBottom: "1px solid #f0f0f0" }}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded" style={{ background: "#FFFC00" }} />
                <span className="text-xs font-semibold text-gray-800">Snapchat Analytics Dashboard</span>
              </div>
              <div className="w-3 h-3 rounded-full bg-gray-200" />
            </div>
            <p className="text-[10px] text-gray-400">Monitor your digital marketing performance across all platforms</p>
            <div className="flex gap-1 mt-2">
              {["Snapchat","Meta","Google","Combined"].map((tab, i) => (
                <span
                  key={tab}
                  className="text-[9px] font-semibold px-2 py-0.5 rounded-full"
                  style={i === 0
                    ? { background: "#FFFC00", color: "#333" }
                    : { background: "#f3f4f6", color: "#6b7280" }
                  }
                >
                  {tab}
                </span>
              ))}
            </div>
          </div>
          {/* Metrics */}
          <div className="px-4 py-3 grid grid-cols-3 gap-2" style={{ borderBottom: "1px solid #f0f0f0" }}>
            {[
              { label: "Impressions", value: "3.7k+" },
              { label: "Clicks", value: "2.3k+" },
              { label: "CTR", value: "2.01%" },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-[9px] text-gray-400">{label}</p>
                <p className="text-sm font-bold text-gray-900">{value}</p>
              </div>
            ))}
          </div>
          {/* Chart placeholder */}
          <div className="px-4 py-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-[9px] font-semibold text-gray-700 mb-1">Impressions &amp; Clicks Trend</p>
                <p className="text-[8px] text-gray-400 mb-2">Quick Analytics of Impressions and Trends</p>
                <div className="h-14 relative">
                  <svg viewBox="0 0 100 40" className="w-full h-full" preserveAspectRatio="none">
                    <path d="M0,35 Q10,20 20,28 Q30,36 40,18 Q50,0 60,15 Q70,30 80,10 L100,18 L100,40 L0,40 Z" fill="rgba(66,133,199,0.15)" />
                    <path d="M0,35 Q10,20 20,28 Q30,36 40,18 Q50,0 60,15 Q70,30 80,10 L100,18" fill="none" stroke="#4285C7" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
              <div>
                <p className="text-[9px] font-semibold text-gray-700 mb-1">CTR Over Time</p>
                <p className="text-[8px] text-gray-400 mb-2">Click Rate Performance Summary</p>
                <div className="h-14 relative">
                  <svg viewBox="0 0 100 40" className="w-full h-full" preserveAspectRatio="none">
                    <path d="M0,38 Q15,35 25,30 Q35,25 45,22 Q60,18 70,12 Q85,6 100,5 L100,40 L0,40 Z" fill="rgba(193,58,42,0.1)" />
                    <path d="M0,38 Q15,35 25,30 Q35,25 45,22 Q60,18 70,12 Q85,6 100,5" fill="none" stroke="#C13A2A" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
}
