import Link from "next/link";

type CtaBannerProps = {
  heading: string;
  subheading: string;
  cta: string;
  ctaHref: string;
  secondary?: string;
  secondaryHref?: string;
  variant?: "brand" | "dark";
};

export function CtaBanner({
  heading,
  subheading,
  cta,
  ctaHref,
  secondary,
  secondaryHref,
  variant = "brand",
}: CtaBannerProps) {
  const isDark = variant === "dark";

  return (
    <section
      className={`py-20 ${
        isDark
          ? "bg-gray-950"
          : "bg-gradient-to-br from-brand-600 to-brand-800"
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{heading}</h2>
        <p className={`text-lg mb-8 ${isDark ? "text-gray-400" : "text-brand-100"}`}>
          {subheading}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={ctaHref}
            className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:shadow-lg active:scale-[0.98] ${
              isDark
                ? "bg-brand-600 text-white hover:bg-brand-500 hover:shadow-brand-500/25"
                : "bg-white text-brand-700 hover:bg-brand-50 hover:shadow-white/20"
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
                isDark ? "text-gray-400 hover:text-white" : "text-brand-100 hover:text-white"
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
