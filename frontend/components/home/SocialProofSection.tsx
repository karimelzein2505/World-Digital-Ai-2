const testimonials = [
  {
    quote:
      "WorldDigital AI cut our cost-per-lead by 43% in the first month. We went from wasting budget on manual campaigns to running 5 platforms with zero headaches.",
    name: "Sarah M.",
    role: "Marketing Director",
    company: "RetailFusion",
    avatar: "SM",
  },
  {
    quote:
      "I was spending 20 hours a week managing ads. Now it's automated, better-performing, and I spend 30 minutes reviewing the dashboard. It's a no-brainer.",
    name: "James K.",
    role: "Founder",
    company: "KinetiCo",
    avatar: "JK",
  },
  {
    quote:
      "The AI-generated creatives are genuinely good. We've outperformed our agency's handcrafted ads consistently. And it costs a fraction of the price.",
    name: "Priya L.",
    role: "Head of Growth",
    company: "NovaShoppe",
    avatar: "PL",
  },
];

const stats = [
  { value: "10,000+", label: "Businesses served" },
  { value: "43%", label: "Average cost-per-lead reduction" },
  { value: "$50M+", label: "Ad spend managed monthly" },
  { value: "4.9/5", label: "Customer satisfaction" },
];

export function SocialProofSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="text-3xl lg:text-4xl font-black gradient-text mb-1">{value}</div>
              <div className="text-sm text-gray-500 font-medium">{label}</div>
            </div>
          ))}
        </div>

        <div className="text-center mb-12">
          <span className="badge mb-4">Trusted by businesses worldwide</span>
          <h2 className="section-heading text-gray-900 mb-4">
            Real businesses.{" "}
            <span className="gradient-text">Real results.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(({ quote, name, role, company, avatar }) => (
            <figure key={name} className="card-hover flex flex-col">
              {/* Stars */}
              <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-gray-600 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{quote}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-xs font-bold shrink-0" aria-hidden="true">
                  {avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{name}</div>
                  <div className="text-gray-500 text-xs">
                    {role}, {company}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
