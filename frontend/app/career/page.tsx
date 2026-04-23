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
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    department: "",
    roleType: "Full-time",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section
        className="pt-24 pb-12 px-6"
        style={{ background: "linear-gradient(160deg, #FDE8E2 0%, #E8F4FD 100%)" }}
      >
        <div className="max-w-lg mx-auto">
          <div className="eyebrow-line mb-5">We&apos;re Hiring</div>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight mb-6">
            Help Us Build the Future of Marketing
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            We&apos;re a small team building something big. Join us and help make professional-grade
            marketing accessible to every business on the planet.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="py-12 px-6" style={{ background: "#E8F4FD" }}>
        <div className="max-w-lg mx-auto">
          <div className="eyebrow-line mb-5">Why Work With Us</div>
          <h2 className="text-2xl font-black text-gray-900 mb-8">Life at worlddigital.ai</h2>
          <div className="space-y-3">
            {perks.map(({ title, description, icon }) => (
              <div key={title} className="feature-card flex items-start gap-4">
                <span className="text-2xl shrink-0" aria-hidden="true">{icon}</span>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-12 px-6" style={{ background: "#EDF5FD" }}>
        <div className="max-w-lg mx-auto">
          <div className="eyebrow-line mb-5">Open Positions</div>
          <h2 className="text-2xl font-black text-gray-900 mb-6">Current Openings</h2>
          <div className="space-y-3 mb-10">
            {openRoles.map(({ title, department, location, type }) => (
              <div
                key={title}
                className="card flex flex-col gap-3"
              >
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className="text-xs px-2.5 py-1 rounded-full text-gray-600"
                      style={{ background: "rgba(0,0,0,0.06)" }}
                    >
                      {department}
                    </span>
                    <span
                      className="text-xs px-2.5 py-1 rounded-full text-gray-600"
                      style={{ background: "rgba(0,0,0,0.06)" }}
                    >
                      {location}
                    </span>
                    <span
                      className="text-xs px-2.5 py-1 rounded-full font-semibold"
                      style={{ background: "rgba(66,133,199,0.1)", color: "#4285C7", border: "1px solid rgba(66,133,199,0.2)" }}
                    >
                      {type}
                    </span>
                  </div>
                </div>
                <button
                  className="btn-gradient text-sm py-2.5 self-start"
                  onClick={() => setSelectedRole(title)}
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>

          {/* Application form */}
          <div
            className="rounded-2xl p-6"
            style={{ background: "white", border: "1.5px solid rgba(193,58,42,0.2)" }}
          >
            <h3 className="font-black text-gray-900 text-lg mb-1">
              {selectedRole ? `Apply: ${selectedRole}` : "Submit a General Application"}
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              {selectedRole
                ? "Fill in the form below to apply for this position."
                : "We're always interested in exceptional people. Send us your details."}
            </p>

            {submitted ? (
              <div
                className="text-center py-10 rounded-xl"
                style={{ background: "rgba(66,133,199,0.06)", border: "1px solid rgba(66,133,199,0.15)" }}
              >
                <div className="text-4xl mb-4">🎉</div>
                <h4 className="font-bold text-gray-900 mb-2">Application submitted!</h4>
                <p className="text-gray-500 text-sm">We&apos;ll review your application and be in touch soon.</p>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Smith"
                    className="input-light"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address *</label>
                  <input
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className="input-light"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Contact number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="input-light"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Department *</label>
                  <select
                    required
                    className="input-light"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  >
                    <option value="">Select department</option>
                    {departments.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Role type</label>
                  <div className="flex gap-2 flex-wrap">
                    {["Full-time", "Part-time", "Contract", "Internship"].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({ ...formData, roleType: type })}
                        className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                        style={
                          formData.roleType === type
                            ? { background: "rgba(193,58,42,0.1)", border: "1px solid rgba(193,58,42,0.3)", color: "#C13A2A" }
                            : { background: "rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.1)", color: "#6b7280" }
                        }
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Tell us about yourself *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Share your background and why worlddigital.ai interests you..."
                    className="input-light"
                    style={{ resize: "none" }}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn-gradient w-full justify-center py-3.5">
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
