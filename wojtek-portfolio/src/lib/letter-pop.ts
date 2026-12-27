/**
 * Swaps one line of text for another letter by letter: the old letters shoot up and out of focus,
 * the new ones rise in small and blurred, overshoot, and settle.
 * The motion is modelled on "Number pop-in" from transitions.dev. Distances are in em, so it fits any size.
 */
const STEP = 22; // ms between neighbouring letters
const LEAVE_MS = 160;
const ENTER_MS = 620;
const ENTER_DELAY = 50; // new letters start just after the old ones go

export type Letter = { char: string; left: number; top: number; size: string };

/** Where each letter of `el` sits, relative to `root` */
export function readLetters(el: Element, root: Element): Letter[] {
  const base = root.getBoundingClientRect();
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const letters: Letter[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? "";
    const size = getComputedStyle(node.parentElement!).fontSize;
    for (let i = 0; i < text.length; i++) {
      if (!text[i].trim()) continue;
      const range = document.createRange();
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const box = range.getBoundingClientRect();
      letters.push({ char: text[i], left: box.left - base.left, top: box.top - base.top, size });
    }
  }
  return letters;
}

const LEAVE: Keyframe[] = [
  { transform: "none", opacity: 1, filter: "blur(0)", easing: "cubic-bezier(.6, 0, .4, 1)" },
  { transform: "translateY(-.52em) scale(.7)", opacity: 0, filter: "blur(.13em)" },
];
const ENTER: Keyframe[] = [
  { offset: 0, transform: "translateY(.52em) scale(.7)", opacity: 0, filter: "blur(.13em)", easing: "cubic-bezier(.45, 0, .5, 1)" },
  { offset: 0.38, transform: "translateY(-.04em) scale(1.03)", opacity: 1, filter: "blur(.04em)", easing: "ease-in-out" },
  { offset: 0.66, transform: "translateY(.007em) scale(.995)", opacity: 1, filter: "blur(0)", easing: "ease-in-out" },
  { offset: 1, transform: "none", opacity: 1, filter: "blur(0)" },
];

/** Plays the swap in a layer over `root`. Returns a function that ends it early. */
export function popLetters(root: HTMLElement, from: Letter[], to: Letter[], onEnd: () => void) {
  const layer = document.createElement("span");
  layer.className = "letter-pop";
  layer.setAttribute("aria-hidden", "true");
  const play = (letters: Letter[], frames: Keyframe[], duration: number, delay: number) =>
    letters.map(({ char, left, top, size }, i) => {
      const span = document.createElement("span");
      span.textContent = char;
      Object.assign(span.style, { left: `${left}px`, top: `${top}px`, fontSize: size });
      layer.append(span);
      return span.animate(frames, { duration, delay: delay + i * STEP, fill: "both" });
    });
  root.append(layer);
  const all = [...play(from, LEAVE, LEAVE_MS, 0), ...play(to, ENTER, ENTER_MS, ENTER_DELAY)];

  let ended = false;
  const end = () => {
    if (ended) return;
    ended = true;
    layer.remove();
    onEnd();
  };
  Promise.all(all.map((a) => a.finished)).then(end, () => {});
  return end;
}
