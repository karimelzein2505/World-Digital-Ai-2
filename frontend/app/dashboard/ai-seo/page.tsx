"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AiSeoRedirect() {
  const router = useRouter();
  useEffect(() => { router.replace("/dashboard/seo"); }, [router]);
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#F1F5F9" }}>
      <svg className="w-7 h-7 animate-spin" style={{ color: "#C13A2A" }} fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    </div>
  );
}
