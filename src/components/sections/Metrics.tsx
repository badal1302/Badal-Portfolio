"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { metrics } from "@/data/metrics";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useReducedMotion } from "@/lib/hooks";

function AnimatedNumber({
  value,
  suffix,
  active,
}: {
  value: number;
  suffix: string;
  active: boolean;
}) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setN(value);
      return;
    }
    const start = performance.now();
    const duration = 1200;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced, value]);

  return (
    <span>
      {n}
      {suffix}
    </span>
  );
}

export function Metrics() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduced = useReducedMotion();

  return (
    <section
      id="metrics"
      ref={ref}
      className="relative section-pad py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="05" title="Engineering Metrics" />
        <h3 className="display mb-16 max-w-2xl text-3xl font-semibold md:text-5xl">
          Selected outcomes from shipped work.
        </h3>

        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-5">
          {metrics.map((m, i) => (
            <motion.div
              key={m.id}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="border-t border-border pt-6"
            >
              <div className="display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-none tracking-tight text-ink">
                <AnimatedNumber
                  value={m.value}
                  suffix={m.suffix}
                  active={inView}
                />
              </div>
              <p className="mt-4 text-sm font-medium text-accent">{m.label}</p>
              <p className="mt-1 text-sm text-muted">{m.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
