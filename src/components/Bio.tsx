"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { img } from "@/lib/media";
import { glideTo } from "./SmoothScroll";
import { Peek, PeekProvider, type PeekCard } from "./Peek";

/** Place in the page-load sequence. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

function Icon({ src }: { src: string }) {
  return <img src={src} alt="" className={`mr-0.5 inline-block object-contain align-[-.2em] size-[1.25em] ${src.includes("_EY") ? "ey-logo" : ""}`} />;
}

/** A word with an icon, and optionally a card that opens from it. */
function Word({ icon, card, children }: { icon: string; card?: PeekCard; children: React.ReactNode }) {
  const word = <><Icon src={icon} />{children}</>;
  return card ? <Peek card={card}>{word}</Peek> : word;
}

const cards = {
  sharing: {
    image: img("6ac5e014c2005ca12353e3c3_WiseSep26.jpeg"),
    text: "I frequently share my experiences live on stage or online. Find out more on the \"talks\" page!",
    width: 340,
    height: 400,
  },
  superhuman: {
    image: img("69731f0788d8285cebbb9a9f_Screen Recording Jan 23 2026 (1).gif"),
    text: "Superhuman's product suite includes Grammarly, Fathom, Superhuman Mail, Coda and more. I work on finding ways to evolve Grammarly beyond simple grammar-correction, into an all-in-one AI tool under your cursor.",
  },
  nord: {
    image: img("68d435552c01bc3d0a6e9651_09d282575da218d9236682add068cff6_Nord.png"),
    text: "Nord is a global leader in digital security, with a product portfolio of NordVPN, NordPass, Incogni, Saily, and others. (This portfolio is NOT sponsored by NordVPN)",
  },
  illustrator: {
    image: img("68d436cd4ab455957a786ea8_4bf39cf62829c754f7b50e1ac9c10788_Illustration.png"),
    text: "Here's an image of me back from when I attended an art school. Fun times, little sleep.",
  },
  cat: {
    image: img("6862f2d95eb467cee1e6bc37_543feae328f46b924efe40eebafb2339_CatBlur.png"),
    text: "My cat Bao, with whom I share a love-hate relationship; perfect test audience for talk rehearsals",
  },
  brainly: {
    image: img("68f7310534278e50266de807_Brainly.png"),
    text: "At its peak, Brainly had over 350 million monthly users, a 50-person design team, and was at the forefront of AI innovation in ed-tech. Sadly, the company has fallen off since my departure.",
    width: 300,
    height: 360,
  },
} satisfies Record<string, PeekCard>;

