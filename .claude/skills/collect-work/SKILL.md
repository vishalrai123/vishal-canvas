---
name: collect-work
description: Collect the work Vishal did over a date window on this machine (git commits, issue tracker, wiki, local notes, agent transcripts) and write detailed intake Markdown files, one per work stream, each marked as a new portfolio task or an append to an existing TASK-NNN on vishal-canvas. Use when the user says "collect my work", "what did I do since <date>", "gather tasks for my CV/portfolio", or "/collect-work".
---

# collect-work

Turns raw activity on a machine into **intake files**: detailed, evidence-backed write-ups that the
`migrate-work` skill later turns into public portfolio tasks. This skill only reads sources and
writes intake files. It never edits `tasks/`, `profile.md` or `resume/`, and never commits.

## Install on another machine

The skill lives in the vishal-canvas repo. On a machine without the repo, copy this folder:

```powershell
Copy-Item -Recurse <vishal-canvas>\.claude\skills\collect-work $HOME\.claude\skills\collect-work
```

Output goes to `<vishal-canvas>/intake/<YYYY-MM-DD>/` when run inside a clone, otherwise to
`~/portfolio-intake/<YYYY-MM-DD>/`. Copy that folder into `vishal-canvas/intake/` on the machine
that runs `migrate-work`. `intake/` is git-ignored: intake files hold private sources and must
never be pushed (the repo and site are public).

## Inputs

- **Window**: from the user. If none is given, start the day after the newest `intake/*/` folder
  (or `intake/done/*/`), else 60 days back. End is today.
- **Who**: `git config --global user.email` and `user.name`. Ask if the history uses other identities.
- **Seeded mode (optional)**: `--upd intake/upd_<Q>_<FY>.md`. When provided, read the upd file first:
  use its `window` as the date window, and treat each stream as a seed (`target`, `gather_hints`, and
  `said` as starting points). Write output to `intake/upd_<Q>_<FY>/` instead of `intake/<YYYY-MM-DD>/`
  using the existing intake file format unchanged. **Writeup-only fallback**: if no machine sources are
  available or they find nothing for a stream, write the intake file from the owner's writeup alone
  with `confidence: low`, and put only the owner's stated numbers under `Private: metrics with context`
  with source `owner writeup`. On finish, set the upd file front matter to `status: gathered`.

## Step 1: Read what the portfolio already has

Use this to decide new vs append. In order:
1. Inside a clone: `tasks/TASK-*.md` front matter plus sections 1, 4 and 9.
2. Otherwise the live feed: `https://vishalrai123.github.io/vishal-canvas/feed.json`
   (JSON Feed: `items[].id` = TASK-NNN, `title`, `summary`, `tags`, `url`). Open an item's `url`
   when the summary is not enough to judge overlap.

Keep a table: TASK id, title, the system it is about, the capability it delivered.

## Step 2: Discover sources (use what exists, skip what does not)

| Source | How | What to keep |
|---|---|---|
| Git repos | Find `.git` folders under the usual roots (`~/code`, `~/projects`, `C:/*/proj-repos`, drive roots two levels down; skip `node_modules`, worktree copies). Per repo: `git log --all --since=<start> --until=<end> -i --author=<name or email> --pretty='%ad %s' --date=short` | repo, date range, commit subjects, issue keys in subjects |
| Issue tracker (Jira MCP or CLI, if connected) | Search issues assigned to or reported by the user, updated in the window; then read each one in full (description and comments) | goal, scope, decisions, measured results, status |
| Wiki (Confluence MCP, if connected) | Pages created or edited by the user in the window | titles and what they document |
| Local task notes | e.g. `~/.claude/workflow/issues/*.md`, project `docs/`, `RESULTS.md`, `docs/superpowers/specs|plans/` in the repos above | design decisions, evidence |
| Agent memory and transcripts | `~/.claude/projects/*/memory/*.md`; transcripts `~/.claude/projects/**/*.jsonl` only to fill a gap (they are large: grep, do not read whole) | facts not recorded elsewhere |
| Merge requests (GitLab/GitHub MCP or CLI) | MRs authored in the window | what was merged, where |

Rules:
- **Date work by commits and dated comments, not by the issue's `updated` field.** Bulk closes and
  housekeeping bump `updated` on old issues.
- Read issues fully: a summary list is not enough to write a case study.
- Anything already described in an existing TASK with no new substance is skipped.
- Use subagents only if the user agrees (cost); otherwise read in this session, one stream at a time.

## Step 3: Group into work streams

A stream is one deliverable a reader would recognise: "a load-testing framework", "the JDK 25
upgrade", not one issue. Merge the parent issue, its sub-tasks, follow-ups and defects into it.
Small defects belong to the stream whose system they fixed.

