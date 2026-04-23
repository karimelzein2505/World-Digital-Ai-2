import Link from "next/link";

type CtaBannerProps = {
  heading: string;
  subheading: string;
  cta: string;
  ctaHref: string;
  secondary?: string;
  secondaryHref?: string;
  variant?: "gradient" | "dark";
};

export function CtaBanner({
  heading,
  subheading,
  cta,
  ctaHref,
  secondary,
  secondaryHref,
  variant = "gradient",
}: CtaBannerProps) {
  const isGradient = variant === "gradient";

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={
        isGradient
          ? { background: "linear-gradient(135deg,#1d4ed8 0%,#4f46e5 50%,#7c3aed 100%)" }
          : { background: "#0B0F19" }
      }
    >
      {/* Glow orbs */}
      {isGradient && (
        <>
          <div
            className="absolute top-0 left-1/4 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: "rgba(255,255,255,0.06)", filter: "blur(60px)" }}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: "rgba(255,255,255,0.04)", filter: "blur(60px)" }}
            aria-hidden="true"
          />
        </>
      )}
      {!isGradient && (
        <>
          <div
            className="absolute top-0 left-1/3 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: "rgba(59,130,246,0.08)", filter: "blur(80px)" }}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 right-1/3 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: "rgba(139,92,246,0.06)", filter: "blur(80px)" }}
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
          {heading}
        </h2>
        <p className={`text-lg mb-10 ${isGradient ? "text-blue-100" : "text-gray-400"}`}>
          {subheading}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={ctaHref}
            className={`inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] ${
              isGradient
                ? "bg-white text-blue-700 hover:bg-blue-50 shadow-xl"
                : "btn-primary"
            }`}
          >
            {cta}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          {secondary && secondaryHref && (
            <Link
              href={secondaryHref}
              className={`text-sm font-semibold transition-colors ${
                isGradient ? "text-blue-100 hover:text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              {secondary}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
