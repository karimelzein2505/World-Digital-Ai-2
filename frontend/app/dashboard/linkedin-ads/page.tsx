"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import StatCard from "../components/StatCard";
import SetupChecklist from "../components/SetupChecklist";
import CampaignTable from "../components/CampaignTable";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";
import TabBar from "../components/TabBar";

const TABS = ["Overview", "Campaigns", "B2B Targeting", "Creatives", "Analytics"];

export default function LinkedInAdsDashboard() {
  const { user } = useUser();
  const [tab, setTab] = useState("Overview");

  const checklist = [
    { label: "Business profile complete", done: !!user?.businessName },
    { label: "Logo uploaded", done: !!user?.logoURL },
    { label: "LinkedIn Page connected", done: false, note: "Our team handles this" },
    { label: "LinkedIn Insight Tag installed", done: false, note: "Our team handles this" },
    { label: "Daily budget configured ($30 min)", done: true },
    { label: "First campaign created", done: false },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-black leading-tight" style={{ fontSize: "clamp(1.5rem,3vw,2rem)", color: "#111827" }}>LinkedIn Ads</h1>
          <p className="text-xs mt-1" style={{ color: "#6B7280" }}>B2B advertising dashboard</p>
        </div>
        <span className="shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(10,102,194,0.1)", color: "#0A66C2" }}>LinkedIn Ads Plan</span>
      </div>

      <div className="rounded-xl p-3" style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}>
        <p className="text-xs font-semibold" style={{ color: "#D97706" }}>&#9888; LinkedIn minimum ad budget is $30/day (platform requirement)</p>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      {tab === "Overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Impressions" value="—" subtext="Connecting..." icon="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            <StatCard label="Clicks" value="—" subtext="Connecting..." icon="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            <StatCard label="Lead Form Opens" value="—" subtext="Connecting..." icon="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            <StatCard label="Cost Per Lead" value="—" subtext="Connecting..." icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <SetupChecklist items={checklist} title="Setup Checklist" />
            <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
              <SectionHeader title="Campaign Status" />
              <EmptyState icon="⚡" title="Your first LinkedIn campaign is being set up" subtitle="Expected live: within 24 hours" />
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

      {tab === "B2B Targeting" && (
        <div className="space-y-4">
          <SectionHeader title="B2B Targeting" action={<button className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white" style={{ background: "#4285C7" }}>+ Create Audience</button>} />
          <EmptyState icon="👥" title="No saved audiences yet" subtitle="Build professional audiences by job title, industry, company size, and seniority." />
        </div>
      )}

      {tab === "Creatives" && (
        <div className="space-y-4">
          <SectionHeader title="Ad Creatives" action={<button className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white" style={{ background: "#4285C7" }}>+ Generate Creative</button>} />
          <EmptyState icon="🎨" title="No creatives yet" subtitle="Generate B2B-focused ad creatives for LinkedIn." />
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
