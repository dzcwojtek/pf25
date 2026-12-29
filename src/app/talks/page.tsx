import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Footer } from "@/components/Footer";
import { MediaView } from "@/components/MediaView";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { Tag } from "@/components/Tag";
import { talks, type Talk } from "@/content/talks";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  title: "Talks",
  description: "Talks by Wojtek Dziedzic on UX, design craft, and all things product.",
};

const Icon = ({ src }: { src: string }) => <img src={src} alt="" className="inline-block size-[1.3em] object-contain align-[-.25em]" />;

/** Place in the page-load sequence. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

function TalkEntry({ talk }: { talk: Talk }) {
  const inner = (
    <>
      {talk.media.length > 0 && (
        <div aria-hidden className="hidden min-[1330px]:mouse:block">
          {talk.media.map((m, i) => <div key={i} className="talk-pic"><MediaView media={m} /></div>)}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <span className="flex items-center gap-5">
          {talk.logos.map((l) => <img key={l.alt} src={l.src} alt={l.alt} className="mono-logo h-[calc(22*var(--u))] w-auto" />)}
        </span>
        <span className="flex flex-wrap gap-0.5">{talk.tags.map((t) => <Tag key={t}>{t}</Tag>)}</span>
      </div>
      <h2 className="pt-3 text-xl font-medium leading-[1.3] tracking-[calc(-1*var(--u))] text-ink">{talk.title}</h2>
      <p className="pt-1 text-[length:calc(15*var(--u))] leading-[1.4] tracking-[calc(-.3*var(--u))] text-soft transition-colors group-hover:text-body">{talk.body}</p>
      {talk.href && <p className="pt-3 text-sm font-medium text-ink underline underline-offset-4 mouse:hidden">Watch recording</p>}
      {talk.media.length > 0 && (
        <div aria-hidden className="-mx-5 mt-4 flex snap-x gap-2 overflow-x-auto px-5 min-[1330px]:mouse:hidden">
          {talk.media.map((m, i) => (
            <div key={i} className="relative aspect-video w-[calc(220*var(--u))] shrink-0 snap-center overflow-hidden rounded-2xl bg-[#e9eaec]"><MediaView media={m} /></div>
          ))}
        </div>
      )}
    </>
  );
  const cls = "talk group relative block rounded-2xl outline-1 outline-offset-[10px] outline-transparent outline-dashed transition-[outline] duration-200 hover:outline-[var(--dash)] hover:outline-offset-[16px]";
  return talk.href ? (
    <a href={talk.href} target="_blank" rel="noreferrer" data-tip="Watch recording" className={cls}>{inner}</a>
  ) : (
    <article className={cls}>{inner}</article>
  );
}

export default function Talks() {
  return (
    <>
      <Nav page="talks" />
      <main id="main" className="column">
        <div className="pt-14 lg:pt-[23vh]">
          <h1 style={order(1)} className="rise text-xl tracking-[calc(-1*var(--u))]">
            wojtek dziedzic/
            <span className="block text-[length:calc(32*var(--u))] font-semibold leading-[1.3] tracking-[calc(-1.5*var(--u))] text-ink">talks</span>
          </h1>
          <div className="ticks relative mt-4 space-y-2 py-1 text-lg leading-[1.45] tracking-[calc(-.7*var(--u))] sm:text-xl sm:leading-[1.4] sm:tracking-[calc(-1*var(--u))]">
            <p className="rise" style={order(2)}>
              I frequently do public speaking at various events where I share my thoughts on UX, design craft, and all things product. I always ensure my decks are{" "}
              <Icon src={img("6aca93ca96fccf588a881926_Frame 2.png")} /> visually stunning and backed by <Icon src={img("6aca93ca5f21a498cf810c85_Frame 3.png")} /> a strong narrative foundation with{" "}
              <Icon src={img("6aca93caae1ad63098d96244_Frame 1.png")} /> witty humor throughout.
            </p>
            <p className="rise" style={order(3)}>Below is a small selection of my talks, with recordings if you&apos;re curious to see more!</p>
          </div>
        </div>
        <div style={order(5)} className="rise flex flex-col gap-20 pt-24 lg:pt-44">
          {talks.map((t) => <Reveal key={t.title} className="talk-line relative hover:z-10"><TalkEntry talk={t} /></Reveal>)}
        </div>
      </main>
      <Footer />
    </>
  );
}
