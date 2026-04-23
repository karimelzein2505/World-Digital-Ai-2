import Link from "next/link";

const differentiators = [
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-hidden="true">
        <path d="M8 6l4 10 4-8 4 10 4-8" stroke="#C13A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 26h20" stroke="#4285C7" strokeWidth="2" strokeLinecap="round" />
        <circle cx="26" cy="8" r="3" stroke="#4285C7" strokeWidth="1.5" />
        <path d="M24 8l1 1 2-2" stroke="#4285C7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "AI-Driven Marketing",
    description: "Smart, automated solutions for effortless growth.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-hidden="true">
        <circle cx="16" cy="12" r="5" stroke="#C13A2A" strokeWidth="1.8" />
        <circle cx="8" cy="22" r="3" stroke="#4285C7" strokeWidth="1.5" />
        <circle cx="24" cy="22" r="3" stroke="#4285C7" strokeWidth="1.5" />
        <path d="M11 20c0-2.7 2.2-5 5-5s5 2.3 5 5" stroke="#C13A2A" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M5 28c0-1.7 1.3-3 3-3M21 25c1.7 0 3 1.3 3 3" stroke="#4285C7" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "End-to-End Automation",
    description: "From creation to campaign, fully automated.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="10" stroke="#C13A2A" strokeWidth="1.8" />
        <path d="M16 8v8l4 4" stroke="#4285C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 20h4M22 20h4" stroke="#C13A2A" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10 10l2 2M20 10l-2 2" stroke="#4285C7" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Cost-Effective Plans",
    description: "Affordable packages designed for SMEs.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-hidden="true">
        <rect x="6" y="10" width="20" height="14" rx="2" stroke="#C13A2A" strokeWidth="1.8" />
        <path d="M10 10V8a6 6 0 0112 0v2" stroke="#4285C7" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="16" cy="17" r="2" fill="#C13A2A" />
        <path d="M16 19v2" stroke="#C13A2A" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "No Expertise Needed",
    description: "User-friendly platform for all business owners.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="10" stroke="#C13A2A" strokeWidth="1.8" />
        <path d="M16 10v6l3 3" stroke="#4285C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 14h2M22 14h2M16 6v2M16 24v2" stroke="#C13A2A" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Real-Time Optimization",
    description: "AI improves campaigns for maximum results.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none" aria-hidden="true">
        <path d="M6 20l4-6 4 4 4-8 4 6" stroke="#C13A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="4" y="6" width="24" height="20" rx="3" stroke="#4285C7" strokeWidth="1.8" />
        <path d="M4 12h24" stroke="#4285C7" strokeWidth="1.5" />
      </svg>
    ),
    title: "Performance Insights",
    description: "Get clear reports on key metrics.",
  },
];

