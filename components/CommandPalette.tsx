"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { toggleTheme } from "./ThemeToggle";

export interface Command {
  label: string;
  group: string;
  scene?: string;
  path?: string;
  href?: string;
  action?: "theme" | "copy-email";
}

// Ctrl+K / Cmd+K / "/" opens the schematic command palette.
export function CommandPalette({ commands, email }: { commands: Command[]; email: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const path = usePathname();
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const [note, setNote] = useState("");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? commands.filter((c) => `${c.label} ${c.group}`.toLowerCase().includes(s)) : commands;
  }, [q, commands]);

  const open = () => {
    setQ("");
    setI(0);
    setNote("");
    ref.current?.showModal();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        open();
      }
    };
    const onOpen = () => open();
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  const run = (c: Command) => {
    if (c.action === "theme") toggleTheme();
    if (c.action === "copy-email") {
      navigator.clipboard?.writeText(email);
      setNote(`Copied ${email}`);
      return;
    }
    ref.current?.close();
    if (c.scene) {
      if (path === "/") document.getElementById(c.scene)?.scrollIntoView();
      else router.push(`/#${c.scene}`);
    } else if (c.path) router.push(c.path);
    else if (c.href) window.open(c.href, "_blank", "noopener");
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = Math.max(list.length, 1);
    if (e.key === "ArrowDown") setI((i + 1) % n);
    else if (e.key === "ArrowUp") setI((i - 1 + n) % n);
    else if (e.key === "Enter" && list[i]) run(list[i]);
    else return;
    e.preventDefault();
  };

  return (
    <dialog
      ref={ref}
      aria-label="Command palette"
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto mt-[12vh] w-[min(42rem,calc(100vw-2rem))] rounded-[4px] border border-line-strong bg-surface p-0 text-ink shadow-[0_24px_64px_rgb(0_0_0/0.45)] backdrop:bg-black/60"
    >
      <div className="flex items-center gap-3 border-b border-line px-4 transition-colors focus-within:border-link">
        <span className="font-mono text-xs font-semibold text-link" aria-hidden="true">&gt;_</span>
        <input
          autoFocus
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setI(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Jump to a section, project, or action..."
          aria-label="Search sections and projects"
          className="min-w-0 flex-1 bg-transparent py-3.5 font-mono text-sm outline-none placeholder:text-muted focus-visible:outline-none"
        />
        <kbd className="rounded-[2px] border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[0.68rem] uppercase text-muted">esc</kbd>
      </div>
      <ul className="max-h-[52vh] overflow-y-auto p-1.5" role="listbox" aria-label="Results">
        {list.length === 0 && (
          <li className="px-3 py-8 text-center font-mono text-xs text-muted">NO MATCHES FOR &quot;{q.toUpperCase()}&quot;</li>
        )}
        {list.map((c, n) => (
          <li key={`${c.group}-${c.label}`} role="option" aria-selected={n === i}>
            <button
              type="button"
              onMouseEnter={() => setI(n)}
              onClick={() => run(c)}
              className={`flex w-full items-center justify-between gap-4 rounded-[3px] px-3 py-2 text-left text-sm transition-colors ${
                n === i ? "bg-accent-soft text-ink" : "text-muted hover:text-ink"
              }`}
            >
              <span className="truncate">{c.label}</span>
              <span className={`shrink-0 font-mono text-[0.68rem] uppercase tracking-wider ${c.group === "personal lab" ? "text-verified" : "text-muted"}`}>
                {c.group}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {note && (
        <p className="border-t border-line px-4 py-2 font-mono text-xs text-verified" role="status">
          {note}
        </p>
      )}
    </dialog>
  );
}

export function PaletteButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-palette"))}
      className="flex h-8 items-center gap-2 rounded-[3px] border border-line bg-surface px-2.5 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-muted transition-colors hover:border-line-strong hover:text-ink"
    >
      <span className="hidden sm:inline">Ctrl+K</span>
      <span className="sm:hidden">Find</span>
    </button>
  );
}
