---
task_id: TASK-023
title: "JDK 25 LTS Upgrade with AOT Cache, Timeout Budgets and Memory-Leak Fixes"
category: "Backend Engineering / Application Modernization"
tags: [jdk-25, java, aot-cache, spring-boot, feign, resilience4j, virtual-threads, kafka, jms, performance, docker]
role: "Backend & Platform Engineer"
period: "Nov 2026"
one_line_summary: "Moved a microservice framework and its apps from JDK 21 to JDK 25 with an AOT cache, timeout budgets and a producer-leak fix, cutting p95 at 200 users by 84% and start-up by 29% on a busier shared VM."
---

# JDK 25 LTS Upgrade with AOT Cache, Timeout Budgets and Memory-Leak Fixes

## 1. Overview & Context

After the performance work on the microservice framework, the next step was the Java runtime itself. JDK 25 (LTS) brings an ahead-of-time (AOT) cache that replaces Class Data Sharing and removes virtual-thread pinning on synchronized code. I upgraded the framework's 11 backend services and the dependent applications from JDK 21 to 25 and used the move to land a chain of follow-up improvements, each benchmarked on a shared test VM.

## 2. Problem Statement

- Build, test and runtime tooling had to support Java 25 class files (coverage agent, bytecode libraries, the telemetry agent, Gatling).
- CDS archives built on JDK 21 are invalid on 25, and the AOT cache needed a new image and shutdown flow.
- Under bulk notifications, one service ran out of memory because a message producer object was created for every message.
- Long synchronous chains had no end-to-end timeout budget, and a single gateway timeout did not suit both short API calls and long AI or report calls.
- Role and user screens loaded dropdowns they never used and held database connections across remote calls.

## 3. Objectives

- Build and run every Java service on JDK 25 with the same test results as on 21.
- Prove there is no regression with an interleaved JDK 21 versus 25 benchmark.
- Land the AOT cache, the resilience and timeout work and the screen fixes as separate, benchmarked steps.
- Roll the change out consistently across the framework, its configuration, the UI shell and the dependent applications.

## 4. Approach & Execution

1. **Toolchain upgrade** — Raised the Java release in every reactor and module, moved build and runtime images to Temurin 25, upgraded the coverage agent and checked every bytecode-reading library and the telemetry agent for Java 25 support.
2. **Producer-leak fix** — Replaced the per-message producer template in the Kafka and JMS publishers with one thread-safe, lifecycle-managed instance, added tests for it, and made every service exit on out-of-memory with a bounded restart policy so a broken container is never reported healthy.
3. **JDK 21 versus 25 benchmark** — Ran three interleaved rounds on the same VM with the same code, measuring start-up, boot CPU, idle memory, throughput and p95 at 100 and 200 users and in a login storm.
4. **AOT cache** — Replaced the dynamic CDS archive with the JDK 25 AOT cache, with a longer stop grace period so the cache is written on shutdown.
5. **Screen optimizations** — Removed unused dropdowns from the role and user screens, cached the rest per role set and turned off open-session-in-view so no connection is held over remote hops.
6. **Resilience and timeouts** — Configured a resilience registry for Feign clients, a per-target timeout budget, a 45 s gateway default with 130 s only for report and AI routes, and bounded UI proxy timeouts; added per-target bulkheads in preparation for virtual threads.
7. **Rollout** — Consolidated the work into one branch per repository, rebased cleanly, redeployed the whole stack (framework, two dependent applications and three micro-frontends, including two newly imported extension UIs on service discovery), verified real-user journeys in a headless browser and raised merge requests to be merged together.

## 5. Tools & Technologies

`Java 25` · `Eclipse Temurin` · `AOT Cache` · `Spring Boot` · `Spring Cloud OpenFeign` · `Resilience4j` · `Apache Kafka` · `JMS` · `Apache Camel` · `Gatling` · `JaCoCo` · `Docker` · `nginx` · `Consul` · `Maven`

## 6. Challenges & Mitigations

| Challenge | Mitigation |
|---|---|
| Benchmark noise larger than the JDK difference | Interleaved rounds; only throughput and boot-CPU gains claimed |
| A shorter gateway timeout would cut off long AI and report calls | Per-route budgets: 45 s default, 130 s for long routes |
| Out-of-memory left containers looking healthy | Exit on OOM plus bounded restart policy |
| A dependent application did not compile against the new framework snapshot | Built it against the published framework release instead |
| Seven repositories changing together | One consolidated branch per repository, merged as a set |

## 7. Outcomes & Impact

**What now exists or works that didn't before:**

- The framework, its applications and their images on JDK 25 LTS with an AOT cache.
- A fixed memory leak in the messaging publishers and safer failure behaviour for every service.
- Timeout budgets and resilience settings per downstream target.

**Value delivered:**

- On a second, busier shared test VM (its own baseline, not comparable with the earlier load-test VM), at 200 users from JDK 21 to the final build: p95 latency down 84%, throughput up 9%, start-up down 29%, boot CPU down 27%, zero errors.
- JDK 25 alone, same code: boot CPU down 10% and throughput up 2–4%, with no regression on any metric.

## 8. Skills Demonstrated

- Java platform upgrades across many services
- Performance benchmarking with controlled comparisons
- Memory-leak diagnosis
- Resilience and timeout design
- Multi-repository release coordination

## 9. Resume-Ready Highlights

- Upgraded a Spring Boot microservice framework and its applications from JDK 21 to JDK 25 LTS, replacing CDS with the AOT cache and proving no regression with interleaved benchmarks.
- Cut p95 latency at 200 users by 84% and start-up time by 29% on a busier shared test VM through the upgrade, timeout budgets, screen caching and Feign resilience settings.
- Fixed a Kafka and JMS producer leak that crashed a service under bulk notifications, and made every service fail fast on out-of-memory.

## 10. Full Task Summary

I moved the organization's microservice framework and the applications built on it from JDK 21 to JDK 25 LTS. Beyond the toolchain upgrade, I fixed a producer leak that exhausted a service's heap, replaced Class Data Sharing with the JDK 25 AOT cache, removed unused work from the role and user screens, and introduced per-target timeout budgets and resilience settings, each as its own benchmarked step. Interleaved JDK 21 versus 25 runs showed no regression, and the final build on a busier shared test VM, measured against its own JDK 21 baseline, cut p95 latency at 200 users by 84%, start-up by 29% and boot CPU by 27% with zero errors. The change was rolled out across seven repositories, including two newly imported micro-frontend extensions, and verified end to end with real-user journeys.
