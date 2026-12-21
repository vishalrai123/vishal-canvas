"use client";

import Link from "next/link";
import { useState } from "react";

export interface TopologyProject {
  taskId: string;
  slug: string;
  title: string;
  metric: string;
  summary: string;
}

export interface TopologyNode {
  id: string;
  label: string;
  sublabel: string;
  verified?: boolean;
  personal?: boolean;
  projects: TopologyProject[];
}

// Coordinates on a 640x380 viewBox for orthogonal hairline connectors between nodes.
const WIRE_PATHS: Record<string, string> = {
  mcp: "M 320 156 L 320 108 Q 320 94 334 94 L 468 94 Q 482 94 482 80 L 482 68",
  load: "M 244 176 L 198 176 Q 184 176 184 162 L 184 118 Q 184 104 170 104 L 146 104",
  cloud: "M 396 182 L 478 182",
  liquibase: "M 244 198 L 198 198 Q 184 198 184 212 L 184 228 Q 184 242 170 242 L 146 242",
  cartographer: "M 320 216 L 320 258 Q 320 272 306 272 L 168 272 Q 154 272 154 286 L 154 320",
  stakewake: "M 320 216 L 320 320",
  aegis: "M 320 216 L 320 258 Q 320 272 334 272 L 472 272 Q 486 272 486 286 L 486 320",
};

// Positioned nodes as percentages inside the desktop 640x380 stage (exact alignment with WIRE_PATHS).
const DESKTOP_POS: Record<string, { left: string; top: string; width: string }> = {
  mcp: { left: "75.3%", top: "17.9%", width: "26%" },
  load: { left: "13.5%", top: "27.4%", width: "24%" },
  core: { left: "50%", top: "48.9%", width: "24.5%" },
  cloud: { left: "84.5%", top: "47.9%", width: "25%" },
  liquibase: { left: "13.5%", top: "63.7%", width: "24%" },
  cartographer: { left: "24.1%", top: "84.5%", width: "24.5%" },
  stakewake: { left: "50%", top: "84.5%", width: "21%" },
  aegis: { left: "75.9%", top: "84.5%", width: "21%" },
};

