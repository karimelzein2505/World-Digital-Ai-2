"use client";

import Link from "next/link";
import Image from "next/image";
import { CSSProperties } from "react";
import { PlatformIcon } from "@/components/PlatformIcon";
import { DashboardShowcase } from "@/components/home/DashboardShowcase";

type Platform = "snapchat" | "meta" | "instagram" | "facebook" | "google";

type FloatingIcon = {
  platform?: Platform;
  imgSrc?: string;
  size: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  rotate: number;
  opacity: number;
  blur: number;
  animClass: string;
  hideBelow?: "sm" | "md" | "lg";
};

const FLOATING_ICONS: FloatingIcon[] = [
  // ── Foreground (sharp) — visible on mobile ──────────────────────────────
  { platform: "snapchat", size: 64, top: "12%",    left: "8%",    rotate: -10, opacity: 0.85, blur: 0,   animClass: "float-1" },
  { platform: "google",   size: 60, top: "18%",    right: "9%",   rotate: 8,   opacity: 0.85, blur: 0,   animClass: "float-2" },
  { platform: "meta",     size: 56, bottom: "18%", right: "7%",   rotate: -6,  opacity: 0.85, blur: 0,   animClass: "float-3", hideBelow: "sm" },

  // ── Mid-depth (slight blur) — sm+ ───────────────────────────────────────
  { platform: "instagram", size: 50, bottom: "26%", left: "6%",   rotate: 12,  opacity: 0.70, blur: 1,   animClass: "float-4", hideBelow: "sm" },
  { platform: "facebook",  size: 48, top: "44%",    left: "3%",   rotate: -4,  opacity: 0.65, blur: 1.5, animClass: "float-5", hideBelow: "md" },

  // New mid-depth: LinkedIn + YouTube Shorts — sm+ ─────────────────────────
  { imgSrc: "/icons/linkedin.png",       size: 52, top: "34%",    right: "5%",  rotate: 7,   opacity: 0.75, blur: 1,   animClass: "float-3", hideBelow: "sm" },
  { imgSrc: "/icons/youtube-shorts.png", size: 50, bottom: "14%", left: "18%",  rotate: -8,  opacity: 0.70, blur: 1.5, animClass: "float-5", hideBelow: "md" },
  { imgSrc: "/icons/youtube.png",        size: 54, top: "56%",    right: "4%",  rotate: 5,   opacity: 0.70, blur: 1,   animClass: "float-1", hideBelow: "md" },
  { imgSrc: "/icons/instagram.jpeg",     size: 48, top: "9%",     left: "42%",  rotate: -14, opacity: 0.60, blur: 2,   animClass: "float-6", hideBelow: "md" },

  // TikTok — mid-depth sm+ ────────────────────────────────────────────────
  { imgSrc: "/icons/tiktok.jpeg", size: 52, bottom: "42%", left: "5%",   rotate: 6,   opacity: 0.72, blur: 1.5, animClass: "float-2", hideBelow: "sm" },

  // X — mid-depth sm+ ──────────────────────────────────────────────────────
  { imgSrc: "/icons/x.png", size: 48, top: "68%", left: "7%", rotate: -7, opacity: 0.70, blur: 1.5, animClass: "float-4", hideBelow: "sm" },

  // ── Background (deep blur, low opacity) — lg+ ───────────────────────────
  { platform: "meta",      size: 80, top: "8%",     left: "30%",  rotate: 15,  opacity: 0.35, blur: 4,   animClass: "float-6", hideBelow: "lg" },
  { platform: "snapchat",  size: 72, bottom: "10%", right: "32%", rotate: -12, opacity: 0.40, blur: 3.5, animClass: "float-2", hideBelow: "lg" },
  { platform: "instagram", size: 70, top: "42%",    right: "18%", rotate: 18,  opacity: 0.35, blur: 4,   animClass: "float-4", hideBelow: "lg" },

  // New background: LinkedIn + YouTube + TikTok — lg+ ──────────────────────
  { imgSrc: "/icons/linkedin.png",       size: 74, bottom: "32%", left: "27%",  rotate: -9,  opacity: 0.30, blur: 4.5, animClass: "float-5", hideBelow: "lg" },
  { imgSrc: "/icons/youtube.png",        size: 68, top: "60%",    right: "24%", rotate: 11,  opacity: 0.30, blur: 4,   animClass: "float-3", hideBelow: "lg" },
  { imgSrc: "/icons/youtube-shorts.png", size: 64, top: "22%",    left: "18%",  rotate: -6,  opacity: 0.30, blur: 5,   animClass: "float-1", hideBelow: "lg" },
  { imgSrc: "/icons/tiktok.jpeg", size: 70, top: "74%",    right: "30%", rotate: 8,   opacity: 0.28, blur: 4.5, animClass: "float-6", hideBelow: "lg" },
  { imgSrc: "/icons/x.png",       size: 66, top: "48%",    left: "28%",  rotate: -10, opacity: 0.25, blur: 5,   animClass: "float-3", hideBelow: "lg" },
];

const platformChips: Array<{ platform: Platform; label: string; descriptor: string }> = [
  { platform: "snapchat", label: "Snapchat", descriptor: "Gen Z Campaigns" },
  { platform: "meta",     label: "Meta",     descriptor: "Facebook + Instagram" },
  { platform: "google",   label: "Google",   descriptor: "Search & Display" },
];

const hideClass = (b?: "sm" | "md" | "lg") => {
  if (!b) return "";
  if (b === "sm") return "hidden sm:block";
  if (b === "md") return "hidden md:block";
  return "hidden lg:block";
};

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
      {FLOATING_ICONS.map((icon, i) => {
        const style: CSSProperties = {
          top: icon.top,
          bottom: icon.bottom,
          left: icon.left,
          right: icon.right,
          opacity: icon.opacity,
          filter: icon.blur > 0 ? `blur(${icon.blur}px)` : undefined,
          // @ts-expect-error - CSS custom property
          "--rot": `${icon.rotate}deg`,
          transform: `rotate(${icon.rotate}deg)`,
        };
        return (
          <div
            key={`fi-${i}`}
            className={`absolute pointer-events-none float-icon ${icon.animClass} ${hideClass(icon.hideBelow)}`}
            style={style}
            aria-hidden="true"
          >
            <div
              style={{
                borderRadius: 20,
                boxShadow: icon.blur === 0
                  ? "0 12px 32px rgba(15,23,42,0.18), 0 0 24px rgba(66,133,199,0.18)"
                  : "0 8px 24px rgba(15,23,42,0.10)",
                overflow: "hidden",
                width: icon.size,
                height: icon.size,
              }}
            >
              {icon.imgSrc ? (
                <Image
                  src={icon.imgSrc}
                  alt=""
                  width={icon.size}
                  height={icon.size}
                  className="object-cover w-full h-full"
                  style={{ borderRadius: 20 }}
                />
              ) : (
                <PlatformIcon platform={icon.platform!} size={icon.size} rounded="rounded-2xl" />
              )}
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
