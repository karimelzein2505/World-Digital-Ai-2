"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/career", label: "Career" },
  { href: "/blog", label: "Blog" },
];

function WDLogo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="white" />
      {/* Left W chevron — red */}
      <path d="M5 8L10 28L15 16L20 28L25 8" stroke="#C13A2A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Right accent — blue */}
      <path d="M18 8L23 28L28 16L31 22" stroke="#4285C7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
    </svg>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
        style={{
          background: isScrolled
            ? "rgba(255,255,255,0.97)"
            : "rgba(255,255,255,0.92)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          boxShadow: isScrolled ? "0 1px 12px rgba(0,0,0,0.08)" : "none",
        }}
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="worlddigital.ai home">
            <WDLogo />
            <span className="font-bold text-base tracking-tight text-gray-800 leading-none">
              worlddigital.ai
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {navLinks.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? "text-primary font-semibold"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                    style={active ? { color: "#C13A2A" } : {}}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link href="/dashboard" className="px-5 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                  Dashboard
                </Link>
                <button onClick={logout} className="btn-primary text-sm py-2.5 px-6">
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="px-5 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                  Login
                </Link>
                <Link href="/subscribe" className="btn-primary text-sm py-2.5 px-6">
                  Subscribe Now
                </Link>
              </>
            )}
          </div>

          {/* Mobile: CTA + hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              href={user ? "/dashboard" : "/login"}
              className="btn-primary text-xs py-2 px-4"
            >
              {user ? "Dashboard" : "Log In"}
            </Link>
            <button
              className="flex flex-col items-center justify-center w-9 h-9 rounded-lg gap-1.5 hover:bg-black/5 transition-colors"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
            >
              <span className="block w-5 h-0.5 bg-gray-700 rounded-full" />
              <span className="block w-5 h-0.5 bg-gray-700 rounded-full" />
              <span className="block w-3.5 h-0.5 bg-gray-700 rounded-full self-start ml-[3px]" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile overlay menu */}
      {isMobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] bg-white flex flex-col"
        >
          {/* Mobile header */}
          <div className="flex items-center justify-between px-4 h-16 shrink-0" style={{ borderBottom: "1px solid #f0f0f0" }}>
            <Link href="/" className="flex items-center gap-2.5" aria-label="worlddigital.ai home" onClick={() => setIsMobileOpen(false)}>
              <WDLogo />
              <span className="font-bold text-base text-gray-800">worlddigital.ai</span>
            </Link>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Nav items */}
          <div className="flex-1 overflow-y-auto px-4 pt-4">
            <ul className="divide-y divide-gray-100">
              {navLinks.map(({ href, label }) => {
                const active = pathname === href;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`block py-4 text-base font-medium transition-colors ${
                        active ? "font-semibold" : "text-gray-700 hover:text-gray-900"
                      }`}
                      style={active ? { color: "#C13A2A" } : {}}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bottom CTAs */}
          <div className="px-4 pb-8 pt-4 flex flex-col gap-3" style={{ borderTop: "1px solid #f0f0f0" }}>
            {user ? (
              <>
                <Link href="/dashboard" className="btn-outline w-full justify-center py-3.5" onClick={() => setIsMobileOpen(false)}>
                  Dashboard
                </Link>
                <button onClick={logout} className="btn-primary w-full justify-center py-3.5">
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="btn-outline w-full justify-center py-3.5" onClick={() => setIsMobileOpen(false)}>
                  Login
                </Link>
                <Link href="/subscribe" className="btn-primary w-full justify-center py-3.5" onClick={() => setIsMobileOpen(false)}>
                  Subscribe Now
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
