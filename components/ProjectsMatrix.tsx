"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export interface MatrixItem {
  taskId: string;
  slug: string;
  title: string;
  discipline: string;
  role: string;
  summary: string;
  tools: string[];
  metric: string;
  highlights: string[];
  isPersonal: boolean;
  links: { label: string; url: string }[];
}

export function ProjectsMatrix({
  items,
  disciplines,
}: {
  items: MatrixItem[];
  disciplines: string[];
}) {
  const [origin, setOrigin] = useState<"all" | "enterprise" | "personal">("all");
  const [disciplineFilter, setDisciplineFilter] = useState<string>("");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [drawerItem, setDrawerItem] = useState<MatrixItem | null>(null);

  const enterpriseCount = items.filter((i) => !i.isPersonal).length;
  const personalCount = items.filter((i) => i.isPersonal).length;

  useEffect(() => {
    if (!drawerItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerItem]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (origin === "enterprise" && item.isPersonal) return false;
      if (origin === "personal" && !item.isPersonal) return false;
      if (disciplineFilter && item.discipline !== disciplineFilter) return false;
      if (q) {
        const hay = `${item.taskId} ${item.title} ${item.discipline} ${item.summary} ${item.tools.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, origin, disciplineFilter, query]);

  const pillClass = (on: boolean) =>
    `inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors ${
      on
        ? "border-accent bg-accent text-accent-ink"
        : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink"
    }`;

  return (
    <div>
      {/* Unified filter pills bar — mirrors the bottom strip of the Bento Workbench comp */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
          <button
            type="button"
            onClick={() => {
              setOrigin("all");
              setDisciplineFilter("");
            }}
            aria-pressed={origin === "all" && !disciplineFilter}
            className={pillClass(origin === "all" && !disciplineFilter)}
          >
            All ({items.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setOrigin(origin === "enterprise" ? "all" : "enterprise");
              setDisciplineFilter("");
            }}
            aria-pressed={origin === "enterprise"}
            className={pillClass(origin === "enterprise")}
          >
            Enterprise ({enterpriseCount})
          </button>
          <button
            type="button"
            onClick={() => {
              setOrigin(origin === "personal" ? "all" : "personal");
              setDisciplineFilter("");
            }}
            aria-pressed={origin === "personal"}
            className={pillClass(origin === "personal")}
          >
            Personal ({personalCount})
          </button>
          <span className="mx-1 hidden h-4 w-px bg-line sm:inline-block" aria-hidden="true" />
          {disciplines.map((d) => {
            const on = disciplineFilter === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDisciplineFilter(on ? "" : d);
                  setOrigin("all");
                }}
                aria-pressed={on}
                className={pillClass(on)}
              >
                {d}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <label className="relative flex-1 sm:w-52 sm:flex-initial">
            <span className="sr-only">Filter projects by keyword or tool</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by tool, title..."
              className="h-8 w-full rounded-full border border-line bg-surface px-3.5 text-xs text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </label>
          <div className="flex rounded-full border border-line bg-surface p-0.5" role="group" aria-label="View mode">
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                view === "grid" ? "bg-surface-2 text-ink" : "text-muted hover:text-ink"
              }`}
            >
              Grid
            </button>
            <button
              type="button"
              onClick={() => setView("table")}
              aria-pressed={view === "table"}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                view === "table" ? "bg-surface-2 text-ink" : "text-muted hover:text-ink"
              }`}
            >
              Table
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-muted">
        <span aria-live="polite" className="tabular font-mono">
          Showing {shown.length} of {items.length} projects
        </span>
        <span className="hidden sm:inline">Click &ldquo;Quick view&rdquo; to preview without leaving the workbench</span>
      </div>

      {/* Empty state */}
      {shown.length === 0 && (
        <div className="bento-tile mt-4 p-10 text-center">
          <p className="text-sm font-medium text-ink">No matching projects found</p>
          <p className="mt-1 text-xs text-muted">Try clearing your search or switching back to all projects.</p>
          <button
            type="button"
            onClick={() => {
              setOrigin("all");
              setDisciplineFilter("");
              setQuery("");
            }}
            className="mt-4 inline-flex h-8 items-center rounded-full bg-accent px-4 text-xs font-medium text-accent-ink hover:brightness-110"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Bento Grid view */}
      {shown.length > 0 && view === "grid" && (
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => (
            <article key={item.taskId} className="bento-tile bento-tile-link flex flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.7rem] text-muted tabular">{item.taskId}</span>
                {item.isPersonal ? (
                  <span className="rounded-full border border-verified-line bg-verified-soft px-2.5 py-0.5 text-[0.68rem] font-medium text-verified">
                    Personal
                  </span>
                ) : (
                  <span className="truncate rounded-full bg-surface-2 px-2.5 py-0.5 text-[0.68rem] font-medium text-muted">
                    {item.discipline}
                  </span>
                )}
              </div>

              <h3 className="mt-3 text-[1.02rem] font-semibold leading-snug text-ink">
                <Link href={`/work/${item.slug}/`} className="transition-colors hover:text-link">
                  {item.title}
                </Link>
              </h3>

              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{item.summary}</p>

              <div className="mt-auto pt-4">
                {item.tools.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {item.tools.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-[6px] border border-line bg-bg px-2 py-0.5 font-mono text-[0.66rem] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 border-t border-line pt-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setDrawerItem(item)}
                      className="text-xs font-medium text-link transition-colors hover:underline"
                    >
                      Quick view
                    </button>
                    <Link
                      href={`/work/${item.slug}/`}
                      className="text-xs font-medium text-muted transition-colors hover:text-ink"
                    >
                      Case study →
                    </Link>
                  </div>
                  {item.links.length > 0 && (
                    <a
                      href={item.links[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-muted transition-colors hover:text-ink"
                    >
                      {item.links[0].label} ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Compact Table view */}
      {shown.length > 0 && view === "table" && (
        <div className="bento-tile mt-4 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-bg text-xs font-medium text-muted">
                  <th className="px-4 py-3 font-mono text-[0.7rem] font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Project</th>
                  <th className="hidden px-4 py-3 font-medium md:table-cell">Category</th>
                  <th className="hidden px-4 py-3 font-medium lg:table-cell">Stack</th>
                  <th className="px-4 py-3 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {shown.map((item) => (
                  <tr
                    key={item.taskId}
                    onClick={() => setDrawerItem(item)}
                    className="cursor-pointer transition-colors hover:bg-surface-2/60"
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-muted tabular">
                      {item.taskId}
                    </td>
                    <td className="min-w-[14rem] px-4 py-3">
                      <span className="block font-medium text-ink">{item.title}</span>
                      <span className="mt-0.5 block max-w-xl truncate text-xs text-muted">{item.summary}</span>
                    </td>
                    <td className="hidden whitespace-nowrap px-4 py-3 md:table-cell">
                      {item.isPersonal ? (
                        <span className="rounded-full border border-verified-line bg-verified-soft px-2.5 py-0.5 text-[0.68rem] font-medium text-verified">
                          Personal
                        </span>
                      ) : (
                        <span className="text-xs text-muted">{item.discipline}</span>
                      )}
                    </td>
                    <td className="hidden px-4 py-3 lg:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {item.tools.slice(0, 3).map((t) => (
                          <span key={t} className="rounded-[5px] bg-surface-2 px-1.5 py-0.5 font-mono text-[0.66rem] text-muted">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <Link href={`/work/${item.slug}/`} className="text-xs font-medium text-link hover:underline">
                        Open →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Slide-over Quick-Read Drawer */}
      {drawerItem && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={drawerItem.title}>
          <div
            className="absolute inset-0 bg-black/35 backdrop-blur-[2px]"
            onClick={() => setDrawerItem(null)}
            aria-hidden="true"
          />
          <aside className="drawer-panel relative flex h-full w-full max-w-lg flex-col border-l border-line bg-surface shadow-[0_0_64px_rgb(16_24_40/0.2)]">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-muted tabular">{drawerItem.taskId}</span>
                {drawerItem.isPersonal && (
                  <span className="rounded-full border border-verified-line bg-verified-soft px-2 py-0.5 text-[0.68rem] font-medium text-verified">
                    Personal
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setDrawerItem(null)}
                aria-label="Close quick view"
                className="grid h-8 w-8 place-items-center rounded-[8px] border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <p className="text-xs font-medium text-muted">
                {drawerItem.discipline} · {drawerItem.role}
              </p>
              <h3 className="mt-2 text-xl font-bold leading-snug text-ink">{drawerItem.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">{drawerItem.summary}</p>

              {drawerItem.metric && (
                <div className="mt-5 rounded-[10px] border border-verified-line bg-verified-soft px-4 py-3">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-verified">Key outcome</p>
                  <p className="mt-1 text-sm font-medium text-ink">{drawerItem.metric}</p>
                </div>
              )}

              {drawerItem.highlights.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">Resume highlights</h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink">
                    {drawerItem.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {drawerItem.tools.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">Tools &amp; technologies</h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {drawerItem.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-[6px] border border-line bg-bg px-2.5 py-1 font-mono text-[0.72rem] text-ink"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 border-t border-line bg-bg px-6 py-4">
              <Link
                href={`/work/${drawerItem.slug}/`}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-[10px] bg-accent px-4 text-sm font-medium text-accent-ink transition-all hover:brightness-110"
              >
                Open full case study →
              </Link>
              {drawerItem.links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-[10px] border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-2"
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
