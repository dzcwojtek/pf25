import type { CSSProperties } from "react";
import { outline } from "@/lib/cursor-shape";

/** The small "hover to read more" demo in the corner of the case studies. */
export function HoverHint() {
  return (
    <div aria-hidden style={{ "--i": 10 } as CSSProperties} className="rise side-menu fixed bottom-6 z-20 hidden w-[100px] text-center lg:mouse:[@media(min-height:680px)]:block">
      <p className="pb-1.5 text-[10px] text-soft">hover to read more</p>
      <div className="relative h-[110px] overflow-hidden rounded-2xl bg-tag">
        <svg viewBox="0 0 17 17" className="hint-cursor absolute bottom-7 right-6 size-4 fill-soft"><path d={outline({ p: 0, w: 0, ox: 0, oy: 0 })} /></svg>
        <div className="hint-lines absolute inset-x-3 bottom-3 space-y-1.5">
          <span className="block h-1 rounded bg-muted/50" />
          <span className="block h-1 w-2/3 rounded bg-muted/50" />
        </div>
      </div>
    </div>
  );
}
