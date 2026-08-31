"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/navigation";
import { useActiveSection } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const ids = navItems.map((n) => n.id);
  const active = useActiveSection(ids);
  const compact = navItems.filter((n) =>
    ["home", "journey", "work", "stack", "contact"].includes(n.id),
  );

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-bg/85 backdrop-blur-lg lg:hidden">
        <nav aria-label="Mobile primary" className="flex items-stretch justify-between px-2 pb-[env(safe-area-inset-bottom)]">
          {compact.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 py-3 mono text-[9px] tracking-wider",
                active === item.id ? "text-accent" : "text-dim",
              )}
            >
              <span>{item.index}</span>
              <span>{item.label}</span>
            </a>
          ))}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex flex-1 flex-col items-center justify-center gap-0.5 py-3 text-muted"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
            <span className="mono text-[9px] tracking-wider">MORE</span>
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-bg/95 backdrop-blur-md lg:hidden"
          >
            <div className="flex h-full flex-col justify-center px-8 pb-24">
              <p className="mono mb-8 text-[11px] tracking-[0.3em] text-dim">
                CHAPTERS
              </p>
              <ul className="space-y-4">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-baseline gap-4 text-2xl display",
                        active === item.id ? "text-accent" : "text-ink",
                      )}
                    >
                      <span className="mono text-xs text-dim">{item.index}</span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