## Step 4: New or append

For each stream compare against the Step 1 table:
- **append** (`target: TASK-NNN`) when it extends the same system and capability (new version,
  new features, defects fixed, adoption by another team).
- **new** (`target: new`) when it delivers a capability no task covers, even if it is related
  (then fill `related:`).
- Write the reason in one line (`decision_reason`). When in doubt, say so and mark `confidence: low`.

## Step 5: Write the intake files

One file per stream: `intake/<date>/NN_<short-slug>.md` (NN = 01, 02...), plus `INDEX.md`.
Write in English, past tense, first person for the narrative. Be detailed: migration can cut, it
cannot invent.

```markdown
---
intake_id: <date>-<short-slug>
target: new                 # or TASK-NNN
related: [TASK-NNN]         # optional
decision_reason: "<one line>"
confidence: high            # high | medium | low
proposed_title: "<CV-ready title>"
category: "<Discipline / Sub-area>"   # reuse an existing discipline when one fits
tags: [kebab-case, public-tech-names]
role: "<role on this work>"
period: "Oct 2026 – Nov 2026"
work_status: done           # done | ongoing
one_line_summary: "<what + result, <= 200 chars, public-safe>"
---

# <proposed title>

## 1. Overview & Context
## 2. Problem Statement
## 3. Objectives
## 4. Approach & Execution
1. **<Phase>** — <what and why>
## 5. Tools & Technologies
`Tool` · `Tool`
## 6. Challenges & Mitigations
| Challenge | Mitigation |
|---|---|
## 7. Outcomes & Impact
**What now exists or works that didn't before:**
**Value delivered:**
## 8. Skills Demonstrated
## 9. Resume-Ready Highlights
## 10. Full Task Summary

## Private: sources
<!-- migrate-work drops everything from here down -->
- Issues: <keys + one line each>
- Repos / branches / MRs: <...>
- Pages: <titles>
## Private: metrics with context
- <figure> — <where measured, on what, compared with what, source>
## Private: internal names to scrub
- <product, client, project, host, repo and tool names that must not be published>
```

For `target: TASK-NNN`, sections 1–10 hold **only the additions**, each section either the new
text or `N/A`. Say in section 4 whether a phase extends an existing one ("extends phase 5") or is new.

Writing rules (the public sections follow the polished voice below; caveats, partial counts and defects go
only under `Private: metrics with context`):
- **Polished, achievement-only voice** (the site and resume are a CV, not a test report)
  - State results, never holes: no "X of Y passed", "N known failures", "tolerated defects", "apart from",
  "except", "about/roughly", "in progress", "follow-up", "pilot covers N of M", "stop-gap",
  "on a busier VM (its own baseline)", "the JDK alone gave 2-4%".
  - When failures came from the source material (e.g. pre-existing defects in legacy scripts), give the clean
  result ("100% conversion accuracy"), not the arithmetic.
  - Problem statements give a general overview of the problem, not "it worked, but technically this, but that".
  - Fixes to your own earlier work read as hardening or engineering ("hardened", "made idempotent"), not "fixed a leak/bug".
  - Surface the tooling that shows skill (MCP servers, AI skills, plugins) wherever it was used.
  - Numbers stay true: drop the caveat, never invent a figure. Unfinished work stays private until it has a result.

- The 10 public sections are written public-safe from the start, in the voice of the existing tasks:
  "a microservice framework", "a financial application", "a client product", "a test VM".
  No issue keys, hostnames, IPs, URLs, repo names, internal product/client/project names, people's
  names or credentials. Public technology names (Liquibase, Gatling, Temurin, Kafka, a public CVE id) are fine.
- Every number in sections 7 and 9 must appear in `Private: metrics with context` with its source.
  Never chain figures measured in different set-ups. No figure, no claim: describe the effect instead.
- Unfinished work is marked `work_status: ongoing` in the front matter and explained under `Private`;
  the public sections describe only what is done and measured.
- Section 9: 2–5 bullets, action verb + what + tech + result.

`INDEX.md`: the window, the sources used (and the ones not available), and a table
`file | target | title | period | status | one line`, followed by a CV-ready bullet list.

## Step 6: Check and hand over

- Grep the public sections (everything above `## Private`) for the names in every
  `Private: internal names to scrub` list, plus `https?://`, IP addresses and issue-key patterns
  (`[A-Z]{2,}-\d+`). Fix any hit.
- Tell the user where the folder is, list the streams with new/append, and the next step:
  copy the folder to `vishal-canvas/intake/` and run `migrate-work`.
