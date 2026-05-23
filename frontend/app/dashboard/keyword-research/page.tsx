"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import StatCard from "../components/StatCard";
import SectionHeader from "../components/SectionHeader";
import EmptyState from "../components/EmptyState";
import TabBar from "../components/TabBar";

const TABS = ["Overview", "Keyword Discovery", "Competitor Gap", "Rankings"];

export default function KeywordResearchDashboard() {
  const { user } = useUser();
  const [tab, setTab] = useState("Overview");
  const [search, setSearch] = useState("");

  const mockKeywords = [
    { keyword: "digital marketing austin", volume: 1200, difficulty: 42, cpc: 4.5, intent: "Commercial" },
    { keyword: "small business marketing", volume: 3200, difficulty: 58, cpc: 6.2, intent: "Informational" },
    { keyword: "google ads management", volume: 890, difficulty: 51, cpc: 8.7, intent: "Commercial" },
    { keyword: "social media marketing tips", volume: 2400, difficulty: 35, cpc: 2.1, intent: "Informational" },
    { keyword: "local seo services", volume: 1500, difficulty: 47, cpc: 5.8, intent: "Commercial" },
    { keyword: "ai marketing tools", volume: 4100, difficulty: 62, cpc: 3.4, intent: "Commercial" },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-black leading-tight" style={{ fontSize: "clamp(1.5rem,3vw,2rem)", color: "#111827" }}>Keyword Research</h1>
          <p className="text-xs mt-1" style={{ color: "#6B7280" }}>Find high-value keywords for your business</p>
        </div>
        <span className="shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(66,133,199,0.1)", color: "#4285C7" }}>Keyword Research Plan</span>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      {tab === "Overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard label="Keywords Tracked" value="0" icon="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            <StatCard label="Avg Search Volume" value="—" subtext="Discover keywords first" icon="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            <StatCard label="Avg Difficulty" value="—" subtext="Discover keywords first" icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </div>
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <p className="text-xs font-semibold" style={{ color: "#374151" }}>Seed Keywords</p>
            <p className="text-sm font-bold mt-1" style={{ color: "#111827" }}>{user?.businessCategory || "Your business category"}</p>
            <p className="text-xs mt-1" style={{ color: "#9CA3AF" }}>AI will expand these into long-tail and LSI keyword clusters.</p>
          </div>
        </div>
      )}

      {tab === "Keyword Discovery" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <input value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 rounded-xl px-3 py-2.5 text-sm border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} placeholder="Enter a seed keyword or topic..." />
            <button className="px-4 py-2.5 rounded-xl text-xs font-bold text-white" style={{ background: "#4285C7" }}>Search</button>
          </div>
          <SectionHeader title={`AI-Generated Keyword Suggestions (${mockKeywords.length})`} />
          <div className="overflow-hidden rounded-2xl" style={{ border: "1px solid rgba(0,0,0,0.07)" }}>
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-bold uppercase tracking-wider" style={{ background: "#FAFBFC", color: "#9CA3AF" }}>
                  <th className="px-4 py-2.5">Keyword</th>
                  <th className="px-4 py-2.5 text-right">Volume</th>
                  <th className="px-4 py-2.5 text-right">Difficulty</th>
                  <th className="px-4 py-2.5 text-right">CPC ($)</th>
                  <th className="px-4 py-2.5 text-center">Intent</th>
                </tr>
              </thead>
              <tbody>
                {mockKeywords.map((k, i) => (
                  <tr key={i} className="text-xs" style={{ borderTop: "1px solid rgba(0,0,0,0.04)", color: "#374151" }}>
                    <td className="px-4 py-2.5 font-medium" style={{ color: "#111827" }}>{k.keyword}</td>
                    <td className="px-4 py-2.5 text-right">{k.volume.toLocaleString()}</td>
                    <td className="px-4 py-2.5 text-right">{k.difficulty}</td>
                    <td className="px-4 py-2.5 text-right">${k.cpc}</td>
                    <td className="px-4 py-2.5 text-center">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: k.intent === "Commercial" ? "rgba(22,163,74,0.1)" : "rgba(66,133,199,0.1)", color: k.intent === "Commercial" ? "#16A34A" : "#4285C7" }}>{k.intent}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "Competitor Gap" && (
        <div className="space-y-4">
          <SectionHeader title="Competitor Keyword Gap Analysis" action={<button className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white" style={{ background: "#4285C7" }}>+ Add Competitor</button>} />
          <EmptyState icon="&#128200;" title="Competitor gap analysis" subtitle="Enter competitor URLs to see keywords they rank for that you don't." />
        </div>
      )}

      {tab === "Rankings" && (
        <div className="space-y-4">
          <SectionHeader title="Keyword Rankings" action={<button className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white" style={{ background: "#4285C7" }}>+ Track Keyword</button>} />
          <EmptyState icon="&#128269;" title="Track your keyword positions" subtitle="Add keywords to track and see position changes over time." />
        </div>
      )}
    </div>
  );
}
