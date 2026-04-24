"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/career", label: "Career" },
  { href: "/blog", label: "Blog" },
];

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

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: isScrolled ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.6)",
        backdropFilter: "blur(20px)",
        borderBottom: isScrolled ? "1px solid rgba(0,0,0,0.08)" : "1px solid transparent",
        boxShadow: isScrolled ? "0 1px 24px rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="worlddigital.ai home">
          <Image
            src="/icons/wdlogo.jpeg"
            alt="WorldDigital.ai"
            width={36}
            height={36}
            className="rounded-lg object-cover"
          />
          <span className="font-black text-gray-900 text-[15px] tracking-tight">worlddigital.ai</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-150"
              style={{
                color: isActive(href) ? "#C13A2A" : "#374151",
                background: isActive(href) ? "rgba(193,58,42,0.07)" : "transparent",
                fontWeight: isActive(href) ? 700 : 500,
              }}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Desktop auth */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link href="/dashboard" className="text-sm font-semibold text-gray-700 hover:text-gray-900 px-4 py-2 rounded-full hover:bg-gray-100 transition-all">
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="text-sm font-semibold px-4 py-2 rounded-full transition-all"
                style={{ background: "rgba(193,58,42,0.08)", color: "#C13A2A" }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-semibold text-gray-700 hover:text-gray-900 px-4 py-2 rounded-full hover:bg-gray-100 transition-all">
                Login
              </Link>
              <Link
                href="/subscribe"
                className="text-sm font-bold text-white px-5 py-2.5 rounded-full transition-all hover:opacity-90 active:scale-[0.98] shadow-lg"
                style={{ background: "linear-gradient(135deg, #C13A2A, #8B1E1E)", boxShadow: "0 4px 16px rgba(193,58,42,0.3)" }}
              >
                Subscribe Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileOpen}
        >
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            {isMobileOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div className="md:hidden px-6 pb-6 pt-2 space-y-1" style={{ background: "rgba(255,255,255,0.98)", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors"
              style={{
                color: isActive(href) ? "#C13A2A" : "#374151",
                background: isActive(href) ? "rgba(193,58,42,0.07)" : "transparent",
                fontWeight: isActive(href) ? 700 : 500,
              }}
            >
              {label}
            </Link>
          ))}
          <div className="pt-3 space-y-2 border-t border-gray-100 mt-3">
            {user ? (
              <>
                <Link href="/dashboard" className="block w-full text-center py-3 rounded-xl text-sm font-semibold text-gray-700 bg-gray-50">Dashboard</Link>
                <button onClick={logout} className="w-full py-3 rounded-xl text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #C13A2A, #8B1E1E)" }}>Sign Out</button>
              </>
            ) : (
              <>
                <Link href="/login" className="block w-full text-center py-3 rounded-xl text-sm font-semibold text-gray-700 bg-gray-50">Login</Link>
                <Link href="/subscribe" className="block w-full text-center py-3 rounded-xl text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #C13A2A, #8B1E1E)" }}>Subscribe Now</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
