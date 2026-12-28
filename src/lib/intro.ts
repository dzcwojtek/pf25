import { holdScroll } from "@/components/SmoothScroll";

/*
 * While the name is being drawn, <html data-intro="wait|playing"> hides everything else and locks scrolling (globals.css).
 * It plays once per visit: not when coming back to the home page, following a link to a section, or with reduced motion.
 */

/** If the page's scripts haven't started by then, the content shows anyway. */
const RESCUE_MS = 4000;

/** Runs inline before first paint, so nothing flashes before the animation. Must not use anything outside itself. */
function boot(rescueMs: number) {
  if (location.pathname !== "/") return;
  const html = document.documentElement;
  const visit = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  if (location.hash || visit?.type === "back_forward" || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    html.dataset.intro = "skip";
    return;
  }
  html.dataset.intro = "wait";
  // A reload partway down the page starts at the top, where the animation is
  history.scrollRestoration = "manual";
  setTimeout(() => {
    if (html.dataset.intro !== "wait") return;
    html.dataset.intro = "skip";
    history.scrollRestoration = "auto";
  }, rescueMs);
}
export const introScript = `(${boot.toString()})(${RESCUE_MS})`;

let played = false;

const toTop = () => {
  if (document.documentElement.dataset.intro === "playing") scrollTo({ top: 0, behavior: "instant" });
};

function scrollbarWidth() {
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;top:0;width:99px;height:99px;overflow:scroll";
  document.body.append(probe);
  const width = probe.offsetWidth - probe.clientWidth;
  probe.remove();
  return width;
}

/** Content that appears under a resting pointer shouldn't react as if it were hovered. Waits for the mouse to move. */
function ignoreRestingPointer() {
  if (!matchMedia("(hover: hover)").matches) return;
  const html = document.documentElement;
  html.dataset.resting = "";
  const onMove = (e: PointerEvent) => {
    if (e.type === "pointermove" && !e.movementX && !e.movementY) return;
    delete html.dataset.resting;
    removeEventListener("pointermove", onMove);
    removeEventListener("pointerdown", onMove);
  };
  addEventListener("pointermove", onMove);
  addEventListener("pointerdown", onMove);
}

/** Clears the stage for the animation. Returns false when it should not play. */
export function beginIntro() {
  const html = document.documentElement;
  const state = html.dataset.intro;
  if (played || state === "skip" || (!state && location.hash) || matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  html.dataset.intro = "playing";
  delete html.dataset.moved;
  // Hiding the scrollbar must not shift the page, so its space is kept where scrollbars take any
  html.style.scrollbarGutter = scrollbarWidth() ? "stable" : "";
  holdScroll(true);
  toTop();
  // On a reload the browser may restore the old position once everything has loaded
  if (document.readyState !== "complete") addEventListener("load", () => requestAnimationFrame(toTop), { once: true });
  return true;
}

/** Brings the page back. `complete` is false when the animation was interrupted. */
export function endIntro(complete: boolean) {
  if (complete) played = true;
  const html = document.documentElement;
  if (html.dataset.intro === "playing") {
    ignoreRestingPointer();
    html.style.scrollbarGutter = "";
    holdScroll(false);
    history.scrollRestoration = "auto";
  }
  delete html.dataset.intro;
}
