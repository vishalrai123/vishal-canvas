"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SectionLink({
  id,
  label,
  className,
}: {
  id: string;
  label: string;
  className?: string;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <Link href={`/#${id}`} onClick={handleClick} className={className}>
      {label}
    </Link>
  );
}
