"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const DASHBOARDS = [
  { id: "snapchat", title: "Snapchat Analytics Dashboard", image: "/dashboards/snapchat-dashboard-v2.jpeg", accent: "#FFCA28" },
  { id: "meta",     title: "Meta Analytics Dashboard",     image: "/dashboards/meta-dashboard-v2.jpeg",     accent: "#0866FF" },
  { id: "google",   title: "Google Analytics Dashboard",   image: "/dashboards/google-dashboard-v2.jpeg",   accent: "#4285F4" },
  { id: "combined", title: "Combined Analytics Dashboard", image: "/dashboards/combined-dashboard-v2.jpeg", accent: "#1D7FE8" },
] as const;

export function DashboardShowcase() {
  const [active, setActive] = useState(0);
  const pausedRef = useRef(false);

  /* ── Auto-advance every 5 s ─────────────────────────────────────────── */
  useEffect(() => {
    const id = setInterval(() => {
      if (!pausedRef.current) {
        setActive((prev) => (prev + 1) % DASHBOARDS.length);
      }
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const goTo = (i: number) => {
    pausedRef.current = true;
    setActive(i);
    setTimeout(() => { pausedRef.current = false; }, 8000);
  };

  const current = DASHBOARDS[active];

  return (
    <>
      {/* keyframe injected once */}
      <style>{`
        @keyframes slide-fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="w-full flex flex-col items-center">
        <div
          className="relative w-full max-w-[560px] rounded-2xl sm:rounded-3xl overflow-hidden"
          style={{ boxShadow: "0 4px 48px rgba(15,23,42,0.14), 0 0 0 1px rgba(15,23,42,0.07)" }}
        >
          {/* Accent bar */}
          <div
            className="h-1 w-full"
            style={{ background: `linear-gradient(to right, ${current.accent}, ${current.accent}80)`, transition: "background 0.4s ease" }}
          />

          {/* Image — key change triggers animation */}
          <div
            key={current.id}
            style={{ animation: "slide-fade-in 0.4s ease forwards" }}
          >
            <Image
              src={current.image}
              alt={current.title}
              width={1080}
              height={720}
              className="w-full h-auto block"
              priority={active === 0}
            />
          </div>

          {/* Dot nav */}
          <div
            className="flex items-center justify-center gap-2 py-3"
            style={{ background: "#F7FAFC", borderTop: "1px solid #E5EAF2" }}
          >
            {DASHBOARDS.map((d, i) => (
              <button
                key={d.id}
                onClick={() => goTo(i)}
                aria-label={`Show ${d.title}`}
                className="focus:outline-none p-1"
              >
                <span
                  className="block rounded-full"
                  style={{
                    height: 5,
                    width: i === active ? 22 : 5,
                    background: i === active ? current.accent : "#CBD5E1",
                    transition: "width 0.35s cubic-bezier(0.4,0,0.2,1), background 0.35s ease",
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
