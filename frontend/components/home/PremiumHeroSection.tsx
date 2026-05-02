"use client";

import Link from "next/link";
import Image from "next/image";
import { CSSProperties } from "react";
import { PlatformIcon } from "@/components/PlatformIcon";
import { DashboardShowcase } from "@/components/home/DashboardShowcase";

type Platform = "snapchat" | "meta" | "instagram" | "facebook" | "google";

// ── Icon definitions ─────────────────────────────────────────────────────────
// outer: absolute position + opacity + blur + float animation
// inner: static rotation + shadow + overflow clip
// This separation fixes the CSS transform conflict between animation and rotate.

type FIcon = {
  src: string;
  size: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  rotate: number;
  opacity: number;
  blur: number;
  animClass: string;
  hide?: "sm" | "md" | "lg";   // hidden below this breakpoint
  contain?: boolean;            // use object-contain + white bg (Meta, Google)
};

const ICONS: FIcon[] = [
  // ── Foreground – sharp, always visible ──────────────────────────────────
  { src: "/icons/snapchat.jpeg",  size: 64, top:    "9%",  left:   "5%",  rotate: -10, opacity: 0.90, blur: 0,   animClass: "float-1" },
  { src: "/icons/google.webp",    size: 60, top:    "11%", right:  "6%",  rotate:   8, opacity: 0.90, blur: 0,   animClass: "float-2", contain: true },
  { src: "/icons/tiktok.jpeg",    size: 56, bottom: "20%", left:   "5%",  rotate:   7, opacity: 0.88, blur: 0,   animClass: "float-3" },
  { src: "/icons/x.png",          size: 54, bottom: "18%", right:  "5%",  rotate:  -6, opacity: 0.85, blur: 0,   animClass: "float-4" },

  // ── Mid-depth – sm+ ─────────────────────────────────────────────────────
  { src: "/icons/linkedin.png",         size: 52, top:    "40%", right:  "5%",  rotate:   7,  opacity: 0.75, blur: 1,   animClass: "float-5", hide: "sm" },
  { src: "/icons/instagram.jpeg",       size: 50, top:    "38%", left:   "4%",  rotate: -12,  opacity: 0.72, blur: 1,   animClass: "float-6", hide: "sm" },
  { src: "/icons/facebook.jpeg",        size: 48, top:    "22%", left:   "7%",  rotate:   5,  opacity: 0.68, blur: 1.5, animClass: "float-2", hide: "sm" },
  { src: "/icons/youtube.png",          size: 52, top:    "58%", right:  "5%",  rotate:   4,  opacity: 0.72, blur: 1,   animClass: "float-1", hide: "sm" },

  // ── Mid-depth – md+ ─────────────────────────────────────────────────────
  { src: "/icons/meta.png",             size: 48, top:    "8%",  left:  "41%",  rotate: -14,  opacity: 0.62, blur: 2,   animClass: "float-3", hide: "md", contain: true },
  { src: "/icons/youtube-shorts.png",   size: 50, bottom: "14%", left:  "18%",  rotate:  -8,  opacity: 0.70, blur: 1.5, animClass: "float-4", hide: "md" },
  { src: "/icons/instagram.jpeg",       size: 46, top:    "10%", left:  "23%",  rotate:   9,  opacity: 0.58, blur: 2,   animClass: "float-6", hide: "md" },

  // ── Background – deep blur, large, lg+ ──────────────────────────────────
  { src: "/icons/meta.png",             size: 80, top:    "7%",  left:  "28%",  rotate:  16,  opacity: 0.32, blur: 5,   animClass: "float-6", hide: "lg", contain: true },
  { src: "/icons/snapchat.jpeg",        size: 74, bottom:  "8%", right: "28%",  rotate: -13,  opacity: 0.35, blur: 4,   animClass: "float-2", hide: "lg" },
  { src: "/icons/youtube.png",          size: 70, top:    "62%", right: "22%",  rotate:  11,  opacity: 0.28, blur: 4.5, animClass: "float-5", hide: "lg" },
  { src: "/icons/tiktok.jpeg",          size: 68, top:    "72%", left:  "24%",  rotate:   9,  opacity: 0.28, blur: 5,   animClass: "float-3", hide: "lg" },
  { src: "/icons/x.png",               size: 64, top:    "45%", left:  "26%",  rotate: -11,  opacity: 0.22, blur: 5.5, animClass: "float-4", hide: "lg" },
  { src: "/icons/linkedin.png",         size: 72, bottom: "30%", left:  "22%",  rotate:  -8,  opacity: 0.28, blur: 4.5, animClass: "float-1", hide: "lg" },
];

const hideClass = (h?: "sm" | "md" | "lg") => {
  if (!h) return "";
  if (h === "sm") return "hidden sm:block";
  if (h === "md") return "hidden md:block";
  return "hidden lg:block";
};

const platformChips: Array<{ platform: Platform; label: string; descriptor: string }> = [
  { platform: "snapchat", label: "Snapchat", descriptor: "Gen Z Campaigns" },
  { platform: "meta",     label: "Meta",     descriptor: "Facebook + Instagram" },
  { platform: "google",   label: "Google",   descriptor: "Search & Display" },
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
      {/* ── Decorative blur blobs ─────────────────────────────────────────── */}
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
      <div
        className="absolute pointer-events-none hidden md:block"
        style={{
          top: "30%", left: "45%", width: 280, height: 280, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 70%)",
          filter: "blur(40px)", transform: "translate(-50%, -50%)",
        }}
      />

      {/* ── Floating platform icons ──────────────────────────────────────── */}
      {ICONS.map((icon, i) => {
        const outerStyle: CSSProperties = {
          position: "absolute",
          top: icon.top,
          bottom: icon.bottom,
          left: icon.left,
          right: icon.right,
          opacity: icon.opacity,
          filter: icon.blur > 0 ? `blur(${icon.blur}px)` : undefined,
          pointerEvents: "none",
        };

        const innerStyle: CSSProperties = {
          width: icon.size,
          height: icon.size,
          borderRadius: 20,
          overflow: "hidden",
          transform: `rotate(${icon.rotate}deg)`,
          boxShadow: icon.blur === 0
            ? "0 12px 32px rgba(15,23,42,0.18), 0 0 0 1px rgba(255,255,255,0.3)"
            : "0 6px 20px rgba(15,23,42,0.10)",
          background: icon.contain ? "white" : undefined,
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
                className={
                  icon.contain
                    ? "w-[72%] h-[72%] object-contain"
                    : "w-full h-full object-cover"
                }
                style={{ display: "block" }}
              />
            </div>
          </div>
        );
      })}

      {/* ── Hero text ─────────────────────────────────────────────────────── */}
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

        {/* Platform descriptor chips */}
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
          {/* Omnichannel chip */}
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
      </div>

      {/* ── Dashboard carousel ────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 pb-16">
        <DashboardShowcase />
      </div>
    </section>
  );
}
