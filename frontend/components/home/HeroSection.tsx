import Link from "next/link";

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      style={{ background: "linear-gradient(160deg,#0B0F19 0%,#0f172a 50%,#0B0F19 100%)" }}
    >
      {/* Grid dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      {/* Glow orbs */}
      <div
        className="absolute top-1/4 left-[20%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "rgba(59,130,246,0.12)", filter: "blur(100px)" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-[15%] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "rgba(139,92,246,0.1)", filter: "blur(100px)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
        {/* Eyebrow */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
          style={{
            background: "rgba(59,130,246,0.1)",
            border: "1px solid rgba(59,130,246,0.25)",
            color: "#93c5fd",
          }}
        >
          <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" aria-hidden="true" />
          AI-Powered Marketing Automation
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-[1.05] tracking-tight mb-6">
          Digital Marketing
          <span
            className="block mt-1"
            style={{
              background: "linear-gradient(135deg,#60a5fa 0%,#a78bfa 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            on Autopilot
          </span>
        </h1>

        {/* Sub-copy */}
        <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-12">
          WorldDigital AI automates your Google Ads, Meta Ads, and Snapchat campaigns so you can
          focus on running your business — not managing ad accounts. Smarter targeting, real results,
          zero complexity.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/subscribe" className="btn-primary text-base py-3.5 px-8">
            Subscribe Now
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link
            href="#how-it-works"
            className="inline-flex items-center gap-3 px-6 py-3.5 text-base font-semibold text-gray-300 hover:text-white transition-colors"
          >
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
              aria-hidden="true"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            Watch Now
          </Link>
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
          {["No credit card required", "Cancel anytime", "Setup in under 5 minutes"].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <svg className="w-4 h-4 text-accent-400 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {item}
            </div>
          ))}
        </div>

        {/* Platform logos row */}
        <div className="mt-16">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-6"
            style={{ color: "rgba(255,255,255,0.25)" }}
          >
            Works with your favourite ad platforms
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10">
            {[
              { name: "Google Ads", color: "#60a5fa" },
              { name: "Meta Ads", color: "#818cf8" },
              { name: "Snapchat Ads", color: "#fbbf24" },
            ].map(({ name, color }) => (
              <span
                key={name}
                className="font-bold text-sm tracking-wide"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
