import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { discipline, getAllTasks, getProfile, getRelated, getTask, leadMetric } from "@/lib/content";
import { Footer } from "@/components/Footer";

export const dynamicParams = false;
export const generateStaticParams = () => getAllTasks().map((t) => ({ slug: t.meta.slug }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const t = getTask((await params).slug);
  if (!t) return {};
  const description = t.meta.oneLineSummary.length > 160 ? `${t.meta.oneLineSummary.slice(0, 157)}...` : t.meta.oneLineSummary;
  return { title: t.meta.title, description, alternates: { canonical: `/work/${t.meta.slug}/` } };
}

const H2 = "text-2xl font-semibold text-ink md:text-[1.75rem]";

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const task = getTask((await params).slug);
  if (!task) notFound();
  const s = task.sections;
  const all = getAllTasks();
  const idx = all.findIndex((t) => t.meta.taskId === task.meta.taskId);
  const prev = all[idx - 1];
  const next = all[idx + 1];
  const related = getRelated(task);
  const isPersonal = task.meta.organization === "Personal Project";
  const metric = leadMetric(task);

  const toc = [
    s.overview && ["overview", "Overview"],
    s.problem && ["problem", "Problem statement"],
    s.objectives && ["objectives", "Objectives"],
    s.approach && ["approach", "Approach & execution"],
    s.tools && ["tools", "Tools & technologies"],
    s.challenges && ["challenges", "Challenges & mitigations"],
    s.outcomes && ["outcomes", "Outcomes & impact"],
    s.skills && ["skills", "Skills demonstrated"],
  ].filter(Boolean) as [string, string][];

  return (
    <>
      <main>
      <article className="px-5 pb-20 pt-24 md:px-8 md:pt-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <Link href="/#projects" className="font-mono text-xs uppercase tracking-[0.06em] text-muted transition-colors hover:text-link">
              &larr; All projects
            </Link>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[0.72rem]">
              <span className="tabular text-muted">{task.meta.taskId}</span>
              <span className="text-line-strong" aria-hidden="true">/</span>
              <span className={isPersonal ? "inline-flex items-center gap-1.5 text-verified" : "text-muted"}>
                {isPersonal && <span className="h-1.5 w-1.5 rounded-full bg-verified" aria-hidden="true" />}
                {isPersonal ? "Personal Lab" : discipline(task)}
              </span>
              {task.meta.confidential && (
                <span className="rounded-[2px] border border-line px-2 py-0.5 text-[0.68rem] uppercase text-muted">
                  Under NDA
                </span>
              )}
            </div>
          </div>

          <header className="mt-10 max-w-4xl">
            <h1 className="text-[clamp(2rem,4.2vw,3.3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
              {task.meta.title}
            </h1>
            <p className="mt-4 font-mono text-xs text-muted">
              Role: <span className="text-ink">{task.meta.role}</span> · Discipline: <span className="text-ink">{task.meta.category}</span>
            </p>

            {task.meta.links && task.meta.links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {task.meta.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center rounded-[3px] border border-line-strong bg-surface px-3 font-mono text-xs text-ink transition-colors hover:border-link hover:text-link"
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </header>

          {/* Lead summary + In short highlights strip */}
          <div className="mt-10 grid gap-px border border-line bg-line lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
            <div className="bg-surface p-6 md:p-8">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-link">Executive summary</p>
              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-ink md:text-[1.05rem]">
                {s.summary ? s.summary.text : task.meta.oneLineSummary}
              </p>
              {metric && (
                <p className="mt-6 border-t border-line pt-4 font-mono text-xs text-verified tabular">
                  Key result: {metric}
                </p>
              )}
            </div>

            {s.highlights && (
              <aside className="bg-bg p-6 md:p-8">
                <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">Resume highlights</h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>

          {/* RFC body with sticky section index */}
          <div className="mt-16 grid gap-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
            <nav aria-label="On this page" className="hidden lg:block">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted">On this page</p>
              <ul className="sticky top-24 mt-4 space-y-2.5 border-l border-line pl-4 text-sm">
                {toc.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} className="text-muted transition-colors hover:text-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-16">
              {s.overview && (
                <section id="overview">
                  <h2 className={H2}>Overview</h2>
                  <div className="prose-case mt-5" dangerouslySetInnerHTML={{ __html: s.overview }} />
                </section>
              )}

              {s.problem && (
                <section id="problem">
                  <h2 className={H2}>Problem statement</h2>
                  <div className="prose-case mt-5" dangerouslySetInnerHTML={{ __html: s.problem }} />
                </section>
              )}

              {s.objectives && (
                <section id="objectives">
                  <h2 className={H2}>Objectives</h2>
                  <ul className="mt-5 max-w-[70ch] space-y-3 text-muted">
                    {s.objectives.map((o) => (
                      <li key={o} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-link" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {s.approach && (
                <section id="approach">
                  <h2 className={H2}>Approach &amp; execution</h2>
                  <div className="prose-case mt-5" dangerouslySetInnerHTML={{ __html: s.approach.html }} />
                </section>
              )}

              {s.tools && (
                <section id="tools">
                  <h2 className={H2}>Tools &amp; technologies</h2>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {s.tools.map((t) => (
                      <li
                        key={t}
                        className="rounded-[2px] border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {s.challenges && (
                <section id="challenges">
                  <h2 className={H2}>Challenges &amp; mitigations</h2>
                  <div className="mt-5 divide-y divide-line border border-line bg-bg">
                    <div className="hidden grid-cols-2 gap-8 bg-surface px-5 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted md:grid">
                      <span>Challenge</span>
                      <span>Mitigation</span>
                    </div>
                    {s.challenges.map((c) => (
                      <div key={c.challenge} className="grid gap-2 px-5 py-4 md:grid-cols-2 md:gap-8">
                        <p className="font-medium text-ink">{c.challenge}</p>
                        <p className="text-sm leading-relaxed text-muted">{c.mitigation}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {s.outcomes && (
                <section id="outcomes">
                  <h2 className={H2}>Outcomes &amp; impact</h2>
                  <div className="mt-5 grid gap-px border border-line bg-line md:grid-cols-2">
                    <div className="bg-bg p-6">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                        What now exists
                      </h3>
                      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                        {s.outcomes.deliverables.map((d) => (
                          <li key={d} className="flex gap-2.5">
                            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-line-strong" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-surface p-6">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-verified">
                        Value delivered
                      </h3>
                      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
                        {s.outcomes.value.map((v) => (
                          <li key={v} className="flex gap-2.5">
                            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-verified" />
                            <span>{v}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              )}

              {s.skills && (
                <section id="skills">
                  <h2 className={H2}>Skills demonstrated</h2>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {s.skills.map((k) => (
                      <li
                        key={k}
                        className="rounded-[2px] border border-line bg-surface px-2.5 py-1 font-mono text-xs text-muted"
                      >
                        {k}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-20 border-t border-line pt-12">
              <h2 className={H2}>Related case studies</h2>
              <div className="mt-6 grid gap-px border border-line bg-line md:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.meta.taskId}
                    href={`/work/${r.meta.slug}/`}
                    className="group bg-bg p-5 transition-colors hover:bg-surface"
                  >
                    <span className="font-mono text-[0.68rem] text-muted tabular">{r.meta.taskId}</span>
                    <span className="mt-2 block font-medium text-ink transition-colors group-hover:text-link">
                      {r.meta.title}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <nav aria-label="Previous and next project" className="mt-14 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/work/${prev.meta.slug}/`}
                className="group rounded-[3px] border border-line bg-surface p-4 transition-colors hover:border-line-strong"
              >
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-muted">&larr; Previous · {prev.meta.taskId}</span>
                <span className="mt-1 block text-sm font-medium text-ink transition-colors group-hover:text-link">{prev.meta.title}</span>
              </Link>
            ) : <span />}
            {next ? (
              <Link
                href={`/work/${next.meta.slug}/`}
                className="group rounded-[3px] border border-line bg-surface p-4 text-left transition-colors hover:border-line-strong sm:text-right"
              >
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-muted">{next.meta.taskId} · Next &rarr;</span>
                <span className="mt-1 block text-sm font-medium text-ink transition-colors group-hover:text-link">{next.meta.title}</span>
              </Link>
            ) : <span />}
          </nav>
        </div>
      </article>
      </main>

      <Footer profile={getProfile()} />
    </>
  );
}
