"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";

const nodes = [
  { id: "react", label: "React", x: 28, y: 22 },
  { id: "python", label: "Python", x: 68, y: 18 },
  { id: "odoo", label: "Odoo", x: 50, y: 42 },
  { id: "apis", label: "APIs", x: 22, y: 52 },
  { id: "cloud", label: "Cloud", x: 78, y: 48 },
  { id: "mobile", label: "Mobile", x: 38, y: 72 },
  { id: "db", label: "Databases", x: 62, y: 70 },
  { id: "health", label: "Healthcare", x: 50, y: 88 },
];

const links: [string, string][] = [
  ["react", "odoo"],
  ["python", "odoo"],
  ["odoo", "apis"],
  ["odoo", "cloud"],
  ["apis", "mobile"],
  ["cloud", "db"],
  ["mobile", "health"],
  ["db", "health"],
  ["react", "apis"],
  ["python", "db"],
];

export function WorkspaceViz() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<string | null>("odoo");

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setActive((prev) => {
        const idx = nodes.findIndex((n) => n.id === prev);
        return nodes[(idx + 1) % nodes.length].id;
      });
    }, 2800);
    return () => clearInterval(id);
  }, [reduced]);

  const nodeMap = useMemo(
    () => Object.fromEntries(nodes.map((n) => [n.id, n])),
    [],
  );

  return (
    <div className="relative aspect-square w-full max-w-lg">
      <div className="absolute inset-0 rounded-[2px] border border-border bg-bg-elevated/60">
        <div className="absolute inset-3 border border-border/60" />
        <div className="absolute left-3 top-3 mono text-[9px] tracking-[0.2em] text-dim">
          WORKSPACE // NODE MAP
        </div>
        <div className="absolute right-3 top-3 flex items-center gap-2 mono text-[9px] text-lime">
          <span className="h-1.5 w-1.5 rounded-full bg-lime pulse-soft" />
          LIVE
        </div>

        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
          {links.map(([a, b]) => {
            const na = nodeMap[a];
            const nb = nodeMap[b];
            const hot = active === a || active === b;
            return (
              <line
                key={`${a}-${b}`}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                className={
                  hot
                    ? "stroke-accent/45 transition-[stroke] duration-500"
                    : "stroke-white/10 transition-[stroke] duration-500"
                }
                strokeWidth={hot ? 0.35 : 0.2}
                strokeDasharray={reduced ? undefined : "1.2 1.6"}
              >
                {!reduced && (
                  <animate
                    attributeName="stroke-dashoffset"
                    from="0"
                    to="-20"
                    dur="10s"
                    repeatCount="indefinite"
                  />
                )}
              </line>
            );
          })}
        </svg>

        {nodes.map((node) => {
          const isActive = active === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onMouseEnter={() => setActive(node.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <span
                className={`block h-2.5 w-2.5 rounded-full border transition-all duration-500 ease-out ${
                  isActive
                    ? "scale-125 border-accent bg-accent shadow-[0_0_16px_rgba(0,212,255,0.45)]"
                    : "border-white/30 bg-bg-panel"
                }`}
              />
              <span
                className={`mono absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap text-[10px] tracking-wide transition-colors duration-500 ${
                  isActive ? "text-accent" : "text-muted"
                }`}
              >
                {node.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
