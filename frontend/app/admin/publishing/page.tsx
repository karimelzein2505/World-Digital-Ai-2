"use client";

import { useState, useEffect } from "react";
import { useAdminAuth } from "../layout";

interface Job {
  _id: string;
  userId: string;
  platform: string;
  status: string;
  destinationUrl: string;
  scheduledAt: string;
  createdAt: string;
  caption: string;
  retryCount?: number;
}

function Badge({ status }: { status: string }) {
  const m: Record<string, { bg: string; text: string }> = {
    published: { bg: "rgba(22,163,74,0.1)", text: "#16A34A" },
    pending: { bg: "rgba(234,179,8,0.1)", text: "#CA8A04" },
    scheduled: { bg: "rgba(66,133,199,0.1)", text: "#4285C7" },
    failed: { bg: "rgba(239,68,68,0.1)", text: "#DC2626" },
    approved: { bg: "rgba(124,58,237,0.1)", text: "#7C3AED" },
    cancelled: { bg: "rgba(100,116,139,0.1)", text: "#64748B" },
  };
  const c = m[status] || { bg: "rgba(100,116,139,0.1)", text: "#64748B" };
  return <span className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: c.bg, color: c.text }}>{status || "—"}</span>;
}

export default function AdminPublishing() {
  const { token } = useAdminAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [actionId, setActionId] = useState<string | null>(null);

  const load = async () => {
    if (!token) return;
    setLoading(true);
    fetch("/api/v1/admin/publishing", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json()).then(setJobs).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [token]);

  const action = async (id: string, endpoint: string) => {
    setActionId(id);
    await fetch(`/api/v1/admin/publishing/${id}/${endpoint}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    await load();
    setActionId(null);
  };

  const statuses = ["all", "pending", "scheduled", "published", "failed", "cancelled"];
  const filtered = jobs.filter((j) => filter === "all" || j.status === filter);

  const counts = statuses.slice(1).reduce((acc, s) => ({ ...acc, [s]: jobs.filter((j) => j.status === s).length }), {} as Record<string, number>);

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h2 className="text-2xl font-black" style={{ color: "#0F172A" }}>Publishing Queue</h2>
        <p className="text-sm mt-1" style={{ color: "#64748B" }}>Monitor and manage all publishing jobs across platforms.</p>
      </div>

      {/* Status filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className="px-4 py-2 rounded-xl text-xs font-bold transition-all capitalize"
            style={
              filter === s
                ? { background: "#0F172A", color: "white" }
                : { background: "white", color: "#64748B", border: "1px solid #E2E8F0" }
            }
          >
            {s} {s !== "all" && counts[s] !== undefined ? `(${counts[s]})` : s === "all" ? `(${jobs.length})` : ""}
          </button>
        ))}
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ background: "white", border: "1px solid #E2E8F0" }}>
        {loading ? (
          <div className="flex justify-center h-40 items-center">
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: "rgba(6,182,212,0.08)" }}>
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#06B6D4" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
            <p className="font-semibold" style={{ color: "#0F172A" }}>No {filter !== "all" ? filter : ""} jobs</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr style={{ background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
                {["Platform", "Caption", "Destination", "Status", "Scheduled", "Actions"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wide" style={{ color: "#64748B" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((j) => (
                <tr key={j._id} className="hover:bg-slate-50 transition-colors border-b last:border-0" style={{ borderColor: "#F8FAFC" }}>
                  <td className="px-5 py-3 text-sm font-medium capitalize" style={{ color: "#0F172A" }}>{j.platform || "—"}</td>
                  <td className="px-5 py-3 max-w-xs">
                    <p className="text-sm truncate" style={{ color: "#64748B" }}>{j.caption || "—"}</p>
                  </td>
                  <td className="px-5 py-3 text-xs max-w-xs">
                    {j.destinationUrl ? (
                      <a href={j.destinationUrl} target="_blank" rel="noreferrer" className="truncate block hover:underline" style={{ color: "#4285C7" }}>
                        {j.destinationUrl.slice(0, 40)}{j.destinationUrl.length > 40 ? "…" : ""}
                      </a>
                    ) : "—"}
                  </td>
                  <td className="px-5 py-3"><Badge status={j.status} /></td>
                  <td className="px-5 py-3 text-sm" style={{ color: "#94A3B8" }}>
                    {j.scheduledAt ? new Date(j.scheduledAt).toLocaleDateString() : "—"}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-1.5">
                      {(j.status === "pending" || j.status === "scheduled") && (
                        <button
                          onClick={() => action(j._id, "approve")}
                          disabled={actionId === j._id}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold hover:opacity-80 disabled:opacity-40"
                          style={{ background: "rgba(22,163,74,0.1)", color: "#16A34A" }}
                        >
                          Approve
                        </button>
                      )}
                      {j.status === "failed" && (
                        <button
                          onClick={() => action(j._id, "retry")}
                          disabled={actionId === j._id}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold hover:opacity-80 disabled:opacity-40"
                          style={{ background: "rgba(234,179,8,0.1)", color: "#CA8A04" }}
                        >
                          Retry
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
