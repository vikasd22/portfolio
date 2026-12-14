"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { LayoutGrid, List } from "lucide-react";
import { fields, type Field, type Project } from "@/content/projects";
import { ProjectCover } from "@/components/project-cover";
import { cn } from "@/lib/utils";

type Props = { projects: Project[]; showToggle?: boolean; showFilters?: boolean };

export function WorkIndex({ projects, showToggle = false, showFilters = true }: Props) {
  const [filter, setFilter] = useState<Field | "All">("All");
  const [view, setView] = useState<"list" | "grid">("list");
  const visible = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.field === filter)), [filter, projects]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    for (const p of projects) c[p.field] = (c[p.field] ?? 0) + 1;
    return c;
  }, [projects]);

  return (
    <div>
      {(showFilters || showToggle) && (
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          {showFilters ? (
            <LayoutGroup id="filters">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by field">
                {(["All", ...fields] as const).map((f) => {
                  const active = filter === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFilter(f)}
                      aria-pressed={active}
                      className={cn(
                        "relative rounded-full border px-4 py-2 text-sm transition-colors",
                        active ? "border-ink text-paper" : "border-border hover:border-ink",
                      )}
                    >
                      {active && (
                        <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 500, damping: 40 }} />
                      )}
                      <span className="relative">
                        {f}
                        <sup className="ml-1 text-[0.65em] opacity-60">{counts[f] ?? 0}</sup>
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          ) : (
            <span />
          )}
          {showToggle && (
            <div className="flex gap-2" role="group" aria-label="Layout">
              {(
                [
                  ["list", List],
                  ["grid", LayoutGrid],
                ] as const
              ).map(([v, Icon]) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setView(v)}
                  aria-pressed={view === v}
                  aria-label={`${v} view`}
                  className={cn(
                    "grid size-10 place-items-center rounded-full border transition-colors",
                    view === v ? "border-ink bg-ink text-paper" : "border-border hover:border-ink",
                  )}
                >
                  <Icon className="size-4" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {view === "list" ? <ListView projects={visible} /> : <GridView projects={visible} />}
    </div>
  );
}

function ListView({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    const r = wrap.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <div ref={wrap} className="relative" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      <div className="label hidden grid-cols-12 gap-4 border-b pb-4 md:grid">
        <span className="col-span-1">No.</span>
        <span className="col-span-6">Project</span>
        <span className="col-span-2">Field</span>
        <span className="col-span-2">Domain</span>
        <span className="col-span-1 text-right">Year</span>
      </div>

      <ul>
        <AnimatePresence initial={false}>
          {projects.map((p, i) => (
            <motion.li
              key={p.slug}
              layout={!reduce}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="border-b"
            >
              <Link
                href={`/work/${p.slug}`}
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className={cn(
                  "group grid grid-cols-12 items-baseline gap-x-4 gap-y-1 py-6 transition-opacity duration-500 md:py-9",
                  hover !== null && hover !== i && "md:opacity-35",
                )}
              >
                <span className="label col-span-2 md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="col-span-10 md:col-span-6">
                  <span className="headline block text-[clamp(1.6rem,3.4vw,3.25rem)] transition-transform duration-500 ease-out-expo md:group-hover:translate-x-3">
                    {p.title}
                  </span>
                </span>
                <span className="col-span-10 col-start-3 text-sm text-muted-foreground md:col-span-2 md:col-start-auto">{p.field}</span>
                <span className="hidden text-sm text-muted-foreground md:col-span-2 md:block">{p.domain}</span>
                <span className="hidden text-right text-sm tabular-nums md:col-span-1 md:block">{p.year}</span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* the floating preview, desktop pointers only */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 hidden w-[min(28vw,380px)] [@media(hover:hover)]:md:block"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        initial={false}
        animate={{ scale: hover !== null ? 1 : 0, opacity: hover !== null ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <motion.div className="absolute inset-x-0 top-0" animate={{ y: `${(-(hover ?? 0) / Math.max(projects.length, 1)) * 100}%` }} transition={{ type: "spring", stiffness: 200, damping: 30 }}>
            {projects.map((p) => (
              <ProjectCover key={p.slug} project={p} className="aspect-[4/3] w-full" />
            ))}
          </motion.div>
        </div>
        <div className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-sm text-paper">
          View
        </div>
      </motion.div>
    </div>
  );
}

function GridView({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2">
      {projects.map((p) => (
        <li key={p.slug}>
          <Link href={`/work/${p.slug}`} className="group block">
            <div className="overflow-hidden">
              <ProjectCover project={p} className="aspect-[4/3] w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]" />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4 border-b pb-5">
              <h3 className="headline text-[clamp(1.5rem,2.4vw,2.25rem)]">{p.title}</h3>
              <span className="text-sm tabular-nums">{p.year}</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              {p.field} · {p.short}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
