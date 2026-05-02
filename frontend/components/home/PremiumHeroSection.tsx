"use client";

import Link from "next/link";
import Image from "next/image";
import { CSSProperties } from "react";
import { PlatformIcon } from "@/components/PlatformIcon";
import { DashboardShowcase } from "@/components/home/DashboardShowcase";
import LiveActivityFeed from "@/components/marketing/LiveActivityFeed";

type Platform = "snapchat" | "meta" | "instagram" | "facebook" | "google";

type FIcon = {
  src: string;
  size: number;
  top: string;
  left?: string;
  right?: string;
  rotate: number;
  opacity: number;
  blur: number;
  animClass: string;
  hide?: "md" | "lg";      // only hide on very small screens if truly needed
  contain?: boolean;        // object-contain + white bg (Meta, Google)
  imgScale?: number;        // zoom the image to crop edge whitespace (Snapchat)
};

// ── 10 platform icons, all visible sm+, foreground 4 visible everywhere ───────
const ICONS: FIcon[] = [

  // ── FOREGROUND — sharp, no blur, always visible ──────────────────────────
  {
    src: "/icons/snapchat.jpeg", size: 60,
    top: "7%",  left: "3%",
    rotate: -10, opacity: 0.92, blur: 0, animClass: "float-1",
    imgScale: 1.28,           // crops the grey/white border in the JPEG
  },
  {
    src: "/icons/google.webp", size: 58,
    top: "9%",  right: "4%",
    rotate: 8,  opacity: 0.90, blur: 0, animClass: "float-2",
    contain: true,
  },
  {
    src: "/icons/tiktok.jpeg", size: 54,
    top: "70%", left: "3%",
    rotate: 7,  opacity: 0.88, blur: 0, animClass: "float-3",
    imgScale: 1.15,
  },
  {
    src: "/icons/x.png", size: 52,
    top: "68%", right: "4%",
    rotate: -6, opacity: 0.85, blur: 0, animClass: "float-4",
  },

  // ── MID-DEPTH — slight blur, always visible ───────────────────────────────
  {
    src: "/icons/linkedin.png", size: 50,
    top: "42%", right: "3%",
    rotate: 9,  opacity: 0.78, blur: 1.5, animClass: "float-5",
  },
  {
    src: "/icons/instagram.jpeg", size: 50,
    top: "40%", left: "3%",
    rotate: -12, opacity: 0.75, blur: 1.5, animClass: "float-6",
    imgScale: 1.1,
  },
  {
    src: "/icons/facebook.jpeg", size: 46,
    top: "24%", left: "4%",
    rotate: 6,  opacity: 0.70, blur: 2, animClass: "float-2",
    imgScale: 1.1,
  },
  {
    src: "/icons/youtube.png", size: 50,
    top: "58%", right: "3%",
    rotate: 5,  opacity: 0.75, blur: 1.5, animClass: "float-1",
  },

  // ── MID-DEPTH — hide on small mobile only (md+) ───────────────────────────
  {
    src: "/icons/meta.png", size: 46,
    top: "7%",  left: "38%",
    rotate: -14, opacity: 0.65, blur: 2.5, animClass: "float-3",
    hide: "md", contain: true,
  },
  {
    src: "/icons/youtube-shorts.png", size: 48,
    top: "80%", left: "20%",
    rotate: -8,  opacity: 0.72, blur: 2, animClass: "float-4",
    hide: "md",
  },
  {
    src: "/icons/facebook.jpeg", size: 44,
    top: "25%", right: "4%",
    rotate: -5,  opacity: 0.65, blur: 2, animClass: "float-5",
    hide: "md", imgScale: 1.1,
  },

  // ── BACKGROUND — heavy blur, large, lg+ only ──────────────────────────────
  {
    src: "/icons/meta.png", size: 80,
    top: "6%",  left: "26%",
    rotate: 16,  opacity: 0.28, blur: 5, animClass: "float-6",
    hide: "lg", contain: true,
  },
  {
    src: "/icons/snapchat.jpeg", size: 74,
    top: "82%", right: "26%",
    rotate: -13, opacity: 0.30, blur: 4.5, animClass: "float-2",
    hide: "lg", imgScale: 1.28,
  },
  {
    src: "/icons/youtube.png", size: 70,
    top: "64%", right: "20%",
    rotate: 11,  opacity: 0.25, blur: 5, animClass: "float-5",
    hide: "lg",
  },
  {
    src: "/icons/tiktok.jpeg", size: 68,
    top: "74%", left: "23%",
    rotate: 9,   opacity: 0.25, blur: 5.5, animClass: "float-3",
    hide: "lg", imgScale: 1.15,
  },
  {
    src: "/icons/x.png", size: 64,
    top: "46%", left: "25%",
    rotate: -11, opacity: 0.20, blur: 6, animClass: "float-4",
    hide: "lg",
  },
  {
    src: "/icons/linkedin.png", size: 72,
    top: "50%", right: "18%",
    rotate: -7,  opacity: 0.22, blur: 5.5, animClass: "float-1",
    hide: "lg",
  },
];

const hideClass = (h?: "md" | "lg") => {
  if (!h) return "";
  if (h === "md") return "hidden md:block";
  return "hidden lg:block";
};

