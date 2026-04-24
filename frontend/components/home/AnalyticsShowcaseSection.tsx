const metrics = [
  { label: "Impressions", value: "124.8K", change: "+22%", color: "#1D7FE8" },
  { label: "Clicks", value: "4,231", change: "+17%", color: "#059669" },
  { label: "CTR", value: "3.39%", change: "+0.8 pts", color: "#7C3AED" },
  { label: "Avg CPC", value: "$0.84", change: "-12%", color: "#C93434" },
  { label: "Total Spend", value: "$3,554", change: "On budget", color: "#EA580C" },
  { label: "Conversions", value: "312", change: "+34%", color: "#059669" },
  { label: "ROAS", value: "4.2×", change: "+0.6×", color: "#1D7FE8" },
  { label: "AI Status", value: "Active", change: "Optimizing", color: "#34D399" },
];

const chartBars = [40, 55, 35, 70, 60, 85, 75, 90, 65, 80, 95, 72];

export function AnalyticsShowcaseSection() {
  return (
    <section className="py-24 lg:py-32 px-6" style={{ background: "#F7FAFC" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <div>
            <p className="text-sm font-semibold mb-3" style={{ color: "#1D7FE8" }}>Real-Time Analytics</p>
            <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-5" style={{ color: "#111827" }}>
              Know exactly what your campaigns are doing.
            </h2>
            <p className="text-lg mb-8 leading-relaxed" style={{ color: "#4B5563" }}>
              Track performance, spend, clicks, conversions, and optimization status across every platform from one dashboard.
            </p>
            <ul className="space-y-3">
              {[
                "Live impression and click data across all platforms",
                "AI-powered budget reallocation based on performance",
                "Conversion tracking and ROAS reporting",
                "Weekly performance summaries delivered to your inbox",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm" style={{ color: "#374151" }}>
                  <svg className="w-5 h-5 shrink-0 mt-0.5" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="9" fill="#DBEAFE" />
                    <path d="M6.5 10l2.5 2.5 4.5-5" stroke="#1D7FE8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Dashboard mockup */}
          <div
            className="rounded-3xl p-6 relative"
            style={{
              background: "#111827",
              boxShadow: "0 32px 80px rgba(15,23,42,0.24), 0 0 0 1px rgba(255,255,255,0.04)",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs font-semibold mb-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>Performance Dashboard</p>
                <p className="text-base font-bold text-white">All Campaigns — Last 30 Days</p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-semibold" style={{ color: "#34D399" }}>Live</span>
              </div>
            </div>

            {/* Metric cards */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {metrics.map(({ label, value, change, color }) => (
                <div
                  key={label}
                  className="rounded-2xl p-3"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <p className="text-[10px] font-medium mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</p>
                  <p className="text-base font-black text-white">{value}</p>
                  <p className="text-[10px] font-semibold mt-0.5" style={{ color }}>↑ {change}</p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div
              className="rounded-2xl p-4"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-semibold text-white">Impressions Over Time</p>
                <div className="flex items-center gap-3">
                  {[{ label: "Google", color: "#1D7FE8" }, { label: "Meta", color: "#0866FF" }, { label: "Snap", color: "#FFAA00" }].map(({ label, color }) => (
                    <div key={label} className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ background: color }} />
                      <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-end gap-1.5 h-20">
                {chartBars.map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col justify-end gap-0.5">
                    <div
                      className="rounded-sm transition-all"
                      style={{
                        height: `${h * 0.6}%`,
                        background: i % 3 === 0 ? "#1D7FE8" : i % 3 === 1 ? "#0866FF" : "#FFAA00",
                        opacity: 0.8,
                      }}
                    />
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
