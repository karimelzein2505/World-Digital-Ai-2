import Link from "next/link";
import Image from "next/image";

const CURRENT_YEAR = new Date().getFullYear();

const company = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Service" },
  { href: "/career", label: "Career" },
  { href: "/blog", label: "Blog" },
];

const support = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/help#faq", label: "FAQ" },
  { href: "/cookies-policy", label: "Cookies" },
];

const socialIcons = [
  {
    href: "https://snapchat.com/add/worlddigitalai",
    label: "Snapchat",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.166.006c.165-.009.33-.006.495-.006C14.44.0 17.68.74 19.29 3.18c.7 1.047 1.044 2.283 1.044 3.76V8.2c0 .406.053.814.157 1.213.082.316.205.623.365.907l.09.152c.29.48.667.91 1.102 1.268.208.169.42.327.634.476a.48.48 0 01.21.45.48.48 0 01-.276.396c-.465.198-.946.353-1.438.461a3.614 3.614 0 00-.734.232 1.146 1.146 0 00-.392.297c-.087.12-.13.265-.126.413.043.388.135.768.274 1.13.094.263.127.37.134.455a.48.48 0 01-.355.5c-.133.037-.271.04-.406.01a9.527 9.527 0 01-1.484-.508c-.347-.16-.675-.35-.98-.567a.964.964 0 00-.555-.175 1.153 1.153 0 00-.347.055c-.425.146-.865.254-1.313.322a8.636 8.636 0 01-1.295.1 8.636 8.636 0 01-1.294-.1 7.547 7.547 0 01-1.314-.322 1.153 1.153 0 00-.347-.055.964.964 0 00-.554.175c-.305.217-.634.407-.98.567a9.527 9.527 0 01-1.485.508.48.48 0 01-.406-.01.48.48 0 01-.355-.5c.007-.086.04-.192.134-.455.14-.362.23-.742.274-1.13a.55.55 0 00-.126-.413 1.146 1.146 0 00-.392-.297 3.614 3.614 0 00-.734-.232 9.494 9.494 0 01-1.438-.461.48.48 0 01-.277-.396.48.48 0 01.21-.45c.215-.149.427-.307.635-.476A5.524 5.524 0 003.05 10.48l.09-.152c.16-.284.283-.59.365-.907.104-.399.157-.807.157-1.213V6.94c0-1.477.344-2.713 1.045-3.76C6.317.74 9.56 0 11.338 0c.276 0 .554.003.828.006z"/>
      </svg>
    ),
  },
  {
    href: "https://x.com/worlddigitalai",
    label: "X / Twitter",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    href: "https://linkedin.com/company/worlddigitalai",
    label: "LinkedIn",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    href: "https://instagram.com/worlddigitalai",
    label: "Instagram",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    href: "https://facebook.com/worlddigitalai",
    label: "Facebook",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    href: "https://youtube.com/@worlddigitalai",
    label: "YouTube",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    href: "https://tiktok.com/@worlddigitalai",
    label: "TikTok",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.23 8.23 0 004.81 1.54V6.78a4.85 4.85 0 01-1.04-.09z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer style={{ background: "white", borderTop: "1px solid #E5EAF2" }}>
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-10">
        <div className="grid md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4" aria-label="worlddigital.ai">
              <Image
                src="/icons/wdlogo.jpeg"
                alt="WorldDigital.ai"
                width={40}
                height={40}
                className="rounded-xl object-cover"
              />
              <span className="font-black text-gray-900 text-[15px]">worlddigital.ai</span>
            </Link>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "#6B7280" }}>
              worlddigital.ai redefines digital marketing by offering AI-driven automation tailored for small and medium businesses.
            </p>
            <div className="flex gap-2 flex-wrap">
              {socialIcons.map(({ href, label, icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:text-gray-700"
                  style={{ border: "1.5px solid #E5EAF2", color: "#9CA3AF" }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold mb-4" style={{ color: "#111827" }}>Company</h3>
            <ul className="space-y-3">
              {company.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm transition-colors hover:text-gray-900" style={{ color: "#6B7280" }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-bold mb-4" style={{ color: "#111827" }}>Support</h3>
            <ul className="space-y-3">
              {support.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm transition-colors hover:text-gray-900" style={{ color: "#6B7280" }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media label col */}
          <div>
            <h3 className="text-sm font-bold mb-4" style={{ color: "#111827" }}>Social Media</h3>
            <p className="text-sm mb-4" style={{ color: "#6B7280" }}>
              Plans starting at $350/month. No contracts, no setup fees.
            </p>
            <Link
              href="/subscribe"
              className="inline-block px-5 py-2.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90"
              style={{ background: "#C13A2A" }}
            >
              View Plans
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-3 pt-8"
          style={{ borderTop: "1px solid #E5EAF2" }}
        >
          <p className="text-sm" style={{ color: "#9CA3AF" }}>
            &copy; {CURRENT_YEAR} worlddigital.ai. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[
              { href: "/privacy-policy", label: "Privacy" },
              { href: "/terms-and-conditions", label: "Terms" },
              { href: "/cookies-policy", label: "Cookies" },
            ].map(({ href, label }) => (
              <Link key={href} href={href} className="text-sm transition-colors hover:text-gray-700" style={{ color: "#9CA3AF" }}>
                {label}
              </Link>
            ))}
            <Link href="/admin" className="text-xs transition-colors hover:text-gray-500" style={{ color: "#CBD5E1" }}>
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
