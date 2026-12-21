---
# Resume-only content, written from the task files. Name, email, links, education and languages come from profile.md.
# The phone number lives here and only here; the website never reads it.
phone: "+91 8240485685"
location: Kolkata, India
title: Software Engineer | AI-Assisted Full-Stack, DevOps & Automation | Java, Spring Boot, AWS, Kubernetes

summary:
  short: AI-assisted software engineer with 3+ years of experience building the platform under FinTech applications - a Spring Boot microservice framework, the AWS and Kubernetes infrastructure it runs on, and the CI/CD pipelines that ship it. Builds MCP servers and agent skills to automate engineering work, with measured results including 40-60% faster AWS environment creation, 60% less framework-upgrade effort and over 65% less job-migration effort.
  long: Software engineer with 3+ years of experience building the platform under FinTech applications. Designs and builds a Spring Boot microservice framework that business teams build on, with authorization, multi-tenancy, batch processing, notifications, configuration and an API gateway built in. Runs it on AWS and Amazon EKS with Helm, Docker and infrastructure as code, ships it through Jenkins and GitLab pipelines, and observes it with Grafana or ELK. Works AI-first, building MCP servers, agent skills and release automation that remove manual effort from upgrades, migrations and releases, with measured results of 30-65% less time or effort and p95 latency cut from 1.27 s to 0.034 s through performance engineering.

skills:
  - area: Languages
    items: Java (21, 25), Python, TypeScript, SQL, Bash
  - area: Backend
    items: Spring Boot, Spring Cloud (Gateway, Config), Spring Security, OAuth2 / OIDC, Apache Kafka, Resilience4j, Spring Batch
  - area: Cloud & DevOps
    items: AWS (EKS, CloudFormation, ECR, S3, RDS), Kubernetes, Helm, Docker, Jenkins, GitLab CI, HashiCorp Vault
  - area: Data
    items: PostgreSQL, Oracle, Redis, Elasticsearch, Liquibase
  - area: Observability & Performance
    items: Prometheus, Grafana, OpenTelemetry, ELK Stack, Gatling
  - area: AI Engineering
    items: MCP servers, Claude Code, AI agent skills, Gemini Live
  - area: Frontend & Testing
    items: Next.js, React, Module Federation, Playwright, JUnit, Mockito

