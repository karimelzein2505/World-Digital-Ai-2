const platforms = [
  {
    name: "Google Ads",
    gradient: "linear-gradient(135deg,#3B82F6,#06b6d4)",
    iconColor: "#60a5fa",
    description: "Dominate search results with AI-optimized campaigns. Smart bidding, keyword expansion, and conversion tracking — automated.",
    features: [
      "Search & Shopping campaigns",
      "Smart bidding strategies",
      "Negative keyword management",
      "Performance Max campaigns",
    ],
  },
  {
    name: "Meta Ads",
    gradient: "linear-gradient(135deg,#4f46e5,#7c3aed)",
    iconColor: "#a78bfa",
    description: "Reach your ideal customers across Facebook and Instagram with precisely targeted ads and automated creative testing.",
    features: [
      "Facebook & Instagram ads",
      "Lookalike audiences",
      "Dynamic creative optimization",
      "Retargeting campaigns",
    ],
  },
  {
    name: "Snapchat Ads",
    gradient: "linear-gradient(135deg,#f59e0b,#ef4444)",
    iconColor: "#fbbf24",
    description: "Tap into younger, high-engagement audiences with AI-crafted Snap ads built for mobile-first experiences.",
    features: [
      "Story & Snap ads",
      "AR lens campaigns",
      "Goal-based bidding",
      "Audience Insights",
    ],
  },
];

const automations = [
  "Ad creation",
  "Content generation",
  "Visual design",
  "Bid optimization",
  "Audience targeting",
  "A/B testing",
  "Analytics reporting",
  "Budget allocation",
];

export function ServicesSection() {
  return (
    <section className="py-28" style={{ background: "#0B0F19" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="badge mb-4">Platform Coverage</span>
          <h2 className="section-heading mb-4">
            One platform.{" "}
            <span className="gradient-text">Every major ad network.</span>
          </h2>
          <p className="section-subheading mx-auto">
            We automate your presence across every channel that matters — from first click to final conversion.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {platforms.map(({ name, gradient, iconColor, description, features }) => (
            <div key={name} className="card-hover flex flex-col">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 shrink-0 text-sm font-black text-white"
                style={{ background: gradient }}
              >
                {name[0]}
              </div>
              <h3 className="font-bold text-white text-lg mb-3">{name}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">{description}</p>
              <ul className="space-y-2">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-gray-400">
                    <svg className="w-4 h-4 text-accent-400 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Automation pills */}
        <div
          className="rounded-2xl p-8"
          style={{ background: "#151C2E", border: "1px solid rgba(255,255,255,0.07)" }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-center mb-6" style={{ color: "rgba(255,255,255,0.3)" }}>
            Everything automated for you
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {automations.map((label) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-gray-300"
                style={{
                  background: "rgba(59,130,246,0.08)",
                  border: "1px solid rgba(59,130,246,0.18)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-400" aria-hidden="true" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
