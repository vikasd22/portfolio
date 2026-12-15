"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * The portrait lives at /public/vikas-dubey-ai-engineer-copenhagen.webp. Until that file exists, a quiet placeholder
 * in the same proportions keeps the layout intact.
 */
export function Portrait({ className, priority }: { className?: string; priority?: boolean }) {
  const [missing, setMissing] = useState(false);
  const img = useRef<HTMLImageElement>(null);

  // the image may fail before hydration, when onError isn't attached yet
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setMissing(true);
  }, []);

  return (
    <div className={cn("relative overflow-hidden bg-stone", className)}>
      {missing ? (
        <div className="absolute inset-0 grid place-items-center p-4 text-center">
          <span className="label">Portrait goes here: public/vikas-dubey-ai-engineer-copenhagen.webp</span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={img}
          src="/vikas-dubey-ai-engineer-copenhagen.webp"
          alt="Vikas Dubey, senior AI engineer in Copenhagen, arms crossed in a café"
          className="absolute inset-0 size-full object-cover"
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setMissing(true)}
        />
      )}
    </div>
  );
}