roles:
  - title: Associate Software Developer
    company: NRIFT India Pvt Ltd
    location: Kolkata, India
    period: Aug 2023 - Present
    note: Grade 1 Level 2 since Apr 2025; Grade 1 Level 1, Aug 2023 - Mar 2025.
    short:
      - Built core modules of a Spring Boot microservice framework used by business teams, including menu- and action-level authorization with Spring Security and JWT, inherent multi-tenancy, a Spring Batch framework and an SMTP notification service.
      - Built an API gateway with Redis-backed rate limiting, Consul discovery and Resilience4j circuit breaking, with profile-based configuration and HashiCorp Vault for secrets.
      - Deployed the platform on Amazon EKS from cluster creation onward with Helm, NGINX ingress, cert-manager, HA replicas and namespace segregation; a cluster-wide resource report drove right-sizing.
      - Codified a multi-client AWS estate in CloudFormation and built a Python template generator on botocore, cutting new environment creation by over 40% and lookalike environment creation by 60%.
      - Built Jenkins (Groovy) and GitLab Runner CI/CD pipelines and centralized Docker deployments from Nexus, S3, ECR and GitLab registries with full release traceability.
      - Took Liquibase from proof of concept to production across a monolith and microservices, with gated migrations and two-tier (feature and release) rollback.
      - Upgraded the framework to Spring Boot 4 with AI agent skills, cutting upgrade effort by 60%, and migrated financial job charts from job2do and JS7 to XyOps, cutting migration and testing effort by over 65%.
      - Built two MCP servers adopted across the organization and Python release tooling for scoping, change reconciliation and fix-version promotion.
      - Load-tested the framework with Gatling and removed waste on the same hardware, cutting p95 latency at 200 users from 1.27 s to 0.034 s and CPU from 98% to 50%, then moved it to JDK 25 LTS with the AOT cache.
      - Built a reusable Gatling load-testing framework with a CLI, CI gate and JMeter-to-Gatling conversion, plus an MCP-driven Liquibase adoption kit converting 13,347 Oracle changesets with zero failures.
      - Integrated switchable Grafana and ELK observability stacks and distributed report execution that processes bulk reports 30% faster.
    long:
      - group: Backend & Microservice Frameworks
        bullets:
          - Implemented menu- and action-level authentication and authorization on an in-house authorization server and Auth0, using Spring Security, JWT, role-derived authorities and an ordered security filter chain.
          - Designed multi-tenancy into the framework, with tenant context, automatic data segregation and tenant-scoped access control inherited by every adopting application.
          - Built a reusable Spring Batch framework (single-descriptor wiring, multi-entity output, post-job hooks, failed-partition restart, remote partitioning); 481 unit tests (94% line, 85% branch).
          - Load-tested the framework with Gatling and removed waste on the same hardware, cutting p95 latency at 200 users from 1.27 s to 0.034 s, errors to zero and CPU from 98% to 50%, and halving build time.
          - Upgraded the framework and its applications from JDK 21 to JDK 25 LTS with the AOT cache, timeout budgets, hardened messaging and gateway WebSocket memory fixes, cutting p95 latency by 84% and start-up time by 29%.
          - Built an API gateway with custom filters and Redis-backed rate limiting by IP, user and API, Consul service discovery and Resilience4j circuit breaking.
          - Implemented profile-based configuration with a central config server and HashiCorp Vault for secrets, using least-privilege policies.
          - Designed an event-driven email notification framework over SMTP with a shared payload contract and delivery log.
      - group: Cloud, Kubernetes & DevOps
        bullets:
          - Deployed the microservice platform on Amazon EKS from cluster creation onward, with Helm charts for every workload and manifests maintained across Minikube (DEV, SIT) and EKS (UAT, PROD).
          - Implemented domain and child-domain routing with the NGINX ingress controller, cert-manager and AWS load balancers, HA replicas, log rotation and namespace segregation; a cluster-wide resource report drove right-sizing and cost savings.
          - Codified a multi-client AWS estate as parameterized CloudFormation templates, cutting new environment creation time by over 40%.
          - Built a Python platform on botocore and the CloudFormation IaC Generator that reverse-engineers live environments into templates, cutting lookalike environment creation time by 60%.
          - Built CI/CD pipelines from scratch with Jenkins (Groovy) and GitLab Runner, and centralized Docker deployments from Nexus, S3, ECR and GitLab registries with versioned, traceable artifacts.
          - Integrated switchable Grafana (Prometheus, Loki, Tempo, Alloy) and ELK observability stacks over standardized telemetry.
          - Remediated a critical pre-auth JVM RCE (CVE-2026-114938) across a containerized estate in one working day, with a zero-lag rolling Kafka restart and follow-up hardening on search, messaging and graph-database components.
      - group: Automation, Release & AI Engineering
        bullets:
          - Led the proof of concept and production adoption of Liquibase across a monolith and microservices, with Maven archetypes for new services, gated migrations and two-tier (feature and release) rollback.
          - Built an MCP-driven Liquibase adoption kit (PostgreSQL, Oracle, SQL Server, MySQL); validated 32 Oracle releases, 190 scripts and 13,347 changesets with zero failures (2,160 per-table files, zero diffs).
          - Built a reusable Gatling load-testing framework (library, Python scripts, CLI, CI gate, JMeter-to-Gatling conversion) for HTTP, JMS, Kafka, STOMP push and async-job load.
          - Built Python release tooling for release scoping across code bases, approved-versus-committed change reconciliation and fix-version promotion, plus daily job anomaly reports.
          - Upgraded the framework to Spring Boot 4 using AI agent skills, cutting upgrade effort by 60%, and migrated its workflow engine from Camunda to Operaton.
          - Migrated financial job charts from job2do and JS7 to XyOps using AI skills and agent-driven runs, cutting migration and testing effort by over 65%, and built a highly available XyOps scheduler.
          - Built two org-wide MCP servers (scheduler tool defs cut 83%, 31 to 6; 8 charts and 1,502 rows validated), issue-journal agent memory, draw.io generation, gateway sign-in pages, attachment-download tools and a five-stage agentic lifecycle.
          - Authored roughly 40 wiki documentation pages covering performance benchmarks, developer guides, validation reports and flow diagrams to standardize platform adoption.
      - group: Frontend, Reporting & Quality
        bullets:
          - Contributed to migrating an Angular monolithic frontend to a React micro-frontend framework on Module Federation, and set up Nexus, ECR and GitLab package registries for frontend artifacts.
          - Built a widget and workspace data-visualization framework on SlickGrid and chart libraries, kept current by Logstash-based change data capture.
          - Centralized JasperReports and FineReport servers with distributed, highly available execution, processing bulk reports 30% faster.
          - Automated JUnit generation for a legacy monolith with Mockito after evaluating Randoop, EvoSuite, Amazon Q Developer and Diffblue Cover.

