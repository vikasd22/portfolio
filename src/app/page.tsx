import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { capabilities, papers, projects } from "@/content/projects";
import { AskAi } from "@/components/ask-ai";
import { Portrait } from "@/components/portrait";
import { Reveal } from "@/components/reveal";
import { FitText } from "@/components/fit-text";
import { WorkIndex } from "@/components/work-index";
import { LocalTime } from "@/components/local-time";

export default function Home() {
  return (
    <>
      {/* hero: portrait, two notes, and the name set across the full width */}
      <section className="gutter relative flex min-h-[calc(100svh-4rem)] flex-col justify-end overflow-hidden pb-6 pt-8">
        {/* in flow on phones, pinned behind the name on larger screens */}
        <div className="pointer-events-none flex justify-center md:absolute md:inset-x-0 md:bottom-[10.5vw]">
          <Portrait priority className="aspect-[4/5] w-[min(72vw,24rem)] md:w-[min(27vw,28rem)]" />
        </div>

        <div className="relative z-10 mb-[3vw] mt-8 grid grid-cols-2 items-end gap-6 text-sm md:mt-0 md:text-base">
          <Reveal delay={0.5}>
            <ArrowDownRight className="mb-5 size-5" />
            <p className="max-w-[16rem]">
              Senior engineer &amp; technical leader.
              <br />
              Models, agents, and the platforms they run on.
            </p>
          </Reveal>
          <Reveal delay={0.6} className="justify-self-end text-right">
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

      {/* capabilities */}
      <section className="gutter border-t py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <h2 className="label md:col-span-3">Capabilities</h2>
          <div className="grid gap-10 sm:grid-cols-2 md:col-span-9 lg:grid-cols-4">
            {capabilities.map((c, i) => (
              <Reveal key={c.group} delay={i * 0.06}>
                <h3 className="border-b pb-3 font-medium">{c.group}</h3>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* research */}
      <section className="gutter border-t py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <h2 className="label md:col-span-3">Research</h2>
          <ul className="md:col-span-9">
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

      <AskAi />
    </>
  );
}
