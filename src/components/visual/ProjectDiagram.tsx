"use client";

import { useReducedMotion } from "@/lib/hooks";

interface ProjectDiagramProps {
  type: "pos" | "healthcare" | "mobile" | "api";
}

function Node({ x, y, label, wide }: { x: number; y: number; label: string; wide?: boolean }) {
  const w = wide ? 140 : 110;
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y - 16}
        width={w}
        height={32}
        rx={2}
        fill="rgba(0,212,255,0.08)"
        stroke="rgba(0,212,255,0.4)"
      />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fill="#eef1f5"
        fontSize="11"
        fontFamily="monospace"
      >
        {label}
      </text>
    </g>
  );
}

export function ProjectDiagram({ type }: ProjectDiagramProps) {
  const reduced = useReducedMotion();

  if (type === "pos") {
    const steps = [
      "Customer",
      "POS / Reservation UI",
      "Odoo",
      "Payment Gateway",
      "Database / Reporting",
    ];
    return (
      <svg viewBox="0 0 360 340" className="h-full w-full">
        {steps.map((label, i) => {
          const y = 36 + i * 60;
          return (
            <g key={label}>
              <Node x={180} y={y} label={label} wide />
              {i < steps.length - 1 && (
                <line
                  x1={180}
                  y1={y + 16}
                  x2={180}
                  y2={y + 44}
                  stroke="rgba(0,212,255,0.35)"
                  strokeDasharray="3 4"
                >
                  {!reduced && (
                    <animate
                      attributeName="stroke-dashoffset"
                      from="0"
                      to="-20"
                      dur="1.2s"
                      repeatCount="indefinite"
                    />
                  )}
                </line>
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  if (type === "healthcare") {
    const steps = [
      "Legacy System",
      "Perl / PHP / Oracle",
      "Migration Layer",
      "Modern Infrastructure",
      "HL7 Processing",
    ];
    return (
      <svg viewBox="0 0 360 340" className="h-full w-full">
        <defs>
          <linearGradient id="mig" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0b429" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <rect x="40" y="20" width="8" height="300" fill="url(#mig)" opacity="0.5" />
        {steps.map((label, i) => (
          <g key={label}>
            <Node x={200} y={40 + i * 60} label={label} wide />
            {!reduced && i === 2 && (
              <rect x="44" y="20" width="4" height="40" fill="#00d4ff">
                <animate attributeName="y" values="20;280;20" dur="4s" repeatCount="indefinite" />
              </rect>
            )}
          </g>
        ))}
      </svg>
    );
  }

  if (type === "mobile") {
    return (
      <svg viewBox="0 0 360 340" className="h-full w-full">
        <rect
          x="120"
          y="30"
          width="120"
          height="240"
          rx="18"
          fill="#0e1014"
          stroke="rgba(0,212,255,0.45)"
          className={reduced ? undefined : "float-y"}
        />
        <rect x="145" y="42" width="70" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
        <rect x="135" y="70" width="90" height="20" rx="2" fill="rgba(0,212,255,0.25)" />
        <rect x="135" y="104" width="90" height="70" rx="2" fill="rgba(255,255,255,0.05)" />
        <rect x="135" y="188" width="42" height="32" rx="2" fill="rgba(79,140,255,0.25)" />
        <rect x="183" y="188" width="42" height="32" rx="2" fill="rgba(184,242,85,0.18)" />
        <text x="180" y="300" textAnchor="middle" fill="#8a929e" fontSize="11" fontFamily="monospace">
          React Native · iOS · Android
        </text>
      </svg>
    );
  }

  // api
  const nodes = ["Frontend", "API Gateway", "Backend Service", "Database", "External Platform"];
  return (
    <svg viewBox="0 0 360 340" className="h-full w-full">
      {nodes.map((label, i) => {
        const y = 36 + i * 58;
        return (
          <g key={label}>
            <Node x={180} y={y} label={label} wide />
            {i < nodes.length - 1 && (
              <>
                <path
                  d={`M180 ${y + 16} L180 ${y + 42}`}
                  stroke="rgba(0,212,255,0.4)"
                  fill="none"
                  markerEnd="url(#arrow)"
                />
                {!reduced && (
                  <circle r="3" fill="#00d4ff">
                    <animateMotion
                      dur="1.8s"
                      repeatCount="indefinite"
                      path={`M180 ${y + 16} L180 ${y + 42}`}
                      begin={`${i * 0.25}s`}
                    />
                  </circle>
                )}
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}
