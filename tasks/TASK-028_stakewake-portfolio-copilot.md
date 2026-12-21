---
task_id: TASK-028
title: "StakeWake: Cloud-Controlled Equity Portfolio Co-Pilot and Morning Brief"
category: "Full-Stack Engineering / AI & Cloud Automation"
tags: [nextjs, typescript, python, gemini, github-actions, vercel, google-sheets, apps-script, oauth, chartjs, automation]
role: "Creator & Sole Developer"
period: "Nov 2026 – Dec 2026"
organization: "Personal Project"
links:
  - label: Live App
    url: https://stakewake.vercel.app/
  - label: Notion Docs
    url: https://bald-moss-cab.notion.site/StakeWake-Documentation-4375618626ef815cb0f6d0ca02fc701f
cover: /projects/stakewake/icon.png
gallery:
  - src: /projects/stakewake/01-today-brief.png
    alt: StakeWake Today brief with Trigger Horizon radar and action queue (synthetic data)
    caption: "Today Brief: Trigger Horizon radar, prioritized Risks/Opportunities/Watch action queue, and directional wake ladders (synthetic NSE data)."
  - src: /projects/stakewake/02-concentration-mix.png
    alt: StakeWake concentration guardrails and allocation mix (synthetic data)
    caption: "Concentration & Guardrails: single-stock (15%) and sector (30%) cap meters with allocation breakdown (synthetic NSE data)."
  - src: /projects/stakewake/03-stock-detail-modal.png
    alt: StakeWake slide-over stock detail drawer (synthetic data)
    caption: "Stock Detail Drawer: price vs 50/200-DMA, stop-loss and 52-week peak ruler, RSI-14 gauge, and flag definitions (synthetic NSE data)."
  - src: /projects/stakewake/04-holdings-health.png
    alt: StakeWake holdings health squarified treemap (synthetic data)
    caption: "Holdings Health: squarified weight-by-day-move treemap, status filters, and 200-DMA indicators (synthetic NSE data)."
  - src: /projects/stakewake/05-ideas-screener.png
    alt: StakeWake ideas screener with 2R risk-reward bars (synthetic data)
    caption: "Ideas Screener: Breakout, Pullback, and RS-Leader lenses with visual 2R risk-to-reward bars (synthetic NSE data)."
  - src: /projects/stakewake/06-history-trajectory.png
    alt: StakeWake portfolio history trajectory chart (synthetic data)
    caption: "History Trajectory: dual-axis equity vs signal chart, session sentiment heatmap, and audit strip (synthetic NSE data)."
one_line_summary: "Built a PC-independent Indian equity portfolio co-pilot using Next.js on Vercel, GitHub Actions, Python, Gemini, Google Sheets, and Apps Script for morning risk/opportunity briefs and live dashboards."
---

# StakeWake: Cloud-Controlled Equity Portfolio Co-Pilot and Morning Brief

## 1. Overview & Context

Managing an Indian equity portfolio manually across broker apps, news feeds, and spreadsheets makes it easy to miss approaching stop-losses, concentration breaches, or breakout setups before the 09:15 IST market open. I designed and built StakeWake as a cloud-controlled, read-only portfolio co-pilot (never placing or modifying orders) that automates daily pre-market analysis, delivers styled morning email digests, and serves a responsive Next.js dashboard on Vercel with a public synthetic-data showcase.

## 2. Problem Statement

- Checking holdings, moving averages, sector concentration, corporate calendars, and overnight news each morning was manual and time-consuming.
- Running analysis scripts locally tied the morning brief to having a personal laptop switched on.
- Raw spreadsheets lacked clear risk/reward visuals, trigger-distance radars, and mobile-friendly triage before the opening bell.
- Private portfolio data needed zero-secret browser access without storing broker or sheet credentials in a public frontend bundle.

## 3. Objectives

- Deliver a fully automated, PC-independent weekday workflow before the NSE opening bell (07:17 IST email digest and 08:23 IST dashboard refresh).
- Pair deterministic script-computed entry, exit, add-zone, trim, and stop-loss levels with concise Gemini-summarized news context.
- Build a modern, responsive light/dark Next.js dashboard covering Today, Holdings, Ideas, History, and a public zero-auth About showcase.
- Maintain strict read-only safety and a zero-secret client architecture with Google OAuth.

## 4. Approach & Execution

