"use client";

import { useEffect, useRef, useState } from "react";
import type { Frame } from "@/content/types";
import { getSettings } from "@/lib/settings";
import { MediaView } from "./MediaView";

/** Pins to the screen while you scroll. Examples switch instantly, and the frame shrinks slowly all the way through. */
export function Showreel({ frames }: { frames: Frame[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let shown = -1;
    let last = 0;

    const read = () => {
      const { top, height } = ref.current!.getBoundingClientRect();
      return Math.max(0, Math.min(1, -top / (height - innerHeight)));
    };
    const tick = (time: number) => {
      const goal = read();
      // Glide after the scroll position, so notched mouse wheels look as smooth as trackpads
      const next = shown < 0 ? goal : shown + (goal - shown) * (1 - Math.exp(-Math.min(time - last, 50) / 60));
      last = time;
      shown = Math.abs(goal - next) < 0.0003 ? goal : next;
      if (!still) stage.current!.style.scale = String(1 - shown * (1 - getSettings().showreelMinSize / 100));
      setActive(Math.min(frames.length - 1, Math.floor(shown * frames.length)));
      frame = shown === goal ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [frames.length]);

  return (
    <div ref={ref} aria-hidden className="relative mt-16" style={{ height: `${100 + frames.length * 45}vh` }}>
      <div className="sticky top-0 flex h-screen items-center justify-center">
        {/* All frames share one maximum box and are centred in it, so shrinking the box shrinks them alike */}
        <div ref={stage} className="reel relative shrink-0">
          {frames.map(({ media, size: [w, h] }, i) => (
            <div
              key={i}
              className={`reel-frame ${i === active ? "" : "invisible"}`}
              style={{ aspectRatio: `${w} / ${h}`, width: `min(100%, var(--reel-h) * ${(w / h).toFixed(4)})` }}
            >
              <MediaView media={media.kind === "image" ? { ...media, fill: "cover" } : media} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
