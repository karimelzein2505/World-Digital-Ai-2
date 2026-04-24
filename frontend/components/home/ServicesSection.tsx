import Link from "next/link";

const services = [
  {
    platform: "Meta Ads",
    subtitle: "Facebook & Instagram",
    icon: "𝕄",
    iconBg: "#1877F2",
    iconColor: "white",
    description: "Reach billions on Facebook and Instagram with AI-crafted photo and video ads, lookalike audiences, and retargeting — all automated.",
    features: ["AI Ad Copy & Creatives", "Lookalike Audiences", "Retargeting Campaigns", "A/B Testing"],
    price: "$350",
    href: "/subscribe",
  },
  {
    platform: "Google Ads",
    subtitle: "Search & Display",
    icon: "G",
    iconBg: "white",
    iconColor: "#EA4335",
    iconBorder: "1.5px solid #f0f0f0",
    description: "Capture high-intent buyers with AI-optimized search and display campaigns. Keyword strategy, bid optimization, and ad copy — done for you.",
    features: ["Search & Display", "AI Bid Optimization", "Keyword Strategy", "Performance Max"],
    price: "$350",
    href: "/subscribe",
    featured: true,
  },
  {
    platform: "Snapchat Ads",
    subtitle: "Story & Snap Ads",
    icon: "👻",
    iconBg: "#FFFC00",
    iconColor: "#1a1a1a",
    description: "Engage Gen Z and millennials with AI-generated Snap and Story ads. High engagement, precise targeting, and real-time optimization.",
    features: ["Story & Snap Ads", "Gen Z Targeting", "Video Concepts", "Swipe-Up CTAs"],
    price: "$350",
    href: "/subscribe",
  },
];

export function ServicesSection() {
  return (
    <section className="py-24 px-6" style={{ background: "#EDF5FD" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#C13A2A" }}>Our Platforms</span>
            <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight mb-4">
            One Platform. Every Channel.
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Launch campaigns across all three major ad platforms from a single dashboard — powered by AI.
          </p>
        </div>

        {/* Platform cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {services.map(({ platform, subtitle, icon, iconBg, iconColor, iconBorder, description, features, price, href, featured }) => (
            <div
              key={platform}
              className="rounded-2xl p-7 flex flex-col relative"
              style={{
                background: featured ? "linear-gradient(135deg, #1a2a4a, #0f172a)" : "white",
                border: featured ? "1px solid rgba(66,133,199,0.3)" : "1px solid rgba(0,0,0,0.06)",
                boxShadow: featured ? "0 20px 60px rgba(66,133,199,0.15)" : "0 2px 16px rgba(0,0,0,0.05)",
              }}
            >
              {featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="text-white text-[10px] font-bold px-4 py-1 rounded-full whitespace-nowrap" style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}>Most Popular</span>
                </div>
              )}

              {/* Platform icon + price */}
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black" style={{ background: iconBg, color: iconColor, border: iconBorder }}>
                  {icon}
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black" style={{ color: featured ? "white" : "#111" }}>{price}</span>
                  <span className="text-xs" style={{ color: featured ? "rgba(255,255,255,0.5)" : "#9ca3af" }}>/mo</span>
                </div>
              </div>

              <h3 className="text-xl font-black mb-1" style={{ color: featured ? "white" : "#111827" }}>{platform}</h3>
              <p className="text-sm mb-4" style={{ color: featured ? "rgba(255,255,255,0.5)" : "#9ca3af" }}>{subtitle}</p>
              <p className="text-sm leading-relaxed mb-6" style={{ color: featured ? "rgba(255,255,255,0.7)" : "#6b7280" }}>{description}</p>

              {/* Features */}
              <ul className="space-y-2 mb-8 flex-1">
                {features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm" style={{ color: featured ? "rgba(255,255,255,0.8)" : "#374151" }}>
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="9" stroke={featured ? "rgba(255,255,255,0.2)" : "rgba(66,133,199,0.2)"} strokeWidth="1.5" />
                      <path d="M6.5 10l2.5 2.5 4.5-4.5" stroke={featured ? "#60A5FA" : "#4285C7"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={href}
                className="block w-full text-center py-3 rounded-xl text-sm font-semibold transition-all"
                style={featured
                  ? { background: "linear-gradient(to right, #4285C7, #C13A2A)", color: "white" }
                  : { background: "rgba(66,133,199,0.08)", color: "#4285C7" }
                }
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>

        {/* Bundle CTA */}
        <div
          className="rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ background: "linear-gradient(135deg, #FDE8E2, #E8F4FD)", border: "1px solid rgba(193,58,42,0.1)" }}
        >
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: "#C13A2A" }}>Best Value</p>
            <h3 className="text-2xl font-black text-gray-900 mb-1">All 3 Platforms Bundle</h3>
            <p className="text-gray-500 text-sm">Meta + Google + Snapchat — one bill, full coverage.</p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <div className="text-right">
              <p className="text-4xl font-black text-gray-900">$700</p>
              <p className="text-sm text-gray-500">/month</p>
            </div>
            <Link href="/subscribe" className="btn-primary py-3.5 px-7 text-sm shadow-lg whitespace-nowrap">Subscribe Now</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
