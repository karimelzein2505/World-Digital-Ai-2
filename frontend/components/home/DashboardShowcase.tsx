"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { PlatformIcon } from "@/components/PlatformIcon";

/* ── Dashboard data ─────────────────────────────────────────────────────────── */
const DASHBOARDS = [
  {
    id: "snapchat",
    title: "Snapchat Analytics Dashboard",
    platformLabel: "Snapchat Ads",
    platform: "snapchat" as const,
    image: "/dashboards/snapchat-dashboard-v2.jpeg",
    accent: "#FFCA28",
    accentSoft: "#FFFBEA",
    textOnAccent: "#111827",
  },
  {
    id: "meta",
    title: "Meta Analytics Dashboard",
    platformLabel: "Meta Ads",
    platform: "meta" as const,
    image: "/dashboards/meta-dashboard-v2.jpeg",
    accent: "#0866FF",
    accentSoft: "#EEF4FF",
    textOnAccent: "#ffffff",
  },
  {
    id: "google",
    title: "Google Analytics Dashboard",
    platformLabel: "Google Ads",
    platform: "google" as const,
    image: "/dashboards/google-dashboard-v2.jpeg",
    accent: "#4285F4",
    accentSoft: "#EEF4FF",
    textOnAccent: "#ffffff",
  },
  {
    id: "combined",
    title: "Combined Analytics Dashboard",
    platformLabel: "All Platforms",
    platform: "combined" as "snapchat" | "meta" | "google" | "combined",
    image: "/dashboards/combined-dashboard-v2.jpeg",
    accent: "#1D7FE8",
    accentSoft: "#EEF6FF",
    textOnAccent: "#ffffff",
  },
] as const;

const INTERVAL = 4500;

/* ── Combined icon ──────────────────────────────────────────────────────────── */
function CombinedPlatformIcon({ size = 32 }: { size?: number }) {
  const s = Math.round(size * 0.55);
  return (
    <div
      className="relative shrink-0 flex items-center justify-center rounded-xl overflow-hidden"
      style={{ width: size, height: size, minWidth: size, background: "linear-gradient(135deg,#1D7FE8,#C93434)" }}
    >
      <div className="flex items-center -space-x-1.5" style={{ transform: "scale(0.72)" }}>
        {(["google", "meta", "snapchat"] as const).map((p, i) => (
          <div
            key={p}
            className="rounded-full border border-white overflow-hidden shrink-0"
            style={{ width: s, height: s, minWidth: s, zIndex: 3 - i, position: "relative" }}
          >
            <PlatformIcon platform={p} size={s} rounded="rounded-none" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Main component ─────────────────────────────────────────────────────────── */
export function DashboardShowcase() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pauseRef = useRef(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, []);

  const goTo = useCallback(
    (idx: number, fromDot = false) => {
      if (idx === active) return;
      if (fromDot) {
        pauseRef.current = true;
        setTimeout(() => { pauseRef.current = false; }, 6000);
      }
      if (reduced) {
        setActive(idx);
        return;
      }
      setVisible(false);
      setTimeout(() => {
        setActive(idx);
        setVisible(true);
      }, 280);
    },
    [active, reduced]
  );

  useEffect(() => {
    const schedule = () => {
      timerRef.current = setTimeout(() => {
        if (!pauseRef.current) {
          goTo((active + 1) % DASHBOARDS.length);
        }
        schedule();
      }, INTERVAL);
    };
    schedule();
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [active, goTo]);

  const current = DASHBOARDS[active];

  return (
    <div className="w-full flex flex-col items-center" role="region" aria-label="Analytics Dashboard Showcase">
      {/* ── Card frame ────────────────────────────────────────────────────── */}
      <div
        className="relative w-full max-w-[560px] rounded-2xl sm:rounded-3xl overflow-hidden"
        style={{
          background: "white",
          boxShadow:
            "0 4px 48px rgba(15,23,42,0.14), 0 0 0 1px rgba(15,23,42,0.05)",
        }}
      >
        {/* Accent bar */}
        <div
          className="h-1 w-full"
          style={{
            background: `linear-gradient(to right, ${current.accent}, ${current.accent}80)`,
            transition: reduced ? "none" : "background 0.4s ease",
          }}
        />

        {/* Header row */}
        <div
          className="flex items-center justify-between px-4 sm:px-5 py-3"
          style={{ borderBottom: "1px solid #F0F4F8" }}
        >
          <div className="flex items-center gap-2.5">
            {current.platform === "combined" ? (
              <CombinedPlatformIcon size={30} />
            ) : (
              <PlatformIcon platform={current.platform} size={30} rounded="rounded-lg" />
            )}
            <div>
              <p className="text-xs font-bold text-gray-900 leading-tight">{current.title}</p>
              <p className="text-[10px] text-gray-400">{current.platformLabel}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className={`w-2 h-2 rounded-full bg-green-400 ${reduced ? "" : "animate-pulse"}`}
            />
            <span className="text-[10px] font-semibold text-green-600 hidden sm:block">Live</span>
          </div>
        </div>

        {/* Dashboard image */}
        <div
          className="relative w-full overflow-hidden"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(6px)",
            transition: reduced
              ? "none"
              : "opacity 0.28s ease, transform 0.28s ease",
          }}
        >
          <Image
            src={current.image}
            alt={`${current.title} — live analytics view`}
            width={1080}
            height={720}
            className="w-full h-auto"
            style={{ objectFit: "contain", display: "block" }}
            priority={active === 0}
          />
        </div>

        {/* Footer strip */}
        <div
          className="flex items-center justify-between px-4 sm:px-5 py-2.5"
          style={{ background: "#F7FAFC", borderTop: "1px solid #E5EAF2" }}
        >
          <span className="text-[10px] font-semibold text-gray-400">{current.platformLabel} Dashboard</span>
          {/* Platform dot tabs */}
          <div className="flex items-center gap-1" role="tablist" aria-label="Dashboard navigation">
            {DASHBOARDS.map((d, i) => (
              <button
                key={d.id}
                role="tab"
                aria-selected={i === active}
                aria-label={`Show ${d.title}`}
                onClick={() => goTo(i, true)}
                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 rounded-full"
                style={{ WebkitTapHighlightColor: "transparent" }}
              >
                <span
                  className="block rounded-full"
                  style={{
                    height: 5,
                    width: i === active ? 22 : 5,
                    background: i === active ? current.accent : "#CBD5E1",
                    transition: reduced
                      ? "none"
                      : "width 0.35s cubic-bezier(0.4,0,0.2,1), background 0.35s ease",
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Label below card */}
      <p
        className="mt-3 text-xs sm:text-sm font-semibold text-gray-500 text-center"
        style={{
          opacity: visible ? 1 : 0,
          transition: reduced ? "none" : "opacity 0.28s ease",
        }}
      >
        {current.title}
      </p>
    </div>
  );
}
