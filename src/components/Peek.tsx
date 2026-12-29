"use client";

import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { preload } from "@/lib/preload";

export type PeekCard = { image: string; text: string; width?: number; height?: number };
type Item = { key: string; word: HTMLElement; label: ReactNode; card: PeekCard; tilt: number; open: boolean };
type Api = { show: (item: Omit<Item, "open" | "tilt">) => void; hide: (key: string) => void };

const Context = createContext<Api | null>(null);
const EXIT_MS = 130; // as long as the leaving motion in globals.css
const MARGIN = 16;
/** A card waits this long for its picture. After that it opens with the text, and the picture fades in when it arrives. */
const WAIT_MS = 700;
/** Every card opens at a random angle between these, in degrees, to the left or right. Phones have less room, so less tilt. */
const TILT = { min: 2, max: 6.5, maxOnPhones: 4 };

/** A random angle that is clearly different from the previous one */
function randomTilt(previous: number) {
  const max = innerWidth < 768 ? TILT.maxOnPhones : TILT.max;
  let tilt: number;
  do {
    tilt = (TILT.min + Math.random() * (max - TILT.min)) * (Math.random() < 0.5 ? -1 : 1);
  } while (Math.abs(tilt - previous) < 1.5);
  return tilt;
}

/**
 * Hosts the cards that open from words in the bio. While one is open a half-transparent sheet in the page
 * colour covers everything (the same as 50% opacity), and only the word and its card sit above it.
 */
export function PeekProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const leaving = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const hide = useCallback((key: string) => {
    clearTimeout(leaving.current.get(key));
    setItems((all) => all.map((i) => (i.key === key ? { ...i, open: false } : i)));
    leaving.current.set(key, setTimeout(() => setItems((all) => all.filter((i) => i.key !== key || i.open)), EXIT_MS));
  }, []);
  const lastTilt = useRef(0);
  const show = useCallback((item: Omit<Item, "open" | "tilt">) => {
    clearTimeout(leaving.current.get(item.key));
    const tilt = (lastTilt.current = randomTilt(lastTilt.current));
    setItems((all) => [...all.filter((i) => i.key !== item.key), { ...item, tilt, open: true }]);
  }, []);
  const [api] = useState<Api>(() => ({ show, hide }));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setItems([]);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <Context.Provider value={api}>
      {children}
      {mounted &&
        createPortal(
          <div aria-hidden>
            <div className="peek-veil" data-open={items.some((i) => i.open)} />
            {items.map((i) => <PeekLayer key={i.key} item={i} />)}
          </div>,
          document.body,
        )}
    </Context.Provider>
  );
}

/** Where the letters themselves sit. The box around them also includes the icon, which can be taller than the line. */
function lettersOf(el: Element) {
  const text = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
  if (!text) return el.getBoundingClientRect();
  const range = document.createRange();
  range.selectNodeContents(text);
  return range.getBoundingClientRect();
}