results:
  - Cut p95 latency at 200 users by 97% (1.27 s to 0.034 s), errors to zero and VM CPU from 98% to 50% on identical hardware.
  - Converted 32 legacy Oracle releases (190 scripts, 13,347 changesets) with zero failures and 2,160 per-table files in ~6 hours of agent time.
  - Cut MCP job-scheduler tool definitions by 83% (31 to 6 tools) with zero differences across 8 charts and 1,502 rows.
  - Over 65% less migration and testing effort moving financial job charts to XyOps; 60% less effort on a Spring Boot 4 upgrade.
  - Over 40% faster new AWS environment creation, 60% faster lookalike environments, and 30% faster bulk report processing.

projects:
  - name: Cartographer (Open Source)
    short: Zero-dependency Claude Code/Antigravity plugin and npm CLI mapping UI controls to Playwright contracts with reverse import-graph gating (~7,200 screenshot tokens cut to ~420 on failure, ~15 on pass).
    long: Built a zero-dependency Claude Code and Google Antigravity plugin plus npm CLI (@vishalrai123/cartographer) that maps interactive UI controls into Playwright contracts and gates every agent turn via a reverse import graph with one-line deltas, redacted HAR replay, and shared CI checks (github.com/vishalrai123/Cartographer).
  - name: StakeWake
    short: Cloud-controlled, read-only Indian equity co-pilot (Next.js, Vercel, Python, GitHub Actions, Google Sheets, Apps Script, Gemini) delivering 07:17 IST email digests and live dashboards.
    long: Built a PC-independent, read-only Indian equity portfolio co-pilot using Next.js on Vercel, Python, GitHub Actions, Google Sheets, Apps Script, and Gemini with OAuth client security, Trigger Horizon radar, squarified holdings treemap, 2R setup screener, and 07:17 IST digests (stakewake.vercel.app).
  - name: AEGIS
    short: Local Windows FastAPI daemon and floating voice-enabled widget orchestrating parallel Claude CLI tasks with Gemini Live voice, offline fallback, Playwright automation, and approval gates.
    long: Built a local Windows FastAPI daemon and floating PyWebView HUD to queue, monitor, and approve parallel Claude CLI tasks using Gemini Live bidirectional voice (with offline push-to-talk fallback), persistent Playwright browser automation, and human-in-the-loop gates for irreversible actions.
---

Rendered by `npm run resume`. Edit the front matter above, then run the command. The 1-page resume is written to `public/resume/vishal-rai-resume.pdf` (linked from the site); all four files (PDF and DOCX of the resume and the 2-page CV) are kept in `resume/files/`.
