"use client";

import { useEffect, useRef } from "react";
import type { Video } from "@/lib/media";
import type { Media } from "@/content/types";

/** Loads a looping background video only near the viewport and pauses it off screen. */
export function LoopVideo({ video, className = "" }: { video: Video; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.poster = video.poster;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!el.poster) {
            el.poster = video.poster;
            el.load();
          }
          el.play().catch(() => {});
        } else el.pause();
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [video]);
  return (
    <video ref={ref} className={className} muted loop playsInline preload="none" aria-hidden tabIndex={-1}>
      <source src={video.webm} type="video/webm" />
      <source src={video.mp4} type="video/mp4" />
    </video>
  );
}

/** A picture or video placed inside a card. The card must be positioned. */
export function MediaView({ media, className = "" }: { media: Media; className?: string }) {
  if (media.kind === "video") return <LoopVideo video={media} className={`absolute inset-0 size-full object-cover ${className}`} />;
  if (media.fill === "cover") return <img src={media.src} alt="" loading="lazy" decoding="async" className={`absolute inset-0 size-full object-cover ${className}`} />;
  return (
    <span className={`absolute inset-0 flex items-center justify-center ${className}`}>
      <img
        src={media.src}
        alt=""
        loading="lazy"
        decoding="async"
        className="max-w-none shrink-0"
        style={media.fill === "height" ? { height: "100%" } : { width: `${media.width ?? 100}%` }}
      />
    </span>
  );
}