export function ArchitectureTopology({ nodes }: { nodes: TopologyNode[] }) {
  const [selectedId, setSelectedId] = useState<string>("mcp");
  const active = nodes.find((n) => n.id === selectedId) ?? nodes[0];
  const personalNodes = nodes.filter((n) => n.personal);
  const enterpriseNodes = nodes.filter((n) => !n.personal);

  const nodeButtonClass = (node: TopologyNode, position: "absolute" | "relative", compact = false) => {
    const isActive = node.id === active.id;
    const isCore = node.id === "core";
    const base = `${position} group flex flex-col items-center justify-center rounded-[3px] border text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link`;
    const size = compact ? "px-2 py-2" : "px-2.5 py-2.5";
    const state = isActive
      ? node.verified && node.personal
        ? "border-verified bg-surface-2 text-ink shadow-[0_0_0_1px_var(--verified)]"
        : "border-accent bg-surface-2 text-ink shadow-[0_0_0_1px_var(--accent)]"
      : isCore
        ? "border-line-strong bg-surface text-ink hover:border-accent"
        : "border-line bg-surface text-ink hover:border-line-strong hover:bg-surface-2";
    return `${base} ${size} ${state}`;
  };

  return (
    <div className="flex flex-col border border-line bg-bg">
      {/* Desktop interactive schematic diagram */}
      <div className="schematic-grid relative hidden aspect-[640/380] w-full overflow-hidden sm:block">
        {/* Drafting corner crosshairs */}
        <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 font-mono text-[0.7rem] leading-none text-line-strong">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 font-mono text-[0.7rem] leading-none text-line-strong">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 font-mono text-[0.7rem] leading-none text-line-strong">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 font-mono text-[0.7rem] leading-none text-line-strong">+</span>

        {/* Dashed Personal Lab enclosure */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[5%] left-[7.5%] right-[7.5%] top-[71.5%] rounded-[4px] border border-dashed border-line-strong/80 bg-bg/40"
        >
          <span className="absolute left-5 top-0 -translate-y-1/2 bg-bg px-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
            Personal Lab
          </span>
        </div>

        {/* SVG connector wires */}
        <svg viewBox="0 0 640 380" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          {Object.entries(WIRE_PATHS).map(([id, d]) => {
            const isActive = id === active.id || active.id === "core";
            const strokeColor =
              id === active.id
                ? active.verified && active.personal
                  ? "var(--verified)"
                  : "var(--accent)"
                : active.id === "core"
                  ? "var(--accent)"
                  : "var(--line-strong)";
            return (
              <path
                key={id}
                d={d}
                fill="none"
                className="wire"
                stroke={strokeColor}
                strokeWidth={id === active.id ? 2 : isActive ? 1.5 : 1.1}
                strokeOpacity={id === active.id ? 1 : isActive ? 0.85 : 0.7}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            );
          })}
        </svg>

        {/* Interactive HTML node buttons aligned directly on the viewBox coordinates */}
        {nodes.map((node) => {
          const pos = DESKTOP_POS[node.id];
          if (!pos) return null;
          const isActive = node.id === active.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              onMouseEnter={() => setSelectedId(node.id)}
              aria-pressed={isActive}
              style={{
                left: pos.left,
                top: pos.top,
                width: pos.width,
                transform: "translate(-50%, -50%)",
              }}
              className={nodeButtonClass(node, "absolute", node.personal)}
            >
              <span className="flex items-center gap-1.5 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.06em] text-ink lg:text-[0.7rem]">
                {node.verified && (
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${isActive && !node.personal ? "bg-accent" : "bg-verified"}`}
                    aria-hidden="true"
                  />
                )}
                {node.label}
              </span>
              {!node.personal && (
                <span className="mt-0.5 truncate text-[0.64rem] text-muted">{node.sublabel}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Mobile compact node selector */}
      <div className="schematic-grid space-y-4 p-4 sm:hidden">
        <div className="grid grid-cols-2 gap-2">
          {enterpriseNodes.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={node.id === active.id}
              className={nodeButtonClass(node, "relative", true)}
            >
              <span className="flex items-center gap-1.5 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.05em]">
                {node.verified && <span className="h-1.5 w-1.5 rounded-full bg-verified" aria-hidden="true" />}
                {node.label}
              </span>
              <span className="mt-0.5 text-[0.64rem] text-muted">{node.sublabel}</span>
            </button>
          ))}
        </div>
        <div className="rounded-[3px] border border-dashed border-line-strong p-2.5">
          <p className="mb-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">Personal Lab</p>
          <div className="grid grid-cols-3 gap-1.5">
            {personalNodes.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={node.id === active.id}
                className={nodeButtonClass(node, "relative", true)}
              >
                <span className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.04em]">{node.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Inspector Strip driven by the active node */}
      <div className="border-t border-line bg-surface p-4 md:px-5" aria-live="polite">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${active.personal ? "bg-verified" : "bg-accent"}`}
              aria-hidden="true"
            />
            <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-ink">
              {active.label}
            </span>
            <span className="font-mono text-[0.68rem] text-muted">
              · {active.projects.length} {active.projects.length === 1 ? "case study" : "case studies"}
            </span>
          </div>
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.08em] text-muted">
            Click node to inspect
          </span>
        </div>

        <ul className="mt-3 divide-y divide-line border-t border-line">
          {active.projects.slice(0, 3).map((proj) => (
            <li key={proj.taskId}>
              <Link
                href={`/work/${proj.slug}/`}
                className="group flex items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:text-link"
              >
                <div className="min-w-0">
                  <span className="font-mono text-[0.68rem] text-muted">{proj.taskId}</span>
                  <span className="mx-2 text-line-strong" aria-hidden="true">/</span>
                  <span className="font-medium text-ink transition-colors group-hover:text-link">{proj.title}</span>
                </div>
                <span className="shrink-0 font-mono text-[0.72rem] text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-link">
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
