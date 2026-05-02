"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";

interface UsageCredits {
  userId: string;
  packageId: string;
  captionsLimit: number;
  captionsUsed: number;
  imagePostsLimit: number;
  imagePostsUsed: number;
  reelsLimit: number;
  reelsUsed: number;
  videoAdsLimit: number;
  videoAdsUsed: number;
  socialPostsLimit: number;
  socialPostsUsed: number;
  resetDate: string;
}

const USAGE_ICONS: Record<string, string> = {
  captions: "M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z",
  image:    "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
  reel:     "M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z",
  video:    "M15 10l4.553-2.069A1 1 0 0121 8.868v6.264a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
  publish:  "M12 19l9 2-9-18-9 18 9-2zm0 0v-8",
};

function UsageBar({ label, used, limit, iconKey, color }: { label: string; used: number; limit: number; iconKey: string; color: string }) {
  const pct = limit > 0 ? Math.round((used / limit) * 100) : 0;
  const remaining = Math.max(limit - used, 0);
  const critical = pct >= 100;
  const warning = pct >= 80 && !critical;

  return (
    <div className="rounded-2xl p-5" style={{ background: "white", border: `1.5px solid ${critical ? "#FCA5A5" : warning ? "#FDE68A" : "rgba(0,0,0,0.07)"}` }}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}12` }}>
            <svg className="w-4.5 h-4.5" width={18} height={18} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d={USAGE_ICONS[iconKey]} />
            </svg>
          </div>
          <div>
            <p className="text-sm font-bold" style={{ color: "#111827" }}>{label}</p>
            {critical && <p className="text-[10px] font-bold mt-0.5" style={{ color: "#C13A2A" }}>Limit reached</p>}
            {warning && <p className="text-[10px] font-bold mt-0.5" style={{ color: "#D97706" }}>Running low</p>}
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-black" style={{ color: critical ? "#C13A2A" : warning ? "#D97706" : "#111827" }}>
            {used}<span className="text-sm font-normal text-gray-400"> / {limit}</span>
          </p>
          <p className="text-[10px]" style={{ color: "#9CA3AF" }}>{remaining} remaining</p>
        </div>
      </div>
      <div className="h-3 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.06)" }}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${Math.min(pct, 100)}%`, background: critical ? "#C13A2A" : warning ? "#D97706" : color }}
        />
      </div>
      <p className="text-[10px] mt-1.5 text-right" style={{ color: "#9CA3AF" }}>{pct}% used</p>
    </div>
  );
}

export default function UsagePage() {
  const [credits, setCredits] = useState<UsageCredits | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<UsageCredits>("/v1/dashboard/usage").then(r => {
      if (r.ok) setCredits(r.data);
      setLoading(false);
    });
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center py-24">
      <svg className="w-7 h-7 animate-spin" style={{ color: "#C13A2A" }} fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    </div>
  );

  if (!credits) return (
    <div className="text-center py-16" style={{ color: "#6B7280" }}>Unable to load usage data.</div>
  );

  const anyAtLimit = [
    credits.captionsUsed >= credits.captionsLimit,
    credits.imagePostsUsed >= credits.imagePostsLimit,
    credits.socialPostsUsed >= credits.socialPostsLimit,
  ].some(Boolean);

  const resetDate = new Date(credits.resetDate);

  const USAGES = [
    { label: "AI Captions",      used: credits.captionsUsed,    limit: credits.captionsLimit,    iconKey: "captions", color: "#4285C7" },
    { label: "Image Posts",      used: credits.imagePostsUsed,  limit: credits.imagePostsLimit,  iconKey: "image",    color: "#7C3AED" },
    { label: "Reels / Scripts",  used: credits.reelsUsed,       limit: credits.reelsLimit,       iconKey: "reel",     color: "#059669" },
    { label: "Video Ads",        used: credits.videoAdsUsed,    limit: credits.videoAdsLimit,    iconKey: "video",    color: "#D97706" },
    { label: "Published Posts",  used: credits.socialPostsUsed, limit: credits.socialPostsLimit, iconKey: "publish",  color: "#C13A2A" },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black" style={{ color: "#111827" }}>Usage</h1>
          <p className="text-sm mt-1" style={{ color: "#6B7280" }}>
            Your monthly limits reset on {resetDate.toLocaleDateString("en-US", { month: "long", day: "numeric" })}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs" style={{ color: "#9CA3AF" }}>Plan</p>
          <p className="text-sm font-bold capitalize" style={{ color: "#111827" }}>{credits.packageId.replace("-", " ")}</p>
        </div>
      </div>

      {anyAtLimit && (
        <div className="rounded-xl px-4 py-3 flex items-center justify-between gap-4" style={{ background: "rgba(193,58,42,0.06)", border: "1px solid rgba(193,58,42,0.2)" }}>
          <p className="text-sm" style={{ color: "#C13A2A" }}>
            <strong>You've reached a limit.</strong> Upgrade your plan to continue generating and publishing content.
          </p>
          <Link href="/subscribe" className="shrink-0 px-4 py-2 rounded-xl text-xs font-bold text-white" style={{ background: "#C13A2A" }}>
            Upgrade →
          </Link>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {USAGES.map((u) => <UsageBar key={u.label} {...u} />)}
      </div>

      <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
        <p className="text-sm font-black mb-3" style={{ color: "#111827" }}>How credits work</p>
        <ul className="space-y-2 text-xs" style={{ color: "#6B7280" }}>
          <li>• Credits reset monthly on your billing cycle date</li>
          <li>• Captions are consumed when AI generates content in the Content Studio</li>
          <li>• Published posts are consumed when content is successfully posted to social media</li>
          <li>• Failed generations or publishes do not consume credits</li>
          <li>• Unused credits do not roll over to the next month</li>
        </ul>
        <div className="mt-4">
          <Link href="/subscribe" className="text-xs font-semibold" style={{ color: "#4285C7" }}>
            Upgrade plan for higher limits →
          </Link>
        </div>
      </div>
    </div>
  );
}