1. **Automated cloud pipeline (`tools/cloud_brief.py` & GitHub Actions)** — Scheduled weekday workflows (`morning-email.yml` at 07:17 IST and `site-refresh.yml` at 08:23 IST) pull 13-month OHLCV bars from Yahoo Finance (with `.BO ↔ .NS` fallback), fetch RSS and Gemini-summarized market and stock news, compute deterministic technical indicators and portfolio guardrails, update Google Sheets via a service account, and send a styled HTML morning digest over SMTP.
2. **One-tap broker sync & intraday alerts (Google Apps Script)** — Built a Google Apps Script web app (`KiteCloud.gs`) supporting 1-tap mobile Zerodha Kite login to sync fresh holdings into the backing sheet (falling back gracefully to cached holdings on busy days), alongside 15-minute intraday alert checks (`Notify.gs`).
3. **Next.js App Router dashboard (`site/`)** — Built a multi-view dashboard deployed on Vercel with market-adaptive light and dark gradient themes, a live market tape, scroll-smart header, and a 5-tab mobile bottom bar:
   - **Today** — Trigger Horizon radar plotting Risks, Opportunities, and Watch items along real-time signed `%` distance-to-trigger scales, filterable action queues with directional level ladders, and concentration guardrail meters (single-stock and sector caps) with a Bars / Doughnut toggle.
   - **Holdings** — Squarified weight-by-day-move portfolio treemap with risk flags, status filters, search, and 200-DMA distance indicators.
   - **Ideas** — Setup lens filter cards (`BREAKOUT`, `PULLBACK`, `RS-LEADER`), 2R risk-to-reward visual bars, relative-strength rank, and plain-English definitions.
   - **History** — KPI summary strip, dual-axis theme-reactive Chart.js equity vs signal chart, 15-session P&L sentiment heatmap, and clickable audit table.
   - **Slide-over Stock Detail Drawer & Public About Showcase** — Price vs 50/200-DMA / stop / 52-week peak SVG ruler, RSI-14 gauge, viewport-clamped hover cards, and a zero-auth About view featuring an animated market clock, embedded walkthrough video, and synthetic 6-screen gallery.
4. **Zero-secret client security** — Configured the Vercel frontend to read Google Sheets directly in the signed-in browser via Google Identity Services OAuth with `X-Robots-Tag: noindex, nofollow`, keeping all secrets outside Git in GitHub and Vercel environment variables.
5. **Testing & regression guarding** — Added pytest coverage for the analysis engine (`skills/market-lens/tests`), Node test coverage for Apps Script notifications, and Cartographer Playwright contracts protecting the Next.js UI across desktop and mobile viewports.

## 5. Tools & Technologies

`Next.js 15` · `React` · `TypeScript` · `Python` · `Google Gemini` · `GitHub Actions` · `Vercel` · `Google Sheets API` · `Google Apps Script` · `Zerodha Kite Connect` · `Chart.js` · `Google Identity Services (OAuth)` · `Playwright / Cartographer`

## 6. Challenges & Mitigations

| Challenge | Mitigation |
|---|---|
| Missing daily broker login on busy mornings | Graceful reuse of last saved holdings (`cached` mode) so the pre-market brief always runs |
| Ticker symbol mismatches across exchanges | Automatic `.BO ↔ .NS` fallback when fetching 13-month Yahoo Finance bars |
| Exposing credentials or private data in a web app | Read-only design, client-side Google OAuth to Sheets, `noindex` headers, and all secrets in GitHub/Vercel Secrets |
| Preventing AI hallucinations in price levels | Deterministic Python scripts compute all entry, exit, add-zone, trim, and stop-loss levels; Gemini summarizes news context only |
| Avoiding UI regressions during iterative redesigns | Protected `site/` with Cartographer Playwright contracts across desktop and mobile widths |

## 7. Outcomes & Impact

**What now exists or works that didn't before:**

- A PC-independent, read-only portfolio co-pilot running automatically every weekday before the NSE bell.
- A live Next.js dashboard on Vercel featuring a Trigger Horizon radar, squarified holdings treemap, 2R setup screener, history trajectory charts, and a public zero-auth About showcase.
- Automated test suites spanning Python analytics, Apps Script notifications, and Playwright UI contracts.

**Value delivered:**

- Eliminates manual morning chart and news triage with a structured 07:17 IST email digest and 08:23 IST dashboard refresh.
- Surfaces concentration-cap breaches and approaching stop-loss or breakout levels with deterministic math before market open.
- Demonstrates end-to-end architecture spanning serverless cloud pipelines, OAuth security, AI summarization, and polished data visualization.

## 8. Skills Demonstrated

- Full-stack Next.js and TypeScript product development
- Serverless workflow automation (GitHub Actions & Google Apps Script)
- Financial data visualization (Chart.js, SVG rulers, squarified treemaps)
- Secure OAuth client-side architecture
- Deterministic-plus-AI hybrid pipeline design

## 9. Resume-Ready Highlights

- Built StakeWake, a cloud-controlled, read-only Indian equity portfolio co-pilot with Next.js on Vercel, Python, GitHub Actions, Google Sheets, Google Apps Script, and Gemini.
- Automated weekday pre-market pipelines (07:17 IST email digest and 08:23 IST dashboard refresh) with deterministic entry/exit/stop levels, concentration guardrails, and graceful cached-holdings fallback.
- Designed a responsive light/dark dashboard featuring a Trigger Horizon radar, squarified holdings treemap, 2R risk-to-reward screener, Chart.js history trajectory, and a zero-auth synthetic-data showcase.

## 10. Full Task Summary

I built StakeWake to replace manual pre-market portfolio checks with a PC-independent, read-only co-pilot for Indian equities. Every weekday before the NSE opening bell, GitHub Actions runs a Python pipeline that pulls 13-month price data with exchange fallback, gathers RSS and Gemini-summarized news, computes deterministic technical levels and portfolio guardrails, writes results to Google Sheets, and sends a styled HTML morning digest with one-tap broker sync via Google Apps Script. A responsive Next.js dashboard on Vercel reads the sheet directly in the signed-in browser using Google OAuth, presenting a Trigger Horizon radar, squarified holdings treemap, 2R setup screener, dual-axis Chart.js equity trajectory, and a slide-over stock detail drawer alongside a public synthetic-data showcase and full Notion documentation. The system keeps all credentials out of the repository and protects its UI with Cartographer Playwright contracts.
