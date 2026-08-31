"use client";

import { useReducedMotion } from "@/lib/hooks";

interface SystemVizProps {
  type: "enterprise" | "payment" | "healthcare" | "backend" | "mobile";
}

export function SystemViz({ type }: SystemVizProps) {
  const reduced = useReducedMotion();

  if (type === "payment") {
    return (
      <svg viewBox="0 0 480 280" className="h-full w-full">
        {["Cart", "Auth", "Gateway", "Ledger", "Receipt"].map((label, i) => {
          const x = 40 + i * 85;
          return (
            <g key={label}>
              <rect
                x={x}
                y={110}
                width={70}
                height={36}
                rx={2}
                fill="rgba(0,212,255,0.08)"
                stroke="rgba(0,212,255,0.45)"
              />
              <text
                x={x + 35}
                y={132}
                textAnchor="middle"
                fill="#8a929e"
                fontSize="10"
                fontFamily="monospace"
              >
                {label}
              </text>
              {i < 4 && (
                <line
                  x1={x + 70}
                  y1={128}
                  x2={x + 85}
                  y2={128}
                  stroke="rgba(0,212,255,0.35)"
                  strokeDasharray="3 4"
                >
                  {!reduced && (
                    <animate
                      attributeName="stroke-dashoffset"
                      from="0"
                      to="-28"
                      dur="1.4s"
                      repeatCount="indefinite"
                    />
                  )}
                </line>
              )}
            </g>
          );
        })}
        {!reduced &&
          [0, 1, 2].map((i) => (
            <circle key={i} r="3" fill="#00d4ff">
              <animateMotion
                dur={`${2 + i * 0.4}s`}
                repeatCount="indefinite"
                path="M75 128 H405"
                begin={`${i * 0.5}s`}
              />
            </circle>
          ))}
        <text x="24" y="40" fill="#5c6572" fontSize="11" fontFamily="monospace">
          TRANSACTION FLOW
        </text>
      </svg>
    );
  }

  if (type === "healthcare") {
    return (
      <svg viewBox="0 0 480 280" className="h-full w-full">
        <text x="24" y="36" fill="#5c6572" fontSize="11" fontFamily="monospace">
          HL7-LIKE MESSAGE STREAM
        </text>
        {[0, 1, 2, 3].map((row) => (
          <g key={row}>
            <rect
              x="40"
              y={70 + row * 45}
              width="400"
              height="28"
              fill="rgba(79,140,255,0.06)"
              stroke="rgba(79,140,255,0.25)"
            />
            <text
              x="52"
              y={88 + row * 45}
              fill="#8a929e"
              fontSize="10"
              fontFamily="monospace"
            >
              {["MSH|^~\\&|SEND|RECV", "PID|||PATIENT^ID", "OBR|1||ORDER^PANEL", "OBX|1|NM|RESULT"][row]}
            </text>
            {!reduced && (
              <rect x="40" y={70 + row * 45} width="40" height="28" fill="rgba(0,212,255,0.15)">
                <animate
                  attributeName="x"
                  values="40;400;40"
                  dur={`${3 + row * 0.4}s`}
                  repeatCount="indefinite"
                />
              </rect>
            )}
          </g>
        ))}
      </svg>
    );
  }

  if (type === "backend") {
    return (
      <svg viewBox="0 0 480 280" className="h-full w-full">
        <text x="24" y="36" fill="#5c6572" fontSize="11" fontFamily="monospace">
          API REQUEST / RESPONSE
        </text>
        {[
          { y: 90, label: "REQ  GET /api/v1/resources", color: "#00d4ff" },
          { y: 150, label: "RES  200 OK  application/json", color: "#b8f255" },
        ].map((row) => (
          <g key={row.label}>
            <rect
              x="40"
              y={row.y}
              width="400"
              height="40"
              fill="rgba(255,255,255,0.03)"
              stroke="rgba(255,255,255,0.1)"
            />
            <text x="56" y={row.y + 25} fill={row.color} fontSize="12" fontFamily="monospace">
              {row.label}
            </text>
            {!reduced && (
              <line
                x1="40"
                y1={row.y + 40}
                x2="440"
                y2={row.y + 40}
                stroke={row.color}
                strokeOpacity="0.35"
                strokeDasharray="6 8"
              >
                <animate attributeName="stroke-dashoffset" from="0" to="-40" dur="2s" repeatCount="indefinite" />
              </line>
            )}
          </g>
        ))}
        <text x="56" y="230" fill="#5c6572" fontSize="11" fontFamily="monospace">
          latency: ~42ms · retries: 0 · cache: HIT
        </text>
      </svg>
    );
  }

  if (type === "mobile") {
    return (
      <svg viewBox="0 0 480 280" className="h-full w-full">
        <text x="24" y="36" fill="#5c6572" fontSize="11" fontFamily="monospace">
          DEVICE SURFACE
        </text>
        <rect
          x="180"
          y="50"
          width="120"
          height="210"
          rx="16"
          fill="#0e1014"
          stroke="rgba(0,212,255,0.4)"
        />
        <rect x="200" y="62" width="80" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
        <rect x="195" y="90" width="90" height="18" rx="2" fill="rgba(0,212,255,0.2)" />
        <rect x="195" y="120" width="90" height="50" rx="2" fill="rgba(255,255,255,0.05)" />
        <rect x="195" y="182" width="42" height="28" rx="2" fill="rgba(79,140,255,0.2)" />
        <rect x="243" y="182" width="42" height="28" rx="2" fill="rgba(184,242,85,0.15)" />
        {!reduced && (
          <rect x="195" y="90" width="90" height="18" rx="2" fill="rgba(0,212,255,0.08)">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2.5s" repeatCount="indefinite" />
          </rect>
        )}
      </svg>
    );
  }

  // enterprise
  return (
    <svg viewBox="0 0 480 280" className="h-full w-full">
      <text x="24" y="36" fill="#5c6572" fontSize="11" fontFamily="monospace">
        INTERCONNECTED MODULES
      </text>
      {[
        { x: 80, y: 80, label: "CRM" },
        { x: 220, y: 70, label: "OPS" },
        { x: 340, y: 95, label: "AUTH" },
        { x: 140, y: 170, label: "DATA" },
        { x: 280, y: 180, label: "REPORT" },
      ].map((m) => (
        <g key={m.label}>
          <rect
            x={m.x}
            y={m.y}
            width="72"
            height="40"
            rx="2"
            fill="rgba(0,212,255,0.07)"
            stroke="rgba(0,212,255,0.35)"
          />
          <text
            x={m.x + 36}
            y={m.y + 24}
            textAnchor="middle"
            fill="#eef1f5"
            fontSize="11"
            fontFamily="monospace"
          >
            {m.label}
          </text>
        </g>
      ))}
      <path
        d="M116 100 H220 M256 90 H340 M176 170 V120 M316 180 V135"
        fill="none"
        stroke="rgba(255,255,255,0.15)"
        strokeDasharray="4 5"
        className={reduced ? undefined : "circuit-line"}
      />
    </svg>
  );
}
