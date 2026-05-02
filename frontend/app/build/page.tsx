"use client";

import { useState } from "react";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";

type ServiceItem = {
  id: string;
  name: string;
  price: number;
  category: "Ad Management" | "AI Tools";
  desc: string;
} & (
  | { iconType: "img"; iconSrc: string; contain?: boolean }
  | { iconType: "svg"; iconSvgD: string; iconBg: string; iconStroke: string }
);

const SERVICES: ServiceItem[] = [
  { id: "google-ads",       name: "Google Ads",             price: 350, category: "Ad Management", iconType: "img", iconSrc: "/icons/google.webp",         desc: "Search & Display campaigns with smart AI bidding" },
  { id: "meta-ads",         name: "Meta Ads",               price: 350, category: "Ad Management", iconType: "img", iconSrc: "/icons/meta.png", contain: true, desc: "Facebook & Instagram with AI creative & targeting" },
  { id: "snapchat-ads",     name: "Snapchat Ads",           price: 350, category: "Ad Management", iconType: "img", iconSrc: "/icons/snapchat.jpeg",         desc: "Gen Z-focused Stories and Snap Ad campaigns" },
  { id: "tiktok-ads",       name: "TikTok Ads",             price: 350, category: "Ad Management", iconType: "img", iconSrc: "/icons/tiktok.jpeg",           desc: "Short-form video ads optimized by AI" },
  { id: "linkedin-ads",     name: "LinkedIn Ads",           price: 350, category: "Ad Management", iconType: "img", iconSrc: "/icons/linkedin.png",          desc: "B2B lead generation and professional targeting" },
  { id: "x-ads",            name: "X Ads",                  price: 350, category: "Ad Management", iconType: "img", iconSrc: "/icons/x.png",                 desc: "Real-time trend targeting on X (Twitter)" },
  { id: "auto-seo",         name: "Auto SEO",               price: 99,  category: "AI Tools",      iconType: "svg", iconSvgD: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",                                                                                                                                   iconBg: "rgba(16,185,129,0.12)",  iconStroke: "#10B981", desc: "AI-powered SEO for Google, ChatGPT & AI Search" },
  { id: "ai-content",       name: "AI Content Generation",  price: 149, category: "AI Tools",      iconType: "svg", iconSvgD: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",                                                       iconBg: "rgba(99,102,241,0.12)",  iconStroke: "#6366F1", desc: "Captions, copy and content created on auto-pilot" },
  { id: "image-generator",  name: "AI Image Generator",     price: 79,  category: "AI Tools",      iconType: "svg", iconSvgD: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",               iconBg: "rgba(245,158,11,0.12)",  iconStroke: "#F59E0B", desc: "On-brand visual assets generated automatically" },
  { id: "reels-generator",  name: "Reels Generator",        price: 149, category: "AI Tools",      iconType: "svg", iconSvgD: "M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z",                                                   iconBg: "rgba(239,68,68,0.12)",   iconStroke: "#EF4444", desc: "Short-form video content for all platforms" },
];

const AD_SERVICES = SERVICES.filter((s) => s.category === "Ad Management");
const AI_SERVICES = SERVICES.filter((s) => s.category === "AI Tools");

function ServiceIcon({ svc, size = 44 }: { svc: ServiceItem; size?: number }) {
  if (svc.iconType === "img") {
    const contain = svc.contain;
    return (
      <div
        className="rounded-xl overflow-hidden flex items-center justify-center shrink-0"
        style={{
          width: size,
          height: size,
          background: contain ? "white" : undefined,
          border: contain ? "1px solid rgba(0,0,0,0.06)" : undefined,
        }}
      >
        <Image
          src={svc.iconSrc}
          alt={svc.name}
          width={size}
          height={size}
          className={contain ? "w-[72%] h-[72%] object-contain" : "w-full h-full object-cover"}
          style={{ display: "block" }}
        />
      </div>
    );
  }
  return (
    <div
      className="rounded-xl flex items-center justify-center shrink-0"
      style={{ width: size, height: size, background: svc.iconBg }}
    >
      <svg width={size * 0.5} height={size * 0.5} fill="none" viewBox="0 0 24 24" stroke={svc.iconStroke} strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d={svc.iconSvgD} />
      </svg>
    </div>
  );
}

function ServiceCard({
  svc,
  selected,
  onToggle,
}: {
  svc: ServiceItem;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className="relative w-full text-left rounded-2xl p-5 transition-all duration-200 focus:outline-none"
      style={{
        background: "white",
        border: selected ? "2px solid #C13A2A" : "2px solid rgba(0,0,0,0.07)",
        boxShadow: selected
          ? "0 0 0 4px rgba(193,58,42,0.09), 0 6px 28px rgba(193,58,42,0.13)"
          : "0 2px 12px rgba(0,0,0,0.05)",
        transform: selected ? "scale(1.015)" : "scale(1)",
      }}
    >
      {/* Checkmark */}
      <div
        className="absolute top-3.5 right-3.5 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-200"
        style={{
          background: selected ? "#C13A2A" : "rgba(0,0,0,0.06)",
          transform: selected ? "scale(1)" : "scale(0.7)",
          opacity: selected ? 1 : 0.5,
        }}
      >
        <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 6l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Icon */}
      <div className="mb-4">
        <ServiceIcon svc={svc} size={44} />
      </div>

      {/* Name */}
      <h3 className="font-black text-sm mb-1.5 pr-6" style={{ color: "#111827" }}>
        {svc.name}
      </h3>

      {/* Description */}
      <p className="text-xs leading-relaxed mb-4" style={{ color: "#6B7280" }}>
        {svc.desc}
      </p>

      {/* Price */}
      <p className="flex items-baseline gap-0.5">
        <span className="text-base font-black" style={{ color: selected ? "#C13A2A" : "#111827" }}>
          ${svc.price}
        </span>
        <span className="text-xs font-normal" style={{ color: "#9CA3AF" }}>/mo</span>
      </p>
    </button>
  );
}

function CartItem({ svc, onRemove }: { svc: ServiceItem; onRemove: () => void }) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b last:border-0" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
      <ServiceIcon svc={svc} size={32} />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold truncate" style={{ color: "#111827" }}>{svc.name}</p>
        <p className="text-[11px]" style={{ color: "#9CA3AF" }}>${svc.price}/mo</p>
      </div>
      <button
        onClick={onRemove}
        className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors shrink-0"
        aria-label={`Remove ${svc.name}`}
      >
        <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2 2l8 8M10 2l-8 8" />
        </svg>
      </button>
    </div>
  );
}

