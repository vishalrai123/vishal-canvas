import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { parseTask } from "./parse";
import type { Profile, Ranked, Task } from "./types";

export type { Profile, Ranked, Task } from "./types";

// Only files named TASK-NNN_*.md are content; templates, notes and secrets are never picked up.
const FILE = /^TASK-\d{3}_.+\.md$/;
export const TASKS_DIR = path.resolve(process.env.CONTENT_DIR ?? "tasks");

export interface Loaded {
  tasks: Task[];
  errors: string[];
  warnings: string[];
}

export function loadAll(dir = TASKS_DIR, includeDrafts = process.env.INCLUDE_DRAFTS === "true"): Loaded {
  if (!fs.existsSync(dir)) return { tasks: [], errors: [`Content directory not found: ${dir}`], warnings: [] };
  const files = fs.readdirSync(dir).filter((f) => FILE.test(f)).sort();
  const errors: string[] = [];
  const warnings: string[] = [];
  const tasks: Task[] = [];
  if (!files.length) errors.push(`No TASK-NNN_*.md files in ${dir}`);

  for (const f of files) {
    const p = parseTask(fs.readFileSync(path.join(dir, f), "utf8"), f);
    errors.push(...p.errors);
    warnings.push(...p.warnings);
    if (p.task && (p.task.meta.status === "published" || includeDrafts)) tasks.push(p.task);
  }
  for (const key of ["taskId", "slug"] as const) {
    const seen = new Set<string>();
    for (const t of tasks) {
      if (seen.has(t.meta[key])) errors.push(`Duplicate ${key}: ${t.meta[key]}`);
      seen.add(t.meta[key]);
    }
  }
  tasks.sort((a, b) => a.meta.taskId.localeCompare(b.meta.taskId));
  return { tasks, errors, warnings };
}

// A broken checkout or template drift must fail the build loudly instead of shipping a thin site.
let memo: Task[] | undefined;
export function getAllTasks(): Task[] {
  // ponytail: no cache outside production so a new file shows up on refresh in dev
  if (memo && process.env.NODE_ENV === "production") return memo;
  const { tasks, errors } = loadAll();
  if (errors.length) throw new Error(`Content validation failed:\n${errors.join("\n")}`);
  return (memo = tasks);
}

export const getTask = (slug: string) => getAllTasks().find((t) => t.meta.slug === slug);

const group = (tasks: Task[], pick: (t: Task) => string[] | null | undefined): Ranked[] => {
  const map = new Map<string, Ranked>();
  for (const t of tasks)
    for (const name of new Set(pick(t) ?? [])) {
      const key = name.toLowerCase();
      const hit = map.get(key) ?? { name, tasks: [] };
      hit.tasks.push(t);
      map.set(key, hit);
    }
  return [...map.values()].sort((a, b) => b.tasks.length - a.tasks.length || a.name.localeCompare(b.name));
};

export const getTools = () => group(getAllTasks(), (t) => t.sections.tools);
export const getSkills = () => group(getAllTasks(), (t) => t.sections.skills);
export const getTags = () => group(getAllTasks(), (t) => t.meta.tags);
export const getCategories = () => group(getAllTasks(), (t) => [t.meta.category]);

