import Link from "next/link";

const stats = [
  { value: "3×", label: "Average ROI" },
  { value: "500+", label: "Businesses served" },
  { value: "24/7", label: "AI optimization" },
];

const platforms = [
  { name: "Meta", icon: "𝕄", color: "#1877F2" },
  { name: "Google", icon: "G", color: "#EA4335" },
  { name: "Snapchat", icon: "👻", color: "#FFFC00", textColor: "#333" },
];

export function HeroSection() {
  return (
    <section
      className="relative pt-16 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #F8F9FB 0%, #EAF3FB 60%, #E4EEF8 100%)",
        minHeight: "100svh",
      }}
    >
      {/* Subtle background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20" style={{ background: "radial-gradient(circle, #C13A2A 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-15" style={{ background: "radial-gradient(circle, #4285C7 0%, transparent 70%)", transform: "translate(-30%, 30%)" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left column — copy */}
          <div>
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-8 h-px" style={{ background: "#C13A2A" }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#C13A2A" }}>
                AI-Powered Digital Marketing
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-[1.05] mb-6 tracking-tight">
              Effortless Campaigns.{" "}
              <span style={{ background: "linear-gradient(135deg, #4285C7, #C13A2A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Real Results.
              </span>
            </h1>

            {/* Body */}
            <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-lg">
              Provide your business details once. Our AI crafts and launches tailored ad campaigns across Google, Meta, and Snapchat — automatically.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link href="/subscribe" className="btn-primary text-base py-4 px-8 shadow-lg">
                Start for Free
              </Link>
              <Link href="/services" className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors">
                See how it works
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 mb-8 pt-8 border-t border-gray-200">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <p className="text-3xl font-black text-gray-900 mb-1">{value}</p>
                  <p className="text-xs text-gray-500">{label}</p>
                </div>
              ))}
            </div>

            {/* Platform trust badges */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 font-medium">Runs on</span>
              {platforms.map(({ name, icon, color, textColor }) => (
                <div key={name} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold" style={{ background: `${color}18`, color: textColor || color }}>
                  <span>{icon}</span>
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — analytics dashboard mockup */}
          <div className="relative hidden lg:block">
            {/* Glow behind card */}
            <div className="absolute inset-0 rounded-3xl opacity-30 blur-3xl" style={{ background: "linear-gradient(135deg, #4285C7, #C13A2A)" }} />

            <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ background: "#0F172A", border: "1px solid rgba(255,255,255,0.08)" }}>
              {/* Dashboard top bar */}
              <div className="flex items-center justify-between px-5 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  <span className="ml-3 text-xs text-gray-400 font-medium">WorldDigital.ai — Analytics</span>
                </div>
                <span className="text-xs text-gray-500">Live</span>
              </div>

              {/* KPI cards */}
              <div className="grid grid-cols-3 gap-px p-px" style={{ background: "rgba(255,255,255,0.05)" }}>
                {[
                  { label: "Impressions", value: "847K", change: "+24%", color: "#4285C7" },
                  { label: "Clicks", value: "31.2K", change: "+18%", color: "#C13A2A" },
                  { label: "Conversions", value: "2,840", change: "+31%", color: "#10B981" },
                ].map(({ label, value, change, color }) => (
                  <div key={label} className="px-4 py-4" style={{ background: "#111827" }}>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">{label}</p>
                    <p className="text-2xl font-black text-white mb-1">{value}</p>
                    <span className="text-[10px] font-semibold" style={{ color }}>{change} vs last mo</span>
                  </div>
                ))}
              </div>

              {/* Chart area */}
              <div className="px-5 py-4" style={{ background: "#111827" }}>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold text-gray-300">Campaign Performance</p>
                  <div className="flex gap-3 text-[10px] text-gray-500">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />Clicks</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400 inline-block" />Spend</span>
                  </div>
                </div>
                <div className="h-28 relative">
                  <svg viewBox="0 0 400 110" className="w-full h-full" preserveAspectRatio="none">
                    {/* Grid lines */}
                    {[0,1,2,3].map(i => (
                      <line key={i} x1="0" y1={27*i+5} x2="400" y2={27*i+5} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                    ))}
                    {/* Spend area */}
                    <path d="M0,90 Q40,80 80,70 Q120,60 160,65 Q200,70 240,50 Q280,30 320,40 Q360,50 400,30 L400,110 L0,110 Z" fill="rgba(193,58,42,0.15)" />
                    <path d="M0,90 Q40,80 80,70 Q120,60 160,65 Q200,70 240,50 Q280,30 320,40 Q360,50 400,30" fill="none" stroke="#C13A2A" strokeWidth="2" />
                    {/* Clicks area */}
                    <path d="M0,95 Q40,75 80,80 Q120,85 160,55 Q200,25 240,35 Q280,45 320,20 Q360,10 400,15 L400,110 L0,110 Z" fill="rgba(66,133,199,0.15)" />
                    <path d="M0,95 Q40,75 80,80 Q120,85 160,55 Q200,25 240,35 Q280,45 320,20 Q360,10 400,15" fill="none" stroke="#4285C7" strokeWidth="2" />
                  </svg>
                </div>
              </div>

              {/* Platform breakdown */}
              <div className="px-5 pb-4 pt-1 grid grid-cols-3 gap-2" style={{ background: "#0F172A" }}>
                {[
                  { name: "Meta", pct: 42, color: "#1877F2" },
                  { name: "Google", pct: 35, color: "#EA4335" },
                  { name: "Snapchat", pct: 23, color: "#FFFC00" },
                ].map(({ name, pct, color }) => (
                  <div key={name} className="text-center">
                    <p className="text-[10px] text-gray-500 mb-1">{name}</p>
                    <div className="h-1 rounded-full bg-gray-800 mb-1">
                      <div className="h-1 rounded-full" style={{ width: `${pct}%`, background: color }} />
                    </div>
                    <p className="text-xs font-bold text-white">{pct}%</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
