import type { MetadataRoute } from "next";
import { ORIGIN } from "@/content/seo";

export const dynamic = "force-static";

/** Everyone, search engines and AI crawlers alike, is welcome to read the whole site. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${ORIGIN}/sitemap.xml`,
    host: ORIGIN,
  };
}
