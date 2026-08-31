"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { experiences } from "@/data/experience";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function Journey() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const pathProgress = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);

  return (
    <section
      id="journey"
      ref={ref}
      className="relative section-pad py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="01" title="Engineering Journey" />
        <h3 className="display mb-4 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
          Career checkpoints along a live engineering pipeline.
        </h3>
        <p className="mb-16 max-w-2xl text-muted">
          Not a résumé timeline — a sequence of systems, technologies, and
          production problems worked through over time.
        </p>

        <div className="relative">
          <svg
            aria-hidden
            className="pointer-events-none absolute left-4 top-0 hidden h-full w-24 md:left-1/2 md:block md:-translate-x-1/2 md:w-40"
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M50 0 C 20 120, 80 200, 50 320 S 20 520, 50 640 S 80 820, 50 1000"
              fill="none"
              stroke="rgba(0,212,255,0.18)"
              strokeWidth="2"
              style={
                reduced
                  ? undefined
                  : { pathLength: pathProgress }
              }
            />
            <path
              d="M50 0 C 20 120, 80 200, 50 320 S 20 520, 50 640 S 80 820, 50 1000"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
              className={reduced ? undefined : "circuit-line"}
            />
          </svg>

          <div className="space-y-10 md:space-y-16">
            {experiences.map((exp, i) => {
              const left = i % 2 === 0;
              return (
                <motion.article
                  key={exp.id}
                  initial={reduced ? false : { opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className={cn(
                    "relative grid gap-6 md:grid-cols-2 md:gap-16",
                  )}
                >
                  <div
                    className={cn(
                      "md:col-start-1",
                      !left && "md:col-start-2",
                    )}
                  >
                    <div className="relative border-l border-accent/40 pl-6 md:border-l-0 md:pl-0">
                      <div className="mb-3 flex flex-wrap items-center gap-3">
                        <span
                          className={cn(
                            "mono text-[10px] tracking-[0.22em] uppercase",
                            exp.status === "active"
                              ? "text-lime"
                              : "text-dim",
                          )}
                        >
                          {exp.status === "active" ? "● ACTIVE NODE" : "○ CHECKPOINT"}
                        </span>
                        <span className="mono text-[10px] text-dim">
                          {exp.period}
                        </span>
                      </div>
                      <h4 className="display text-2xl font-semibold md:text-3xl">
                        {exp.company}
                      </h4>
                      <p className="mt-1 text-accent">{exp.role}</p>
                      <ul className="mt-5 space-y-2 text-sm text-muted">
                        {exp.highlights.map((h) => (
                          <li key={h} className="flex gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="mono rounded-sm border border-border bg-bg-surface/80 px-2 py-1 text-[10px] tracking-wider text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div
                    className={cn(
                      "hidden md:block",
                      left ? "md:col-start-2" : "md:col-start-1 md:row-start-1",
                    )}
                    aria-hidden
                  >
                    <div className="flex h-full items-center">
                      <div className="w-full border border-dashed border-border/80 bg-bg-elevated/40 p-5 mono text-[11px] leading-relaxed text-dim">
                        <div className="mb-2 text-accent/80">
                          // checkpoint_{String(i + 1).padStart(2, "0")}
                        </div>
                        <div>org: {exp.company}</div>
                        <div>role: {exp.role}</div>
                        <div>stack_size: {exp.technologies.length}</div>
                        <div>signal: {exp.status}</div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
