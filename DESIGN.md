---
name: Vishal Rai Portfolio
description: A developer portfolio styled as a matte control-room schematic with an interactive architecture topology map, supporting full dark and light drafting themes.
colors:
  bg: "#101214"
  surface: "#181b1e"
  surface-2: "#202429"
  line: "#2a2f35"
  line-strong: "#3c434d"
  ink: "#eceae4"
  muted: "#939aa4"
  accent: "#e89b2d"
  accent-ink: "#101214"
  link: "#f2ae4b"
  verified: "#2bb5a0"
  bg-light: "#f3f3ee"
  surface-light: "#ffffff"
  surface-2-light: "#e8e9e3"
  line-light: "#d2d5ce"
  line-strong-light: "#aab0a6"
  ink-light: "#14171a"
  muted-light: "#525962"
  accent-light: "#9a5700"
  accent-ink-light: "#ffffff"
  link-light: "#9a5700"
  verified-light: "#0c7768"
typography:
  display:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.35rem, 5vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 2.65rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Host Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  xs: "2px"
  sm: "4px"
  md: "6px"
  pill: "9999px"
spacing:
  gutter: "1.5rem"
  band: "5.5rem"
  container: "80rem"
---

# Design System: Vishal Rai Portfolio

## Overview

**Creative North Star: "Control Room Schematic"**

The portfolio reads like a precision hardware telemetry console and architectural blueprint plot — calm, engineered, and free of glowing cyberpunk clichés. Its signature opening is an interactive **System Architecture Topology Diagram** connecting Vishal's enterprise platform work (Core Platform, MCP & AI Agents, Load Framework, AWS/EKS & IaC, Liquibase Kit) and his independent **Personal Lab** (Cartographer, StakeWake, AEGIS). Selecting any node illuminates its signal path and surfaces the connected case studies and measured outcomes immediately.

Both dark and light themes ship as first-class drafting surfaces:
- **Dark (default):** Matte charcoal-slate anodised console (`#101214`), warm chalk ink (`#ECEAE4`), Instrument Amber (`#E89B2D`), Verified Teal (`#2BB5A0`).
- **Light:** Technical drafting vellum (`#F3F3EE`), carbon ink (`#14171A`), deepened drafting amber (`#9A5700`), deepened teal (`#0C7768`).

## Typography

- **Display & prose:** `Host Grotesk` (weights 400–700). Tight negative tracking on display headings, comfortable 65–72ch measure on prose.
- **Telemetry, paths, identifiers, counts:** `JetBrains Mono` with `font-variant-numeric: tabular-nums`. Used strictly for real data (task IDs, metrics, counts, keyboard shortcuts, tool names), never as decorative costume on body text.

## Layout & Rhythm

- Free vertical scrolling (no mandatory scroll snapping, no trapped inner project scrollbars).
- Slim fixed top instrument header (`56px`) with identity mark, section links, `RESUME.PDF`, `Ctrl K` command palette, and theme toggle.
- Content container `max-w-7xl` (`80rem`) with crisp `1px` etched hairline dividers instead of nested drop-shadow cards.
- Blueprint crosshairs and subtle drafting grid live strictly inside the Architecture Topology canvas.

## Elevation & Color Rules

- Flat, etched, tonal depth separated by `1px` hairlines (`--line`, `--line-strong`). No neon glows, no gradient text, no decorative blur blobs.
- **Instrument Amber (`--accent` / `--link`)** marks primary actions, active navigation/topology nodes, and key deltas.
- **Verified Teal (`--verified`)** marks verified zero-error/zero-failure results and Personal Lab live indicators.

## Do's and Don'ts

- **Do** keep all data sourced from `tasks/`, `profile.md`, and `resume/resume.md`.
- **Do** maintain WCAG AA contrast in both dark and light modes, full keyboard navigation, and `prefers-reduced-motion` support.
- **Don't** add eyebrow kickers above section headings, invented version numbers, or fake live-uptime telemetry.
- **Don't** trap projects inside nested `50vh` scroll containers.
