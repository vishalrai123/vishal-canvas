---
task_id: TASK-022
title: "Performance Engineering: Load Testing and Same-Hardware Optimization of a Microservice Framework"
category: "Platform Engineering / Performance Engineering"
tags: [performance, load-testing, gatling, jvm-tuning, class-data-sharing, resilience4j, feign, virtual-threads, docker, optimization]
role: "Performance & Platform Engineer"
period: "Oct 2026 – Nov 2026"
featured: true
one_line_summary: "Load-tested a microservice framework and removed waste on the same hardware, cutting p95 latency at 200 users from 1.27 s to 0.034 s, errors to zero and VM CPU from 98% to 50%, and halving build time."
---

# Performance Engineering: Load Testing and Same-Hardware Optimization of a Microservice Framework

## 1. Overview & Context

The organization's Spring Boot microservice framework is the base on which project teams build financial applications. Before it could be offered as a "financial-grade" platform, its real capacity on modest hardware had to be known and raised. I led the performance work end to end: a 115-item optimization plan for build, deployment, memory and CPU, and a phased load-testing programme on a 4-vCPU Docker test VM, following one rule: efficiency before scale.

## 2. Problem Statement

- Nobody knew how many concurrent users the framework could serve, or which resource gave out first.
- Under a realistic user journey at 200 users, p95 latency was 1.27 s, 0.44% of requests failed and the VM ran at 98% CPU.
- Full builds took almost seven minutes, jars weighed 3.2 GB and a VM deployment took more than five minutes.
- The local developer stack and the services' idle memory were larger than the machines they ran on comfortably allowed.

## 3. Objectives

- Measure the capacity of the reference deployment against agreed service-level objectives.
- Rank bottlenecks with evidence (saturated resource, metric, threshold, reproducing scenario).
- Raise capacity on the same hardware before adding any resources, proving each change by re-running the identical scenario.
- Make build and deployment faster and lighter, locally and on the VM.
- Leave a repeatable suite and a documented evidence trail.

## 4. Approach & Execution

1. **Optimization plan** — Audited the framework, its UI and its configuration and wrote a 115-item plan in seven waves (W0–W6): local configuration quick wins, Hibernate batch fetching, a virtual-threads trial, fewer UI polls and refetches with a faster first render, slimmer images, and smaller dependency trees (one service dropped an unused library worth 154 MB).
2. **Build and deployment optimization** — Applied the plan locally and on the Docker VM: layered JRE images, leaner jars, tuned Maven and Docker builds, and parallel deployment steps.
3. **Load-test plan and rig** — Agreed targets, SLOs and the workload mix in a ten-phase plan (agree, rig, data, scenarios, discover, optimize, resilience, soak, scaling, CI), then built a Gatling project with real Keycloak logins and a user journey across every screen with think time and background polls.
4. **Baseline and low-hanging fruit (LT-01, LT-02)** — Measured the baseline, then removed the obvious waste found under load.
5. **Targeted fixes (LT-03)** — Cached the security context per identity and batched access-log writes, the two hottest paths.
6. **Research items R1–R5** — Made Camel health checks asynchronous; gave Feign clients correct error statuses, safe retries, per-target circuit breakers and an edge header strip; cached link-authorization lookups on the role and user screens; added Class Data Sharing archives to the backend images; and fixed virtual-thread pinning before re-testing. Each was a separate change, benchmarked before and after.
7. **Idle memory (in progress)** — On a 16 GB developer machine, right-sized every service heap to the VM values, fixed the heaps of Elasticsearch, ActiveMQ, ZooKeeper and Keycloak, switched local services to Serial GC with heap release, and measured idle memory per process with native memory tracking to find what is left (class metadata).
8. **Evidence and documentation** — Kept raw run data and a before/after ledger for every step, and published the plan, research notes and a results summary on the team wiki.

## 5. Tools & Technologies

`Gatling` · `Java` · `Spring Boot` · `Spring Cloud OpenFeign` · `Resilience4j` · `Apache Camel` · `Class Data Sharing` · `Virtual Threads` · `Hibernate` · `Docker` · `Keycloak` · `Prometheus` · `PostgreSQL` · `React`

## 6. Challenges & Mitigations

| Challenge | Mitigation |
|---|---|
| Changes that "feel faster" without proof | Identical scenario re-run before and after every change, with raw evidence kept |
| Several changes landing at once hide which one helped | One research item per change and per commit, each benchmarked alone |
| Retries amplifying load during failures | Retries only for safe calls, per-target circuit breakers |
| Virtual threads pinning on synchronized code | Pinning fixed first, then re-tested; full benefit deferred to the JDK 25 upgrade |
| A tighter JIT slows restarts | Aggressive JVM flags applied only where measurements showed headroom |

## 7. Outcomes & Impact

**What now exists or works that didn't before:**

- A measured capacity for the framework on a 4-vCPU VM, with a ranked list of bottlenecks.
- A Gatling load-test rig with real logins and a full user journey, and an evidence format reused by later work.
- Faster, lighter builds and deployments, locally and on the VM.
- Published plan, research and results pages.

**Value delivered:**

- At 200 concurrent users on the same 4-vCPU VM: p95 latency down 97% (1.27 s to 0.034 s), errors from 0.44% to 0, VM CPU from 98% to 50%, throughput from 90 to 104 requests per second.
- Full build from 409 s to 183 s, jars from 3.2 GB to 2.1 GB, VM deployment from 333 s to 188 s.
- Idle memory down 16% and boot CPU down 25% on the VM.
- On the developer machine, committed heap of the 11 services fell from about 2.2 GB to about 0.6 GB at idle.

## 8. Skills Demonstrated

- Performance engineering and load testing
- Bottleneck analysis from evidence
- JVM and container tuning
- Resilience design for service-to-service calls
- Build and deployment optimization
- Technical documentation of results

## 9. Resume-Ready Highlights

- Load-tested a Spring Boot microservice framework with Gatling and removed waste on the same 4-vCPU VM, cutting p95 latency at 200 users from 1.27 s to 0.034 s, errors to zero and CPU from 98% to 50%.
- Implemented identity caching, audit-log batching, asynchronous health checks, Feign resilience and Class Data Sharing as separately benchmarked changes.
- Cut full build time from 409 s to 183 s, jar size from 3.2 GB to 2.1 GB and VM deployment from 333 s to 188 s.

## 10. Full Task Summary

The organization's microservice framework had to prove it could carry financial workloads on modest hardware. I wrote a 115-item optimization plan and a ten-phase load-testing plan, built a Gatling rig with real logins and a full user journey, and measured a baseline on a 4-vCPU Docker VM. Working strictly efficiency-first, I removed waste in small, separately benchmarked steps: identity caching, audit-log batching, asynchronous health checks, Feign error handling with safe retries and per-target circuit breakers, cached authorization lookups, Class Data Sharing and virtual-thread pinning fixes. At 200 concurrent users p95 latency fell from 1.27 s to 0.034 s, errors to zero and VM CPU from 98% to 50%, with no added hardware. Builds became more than twice as fast and deployments 44% faster, and I am now lowering the services' idle memory on developer machines.
