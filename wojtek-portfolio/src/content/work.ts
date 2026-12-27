import { img, vid } from "@/lib/media";
import type { Card, Row } from "./types";

const brainly = { src: img("686994a5c417f8efc5c7cdee_BrainlyBlack.svg"), alt: "Brainly", width: 100 };
const nord = { src: img("6869930effbe7e9ce3006647_NordPassBlack.svg"), alt: "NordPass", width: 100 };
const pic = (src: string) => ({ kind: "image", src, width: 110 }) as const;

const two = "1fr 1fr";
const wideLeft = "1.75fr 1fr";
const wideRight = ".5fr 1fr";

/** The "snippets" tab. A card without an href is not clickable. */
export const snippets: Row[] = [
  {
    cols: two,
    cards: [
      {
        tall: "left",
        logo: brainly,
        tags: ["Strategy", "Motion", "UI", "2023"],
        text: "Redesigning Brainly’s in-app onboarding process presented an awesome opportunity to introduce expressive visuals that resonated with a younger target audience.",
        media: vid("689b5aab83a57a3fe83293f3_BrainlyOnboarding_1"),
        href: "/case-brainly-growth",
      },
      {
        ratio: 60,
        logo: nord,
        tags: ["Design Systems", "2025"],
        text: "The complete redesign of NordPass’ UI required rebuilding the whole design system from scratch.",
        media: pic(img("686992a47fe1fec71a71e363_Nord1.png")),
        hover: img("686a2b6e48b82be1e9b52be7_Nord1-Hover.png"),
        href: "/case-nordpass-redesign",
      },
      {
        ratio: 100,
        tone: "dark",
        logo: { src: img("6864e95de5cae3f23fd35978_Config.svg"), alt: "Config", width: 123 },
        tags: ["Live Talk", "San Francisco", "May 2025"],
        text: "Talk given at Figma’s Config conference. “Pitch Perfect” is a fun, meta-level exploration into how designers can pitch ideas in a way that resonates.",
        media: pic(img("686a2e99cda48fbede251e09_Config1.png")),
        hover: img("686a2e59123a08ffd9be9a23_00e735470ee35830a9bec44531b6abd3_Config1-Hover.png"),
        href: "https://www.youtube.com/watch?v=8B5JbsnauLg",
      },
    ],
  },
  {
    cards: [
      {
        ratio: 60,
        logo: nord,
        tags: ["Complete Redesign", "UX", "Design Systems", "2025"],
        text: "The complete redesign of NordPass’ UI was a massive project that spanned native desktop apps, mobile apps, and browser extensions. It wasn’t just about creating a cohesive UI, but driving alignment and collaboration across multiple teams to deliver a unified product vision.",
        media: pic(img("686b68d11e388267746958db_ce0695c154908fd72e1fd91f7e984f78_Nord2.png")),
        hover: img("686b68d117d329bcec864e72_b6cd29cb8c4e303653fb08979715a619_Nord2-Hover.png"),
        href: "/case-nordpass-redesign",
      },
    ],
  },
  {
    cols: two,
    cards: [
      {
        ratio: 140,
        logo: brainly,
        tags: ["AB-Testing", "Growth Design", "Analytics", "2021→24"],
        text: "I conceptualized and executed tons of incremental improvements and larger-picture strategies to prop up Brainly's growth metrics. Even if they were just simple banner optimizations, these improved relevant metrics by 2-10x… individually!",
        media: pic(img("68d24648f5fe46899867bcf9_Brainly3.png")),
        hover: img("68d2465f4e93586a3b217362_Brainly3-Blur.png"),
        href: "/case-brainly-growth",
      },
      {
        tone: "dark",
        logo: { src: img("689b624567ce6e2096a875c2_WSWhite.svg"), alt: "Workstories", width: 123 },
        tags: ["Interaction Design", "Startups", "2022→25"],
        missing: "the Workstories video editor",
        text: "Workstories' unique product proposition (essentially a blend of TikTok and Slack) required a video-editing user interface that could feasibly fit within a smartphone's limited form factor.",
        media: pic(img("68d2480eac63d5074963e2b9_WS1.png")),
        hover: img("68d2480082188ef43cbeeac5_WS1-Blur.png"),
      },
    ],
  },
  {
    cols: wideLeft,
    cards: [
      {
        ratio: 80,
        logo: nord,
        tags: ["Product Strategy", "UI", "UX", "2025"],
        missing: "NordPass Search",
        text: "Password managers are apps you don’t want to use, but have to use. In practice, users expect to find items as fast as possible, making Search a critical feature. Most of the project was about complex technical planning of the Search’s logic following the “good UX is UX you don’t notice” mantra.",
        media: vid("689b939aa732994e76137fdc_NordSearch_2"),
      },
      {
        logo: { src: img("68d24b92d0e0334f09a34905_EYELP.svg"), alt: "EY and EL Passion", width: 89 },
        tags: ["Prototyping", "UI", "2020"],
        missing: "the Ernst & Young platform",
        text: "One of my earlier works – an employee management platform for Ernst & Young. This is a UI deliberately designed to be ugly… before you click off, the reason is that EY employees used lower-end devices, making visual clarity and load times a priority.",
        media: pic(img("68d2541f9a5f8aebfdb1a0dd_EYELP1.png")),
        hover: img("68d254300f2c7dc528b3b77c_EYELP1-Blur.png"),
      },
    ],
  },
  {
    cards: [
      {
        ratio: 60,
        logo: brainly,
        tags: ["UI/UX", "Strategy", "Growth Design", "2021→23"],
        text: "The payment form is at the center of Brainly’s growth strategies – after all, that’s where users actually make the final purchase decision. I redesigned the process back and forth, with smaller and bigger improvements to follow a long-term product design plan. The payment form was a convergent point of business, product strategy, design, research, and technology – as you can imagine, a lot of the work was just navigating conversations.",
        media: vid("68d242988b7c24c5ef937104_Brainly2"),
        href: "/case-brainly-growth",
      },
    ],
  },
  {
    cols: wideLeft,
    cards: [
      {
        ratio: 80,
        logo: { src: img("689b999570e8cbdf57b5a885_HBOELP.svg"), alt: "HBO and EL Passion", width: 156 },
        tags: ["Concept", "UI", "2020"],
        text: "Concept made for EL Passion, a software agency, to be used in roundtable discussions with HBO. The initiative fell through, but a cool concept of a “digital remote” remains.",
        media: vid("689b9665221638dbaff3f81d_MPEG-4 movie"),
        href: "https://www.behance.net/gallery/86792927/HBO-Max-UX-Research-and-Conceptual-Design",
      },
      {
        logo: nord,
        tags: ["Strategy", "UX", "2025"],
        missing: "the NordPass Security Tools menu",
        text: "Navigation is a crucial part of NordPass, connecting its many different areas. To boost activation rates of the Security Tools, I redesigned them into a single, interactive menu that communicates their value at a glance.",
        media: vid("68f68149ffdc5956ae83e059_Nord6B"),
      },
    ],
  },
  {
    cols: wideRight,
    cards: [
      {
        logo: { src: img("68d3c7f9c20f8ce0ad707746_WSBlack.svg"), alt: "Workstories", width: 82 },
        tags: ["Visuals", "Branding", "2022→25"],
        missing: "the Workstories branding",
        text: "While not something I do frequently, I helped draft some basic branding guidelines for Workstories.",
        media: pic(img("68d3c75e1fe7f95382428806_WS2.png")),
        hover: img("68d3c76cc0d964b6566b816a_WS2-Blur.png"),
      },
      {
        ratio: 80,
        tone: "dark",
        logo: { src: img("689ba44c5ad46e2a4aca6e7c_ELP.svg"), alt: "EL Passion", width: 100 },
        tags: ["Concept", "Motion", "UI", "2021"],
        missing: "the F1 concept app",
        text: "Concept of an F1 app to explore creative ways of incorporating photos and key visuals into UI designs.",
        media: vid("689ba3ee95943c12e43cbb21_F1Video"),
      },
    ],
  },
  {
    cards: [
      {
        ratio: 60,
        logo: brainly,
        tags: ["Complete Redesign", "Strategy", "Growth Design", "2023→24"],
        text: "After 2023, it became clear Brainly’s UI had become cluttered from feature creep. I worked on simplifying the interface while preserving key growth mechanisms, combining product design with research and data-driven decision-making.",
        media: pic(img("68d3fa1ed1deeddbe22f3307_Brainly4.png")),
        hover: img("68d3fa13f253d84fa3d58e39_Brainly4-Blur.png"),
        href: "/case-brainly-growth",
      },
    ],
  },
  {
    cols: two,
    cards: [
      {
        ratio: 125,
        logo: brainly,
        tags: ["AI", "Visual Design", "Analytics", "2021→24"],
        text: "In the early days of generative AI (2023–24), the primary challenge was in communicating its value. To make the technology approachable for young adults and teenagers, I worked on integrating Ginny into the UI to humanize and personalize Brainly’s AI features.",
        media: pic(img("68d3fc95c40486bab23bdf1d_Brainly5.png")),
        hover: img("68d3fc951aef0ae3c740bd29_Brainly5-Blur.png"),
        href: "/case-study-brainly-ai-integration",
      },
      {
        logo: nord,
        tags: ["UI", "Project Management", "2025"],
        text: "Many Nord projects were technically complex, requiring careful scoping and close alignment with engineering. For example, while the 2FA setup flow may look like a straightforward 3-step process, this simplicity required untangling numerous technical constraints behind the scenes.",
        media: pic(img("68d41c67c5f98194a1c1c2ab_Nord5.png")),
        hover: img("68d41c5a9c0f3c73ed286013_Nord5-Blur.png"),
        href: "/case-nordpass-redesign",
      },
    ],
  },
  {
    cards: [
      {
        ratio: 60,
        logo: brainly,
        tags: ["Product Strategy", "Product Design", "AI", "2024"],
        text: "AI wouldn't just be an integral part of Brainly's value proposition, but entirely replace existing core features following a strategy pivot. I led the exploration of this new direction, looking for new, interesting ways to push the envelope of ed-tech. This concept showcases \"Dive Deeper\"—an AI-powered feature that maps out and visualizes how various concepts are connected. (Fun fact: the game InfiniteCraft was a major inspiration for this!)",
        media: pic(img("68f686e8f4e44814e9d1afa3_Brainly6.webp")),
        hover: img("68f686fafa9f57187c43d6a2_4df86d25c593c53213d49a9aee2f4b20_Brainly6-Blur.webp"),
        href: "/case-study-brainly-ai-integration",
      },
    ],
  },
];

