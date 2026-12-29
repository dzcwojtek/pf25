"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { popLetters, readLetters, type Letter } from "@/lib/letter-pop";
import { HeroIntro } from "./HeroIntro";

const PIXELS = ["#d9dadd", "#b9bbc0", "#e8e8ea", "#a7a9af", "#cfd0d4", "#8f9198", "#c4c6cb", "#dedfe2", "#9da0a6", "#b1b3b9"];

/** A pixelated word, because this is a family portfolio. */
function Censored() {
  return (
    <span role="img" aria-label="(bleep)" className="mx-1 inline-grid grid-cols-5 overflow-hidden rounded-[calc(2*var(--u))] align-middle">
      {PIXELS.map((c, i) => <span key={i} className="size-[calc(5*var(--u))]" style={{ background: c }} />)}
    </span>
  );
}

/** The hero name. The sticker swaps it for its pronunciation and back. */
export function HeroName() {
  const [spoken, setSpoken] = useState(false);
  // drawing: the animation plays; settling: the real name fades in; done: the animation is gone
  const [stage, setStage] = useState<"drawing" | "settling" | "done">("drawing");
  const onHandover = useCallback(() => setStage((s) => (s === "drawing" ? "settling" : s)), []);
  const onDone = useCallback(() => setStage("done"), []);

  const title = useRef<HTMLHeadingElement>(null);
  const name = useRef<HTMLSpanElement>(null);
  const sticker = useRef<HTMLButtonElement>(null);
  const before = useRef<{ letters: Letter[]; stickerX: number } | null>(null);
  const stop = useRef<(() => void) | null>(null);

  const swap = () => {
    stop.current?.();
    if (title.current && name.current && sticker.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      before.current = { letters: readLetters(name.current, title.current), stickerX: sticker.current.getBoundingClientRect().left };
    }
    setSpoken((s) => !s);
  };

  // The new text is in place: hide it, play the letters over it, then show it
  useLayoutEffect(() => {
    const was = before.current;
    const [h1, text, button] = [title.current, name.current, sticker.current];
    before.current = null;
    if (!was || !h1 || !text || !button) return;
    text.style.color = "transparent";
    stop.current = popLetters(h1, was.letters, readLetters(text, h1), () => { text.style.color = ""; });
    // The two texts differ in width, so the sticker glides to its new spot
    const moved = was.stickerX - button.getBoundingClientRect().left;
    if (Math.abs(moved) > 1) button.animate({ translate: [`${moved}px 0`, "0 0"] }, { duration: 560, easing: "cubic-bezier(.3, 1.35, .5, 1)" });
  }, [spoken]);

  return (
    <div data-stage={stage} className="hero relative flex flex-col items-start gap-3 md:flex-row md:gap-0">
      <h1 ref={title} className="relative text-[clamp(38px,11vw,48px)] lg:text-[length:calc(48*var(--u))] font-semibold leading-[1.1] tracking-[-.03125em] text-ink">
        <span ref={name} className="hero-name block">{spoken ? <span className="text-[.82em]">/VOY-tek JYEH-jeets/</span> : "wojtek dziedzic"}</span>
        {stage !== "done" && <HeroIntro onHandover={onHandover} onDone={onDone} />}
      </h1>
      <button
        ref={sticker}
        type="button"
        data-tip={spoken ? "Spell it" : "Teach me"}
        onClick={swap}
        className="hero-sticker rise dash-ring whitespace-nowrap rounded-xl border border-line bg-raised px-2.5 py-2 text-xs text-soft shadow-[0_4px_4px_#2c2d350f] transition duration-200 ease-pop hover:text-strong active:scale-95 md:-ml-6 md:-mt-3 md:py-1.5 md:rotate-[7deg]"
      >
        how the <Censored /> do you {spoken ? "spell" : "pronounce"} this?
      </button>
    </div>
  );
}
