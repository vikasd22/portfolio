import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/projects";
import { AiLinks } from "@/components/ai-links";
import { LocalTime } from "@/components/local-time";
import { Magnetic } from "@/components/magnetic";
import { Portrait } from "@/components/portrait";

export function SiteFooter() {
  const socials = [
    { label: "GitHub", href: site.github },
    { label: "LinkedIn", href: site.linkedin },
    { label: "Google Scholar", href: site.scholar },
  ].filter((s) => s.href);

  return (
    <footer id="contact" className="mt-auto bg-ink text-paper">
      <div className="gutter pb-8 pt-24 md:pt-36">
        <div className="flex items-center gap-5">
          <Portrait className="size-16 shrink-0 rounded-full md:size-24" />
          <h2 className="headline text-[clamp(2.4rem,6.5vw,6.5rem)]">
            Let&apos;s connect
          </h2>
        </div>

        <div className="relative mt-14 border-t border-paper/20 md:mt-20">
          <div className="absolute right-[8%] top-0 -translate-y-1/2">
            <Magnetic>
              <a
                href={`mailto:${site.email}`}
                className="grid size-36 place-items-center rounded-full bg-green text-center text-paper transition-colors duration-300 hover:bg-signal md:size-44"
              >
                Get in touch
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-28 flex flex-wrap gap-3 md:mt-20">
          <a
            href={`mailto:${site.email}`}
            className="rounded-full border border-paper/25 px-6 py-4 transition-colors hover:border-paper hover:bg-paper hover:text-ink"
          >
            {site.email}
          </a>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-4 transition-colors hover:border-paper hover:bg-paper hover:text-ink"
            >
              {s.label}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>

        <div className="mt-24 grid gap-8 border-t border-paper/15 pt-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="label !text-paper/50">Version</p>
            <p className="mt-3">2026 edition</p>
          </div>
          <div>
            <p className="label !text-paper/50">Local time</p>
            <p className="mt-3">
              <LocalTime className="tabular-nums" /> Copenhagen
            </p>
          </div>
          <div>
            <p className="label !text-paper/50">For your AI</p>
            <AiLinks />
          </div>
          <div className="lg:text-right">
            <p className="label !text-paper/50">Elsewhere</p>
            <ul className="mt-3 flex flex-wrap gap-5 lg:justify-end">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1">
                    {s.label}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
