"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, ArrowDownRight, FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { HeroPortrait } from "@/components/visual/HeroPortrait";
import { useReducedMotion } from "@/lib/hooks";

export function Hero() {
  const reduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % siteConfig.roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] section-pad flex flex-col justify-center pb-28 pt-16 lg:pb-20 lg:pt-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 xl:gap-20">
        <div>
          <div className="mb-5 flex items-center gap-4 lg:mb-6">
            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mono text-[11px] tracking-[0.28em] text-dim"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              ENGINEERING WORKSPACE ONLINE
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative ml-auto h-12 w-12 shrink-0 overflow-hidden ring-1 ring-accent/35 sm:h-14 sm:w-14 lg:hidden"
            >
              <Image
                src="/me.jpeg"
                alt=""
                fill
                sizes="56px"
                className="object-cover object-[center_12%]"
                aria-hidden
              />
            </motion.div>
          </div>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="display text-[clamp(2.75rem,7.5vw,6.25rem)] font-semibold leading-[0.9] tracking-[-0.04em]"
          >
            BADAL
            <br />
            PATEL
          </motion.h1>

          <div className="relative mt-5 h-7">
            <AnimatePresence mode="wait">
              <motion.p
                key={siteConfig.roles[roleIndex]}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="mono text-sm tracking-[0.2em] text-accent uppercase"
              >
                {siteConfig.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-ink/90 md:text-2xl"
          >
            {siteConfig.headline}
          </motion.p>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-muted md:text-[15px]"
          >
            {siteConfig.supporting}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton as="a" href="#work">
              Explore My Work
              <ArrowDownRight size={16} />
            </MagneticButton>
            <MagneticButton
              as="a"
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <FileText size={16} />
              View Resume
            </MagneticButton>
            <MagneticButton as="a" href="#contact" variant="ghost">
              Let&apos;s Talk
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.45 }}
            className="mt-9 flex items-center gap-5"
          >
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted transition-colors duration-200 hover:text-accent"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted transition-colors duration-200 hover:text-accent"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href={siteConfig.social.email}
              aria-label="Email"
              className="text-muted transition-colors duration-200 hover:text-accent"
            >
              <Mail size={18} />
            </a>
            <a
              href={siteConfig.resumePath}
              download
              className="mono ml-1 text-[11px] tracking-[0.18em] text-dim underline-offset-4 transition-colors duration-200 hover:text-accent hover:underline"
            >
              DOWNLOAD RESUME
            </a>
          </motion.div>

          {/* Mobile cinematic strip — one surface, not a second widget stack */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="relative mt-10 aspect-[16/10] overflow-hidden ring-1 ring-white/10 lg:hidden"
          >
            <Image
              src="/me.jpeg"
              alt="Badal Patel"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_18%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/25 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
              {["React", "Python", "Odoo", "APIs", "Cloud"].map((t) => (
                <span
                  key={t}
                  className="mono border border-white/15 bg-bg/55 px-2 py-1 text-[9px] tracking-[0.16em] text-white/80 backdrop-blur-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="hidden justify-self-end lg:block lg:w-full lg:max-w-[460px] xl:max-w-[500px]">
          <HeroPortrait />
        </div>
      </div>
    </section>
  );
}
