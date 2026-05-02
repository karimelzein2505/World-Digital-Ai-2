"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { PlatformIcon } from "@/components/PlatformIcon";

interface AnalyticsData {
  overview: { totalContent: number; published: number; drafts: number; approved: number; queued: number };
  postMetrics: {
    totalPublishedPosts: number;
    totalImpressions: number;
    totalClicks: number;
    avgEngagementRate: number;
    bestPlatform: string | null;
    topPost: { platform: string; businessName: string; impressions: number; clicks: number; engagementRate: number; postUrl?: string } | null;
  };
  platformCounts: Record<string, number>;
  aiAvailable: boolean;
  socialPlatformsConfigured: Record<string, boolean>;
}

interface BusinessProfile { businessName: string; destinationUrl: string; category: string; }
interface UsageCredits { captionsLimit: number; captionsUsed: number; socialPostsLimit: number; socialPostsUsed: number; packageId: string; }

const PLATFORM_LABELS: Record<string, string> = {
  facebook: "Facebook", meta: "Facebook", instagram: "Instagram", tiktok: "TikTok",
  linkedin: "LinkedIn", x: "X / Twitter", youtube_shorts: "YouTube", snapchat: "Snapchat",
  youtube: "YouTube",
};

const QUICK_LINKS = [
  { href: "/dashboard/content-studio", label: "Generate Content", icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z", grad: "linear-gradient(135deg,#4285C7,#C13A2A)" },
  { href: "/dashboard/content-library", label: "Content Library", icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10", grad: "linear-gradient(135deg,#7C3AED,#4285C7)" },
  { href: "/dashboard/publishing", label: "Publishing Queue", icon: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8", grad: "linear-gradient(135deg,#059669,#4285C7)" },
  { href: "/dashboard/analytics", label: "Analytics", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", grad: "linear-gradient(135deg,#D97706,#C13A2A)" },
];

function IconSvg({ d }: { d: string }) {
  return (
    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  );
}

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
  const hasMetrics = analytics && analytics.postMetrics.totalPublishedPosts > 0;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 pb-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#9CA3AF" }}>
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
          <h1 className="font-black leading-tight" style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", color: "#111827" }}>
            Welcome back, {user?.name.split(" ")[0]}.
          </h1>
          <p className="text-sm mt-1.5" style={{ color: "#6B7280" }}>
            {profile ? profile.businessName : "Complete your profile to get started"}
          </p>
        </div>
        <span className="shrink-0 text-xs font-bold px-3 py-1.5 rounded-full mt-1" style={{
          background: user?.subscriptionStatus === "active" ? "rgba(22,163,74,0.1)" : "rgba(193,58,42,0.08)",
          color: user?.subscriptionStatus === "active" ? "#16a34a" : "#C13A2A",
        }}>
          {user?.subscriptionStatus === "active" ? "● Active" : "● Inactive"}
        </span>
      </div>

      {/* Setup prompts */}
      {!profile && (
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "white", border: "2px dashed rgba(193,58,42,0.25)" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(193,58,42,0.08)" }}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="#C13A2A" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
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
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(66,133,199,0.08)" }}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="#4285C7" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold" style={{ color: "#111827" }}>Activate your subscription</p>
            <p className="text-xs" style={{ color: "#6B7280" }}>Subscribe to unlock full content generation and publishing</p>
          </div>
          <Link href="/subscribe" className="shrink-0 px-4 py-2 rounded-xl text-xs font-bold text-white" style={{ background: "linear-gradient(to right,#4285C7,#C13A2A)" }}>
            Choose Plan →
          </Link>
        </div>
      )}

      {/* Content stats */}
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

      {/* Performance metrics */}
      {hasMetrics && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-black uppercase tracking-wider" style={{ color: "#9CA3AF" }}>PERFORMANCE</p>
            <Link href="/dashboard/analytics" className="text-xs font-semibold" style={{ color: "#4285C7" }}>Full analytics →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Total Posts", value: analytics!.postMetrics.totalPublishedPosts, color: "#111827" },
              { label: "Impressions", value: analytics!.postMetrics.totalImpressions.toLocaleString(), color: "#4285C7" },
              { label: "Clicks", value: analytics!.postMetrics.totalClicks.toLocaleString(), color: "#C13A2A" },
              { label: "Avg Engagement", value: `${analytics!.postMetrics.avgEngagementRate}%`, color: "#16A34A" },
            ].map(({ label, value, color }) => (
              <div key={label} className="rounded-2xl p-4" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
                <p className="text-3xl font-black" style={{ color }}>{value}</p>
                <p className="text-xs font-medium mt-0.5" style={{ color: "#6B7280" }}>{label}</p>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            {analytics!.postMetrics.bestPlatform && (
              <div className="rounded-2xl p-4 flex items-center gap-3" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
                <PlatformIcon platform={analytics!.postMetrics.bestPlatform} size={32} rounded="rounded-xl" />
                <div>
                  <p className="text-[10px] font-black uppercase tracking-wider" style={{ color: "#9CA3AF" }}>Best Platform</p>
                  <p className="text-sm font-black" style={{ color: "#111827" }}>{PLATFORM_LABELS[analytics!.postMetrics.bestPlatform] || analytics!.postMetrics.bestPlatform}</p>
                </div>
              </div>
            )}
            {analytics!.postMetrics.topPost && (
              <div className="rounded-2xl p-4 flex items-center gap-3" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
                <PlatformIcon platform={analytics!.postMetrics.topPost.platform} size={32} rounded="rounded-xl" />
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-wider" style={{ color: "#9CA3AF" }}>Top Post</p>
                  <p className="text-sm font-bold truncate" style={{ color: "#111827" }}>
                    {analytics!.postMetrics.topPost.impressions.toLocaleString()} impressions
                  </p>
                  <p className="text-xs" style={{ color: "#6B7280" }}>{analytics!.postMetrics.topPost.engagementRate}% engagement</p>
                </div>
                {analytics!.postMetrics.topPost.postUrl && (
                  <a href={analytics!.postMetrics.topPost.postUrl} target="_blank" rel="noopener noreferrer" className="text-xs shrink-0 font-semibold" style={{ color: "#4285C7" }}>View →</a>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quick actions */}
      <div>
        <p className="text-xs font-black mb-3" style={{ color: "#9CA3AF" }}>QUICK ACTIONS</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {QUICK_LINKS.map(({ href, label, icon, grad }) => (
            <Link key={href} href={href} className="rounded-2xl p-4 flex flex-col gap-2.5 transition-all hover:shadow-md hover:-translate-y-0.5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: grad }}>
                <IconSvg d={icon} />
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
              <p className="text-[11px] mt-2 flex items-center gap-1" style={{ color: "#C13A2A" }}>
                <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Approaching limit — <Link href="/subscribe" className="underline">upgrade plan</Link>
              </p>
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
                  <span className="flex items-center gap-2 text-xs" style={{ color: "#374151" }}>
                    <PlatformIcon platform={platform} size={18} rounded="rounded-md" />
                    {PLATFORM_LABELS[platform] || platform}
                  </span>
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
