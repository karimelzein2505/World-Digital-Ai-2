import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about worlddigital.ai's mission to make professional-grade digital marketing accessible to every business through AI automation.",
};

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

export default function AboutPage() {
  return (
    <>
      {/* Pink hero */}
      <section
        className="pt-24 pb-12 px-6"
        style={{ background: "linear-gradient(160deg, #FDE8E2 0%, #E8F4FD 100%)" }}
      >
        <div className="max-w-lg mx-auto">
          <div className="eyebrow-line mb-5">Smarter Growth with AI</div>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight mb-6">
            About Us
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
            At worlddigital.ai, we&apos;re dedicated to empowering businesses with cutting-edge AI-powered
            digital marketing solutions. Our platform simplifies and automates advertising across Google,
            Meta, and Snapchat Ads—making professional-grade marketing accessible to everyone, regardless
            of technical expertise.
          </p>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
            We believe every business deserves a chance to thrive in the digital landscape. By
            leveraging advanced AI, we help you create impactful campaigns, engage your target
            audience, and achieve measurable results—all while saving time and resources.
          </p>
          <Link href="/subscribe" className="btn-gradient inline-flex items-center gap-2 py-3.5 px-7">
            Subscribe Now
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-14 px-6" style={{ background: "#E8F4FD" }}>
        <div className="max-w-lg mx-auto">
          <div className="eyebrow-line mb-5">Our Story</div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-6">
            Our Story
          </h2>
          <div className="space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
            <p>
              worlddigital.ai was founded with a clear vision: to bridge the gap between small and medium
              businesses and the sophisticated digital marketing tools that were once only available to
              large enterprises with huge budgets.
            </p>
            <p>
              Our founders, a team of seasoned marketers and AI engineers, recognized the challenges
              businesses face in navigating the ever-evolving digital advertising landscape. They saw
              how countless businesses were missing out on growth opportunities simply because they
              lacked the time, expertise, or resources to effectively manage their online advertising.
            </p>
            <p>
              Driven by a passion for innovation and a commitment to democratizing digital marketing,
              they built worlddigital.ai — a platform that harnesses the power of artificial intelligence
              to automate, optimize, and simplify every aspect of digital advertising.
            </p>
            <p>
              From our humble beginnings to becoming a trusted partner for businesses across multiple
              industries, our journey has been defined by a relentless pursuit of excellence and a deep
              commitment to our clients&apos; success. We are constantly evolving, refining our AI
              algorithms, and expanding our services to meet the ever-changing needs of the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-14 px-6" style={{ background: "#EDF5FD" }}>
        <div className="max-w-lg mx-auto">
          <div className="eyebrow-line mb-5">About company</div>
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
