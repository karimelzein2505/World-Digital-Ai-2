const steps = [
  {
    step: "01",
    title: "Upload your logo",
    description: "Give us your brand identity. Upload your logo and we'll apply your visual style across all ad creatives automatically.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "Select your category",
    description: "Tell us what industry you're in. Our AI uses this to find the right audience and craft the most effective messaging for your market.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Choose subcategories",
    description: "Fine-tune your targeting. Select the specific products or services you offer so we can hyper-target the right customers.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
      </svg>
    ),
  },
  {
    step: "04",
    title: "Share your website URL",
    description: "We crawl your website to understand your offer, value proposition, and key messages — then use that to write your ads.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
  },
  {
    step: "05",
    title: "Add your location",
    description: "Set your target geography. Whether local, national, or global — we'll serve your ads to the right people in the right places.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
];

type HowItWorksSectionProps = {
  id?: string;
};

export function HowItWorksSection({ id = "how-it-works" }: HowItWorksSectionProps) {
  return (
    <section id={id} className="py-28" style={{ background: "#111827" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="badge mb-4">Simple Setup</span>
          <h2 className="section-heading mb-4">
            Up and running in{" "}
            <span className="gradient-text">5 minutes</span>
          </h2>
          <p className="section-subheading mx-auto">
            No marketing expertise needed. Just tell us about your business and we handle the rest.
          </p>
        </div>

        <div className="relative">
          {/* Vertical connector (desktop) */}
          <div
            className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-px -translate-x-1/2"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(59,130,246,0.3) 20%, rgba(139,92,246,0.3) 80%, transparent)" }}
            aria-hidden="true"
          />

          <div className="space-y-6 lg:space-y-0">
            {steps.map(({ step, title, description, icon }, idx) => (
              <div
                key={step}
                className={`relative flex flex-col lg:flex-row items-center gap-6 lg:gap-12 pb-6 last:pb-0 ${
                  idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content card */}
                <div className={`lg:w-5/12 w-full ${idx % 2 === 1 ? "lg:ml-auto" : ""}`}>
                  <div className="card-hover">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-brand-400"
                        style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.15)" }}
                      >
                        {icon}
                      </div>
                      <h3 className="font-semibold text-white text-base">{title}</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
                  </div>
                </div>

                {/* Step bubble */}
                <div className="lg:w-2/12 flex justify-center shrink-0">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center font-black text-sm text-white shadow-lg"
                    style={{
                      background: "linear-gradient(135deg,#3B82F6,#8B5CF6)",
                      boxShadow: "0 0 24px rgba(59,130,246,0.4)",
                    }}
                  >
                    {step}
                  </div>
                </div>

                {/* Spacer */}
                <div className="hidden lg:block lg:w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
