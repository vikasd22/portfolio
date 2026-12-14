"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LocalTime } from "@/components/local-time";
import { cn } from "@/lib/utils";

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

      <nav aria-label="Main">
        <ul className="flex gap-5 sm:gap-7">
          {nav.map((item) => {
            const active = item.href !== "#contact" && pathname.startsWith(item.href);
            return (
              <li key={item.href}>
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
      </nav>
    </header>
  );
}
