"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { defaults, getSettings, refresh, setSettings, subscribe, type Settings } from "@/lib/settings";

type Control =
  | { kind: "switch"; key: "autoScale" | "pillsOnHover" | "shine" | "cursor" | "smooth" | "bottomBlur" | "guides"; label: string }
  | { kind: "range"; key: "middleWidth" | "tilt" | "shineSize" | "backBlur" | "tileBlur" | "glide" | "dim" | "showreelMinSize" | "speed"; label: string; min: number; max: number; step: number; unit?: string };

const GROUPS: { title: string; controls: Control[] }[] = [
  {
    title: "size/",
    controls: [
      { kind: "range", key: "middleWidth", label: "Middle section width", min: 640, max: 1400, step: 20, unit: "px" },
      { kind: "switch", key: "autoScale", label: "Scale up on larger screens" },
    ],
  },
  {
    title: "tiles/",
    controls: [
      { kind: "switch", key: "pillsOnHover", label: "Pills appear on hover" },
      { kind: "range", key: "tilt", label: "3D tilt", min: 0, max: 15, step: 0.5, unit: "°" },
      { kind: "switch", key: "shine", label: "Light shine" },
      { kind: "range", key: "shineSize", label: "Shine size", min: 200, max: 1200, step: 20, unit: "px" },
      { kind: "range", key: "tileBlur", label: "Case tile blur", min: 0, max: 40, step: 1, unit: "px" },
    ],
  },
  {
    title: "motion/",
    controls: [
      { kind: "range", key: "speed", label: "Animation speed", min: 0.1, max: 2, step: 0.1, unit: "×" },
      { kind: "switch", key: "smooth", label: "Smooth scroll" },
      { kind: "range", key: "glide", label: "Scroll response", min: 0.03, max: 0.25, step: 0.005 },
      { kind: "range", key: "showreelMinSize", label: "Showreel end size", min: 60, max: 100, step: 1, unit: "%" },
    ],
  },
  {
    title: "page/",
    controls: [
      { kind: "switch", key: "cursor", label: "Triangle cursor" },
      { kind: "range", key: "dim", label: "Page opacity behind bio cards", min: 0, max: 100, step: 5, unit: "%" },
      { kind: "range", key: "backBlur", label: "Page blur behind bio cards", min: 0, max: 20, step: 1, unit: "px" },
      { kind: "switch", key: "bottomBlur", label: "Bottom blur" },
      { kind: "switch", key: "guides", label: "Guide lines" },
    ],
  },
];

/** Opens with Cmd + Shift + Option + \ (Ctrl + Shift + Alt + \ on Windows and Linux). */
export function DebugMenu() {
  const s = useSyncExternalStore(subscribe, getSettings, () => defaults);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    refresh();
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    const onKey = (e: KeyboardEvent) => {
      // e.code, because Option changes which character the key types
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.altKey && (e.code === "Backslash" || e.code === "IntlBackslash")) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    scheme.addEventListener("change", refresh);
    addEventListener("keydown", onKey);
    return () => {
      scheme.removeEventListener("change", refresh);
      removeEventListener("keydown", onKey);
    };
  }, []);

  // Speeds up or slows down every CSS animation and transition on the page
  useEffect(() => {
    if (s.speed === 1) return;
    let frame = 0;
    const tick = () => {
      document.getAnimations().forEach((a) => a.playbackRate !== s.speed && (a.playbackRate = s.speed));
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(frame);
      document.getAnimations().forEach((a) => (a.playbackRate = 1));
    };
  }, [s.speed]);

  if (!open) return null;
  const button = "rounded-lg bg-white/10 px-3 py-1.5 transition-colors hover:bg-white/20";
  return (
    <aside aria-label="Debug menu" data-no-tip data-lenis-prevent className="debug fixed right-4 top-4 z-[105] max-h-[calc(100dvh-32px)] w-[min(300px,calc(100vw-32px))] overflow-y-auto rounded-3xl bg-[#17181af2] p-5 text-[13px] text-white shadow-[0_24px_60px_-12px_#0009,inset_0_0_0_1px_#ffffff1f] backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-[-.6px]">debug menu/</h2>
        <button type="button" onClick={() => setOpen(false)} className={button}>Close</button>
      </div>

      <fieldset className="mt-4">
        <legend className="mb-1.5 text-white/60">theme/</legend>
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-white/10 p-1">
          {(["system", "light", "dark"] as const).map((t) => (
            <button key={t} type="button" aria-pressed={s.theme === t} onClick={() => setSettings({ theme: t })} className={`rounded-lg py-1.5 capitalize ${s.theme === t ? "bg-white text-black" : "hover:bg-white/10"}`}>{t}</button>
          ))}
        </div>
      </fieldset>

      {GROUPS.map((group) => (
        <fieldset key={group.title} className="mt-4">
          <legend className="mb-1 text-white/60">{group.title}</legend>
          {group.controls.map((c) =>
            c.kind === "switch" ? (
              <label key={c.key} className="flex items-center justify-between py-1.5">
                {c.label}
                <input type="checkbox" role="switch" checked={s[c.key]} onChange={(e) => setSettings({ [c.key]: e.target.checked })} />
              </label>
            ) : (
              <label key={c.key} className="block py-1.5">
                <span className="flex justify-between">{c.label}<output className="tabular-nums text-white/60">{s[c.key]}{c.unit}</output></span>
                <input type="range" min={c.min} max={c.max} step={c.step} value={s[c.key]} onChange={(e) => setSettings({ [c.key]: Number(e.target.value) } as Partial<Settings>)} />
              </label>
            ),
          )}
        </fieldset>
      ))}

      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => setSettings(defaults)} className={button}>Reset all</button>
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText(JSON.stringify(s, null, 2)).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); })}
          className={button}
        >
          {copied ? "Copied" : "Copy settings"}
        </button>
      </div>
    </aside>
  );
}
