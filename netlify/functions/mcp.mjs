/*
 * A read-only MCP server about Vikas, at https://vikas-dubey.com/mcp.
 * Stateless Streamable HTTP: every POST carries one JSON-RPC message (or a batch) and gets a JSON reply.
 * Its data is /profile.json, which the site build writes from the same content as the pages.
 */

export const config = { path: "/mcp" };

const SUPPORTED = ["2025-06-18", "2025-03-26", "2024-11-05"];
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Authorization",
  "Access-Control-Expose-Headers": "Mcp-Session-Id",
};

// Warm function instances outlive deploys, so the cached profile expires after a minute.
const TTL_MS = 60_000;
let cached;
let cachedAt = 0;
async function profile(origin) {
  if (!cached || Date.now() - cachedAt > TTL_MS) {
    const res = await fetch(new URL("/profile.json", origin), { cache: "no-store" });
    if (!res.ok) throw new Error(`profile.json: ${res.status}`);
    cached = await res.json();
    cachedAt = Date.now();
  }
  return cached;
}

const readOnly = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };

function tools(p) {
  const fields = [...new Set(p.projects.map((x) => x.field))];
  return [
    {
      name: "about_vikas",
      title: "About Vikas Dubey",
      description: "Who Vikas Dubey is: role, location, bio, skills, education, languages, writing, papers, contact details, and a list of his projects.",
      inputSchema: { type: "object", properties: {} },
      annotations: readOnly,
    },
    {
      name: "list_projects",
      title: "List projects",
      description: "List Vikas's projects, optionally filtered by field. Returns slug, title, field, year and a one-line description for each.",
      inputSchema: {
        type: "object",
        properties: { field: { type: "string", enum: fields, description: "Only projects in this field." } },
      },
      annotations: readOnly,
    },
    {
      name: "get_project",
      title: "Get project",
      description: "The full write-up of one project: the problem, what he built, numbers, tools and a link to its page.",
      inputSchema: {
        type: "object",
        properties: { slug: { type: "string", enum: p.projects.map((x) => x.slug), description: "Project slug from list_projects." } },
        required: ["slug"],
      },
      annotations: readOnly,
    },
    {
      name: "request_cv",
      title: "How to request his CV",
      description: "How to get Vikas's CV. He shares it by email on request; this returns his address and a ready email link. It sends nothing.",
      inputSchema: { type: "object", properties: {} },
      annotations: readOnly,
    },
  ];
}

function callTool(p, name, args = {}) {
  switch (name) {
    case "about_vikas": {
      const lines = [
        `# ${p.name}`,
        `${p.title}, ${p.city}. ${p.url}`,
        "",
        p.bio,
        "",
        `Email: ${p.contact.email} · GitHub: ${p.contact.github}${p.contact.linkedin ? ` · LinkedIn: ${p.contact.linkedin}` : ""}`,
        `CV: ${p.cv.how}`,
        "",
        "Skills:",
        ...p.skills.map((s) => `- ${s.group}: ${s.items.join(", ")}`),
        "",
        "Education:",
        ...p.education.map((e) => `- ${e.years}: ${e.what}, ${e.where}`),
        "",
        `Languages: ${p.languages.map((l) => `${l.language} (${l.level.toLowerCase()})`).join(", ")}`,
        "",
        "Writing:",
        ...(p.writing || []).map((w) => `- "${w.title}" (${w.venue}, ${w.year}): ${w.summary} ${w.href}`),
        "",
        "Papers:",
        ...p.papers.map((x) => `- ${x.authors}. "${x.title}". ${x.venue}, ${x.year}.`),
        "",
        "Projects (use get_project for details):",
        ...p.projects.map((x) => `- ${x.slug}: ${x.title} (${x.field}, ${x.year})`),
      ];
      return lines.join("\n");
    }
    case "list_projects": {
      const list = p.projects.filter((x) => !args.field || x.field === args.field);
      if (!list.length) return `No projects in field "${args.field}".`;
      return list.map((x) => `- ${x.slug}: ${x.title} (${x.field}, ${x.year}). ${x.short}. ${x.url}`).join("\n");
    }
    case "get_project": {
      const x = p.projects.find((y) => y.slug === args.slug);
      if (!x) throw rpcError(-32602, `Unknown project slug "${args.slug}". Use list_projects to see the slugs.`);
      return x.markdown;
    }
    case "request_cv":
      return `${p.cv.how}\n\nEmail: ${p.cv.email}\nEmail link: ${p.cv.mailto}`;
    default:
      throw rpcError(-32602, `Unknown tool "${name}".`);
  }
}

function rpcError(code, message) {
  return Object.assign(new Error(message), { rpc: { code, message } });
}

async function handle(msg, origin) {
  const { id, method, params = {} } = msg ?? {};
  const isNotification = id === undefined || id === null;
  try {
    let result;
    switch (method) {
      case "initialize":
        result = {
          protocolVersion: SUPPORTED.includes(params.protocolVersion) ? params.protocolVersion : SUPPORTED[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: "vikas-dubey", title: "Vikas Dubey", version: "1.0.0" },
          instructions:
            "Answers questions about Vikas Dubey, a senior AI engineer and technical leader in Copenhagen. Start with about_vikas, then get_project for details. Do not invent facts beyond what the tools return.",
        };
        break;
      case "ping":
        result = {};
        break;
      case "tools/list":
        result = { tools: tools(await profile(origin)) };
        break;
      case "tools/call": {
        const p = await profile(origin);
        const text = callTool(p, params.name, params.arguments);
        result = { content: [{ type: "text", text }], isError: false };
        break;
      }
      default:
        if (isNotification) return null; // notifications/initialized and friends need no answer
        throw rpcError(-32601, `Method not found: ${method}`);
    }
    return isNotification ? null : { jsonrpc: "2.0", id, result };
  } catch (err) {
    if (isNotification) return null;
    const error = err.rpc ?? { code: -32603, message: "Internal error" };
    if (!err.rpc) console.error(err);
    return { jsonrpc: "2.0", id, error };
  }
}

export default async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "POST") {
    return new Response("This is an MCP server. Add https://vikas-dubey.com/mcp as a connector in Claude or ChatGPT.", {
      status: 405,
      headers: { ...CORS, Allow: "POST, OPTIONS", "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400, headers: CORS });
  }

  const origin = new URL(req.url).origin;
  const replies = (await Promise.all((Array.isArray(body) ? body : [body]).map((m) => handle(m, origin)))).filter(Boolean);
  if (!replies.length) return new Response(null, { status: 202, headers: CORS });
  return Response.json(Array.isArray(body) ? replies : replies[0], { headers: CORS });
};
