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
  imageUrl?: string;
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

type AdGender = "all" | "male" | "female";

interface AdSettings {
  ageMin: number;
  ageMax: number;
  gender: AdGender;
  location: string;
  radiusMiles: number;
  targetingMode: "broad";
  budget: number;
  durationDays: number;
  platforms: string[];
}

interface PlatformAdResult {
  platform: string;
  status: "draft" | "ready" | "running" | "failed";
  campaignId?: string;
  adSetId?: string;
  adId?: string;
  dryRun?: boolean;
  message?: string;
  error?: string;
}

interface AdLaunchResult {
  success: boolean;
  dry_run: boolean;
  summary: { total: number; launched: number; failed: number };
  adSettings: AdSettings;
  results: PlatformAdResult[];
}

const AD_PLATFORMS = [
  { value: "meta",     label: "Meta (Facebook + Instagram)", icon: "/icons/meta.png" },
  { value: "tiktok",  label: "TikTok",                      icon: "/icons/tiktok.jpeg" },
  { value: "snapchat",label: "Snapchat",                    icon: "/icons/snapchat.jpeg" },
];

const AD_STATUS_STYLE: Record<string, { label: string; color: string; bg: string }> = {
  running: { label: "Running",      color: "#16A34A", bg: "rgba(22,163,74,0.1)" },
  draft:   { label: "Draft",        color: "#D97706", bg: "rgba(217,119,6,0.1)" },
  ready:   { label: "Ready",        color: "#4285C7", bg: "rgba(66,133,199,0.1)" },
  failed:  { label: "Failed",       color: "#C13A2A", bg: "rgba(193,58,42,0.08)" },
};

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
  const [imageGenerating, setImageGenerating] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [socialReady, setSocialReady] = useState<Record<string, boolean>>({});
  const [isAd, setIsAd] = useState(false);
  const [adSettings, setAdSettings] = useState<AdSettings>({
    ageMin: 18, ageMax: 65, gender: "all",
    location: "", radiusMiles: 5, targetingMode: "broad",
    budget: 0, durationDays: 7, platforms: ["meta"],
  });
  const [adLaunching, setAdLaunching] = useState(false);
  const [adResult, setAdResult] = useState<AdLaunchResult | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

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
        if (res.data.location) setAdSettings(prev => ({ ...prev, location: res.data!.location }));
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
    setImageError(null);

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

  const handleGenerateImage = async (forceRegenerate = false) => {
    if (!result) return;
    setImageGenerating(true);
    setImageError(null);

    const platform = platforms[0] || "instagram";
    const res = await apiFetch<{ imageUrl: string; cached: boolean; revisedPrompt?: string }>(
      `/v1/dashboard/content/${result.id}/generate-image`,
      { method: "POST", body: { platform, forceRegenerate } }
    );

    if (res.ok && res.data) {
      setResult((prev) => prev ? { ...prev, imageUrl: res.data!.imageUrl } : prev);
    } else if (res.status === 403) {
      setImageError("Image generation limit reached. Purchase an AI Image Pack to generate more.");
    } else {
      setImageError(res.error || "Image generation failed. Please try again.");
    }
    setImageGenerating(false);
  };

  const handleDownloadImage = (imageUrl: string, filename = "worlddigitalai-image.png") => {
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = filename;
    link.click();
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

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // clipboard not available
    }
  };

  const handleLaunchAd = async () => {
    if (!result) return;
    if (!isAd) return;
    if (adSettings.budget <= 0) {
      setError("Please set a daily budget before launching an ad.");
      return;
    }
    setAdLaunching(true);
    setAdResult(null);
    setError(null);

    const res = await apiFetch<AdLaunchResult>("/ads/launch", {
      method: "POST",
      body: {
        campaignName: `${profile?.businessName || "WorldDigital AI"} — ${campaignGoal.slice(0, 40)}`,
        caption: result.caption,
        destinationUrl: result.destinationUrl || profile?.destinationUrl || profile?.websiteUrl || "",
        adSettings,
      },
    });

    if (res.ok) {
      setAdResult(res.data);
      setSavedMsg(res.data.dry_run ? "Ad simulated (dry-run mode)" : "Ad campaign launched!");
      setTimeout(() => setSavedMsg(""), 6000);
    } else {
      setError(res.error || "Ad launch failed. Check your ad settings and try again.");
    }
    setAdLaunching(false);
  };

  function toggleAdPlatform(p: string) {
    setAdSettings(prev => ({
      ...prev,
      platforms: prev.platforms.includes(p)
        ? prev.platforms.filter(x => x !== p)
        : [...prev.platforms, p],
    }));
  }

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

          {/* 4. POST TYPE — organic vs ad */}
          <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.07)" }}>
            <p className="text-xs font-black mb-3" style={{ color: "#111827" }}>4. POST TYPE</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: false, label: "Post Organically", icon: "M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z", desc: "Free — post to followers" },
                { value: true,  label: "Run as Paid Ad",   icon: "M13 10V3L4 14h7v7l9-11h-7z",                                                                                                                                                                                                                                                                                                                       desc: "Reach new audiences" },
              ].map(({ value, label, icon, desc }) => (
                <button
                  key={String(value)}
                  onClick={() => { setIsAd(value); setError(null); }}
                  className="flex items-center gap-3 p-3 rounded-xl text-left transition-all"
                  style={{
                    background: isAd === value ? (value ? "rgba(193,58,42,0.07)" : "rgba(66,133,199,0.07)") : "rgba(0,0,0,0.02)",
                    border: `1.5px solid ${isAd === value ? (value ? "#C13A2A" : "#4285C7") : "rgba(0,0,0,0.08)"}`,
                  }}
                >
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: isAd === value ? (value ? "rgba(193,58,42,0.12)" : "rgba(66,133,199,0.12)") : "rgba(0,0,0,0.04)" }}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}
                      style={{ color: isAd === value ? (value ? "#C13A2A" : "#4285C7") : "#9CA3AF" }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold" style={{ color: isAd === value ? (value ? "#C13A2A" : "#1D4ED8") : "#374151" }}>{label}</p>
                    <p className="text-[10px]" style={{ color: "#9CA3AF" }}>{desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 5. AD SETTINGS (only shown when Run as Ad is selected) */}
          {isAd && (
            <div className="rounded-2xl p-5 space-y-4" style={{ background: "rgba(193,58,42,0.03)", border: "1.5px solid rgba(193,58,42,0.18)" }}>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <p className="text-xs font-black" style={{ color: "#C13A2A" }}>5. AD CAMPAIGN SETTINGS</p>
              </div>

              {/* Platform selection */}
              <div>
                <label className="block text-xs font-bold mb-2" style={{ color: "#374151" }}>Ad Networks</label>
                <div className="flex flex-col gap-1.5">
                  {AD_PLATFORMS.map(({ value, label, icon }) => {
                    const on = adSettings.platforms.includes(value);
                    return (
                      <button
                        key={value}
                        onClick={() => toggleAdPlatform(value)}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all text-left"
                        style={{
                          background: on ? "white" : "rgba(0,0,0,0.02)",
                          border: `1.5px solid ${on ? "#C13A2A" : "rgba(0,0,0,0.08)"}`,
                          color: on ? "#C13A2A" : "#6B7280",
                        }}
                      >
                        <img src={icon} alt={label} width={18} height={18} style={{ objectFit: "contain", borderRadius: 3, flexShrink: 0 }} />
                        <span className="flex-1">{label}</span>
                        {on && <span className="text-green-500">✓</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget + Duration */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1.5" style={{ color: "#374151" }}>
                    Daily Budget (USD) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold" style={{ color: "#94A3B8" }}>$</span>
                    <input
                      type="number" min={1} step={1}
                      className={inputClass} style={{ ...inputStyle, paddingLeft: "1.5rem" }}
                      placeholder="10"
                      value={adSettings.budget || ""}
                      onChange={e => setAdSettings(prev => ({ ...prev, budget: Number(e.target.value) }))}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1.5" style={{ color: "#374151" }}>Duration (days)</label>
                  <select className={inputClass} style={inputStyle}
                    value={adSettings.durationDays}
                    onChange={e => setAdSettings(prev => ({ ...prev, durationDays: Number(e.target.value) }))}>
                    {[1,3,7,14,30].map(d => <option key={d} value={d}>{d} {d === 1 ? "day" : "days"}</option>)}
                  </select>
                </div>
              </div>

              {/* Targeting */}
              <div>
                <label className="block text-xs font-bold mb-1.5" style={{ color: "#374151" }}>Targeting</label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] mb-1" style={{ color: "#94A3B8" }}>Minimum Age</label>
                    <input type="number" min={13} max={65} className={inputClass} style={inputStyle}
                      value={adSettings.ageMin}
                      onChange={e => setAdSettings(prev => ({ ...prev, ageMin: Number(e.target.value) }))} />
                  </div>
                  <div>
                    <label className="block text-[10px] mb-1" style={{ color: "#94A3B8" }}>Gender</label>
                    <select className={inputClass} style={inputStyle}
                      value={adSettings.gender}
                      onChange={e => setAdSettings(prev => ({ ...prev, gender: e.target.value as AdGender }))}>
                      <option value="all">All genders</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] mb-1" style={{ color: "#94A3B8" }}>Location</label>
                    <input className={inputClass} style={inputStyle}
                      placeholder="City, State or Country"
                      value={adSettings.location}
                      onChange={e => setAdSettings(prev => ({ ...prev, location: e.target.value }))} />
                  </div>
                  <div>
                    <label className="block text-[10px] mb-1" style={{ color: "#94A3B8" }}>Radius (miles)</label>
                    <select className={inputClass} style={inputStyle}
                      value={adSettings.radiusMiles}
                      onChange={e => setAdSettings(prev => ({ ...prev, radiusMiles: Number(e.target.value) }))}>
                      {[1,2,5,10,25,50].map(r => <option key={r} value={r}>{r} miles</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Campaign preview chip */}
              <div className="rounded-xl px-3 py-2 text-xs" style={{ background: "rgba(193,58,42,0.06)", color: "#C13A2A" }}>
                <span className="font-bold">Ad Targeting: </span>
                {adSettings.ageMin}+ · {adSettings.gender === "all" ? "All genders" : adSettings.gender} · {adSettings.radiusMiles}mi · Broad ·{" "}
                ${adSettings.budget}/day · {adSettings.durationDays}d · Total ≈ ${adSettings.budget * adSettings.durationDays}
              </div>
            </div>
          )}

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
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {isAd && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-bold" style={{ background: "rgba(193,58,42,0.1)", color: "#C13A2A" }}>
                        ⚡ Paid Ad
                      </span>
                    )}
                    {!result.aiAvailable && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "rgba(245,158,11,0.1)", color: "#D97706" }}>
                        AI not connected — sample content
                      </span>
                    )}
                  </div>
                </div>

                {/* Campaign Preview — shown when Run as Ad is selected */}
                {isAd && (
                  <div className="mt-3 p-3 rounded-xl space-y-1" style={{ background: "rgba(193,58,42,0.04)", border: "1px solid rgba(193,58,42,0.14)" }}>
                    <p className="text-[10px] font-black uppercase tracking-wider mb-1.5" style={{ color: "#C13A2A" }}>Campaign Preview</p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                      {[
                        ["Networks", adSettings.platforms.map(p => p === "meta" ? "Meta (FB+IG)" : p.charAt(0).toUpperCase() + p.slice(1)).join(", ")],
                        ["Targeting", `${adSettings.ageMin}+ · ${adSettings.gender === "all" ? "All" : adSettings.gender} · Broad`],
                        ["Location", `${adSettings.location || "United States"} (${adSettings.radiusMiles}mi)`],
                        ["Budget", `$${adSettings.budget}/day × ${adSettings.durationDays}d = $${adSettings.budget * adSettings.durationDays} total`],
                      ].map(([k, v]) => (
                        <div key={k} className="flex items-baseline gap-1 text-[10px]">
                          <span style={{ color: "#9CA3AF" }}>{k}:</span>
                          <span className="font-semibold" style={{ color: "#374151" }}>{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
                {(["caption", "platforms", "reel", "image"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className="flex-1 py-2.5 text-[11px] font-semibold capitalize transition-all relative"
                    style={{
                      borderBottom: activeTab === tab ? "2px solid #C13A2A" : "2px solid transparent",
                      color: activeTab === tab ? "#C13A2A" : "#6B7280",
                    }}
                  >
                    {tab === "caption" ? "Captions" : tab === "platforms" ? "By Platform" : tab === "reel" ? "Reel Script" : "Image"}
                    {tab === "image" && result?.imageUrl && (
                      <span className="ml-1 w-1.5 h-1.5 rounded-full bg-green-500 inline-block align-middle" />
                    )}
                  </button>
                ))}
              </div>

              <div className="p-5 space-y-4 max-h-96 overflow-y-auto">
                {activeTab === "caption" && (
                  <>
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#9CA3AF" }}>Main Caption</p>
                        <button onClick={() => copyToClipboard(result.caption, "caption")} className="text-[10px] px-2 py-0.5 rounded-lg font-semibold transition-all" style={{ background: copied === "caption" ? "rgba(22,163,74,0.1)" : "rgba(0,0,0,0.05)", color: copied === "caption" ? "#16A34A" : "#6B7280" }}>
                          {copied === "caption" ? "✓ Copied" : "Copy"}
                        </button>
                      </div>
                      <p className="text-sm leading-relaxed p-3 rounded-xl" style={{ background: "#F8FBFE", color: "#374151" }}>{result.caption}</p>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#9CA3AF" }}>Short Caption</p>
                        <button onClick={() => copyToClipboard(result.shortCaption, "shortCaption")} className="text-[10px] px-2 py-0.5 rounded-lg font-semibold transition-all" style={{ background: copied === "shortCaption" ? "rgba(22,163,74,0.1)" : "rgba(0,0,0,0.05)", color: copied === "shortCaption" ? "#16A34A" : "#6B7280" }}>
                          {copied === "shortCaption" ? "✓ Copied" : "Copy"}
                        </button>
                      </div>
                      <p className="text-sm p-3 rounded-xl" style={{ background: "#F8FBFE", color: "#374151" }}>{result.shortCaption}</p>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#9CA3AF" }}>Hashtags</p>
                        <button onClick={() => copyToClipboard(result.hashtags.join(" "), "hashtags")} className="text-[10px] px-2 py-0.5 rounded-lg font-semibold transition-all" style={{ background: copied === "hashtags" ? "rgba(22,163,74,0.1)" : "rgba(0,0,0,0.05)", color: copied === "hashtags" ? "#16A34A" : "#6B7280" }}>
                          {copied === "hashtags" ? "✓ Copied" : "Copy all"}
                        </button>
                      </div>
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
                        <div className="flex items-center justify-between mb-1.5">
                          <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#9CA3AF" }}>{platform.replace("_", " ")}</p>
                          <button onClick={() => copyToClipboard(text, `platform_${platform}`)} className="text-[10px] px-2 py-0.5 rounded-lg font-semibold transition-all" style={{ background: copied === `platform_${platform}` ? "rgba(22,163,74,0.1)" : "rgba(0,0,0,0.05)", color: copied === `platform_${platform}` ? "#16A34A" : "#6B7280" }}>
                            {copied === `platform_${platform}` ? "✓ Copied" : "Copy"}
                          </button>
                        </div>
                        <p className="text-xs leading-relaxed p-3 rounded-xl whitespace-pre-wrap" style={{ background: "#F8FBFE", color: "#374151" }}>{text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "reel" && (
                  <>
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#9CA3AF" }}>Reel Script</p>
                        <button onClick={() => copyToClipboard(result.reelScript, "reelScript")} className="text-[10px] px-2 py-0.5 rounded-lg font-semibold transition-all" style={{ background: copied === "reelScript" ? "rgba(22,163,74,0.1)" : "rgba(0,0,0,0.05)", color: copied === "reelScript" ? "#16A34A" : "#6B7280" }}>
                          {copied === "reelScript" ? "✓ Copied" : "Copy Script"}
                        </button>
                      </div>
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
                  <div className="space-y-4">
                    {/* Generated image */}
                    {result.imageUrl && !imageGenerating && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#9CA3AF" }}>Generated Image</p>
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold" style={{ background: "rgba(22,163,74,0.1)", color: "#16A34A" }}>Generated by WorldDigital.ai</span>
                        </div>
                        <img
                          src={result.imageUrl}
                          alt="AI generated marketing image"
                          className="w-full rounded-xl object-cover"
                          style={{ maxHeight: 320, border: "1px solid rgba(0,0,0,0.08)" }}
                        />
                        <div className="flex gap-2 mt-3">
                          <button
                            onClick={() => handleDownloadImage(result.imageUrl!, `${result.title || "image"}.png`)}
                            className="flex-1 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80"
                            style={{ background: "#16A34A", color: "white" }}
                          >
                            Download PNG
                          </button>
                          <button
                            onClick={() => void handleGenerateImage(true)}
                            disabled={imageGenerating}
                            className="flex-1 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 disabled:opacity-50"
                            style={{ background: "rgba(66,133,199,0.1)", color: "#4285C7", border: "1px solid rgba(66,133,199,0.2)" }}
                          >
                            Regenerate
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Generating state */}
                    {imageGenerating && (
                      <div className="flex flex-col items-center justify-center py-10 gap-3">
                        <svg className="w-8 h-8 animate-spin" style={{ color: "#4285C7" }} fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        <p className="text-sm font-semibold" style={{ color: "#111827" }}>Generating image with DALL-E 3…</p>
                        <p className="text-xs" style={{ color: "#9CA3AF" }}>This takes 10–20 seconds</p>
                      </div>
                    )}

                    {/* Error state */}
                    {imageError && !imageGenerating && (
                      <div className="p-3 rounded-xl text-xs" style={{ background: "#FEF3C7", border: "1px solid #FDE68A", color: "#92400E" }}>
                        <p className="font-bold mb-1">Image generation failed</p>
                        <p>{imageError}</p>
                        <button
                          onClick={() => void handleGenerateImage(false)}
                          className="mt-2 px-3 py-1.5 rounded-lg text-xs font-bold"
                          style={{ background: "#F59E0B", color: "white" }}
                        >
                          Try Again
                        </button>
                      </div>
                    )}

                    {/* No image yet — show generate button */}
                    {!result.imageUrl && !imageGenerating && !imageError && (
                      <div className="flex flex-col items-center gap-3 py-6 text-center">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "rgba(66,133,199,0.08)" }}>
                          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#4285C7" strokeWidth={1.6}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm font-bold" style={{ color: "#111827" }}>Generate your image</p>
                          <p className="text-xs mt-0.5" style={{ color: "#9CA3AF" }}>Uses 1 image credit — generated with DALL-E 3</p>
                        </div>
                        <button
                          onClick={() => void handleGenerateImage(false)}
                          disabled={imageGenerating}
                          className="px-6 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-50"
                          style={{ background: "linear-gradient(135deg, #4285C7, #C13A2A)" }}
                        >
                          Generate Image
                        </button>
                      </div>
                    )}

                    {/* Prompt used — collapsible */}
                    <details className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)" }}>
                      <summary className="px-3 py-2 text-[10px] font-bold cursor-pointer" style={{ color: "#9CA3AF", background: "#F8FBFE" }}>
                        Prompt used ▸
                      </summary>
                      <div className="px-3 pb-3 pt-2">
                        <p className="text-xs leading-relaxed" style={{ color: "#374151" }}>{result.imagePrompt}</p>
                        <button onClick={() => copyToClipboard(result.imagePrompt, "imagePrompt")} className="text-[10px] mt-2 px-2 py-0.5 rounded-lg font-semibold transition-all" style={{ background: copied === "imagePrompt" ? "rgba(22,163,74,0.1)" : "rgba(0,0,0,0.05)", color: copied === "imagePrompt" ? "#16A34A" : "#6B7280" }}>
                          {copied === "imagePrompt" ? "✓ Copied" : "Copy Prompt"}
                        </button>
                      </div>
                    </details>
                  </div>
                )}
              </div>

              {savedMsg && (
                <div className="mx-5 mb-3 px-3 py-2 rounded-xl text-xs font-medium text-green-800 bg-green-50 border border-green-200">{savedMsg}</div>
              )}

              {/* Ad launch result */}
              {adResult && (
                <div className="mx-5 mb-3 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(193,58,42,0.2)" }}>
                  <div className="px-4 py-2.5 flex items-center justify-between" style={{ background: "rgba(193,58,42,0.06)" }}>
                    <p className="text-xs font-black" style={{ color: "#C13A2A" }}>
                      {adResult.dry_run ? "🧪 Dry Run Complete" : "⚡ Ad Campaign Launched"}
                    </p>
                    <span className="text-[10px]" style={{ color: "#94A3B8" }}>
                      {adResult.summary.launched}/{adResult.summary.total} platforms launched
                    </span>
                  </div>
                  <div className="divide-y" style={{ divideColor: "rgba(0,0,0,0.05)" }}>
                    {adResult.results.map((r) => {
                      const s = AD_STATUS_STYLE[r.status] ?? AD_STATUS_STYLE.draft;
                      return (
                        <div key={r.platform} className="px-4 py-2 flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="text-xs font-semibold capitalize" style={{ color: "#374151" }}>{r.platform}</span>
                            {r.dryRun && <span className="ml-1 text-[10px]" style={{ color: "#9CA3AF" }}>(simulated)</span>}
                            {(r.message || r.error) && (
                              <p className="text-[10px] mt-0.5 truncate" style={{ color: r.error && !r.dryRun ? "#DC2626" : "#9CA3AF" }}>
                                {r.error && !r.dryRun ? r.error : r.message}
                              </p>
                            )}
                            {r.campaignId && !r.dryRun && (
                              <p className="text-[10px] font-mono mt-0.5" style={{ color: "#9CA3AF" }}>Campaign: {r.campaignId}</p>
                            )}
                          </div>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0" style={{ background: s.bg, color: s.color }}>
                            {s.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="px-5 pb-5 flex gap-2">
                {isAd ? (
                  <button
                    onClick={handleLaunchAd}
                    disabled={adLaunching || !result}
                    className="flex-1 py-3 rounded-xl text-sm font-black text-white transition-all hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
                    style={{ background: "linear-gradient(135deg, #C13A2A, #7C3AED)", boxShadow: "0 6px 20px rgba(193,58,42,0.3)" }}
                  >
                    {adLaunching ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Launching ad…
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        Launch Ad Campaign
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={handleApprove}
                    disabled={approving}
                    className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ background: "#16A34A" }}
                  >
                    {approving ? "Approving…" : "✓ Approve & Save"}
                  </button>
                )}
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
