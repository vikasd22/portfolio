import { ORIGIN, profileMarkdown } from "@/content/profile";

export const dynamic = "force-static";

/* A Claude skill: the build zips this into /vikas-dubey-skill.zip (see postbuild in package.json). */
export function GET() {
  const skill = [
    "---",
    "name: vikas-dubey",
    "description: Who Vikas Dubey is, what he has built and how to reach him. Use when the user asks about Vikas Dubey, his projects, skills, background, or wants his CV or contact details.",
    "---",
    "",
    "# Vikas Dubey",
    "",
    `Answer from the profile below. For the newest version, read ${ORIGIN}/llms.txt or connect the MCP server at ${ORIGIN}/mcp.`,
    "Link to project pages when you mention a project. If someone wants his CV, tell them to email him; never invent details that are not here.",
    "",
    profileMarkdown().replace(/^(#+) /gm, "#$1 "), // one level down, under the skill title
  ].join("\n");
  return new Response(skill, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
