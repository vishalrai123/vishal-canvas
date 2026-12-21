---
task_id: TASK-029
title: "AEGIS: Local Voice-Driven AI Agent Orchestrator and Desktop Companion"
category: "AI Engineering / Personal Productivity"
tags: [python, fastapi, pywebview, ai-agents, gemini-live, voice, playwright, claude-cli, desktop-automation]
role: "Creator & Sole Developer"
period: "Dec 2026"
organization: "Personal Project"
cover: /projects/aegis/logo.png
gallery:
  - src: /projects/aegis/architecture.svg
    alt: AEGIS local voice-driven AI agent orchestrator architecture diagram
    caption: "System architecture: floating PyWebView HUD, global hotkeys, dual-mode voice (Gemini Live + offline fallback), FastAPI daemon, intent router, parallel Claude CLI workers, and human approval gate."
  - src: /projects/aegis/hud-preview.jpg
    alt: Illustrative AEGIS floating HUD widget mockup with synthetic demo tasks
    caption: "Illustrative floating HUD layout (synthetic tasks): live voice caption strip, parallel worker cards, and amber Approval Needed confirmation gate."
  - src: /projects/aegis/logo.png
    alt: AEGIS desktop voice orchestrator emblem
    caption: "AEGIS emblem — local Windows daemon and voice companion."
one_line_summary: "Built a local Windows daemon and floating voice-enabled desktop widget to queue, monitor, and approve parallel Claude CLI tasks with live Gemini voice, offline fallback, and browser automation."
---

# AEGIS: Local Voice-Driven AI Agent Orchestrator and Desktop Companion

## 1. Overview & Context

Running multiple AI coding and desktop tasks across separate terminals quickly becomes fragmented and ties me to the keyboard. I built AEGIS as a lightweight, local Windows daemon (FastAPI) paired with a floating PyWebView widget that acts as a personal voice-driven command center for orchestrating Claude CLI agents.

## 2. Problem Statement

- Switching between terminal tabs to check task status, answer agent questions, and kick off parallel jobs interrupts deep work.
- Purely text-based workflows slow down quick commands and follow-up clarifications.
- Automated desktop and browser tasks need an explicit pause-and-approve gate before irreversible actions.

## 3. Objectives

- Provide one always-accessible floating HUD to launch, monitor, pause, and resume agent tasks from anywhere on the desktop.
- Support natural hands-free voice control with a resilient offline fallback.
- Gate irreversible actions (sending, submitting, deleting, purchasing, or accounting posts) behind explicit human approval.

## 4. Approach & Execution

1. **Local daemon & orchestrator** — Built a Python FastAPI daemon with a task queue, router, persistent context store, and Windows job-object lifecycle management that runs Claude CLI workers inside configured project folder aliases.
2. **Floating HUD widget** — Created a compact PyWebView widget with global hotkeys to toggle visibility, review active tasks, inspect live captions, and answer pending agent questions directly from question cards.
3. **Dual-mode voice ("Jarvis mode" + offline fallback)** — Integrated Gemini Live for real-time bidirectional voice conversations to start, list, stop, or resume tasks, with automatic fallback to local push-to-talk speech-to-text and system TTS when offline or without an API key.
4. **Desktop & browser automation with approval gates** — Connected workers to a persistent Playwright browser profile plus spreadsheet/PDF tooling and accounting-software XML integration, enforcing an "Approval needed" pause with an Approve button before irreversible actions.

## 5. Tools & Technologies

`Python` · `FastAPI` · `PyWebView` · `Claude CLI` · `Google Gemini Live` · `Playwright` · `openpyxl` · `pypdf` · `SQLite` · `Windows Global Hotkeys`

## 6. Challenges & Mitigations

| Challenge | Mitigation |
|---|---|
| Echo or accidental interruption on speakers during live voice | Turn-taking enabled by default with optional headset barge-in setting |
| Voice control failing without connectivity or API quota | Automatic fallback to local offline push-to-talk STT and Windows TTS |
| Risk of irreversible actions from autonomous workers | Explicit "Approval needed" pause and HUD confirmation gate before sensitive actions |

## 7. Outcomes & Impact

**What now exists or works that didn't before:**

- A single floating desktop HUD and voice interface for queuing, tracking, and answering parallel Claude CLI tasks.
- Safe human-in-the-loop approval gates for desktop and browser workflows.

**Value delivered:**

- Lets me multitask hands-free across parallel coding, document, and office workflows without juggling terminal windows.
- Keeps local command routing and task state on my machine while seamlessly using live voice when available.

## 8. Skills Demonstrated

- Local daemon and orchestrator architecture
- Real-time voice AI integration with graceful offline fallback
- Human-in-the-loop safety design for autonomous agents
- Desktop HUD and Playwright workflow automation

## 9. Resume-Ready Highlights

- Built AEGIS, a local FastAPI daemon and floating PyWebView widget that orchestrates parallel Claude CLI tasks across configured project workspaces.
- Integrated Gemini Live bidirectional voice control with automatic fallback to local offline push-to-talk speech-to-text and system TTS.
- Added persistent Playwright browser automation and human-in-the-loop approval gates for irreversible actions, streamlining daily hands-free multitasking.

## 10. Full Task Summary

AEGIS is a personal desktop AI orchestrator I built to manage parallel Claude CLI tasks from one floating Windows widget instead of juggling terminal tabs. A local FastAPI daemon queues and routes jobs across approved project folders, while a global hotkey activates real-time Gemini Live voice control (with an automatic offline push-to-talk fallback) so I can start, check, or resume tasks hands-free. Workers also drive a persistent Playwright browser session and local document tooling, pausing behind an explicit Approve button before irreversible actions. In daily use, AEGIS keeps me focused while letting autonomous agents handle background coding and office work safely.
