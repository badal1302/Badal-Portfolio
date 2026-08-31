"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useIsTouch, useReducedMotion } from "@/lib/hooks";

export function ReactiveBackground() {
  const isTouch = useIsTouch();
  const reduced = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 24, damping: 28, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 24, damping: 28, mass: 0.8 });
  const lightX = useTransform(sx, [0, 1], ["20%", "80%"]);
  const lightY = useTransform(sy, [0, 1], ["15%", "70%"]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isTouch || reduced) return;
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [isTouch, reduced, mx, my]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-bg" />
      <div className="tech-grid absolute inset-0 opacity-60" />
      {mounted && !reduced && (
        <motion.div
          className="absolute h-[55vmax] w-[55vmax] rounded-full opacity-30 blur-[100px]"
          style={{
            left: lightX,
            top: lightY,
            x: "-50%",
            y: "-50%",
            background:
              "radial-gradient(circle, rgba(0,212,255,0.18) 0%, rgba(79,140,255,0.06) 40%, transparent 70%)",
          }}
        />
      )}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute bottom-8 left-8 hidden mono text-[10px] tracking-[0.2em] text-dim lg:block">
        SYS // ENG.WORKSPACE
      </div>
      <div className="absolute bottom-8 right-8 hidden mono text-[10px] tracking-[0.2em] text-dim lg:block">
        X:ENV Y:SCROLL
      </div>
      <div className="noise-overlay" />
    </div>
  );
}
