import Link from "next/link";

type HowItWorksSectionProps = {
  id?: string;
};

const steps = [
  {
    num: "01",
    title: "Enter Your Business Info",
    description: "Name, category, website URL, location, and upload your logo. Takes under 2 minutes.",
    color: "#4285C7",
  },
  {
    num: "02",
    title: "AI Generates Your Ads",
    description: "Our AI produces 5 ad descriptions and 5 creative images tailored to your business — instantly.",
    color: "#C13A2A",
  },
  {
    num: "03",
    title: "Pick Your Favorites",
    description: "Review the generated ads. Select the description and visual you love most.",
    color: "#4285C7",
  },
  {
    num: "04",
    title: "Choose Your Platforms",
    description: "Pick Meta, Google, Snapchat — or all three. Select photo, video reel, or both.",
    color: "#C13A2A",
  },
  {
    num: "05",
    title: "Launch & Track",
    description: "Confirm and go live. Monitor impressions, clicks, CTR, and spend from your dashboard.",
    color: "#4285C7",
  },
];

export function HowItWorksSection({ id = "how-it-works" }: HowItWorksSectionProps) {
  return (
    <section id={id} className="py-24 px-6" style={{ background: "#F0F4F8" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#C13A2A" }}>The Process</span>
            <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight mb-4">
            Up and Running in 5 Steps
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            No agency. No guesswork. Just your business details and our AI takes care of the rest.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {steps.map(({ num, title, description, color }, i) => (
            <div key={num} className="relative">
              {/* Connector arrow (hidden on last) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 right-0 translate-x-1/2 z-10" aria-hidden="true">
                  <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
              <div
                className="rounded-2xl p-6 h-full flex flex-col"
                style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-5xl font-black select-none" style={{ color: "rgba(0,0,0,0.06)" }}>{num}</span>
                  <div className="w-8 h-8 rounded-full" style={{ background: color, opacity: 0.15 }} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm leading-tight">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed flex-1">{description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/subscribe" className="btn-primary py-4 px-10 text-base inline-flex items-center gap-2 shadow-lg">
            Start Your First Campaign
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
