"use client";

import { useState, useEffect, use } from "react";
import { useAdminAuth } from "../../layout";
import Link from "next/link";

interface CustomerDetail {
  user: Record<string, unknown>;
  profile: Record<string, unknown> | null;
  usage: Record<string, unknown> | null;
  content: Array<Record<string, unknown>>;
  jobs: Array<Record<string, unknown>>;
  analytics: Array<Record<string, unknown>>;
}

export default function CustomerDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { token } = useAdminAuth();
  const [data, setData] = useState<CustomerDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("overview");

  useEffect(() => {
    if (!token || !id) return;
    fetch(`/api/v1/admin/customers/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json()).then(setData).finally(() => setLoading(false));
  }, [token, id]);

  if (loading) return (
    <div className="flex justify-center h-64 items-center">
      <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
  if (!data) return <div className="text-red-500">Customer not found</div>;

  const u = data.user as Record<string, string>;
  const tabs = ["overview", "content", "publishing", "analytics"];

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/customers" className="p-2 rounded-xl hover:bg-slate-100 transition-colors">
          <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white" style={{ background: "linear-gradient(135deg,#4285C7,#C13A2A)" }}>
            {(u.name || u.email)?.[0]?.toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-black" style={{ color: "#0F172A" }}>{u.name || "—"}</h2>
            <p className="text-sm" style={{ color: "#64748B" }}>{u.email}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl" style={{ background: "#F1F5F9" }}>
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className="flex-1 py-2 rounded-lg text-xs font-bold capitalize transition-all" style={tab === t ? { background: "white", color: "#0F172A", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" } : { color: "#64748B" }}>
            {t}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="rounded-2xl p-5 space-y-3" style={{ background: "white", border: "1px solid #E2E8F0" }}>
            <h3 className="font-bold text-sm" style={{ color: "#0F172A" }}>Account Info</h3>
            {[["Name", u.name], ["Email", u.email], ["Plan", u.subscriptionStatus || "free"], ["Stripe ID", u.stripeCustomerId ? `cus_****${String(u.stripeCustomerId).slice(-4)}` : "—"], ["Joined", u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"]].map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm border-b pb-2 last:border-0 last:pb-0" style={{ borderColor: "#F8FAFC" }}>
                <span style={{ color: "#64748B" }}>{k}</span>
                <span className="font-medium" style={{ color: "#0F172A" }}>{v || "—"}</span>
              </div>
            ))}
          </div>
          <div className="rounded-2xl p-5 space-y-3" style={{ background: "white", border: "1px solid #E2E8F0" }}>
            <h3 className="font-bold text-sm" style={{ color: "#0F172A" }}>Business Profile</h3>
            {data.profile ? [
              ["Business", String((data.profile as Record<string, unknown>).businessName || "—")],
              ["Category", String((data.profile as Record<string, unknown>).category || "—")],
              ["Website", String((data.profile as Record<string, unknown>).website || "—")],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm border-b pb-2 last:border-0 last:pb-0" style={{ borderColor: "#F8FAFC" }}>
                <span style={{ color: "#64748B" }}>{k}</span>
                <span className="font-medium" style={{ color: "#0F172A" }}>{v}</span>
              </div>
            )) : <p className="text-sm" style={{ color: "#94A3B8" }}>No business profile yet</p>}
          </div>
          <div className="rounded-2xl p-5 space-y-3" style={{ background: "white", border: "1px solid #E2E8F0" }}>
            <h3 className="font-bold text-sm" style={{ color: "#0F172A" }}>Usage</h3>
            {data.usage ? [
              ["Credits", String((data.usage as Record<string, unknown>).credits || 0)],
              ["Credits Used", String((data.usage as Record<string, unknown>).creditsUsed || 0)],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm border-b pb-2 last:border-0 last:pb-0" style={{ borderColor: "#F8FAFC" }}>
                <span style={{ color: "#64748B" }}>{k}</span>
                <span className="font-medium" style={{ color: "#0F172A" }}>{v}</span>
              </div>
            )) : <p className="text-sm" style={{ color: "#94A3B8" }}>No usage data</p>}
          </div>
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid #E2E8F0" }}>
            <h3 className="font-bold text-sm mb-3" style={{ color: "#0F172A" }}>Activity</h3>
            <div className="grid grid-cols-3 gap-3">
              {[["Content", data.content.length], ["Jobs", data.jobs.length], ["Analytics", data.analytics.length]].map(([k, v]) => (
                <div key={String(k)} className="text-center p-3 rounded-xl" style={{ background: "#F8FAFC" }}>
                  <p className="text-xl font-black" style={{ color: "#0F172A" }}>{v}</p>
                  <p className="text-xs" style={{ color: "#64748B" }}>{k}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "content" && (
        <div className="rounded-2xl overflow-hidden" style={{ background: "white", border: "1px solid #E2E8F0" }}>
          {data.content.length === 0 ? (
            <p className="text-center py-10 text-sm" style={{ color: "#94A3B8" }}>No content generated yet</p>
          ) : (
            <table className="w-full">
              <thead><tr style={{ background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
                {["Type", "Platform", "Status", "Created"].map((h) => <th key={h} className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wide" style={{ color: "#64748B" }}>{h}</th>)}
              </tr></thead>
              <tbody>{data.content.map((c, i) => (
                <tr key={i} className="border-b last:border-0 hover:bg-slate-50" style={{ borderColor: "#F8FAFC" }}>
                  <td className="px-5 py-3 text-sm" style={{ color: "#0F172A" }}>{String(c.type || "—")}</td>
                  <td className="px-5 py-3 text-sm capitalize" style={{ color: "#64748B" }}>{String(c.platform || "—")}</td>
                  <td className="px-5 py-3 text-sm" style={{ color: "#64748B" }}>{String(c.status || "—")}</td>
                  <td className="px-5 py-3 text-sm" style={{ color: "#94A3B8" }}>{c.createdAt ? new Date(String(c.createdAt)).toLocaleDateString() : "—"}</td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </div>
      )}

      {tab === "publishing" && (
        <div className="rounded-2xl overflow-hidden" style={{ background: "white", border: "1px solid #E2E8F0" }}>
          {data.jobs.length === 0 ? (
            <p className="text-center py-10 text-sm" style={{ color: "#94A3B8" }}>No publishing jobs yet</p>
          ) : (
            <table className="w-full">
              <thead><tr style={{ background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
                {["Platform", "Status", "Scheduled", "Created"].map((h) => <th key={h} className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wide" style={{ color: "#64748B" }}>{h}</th>)}
              </tr></thead>
              <tbody>{data.jobs.map((j, i) => (
                <tr key={i} className="border-b last:border-0 hover:bg-slate-50" style={{ borderColor: "#F8FAFC" }}>
                  <td className="px-5 py-3 text-sm capitalize" style={{ color: "#0F172A" }}>{String(j.platform || "—")}</td>
                  <td className="px-5 py-3 text-sm" style={{ color: "#64748B" }}>{String(j.status || "—")}</td>
                  <td className="px-5 py-3 text-sm" style={{ color: "#64748B" }}>{j.scheduledAt ? new Date(String(j.scheduledAt)).toLocaleDateString() : "—"}</td>
                  <td className="px-5 py-3 text-sm" style={{ color: "#94A3B8" }}>{j.createdAt ? new Date(String(j.createdAt)).toLocaleDateString() : "—"}</td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </div>
      )}

      {tab === "analytics" && (
        <div className="rounded-2xl overflow-hidden" style={{ background: "white", border: "1px solid #E2E8F0" }}>
          {data.analytics.length === 0 ? (
            <p className="text-center py-10 text-sm" style={{ color: "#94A3B8" }}>No analytics data yet</p>
          ) : (
            <table className="w-full">
              <thead><tr style={{ background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
                {["Platform", "Impressions", "Clicks", "Likes", "Date"].map((h) => <th key={h} className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wide" style={{ color: "#64748B" }}>{h}</th>)}
              </tr></thead>
              <tbody>{data.analytics.map((a, i) => (
                <tr key={i} className="border-b last:border-0" style={{ borderColor: "#F8FAFC" }}>
                  <td className="px-5 py-3 text-sm capitalize" style={{ color: "#0F172A" }}>{String(a.platform || "—")}</td>
                  <td className="px-5 py-3 text-sm font-bold" style={{ color: "#0F172A" }}>{Number(a.impressions || 0).toLocaleString()}</td>
                  <td className="px-5 py-3 text-sm" style={{ color: "#64748B" }}>{Number(a.clicks || 0).toLocaleString()}</td>
                  <td className="px-5 py-3 text-sm" style={{ color: "#64748B" }}>{Number(a.likes || 0).toLocaleString()}</td>
                  <td className="px-5 py-3 text-sm" style={{ color: "#94A3B8" }}>{a.publishedAt ? new Date(String(a.publishedAt)).toLocaleDateString() : "—"}</td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