function CartPanel({
  selectedServices,
  total,
  onCheckout,
  loading,
  error,
  onToggle,
}: {
  selectedServices: ServiceItem[];
  total: number;
  onCheckout: () => void;
  loading: boolean;
  error: string | null;
  onToggle: (id: string) => void;
}) {
  const empty = selectedServices.length === 0;

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}
    >
      {/* Header */}
      <div className="px-6 py-5 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
        <div className="flex items-center justify-between">
          <h3 className="font-black text-sm" style={{ color: "#111827" }}>Your Stack</h3>
          {selectedServices.length > 0 && (
            <span
              className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
              style={{ background: "#C13A2A" }}
            >
              {selectedServices.length}
            </span>
          )}
        </div>
      </div>

      {/* Items */}
      <div className="px-6 py-4 min-h-[120px]">
        {empty ? (
          <div className="py-6 text-center">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl"
              style={{ background: "rgba(0,0,0,0.04)" }}
            >
              🛒
            </div>
            <p className="text-xs" style={{ color: "#9CA3AF" }}>Select services to build your stack</p>
          </div>
        ) : (
          <div>
            {selectedServices.map((svc) => (
              <CartItem key={svc.id} svc={svc} onRemove={() => onToggle(svc.id)} />
            ))}
          </div>
        )}
      </div>

      {/* Total + CTA */}
      <div className="px-6 pb-6">
        {!empty && (
          <>
            <div className="flex items-center justify-between py-3 mb-4 rounded-xl px-4" style={{ background: "rgba(0,0,0,0.03)" }}>
              <span className="text-xs font-semibold" style={{ color: "#6B7280" }}>Total</span>
              <span className="font-black text-base" style={{ color: "#111827" }}>
                ${total.toLocaleString()}
                <span className="text-xs font-normal ml-0.5" style={{ color: "#9CA3AF" }}>/mo</span>
              </span>
            </div>
          </>
        )}

        {error && (
          <p className="text-[11px] text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2 mb-3">{error}</p>
        )}

        <button
          onClick={onCheckout}
          disabled={empty || loading}
          className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)", boxShadow: empty ? "none" : "0 6px 20px rgba(193,58,42,0.28)" }}
        >
          {loading ? "Loading…" : empty ? "Select services to begin" : `Checkout — $${total}/mo`}
        </button>

        {!empty && (
          <p className="text-[10px] text-center mt-3" style={{ color: "#9CA3AF" }}>
            Billed monthly · Cancel anytime
          </p>
        )}
      </div>
    </div>
  );
}

