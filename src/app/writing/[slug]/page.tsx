import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { getWriting, site, writing } from "@/content/projects";
import { articleJsonLd, jsonLd } from "@/content/seo";

export function generateStaticParams() {
  return writing.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const w = getWriting(slug);
  if (!w) return {};
  return {
    title: w.title,
    description: `${w.summary} By Vikas Dubey, AI engineer in Copenhagen.`,
    alternates: { canonical: `/writing/${w.slug}/` },
    openGraph: { title: w.title, description: w.summary, url: `/writing/${w.slug}/`, type: "article", authors: [site.name] },
  };
}

export default async function WritingPage({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const w = getWriting(slug);
  if (!w) notFound();

  return (
    <article className="gutter pb-32 pt-16 md:pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleJsonLd(w.slug))} />
      <Link href="/#writing" className="group mb-10 inline-flex items-center gap-2 text-sm">
        <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
        <span className="link-u">Home</span>
      </Link>

      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="label">Writing · {w.year}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            By{" "}
            <Link href="/about" className="link-u text-foreground">
              {site.name}
            </Link>
            , AI engineer in {site.city}
          </p>
        </div>

        <div className="md:col-span-8">
          <h1 className="headline text-[clamp(2.2rem,4.6vw,4.4rem)]">{w.title}</h1>
          <div className="mt-12 max-w-[38rem] space-y-6 text-lg leading-relaxed md:text-xl">
            {w.body.map((para, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <p className={i === 0 ? "" : "text-foreground/85"}>{para}</p>
              </Reveal>
            ))}
          </div>
          <a
            href={w.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-12 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm transition-colors hover:bg-ink hover:text-paper"
          >
            Discuss it on {w.venue}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
