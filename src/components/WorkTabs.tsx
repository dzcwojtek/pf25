"use client";

import { useRef, useState } from "react";

const TABS = ["snippets", "projects"] as const;

export function WorkTabs({ snippets, projects }: { snippets: React.ReactNode; projects: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = [snippets, projects];

  return (
    <div>
      <div role="tablist" aria-label="Work" className="mb-3 flex h-10 items-center gap-4">
        {TABS.map((name, i) => (
          <button
            key={name}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            data-tip={active === i ? "" : `Show ${name}`}
            id={`tab-${name}`}
            aria-selected={active === i}
            aria-controls={`panel-${name}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              const next = 1 - i;
              setActive(next);
              refs.current[next]?.focus();
            }}
            className={`dash py-1.5 text-2xl font-semibold tracking-[calc(-1.2*var(--u))] ${active === i ? "text-strong" : "text-muted"}`}
          >
            {name}
          </button>
        ))}
      </div>
      {TABS.map((name, i) => (
        <div key={name} role="tabpanel" id={`panel-${name}`} aria-labelledby={`tab-${name}`} hidden={active !== i}>
          {panels[i]}
        </div>
      ))}
    </div>
  );
}
