"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { PlatformIcon } from "@/components/PlatformIcon";

/* ── Types ─────────────────────────────────────────────────────────────────── */
interface Metric {
  label: string;
  value: string;
  change: string;
  positive: boolean;
}

interface Dashboard {
  id: string;
  title: string;
  subtitle: string;
  platform: "snapchat" | "meta" | "google" | "combined";
  accent: string;
  accentSoft: string;
  textOnAccent: string;
  metrics: Metric[];
  bars: number[];
  barColor: string | string[];
  chartTitle: string;
  kpi: { label: string; value: string };
  platformLabel: string;
}

/* ── Data ───────────────────────────────────────────────────────────────────── */
const DASHBOARDS: Dashboard[] = [
  {
    id: "snapchat",
    title: "Snapchat Analytics",
    subtitle: "Stories & Snap Ads Performance",
    platform: "snapchat",
    accent: "#FFCA28",
    accentSoft: "#FFFBEA",
    textOnAccent: "#111827",
    metrics: [
      { label: "Impressions", value: "87.4K", change: "+31%", positive: true },
      { label: "Swipe-Ups",   value: "2,841", change: "+24%", positive: true },
      { label: "CTR",         value: "4.1%",  change: "+0.9 pts", positive: true },
      { label: "Spend",       value: "$1,240", change: "On budget", positive: true },
    ],
    bars: [45, 60, 52, 78, 65, 90, 82, 95, 71, 88, 76, 92],
    barColor: "#FFCA28",
    chartTitle: "Story Views — Last 30 Days",
    kpi: { label: "Total Reach", value: "143K" },
    platformLabel: "Snapchat Ads",
  },
  {
    id: "meta",
    title: "Meta Analytics",
    subtitle: "Facebook & Instagram Campaigns",
    platform: "meta",
    accent: "#0866FF",
    accentSoft: "#EEF4FF",
    textOnAccent: "#ffffff",
    metrics: [
      { label: "Reach",  value: "124.8K", change: "+22%",    positive: true },
      { label: "Clicks", value: "4,231",  change: "+17%",    positive: true },
      { label: "CTR",    value: "3.39%",  change: "+0.8 pts", positive: true },
      { label: "ROAS",   value: "4.2×",   change: "+0.6×",   positive: true },
    ],
    bars: [38, 52, 44, 68, 57, 83, 72, 88, 63, 79, 91, 75],
    barColor: "#0866FF",
    chartTitle: "Reach Over Time — Last 30 Days",
    kpi: { label: "Avg. ROAS", value: "4.2×" },
    platformLabel: "Meta Ads",
  },
  {
    id: "google",
    title: "Google Analytics",
    subtitle: "Search & Display Campaigns",
    platform: "google",
    accent: "#4285F4",
    accentSoft: "#EEF4FF",
    textOnAccent: "#ffffff",
    metrics: [
      { label: "Impressions",  value: "312K",  change: "+18%",    positive: true },
      { label: "Clicks",       value: "8,940", change: "+21%",    positive: true },
      { label: "Avg CPC",      value: "$0.62", change: "-14%",    positive: true },
      { label: "Conv. Rate",   value: "5.8%",  change: "+1.2 pts", positive: true },
    ],
    bars: [55, 70, 61, 82, 74, 91, 85, 96, 79, 92, 87, 98],
    barColor: "#4285F4",
    chartTitle: "Search Impressions — Last 30 Days",
    kpi: { label: "Conversions", value: "518" },
    platformLabel: "Google Ads",
  },
  {
    id: "combined",
    title: "Omnichannel Analytics",
    subtitle: "Combined Platform Performance",
    platform: "combined",
    accent: "#1D7FE8",
    accentSoft: "#EEF6FF",
    textOnAccent: "#ffffff",
    metrics: [
      { label: "Total Reach",   value: "524K",  change: "+26%",    positive: true },
      { label: "Total Clicks",  value: "15.2K", change: "+19%",    positive: true },
      { label: "Blended CTR",   value: "4.1%",  change: "+1.1 pts", positive: true },
      { label: "Blended ROAS",  value: "5.1×",  change: "+0.9×",   positive: true },
    ],
    bars: [42, 58, 48, 72, 62, 87, 78, 93, 68, 84, 94, 79],
    barColor: ["#1D7FE8", "#0866FF", "#FFCA28"],
    chartTitle: "Combined Platform Performance",
    kpi: { label: "Total Spend", value: "$8,940" },
    platformLabel: "All Platforms",
  },
];

