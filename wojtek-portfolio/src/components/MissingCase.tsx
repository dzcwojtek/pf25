"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { site } from "@/content/site";
import { holdScroll } from "./SmoothScroll";

const EXIT_MS = 180;

/** A work tile whose case study isn't written yet. Clicking it opens a modal that says so. */
export function MissingCaseCard({ name, className, style, children }: { name: string; className: string; style: CSSProperties; children: ReactNode }) {
  const tile = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <div
        ref={tile}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        data-tip="Coming soon"
        className={`${className} cursor-pointer`}
        style={style}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </div>
      {open && createPortal(<Modal name={name} onClosed={() => { setOpen(false); tile.current?.focus({ preventScroll: true }); }} />, document.body)}
    </>
  );
}

function Modal({ name, onClosed }: { name: string; onClosed: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [leaving, setLeaving] = useState(false);
  const close = () => setLeaving(true);

  useEffect(() => {
    box.current!.focus({ preventScroll: true });
    holdScroll(true);
    return () => holdScroll(false);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const id = setTimeout(onClosed, EXIT_MS);
    return () => clearTimeout(id);
  }, [leaving, onClosed]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return close();
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(e.key)) return e.preventDefault();
    if (e.key !== "Tab") return;
    // Keep keyboard focus inside the modal
    const items = [...box.current!.querySelectorAll<HTMLElement>("a, button")];
    const first = items[0];
    const last = items[items.length - 1];
    const at = document.activeElement;
    if (e.shiftKey && (at === first || at === box.current)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
  };

  return (
    <div className="modal" data-leaving={leaving} onKeyDown={onKeyDown} onClick={(e) => e.target === e.currentTarget && close()}>
      <div ref={box} role="dialog" aria-modal="true" aria-labelledby="missing-title" aria-describedby="missing-text" tabIndex={-1} className="modal-box">
        <span aria-hidden className="text-[40px] leading-none">🚧</span>
        <h2 id="missing-title" className="pt-8 text-2xl font-semibold leading-[1.2] tracking-[-1.2px] text-ink">this case study doesn&apos;t exist yet/</h2>
        <p id="missing-text" className="pt-2 text-base leading-[1.45] tracking-[-.3px]">
          I haven&apos;t written up {name} yet, but I&apos;m happy to walk you through it if you&apos;re curious.
        </p>
        <div className="flex gap-2 pt-7">
          <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Tell me more about ${name}`)}`} data-tip="Write to me" className="dark-btn flex h-11 items-center px-4 text-sm">let&apos;s talk</a>
          <button type="button" data-tip="" onClick={close} className="dash-ring h-11 rounded-xl bg-tag px-4 text-sm text-ink">Close</button>
        </div>
      </div>
    </div>
  );
}
