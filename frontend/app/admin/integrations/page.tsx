"use client";

import { useState, useEffect } from "react";
import { useAdminAuth } from "../layout";

interface Integration {
  name: string;
  key: string;
  value: string;
  status: "connected" | "missing" | "misconfigured";
  note?: string;
  warning?: string;
}

function StatusIcon({ status }: { status: string }) {
  if (status === "connected") return <span className="text-green-500">●</span>;
  if (status === "missing") return <span className="text-red-500">●</span>;
  return <span className="text-yellow-500">●</span>;
}

function StatusBadge({ status }: { status: string }) {
  const m: Record<string, { bg: string; text: string }> = {
    connected: { bg: "rgba(22,163,74,0.1)", text: "#16A34A" },
    missing: { bg: "rgba(239,68,68,0.1)", text: "#DC2626" },
    misconfigured: { bg: "rgba(234,179,8,0.1)", text: "#CA8A04" },
  };
  const c = m[status] || m.missing;
  return <span className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: c.bg, color: c.text }}>{status}</span>;
}

export default function AdminIntegrations() {
  const { token } = useAdminAuth();
  const [items, setItems] = useState<Integration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    fetch("/api/v1/admin/integrations", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json()).then(setItems).finally(() => setLoading(false));
  }, [token]);

  const connected = items.filter((i) => i.status === "connected").length;
  const issues = items.filter((i) => i.status !== "connected").length;

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="text-2xl font-black" style={{ color: "#0F172A" }}>Integration Health</h2>
        <p className="text-sm mt-1" style={{ color: "#64748B" }}>Status of all API keys and external services. Values are masked for security.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Integrations", value: items.length, color: "#0F172A" },
          { label: "Connected", value: connected, color: "#16A34A" },
          { label: "Needs Attention", value: issues, color: issues > 0 ? "#DC2626" : "#16A34A" },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-2xl p-5" style={{ background: "white", border: "1px solid #E2E8F0" }}>
            <p className="text-2xl font-black" style={{ color }}>{value}</p>
            <p className="text-sm mt-1" style={{ color: "#64748B" }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Email warning */}
      <div className="rounded-2xl p-5" style={{ background: "#FEF3C7", border: "1px solid #FDE68A" }}>
        <div className="flex gap-3">
          <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          <div>
            <p className="font-bold text-yellow-800">SendGrid Email Action Required</p>
            <p className="text-sm text-yellow-700 mt-1">
              <strong>support@worlddigital.ai</strong> was just registered as a sender in SendGrid. A verification email was sent to that address — someone with access to <strong>support@worlddigital.ai</strong> inbox must click the confirmation link. Until verified, no password-reset or system emails will be delivered.
            </p>
            <div className="mt-3 p-3 rounded-xl text-xs space-y-1" style={{ background: "rgba(255,255,255,0.6)" }}>
              <p className="font-bold text-yellow-800">Steps to fix:</p>
              <p className="text-yellow-700">1. Open the inbox for support@worlddigital.ai</p>
              <p className="text-yellow-700">2. Find the email from SendGrid titled &quot;Please Verify Your Sender Identity&quot;</p>
              <p className="text-yellow-700">3. Click the &quot;Verify Single Sender&quot; button in that email</p>
              <p className="text-yellow-700">4. Done — emails will begin delivering immediately</p>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center h-40 items-center">
          <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="rounded-2xl overflow-hidden" style={{ background: "white", border: "1px solid #E2E8F0" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
                {["Integration", "Secret Key", "Masked Value", "Status", "Notes"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wide" style={{ color: "#64748B" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.key} className="hover:bg-slate-50 transition-colors border-b last:border-0" style={{ borderColor: "#F8FAFC" }}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <StatusIcon status={item.status} />
                      <span className="text-sm font-semibold" style={{ color: "#0F172A" }}>{item.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-xs font-mono" style={{ color: "#94A3B8" }}>{item.key}</td>
                  <td className="px-5 py-3 text-xs font-mono" style={{ color: "#64748B" }}>{item.value}</td>
                  <td className="px-5 py-3"><StatusBadge status={item.status} /></td>
                  <td className="px-5 py-3 text-xs" style={{ color: "#94A3B8" }}>
                    {item.warning && <span className="text-yellow-600 font-medium block">{item.warning}</span>}
                    {item.note && <span>{item.note}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
