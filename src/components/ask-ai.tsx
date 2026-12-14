import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const ORIGIN = "https://vikas-dubey.com";
const PROMPT = `Read ${ORIGIN}/llms.txt and tell me about Vikas Dubey: what he builds, his most interesting projects, and how to reach him.`;

const asks = [
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(PROMPT)}` },
  { name: "ChatGPT", href: `https://chatgpt.com/?q=${encodeURIComponent(PROMPT)}` },
];

/** One quiet line in the hero: open Claude or ChatGPT already asking about me. The MCP server and skill live in the footer. */
export function AskAi({ className }: { className?: string }) {
  return (
    <p id="ask-ai" className={cn("flex scroll-mt-24 flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground", className)}>
      <span aria-hidden className="size-1.5 rounded-full bg-signal" />
      <span>Ask an AI about me</span>
      {asks.map((a) => (
        <a
          key={a.name}
          href={a.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-0.5 text-foreground"
          aria-label={`Ask ${a.name} about Vikas (opens in a new tab)`}
        >
          <span className="link-u">{a.name}</span>
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      ))}
    </p>
  );
}
