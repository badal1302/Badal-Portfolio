"use client";

import { cn } from "@/lib/utils";

interface SectionLabelProps {
  index: string;
  title: string;
  className?: string;
}

export function SectionLabel({ index, title, className }: SectionLabelProps) {
  return (
    <div className={cn("mb-8 flex items-center gap-4", className)}>
      <span className="mono text-xs tracking-[0.25em] text-accent">{index}</span>
      <span className="h-px flex-1 max-w-16 bg-border-strong" />
      <h2 className="display text-xs font-medium tracking-[0.28em] text-muted uppercase">
        {title}
      </h2>
    </div>
  );
}
