import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-950 via-brand-950 to-gray-950 pt-16">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366f1' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Glow effects */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-brand-600 rounded-full blur-3xl opacity-10" aria-hidden="true" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent-500 rounded-full blur-3xl opacity-10" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-900/60 border border-brand-700/50 text-brand-300 text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" aria-hidden="true" />
          AI-Powered Marketing Automation
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight mb-6">
          Digital Marketing
          <span className="block bg-gradient-to-r from-brand-400 via-brand-300 to-accent-400 bg-clip-text text-transparent">
            on Autopilot
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-10">
          WorldDigital AI automates your Google Ads, Meta Ads, and Snapchat campaigns so you can
          focus on running your business — not managing ad accounts. Smarter targeting, real results,
          zero complexity.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/subscribe" className="btn-primary text-base py-3.5 px-8 shadow-lg shadow-brand-500/25">
            Subscribe Now
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link
            href="#how-it-works"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold text-gray-300 hover:text-white transition-colors"
          >
            <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center" aria-hidden="true">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            See how it works
          </Link>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-gray-500 text-sm">
          {[
            "No credit card required",
            "Cancel anytime",
            "Setup in under 5 minutes",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <svg className="w-4 h-4 text-accent-400 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {item}
            </div>
          ))}
        </div>

        {/* Platform logos */}
        <div className="mt-16 text-center">
          <p className="text-xs font-medium text-gray-600 uppercase tracking-widest mb-6">Works with your favourite ad platforms</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
            {["Google Ads", "Meta Ads", "Snapchat Ads"].map((platform) => (
              <span key={platform} className="text-gray-400 font-semibold text-sm">{platform}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
