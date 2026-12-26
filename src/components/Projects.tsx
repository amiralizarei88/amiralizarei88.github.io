import type { PointerEvent as ReactPointerEvent } from 'react';
import { projects, type ProjectItem } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { Reveal, Magnetic } from './Motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

function useCardPointerDepth() {
  const reduced = useReducedMotion();
  return (e: ReactPointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width - 0.5).toFixed(3);
    const py = ((e.clientY - r.top) / r.height - 0.5).toFixed(3);
    e.currentTarget.style.setProperty('--px', px);
    e.currentTarget.style.setProperty('--py', py);
  };
}

function ProjectMetaRow({ p, dark = true }: { p: ProjectItem; dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.14em]">
      <span className={dark ? 'text-muted' : 'text-[#4A4A52]'}>{p.number} / PROJECT</span>
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.14em] ${
          dark ? 'border-[#353540] text-paper' : 'border-[#C8C7C0] text-ink'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${p.status === 'Published' ? 'bg-accent' : 'bg-[#A8A8B2]'}`}
          aria-hidden="true"
        />
        {p.status}
      </span>
    </div>
  );
}

function TagsRow({ tags, tone = 'dark' }: { tags: string[]; tone?: 'dark' | 'light' }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Project topics">
      {tags.map((t) => (
        <li
          key={t}
          className={`border px-3 py-1.5 font-mono text-[11px] tracking-wide ${
            tone === 'dark'
              ? 'border-[#32323B] bg-[#17171C] text-[#CFCFD6]'
              : 'border-[#D2D1CA] bg-white text-[#242429]'
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProjectActions({
  p,
  onOpenReader,
  tone = 'dark',
}: {
  p: ProjectItem;
  onOpenReader: (key: 'cs50' | 'elements') => void;
  tone?: 'dark' | 'light';
}) {
  const readerBtnClass =
    tone === 'dark'
      ? 'bg-paper text-ink hover:bg-white'
      : 'bg-ink text-paper hover:bg-black';
  const linkClass =
    tone === 'dark'
      ? 'text-paper after:bg-accent border-[#3B3B46] hover:border-accent'
      : 'text-ink after:bg-accent border-[#C9C8C1] hover:border-ink';

  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
      {p.readerKey ? (
        <>
          <Magnetic strength={0.16}>
            <button
              type="button"
              onClick={() => onOpenReader(p.readerKey!)}
              className={`group inline-flex items-center gap-3 rounded-full px-5 py-3 font-sans text-[13px] font-semibold transition-colors ${readerBtnClass}`}
            >
              {p.ctaLabel}
              <span className="font-mono text-[10px] font-normal opacity-70" aria-hidden="true">
                2 PG
              </span>
            </button>
          </Magnetic>
          {p.url && (
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`link-underline relative border-b pb-1 font-sans text-[13px] font-medium transition-colors ${linkClass}`}
            >
              Published page
              <span className="ml-1.5 font-mono text-xs text-accent" aria-hidden="true">↗</span>
            </a>
          )}
        </>
      ) : p.url ? (
        <Magnetic strength={0.16}>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-4 rounded-full px-6 py-3.5 font-sans text-[13px] font-semibold transition-transform duration-300 ${readerBtnClass}`}
          >
            {p.ctaLabel}
            <span className="font-mono text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
              ↗
            </span>
          </a>
        </Magnetic>
      ) : null}
    </div>
  );
}

export function Projects({
  onOpenReader,
}: {
  onOpenReader: (key: 'cs50' | 'elements') => void;
}) {
  const onDepth = useCardPointerDepth();
  const [py, jarvis, elements, ganjifeh] = projects;
  const onPlateLeave = (e: ReactPointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--px', '0');
    e.currentTarget.style.setProperty('--py', '0');
  };

  return (
    <section
      id="projects"
      className="section-anchor relative bg-ink text-paper"
      aria-labelledby="projects-heading"
    >
      <div className="shell pt-28 pb-24 sm:pt-36 sm:pb-28">
        {/* Section header */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <span>02 / Projects</span>
          <span>03 Published · 01 Coming Soon</span>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-8 lg:mt-14">
          <h2
            id="projects-heading"
            className="font-sans text-[clamp(2.8rem,7.6vw,6.8rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-paper"
          >
            Featured{' '}
            <span className="font-serif font-normal italic tracking-[-0.01em] text-paper">Projects</span>
          </h2>
          <p className="max-w-[34ch] font-mono text-xs leading-relaxed text-muted">
            Coursework, systems experiments and research archives — each with its own structure.
          </p>
        </div>

        {/* 01 — Large featured split composition */}
        <Reveal className="mt-16 lg:mt-20">
          <article
            id={py.id}
            className="project-card group scroll-mt-28 border border-rule bg-[#111116]"
            onPointerMove={onDepth}
            onPointerLeave={onPlateLeave}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5 lg:p-12">
                <div>
                  <ProjectMetaRow p={py} />
                  <h3
                    aria-label={py.title}
                    className="proj-title mt-8 font-sans text-[clamp(2rem,3.2vw,3.3rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-paper"
                  >
                    <span className="block">Python &amp; Logic Algorithms</span>
                    <span className="mt-2 block font-serif text-[0.88em] font-normal italic tracking-[-0.01em] text-[#B9B9C2]">
                      — Harvard University
                    </span>
                  </h3>
                  <p className="mt-6 text-[15px] leading-[1.75] text-muted sm:text-base">{py.description}</p>
                </div>

                <div className="mt-9">
                  <TagsRow tags={py.tags} />
                  <ProjectActions p={py} onOpenReader={onOpenReader} />
                </div>
              </div>

              <div className="flex items-center border-t border-rule p-4 sm:p-7 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-10">
                <div className="project-plate w-full overflow-hidden border border-[#2D2D36] shadow-none">
                  <div className="aspect-[16/10] w-full">
                    <ProjectArtwork kind="python" />
                  </div>
                  <div className="flex items-center justify-between border-t border-[#2D2D36] bg-surface px-4 py-2.5 font-mono text-[10px] tracking-[0.16em] text-muted">
                    <span>ALGORITHMIC STUDY</span>
                    <span>PY / 01</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Row 2 — Narrow portrait poster (Jarvis) + offset wide study (Elements) */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5" delay={60}>
            <article
              id={jarvis.id}
              className="project-card group scroll-mt-28 border border-rule bg-surface"
              onPointerMove={onDepth}
              onPointerLeave={onPlateLeave}
            >
              <div className="project-plate overflow-hidden border-b border-rule bg-surface p-4 sm:p-6">
                <div className="aspect-[5/6] w-full overflow-hidden border border-[#26262E]">
                  <ProjectArtwork kind="jarvis" />
                </div>
              </div>
              <div className="p-7 sm:p-9">
                <ProjectMetaRow p={jarvis} />
                <h3
                  aria-label={jarvis.title}
                  className="proj-title mt-6 font-sans text-[clamp(1.9rem,2.8vw,2.8rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-paper"
                >
                  Jarvis
                  <span className="mt-1 block font-serif text-[0.85em] font-normal italic tracking-normal text-[#B9B9C2]">
                    — Personal AI Agent
                  </span>
                </h3>
                <p className="mt-5 text-[15px] leading-[1.75] text-muted">{jarvis.description}</p>
                <div className="mt-7">
                  <TagsRow tags={jarvis.tags} />
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-7 lg:mt-24" delay={140}>
            <article
              id={elements.id}
              className="project-card group scroll-mt-28 border border-rule bg-[#101014]"
              onPointerMove={onDepth}
              onPointerLeave={onPlateLeave}
            >
              <div className="project-plate overflow-hidden border-b border-rule bg-[#111116] p-4 sm:p-7">
                <div className="aspect-[900/560] w-full overflow-hidden">
                  <ProjectArtwork kind="elements" />
                </div>
              </div>
              <div className="p-7 sm:p-10">
                <ProjectMetaRow p={elements} />
                <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <h3
                      aria-label={elements.title}
                      className="proj-title font-sans text-[clamp(1.9rem,3vw,3rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-paper"
                    >
                      Elements of AI
                      <span className="mt-1 block font-serif text-[0.84em] font-normal italic tracking-normal text-[#B9B9C2]">
                        — University of Helsinki
                      </span>
                    </h3>
                    <p className="mt-5 text-[15px] leading-[1.75] text-muted">{elements.description}</p>
                    <div className="mt-7">
                      <TagsRow tags={elements.tags} />
                    </div>
                    <ProjectActions p={elements} onOpenReader={onOpenReader} />
                  </div>
                  <div className="flex flex-col justify-end border-t border-rule pt-5 font-mono text-xs leading-loose text-muted md:col-span-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                    <div className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#D0D0D8]">Record</div>
                    <span>6 chapters</span>
                    <span>2 ECTS credits</span>
                    <span>Certificate &amp; reflections</span>
                    <span className="text-accent">University of Helsinki &amp; Reaktor</span>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        {/* 04 — Reversed archival composition (art left, ink on warm right accent) */}
        <Reveal className="mt-10 lg:mt-16" delay={80}>
          <article
            id={ganjifeh.id}
            className="project-card group scroll-mt-28 border border-rule bg-paper text-ink"
            onPointerMove={onDepth}
            onPointerLeave={onPlateLeave}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="project-plate order-2 flex items-center bg-[#EAE3D4] p-4 sm:p-8 lg:order-1 lg:col-span-7">
                <div className="aspect-[900/560] w-full overflow-hidden border border-[#C9C0AD]">
                  <ProjectArtwork kind="ganjifeh" />
                </div>
              </div>
              <div className="order-1 flex flex-col justify-between p-7 sm:p-10 lg:order-2 lg:col-span-5 lg:p-12">
                <div>
                  <ProjectMetaRow p={ganjifeh} dark={false} />
                  <h3
                    aria-label={ganjifeh.title}
                    className="proj-title mt-8 font-sans text-[clamp(2.2rem,3.5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink"
                  >
                    Ganjifeh
                    <span className="mt-1 block font-serif text-[0.9em] font-normal italic tracking-normal text-[#38362F]">
                      Card Collection
                    </span>
                  </h3>
                  <p className="mt-6 text-[15px] leading-[1.75] text-[#46464E] sm:text-base">
                    {ganjifeh.description}
                  </p>
                </div>

                <div className="mt-9">
                  <TagsRow tags={ganjifeh.tags} tone="light" />
                  <ProjectActions p={ganjifeh} onOpenReader={onOpenReader} tone="light" />
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
