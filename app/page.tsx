import Link from "next/link";
import {
  discipline,
  getPersonalProjects,
  getProfile,
  getWorkAssignments,
  getWorkDisciplines,
  leadMetric,
  type Task,
} from "@/lib/content";
import { BASE_PATH, CV_URL } from "@/lib/site";
import { PersonalProjectsGrid, ProjectsMatrix, type ShowcaseItem } from "@/components/ProjectsMatrix";

const LAB_SUBTITLES: Record<string, string> = {
  "TASK-027": "Playwright UI regression guard · Public",
  "TASK-028": "Equity co-pilot on Vercel · Live App",
  "TASK-029": "Local voice AI daemon · Personal",
};

function toShowcaseItem(t: Task): ShowcaseItem {
  return {
    id: t.meta.taskId,
    slug: t.meta.slug,
    title: t.meta.title,
    discipline: discipline(t),
    role: t.meta.role,
    summary: t.meta.oneLineSummary,
    tools: t.sections.tools ?? [],
    metric: leadMetric(t),
    highlights: t.sections.highlights ?? [],
    isPersonal: t.meta.organization === "Personal Project",
    cover: t.meta.cover,
    links: t.meta.links ?? [],
  };
}

export default function Home() {
  const p = getProfile();
  const personalTasks = getPersonalProjects();
  const workTasks = getWorkAssignments();
  const workDisciplines = getWorkDisciplines().map((d) => d.name);
  const paragraphs = p.summary.split(/\n\s*\n/);

  return (
    <main className="mx-auto max-w-[78rem] px-4 pb-20 pt-6 sm:px-6 sm:pt-8">
      {/* ABOVE-THE-FOLD LIVING BENTO GRID */}
      <section id="overview" aria-label="Portfolio overview" className="grid gap-4 lg:grid-cols-3">
        {/* Row 1 Left: 2-column Hero tile */}
        <div className="bento-tile flex flex-col justify-center p-7 sm:p-8 lg:col-span-2">
          <h1 className="text-[clamp(1.75rem,3.1vw,2.4rem)] font-bold leading-[1.15] tracking-[-0.03em] text-ink">
            {p.name} — AI-First Platform &amp; DevOps Engineer
          </h1>
          <p className="mt-3 text-[0.98rem] text-muted">
            Spring Boot frameworks · AWS / EKS · MCP automation · {p.years} yrs, FinTech
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#work-assignments"
              className="inline-flex h-10 items-center gap-2 rounded-[9px] bg-accent px-5 text-sm font-medium text-accent-ink transition-all hover:brightness-110"
            >
              Browse Work <span aria-hidden="true">→</span>
            </a>
            <a
              href="#personal-projects"
              className="inline-flex h-10 items-center gap-2 rounded-[9px] border border-line-strong bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-2"
            >
              Personal Projects
            </a>
            <a
              href="#contact"
              className="inline-flex h-10 items-center gap-2 rounded-[9px] border border-line bg-bg px-4 text-sm font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Row 1 Right: Performance Impact bar card */}
        <Link
          href="/work/performance-engineering-load-testing/"
          className="bento-tile bento-tile-link group flex flex-col justify-between p-6"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.06em] text-muted">
              Performance Impact
            </span>
            <span className="rounded-full border border-verified-line bg-verified-soft px-2.5 py-0.5 text-[0.7rem] font-medium text-verified">
              0 errors
            </span>
          </div>

          <div className="mt-4">
            <p className="text-[clamp(2.4rem,3.6vw,3rem)] font-bold leading-none tracking-[-0.035em] text-ink tabular">
              97%↓
            </p>
            <div className="mt-4 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="h-3 flex-1 rounded-[4px] bg-bar-track/75" aria-hidden="true" />
                <span className="w-14 text-right font-mono text-[0.72rem] text-muted tabular">1.27 s</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="h-3 w-2.5 rounded-[4px] bg-accent" aria-hidden="true" />
                <span className="font-mono text-[0.72rem] font-medium text-link tabular">0.034 s</span>
              </div>
            </div>
            <p className="mt-3 text-xs text-muted tabular">p95 @ 200 users · same hardware</p>
          </div>
        </Link>

        {/* Row 2 Tile 1: Liquibase Kit */}
        <Link
          href="/work/liquibase-adoption-kit/"
          className="bento-tile bento-tile-link flex flex-col justify-between p-6"
        >
          <div className="flex items-center gap-2 text-muted">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <ellipse cx="12" cy="5.5" rx="8" ry="2.8" />
              <path d="M4 5.5v13c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8v-13" />
              <path d="M4 12c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8" />
            </svg>
            <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.06em]">
              Liquibase Kit
            </span>
          </div>

          <div className="mt-4">
            <p className="text-[clamp(2.2rem,3.4vw,2.85rem)] font-bold leading-none tracking-[-0.035em] text-ink tabular">
              13,347
            </p>
            <p className="mt-2 text-sm text-muted">Oracle changesets converted</p>
          </div>

          <span className="mt-4 inline-flex w-fit rounded-full border border-verified-line bg-verified-soft px-3 py-1 text-xs font-medium text-verified tabular">
            0 failures · ~6h agent time
          </span>
        </Link>

        {/* Row 2 Tile 2: Org MCP Servers */}
        <Link
          href="/work/organization-mcp-servers-and-skills/"
          className="bento-tile bento-tile-link flex flex-col justify-between p-6"
        >
          <div className="flex items-center gap-2 text-muted">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <rect x="3" y="4" width="18" height="6" rx="1.5" />
              <rect x="3" y="14" width="18" height="6" rx="1.5" />
              <circle cx="7" cy="7" r="0.8" fill="currentColor" />
              <circle cx="7" cy="17" r="0.8" fill="currentColor" />
            </svg>
            <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.06em]">
              Org MCP Servers
            </span>
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-5 flex-1 rounded-[5px] bg-bar-track/75" aria-hidden="true" />
              <span className="w-16 font-mono text-xs text-muted tabular">31 tools</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-5 w-[19%] min-w-[2.5rem] rounded-[5px] bg-accent" aria-hidden="true" />
              <span className="font-mono text-xs font-medium text-link tabular">6 tools</span>
            </div>
          </div>

          <p className="mt-5 text-sm font-semibold text-ink tabular">83% context reduction</p>
        </Link>

        {/* Row 2 Tile 3: AWS IaC Platform */}
        <Link
          href="/work/cloud-infrastructure-as-code-automation/"
          className="bento-tile bento-tile-link flex flex-col justify-between p-6"
        >
          <div className="flex items-center gap-2 text-muted">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7.1 8.8 3.8 3.8 0 0 0 7 18Z" />
            </svg>
            <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.06em]">
              AWS IaC Platform
            </span>
          </div>

          <div className="mt-4">
            <p className="text-[clamp(2.2rem,3.4vw,2.85rem)] font-bold leading-none tracking-[-0.035em] text-ink tabular">
              40–60%
            </p>
            <p className="mt-2 text-sm text-muted">Faster environment creation via CloudFormation</p>
          </div>

          <span className="mt-4 inline-flex w-fit rounded-[6px] border border-line bg-bg px-2.5 py-1 font-mono text-[0.7rem] text-muted">
            EKS / CloudFormation
          </span>
        </Link>

        {/* Row 3: Personal Projects quick launchpad */}
        {personalTasks.map((t) => {
          const shortName = t.meta.title.split(":")[0];
          const sub = LAB_SUBTITLES[t.meta.taskId] ?? discipline(t);
          return (
            <Link
              key={t.meta.taskId}
              href={`/work/${t.meta.slug}/`}
              className="bento-tile bento-tile-link group flex items-center gap-4 px-5 py-4"
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[10px] border border-line bg-bg">
                {t.meta.cover && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={`${BASE_PATH}${t.meta.cover}`} alt="" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink transition-colors group-hover:text-link">{shortName}</p>
                <p className="truncate text-xs text-muted">{sub}</p>
              </div>
              <span aria-hidden="true" className="shrink-0 text-sm text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-link">
                ↗
              </span>
            </Link>
          );
        })}
      </section>

      {/* SECTION 1: PERSONAL PROJECTS */}
      <section id="personal-projects" aria-label="Personal projects" className="mt-16 scroll-mt-20">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-bold text-ink">Personal Projects</h2>
            <p className="mt-1 text-sm text-muted">
              Independent developer tools and applications designed, built, and shipped end to end.
            </p>
          </div>
          <span className="font-mono text-xs text-verified tabular">{personalTasks.length} shipped</span>
        </div>
        <PersonalProjectsGrid items={personalTasks.map(toShowcaseItem)} />
      </section>

      {/* SECTION 2: WORK ASSIGNMENTS (ordered by impact & importance, zero TASK-NNN shown) */}
      <section id="work-assignments" aria-label="Work assignments" className="mt-20 scroll-mt-20">
        <div className="mb-5 flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-bold text-ink">Work Assignments</h2>
            <p className="mt-1 text-sm text-muted">
              Enterprise FinTech platform, AI automation, performance, and DevOps deliverables — led by highest impact.
            </p>
          </div>
          <span className="font-mono text-xs text-muted tabular">{workTasks.length} case studies</span>
        </div>
        <ProjectsMatrix items={workTasks.map(toShowcaseItem)} disciplines={workDisciplines} />
      </section>

      {/* EXPERIENCE (2x2 Bento Capability Tiles) */}
      <section id="experience" aria-label="Experience" className="mt-20 scroll-mt-20">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-bold text-ink">Experience</h2>
          <p className="font-mono text-xs text-muted tabular">
            <span className="font-medium text-ink">{p.role}</span> · {p.company} · {p.period}
          </p>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {p.groups.map((g) => (
            <div key={g.name} className="bento-tile p-6 sm:p-7">
              <h3 className="text-sm font-semibold text-link">{g.name}</h3>
              <ul className="mt-4 divide-y divide-line">
                {g.items.map((it) => (
                  <li key={it.lead} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-sm font-semibold text-ink">{it.lead}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{it.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS & PROOF */}
      <section id="skills" aria-label="Skills and proof" className="mt-20 scroll-mt-20">
        <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-bold text-ink">Skills &amp; proof</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Core engineering strengths tied directly to measured delivery, beside the active stack.
        </p>

        <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <ul className="bento-tile divide-y divide-line px-6 py-2">
            {p.core.map((c) => (
              <li key={c.name} className="grid gap-1 py-3.5 sm:grid-cols-[13.5rem_1fr] sm:gap-5">
                <span className="text-sm font-semibold text-ink">{c.name}</span>
                <span className="text-sm leading-relaxed text-muted">{c.proof}</span>
              </li>
            ))}
          </ul>

          <dl className="bento-tile space-y-4 p-6">
            {p.skills.map((c) => (
              <div key={c.area} className="border-b border-line pb-3.5 last:border-b-0 last:pb-0">
                <dt className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.06em] text-muted">
                  {c.area}
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {c.items.map((x) => (
                    <span
                      key={x}
                      className="rounded-[6px] border border-line bg-bg px-2.5 py-0.5 font-mono text-[0.72rem] text-ink"
                    >
                      {x}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ABOUT, ACHIEVEMENTS, EDUCATION & LANGUAGES */}
      <section id="about" aria-label="About and education" className="mt-20 grid gap-4 scroll-mt-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="bento-tile p-6 sm:p-8">
          <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-bold text-ink">About</h2>
          <div className="mt-4 max-w-[66ch] space-y-4 text-sm leading-relaxed">
            {paragraphs.map((t, i) => (
              <p key={i} className={i === 0 ? "text-base text-ink" : "text-muted"}>
                {t}
              </p>
            ))}
          </div>
          <div className="mt-6 grid gap-3 border-t border-line pt-5 sm:grid-cols-3">
            {p.focus.map((f) => (
              <div key={f.name}>
                <h3 className="text-xs font-semibold text-ink">{f.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {p.achievements && p.achievements.length > 0 && (
            <div className="bento-tile border-verified-line bg-verified-soft/35 p-6">
              <h2 className="text-sm font-semibold text-verified">Achievements &amp; Recognition</h2>
              <ul className="mt-4 divide-y divide-verified-line/70">
                {p.achievements.map((a) => (
                  <li key={`${a.title}-${a.period}`} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-ink">{a.title}</p>
                      <span className="font-mono text-[0.68rem] text-verified tabular">{a.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-muted">{a.issuer}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink/90">{a.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bento-tile flex-1 p-6">
            <h2 className="text-sm font-semibold text-link">Education</h2>
            <ol className="mt-4 divide-y divide-line">
              {p.education.map((e) => (
                <li key={e.school} className="py-3 first:pt-0 last:pb-0">
                  <p className="font-mono text-[0.7rem] text-muted tabular">{e.period}</p>
                  <p className="mt-0.5 text-sm font-semibold text-ink">{e.degree}</p>
                  <p className="text-xs text-muted">{e.school}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="bento-tile p-6">
            <h2 className="text-sm font-semibold text-link">Languages</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.languages.map((l) => (
                <li key={l.name} className="rounded-full border border-line bg-bg px-3 py-1 text-xs text-muted">
                  <span className="font-medium text-ink">{l.name}</span> · {l.level}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CONTACT CLOSE (Bottom button downloads the 2-page CV PDF!) */}
      <section id="contact" aria-label="Contact" className="mt-16 scroll-mt-20">
        <div className="bento-tile flex flex-col gap-6 p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-bold text-ink">
              Let&apos;s build something reliable.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Open to backend, platform, AI engineering, and DevOps conversations · {p.location}.
            </p>
            <a href={`mailto:${p.email}`} className="mt-4 inline-block font-mono text-base font-medium text-link hover:underline">
              {p.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-[9px] bg-accent px-5 text-sm font-medium text-accent-ink transition-all hover:brightness-110"
            >
              Download CV ↗
            </a>
            {p.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center rounded-[9px] border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-2"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
