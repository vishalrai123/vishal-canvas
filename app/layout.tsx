import type { Metadata } from "next";
import Link from "next/link";
import { Host_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getAllTasks, getProfile } from "@/lib/content";
import { RESUME_URL, SCENES, SITE_URL } from "@/lib/site";
import { CommandPalette, PaletteButton, type Command } from "@/components/CommandPalette";
import { ThemeToggle } from "@/components/ThemeToggle";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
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

// Apply stored theme before first paint (defaults to dark matte console).
const bootScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const p = getProfile();
  const tasks = getAllTasks();
  const commands: Command[] = [
    ...SCENES.map((s) => ({ label: s.label, group: "section", scene: s.id })),
    ...tasks.map((t) => ({ label: `${t.meta.taskId} · ${t.meta.title}`, group: t.meta.organization === "Personal Project" ? "personal lab" : "project", path: `/work/${t.meta.slug}/` })),
    { label: "Download resume (PDF)", group: "resume", href: RESUME_URL },
    { label: `Copy email ${p.email}`, group: "contact", action: "copy-email" },
    ...p.links.map((l) => ({ label: `Open ${l.label}`, group: "contact", href: l.url })),
    { label: "Toggle light / dark theme", group: "settings", action: "theme" },
  ];

  const navItems = [
    { href: "/#topology", label: "Topology" },
    { href: "/#lab", label: "Personal Lab" },
    { href: "/#projects", label: `Projects [${tasks.length}]` },
    { href: "/#experience", label: "Experience" },
    { href: "/#skills", label: "Skills" },
  ];

  return (
    <html lang="en" data-theme="dark" className={`${hostGrotesk.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-screen bg-bg text-ink">
        <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-sm">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
            <Link href="/" className="flex shrink-0 items-center gap-2.5 font-mono text-xs font-medium tracking-wide text-ink transition-colors hover:text-link sm:text-[0.8rem]">
              <span className="h-2 w-2 rounded-full bg-verified" aria-hidden="true" />
              <span className="uppercase">{p.name.replace(/\s+/g, "_")}</span>
              <span className="hidden text-muted sm:inline">/ PLATFORM.SYS</span>
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
              {navItems.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-muted transition-colors hover:text-ink"
                >
                  {n.label}
                </Link>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={RESUME_URL}
                className="hidden h-8 items-center rounded-[3px] bg-accent px-3 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-accent-ink transition-all hover:brightness-110 sm:inline-flex"
              >
                Resume.pdf
              </a>
              <PaletteButton />
              <ThemeToggle />
            </div>
          </div>
        </header>

        {children}

        <CommandPalette commands={commands} email={p.email} />
      </body>
    </html>
  );
}
