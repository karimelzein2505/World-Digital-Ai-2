"use client";

import { useUser } from "@/context/UserContext";
import StatCard from "../components/StatCard";
import SetupChecklist from "../components/SetupChecklist";
import CampaignTable from "../components/CampaignTable";
import SectionHeader from "../components/SectionHeader";
import PostCard from "../components/PostCard";
import { PlatformIcon } from "@/components/PlatformIcon";

export default function EnterpriseOverviewDashboard() {
  const { user } = useUser();

  const checklist = [
    { label: "Business profile complete", done: !!user?.businessName },
    { label: "Logo uploaded", done: !!user?.logoURL },
    { label: "Platforms configured", done: Object.keys(user?.platforms ?? {}).length > 0 },
    { label: "First campaign live", done: false },
    { label: "Content posted", done: (user?.posts?.length ?? 0) > 0 },
    { label: "SEO audit complete", done: false },
  ];

  const platforms = Object.entries(user?.platforms ?? {});
  const campaigns = user?.campaigns ?? [];
  const posts = user?.posts ?? [];

  const activities = [
    { icon: "&#9989;", text: "Meta campaign optimized — CTR improved 12%", time: "2h ago" },
    { icon: "&#128247;", text: "3 new Instagram posts published", time: "5h ago" },
    { icon: "&#128273;", text: "New keywords added to Google campaign", time: "8h ago" },
    { icon: "&#128202;", text: "Weekly SEO report ready", time: "1d ago" },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-black leading-tight" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "#111827" }}>Enterprise Dashboard</h1>
          <p className="text-xs mt-1" style={{ color: "#6B7280" }}>All modules active — master control center</p>
        </div>
        <span className="shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: "linear-gradient(135deg,rgba(245,158,11,0.15),rgba(245,158,11,0.08))", color: "#D97706" }}>
          &#9733; Enterprise Plan — All 12 Modules
        </span>
      </div>

      {/* Master stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard label="Campaigns Live" value="0" icon="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        <StatCard label="Ad Spend Today" value="$0" icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <StatCard label="Avg ROAS" value="—" icon="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        <StatCard label="Content Published" value={user?.posts?.length ?? 0} icon="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        <StatCard label="Posts Live" value="0" icon="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        <StatCard label="Organic Traffic" value="—" icon="M13 10V3L4 14h7v7l9-11h-7z" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Setup */}
        <SetupChecklist items={checklist} title="Master Setup" />

        {/* Platform health */}
        <div className="lg:col-span-2 rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
          <SectionHeader title="Platform Health" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {platforms.length === 0 ? (
              <p className="text-xs col-span-full" style={{ color: "#6B7280" }}>No platforms configured. Your package may be SEO/tools-only, or platforms will be added during onboarding.</p>
            ) : (
              platforms.map(([key, p]) => (
                <div key={key} className="rounded-xl p-3" style={{ background: "#FAFBFC", border: "1px solid rgba(0,0,0,0.05)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <PlatformIcon platform={key} size={24} rounded="rounded-md" />
                    <span className="text-xs font-bold capitalize" style={{ color: "#111827" }}>{key}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.status === "live" ? "#16A34A" : p.status === "error" ? "#DC2626" : "#D97706" }} />
                    <span className="text-[10px] font-semibold capitalize" style={{ color: p.status === "live" ? "#16A34A" : p.status === "error" ? "#DC2626" : "#D97706" }}>{p.status}</span>
                  </div>
                  <p className="text-[10px] mt-1" style={{ color: "#9CA3AF" }}>${p.dailyBudget}/day</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Activity feed + campaigns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
          <SectionHeader title="Activity Feed" />
          <div className="space-y-3">
            {activities.map((a, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <span className="text-sm shrink-0">{a.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium" style={{ color: "#374151" }}>{a.text}</p>
                  <p className="text-[10px]" style={{ color: "#9CA3AF" }}>{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
          <SectionHeader title="All Campaigns" />
          <CampaignTable campaigns={campaigns} emptyText="No campaigns across any platform yet." />
        </div>
      </div>

      {/* My Posts */}
      <div>
        <SectionHeader title="Recent Posts" />
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.slice(0, 3).map((p, i) => <PostCard key={i} post={p} />)}
          </div>
        ) : (
          <PostCard post={{ platform: "instagram", businessName: user?.businessName, caption: "Example branded post with your logo in the corner and a link to your website. This is how your content will look once live." }} />
        )}
      </div>
    </div>
  );
}