const platformChips: Array<{ platform: Platform; label: string; descriptor: string }> = [
  { platform: "snapchat", label: "Snapchat",  descriptor: "Gen Z Campaigns" },
  { platform: "meta",     label: "Meta",      descriptor: "Facebook + Instagram" },
  { platform: "google",   label: "Google",    descriptor: "Search & Display" },
];

export function PremiumHeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #A8DAFF 0%, #C8EEFF 20%, #EEF9FF 45%, #FFF0EA 75%, #FFD9CC 100%)",
        minHeight: "100svh",
        paddingTop: 80,
      }}
    >
      {/* ── Decorative blur blobs ────────────────────────────────────────── */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "-10%", right: "-10%", width: 380, height: 380, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(193,58,42,0.18) 0%, transparent 65%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "-15%", left: "-10%", width: 420, height: 420, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(66,133,199,0.22) 0%, transparent 65%)",
          filter: "blur(50px)",
        }}
      />

      {/* ── Floating platform icons ─────────────────────────────────────── */}
      {ICONS.map((icon, i) => {
        const outerStyle: CSSProperties = {
          position: "absolute",
          top: icon.top,
          left: icon.left,
          right: icon.right,
          opacity: icon.opacity,
          filter: icon.blur > 0 ? `blur(${icon.blur}px)` : undefined,
          pointerEvents: "none",
          zIndex: 1,
        };

        const innerStyle: CSSProperties = {
          width: icon.size,
          height: icon.size,
          borderRadius: 18,
          overflow: "hidden",
          transform: `rotate(${icon.rotate}deg)`,
          boxShadow: icon.blur === 0
            ? "0 10px 30px rgba(15,23,42,0.20), 0 0 0 1px rgba(255,255,255,0.25)"
            : "0 4px 16px rgba(15,23,42,0.08)",
          background: icon.contain ? "#ffffff" : undefined,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        };

        return (
          <div
            key={`fi-${i}`}
            className={`float-icon ${icon.animClass} ${hideClass(icon.hide)}`}
            style={outerStyle}
            aria-hidden="true"
          >
            <div style={innerStyle}>
              <Image
                src={icon.src}
                alt=""
                width={icon.size}
                height={icon.size}
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: icon.contain ? "contain" : "cover",
                  // scale to crop white/grey image borders (e.g. Snapchat, Facebook JPEGs)
                  transform: icon.imgScale ? `scale(${icon.imgScale})` : undefined,
                }}
              />
            </div>
          </div>
        );
      })}

      {/* ── Hero text ──────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-16 pb-10 text-center">
        <p
          className="text-sm font-semibold mb-5 tracking-wide"
          style={{ color: "#C13A2A" }}
        >
          Transform Your Business with AI-Driven Marketing
        </p>

        <h1
          className="font-black leading-tight mb-7"
          style={{
            fontSize: "clamp(2.2rem, 5.5vw, 3.75rem)",
            color: "#111827",
            letterSpacing: "-0.02em",
          }}
        >
          Effortless Campaigns, Stunning Content, and Real Results All In One Platform
        </h1>

        <p
          className="text-base sm:text-lg leading-relaxed mb-8 mx-auto"
          style={{ color: "#374151", maxWidth: 600 }}
        >
          Boost your brand in just 5 simple steps. Provide your logo, business category,
          subcategory, website URL, and physical location, and our AI-driven platform will
          craft and launch tailored marketing campaigns. Relax and watch your business grow
          effortlessly.
        </p>

        {/* Platform chips */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-9">
          {platformChips.map(({ platform, label, descriptor }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full"
              style={{
                background: "rgba(255,255,255,0.85)",
                border: "1px solid rgba(255,255,255,0.95)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              <PlatformIcon platform={platform} size={26} rounded="rounded-full" />
              <div className="text-left leading-tight">
                <p className="text-[11px] font-bold" style={{ color: "#111827" }}>{label}</p>
                <p className="text-[9px] font-medium" style={{ color: "#6B7280" }}>{descriptor}</p>
              </div>
            </div>
          ))}
          <div
            className="flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full"
            style={{
              background: "rgba(255,255,255,0.85)",
              border: "1px solid rgba(255,255,255,0.95)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            }}
          >
            <div className="flex -space-x-2">
              {(["google", "meta", "snapchat"] as const).map((p) => (
                <div key={p} className="rounded-full overflow-hidden border-2 border-white" style={{ width: 22, height: 22 }}>
                  <PlatformIcon platform={p} size={18} rounded="rounded-none" />
                </div>
              ))}
            </div>
            <div className="text-left leading-tight">
              <p className="text-[11px] font-bold" style={{ color: "#111827" }}>Omnichannel</p>
              <p className="text-[9px] font-medium" style={{ color: "#6B7280" }}>All Platforms Unified</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <Link
          href="/subscribe"
          className="inline-flex items-center justify-center px-10 py-4 rounded-full text-base font-bold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 active:scale-[0.98]"
          style={{
            background: "#C13A2A",
            boxShadow: "0 8px 28px rgba(193,58,42,0.35)",
          }}
        >
          Subscribe Now
        </Link>

        {/* Live Activity Feed */}
        <div className="flex justify-center mt-6">
          <LiveActivityFeed />
        </div>
      </div>

      {/* ── Dashboard carousel ─────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 pb-16">
        <DashboardShowcase />
      </div>
    </section>
  );
}
