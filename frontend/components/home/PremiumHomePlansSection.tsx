import Link from "next/link";
import { PlatformIcon } from "@/components/PlatformIcon";

const plans = [
  {
    name: "Single Channel",
    tagline: "Pick the platform that fits your audience",
    price: "$350",
    platforms: ["google", "meta", "snapchat"] as const,
    bullets: [
      "AI-powered content creation",
      "Smart ad design automation",
      "Data-driven campaign analytics",
      "Real-time performance optimization",
      "Dedicated 24/7 support",
    ],
    cta: "Choose Channel",
    href: "/subscribe",
  },
  {
    name: "Omnichannel",
    tagline: "Google + Meta + Snapchat unified",
    price: "$700",
    badge: "Best Value",
    platforms: ["google", "meta", "snapchat"] as const,
    bullets: [
      "All three platforms included",
      "Unified analytics dashboard",
      "Multi-platform campaign generation",
      "Optimized cross-platform budget",
      "Dedicated priority support",
    ],
    cta: "Get Omnichannel",
    href: "/subscribe",
    featured: true,
  },
  {
    name: "Auto SEO",
    tagline: "AI-driven search visibility add-on",
    price: "$99",
    suffix: "/mo add-on",
    bullets: [
      "SEO content automation",
      "Keyword visibility tracking",
      "AI-search optimization",
      "Google & ChatGPT visibility",
      "Perplexity AI optimization",
    ],
    cta: "Add Auto SEO",
    href: "/subscribe",
    accent: "#059669",
  },
];

export function PremiumHomePlansSection() {
  return (
    <section className="py-24 lg:py-32 px-6" style={{ background: "white" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold mb-3" style={{ color: "#1D7FE8" }}>Simple Pricing</p>
          <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-4" style={{ color: "#111827" }}>
            Simple plans for every growth stage.
          </h2>
          <p className="text-lg" style={{ color: "#4B5563" }}>
            No hidden fees. No setup costs. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {plans.map(({ name, tagline, price, suffix, badge, platforms, bullets, cta, href, featured, accent }) => (
            <div
              key={name}
              className="rounded-3xl p-7 flex flex-col relative transition-all hover:-translate-y-0.5"
              style={{
                background: featured ? "linear-gradient(160deg, #111827, #1E2D4E)" : "white",
                border: featured ? "1.5px solid rgba(255,255,255,0.06)" : "1.5px solid #E5EAF2",
                boxShadow: featured ? "0 24px 64px rgba(15,23,42,0.2)" : "0 2px 16px rgba(15,23,42,0.05)",
              }}
            >
              {badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span
                    className="px-4 py-1.5 rounded-full text-[11px] font-black text-white whitespace-nowrap"
                    style={{ background: "linear-gradient(90deg, #1D7FE8, #C93434)" }}
                  >
                    {badge}
                  </span>
                </div>
              )}

              {platforms && (
                <div className="flex gap-1.5 mb-5">
                  {platforms.map((p) => (
                    <div
                      key={p}
                      className="rounded-xl overflow-hidden"
                      style={{ border: featured ? "1.5px solid rgba(255,255,255,0.1)" : "1.5px solid #E5EAF2" }}
                    >
                      <PlatformIcon platform={p} size={32} rounded="rounded-xl" />
                    </div>
                  ))}
                </div>
              )}

              {!platforms && (
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: "rgba(5,150,105,0.1)", color: "#059669" }}
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              )}

              <h3
                className="text-xl font-black mb-1"
                style={{ color: featured ? "white" : "#111827" }}
              >
                {name}
              </h3>
              <p
                className="text-sm mb-5"
                style={{ color: featured ? "rgba(255,255,255,0.45)" : "#9CA3AF" }}
              >
                {tagline}
              </p>

              <div className="mb-6">
                <span
                  className="text-4xl font-black"
                  style={{ color: featured ? "white" : "#111827" }}
                >
                  {price}
                </span>
                <span
                  className="text-sm ml-1"
                  style={{ color: featured ? "rgba(255,255,255,0.4)" : "#9CA3AF" }}
                >
                  {suffix || "/month"}
                </span>
              </div>

              <ul className="space-y-2.5 mb-8 flex-1">
                {bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2.5 text-sm"
                    style={{ color: featured ? "rgba(255,255,255,0.75)" : "#374151" }}
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7" fill={featured ? "rgba(96,165,250,0.12)" : accent ? "rgba(5,150,105,0.1)" : "rgba(29,127,232,0.1)"} />
                      <path
                        d="M5 8l2 2 4-4"
                        stroke={featured ? "#60A5FA" : accent || "#1D7FE8"}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {b}
                  </li>
                ))}
              </ul>

              <Link
                href={href}
                className="block text-center py-3.5 rounded-full text-sm font-bold transition-all hover:opacity-90 active:scale-[0.98]"
                style={
                  featured
                    ? { background: "linear-gradient(90deg,#1D7FE8,#C93434)", color: "white", boxShadow: "0 6px 24px rgba(201,52,52,0.25)" }
                    : accent
                    ? { background: "rgba(5,150,105,0.08)", color: accent, border: "1.5px solid rgba(5,150,105,0.2)" }
                    : { background: "#F7FAFC", color: "#1D7FE8", border: "1.5px solid #BFDBFE" }
                }
              >
                {cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-sm" style={{ color: "#9CA3AF" }}>
            Need a custom solution?{" "}
            <Link href="/subscribe" className="font-semibold hover:underline" style={{ color: "#1D7FE8" }}>
              Contact us for Enterprise pricing →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
