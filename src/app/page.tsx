import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { papers, projects, writing } from "@/content/projects";
import { AskAi } from "@/components/ask-ai";
import { Capabilities } from "@/components/capabilities";
import { Portrait } from "@/components/portrait";
import { Reveal } from "@/components/reveal";
import { FitText } from "@/components/fit-text";
import { WorkIndex } from "@/components/work-index";
import { LocalTime } from "@/components/local-time";

export default function Home() {
  return (
    <>
      {/* hero: portrait on the left, a few quiet notes, and the name set across the full width */}
      <section className="gutter relative flex min-h-[calc(100svh-4rem)] flex-col justify-end overflow-hidden pb-6 pt-8">
        {/* in flow on phones and tablets, pinned to the left edge behind the name on laptops and up */}
        <div className="pointer-events-none lg:absolute lg:bottom-[10.5vw] lg:left-[clamp(1.25rem,4vw,3.5rem)]">
          <Portrait priority className="aspect-[4/5] w-[min(72vw,24rem)] lg:w-[min(27vw,28rem)]" />
        </div>

        <div className="relative z-10 mb-[3vw] mt-8 grid grid-cols-2 items-end gap-6 text-sm md:text-base lg:mt-0 lg:grid-cols-12">
          <Reveal delay={0.5} className="col-span-2 lg:col-span-5 lg:col-start-6">
            <p className="max-w-[24rem] text-[clamp(1.15rem,1.55vw,1.6rem)] leading-snug tracking-tight">
              Senior AI engineer &amp; technical leader.
              <span className="mt-1 block text-[0.8em] text-muted-foreground">Models, agents, and the platforms they run on.</span>
            </p>
            <AskAi className="mt-6" />
          </Reveal>
          <Reveal delay={0.6} className="col-span-2 justify-self-start lg:col-span-2 lg:col-start-11 lg:justify-self-end lg:text-right">
            <p className="text-muted-foreground">Based in</p>
            <p>
              Copenhagen, <LocalTime className="tabular-nums" />
            </p>
          </Reveal>
        </div>

        <h1 className="display relative z-10 text-paper mix-blend-difference">
          <FitText>Vikas Dubey</FitText>
        </h1>
      </section>

      {/* statement */}
      <section className="gutter grid gap-10 py-28 md:grid-cols-12 md:py-40">
        <Reveal className="md:col-span-8">
          <p className="headline text-[clamp(1.75rem,3.6vw,3.4rem)]">
            I build AI products that people use every day, and I own the whole path: the models, the cloud platform under them, and the
            conversations with the people who rely on them.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-3 md:col-start-10">
          <p className="text-muted-foreground">
            Eight years in finance, life sciences, advertising and customer service. Before that, a PhD simulating how proteins move.
          </p>
          <Link href="/about" className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-3 text-sm transition-colors hover:bg-ink hover:text-paper">
            About me <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </section>

      {/* selected work */}
      <section className="gutter pb-28 md:pb-40">
        <div className="mb-10 flex items-baseline justify-between">
          <h2 className="label">Selected work ({String(projects.length).padStart(2, "0")})</h2>
          <Link href="/work" className="link-u text-sm">
            All work, in a grid
          </Link>
        </div>
        <WorkIndex projects={projects} />
      </section>

      <Capabilities />

      {/* writing and research */}
      <section className="gutter border-t py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <h2 className="label md:col-span-3">Writing</h2>
          <ul className="md:col-span-9">
            {writing.map((w) => (
              <li key={w.title} className="border-b [&:not(:first-child)>a]:pt-6">
                <a href={w.href} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-12 gap-4 pb-6">
                  <span className="col-span-2 text-sm tabular-nums md:col-span-1">{w.year}</span>
                  <div className="col-span-10 md:col-span-8">
                    <p className="text-lg leading-snug">
                      <span className="link-u">{w.title}</span>
                    </p>
                    <p className="mt-2 max-w-[40rem] text-sm text-muted-foreground">{w.summary}</p>
                  </div>
                  <span className="col-span-10 col-start-3 inline-flex items-start gap-1 text-sm md:col-span-3 md:col-start-auto md:justify-end">
                    {w.venue}
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <h2 className="label mt-8 md:col-span-3 md:mt-16">Research</h2>
          <ul className="md:col-span-9 md:mt-16">
            {papers.map((p) => (
              <li key={p.title} className="grid grid-cols-12 gap-4 border-b py-6 first:pt-0">
                <span className="col-span-2 text-sm tabular-nums md:col-span-1">{p.year}</span>
                <div className="col-span-10 md:col-span-8">
                  <p className="text-lg leading-snug">{p.title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{p.authors}</p>
                </div>
                <span className="col-span-10 col-start-3 text-sm italic md:col-span-3 md:col-start-auto md:text-right">{p.venue}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </>
  );
}
