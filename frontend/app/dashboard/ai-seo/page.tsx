"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import StatCard from "../components/StatCard";
import SectionHeader from "../components/SectionHeader";
import TabBar from "../components/TabBar";
import EmptyState from "../components/EmptyState";
import Modal from "../components/Modal";

const TABS = ["Overview", "Traditional SEO", "GEO Engine", "AEO Snippets", "Content Generator", "Rankings"];

function Gauge({ value, label, sub }: { value: number; label: string; sub: string }) {
  return (
    <div className="rounded-2xl p-5 text-center" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
      <div className="relative w-24 h-24 mx-auto mb-3">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" fill="none" stroke="#F1F5F9" strokeWidth="8" />
          <circle cx="50" cy="50" r="42" fill="none" stroke="#4285C7" strokeWidth="8" strokeDasharray={`${value * 2.64} 264`} strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-black" style={{ color: "#111827" }}>{value}</span>
        </div>
      </div>
      <p className="text-xs font-bold" style={{ color: "#374151" }}>{label}</p>
      <p className="text-[10px] mt-0.5" style={{ color: "#9CA3AF" }}>{sub}</p>
      <p className="text-[10px] mt-1" style={{ color: "#D97706" }}>Baseline audit runs within 24h</p>
    </div>
  );
}

