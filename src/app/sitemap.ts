import type { MetadataRoute } from "next";
import { projects, writing } from "@/content/projects";
import { ORIGIN } from "@/content/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${ORIGIN}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${ORIGIN}/about/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${ORIGIN}/work/`, changeFrequency: "monthly", priority: 0.8 },
    ...writing.map((w) => ({ url: `${ORIGIN}/writing/${w.slug}/`, changeFrequency: "yearly" as const, priority: 0.7 })),
    ...projects.map((p) => ({ url: `${ORIGIN}/work/${p.slug}/`, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
