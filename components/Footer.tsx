import Link from "next/link";
import type { Profile } from "@/lib/content/types";

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="border-t border-line bg-bg px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-[78rem] flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-ink hover:text-link">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-accent" aria-hidden="true" />
          <span>{profile.name}</span>
        </Link>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a href={`mailto:${profile.email}`} className="hover:text-ink">
              {profile.email}
            </a>
          </li>
          {profile.links.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                {l.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
