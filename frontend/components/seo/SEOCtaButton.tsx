"use client";

import { useEffect, useState } from "react";

interface SEOCtaButtonProps {
  label: string;
  price: string;
  planId: string;
  dashboardPath?: string;
}

/**
 * Smart CTA button for SEO landing pages.
 * - Logged out  → /subscribe?plan=<planId>
 * - Logged in   → <dashboardPath> (defaults to /dashboard)
 */
export function SEOCtaButton({ label, price, planId, dashboardPath = "/dashboard" }: SEOCtaButtonProps) {
  const [href, setHref] = useState(`/subscribe?plan=${planId}`);

  useEffect(() => {
    try {
      const token = localStorage.getItem("wdai_token");
      if (token) {
        setHref(dashboardPath);
      }
    } catch { /* SSR / private browsing */ }
  }, [dashboardPath]);

  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-all hover:opacity-90"
      style={{ background: "#C13A2A", boxShadow: "0 8px 24px rgba(193,58,42,0.28)" }}
    >
      {label} — {price}
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
      </svg>
    </a>
  );
}
