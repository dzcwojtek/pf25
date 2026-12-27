import type { ReactNode } from "react";
import type { Video } from "@/lib/media";

/** How an image sits in its card: a width in % (centered, cropped by the card), or filling it. */
export type Picture = { kind: "image"; src: string; width?: number; fill?: "cover" | "height" };
export type Media = Picture | Video;

export type Card = {
  media: Media;
  /** Blurred version that fades in behind the description on hover. */
  hover?: string;
  text: string;
  /** "light" = light card with dark text, "dark" = the opposite. */
  tone?: "light" | "dark";
  /** Card height as a % of its width. Leave out to match the neighbouring card. */
  ratio?: number;
  /** Fills both rows of a two-row grid, on the given side. */
  tall?: "left" | "right";
  /** Work cards only. */
  logo?: { src: string; alt: string; width: number };
  tags?: string[];
  title?: string;
  href?: string;
  /** For cards without an href: how the "no case study yet" modal refers to the project. */
  missing?: string;
};

/** cols is a CSS grid-template-columns value; leave out for one full-width card. */
export type Row = { cols?: string; cards: Card[] };

export type CaseStudy = {
  slug: string;
  navLabel: string;
  title: string;
  metaTitle: string;
  logo: { src: string; alt: string };
  summary: string;
  years: string;
  responsibilities: string;
  tags: string[];
  showreel: Media[];
  cover: string;
  problem: { title: string; body: string; rows: Row[] };
  process: { title: string; body: string; steps: { title: string; body: string }[]; rows: Row[] };
  results: { title: string; body: string; rows: Row[] };
  leftOut: { intro: string; items: { emoji: string; title: string; body: ReactNode }[] };
  next: string;
};
