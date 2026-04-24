import Link from "next/link";

const platforms = [
  { name: "Meta / Facebook", desc: "2.9B+ users, precise audience targeting", icon: "𝕄", color: "#1877F2" },
  { name: "Instagram", desc: "1.3B users, visual-first storytelling", icon: "📷", color: "#E4405F" },
  { name: "Google Search", desc: "High-intent buyers at the moment of search", icon: "G", color: "#EA4335" },
  { name: "Google Display", desc: "Visual reach across 35M+ websites", icon: "◻", color: "#FBBC05" },
  { name: "Snapchat", desc: "35M+ daily active US users, Gen Z & millennial reach", icon: "👻", color: "#FFFC00" },
];

export function PromotionsSection() {
  return (
    <section className="py-24 px-6" style={{ background: "white" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-6 h-px" style={{ background: "#C13A2A" }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#C13A2A" }}>Where We Run Your Ads</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight mb-6">
              Your Brand, Everywhere That Matters
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-lg">
              From Google Search to Snapchat Stories, we place your ads exactly where your customers spend their time — and our AI optimizes every placement automatically.
            </p>
            <Link href="/subscribe" className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-semibold text-white text-base transition-all hover:opacity-90 active:scale-[0.98]" style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)", boxShadow: "0 8px 30px rgba(66,133,199,0.25)" }}>
              Get Started Today
            </Link>
          </div>

          {/* Right — platform list */}
          <div className="space-y-3">
            {platforms.map(({ name, desc, icon, color }) => (
              <div
                key={name}
                className="flex items-center gap-4 rounded-xl p-4 transition-all hover:shadow-sm"
                style={{ background: "#F8F9FB", border: "1px solid rgba(0,0,0,0.05)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-black shrink-0" style={{ background: `${color}18`, color: color === "#FFFC00" ? "#333" : color }}>
                  {icon}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 text-sm">{name}</p>
                  <p className="text-gray-500 text-xs truncate">{desc}</p>
                </div>
                <svg className="w-4 h-4 text-gray-300 shrink-0 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
