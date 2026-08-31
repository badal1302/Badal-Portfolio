"use client";

import { useScrollProgress } from "@/lib/hooks";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      aria-hidden
      className="fixed left-0 top-0 z-50 h-[2px] w-full bg-transparent"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-accent via-accent-blue to-lime"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
