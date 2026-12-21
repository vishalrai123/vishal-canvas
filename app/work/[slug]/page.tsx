import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { discipline, getAllTasks, getOrderedTasks, getProfile, getRelated, getTask, leadMetric } from "@/lib/content";
import { Footer } from "@/components/Footer";
import { ProjectGallery } from "@/components/ProjectGallery";

export const dynamicParams = false;
export const generateStaticParams = () => getAllTasks().map((t) => ({ slug: t.meta.slug }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const t = getTask((await params).slug);
  if (!t) return {};
  const description = t.meta.oneLineSummary.length > 160 ? `${t.meta.oneLineSummary.slice(0, 157)}...` : t.meta.oneLineSummary;
  return { title: t.meta.title, description, alternates: { canonical: `/work/${t.meta.slug}/` } };
}

const H2 = "text-xl font-bold text-ink sm:text-2xl";

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const task = getTask((await params).slug);
  if (!task) notFound();
  const s = task.sections;
  const all = getOrderedTasks();
  const idx = all.findIndex((t) => t.meta.taskId === task.meta.taskId);
  const prev = all[idx - 1];
  const next = all[idx + 1];
  const related = getRelated(task);
  const isPersonal = task.meta.organization === "Personal Project";
  const metric = leadMetric(task);
  const backHref = isPersonal ? "/#personal-projects" : "/#work-assignments";
  const backLabel = isPersonal ? "← Personal Projects" : "← Work Assignments";

  const toc = [
    task.meta.gallery.length > 0 && ["visuals", "Visuals"],
    s.overview && ["overview", "Overview"],
    s.problem && ["problem", "Problem"],
    s.objectives && ["objectives", "Objectives"],
    s.approach && ["approach", "Approach"],
    s.tools && ["tools", "Tools"],
    s.challenges && ["challenges", "Challenges"],
    s.outcomes && ["outcomes", "Outcomes"],
    s.skills && ["skills", "Skills"],
  ].filter(Boolean) as [string, string][];

  return (
    <>
      <main className="mx-auto max-w-[78rem] px-4 pb-20 pt-8 sm:px-6 sm:pt-10">
        <article>
          {/* Breadcrumb & metadata chips (zero TASK-NNN shown!) */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={backHref}
              className="inline-flex h-8 items-center rounded-full border border-line bg-surface px-3.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              {backLabel}
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              {isPersonal ? (
                <span className="rounded-full border border-verified-line bg-verified-soft px-3 py-1 text-xs font-medium text-verified">
                  Personal Project
                </span>
              ) : (
                <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-muted">
                  Work Assignment · {discipline(task)}
                </span>
              )}
              {task.meta.confidential && (
                <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
                  Under NDA
                </span>
              )}
            </div>
          </div>

          {/* Header tile */}
          <header className="bento-tile mt-6 p-7 sm:p-9">
            <h1 className="max-w-4xl text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
              {task.meta.title}
            </h1>
            <p className="mt-3 text-sm text-muted">
              Role: <span className="font-medium text-ink">{task.meta.role}</span> · {task.meta.category}
            </p>
            <p className="mt-5 max-w-[68ch] text-base leading-relaxed text-ink">
              {s.summary ? s.summary.text : task.meta.oneLineSummary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {metric && (
                <span className="rounded-full border border-verified-line bg-verified-soft px-3.5 py-1 text-xs font-medium text-verified">
                  {metric}
                </span>
              )}
              {task.meta.links?.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center rounded-full border border-line-strong bg-bg px-3.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-link"
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          </header>

          {/* Body + sticky right outline (docs style) */}
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_13rem]">
            <div className="space-y-6">
              {s.highlights && (
                <aside className="bento-tile p-6 sm:p-7">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-link">Resume highlights</h2>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink">
                    {s.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}

              {task.meta.gallery.length > 0 && <ProjectGallery items={task.meta.gallery} />}

              {s.overview && (
                <section id="overview" className="bento-tile scroll-mt-20 p-6 sm:p-7">
                  <h2 className={H2}>Overview</h2>
                  <div className="prose-case mt-4" dangerouslySetInnerHTML={{ __html: s.overview }} />
                </section>
              )}

              {s.problem && (
                <section id="problem" className="bento-tile scroll-mt-20 p-6 sm:p-7">
                  <h2 className={H2}>Problem statement</h2>
                  <div className="prose-case mt-4" dangerouslySetInnerHTML={{ __html: s.problem }} />
                </section>
              )}

              {s.objectives && (
                <section id="objectives" className="bento-tile scroll-mt-20 p-6 sm:p-7">
                  <h2 className={H2}>Objectives</h2>
                  <ul className="mt-4 max-w-[70ch] space-y-2.5 text-sm leading-relaxed text-muted">
                    {s.objectives.map((o) => (
                      <li key={o} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {s.approach && (
                <section id="approach" className="bento-tile scroll-mt-20 p-6 sm:p-7">
                  <h2 className={H2}>Approach &amp; execution</h2>
                  <div className="prose-case mt-4" dangerouslySetInnerHTML={{ __html: s.approach.html }} />
                </section>
              )}

              {s.tools && (
                <section id="tools" className="bento-tile scroll-mt-20 p-6 sm:p-7">
                  <h2 className={H2}>Tools &amp; technologies</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.tools.map((t) => (
                      <li
                        key={t}
                        className="rounded-[7px] border border-line bg-bg px-3 py-1 font-mono text-xs text-ink"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {s.challenges && (
                <section id="challenges" className="bento-tile scroll-mt-20 overflow-hidden">
                  <div className="border-b border-line px-6 py-5 sm:px-7">
                    <h2 className={H2}>Challenges &amp; mitigations</h2>
                  </div>
                  <div className="divide-y divide-line">
                    {s.challenges.map((c) => (
                      <div key={c.challenge} className="grid gap-2 px-6 py-4 sm:px-7 md:grid-cols-2 md:gap-8">
                        <p className="text-sm font-semibold text-ink">{c.challenge}</p>
                        <p className="text-sm leading-relaxed text-muted">{c.mitigation}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {s.outcomes && (
                <section id="outcomes" className="grid scroll-mt-20 gap-4 md:grid-cols-2">
                  <div className="bento-tile p-6">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">What now exists</h2>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                      {s.outcomes.deliverables.map((d) => (
                        <li key={d} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bar-track" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bento-tile border-verified-line bg-verified-soft/40 p-6">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-verified">Value delivered</h2>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink">
                      {s.outcomes.value.map((v) => (
                        <li key={v} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-verified" aria-hidden="true" />
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}

              {s.skills && (
                <section id="skills" className="bento-tile scroll-mt-20 p-6 sm:p-7">
                  <h2 className={H2}>Skills demonstrated</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.skills.map((k) => (
                      <li key={k} className="rounded-full border border-line bg-bg px-3 py-1 text-xs font-medium text-muted">
                        {k}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-20 space-y-1">
                <p className="mb-3 px-2 text-xs font-semibold text-ink">On this page</p>
                {toc.map(([id, label]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="block rounded-[7px] px-2 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </nav>
          </div>

          {related.length > 0 && (
            <section className="mt-14">
              <h2 className="text-lg font-bold text-ink">Related work</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {related.map((r) => (
                  <Link key={r.meta.taskId} href={`/work/${r.meta.slug}/`} className="bento-tile bento-tile-link p-5">
                    <span className="text-xs font-medium text-muted">
                      {r.meta.organization === "Personal Project" ? "Personal Project" : discipline(r)}
                    </span>
                    <span className="mt-2 block text-sm font-semibold text-ink">{r.meta.title}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <nav aria-label="Previous and next project" className="mt-10 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link href={`/work/${prev.meta.slug}/`} className="bento-tile bento-tile-link p-5">
                <span className="text-xs font-medium text-muted">← Previous</span>
                <span className="mt-1 block text-sm font-semibold text-ink">{prev.meta.title}</span>
              </Link>
            ) : <span />}
            {next ? (
              <Link href={`/work/${next.meta.slug}/`} className="bento-tile bento-tile-link p-5 sm:text-right">
                <span className="text-xs font-medium text-muted">Next →</span>
                <span className="mt-1 block text-sm font-semibold text-ink">{next.meta.title}</span>
              </Link>
            ) : <span />}
          </nav>
        </article>
      </main>

      <Footer profile={getProfile()} />
    </>
  );
}
