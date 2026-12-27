"use client";

import { useEffect, useRef } from "react";

/** Brings its children in the first time they scroll into view. `edge` is how far up the screen they must be. */
export function Reveal({ children, className = "", edge = "12%" }: { children: React.ReactNode; className?: string; edge?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("is-in");
        io.disconnect();
      },
      { rootMargin: `0px 0px -${edge} 0px` },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [edge]);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
