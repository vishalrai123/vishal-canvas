---
task_id: TASK-025
title: "AI-Assisted Liquibase Adoption Kit for Teams on Hand-Run SQL Scripts"
category: "DevOps Automation / Database Release Engineering"
tags: [liquibase, database-migration, oracle, postgresql, sql-server, mysql, python, mcp, ai-skills, claude-code, drift-detection]
role: "DevOps & Database Automation Engineer"
period: "Nov 2026 – Dec 2026"
featured: 3
impact: "13,347 changesets converted with zero failures"
one_line_summary: "Built an MCP-driven Liquibase adoption kit and AI skill for four database vendors, validating a legacy Oracle history of 32 releases, 190 scripts and 13,347 changesets with zero failures."
---

# AI-Assisted Liquibase Adoption Kit for Teams on Hand-Run SQL Scripts

## 1. Overview & Context

Having taken Liquibase to production on two platforms, I built a reusable kit and a Claude Code skill that move any team from hand-run SQL scripts to version-controlled Liquibase migrations. It gathers release scripts through an MCP server, converts them into changelogs for four database vendors and adopts each live database safely, and I proved it end to end on a long-running legacy product.

## 2. Problem Statement

- Many teams still ship database changes as SQL scripts run by hand, with no version-controlled history.
- Release scripts were spread across wikis and issue trackers, so collecting them was slow manual work.
- Live databases cannot be rebuilt, so adoption has to start tracking without touching existing data.
- Every database vendor has its own script dialect, and there was no reusable, multi-vendor path to Liquibase.

## 3. Objectives

- Collect release scripts automatically and verifiably.
- Convert scripts for PostgreSQL, Oracle, SQL Server and MySQL/MariaDB.
- Adopt existing databases safely, never re-running a statement on a live schema.
- Generate changelogs in the styles the organization's teams already use.
- Prove that the Liquibase replay matches the hand-deployed schema exactly.

## 4. Approach & Execution

1. **MCP-driven script collection** — The skill works out the release order from the database itself, then uses an MCP server for the wiki and issue tracker to find and download every release's scripts, verifying each file's checksum and recording its source.
2. **Multi-vendor converter** — A Python converter that understands each vendor's statement rules and produces Liquibase changesets with rollbacks, plus a lint that keeps changelogs consistent and immutable.
3. **Safe adoption** — Builds a scratch copy to a release, compares it with the target and only then starts tracking, so existing objects and data are never touched.
4. **Team house styles** — Generates changelogs in the organization's existing Liquibase styles as well as plain SQL.
5. **End-to-end proof** — Fixture projects on four database engines, and a full replay of a legacy product's release history verified against the hand-deployed schema.
6. **One-command AI skill** — Packaged everything as a Claude Code plugin with a single command that fetches, converts, verifies and adopts, with adoption guides on the team wiki.

## 5. Tools & Technologies

`Liquibase` · `Python` · `MCP` · `Claude Code` · `Oracle` · `PostgreSQL` · `SQL Server` · `MySQL / MariaDB` · `Docker` · `Maven` · `GitLab CI` · `Jenkins`

## 6. Challenges & Mitigations

| Challenge | Mitigation |
|---|---|
| Scripts spread over wikis and issue trackers | MCP-driven collection with checksums and a source report |
| Re-running old statements on a live schema | Tracking starts only after a clean comparison; existing objects are never touched |
| Vendor dialects differ | Per-vendor statement rules, each proven on a real database |
| Proving the replay is faithful | Independent checks against the hand-deployed schema |

## 7. Outcomes & Impact

**What now exists or works that didn't before:**

- An MCP-driven kit and AI skill that move a team from hand-run scripts to Liquibase with one command.
- Safe adoption of live databases on four vendors.
- A legacy product's full release history under Liquibase.

**Value delivered:**

- 32 releases, 190 scripts and 13,347 changesets converted on a legacy Oracle system with zero failures.
- 2,160 per-table files rebuilding the reference schema with zero differences, completed in about 6 hours of agent time.
- Script collection that took days of manual searching now runs automatically through MCP.

## 8. Skills Demonstrated

- Database release engineering across vendors
- MCP integration and AI skill development
- Parser and converter design
- Verification design for data migrations

## 9. Resume-Ready Highlights

- Built an MCP-driven, AI-assisted Liquibase adoption kit that moves teams from hand-run SQL to versioned migrations on PostgreSQL, Oracle, SQL Server and MySQL.
- Validated end to end on a legacy Oracle system: 32 releases, 190 scripts and 13,347 changesets with zero failures, and 2,160 per-table files rebuilding the schema with zero differences in about 6 hours of agent time.
- Automated release-script collection through an MCP server, replacing days of manual searching.

## 10. Full Task Summary

Many teams still ship database changes as SQL scripts run by hand. I built a kit and an AI skill that collect release scripts through an MCP server, convert them for four database vendors into Liquibase changelogs in the organization's own styles, and adopt live databases safely without re-running a statement. On a long-running legacy Oracle system it converted 32 releases, 190 scripts and 13,347 changesets with zero failures, and 2,160 per-table files rebuilt the schema with zero differences in about 6 hours of agent time. The whole flow runs from one command.
