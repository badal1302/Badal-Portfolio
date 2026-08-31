"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";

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

export function HeroPortrait() {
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
      initial={reduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[440px] lg:max-w-none"
    >
      {/* Offset glow plane — depth without a second card */}
      <div
        aria-hidden
        className="absolute -inset-x-3 -bottom-3 -top-6 -z-10 bg-gradient-to-br from-accent/10 via-transparent to-accent-blue/10"
      />

      <div className="relative isolation-isolate overflow-hidden bg-bg-elevated">
        {/* Hairline frame */}
        <div className="pointer-events-none absolute inset-0 z-20 ring-1 ring-inset ring-white/10" />
        <span className="pointer-events-none absolute left-3 top-3 z-20 h-5 w-5 border-l border-t border-accent/70" />
        <span className="pointer-events-none absolute right-3 top-3 z-20 h-5 w-5 border-r border-t border-accent/70" />
        <span className="pointer-events-none absolute bottom-3 left-3 z-20 h-5 w-5 border-b border-l border-accent/70" />
        <span className="pointer-events-none absolute bottom-3 right-3 z-20 h-5 w-5 border-b border-r border-accent/70" />

        <div className="relative aspect-[3/4] w-full sm:aspect-[4/5]">
          <Image
            src="/me.jpeg"
            alt="Badal Patel, Software Developer"
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover object-[center_12%] saturate-[0.92] contrast-[1.05]"
          />

          {/* Cinematic grade */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090b] via-[#08090b]/25 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090b]/55 via-transparent to-[#08090b]/35" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,transparent_40%,rgba(8,9,11,0.55)_100%)]" />

          {/* Top HUD */}
          <div className="absolute left-4 right-4 top-4 z-10 flex items-start justify-between gap-3">
            <div>
              <p className="mono text-[9px] tracking-[0.28em] text-accent">
                ENG.IDENTITY
              </p>
              <p className="mono mt-1 text-[9px] tracking-[0.16em] text-white/45">
                32.7357° N · 97.1081° W
              </p>
            </div>
            <div className="flex items-center gap-2 border border-white/10 bg-bg/40 px-2 py-1 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              <span className="mono text-[9px] tracking-[0.2em] text-lime">
                ONLINE
              </span>
            </div>
          </div>

          {/* Integrated constellation HUD — same surface as the photo */}
          <div className="absolute inset-x-0 bottom-0 z-10">
            <div className="relative h-40 sm:h-44">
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
                      stroke={hot ? "rgba(0,212,255,0.55)" : "rgba(255,255,255,0.18)"}
                      strokeWidth={hot ? 0.45 : 0.25}
                      vectorEffect="non-scaling-stroke"
                      className="transition-[stroke] duration-500"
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
                      className={`block h-2 w-2 rounded-full transition-all duration-500 ${
                        on
                          ? "bg-accent shadow-[0_0_14px_rgba(0,212,255,0.7)] scale-125"
                          : "bg-white/70"
                      }`}
                    />
                    <span
                      className={`mono absolute left-3 top-1/2 -translate-y-1/2 whitespace-nowrap text-[9px] tracking-[0.14em] transition-colors duration-500 ${
                        on ? "text-accent" : "text-white/70"
                      }`}
                    >
                      {hub.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-end justify-between gap-3 px-4 pb-4 pt-1">
              <div>
                <p className="display text-base font-semibold tracking-tight text-ink sm:text-lg">
                  Badal Patel
                </p>
                <p className="mono text-[9px] tracking-[0.2em] text-white/55">
                  FULL-STACK · SYSTEMS
                </p>
              </div>
              <p className="mono text-[9px] tracking-[0.16em] text-white/40">
                UTA · MSCS
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Side annotation — editorial, not a card */}
      <p className="mt-3 hidden mono text-[9px] tracking-[0.22em] text-dim lg:block">
        SUBJECT_01 · ENGINEERING PROFILE · 2026
      </p>
    </motion.div>
  );
}
