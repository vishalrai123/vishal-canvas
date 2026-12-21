---
task_id: TASK-027
title: "Cartographer: AI-Agent UI Regression Guard and Playwright Contract Engine"
category: "AI Engineering / Developer Tooling"
tags: [ai-agents, playwright, claude-code, antigravity, developer-tools, regression-testing, nextjs, nodejs, cli, token-efficiency]
role: "Creator & Sole Developer"
period: "Dec 2026"
organization: "Personal Project"
links:
  - label: GitHub
    url: https://github.com/vishalrai123/Cartographer
  - label: Docs
    url: https://vishalrai123.github.io/Cartographer/
cover: /projects/cartographer/logo.png
gallery:
  - src: /projects/cartographer/architecture.svg
    alt: Cartographer system architecture diagram
    caption: "System architecture: mapping engine, reverse import-graph scoping, turn-end hooks, and shared CI check engine."
  - src: /projects/cartographer/workflow.svg
    alt: Cartographer map, guard, and gate workflows
    caption: "Core workflows: /map baseline capture, /guard planned redesigns, and automatic end-of-turn regression gating."
  - src: /projects/cartographer/turn-sequence.svg
    alt: Sequence diagram of one AI agent turn checked end to end
    caption: "End-to-end sequence for one agent turn: edit tracking, reverse import-graph scope, contract check, and compact delta return."
  - src: /projects/cartographer/token-savings.svg
    alt: Token savings comparison chart
    caption: "Verification context comparison: screenshots (~7,200 tokens), raw Playwright (~1,970), delta (~420), and pass notice (~15)."
one_line_summary: "Built a zero-dependency Claude Code and Antigravity plugin plus npm CLI that maps UI controls into Playwright contracts and gates every agent turn via a reverse import graph with one-line deltas."
---

# Cartographer: AI-Agent UI Regression Guard and Playwright Contract Engine

## 1. Overview & Context

AI coding agents are great at restyling interfaces, yet they routinely break what already worked — obscuring buttons with decorative overlays, renaming accessible labels, dropping click handlers, or collapsing controls on mobile widths. I built Cartographer as an open-source plugin for Claude Code and Google Antigravity, paired with an npm CLI (`@vishalrai123/cartographer`), that maps interactive UI controls into committed Playwright contracts and verifies every edit automatically without polluting the agent's context window.

## 2. Problem Statement

- Redesigning a UI with an AI agent burns thousands of tokens on screenshots, raw Playwright stack traces, and repo exploration to guess which pages an edit touches.
- Screenshots alone cannot detect whether a button is obscured by a transparent overlay, disabled, or dead after a refactor.
- Regressions discovered days later in a fresh session are expensive to trace and fix.
- Design skills focus on aesthetics, leaving functional preservation to manual testing.

## 3. Objectives

- Map every interactive control, its stable locator, visibility, size, enabled state, click coverage, and click effect into committed Playwright contracts across desktop and mobile viewports.
- Automatically scope end-of-turn checks using a reverse import graph so only impacted routes are verified.
- Return compact one-line regression deltas instead of screenshots or stack traces, enabling same-turn self-healing.
- Support Claude Code, Google Antigravity, and CI pipelines with a single shared check engine and zero runtime dependencies.

## 4. Approach & Execution

1. **Contract mapping (`/map`)** — Opens each chosen route in Chromium across desktop (1280×800) and mobile (390×844) widths. Records stable locators (role + accessible name, test id, or id), visibility, dimensions, enabled state, hit-test coverage, click effects (navigation, network call, dialog, expanded menu, or DOM change), ARIA snapshots, and redacted HAR API replays. Mutating requests (`POST`, `PUT`, `PATCH`, `DELETE`, beacons) are intercepted locally so mapping is safe against real backends.
2. **Reverse import graph scoping** — Uses a static import graph (`scripts/scope.mjs`, leveraging the TypeScript compiler API when available) to trace edited UI files back to the exact routes and states they affect before launching Chromium. Tracks file-edit tools as well as shell edits via `git status`.
3. **Automatic end-of-turn gate** — Native hooks (`hooks/track.mjs`, `hooks/gate.mjs`, and `hooks/agy.mjs`) run at turn end. A clean run outputs one line; regressions return compact reason-coded deltas (`REMOVED`, `RENAMED`, `HIDDEN`, `ZERO_SIZE`, `DISABLED`, `OBSCURED`, `EFFECT_LOST`, `EFFECT_CHANGED`, `ARIA_DIFF`, `PAGE_ERROR`) and block up to three attempts so the agent fixes regressions immediately while context is hot.
4. **Guarded redesign workflow (`/guard`)** — Captures missing baselines, records intentionally requested removals or renames in `.cartographer/allow.json`, allows any design skill or prompt to run, verifies the result, and re-locks updated contracts as the new baseline.
5. **Deterministic check engine & CI reuse** — Scaffolds the plain Node.js ESM engine directly into `tests/cartographer/engine/` in the target project so local agent gates, teammates, and GitHub Actions CI run identical checks. Ships `data: "har"`, `"demo"`, and `"live"` modes plus Playwright `storageState` auth support.
6. **Multi-channel distribution & docs** — Published as a Claude Code marketplace plugin, a Google Antigravity plugin, and an npm CLI (`@vishalrai123/cartographer`) with unit, performance-budget, and real Chromium acceptance suites, plus an interactive documentation site with architecture, workflow, and turn-sequence diagrams.

