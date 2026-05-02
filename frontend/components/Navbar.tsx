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
  { href: "/subscribe", label: "Pricing" },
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

  const myAccountHref = user ? "/dashboard/account" : "/login?next=/dashboard/account";

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: isScrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.82)",
        backdropFilter: "blur(20px)",
        borderBottom: isScrolled ? "1px solid rgba(0,0,0,0.08)" : "1px solid transparent",
        boxShadow: isScrolled ? "0 1px 16px rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="worlddigital.ai home">
          <Image
            src="/icons/wdlogo.jpeg"
            alt="WorldDigital.ai"
            width={36}
            height={36}
            className="rounded-xl object-cover"
          />
          <span className="font-black text-gray-900 text-[15px] tracking-tight">worlddigital.ai</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-0.5" aria-label="Primary navigation">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="px-4 py-2 rounded-full text-sm transition-all duration-150"
              style={{
                color: isActive(href) ? "#C13A2A" : "#374151",
                fontWeight: isActive(href) ? 700 : 500,
              }}
            >
              {label}
            </Link>
          ))}
          {/* My Account — always visible in nav */}
          <Link
            href={myAccountHref}
            className="px-4 py-2 rounded-full text-sm transition-all duration-150 flex items-center gap-1.5"
            style={{
              color: pathname.startsWith("/dashboard") ? "#C13A2A" : "#374151",
              fontWeight: pathname.startsWith("/dashboard") ? 700 : 500,
            }}
          >
            {user && (
              <span className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[8px] font-black" style={{ background: "linear-gradient(135deg,#4285C7,#C13A2A)" }}>
                {user.name.charAt(0).toUpperCase()}
              </span>
            )}
            My Account
          </Link>
        </nav>

        {/* Desktop auth */}
        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              <Link
                href="/dashboard/account"
                className="text-sm font-bold px-5 py-2.5 rounded-full text-white hover:opacity-90 transition-all"
                style={{ background: "linear-gradient(to right,#4285C7,#C13A2A)", boxShadow: "0 4px 14px rgba(193,58,42,0.25)" }}
              >
                My Account
              </Link>
              <button
                onClick={logout}
                className="text-sm font-semibold px-4 py-2 rounded-full hover:bg-gray-50 transition-all"
                style={{ color: "#6B7280" }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-semibold px-4 py-2 rounded-full hover:bg-gray-50 transition-all"
                style={{ color: "#374151" }}
              >
                Login
              </Link>
              <Link
                href="/subscribe"
                className="text-sm font-bold text-white px-5 py-2.5 rounded-full transition-all hover:opacity-90 active:scale-[0.98]"
                style={{ background: "#C13A2A", boxShadow: "0 4px 14px rgba(193,58,42,0.3)" }}
              >
                Subscribe Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile: My Account / Login button + hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <Link
            href={myAccountHref}
            className="text-sm font-bold px-4 py-2 rounded-full text-white hover:opacity-90 transition-all"
            style={{ background: user ? "linear-gradient(to right,#4285C7,#C13A2A)" : "#C13A2A" }}
          >
            {user ? "My Account" : "Login"}
          </Link>
          <button
            type="button"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileOpen}
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              {isMobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div
          className="md:hidden"
          style={{ background: "white", borderTop: "1px solid #E5EAF2", boxShadow: "0 8px 32px rgba(0,0,0,0.08)", position: "relative", zIndex: 9999 }}
        >
          <div className="px-5 py-4">
            <div className="space-y-0.5 mb-5">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center px-4 py-3.5 rounded-2xl text-sm transition-colors"
                  style={{
                    color: isActive(href) ? "#C13A2A" : "#374151",
                    fontWeight: isActive(href) ? 700 : 500,
                    background: isActive(href) ? "rgba(193,58,42,0.05)" : "transparent",
                  }}
                >
                  {label}
                </Link>
              ))}
              {/* My Account in mobile menu */}
              <Link
                href={myAccountHref}
                className="flex items-center gap-2 px-4 py-3.5 rounded-2xl text-sm transition-colors"
                style={{
                  color: pathname.startsWith("/dashboard") ? "#C13A2A" : "#374151",
                  fontWeight: pathname.startsWith("/dashboard") ? 700 : 500,
                  background: pathname.startsWith("/dashboard") ? "rgba(193,58,42,0.05)" : "transparent",
                }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                My Account
                {user && <span className="ml-auto text-xs font-medium" style={{ color: "#9CA3AF" }}>{user.name.split(" ")[0]}</span>}
              </Link>
            </div>
            <div className="space-y-2.5 pt-4 border-t" style={{ borderColor: "#E5EAF2" }}>
              {user ? (
                <>
                  <Link href="/dashboard" className="block w-full text-center py-3.5 rounded-2xl text-sm font-semibold border" style={{ color: "#374151", borderColor: "#E5EAF2" }}>
                    Dashboard
                  </Link>
                  <button onClick={logout} className="w-full py-3.5 rounded-2xl text-sm font-bold text-white" style={{ background: "#C13A2A" }}>
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="block w-full text-center py-3.5 rounded-2xl text-sm font-semibold border" style={{ color: "#374151", borderColor: "#E5EAF2" }}>
                    Login
                  </Link>
                  <Link href="/subscribe" className="block w-full text-center py-3.5 rounded-2xl text-sm font-bold text-white" style={{ background: "#C13A2A" }}>
                    Subscribe Now
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
