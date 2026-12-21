import Link from "next/link";
import type { Profile } from "@/lib/content/types";

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="border-t border-line bg-bg px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex items-center gap-2 text-ink transition-colors hover:text-link">
          <span className="h-1.5 w-1.5 rounded-full bg-verified" aria-hidden="true" />
          <span className="uppercase">{profile.name.replace(/\s+/g, "_")}</span>
        </Link>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href={`mailto:${profile.email}`} className="transition-colors hover:text-ink">
              {profile.email}
            </a>
          </li>
          {profile.links.map((l) => (
            <li key={l.url}>
              <a href={l.url} rel="noopener noreferrer" className="transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
