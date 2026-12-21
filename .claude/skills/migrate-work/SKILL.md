---
name: migrate-work
description: Merge intake files produced by collect-work (intake/<date>/*.md) into the vishal-canvas portfolio - create new tasks/TASK-NNN files or append to existing ones, scrub internal names, then refresh profile.md, resume/resume.md and the featured tasks, and verify the build. Use when the user says "migrate my intake", "add the new work to the site", "update my portfolio/CV with the collected tasks", or "/migrate-work".
---

# migrate-work

Runs inside the vishal-canvas repo. Everything in `tasks/`, `profile.md` and the site is **public**
(GitHub Pages, every push to `main` redeploys). `intake/` is private and git-ignored.
Read `README.md` and `templates/task-template.md` first; they are the contract.

Never commit or push without the user's explicit go-ahead, and never to `main` directly: work on a
branch (`content/<topic>`), show the diff, let the user decide.

## Step 1: Load the intake

- If a matching `intake/upd_*.md` exists (not under `intake/done/`), read it first. Confirm or
  resolve its `target` and `kind` per stream and any open questions with the owner before writing.
- Folders: `intake/<date>/` or `intake/upd_<Q>_<FY>/` that are not under `intake/done/`. Read `INDEX.md`, then each `NN_*.md`.
- Per file, check the front matter (`target`, `proposed_title`, `category`, `tags`, `role`,
  `one_line_summary`) and that the 10 numbered sections exist. Report malformed files and skip them.
- Re-check each `target` against `tasks/`: if an intake says `new` but an existing task covers the
  same system and capability, propose an append instead (and the reverse). Ask the user when the
  call is not clear; never silently merge two different deliverables.

## Step 2: Scrub (before anything is written to tasks/)

Drop everything from the first `## Private` heading down. Then search the remaining text for:
- every name listed under `Private: internal names to scrub` (all intake files, not only this one);
- issue keys `\b[A-Z]{2,}-\d+\b`, URLs, IP addresses, hostnames, e-mail addresses, people's names;
- internal repo, branch, schema, server and container names.
Replace with the generic wording the existing tasks use ("a microservice framework", "a financial
application", "a client product", "the test VM"). Keep public technology names.

## Step 3: Write tasks

**New task**
- Number: highest `TASK-NNN` in `tasks/` + 1, three digits, never reused.
- File: `tasks/TASK-NNN_<kebab-slug>.md` from the template. Front matter keys: `task_id`, `title`,
  `category`, `tags`, `role`, `one_line_summary` (required); keep `period`; add `related` facts only
  in prose. Reuse an existing discipline (the part of `category` before `/`) when one fits, so
  the site's grouping stays tidy.
- Section headings exactly as the template: `## 1. Overview & Context` ... `## 10. Full Task Summary`.

**Append to TASK-NNN**
- Merge, do not bolt on: fold the additions into the existing 10 sections. No extra headings
  (the parser only knows the 10 sections).
  - 1, 2: add a sentence or bullet only if the scope changed.
  - 3, 6, 8: add new items; drop duplicates.
  - 4: add numbered phases at the end, or extend an existing phase's text.
  - 5: add new tools to the backtick list.
  - 7: add deliverables and values; put the strongest measured value first (the site uses the
    first value line as the task's lead metric).
  - 9: rewrite to the best 2–5 bullets across old and new.
  - 10: rewrite the summary so it covers both rounds in 4–8 sentences.
- Update `one_line_summary` and `tags` if the task's scope grew; keep `title` unless it no longer fits.

**Polished, achievement-only voice** (the site and resume are a CV, not a test report)
- State results, never holes: no "X of Y passed", "N known failures", "tolerated defects", "apart from",
  "except", "about/roughly", "in progress", "follow-up", "pilot covers N of M", "stop-gap",
  "on a busier VM (its own baseline)", "the JDK alone gave 2-4%".
- When failures came from the source material (e.g. pre-existing defects in legacy scripts), give the clean
  result ("100% conversion accuracy"), not the arithmetic.
- Problem statements give a general overview of the problem, not "it worked, but technically this, but that".
- Fixes to your own earlier work read as hardening or engineering ("hardened", "made idempotent"), not "fixed a leak/bug".
- Surface the tooling that shows skill (MCP servers, AI skills, plugins) wherever it was used.
- Numbers stay true: drop the caveat, never invent a figure. Unfinished work stays private until it has a result.

**Content rules** (the validator fails the build on these)
- Sections 1, 2, 4, 9 and 10 are required; section 9 has 2–5 bullets.
- No `[ ]` or `[Placeholder]` lines. `one_line_summary` ≤ 200 characters (warning above that).
- A number only when the intake's private metrics back it, with its own context; never combine
  figures from different set-ups.

## Step 4: Reshuffle the rest of the portfolio

- **Featured**: the home page shows 5 tasks, ordered by `featured: 1..5`, each with an `impact` line
  (one result, up to 90 characters). Pick work that is rare and sought after in the industry (AI
  engineering, performance, platform automation) and has a measured result; remove `featured` elsewhere.
- **profile.md**: update `focus` (3 areas), `groups` (lead + text per capability), `skills`,
  `stack` and the body summary so new capabilities and tools appear. No phone number (a test fails
  the build).
- **resume/resume.md**: add or replace bullets in `roles[0].short` (1-page resume) and
  `roles[0].long` groups (2-page CV), and the `skills` lines. Replace weaker bullets rather than
  growing the list: the page counts are enforced.
- **upd Facts**: if migrating from an `intake/upd_*.md`, also apply its `## Facts` section to
  `profile.md` and `resume/resume.md`, keeping the same rules (no phone number in `profile.md`;
  page counts enforced by `npm run resume`).

## Step 5: Verify

```powershell
npm run validate
npm test
npm run build
npm run resume
```

- `validate`/`test`/`build` must pass with no new warnings.
- `npm run resume` must report the 1-page resume and the 2-page CV; if a page overflows, cut the
  weakest bullets and run it again.
- Leak check on everything changed (adjust the list from the intake's scrub lists):
  `git diff -U0 -- tasks profile.md resume/resume.md | Select-String -Pattern '^\+' | Select-String -Pattern '\b(?!TASK-|CVE-)[A-Z]{2,}-\d+|https?://(?!vishalrai123)|\d+\.\d+\.\d+\.\d+'`
  must return nothing (TASK ids and public CVE ids are allowed).

## Step 6: Hand over

- For a quarterly update (`upd_<Q>_<FY>`), work on branch `content/upd_<Q>_<FY>`, use commit message
  prefix `upd_<Q>_<FY>:`, move both the upd file and its `intake/upd_<Q>_<FY>/` folder to
  `intake/done/`, and set the upd file `status: migrated`.
- Move processed folders to `intake/done/<date>/` (or `intake/done/upd_<Q>_<FY>/`).
- Show `git status` and a short diff summary: new tasks (id, title), appended tasks (what was
  added), profile and resume changes, featured set.
- Ask whether to commit and push. On a yes: one commit per logical change is fine, message
  `Add <n> tasks and update <ids> from <date> intake` (or `upd_<Q>_<FY>: ...`). A push deploys the public site.