/** One open card, plus a copy of its word that stays at full strength. Placed in page coordinates so both scroll along. */
function PeekLayer({ item }: { item: Item }) {
  const copy = useRef<HTMLSpanElement>(null);
  const [place, setPlace] = useState<{ word: CSSProperties; card: CSSProperties }>();
  const [pictured, setPictured] = useState(() => preload(item.card.image).ready);
  useEffect(() => {
    let current = true;
    preload(item.card.image).settled.then(() => current && setPictured(true));
    return () => void (current = false);
  }, [item.card.image]);

  useLayoutEffect(() => {
    const measure = () => {
      const r = item.word.getBoundingClientRect();
      const font = getComputedStyle(item.word);
      // The card scales with the rest of the middle section
      const unit = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) || 1;
      const width = (item.card.width ?? 240) * unit;
      const height = (item.card.height ?? 300) * unit;
      const view = { w: document.documentElement.clientWidth, h: innerHeight };
      // Right of the word, or left of it when there is no room; centred on narrow screens
      let left = r.right + 6;
      if (left + width > view.w - MARGIN) left = r.left - width - 6;
      const beside = left >= MARGIN;
      if (!beside) left = Math.max(MARGIN, Math.min(view.w - width - MARGIN, r.left + r.width / 2 - width / 2));
      const lowest = view.h - height - MARGIN;
      let top = Math.max(MARGIN, Math.min(lowest, r.top + r.height / 2 - height * 0.58));
      if (!beside) top = r.top - height - 14 >= MARGIN ? r.top - height - 14 : r.bottom + 14;
      setPlace({
        word: { left: r.left + scrollX, top: r.top + scrollY, height: r.height, fontSize: font.fontSize, letterSpacing: font.letterSpacing },
        card: { left: left + scrollX, top: top + scrollY, width, height, transformOrigin: `${r.left + r.width / 2 - left}px ${r.top + r.height / 2 - top}px` },
      });
    };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [item.word, item.card]);

  // Line the copy up with the real word, letter for letter
  useLayoutEffect(() => {
    const el = copy.current;
    if (!el) return;
    el.style.translate = "";
    const a = lettersOf(item.word);
    const b = lettersOf(el);
    el.style.translate = `${a.left - b.left}px ${a.top - b.top}px`;
  }, [place, item.word]);

  // Hide the real word while its copy is up, so there is never a second, dimmed one behind it
  const ready = place !== undefined;
  useLayoutEffect(() => {
    if (!ready || !item.open) return;
    item.word.style.opacity = "0";
    return () => void (item.word.style.opacity = "");
  }, [ready, item.open, item.word]);

  if (!place) return null;
  return (
    <>
      <div className="peek-word" data-open={item.open} style={place.word}>
        <span ref={copy} className="inline-block whitespace-nowrap" style={{ lineHeight: `${place.word.height}px` }}>
          {item.label}
        </span>
      </div>
      <div className="peek-card" data-open={item.open} style={{ ...place.card, "--tilt": `${item.tilt.toFixed(2)}deg` } as CSSProperties}>
        <img src={item.card.image} alt="" decoding="sync" data-ready={pictured} />
        <p>{item.card.text}</p>
      </div>
    </>
  );
}

/** An underlined word that opens a card on hover, keyboard focus or tap. */
export function Peek({ card, children }: { card: PeekCard; children: ReactNode }) {
  const api = useContext(Context)!;
  const ref = useRef<HTMLSpanElement>(null);
  const key = useId();
  const wanted = useRef(false);

  // Fetch the picture early, but after what's needed to show the page itself
  useEffect(() => {
    const start = () => void preload(card.image);
    if (document.readyState === "complete") return start();
    // Heavy pictures or videos further down can hold up "load", so don't wait for it too long
    const timer = setTimeout(start, 1500);
    addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      removeEventListener("load", start);
    };
  }, [card.image]);

  const show = async () => {
    wanted.current = true;
    const picture = preload(card.image, true);
    if (!picture.ready) await Promise.race([picture.settled, new Promise((done) => setTimeout(done, WAIT_MS))]);
    // The pointer may have moved on in the meantime
    if (wanted.current && ref.current) api.show({ key, word: ref.current, label: children, card });
  };
  const hide = () => {
    wanted.current = false;
    api.hide(key);
  };
  useEffect(() => () => void (wanted.current = false), []);
  return (
    <span
      ref={ref}
      className="peek"
      tabIndex={0}
      aria-describedby={`${key}-text`}
      onPointerEnter={(e) => e.pointerType !== "touch" && show()}
      onPointerLeave={(e) => e.pointerType !== "touch" && hide()}
      onFocus={() => !ref.current!.matches(":hover") || matchMedia("(hover: none)").matches ? show() : undefined}
      onBlur={hide}
    >
      {children}
      <span id={`${key}-text`} hidden>{card.text}</span>
    </span>
  );
}
