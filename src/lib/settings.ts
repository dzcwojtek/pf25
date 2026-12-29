/** Everything the debug menu can change. These defaults are what visitors see. */
export const defaults = {
  theme: "light" as "system" | "light" | "dark",
  /** Width of the middle section in px. Text, spacing and tiles all scale with it; 740 is the normal size. */
  middleWidth: 740,
  /** Scale the middle section with the screen: normal size up to 1280px wide, twice that at 2560px. */
  autoScale: false,
  pillsOnHover: true,
  tilt: 4,
  shine: true,
  shineSize: 640,
  tileBlur: 8,
  cursor: true,
  smooth: true,
  glide: 0.085,
  dim: 50,
  backBlur: 4,
  showreelMinSize: 80,
  speed: 1,
  bottomBlur: true,
  guides: true,
};
export type Settings = typeof defaults;
export const STORAGE_KEY = "wd-settings";

/** Writes settings onto <html> for the CSS. Also runs inline before first paint, so it must not use anything outside itself. */
function apply(s: Settings) {
  const html = document.documentElement;
  const dark = s.theme === "dark" || (s.theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  html.dataset.theme = dark ? "dark" : "light";
  // Colour of the browser's own bar on phones
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#131416" : "#fafafa");
  html.dataset.pills = s.pillsOnHover ? "hover" : "always";
  html.dataset.shine = s.shine ? "on" : "off";
  html.dataset.bottomBlur = s.bottomBlur ? "on" : "off";
  html.dataset.guides = s.guides ? "on" : "off";
  // Size of one design pixel in the middle section (see --u in globals.css). In rem, so the browser's text size setting still counts
  html.style.setProperty("--scale", `calc(${+(s.middleWidth / 740).toFixed(4)} * ${s.autoScale ? "max(0.0625rem, min(0.125rem, 100vw / 1280))" : "0.0625rem"})`);
  html.style.setProperty("--dim", 100 - s.dim + "%");
  html.style.setProperty("--back-blur", s.backBlur + "px");
  html.style.setProperty("--shine-size", s.shineSize + "px");
  html.style.setProperty("--tile-blur", s.tileBlur + "px");
}

/** Sets theme and settings before the page paints, so nothing flashes. */
export const bootScript = `document.documentElement.classList.add("js");(${apply.toString()})(Object.assign(${JSON.stringify(defaults)},(()=>{try{return JSON.parse(localStorage.getItem("${STORAGE_KEY}"))}catch{}})()))`;

let current: Settings = defaults;
let loaded = false;
const listeners = new Set<() => void>();

export function getSettings(): Settings {
  if (!loaded && typeof window !== "undefined") {
    loaded = true;
    try {
      current = { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") };
    } catch {}
  }
  return current;
}

export function setSettings(change: Partial<Settings>) {
  current = { ...getSettings(), ...change };
  try {
    // Store only what differs, so later changes to the defaults still reach everyone
    const changed = Object.entries(current).filter(([k, v]) => k in defaults && defaults[k as keyof Settings] !== v);
    if (changed.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(changed)));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {}
  const update = () => {
    apply(current);
    listeners.forEach((fn) => fn());
  };
  if (change.theme && document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(update);
  else update();
}

export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => void listeners.delete(fn);
}

export const refresh = () => apply(getSettings());
