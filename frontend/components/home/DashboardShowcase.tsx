"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const DASHBOARDS = [
  {
    id: "snapchat",
    title: "Snapchat Analytics Dashboard",
    image: "/dashboards/snapchat-dashboard-v2.jpeg",
    accent: "#FFCA28",
  },
  {
    id: "meta",
    title: "Meta Analytics Dashboard",
    image: "/dashboards/meta-dashboard-v2.jpeg",
    accent: "#0866FF",
  },
  {
    id: "google",
    title: "Google Analytics Dashboard",
    image: "/dashboards/google-dashboard-v2.jpeg",
    accent: "#4285F4",
  },
  {
    id: "combined",
    title: "Combined Analytics Dashboard",
    image: "/dashboards/combined-dashboard-v2.jpeg",
    accent: "#1D7FE8",
  },
] as const;

const INTERVAL = 5000;

export function DashboardShowcase() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);
  const pauseRef = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (pauseRef.current) return;
      setVisible(false);
      setTimeout(() => {
        setActive((prev) => {
          const next = (prev + 1) % DASHBOARDS.length;
          return next;
        });
        setVisible(true);
      }, 300);
    }, INTERVAL);
    return () => clearInterval(interval);
  }, []);

  const current = DASHBOARDS[active];

  const handleDotClick = (i: number) => {
    if (i === active) return;
    pauseRef.current = true;
    setTimeout(() => { pauseRef.current = false; }, 8000);
    setVisible(false);
    setTimeout(() => {
      setActive(i);
      setVisible(true);
    }, 300);
  };

  return (
    <div className="w-full flex flex-col items-center" role="region" aria-label="Analytics Dashboard Showcase">
      <div
        className="relative w-full max-w-[560px] rounded-2xl sm:rounded-3xl overflow-hidden"
        style={{
          boxShadow: "0 4px 48px rgba(15,23,42,0.14), 0 0 0 1px rgba(15,23,42,0.07)",
        }}
      >
        {/* Accent top bar */}
        <div
          className="h-1 w-full"
          style={{
            background: `linear-gradient(to right, ${current.accent}, ${current.accent}80)`,
            transition: "background 0.4s ease",
          }}
        />

        {/* Dashboard image — full width, no extra chrome */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.3s ease, transform 0.3s ease",
          }}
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

        {/* Bottom dot nav only */}
        <div
          className="flex items-center justify-center gap-1.5 py-3"
          style={{ background: "#F7FAFC", borderTop: "1px solid #E5EAF2" }}
        >
          {DASHBOARDS.map((d, i) => (
            <button
              key={d.id}
              onClick={() => handleDotClick(i)}
              aria-label={`Show ${d.title}`}
              className="focus:outline-none"
              style={{ WebkitTapHighlightColor: "transparent" }}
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
  );
}
