"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { getSettings } from "@/lib/settings";

const LEAVE_MS = 300;
const LIFT = 32; // px the old page moves up while it blurs away
/** If the next page hasn't arrived by then, load it the ordinary way. */
const RESCUE_MS = 8000;

/** The blocks on screen. Blurring only these, not a page many screens tall, keeps the motion smooth. */
function visibleBlocks(el: Element): Element[] {
  const { top, bottom, height } = el.getBoundingClientRect();
  if (!height || bottom < 0 || top > innerHeight) return [];
  if (height > innerHeight * 1.5 && el.children.length) return [...el.children].flatMap(visibleBlocks);
  return [el];
}

/** Blurs, fades and lifts the current page away. The mobile top bar stays, as every page has it. */
async function leave() {
  const parts = [...document.querySelectorAll("main, body > footer, .side-menu")];
  const options: KeyframeAnimationOptions = { duration: LEAVE_MS, easing: "cubic-bezier(.45, 0, .75, .4)", fill: "forwards" };
  const motions = [
    ...parts.map((el) => el.animate({ opacity: 0 }, options)),
    ...parts.flatMap(visibleBlocks).map((el) => el.animate({ filter: "blur(12px)", translate: `0 -${LIFT}px` }, options)),
  ];
  const { speed } = getSettings();
  motions.forEach((m) => (m.playbackRate = speed));
  // The timer covers a tab in the background, where animations don't finish
  await Promise.race([Promise.all(motions.map((m) => m.finished)), new Promise((done) => setTimeout(done, LEAVE_MS / speed + 150))]);
  return () => motions.forEach((m) => m.cancel());
}

/** Plays between pages: the old one leaves, then the new one comes in with the "rise" animations from globals.css. */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const settle = useRef<(() => void) | null>(null);
  const shown = useRef(pathname);

  // The new page is in place but not painted yet
  useLayoutEffect(() => {
    if (shown.current === pathname) return;
    shown.current = pathname;
    settle.current?.();
  }, [pathname]);

  useEffect(() => {
    const html = document.documentElement;
    let leaving = false;
    let restore = () => {};
    let rescue: ReturnType<typeof setTimeout>;

    settle.current = () => {
      clearTimeout(rescue);
      restore();
      restore = () => {};
      leaving = false;
      delete html.dataset.leaving;
    };

    const onClick = async (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link || link.origin !== location.origin || link.target || link.hasAttribute("download")) return;
      if (link.pathname === location.pathname && !leaving) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (leaving) return;
      leaving = true;
      const from = location.pathname;
      const href = link.pathname + link.search + link.hash;
      router.prefetch(href);
      html.dataset.leaving = "";
      html.dataset.moved = "";
      const undo = await leave();
      // Back was pressed meanwhile, so another page is already showing
      if (!leaving || location.pathname !== from) return undo();
      restore = undo;
      rescue = setTimeout(() => location.assign(href), RESCUE_MS);
      router.push(href);
    };
    const onBack = () => (html.dataset.moved = "");
    // Coming back through the browser's page cache
    const onShow = (e: PageTransitionEvent) => e.persisted && settle.current?.();

    document.addEventListener("click", onClick, true);
    addEventListener("popstate", onBack);
    addEventListener("pageshow", onShow);
    return () => {
      document.removeEventListener("click", onClick, true);
      removeEventListener("popstate", onBack);
      removeEventListener("pageshow", onShow);
      settle.current?.();
    };
  }, [router]);

  return null;
}
