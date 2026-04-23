import Link from "next/link";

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
  { href: "/help", label: "Help" },
];

function WDLogo({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="white" />
      <path d="M5 8L10 28L15 16L20 28L25 8" stroke="#C13A2A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 8L23 28L28 16L31 22" stroke="#4285C7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
    </svg>
  );
}

const socialIcons = [
  {
    href: "https://snapchat.com",
    label: "Snapchat",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 16.64c-.07.197-.244.32-.46.32-.085 0-.172-.02-.25-.06-.538-.272-1.04-.41-1.493-.41-.263 0-.515.04-.752.113-.474.148-.887.454-1.325.777-.533.395-1.085.804-1.856.804-.033 0-.065 0-.098-.002-.77 0-1.322-.41-1.855-.805-.438-.323-.85-.629-1.325-.777a2.49 2.49 0 00-.752-.113c-.454 0-.955.138-1.492.41a.56.56 0 01-.252.06c-.214 0-.388-.123-.46-.32a.438.438 0 01.234-.567c.155-.063.312-.127.47-.19.852-.343 1.728-.697 2.07-1.558.047-.117.068-.232.068-.35 0-.36-.178-.618-.356-.878-.254-.374-.51-.748-.51-1.357 0-1.014.73-1.8 1.73-1.8.16 0 .32.022.467.067.192-.605.67-1.02 1.217-1.02.549 0 1.025.415 1.217 1.02a1.74 1.74 0 01.468-.067c1 0 1.73.786 1.73 1.8 0 .61-.255.983-.51 1.357-.178.26-.355.518-.355.879 0 .117.02.232.068.35.342.86 1.218 1.214 2.07 1.557.157.063.314.127.47.19a.44.44 0 01.232.569z" />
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
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer style={{ background: "#D6E9F5" }}>
      <div className="max-w-2xl mx-auto px-6 pt-10 pb-8">
        {/* Logo + description */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-4" aria-label="worlddigital.ai">
            <WDLogo size={52} />
            <span className="font-bold text-xl text-gray-800">worlddigital.ai</span>
          </Link>
          <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
            worlddigital.ai redefines digital marketing by offering AI-driven automation tailored for small and medium businesses
          </p>
        </div>

        {/* Two-column links */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-gray-800 text-base mb-4">Company</h3>
            <ul className="space-y-3">
              {company.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-base mb-4">Support</h3>
            <ul className="space-y-3">
              {support.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="mb-8">
          <h3 className="font-bold text-gray-800 text-base mb-4">Social Media</h3>
          <div className="flex flex-wrap gap-3">
            {socialIcons.map(({ href, label, icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-800 transition-colors"
                style={{ border: "1.5px solid rgba(0,0,0,0.2)" }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div style={{ borderTop: "1px solid rgba(0,0,0,0.1)" }} className="pt-4">
          <p className="text-sm text-gray-500">Copyright &copy;{CURRENT_YEAR} worlddigital.ai All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
