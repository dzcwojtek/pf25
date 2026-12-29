"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { site, socials } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

/** Place in the page-load sequence. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

type Props = { page: "home" | "talks" | "case" | "other"; caseLabel?: string; nextHref?: string };

function Socials() {
  return (
    <div className="flex gap-1 lg:flex-col">
      {socials.map((s, i) => (
        <a key={s.label} data-tip={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} style={order(i + 5)} className="rise dark-btn flex size-11 items-center justify-center lg:size-8">
          <img src={s.icon} alt="" width={16} height={16} className="size-4" />
        </a>
      ))}
    </div>
  );
}

export function Nav({ page, caseLabel, nextHref }: Props) {
  const [open, setOpen] = useState(false);
  const [past, setPast] = useState(page !== "home");
  const [inWork, setInWork] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (page === "home") {
        setPast(scrollY > 200);
        setInWork((document.getElementById("work")?.getBoundingClientRect().top ?? Infinity) < innerHeight / 2);
      }
      // Reading progress: the line next to the project name fills from top to bottom
      const max = document.documentElement.scrollHeight - innerHeight;
      const read = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      document.querySelectorAll<HTMLElement>("[data-progress]").forEach((el) => (el.style.scale = `1 ${read}`));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [page, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const item = (active = false) => `rise dash block py-3 text-2xl tracking-[calc(-.5*var(--u))] lg:py-1 lg:text-sm lg:leading-[calc(18*var(--u))] ${active ? "text-ink" : "text-muted"}`;
  const close = () => setOpen(false);
  const rule = <span aria-hidden className="my-3 block w-6 border-t border-dashed border-line lg:my-2" />;

  const links = (
    <>
      {page === "case" ? (
        <>
          <a href="#main" data-tip="Back to top" onClick={close} style={order(1)} className="rise dash relative my-2 block w-fit max-w-60 pl-2 text-lg font-semibold leading-5 tracking-[calc(-.5*var(--u))] text-ink lg:max-w-[calc(96*var(--u))] lg:text-sm lg:leading-[calc(18*var(--u))]">
            <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-line" />
            <span aria-hidden data-progress style={{ scale: "1 0" }} className="absolute inset-y-0 left-0 w-[1.5px] origin-top bg-strong" />
            {caseLabel}
          </a>
          <Link href="/#work" data-tip="See all work" style={order(2)} onClick={close} className={item()}>all work</Link>
          {nextHref && <Link href={nextHref} data-tip="See next project" style={order(3)} onClick={close} className={item()}>next project</Link>}
        </>
      ) : (
        <>
          <Link href="/#work" data-tip="See my work" style={order(1)} onClick={close} className={item(inWork)}>work</Link>
          <Link href="/talks" data-tip={page === "talks" ? "" : "See my talks"} style={order(2)} onClick={close} aria-current={page === "talks" ? "page" : undefined} className={item(page === "talks")}>talks</Link>
          <Link href="/#about" data-tip="Read my story" style={order(3)} onClick={close} className={item()}>about me</Link>
        </>
      )}
      {rule}
      <a href={`mailto:${site.email}`} style={order(4)} className={`${item()} mb-2 lg:mb-1`}>let&apos;s talk</a>
      <Socials />
      <ThemeToggle order={9} />
    </>
  );

  return (
    <>
      {/* Desktop: fixed on the left */}
      <header className="side-menu fixed top-[15vh] z-40 hidden w-[calc(110*var(--u))] lg:block">
        <div className={`grid transition-all duration-300 ease-glide ${past ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr] opacity-0"}`}>
          <div className={`min-h-0 ${past ? "" : "overflow-hidden"}`}>
            <Link href="/" data-tip="Go home" className="rise dash mb-1.5 block w-fit text-xl font-medium leading-6 tracking-[calc(-.5*var(--u))] text-strong">wojtek<br />dziedzic</Link>
          </div>
        </div>
        <nav aria-label="Main" className="flex flex-col items-start">{links}</nav>
      </header>

      {/* Phones and tablets: a bar with a menu */}
      <header className={`sticky top-0 z-50 lg:hidden ${open ? "bg-paper" : "bg-paper/90 backdrop-blur-md"}`}>
        <div className="column flex h-16 items-center justify-between">
          <Link href="/" data-tip="Go home" onClick={close} className="dash text-lg font-medium tracking-[calc(-.5*var(--u))] text-strong">wojtek dziedzic</Link>
          <button type="button" data-tip={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="dark-btn h-11 px-4 text-sm">
            {open ? "close" : "menu"}
          </button>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Main" className="[--step:45ms] column absolute inset-x-0 top-16 !w-full border-b border-dashed border-line bg-paper px-5 pb-6 pt-2">
            {links}
          </nav>
        )}
      </header>
    </>
  );
}
