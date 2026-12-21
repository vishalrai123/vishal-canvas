---
task_id: TASK-020
title: "Organization-Wide MCP Servers and Agentic Deployment and Migration Skills"
category: "AI Engineering / Developer Productivity"
tags: [mcp, ai-agents, model-context-protocol, skills, automation, jira, confluence, gitlab, deployment, data-migration, draw-io, ldap]
role: "DevOps & AI Automation Engineer"
featured: 2
impact: "MCP servers adopted across the organization"
one_line_summary: "Built two MCP servers adopted organization-wide behind an LDAP-authenticated gateway, with agent memory, diagram generation and multi-target scheduling, plus agentic deployment and migration skills."
---

# Organization-Wide MCP Servers and Agentic Deployment and Migration Skills

## 1. Overview & Context

AI coding agents become far more useful when they can act on the organization's real systems. I built two MCP (Model Context Protocol) servers that are used across the organization in day-to-day work, and a set of skills that let an agent deploy the microservice application and migrate data on its own.

## 2. Problem Statement

- Routine engineering tasks (issue updates, timesheets, documentation, merge requests, job scheduling work) meant switching between several tools.
- Deployments to DEV and SIT virtual machines and data migrations between containers were manual, multi-step and slow.
- Agents had no safe, authenticated way to reach internal systems.
- Agents lost context between sessions, and documentation diagrams were drawn by hand.
- The job-scheduling server spoke to one scheduler only, and its large tool list cost agents context on every call.

## 3. Objectives

- Give AI agents authenticated access to the organization's engineering tools.
- Make the servers usable by the whole organization, not only by one person.
- Make deployment and data migration agent-driven and repeatable.
- Give agents durable task memory and the ability to produce diagrams.
- Let one scheduling server serve several schedulers and teams with per-user keys.
- Cut the token cost of the scheduling tools.

## 4. Approach & Execution

1. **Engineering-activity MCP server** — Built a server exposing tools for the issue tracker, wiki and Git hosting: reading and updating issues, logging work, checking timesheets, publishing documentation pages, raising and tracking merge requests and producing a morning digest.
2. **Job-scheduling MCP server** — Built a second server, with a browser UI, that converts job charts, pushes them to the scheduler, runs and monitors them, recovers failed jobs and captures run evidence.
3. **Shared hosting and sign-in** — Deployed both behind a common gateway with directory-based authentication, so the organization shares one deployment with per-user credentials passed per request and nothing stored on the server.
4. **Deployment skills** — Created skills for deploying the microservice application with Docker on DEV and SIT VMs, so an agent can carry out a full deployment.
5. **Data migration skills** — Created skills for migrating Elasticsearch data, job data and vector-database container data, shortening migration time.
6. **Packaging and documentation** — Wrote setup guides for running the servers locally, behind the gateway and on a fresh VM, and published roughly 40 wiki documentation pages spanning benchmarks, developer guides, validation reports and flow diagrams.
7. **More engineering tools** — Extended the engineering server to the full issue lifecycle (create, assign, comment, link, attach, watch, sprint, field metadata), Git repository browsing and merge-request tools that work without a local clone, attachment and wiki-attachment downloads delivered through single-use links with checksums, and sessions that survive idle time.
8. **Agent memory and diagrams** — Added a task journal that records plans, analysis, evidence and decisions on the issue itself as the agent's memory, and generation of draw.io flow diagrams from a short flowchart spec for wiki pages.
9. **Hardened gateway** — Built the shared gateway as nginx with TLS and directory authentication through an auth-request service, signed browser sessions, a race-free account-lockout guard aware of directory policy, role groups passed to the servers, and product-styled sign-in pages.
10. **Multi-target scheduling server** — Reworked the scheduling server for several scheduler targets with per-user keys bound to the sign-in, replaced its tool list with 6 intent-level tools split into read and write (down from 31 tools), added per-call metrics and a token-cost evaluation, and verified it on a stub test platform plus 8 real charts and 1,502 rows with zero differences, including a campaign driver that respects the scheduler's launch-rate limit.

## 5. Tools & Technologies

`Model Context Protocol` · `Python` · `Docker` · `nginx` · `LDAP / Active Directory` · `Jira API` · `Confluence API` · `GitLab API` · `XyOps` · `Elasticsearch` · `AI Coding Agent Skills` · `draw.io` · `TLS`

## 6. Challenges & Mitigations

| Challenge | Mitigation |
|---|---|
| Authenticating many users safely | Directory-based sign-in at a shared gateway with per-request credentials |
| Servers used locally and shared | Both a local mode and a shared HTTPS mode |
| Corporate directory security constraints | Gateway configured for the directory's account-lockout and TLS requirements |
| Repeating deployments and migrations manually | Skills that encode the full procedure for an agent |
| Agents forgetting earlier work | Journal on the issue as shared, durable memory |
| Large tool schemas consuming agent context | Intent-level tools with read/write split |
| Testing scheduler automation safely | Stub plugin platform and recorded test results |

## 7. Outcomes & Impact

**What now exists or works that didn't before:**

- Two MCP servers in organization-wide use.
- A shared, authenticated gateway for them.
- Skills for agent-driven deployment and data migration.
- Durable agent memory on the issue tracker and diagram generation for documentation.
- A scheduling server serving several schedulers with per-user keys.

**Value delivered:**

- Scheduling tool schemas cut by 83% (31 tools down to 6; 22,355 to 3,762 bytes), lowering the context cost of every agent call.
- Validated job-scheduler chart authoring and operations across 8 charts and 1,502 rows with zero differences.
- Everyday engineering tasks completed from within the AI agent.
- Faster deployments and migrations.
- Consistent procedures that do not depend on one person's knowledge.

## 8. Skills Demonstrated

- MCP server design and development
- Enterprise authentication and gateway design
- Agentic workflow and skill design
- Deployment and data migration automation
- Developer productivity engineering
- Token-efficient tool design for AI agents

## 9. Resume-Ready Highlights

- Built two MCP servers adopted organization-wide, covering issue tracking, wiki, Git hosting and job-scheduling workflows.
- Deployed them behind a shared nginx TLS gateway with LDAP authentication, signed sessions and per-request credentials.
- Added issue-journal agent memory, draw.io diagram generation and Git and attachment tools to the engineering server.
- Reworked the job-scheduling server for multiple schedulers with per-user keys and intent-level tools, cutting tool definitions by 83% (31 tools down to 6) and validating 8 charts and 1,502 rows with zero differences.
- Created skills for agentic Docker deployment on DEV and SIT VMs and for migrating Elasticsearch, job and vector-database container data.

## 10. Full Task Summary

I built two MCP servers that the entire organization uses in its day-to-day work: one covering issue tracking, documentation and merge request workflows, the other covering job-scheduling migration, execution and recovery. Both run behind a shared gateway with directory-based authentication. I also created skills that let an AI agent deploy the microservice application with Docker on DEV and SIT VMs and migrate Elasticsearch, job and vector-database container data, speeding up deployment and migration.

I later extended both servers: the engineering server gained the full issue lifecycle, Git repository and attachment tools, an issue journal that serves as durable agent memory and draw.io diagram generation, and the scheduling server became multi-target with per-user keys and intent-level tools that cut tool definitions by 83% (31 tools down to 6) with zero differences across 8 validated charts and 1,502 rows.
