import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[75svh] max-w-[78rem] items-center justify-center px-4 py-16 sm:px-6">
      <div className="bento-tile w-full max-w-lg p-8 text-center">
        <span className="inline-flex rounded-full bg-surface-2 px-3 py-1 font-mono text-xs text-muted tabular">
          404 · Not found
        </span>
        <h1 className="mt-4 text-3xl font-bold text-ink">This page does not exist.</h1>
        <p className="mt-2 text-sm text-muted">The link may be outdated, or the project may have been renamed.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center rounded-[9px] bg-accent px-5 text-sm font-medium text-accent-ink hover:brightness-110"
          >
            Back to workbench
          </Link>
          <Link
            href="/#work-assignments"
            className="inline-flex h-10 items-center rounded-[9px] border border-line-strong bg-surface px-5 text-sm font-medium text-ink hover:bg-surface-2"
          >
            Browse work assignments
          </Link>
        </div>
      </div>
    </main>
  );
}
