"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const hubs = [
  { id: "react", label: "React", x: 14, y: 38 },
  { id: "python", label: "Python", x: 38, y: 22 },
  { id: "odoo", label: "Odoo", x: 58, y: 48 },
  { id: "apis", label: "APIs", x: 78, y: 28 },
  { id: "cloud", label: "Cloud", x: 88, y: 58 },
  { id: "mobile", label: "Mobile", x: 28, y: 68 },
];

const links: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [2, 4],
  [0, 5],
  [5, 2],
];

interface HeroPortraitProps {
  className?: string;
}

export function HeroPortrait({ className }: HeroPortraitProps) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(2);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % hubs.length),
      2600,
    );
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative mx-auto w-full max-w-[min(100%,22rem)] sm:max-w-[26rem] lg:max-w-none",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute -inset-x-2 -bottom-2 -top-4 -z-10 bg-gradient-to-br from-accent/8 via-transparent to-accent-blue/8 lg:-inset-x-3 lg:-bottom-3 lg:-top-6"
      />

      <div className="relative overflow-hidden bg-bg-elevated">
        <div className="pointer-events-none absolute inset-0 z-20 ring-1 ring-inset ring-white/10" />
        <span className="pointer-events-none absolute left-2 top-2 z-20 h-4 w-4 border-l border-t border-accent/70 sm:left-3 sm:top-3 sm:h-5 sm:w-5" />
        <span className="pointer-events-none absolute right-2 top-2 z-20 h-4 w-4 border-r border-t border-accent/70 sm:right-3 sm:top-3 sm:h-5 sm:w-5" />
        <span className="pointer-events-none absolute bottom-2 left-2 z-20 h-4 w-4 border-b border-l border-accent/70 sm:bottom-3 sm:left-3 sm:h-5 sm:w-5" />
        <span className="pointer-events-none absolute bottom-2 right-2 z-20 h-4 w-4 border-b border-r border-accent/70 sm:bottom-3 sm:right-3 sm:h-5 sm:w-5" />

        <div className="relative aspect-[3/4] w-full">
          <Image
            src="/me.jpeg"
            alt="Badal Patel, Software Developer"
            fill
            priority
            sizes="(max-width: 1024px) 88vw, 480px"
            className="object-cover object-[center_8%]"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090b] via-[#08090b]/30 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090b]/50 via-transparent to-[#08090b]/30" />

          <div className="absolute left-3 right-3 top-3 z-10 flex items-start justify-between gap-2 sm:left-4 sm:right-4 sm:top-4">
            <div>
              <p className="mono text-[8px] tracking-[0.22em] text-accent sm:text-[9px] sm:tracking-[0.28em]">
                ENG.IDENTITY
              </p>
              <p className="mono mt-0.5 text-[8px] tracking-[0.14em] text-white/45 sm:mt-1 sm:text-[9px]">
                UTA · MSCS
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 border border-white/10 bg-bg/40 px-1.5 py-0.5 backdrop-blur-sm sm:gap-2 sm:px-2 sm:py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              <span className="mono text-[8px] tracking-[0.16em] text-lime sm:text-[9px] sm:tracking-[0.2em]">
                ONLINE
              </span>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10">
            <div className="relative h-28 sm:h-36 lg:h-40">
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden
              >
                {links.map(([a, b], i) => {
                  const na = hubs[a];
                  const nb = hubs[b];
                  const hot = active === a || active === b;
                  return (
                    <line
                      key={i}
                      x1={na.x}
                      y1={na.y}
                      x2={nb.x}
                      y2={nb.y}
                      stroke={
                        hot ? "rgba(0,212,255,0.55)" : "rgba(255,255,255,0.18)"
                      }
                      strokeWidth={hot ? 0.45 : 0.25}
                      vectorEffect="non-scaling-stroke"
                    />
                  );
                })}
              </svg>

              {hubs.map((hub, i) => {
                const on = active === i;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
                  >
                    <span
                      className={`block h-1.5 w-1.5 rounded-full transition-all duration-500 sm:h-2 sm:w-2 ${
                        on
                          ? "scale-125 bg-accent shadow-[0_0_12px_rgba(0,212,255,0.65)]"
                          : "bg-white/70"
                      }`}
                    />
                    <span
                      className={`mono absolute left-2.5 top-1/2 -translate-y-1/2 whitespace-nowrap text-[8px] tracking-[0.12em] sm:left-3 sm:text-[9px] ${
                        on ? "text-accent" : "text-white/70"
                      }`}
                    >
                      {hub.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-end justify-between gap-2 px-3 pb-3 sm:px-4 sm:pb-4">
              <div>
                <p className="display text-sm font-semibold text-ink sm:text-lg">
                  Badal Patel
                </p>
                <p className="mono text-[8px] tracking-[0.18em] text-white/55 sm:text-[9px]">
                  FULL-STACK · SYSTEMS
                </p>
              </div>
              <p className="mono text-[8px] tracking-[0.14em] text-white/40 sm:text-[9px]">
                UTA
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-2 hidden mono text-[9px] tracking-[0.22em] text-dim lg:block">
        SUBJECT_01 · ENGINEERING PROFILE · 2026
      </p>
    </motion.div>
  );
}