/** The "projects" tab. */
export const projects: Card[] = [
  {
    title: "a complete redesign of NordPass",
    logo: nord,
    tags: ["Complete Redesign", "UX", "Design Systems", "2025"],
    text: "The complete redesign of NordPass’ UI was a massive project that spanned native desktop apps, mobile apps, and browser extensions. It wasn’t just about creating a cohesive UI, but driving alignment and collaboration across multiple teams to deliver a unified product vision.",
    media: pic(img("68d44e719428163bfa31bd39_c4785ede96c6092a9d49c5c5d12a65a2_Project1.png")),
    hover: img("68d44e5e518b79ac5d378874_02007f10c4c65ddfdfdeb4253d5c332c_Project1-Blur.png"),
    href: "/case-nordpass-redesign",
    ratio: 60,
  },
  {
    title: "growth strategies and experiments",
    logo: brainly,
    tags: ["Product Research", "Project Management", "Growth Design", "2020→24"],
    text: "At Brainly, I drove numerous incremental improvements that lifted growth metrics by 2–10x… individually! Even if they were simple communication optimizations. While each change delivered measurable impact on its own, they were often part of broader product strategies I conceived and pitched to leadership. My work spanned banners, payment and cancellation flows, onboardings, and other key features that shaped Brainly’s growth.",
    media: pic(img("68d45031a01e61eee66e494b_0ab2242ef6e3abd605fef863f1f5acd1_Project3.png")),
    hover: img("68d45024958a43d6da2d3e84_a6989c6913c400af87889104a98cb584_Project3-Blur.png"),
    href: "/case-brainly-growth",
    ratio: 60,
  },
  {
    title: "integrating AI into the product",
    logo: brainly,
    tags: ["Product Strategy", "Growth Design", "UX", "Visual Design", "2023→24"],
    text: "With AI reshaping edtech, Brainly needed to adapt. I worked on both integrating the new technology into the product and tackling the question of how to communicate its value to users (which in the early days of gen. AI was a legitimate challenge… time sure flies, doesn't it?) The latter heavily relied on a character called Ginny, which humanized and personalized Brainly’s AI features.",
    media: pic(img("68d450cefd864dd76ad0ce18_e104d931c97f03ddc089bc9a8526c979_Project4.png")),
    hover: img("68d450db146ff63a377f3fb2_9da1c07cf489776852faca1a59c87a0d_Project4-Blur.png"),
    href: "/case-study-brainly-ai-integration",
    ratio: 60,
  },
  {
    title: "general product improvements for NordPass",
    logo: nord,
    tags: ["Interaction Design", "UX", "Product Strategy", "2025"],
    missing: "my NordPass improvements",
    text: "Despite a refreshed look, NordPass’ search and navigation were weighed down by feature creep and weak technical foundations. I led efforts to revitalize both, rebuilding their core mechanics from scratch to create solutions that may look simple on the surface but solved deeply complex technical challenges. All of this required intensive planning and collaboration with engineering.",
    media: pic(img("68d4508ab6a35bc5eaa72c7f_6050756d5559e79838bb802478d9ac27_Project2.png")),
    hover: img("68d4509110cca496c337ea8e_5c0e8fabea04687641c54474b93f4695_Project2-Blur.png"),
    ratio: 60,
  },
  {
    title: "designing an entire app from scratch",
    logo: { src: img("68d3c7f9c20f8ce0ad707746_WSBlack.svg"), alt: "Workstories", width: 123 },
    tags: ["Complete Design", "Startups", "Product Strategy", "2022→25"],
    missing: "the Workstories app",
    text: "An app I designed from scratch for a startup. Workstories can be best described as a mix of TikTok and Slack – quick video team updates. The product had two primary UX challenges: fitting an entire video editor on a tiny phone screen, and limited development resources.",
    media: pic(img("68d451075d67c1540d3a8acb_d033ad8f89109bc342571733b0162a8e_Project5.png")),
    hover: img("68d45116a74d706c8b57ec4d_e34f1981cbbfd7c5a4bfc39568933534_Project5-Blur.png"),
    ratio: 60,
  },
];
