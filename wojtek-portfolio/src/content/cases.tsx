import Link from "next/link";
import { img, vid } from "@/lib/media";
import type { CaseStudy, Picture } from "./types";

const brainly = { src: img("686994a5c417f8efc5c7cdee_BrainlyBlack.svg"), alt: "Brainly" };
const nord = { src: img("6869930effbe7e9ce3006647_NordPassBlack.svg"), alt: "NordPass" };

/** Full-width artwork (the default in the case studies). */
const pic = (src: string, width = 102): Picture => ({ kind: "image", src, width });
/** Artwork that fills its card. */
const cover = (src: string): Picture => ({ kind: "image", src, fill: "cover" });

const two = "1fr 1fr";
const wideLeft = "1.75fr 1fr";

const nordpass: CaseStudy = {
  slug: "case-nordpass-redesign",
  navLabel: "a complete redesign of NordPass",
  title: "a complete redesign of NordPass/",
  metaTitle: "A complete redesign of NordPass",
  logo: nord,
  summary:
    "Massive project that spanned native desktop apps, mobile apps, and browser extensions. It wasn’t just about creating a cohesive UI, but driving alignment and collaboration across multiple teams to deliver a unified product vision.",
  years: "2024-25",
  responsibilities: "Led the full redesign of NordPass' desktop/web experiences. Helped reestablish the design system.",
  tags: ["UI Design", "Complete Redesign", "UX", "Design Systems", "Interaction Design", "Vibe-Coding", "Motion Design", "Illustrations"],
  showreel: [
    vid("68e7f696851218f70b29bd57_MicroInt 3"),
    pic(img("68e7f951ed31a6e0c4c59a75_Dark Mode.png"), 100),
    pic(img("68d41c67c5f98194a1c1c2ab_Nord5.png"), 100),
    pic(img("686992a47fe1fec71a71e363_Nord1.png"), 100),
  ],
  cover: img("68d44e719428163bfa31bd39_c4785ede96c6092a9d49c5c5d12a65a2_Project1.png"),
  problem: {
    title: "a disjointed and outdated UI",
    body: "The product failed to meet users’ expectations in the visual department, and this lack of polish went beyond stylistic issues and resulted in a subpar and inconsistent UX. Beyond that, the outdated UI prevented many promising concepts from being implemented, and with a poorly enforced design system, designers and developers had to constantly realign even on the most basic elements.",
    rows: [
      {
        cards: [
          {
            ratio: 60,
            tone: "dark",
            media: pic(img("68e804f5485035f2a6a9a993_Image1.png")),
            text: "This is NordPass' UI before I joined the company. The problem is readily apparent at a single glance – the app is just plain ugly. As a result, it suffered from a multitude of UX issues, from feature visibility to accessibility problems.",
          },
        ],
      },
      {
        cols: two,
        cards: [
          {
            ratio: 100,
            media: pic(img("68e8db30743111f238ff73ac_7ef6dae41b38f3854057727337d12340_Image2.png")),
            text: "Inconsistencies were really common across the entire product. The Onboarding process alone had 3 different illustration styles.",
          },
          {
            media: vid("68e94ac565f8b912c2722a10_Image3"),
            text: "The design system wasn’t enforced well, leading to a lot of “freestyling.” Designers and devs had issues aligning on even the most obvious things.",
          },
        ],
      },
    ],
  },
  process: {
    title: "a complete creative and technical refurbishment",
    body: "A complete redesign is the dream of every product designer: to reimagine the entire product from the ground up. It sounds simpl- well no, it doesn't. And it wasn't. The process involved reestablishing the design system from scratch, creating a new modern visual language and design guidelines, and implementing them consistently across all platforms.",
    steps: [
      {
        title: "finding the creative direction/",
        body: "Product facelifts happen only every few years. As such, a significant part of the initiative was just finding a creative direction that wouldn't just be pretty, but also scalable and future-proof.",
      },
      {
        title: "designing the scope/",
        body: "With the entire product needing a visual revamp across 4 platforms, the design process (I had to figure out) was often less about creativity, and more about optimally cutting corners without sacrificing quality.",
      },
      {
        title: "fixing mistakes, step by step/",
        body: "In design, mistakes are almost inevitable, especially in large-scale projects. User-testing confirmed this: while the redesign solved many existing issues, it also surfaced new ones, which I'd then iteratively address.",
      },
    ],
    rows: [
      {
        cards: [
          {
            ratio: 50,
            media: vid("68ea37c97ccb3085d19e94f7_Image7_1"),
            text: "Redesigning an entire product across multiple platforms is a massive undertaking. As a team, we had to prioritize different parts of the apps to address one by one to deliver as much as possible given the deadline. The design system was the most important, as it’s fundamental to the rest of the product.",
          },
        ],
      },
      {
        cols: wideLeft,
        cards: [
          {
            ratio: 60,
            media: vid("68e96177920a1ee8dc9f540a_Image5B_1"),
            text: "Creative exercises and low-fidelity concepts helped explore several possible directions before committing to a final one.",
          },
          {
            media: pic(img("68e95ed7c431166c54c7f530_Image6.png"), 110),
            text: "Moodboarding helped us define our direction — I created cards to align the team on the key aspects we wanted to reflect.",
          },
        ],
      },
      {
        cards: [
          {
            ratio: 40,
            tone: "dark",
            media: pic(img("68e95006b9bccfbb2efacda5_33931f76fdb6cbadf89269ed786827a8_Image4.png")),
            text: "The design process itself is the ol’ reliable (with some on-the-fly tweaks). Given the tight deadline, I worked closely with the development team to deliver as much of the planned scope as possible while staying flexible to tackle any unexpected issues.",
          },
        ],
      },
      {
        cols: wideLeft,
        cards: [
          {
            ratio: 80,
            media: vid("68e96e5cc45c4d79d1ad0fc0_Image6"),
            text: "With AI, you can “vibecode” interactions that more closely resemble what’s achievable in code. Here, I tried out several versions of the header-to-topbar transition on scrolling the Browser Extension.",
          },
          {
            tone: "dark",
            media: pic(img("68e971d7e5f0ebd87546c321_Image7.png"), 100),
            text: "Custom-coded parts of the UI were transformed into reusable, consistent design system components, while the entire design token structure was rebuilt from the ground up. Honestly, I could probably create a case study just about this calendar component.",
          },
        ],
      },
    ],
  },
  results: {
    title: "a brand new day, for both the UI and the 0→1 delivery process",
    body: "The new UI addressed major UX issues — from a confusing, unintuitive navigation to clearer, more consistent visuals and thoughtfully designed microinteractions. The redesign strengthened the design-to-development pipeline through a redone design system that unified designers and developers under the same language of tokens, components, and variables.",
    rows: [
      {
        cards: [
          {
            ratio: 60,
            media: cover(img("68ea4ec4d4d647931d9f2f67_Image11.png")),
            text: "I led the redesign of the web and desktop apps. Although the most significant parts of the UX have been refurbished thanks to careful planning and close dev-design collaboration, more obscure pages only received a general design-system visual update without other major layout changes. Still, a massive change for the better.",
          },
        ],
      },
      {
        cols: wideLeft,
        cards: [
          {
            ratio: 80,
            tone: "dark",
            media: vid("68ea52540d6a20012e44dd73_Image13"),
            text: "The design system saw the most significant update, both visually and on a technical level. Now with a multi-level structure, designers and engineers could speak the same language, vastly speeding up feature delivery.",
          },
          {
            tone: "dark",
            media: pic(img("68ea5071446c33e68c3abe91_Image12.png")),
            text: "The devil’s in the details. A nice redesign requires attention to even the tiniest icons.",
          },
        ],
      },
      {
        cols: two,
        cards: [
          {
            ratio: 80,
            media: cover(img("68ea55a9e10cd5746e4d214d_Image15.png")),
            text: "The illustrations also received a visual overhaul — now aligned with the new brand guidelines, consistent across the product, and more effective at communicating their intended message.",
          },
          {
            ratio: 50,
            media: vid("68ea53d20dc29ae82746d357_Image14"),
            text: "Unfortunately, some of the planned ‘delight’ had to be omitted from the scope. Ultimately, it was a smart prioritizing decision… but it's still sad.",
          },
          {
            tall: "right",
            tone: "dark",
            media: cover(img("68ea85c9c9ce3048cb013392_Image19.png")),
            text: "Looks overwhelming, doesn’t it? It’s easy to glance at the new UI and think, “Nice,” so I included this snippet from the dev-handoff docs to show how much thought went into every tiny spacing and line of text.",
          },
        ],
      },
      {
        cols: ".5fr 1fr",
        cards: [
          {
            tone: "dark",
            media: pic(img("68ea629163c97bfa2563ffb6_fa37552d769cec8216089a9250bfbec4_Image18.png")),
            text: "One particular mistake I made was with the color palette—it was too subtle. Users had difficulty telling different parts of the UI apart. I had to redo all the grays several times before I got it right. An artefact of this is a 1px line separating navigation from the black top bar.",
          },
          {
            ratio: 80,
            media: vid("68ea6048a7b28b1a054b67ee_Image16"),
            text: "Responsiveness was particularly important to get right as it was completely neglected in the old UI.",
          },
        ],
      },
      {
        cards: [
          {
            ratio: 60,
            media: vid("68e7f696851218f70b29bd57_MicroInt 3"),
            text: "Microinteractions are really important in making the UI come alive. I actually have a version of this video with sound on my LinkedIn, if you’re interested.",
          },
        ],
      },
    ],
  },
  leftOut: {
    intro:
      "I keep the case studies relatively simple so they don't take a lot of time to go through (to varying degrees of success). This means this page only describes a tiny sliver of the work I did on the project. In particular, the parts that were either omitted or barely touched on include:",
    items: [
      { emoji: "🔬", title: "microinteractions", body: "I planned and designed several micro-interactions (e.g. entry animations, icons, loading states) to make the new redesigned UI come alive. This isn't just creative work, as all the timings needed to meet UX criteria and actually be implementable. Above, you can even see one of them done in code with AI tools." },
      { emoji: "🧪", title: "user-testing", body: "it's difficult to convey this in a case study, but speaking with users revealed many more issues with the design than mentioned on this page. Those would be iteratively addressed in subsequent version releases." },
      { emoji: "♟️", title: "strategic planning", body: "as redesigning an entire product is a massive undertaking, the project required proper scoping and planning. I often had to reconsider priorities and plan ahead, moving certain UI updates to other projects to free up dev capacity." },
      { emoji: "🤝", title: "teamwork and stakeholder management", body: "an unsung, but incredibly important, part of any design project. Most of my ideas weren't just welcomed with open arms (unbelievable, right?) I often had to defend, pitch, iterate, or scrap them." },
      { emoji: "📱", title: "cross-platform consistency", body: "while my focus was on the desktop/web/browser extension experiences, I still had a hand in redesigning the mobile apps. Parts I didn't directly design, I had to ensure were consistent across the board." },
    ],
  },
  next: "case-brainly-growth",
};

