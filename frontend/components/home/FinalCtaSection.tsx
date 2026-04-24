import Link from "next/link";

export function FinalCtaSection() {
  return (
    <section className="py-24 lg:py-32 px-6" style={{ background: "#F7FAFC" }}>
      <div className="max-w-4xl mx-auto">
        <div
          className="rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #111827 0%, #1E2D4E 100%)",
            boxShadow: "0 32px 80px rgba(15,23,42,0.24)",
          }}
        >
          {/* Background orbs */}
          <div
            className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20"
            style={{ background: "#1D7FE8", transform: "translate(30%, -30%)" }}
          />
          <div
            className="absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-15"
            style={{ background: "#C93434", transform: "translate(-30%, 30%)" }}
          />

          <div className="relative z-10">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
              style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.12)" }}
            >
              Get started in minutes
            </div>

            <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-5">
              Your first campaign is closer
              <br />
              than you think.
            </h2>

            <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.6)" }}>
              No agency. No complicated setup. No months of learning ad platforms. Just upload your logo, answer a few questions, and let WorldDigital.ai do the rest.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/subscribe"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-xl"
                style={{ background: "#C93434", boxShadow: "0 8px 32px rgba(201,52,52,0.4)" }}
              >
                Start Your First Campaign
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/subscribe"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold transition-all hover:bg-white hover:text-gray-900"
                style={{ color: "white", border: "1.5px solid rgba(255,255,255,0.2)", background: "transparent" }}
              >
                View All Plans
              </Link>
            </div>

            <p className="text-sm mt-6" style={{ color: "rgba(255,255,255,0.35)" }}>
              Plans start at $350/month. No long-term contracts required.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
