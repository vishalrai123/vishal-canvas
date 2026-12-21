---
name: Vishal Rai Portfolio
description: An interactive bento workbench portfolio styled after modern developer product studios, with full Porcelain Light (default) and Obsidian Dark theme parity.
colors:
  bg-light: "#fafafb"
  surface-light: "#ffffff"
  surface-2-light: "#f2f3f6"
  line-light: "#e4e6eb"
  line-strong-light: "#cfd4dc"
  ink-light: "#14161a"
  muted-light: "#5b616e"
  accent-light: "#2348f5"
  accent-ink-light: "#ffffff"
  verified-light: "#0a7b52"
  verified-soft-light: "#e6f6ef"
  bg-dark: "#0e0f12"
  surface-dark: "#15171c"
  surface-2-dark: "#1d2027"
  line-dark: "#262a33"
  line-strong-dark: "#363b47"
  ink-dark: "#f2f3f5"
  muted-dark: "#9ba2ae"
  accent-dark: "#4769ff"
  accent-ink-dark: "#ffffff"
  link-dark: "#7c98ff"
  verified-dark: "#22c58b"
  verified-soft-dark: "#0d2920"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.2vw, 2.55rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  metric:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 3.6vw, 3.1rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.1rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.6
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.78rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: "6px"
  md: "10px"
  lg: "14px"
  pill: "9999px"
spacing:
  gap: "1rem"
  band: "4rem"
  container: "78rem"
---

# Design System: Vishal Rai Portfolio

## Overview

**Creative North Star: "Interactive Bento Workbench"**

The portfolio behaves like a clean, modern developer product workbench: everything a recruiter needs sits above the fold inside balanced modular tiles on a Porcelain neutral canvas (with Obsidian dark-mode parity), zero clutter, zero purple glow clichés, and zero fabricated telemetry.

- **Top bar:** Brand dot + `Vishal Rai` + pill context tag, centered live search trigger (`Ctrl K`), theme toggle, quick nav link, solid cobalt `Resume ↗`.
- **Living Bento Hero:** 2-column intro tile, proportional `97%↓` p95 latency comparison bar tile (`1.27 s → 0.034 s`), 3 equal proof tiles (`13,347` Liquibase Oracle changesets, `31 → 6` MCP tool-schema bar visual, `40–60%` AWS CloudFormation IaC), and the **Personal Lab Launchpad** (`Cartographer`, `StakeWake`, `AEGIS`).
- **Interactive Projects Workbench:** Unified filter pills (`All`, `Enterprise`, `Personal`, disciplines), live search, **Grid ↔ Table toggle**, and a keyboard-accessible **slide-over Quick-Read Drawer** for instant skimming alongside full `/work/[slug]/` RFC case studies.

## Color & Typography Rules

- **Light (default):** Porcelain `#FAFAFB` ground, crisp `#FFFFFF` tiles, hairline `#E4E6EB` borders, graphite `#14161A` ink, Ultramarine Cobalt `#2348F5`, Verified Emerald `#0A7B52`.
- **Dark:** Obsidian `#0E0F12` ground, elevated `#15171C` tiles, hairline `#262A33` borders, chalk `#F2F3F5` ink, accessible Cobalt `#4769FF` / `#7C98FF`, Verified Emerald `#22C58B`.
- **Fonts:** `Schibsted Grotesk` for display, metrics, and prose (`tabular-nums` on every metric); `JetBrains Mono` strictly for IDs, shortcuts, counts, and tech tags.
- **No fabricated claims:** No fake live-status dots, no unverified technologies, no testimonials. Every fact comes from `tasks/`, `profile.md`, and `resume/resume.md`.
