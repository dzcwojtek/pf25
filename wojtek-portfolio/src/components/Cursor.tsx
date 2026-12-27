"use client";

import { usePathname } from "next/navigation";
import { outline, PILL_HEIGHT, type Shape } from "@/lib/cursor-shape";
import { getSettings } from "@/lib/settings";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const SPRING = { stiffness: 340, damping: 27 };
const AXES = ["p", "w", "ox", "oy"] as const;
const REST: Shape = { p: 0, w: 100, ox: 0, oy: 0 };

/** Finds the call to action for whatever is under the cursor. data-tip wins; other links and buttons get a sensible default. */
function readTip(target: Element | null): string {
  if (target?.closest("[data-no-tip]")) return "";
  const el = target?.closest<HTMLElement>("[data-tip], a[href], button");
  if (!el) return "";
  if (el.dataset.tip !== undefined) return el.dataset.tip;
  const href = el.getAttribute("href");
  return !href ? "Click" : href.startsWith("mailto:") ? "Write to me" : href.startsWith("http") ? "Open link" : "Open";
}

/** Replaces the mouse pointer with a dark triangle that grows into a labelled pill over links and buttons. Its tip stays on the pointer. */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const refresh = useRef(() => {});
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const path = useRef<SVGPathElement>(null);
  const clip = useRef<HTMLDivElement>(null);
  // Which side of the tip the pill opens to
  const [side, setSide] = useState({ left: false, up: false });
  const motion = useRef({ now: { ...REST }, goal: { ...REST }, speed: { p: 0, w: 0, ox: 0, oy: 0 }, frame: 0 });
  const pathname = usePathname();

  // Spring from the current shape to the new one. The pill is as wide as its label.
  useLayoutEffect(() => {
    const m = motion.current;
    const draw = () => {
      const d = outline(m.now);
      path.current!.setAttribute("d", d);
      clip.current!.style.clipPath = `path("${d}")`;
      label.current!.style.transform = `translate(${m.now.ox + m.now.w / 2}px, ${m.now.oy + PILL_HEIGHT / 2}px) translate(-50%, -50%)`;
    };
    if (open) {
      const w = label.current!.offsetWidth + 28;
      m.goal = { p: 1, w, ox: side.left ? -w : 0, oy: side.up ? -PILL_HEIGHT : 0 };
      // Coming from the triangle, there is no old pill to stretch from
      if (m.now.p < 0.05) m.now = { ...m.goal, p: m.now.p };
    } else m.goal = { ...m.now, p: 0 };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      m.now = { ...m.goal };
      return draw();
    }

    let last = performance.now();
    const tick = (time: number) => {
      const dt = (Math.min(32, Math.max(0, time - last)) / 1000) * getSettings().speed;
      last = time;
      let moving = false;
      for (let step = 0; step < 4; step++) {
        for (const a of AXES) {
          m.speed[a] += ((m.goal[a] - m.now[a]) * SPRING.stiffness - m.speed[a] * SPRING.damping) * (dt / 4);
          m.now[a] += m.speed[a] * (dt / 4);
        }
      }
      for (const a of AXES) {
        const fine = a === "p" ? 0.001 : 0.05;
        if (Math.abs(m.goal[a] - m.now[a]) > fine || Math.abs(m.speed[a]) > fine * 20) moving = true;
      }
      if (!moving) {
        m.now = { ...m.goal };
        m.speed = { p: 0, w: 0, ox: 0, oy: 0 };
      }
      draw();
      if (moving) m.frame = requestAnimationFrame(tick);
    };
    m.frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(m.frame);
  }, [open, text, side]);

  useEffect(() => {
    // Leave the system pointer alone on touch screens and in high-contrast mode
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(forced-colors: active)").matches) return;
    const html = document.documentElement;
    const el = root.current!;
    let x = 0;
    let y = 0;

    const update = (target: Element | null) => {
      const tip = readTip(target);
      setOpen(tip !== "");
      // Keep the old label while the pill shrinks back
      if (!tip) return;
      setText(tip);
      const left = x > innerWidth - 180;
      const up = y > innerHeight - 50;
      setSide((s) => (s.left === left && s.up === up ? s : { left, up }));
    };
    refresh.current = () => html.classList.contains("has-cursor") && update(document.elementFromPoint(x, y));

    const show = (wanted: boolean) => {
      const visible = wanted && getSettings().cursor;
      html.classList.toggle("has-cursor", visible);
      el.dataset.visible = String(visible);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return show(false);
      x = e.clientX;
      y = e.clientY;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      show(true);
      update(e.target as Element);
    };
    const onDown = () => (el.dataset.pressed = "true");
    const onUp = () => (el.dataset.pressed = "false");
    const onLeave = () => show(false);
    const onScroll = () => refresh.current();
    // A click can change a label ("Learn more" to "Learn less"), so look again once the page has updated
    const onClick = () => setTimeout(() => refresh.current(), 50);

    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onUp);
    addEventListener("dragend", onUp);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("click", onClick);
    html.addEventListener("mouseleave", onLeave);
    return () => {
      show(false);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
      removeEventListener("dragend", onUp);
      removeEventListener("scroll", onScroll);
      removeEventListener("click", onClick);
      html.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const id = setTimeout(() => refresh.current(), 50);
    return () => clearTimeout(id);
  }, [pathname]);

  return (
    <div ref={root} aria-hidden data-visible="false" className="cursor">
      <div className="cursor-body" data-open={open}>
        <svg width="1" height="1"><path ref={path} d={outline(REST)} /></svg>
        <div ref={clip} className="cursor-clip"><span ref={label} className="cursor-label">{text}</span></div>
      </div>
    </div>
  );
}
