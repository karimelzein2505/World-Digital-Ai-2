"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";

interface AnalyticsData {
  overview: { totalContent: number; published: number; drafts: number; approved: number; queued: number };
  platformCounts: Record<string, number>;
  aiAvailable: boolean;
  socialPlatformsConfigured: Record<string, boolean>;
}

interface BusinessProfile { businessName: string; destinationUrl: string; category: string; }
interface UsageCredits { captionsLimit: number; captionsUsed: number; socialPostsLimit: number; socialPostsUsed: number; packageId: string; }

const QUICK_LINKS = [
  { href: "/dashboard/content-studio", label: "Generate Content", icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z", grad: "linear-gradient(135deg,#4285C7,#C13A2A)" },
  { href: "/dashboard/content-library", label: "Content Library", icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10", grad: "linear-gradient(135deg,#7C3AED,#4285C7)" },
  { href: "/dashboard/publishing", label: "Publishing Queue", icon: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8", grad: "linear-gradient(135deg,#059669,#4285C7)" },
  { href: "/dashboard/business", label: "Business Profile", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4", grad: "linear-gradient(135deg,#D97706,#C13A2A)" },
];

export default function DashboardOverviewPage() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [credits, setCredits] = useState<UsageCredits | null>(null);
  const [portalLoading, setPortalLoading] = useState(false);

  useEffect(() => {
    apiFetch<AnalyticsData>("/v1/dashboard/analytics").then(r => { if (r.ok) setAnalytics(r.data); });
    apiFetch<BusinessProfile | null>("/v1/dashboard/business").then(r => { if (r.ok && r.data) setProfile(r.data); });
    apiFetch<UsageCredits>("/v1/dashboard/usage").then(r => { if (r.ok) setCredits(r.data); });
  }, []);

  const openBilling = async () => {
    setPortalLoading(true);
    const res = await apiFetch<{ url: string }>("/v1/stripe/portal", { method: "POST" });
    if (res.ok && res.data.url) window.location.href = res.data.url;
    else setPortalLoading(false);
  };

  const captionPct = credits ? Math.round((credits.captionsUsed / Math.max(credits.captionsLimit, 1)) * 100) : 0;
  const postPct = credits ? Math.round((credits.socialPostsUsed / Math.max(credits.socialPostsLimit, 1)) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black" style={{ color: "#111827" }}>
            Welcome back, {user?.name.split(" ")[0]}!
          </h1>
          <p className="text-sm mt-1" style={{ color: "#6B7280" }}>
            {profile ? `Managing: ${profile.businessName}` : "Set up your business profile to get started"}
          </p>
        </div>
        <span className="shrink-0 text-xs font-bold px-3 py-1.5 rounded-full" style={{
          background: user?.subscriptionStatus === "active" ? "rgba(22,163,74,0.1)" : "rgba(193,58,42,0.08)",
          color: user?.subscriptionStatus === "active" ? "#16a34a" : "#C13A2A",
        }}>
          {user?.subscriptionStatus === "active" ? "● Active" : "● No Subscription"}
        </span>
      </div>

      {/* Setup prompts */}
      {!profile && (
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "white", border: "2px dashed rgba(193,58,42,0.25)" }}>
          <span className="text-2xl shrink-0">📋</span>
          <div className="flex-1">
            <p className="text-sm font-bold" style={{ color: "#111827" }}>Complete your business profile</p>
            <p className="text-xs" style={{ color: "#6B7280" }}>Required before generating AI content</p>
          </div>
          <Link href="/dashboard/business" className="shrink-0 px-4 py-2 rounded-xl text-xs font-bold text-white" style={{ background: "linear-gradient(to right,#4285C7,#C13A2A)" }}>
            Set Up →
          </Link>
        </div>
      )}

      {user?.subscriptionStatus !== "active" && (
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "white", border: "2px dashed rgba(66,133,199,0.3)" }}>
          <span className="text-2xl shrink-0">⚡</span>
          <div className="flex-1">
            <p className="text-sm font-bold" style={{ color: "#111827" }}>Activate your subscription</p>
            <p className="text-xs" style={{ color: "#6B7280" }}>Subscribe to unlock full content generation and publishing</p>
          </div>
          <Link href="/subscribe" className="shrink-0 px-4 py-2 rounded-xl text-xs font-bold text-white" style={{ background: "linear-gradient(to right,#4285C7,#C13A2A)" }}>
            Choose Plan →
          </Link>
        </div>
      )}

      {/* Stats */}
      {analytics && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total Content", value: analytics.overview.totalContent, color: "#4285C7" },
            { label: "Published", value: analytics.overview.published, color: "#16A34A" },
            { label: "Approved", value: analytics.overview.approved, color: "#D97706" },
            { label: "In Queue", value: analytics.overview.queued, color: "#7C3AED" },
          ].map(({ label, value, color }) => (
            <div key={label} className="rounded-2xl p-4" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
              <p className="text-3xl font-black" style={{ color }}>{value}</p>
              <p className="text-xs font-medium mt-0.5" style={{ color: "#6B7280" }}>{label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Quick actions */}
      <div>
        <p className="text-xs font-black mb-3" style={{ color: "#9CA3AF" }}>QUICK ACTIONS</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {QUICK_LINKS.map(({ href, label, icon, grad }) => (
            <Link key={href} href={href} className="rounded-2xl p-4 flex flex-col gap-2.5 transition-all hover:shadow-md hover:-translate-y-0.5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: grad }}>
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                </svg>
              </div>
              <p className="text-sm font-bold" style={{ color: "#111827" }}>{label}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Usage */}
        {credits && (
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-black" style={{ color: "#111827" }}>This Month's Usage</p>
              <Link href="/dashboard/usage" className="text-xs font-semibold" style={{ color: "#4285C7" }}>Details →</Link>
            </div>
            {[
              { label: "Captions generated", pct: captionPct, used: credits.captionsUsed, limit: credits.captionsLimit, warn: "#C13A2A", ok: "#4285C7" },
              { label: "Posts published", pct: postPct, used: credits.socialPostsUsed, limit: credits.socialPostsLimit, warn: "#C13A2A", ok: "#16A34A" },
            ].map(({ label, pct, used, limit, warn, ok }) => (
              <div key={label} className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span style={{ color: "#374151" }}>{label}</span>
                  <span className="font-bold" style={{ color: pct >= 80 ? warn : "#111827" }}>{used} / {limit}</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.06)" }}>
                  <div className="h-full rounded-full" style={{ width: `${Math.min(pct, 100)}%`, background: pct >= 80 ? warn : ok, transition: "width 0.5s ease" }} />
                </div>
              </div>
            ))}
            {(captionPct >= 80 || postPct >= 80) && (
              <p className="text-[11px] mt-2" style={{ color: "#C13A2A" }}>⚠ Approaching limit — <Link href="/subscribe" className="underline">upgrade plan</Link></p>
            )}
          </div>
        )}

        {/* Platform status */}
        {analytics && (
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-black" style={{ color: "#111827" }}>Platform Status</p>
              <Link href="/dashboard/analytics" className="text-xs font-semibold" style={{ color: "#4285C7" }}>Analytics →</Link>
            </div>
            <div className="space-y-2">
              {Object.entries(analytics.socialPlatformsConfigured).map(([platform, on]) => (
                <div key={platform} className="flex items-center justify-between py-0.5">
                  <span className="text-xs capitalize" style={{ color: "#374151" }}>{platform.replace("_", " ")}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{
                    background: on ? "rgba(22,163,74,0.1)" : "rgba(0,0,0,0.05)",
                    color: on ? "#16A34A" : "#9CA3AF",
                  }}>
                    {on ? "● Connected" : "○ Pending"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Publishing disclosure */}
      {profile && (
        <div className="rounded-xl px-4 py-3 text-xs" style={{ background: "rgba(66,133,199,0.06)", border: "1px solid rgba(66,133,199,0.15)", color: "#1E40AF" }}>
          <strong>Publishing model:</strong> Content posts from <strong>WorldDigital.ai's</strong> social accounts, promoting <strong>{profile.businessName}</strong>. All CTA links go to <strong>{profile.destinationUrl}</strong>.
        </div>
      )}

      {/* Billing shortcut */}
      {user?.subscriptionStatus === "active" && (
        <button onClick={openBilling} disabled={portalLoading} className="text-xs underline" style={{ color: "#9CA3AF" }}>
          {portalLoading ? "Opening…" : "Manage billing & subscription"}
        </button>
      )}
    </div>
  );
}
