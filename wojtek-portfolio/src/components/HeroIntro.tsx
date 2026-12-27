"use client";

import { useLayoutEffect, useRef } from "react";
import { preload } from "react-dom";
import { beginIntro, endIntro } from "@/lib/intro";
import { getSettings } from "@/lib/settings";

/** Lives in public/animations. To change the animation, replace that file. */
const FILE = "/animations/AnimatedEntry.json";
/** Frame where the real name starts to fade in over the drawn one, as on the original site. */
const HANDOVER = 180;
/** If the animation isn't playing by then (slow or no connection), show the page without it. */
const PATIENCE_MS = 2500;

/** The Lottie animation that draws the name on the home page. Plays alone on the page, then hands over to the real heading. */
export function HeroIntro({ onHandover, onDone }: { onHandover: () => void; onDone: () => void }) {
  preload(FILE, { as: "fetch", crossOrigin: "anonymous" });
  const stage = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onHandover, onDone });

  useLayoutEffect(() => {
    const { onHandover, onDone } = callbacks.current;
    const abort = new AbortController();
    let stop = () => {};
    const finish = () => {
      endIntro(true);
      onHandover();
      onDone();
    };
    if (!beginIntro()) return finish();

    const timer = setTimeout(() => {
      abort.abort();
      finish();
    }, PATIENCE_MS);

    Promise.all([
      import("lottie-web/build/player/lottie_light"),
      fetch(FILE, { signal: abort.signal }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`)))),
    ])
      .then(([{ default: lottie }, animationData]) => {
        if (abort.signal.aborted) return;
        clearTimeout(timer);
        const animation = lottie.loadAnimation({ container: stage.current!, renderer: "svg", loop: false, autoplay: true, animationData });
        animation.setSpeed(getSettings().speed);
        stop = () => animation.destroy();
        let handedOver = false;
        animation.addEventListener("enterFrame", () => {
          if (handedOver || animation.currentFrame < HANDOVER) return;
          handedOver = true;
          onHandover();
        });
        animation.addEventListener("complete", () => finish());
      })
      .catch(() => {
        if (abort.signal.aborted) return;
        clearTimeout(timer);
        finish();
      });

    return () => {
      clearTimeout(timer);
      abort.abort();
      stop();
      endIntro(false);
    };
  }, []);

  return <div ref={stage} aria-hidden className="hero-lottie" />;
}
