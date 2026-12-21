"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BASE_PATH } from "@/lib/site";

export interface ShowcaseItem {
  id: string;
  slug: string;
  title: string;
  discipline: string;
  role: string;
  summary: string;
  tools: string[];
  metric: string;
  highlights: string[];
  isPersonal: boolean;
  cover?: string;
  links: { label: string; url: string }[];
}

export function QuickReadDrawer({
  item,
  onClose,
}: {
  item: ShowcaseItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={item.title}>
      <div
        className="absolute inset-0 bg-black/35 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="drawer-panel relative flex h-full w-full max-w-lg flex-col border-l border-line bg-surface shadow-[0_0_64px_rgb(16_24_40/0.2)]">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div className="flex items-center gap-2">
            {item.isPersonal ? (
              <span className="rounded-full border border-verified-line bg-verified-soft px-2.5 py-0.5 text-[0.7rem] font-medium text-verified">
                Personal Project
              </span>
            ) : (
              <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-[0.7rem] font-medium text-muted">
                {item.discipline}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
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
            {item.role} · {item.discipline}
          </p>
          <h3 className="mt-2 text-xl font-bold leading-snug text-ink">{item.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted">{item.summary}</p>

          {item.metric && (
            <div className="mt-5 rounded-[10px] border border-verified-line bg-verified-soft px-4 py-3">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-verified">Key outcome</p>
              <p className="mt-1 text-sm font-medium text-ink">{item.metric}</p>
            </div>
          )}

          {item.highlights.length > 0 && (
            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">Resume highlights</h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink">
                {item.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.tools.length > 0 && (
            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">Tools &amp; technologies</h4>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {item.tools.map((t) => (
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
            href={`/work/${item.slug}/`}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-[10px] bg-accent px-4 text-sm font-medium text-accent-ink transition-all hover:brightness-110"
          >
            Open full case study →
          </Link>
          {item.links.map((l) => (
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
  );
}

export function PersonalProjectsGrid({ items }: { items: ShowcaseItem[] }) {
  const [drawerItem, setDrawerItem] = useState<ShowcaseItem | null>(null);

  return (
    <>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {items.map((item) => {
          const shortName = item.title.split(":")[0];
          const subtitle = item.title.includes(":") ? item.title.split(":").slice(1).join(":").trim() : item.discipline;
          return (
            <article key={item.id} className="bento-tile bento-tile-link flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  {item.cover && (
                    <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-[12px] border border-line bg-bg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${BASE_PATH}${item.cover}`} alt="" className="h-full w-full object-cover" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-snug text-ink">
                      <Link href={`/work/${item.slug}/`} className="transition-colors hover:text-link">
                        {shortName}
                      </Link>
                    </h3>
                    <p className="text-xs font-medium text-muted">{subtitle}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-verified-line bg-verified-soft px-2.5 py-0.5 text-[0.68rem] font-medium text-verified">
                  Personal
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">{item.summary}</p>

              <div className="mt-auto pt-5">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {item.tools.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="rounded-[6px] border border-line bg-bg px-2 py-0.5 font-mono text-[0.66rem] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5">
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
                    <div className="flex items-center gap-2.5">
                      {item.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-muted transition-colors hover:text-ink"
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

      <QuickReadDrawer item={drawerItem} onClose={() => setDrawerItem(null)} />
    </>
  );
}

export function ProjectsMatrix({
  items,
  disciplines,
}: {
  items: ShowcaseItem[];
  disciplines: string[];
}) {
  const [disciplineFilter, setDisciplineFilter] = useState<string>("");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [drawerItem, setDrawerItem] = useState<ShowcaseItem | null>(null);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (disciplineFilter && item.discipline !== disciplineFilter) return false;
      if (q) {
        const hay = `${item.title} ${item.discipline} ${item.summary} ${item.tools.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, disciplineFilter, query]);

  const pillClass = (on: boolean) =>
    `inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors ${
      on
        ? "border-accent bg-accent text-accent-ink"
        : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink"
    }`;

  return (
    <div>
      {/* Discipline filter pills + search + Grid/Table toggle */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter work assignments by discipline">
          <button
            type="button"
            onClick={() => setDisciplineFilter("")}
            aria-pressed={!disciplineFilter}
            className={pillClass(!disciplineFilter)}
          >
            All ({items.length})
          </button>
          {disciplines.map((d) => {
            const on = disciplineFilter === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => setDisciplineFilter(on ? "" : d)}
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
            <span className="sr-only">Filter work assignments by keyword or tool</span>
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
          Showing {shown.length} of {items.length} work assignments · ordered by impact
        </span>
        <span className="hidden sm:inline">Click &ldquo;Quick view&rdquo; to preview without leaving the workbench</span>
      </div>

      {/* Empty state */}
      {shown.length === 0 && (
        <div className="bento-tile mt-4 p-10 text-center">
          <p className="text-sm font-medium text-ink">No matching assignments found</p>
          <p className="mt-1 text-xs text-muted">Try clearing your search or switching back to all disciplines.</p>
          <button
            type="button"
            onClick={() => {
              setDisciplineFilter("");
              setQuery("");
            }}
            className="mt-4 inline-flex h-8 items-center rounded-full bg-accent px-4 text-xs font-medium text-accent-ink hover:brightness-110"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Bento Grid view (no TASK-NNN shown!) */}
      {shown.length > 0 && view === "grid" && (
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => (
            <article key={item.id} className="bento-tile bento-tile-link flex flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate rounded-full bg-surface-2 px-2.5 py-0.5 text-[0.68rem] font-medium text-muted">
                  {item.discipline}
                </span>
                {item.role && (
                  <span className="shrink-0 text-[0.68rem] text-muted">{item.role.split(" ")[0]}</span>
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

      {/* Table view — BOTH Quick view & Case study buttons clearly shown, zero TASK-NNN! */}
      {shown.length > 0 && view === "table" && (
        <div className="bento-tile mt-4 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-bg text-xs font-medium text-muted">
                  <th className="px-4 py-3 font-medium">Work assignment</th>
                  <th className="hidden px-4 py-3 font-medium md:table-cell">Discipline</th>
                  <th className="hidden px-4 py-3 font-medium lg:table-cell">Stack</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {shown.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setDrawerItem(item)}
                    className="cursor-pointer transition-colors hover:bg-surface-2/60"
                  >
                    <td className="min-w-[14rem] px-4 py-3.5">
                      <span className="block font-medium text-ink">{item.title}</span>
                      <span className="mt-0.5 block max-w-xl truncate text-xs text-muted">{item.summary}</span>
                    </td>
                    <td className="hidden whitespace-nowrap px-4 py-3.5 md:table-cell">
                      <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-[0.68rem] font-medium text-muted">
                        {item.discipline}
                      </span>
                    </td>
                    <td className="hidden px-4 py-3.5 lg:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {item.tools.slice(0, 3).map((t) => (
                          <span key={t} className="rounded-[5px] bg-surface-2 px-1.5 py-0.5 font-mono text-[0.66rem] text-muted">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDrawerItem(item)}
                          className="inline-flex h-7 items-center rounded-full border border-line bg-bg px-2.5 text-xs font-medium text-link transition-colors hover:border-accent"
                        >
                          Quick view
                        </button>
                        <Link
                          href={`/work/${item.slug}/`}
                          className="inline-flex h-7 items-center rounded-full bg-surface-2 px-2.5 text-xs font-medium text-ink transition-colors hover:bg-accent hover:text-accent-ink"
                        >
                          Case study →
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <QuickReadDrawer item={drawerItem} onClose={() => setDrawerItem(null)} />
    </div>
  );
}
