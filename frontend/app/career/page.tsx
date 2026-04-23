import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join WorldDigital AI and help us build the future of automated digital marketing for small businesses worldwide.",
};

const openRoles = [
  {
    title: "Senior AI Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Full-Stack Software Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Product Manager — Growth",
    department: "Product",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Digital Marketing Strategist",
    department: "Marketing",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "Remote",
    type: "Full-time",
  },
];

const perks = [
  { title: "Remote-first", description: "Work from anywhere in the world. We're async by default." },
  { title: "Competitive pay", description: "Market-rate salaries + meaningful equity in a fast-growing company." },
  { title: "Learning budget", description: "$2,000/year for courses, conferences, and books." },
  { title: "Health benefits", description: "Comprehensive health, dental, and vision coverage." },
  { title: "Flexible hours", description: "Own your schedule. We measure output, not time online." },
  { title: "Exciting mission", description: "Leveling the playing field for small businesses worldwide." },
];

export default function CareerPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-gray-950 to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge border-brand-700 bg-brand-900/60 text-brand-300 mb-6">We&apos;re hiring</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">
            Help us build{" "}
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
              the future of marketing
            </span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
            We&apos;re a small team building something big. Join us and help make professional-grade
            marketing accessible to every business on the planet.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Why work with us</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {perks.map(({ title, description }) => (
              <div key={title} className="card-hover">
                <div className="w-8 h-8 rounded-lg bg-brand-100 mb-3" aria-hidden="true" />
                <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
                <p className="text-gray-500 text-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Open positions</h2>
          <div className="space-y-3">
            {openRoles.map(({ title, department, location, type }) => (
              <div key={title} className="card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:shadow-md transition-shadow">
                <div>
                  <h3 className="font-semibold text-gray-900">{title}</h3>
                  <div className="flex flex-wrap gap-2 mt-1.5">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">{department}</span>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">{location}</span>
                    <span className="text-xs bg-brand-50 text-brand-700 px-2.5 py-1 rounded-full">{type}</span>
                  </div>
                </div>
                <button className="btn-secondary text-sm py-2 shrink-0">Apply Now</button>
              </div>
            ))}
          </div>

          {/* General interest form */}
          <div className="mt-12 card border-brand-100 bg-brand-50">
            <h3 className="font-semibold text-brand-900 mb-2">Don&apos;t see the right role?</h3>
            <p className="text-brand-700 text-sm mb-5">
              We&apos;re always interested in exceptional people. Send us your details and we&apos;ll reach out when something fits.
            </p>
            <form className="grid sm:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="career-name" className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
                <input id="career-name" type="text" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" required />
              </div>
              <div>
                <label htmlFor="career-email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input id="career-email" type="email" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" required />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="career-role" className="block text-sm font-medium text-gray-700 mb-1">What role are you interested in?</label>
                <input id="career-role" type="text" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" required />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="career-message" className="block text-sm font-medium text-gray-700 mb-1">Tell us about yourself</label>
                <textarea id="career-message" rows={3} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none" required />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary">Submit Application</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
