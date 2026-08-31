"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { systemModules } from "@/data/systems";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SystemViz } from "@/components/visual/SystemViz";
import { useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function Systems() {
  const [active, setActive] = useState(systemModules[0].id);
  const current = systemModules.find((s) => s.id === active) ?? systemModules[0];
  const reduced = useReducedMotion();

  return (
    <section id="systems" className="relative section-pad py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="02" title="Systems I Build" />
        <h3 className="display mb-4 max-w-3xl text-3xl font-semibold md:text-5xl">
          What kind of engineer is Badal?
        </h3>
        <p className="mb-12 max-w-2xl text-muted">
          Five system domains. Hover a module to see how the visualization
          shifts — abstract, but grounded in real work.
        </p>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <ul className="space-y-2">
            {systemModules.map((mod) => {
              const isActive = mod.id === active;
              return (
                <li key={mod.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(mod.id)}
                    onFocus={() => setActive(mod.id)}
                    onClick={() => setActive(mod.id)}
                    data-cursor="VIEW"
                    className={cn(
                      "group flex w-full items-start gap-4 border px-4 py-4 text-left transition-all",
                      isActive
                        ? "border-accent/40 bg-accent-soft"
                        : "border-border bg-transparent hover:border-border-strong",
                    )}
                  >
                    <span className="mono text-xs text-dim">{mod.index}</span>
                    <div>
                      <div
                        className={cn(
                          "display text-lg font-medium",
                          isActive ? "text-accent" : "text-ink",
                        )}
                      >
                        {mod.title}
                      </div>
                      <p className="mt-1 text-sm text-muted">{mod.description}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="relative min-h-[320px] overflow-hidden border border-border bg-bg-elevated/70 p-4 md:min-h-[420px] md:p-6">
            <div className="mb-4 flex items-center justify-between mono text-[10px] tracking-[0.2em] text-dim">
              <span>VISUALIZER // {current.index}</span>
              <span className="text-lime">● STREAM</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="h-[280px] md:h-[340px]"
              >
                <SystemViz type={current.viz} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
