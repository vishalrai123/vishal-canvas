import type { Metadata } from "next";
import Link from "next/link";
import { Schibsted_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getPersonalProjects, getProfile, getWorkAssignments } from "@/lib/content";
import { CV_URL, RESUME_URL, SCENES, SITE_URL } from "@/lib/site";
import { CommandPalette, PaletteSearchBar, type Command } from "@/components/CommandPalette";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SectionLink } from "@/components/SectionLink";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export function generateMetadata(): Metadata {
  const p = getProfile();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${p.name} | ${p.title}`, template: `%s | ${p.name}` },
    description: p.headline,
    alternates: { canonical: "./" },
  };
}

// Apply stored theme before first paint (defaults to Porcelain Light).
const bootScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const p = getProfile();
  const personal = getPersonalProjects();
  const work = getWorkAssignments();
  const totalCount = personal.length + work.length;

  const commands: Command[] = [
    ...SCENES.map((s) => ({ label: s.label, group: "Sections", scene: s.id })),
    ...personal.map((t) => ({
      label: t.meta.title,
      group: "Personal Projects",
      path: `/work/${t.meta.slug}/`,
    })),
    ...work.map((t) => ({
      label: t.meta.title,
      group: "Work Assignments",
      path: `/work/${t.meta.slug}/`,
    })),
    { label: "Download 1-page Resume (PDF)", group: "Downloads", href: RESUME_URL },
    { label: "Download 2-page CV (PDF)", group: "Downloads", href: CV_URL },
    { label: `Copy email ${p.email}`, group: "Contact", action: "copy-email" },
    ...p.links.map((l) => ({ label: `Open ${l.label}`, group: "Contact", href: l.url })),
    { label: "Toggle light / dark theme", group: "Settings", action: "theme" },
  ];

  return (
    <html lang="en" data-theme="light" className={`${schibsted.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-screen bg-bg text-ink">
        <header className="sticky inset-x-0 top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
          <div className="mx-auto flex h-15 max-w-[78rem] items-center justify-between gap-3 px-4 sm:px-6">
            <Link href="/" className="flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-ink">
              <span className="h-3 w-3 rounded-[3px] bg-accent" aria-hidden="true" />
              <span>{p.name}</span>
              <span className="hidden rounded-full border border-line bg-surface px-2.5 py-0.5 text-[0.7rem] font-medium text-muted sm:inline">
                Portfolio / Workbench
              </span>
            </Link>

            <PaletteSearchBar count={totalCount} />

            <div className="flex shrink-0 items-center gap-2">
              <ThemeToggle />
              <SectionLink
                id="experience"
                label="Experience"
                className="inline-flex h-9 items-center rounded-[9px] border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-2 sm:px-3.5 sm:text-sm"
              />
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-accent px-3.5 text-sm font-medium text-accent-ink transition-all hover:brightness-110"
              >
                <span>Resume</span>
                <span aria-hidden="true" className="text-xs opacity-90">↗</span>
              </a>
            </div>
          </div>
        </header>

        {children}

        <CommandPalette commands={commands} email={p.email} />
      </body>
    </html>
  );
}
