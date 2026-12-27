"use client";

import type { CSSProperties } from "react";
import { setSettings } from "@/lib/settings";

/** The site starts in light mode. A click switches it and the choice is remembered. */
export function ThemeToggle({ order }: { order: number }) {
  return (
    <button
      type="button"
      data-tip="Flip the switch"
      style={{ "--i": order } as CSSProperties}
      onClick={() => setSettings({ theme: document.documentElement.dataset.theme === "dark" ? "light" : "dark" })}
      className="rise dash mt-3 block py-3 text-2xl tracking-[-.5px] text-muted lg:mt-2 lg:py-1 lg:text-sm lg:leading-[18px]"
    >
      <span className="only-light">dark mode</span>
      <span className="only-dark">light mode</span>
    </button>
  );
}
