"use client";

import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/api";

interface AnalyticsData {
  overview: { totalContent: number; published: number; drafts: number; approved: number; queued: number };
  platformCounts: Record<string, number>;
  recentContent: Array<{ id: string; title: string; status: string; platforms: string[]; createdAt: string; destinationUrl: string }>;
  aiAvailable: boolean;
  socialPlatformsConfigured: Record<string, boolean>;
}

function StatCard({ label, value, sub, color }: { label: string; value: string | number; sub?: string; color: string }) {
  return (
    <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
      <p className="text-3xl font-black mb-0.5" style={{ color }}>{value}</p>
      <p className="text-sm font-semibold" style={{ color: "#111827" }}>{label}</p>
      {sub && <p className="text-xs mt-0.5" style={{ color: "#9CA3AF" }}>{sub}</p>}
    </div>
  );
}

const PLATFORM_COLORS: Record<string, string> = {
  instagram: "#E1306C", facebook: "#1877F2", tiktok: "#000000",
  linkedin: "#0A66C2", x: "#000000", youtube_shorts: "#FF0000",
  snapchat: "#FFFC00", meta: "#1877F2",
};

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<AnalyticsData>("/v1/dashboard/analytics").then(r => {
      if (r.ok) setData(r.data);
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

  if (!data) return <div className="text-center py-16" style={{ color: "#6B7280" }}>Unable to load analytics.</div>;

  const totalPlatformPosts = Object.values(data.platformCounts).reduce((a, b) => a + b, 0);

  const STATUS_STYLES: Record<string, { label: string; color: string; bg: string }> = {
    draft:     { label: "Draft",     color: "#6B7280", bg: "rgba(0,0,0,0.06)" },
    approved:  { label: "Approved",  color: "#16A34A", bg: "rgba(22,163,74,0.1)" },
    queued:    { label: "Queued",    color: "#D97706", bg: "rgba(217,119,6,0.1)" },
    published: { label: "Published", color: "#4285C7", bg: "rgba(66,133,199,0.1)" },
    failed:    { label: "Failed",    color: "#C13A2A", bg: "rgba(193,58,42,0.08)" },
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black" style={{ color: "#111827" }}>Analytics</h1>
        <p className="text-sm mt-1" style={{ color: "#6B7280" }}>Performance overview for your content and publishing activity</p>
      </div>

      {/* AI/social status banner */}
      {!data.aiAvailable && (
        <div className="rounded-xl px-4 py-3 text-xs" style={{ background: "rgba(217,119,6,0.06)", border: "1px solid rgba(217,119,6,0.25)", color: "#92400E" }}>
          <strong>AI content generation not connected.</strong> Add <code>OPENAI_API_KEY</code> to your environment to enable live AI generation.
        </div>
      )}

      {/* Overview stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard label="Total Content" value={data.overview.totalContent} color="#4285C7" />
        <StatCard label="Published" value={data.overview.published} sub="Successfully posted" color="#16A34A" />
        <StatCard label="Approved" value={data.overview.approved} sub="Ready to queue" color="#D97706" />
        <StatCard label="In Queue" value={data.overview.queued} sub="Awaiting publish" color="#7C3AED" />
        <StatCard label="Drafts" value={data.overview.drafts} sub="In progress" color="#6B7280" />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Platform breakdown */}
        <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
          <p className="text-sm font-black mb-4" style={{ color: "#111827" }}>Published by Platform</p>
          {totalPlatformPosts === 0 ? (
            <div className="text-center py-8">
              <p className="text-3xl mb-2">📊</p>
              <p className="text-sm" style={{ color: "#9CA3AF" }}>No published posts yet</p>
              <p className="text-xs mt-1" style={{ color: "#9CA3AF" }}>Publish content to see platform breakdown</p>
            </div>
          ) : (
            <div className="space-y-3">
              {Object.entries(data.platformCounts).sort((a, b) => b[1] - a[1]).map(([platform, count]) => {
                const pct = Math.round((count / totalPlatformPosts) * 100);
                const color = PLATFORM_COLORS[platform] || "#6B7280";
                return (
                  <div key={platform}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="capitalize font-medium" style={{ color: "#374151" }}>{platform.replace("_", " ")}</span>
                      <span className="font-bold" style={{ color: "#111827" }}>{count} posts</span>
                    </div>
                    <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.06)" }}>
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color === "#000000" ? "#374151" : color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Platform connection status */}
        <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
          <p className="text-sm font-black mb-4" style={{ color: "#111827" }}>Platform Connections</p>
          <div className="space-y-2.5">
            {Object.entries(data.socialPlatformsConfigured).map(([platform, connected]) => (
              <div key={platform} className="flex items-center justify-between">
                <span className="text-sm capitalize" style={{ color: "#374151" }}>{platform.replace("_", " ")}</span>
                <div className="flex items-center gap-2">
                  {connected ? (
                    <>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(22,163,74,0.1)", color: "#16A34A" }}>● Live</span>
                    </>
                  ) : (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(0,0,0,0.05)", color: "#9CA3AF" }}>○ API pending</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
            <p className="text-xs" style={{ color: "#9CA3AF" }}>
              Configure social API credentials in your environment settings to enable live publishing.
            </p>
          </div>
        </div>
      </div>

      {/* Recent content */}
      {data.recentContent.length > 0 && (
        <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-black" style={{ color: "#111827" }}>Recent Content</p>
            <a href="/dashboard/content-library" className="text-xs font-semibold" style={{ color: "#4285C7" }}>View all →</a>
          </div>
          <div className="space-y-3">
            {data.recentContent.map((item) => {
              const s = STATUS_STYLES[item.status] || STATUS_STYLES["draft"];
              return (
                <div key={item.id} className="flex items-center gap-3 py-2 border-b last:border-0" style={{ borderColor: "rgba(0,0,0,0.05)" }}>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: "#111827" }}>{item.title}</p>
                    <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                      {item.platforms.slice(0, 3).map(p => (
                        <span key={p} className="text-[10px] capitalize" style={{ color: "#9CA3AF" }}>{p.replace("_", " ")}</span>
                      ))}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0" style={{ background: s.bg, color: s.color }}>{s.label}</span>
                  <span className="text-[10px] shrink-0" style={{ color: "#9CA3AF" }}>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Deep analytics note */}
      <div className="rounded-xl px-4 py-4 text-sm" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
        <p className="font-bold mb-1" style={{ color: "#111827" }}>Deep Analytics Coming Soon</p>
        <p className="text-xs" style={{ color: "#6B7280" }}>
          Once social platforms are connected, you'll see impressions, reach, likes, comments, shares, saves, CTR, and best-performing content here.
          Connect platform API keys to unlock real-time analytics from Meta, TikTok, LinkedIn, YouTube, and X.
        </p>
      </div>
    </div>
  );
}
