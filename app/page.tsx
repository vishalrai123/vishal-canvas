import Link from "next/link";
import { discipline, getAllTasks, getDisciplines, getFeatured, getProfile, leadMetric } from "@/lib/content";
import type { Task } from "@/lib/content";
import { RESUME_URL } from "@/lib/site";
import { ArchitectureTopology, type TopologyNode } from "@/components/ArchitectureTopology";
import { ProjectsMatrix, type MatrixItem } from "@/components/ProjectsMatrix";

const BTN = "inline-flex h-10 items-center justify-center rounded-[3px] px-5 font-mono text-xs font-semibold uppercase tracking-[0.07em] transition-all";
const PRIMARY = `${BTN} bg-accent text-accent-ink hover:brightness-110`;
const SECONDARY = `${BTN} border border-line-strong bg-surface text-ink hover:border-link hover:text-link`;
const H2 = "text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold text-ink";

function toTopologyProject(t: Task) {
  return {
    taskId: t.meta.taskId,
    slug: t.meta.slug,
    title: t.meta.title,
    metric: leadMetric(t),
    summary: t.meta.oneLineSummary,
  };
}

export default function Home() {
  const p = getProfile();
  const tasks = getAllTasks();
  const byId = new Map(tasks.map((t) => [t.meta.taskId, t]));
  const pick = (...ids: string[]) => ids.map((id) => byId.get(id)).filter((t): t is Task => Boolean(t)).map(toTopologyProject);

  const [lead, ...restFeatured] = getFeatured(5);
  const personalTasks = tasks.filter((t) => t.meta.organization === "Personal Project");
  const enterpriseCount = tasks.length - personalTasks.length;
  const paragraphs = p.summary.split(/\n\s*\n/);

  const topologyNodes: TopologyNode[] = [
    {
      id: "core",
      label: "Core Platform",
      sublabel: "Spring Boot · JDK 25",
      projects: pick("TASK-022", "TASK-023", "TASK-010", "TASK-016", "TASK-006"),
    },
    {
      id: "mcp",
      label: "MCP & AI Agents",
      sublabel: "Org servers · skills",
      verified: true,
      projects: pick("TASK-020", "TASK-021", "TASK-017", "TASK-019"),
    },
    {
      id: "load",
      label: "Load Framework",
      sublabel: "Gatling · JMeter",
      projects: pick("TASK-024", "TASK-022", "TASK-005"),
    },
    {
      id: "cloud",
      label: "AWS / EKS & IaC",
      sublabel: "CloudFormation · Helm",
      projects: pick("TASK-002", "TASK-015", "TASK-013", "TASK-008", "TASK-026"),
    },
    {
      id: "liquibase",
      label: "Liquibase Kit",
      sublabel: "Oracle · PostgreSQL",
      verified: true,
      projects: pick("TASK-025", "TASK-001", "TASK-003"),
    },
    {
      id: "cartographer",
      label: "Cartographer",
      sublabel: "Playwright guard",
      personal: true,
      verified: true,
      projects: pick("TASK-027"),
    },
    {
      id: "stakewake",
      label: "StakeWake",
      sublabel: "Portfolio co-pilot",
      personal: true,
      verified: true,
      projects: pick("TASK-028"),
    },
    {
      id: "aegis",
      label: "AEGIS",
      sublabel: "Voice AI daemon",
      personal: true,
      projects: pick("TASK-029"),
    },
  ];

  const matrixItems: MatrixItem[] = tasks.map((t) => ({
    taskId: t.meta.taskId,
    slug: t.meta.slug,
    title: t.meta.title,
    discipline: discipline(t),
    summary: t.meta.oneLineSummary,
    tools: t.sections.tools ?? [],
    metric: leadMetric(t),
    isPersonal: t.meta.organization === "Personal Project",
    links: t.meta.links ?? [],
  }));

  const readoutRows = [
    { key: "P95_LATENCY", val: "1.27 s → 0.034 s", tone: "amber" as const, href: "/work/performance-engineering-load-testing/" },
    { key: "LIQUIBASE_RUN", val: "13,347 / 0 FAIL", tone: "verified" as const, href: "/work/liquibase-adoption-kit/" },
    { key: "MCP_CONTEXT", val: "31 → 6 TOOLS (−83%)", tone: "amber" as const, href: "/work/organization-mcp-servers-and-skills/" },
  ];

  return (
    <main className="w-full overflow-x-clip pt-14">
      {/* 1. HERO + INTERACTIVE ARCHITECTURE TOPOLOGY */}
      <section id="topology" aria-label="Overview and system architecture topology" className="px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
            <div>
              <h1 className="text-[clamp(2.35rem,5vw,4.15rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
                Platform, Cloud &amp; AI Systems Engineer
              </h1>
              <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-muted">
                {p.tagline}
              </p>

              {/* 3-row tabular telemetry readout strip */}
              <ul className="mt-7 divide-y divide-line border border-line bg-surface">
                {readoutRows.map((row) => (
                  <li key={row.key}>
                    <Link
                      href={row.href}
                      className="group flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-surface-2"
                    >
                      <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-muted">
                        {row.key}
                      </span>
                      <span className="flex items-center gap-2 font-mono text-xs font-medium tabular sm:text-[0.8rem]">
                        {row.tone === "verified" && (
                          <span className="h-1.5 w-1.5 rounded-full bg-verified" aria-hidden="true" />
                        )}
                        <span className={row.tone === "verified" ? "text-verified" : "text-link"}>
                          {row.val}
                        </span>
                        <span aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink">
                          &rarr;
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#work" className={PRIMARY}>Explore work</a>
                <a href={RESUME_URL} className={SECONDARY}>Download resume</a>
              </div>

              <p className="mt-5 font-mono text-xs text-muted tabular">
                {p.years} yrs · {p.role} · {p.company} · {enterpriseCount} enterprise + {personalTasks.length} personal
              </p>
            </div>

            <div>
              <ArchitectureTopology nodes={topologyNodes} />
            </div>
          </div>

          {/* Quick bottom strip of top 3 measured case studies */}
          {lead && (
            <div className="mt-10 grid gap-3 border-t border-line pt-6 md:grid-cols-3">
              {[lead, ...restFeatured.slice(0, 2)].map((t, idx) => (
                <Link
                  key={t.meta.taskId}
                  href={`/work/${t.meta.slug}/`}
                  className="group flex items-center justify-between gap-3 rounded-[3px] border border-line bg-surface px-4 py-3 transition-colors hover:border-line-strong hover:bg-surface-2"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-muted tabular">
                      0{idx + 1} / {discipline(t)}
                    </span>
                    <span className="mt-0.5 block text-xs font-medium leading-snug text-ink transition-colors group-hover:text-link">
                      {leadMetric(t)}
                    </span>
                  </div>
                  <span aria-hidden="true" className="shrink-0 font-mono text-xs text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-link">
                    &rarr;
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. PERSONAL LAB SHOWCASE (Cartographer, StakeWake, AEGIS) */}
      {personalTasks.length > 0 && (
        <section id="lab" aria-label="Personal Lab shipped projects" className="band bg-surface/40">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className={H2}>Personal Lab</h2>
                <p className="mt-2 max-w-2xl text-muted">
                  Independent tools and applications designed, built, and operated outside client work.
                </p>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-verified tabular">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-verified align-middle" aria-hidden="true" />
                {personalTasks.length} shipped projects
              </span>
            </div>

            <div className="mt-8 grid gap-px border border-line bg-line lg:grid-cols-3">
              {personalTasks.map((t) => {
                const shortName = t.meta.title.split(":")[0];
                return (
                  <article key={t.meta.taskId} className="group flex flex-col bg-bg p-6 transition-colors hover:bg-surface">
                    <div className="flex items-center justify-between gap-2 font-mono text-[0.7rem]">
                      <span className="tabular text-muted">{t.meta.taskId}</span>
                      <span className="uppercase tracking-[0.08em] text-verified">Personal</span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-ink">
                      <Link href={`/work/${t.meta.slug}/`} className="transition-colors hover:text-link">
                        {shortName}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm font-medium text-muted">
                      {t.meta.title.includes(":") ? t.meta.title.split(":").slice(1).join(":").trim() : discipline(t)}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{t.meta.oneLineSummary}</p>

                    <div className="mt-auto pt-6">
                      <div className="mb-4 flex flex-wrap gap-1.5">
                        {(t.sections.tools ?? []).slice(0, 5).map((tool) => (
                          <span
                            key={tool}
                            className="rounded-[2px] border border-line bg-surface px-1.5 py-0.5 font-mono text-[0.66rem] text-muted"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3.5">
                        <Link
                          href={`/work/${t.meta.slug}/`}
                          className="font-mono text-xs font-medium text-link hover:underline"
                        >
                          Case study &rarr;
                        </Link>
                        {t.meta.links && t.meta.links.length > 0 && (
                          <div className="flex items-center gap-3">
                            {t.meta.links.map((l) => (
                              <a
                                key={l.url}
                                href={l.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-[0.7rem] text-muted transition-colors hover:text-ink"
                              >
                                {l.label} ↗
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. SELECTED WORK (FEATURED 5) */}
      <section id="work" aria-label="Selected work" className="band">
        <div className="mx-auto max-w-7xl">
          <h2 className={H2}>Selected work</h2>
          <p className="mt-2 max-w-2xl text-muted">
            AI engineering, performance optimization, and platform automation — each backed by measured outcomes.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-8">
            {lead && (
              <Link
                href={`/work/${lead.meta.slug}/`}
                className="group flex flex-col border border-line-strong bg-surface p-7 transition-colors hover:border-accent md:p-9"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[0.7rem] text-muted">
                  <span className="tabular">{lead.meta.taskId}</span>
                  <span className="uppercase tracking-[0.08em] text-link">Lead result</span>
                </div>
                <p className="mt-6 text-balance text-3xl font-bold leading-[1.08] tracking-tight text-ink tabular md:text-[2.65rem]">
                  {leadMetric(lead)}
                </p>
                <h3 className="mt-5 text-lg font-medium text-ink transition-colors group-hover:text-link">
                  {lead.meta.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{lead.meta.oneLineSummary}</p>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
                  {(lead.sections.tools ?? []).slice(0, 4).map((x) => (
                    <span
                      key={x}
                      className="rounded-[2px] border border-line bg-bg px-2 py-0.5 font-mono text-[0.68rem] text-muted"
                    >
                      {x}
                    </span>
                  ))}
                  <span className="ml-auto font-mono text-xs font-medium text-link">
                    Read case study <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                  </span>
                </div>
              </Link>
            )}

            <ul className="divide-y divide-line border border-line bg-bg">
              {restFeatured.map((t) => (
                <li key={t.meta.taskId}>
                  <Link
                    href={`/work/${t.meta.slug}/`}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-5 transition-colors hover:bg-surface"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[0.68rem] text-muted tabular">
                        {t.meta.taskId} · {discipline(t)}
                      </span>
                      <span className="mt-1 block text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-link">
                        {leadMetric(t)}
                      </span>
                      <span className="mt-1 block truncate text-sm text-muted">{t.meta.title}</span>
                    </div>
                    <span aria-hidden="true" className="font-mono text-sm text-muted transition-all group-hover:translate-x-1 group-hover:text-link">
                      &rarr;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. ALL 29 PROJECTS MATRIX */}
      <section id="projects" aria-label="All projects" className="band bg-surface/40">
        <div className="mx-auto max-w-7xl">
          <h2 className={H2}>All {tasks.length} projects</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Generated directly from repository Markdown task files. Filter by origin, discipline, or tool, or switch between Grid and List.
          </p>
          <div className="mt-8">
            <ProjectsMatrix items={matrixItems} disciplines={getDisciplines().map((d) => d.name)} />
          </div>
        </div>
      </section>

      {/* 5. EXPERIENCE CAPABILITY LEDGER */}
      <section id="experience" aria-label="Experience" className="band">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-2 border-b border-line pb-6 md:flex-row md:items-baseline md:justify-between">
            <h2 className={H2}>Experience</h2>
            <p className="font-mono text-xs text-muted tabular">
              <span className="text-ink">{p.role}</span> · {p.company} · {p.period}
            </p>
          </div>

          <div className="mt-8 grid gap-px border border-line bg-line lg:grid-cols-2">
            {p.groups.map((g) => (
              <div key={g.name} className="bg-bg p-6 md:p-8">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-link">
                  {g.name}
                </h3>
                <ul className="mt-5 divide-y divide-line">
                  {g.items.map((it) => (
                    <li key={it.lead} className="py-3.5 first:pt-0 last:pb-0">
                      <p className="font-semibold text-ink">{it.lead}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{it.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SKILLS & TOOLBOX */}
      <section id="skills" aria-label="Skills" className="band bg-surface/40">
        <div className="mx-auto max-w-7xl">
          <h2 className={H2}>Skills &amp; proof</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Core capabilities paired with where each shows up in production, beside the active technical stack.
          </p>

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
            <ul className="divide-y divide-line border-y border-line">
              {p.core.map((c) => (
                <li key={c.name} className="grid gap-1.5 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                  <h3 className="font-semibold text-ink">{c.name}</h3>
                  <p className="text-sm leading-relaxed text-muted">{c.proof}</p>
                </li>
              ))}
            </ul>

            <dl className="space-y-5">
              {p.skills.map((c) => (
                <div key={c.area} className="border-b border-line pb-4 last:border-b-0">
                  <dt className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">{c.area}</dt>
                  <dd className="mt-2.5 flex flex-wrap gap-1.5">
                    {c.items.map((x) => (
                      <span
                        key={x}
                        className="rounded-[2px] border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-link hover:text-link"
                      >
                        {x}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 7. ABOUT, EDUCATION & LANGUAGES */}
      <section id="about" aria-label="About and education" className="band">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <h2 className={H2}>About</h2>
            <div className="mt-6 max-w-[68ch] space-y-5">
              {paragraphs.map((t, i) => (
                <p key={i} className={i === 0 ? "text-lg leading-relaxed text-ink" : "leading-relaxed text-muted"}>
                  {t}
                </p>
              ))}
            </div>

            <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3">
              {p.focus.map((f) => (
                <div key={f.name} className="bg-surface p-4">
                  <h3 className="text-sm font-semibold text-ink">{f.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{f.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-link">Education</h3>
              <ol className="mt-4 divide-y divide-line border-y border-line">
                {p.education.map((e) => (
                  <li key={e.school} className="py-4">
                    <p className="font-mono text-xs text-muted tabular">{e.period}</p>
                    <p className="mt-1 font-semibold text-ink">{e.degree}</p>
                    <p className="mt-0.5 text-sm text-muted">{e.school}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-link">Languages</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.languages.map((l) => (
                  <li
                    key={l.name}
                    className="rounded-[2px] border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted"
                  >
                    <span className="text-ink">{l.name}</span> · {l.level}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT CLOSE */}
      <section id="contact" aria-label="Contact" className="band bg-surface/50">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
                Let&apos;s build something reliable.
              </h2>
              <p className="mt-4 text-lg text-muted">
                Open to conversations about backend, platform, AI engineering, and DevOps roles.
              </p>
              <a
                href={`mailto:${p.email}`}
                className="mt-6 inline-block break-all font-mono text-xl font-medium text-link hover:underline md:text-2xl"
              >
                {p.email}
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href={RESUME_URL} className={PRIMARY}>Download resume</a>
              {p.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={SECONDARY}>
                  {l.label} ↗
                </a>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>{p.location}</span>
            <span>Every project on this site is generated from a Markdown task file.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