## 5. Tools & Technologies

`Node.js 20+` · `JavaScript (ESM)` · `Playwright` · `Chromium` · `TypeScript Compiler API` · `Claude Code Plugins` · `Google Antigravity Plugins` · `GitHub Actions` · `GitHub Packages` · `Next.js`

## 6. Challenges & Mitigations

| Challenge | Mitigation |
|---|---|
| High token cost of verifying UI changes via screenshots | Off-context Playwright contract assertions with one-line delta reporting |
| Accidental side effects when probing live backends | Intercepted mutating HTTP requests and beacons locally with safe synthetic responses |
| Flaky data-driven controls during regression checks | Redacted HAR replay (`data: "har"`), demo mode env support, reduced motion, and blocked service workers |
| Silent false passes when a dev server or browser is unavailable | Explicit `not checked (<reason>)` exit code (`2`), never silently reported as passed |
| Supporting both Claude Code and Antigravity cleanly | Shared core CLI and check engine with thin agent-specific hook adapters |

## 7. Outcomes & Impact

**What now exists or works that didn't before:**

- A zero-runtime-dependency plugin and CLI supporting Claude Code, Google Antigravity, and CI across Next.js App Router, React, Vue, Svelte, Astro, Vite, and plain HTML.
- Committed Playwright contracts and a self-healing end-of-turn regression gate with 10 explicit reason codes.
- An interactive documentation site with architecture, workflow, and turn-sequence diagrams plus an automated release skill.

**Value delivered:**

- Verification context reduced dramatically: one-line pass notice (~15 tokens) and compact delta (~420 tokens) versus screenshot-based checks (~7,200 tokens) or raw Playwright output (~1,970 tokens).
- Catches obscured, hidden, renamed, disabled, and broken controls in the same agent turn without undoing the requested redesign.
- Reuses the exact same contracts across local development and GitHub Actions CI with zero duplicated test code.

## 8. Skills Demonstrated

- AI agent plugin and hook architecture (Claude Code & Antigravity)
- Static analysis and reverse import-graph construction
- Browser automation and contract testing with Playwright
- Token-efficient developer tool design
- Open-source packaging, documentation, and automated release engineering

## 9. Resume-Ready Highlights

- Built Cartographer, a zero-dependency Claude Code and Google Antigravity plugin plus npm CLI that maps interactive UI controls into Playwright contracts and gates every agent turn with a self-healing regression check.
- Engineered a reverse import-graph scoping engine and native edit/stop hooks that return compact one-line deltas, cutting UI verification context from ~7,200 tokens (screenshots) to ~420 tokens on failure and ~15 tokens on pass.
- Designed safe local interception for mutating requests, redacted HAR replay, multi-viewport state capture, and a `/guard` redesign workflow with allow-listed intentional changes and CI reuse.

## 10. Full Task Summary

I built Cartographer, an open-source plugin for Claude Code and Google Antigravity paired with an npm CLI, so AI agents can redesign web interfaces without silently breaking existing controls. During mapping, Cartographer visits routes in Chromium across desktop and mobile viewports and commits Playwright contracts covering stable locators, visibility, dimensions, enabled state, click coverage, and click effects. Whenever an agent edits UI files, native hooks trace a reverse import graph to check only affected routes, returning a one-line pass notice or compact reason-coded deltas that let the agent fix regressions in the same turn. By replacing screenshots and raw test traces with off-context contract verification, it cuts verification token overhead dramatically while reusing the exact same engine in CI.
