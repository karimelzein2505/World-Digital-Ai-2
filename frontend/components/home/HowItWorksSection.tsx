import Link from "next/link";

type HowItWorksSectionProps = {
  id?: string;
};

const steps = [
  {
    num: "01",
    title: "AI-Driven Marketing",
    description:
      "Harness the power of artificial intelligence to analyze data, predict trends, and create campaigns that truly connect. Our smart automation tools help you achieve consistent growth with minimal effort.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-5 h-5" fill="none" aria-hidden="true">
        <path d="M20 8v12M14 14l6-6 6 6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="10" y="22" width="20" height="2.5" rx="1.25" fill="white" opacity="0.8" />
        <rect x="12" y="27" width="16" height="2.5" rx="1.25" fill="white" opacity="0.6" />
        <rect x="14" y="32" width="12" height="2.5" rx="1.25" fill="white" opacity="0.4" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "End-to-End Automation",
    description:
      "From strategy to execution, every step of your marketing process is automated. Whether it's ad creation, performance tracking, or optimization, our system handles it all seamlessly — so you can focus on scaling your business.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-5 h-5" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="8" stroke="white" strokeWidth="2" />
        <path d="M14 20h12M18 16l4 4-4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="10" cy="12" r="3" stroke="white" strokeWidth="1.5" />
        <circle cx="30" cy="12" r="3" stroke="white" strokeWidth="1.5" />
        <circle cx="10" cy="28" r="3" stroke="white" strokeWidth="1.5" />
        <circle cx="30" cy="28" r="3" stroke="white" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Cost-Effective Plans",
    description:
      "Get enterprise-level marketing automation without the heavy price tag. Our flexible, affordable packages are tailored for small and medium businesses looking to maximize ROI with smart spending.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-5 h-5" fill="none" aria-hidden="true">
        <path d="M20 10v20M14 14l6 6 6-6M10 26h20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="20" r="11" stroke="white" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export function HowItWorksSection({ id = "how-it-works" }: HowItWorksSectionProps) {
  return (
    <section id={id} className="py-14 px-6" style={{ background: "#F0F4F8" }}>
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="eyebrow-line mb-5">How We Work</div>
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-5">
          Our Seamless Process
        </h2>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-10">
          Marketing made effortless with our fully automated system. From content creation to campaign
          management, we handle it all seamlessly.
        </p>

        {/* Timeline steps */}
        <div className="relative">
          {/* Vertical connector line */}
          <div
            className="absolute left-0 top-0 bottom-0 w-px ml-0"
            style={{
              left: "50%",
              background: "rgba(0,0,0,0.1)",
              width: "1px",
            }}
            aria-hidden="true"
          />

          <div className="space-y-0 relative">
            {steps.map(({ num, title, description, icon }, i) => (
              <div key={num} className="relative">
                {/* Card */}
                <div
                  className="relative rounded-2xl p-6 mx-2"
                  style={{
                    background: "white",
                    boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
                  }}
                >
                  {/* Step number — top right, large faded */}
                  <span
                    className="absolute top-5 right-5 text-5xl font-black select-none"
                    style={{ color: "rgba(193,58,42,0.12)" }}
                    aria-hidden="true"
                  >
                    {num}
                  </span>

                  {/* Icon circle */}
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center mb-4 shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #4285C7, #C13A2A)",
                      boxShadow: "0 4px 14px rgba(66,133,199,0.3)",
                    }}
                  >
                    {icon}
                  </div>

                  <h3 className="font-black text-gray-900 text-lg mb-3 pr-12">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed pr-2">{description}</p>
                </div>

                {/* Timeline connector — between steps */}
                {i < steps.length - 1 && (
                  <div className="flex flex-col items-center py-2" aria-hidden="true">
                    <div className="w-px h-5" style={{ background: "rgba(0,0,0,0.12)" }} />
                    <div
                      className="w-3.5 h-3.5 rounded-full"
                      style={{ background: "#1a2a4a", flexShrink: 0 }}
                    />
                    <div className="w-px h-5" style={{ background: "rgba(0,0,0,0.12)" }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA button */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/subscribe"
            className="inline-flex items-center gap-2 py-3.5 px-8 rounded-full font-semibold text-white text-sm transition-all hover:opacity-90 active:scale-[0.98]"
            style={{ background: "#8B1E1E", boxShadow: "0 4px 16px rgba(139,30,30,0.3)" }}
          >
            Our AI Marketing Plan
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
