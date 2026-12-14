"use client";

import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Sets one line of text so it spans exactly the width of its container,
 * then slides it up from behind a mask.
 */
export function FitText({ children, className }: { children: string; className?: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const fit = () => {
      const b = box.current;
      const t = text.current;
      if (!b || !t) return;
      t.style.fontSize = "100px";
      const ratio = b.clientWidth / t.scrollWidth;
      t.style.fontSize = `${Math.floor(100 * ratio * 100) / 100}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (box.current) ro.observe(box.current);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  return (
    <span ref={box} className={cn("block w-full overflow-hidden pb-[0.04em]", className)}>
      <motion.span
        ref={text}
        className="inline-block whitespace-nowrap text-[15vw]"
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
