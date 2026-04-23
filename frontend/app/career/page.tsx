"use client";

import { useState } from "react";

const openRoles = [
  { title: "Senior AI Engineer", department: "Engineering", location: "Remote", type: "Full-time" },
  { title: "Full-Stack Software Engineer", department: "Engineering", location: "Remote", type: "Full-time" },
  { title: "Product Manager — Growth", department: "Product", location: "Remote", type: "Full-time" },
  { title: "Digital Marketing Strategist", department: "Marketing", location: "Remote", type: "Full-time" },
  { title: "Customer Success Manager", department: "Customer Success", location: "Remote", type: "Full-time" },
];

const perks = [
  { title: "Remote-first", description: "Work from anywhere in the world. We're async by default.", icon: "🌍" },
  { title: "Competitive pay", description: "Market-rate salaries + meaningful equity in a fast-growing company.", icon: "💰" },
  { title: "Learning budget", description: "$2,000/year for courses, conferences, and books.", icon: "📚" },
  { title: "Health benefits", description: "Comprehensive health, dental, and vision coverage.", icon: "❤️" },
  { title: "Flexible hours", description: "Own your schedule. We measure output, not time online.", icon: "⏰" },
  { title: "Exciting mission", description: "Leveling the playing field for small businesses worldwide.", icon: "🚀" },
];

const departments = ["Engineering", "Product", "Marketing", "Design", "Customer Success", "Operations", "Sales", "Other"];

export default function CareerPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    department: "",
    roleType: "Full-time",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const inputClass = "w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none transition-all";
  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-24 overflow-hidden"
        style={{ background: "linear-gradient(160deg,#0B0F19 0%,#0f172a 100%)" }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "rgba(59,130,246,0.07)", filter: "blur(100px)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="badge mb-6">We&apos;re hiring</span>
          <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
            Help us build{" "}
            <span
              style={{
                background: "linear-gradient(135deg,#60a5fa,#a78bfa)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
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
      <section className="py-24" style={{ background: "#111827" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="badge mb-4">Why work with us</span>
            <h2 className="text-3xl font-bold text-white tracking-tight">Life at WorldDigital AI</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {perks.map(({ title, description, icon }) => (
              <div key={title} className="card-hover">
                <div className="text-2xl mb-4" aria-hidden="true">{icon}</div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-24" style={{ background: "#0B0F19" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="badge mb-4">Open positions</span>
            <h2 className="text-2xl font-bold text-white mt-4">Current openings</h2>
          </div>
          <div className="space-y-3 mb-16">
            {openRoles.map(({ title, department, location, type }) => (
              <div
                key={title}
                className="card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <div>
                  <h3 className="font-semibold text-white mb-2">{title}</h3>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className="text-xs px-2.5 py-1 rounded-full text-gray-400"
                      style={{ background: "rgba(255,255,255,0.07)" }}
                    >
                      {department}
                    </span>
                    <span
                      className="text-xs px-2.5 py-1 rounded-full text-gray-400"
                      style={{ background: "rgba(255,255,255,0.07)" }}
                    >
                      {location}
                    </span>
                    <span
                      className="text-xs px-2.5 py-1 rounded-full text-brand-400"
                      style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}
                    >
                      {type}
                    </span>
                  </div>
                </div>
                <button
                  className="btn-secondary text-sm py-2 shrink-0"
                  onClick={() => { setSelectedRole(title); setShowForm(true); }}
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>

          {/* Full application form */}
          <div
            className="rounded-2xl p-8"
            style={{ background: "#151C2E", border: "1px solid rgba(59,130,246,0.15)" }}
          >
            <h3 className="font-bold text-white text-lg mb-2">
              {selectedRole ? `Apply: ${selectedRole}` : "Submit a general application"}
            </h3>
            <p className="text-gray-400 text-sm mb-8">
              {selectedRole
                ? "Fill in the form below to apply for this position."
                : "We're always interested in exceptional people. Send us your details and we'll reach out when something fits."}
            </p>

            {submitted ? (
              <div
                className="text-center py-10 rounded-xl"
                style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)" }}
              >
                <div className="text-4xl mb-4">🎉</div>
                <h4 className="font-bold text-white mb-2">Application submitted!</h4>
                <p className="text-gray-400 text-sm">We'll review your application and be in touch soon.</p>
              </div>
            ) : (
              <form
                className="space-y-5"
                onSubmit={handleSubmit}
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Full name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Smith"
                      className={inputClass}
                      style={inputStyle}
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email address *</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      className={inputClass}
                      style={inputStyle}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Contact number</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className={inputClass}
                      style={inputStyle}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Department *</label>
                    <select
                      required
                      className={inputClass}
                      style={{ ...inputStyle, appearance: "none" }}
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    >
                      <option value="">Select department</option>
                      {departments.map((d) => (
                        <option key={d} value={d} style={{ background: "#151C2E" }}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Role type</label>
                  <div className="flex gap-3 flex-wrap">
                    {["Full-time", "Part-time", "Contract", "Internship"].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({ ...formData, roleType: type })}
                        className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                        style={
                          formData.roleType === type
                            ? { background: "rgba(59,130,246,0.2)", border: "1px solid rgba(59,130,246,0.5)", color: "#60a5fa" }
                            : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#9ca3af" }
                        }
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Resume / CV
                    <span className="ml-2 text-xs text-gray-500 font-normal">(PDF, DOC — max 5MB)</span>
                  </label>
                  <div
                    className="w-full px-4 py-8 rounded-xl text-center cursor-pointer transition-all"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "2px dashed rgba(255,255,255,0.1)",
                    }}
                  >
                    <div className="text-gray-500 text-sm">
                      <svg className="w-8 h-8 mx-auto mb-2 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                      </svg>
                      <span className="text-gray-400">Drop your resume here or </span>
                      <label className="text-brand-400 cursor-pointer hover:text-brand-300 transition-colors">
                        browse files
                        <input type="file" className="sr-only" accept=".pdf,.doc,.docx" />
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Cover letter
                    <span className="ml-2 text-xs text-gray-500 font-normal">(PDF or DOC — optional)</span>
                  </label>
                  <div
                    className="w-full px-4 py-6 rounded-xl text-center cursor-pointer"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "2px dashed rgba(255,255,255,0.08)",
                    }}
                  >
                    <div className="text-gray-500 text-sm">
                      <span className="text-gray-500">Attach cover letter or </span>
                      <label className="text-brand-400 cursor-pointer hover:text-brand-300 transition-colors">
                        browse
                        <input type="file" className="sr-only" accept=".pdf,.doc,.docx" />
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Tell us about yourself *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Share your background, what you're looking for, and why WorldDigital AI interests you..."
                    className={inputClass}
                    style={{ ...inputStyle, resize: "none" }}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn-primary py-3.5 px-8">
                  Submit Application
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
