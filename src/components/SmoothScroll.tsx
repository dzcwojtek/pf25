"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getSettings, subscribe } from "@/lib/settings";

let lenis: Lenis | null = null;
let held = false;

/** Glides to an element, or jumps there when smooth scrolling is off. */
export function glideTo(el: Element) {
  if (lenis) lenis.scrollTo(el as HTMLElement, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else el.scrollIntoView({ block: "start" });
}

/** Freezes the page behind a modal or during the entry animation. */
export function holdScroll(hold: boolean) {
  held = hold;
  if (held) lenis?.stop();
  else lenis?.start();
}

/** Smooth wheel and trackpad scrolling. Touch screens keep their own, and reduced motion turns it off. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const configure = () => {
      const { smooth, glide } = getSettings();
      if (!smooth) {
        lenis?.destroy();
        lenis = null;
      } else if (lenis) lenis.options.lerp = glide;
      else {
        lenis = new Lenis({ lerp: glide, autoRaf: true });
        if (held) lenis.stop();
      }
    };
    configure();
    const unsubscribe = subscribe(configure);
    // Leaving mid-glide would carry the momentum into the next page
    const halt = () => lenis?.scrollTo(scrollY, { immediate: true, force: true });

    // Links to a section of the current page glide there
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link || link.origin !== location.origin || link.target) return;
      if (link.pathname !== location.pathname) return halt();
      if (!link.hash) return;
      // #about has to open first, so Bio.tsx scrolls to it
      if (link.hash === "#about") return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      if (link.hash === "#main") lenis ? lenis.scrollTo(0, { duration: 1.4 }) : scrollTo(0, 0);
      else {
        history.replaceState(history.state, "", link.hash);
        glideTo(target);
      }
    };
    document.addEventListener("click", onClick, true);
    addEventListener("popstate", halt);
    return () => {
      document.removeEventListener("click", onClick, true);
      removeEventListener("popstate", halt);
      unsubscribe();
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Page height changes with the page
  useEffect(() => lenis?.resize(), [pathname]);

  return null;
}
