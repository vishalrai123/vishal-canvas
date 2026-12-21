---
task_id: TASK-023
title: "JDK 25 LTS Upgrade with AOT Cache, Timeout Budgets and Messaging Hardening"
category: "Backend Engineering / Application Modernization"
tags: [jdk-25, java, aot-cache, spring-boot, feign, resilience4j, virtual-threads, kafka, jms, performance, docker]
role: "Backend & Platform Engineer"
period: "Nov 2026"
one_line_summary: "Moved a microservice framework and its apps from JDK 21 to JDK 25 with an AOT cache, timeout budgets and hardened messaging, cutting p95 latency at 200 users by 84% and start-up time by 29%."
---

# JDK 25 LTS Upgrade with AOT Cache, Timeout Budgets and Messaging Hardening

## 1. Overview & Context

After the performance work on the microservice framework, the next step was the Java runtime itself. JDK 25 (LTS) brings an ahead-of-time (AOT) cache that replaces Class Data Sharing and removes virtual-thread pinning on synchronized code. I upgraded the framework's backend services and the dependent applications from JDK 21 to 25 and used the move to land a chain of follow-up improvements, each benchmarked under load.

## 2. Problem Statement

- Build, test and runtime tooling had to support Java 25 class files (coverage agent, bytecode libraries, the telemetry agent, Gatling).
- CDS archives built on JDK 21 are invalid on 25, and the AOT cache needed a new image and shutdown flow.
- Messaging publishers needed stable memory under bulk notification load.
- Long synchronous chains had no end-to-end timeout budget, and a single gateway timeout did not suit both short API calls and long AI or report calls.
- Role and user screens did more work than they needed on every load.

## 3. Objectives

- Build and run every Java service on JDK 25 with the same test results as on 21.
- Prove the gain with an interleaved JDK 21 versus 25 benchmark.
- Land the AOT cache, the resilience and timeout work and the screen fixes as separate, benchmarked steps.
- Roll the change out consistently across the framework, its configuration, the UI shell and the dependent applications.

## 4. Approach & Execution

1. **Toolchain upgrade** — Raised the Java release in every reactor and module, moved build and runtime images to Temurin 25, upgraded the coverage agent and checked every bytecode-reading library and the telemetry agent for Java 25 support.
2. **Messaging hardening** — Rebuilt the Kafka and JMS publishers around one thread-safe, lifecycle-managed producer, covered it with tests, and made every service fail fast on out-of-memory with a bounded restart policy so container health is always accurate.
3. **JDK 21 versus 25 benchmark** — Ran three interleaved rounds on the same VM with the same code, measuring start-up, boot CPU, idle memory, throughput and p95 at 100 and 200 users and in a login storm.
4. **AOT cache** — Replaced the dynamic CDS archive with the JDK 25 AOT cache, with a longer stop grace period so the cache is written on shutdown.
5. **Screen optimizations** — Removed unused dropdowns from the role and user screens, cached the rest per role set and turned off open-session-in-view so no connection is held over remote hops.
6. **Resilience and timeouts** — Configured a resilience registry for Feign clients, a per-target timeout budget, a 45 s gateway default with 130 s only for report and AI routes, and bounded UI proxy timeouts; added per-target bulkheads ready for virtual threads.
7. **Runtime hardening and rollout** — Hardened the gateway WebSocket path against a Netty direct-memory leak, prevented duplicate report executions that stressed downstream services and resolved PostgreSQL grid-filter errors. Consolidated the work into one branch per repository, rebased cleanly, redeployed the whole stack (framework, two dependent applications and three micro-frontends, including two newly imported extension UIs on service discovery), verified real-user journeys in a headless browser and delivered it as one coordinated release.

## 5. Tools & Technologies

`Java 25` · `Eclipse Temurin` · `AOT Cache` · `Spring Boot` · `Spring Cloud OpenFeign` · `Resilience4j` · `Apache Kafka` · `JMS` · `Apache Camel` · `Gatling` · `JaCoCo` · `Docker` · `nginx` · `Consul` · `Maven`

## 6. Challenges & Mitigations

| Challenge | Mitigation |
|---|---|
| Isolating the runtime's own effect | Interleaved JDK 21 versus 25 rounds on the same VM and code |
| A shorter gateway timeout would cut off long AI and report calls | Per-route budgets: 45 s default, 130 s for long routes |
| Accurate container health under memory pressure | Fail fast on OOM plus bounded restart policy |
| Seven repositories changing together | One consolidated branch per repository, merged as a set |

## 7. Outcomes & Impact

**What now exists or works that didn't before:**

- The framework, its applications and their images on JDK 25 LTS with an AOT cache.
- Lifecycle-managed messaging publishers with stable memory, and fail-fast behaviour for every service.
- Timeout budgets and resilience settings per downstream target.

**Value delivered:**

- At 200 concurrent users: p95 latency down 84%, throughput up 9%, start-up time down 29%, boot CPU down 27%, zero errors.
- The framework, its dependent applications and micro-frontends moved to JDK 25 LTS in one coordinated release.

## 8. Skills Demonstrated

- Java platform upgrades across many services
- Performance benchmarking with controlled comparisons
- Memory and messaging diagnostics
- Resilience and timeout design
- Multi-repository release coordination

## 9. Resume-Ready Highlights

- Upgraded a Spring Boot microservice framework and its applications from JDK 21 to JDK 25 LTS, replacing Class Data Sharing with the AOT cache.
- Cut p95 latency at 200 users by 84%, start-up time by 29% and boot CPU by 27% through the upgrade, timeout budgets, screen caching and Feign resilience settings.
- Re-engineered the Kafka and JMS publishers around one lifecycle-managed producer for stable memory under bulk notifications.

## 10. Full Task Summary

I moved the organization's microservice framework and the applications built on it from JDK 21 to JDK 25 LTS. Beyond the toolchain upgrade, I re-engineered the messaging publishers for stable memory, replaced Class Data Sharing with the JDK 25 AOT cache, removed unused work from the role and user screens, and introduced per-target timeout budgets and resilience settings, each as its own benchmarked step. The final build cut p95 latency at 200 users by 84%, start-up time by 29% and boot CPU by 27% with zero errors. The change was rolled out across every repository involved and verified end to end with real-user journeys.