export default function AiSeoDashboard() {
  const { user } = useUser();
  const [tab, setTab] = useState("Overview");
  const [showGeo, setShowGeo] = useState(false);
  const [showFaq, setShowFaq] = useState(false);
  const [geoTopic, setGeoTopic] = useState("");
  const [faqPairs, setFaqPairs] = useState([{ q: "", a: "" }]);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-black leading-tight" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "#111827" }}>AI SEO</h1>
          <p className="text-xs mt-1" style={{ color: "#6B7280" }}>Traditional SEO + GEO + AEO intelligence</p>
        </div>
        <span className="shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(66,133,199,0.1)", color: "#4285C7" }}>AI SEO Plan</span>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      {tab === "Overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Gauge value={0} label="Traditional SEO Score" sub="Google & Bing rankings health" />
            <Gauge value={0} label="GEO Score" sub="How often your brand appears in AI answers" />
            <Gauge value={0} label="AEO Score" sub="Featured snippets & voice search captured" />
          </div>
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <p className="text-xs font-bold mb-1" style={{ color: "#374151" }}>Website URL</p>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold" style={{ color: "#4285C7" }}>{user?.businessURL || "https://"}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "rgba(245,158,11,0.12)", color: "#D97706" }}>Crawl in progress...</span>
            </div>
          </div>
        </div>
      )}

      {tab === "Traditional SEO" && (
        <div className="space-y-6">
          <div>
            <SectionHeader title="Site Health Audit" />
            <EmptyState icon="&#128269;" title="Your site audit will appear here within 24 hours" subtitle="Our crawlers are analyzing your site structure, speed, and on-page SEO." />
          </div>
          <div>
            <SectionHeader title="Meta Tags Manager" />
            <EmptyState icon="&#127991;" title="Meta tag suggestions will appear after crawl" subtitle="AI will suggest optimized titles and descriptions for every page." />
          </div>
          <div>
            <SectionHeader title="Keyword Rankings" />
            <EmptyState icon="&#128200;" title="Keyword rankings pending" subtitle="Track your position for target keywords once baseline data is collected." />
          </div>
        </div>
      )}

      {tab === "GEO Engine" && (
        <div className="space-y-6">
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <p className="text-sm font-black mb-1" style={{ color: "#111827" }}>Generative Engine Optimization</p>
            <p className="text-xs" style={{ color: "#6B7280" }}>GEO tracks how often your brand is cited in answers from ChatGPT, Gemini, Claude, and Perplexity.</p>
          </div>
          <SectionHeader title="Citation Tracker" action={<button onClick={() => setShowGeo(true)} className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white" style={{ background: "#4285C7" }}>GEO Content Optimizer</button>} />
          <EmptyState icon="&#129302;" title="Monitoring begins after content optimization" subtitle="Optimize your content for AI engine citations to see tracking data." />

          <Modal open={showGeo} onClose={() => setShowGeo(false)} title="GEO Content Optimizer">
            <div className="space-y-3">
              <p className="text-xs" style={{ color: "#6B7280" }}>Enter a target topic to see how to restructure content for AI engine citations.</p>
              <input value={geoTopic} onChange={(e) => setGeoTopic(e.target.value)} className="w-full rounded-xl px-3 py-2 text-xs border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} placeholder="e.g. 'best coffee in Austin'" />
              <div className="space-y-2">
                <p className="text-xs font-bold" style={{ color: "#374151" }}>Format suggestions:</p>
                {["List format","Table format","FAQ format"].map((f) => (
                  <div key={f} className="rounded-lg p-3 text-xs" style={{ background: "#F8FAFC", border: "1px solid rgba(0,0,0,0.05)" }}>
                    <span className="font-semibold" style={{ color: "#4285C7" }}>{f}</span>
                    <p className="text-[10px] mt-0.5" style={{ color: "#6B7280" }}>AI engines prefer {f.toLowerCase()} for this topic type.</p>
                  </div>
                ))}
              </div>
            </div>
          </Modal>
        </div>
      )}

      {tab === "AEO Snippets" && (
        <div className="space-y-6">
          <SectionHeader title="Answer Engine Optimization" action={<button onClick={() => setShowFaq(true)} className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white" style={{ background: "#4285C7" }}>+ Generate FAQ Schema</button>} />
          <EmptyState icon="&#129504;" title="Snippet optimization data pending" subtitle="Track featured snippets and voice search captures once content is optimized." />

          <Modal open={showFaq} onClose={() => setShowFaq(false)} title="Generate FAQ Schema">
            <div className="space-y-3">
              <p className="text-xs" style={{ color: "#6B7280" }}>Enter up to 10 Q&A pairs to generate JSON-LD schema code.</p>
              {faqPairs.map((pair, i) => (
                <div key={i} className="space-y-1">
                  <input value={pair.q} onChange={(e) => {
                    const next = [...faqPairs]; next[i] = { ...pair, q: e.target.value }; setFaqPairs(next);
                  }} className="w-full rounded-xl px-3 py-2 text-xs border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} placeholder={`Question ${i + 1}`} />
                  <textarea value={pair.a} onChange={(e) => {
                    const next = [...faqPairs]; next[i] = { ...pair, a: e.target.value }; setFaqPairs(next);
                  }} rows={2} className="w-full rounded-xl px-3 py-2 text-xs border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} placeholder={`Answer ${i + 1}`} />
                </div>
              ))}
              {faqPairs.length < 10 && <button onClick={() => setFaqPairs([...faqPairs, { q: "", a: "" }])} className="text-xs font-bold" style={{ color: "#4285C7" }}>+ Add another pair</button>}
              <button className="w-full py-2.5 rounded-xl text-xs font-black text-white" style={{ background: "linear-gradient(to right,#4285C7,#C13A2A)" }}>Generate Schema Code</button>
            </div>
          </Modal>
        </div>
      )}

      {tab === "Content Generator" && (
        <div className="space-y-4">
          <SectionHeader title="SEO-Integrated Content Generator" />
          <EmptyState icon="&#9997;" title="Generate SEO-optimized content" subtitle="Enter a keyword or topic to get a full blog post outline and draft, pre-optimized for all 3 engines." />
        </div>
      )}

      {tab === "Rankings" && (
        <div className="space-y-4">
          <SectionHeader title="Keyword Position Tracker" action={<button className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white" style={{ background: "#4285C7" }}>+ Add Keyword</button>} />
          <EmptyState icon="&#128200;" title="Keyword rankings will appear here" subtitle="Track position changes over time for your target keywords." />
        </div>
      )}
    </div>
  );
}
