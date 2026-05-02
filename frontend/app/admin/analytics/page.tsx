"use client";

import { useState, useEffect } from "react";
import { useAdminAuth } from "../layout";

interface AnalyticsData {
  totals: { impressions: number; reach: number; likes: number; comments: number; shares: number; clicks: number };
  byPlatform: Record<string, { impressions: number; clicks: number; posts: number }>;
  topPosts: Array<Record<string, unknown>>;
  totalPosts: number;
}

function Stat({ label, value, icon }: { label: string; value: string | number; icon: string }) {
  return (
    <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid #E2E8F0" }}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon}</span>
        <p className="text-sm font-semibold" style={{ color: "#64748B" }}>{label}</p>
      </div>
      <p className="text-2xl font-black" style={{ color: "#0F172A" }}>
        {typeof value === "number" ? value.toLocaleString() : value}
      </p>
    </div>
  );
}

function MiniBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 rounded-full" style={{ background: "#F1F5F9" }}>
        <div className="h-2 rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="text-xs font-semibold w-16 text-right" style={{ color: "#64748B" }}>{value.toLocaleString()}</span>
    </div>
  );
}

export default function AdminAnalytics() {
  const { token } = useAdminAuth();
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    fetch("/api/v1/admin/analytics", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json()).then(setData).finally(() => setLoading(false));
  }, [token]);

  const platformColors: Record<string, string> = {
    meta: "#1877F2", facebook: "#1877F2", instagram: "#E1306C",
    snapchat: "#FFFC00", google: "#4285F4", tiktok: "#000000",
  };

  if (loading) return (
    <div className="flex justify-center h-64 items-center">
      <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const t = data?.totals;
  const ctr = t && t.impressions > 0 ? ((t.clicks / t.impressions) * 100).toFixed(2) : "0.00";
  const platforms = Object.entries(data?.byPlatform || {});
  const maxImpressions = Math.max(...platforms.map(([, v]) => v.impressions), 1);

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h2 className="text-2xl font-black" style={{ color: "#0F172A" }}>Platform Analytics</h2>
        <p className="text-sm mt-1" style={{ color: "#64748B" }}>Aggregated performance across all customer campaigns.</p>
      </div>

      {(!data || data.totalPosts === 0) ? (
        <div className="rounded-2xl text-center py-20" style={{ background: "white", border: "1px solid #E2E8F0" }}>
          <p className="text-4xl mb-3">📈</p>
          <p className="font-bold text-lg" style={{ color: "#0F172A" }}>No analytics data yet</p>
          <p className="text-sm mt-2" style={{ color: "#64748B" }}>Analytics appear once customers publish content and data syncs from social APIs.</p>
          <div className="mt-6 px-5 py-4 rounded-xl inline-block text-sm text-left" style={{ background: "#FEF3C7", border: "1px solid #FDE68A" }}>
            <p className="font-bold text-yellow-700 mb-1">Integration required</p>
            <p className="text-yellow-600">Connect Meta, Snapchat, or Google APIs to auto-pull post performance data.</p>
          </div>
        </div>
      ) : (
        <>
          {/* Totals */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <Stat label="Total Posts" value={data?.totalPosts || 0} icon="📝" />
            <Stat label="Impressions" value={t?.impressions || 0} icon="👁️" />
            <Stat label="Reach" value={t?.reach || 0} icon="📡" />
            <Stat label="Clicks" value={t?.clicks || 0} icon="🖱️" />
            <Stat label="Engagement" value={`${((((t?.likes || 0) + (t?.comments || 0) + (t?.shares || 0)) / Math.max(t?.impressions || 1, 1)) * 100).toFixed(1)}%`} icon="❤️" />
            <Stat label="CTR" value={`${ctr}%`} icon="🎯" />
          </div>

          {/* By platform */}
          {platforms.length > 0 && (
            <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid #E2E8F0" }}>
              <h3 className="font-bold text-sm mb-5" style={{ color: "#0F172A" }}>Impressions by Platform</h3>
              <div className="space-y-4">
                {platforms.sort((a, b) => b[1].impressions - a[1].impressions).map(([p, v]) => (
                  <div key={p} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold capitalize" style={{ color: "#0F172A" }}>{p}</span>
                      <span style={{ color: "#94A3B8" }}>{v.posts} posts · {v.clicks.toLocaleString()} clicks</span>
                    </div>
                    <MiniBar value={v.impressions} max={maxImpressions} color={platformColors[p.toLowerCase()] || "#4285C7"} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Top posts */}
          {(data?.topPosts?.length || 0) > 0 && (
            <div className="rounded-2xl overflow-hidden" style={{ background: "white", border: "1px solid #E2E8F0" }}>
              <div className="px-5 py-4 border-b" style={{ borderColor: "#F1F5F9" }}>
                <h3 className="font-bold text-sm" style={{ color: "#0F172A" }}>Top Performing Posts</h3>
              </div>
              <table className="w-full">
                <thead>
                  <tr style={{ background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
                    {["Platform", "Impressions", "Clicks", "Likes", "Date"].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wide" style={{ color: "#64748B" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data?.topPosts.map((p, i) => (
                    <tr key={i} className="border-b last:border-0" style={{ borderColor: "#F8FAFC" }}>
                      <td className="px-5 py-3 text-sm capitalize" style={{ color: "#0F172A" }}>{String(p.platform || "—")}</td>
                      <td className="px-5 py-3 text-sm font-bold" style={{ color: "#0F172A" }}>{Number(p.impressions || 0).toLocaleString()}</td>
                      <td className="px-5 py-3 text-sm" style={{ color: "#64748B" }}>{Number(p.clicks || 0).toLocaleString()}</td>
                      <td className="px-5 py-3 text-sm" style={{ color: "#64748B" }}>{Number(p.likes || 0).toLocaleString()}</td>
                      <td className="px-5 py-3 text-sm" style={{ color: "#94A3B8" }}>
                        {p.publishedAt ? new Date(String(p.publishedAt)).toLocaleDateString() : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
