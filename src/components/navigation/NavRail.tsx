"use client";

import { navItems } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { useActiveSection } from "@/lib/hooks";

export function NavRail() {
  const ids = navItems.map((n) => n.id);
  const active = useActiveSection(ids);

  return (
    <nav
      aria-label="Primary"
      className="fixed left-0 top-0 z-40 hidden h-screen w-[4.5rem] flex-col items-center justify-center border-r border-border bg-bg/40 backdrop-blur-md lg:flex"
    >
      <ul className="flex flex-col gap-5">
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={item.href}
                data-cursor="LINK"
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "group relative flex flex-col items-center gap-1 px-1 py-1 transition-colors",
                  isActive ? "text-accent" : "text-dim hover:text-muted",
                )}
              >
                <span className="mono text-[10px] tracking-widest">
                  {item.index}
                </span>
                <span
                  className={cn(
                    "display text-[9px] tracking-[0.18em] writing-vertical transition-opacity",
                    isActive ? "opacity-100" : "opacity-70 group-hover:opacity-100",
                  )}
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  {item.label}
                </span>
                {isActive && (
                  <span className="absolute -right-[1px] top-1/2 h-6 w-[2px] -translate-y-1/2 bg-accent" />
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
