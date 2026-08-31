"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site";
import { useReducedMotion } from "@/lib/hooks";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const reduced = useReducedMotion();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) return;

    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      // Soft fallback so the message can still reach inbox without a backend
      window.setTimeout(() => {
        window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      }, 900);
    }, reduced ? 200 : 1100);
  };

  return (
    <section id="contact" className="relative section-pad py-24 pb-36 md:py-32 md:pb-40">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="08" title="Contact" />
        <motion.h3
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="display max-w-3xl text-3xl font-semibold leading-tight md:text-5xl"
        >
          Have a system worth building?
        </motion.h3>
        <p className="mt-5 max-w-2xl text-muted md:text-lg">
          Whether it&apos;s a modern web platform, backend integration, enterprise
          application, mobile experience, or modernization challenge — let&apos;s
          talk.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-3">
            <MagneticButton
              as="a"
              href={siteConfig.social.email}
              variant="secondary"
              className="w-full justify-start"
              cursorLabel="OPEN"
            >
              <Mail size={16} />
              Email Me
            </MagneticButton>
            <MagneticButton
              as="a"
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="w-full justify-start"
              cursorLabel="LINK"
            >
              <LinkedInIcon size={16} />
              LinkedIn
            </MagneticButton>
            <MagneticButton
              as="a"
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="w-full justify-start"
              cursorLabel="LINK"
            >
              <GitHubIcon size={16} />
              GitHub
            </MagneticButton>
            <MagneticButton
              as="a"
              href={siteConfig.resumePath}
              download
              variant="ghost"
              className="w-full justify-start"
              cursorLabel="OPEN"
            >
              Download Resume
            </MagneticButton>
          </div>

          <div className="border border-border bg-bg-elevated/50 p-6 md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <p className="mono text-[10px] tracking-[0.22em] text-dim">
                TRANSMISSION CHANNEL
              </p>
              <span className="mono text-[10px] text-lime">● READY</span>
            </div>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[260px] flex-col items-center justify-center text-center"
              >
                <p className="display text-3xl font-semibold text-accent">
                  TRANSMISSION SENT ✓
                </p>
                <p className="mt-3 max-w-sm text-sm text-muted">
                  Opening your mail client as a fallback delivery path. Replace
                  the email in <code className="mono text-accent">site.ts</code> with
                  your real address.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <label className="block">
                  <span className="mono text-[10px] tracking-[0.18em] text-dim">
                    NAME
                  </span>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    className="mt-2 w-full border border-border bg-bg px-3 py-3 text-sm text-ink outline-none transition-colors focus:border-accent"
                  />
                </label>
                <label className="block">
                  <span className="mono text-[10px] tracking-[0.18em] text-dim">
                    EMAIL
                  </span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-2 w-full border border-border bg-bg px-3 py-3 text-sm text-ink outline-none transition-colors focus:border-accent"
                  />
                </label>
                <label className="block">
                  <span className="mono text-[10px] tracking-[0.18em] text-dim">
                    MESSAGE
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="mt-2 w-full resize-y border border-border bg-bg px-3 py-3 text-sm text-ink outline-none transition-colors focus:border-accent"
                  />
                </label>
                <MagneticButton
                  type="submit"
                  disabled={sending}
                  className="w-full sm:w-auto"
                  cursorLabel="OPEN"
                >
                  {sending ? "Transmitting..." : "Send transmission"}
                  <Send size={15} />
                </MagneticButton>
              </form>
            )}
          </div>
        </div>

        <footer className="mt-20 flex flex-col gap-3 border-t border-border pt-8 mono text-[11px] text-dim md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Built as an engineering workspace.</p>
          <p>
            Tip: type <span className="text-accent">badal</span> for a hidden terminal.
          </p>
        </footer>
      </div>
    </section>
  );
}
