"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const ORIGIN = "https://vikas-dubey.com";
const MCP_URL = `${ORIGIN}/mcp`;
const PROMPT = `Read ${ORIGIN}/llms.txt and tell me about Vikas Dubey: what he builds, his most interesting projects, and how to reach him.`;

const asks = [
  { name: "Ask Claude", href: `https://claude.ai/new?q=${encodeURIComponent(PROMPT)}` },
  { name: "Ask ChatGPT", href: `https://chatgpt.com/?q=${encodeURIComponent(PROMPT)}` },
];

/**
 * The hero's highlight: let visitors bring their own AI.
 * Two prefilled chats up front; the MCP server, Claude skill and llms.txt for people who want to wire it in.
 */
export function AskAi({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(MCP_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the address is in the button's label and title */
    }
  };

  return (
    <Reveal delay={0.7} className={cn("relative z-20", className)}>
      <div id="ask-ai" className="scroll-mt-24">
        <p className="label flex items-center gap-2 lg:justify-end">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-signal" />
          </span>
          Ask an AI about me
        </p>
        <p className="headline mt-3 max-w-[19ch] text-[clamp(1.35rem,4vw,1.6rem)] lg:ml-auto lg:text-[clamp(1.1rem,1.45vw,1.5rem)]">
          Skip the scrolling. Ask Claude or ChatGPT about my work.
        </p>

        <div className="mt-5 flex flex-wrap gap-2 lg:justify-end">
          {asks.map((a) => (
            <a
              key={a.name}
              href={a.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm text-paper transition-colors duration-300 hover:bg-green"
            >
              {a.name}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-sm text-muted-foreground lg:justify-end">
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-foreground transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            aria-label={`Copy the MCP server address, ${MCP_URL}`}
            title="Add as a custom connector in Claude, or in ChatGPT's developer mode"
          >
            {copied ? "Copied" : "MCP server"}
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            <span className="sr-only" aria-live="polite">
              {copied ? `Copied ${MCP_URL}` : ""}
            </span>
          </button>
          <a href="/vikas-dubey-skill.zip" download className="link-u inline-flex items-center gap-1.5">
            <Download className="size-3.5" /> Claude skill
          </a>
          <a href="/llms.txt" className="link-u">
            llms.txt
          </a>
        </div>
      </div>
    </Reveal>
  );
}
