"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import { PlatformIcon } from "@/components/PlatformIcon";

const FAQS = [
  { q: "How long until my first campaign goes live?", a: "Typically 24 hours after our team connects your platforms. You'll see real-time status updates in your dashboard." },
  { q: "What does the daily budget cover?", a: "Your daily budget goes directly to ad spend on the platform (Meta, Google, Snapchat, etc.). We charge a separate management fee." },
  { q: "Can I pause my campaigns?", a: "Yes — contact support or use the Campaigns tab to pause any active campaign at any time." },
  { q: "What if I don't have a logo?", a: "No problem! We'll use your business name as text branding until you upload a logo in Settings > Brand Kit." },
  { q: "How do I connect more platforms?", a: "Go to Settings > Platforms or upgrade your plan to add additional social and ad platforms." },
  { q: "Who owns the content?", a: "You own all content we create on your behalf. You can download, reuse, or modify anything from your Content Library." },
];

export default function HelpPage() {
  const { user } = useUser();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-black leading-tight" style={{ fontSize: "clamp(1.5rem,3vw,2rem)", color: "#111827" }}>Help Center</h1>
        <p className="text-xs mt-1" style={{ color: "#6B7280" }}>Answers to common questions about your dashboard</p>
      </div>

      <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
        <p className="text-xs font-bold mb-3" style={{ color: "#374151" }}>Your Active Plan</p>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-black" style={{ color: "#111827" }}>{user?.subscriptionPlan || "Enterprise"}</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(22,163,74,0.1)", color: "#16A34A" }}>Active</span>
        </div>
        <p className="text-xs" style={{ color: "#6B7280" }}>Package: {user?.package?.replace(/_/g, " ")}</p>
      </div>

      <div className="space-y-2">
        {FAQS.map((f, i) => (
          <div key={i} className="rounded-xl overflow-hidden" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between px-4 py-3 text-left">
              <span className="text-xs font-bold" style={{ color: "#374151" }}>{f.q}</span>
              <svg className="w-4 h-4 shrink-0 transition" style={{ color: "#9CA3AF", transform: open === i ? "rotate(180deg)" : "none" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </button>
            {open === i && <p className="px-4 pb-3 text-xs" style={{ color: "#6B7280" }}>{f.a}</p>}
          </div>
        ))}
      </div>

      <div className="rounded-2xl p-5 text-center" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
        <p className="text-xs font-bold mb-1" style={{ color: "#374151" }}>Still need help?</p>
        <p className="text-xs mb-3" style={{ color: "#6B7280" }}>Our support team is available via email and chat.</p>
        <a href="mailto:support@worlddigital.ai" className="inline-block px-4 py-2 rounded-xl text-xs font-bold text-white" style={{ background: "#4285C7" }}>Contact Support</a>
      </div>
    </div>
  );
}
