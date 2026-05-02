"use client";

import { useState, useEffect } from "react";
import { useAdminAuth } from "../layout";
import Link from "next/link";

interface Overview {
  totalUsers: number;
  activeSubscriptions: number;
  businessProfiles: number;
  totalContent: number;
  totalPublished: number;
  pendingJobs: number;
  totalImpressions: number;
  totalClicks: number;
  recentUsers: Array<{ _id: string; name: string; email: string; subscriptionStatus: string; createdAt: string }>;
}

function StatCard({ label, value, sub, color, icon }: { label: string; value: string | number; sub?: string; color: string; icon: string }) {
  return (
    <div className="rounded-2xl p-5 flex items-start gap-4" style={{ background: "white", border: "1px solid #E2E8F0", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-xl" style={{ background: `${color}15` }}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-black" style={{ color: "#0F172A" }}>{typeof value === "number" ? value.toLocaleString() : value}</p>
        <p className="text-sm font-semibold mt-0.5" style={{ color: "#64748B" }}>{label}</p>
        {sub && <p className="text-xs mt-1" style={{ color: "#94A3B8" }}>{sub}</p>}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, { bg: string; text: string }> = {
    active: { bg: "rgba(22,163,74,0.1)", text: "#16A34A" },
    none: { bg: "rgba(100,116,139,0.1)", text: "#64748B" },
    paused: { bg: "rgba(234,179,8,0.1)", text: "#CA8A04" },
    cancelled: { bg: "rgba(239,68,68,0.1)", text: "#DC2626" },
  };
  const c = colors[status] || colors.none;
  return (
    <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: c.bg, color: c.text }}>
      {status || "none"}
    </span>
  );
}

export default function AdminOverview() {
  const { token } = useAdminAuth();
  const [data, setData] = useState<Overview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    fetch("/api/v1/admin/overview", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!data) return <div className="text-red-500 p-4">Failed to load overview</div>;

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h2 className="text-2xl font-black" style={{ color: "#0F172A" }}>Dashboard Overview</h2>
        <p className="text-sm mt-1" style={{ color: "#64748B" }}>Real-time snapshot of your platform.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Users" value={data.totalUsers} icon="👥" color="#4285C7" />
        <StatCard label="Active Subscriptions" value={data.activeSubscriptions} icon="✅" color="#16A34A" />
        <StatCard label="Business Profiles" value={data.businessProfiles} icon="🏢" color="#7C3AED" />
        <StatCard label="Content Generated" value={data.totalContent} icon="🎨" color="#F59E0B" />
        <StatCard label="Posts Published" value={data.totalPublished} icon="📡" color="#06B6D4" />
        <StatCard label="Pending Jobs" value={data.pendingJobs} icon="⏳" color="#EF4444" sub={data.pendingJobs > 0 ? "Needs attention" : "All clear"} />
        <StatCard label="Total Impressions" value={data.totalImpressions.toLocaleString()} icon="👁️" color="#4285C7" />
        <StatCard label="Total Clicks" value={data.totalClicks.toLocaleString()} icon="🖱️" color="#C13A2A" />
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { href: "/admin/blogs/new", label: "New Blog Post", icon: "✍️", color: "#4285C7" },
          { href: "/admin/customers", label: "View Customers", icon: "👥", color: "#7C3AED" },
          { href: "/admin/publishing", label: "Publishing Queue", icon: "📡", color: "#06B6D4" },
          { href: "/admin/integrations", label: "Integrations", icon: "🔌", color: "#F59E0B" },
        ].map(({ href, label, icon, color }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
            style={{ background: `${color}15`, color }}
          >
            <span>{icon}</span> {label}
          </Link>
        ))}
      </div>

      {/* Recent users */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "white", border: "1px solid #E2E8F0" }}>
        <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "#F1F5F9" }}>
          <h3 className="font-bold text-sm" style={{ color: "#0F172A" }}>Recent Sign-ups</h3>
          <Link href="/admin/customers" className="text-xs font-semibold" style={{ color: "#4285C7" }}>View all →</Link>
        </div>
        <div className="divide-y" style={{ divideColor: "#F8FAFC" }}>
          {data.recentUsers.length === 0 ? (
            <p className="text-center py-8 text-sm" style={{ color: "#94A3B8" }}>No users yet</p>
          ) : data.recentUsers.map((u) => (
            <div key={u._id} className="flex items-center gap-4 px-5 py-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: "linear-gradient(135deg,#4285C7,#C13A2A)" }}>
                {(u.name || u.email)?.[0]?.toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate" style={{ color: "#0F172A" }}>{u.name || "—"}</p>
                <p className="text-xs truncate" style={{ color: "#64748B" }}>{u.email}</p>
              </div>
              <StatusBadge status={u.subscriptionStatus} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
