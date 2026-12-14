"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

const ORIGIN = "https://vikas-dubey.com";
const MCP_URL = `${ORIGIN}/mcp`;
/* Opens claude.ai's "Add custom connector" dialog with the name and address filled in. Not documented by Anthropic: if it stops pre-filling, it still lands on the connectors page. */
const ADD_TO_CLAUDE = `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=${encodeURIComponent("Vikas Dubey")}&connectorUrl=${encodeURIComponent(MCP_URL)}`;
const PROMPT = `Read ${ORIGIN}/llms.txt and tell me about Vikas Dubey: what he builds, his most interesting projects, and how to reach him.`;

const asks = [
  {
    name: "Claude",
    href: `https://claude.ai/new?q=${encodeURIComponent(PROMPT)}`,
  },
  {
    name: "ChatGPT",
    href: `https://chatgpt.com/?q=${encodeURIComponent(PROMPT)}`,
  },
];

/** Quiet lines in the hero: ask Claude or ChatGPT about me, or plug the MCP server into either. */
export function AskAi({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(MCP_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the address is visible on the button */
    }
  };

  return (
    <div
      id="ask-ai"
      className={cn(
        "scroll-mt-24 space-y-2.5 text-sm text-muted-foreground",
        className,
      )}
    >
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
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

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <button
          type="button"
          onClick={copy}
          title="Add it as a custom connector in Claude, or in ChatGPT's developer mode"
          aria-label={`Copy the MCP server address, ${MCP_URL}`}
          className="group inline-flex items-center overflow-hidden rounded-full border text-[13px] transition-colors hover:border-ink"
        >
          <span className="border-r px-2.5 py-1 font-medium tracking-wide text-foreground transition-colors group-hover:border-ink">
            MCP
          </span>
          <span className="px-2.5 py-1 font-mono text-foreground/80">
            {copied ? "Copied to clipboard" : "vikas-dubey.com/mcp"}
          </span>
          <span className="pr-2.5">
            {copied ? (
              <Check className="size-3.5 text-green" />
            ) : (
              <Copy className="size-3.5" />
            )}
          </span>
          <span className="sr-only" aria-live="polite">
            {copied ? `Copied ${MCP_URL}` : ""}
          </span>
        </button>
        <a
          href={ADD_TO_CLAUDE}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-0.5 text-foreground"
          title="Opens Claude's connector settings with this server filled in; you confirm before it's added"
        >
          <span className="link-u">Add to Claude</span>
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}
