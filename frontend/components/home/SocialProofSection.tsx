import Image from "next/image";
import Link from "next/link";

const differentiators = [
  { title: "AI-Generated Creatives", description: "GPT-4 and DALL-E generate on-brand ad copy and visuals in seconds — no designer required.", color: "#60A5FA" },
  { title: "Full Automation", description: "From creative to campaign launch — every step automated. Every platform covered.", color: "#A78BFA" },
  { title: "Transparent Pricing", description: "$350/mo per platform. $700 for all three. No agency markups, no hidden fees.", color: "#34D399" },
  { title: "No Technical Skill", description: "If you can fill out a form, you can run professional ad campaigns. Seriously.", color: "#F59E0B" },
  { title: "Real-Time Optimization", description: "AI continuously monitors and adjusts bids and creative for peak performance.", color: "#F87171" },
  { title: "Crystal Clear Reports", description: "Impressions, clicks, ROAS, CTR, spend — all in one live dashboard.", color: "#60A5FA" },
];

const testimonials = [
  {
    quote: "Our Snapchat ads are running on autopilot. Sales up 40% in the first month.",
    name: "Sarah K.",
    role: "Owner, Bloom Bakery",
    initials: "SK",
    color: "#60A5FA",
    platform: "/icons/snapchat.jpeg",
  },
  {
    quote: "Set up in under 10 minutes. The AI wrote better copy than our old agency.",
    name: "Marcus T.",
    role: "CEO, FitPro Studios",
    initials: "MT",
    color: "#C13A2A",
    platform: "/icons/instagram.webp",
  },
  {
    quote: "3x return on ad spend in 6 weeks. I genuinely wish I found this sooner.",
    name: "Priya N.",
    role: "Founder, Nova Skincare",
    initials: "PN",
    color: "#34D399",
    platform: "/icons/facebook.png",
  },
];

