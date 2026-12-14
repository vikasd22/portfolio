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

          <div className="mt-16 grid gap-10 border-t pt-10 md:grid-cols-2">
            <Reveal>
              <h3 className="font-medium">Connect it as an MCP server</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Add this URL as a custom connector in Claude, or as a connector in ChatGPT&apos;s developer mode. Your AI can then look up my
                projects, skills and how to reach me whenever you ask.
              </p>
              <button
                type="button"
                onClick={copy}
                className="mt-5 inline-flex max-w-full items-center gap-3 rounded-full border border-ink py-2.5 pl-5 pr-4 text-sm transition-colors hover:bg-ink hover:text-paper"
                aria-label={`Copy ${MCP_URL}`}
              >
                <code className="truncate">{MCP_URL}</code>
                {copied ? <Check className="size-4 shrink-0" /> : <Copy className="size-4 shrink-0" />}
                <span className="sr-only" aria-live="polite">
                  {copied ? "Copied" : ""}
                </span>
              </button>
            </Reveal>
            <Reveal delay={0.05}>
              <h3 className="font-medium">Or install a Claude skill</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                A small skill with my profile and projects. Upload the zip in Claude under Settings, Capabilities, Skills. Any other AI can
                read the same thing as plain text.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
                <a
                  href="/vikas-dubey-skill.zip"
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 transition-colors hover:bg-ink hover:text-paper"
                >
                  <Download className="size-4" /> Claude skill (.zip)
                </a>
                <a href="/llms.txt" className="link-u">
                  llms.txt
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
