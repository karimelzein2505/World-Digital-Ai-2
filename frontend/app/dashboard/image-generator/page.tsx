"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import SectionHeader from "../components/SectionHeader";
import TabBar from "../components/TabBar";
import EmptyState from "../components/EmptyState";

const TABS = ["Generate Images", "Brand Kit", "Image Library"];
const FORMATS = [
  { ratio: "1:1", label: "Feed", desc: "Square" },
  { ratio: "4:5", label: "Feed Post", desc: "Portrait" },
  { ratio: "9:16", label: "Story/Reels", desc: "Vertical" },
  { ratio: "16:9", label: "YouTube Banner", desc: "Wide" },
  { ratio: "1.91:1", label: "Facebook Link", desc: "Link Ad" },
];
const STYLES = ["Photorealistic", "Illustrated", "Minimalist", "Bold/Graphic", "Luxury", "Playful", "Corporate", "Retro"];

export default function ImageGeneratorDashboard() {
  const { user } = useUser();
  const [tab, setTab] = useState("Generate Images");
  const [selectedFormat, setSelectedFormat] = useState("1:1");
  const [selectedStyle, setSelectedStyle] = useState("Photorealistic");
  const [prompt, setPrompt] = useState("");
  const [includeLogo, setIncludeLogo] = useState(true);
  const [useBrandColors, setUseBrandColors] = useState(true);
  const [useBrandStyle, setUseBrandStyle] = useState(true);
  const [generating, setGenerating] = useState(false);

  const generate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-black leading-tight" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "#111827" }}>Image Generator</h1>
          <p className="text-xs mt-1" style={{ color: "#6B7280" }}>AI-generated images branded to your business</p>
        </div>
        <span className="shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(66,133,199,0.1)", color: "#4285C7" }}>Image Generator Plan</span>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      {tab === "Generate Images" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold block mb-2" style={{ color: "#374151" }}>Platform Format</label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {FORMATS.map((f) => (
                  <button
                    key={f.ratio}
                    onClick={() => setSelectedFormat(f.ratio)}
                    className="rounded-xl p-2 text-center border transition"
                    style={{
                      borderColor: selectedFormat === f.ratio ? "#4285C7" : "rgba(0,0,0,0.08)",
                      background: selectedFormat === f.ratio ? "rgba(66,133,199,0.06)" : "white",
                    }}
                  >
                    <div className="w-8 h-8 mx-auto mb-1 rounded border-2 flex items-center justify-center" style={{ borderColor: selectedFormat === f.ratio ? "#4285C7" : "#CBD5E1", aspectRatio: f.ratio.replace(":","/") }}>
                      <span className="text-[8px] font-bold" style={{ color: selectedFormat === f.ratio ? "#4285C7" : "#9CA3AF" }}>{f.ratio}</span>
                    </div>
                    <p className="text-[10px] font-semibold" style={{ color: selectedFormat === f.ratio ? "#4285C7" : "#374151" }}>{f.label}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold block mb-2" style={{ color: "#374151" }}>Style</label>
              <div className="flex flex-wrap gap-2">
                {STYLES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedStyle(s)}
                    className="px-3 py-1.5 rounded-lg text-[10px] font-bold border transition"
                    style={{
                      borderColor: selectedStyle === s ? "#4285C7" : "rgba(0,0,0,0.08)",
                      background: selectedStyle === s ? "rgba(66,133,199,0.06)" : "white",
                      color: selectedStyle === s ? "#4285C7" : "#374151",
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold block mb-1" style={{ color: "#374151" }}>Prompt</label>
              <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3} className="w-full rounded-xl px-3 py-2.5 text-xs border" style={{ borderColor: "rgba(0,0,0,0.1)", color: "#111827" }} placeholder="Describe what you want in the image..." />
              <button onClick={() => setPrompt(user?.businessDescription || "")} className="text-[10px] font-bold mt-1" style={{ color: "#4285C7" }}>Use My Business Description</button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold block" style={{ color: "#374151" }}>Brand Lock</label>
              {[
                { label: "Include my logo (top right overlay)", checked: includeLogo, onChange: setIncludeLogo },
                { label: "Use my brand colors", checked: useBrandColors, onChange: setUseBrandColors },
                { label: "Use my brand style", checked: useBrandStyle, onChange: setUseBrandStyle },
              ].map((t) => (
                <label key={t.label} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={t.checked} onChange={(e) => t.onChange(e.target.checked)} className="w-4 h-4 rounded accent-blue-600" />
                  <span className="text-xs" style={{ color: "#374151" }}>{t.label}</span>
                </label>
              ))}
            </div>

            <button
              onClick={generate}
              disabled={generating || !prompt.trim()}
              className="w-full py-3 rounded-xl text-sm font-black text-white transition disabled:opacity-40"
              style={{ background: "linear-gradient(to right,#4285C7,#C13A2A)" }}
            >
              {generating ? "Generating..." : "Generate Image →"}
            </button>
          </div>

          <div className="rounded-2xl p-5 flex flex-col items-center justify-center min-h-[300px]" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <div className="w-full max-w-xs aspect-square rounded-xl flex items-center justify-center relative overflow-hidden" style={{ background: "linear-gradient(135deg,#F1F5F9,#E2E8F0)" }}>
              <span className="text-4xl">&#127912;</span>
              {includeLogo && user?.logoURL && (
                <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white border-2 border-white shadow flex items-center justify-center overflow-hidden">
                  <img src={user.logoURL} alt="" className="w-full h-full object-contain" />
                </div>
              )}
            </div>
            <div className="flex gap-2 mt-4">
              <button className="px-3 py-1.5 rounded-lg text-[10px] font-bold" style={{ background: "#F1F5F9", color: "#374151" }}>Regenerate</button>
              <button className="px-3 py-1.5 rounded-lg text-[10px] font-bold" style={{ background: "#F1F5F9", color: "#374151" }}>Download PNG</button>
              <button className="px-3 py-1.5 rounded-lg text-[10px] font-bold" style={{ background: "#F1F5F9", color: "#374151" }}>Add to Library</button>
            </div>
          </div>
        </div>
      )}

      {tab === "Brand Kit" && (
        <div className="space-y-6 max-w-xl">
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <p className="text-xs font-bold mb-2" style={{ color: "#374151" }}>Your Logo</p>
            {user?.logoURL ? (
              <img src={user.logoURL} alt="Logo" className="w-20 h-20 object-contain rounded-lg" />
            ) : (
              <p className="text-xs" style={{ color: "#9CA3AF" }}>No logo uploaded yet. Go to onboarding to add one.</p>
            )}
            <p className="text-[10px] mt-2" style={{ color: "#6B7280" }}>This logo is automatically applied to all generated content.</p>
          </div>
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <p className="text-xs font-bold mb-2" style={{ color: "#374151" }}>Brand Colors</p>
            <div className="flex gap-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full inline-block" style={{ background: user?.primaryColor || "#4285C7" }} />
                <span className="text-xs font-mono" style={{ color: "#374151" }}>{user?.primaryColor || "#4285C7"}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full inline-block" style={{ background: user?.secondaryColor || "#C13A2A" }} />
                <span className="text-xs font-mono" style={{ color: "#374151" }}>{user?.secondaryColor || "#C13A2A"}</span>
              </div>
            </div>
          </div>
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <p className="text-xs font-bold mb-1" style={{ color: "#374151" }}>Brand Voice</p>
            <p className="text-sm font-semibold" style={{ color: "#111827" }}>{user?.brandVoice || "Professional & Trustworthy"}</p>
          </div>
        </div>
      )}

      {tab === "Image Library" && (
        <div className="space-y-4">
          <SectionHeader title="Your Generated Images" />
          <EmptyState icon="&#127912;" title="Your image library is empty" subtitle="Generate your first image to see it here. All images are saved automatically." />
        </div>
      )}
    </div>
  );
}