export function SocialProofSection() {
  return (
    <>
      {/* "Your Growth" CTA section */}
      <section className="py-14 px-6" style={{ background: "#FDE8E2" }}>
        <div className="max-w-lg mx-auto">
          {/* Eyebrow */}
          <div className="eyebrow-line mb-5">Your Growth</div>

          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-5">
            Boost Your Brand with Our AI-Powered Marketing Plans
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
            Take your business to the next level with AI-powered advertising solutions for Google Ads,
            Meta Ads, and Snapchat Ads. Our all-in-one digital marketing packages include content
            generation, AI-driven design, and advanced analytics to help you reach the right audience,
            boost engagement, and maximize ROI. Whether you&apos;re running social media campaigns or paid
            advertising, our 24/7 expert support ensures your success. Choose your plan and start
            growing with WorldDigital.ai today!
          </p>
          <Link href="/subscribe" className="btn-primary inline-flex items-center gap-2 py-3.5 px-7">
            Subscribe Now
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>

          {/* AI content illustration */}
          <div
            className="mt-10 rounded-2xl flex items-center justify-center overflow-hidden"
            style={{
              background: "white",
              border: "1px solid rgba(0,0,0,0.06)",
              minHeight: "200px",
            }}
          >
            <svg viewBox="0 0 300 180" className="w-full max-w-xs" aria-hidden="true">
              {/* Documents */}
              <rect x="30" y="40" width="70" height="90" rx="6" fill="#f3f4f6" stroke="#e5e7eb" strokeWidth="1.5" />
              <rect x="38" y="52" width="54" height="4" rx="2" fill="#d1d5db" />
              <rect x="38" y="62" width="40" height="3" rx="1.5" fill="#e5e7eb" />
              <rect x="38" y="70" width="48" height="3" rx="1.5" fill="#e5e7eb" />
              <rect x="38" y="78" width="35" height="3" rx="1.5" fill="#e5e7eb" />
              {/* Robot */}
              <rect x="115" y="55" width="70" height="80" rx="10" fill="white" stroke="#e5e7eb" strokeWidth="1.5" />
              <rect x="122" y="30" width="56" height="32" rx="8" fill="#4285C7" />
              <circle cx="135" cy="42" r="6" fill="white" />
              <circle cx="135" cy="42" r="3.5" fill="#1a1a1a" />
              <circle cx="165" cy="42" r="6" fill="white" />
              <circle cx="165" cy="42" r="3.5" fill="#1a1a1a" />
              <rect x="134" y="52" width="32" height="4" rx="2" fill="white" opacity="0.5" />
              <rect x="122" y="72" width="56" height="35" rx="4" fill="#EDF5FD" />
              <rect x="128" y="78" width="20" height="3" rx="1.5" fill="#C13A2A" />
              <rect x="128" y="85" width="30" height="3" rx="1.5" fill="#4285C7" />
              <rect x="128" y="92" width="15" height="3" rx="1.5" fill="#C13A2A" />
              <rect x="100" y="70" width="18" height="7" rx="3.5" fill="white" stroke="#e5e7eb" strokeWidth="1.5" />
              <rect x="182" y="70" width="18" height="7" rx="3.5" fill="white" stroke="#e5e7eb" strokeWidth="1.5" />
              {/* Image frames */}
              <rect x="200" y="40" width="65" height="50" rx="6" fill="white" stroke="#e5e7eb" strokeWidth="1.5" />
              <rect x="208" y="48" width="22" height="16" rx="3" fill="#D6E9F5" />
              <polygon points="210,62 215,54 220,62" fill="#4285C7" opacity="0.4" />
              <circle cx="218" cy="52" r="2.5" fill="#4285C7" opacity="0.5" />
              <rect x="208" y="68" width="42" height="3" rx="1.5" fill="#e5e7eb" />
              <rect x="208" y="74" width="30" height="3" rx="1.5" fill="#e5e7eb" />
              {/* AI text bubble */}
              <rect x="165" y="16" width="36" height="20" rx="5" fill="#EDF5FD" stroke="#4285C7" strokeWidth="1" />
              <text x="172" y="30" fontFamily="monospace" fontSize="12" fontWeight="bold" fill="#4285C7">AI</text>
              <ellipse cx="170" cy="36" rx="2" ry="1.5" fill="#4285C7" opacity="0.3" />
            </svg>
          </div>
        </div>
      </section>

      {/* About company / What Makes Us Different */}
      <section className="py-14 px-6" style={{ background: "#EDF5FD" }}>
        <div className="max-w-lg mx-auto">
          <div className="eyebrow-line mb-4">About company</div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight mb-4 text-center">
            What Makes worlddigital.ai Different
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-8 text-center">
            Elevate your brand with AI-driven precision. Select your ideal package, and our intelligent
            platform crafts, optimizes, and launches flawless campaigns tailored to your business.
            Sit back and track your brand&apos;s growth in real-time.
          </p>

          <div className="space-y-3">
            {differentiators.map(({ icon, title, description }) => (
              <div key={title} className="feature-card flex items-start gap-4">
                <div className="shrink-0 mt-1">{icon}</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/subscribe" className="btn-gradient inline-flex items-center gap-2 py-3.5 px-7">
              Subscribe Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
