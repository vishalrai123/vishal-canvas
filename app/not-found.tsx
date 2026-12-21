import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] items-center px-5 pt-14 md:px-8">
      <div className="mx-auto w-full max-w-2xl border border-line bg-surface p-8 md:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-link tabular">
          HTTP 404 · Route not found
        </p>
        <h1 className="mt-4 text-3xl font-bold text-ink md:text-5xl">
          This page does not exist.
        </h1>
        <p className="mt-4 text-muted">
          The link may be outdated, or the case study may have moved.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center rounded-[3px] bg-accent px-5 font-mono text-xs font-semibold uppercase tracking-[0.07em] text-accent-ink hover:brightness-110"
          >
            Back to overview
          </Link>
          <Link
            href="/#projects"
            className="inline-flex h-10 items-center rounded-[3px] border border-line-strong bg-bg px-5 font-mono text-xs font-semibold uppercase tracking-[0.07em] text-ink hover:border-link hover:text-link"
          >
            Browse all projects
          </Link>
        </div>
      </div>
    </main>
  );
}