export default function BuildPage() {
  const { user } = useAuth();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mobileCartOpen, setMobileCartOpen] = useState(false);

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectedServices = SERVICES.filter((s) => selected.has(s.id));
  const total = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const handleCheckout = async () => {
    if (!user) {
      window.location.href = `/signup?next=/build`;
      return;
    }
    if (selected.size === 0) return;
    setLoading(true);
    setError(null);
    const res = await api.stripe.customCheckout(
      selectedServices.map((s) => ({ id: s.id, name: s.name, price: s.price }))
    );
    if (res.ok && res.data.url) {
      window.location.href = res.data.url;
    } else {
      setError(res.error || "Checkout failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        background: "linear-gradient(180deg, #FFE4DC 0%, #FFF5F3 25%, #EEF9FF 70%, #DAEEFF 100%)",
        minHeight: "100vh",
      }}
    >
      {/* Hero */}
      <section className="pt-28 pb-12 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm font-semibold mb-4" style={{ color: "#C13A2A" }}>Custom AI Marketing Stack</p>
          <h1
            className="font-black leading-tight mb-4"
            style={{ fontSize: "clamp(2.25rem, 5.5vw, 3.5rem)", color: "#111827" }}
          >
            Build Your AI Marketing System
          </h1>
          <p className="text-base sm:text-lg leading-relaxed" style={{ color: "#4B5563" }}>
            Pick the channels and tools you need. See your total in real-time. Launch in minutes.
          </p>
        </div>
      </section>

      {/* Builder layout */}
      <section className="pb-32 md:pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 items-start">

            {/* ── LEFT: Service Grid ──────────────────────────────────────────── */}
            <div className="flex-1 min-w-0">

              {/* Ad Management */}
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-5">
                  <p className="text-[11px] font-bold tracking-widest uppercase" style={{ color: "#9CA3AF" }}>
                    Ad Management
                  </p>
                  <div className="flex-1 h-px" style={{ background: "rgba(0,0,0,0.08)" }} />
                  <p className="text-[11px] font-semibold" style={{ color: "#9CA3AF" }}>$350/mo each</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  {AD_SERVICES.map((svc) => (
                    <ServiceCard
                      key={svc.id}
                      svc={svc}
                      selected={selected.has(svc.id)}
                      onToggle={() => toggle(svc.id)}
                    />
                  ))}
                </div>
              </div>

              {/* AI Tools */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <p className="text-[11px] font-bold tracking-widest uppercase" style={{ color: "#9CA3AF" }}>
                    AI Tools
                  </p>
                  <div className="flex-1 h-px" style={{ background: "rgba(0,0,0,0.08)" }} />
                  <p className="text-[11px] font-semibold" style={{ color: "#9CA3AF" }}>From $79/mo</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  {AI_SERVICES.map((svc) => (
                    <ServiceCard
                      key={svc.id}
                      svc={svc}
                      selected={selected.has(svc.id)}
                      onToggle={() => toggle(svc.id)}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* ── RIGHT: Cart (desktop only) ──────────────────────────────────── */}
            <div className="hidden lg:block w-80 shrink-0 sticky top-24">
              <CartPanel
                selectedServices={selectedServices}
                total={total}
                onCheckout={handleCheckout}
                loading={loading}
                error={error}
                onToggle={toggle}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── MOBILE STICKY BOTTOM BAR ──────────────────────────────────────────── */}
      <div
        className="lg:hidden fixed bottom-0 inset-x-0 z-40"
        style={{ background: "white", borderTop: "1px solid rgba(0,0,0,0.09)", boxShadow: "0 -4px 24px rgba(0,0,0,0.10)" }}
      >
        {/* Expandable cart drawer */}
        {mobileCartOpen && selectedServices.length > 0 && (
          <div className="px-4 pt-4 pb-2 max-h-64 overflow-y-auto">
            {selectedServices.map((svc) => (
              <CartItem key={svc.id} svc={svc} onRemove={() => toggle(svc.id)} />
            ))}
          </div>
        )}

        {/* Bottom bar */}
        <div className="flex items-center gap-3 px-4 py-3.5">
          {/* Total / toggle */}
          <button
            className="flex-1 flex items-center gap-2 min-w-0"
            onClick={() => setMobileCartOpen((v) => !v)}
            disabled={selectedServices.length === 0}
          >
            <div className="flex flex-col items-start">
              <p className="text-[10px] font-semibold" style={{ color: "#9CA3AF" }}>
                {selectedServices.length === 0
                  ? "No services selected"
                  : `${selectedServices.length} service${selectedServices.length !== 1 ? "s" : ""} selected`}
              </p>
              <p className="font-black text-base" style={{ color: "#111827" }}>
                ${total.toLocaleString()}<span className="text-xs font-normal text-gray-400">/mo</span>
              </p>
            </div>
            {selectedServices.length > 0 && (
              <svg
                className="w-4 h-4 ml-1 transition-transform"
                style={{ color: "#9CA3AF", transform: mobileCartOpen ? "rotate(180deg)" : "none" }}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
            )}
          </button>

          <button
            onClick={handleCheckout}
            disabled={selectedServices.length === 0 || loading}
            className="px-6 py-3 rounded-xl text-sm font-bold text-white transition-all disabled:opacity-40"
            style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)", boxShadow: selectedServices.length > 0 ? "0 4px 16px rgba(193,58,42,0.30)" : "none" }}
          >
            {loading ? "…" : "Checkout"}
          </button>
        </div>
        {error && (
          <p className="px-4 pb-3 text-[11px] text-red-600">{error}</p>
        )}
      </div>
    </main>
  );
}
