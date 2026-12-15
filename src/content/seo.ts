import { capabilities, site, writing } from "@/content/projects";

/*
 * Structured data (schema.org JSON-LD) that tells search engines which Vikas Dubey this is:
 * an AI engineer in Copenhagen with a PhD from the University of Southern Denmark, and the
 * profiles that belong to him. Rendered once in the root layout.
 */

export const ORIGIN = "https://vikas-dubey.com";
export const PERSON_ID = `${ORIGIN}/#person`;
export const PHOTO = `${ORIGIN}/vikas-dubey-ai-engineer-copenhagen.webp`;

/** Profiles that are the same person; search engines use these to tie them together. */
export const sameAs = [site.linkedin, site.github, site.scholar, "https://vikasdubey0551.github.io/"].filter(Boolean);

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: site.name,
        honorificSuffix: "PhD",
        jobTitle: "Senior AI engineer & technical leader",
        description:
          "Senior AI engineer and technical leader in Copenhagen, Denmark. Builds AI products, agents, LLM systems and the platforms they run on. PhD in computational biology from the University of Southern Denmark.",
        url: ORIGIN,
        image: PHOTO,
        email: `mailto:${site.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Copenhagen", addressCountry: "DK" },
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "University of Southern Denmark", sameAs: "https://www.sdu.dk/en" },
          { "@type": "CollegeOrUniversity", name: "Indian Institute of Science Education and Research, Pune", sameAs: "https://www.iiserpune.ac.in" },
        ],
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: "PhD, Computational & Mathematical Biology",
          recognizedBy: { "@type": "CollegeOrUniversity", name: "University of Southern Denmark" },
        },
        knowsAbout: [
          "Artificial intelligence",
          "Machine learning",
          "Large language models",
          "AI agents",
          "Model Context Protocol",
          "Graph neural networks",
          "Computational biology",
          "Molecular dynamics",
          ...capabilities.flatMap((c) => c.items).slice(0, 12),
        ],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${ORIGIN}/#website`,
        url: ORIGIN,
        name: "Vikas Dubey",
        description: "Portfolio of Vikas Dubey, senior AI engineer and technical leader in Copenhagen.",
        publisher: { "@id": PERSON_ID },
        inLanguage: "en",
      },
    ],
  };
}

export function articleJsonLd(slug: string) {
  const w = writing.find((x) => x.slug === slug);
  if (!w) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: w.title,
    description: w.summary,
    url: `${ORIGIN}/writing/${w.slug}/`,
    author: { "@id": PERSON_ID, "@type": "Person", name: site.name, url: ORIGIN },
    datePublished: w.year,
    inLanguage: "en",
    isPartOf: { "@id": `${ORIGIN}/#website` },
    sameAs: w.href,
  };
}

/** A <script type="application/ld+json"> body; escape "<" so the JSON can never close the tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
