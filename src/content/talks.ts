import { img, talkVid } from "@/lib/media";
import type { Media } from "./types";

const pic = (src: string): Media => ({ kind: "image", src, fill: "cover" });
const waysConf = { src: img("6abfa5654b4471477800d0ff_d2bfc9d49ef73879cbd8d13018a1db41_Logo WaysConf_white.svg"), alt: "WaysConf" };

export type Talk = {
  logos: { src: string; alt: string }[];
  title: string;
  body: string;
  tags: string[];
  href?: string;
  /** Up to four, shown around the talk on hover: top left, bottom left, top right, bottom right. */
  media: Media[];
};

export const talks: Talk[] = [
  {
    logos: [{ src: img("689ba960e8554c2c27e6359a_Config.svg"), alt: "Config" }],
    title: "Pitch Perfect: How to Present Ideas and Cut Through the Noise",
    body: "Whenever I give a talk, I always get asked for tips on making presentations. So, I made a talk about giving talks. This session is a witty exploration of how to pitch design concepts effectively and communicate ideas with slide decks... while I dissect the talk as I give it, for extra pizzazz.",
    tags: ["Making Presentations", "San Francisco", "May 2025"],
    href: "https://www.youtube.com/watch?v=8B5JbsnauLg",
    media: [
      talkVid("6acb383bae8c81a4905d85b6_Slide1B"),
      pic(img("6abfa943faa7a4aa0ef2adca_7T0A3304.jpg")),
      talkVid("6acb38b81199ab5fcca94dc7_Slide1C"),
      pic(img("6aca976d19074b848284df60_Slide1A.avif")),
    ],
  },
  {
    logos: [{ src: img("6abfa73df43d3bdaa54bfed8_ce95d46ddcaaaae7db9d60a9332d37ab_UXDX-logo.svg"), alt: "UXDX" }],
    title: "Leading a Local Chapter of UXDX",
    body: "While I like making presentations, I also like helping others make their own talks even greater. I partnered with UXDX to help them establish a presence in Warsaw. Under the UXDX brand, I organized and facilitated meetups featuring speakers from Google, Zendesk, and ICEYE.",
    tags: ["Community Outreach", "Warsaw", "2024 - 2026"],
    media: [
      pic(img("6acb4a0c3715fdc4308c1ae6_IMG_5860.avif")),
      pic(img("6acb4b41509e29f34ee9d1a2_1760514583440.avif")),
      pic(img("6acb4bbc968645fd9f0cb834_0A160DEF-6DEA-41AC-923A-0E7B0E3B380B_1_105_c.avif")),
      pic(img("6acb4a815dddc872242fdfdd_IMG_6076.avif")),
    ],
  },
  {
    logos: [{ src: img("6abfa58ef43d3bdaa54b0126_050eb1ddeee193d9709731be34a64353_crafthub-logo.svg"), alt: "Compass AI & Tech Summit" }],
    title: "In Defense of Slow Work: Developing Craft and Taste as Design Skills",
    body: "Slow work is a hard sell in a business world that already moves at breakneck speed – one that newfangled AI tools promise to make even faster. So, what unique advantages does a design process even offer? This session is a love letter to design as an art form that rewards rigor, even as AI promises shortcuts.",
    tags: ["Design Craft and AI", "Budapest", "October 2026"],
    href: "https://www.youtube.com/watch?v=JL0LVllpIk4",
    media: [
      talkVid("6acb56518cefba012e4ab2af_Screen Recording 2026-10-11 at 11.22.03"),
      pic(img("6ac5e014c2005ca12353e3c3_WiseSep26.jpeg")),
      talkVid("6acb8229f50d04eab3d081d8_Slide3C"),
      talkVid("6acb548231ce4c749ad1933b_TitleSlide1"),
    ],
  },
  {
    logos: [
      { src: img("6abfa621c9450bd4546b2ce3_13798aa559afce96332d4d78147a1790_Group 2055248348.png"), alt: "Berlin Designers Product Meetup" },
      waysConf,
    ],
    title: "Designing Moments: How to Shape Users' Choices and Behaviors",
    body: "A single question often lingers throughout any design process: how can I make it work? Perhaps the answer is so simple it seems completely insignificant at first – a single moment. This session explores how and why individual moments can be a potent tool for delivering value, and how to craft them into your product.",
    tags: ["UX Design", "Berlin, Krakow", "September 2023, October 2024"],
    href: "https://www.youtube.com/watch?v=YauE8J_2jeo",
    media: [
      talkVid("6acb7bf61a0f9d9c6320f82e_Slude3F"),
      pic(img("6acb5a5d4f1bfe253ba481ba_65a7975057eb015c4074cebd_background-2023.webp")),
      talkVid("6acb6322f50d04eab3cb3381_Slide3B"),
      talkVid("6acb624af2094eb23a3387cc_1 - Title Slide"),
    ],
  },
  {
    logos: [waysConf],
    title: "Growth Design in Theory and Practice",
    body: "At Brainly, I worked on the Growth Team and learned a wide range of tactics for improving key metrics through product design. This talk covers those methods in depth and offers practical advice for facilitating them inside your own product teams.",
    tags: ["Growth Design", "Krakow", "September 2022"],
    href: "https://www.youtube.com/watch?v=HKYzGcmEgWw",
    media: [
      talkVid("6acb67810ebe54f4c011fe63_growthdesignslide"),
      pic(img("6acb66afae8c81a49063fb09_311994368_441377004833734_1151007456339155866_n.avif")),
      talkVid("6acb75f64f1bfe253baa6cb1_Slide4A"),
      pic(img("6acb6897f993e067e0f43549_Screenshot 2026-10-11 at 12.43.56.avif")),
    ],
  },
  {
    logos: [{ src: img("6abfa6be6ad45036592c747a_d8e2076b93689403139ca9171f7e1f10_Amplitude_logo 1.svg"), alt: "Amplitude" }],
    title: "Amplitude Product Talks",
    body: "Based on my growth design experience, I was invited to speak at a roundtable hosted by Amplitude. I shared a data-driven approach to product design and showed how to run growth hacking tactics in practice.",
    tags: ["Growth Design", "Warsaw", "January 2023"],
    media: [],
  },
];