/** "very", with colour running through it and letters that hop one after another. */
function Very() {
  return (
    <>
      <span className="sr-only">very</span>
      <span aria-hidden className="very">
        {[..."very"].map((letter, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{letter}</span>)}
      </span>
    </>
  );
}

function Part({ index, title, children }: { index: number; title: string; children: React.ReactNode }) {
  return (
    <section className="more-item pt-10" style={{ "--i": index } as CSSProperties}>
      <h2 className="text-xl tracking-[calc(-1*var(--u))] text-ink">{title}</h2>
      <p className="mt-1 text-[length:calc(15*var(--u))] leading-[1.5] tracking-[calc(-.3*var(--u))]">{children}</p>
    </section>
  );
}

export function Bio() {
  const [open, setOpen] = useState(false);
  const more = useRef<HTMLDivElement>(null);

  // "about me" in the menu opens this section
  useEffect(() => {
    const show = () => {
      setOpen(true);
      setTimeout(() => more.current && glideTo(more.current), 60);
    };
    if (location.hash === "#about") show();
    const onClick = (e: MouseEvent) => (e.target as Element).closest('a[href$="#about"]') && show();
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <PeekProvider>
    <div className="ticks relative mt-9 [--delay:.45s]">
      <div className="space-y-7 text-lg leading-[1.45] tracking-[calc(-.7*var(--u))] sm:text-xl sm:leading-[1.4] sm:tracking-[calc(-1*var(--u))]">
        <p className="rise" style={order(0)}>
          Hey! I’m a Berlin-based designer with 8+ years of experience working on products, collaborating with startups, and{" "}
          <Word icon={img("68610a9221b70f5741218bd0_IconTextTest.png")} card={cards.sharing}>sharing ideas</Word> with others.
        </p>
        <p className="rise" style={order(1)}>
          Currently at <Word icon={img("69731bb4ca17ab01e4e6af62_Superhuman.png")} card={cards.superhuman}>Superhuman</Word> (the creators of
          Grammarly), where I work on the future of AI agents. Previously at{" "}
          <Word icon={img("6862e92c5ce1cdcbd4a89735_Frame 121.png")} card={cards.nord}>Nord Security</Word> designing user-friendly
          cyber-security.
        </p>
        <p className="rise" style={order(2)}>
          <Word icon={img("6862e92c3097f5b87a85fe7c_image 5.png")} card={cards.illustrator}>Illustrator</Word> and{" "}
          <Word icon={img("6862e92cefad15ab29782095_image 6.png")} card={cards.cat}>cat manager</Word> on the side.
        </p>
      </div>

      <div id="about" ref={more} inert={!open} data-open={open} className="more">
        <div>
        <p className="more-item pt-5 text-lg tracking-[calc(-.7*var(--u))] sm:text-xl sm:tracking-[calc(-1*var(--u))]">
          You’re a part of a <Very /> exclusive group actually interested in learning more, yay!
        </p>
        <Part index={1} title="previous experience/">
          I worked for <Word icon={img("688dcd5df7bce7f7bc92d0f1_Brainly.png")} card={cards.brainly}>Brainly (ed-tech market leader)</Word> and with software agencies for clients
          such as <Word icon={img("68d425a072c3746e62f1d726_EY.png")}>Ernst &amp; Young</Word> or <Word icon={img("688dcd9f514ce1196b5c3ae5_Bocconi.png")}>Bocconi University</Word>. While I didn’t work for{" "}
          <Word icon={img("68d425bacdcf278217f49e98_Google.png")}>Google</Word> or <Word icon={img("68d425dc20ba58374015e402_Pinterest.png")}>Pinterest</Word>, I did pass their weeks-long hiring processes before the
          positions were axed the next day because of layoffs :) (The logos look nice on a portfolio, though). For college, I attended the{" "}
          <Word icon={img("68d42621ec13afdc3cf772d6_PJAIT.png")}>Polish-Japanese Academy</Word> and studied new media art.
        </Part>
        <Part index={2} title="public speaking/">
          I frequently appear at various industry events to share my experiences on stage. The biggest one (so far) was{" "}
          <img src={img("689ba960e8554c2c27e6359a_Config.svg")} alt="Config" className="mono-logo inline-block h-[.95em] w-auto align-[-.1em]" /> by Figma in San Francisco. I always put a lot of work into making the slides
          engaging and the narration fun.
        </Part>
        <Part index={3} title="design approach/">
          I consider design a balancing act between disparate aspects such as creativity, strategy, feasibility, research, etc. It’s never just one thing. In this spirit, I draw inspiration from a lot of varied
          sources; from <Word icon={img("68d42698f88e9f6d6d447469_Art.png")}>wacky analog art</Word> to <Word icon={img("68d42d7ceb713c40b708582d_Book.png")}>boring business strategy books</Word>.
        </Part>
        <Part index={4} title="hobbies/">
          While design is my career, it’s also an extension of my hobby, <Word icon={img("68d4312bc736e7cd5b674871_Art2.png")}>art</Word>. I draw, paint, photograph, and visit museums. Beyond that, I’m also an{" "}
          <Word icon={img("68d43209c8f35c345599ef84_shoe.png")}>avid runner</Word> and a certified Nintendo fan.
        </Part>
        </div>
      </div>

      <button type="button" data-tip={open ? "Show less" : "Read my story"} aria-expanded={open} aria-controls="about" onClick={() => setOpen(!open)} style={order(3)} className="rise dash mb-1 mt-4 py-1 text-lg tracking-[calc(-.7*var(--u))] text-muted sm:text-xl sm:tracking-[calc(-1*var(--u))]">
        {open ? "Learn less" : "Learn more"}
      </button>
    </div>
    </PeekProvider>
  );
}
