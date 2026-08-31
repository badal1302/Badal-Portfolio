"use client";

import { useEffect, useState } from "react";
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
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-32 pt-14 section-pad sm:pb-28 sm:pt-16 lg:pb-20 lg:pt-12"
    >
      <div className="mx-auto grid w-full min-w-0 max-w-7xl items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 xl:gap-20">
        {/* Portrait first on mobile */}
        <div className="order-1 lg:order-2 lg:justify-self-end lg:w-full lg:max-w-[460px] xl:max-w-[500px]">
          <HeroPortrait />
        </div>

        <div className="order-2 min-w-0 lg:order-1">
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-4 flex items-center gap-2 mono text-[10px] tracking-[0.18em] text-dim sm:mb-6 sm:text-[11px] sm:tracking-[0.28em]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
            <span className="sm:hidden">WORKSPACE ONLINE</span>
            <span className="hidden sm:inline">ENGINEERING WORKSPACE ONLINE</span>
          </motion.div>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="display text-[clamp(2.5rem,11vw,6.25rem)] font-semibold leading-[0.9] tracking-[-0.04em]"
          >
            BADAL
            <br />
            PATEL
          </motion.h1>

          <div className="relative mt-4 h-6 sm:mt-5 sm:h-7">
            <AnimatePresence mode="wait">
              <motion.p
                key={siteConfig.roles[roleIndex]}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="mono text-xs tracking-[0.16em] text-accent uppercase sm:text-sm sm:tracking-[0.2em]"
              >
                {siteConfig.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-base leading-relaxed text-ink/90 sm:mt-7 sm:max-w-xl sm:text-lg md:text-2xl"
          >
            {siteConfig.headline}
          </motion.p>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 text-sm leading-relaxed text-muted sm:mt-4 sm:max-w-lg sm:text-[15px]"
          >
            {siteConfig.supporting}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-3"
          >
            <MagneticButton as="a" href="#work" className="w-full sm:w-auto">
              Explore My Work
              <ArrowDownRight size={16} />
            </MagneticButton>
            <MagneticButton
              as="a"
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              <FileText size={16} />
              View Resume
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              variant="ghost"
              className="w-full sm:w-auto"
            >
              Let&apos;s Talk
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.22, duration: 0.45 }}
            className="mt-7 flex flex-col gap-4 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
          >
            <div className="flex items-center gap-5">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted transition-colors duration-200 hover:text-accent"
              >
                <GitHubIcon size={20} />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted transition-colors duration-200 hover:text-accent"
              >
                <LinkedInIcon size={20} />
              </a>
              <a
                href={siteConfig.social.email}
                aria-label="Email"
                className="text-muted transition-colors duration-200 hover:text-accent"
              >
                <Mail size={20} />
              </a>
            </div>
            <a
              href={siteConfig.resumePath}
              download
              className="mono w-full border border-border px-4 py-2.5 text-center text-[10px] tracking-[0.16em] text-dim transition-colors duration-200 hover:border-accent hover:text-accent sm:w-auto sm:border-0 sm:p-0 sm:text-[11px] sm:tracking-[0.18em] sm:hover:underline"
            >
              DOWNLOAD RESUME
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