export function SocialProofSection() {
  return (
    <>
      {/* What Makes Us Different */}
      <section className="py-28 px-6 relative overflow-hidden" style={{ background: "#080F1E" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5" style={{ background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.2)" }}>
              <span className="text-xs font-semibold text-green-300 tracking-widest uppercase">Why Us</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight mb-4">
              Built Different.{" "}
              <span style={{ background: "linear-gradient(135deg, #34D399, #60A5FA)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Built for You.
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Designed from the ground up for small businesses who need agency-level results without the agency price tag.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {differentiators.map(({ title, description, color }) => (
              <div
                key={title}
                className="group rounded-2xl p-6 relative overflow-hidden hover:-translate-y-0.5 transition-transform duration-200"
                style={{ background: "rgba(255,255,255,0.025)", border: `1px solid ${color}15` }}
              >
                <div className="absolute top-0 inset-x-0 h-px" style={{ background: `linear-gradient(to right, transparent, ${color}50, transparent)` }} />
                <div className="w-2.5 h-2.5 rounded-full mb-5" style={{ background: color, boxShadow: `0 0 12px ${color}` }} />
                <h3 className="font-black text-white mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28 px-6 relative overflow-hidden" style={{ background: "#060E1C" }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 50% 0%, rgba(66,133,199,0.06) 0%, transparent 60%)" }} />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5" style={{ background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.2)" }}>
              <span className="text-xs font-semibold text-yellow-300 tracking-widest uppercase">Social Proof</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
              Businesses Growing with Us
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map(({ quote, name, role, initials, color, platform }) => (
              <div key={name} className="relative rounded-3xl p-7 flex flex-col overflow-hidden" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="text-gray-300 text-base leading-relaxed mb-6 flex-1 italic">&ldquo;{quote}&rdquo;</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-black shrink-0" style={{ background: color }}>
                      {initials}
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">{name}</p>
                      <p className="text-gray-600 text-xs">{role}</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-xl overflow-hidden opacity-60">
                    <Image src={platform} alt="Platform" width={32} height={32} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Boost Your Brand — dark CTA with analytics visual */}
      <section className="py-28 px-6 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #050D1A, #0A1628)" }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: "#4285C7", transform: "translate(-50%,-50%)" }} />
          <div className="absolute top-1/2 right-1/4 w-72 h-72 rounded-full opacity-15 blur-3xl" style={{ background: "#C13A2A", transform: "translate(50%,-50%)" }} />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-7" style={{ background: "rgba(60,175,100,0.1)", border: "1px solid rgba(60,175,100,0.2)" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-semibold text-green-300 tracking-widest uppercase">Your Growth</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight mb-6">
              Boost Your Brand<br />with{" "}
              <span style={{ background: "linear-gradient(to right, #4285C7, #A855F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                AI Marketing
              </span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
              Join hundreds of SMBs running smarter campaigns. AI-generated ads. Real platform reach. Zero complexity.
            </p>

            {/* Platform pill row */}
            <div className="flex flex-wrap gap-3 mb-8">
              {[
                { icon: "/icons/facebook.png", label: "Facebook" },
                { icon: "/icons/instagram.webp", label: "Instagram" },
                { icon: "/icons/snapchat.jpeg", label: "Snapchat" },
                { icon: "/icons/meta.png", label: "Meta", bg: true },
              ].map(({ icon, label, bg }) => (
                <div key={label} className="flex items-center gap-2 px-3 py-2 rounded-full" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className={`w-5 h-5 rounded-lg overflow-hidden ${bg ? "bg-white p-0.5" : ""}`}>
                    <Image src={icon} alt={label} width={20} height={20} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-xs text-gray-300 font-medium">{label}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 px-3 py-2 rounded-full" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="w-5 h-5 rounded-lg bg-white flex items-center justify-center">
                  <span className="text-[10px] font-black text-red-500">G</span>
                </div>
                <span className="text-xs text-gray-300 font-medium">Google</span>
              </div>
            </div>

            <Link
              href="/subscribe"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-white text-base transition-all hover:scale-[1.02] shadow-2xl"
              style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)", boxShadow: "0 8px 40px rgba(66,133,199,0.35)" }}
            >
              Subscribe Now
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>

          {/* Dark analytics card */}
          <div className="rounded-3xl overflow-hidden" style={{ background: "rgba(10,22,40,0.95)", border: "1px solid rgba(66,133,199,0.15)", backdropFilter: "blur(20px)" }}>
            <div className="px-5 py-3 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <span className="text-xs font-semibold text-gray-400">Campaign Overview</span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[10px] text-green-400 font-bold">LIVE</span>
              </div>
            </div>
            <div className="p-5 grid grid-cols-2 gap-3">
              {[
                { label: "Total Spend", value: "$2,840", sub: "This month", color: "#60A5FA" },
                { label: "ROAS", value: "3.2×", sub: "Return on ad spend", color: "#34D399" },
                { label: "New Leads", value: "847", sub: "From all platforms", color: "#A78BFA" },
                { label: "CTR", value: "4.2%", sub: "Above industry avg", color: "#F59E0B" },
              ].map(({ label, value, sub, color }) => (
                <div key={label} className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.04)" }}>
                  <p className="text-[9px] text-gray-600 mb-1 uppercase tracking-wider">{label}</p>
                  <p className="text-2xl font-black mb-0.5" style={{ color }}>{value}</p>
                  <p className="text-[9px] text-gray-700">{sub}</p>
                </div>
              ))}
            </div>
            <div className="px-5 pb-5">
              <div className="h-14">
                <svg viewBox="0 0 300 56" className="w-full h-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4285C7" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#4285C7" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,48 Q30,38 60,42 Q90,46 120,28 Q150,10 180,18 Q210,26 240,12 Q270,2 300,8 L300,56 L0,56 Z" fill="url(#chartFill)" />
                  <path d="M0,48 Q30,38 60,42 Q90,46 120,28 Q150,10 180,18 Q210,26 240,12 Q270,2 300,8" fill="none" stroke="#4285C7" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
