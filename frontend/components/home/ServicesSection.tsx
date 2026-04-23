const platforms = [
  {
    name: "Google Ads",
    color: "from-blue-500 to-cyan-500",
    bgLight: "bg-blue-50",
    textColor: "text-blue-700",
    description:
      "Dominate search results with AI-optimized campaigns. Smart bidding, keyword expansion, and conversion tracking — automated.",
    features: [
      "Search & Shopping campaigns",
      "Smart bidding strategies",
      "Negative keyword management",
      "Performance Max campaigns",
    ],
  },
  {
    name: "Meta Ads",
    color: "from-blue-600 to-indigo-600",
    bgLight: "bg-indigo-50",
    textColor: "text-indigo-700",
    description:
      "Reach your ideal customers across Facebook and Instagram with precisely targeted ads and automated creative testing.",
    features: [
      "Facebook & Instagram ads",
      "Lookalike audiences",
      "Dynamic creative optimization",
      "Retargeting campaigns",
    ],
  },
  {
    name: "Snapchat Ads",
    color: "from-yellow-400 to-orange-400",
    bgLight: "bg-yellow-50",
    textColor: "text-yellow-700",
    description:
      "Tap into younger, high-engagement audiences with AI-crafted Snap ads built for mobile-first experiences.",
    features: [
      "Story & Snap ads",
      "AR lens campaigns",
      "Goal-based bidding",
      "Audience Insights",
    ],
  },
];

const automations = [
  { label: "Ad creation", icon: "✦" },
  { label: "Content generation", icon: "✦" },
  { label: "Visual design", icon: "✦" },
  { label: "Bid optimization", icon: "✦" },
  { label: "Audience targeting", icon: "✦" },
  { label: "A/B testing", icon: "✦" },
  { label: "Analytics reporting", icon: "✦" },
  { label: "Budget allocation", icon: "✦" },
];

export function ServicesSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="badge mb-4">Platform Coverage</span>
          <h2 className="section-heading text-gray-900 mb-4">
            One platform.{" "}
            <span className="gradient-text">Every major ad network.</span>
          </h2>
          <p className="section-subheading mx-auto">
            We automate your presence across every channel that matters to your customers —
            from first click to final conversion.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {platforms.map(({ name, color, bgLight, textColor, description, features }) => (
            <div key={name} className="card-hover flex flex-col">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4`} aria-hidden="true">
                <span className="text-white font-bold text-sm">{name[0]}</span>
              </div>
              <span className={`text-xs font-bold uppercase tracking-wider ${textColor} ${bgLight} px-2.5 py-1 rounded-full self-start mb-3`}>
                {name}
              </span>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{description}</p>
              <ul className="space-y-2">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-accent-500 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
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
        <div className="bg-white rounded-2xl border border-gray-100 p-8">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider text-center mb-6">
            Everything automated for you
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {automations.map(({ label }) => (
              <div key={label} className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-sm font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
