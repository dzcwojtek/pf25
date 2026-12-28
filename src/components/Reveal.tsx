"use client";

import { useEffect, useRef } from "react";

type Props = { children: React.ReactNode; className?: string; edge?: string; withPage?: boolean };

/**
 * Brings its children in the first time they scroll into view. `edge` is how far up the screen they must be.
 * With `withPage` they come in as part of the page load instead, wherever they are.
 */
export function Reveal({ children, className = "", edge = "12%", withPage = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (withPage) {
      // Two frames, so the hidden state is painted first and there is something to animate from
      let frame = requestAnimationFrame(() => (frame = requestAnimationFrame(() => el.classList.add("is-in"))));
      return () => cancelAnimationFrame(frame);
    }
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
  }, [edge, withPage]);
  return <div ref={ref} className={`reveal ${withPage ? "with-page" : ""} ${className}`}>{children}</div>;
}
