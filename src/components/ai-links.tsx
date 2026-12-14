"use client";

import { useState } from "react";

const MCP_URL = "https://vikas-dubey.com/mcp";

/** Footer links for wiring the site into an AI: MCP server (copied on click), Claude skill, llms.txt. */
export function AiLinks() {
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
    <ul className="mt-3 flex flex-wrap gap-5">
      <li>
        <button
          type="button"
          onClick={copy}
          className="link-u"
          aria-label={`Copy the MCP server address, ${MCP_URL}`}
          title={`${MCP_URL}: add it as a connector in Claude or ChatGPT`}
        >
          {copied ? "Copied" : "MCP server"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? `Copied ${MCP_URL}` : ""}
        </span>
      </li>
      <li>
        <a href="/vikas-dubey-skill.zip" download className="link-u">
          Claude skill
        </a>
      </li>
      <li>
        <a href="/llms.txt" className="link-u">
          llms.txt
        </a>
      </li>
    </ul>
  );
}
