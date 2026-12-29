import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { CardRows } from "@/components/Cards";
import { HoverHint } from "@/components/HoverHint";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { Showreel } from "@/components/Showreel";
import { Tag } from "@/components/Tag";
import { cases, getCase } from "@/content/cases";
import { site } from "@/content/site";
import type { CaseStudy } from "@/content/types";

/** Place in the page-load sequence. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCase((await params).slug);
  return study ? { title: study.metaTitle, description: study.summary } : {};
}

function Specs({ study }: { study: CaseStudy }) {
  const label = "text-xl tracking-[calc(-1*var(--u))] text-ink";
  const value = "pt-0.5 text-base leading-[1.4] tracking-[calc(-.5*var(--u))]";
  return (
    <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-[calc(76*var(--u))_1.05fr_1fr]">
      <div className="rise" style={order(4)}><dt className={label}>years/</dt><dd className={value}>{study.years}</dd></div>
      <div className="rise" style={order(5)}><dt className={label}>responsibilities/</dt><dd className={value}>{study.responsibilities}</dd></div>
      <div className="rise" style={order(6)}><dt className={label}>tags/</dt><dd className="flex flex-wrap gap-0.5 pt-1.5">{study.tags.map((t) => <Tag key={t}>{t}</Tag>)}</dd></div>
    </dl>
  );
}

function SectionHead({ label, title, body }: { label: string; title: string; body: string }) {
  return (
    <Reveal>
      <div className="ticks relative py-1">
        <h2>
          <span className="block text-xl tracking-[calc(-1*var(--u))] text-ink">{label}</span>
          <span className="block text-[length:calc(26*var(--u))] font-semibold leading-[1.25] tracking-[calc(-1*var(--u))] text-ink sm:text-[length:calc(32*var(--u))] sm:leading-[1.3]">{title}</span>
        </h2>
        <p className="pt-2 text-base leading-[1.5] tracking-[calc(-.3*var(--u))]">{body}</p>
      </div>
    </Reveal>
  );
}

export default async function CasePage({ params }: Props) {
  const study = getCase((await params).slug);
  if (!study) notFound();
  const next = getCase(study.next)!;

  return (
    <>
      <Nav page="case" caseLabel={study.navLabel} nextHref={`/${next.slug}`} />
      <HoverHint />
      <main id="main">
        <header className="column pt-14 lg:pt-[23vh]">
          <div className="ticks relative py-1">
            <img src={study.logo.src} alt={study.logo.alt} className="rise mono-logo mb-3 h-auto w-20" style={order(1)} />
            <h1 style={order(2)} className="rise text-[length:calc(28*var(--u))] font-semibold leading-[1.25] tracking-[calc(-1.5*var(--u))] text-ink sm:text-[length:calc(32*var(--u))]">{study.title}</h1>
          </div>
          <p style={order(3)} className="rise pb-12 pt-5 text-lg leading-[1.45] tracking-[calc(-.7*var(--u))] sm:pb-16 sm:text-xl sm:leading-[1.4] sm:tracking-[calc(-1*var(--u))]">{study.summary}</p>
          <Specs study={study} />
        </header>

        <div className="rise" style={order(8)}><Showreel frames={study.showreel} /></div>

        <div className="column">
          <section className="pt-10">
            <SectionHead label="the problem/" title={study.problem.title} body={study.problem.body} />
            <div className="pt-10"><CardRows rows={study.problem.rows} variant="case" /></div>
          </section>

          <section className="section-line pt-32 lg:pt-[calc(200*var(--u))]">
            <SectionHead label="the process/" title={study.process.title} body={study.process.body} />
            <Reveal>
              <ol className="grid gap-8 py-10 md:grid-cols-3 md:gap-10">
                {study.process.steps.map((step, i) => (
                  <li key={step.title}>
                    <span aria-hidden className="mb-2 flex size-6 items-center justify-center rounded-full bg-ink text-xs font-bold text-paper">{i + 1}</span>
                    <h3 className="text-base font-medium leading-[1.3] tracking-[calc(-.5*var(--u))] text-ink">{step.title}</h3>
                    <p className="text-base leading-[1.35] tracking-[calc(-.3*var(--u))] text-soft">{step.body}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
            <CardRows rows={study.process.rows} variant="case" />
          </section>

          <section className="section-line pt-32 lg:pt-[calc(200*var(--u))]">
            <SectionHead label="the results/" title={study.results.title} body={study.results.body} />
            <div className="pt-10"><CardRows rows={study.results.rows} variant="case" /></div>
          </section>

          <section className="text-link section-line pt-32 lg:pt-[calc(200*var(--u))]">
            <SectionHead label="that's not all/" title="…what was left out of this case study?" body={study.leftOut.intro} />
            <ul className="note-grid mt-10 grid gap-4 md:grid-cols-2">
              {study.leftOut.items.map((item) => (
                <li key={item.title} className="flex">
                  <Reveal className="flex w-full">
                    <div className="note w-full">
                      <span aria-hidden className="note-emoji">{item.emoji}</span>
                      <div>
                        <h3 className="text-xl font-semibold leading-[1.2] tracking-[calc(-1*var(--u))] text-ink">{item.title}</h3>
                        <p className="pt-2 text-sm leading-[1.3]">{item.body}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
              <li className="flex">
                <Reveal className="flex w-full">
                  <a href={`mailto:${site.email}`} data-tip="Write to me" className="note is-cta w-full !no-underline">
                    <span aria-hidden className="note-emoji">💬</span>
                    <span>
                      <span className="block text-xl font-semibold leading-[1.2] tracking-[calc(-1*var(--u))]">let&apos;s talk</span>
                      <span className="block pt-2 text-sm leading-[1.3] text-white/75">If you&apos;re interested in any of those.</span>
                    </span>
                  </a>
                </Reveal>
              </li>
            </ul>
          </section>

          <section className="section-line pb-32 pt-32 lg:pt-[calc(200*var(--u))]">
            <Reveal>
              <h2>
                <span className="block text-xl tracking-[calc(-1*var(--u))] text-ink">next project/</span>
                <span className="block text-[length:calc(28*var(--u))] font-semibold leading-[1.25] tracking-[calc(-1.5*var(--u))] text-ink sm:text-[length:calc(32*var(--u))]">{next.title}</span>
              </h2>
              <p className="pb-10 pt-4 text-lg leading-[1.45] tracking-[calc(-.7*var(--u))] sm:text-xl sm:leading-[1.4] sm:tracking-[calc(-1*var(--u))]">{next.summary}</p>
              <Link href={`/${next.slug}`} data-tip="See full project" tabIndex={-1} aria-hidden className="relative block aspect-[5/3] overflow-hidden rounded-[calc(28*var(--u))] bg-mist md:rounded-[calc(40*var(--u))]">
                <img src={next.cover} alt="" loading="lazy" className="absolute left-1/2 top-1/2 w-[110%] max-w-none -translate-x-1/2 -translate-y-1/2" />
              </Link>
              <div className="flex justify-center pt-8">
                <Link href={`/${next.slug}`} data-tip="Let's go" className="dark-btn flex h-12 items-center px-5 text-sm">See Full Case Study</Link>
              </div>
            </Reveal>
          </section>
        </div>
      </main>
    </>
  );
}
