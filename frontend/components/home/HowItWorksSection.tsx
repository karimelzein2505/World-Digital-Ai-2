type HowItWorksSectionProps = {
  id?: string;
};

const steps = [
  {
    title: "Upload Logo",
    description: "Upload your business logo to maintain brand consistency across all visuals and campaigns.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="20" stroke="url(#grad1)" strokeWidth="2" />
        <path d="M24 30V18M18 24l6-6 6 6" stroke="url(#grad2)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="grad1" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" />
            <stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
          <linearGradient id="grad2" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" />
            <stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    title: "Select Categories",
    description: "Select your industry category to ensure your marketing is tailored to your niche.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <rect x="8" y="8" width="14" height="14" rx="3" stroke="#C13A2A" strokeWidth="2" />
        <rect x="26" y="8" width="14" height="14" rx="3" stroke="#4285C7" strokeWidth="2" />
        <rect x="8" y="26" width="14" height="14" rx="3" stroke="#4285C7" strokeWidth="2" />
        <rect x="26" y="26" width="14" height="14" rx="3" stroke="#C13A2A" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Choose Subcategories",
    description: "Refine your focus by choosing subcategories that best represent your specific business offerings.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <circle cx="12" cy="16" r="3" fill="#C13A2A" />
        <circle cx="12" cy="24" r="3" fill="#4285C7" />
        <circle cx="12" cy="32" r="3" fill="#C13A2A" />
        <path d="M20 16h16M20 24h20M20 32h12" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Share Website URL",
    description: "Share your website URL to drive traffic and integrate seamlessly with your campaigns.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <path d="M20 28a8 8 0 000-11.31l-2.83 2.83a4 4 0 010 5.66" stroke="#C13A2A" strokeWidth="2" strokeLinecap="round" />
        <path d="M28 20a8 8 0 000 11.31l2.83-2.83a4 4 0 010-5.66" stroke="#4285C7" strokeWidth="2" strokeLinecap="round" />
        <path d="M26 22l-4 4" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Business Physical Location",
    description: "Input your physical location to target local audiences effectively and boost engagement.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <path d="M24 12c-5.52 0-10 4.48-10 10 0 7.5 10 18 10 18s10-10.5 10-18c0-5.52-4.48-10-10-10z" stroke="#C13A2A" strokeWidth="2" />
        <circle cx="24" cy="22" r="3.5" stroke="#4285C7" strokeWidth="2" />
      </svg>
    ),
  },
];

export function HowItWorksSection({ id = "how-it-works" }: HowItWorksSectionProps) {
  return (
    <section
      id={id}
      className="py-14 px-6 relative overflow-hidden"
      style={{ background: "#E8F4FD" }}
    >
      {/* Diagonal background shapes */}
      <div
        className="absolute top-0 left-0 w-48 h-48 pointer-events-none"
        style={{
          background: "linear-gradient(135deg, #4285C7 0%, transparent 70%)",
          opacity: 0.3,
          borderRadius: "0 0 100% 0",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-48 h-48 pointer-events-none"
        style={{
          background: "linear-gradient(315deg, #FDE8E2 0%, transparent 70%)",
          opacity: 0.7,
          borderRadius: "100% 0 0 0",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-lg mx-auto">
        {/* Eyebrow */}
        <div className="eyebrow-line mb-5">Simple Step</div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-5">
          Streamline Your Marketing in 5 Simple Steps
        </h2>

        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-10">
          Experience seamless marketing with our AI-powered platform, designed to optimize every step
          for your business success. These five essential inputs enable precise targeting, ensuring your
          campaigns resonate with the right audience and deliver impactful results.
        </p>

        {/* Step cards */}
        <div className="space-y-4">
          {steps.map(({ title, description, icon }) => (
            <div
              key={title}
              className="rounded-2xl p-5 flex items-start gap-4"
              style={{ background: "rgba(255,255,255,0.9)", border: "1px solid rgba(0,0,0,0.06)" }}
            >
              <div className="shrink-0">{icon}</div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1.5">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
