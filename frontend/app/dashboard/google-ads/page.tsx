"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import StatCard from "../components/StatCard";
import SetupChecklist from "../components/SetupChecklist";
import CampaignTable from "../components/CampaignTable";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";
import TabBar from "../components/TabBar";
import Modal from "../components/Modal";
import PostCard from "../components/PostCard";

const TABS = ["Overview", "Campaigns", "Keywords", "Ad Creative", "My Posts", "Analytics"];

export default function GoogleAdsDashboard() {
  const { user } = useUser();
  const [tab, setTab] = useState("Overview");
  const [showPrefs, setShowPrefs] = useState(false);
  const [prefs, setPrefs] = useState({ goal: "Website Visitors", location: "", keywords: "", budget: 50, startDate: "" });

  const checklist = [
    { label: "Business profile complete", done: !!user?.businessName },
    { label: "Logo uploaded", done: !!user?.logoURL },
    { label: "Daily budget set", done: true },
    { label: "Google Ads account connected", done: false, note: "Our team handles this" },
    { label: "Conversion tracking installed", done: false, note: "Our team handles this" },
    { label: "First campaign created", done: false },
    { label: "First ad live", done: false },
  ];

  const campaigns = user?.campaigns ?? [];
  const posts = user?.posts ?? [];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-black leading-tight" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "#111827" }}>Google Ads</h1>
          <p className="text-xs mt-1" style={{ color: "#6B7280" }}>Google Search & Display advertising dashboard</p>
        </div>
        <span className="shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(66,133,199,0.1)", color: "#4285C7" }}>Google Ads Plan</span>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      {tab === "Overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Impressions" value="—" subtext="Connecting to Google Ads API..." icon="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            <StatCard label="Clicks" value="—" subtext="Connecting to Google Ads API..." icon="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            <StatCard label="CTR" value="—" subtext="Connecting to Google Ads API..." icon="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            <StatCard label="Cost Per Click" value="—" subtext="Connecting to Google Ads API..." icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <SetupChecklist items={checklist} title="Setup Checklist" />
            <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
              <SectionHeader title="Campaign Status" />
              <EmptyState
                icon="&#9889;"
                title="Your first Google Ads campaign is being set up"
                subtitle="Expected live time: within 24 hours of platform connection"
                action={<button onClick={() => setShowPrefs(true)} className="px-4 py-2 rounded-xl text-xs font-bold text-white" style={{ background: "#4285C7" }}>Set Campaign Preferences &rarr;</button>}
              />
            </div>
          </div>
        </div>
      )}

      {tab === "Campaigns" && (
        <div className="space-y-4">
          <SectionHeader title="Your Campaigns" action={<button onClick={() => setShowPrefs(true)} className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white" style={{ background: "#4285C7" }}>+ New Campaign</button>} />
          <CampaignTable campaigns={campaigns} emptyText="No campaigns yet. Configure your first campaign in Overview." />
        </div>
      )}

      {tab === "Keywords" && (
        <div className="space-y-4">
          <SectionHeader title="AI Keyword Suggestions" action={<button className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white" style={{ background: "#4285C7" }}>Generate Keywords</button>} />
          <EmptyState icon="&#128269;" title="Generate keywords for your business" subtitle="Our AI will suggest high-value keywords based on your business profile." />
        </div>
      )}

      {tab === "Ad Creative" && (
        <div className="space-y-4">
          <SectionHeader title="Your AI-Generated Ad Creatives" action={<button className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white" style={{ background: "#4285C7" }}>+ Generate New</button>} />
          <EmptyState icon="&#127912;" title="No creatives yet" subtitle="Generate your first ad creative to see it here." />
        </div>
      )}

      {tab === "My Posts" && (
        <div className="space-y-4">
          <SectionHeader title="Content Posted on Your Behalf" />
          <p className="text-xs" style={{ color: "#6B7280" }}>All posts below are published on WorldDigital.ai&apos;s platforms, branded to your business, and linked to your website.</p>
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {posts.map((p, i) => <PostCard key={i} post={p} />)}
            </div>
          ) : (
            <EmptyState icon="&#128247;" title="Your first branded posts will appear here" subtitle="Once your platform is connected, we'll start posting content on your behalf." />
          )}
        </div>
      )}

      {tab === "Analytics" && (
        <div className="space-y-4">
          <SectionHeader title="Performance Analytics" />
          <EmptyState icon="&#128200;" title="Analytics will populate once your campaign is live" subtitle="Check back after your first campaign goes live to see real-time data." />
        </div>
      )}

      <Modal open={showPrefs} onClose={() => setShowPrefs(false)} title="Campaign Preferences">
        <div className="space-y-3">
          <div>
            <label className="text-xs font-bold block mb-1" style={{ color: "#374151" }}>Campaign Goal</label>
            <select value={prefs.goal} onChange={(e) => setPrefs((p) => ({ ...p, goal: e.target.value }))} className="w-full rounded-xl px-3 py-2 text-xs border bg-white" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }}>
              {["Website Visitors","Generate Leads","Drive Store Visits","Promote a Sale"].map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold block mb-1" style={{ color: "#374151" }}>Target Location</label>
            <input value={prefs.location} onChange={(e) => setPrefs((p) => ({ ...p, location: e.target.value }))} className="w-full rounded-xl px-3 py-2 text-xs border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} placeholder="City, state, or radius" />
          </div>
          <div>
            <label className="text-xs font-bold block mb-1" style={{ color: "#374151" }}>Target Keywords (optional)</label>
            <textarea value={prefs.keywords} onChange={(e) => setPrefs((p) => ({ ...p, keywords: e.target.value }))} rows={2} className="w-full rounded-xl px-3 py-2 text-xs border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} placeholder="Enter a few keywords or leave blank — AI generates them" />
          </div>
          <div>
            <label className="text-xs font-bold block mb-1" style={{ color: "#374151" }}>Daily Budget</label>
            <input type="number" min={10} value={prefs.budget} onChange={(e) => setPrefs((p) => ({ ...p, budget: Number(e.target.value) }))} className="w-full rounded-xl px-3 py-2 text-xs border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} />
          </div>
          <button onClick={() => setShowPrefs(false)} className="w-full py-2.5 rounded-xl text-xs font-black text-white" style={{ background: "linear-gradient(to right,#4285C7,#C13A2A)" }}>Save Preferences</button>
        </div>
      </Modal>
    </div>
  );
}
