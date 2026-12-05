---
task_id: TASK-025
title: "AI-Assisted Liquibase Adoption Kit for Teams on Hand-Run SQL Scripts"
category: "DevOps Automation / Database Release Engineering"
tags: [liquibase, database-migration, oracle, postgresql, sql-server, mysql, python, ai-skills, claude-code, drift-detection]
role: "DevOps & Database Automation Engineer"
period: "Nov 2026 – Dec 2026"
featured: true
one_line_summary: "Built a Liquibase adoption kit and AI skill that converts hand-run SQL for four database vendors and adopts live schemas without re-running a statement, piloted on a legacy Oracle product."
---

# AI-Assisted Liquibase Adoption Kit for Teams on Hand-Run SQL Scripts

## 1. Overview & Context

Having taken Liquibase to production on two platforms, I saw that other teams still ship database changes as consolidated SQL scripts run by hand, with no reusable path to version-controlled migrations. I built a kit and a Claude Code skill that convert a repository's scripts into Liquibase changelogs and adopt each existing database, then validated it on a long-running legacy product with an Oracle schema and years of release scripts.

## 2. Problem Statement

- Teams on hand-run scripts had no reusable way to move to Liquibase; existing setups were single-vendor, hand-synced copies.
- Live schemas cannot be rebuilt or have old statements re-run, so adoption must start tracking from "today" without touching data.
- Schemas drift from the scripts over the years, and silent drift makes any adoption unsafe.
- On the legacy product, release scripts were scattered across issue attachments and wiki pages, and the only deployment record was a register table inside each schema.

## 3. Objectives

- Convert scripts in any common shape (full create plus deltas, numbered migrations, object-per-file) for PostgreSQL, Oracle, SQL Server and MySQL/MariaDB.
- Adopt existing databases with drift detection that blocks unsafe adoption, never re-running a statement on a live schema.
- Generate changelogs in the house styles the organization's teams already use.
- Prove on a real product that a schema replayed through Liquibase matches one built by running the same scripts by hand.

## 4. Approach & Execution

1. **Liquibase probe** — Recorded how Liquibase 4.33.0 behaves (output formats, sync to tag, drop-all, bundled drivers, licence) to shape the runner; kept the 4.x Apache 2.0 line after finding the 5.x community licence change.
2. **Converter and lint** — A Python converter that follows each vendor's statement model (SQL*Plus string and comment state, T-SQL GO batches, MySQL DELIMITER blocks) and produces formatted-SQL changesets with complete or flagged rollbacks; a changelog lint for ids, logical file paths, rollbacks and immutability.
3. **Adoption runner** — Builds a scratch database to a release tag, diffs it against the target (schema, stored-code hashes, seed row counts), and only then syncs the changelog to that tag. Destructive commands are refused unless the database is marked as scratch.
4. **End-to-end fixtures** — Six fixture projects across four engines, each proving that drift blocks adoption, seed data is not re-run, adoption at an older release then update works, and rollback works.
5. **House styles** — A second version generates the two in-house changelog styles (an Oracle multi-schema style with contexts and per-enterprise parameters, and a per-service PostgreSQL style) as well as plain SQL.
6. **Legacy product validation** — Fetched 26 releases of consolidated scripts from the product's wiki pages and issue attachments with checksums, converted them into 6,811 changesets and replayed the first 24 on a sandbox copy of the base schema. I checked three things: every changeset ran in order, the in-schema deployment register matches the changesets one to one, and, for the first 15 releases, the result matches a second copy built by running the same scripts by hand in SQL*Plus. The pilot covers 24 of the product's 49 releases; the rest have no usable script source yet.
7. **AI skill and documentation** — Packaged everything as a Claude Code plugin with one command that fetches, initializes, converts, verifies and runs, and documented usage, validation results and adoption steps on the team wiki.

## 5. Tools & Technologies

`Liquibase` · `Python` · `Oracle` · `PostgreSQL` · `SQL Server` · `MySQL / MariaDB` · `SQL*Plus` · `Oracle Data Pump` · `Docker` · `Maven` · `Claude Code` · `GitLab CI` · `Jenkins`

## 6. Challenges & Mitigations

| Challenge | Mitigation |
|---|---|
| Re-running old statements on a live schema | Adoption only syncs the changelog after a clean drift check; nothing runs on existing objects |
| Vendor statement rules differ | Per-vendor statement models in the converter, each covered by a real database fixture |
| Proving the replay is faithful | Three independent checks, including a diff against the same scripts run by hand |
| Release scripts spread over several sources | Ordered source precedence, checksums and a fetch report recording where each release came from |
| Script defects that also failed for the DBA | Tolerated-failure list matched exactly against the manual run |

## 7. Outcomes & Impact

**What now exists or works that didn't before:**

- A kit and AI skill that move a team from hand-run scripts to Liquibase on four database vendors.
- Drift-checked adoption of live schemas without re-running any statement.
- A Liquibase module for a legacy product holding 26 releases as 6,811 changesets.

**Value delivered:**

- Across the first 15 releases of the legacy product, 5,381 of 5,392 expected changesets ran in changelog order; the other 11 were exactly the known script defects that also failed by hand.
- All 142 deployment-register rows written by the 24-release replay matched the changesets that wrote them, and the DDL diff against a hand-built copy of the first 15 releases showed no difference caused by the scripts.
- The comparison uncovered a historical data divergence where a past manual run had not executed a script as written.
- 262 unit tests and six end-to-end fixtures across four engines.

## 8. Skills Demonstrated

- Database release engineering across vendors
- Parser and converter design
- Verification design for data migrations
- AI skill and plugin development
- Technical writing for adoption guides

## 9. Resume-Ready Highlights

- Built a Liquibase adoption kit and Claude Code skill that converts hand-run SQL scripts for PostgreSQL, Oracle, SQL Server and MySQL into changelogs and adopts live schemas behind a drift check.
- Converted 26 releases of a legacy Oracle product into 6,811 changesets and replayed 24 on a sandbox; across the first 15, 5,381 of 5,392 ran in order, the 11 exceptions matching known script defects.
- Matched all 142 deployment-register rows of the replay and showed no script-caused DDL difference against a hand-built copy, uncovering one historical data divergence.

## 10. Full Task Summary

Many teams still ship database changes as SQL scripts run by hand. I built a kit and an AI skill that convert those scripts for four database vendors into Liquibase changelogs in the organization's house styles, and adopt live schemas only after a drift check, so no statement is ever re-run on existing data. I then piloted it on a legacy product: 26 releases became 6,811 changesets, a replay of 24 of them on a sandbox matched the product's own deployment register, and the first 15 matched a copy built by running the same scripts by hand, apart from known script defects. The comparison also surfaced a historical data divergence that the team could now decide on deliberately.
