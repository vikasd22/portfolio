"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { Reveal } from "@/components/reveal";

const ORIGIN = "https://vikas-dubey.com";
const MCP_URL = `${ORIGIN}/mcp`;
const PROMPT = `Read ${ORIGIN}/llms.txt and tell me about Vikas Dubey: what he builds, his most interesting projects, and how to reach him.`;

const asks = [
  { name: "Ask Claude", href: `https://claude.ai/new?q=${encodeURIComponent(PROMPT)}` },
  { name: "Ask ChatGPT", href: `https://chatgpt.com/?q=${encodeURIComponent(PROMPT)}` },
];

/** Lets visitors bring their own AI: a prefilled chat, an MCP connector, or a Claude skill. */
export function AskAi() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(MCP_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the URL is still visible to select by hand */
    }
  };

  return (
    <section id="ask-ai" className="gutter border-t py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-12">
        <h2 className="label md:col-span-3">Ask an AI about me</h2>
        <div className="md:col-span-9">
          <Reveal>
            <p className="headline max-w-[22ch] text-[clamp(1.8rem,3.6vw,3.4rem)]">Skip the scrolling. Ask Claude or ChatGPT about my work.</p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10 flex flex-wrap gap-3">
            {asks.map((a) => (
              <a
                key={a.name}
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-paper transition-colors duration-300 hover:bg-green"
              >
                {a.name}
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
            <span>Or plug me into your own AI:</span>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-foreground transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              aria-label={`Copy the MCP server address, ${MCP_URL}`}
              title="Add as a custom connector in Claude, or in ChatGPT's developer mode"
            >
              <span>MCP server</span>
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              <span className="sr-only" aria-live="polite">
                {copied ? "Copied" : ""}
              </span>
            </button>
            <a href="/vikas-dubey-skill.zip" download className="link-u inline-flex items-center gap-1.5 text-foreground">
              <Download className="size-3.5" /> Claude skill
            </a>
            <a href="/llms.txt" className="link-u text-foreground">
              llms.txt
            </a>
            {copied && <span className="text-foreground">Copied {MCP_URL}</span>}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
