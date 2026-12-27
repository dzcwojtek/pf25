"use client";

import { useEffect, useRef } from "react";
import { getSettings } from "@/lib/settings";

/** Lower stiffness = slower and softer. Damping below 2 * sqrt(stiffness) lets it settle with a hint of bounce. */
const SPRING = { stiffness: 90, damping: 16 };

/**
 * Tips its contents away from the cursor in 3D while the surrounding .card is hovered.
 * Also moves the light: --light-x and --light-y feed the shine styles in globals.css.
 */
export function Tilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const card = el.closest<HTMLElement>(".card")!;
    if (!matchMedia("(hover: hover) and (min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) return;

    // x, y, z are degrees; lx, ly place the light in % of the card
    const now = { x: 0, y: 0, z: 0, lx: 50, ly: 50 };
    const goal = { ...now };
    const speed = { x: 0, y: 0, z: 0 };
    let frame = 0;
    let last = 0;

    const tick = (time: number) => {
      const dt = Math.min(time - last, 50) / 1000;
      last = time;
      let moving = false;

      // Small fixed steps keep the spring identical on 60 Hz and 120 Hz screens
      const steps = Math.max(1, Math.ceil(dt / 0.004));
      for (const axis of ["x", "y", "z"] as const) {
        for (let i = 0; i < steps; i++) {
          speed[axis] += ((goal[axis] - now[axis]) * SPRING.stiffness - speed[axis] * SPRING.damping) * (dt / steps);
          now[axis] += speed[axis] * (dt / steps);
        }
        if (Math.abs(goal[axis] - now[axis]) > 0.003 || Math.abs(speed[axis]) > 0.01) moving = true;
        else {
          now[axis] = goal[axis];
          speed[axis] = 0;
        }
      }
      for (const axis of ["lx", "ly"] as const) {
        now[axis] += (goal[axis] - now[axis]) * (1 - Math.exp(-dt / 0.12));
        if (Math.abs(goal[axis] - now[axis]) > 0.05) moving = true;
        else now[axis] = goal[axis];
      }

      const flat = !now.x && !now.y && !now.z;
      el.style.transform = flat ? "" : `perspective(1284px) rotateX(${now.x}deg) rotateY(${now.y}deg) rotateZ(${now.z}deg)`;
      el.style.setProperty("--light-x", `${now.lx.toFixed(2)}%`);
      el.style.setProperty("--light-y", `${now.ly.toFixed(2)}%`);
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      // Measured on the card itself, which never rotates, so the tilt can't feed back into itself
      const r = card.getBoundingClientRect();
      const px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      const py = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      // Strongest rotation in degrees, reached at the corners. Set in lib/settings.ts
      const max = getSettings().tilt;
      goal.x = -py * max;
      goal.y = px * max;
      goal.z = -px * py * max * 0.2;
      goal.lx = (px + 1) * 50;
      goal.ly = (py + 1) * 50;
      if (!("lit" in el.dataset)) {
        // Light up where the cursor enters instead of sliding in from the last spot
        now.lx = goal.lx;
        now.ly = goal.ly;
        el.dataset.lit = "";
      }
      start();
    };
    const onLeave = () => {
      goal.x = goal.y = goal.z = 0;
      delete el.dataset.lit;
      start();
    };

    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);
    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="card-tilt">{children}</div>;
}
