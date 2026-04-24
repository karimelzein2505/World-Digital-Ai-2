import Link from "next/link";

const differentiators = [
  { title: "AI-Driven Creatives", description: "GPT-4 and DALL-E generate ad copy and visuals tuned to your brand in seconds.", color: "#4285C7" },
  { title: "Full Automation", description: "From creative to campaign — every step automated, every platform covered.", color: "#C13A2A" },
  { title: "Transparent Pricing", description: "$350/mo per platform. $700 for all three. No hidden fees, no agency markup.", color: "#4285C7" },
  { title: "No Technical Skill Needed", description: "If you can fill out a form, you can run professional ad campaigns.", color: "#C13A2A" },
  { title: "Real-Time Optimization", description: "AI continuously monitors and adjusts bids and creative for peak performance.", color: "#4285C7" },
  { title: "Clear Performance Reports", description: "Impressions, clicks, conversions, CTR, and CPC — all in one dashboard.", color: "#C13A2A" },
];

const testimonials = [
  {
    quote: "Our Snapchat ads are now running on autopilot. Sales up 40% in the first month.",
    name: "Sarah K.",
    role: "Owner, Bloom Bakery",
    initials: "SK",
    color: "#4285C7",
  },
  {
    quote: "Set up in under 10 minutes. The AI wrote better copy than our old agency.",
    name: "Marcus T.",
    role: "CEO, FitPro Studios",
    initials: "MT",
    color: "#C13A2A",
  },
  {
    quote: "3x return on ad spend in 6 weeks. I wish I found this sooner.",
    name: "Priya N.",
    role: "Founder, Nova Skincare",
    initials: "PN",
    color: "#10B981",
  },
];

export function SocialProofSection() {
  return (
    <>
      {/* What Makes Us Different */}
      <section className="py-24 px-6" style={{ background: "#EDF5FD" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#C13A2A" }}>Why Us</span>
              <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight mb-4">
              What Makes WorldDigital.ai Different
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Built from the ground up for small businesses who need agency-level results without the agency price.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {differentiators.map(({ title, description, color }) => (
              <div
                key={title}
                className="rounded-2xl p-7 hover:shadow-md transition-shadow"
                style={{ background: "white", border: "1px solid rgba(0,0,0,0.05)", boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}
              >
                <div className="w-2 h-2 rounded-full mb-4" style={{ background: color }} />
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6" style={{ background: "#F8F9FB" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#C13A2A" }}>Results</span>
              <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight mb-4">
              Businesses Growing with Us
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ quote, name, role, initials, color }) => (
              <div
                key={name}
                className="rounded-2xl p-7"
                style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">&ldquo;{quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ background: color }}>
                    {initials}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{name}</p>
                    <p className="text-gray-500 text-xs">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Boost your brand CTA section */}
      <section className="py-24 px-6" style={{ background: "linear-gradient(135deg, #0F172A, #1a2a4a)" }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-6 h-px bg-blue-400" />
              <span className="text-xs font-semibold tracking-widest uppercase text-blue-300">Your Growth</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-6">
              Boost Your Brand with AI-Powered Marketing
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
              Join hundreds of SMBs running smarter campaigns. AI-generated ads. Real platform reach. Zero complexity.
            </p>
            <Link href="/subscribe" className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-semibold text-white text-base transition-all hover:opacity-90 active:scale-[0.98] shadow-2xl" style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}>
              Subscribe Now
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>

          {/* Dark analytics preview */}
          <div className="rounded-2xl overflow-hidden" style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="px-5 py-3 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <span className="text-xs font-semibold text-gray-300">Campaign Overview</span>
              <span className="text-xs text-green-400">● Live</span>
            </div>
            <div className="px-5 py-4 grid grid-cols-2 gap-3">
              {[
                { label: "Total Spend", value: "$2,840", sub: "This month" },
                { label: "ROAS", value: "3.2×", sub: "Return on ad spend" },
                { label: "New Leads", value: "847", sub: "From all platforms" },
                { label: "CTR", value: "4.2%", sub: "Above industry avg" },
              ].map(({ label, value, sub }) => (
                <div key={label} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-[10px] text-gray-500 mb-1">{label}</p>
                  <p className="text-xl font-black text-white">{value}</p>
                  <p className="text-[9px] text-gray-600 mt-0.5">{sub}</p>
                </div>
              ))}
            </div>
            <div className="px-5 pb-4">
              <div className="h-12 relative">
                <svg viewBox="0 0 300 48" className="w-full h-full" preserveAspectRatio="none">
                  <path d="M0,40 Q30,30 60,35 Q90,40 120,20 Q150,5 180,15 Q210,25 240,10 Q270,0 300,5 L300,48 L0,48 Z" fill="rgba(66,133,199,0.15)" />
                  <path d="M0,40 Q30,30 60,35 Q90,40 120,20 Q150,5 180,15 Q210,25 240,10 Q270,0 300,5" fill="none" stroke="#4285C7" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
