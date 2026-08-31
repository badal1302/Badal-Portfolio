"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { siteConfig } from "@/data/site";
import { useReducedMotion } from "@/lib/hooks";

export function About() {
  const reduced = useReducedMotion();

  return (
    <section id="about" className="relative section-pad py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.7fr] lg:items-start">
        <div>
          <SectionLabel index="07" title="About" />
          <motion.h3
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="display max-w-2xl text-3xl font-semibold leading-tight md:text-5xl"
          >
            I build reliable software across the stack — and stay curious when
            the stack gets unfamiliar.
          </motion.h3>

          <div className="mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-muted md:text-lg">
            <p>
              I&apos;m a software developer who works across frontend, backend,
              databases, cloud services, and enterprise platforms. A typical week
              might jump from an Odoo module to an API contract to a React Native
              screen — and I&apos;m comfortable holding that context.
            </p>
            <p>
              What I enjoy most is the messy middle: debugging production
              behavior, modernizing systems that still matter, and learning a
              technology fast enough to ship something solid with it. I care
              about clarity in architecture and honesty in tradeoffs.
            </p>
            <p>
              If you need someone who can connect people, platforms, and
              operational reality into working software — that&apos;s the work I
              want to do.
            </p>
          </div>
        </div>

        <motion.aside
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="border border-border bg-bg-elevated/60 p-6"
        >
          <div className="mono mb-4 text-[10px] tracking-[0.22em] text-dim">
            PROFILE
          </div>
          <div className="relative aspect-[4/5] overflow-hidden border border-border bg-bg-panel">
            <Image
              src={siteConfig.profilePhoto}
              alt={siteConfig.name}
              fill
              sizes="(max-width: 1024px) 90vw, 360px"
              className="object-cover object-[center_15%]"
            />
          </div>
          <dl className="mt-5 space-y-3 mono text-xs text-muted">
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-dim">NAME</dt>
              <dd>{siteConfig.name}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-2">
              <dt className="text-dim">FOCUS</dt>
              <dd className="text-right">Systems · Full-Stack · Modernization</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-dim">STATUS</dt>
              <dd className="text-lime">Open to opportunities</dd>
            </div>
          </dl>
        </motion.aside>
      </div>
    </section>
  );
}
