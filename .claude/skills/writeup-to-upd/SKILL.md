---
name: writeup-to-upd
description: Convert a quarterly free-form owner writeup (intake/writeup_<Q>_<FY>.md or pasted text) into a structured routing file intake/upd_<Q>_<FY>.md with streams mapped to new or existing TASK-NNN files, stated metrics, profile/resume facts, and open questions. Use when the user says "turn my writeup into an upd", "create upd_<Q>_<FY>", "prepare quarterly update", or "/writeup-to-upd".
---

# writeup-to-upd

Turns the owner's quarterly free-form writeup into a lean, private **upd file** (`intake/upd_<Q>_<FY>.md`)
that routes each work stream into `collect-work` (seeded mode) and `migrate-work`. It is a routing
document, not a case study: detail comes from the gather step.

This skill is read-only except for writing the single `intake/upd_<Q>_<FY>.md` file. It never edits
`tasks/`, `profile.md`, or `resume/`, and never commits.

## Quarter table

The year suffix is the calendar year in which the fiscal year starts (so `upd_3_26` is Oct - Dec 2026).

| Quarter | Months | `upd_` example | Window |
|---|---|---|---|
| 1 | Apr - Jun | `upd_1_26` | `2026-04-01..2026-06-30` |
| 2 | Jul - Sep | `upd_2_26` | `2026-07-01..2026-09-30` |
| 3 | Oct - Dec | `upd_3_26` | `2026-10-01..2026-12-31` |
| 4 | Jan - Mar | `upd_4_26` | `2027-01-01..2027-03-31` |

## Input & output

- **Input**: `intake/writeup_<Q>_<FY>.md`, or free-form text pasted by the owner (ask for quarter/FY if missing).
- **Output**: `intake/upd_<Q>_<FY>.md`. Private and git-ignored because writeups can name internal systems.

```markdown
---
upd_id: upd_3_26
quarter: 3
fy: 26
window: 2026-10-01..2026-12-31
source: intake/writeup_3_26.md
status: draft            # draft | reviewed | gathered | migrated
---
## Summary
2-3 lines in the owner's voice.

## Streams
### 1. <short name>
- kind: new | enhancement | investigation | achievement
- target: new | TASK-NNN
- decision_reason: one line
- confidence: high | medium | low
- said: the owner's own words, kept close
- metrics_stated: only figures the owner wrote, each with its context
- gather_hints: repos, issue keys, keywords, dates (private)
- open_questions: anything unclear

## Facts
- profile.<field>: <change>        # e.g. stack, skills, focus, years, role/period
- resume.<field>: <change>

## Open questions
- [ ] ...
```

## Mapping categories onto existing files

No new entity types are introduced:

- **New task / project / case study** -> `kind: new`, `target: new` (new `tasks/TASK-NNN_*.md`).
- **Enhancement of existing work** -> `kind: enhancement`, `target: TASK-NNN` (append into the 10 sections).
- **Investigation / analysis** -> `kind: investigation`, `target: TASK-NNN` (sections 4 and 6) or `target: new` if standalone.
- **Achievement (measured result)** -> `kind: achievement`, `target: TASK-NNN` (section 7 first value line, `impact`, then `profile.md` / `resume/resume.md`).
- **Other facts** (new skill or tool, role or grade change, years) -> list under `## Facts`.

## Rules

1. **Resolve targets using `collect-work` Steps 1 and 4**: read `tasks/TASK-*.md` front matter and sections 1, 4, and 9. Mark `target: TASK-NNN` when a stream extends the same system and capability, or `target: new` when it delivers a capability no task covers. When in doubt, set `confidence: low` and add an open question. Never silently merge two different deliverables.
2. **Never invent or round numbers**: copy only figures the owner wrote into `metrics_stated`, keeping their exact context. A vague claim (e.g. "much faster") becomes an open question.
3. **Polished, achievement-only voice**: when drafting any wording (`Summary`, `decision_reason`), follow the voice rules in `collect-work` — state results, never holes, and drop caveats from public-facing phrasing while preserving exact owner wording under `said`.
4. **Read-only boundary**: write only `intake/upd_<Q>_<FY>.md`. Never edit `tasks/`, `profile.md`, or `resume/`; never commit.
5. **Stop for review**: after writing the upd file, print a short report showing streams grouped by `kind`, `new` vs `append` (`TASK-NNN`), any `confidence: low` items, and all open questions. Ask the owner to review and set `status: reviewed` before running `collect-work --upd intake/upd_<Q>_<FY>.md`.
