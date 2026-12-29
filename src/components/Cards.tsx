import Link from "next/link";
import type { CSSProperties } from "react";
import type { Card, Row } from "@/content/types";
import { MediaView } from "./MediaView";
import { MissingCaseCard } from "./MissingCase";
import { Reveal } from "./Reveal";
import { Tag } from "./Tag";
import { Tilt } from "./Tilt";

const isExternal = (href: string) => href.startsWith("http");

function shape(card: Card) {
  return {
    className: `card group ${card.ratio ? "" : "fills"} ${card.tall ? `tall-${card.tall}` : ""}`,
    style: { "--ratio": `${card.ratio ?? (card.tall ? 140 : 100)}%` } as CSSProperties,
  };
}

/** A card on the home page: logo, tags, and a description that opens on hover. */
export function WorkCard({ card }: { card: Card }) {
  const { className, style } = shape(card);
  const dark = card.tone === "dark";
  const inner = (
    <>
      <div className="card-box is-open">
        <Tilt>
          <span className="card-shadow" />
          <div className="card-window">
            <div className={`card-art ${card.media.kind === "video" ? "is-video" : ""}`}><MediaView media={card.media} /></div>
            {card.hover ? (
              <div className="card-art flex items-center justify-center opacity-0 transition-opacity duration-500 ease-out mouse:group-hover:opacity-100 mouse:group-focus-visible:opacity-100">
                <img src={card.hover} alt="" loading="lazy" className="w-[110%] max-w-none shrink-0" />
              </div>
            ) : (
              <div className={`card-veil ${dark ? "is-dark" : ""}`} />
            )}
            <div className="card-shade" />
            <div className="card-shine" />
            {/* Inside the window, so the description is cropped by the tile's edge and nothing else */}
            <div className="card-layer">
              <div className="card-info absolute inset-x-5 bottom-5">
                <div className="card-tags flex flex-wrap gap-0.5">{card.tags?.map((t) => <Tag key={t} dark>{t}</Tag>)}</div>
                <div aria-hidden className={`card-copy hidden mouse:block ${dark ? "text-white" : "text-[#292c35]"}`}>
                  {card.title && <p className="pt-2 text-xl font-semibold tracking-[calc(-1*var(--u))]">{card.title}</p>}
                  <p className="max-w-[calc(640*var(--u))] pt-2 text-sm leading-[1.3]">{card.text}</p>
                </div>
              </div>
            </div>
          </div>
          <span className="card-edge" />
          <span className="card-rim" />
          {card.logo && <img src={card.logo.src} alt={card.logo.alt} className="card-logo absolute left-5 top-5 h-auto" style={{ width: `calc(${card.logo.width} * var(--u))` }} />}
        </Tilt>
      </div>
      <div className="px-2 pb-4 pt-3 mouse:sr-only">
        {card.title && <p className="pb-1 text-lg font-semibold leading-tight tracking-[calc(-.6*var(--u))] text-ink">{card.title}</p>}
        <p className="text-sm leading-[1.4]">{card.text}</p>
      </div>
    </>
  );

  if (!card.href) {
    return <MissingCaseCard name={card.missing ?? "this project"} className={className} style={style}>{inner}</MissingCaseCard>;
  }
  if (isExternal(card.href)) {
    const tip = card.href.includes("youtube") ? "Watch recording" : "See on Behance";
    return <a href={card.href} target="_blank" rel="noreferrer" data-tip={tip} className={className} style={style}>{inner}</a>;
  }
  return <Link href={card.href} data-tip="See full project" className={className} style={style}>{inner}</Link>;
}

/** A card in a case study: artwork with a caption that fades in on hover. */
function CaseCard({ card }: { card: Card }) {
  const { className, style } = shape(card);
  const dark = card.tone === "dark";
  return (
    <figure className={className} style={style}>
      <div className={`card-box ${dark ? "!bg-night" : "!bg-mist"}`}>
        <MediaView media={card.media} />
        <div aria-hidden className="case-blur" />
        <div aria-hidden className={`case-caption ${dark ? "is-dark" : ""}`}>
          <p>{card.text}</p>
        </div>
      </div>
      <figcaption className="px-2 pb-4 pt-3 text-sm leading-[1.4] mouse:sr-only">{card.text}</figcaption>
    </figure>
  );
}

export function CardRows({ rows, variant }: { rows: Row[]; variant: "work" | "case" }) {
  const CardView = variant === "work" ? WorkCard : CaseCard;
  return (
    <div className={`flex flex-col gap-4 ${variant === "work" ? "work-rows" : ""}`}>
      {rows.map((row, i) => (
        <Reveal key={i} withPage={variant === "work" && i === 0} className="relative hover:z-10">
          <div className="grid-row row-lines" style={{ "--cols": row.cols } as CSSProperties}>
            {row.cards.map((card) => <CardView key={card.text} card={card} />)}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
