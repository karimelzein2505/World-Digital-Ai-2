"use client";

import { useState } from "react";

const perks = [
  {
    title: "Reward & Recognition",
    description: "Celebrate outstanding contributions with programs that value and reward hard work.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <circle cx="24" cy="20" r="10" stroke="url(#p1a)" strokeWidth="2" />
        <path d="M20 30l-4 10h16l-4-10" stroke="url(#p1b)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19 20l2 2 5-5" stroke="#C13A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="p1a" x1="14" y1="10" x2="34" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" /><stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
          <linearGradient id="p1b" x1="16" y1="30" x2="32" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" /><stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    title: "Flexible Remote Work",
    description: "Work from anywhere with flexible remote options for better work-life balance.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <path d="M10 28V20l14-12 14 12v8" stroke="url(#p2a)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="16" y="28" width="16" height="12" rx="2" stroke="url(#p2b)" strokeWidth="2" />
        <circle cx="24" cy="22" r="3" stroke="#C13A2A" strokeWidth="1.8" />
        <path d="M10 28h28" stroke="#4285C7" strokeWidth="1.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="p2a" x1="10" y1="8" x2="38" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" /><stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
          <linearGradient id="p2b" x1="16" y1="28" x2="32" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" /><stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    title: "Competitive Compensation",
    description: "We offer attractive, industry-aligned salaries to attract and retain top talent.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <circle cx="24" cy="18" r="8" stroke="url(#p3a)" strokeWidth="2" />
        <path d="M24 12v12M21 15h5a2 2 0 010 4h-4a2 2 0 000 4h5" stroke="#C13A2A" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M14 32c0-5.5 4.5-10 10-10s10 4.5 10 10" stroke="url(#p3b)" strokeWidth="2" strokeLinecap="round" />
        <defs>
          <linearGradient id="p3a" x1="16" y1="10" x2="32" y2="26" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" /><stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
          <linearGradient id="p3b" x1="14" y1="22" x2="34" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" /><stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    title: "Adaptable Work Hours",
    description: "Enjoy job flexibility with work hours tailored to increase productivity and satisfaction.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="12" stroke="url(#p4a)" strokeWidth="2" />
        <path d="M24 16v8l4 4" stroke="#C13A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 24h4M34 24h4M24 10v4M24 34v4" stroke="#4285C7" strokeWidth="1.8" strokeLinecap="round" />
        <defs>
          <linearGradient id="p4a" x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" /><stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    title: "Learning & Growth",
    description: "Advance your career with access to professional development and skill-building opportunities.",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
        <path d="M8 36V22l16-14 16 14v14" stroke="url(#p5a)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 36V28h12v8" stroke="url(#p5b)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 26l6-2M34 24l6 2" stroke="#4285C7" strokeWidth="1.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="p5a" x1="8" y1="8" x2="40" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" /><stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
          <linearGradient id="p5b" x1="18" y1="28" x2="30" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285C7" /><stop offset="1" stopColor="#C13A2A" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
];

const hiringSteps = [
  {
    num: "01",
    title: "AI Application Review",
    description:
      "Submit your application, and our smart AI system will evaluate your profile based on your experience and skills. You'll receive an email notification if you're shortlisted for the next stage.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-5 h-5" fill="none" aria-hidden="true">
        <rect x="10" y="8" width="20" height="24" rx="3" stroke="white" strokeWidth="2" />
        <path d="M14 16h12M14 20h8M14 24h10" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="30" cy="10" r="4" fill="white" opacity="0.3" />
        <path d="M28.5 10l1 1 2-2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "HR Interview",
    description:
      "Once shortlisted, our HR team will conduct a virtual interview to learn more about you and your fit for the role. Good luck!",
    icon: (
      <svg viewBox="0 0 40 40" className="w-5 h-5" fill="none" aria-hidden="true">
        <circle cx="16" cy="14" r="5" stroke="white" strokeWidth="2" />
        <circle cx="28" cy="14" r="5" stroke="white" strokeWidth="2" />
        <path d="M8 32c0-4.4 3.6-8 8-8M24 24c4.4 0 8 3.6 8 8" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 26h4" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Skill Assessment",
    description:
      "Demonstrate your abilities through a short skills-based assessment designed to match the role you're applying for.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-5 h-5" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="12" stroke="white" strokeWidth="2" />
        <path d="M20 14v6l4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 8l2 2M26 8l-2 2M8 20h2M30 20h2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Final Discussion",
    description:
      "Meet with the leadership team for a final discussion on expectations, culture fit, and growth opportunities within worlddigital.ai.",
    icon: (
      <svg viewBox="0 0 40 40" className="w-5 h-5" fill="none" aria-hidden="true">
        <rect x="6" y="10" width="28" height="20" rx="4" stroke="white" strokeWidth="2" />
        <path d="M12 32l4-4h8l4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14" cy="20" r="2" fill="white" />
        <circle cx="20" cy="20" r="2" fill="white" />
        <circle cx="26" cy="20" r="2" fill="white" />
      </svg>
    ),
  },
];

const departments = [
  "Engineering", "Product", "Marketing", "Design", "Customer Success",
  "Operations", "Sales", "Human Resources", "Other",
];

const roles = [
  "Senior AI Engineer", "Full-Stack Engineer", "Product Manager",
  "Digital Marketing Strategist", "Customer Success Manager", "Other",
];

export default function CareerPage() {
  const [formData, setFormData] = useState({
    fullName: "", email: "", phone: "", department: "", role: "", message: "",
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
        className="pt-24 pb-16 px-6 relative overflow-hidden text-center"
        style={{ background: "linear-gradient(160deg, #FDE8E2 0%, #E8F4FD 100%)" }}
      >
        {/* Blue blob */}
        <div
          className="absolute bottom-8 left-8 w-24 h-24 rounded-full pointer-events-none"
          style={{ background: "rgba(66,133,199,0.18)", filter: "blur(28px)" }}
          aria-hidden="true"
        />
        {/* Red blob */}
        <div
          className="absolute top-10 right-12 w-16 h-16 rounded-full pointer-events-none"
          style={{ background: "rgba(193,58,42,0.2)", filter: "blur(20px)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-lg mx-auto">
          <p className="font-semibold text-sm mb-4" style={{ color: "#C13A2A" }}>
            Automate. Grow. Succeed.
          </p>
          <h1 className="text-5xl sm:text-6xl font-black text-gray-900 leading-tight mb-6">
            Career
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-sm mx-auto">
            Build your future with innovation. Join a team where creativity meets technology, and your
            ideas help shape the future of AI-driven marketing. Grow, learn, and make an impact with us.
          </p>
        </div>
      </section>

      {/* Join Our Team */}
      <section className="py-12 px-6" style={{ background: "#E8F4FD" }}>
        <div className="max-w-lg mx-auto">
          <div className="eyebrow-line mb-5">Join us Now</div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-5">
            Join Our Team and Shape the Future of AI Marketing
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            At WorldDigital.ai, we&apos;re driven by creativity, technology, and innovation. We seek
            passionate individuals ready to make an impact in the AI-driven marketing world. Join us in
            building smarter solutions for businesses everywhere.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="py-12 px-6" style={{ background: "#EDF5FD" }}>
        <div className="max-w-lg mx-auto">
          <div className="space-y-4 mb-10">
            {perks.map(({ title, description, icon }) => (
              <div
                key={title}
                className="rounded-2xl p-6"
                style={{
                  background: "white",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  border: "1px solid rgba(0,0,0,0.05)",
                }}
              >
                <div className="mb-4">{icon}</div>
                <h3 className="font-black text-gray-900 text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

          {/* Subscribe CTA */}
          <div className="flex justify-center">
            <a
              href="/subscribe"
              className="inline-flex items-center justify-center py-3.5 px-10 rounded-full font-semibold text-white text-sm transition-all hover:opacity-90 active:scale-[0.98]"
              style={{
                background: "linear-gradient(to right, #4285C7, #C13A2A)",
                boxShadow: "0 4px 16px rgba(66,133,199,0.3)",
              }}
            >
              Subscribe Now
            </a>
          </div>
        </div>
      </section>

      {/* Hiring Journey */}
      <section className="py-12 px-6" style={{ background: "#F0F4F8" }}>
        <div className="max-w-lg mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-10 text-center">
            Your Journey to Joining WorldDigital.ai
          </h2>
          <div className="space-y-6">
            {hiringSteps.map(({ num, title, description, icon }, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div key={num} className={`flex items-start gap-4 ${isLeft ? "" : "flex-row-reverse"}`}>
                  {/* Step number */}
                  <span
                    className="text-5xl font-black select-none shrink-0 mt-2 w-16 text-center"
                    style={{ color: isLeft ? "rgba(193,58,42,0.18)" : "rgba(66,133,199,0.18)" }}
                    aria-hidden="true"
                  >
                    {num}
                  </span>

                  {/* Card */}
                  <div
                    className="flex-1 rounded-2xl p-5"
                    style={{
                      background: "white",
                      boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                      border: `1px solid ${isLeft ? "rgba(193,58,42,0.12)" : "rgba(66,133,199,0.15)"}`,
                    }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                        style={{ background: "linear-gradient(135deg, #4285C7, #C13A2A)" }}
                      >
                        {icon}
                      </div>
                      <h3 className="font-black text-gray-900">{title}</h3>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-12 px-6" style={{ background: "linear-gradient(160deg, #FDE8E2 0%, #E8F4FD 100%)" }}>
        <div className="max-w-lg mx-auto">
          <div
            className="rounded-2xl p-7"
            style={{ background: "white", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}
          >
            <div className="text-center mb-8">
              <div className="eyebrow-line justify-center mb-3">Our Career Program</div>
              <h2 className="text-2xl font-black text-gray-900 mb-1">Apply Now!</h2>
              <p className="text-gray-500 text-sm">Join the team behind worlddigital.ai</p>
            </div>

            {submitted ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="font-black text-gray-900 text-lg mb-2">Application submitted!</h3>
                <p className="text-gray-500 text-sm">We&apos;ll review your application and be in touch soon.</p>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                {/* 01 Full name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <span className="text-gray-400 mr-2">01.</span>What&apos;s your Full name?
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Type your full name"
                    className="input-light"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>

                {/* 02 Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <span className="text-gray-400 mr-2">02.</span>What&apos;s your email address?
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="example@gmail.com"
                    className="input-light"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                {/* 03 Phone */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <span className="text-gray-400 mr-2">03.</span>What&apos;s your contact number?
                  </label>
                  <input
                    type="tel"
                    placeholder="(+country code) xxxx-xxxxxxxx"
                    className="input-light"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                {/* 04 Department */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <span className="text-gray-400 mr-2">04.</span>Department you&apos;re interested in
                  </label>
                  <select
                    required
                    className="input-light"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  >
                    <option value="">Select Department</option>
                    {departments.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>

                {/* 05 Role */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <span className="text-gray-400 mr-2">05.</span>Which role you&apos;d like to work?
                  </label>
                  <select
                    required
                    className="input-light"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  >
                    <option value="">Select Role</option>
                    {roles.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>

                {/* 06 Resume Upload */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <span className="text-gray-400 mr-2">06.</span>Resume Upload
                  </label>
                  <label
                    className="flex items-center gap-3 w-full cursor-pointer rounded-xl px-4 py-3.5 text-sm text-gray-400"
                    style={{ background: "rgba(193,58,42,0.04)", border: "1.5px dashed rgba(193,58,42,0.3)" }}
                  >
                    <svg className="w-5 h-5 shrink-0" style={{ color: "#C13A2A" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M8 12l4-4m0 0l4 4m-4-4v8" />
                    </svg>
                    Only PDF or DOC files (Max 5MB)
                    <input type="file" accept=".pdf,.doc,.docx" className="sr-only" />
                  </label>
                </div>

                {/* 07 Cover Letter */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <span className="text-gray-400 mr-2">07.</span>Cover Letter Upload
                  </label>
                  <label
                    className="flex items-center gap-3 w-full cursor-pointer rounded-xl px-4 py-3.5 text-sm text-gray-400"
                    style={{ background: "rgba(193,58,42,0.04)", border: "1.5px dashed rgba(193,58,42,0.3)" }}
                  >
                    <svg className="w-5 h-5 shrink-0" style={{ color: "#C13A2A" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M8 12l4-4m0 0l4 4m-4-4v8" />
                    </svg>
                    Only PDF or DOC files (Max 5MB)
                    <input type="file" accept=".pdf,.doc,.docx" className="sr-only" />
                  </label>
                </div>

                {/* 08 Message */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <span className="text-gray-400 mr-2">08.</span>Your Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Type your message here"
                    className="input-light"
                    style={{ resize: "none" }}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {/* reCAPTCHA mock */}
                <div
                  className="flex items-center gap-4 rounded-xl p-4"
                  style={{ border: "1px solid #d1d5db", background: "#f9fafb" }}
                >
                  <input type="checkbox" className="w-5 h-5 rounded" id="recaptcha" />
                  <label htmlFor="recaptcha" className="text-sm text-gray-600">I&apos;m not a robot</label>
                  <div className="ml-auto text-xs text-gray-400 text-center">
                    <div className="text-base">🔒</div>
                    <div>reCAPTCHA</div>
                  </div>
                </div>

                <button type="submit" className="btn-gradient w-full justify-center py-4 text-base">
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