export function getRelated(task: Task, n = 3): Task[] {
  const mine = new Set([...task.meta.tags, ...(task.sections.tools ?? [])].map((x) => x.toLowerCase()));
  return getAllTasks()
    .filter((t) => t.meta.taskId !== task.meta.taskId)
    .map((t) => ({ t, score: [...t.meta.tags, ...(t.sections.tools ?? [])].filter((x) => mine.has(x.toLowerCase())).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((x) => x.t);
}

// Plain text only, never HTML, to keep the client search index small.
export const getSearchIndex = () =>
  getAllTasks().map((t) => ({
    id: t.meta.slug,
    title: t.meta.title,
    category: t.meta.category,
    tags: t.meta.tags.join(" "),
    tools: (t.sections.tools ?? []).join(" "),
    summary: t.meta.oneLineSummary,
  }));

const ProfileSchema = z.object({
  name: z.string(),
  title: z.string(),
  headline: z.string(),
  tagline: z.string(),
  years: z.string(),
  location: z.string(),
  email: z.string().email(),
  links: z.array(z.object({ label: z.string(), url: z.string().url() })),
  stack: z.array(z.string()),
  role: z.string(),
  company: z.string(),
  period: z.string(),
  focus: z.array(z.object({ name: z.string(), text: z.string() })),
  groups: z.array(z.object({ name: z.string(), items: z.array(z.object({ lead: z.string(), text: z.string() })) })),
  core: z.array(z.object({ name: z.string(), proof: z.string() })),
  skills: z.array(z.object({ area: z.string(), items: z.array(z.string()) })),
  education: z.array(z.object({ school: z.string(), degree: z.string(), period: z.string() })),
  achievements: z.array(z.object({ title: z.string(), issuer: z.string(), period: z.string(), text: z.string() })).optional(),
  languages: z.array(z.object({ name: z.string(), level: z.string() })),
});

export function getProfile(file = path.resolve("profile.md")): Profile {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const p = ProfileSchema.safeParse(data);
  if (!p.success) {
    const issues = p.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("\n");
    throw new Error(`profile.md is invalid:\n${issues}`);
  }
  return { ...p.data, summary: content.trim() };
}

// "DevOps Automation / Database Release Engineering" groups under "DevOps Automation"
export const discipline = (t: Task) => t.meta.category.split("/")[0].trim();
export const getDisciplines = () => group(getAllTasks(), (t) => [discipline(t)]);

const firstValue = (t: Task) => t.sections.outcomes?.value[0] ?? "";
export const leadMetric = (t: Task) => t.meta.impact ?? firstValue(t);

// Curated impact-first order: strongest measured outcomes and core strengths lead ("first impression is last impression").
const IMPACT_ORDER: string[] = [
  // Flagship enterprise impact
  "TASK-022", // p95 latency 1.27 s -> 0.034 s (-97%)
  "TASK-020", // Org-wide MCP servers (31 -> 6 tools, -83%)
  "TASK-025", // Liquibase adoption kit (13,347 Oracle changesets, 0 failures)
  "TASK-017", // Spring Boot 4 AI-skill migration (-60% effort)
  "TASK-002", // AWS CloudFormation IaC (40-60% faster envs)
  // High-impact modernization & reliability
  "TASK-023", // JDK 25 LTS + AOT Cache + resilience
  "TASK-024", // Reusable Gatling framework + CLI + CI gate + JMeter converter
  "TASK-019", // Job charts -> XyOps AI migration (>65% less effort)
  "TASK-021", // Developer Agentic Lifecycle
  "TASK-026", // Critical JVM RCE remediation in 1 working day
  "TASK-015", // Amazon EKS + Helm production platform
  "TASK-010", // Spring Batch framework (481 tests, 94%/85% coverage)
  // Core platform & architecture
  "TASK-006", // Spring Security + JWT + OAuth2 Auth
  "TASK-016", // Multi-tenancy framework
  "TASK-009", // Vault & API Gateway
  "TASK-001", // Liquibase PoC -> production
  "TASK-011", // Switchable Grafana & ELK observability
  "TASK-013", // CI/CD pipelines (Jenkins Groovy & GitLab Runner)
  "TASK-004", // Centralized reporting (30% faster bulk reports)
  "TASK-003", // Pre-release automation toolkit
  // Delivery, frontend & quality
  "TASK-008", // Centralized Docker deployment
  "TASK-012", // React widgets, workspaces & CDC
  "TASK-007", // Angular -> React micro-frontend migration
  "TASK-014", // Frontend package & registry management
  "TASK-018", // Event-driven email notification framework
  "TASK-005", // Automated JUnit generation (4-tool eval)
  // Personal projects (public flagship first)
  "TASK-027", // Cartographer
  "TASK-028", // StakeWake
  "TASK-029", // AEGIS
];

const rankOf = (id: string) => {
  const idx = IMPACT_ORDER.indexOf(id);
  return idx === -1 ? IMPACT_ORDER.length : idx;
};

export function sortByImpact(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => rankOf(a.meta.taskId) - rankOf(b.meta.taskId) || a.meta.taskId.localeCompare(b.meta.taskId));
}

export const getOrderedTasks = (): Task[] => sortByImpact(getAllTasks());
export const getPersonalProjects = (): Task[] => sortByImpact(getAllTasks().filter((t) => t.meta.organization === "Personal Project"));
export const getWorkAssignments = (): Task[] => sortByImpact(getAllTasks().filter((t) => t.meta.organization !== "Personal Project"));
export const getWorkDisciplines = () => group(getWorkAssignments(), (t) => [discipline(t)]);

// Flagged tasks win; otherwise the tasks whose first value line carries a percentage.
export function getFeatured(n = 4): Task[] {
  const all = getAllTasks();
  const flagged = all.filter((t) => t.meta.featured).sort((a, b) => a.meta.featuredRank - b.meta.featuredRank);
  return (flagged.length ? flagged : all.filter((t) => /\d+%/.test(firstValue(t)))).slice(0, n);
}
