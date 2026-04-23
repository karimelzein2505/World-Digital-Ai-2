import Link from "next/link";

type CtaBannerProps = {
  heading: string;
  subheading: string;
  cta: string;
  ctaHref: string;
  secondary?: string;
  secondaryHref?: string;
  variant?: "gradient" | "light";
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
      className="py-16 px-6 relative overflow-hidden"
      style={
        isGradient
          ? { background: "linear-gradient(135deg, #FDE8E2, #E8F4FD)" }
          : { background: "#E8F4FD" }
      }
    >
      <div className="relative max-w-lg mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 leading-tight">
          {heading}
        </h2>
        <p className="text-gray-600 text-base leading-relaxed mb-8">
          {subheading}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href={ctaHref} className="btn-primary py-3.5 px-8 text-base">
            {cta}
          </Link>
          {secondary && secondaryHref && (
            <Link href={secondaryHref} className="btn-outline py-3.5 px-8 text-base">
              {secondary}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
