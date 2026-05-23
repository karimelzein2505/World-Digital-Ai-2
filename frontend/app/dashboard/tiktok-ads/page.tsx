"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import StatCard from "../components/StatCard";
import SetupChecklist from "../components/SetupChecklist";
import CampaignTable from "../components/CampaignTable";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";
import TabBar from "../components/TabBar";

const TABS = ["Overview", "Campaigns", "Video Creatives", "My Posts", "Analytics"];

export default function TikTokAdsDashboard() {
  const { user } = useUser();
  const [tab, setTab] = useState("Overview");

  const checklist = [
    { label: "Business profile complete", done: !!user?.businessName },
    { label: "Logo uploaded", done: !!user?.logoURL },
    { label: "TikTok Ads account connected", done: false, note: "Our team handles this" },
    { label: "TikTok Pixel installed", done: false, note: "Our team handles this" },
    { label: "First video creative ready", done: false },
    { label: "Campaign objective set", done: false },
    { label: "Budget configured", done: true },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-black leading-tight" style={{ fontSize: "clamp(1.5rem,3vw,2rem)", color: "#111827" }}>TikTok Ads</h1>
          <p className="text-xs mt-1" style={{ color: "#6B7280" }}>TikTok video advertising dashboard</p>
        </div>
        <span className="shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(0,0,0,0.06)", color: "#111827" }}>TikTok Ads Plan</span>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      {tab === "Overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Video Views" value="—" subtext="Connecting..." icon="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            <StatCard label="Clicks" value="—" subtext="Connecting..." icon="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            <StatCard label="CTR" value="—" subtext="Connecting..." icon="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            <StatCard label="Cost Per View" value="—" subtext="Connecting..." icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <SetupChecklist items={checklist} title="Setup Checklist" />
            <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
              <SectionHeader title="Campaign Status" />
              <EmptyState icon="⚡" title="Your first TikTok campaign is being set up" subtitle="Expected live: within 24 hours" />
            </div>
          </div>
        </div>
      )}

      {tab === "Campaigns" && (
        <div className="space-y-4">
          <SectionHeader title="Your Campaigns" />
          <CampaignTable campaigns={[]} emptyText="No campaigns yet." />
        </div>
      )}

      {tab === "Video Creatives" && (
        <div className="space-y-4">
          <SectionHeader title="AI-Generated TikTok Video Ads" action={<button className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white" style={{ background: "#4285C7" }}>+ Generate TikTok Ad</button>} />
          <EmptyState icon="🎬" title="No video creatives yet" subtitle="Generate AI-powered TikTok video ads with scripts, hooks, and music." />
        </div>
      )}

      {tab === "My Posts" && (
        <div className="space-y-4">
          <SectionHeader title="My Posts" />
          <EmptyState icon="📷" title="Your branded TikToks will appear here" subtitle="Once connected, we post TikTok content on your behalf." />
        </div>
      )}

      {tab === "Analytics" && (
        <div className="space-y-4">
          <SectionHeader title="Analytics" />
          <EmptyState icon="📈" title="Analytics will populate once live" subtitle="Check back after your first campaign goes live." />
        </div>
      )}
    </div>
  );
}
