import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { LineReveal } from "@/components/reveal";
import { WorkIndex } from "@/components/work-index";

export const metadata: Metadata = {
  title: "Work: AI, agents and ML projects",
  description: "Projects by Vikas Dubey: AI agents, machine learning, platforms and computational biology.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <div className="gutter pb-32 pt-20 md:pt-28">
      <div className="mb-16 flex items-end justify-between gap-6 md:mb-24">
        <h1 className="display text-[clamp(4rem,14vw,13rem)]">
          <LineReveal lines={["Work"]} />
        </h1>
        <p className="max-w-[18rem] pb-3 text-sm text-muted-foreground md:text-base">
          From agents for investors back to protein simulations, then the things I build for fun. Filter by field, or switch to a grid.
        </p>
      </div>
      <WorkIndex projects={projects} showToggle />
    </div>
  );
}
