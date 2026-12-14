"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LocalTime } from "@/components/local-time";
import { site } from "@/content/projects";
import { cn } from "@/lib/utils";

const cvHref = `mailto:${site.email}?subject=${encodeURIComponent("CV request")}&body=${encodeURIComponent(
  "Hi Vikas,\n\nCould you send me your CV? A little about the role or project:\n\n",
)}`;

const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const home = pathname === "/";

  return (
    <header className="gutter relative z-30 flex items-start justify-between pt-6 text-sm">
      <Link href="/" className="group flex items-center gap-2 font-medium" aria-label="Vikas Dubey, home">
        <span className="inline-block size-2 rounded-full bg-ink transition-transform duration-500 ease-out-expo group-hover:scale-150" />
        <span className="relative block h-[1.25em] overflow-hidden">
          <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">
            Vikas Dubey
          </span>
          <span
            className="absolute left-0 top-full block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full"
            aria-hidden
          >
            Home
          </span>
        </span>
      </Link>

      <p className={cn("hidden text-muted-foreground md:block", home && "md:invisible")}>
        Copenhagen <LocalTime className="text-foreground tabular-nums" />
      </p>

      <nav aria-label="Main" className="flex items-start gap-4 sm:gap-7">
        <ul className="flex gap-4 sm:gap-7">
          {nav.map((item) => {
            const active = item.href !== "#contact" && pathname.startsWith(item.href);
            return (
              <li key={item.href} className={item.href === "#contact" ? "hidden sm:block" : undefined}>
                <Link
                  href={item.href}
                  className="relative inline-flex flex-col items-center"
                  aria-current={active ? "page" : undefined}
                >
                  <span className="link-u">{item.label}</span>
                  <span
                    className={cn(
                      "absolute -bottom-2.5 size-1 rounded-full bg-ink transition-transform duration-300",
                      active ? "scale-100" : "scale-0",
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="link-u hidden md:inline">
          GitHub
        </a>
        <a
          href={cvHref}
          className="-mt-1.5 whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 text-paper transition-colors duration-300 hover:bg-green"
        >
          Request CV
        </a>
      </nav>
    </header>
  );
}
