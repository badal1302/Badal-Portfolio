"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProjectDiagram } from "@/components/visual/ProjectDiagram";
import { useReducedMotion } from "@/lib/hooks";

export function Work() {
  const reduced = useReducedMotion();

  return (
    <section id="work" className="relative section-pad py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="03" title="Featured Engineering Work" />
        <h3 className="display mb-4 max-w-3xl text-3xl font-semibold md:text-5xl">
          Case studies from systems shipped in the wild.
        </h3>
        <p className="mb-16 max-w-2xl text-muted">
          Abstracted from confidential client detail — focused on problem,
          role, architecture, and outcome.
        </p>

        <div className="space-y-20 md:space-y-28">
          {projects.map((project, i) => {
            const reverse = i % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={reduced ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65 }}
                data-cursor="VIEW"
                className="grid items-stretch gap-8 border-t border-border pt-10 lg:grid-cols-2 lg:gap-12"
              >
                <div className={reverse ? "lg:order-2" : undefined}>
                  <div className="mb-4 flex items-baseline gap-4">
                    <span className="mono text-accent">{project.index}</span>
                    <span className="mono text-[11px] tracking-[0.2em] text-dim uppercase">
                      {project.subtitle}
                    </span>
                  </div>
                  <h4 className="display text-2xl font-semibold leading-tight md:text-4xl">
                    {project.title}
                  </h4>

                  <dl className="mt-8 space-y-5 text-sm">
                    <div>
                      <dt className="mono text-[10px] tracking-[0.22em] text-dim">
                        PROBLEM
                      </dt>
                      <dd className="mt-1 text-muted">{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="mono text-[10px] tracking-[0.22em] text-dim">
                        MY ROLE
                      </dt>
                      <dd className="mt-1 text-muted">{project.role}</dd>
                    </div>
                    <div>
                      <dt className="mono text-[10px] tracking-[0.22em] text-dim">
                        ARCHITECTURE / APPROACH
                      </dt>
                      <dd className="mt-1 text-muted">{project.approach}</dd>
                    </div>
                    <div>
                      <dt className="mono text-[10px] tracking-[0.22em] text-dim">
                        RESULT
                      </dt>
                      <dd className="mt-1 text-ink/90">{project.result}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="mono border border-border px-2 py-1 text-[10px] tracking-wider text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`min-h-[320px] border border-border bg-bg-elevated/50 p-4 ${
                    reverse ? "lg:order-1" : ""
                  }`}
                >
                  <div className="mb-2 mono text-[10px] tracking-[0.2em] text-dim">
                    ARCHITECTURE SKETCH
                  </div>
                  <div className="h-[300px]">
                    <ProjectDiagram type={project.diagram} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
