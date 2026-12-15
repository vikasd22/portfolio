import { background, capabilities, languages, papers, projects, site, writing, type Project } from "@/content/projects";

/*
 * One machine-readable profile, built from the same content as the site.
 * Served as /llms.txt (markdown), /profile.json (for the MCP server) and inside the Claude skill.
 */

export const ORIGIN = "https://vikas-dubey.com";

export const bio =
  "Vikas Dubey is a senior AI engineer and technical leader in Copenhagen. He builds AI products, the agents behind them and the platforms they run on, " +
  "and in his own time makes music and image tools: an AI piano accompanist and score coach, a GPU piano-video renderer, a photo tool that restores real faces after AI edits. " +
  "He started in science, with a PhD on how proteins move.";

export const cvRequest = {
  how: "Vikas shares his CV on request. Email him with a line about the role or project.",
  email: site.email,
  mailto: `mailto:${site.email}?subject=${encodeURIComponent("CV request")}`,
};

export function projectMarkdown(p: Project) {
  const lines = [
    `## ${p.title}`,
    `${p.field} · ${p.domain} · ${p.year} · ${ORIGIN}/work/${p.slug}/`,
    "",
    p.summary,
    "",
    `**The problem.** ${p.context}`,
    "",
    "**What he did**",
    ...p.built.map((b) => `- ${b}`),
  ];
  if (p.outcome) lines.push("", "**In numbers**", ...p.outcome.map((o) => `- ${o.figure}: ${o.label}`));
  lines.push("", `**Tools:** ${p.stack.join(", ")}`);
  if (p.note) lines.push("", p.note);
  return lines.join("\n");
}

export function profileMarkdown() {
  return [
    `# ${site.name}`,
    "",
    `> ${site.role}, ${site.city}. ${ORIGIN}`,
    "",
    bio,
    "",
    "## Contact",
    `- Email: ${site.email}`,
    `- GitHub: ${site.github}`,
    ...(site.linkedin ? [`- LinkedIn: ${site.linkedin}`] : []),
    `- CV: ${cvRequest.how}`,
    "",
    "## Skills",
    ...capabilities.map((c) => `- ${c.group}: ${c.items.join(", ")}`),
    "",
    "## Education",
    ...background.map(([years, what, where]) => `- ${years}: ${what}, ${where}`),
    "",
    "## Languages",
    `- ${languages.map(([l, level]) => `${l} (${level.toLowerCase()})`).join(", ")}`,
    "",
    "## Writing",
    ...writing.map((w) => `- "${w.title}" (${w.year}): ${w.summary} ${ORIGIN}/writing/${w.slug}/`),
    "",
    "## Papers",
    ...papers.map((p) => `- ${p.authors}. "${p.title}". ${p.venue}, ${p.year}.`),
    "",
    "# Projects",
    "",
    projects.map(projectMarkdown).join("\n\n"),
    "",
  ].join("\n");
}

export function profileData() {
  return {
    name: site.name,
    title: site.role,
    city: site.city,
    url: ORIGIN,
    bio,
    contact: { email: site.email, github: site.github, linkedin: site.linkedin || undefined },
    cv: cvRequest,
    skills: capabilities,
    education: background.map(([years, what, where]) => ({ years, what, where })),
    languages: languages.map(([language, level]) => ({ language, level })),
    writing,
    papers,
    projects: projects.map((p) => ({ ...p, url: `${ORIGIN}/work/${p.slug}/`, markdown: projectMarkdown(p) })),
  };
}
