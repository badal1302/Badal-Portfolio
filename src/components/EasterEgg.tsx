"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { siteConfig } from "@/data/site";

const HELP = `Available commands:
  help        Show this list
  about       Whoami brief
  skills      Core stack summary
  experience  Career checkpoints
  projects    Featured work
  contact     How to reach me
  clear       Clear the screen
  exit        Close terminal`;

function runCommand(cmd: string): string {
  const c = cmd.trim().toLowerCase();
  switch (c) {
    case "help":
    case "?":
      return HELP;
    case "whoami":
    case "about":
      return `${siteConfig.name}
Software Developer
Building things across frontend, backend, cloud and enterprise systems.`;
    case "skills":
      return `Python · TypeScript · React · Node.js · Odoo
PostgreSQL · MySQL · REST APIs · React Native
AWS · Azure · HL7 · Flask · Express`;
    case "experience":
      return `Medtech LLC — Software Developer (Dec 2025 – Current)
SilverXis Inc. — Software Developer (Sep 2024 – Apr 2026)
IIHT — Programmer (Aug 2020 – Jul 2022)`;
    case "projects":
      return `01 Enterprise POS & Reservation Platform
02 Healthcare System Modernization
03 Mobile Platform (React Native)
04 API & Backend Integration`;
    case "contact":
      return `Email: ${siteConfig.email}
GitHub: ${siteConfig.social.github}
LinkedIn: ${siteConfig.social.linkedin}`;
    case "clear":
      return "__CLEAR__";
    case "exit":
    case "quit":
      return "__EXIT__";
    case "":
      return "";
    default:
      return `Command not found: ${cmd}
Type 'help' for available commands.`;
  }
}

export function EasterEgg() {
  const [open, setOpen] = useState(false);
  const [buffer, setBuffer] = useState("");
  const [lines, setLines] = useState<string[]>([
    "badal.dev terminal v1.0",
    "Type 'help' to begin.",
    "",
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || (e.target as HTMLElement)?.isContentEditable) {
        return;
      }
      if (open) return;
      if (e.key.length === 1 && /[a-z]/i.test(e.key)) {
        const next = (buffer + e.key.toLowerCase()).slice(-5);
        setBuffer(next);
        if (next === "badal") {
          setOpen(true);
          setBuffer("");
        }
      } else if (e.key === "Escape") {
        setBuffer("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [buffer, open]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines, open]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cmd = input;
    setInput("");
    const result = runCommand(cmd);
    if (result === "__EXIT__") {
      setOpen(false);
      return;
    }
    if (result === "__CLEAR__") {
      setLines([]);
      return;
    }
    setLines((prev) => [
      ...prev,
      `> ${cmd}`,
      ...(result ? result.split("\n") : []),
      "",
    ]);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label="Secret terminal"
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          className="fixed bottom-24 left-4 right-4 z-[90] mx-auto max-w-xl overflow-hidden border border-accent/30 bg-bg/95 shadow-2xl backdrop-blur-md md:left-auto md:right-8 md:bottom-8"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-2">
            <span className="mono text-[11px] tracking-[0.2em] text-accent">
              SECRET // TERMINAL
            </span>
            <button
              type="button"
              aria-label="Close terminal"
              onClick={() => setOpen(false)}
              className="text-muted hover:text-ink"
            >
              <X size={16} />
            </button>
          </div>
          <div className="scrollbar-thin h-64 overflow-y-auto p-4 mono text-xs leading-relaxed text-muted md:h-72">
            {lines.map((line, i) => (
              <div key={`${i}-${line.slice(0, 12)}`} className="whitespace-pre-wrap">
                {line}
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 border-t border-border px-4 py-3 mono text-sm"
          >
            <span className="text-accent">{">"}</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent text-ink outline-none"
              aria-label="Terminal command"
              autoComplete="off"
              spellCheck={false}
            />
            <span className="cursor-blink text-accent">▌</span>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
