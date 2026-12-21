---
task_id: TASK-024
title: "Reusable Load-Testing Framework with CLI, CI Gate and AI Skills"
category: "Quality Engineering / Performance Testing"
tags: [load-testing, gatling, java, python, cli, ci-gate, jenkins, kafka, jms, websocket, ai-skills, claude-code]
role: "Framework Author"
period: "Nov 2026 – Dec 2026"
one_line_summary: "Turned a one-off Gatling harness into a reusable load-testing framework with a CLI, an unattended CI gate, message and push load helpers, evidence collection and AI skills for onboarding."
---

# Reusable Load-Testing Framework with CLI, CI Gate and AI Skills

## 1. Overview & Context

The load-testing rig I built for the microservice framework worked, but it was tied to that one system. Other teams build microservices, modular monoliths, single Spring Boot services or plain REST applications, and they also need message, push and job load, not only HTTP. I turned the rig and its A/B method into a framework any project can adopt, with a library, scripts, a command-line tool, a CI gate and AI skills for onboarding.

## 2. Problem Statement

- Load testing was a one-off effort per project, rebuilt each time.
- HTTP-only tools left message throughput, end-to-end event latency, push delivery and async jobs untested.
- Results were hard to compare between runs, and there was no automated pass or fail for pipelines.
- Onboarding a new application took expertise most teams did not have.

## 3. Objectives

- One library and one set of scripts that any Java or REST project can use.
- Cover API, message (JMS, Kafka), push (WebSocket/STOMP, SSE), async-job and browser timing load.
- Produce comparable evidence and a run ledger for every run.
- Gate pipelines unattended, with AI used only for set-up.
- Prove it by onboarding a second application from scratch.

## 4. Approach & Execution

1. **Design** — Wrote a design spec and an implementation plan, reviewed before any code.
2. **Core library** — Built a Java 21 library on Gatling with settings, an accounts feeder that refuses to run with fewer accounts than virtual users, five authentication modes (none, bearer, OIDC with PKCE, OIDC client credentials, form login with CSRF) and request helpers. A project writes one workload class; load shapes Smoke, Step, Storm and Soak (closed model) and Rate (open model) come with it.
3. **Message, push and job helpers** — Added JMS send and request-reply, optional Kafka, STOMP over WebSocket with push delivery timing, an await helper that measures end-to-end latency until an effect is visible, job launch-and-follow, and a backlog helper that seeds a queue and times its drain.
4. **Evidence scripts** — Python scripts that sample hosts over SSH, Docker containers, Prometheus, PostgreSQL statement statistics and broker depth or consumer lag, then summarize, compare two runs (including per-statement regressions) and append one ledger row per run.
5. **CLI** — A command-line tool with init, run, matrix (two-pass A/B), compare, doctor (pre-flight checks), discover (finds endpoints, authentication, ports, messaging and UI calls in a codebase) and gate.
6. **CI gate** — The gate judges a smoke run plus criteria and baselines, exits 0, 1 or 2, writes a JUnit report and a Markdown report, and ships with a Jenkins pipeline.
7. **AI skills** — Packaged onboarding, scenario authoring and review skills as a Claude Code plugin, so an assistant sets a project up and the CLI does the testing.
8. **JMeter-to-Gatling conversion** — Added automatic conversion of existing JMeter test plans into Gatling workloads, validated to match JMeter on request counts and success rates.
9. **Real onboarding** — Onboarded a second application on a test VM from the README alone, then streamlined the flow further with the CLI and the AI skills.

## 5. Tools & Technologies

`Gatling` · `Java 21` · `Python` · `Maven` · `Jenkins` · `JUnit` · `Apache Kafka` · `JMS` · `ActiveMQ Artemis` · `STOMP / WebSocket` · `Prometheus` · `PostgreSQL` · `Jolokia` · `Docker` · `Claude Code`

## 6. Challenges & Mitigations

| Challenge | Mitigation |
|---|---|
| Every project is shaped differently | One workload contract; protocols added per project; discover command reads the codebase |
| Message latency is not a request/response time | Correlation id in the message; timing ends on reply, push or visible state |
| AI in a pipeline is not deterministic | AI only for set-up; the gate is a plain CLI with fixed exit codes |
| An aborted run leaving load generators and samplers running | Run lock and abort handling that stops load, samplers and runs teardown |
| Evidence silently missing (empty metric scrapes) | Doctor checks and loud failures on empty scrapes |

## 7. Outcomes & Impact

**What now exists or works that didn't before:**

- A core library, script bundle and CLI that any project can adopt, pinned by version tag.
- An unattended CI gate with JUnit output and a Jenkins pipeline.
- Message, push, job and backlog-drain load testing alongside HTTP.
- AI skills that onboard a project and write its first scenarios.
- Automatic conversion of JMeter test plans to Gatling workloads, matching JMeter on request counts and success rates.

**Value delivered:**

- Raised an application's outbox-to-Kafka drain rate over 20x (3.3 to 77.6 messages per second) by pinpointing its polling ceiling.
- A second application onboarded end to end, with its smoke run gating access configuration before load.
- Backed by a comprehensive automated test suite.

## 8. Skills Demonstrated

- Framework and developer-tool design
- Performance testing of HTTP, messaging and push systems
- CLI and CI integration design
- AI-assisted developer onboarding
- Test-driven development

## 9. Resume-Ready Highlights

- Built a reusable Gatling load-testing framework (Java library, Python evidence scripts and a CLI) covering HTTP, JMS, Kafka, STOMP push and async-job load, with five authentication modes.
- Added automatic conversion of JMeter plans to Gatling workloads, matching JMeter on request counts and success rates.
- Added an unattended CI gate with fixed exit codes, JUnit reports and a Jenkins pipeline, plus AI skills for project onboarding and scenario authoring.
- Onboarded a second application end to end and raised its message drain rate over 20x by pinpointing the polling ceiling.

## 10. Full Task Summary

I turned a one-off Gatling harness into a load-testing framework any team can adopt. It consists of a Java library with load shapes, authentication modes and message, push and job helpers, Python scripts that collect evidence from hosts, containers, Prometheus, PostgreSQL and message brokers, and a CLI that runs, compares, diagnoses, discovers and gates load tests. AI skills handle onboarding and scenario writing, while the CI gate stays deterministic with fixed exit codes and JUnit output. Onboarding a second application with it raised that application's message drain rate over 20x by pinpointing its polling ceiling.