const growth: CaseStudy = {
  slug: "case-brainly-growth",
  navLabel: "growth design for Brainly",
  title: "growth strategies and experiments/",
  metaTitle: "Growth strategies and experiments at Brainly",
  logo: brainly,
  summary:
    "A summary of many different initiatives I led over my 4+ years at Brainly, an edtech market leader. Each focused on one shared goal – driving growth – which required not only strong design and strategic thinking but also skills in many disciplines such as product management, data analysis, or user research.",
  years: "2020-24",
  responsibilities: "Led several initiatives focused on growth and monetization of the product, both from the design and management sides.",
  tags: ["Growth Design", "Illustration", "Data Analytics", "Workshopping", "UI Design", "Prototyping", "User Research", "Motion Design", "Animation"],
  showreel: [
    vid("68d242988b7c24c5ef937104_Brainly2"),
    pic(img("68ebb7c498963664b9be3884_Image13.webp"), 100),
    pic(img("68ebb8d4c982075b45edf20c_9f0f9c2dc5598cd35f31d3ae9770c209_Showreel3.svg"), 100),
    pic(img("68ebb9aa4d49e7e49bc3ef28_1091e72a323463fd09611b9330e954e5_Showreel4.webp"), 100),
  ],
  cover: img("68d45031a01e61eee66e494b_0ab2242ef6e3abd605fef863f1f5acd1_Project3.png"),
  problem: {
    title: "…how do you make users pay, exactly?",
    body: "Brainly had several growth avenues already in place when I joined, like paywalls or ad-banners, but they were far from perfect. The main blockers? A young audience with little money to spend, UX design that didn’t do the product justice, and most importantly, a lack of a strong design process to address these. The premium plans weren't well explained, the checkout was overly confusing, and cancellation screens pretty much asked users to quit their plans.",
    rows: [
      {
        cards: [
          {
            ratio: 50,
            media: pic(img("68eb64254b2db8555262f2cc_63f2a11bf47c98db24fd414ea2877412_Image1B.svg")),
            text: "The first step to tackling a problem is understanding it. Whether it’s an experiment, project, large-scale strategy, or full redesign, my process always begins by uncovering the underlying factors through user research and analytics. This graph represents a simplified user journey and corresponding metrics to monitor from a monetization perspective.",
          },
        ],
      },
      {
        cols: two,
        cards: [
          {
            ratio: 100,
            media: pic(img("68eb512b76e80c3b0a056b94_42bac1ed6d5c89173d2c6076bfe2c55a_Image2.jpg")),
            text: "Never underestimate users’ creativity when it comes to circumventing paywalls and subscriptions.",
          },
          {
            media: pic(img("68eb642592aae852cb07b37d_Image3.png")),
            text: "Growth design is often oversimplified as “just making banners.” In reality, the challenge here is communicating the product's value — something Brainly did a pretty bad job at.",
          },
        ],
      },
    ],
  },
  process: {
    title: "making way for growth-hacking",
    body: "I joined the growth team to solve monetization challenges step by step – from quick experiments to big, strategic initiatives – all rooted in growth-hacking principles. It was equal parts creative and strategic work. I started hands-on, but over time took on a leadership role, spreading the growth mindset and focusing more on coordinating work. Regardless, for me, it was always about more than good design – every idea needed a strong strategic backbone.",
    steps: [
      {
        title: "measuring and planning/",
        body: "The first thing to do with any growth initiative is to understand the nature and scale of the problem through research. Then, I typically plan out several different ways to approach it – from small experiments meant to test one hypothesis, to big all-encompassing strategies.",
      },
      {
        title: "research, design, research again/",
        body: "When designing for growth, it's important to always take a step back. Whether it be user-testing or just benchmarking, it's always important for me to validate whether my concepts are moving the needle in the right direction.",
      },
      {
        title: "launch, learn, onto the next iteration/",
        body: "While having a successful experiment or feature launch is great, the learnings gathered afterwards are significantly more important. Knowing why a certain design performs well (or doesn't) is critical in informing future decisions as no improvement is launched in a vacuum.",
      },
    ],
    rows: [
      {
        cards: [
          {
            ratio: 50,
            media: pic(img("68eb838998a28a84310f0c55_Image4.svg")),
            text: "I approached growth at Brainly through a continuous, experiment-driven process based on the “growth hacking” method. It started out with identifying opportunities in qualitative and/or quantitative data. From there, I brainstormed and prioritized ideas based on potential impact and effort, then designed and launched quick experiments to test each hypothesis. Every round of testing brought new insights, which I used to refine the next set of initiatives — creating a constant loop of discovering, testing, learning, and scaling what worked.",
          },
        ],
      },
      {
        cols: two,
        cards: [
          {
            ratio: 100,
            media: pic(img("68eb7c9c54a57e4aa32f5e0c_4e98ea6ef1626ad76320db43a9e94bcd_Image5.webp")),
            text: "In growth design, you have to be on a first-name basis with quantitative data. I taught myself the basics of analytics and frequently used Amplitude to research best performers, spot correlations, experiment outcomes, etc.",
          },
          {
            media: pic(img("68eb7c9c16529559bfa6defe_86cc086cd2f4854880ebe6feaa64b34f_Image6.webp")),
            text: "While not as flashy, I consider qualitative insights just as important as number data. I led and analyzed test sessions to understand how people actually interact with my designs and to support quantitative findings with real user insights.",
          },
        ],
      },
      {
        cards: [
          {
            ratio: 40,
            media: pic(img("68eb990a0bfb34588084d3a6_Image7.svg")),
            text: "When planning experiments, I consider two parts particularly important. First, figuring out the hypothesis, or in other words, why are we implementing this change in the first place and what do we hope to gain or understand better? Second, identifying what’s next; to what larger strategy can this small improvement lead?",
          },
        ],
      },
      {
        cols: wideLeft,
        cards: [
          {
            ratio: 80,
            media: pic(img("68eb9a905b12150471ebd8e2_Image8.png")),
            text: "Smoke and fake-door testing allowed me to validate hypotheses with very little engineering effort. These experiments scouted possible improvements that went beyond just growth and informed the overall product strategy. Pictured here are AB-tested modals that validated conceptual features.",
          },
          {
            media: pic(img("68eba754e873d010689f8bce_7780c2c4ef50010479181b16e0aeb6c5_Image9.svg")),
            text: "Small experiments often grew into large, impactful strategies. Project Synergy was one such strategy I conceptualized and successfully pitched to leadership after identifying areas of the product with the greatest impact on retention and, therefore, growth.",
          },
        ],
      },
    ],
  },
  results: {
    title: "massive growth by a thousand cuts",
    body: "Continuous work on the product’s key growth areas led to outstanding improvements across all major performance metrics, simultaneously improving the visuals and without relying on cheap monetization tricks. Larger projects I led helped unify previously disjointed, clunky parts of the product. My growth efforts often overlapped with other initiatives, contributing to better overall UX, enhancements to the design system (PENCIL), and various technical improvements.",
    rows: [
      {
        cards: [
          {
            ratio: 60,
            media: vid("68d242988b7c24c5ef937104_Brainly2"),
            text: "The payment form underwent several redesigns and more minor iterative adjustments over the years, but the one shown here was by far the most significant. It introduced a single, scrollable flow where users could seamlessly complete the entire process in one go, reducing friction and minimizing drop-off.",
          },
        ],
      },
      {
        cols: two,
        cards: [
          {
            ratio: 80,
            media: pic(img("68ebb3b5eeb7ad4e7c8d6425_4db48cc168712f29c7c44973543f4b1a_Image from TinyPNG (1).png")),
            text: "Results from experiments often influenced the product itself. For instance, navigation proved to have a strong impact on retention, so I redesigned it with that in mind.",
          },
          {
            ratio: 50,
            media: { kind: "image", src: img("68ebb127362a9eedddec99f8_Image15.png"), fill: "height" },
            text: "I illustrated stickers users could send to question answerers. A nice, personalized way to express thanks… and increase product engagement.",
          },
          {
            tall: "right",
            media: vid("689b5aab83a57a3fe83293f3_BrainlyOnboarding_1"),
            text: "The onboarding had a major effect on acquisition and retention, so I redesigned it and created animations to make it stand out during a user’s first visit.",
          },
        ],
      },
      {
        cards: [
          {
            ratio: 80,
            media: pic(img("68ebb7c498963664b9be3884_Image13.webp")),
            text: "Years of continuous experimentation had left the Question & Answer page, the most visited part of the product, cluttered and overloaded with content. I led the growth aspect of the redesign – I used insights gathered over time to create a cleaner, more focused UI that maintained monetization performance while integrating new AI-based features.",
          },
        ],
      },
      {
        cols: two,
        cards: [
          {
            ratio: 100,
            media: pic(img("68ebbfb8f42565c45055e23b_Image12.png")),
            text: "The designs also had to be localized. Note that localization =/= translation; different markets needed their own specific solutions instead of just a copy-paste job.",
          },
          {
            media: pic(img("68ebbfb87c9bd7423c468681_Image11.png")),
            text: "The cancellation flow required close collaboration between design and data analytics. I initially designed it from scratch, and thanks to the clear, step-by-step structure, I was able to use extensive quantitative insights to refine it through multiple smaller iterations.",
          },
        ],
      },
      {
        cards: [
          {
            ratio: 50,
            tone: "dark",
            media: pic(img("68ebae4bfde695e2a420d47c_Image17.jpg")),
            text: "As the most senior designer at the company, my responsibilities extended beyond hands-on design work to mentoring and guiding peers. I also shared my experience in growth design, speaking at various industry events around the world.",
          },
        ],
      },
    ],
  },
  leftOut: {
    intro:
      "I keep the case studies relatively simple so they don't take a lot of time to go through (to varying degrees of success). This means this page only describes a tiny sliver of the work I did throughout my 4+ year tenure at Brainly (no, seriously, the documentation I have is tens of gigabytes large). In particular, the parts that were either omitted or barely touched on include:",
    items: [
      { emoji: "🏃", title: "animations", body: "while I showed this a bit (the mobile app onboarding), there were many many more animations I did for Brainly – from Lottie, through SVGator, to Rive. Getting to work on a lot of promotional materials gave me the opportunity to really flex my creative muscles." },
      { emoji: "🧩", title: "design systems", body: <>I was very active in helping the design system team improve Brainly&apos;s design system <a href="https://design.brainly.com/">Pencil</a>. I worked on everything, from individual components to revamping the entire icon set from scratch.</> },
      { emoji: "✍️", title: "ux-writing/content design", body: "communication is a really important part of designing for growth, and as such, it's inseparable from UX-writing. While not my primary responsibility, I did considerable work to ensure the copywriting used in my designs would be the best it could be." },
      { emoji: "📏", title: "ui design craft", body: <>this case study fails to capture the massive amounts of work done to deliver solutions that were also sound on a technical level. For a case study more focused on the &quot;craft&quot; part of my design experience, check out the <Link href="/case-nordpass-redesign">Complete Redesign of NordPass</Link>.</> },
      { emoji: "🤝", title: "teamwork and stakeholder management", body: "an incredibly important part of designing for growth. Throughout my tenure at Brainly, I had several pitch sessions and had to continuously defend my concepts." },
    ],
  },
  next: "case-study-brainly-ai-integration",
};

