"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function Stack() {
  const [selected, setSelected] = useState<string | null>(null);
  const [activeGroup, setActiveGroup] = useState(skillGroups[0].id);
  const reduced = useReducedMotion();

  const group = skillGroups.find((g) => g.id === activeGroup) ?? skillGroups[0];
  const selectedNode = useMemo(() => {
    for (const g of skillGroups) {
      const n = g.nodes.find((node) => node.id === selected);
      if (n) return { ...n, group: g.label };
    }
    return null;
  }, [selected]);

  return (
    <section id="stack" className="relative section-pad py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="04" title="Technology Constellation" />
        <h3 className="display mb-4 max-w-3xl text-3xl font-semibold md:text-5xl">
          An engineering ecosystem, not a skill meter.
        </h3>
        <p className="mb-12 max-w-2xl text-muted">
          Select a cluster, then a node — see where that technology shows up in
          real work.
        </p>

        <div className="mb-8 flex flex-wrap gap-2">
          {skillGroups.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setActiveGroup(g.id);
                setSelected(null);
              }}
              className={cn(
                "mono rounded-sm border px-3 py-2 text-[10px] tracking-[0.18em] transition-colors",
                activeGroup === g.id
                  ? "border-accent text-accent bg-accent-soft"
                  : "border-border text-dim hover:text-muted",
              )}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="relative min-h-[340px] overflow-hidden border border-border bg-bg-elevated/40 p-6 md:min-h-[400px]">
            <div className="pointer-events-none absolute inset-0 tech-grid opacity-40" />
            <div className="relative flex flex-wrap content-center justify-center gap-3 md:gap-4">
              {group.nodes.map((node, i) => {
                const isOn = selected === node.id;
                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    onClick={() => setSelected(node.id)}
                    initial={reduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03, duration: 0.35 }}
                    className={cn(
                      "relative rounded-full border px-4 py-2 text-sm transition-colors duration-200 ease-out",
                      isOn
                        ? "border-accent bg-accent text-bg"
                        : "border-border-strong bg-bg-panel/80 text-ink hover:border-accent/60 hover:text-accent",
                    )}
                  >
                    <span className="display tracking-tight">{node.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <aside className="border border-border bg-bg-surface/60 p-6">
            <p className="mono text-[10px] tracking-[0.22em] text-dim">
              NODE DETAIL
            </p>
            {selectedNode ? (
              <div className="mt-4">
                <h4 className="display text-2xl font-semibold">{selectedNode.name}</h4>
                <p className="mono mt-1 text-[11px] text-accent">{selectedNode.group}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  <span className="text-ink">Where I use this: </span>
                  {selectedNode.usage}
                </p>
              </div>
            ) : (
              <p className="mt-4 text-sm text-muted">
                Click a technology node to reveal context from projects and roles.
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
