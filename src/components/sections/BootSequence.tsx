"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";

const lines = [
  "INITIALIZING BADAL.DEV",
  "Loading engineering profile...",
  "Systems online ✓",
  "Experience loaded ✓",
  "Projects loaded ✓",
  "Ready.",
];

interface BootSequenceProps {
  onComplete: () => void;
}

export function BootSequence({ onComplete }: BootSequenceProps) {
  const reduced = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduced) {
      onComplete();
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setVisibleCount(i);
      if (i >= lines.length) {
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 350);
        }, 280);
      }
    }, 220);

    return () => clearInterval(interval);
  }, [onComplete, reduced]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-bg"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-full max-w-md px-6">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-lime pulse-soft" />
              <span className="mono text-[11px] tracking-[0.3em] text-muted">
                BOOT SEQUENCE
              </span>
            </div>
            <div className="space-y-2 mono text-sm text-ink/90">
              {lines.slice(0, visibleCount).map((line, idx) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={
                    idx === lines.length - 1 ? "text-accent" : "text-muted"
                  }
                >
                  <span className="text-dim mr-2">{">"}</span>
                  {line}
                  {idx === visibleCount - 1 && idx < lines.length - 1 && (
                    <span className="cursor-blink ml-1 text-accent">▌</span>
                  )}
                </motion.p>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
