import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { background, capabilities, languages, papers, writing } from "@/content/projects";
import { Portrait } from "@/components/portrait";
import { LineReveal, Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: { absolute: "About Vikas Dubey · AI engineer in Copenhagen" },
  description:
    "About Vikas Dubey, PhD: senior AI engineer and technical leader in Copenhagen, Denmark. From simulating proteins at the University of Southern Denmark to building AI products, agents and platforms.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <div className="pb-32">
      <section className="gutter pt-20 md:pt-28">
        <h1 className="display max-w-[12ch] text-[clamp(3.2rem,10vw,10rem)]">
          <LineReveal lines={["From proteins", "to products"]} />
        </h1>
      </section>

      <section className="gutter mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <Portrait className="aspect-[4/5] w-full" />
        </Reveal>
        <div className="space-y-6 text-lg leading-relaxed md:col-span-6 md:col-start-7 md:text-xl">
          <Reveal>
            <p className="headline text-[clamp(1.6rem,2.6vw,2.4rem)]">
              I&apos;m a senior AI engineer and technical leader in Copenhagen. I take ideas from a first conversation to something people use every day.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-muted-foreground">
              Most days that means AI products, the agents behind them and the platforms they run on. Outside work I build things for
              the piano and the camera: an accompanist that plays along with me and a coach that teaches me a score, a renderer for glowing piano videos, a tool that undoes
              what AI editors do to faces.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-muted-foreground">
              I started in science. My PhD was about how proteins move: molecular dynamics, cholesterol binding, and finding places where a
              drug might hold on. The habit stuck. I still look for the structure under the noise, whether it&apos;s an audience graph or a
              data room.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link href="/work" className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-3 text-base transition-colors hover:bg-ink hover:text-paper">
              See the work <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="gutter mt-32 grid gap-12 border-t pt-16 md:grid-cols-12">
        <h2 className="label md:col-span-3">Education</h2>
        <ul className="md:col-span-9">
          {background.map(([years, what, where]) => (
            <li key={what} className="grid grid-cols-12 gap-4 border-b py-6 first:pt-0">
              <span className="col-span-12 text-sm tabular-nums text-muted-foreground md:col-span-2">{years}</span>
              <span className="col-span-12 text-lg md:col-span-6">{what}</span>
              <span className="col-span-12 text-muted-foreground md:col-span-4 md:text-right">{where}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="gutter mt-20 grid gap-12 md:grid-cols-12">
        <h2 className="label md:col-span-3">Toolbox</h2>
        <div className="grid gap-10 sm:grid-cols-2 md:col-span-9 lg:grid-cols-4">
          {capabilities.map((c) => (
            <div key={c.group}>
              <h3 className="border-b pb-3 font-medium">{c.group}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {c.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="gutter mt-20 grid gap-12 md:grid-cols-12">
        <h2 className="label md:col-span-3">Writing</h2>
        <ul className="md:col-span-9">
          {writing.map((w) => (
            <li key={w.title} className="border-b py-5 first:pt-0">
              <Link href={`/writing/${w.slug}/`} className="text-lg leading-snug">
                <span className="link-u">{w.title}</span>
              </Link>
              <p className="mt-2 text-sm text-muted-foreground">
                {w.venue}, {w.year}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="gutter mt-20 grid gap-12 md:grid-cols-12">
        <h2 className="label md:col-span-3">Papers</h2>
        <ul className="md:col-span-9">
          {papers.map((p) => (
            <li key={p.title} className="border-b py-5 first:pt-0">
              <p className="text-lg leading-snug">{p.title}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {p.venue}, {p.year}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="gutter mt-20 grid gap-12 md:grid-cols-12">
        <h2 className="label md:col-span-3">Languages</h2>
        <ul className="grid grid-cols-3 gap-6 md:col-span-9">
          {languages.map(([l, level]) => (
            <li key={l}>
              <p className="text-lg">{l}</p>
              <p className="text-sm text-muted-foreground">{level}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
