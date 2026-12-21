"use client";

import { useEffect, useState } from "react";
import { BASE_PATH } from "@/lib/site";

export interface GalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

function resolveSrc(src: string) {
  if (/^https?:\/\//.test(src)) return src;
  const clean = src.startsWith("/") ? src : `/${src}`;
  return `${BASE_PATH}${clean}`;
}

export function ProjectGallery({ items }: { items: GalleryItem[] }) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      else if (e.key === "ArrowRight") setActiveIdx((i) => (i === null ? null : (i + 1) % items.length));
      else if (e.key === "ArrowLeft") setActiveIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, items.length]);

  if (!items.length) return null;

  return (
    <section id="visuals" className="bento-tile scroll-mt-20 p-6 sm:p-7">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-xl font-bold text-ink sm:text-2xl">Architecture &amp; visuals</h2>
        <span className="font-mono text-xs text-muted tabular">
          {items.length} {items.length === 1 ? "item" : "items"} · Click to expand
        </span>
      </div>

      <div className={`mt-5 grid gap-4 ${items.length === 1 ? "sm:max-w-xl" : "sm:grid-cols-2"}`}>
        {items.map((item, idx) => (
          <figure key={item.src} className="group flex flex-col overflow-hidden rounded-[10px] border border-line bg-bg">
            <button
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              aria-label={`Expand visual: ${item.alt}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolveSrc(item.src)}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
            {item.caption && (
              <figcaption className="border-t border-line px-3.5 py-2.5 text-xs leading-relaxed text-muted">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {activeIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={items[activeIdx].alt}
          onClick={() => setActiveIdx(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-[14px] border border-line-strong bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
              <p className="truncate text-sm font-medium text-ink">
                {items[activeIdx].caption ?? items[activeIdx].alt}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveIdx((activeIdx - 1 + items.length) % items.length)}
                      aria-label="Previous visual"
                      className="rounded-[7px] border border-line px-2.5 py-1 font-mono text-xs text-muted hover:border-line-strong hover:text-ink"
                    >
                      ← Prev
                    </button>
                    <span className="font-mono text-xs text-muted tabular">
                      {activeIdx + 1} / {items.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveIdx((activeIdx + 1) % items.length)}
                      aria-label="Next visual"
                      className="rounded-[7px] border border-line px-2.5 py-1 font-mono text-xs text-muted hover:border-line-strong hover:text-ink"
                    >
                      Next →
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label="Close visual"
                  className="rounded-[7px] border border-line px-2.5 py-1 font-mono text-xs text-muted hover:border-line-strong hover:text-ink"
                >
                  Esc
                </button>
              </div>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-auto bg-bg p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolveSrc(items[activeIdx].src)}
                alt={items[activeIdx].alt}
                className="max-h-[76vh] w-auto max-w-full rounded-[6px] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
