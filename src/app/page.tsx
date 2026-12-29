import type { CSSProperties } from "react";
import { Bio } from "@/components/Bio";
import { CardRows } from "@/components/Cards";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { HeroName } from "@/components/Pronounce";
import { WorkTabs } from "@/components/WorkTabs";
import { projects, snippets } from "@/content/work";

export default function Home() {
  return (
    <>
      <Nav page="home" />
      <main id="main" className="column">
        <section className="pt-14 lg:pt-[23vh]">
          <HeroName />
          <Bio />
        </section>
        <section id="work" aria-labelledby="work-title" className="section-line pt-28 lg:pt-[calc(200*var(--u))]">
          <h2 id="work-title" style={{ "--i": 5 } as CSSProperties} className="rise text-xl tracking-[calc(-1*var(--u))] text-ink">work/</h2>
          <div className="fade-in">
            <WorkTabs
              snippets={<CardRows rows={snippets} variant="work" />}
              projects={<CardRows rows={projects.map((card) => ({ cards: [card] }))} variant="work" />}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