const INTERVAL = 4500;

/* ── Combined platform icon ─────────────────────────────────────────────────── */
function CombinedIcon({ size = 32 }: { size?: number }) {
  const s = Math.round(size * 0.55);
  return (
    <div
      className="relative shrink-0 flex items-center justify-center rounded-xl overflow-hidden"
      style={{ width: size, height: size, minWidth: size, background: "linear-gradient(135deg,#1D7FE8,#C93434)" }}
    >
      <div className="flex items-center -space-x-1" style={{ transform: "scale(0.7)" }}>
        {(["google", "meta", "snapchat"] as const).map((p, i) => (
          <div
            key={p}
            className="rounded-full border border-white overflow-hidden"
            style={{ width: s, height: s, minWidth: s, zIndex: 3 - i, position: "relative" }}
          >
            <PlatformIcon platform={p} size={s} rounded="rounded-none" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Single Dashboard Card ──────────────────────────────────────────────────── */
function DashboardCard({ d, reduced }: { d: Dashboard; reduced: boolean }) {
  const isMulti = Array.isArray(d.barColor);

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <div className="flex items-center gap-3 min-w-0">
          {d.platform === "combined" ? (
            <CombinedIcon size={38} />
          ) : (
            <PlatformIcon platform={d.platform} size={38} rounded="rounded-xl" />
          )}
          <div className="min-w-0">
            <p className="text-xs font-semibold text-gray-400 truncate">{d.subtitle}</p>
            <p className="text-sm sm:text-base font-black text-gray-900 leading-tight truncate">{d.title}</p>
          </div>
        </div>
        {/* Live badge */}
        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          <span
            className={`w-2 h-2 rounded-full bg-green-400 ${reduced ? "" : "animate-pulse"}`}
          />
          <span className="text-[10px] sm:text-xs font-bold text-green-600 hidden sm:block">Live Analytics</span>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4 sm:mb-5">
        {d.metrics.map(({ label, value, change, positive }) => (
          <div
            key={label}
            className="rounded-xl sm:rounded-2xl p-2.5 sm:p-3"
            style={{
              background: d.accentSoft,
              border: `1px solid ${d.accent}22`,
            }}
          >
            <p className="text-[9px] sm:text-[10px] font-semibold text-gray-400 mb-0.5 uppercase tracking-wide truncate">{label}</p>
            <p className="text-sm sm:text-lg font-black text-gray-900 leading-tight">{value}</p>
            <p
              className="text-[9px] sm:text-[10px] font-bold mt-0.5"
              style={{ color: positive ? "#059669" : "#C93434" }}
            >
              {positive ? "↑" : "↓"} {change}
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div
        className="flex-1 rounded-xl sm:rounded-2xl p-3 sm:p-4 flex flex-col justify-between"
        style={{ background: "#F7FAFC", border: "1px solid #E5EAF2", minHeight: 80 }}
      >
        <div className="flex items-center justify-between mb-2 sm:mb-3">
          <p className="text-[10px] sm:text-xs font-semibold text-gray-700 truncate pr-2">{d.chartTitle}</p>
          {/* KPI pill */}
          <div
            className="flex items-center gap-1 px-2 py-0.5 rounded-full shrink-0"
            style={{ background: d.accent, color: d.textOnAccent }}
          >
            <span className="text-[9px] sm:text-[10px] font-bold whitespace-nowrap">{d.kpi.label}</span>
            <span className="text-[9px] sm:text-[10px] font-black">{d.kpi.value}</span>
          </div>
        </div>

        {/* Bar chart */}
        <div className="flex items-end gap-[3px] sm:gap-1.5" style={{ height: 48 }}>
          {d.bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{
                height: `${h}%`,
                background: isMulti
                  ? (d.barColor as string[])[i % (d.barColor as string[]).length]
                  : d.barColor as string,
                opacity: 0.82,
              }}
            />
          ))}
        </div>

        {/* Chart legend for combined */}
        {isMulti && (
          <div className="flex items-center gap-3 mt-2">
            {[
              { label: "Google", color: "#1D7FE8" },
              { label: "Meta", color: "#0866FF" },
              { label: "Snap", color: "#FFCA28" },
            ].map(({ label, color }) => (
              <div key={label} className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: color }} />
                <span className="text-[9px] text-gray-400">{label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Main Showcase Component ────────────────────────────────────────────────── */
export function DashboardShowcase() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);
  const [nextIndex, setNextIndex] = useState<number | null>(null);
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
      setNextIndex(idx);
      setVisible(false);
      setTimeout(() => {
        setActive(idx);
        setVisible(true);
        setNextIndex(null);
      }, 320);
    },
    [active, reduced]
  );

  useEffect(() => {
    const schedule = () => {
      timerRef.current = setTimeout(() => {
        if (!pauseRef.current) {
          const next = (active + 1) % DASHBOARDS.length;
          goTo(next);
        }
        schedule();
      }, INTERVAL);
    };
    schedule();
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [active, goTo]);

  const current = DASHBOARDS[active];

  return (
    <div className="w-full flex flex-col items-center">
      {/* Frame */}
      <div
        className="relative w-full max-w-[540px] rounded-2xl sm:rounded-3xl overflow-hidden"
        style={{
          background: "white",
          boxShadow: "0 4px 40px rgba(15,23,42,0.13), 0 0 0 1px rgba(15,23,42,0.05)",
        }}
        role="region"
        aria-label="Analytics Dashboard Showcase"
        aria-live="polite"
      >
        {/* Accent top bar */}
        <div
          className="h-1 w-full transition-colors"
          style={{
            background: `linear-gradient(to right, ${current.accent}, ${current.accent}99)`,
            transition: "background 0.4s ease",
          }}
        />

        {/* Card body */}
        <div className="p-4 sm:p-6">
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(8px)",
              transition: reduced ? "none" : "opacity 0.32s ease, transform 0.32s ease",
            }}
          >
            <DashboardCard d={current} reduced={reduced} />
          </div>
        </div>

        {/* Platform label strip */}
        <div
          className="px-4 sm:px-6 py-2.5 flex items-center justify-between"
          style={{ background: "#F7FAFC", borderTop: "1px solid #E5EAF2" }}
        >
          <span className="text-[10px] sm:text-xs font-semibold text-gray-400">{current.platformLabel} Dashboard</span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <span className="text-[10px] font-semibold text-gray-400">Live</span>
          </div>
        </div>
      </div>

      {/* Indicator dots */}
      <div
        className="flex items-center justify-center gap-2 mt-5"
        role="tablist"
        aria-label="Dashboard navigation"
      >
        {DASHBOARDS.map((d, i) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={i === active}
            aria-label={`Show ${d.title}`}
            onClick={() => goTo(i, true)}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded-full"
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            <span
              className="block rounded-full"
              style={{
                height: 6,
                width: i === active ? 28 : 6,
                background: i === active ? current.accent : "#CBD5E1",
                transition: reduced ? "none" : "width 0.35s cubic-bezier(0.4,0,0.2,1), background 0.35s ease",
              }}
            />
          </button>
        ))}
      </div>

      {/* Dashboard name label */}
      <p
        className="mt-2.5 text-xs sm:text-sm font-semibold text-gray-500 text-center"
        style={{
          opacity: visible ? 1 : 0,
          transition: reduced ? "none" : "opacity 0.32s ease",
        }}
      >
        {current.title}
      </p>
    </div>
  );
}
