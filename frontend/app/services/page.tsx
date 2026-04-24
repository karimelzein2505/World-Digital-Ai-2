import type { Metadata } from "next";
import Link from "next/link";
import { PlatformIcon } from "@/components/PlatformIcon";

export const metadata: Metadata = {
  title: "Services — WorldDigital.ai",
  description: "AI-powered digital marketing services across Meta, Google, and Snapchat. Automated ad generation, campaign management, and real-time analytics for SMBs.",
};

const serviceCards = [
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <circle cx="16" cy="12" r="6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 28c0-5.523 4.477-10 10-10s10 4.477 10 10" />
      </svg>
    ),
    title: "Smart Customer Engagement",
    description: "Enhance customer interactions with instant, tailored responses powered by advanced AI solutions.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="6" />
        <circle cx="12" cy="13" r="3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 22l6-6 5 5 5-7 8 9" />
      </svg>
    ),
    title: "Automated Visual Designs",
    description: "Generate branded, eye-catching visuals automatically for your marketing campaigns.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16h6M22 16h6M10 16v-4a6 6 0 0112 0v4" />
        <rect x="8" y="16" width="16" height="10" rx="4" />
      </svg>
    ),
    title: "Automated Ad Campaigns",
    description: "Effortlessly launch, manage, and optimize ads across Google and Meta platforms.",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h24M4 16h18M4 24h12" />
        <circle cx="26" cy="22" r="4" />
        <path strokeLinecap="round" d="M26 20v4M24 22h4" />
      </svg>
    ),
    title: "Automated Content Generation",
    description: "Create captivating, on-brand content and captions with AI-driven automation tools.",
  },
];

const plans = [
  {
    platform: "snapchat" as const,
    name: "Snapchat",
    subtitle: "Snapchat Ads",
    price: 350,
  },
  {
    platform: "meta" as const,
    name: "Meta",
    subtitle: "Facebook + Instagram",
    price: 350,
  },
  {
    platform: "google" as const,
    name: "Google",
    subtitle: "Google Ads",
    price: 350,
  },
];

const included = [
  "AI-Powered Content Creation",
  "Smart Ad Design Automation",
  "Data-Driven Campaign Analytics",
  "Real-Time Optimization",
  "Dedicated 24/7 Support",
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 px-6 text-center relative overflow-hidden" style={{ background: "linear-gradient(135deg, #F8FAFF 0%, #FEF9F8 100%)" }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-10 right-1/3 w-32 h-32 rounded-full opacity-20 blur-3xl" style={{ background: "#C13A2A" }} />
          <div className="absolute top-20 left-1/4 w-24 h-24 rounded-full opacity-20 blur-3xl" style={{ background: "#4285C7" }} />
        </div>
        <div className="max-w-2xl mx-auto relative">
          <p className="text-sm font-semibold mb-4" style={{ color: "#C13A2A" }}>Intelligence Meets Growth</p>
          <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight mb-5">
            Services
          </h1>
          <p className="text-gray-500 text-lg max-w-lg mx-auto">
            Transform your marketing with AI precision. From automated campaigns to performance optimization, we provide end-to-end services that make your brand stand out and succeed effortlessly.
          </p>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 px-6" style={{ background: "white" }}>
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px" style={{ background: "#C13A2A" }} />
            <span className="text-sm font-semibold" style={{ color: "#C13A2A" }}>Our Services</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight mb-6">
            What We Offer
          </h2>
          <p className="text-gray-500 text-base leading-relaxed mb-4">
            Elevate your brand with AI-driven precision. Select your ideal package, and our intelligent platform crafts, optimizes, and launches flawless campaigns tailored to your business. Sit back and track your brand&apos;s growth in real-time.
          </p>
          <p className="text-gray-400 text-sm leading-relaxed mb-10">
            WorldDigital.ai offers a comprehensive suite of AI-powered marketing services designed specifically for small and medium businesses. Our platform automates the entire marketing workflow from creative design to campaign optimization, helping you reach more customers while spending less time on manual tasks. Experience professional-grade marketing automation that was previously only available to large enterprises.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {serviceCards.map(({ icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl p-5"
                style={{ background: "#F8FAFF", border: "1px solid rgba(66,133,199,0.1)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: "linear-gradient(135deg, #FEE2E2, #EFF6FF)", color: "#C13A2A" }}
                >
                  {icon}
                </div>
                <h3 className="font-black text-gray-900 text-sm mb-1.5">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/subscribe"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-base text-white transition-all hover:opacity-90 shadow-lg"
              style={{ background: "#4285C7" }}
            >
              Subscribe Now
            </Link>
          </div>
        </div>
      </section>

      {/* Plans & Packages */}
      <section className="py-20 px-6" style={{ background: "#F8FAFF" }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold mb-3" style={{ color: "#C13A2A" }}>Special Offer</p>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tight mb-4">
              Our Plans & Packages
            </h2>
            <p className="text-gray-500 text-base mb-8">
              Unlock exclusive deals on AI-driven marketing solutions...
            </p>
            <Link
              href="/subscribe"
              className="inline-flex items-center gap-2 py-3.5 px-8 rounded-full font-bold text-base text-white transition-all hover:opacity-90 shadow-lg"
              style={{ background: "#4285C7", boxShadow: "0 6px 20px rgba(66,133,199,0.3)" }}
            >
              Subscribe Now
            </Link>
          </div>

          <div className="space-y-5">
            {plans.map(({ platform, name, subtitle, price }) => (
              <div
                key={name}
                className="rounded-2xl p-7"
                style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <PlatformIcon platform={platform} size={40} rounded="rounded-xl" />
                  <div>
                    <h3 className="font-black text-gray-900 text-lg">{name}</h3>
                    <p className="text-gray-400 text-sm">{subtitle}</p>
                  </div>
                </div>
                <p className="text-4xl font-black text-gray-900 mb-4">
                  ${price} <span className="text-base font-normal text-gray-400">/month</span>
                </p>
                <p className="text-sm font-bold text-gray-700 mb-3">What&apos;s Included:</p>
                <ul className="space-y-2 mb-6">
                  {included.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#4285C7" }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/subscribe"
                  className="block w-full py-3.5 rounded-xl text-sm font-bold text-white text-center transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
                >
                  Choose Plan
                </Link>
              </div>
            ))}

            <div
              className="rounded-2xl p-7"
              style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center">
                  {(["google", "meta", "snapchat"] as const).map((p, i) => (
                    <div key={p} style={{ marginLeft: i > 0 ? -10 : 0, zIndex: 3 - i, position: "relative" }}>
                      <PlatformIcon platform={p} size={36} rounded="rounded-xl" style={{ border: "2px solid white", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }} />
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="font-black text-gray-900 text-lg">Google + Meta + Snapchat</h3>
                  <p className="text-gray-400 text-sm">Google + Facebook + Instagram + Snapchat</p>
                </div>
              </div>
              <p className="text-4xl font-black text-gray-900 mb-4">
                $700 <span className="text-base font-normal text-gray-400">/month</span>
              </p>
              <p className="text-sm font-bold text-gray-700 mb-3">What&apos;s Included:</p>
              <ul className="space-y-2 mb-6">
                {included.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#4285C7" }} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/subscribe"
                className="block w-full py-3.5 rounded-xl text-sm font-bold text-white text-center transition-all hover:opacity-90"
                style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
              >
                Choose Plan
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
