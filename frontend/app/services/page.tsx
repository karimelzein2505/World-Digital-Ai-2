import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore worlddigital.ai's AI-powered digital marketing services for growing businesses.",
};

const services = [
  {
    title: "Smart Customer Engagement",
    description: "Enhance customer interactions with instant, tailored responses powered by advanced AI solutions.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="10" stroke="url(#se1)" strokeWidth="2" />
        <path d="M28 28l6 6" stroke="url(#se2)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="18" cy="19" r="2" fill="#C13A2A" />
        <circle cx="22" cy="19" r="2" fill="#4285C7" />
        <path d="M15 23c0 0 2 3 5 3s5-3 5-3" stroke="#C13A2A" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="34" cy="14" r="5" stroke="#4285C7" strokeWidth="1.5" />
        <path d="M32 14h4M34 12v4" stroke="#4285C7" strokeWidth="1.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="se1" x1="10" y1="10" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" />
            <stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
          <linearGradient id="se2" x1="28" y1="28" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" />
            <stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    title: "Automated Visual Designs",
    description: "Generate branded, eye-catching visuals automatically for your marketing campaigns.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <path d="M24 10v4M17 13l3 3M10 20h4M17 27l3-3M24 30v4M31 27l-3-3M38 20h-4M31 13l-3 3" stroke="#4285C7" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="24" cy="20" r="5" fill="none" stroke="url(#vd1)" strokeWidth="2" />
        <path d="M20 38c1-4 8-4 8 0" stroke="#C13A2A" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M24 34v4" stroke="#C13A2A" strokeWidth="1.8" strokeLinecap="round" />
        <defs>
          <linearGradient id="vd1" x1="19" y1="15" x2="29" y2="25" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" />
            <stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    title: "Automated Ad Campaigns",
    description: "Effortlessly launch, manage, and optimize ads across Google and Meta platforms.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <path d="M10 28c0 0 4-16 14-16c10 0 14 16 14 16" stroke="url(#ac1)" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="24" cy="28" rx="14" ry="5" stroke="#C13A2A" strokeWidth="2" />
        <path d="M24 23v5" stroke="#4285C7" strokeWidth="2" strokeLinecap="round" />
        <path d="M34 30c0 2-2 4-2 6h-16c0-2-2-4-2-6" stroke="#C13A2A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="38" cy="14" r="4" stroke="#4285C7" strokeWidth="1.5" />
        <path d="M36 14h4M38 12v4" stroke="#4285C7" strokeWidth="1.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="ac1" x1="10" y1="12" x2="38" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" />
            <stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    title: "Automated Content Generation",
    description: "Create captivating, on-brand content and captions with AI-driven automation tools.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <rect x="8" y="12" width="32" height="26" rx="4" stroke="url(#cg1)" strokeWidth="2" />
        <rect x="8" y="12" width="32" height="8" rx="4" fill="none" stroke="url(#cg1)" strokeWidth="2" />
        <path d="M13 28h14M13 33h10" stroke="#4285C7" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="37" cy="9" r="5" fill="white" stroke="#C13A2A" strokeWidth="1.5" />
        <text x="34.5" y="12.5" fontSize="7" fontWeight="bold" fill="#C13A2A" fontFamily="serif">AI</text>
        <defs>
          <linearGradient id="cg1" x1="8" y1="12" x2="40" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" />
            <stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-24 pb-16 px-6 relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #FDE8E2 0%, #E8F4FD 100%)" }}
      >
        {/* Blue blob */}
        <div
          className="absolute bottom-8 left-8 w-24 h-24 rounded-full pointer-events-none"
          style={{ background: "rgba(66,133,199,0.18)", filter: "blur(24px)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-lg mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-black text-gray-900 leading-tight mb-6">
            Services
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-sm mx-auto">
            Transform your marketing with AI precision. From automated campaigns to performance
            optimization, we provide end-to-end services that make your brand stand out and succeed
            effortlessly.
          </p>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-12 px-6" style={{ background: "#E8F4FD" }}>
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-8">
            <div className="eyebrow-line justify-center mb-4">Our Services</div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-5">What We Offer</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
              Elevate your brand with AI-driven precision. Select your ideal package, and our intelligent
              platform crafts, optimizes, and launches flawless campaigns tailored to your business.
              Sit back and track your brand&apos;s growth in real-time.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              WorldDigital.ai offers a comprehensive suite of AI-powered marketing services designed
              specifically for small and medium businesses. Our platform automates the entire marketing
              workflow from creative design to campaign optimization, helping you reach more customers
              while spending less time on manual tasks. Experience professional-grade marketing
              automation solutions for your business.
            </p>
          </div>

          {/* Service cards */}
          <div className="space-y-4 mt-8">
            {services.map(({ title, description, icon }) => (
              <div
                key={title}
                className="rounded-2xl p-6"
                style={{
                  background: "white",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  border: "1px solid rgba(0,0,0,0.05)",
                }}
              >
                <div className="mb-4">{icon}</div>
                <h3 className="font-black text-gray-900 text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

          {/* Subscribe CTA */}
          <div className="mt-10 flex justify-center">
            <Link
              href="/subscribe"
              className="inline-flex items-center justify-center py-3.5 px-10 rounded-full font-semibold text-white text-sm transition-all hover:opacity-90 active:scale-[0.98]"
              style={{
                background: "linear-gradient(to right, #4285C7, #C13A2A)",
                boxShadow: "0 4px 16px rgba(66,133,199,0.3)",
              }}
            >
              Subscribe Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
