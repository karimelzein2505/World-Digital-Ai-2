"use client";

import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/api";
import { PlatformIcon } from "@/components/PlatformIcon";

interface BusinessProfile {
  businessName: string;
  websiteUrl: string;
  destinationUrl: string;
  category: string;
  description: string;
  targetAudience: string;
  brandTone: string;
  location: string;
  mainOffer: string;
}

interface GeneratedContent {
  id: string;
  title: string;
  caption: string;
  shortCaption: string;
  longCaption: string;
  hashtags: string[];
  cta: string;
  destinationUrl: string;
  imagePrompt: string;
  reelScript: string;
  shotList: string[];
  platformVersions: Record<string, string>;
  suggestedPostingTime: string;
  aiAvailable: boolean;
}

const CONTENT_TYPES = [
  { value: "caption",          label: "Caption Only",        d: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" },
  { value: "image_post",       label: "Image Post",          d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" },
  { value: "full_social_post", label: "Full Social Post",    d: "M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" },
  { value: "reel_script",      label: "Reel Script",         d: "M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" },
  { value: "ad_creative",      label: "Ad Creative Pack",    d: "M13 10V3L4 14h7v7l9-11h-7z" },
  { value: "campaign_pack",    label: "Full Campaign Pack",  d: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" },
];

const PLATFORMS = [
  { value: "instagram",      label: "Instagram",       color: "#E1306C" },
  { value: "facebook",       label: "Facebook",        color: "#1877F2" },
  { value: "tiktok",         label: "TikTok",          color: "#000000" },
  { value: "linkedin",       label: "LinkedIn",        color: "#0A66C2" },
  { value: "x",              label: "X / Twitter",     color: "#000000" },
  { value: "youtube_shorts", label: "YouTube Shorts",  color: "#FF0000" },
  { value: "snapchat",       label: "Snapchat",        color: "#FFFC00" },
];

const TONES = ["Professional", "Friendly", "Energetic", "Playful", "Luxurious", "Bold", "Casual", "Inspirational"];

export default function ContentStudioPage() {
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [contentType, setContentType] = useState("full_social_post");
  const [platforms, setPlatforms] = useState<string[]>(["instagram", "facebook"]);
  const [campaignGoal, setCampaignGoal] = useState("");
  const [offer, setOffer] = useState("");
  const [tone, setTone] = useState("Friendly");
  const [audience, setAudience] = useState("");
  const [extraInstructions, setExtraInstructions] = useState("");
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState("");
  const [activeTab, setActiveTab] = useState<"caption" | "platforms" | "reel" | "image">("caption");
  const [approving, setApproving] = useState(false);
  const [socialReady, setSocialReady] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch("/api/social/debug")
      .then((r) => r.json())
      .then((d: {
        meta?: { canPostFacebook?: boolean; canPostInstagram?: boolean };
        x?: { postingReady?: boolean };
        linkedin?: { postingReady?: boolean };
        youtube?: { uploadReady?: boolean };
        tiktok?: { postingReady?: boolean };
        snapchat?: { marketingApiReady?: boolean };
      }) => {
        setSocialReady({
          facebook:       !!d.meta?.canPostFacebook,
          instagram:      !!d.meta?.canPostInstagram,
          x:              !!d.x?.postingReady,
          linkedin:       !!d.linkedin?.postingReady,
          youtube_shorts: !!d.youtube?.uploadReady,
          tiktok:         !!d.tiktok?.postingReady,
          snapchat:       !!d.snapchat?.marketingApiReady,
        });
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    apiFetch<BusinessProfile | null>("/v1/dashboard/business").then((res) => {
      if (res.ok && res.data) {
        setProfile(res.data);
        setTone(res.data.brandTone || "Friendly");
        setAudience(res.data.targetAudience || "");
        setOffer(res.data.mainOffer || "");
      }
      setProfileLoading(false);
    });
  }, []);

  const togglePlatform = (p: string) => {
    setPlatforms((prev) => prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]);
  };

  const handleGenerate = async () => {
    if (!campaignGoal.trim() || !offer.trim()) {
      setError("Please fill in campaign goal and offer/product.");
      return;
    }
    setGenerating(true);
    setError(null);
    setResult(null);

    const res = await apiFetch<GeneratedContent>("/v1/dashboard/content/generate", {
      method: "POST",
      body: { contentType, platforms, campaignGoal, offer, tone, audience, extraInstructions },
    });

    if (res.ok) {
      setResult(res.data);
      setActiveTab("caption");
    } else if (res.status === 400) {
      setError("Please complete your business profile before generating content.");
    } else if (res.status === 403) {
      setError("Content generation limit reached. Upgrade your plan to generate more.");
    } else {
      setError(res.error || "Generation failed. Please try again.");
    }
    setGenerating(false);
  };

  const handleApprove = async () => {
    if (!result) return;
    setApproving(true);
    const res = await apiFetch(`/v1/dashboard/content/${result.id}`, {
      method: "PUT",
      body: { status: "approved" },
    });
    if (res.ok) {
      setSavedMsg("Content approved and moved to library");
      setTimeout(() => setSavedMsg(""), 4000);
    }
    setApproving(false);
  };

  const inputClass = "w-full px-3 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all";
  const inputStyle = { background: "white", border: "1px solid rgba(0,0,0,0.12)", color: "#1A1A1A" };

  if (profileLoading) return (
    <div className="flex items-center justify-center py-24">
      <svg className="w-7 h-7 animate-spin" style={{ color: "#C13A2A" }} fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-black" style={{ color: "#111827" }}>AI Content Studio</h1>
          <p className="text-sm mt-1" style={{ color: "#6B7280" }}>
            Generate AI-powered marketing content for {profile?.businessName || "your business"}
          </p>
        </div>
        {profile && (
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs" style={{ background: "rgba(66,133,199,0.08)", color: "#1D4ED8" }}>
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            Publishing from: WorldDigital.ai socials
          </div>
        )}
      </div>

      {!profile && (
        <div className="rounded-2xl p-6 mb-6 text-center" style={{ background: "white", border: "2px dashed rgba(193,58,42,0.3)" }}>
          <p className="text-sm font-semibold mb-2" style={{ color: "#C13A2A" }}>Business Profile Required</p>
          <p className="text-sm mb-4" style={{ color: "#6B7280" }}>Set up your business profile to start generating content.</p>
          <a href="/dashboard/business" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}>
            Set Up Business Profile →
          </a>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-5">
          {/* Content type */}
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <p className="text-xs font-black mb-3" style={{ color: "#111827" }}>1. CONTENT TYPE</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CONTENT_TYPES.map(({ value, label, d }) => (
                <button
                  key={value}
                  onClick={() => setContentType(value)}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl text-xs font-semibold transition-all"
                  style={{
                    background: contentType === value ? "rgba(193,58,42,0.08)" : "rgba(0,0,0,0.02)",
                    border: `1.5px solid ${contentType === value ? "#C13A2A" : "rgba(0,0,0,0.08)"}`,
                    color: contentType === value ? "#C13A2A" : "#6B7280",
                  }}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
                  </svg>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Platforms */}
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-black" style={{ color: "#111827" }}>2. PLATFORMS</p>
              <div className="flex items-center gap-3 text-xs" style={{ color: "#94A3B8" }}>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" /> Connected</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" /> Setup needed</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map(({ value, label }) => {
                const on = platforms.includes(value);
                const ready = socialReady[value];
                const dotColor = ready ? "#16A34A" : "#F59E0B";
                return (
                  <button
                    key={value}
                    onClick={() => togglePlatform(value)}
                    title={ready ? `${label}: Connected` : `${label}: Setup needed — check Admin › Integrations`}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                    style={{
                      background: on ? "rgba(193,58,42,0.1)" : "rgba(0,0,0,0.04)",
                      border: `1.5px solid ${on ? "#C13A2A" : "rgba(0,0,0,0.1)"}`,
                      color: on ? "#C13A2A" : "#6B7280",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: dotColor }} />
                    <PlatformIcon platform={value} size={16} rounded="rounded-sm" />
                    {on ? "✓ " : ""}{label}
                  </button>
                );
              })}
            </div>
            {Object.keys(socialReady).length > 0 && Object.values(socialReady).some(v => !v) && (
              <p className="mt-2.5 text-xs" style={{ color: "#9CA3AF" }}>
                Amber dot = credentials not fully configured. Posting will show an error for that platform.{" "}
                <a href="/admin/integrations" className="underline" style={{ color: "#4285C7" }}>Fix in Admin → Integrations</a>
              </p>
            )}
          </div>

          {/* Campaign details */}
          <div className="rounded-2xl p-5 space-y-4" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <p className="text-xs font-black" style={{ color: "#111827" }}>3. CAMPAIGN DETAILS</p>
            <div>
              <label className="block text-xs font-bold mb-1.5" style={{ color: "#374151" }}>Campaign Goal <span className="text-red-500">*</span></label>
              <input className={inputClass} style={inputStyle} placeholder="e.g. Drive orders to our new lunch menu" value={campaignGoal} onChange={e => setCampaignGoal(e.target.value)} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5" style={{ color: "#374151" }}>Offer / Product / Service <span className="text-red-500">*</span></label>
              <input className={inputClass} style={inputStyle} placeholder="e.g. Free delivery on orders over $25 this weekend" value={offer} onChange={e => setOffer(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1.5" style={{ color: "#374151" }}>Tone / Style</label>
                <select className={inputClass} style={inputStyle} value={tone} onChange={e => setTone(e.target.value)}>
                  {TONES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5" style={{ color: "#374151" }}>Target Audience</label>
                <input className={inputClass} style={inputStyle} placeholder="Families, millennials…" value={audience} onChange={e => setAudience(e.target.value)} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5" style={{ color: "#374151" }}>Extra Instructions</label>
              <textarea className={inputClass} style={inputStyle} rows={2} placeholder="Mention our loyalty program, avoid using the word 'cheap'..." value={extraInstructions} onChange={e => setExtraInstructions(e.target.value)} />
            </div>
          </div>

          {error && (
            <div className="px-4 py-3 rounded-xl text-sm text-red-700 bg-red-50 border border-red-200">{error}</div>
          )}

          <button
            onClick={handleGenerate}
            disabled={generating || !profile}
            className="w-full py-4 rounded-xl text-sm font-black text-white transition-all hover:opacity-90 disabled:opacity-40 flex items-center justify-center gap-2"
            style={{ background: "linear-gradient(135deg, #4285C7, #C13A2A)", boxShadow: "0 8px 24px rgba(193,58,42,0.28)" }}
          >
            {generating ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating with AI…
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                Generate Content
              </>
            )}
          </button>
        </div>

        <div>
          {!result && !generating && (
            <div className="rounded-2xl h-full min-h-64 flex flex-col items-center justify-center p-8 text-center" style={{ background: "white", border: "2px dashed rgba(0,0,0,0.1)" }}>
              <div className="w-14 h-14 rounded-2xl mb-3 flex items-center justify-center" style={{ background: "rgba(66,133,199,0.08)" }}>
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#4285C7" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <p className="text-sm font-semibold" style={{ color: "#111827" }}>Your generated content will appear here</p>
              <p className="text-xs mt-1" style={{ color: "#9CA3AF" }}>Fill in the form and click Generate</p>
            </div>
          )}

          {generating && (
            <div className="rounded-2xl h-full min-h-64 flex flex-col items-center justify-center p-8 text-center" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
              <svg className="w-8 h-8 animate-spin mb-3" style={{ color: "#C13A2A" }} fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <p className="text-sm font-semibold" style={{ color: "#111827" }}>AI is generating your content…</p>
              <p className="text-xs mt-1" style={{ color: "#9CA3AF" }}>This usually takes 5–15 seconds</p>
            </div>
          )}

          {result && (
            <div className="rounded-2xl overflow-hidden" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
              <div className="px-5 py-4 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold" style={{ color: "#111827" }}>{result.title}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: "#9CA3AF" }}>
                      Promoting: {profile?.businessName} → {result.destinationUrl}
                    </p>
                  </div>
                  {!result.aiAvailable && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full shrink-0" style={{ background: "rgba(245,158,11,0.1)", color: "#D97706" }}>
                      AI not connected — sample content
                    </span>
                  )}
                </div>
              </div>

              <div className="flex border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
                {(["caption", "platforms", "reel", "image"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className="flex-1 py-2.5 text-[11px] font-semibold capitalize transition-all"
                    style={{
                      borderBottom: activeTab === tab ? "2px solid #C13A2A" : "2px solid transparent",
                      color: activeTab === tab ? "#C13A2A" : "#6B7280",
                    }}
                  >
                    {tab === "caption" ? "Captions" : tab === "platforms" ? "By Platform" : tab === "reel" ? "Reel Script" : "Image Prompt"}
                  </button>
                ))}
              </div>

              <div className="p-5 space-y-4 max-h-96 overflow-y-auto">
                {activeTab === "caption" && (
                  <>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: "#9CA3AF" }}>Main Caption</p>
                      <p className="text-sm leading-relaxed p-3 rounded-xl" style={{ background: "#F8FBFE", color: "#374151" }}>{result.caption}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: "#9CA3AF" }}>Short Caption</p>
                      <p className="text-sm p-3 rounded-xl" style={{ background: "#F8FBFE", color: "#374151" }}>{result.shortCaption}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: "#9CA3AF" }}>Hashtags</p>
                      <div className="flex flex-wrap gap-1.5">
                        {result.hashtags.map((h, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-full text-xs" style={{ background: "rgba(66,133,199,0.1)", color: "#1D4ED8" }}>{h}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(193,58,42,0.05)", border: "1px solid rgba(193,58,42,0.15)" }}>
                      <div>
                        <p className="text-[10px] font-bold" style={{ color: "#C13A2A" }}>CTA: {result.cta}</p>
                        <p className="text-[10px]" style={{ color: "#9CA3AF" }}>→ {result.destinationUrl}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: "#9CA3AF" }}>Best Posting Time</p>
                      <p className="text-xs" style={{ color: "#6B7280" }}>{result.suggestedPostingTime}</p>
                    </div>
                  </>
                )}

                {activeTab === "platforms" && (
                  <div className="space-y-3">
                    {Object.entries(result.platformVersions).map(([platform, text]) => (
                      <div key={platform}>
                        <p className="text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: "#9CA3AF" }}>{platform.replace("_", " ")}</p>
                        <p className="text-xs leading-relaxed p-3 rounded-xl whitespace-pre-wrap" style={{ background: "#F8FBFE", color: "#374151" }}>{text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "reel" && (
                  <>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: "#9CA3AF" }}>Reel Script</p>
                      <p className="text-xs leading-relaxed p-3 rounded-xl whitespace-pre-wrap" style={{ background: "#F8FBFE", color: "#374151" }}>{result.reelScript}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: "#9CA3AF" }}>Shot List</p>
                      <ol className="space-y-1.5">
                        {result.shotList.map((shot, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs" style={{ color: "#374151" }}>
                            <span className="font-bold shrink-0" style={{ color: "#C13A2A" }}>{i + 1}.</span>
                            {shot}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </>
                )}

                {activeTab === "image" && (
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: "#9CA3AF" }}>AI Image Prompt</p>
                    <p className="text-xs leading-relaxed p-3 rounded-xl" style={{ background: "#F8FBFE", color: "#374151" }}>{result.imagePrompt}</p>
                    <p className="text-[10px] mt-3" style={{ color: "#9CA3AF" }}>Copy this prompt into DALL-E, Midjourney, or any AI image tool to generate your visual.</p>
                  </div>
                )}
              </div>

              {savedMsg && (
                <div className="mx-5 mb-3 px-3 py-2 rounded-xl text-xs font-medium text-green-800 bg-green-50 border border-green-200">{savedMsg}</div>
              )}
              <div className="px-5 pb-5 flex gap-2">
                <button
                  onClick={handleApprove}
                  disabled={approving}
                  className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
                  style={{ background: "#16A34A" }}
                >
                  {approving ? "Approving…" : "✓ Approve & Save"}
                </button>
                <button
                  onClick={handleGenerate}
                  disabled={generating}
                  className="px-4 py-3 rounded-xl text-sm font-semibold transition-all hover:bg-gray-100"
                  style={{ border: "1px solid rgba(0,0,0,0.12)", color: "#374151" }}
                >
                  Regenerate
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
