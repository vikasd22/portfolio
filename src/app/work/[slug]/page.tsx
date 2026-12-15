import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, nextProject, projects } from "@/content/projects";
import { ProjectCover } from "@/components/project-cover";
import { LineReveal, Reveal } from "@/components/reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: `${p.summary} A ${p.field.toLowerCase()} project by Vikas Dubey, AI engineer in Copenhagen.`,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: { title: `${p.title} · Vikas Dubey`, description: p.short, url: `/work/${p.slug}/`, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = nextProject(p.slug);

  const meta = [
    ["Field", p.field],
    ["Domain", p.domain],
    ["Year", p.year],
  ];

  return (
    <article className="pb-10">
      <header className="gutter pt-16 md:pt-24">
        <div className="mb-10 flex items-center justify-between text-sm">
          <Link href="/work" className="group inline-flex items-center gap-2">
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span className="link-u">All work</span>
          </Link>
          <span className="label tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <h1 className="display max-w-[14ch] text-[clamp(3rem,9.5vw,9.5rem)]">
          <LineReveal lines={[p.title]} />
        </h1>

        <dl className="mt-14 grid grid-cols-2 border-t md:mt-20 md:grid-cols-3">
          {meta.map(([k, v], i) => (
            <Reveal key={k} delay={0.15 + i * 0.05} className="border-b py-5 pr-4 md:border-b-0">
              <dt className="label">{k}</dt>
              <dd className="mt-3">{v}</dd>
            </Reveal>
          ))}
        </dl>

        {p.links && (
          <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-3">
            {p.links.map((l) => {
              const external = l.href.startsWith("http");
              return (
                <a
                  key={l.href}
                  href={l.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm transition-colors hover:bg-ink hover:text-paper"
                >
                  {l.label}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              );
            })}
          </Reveal>
        )}
      </header>

      <Reveal delay={0.25} className="gutter mt-10 md:mt-14">
        <ProjectCover project={p} className="aspect-[4/3] w-full md:aspect-[16/8]" />
      </Reveal>

      {p.videos && (
        <section className="gutter mt-6 grid gap-6 md:grid-cols-2">
          {p.videos.map((v) => (
            <Reveal key={v.src}>
              <figure>
                <video
                  className="aspect-video w-full bg-ink object-cover"
                  src={v.src}
                  poster={v.poster}
                  playsInline
                  {...(v.loop ? { autoPlay: true, muted: true, loop: true } : { controls: true, preload: "none" })}
                />
                <figcaption className="label mt-3">{v.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </section>
      )}

      <section className="gutter grid gap-10 py-24 md:grid-cols-12 md:py-36">
        <h2 className="label md:col-span-3">Summary</h2>
        <Reveal className="md:col-span-9">
          <p className="headline text-[clamp(1.6rem,3vw,2.8rem)]">{p.summary}</p>
        </Reveal>
      </section>

      <section className="gutter grid gap-10 border-t py-20 md:grid-cols-12 md:py-28">
        <h2 className="label md:col-span-3">The problem</h2>
        <Reveal className="md:col-span-6">
          <p className="text-lg leading-relaxed md:text-xl">{p.context}</p>
        </Reveal>
      </section>

      <section className="gutter grid gap-10 border-t py-20 md:grid-cols-12 md:py-28">
        <h2 className="label md:col-span-3">What I did</h2>
        <ol className="md:col-span-9">
          {p.built.map((b, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <li className="grid grid-cols-12 gap-4 border-b py-6 first:pt-0">
                <span className="label col-span-2 pt-1.5 md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <p className="col-span-10 text-lg leading-snug md:col-span-9 md:text-xl">{b}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {p.outcome && (
      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="gutter grid gap-10 md:grid-cols-12">
          <h2 className="label !text-paper/50 md:col-span-3">In numbers</h2>
          <div className="grid gap-12 sm:grid-cols-2 md:col-span-9">
            {p.outcome.map((o, i) => (
              <Reveal key={o.label} delay={i * 0.08}>
                <p className="display text-[clamp(4rem,9vw,8.5rem)]">{o.figure}</p>
                <p className="mt-5 max-w-[22rem] border-t border-paper/20 pt-4 text-paper/70">{o.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      <section className={`gutter grid gap-10 py-20 ${p.outcome ? "" : "border-t "} md:grid-cols-12 md:py-28`}>
        <h2 className="label md:col-span-3">Tools</h2>
        <div className="md:col-span-9">
          <ul className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full border px-4 py-2 text-sm">
                {s}
              </li>
            ))}
          </ul>
          {p.note && <p className="mt-10 max-w-xl text-muted-foreground">{p.note}</p>}
        </div>
      </section>

      <Link href={`/work/${next.slug}`} className="group gutter block border-t pt-10">
        <span className="label">Next project</span>
        <div className="mt-6 flex items-end justify-between gap-8">
          <span className="display text-[clamp(2.8rem,8vw,8rem)] transition-transform duration-700 ease-out-expo group-hover:translate-x-4">
            {next.title}
          </span>
          <span className="mb-4 hidden size-20 shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 ease-out-expo group-hover:-rotate-45 md:grid">
            <ArrowRight className="size-6" />
          </span>
        </div>
        <div className="mt-10 overflow-hidden">
          <ProjectCover project={next} className="aspect-[16/5] w-full transition-transform duration-1000 ease-out-expo group-hover:scale-[1.02]" />
        </div>
      </Link>
    </article>
  );
}
