"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import SectionHeader from "../components/SectionHeader";
import TabBar from "../components/TabBar";

const TABS = ["Profile", "Brand Kit", "Billing", "Notifications", "Platforms"];

export default function SettingsPage() {
  const { user, updateUser } = useUser();
  const [tab, setTab] = useState("Profile");
  const [form, setForm] = useState({
    businessName: user?.businessName || "",
    businessURL: user?.businessURL || "https://",
    businessCategory: user?.businessCategory || "",
    businessDescription: user?.businessDescription || "",
    businessLocation: user?.businessLocation || "",
    primaryColor: user?.primaryColor || "#4285C7",
    secondaryColor: user?.secondaryColor || "#C13A2A",
    brandVoice: user?.brandVoice || "Professional & Trustworthy",
  });

  const patch = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-black leading-tight" style={{ fontSize: "clamp(1.5rem,3vw,2rem)", color: "#111827" }}>Settings</h1>
          <p className="text-xs mt-1" style={{ color: "#6B7280" }}>Manage your profile, brand, billing, and platform connections</p>
        </div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      {tab === "Profile" && (
        <div className="max-w-xl space-y-4">
          {[
            { label: "Business Name", key: "businessName", type: "text", placeholder: "Your business name" },
            { label: "Website URL", key: "businessURL", type: "text", placeholder: "https://" },
            { label: "Category", key: "businessCategory", type: "text", placeholder: "e.g. Restaurant, SaaS" },
            { label: "Location", key: "businessLocation", type: "text", placeholder: "City, State" },
          ].map((f) => (
            <div key={f.key}>
              <label className="text-xs font-bold block mb-1" style={{ color: "#374151" }}>{f.label}</label>
              <input value={form[f.key as keyof typeof form]} onChange={(e) => patch(f.key, e.target.value)} className="w-full rounded-xl px-3 py-2.5 text-sm border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} placeholder={f.placeholder} />
            </div>
          ))}
          <div>
            <label className="text-xs font-bold block mb-1" style={{ color: "#374151" }}>Business Description</label>
            <textarea value={form.businessDescription} onChange={(e) => patch("businessDescription", e.target.value)} rows={3} className="w-full rounded-xl px-3 py-2.5 text-sm border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} placeholder="Describe your business..." />
          </div>
          <button onClick={() => updateUser({ ...form })} className="px-5 py-2.5 rounded-xl text-xs font-black text-white" style={{ background: "linear-gradient(to right,#4285C7,#C13A2A)" }}>Save Changes</button>
        </div>
      )}

      {tab === "Brand Kit" && (
        <div className="max-w-xl space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold block mb-1" style={{ color: "#374151" }}>Primary Color</label>
              <div className="flex items-center gap-2">
                <input type="color" value={form.primaryColor} onChange={(e) => patch("primaryColor", e.target.value)} className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0" />
                <input value={form.primaryColor} onChange={(e) => patch("primaryColor", e.target.value)} className="flex-1 rounded-xl px-3 py-2 text-sm border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold block mb-1" style={{ color: "#374151" }}>Secondary Color</label>
              <div className="flex items-center gap-2">
                <input type="color" value={form.secondaryColor} onChange={(e) => patch("secondaryColor", e.target.value)} className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0" />
                <input value={form.secondaryColor} onChange={(e) => patch("secondaryColor", e.target.value)} className="flex-1 rounded-xl px-3 py-2 text-sm border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} />
              </div>
            </div>
          </div>
          <div>
            <label className="text-xs font-bold block mb-1" style={{ color: "#374151" }}>Brand Voice</label>
            <input value={form.brandVoice} onChange={(e) => patch("brandVoice", e.target.value)} className="w-full rounded-xl px-3 py-2.5 text-sm border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} />
          </div>
          <button onClick={() => updateUser({ ...form })} className="px-5 py-2.5 rounded-xl text-xs font-black text-white" style={{ background: "linear-gradient(to right,#4285C7,#C13A2A)" }}>Save Brand Kit</button>
        </div>
      )}

      {tab === "Billing" && (
        <div className="space-y-4">
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <SectionHeader title="Current Plan" />
            <div className="flex items-center justify-between mt-2">
              <div>
                <p className="text-sm font-bold" style={{ color: "#111827" }}>{user?.subscriptionPlan || "Enterprise Plan"}</p>
                <p className="text-xs" style={{ color: "#6B7280" }}>{user?.subscriptionStatus === "active" ? "Active — renews monthly" : "Check status"}</p>
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(22,163,74,0.1)", color: "#16A34A" }}>Active</span>
            </div>
          </div>
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <SectionHeader title="Payment Method" />
            <p className="text-xs" style={{ color: "#6B7280" }}>Manage your payment methods in the billing portal.</p>
            <button className="mt-3 px-4 py-2 rounded-xl text-xs font-bold text-white" style={{ background: "#4285C7" }}>Open Billing Portal</button>
          </div>
        </div>
      )}

      {tab === "Notifications" && (
        <div className="max-w-xl space-y-3">
          {[
            { label: "Campaign performance alerts", desc: "Get notified when campaigns need attention", default: true },
            { label: "Weekly summary email", desc: "Every Monday: stats, posts, and next steps", default: true },
            { label: "New post published", desc: "Alert when we publish content on your behalf", default: false },
            { label: "Billing reminders", desc: "Upcoming charges and payment issues", default: true },
          ].map((n) => (
            <label key={n.label} className="flex items-start gap-3 p-4 rounded-xl cursor-pointer" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
              <input type="checkbox" defaultChecked={n.default} className="w-4 h-4 mt-0.5 rounded accent-blue-600" />
              <div>
                <p className="text-xs font-bold" style={{ color: "#374151" }}>{n.label}</p>
                <p className="text-[10px]" style={{ color: "#9CA3AF" }}>{n.desc}</p>
              </div>
            </label>
          ))}
        </div>
      )}

      {tab === "Platforms" && (
        <div className="space-y-3 max-w-xl">
          {Object.entries(user?.platforms ?? {}).length === 0 ? (
            <p className="text-xs" style={{ color: "#6B7280" }}>No platforms configured for your current package. Upgrade to add social posting.</p>
          ) : (
            Object.entries(user?.platforms ?? {}).map(([key, p]) => (
              <div key={key} className="flex items-center justify-between p-4 rounded-xl" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-white" style={{ background: "linear-gradient(135deg,#4285C7,#C13A2A)" }}>{key[0].toUpperCase()}</div>
                  <div>
                    <p className="text-xs font-bold capitalize" style={{ color: "#111827" }}>{key}</p>
                    <p className="text-[10px]" style={{ color: "#9CA3AF" }}>Daily budget: ${p.dailyBudget}/day</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: p.status === "live" ? "#16A34A" : "#D97706" }} />
                  <span className="text-[10px] font-bold capitalize" style={{ color: p.status === "live" ? "#16A34A" : "#D97706" }}>{p.status}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