const ai: CaseStudy = {
  slug: "case-study-brainly-ai-integration",
  navLabel: "integrating AI into the product",
  title: "integrating AI into the product/",
  metaTitle: "Integrating AI into Brainly",
  logo: brainly,
  summary:
    "These days, everyone’s talking about AI, maybe even a bit too much. But imagine this – in the distant year of 2022, hardly anyone knew what it really was. My task was to solve that gap and find ways to integrate this emerging technology seamlessly into the product as Brainly began its shift toward becoming an AI-first company.",
  years: "2022-24",
  responsibilities: "Leading UI and UX design of the AI integrations, as well as pure visual and motion design.",
  tags: ["AI", "Illustration", "UI Design", "Prototyping", "User Research", "Motion Design", "Animation"],
  showreel: [
    vid("68f5d0d04384e3783e411944_Preview1C"),
    pic(img("68f4a32911002aa249da9b69_Image6.webp"), 100),
    pic(img("68f5286e8161d2b0601b14d6_90ee17347d12b122ca527c723bfae386_Preview4.webp"), 100),
    pic(img("68ebd2e0852237fd98d800dd_Preview1.webp"), 100),
  ],
  cover: img("68d450cefd864dd76ad0ce18_e104d931c97f03ddc089bc9a8526c979_Project4.png"),
  problem: {
    title: "putting a square peg into a square'ish hole",
    body: "Even in its early days (circa 2022), AI posed a major threat to Brainly’s core value proposition — providing quick answers to school and college homework. Sometimes, it's best to just fight fire with fire. Brainly's product strategy gradually shifted toward integrating AI into an existing and well-functioning product. Despite being an edtech platform, a seemingly natural fit for gen-AI, the transition still came with plenty of unknowns and challenges.",
    rows: [
      {
        cards: [
          {
            ratio: 40,
            media: pic(img("68f498d4e394d8ace090460f_a5559ea2f9b0b39ba7c16f8080abc6fb_Image1.svg")),
            text: "As ChatGPT’s popularity soared, Brainly’s numbers fell. Hard. Even the most basic gen-AI chats began to make Brainly’s core offering increasingly obsolete.",
          },
        ],
      },
      {
        cols: two,
        cards: [
          {
            ratio: 100,
            tone: "dark",
            media: pic(img("68f49aa41786b90b4c0f9747_Image2.gif")),
            text: "As weird as it may seem these days, testing revealed that Brainly users didn't really get how AI works. Even if they had some basic familiarity with the technology, the in-product integrations were often confusing — 'Uh… what do you mean you can just personalize an answer? How?'",
          },
          {
            media: vid("68f4a14a902d74548f4d0743_Image3B"),
            text: "The entire in-product communication, including any critical paywalls or promo materials, was based on the existing feature set. As AI became integral to Brainly's value proposition, all of the messaging and visuals had to be completely revised.",
          },
        ],
      },
    ],
  },
  process: {
    title: "a technical, strategic, and creative challenge",
    body: "At the time, Brainly only supported a (pretty basic by today’s standards) Math Solver feature; now the AI integrations would be far broader and appear throughout web and mobile platforms. The challenges were multifaceted: from tackling complex technical implementation and defining monetization models, to simply communicating the tech without confusing users.",
    steps: [
      {
        title: "understanding context(s)/",
        body: "I'd consider this an absolute must in any design process but it was particularly important for this initiative. There were several different contexts to comprehend before even tackling anything UX, like strategic reasons or technical limitations.",
      },
      {
        title: "scoping and strategizing/",
        body: "AI-integration is particularly demanding on a technical level. Could we do things we only dreamed of before? Technically, yes. But technically technically, there were a lot of strings attached to consider. All ideas needed to be closely analyzed through the lens of impact and effort.",
      },
      {
        title: "designing and refining/",
        body: "As AI was a novel tech at the time, there were simply a lot of unknowns before the actual implementation started. In practice, most design concepts had to be perfected and adjusted well into their development.",
      },
    ],
    rows: [
      {
        cards: [
          {
            ratio: 50,
            media: pic(img("68f49dc19a35d3f4f939aeab_b2a4e405f86da2de4d62905634847013_Image4.svg")),
            text: "Unlike most projects at Brainly, this entire initiative began without clearly defined goals or priorities (aside from a general “improve the product” objective). Since AI was still a novel and rapidly evolving technology at the time, the objectives of each implementation were largely mine to define, shape, and pitch to stakeholders.",
          },
        ],
      },
      {
        cols: two,
        cards: [
          {
            ratio: 100,
            media: pic(img("68eb7c9c54a57e4aa32f5e0c_4e98ea6ef1626ad76320db43a9e94bcd_Image5.webp")),
            text: "In growth design, you have to be on a first-name basis with quantitative data. I taught myself the basics of analytics and frequently used Amplitude to research best performers, spot correlations, experiment outcomes, etc.",
          },
          {
            media: pic(img("68eb7c9c16529559bfa6defe_86cc086cd2f4854880ebe6feaa64b34f_Image6.webp")),
            text: "While not as flashy, I consider qualitative insights just as important as number data. I led and analyzed test sessions to understand how people actually interact with my designs and to support quantitative findings with real user insights.",
          },
        ],
      },
      {
        cards: [
          {
            ratio: 43,
            media: pic(img("68f4a829a21270406b3926c1_ea8e084f280b01f7104b368be5c42c68_Image8.webp")),
            text: "Before the AI boom of 2022–23, Brainly already offered basic AI functionality — the ability to scan and solve math problems. However, as the product strategy evolved, new features were introduced and tested with users to define the actual direction of the AI integrations. In practice, this meant extensive experimentation to determine not only how these features should be integrated into the product, but also how they should be monetized and communicated.",
          },
        ],
      },
      {
        cols: ".75fr 1fr",
        cards: [
          {
            ratio: 100,
            media: pic(img("68f4a3298161d2b0600a546e_Image7.webp")),
            text: "The shift in product strategy meant most existing visuals had to be reimagined from scratch. I could flex my creative muscle and come up with tons of illustrations, icons, and visualizations to represent Brainly’s new refreshed value proposition.",
          },
          {
            tone: "dark",
            media: pic(img("68f4a32911002aa249da9b69_Image6.webp")),
            text: "Redoing the entire in-app visual communication of the value proposition was a great opportunity to explore new tech—Rive made it possible to implement engaging animated assets users could actually interact with.",
          },
        ],
      },
    ],
  },
  results: {
    title: "iterations snowballing into a full pivot",
    body: "Continuous work on the product’s key growth areas led to outstanding improvements across all major performance metrics, simultaneously improving the visuals and without relying on cheap monetization tricks. Larger projects I led helped unify previously disjointed, clunky parts of the product. My growth efforts often overlapped with other initiatives, contributing to better overall UX, enhancements to the design system (PENCIL), and various technical improvements.",
    rows: [
      {
        cards: [
          {
            ratio: 60,
            media: pic(img("68ebd2e0ea93197c4f0510e8_Preview2.png")),
            text: "While I didn’t come up with the AI-mascot-character of Ginny, I did craft several illustrations and animations that integrated it into the product. Giving the AI more personality through these visuals played a key role in helping users understand and adopt the feature.",
          },
        ],
      },
      {
        cards: [
          {
            ratio: 60,
            media: vid("68f4b25d95b1b2eea9802efa_Image9"),
            text: "Initially, many users weren't familiar with gen-AI. The UI had to feature many unintrusive context clues and visualizations to help them understand the inner workings of this technology.",
          },
        ],
      },
      {
        cols: two,
        cards: [
          {
            ratio: 100,
            tone: "dark",
            media: vid("68f4a94dc632a32f23ba7393_Image10"),
            text: "The full pivot to an AI-first value proposition opened new, previously impossible avenues for growth. I led the design of an AI Tutor browser extension/website plugin that helped users break down complex concepts into simpler, clearer explanations, personalized to their individual needs.",
          },
          {
            tone: "dark",
            media: pic(img("68f4a9a62f7e2e5f2f3ee1cb_Image11.webp")),
            text: "As AI was still novel in 2022-23, most users were not familiar with the inner workings of the technology. Testing and experiments revealed what visual treatment and copywriting would be best at clearly communicating these features to users.",
          },
        ],
      },
      {
        cards: [
          {
            ratio: 60,
            media: vid("68f4ec97900b7b793af150eb_Image14B"),
            text: "First impressions are important. Using insights from user testing and analytics, I redesigned Brainly’s landing page to position it as an AI-first edtech platform. I created visuals, animations, illustrations, and interactive UI elements that quickly and clearly communicated this new product direction.",
          },
        ],
      },
      {
        cols: "1.5fr 1fr",
        cards: [
          {
            ratio: 80,
            media: pic(img("68f4ed8714c9ef8de9292614_d57b77aaa40461badfa36994ce738671_Image15.png")),
            text: "All upsell and promotional placements were reworked to position AI-powered features as a core premium benefit of Brainly.",
          },
          {
            media: vid("68f51a32295684cd58ecf6b5_Image16B"),
            text: "Rive became a key tool for communicating AI-powered features to users unfamiliar with the technology. I created a series of interactive animations that showcased these features in a natural and easy-to-understand way.",
          },
        ],
      },
      {
        cards: [
          {
            ratio: 89,
            media: pic(img("68f51d6d9e35f473a8b15ccc_Image17.png")),
            text: "(1/3) Years of continuous experimentation had left the Question & Answer page, the most visited part of the product, cluttered and overloaded with content. I led the growth aspect of the redesign – I used insights gathered over time to create a cleaner, more focused UI that maintained monetization performance while integrating new AI-based features.",
          },
        ],
      },
      {
        cards: [
          {
            ratio: 89,
            media: pic(img("68f51d6e93bcecb4c21d1b80_Image18.png")),
            text: "(2/3) The growing popularity of ChatGPT and other gen-AI tools meant the Question & Answer page needed a more drastic redesign that trimmed all of the fat and put even more emphasis on AI-powered features than previously assumed.",
          },
        ],
      },
      {
        cards: [
          {
            ratio: 120,
            media: pic(img("68f52638e7419952d7b8d167_e34dd2bc84af20a1c521126f944be548_Image19.webp")),
            text: "(3/3) Eventually, Brainly’s shift toward AI became a full-on pivot. AI wouldn't be just an integral part of Brainly's value proposition, but entirely replace existing core features. I led the exploration of this new direction, looking for new, interesting ways to push the envelope of ed-tech. This concept showcases \"Dive Deeper\"—an AI-powered feature that maps out and visualizes personalized learnings. (Fun fact: the game InfiniteCraft was a major inspiration for this!)",
          },
        ],
      },
    ],
  },
  leftOut: {
    intro:
      "I keep the case studies relatively simple so they don't take a lot of time to go through (to varying degrees of success). This means this page only describes a tiny sliver of the work I did throughout my 4+ year tenure at Brainly (no, seriously, the documentation I have is tens of gigabytes large). In particular, the parts that were either omitted or barely touched on include:",
    items: [
      { emoji: "🏃", title: "animations", body: "there were many many more animations I did for Brainly, besides the ones shown here. It'd be impossible to show them all, given that your computer would probably explode if I tried to." },
      { emoji: "🧩", title: "design systems", body: <>I was very active in helping the design system team improve Brainly&apos;s design system <a href="https://design.brainly.com/">Pencil</a>. I worked on everything, from individual components to revamping the entire icon set from scratch.</> },
      { emoji: "🚀", title: "growth design", body: <>integrating AI into Brainly was inseparable from growth design. After all, what good can a feature be, if no one uses it? The entire initiative included a lot of iterative improvements and experiments. For more on this, check out the case study on <Link href="/case-brainly-growth">Brainly Growth Experiments</Link>.</> },
      { emoji: "📏", title: "ui design craft", body: <>this case study fails to capture the massive amounts of work done to deliver solutions that were also sound on a technical level. For a case study more focused on the &quot;craft&quot; part of my design experience, check out the <Link href="/case-nordpass-redesign">Complete Redesign of NordPass</Link>.</> },
      { emoji: "🤝", title: "teamwork and stakeholder management", body: "I touched on this a tiny little bit, but it's really difficult (and probably illegal?) to showcase this pretty critical part of the design process. The initiative was really high-stakes, and therefore I synced with stakeholders on the regular." },
    ],
  },
  next: "case-nordpass-redesign",
};

export const cases = [nordpass, growth, ai];
export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
