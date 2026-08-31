"use client";

import { motion } from "framer-motion";
import { education } from "@/data/education";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useReducedMotion } from "@/lib/hooks";

export function Education() {
  const reduced = useReducedMotion();

  return (
    <section id="education" className="relative section-pad py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="06" title="Foundation" />
        <h3 className="display mb-4 max-w-3xl text-3xl font-semibold md:text-5xl">
          Academic records — blueprint edition.
        </h3>
        <p className="mb-14 max-w-xl text-muted">
          Formal foundations underneath the production systems.
        </p>

        <div className="space-y-8">
          {education.map((edu, i) => (
            <motion.article
              key={edu.id}
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="relative overflow-hidden border border-border bg-bg-elevated/50"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(0,212,255,0.5) 20px), repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(0,212,255,0.35) 20px)",
                }}
              />
              <div className="relative grid gap-6 p-6 md:grid-cols-[auto_1fr_auto] md:items-end md:p-8">
                <div className="mono text-[11px] tracking-[0.2em] text-accent">
                  {edu.ref}
                </div>
                <div>
                  <h4 className="display text-2xl font-semibold md:text-3xl">
                    {edu.institution}
                  </h4>
                  <p className="mt-2 text-muted">
                    {edu.degree} in {edu.field}
                  </p>
                </div>
                <div className="mono text-right text-sm text-dim">
                  <div>{edu.date}</div>
                  <div className="mt-1 text-ink">GPA {edu.gpa}</div>
                </div>
              </div>
              <div className="relative border-t border-border px-6 py-3 mono text-[10px] tracking-[0.18em] text-dim md:px-8">
                DOCUMENT TYPE: ACADEMIC RECORD · CLASSIFICATION: PUBLIC
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
