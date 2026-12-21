"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export interface MatrixItem {
  taskId: string;
  slug: string;
  title: string;
  discipline: string;
  summary: string;
  tools: string[];
  metric: string;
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
  const [view, setView] = useState<"grid" | "list">("grid");

  const enterpriseCount = items.filter((i) => !i.isPersonal).length;
  const personalCount = items.filter((i) => i.isPersonal).length;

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

  const tabClass = (on: boolean, personal = false) =>
    `inline-flex h-8 items-center gap-1.5 rounded-[3px] border px-3 font-mono text-[0.72rem] uppercase tracking-[0.06em] transition-colors ${
      on
        ? personal
          ? "border-verified bg-verified-soft text-verified"
          : "border-accent bg-accent-soft text-link"
        : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink"
    }`;

  return (
    <div>
      {/* Control bar */}
      <div className="flex flex-col gap-4 border border-line bg-surface p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by origin">
          <button type="button" onClick={() => setOrigin("all")} aria-pressed={origin === "all"} className={tabClass(origin === "all")}>
            All <span className="tabular opacity-80">[{items.length}]</span>
          </button>
          <button type="button" onClick={() => setOrigin("enterprise")} aria-pressed={origin === "enterprise"} className={tabClass(origin === "enterprise")}>
            Enterprise <span className="tabular opacity-80">[{enterpriseCount}]</span>
          </button>
          <button type="button" onClick={() => setOrigin("personal")} aria-pressed={origin === "personal"} className={tabClass(origin === "personal", true)}>
            <span className="h-1.5 w-1.5 rounded-full bg-verified" aria-hidden="true" />
            Personal Lab <span className="tabular opacity-80">[{personalCount}]</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="relative flex-1 sm:w-64 sm:flex-initial">
            <span className="sr-only">Filter projects by keyword or tool</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter title, tool, ID..."
              className="h-8 w-full rounded-[3px] border border-line bg-bg px-3 font-mono text-xs text-ink placeholder:text-muted focus:border-link focus:outline-none"
            />
          </label>
          <div className="flex rounded-[3px] border border-line bg-bg p-0.5" role="group" aria-label="Display layout">
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
              className={`rounded-[2px] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.06em] transition-colors ${
                view === "grid" ? "bg-surface-2 text-ink" : "text-muted hover:text-ink"
              }`}
            >
              Grid
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              aria-pressed={view === "list"}
              className={`rounded-[2px] px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.06em] transition-colors ${
                view === "list" ? "bg-surface-2 text-ink" : "text-muted hover:text-ink"
              }`}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {/* Discipline chips */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by discipline">
        <button
          type="button"
          onClick={() => setDisciplineFilter("")}
          aria-pressed={!disciplineFilter}
          className={`rounded-[2px] border px-2.5 py-1 font-mono text-[0.68rem] transition-colors ${
            !disciplineFilter
              ? "border-line-strong bg-surface-2 text-ink"
              : "border-transparent text-muted hover:border-line hover:text-ink"
          }`}
        >
          All disciplines
        </button>
        {disciplines.map((d) => {
          const on = disciplineFilter === d;
          return (
            <button
              key={d}
              type="button"
              onClick={() => setDisciplineFilter(on ? "" : d)}
              aria-pressed={on}
              className={`rounded-[2px] border px-2.5 py-1 font-mono text-[0.68rem] transition-colors ${
                on
                  ? "border-accent bg-accent-soft text-link"
                  : "border-transparent text-muted hover:border-line hover:text-ink"
              }`}
            >
              {d}
            </button>
          );
        })}
        <span className="ml-auto font-mono text-[0.68rem] tabular text-muted" aria-live="polite">
          {shown.length} / {items.length} shown
        </span>
      </div>

      {/* Empty state */}
      {shown.length === 0 && (
        <div className="mt-6 border border-line bg-surface p-10 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">No matching projects</p>
          <button
            type="button"
            onClick={() => {
              setOrigin("all");
              setDisciplineFilter("");
              setQuery("");
            }}
            className="mt-4 inline-flex h-8 items-center rounded-[3px] border border-line-strong bg-surface-2 px-3 font-mono text-xs text-ink hover:border-accent"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Grid view — hairline-joined cells (no nested shadow boxes) */}
      {shown.length > 0 && view === "grid" && (
        <div className="mt-6 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => (
            <article key={item.taskId} className="group flex flex-col bg-bg p-5 transition-colors hover:bg-surface">
              <div className="flex items-center justify-between gap-2 font-mono text-[0.68rem]">
                <span className="tabular text-muted">{item.taskId}</span>
                {item.isPersonal ? (
                  <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.08em] text-verified">
                    <span className="h-1.5 w-1.5 rounded-full bg-verified" aria-hidden="true" />
                    Personal
                  </span>
                ) : (
                  <span className="truncate uppercase tracking-[0.06em] text-muted">{item.discipline}</span>
                )}
              </div>

              <h3 className="mt-3 text-[1.02rem] font-semibold leading-snug text-ink">
                <Link href={`/work/${item.slug}/`} className="transition-colors hover:text-link focus-visible:underline">
                  {item.title}
                </Link>
              </h3>

              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">{item.summary}</p>

              <div className="mt-auto pt-5">
                {item.tools.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-1">
                    {item.tools.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-[2px] border border-line bg-surface px-1.5 py-0.5 font-mono text-[0.65rem] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 border-t border-line pt-3">
                  <Link
                    href={`/work/${item.slug}/`}
                    className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] font-medium text-link transition-colors hover:underline"
                  >
                    Read case study <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
                  </Link>
                  {item.links.length > 0 && (
                    <div className="flex items-center gap-2.5">
                      {item.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[0.68rem] text-muted transition-colors hover:text-ink"
                        >
                          {l.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* List view — scannable schematic table */}
      {shown.length > 0 && view === "list" && (
        <ul className="mt-6 divide-y divide-line border border-line bg-bg">
          {shown.map((item) => (
            <li key={item.taskId} className="group transition-colors hover:bg-surface">
              <div className="grid items-center gap-3 px-4 py-3.5 md:grid-cols-[5.5rem_minmax(0,1fr)_13rem_auto]">
                <span className="font-mono text-[0.72rem] tabular text-muted">{item.taskId}</span>
                <div className="min-w-0">
                  <Link
                    href={`/work/${item.slug}/`}
                    className="block truncate font-medium text-ink transition-colors group-hover:text-link"
                  >
                    {item.title}
                  </Link>
                  <p className="mt-0.5 truncate text-xs text-muted">{item.summary}</p>
                </div>
                <span className="hidden truncate font-mono text-[0.7rem] text-muted md:block">
                  {item.isPersonal ? (
                    <span className="inline-flex items-center gap-1.5 text-verified">
                      <span className="h-1.5 w-1.5 rounded-full bg-verified" aria-hidden="true" />
                      Personal Lab
                    </span>
                  ) : (
                    item.discipline
                  )}
                </span>
                <Link
                  href={`/work/${item.slug}/`}
                  className="font-mono text-xs text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-link"
                  aria-label={`Read ${item.title}`}
                >
                  Open &rarr;
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
