import { capabilities } from "@/content/projects";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

/** Two drifting bands of every tool, then the areas they belong to. */
export function Capabilities() {
  const all = capabilities.flatMap((c) => c.items);
  const half = Math.ceil(all.length / 2);
  const bands = [all.slice(0, half), all.slice(half)];

  return (
    <section className="border-t py-24 md:py-32" aria-labelledby="capabilities-title">
      <div className="gutter flex items-baseline justify-between">
        <h2 id="capabilities-title" className="label">
          Capabilities
        </h2>
        <p className="label tabular-nums">
          {capabilities.length} areas · {all.length} tools
        </p>
      </div>

      {/* decorative: drawn with CSS so the words aren't repeated in the page text; they are listed, readable, below */}
      <div aria-hidden className="marquee-wrap mt-12 space-y-2 overflow-hidden md:mt-16">
        {bands.map((band, b) => (
          <div key={b} className={cn("marquee flex w-max", b === 1 && "marquee-reverse")}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {band.map((item, i) => (
                  <span key={i} className="flex items-center">
                    <span
                      data-word={item}
                      className={cn(
                        "display whitespace-nowrap px-5 text-[clamp(2.2rem,5.5vw,5.5rem)] before:content-[attr(data-word)]",
                        (i + b) % 3 === 1 && "text-transparent [-webkit-text-stroke:1.5px_var(--ink)]",
                      )}
                    />
                    <span className={cn("size-3 shrink-0 rounded-full md:size-4", i % 4 === 0 ? "bg-signal" : "bg-green")} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="gutter mt-16 grid gap-x-12 md:mt-24 md:grid-cols-2">
        {capabilities.map((c, i) => (
          <Reveal key={c.group} delay={(i % 2) * 0.06}>
            <div className="group grid grid-cols-12 gap-4 border-t py-8">
              <span className="label col-span-2 pt-2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div className="col-span-10">
                <h3 className="headline text-[clamp(1.6rem,2.4vw,2.3rem)] transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
                  {c.group}
                </h3>
                <p className="mt-1 text-muted-foreground">{c.blurb}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {c.items.map((item, k) => (
                    <li
                      key={item}
                      style={{ transitionDelay: `${k * 25}ms` }}
                      className="rounded-full border px-3 py-1 text-[13px] transition-colors duration-300 md:px-3.5 md:py-1.5 md:text-sm group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
