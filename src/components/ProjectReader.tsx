import { useCallback, useRef, useState } from 'react';
import { projects, cs50Details, elementsDetails, identity } from '../data/portfolio';
import certCs50Img from '../assets/img/certificate-cs50.webp';
import certAiImg from '../assets/img/certificate-ai.webp';
import { useDialogFocus } from '../hooks/useDialogFocus';
import { useReducedMotion } from '../hooks/useReducedMotion';

type ReaderKey = 'cs50' | 'elements';

export function ProjectReader({ readerKey, onClose }: { readerKey: ReaderKey; onClose: () => void }) {
  const project = projects.find((p) => p.readerKey === readerKey)!;
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const [openChapters, setOpenChapters] = useState<number[]>([0]);
  const reduced = useReducedMotion();

  const close = useCallback(() => onClose(), [onClose]);
  useDialogFocus(sheetRef, true, close);

  const toggleChapter = (i: number) => {
    setOpenChapters((prev) => (prev.includes(i) ? prev.filter((n) => n !== i) : [...prev, i].sort()));
  };

  const allOpen = openChapters.length === elementsDetails.chapters.length;

  return (
    <div
      className="fixed inset-0 z-[180] flex items-center justify-center bg-black/80 p-2 backdrop-blur-md sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
        className={`flex max-h-[95svh] w-full max-w-[1280px] flex-col overflow-hidden border border-[#33333E] bg-[#DEDDD7] shadow-2xl ${
          reduced ? '' : 'sheet-enter'
        }`}
      >
        {/* Reader top chrome */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-rule bg-ink px-5 py-4 text-paper sm:px-7">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="font-mono text-[11px] tracking-[0.18em] text-accent">DOSSIER {project.number}</span>
            <span id="dossier-title" className="font-sans text-sm font-semibold text-paper">
              {project.title}
            </span>
            <span className="font-mono text-[10px] tracking-wider text-muted">2-PAGE READER</span>
          </div>
          <button
            type="button"
            onClick={close}
            data-autofocus
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#3A3A46] px-4 py-1.5 font-mono text-xs text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
          >
            Close
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        {/* Two-page folio area */}
        <div className="overflow-y-auto overscroll-contain p-3 sm:p-6 lg:p-8">
          <div className="mx-auto grid max-w-[1220px] grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
            {readerKey === 'cs50' ? (
              <>
                {/* CS50 PAGE 1 */}
                <article className="relative flex min-h-[70vh] flex-col justify-between border border-[#D4D3CC] bg-paper p-6 text-ink sm:p-9">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#55555C]">
                      <span>PAGE 01 — OVERVIEW</span>
                      <span>{project.status}</span>
                    </div>
                    <h3 className="mt-7 font-sans text-[clamp(1.8rem,3vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
                      {cs50Details.courseTitle}
                    </h3>
                    <p className="mt-3 font-serif text-xl italic leading-snug text-[#33333A] sm:text-2xl">
                      {cs50Details.subtitle}
                    </p>
                    <p className="mt-5 font-sans text-[15px] font-medium text-ink">{cs50Details.lead}</p>
                    <p className="mt-4 text-[14.5px] leading-[1.75] text-[#33333A]">{cs50Details.story}</p>

                    <div className="mt-8 border-t border-[#D4D3CC] pt-6">
                      <h4 className="font-sans text-base font-semibold text-ink">{cs50Details.canBuildTitle}</h4>
                      <ul className="mt-4 grid grid-cols-1 gap-x-5 sm:grid-cols-2">
                        {cs50Details.capabilities.map((item, i) => (
                          <li key={item} className="flex items-baseline gap-2 border-b border-[#E3E2DC] py-2 text-[13px] font-medium">
                            <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-5 text-[14px] leading-[1.7] text-[#45454D]">{cs50Details.useNote}</p>
                  </div>

                  <PageFooter number="01" projectLabel={project.title} />
                </article>

                {/* CS50 PAGE 2 */}
                <article className="relative flex min-h-[70vh] flex-col justify-between border border-[#D4D3CC] bg-paper p-6 text-ink sm:p-9">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#55555C]">
                      <span>PAGE 02 — CERTIFICATE &amp; EVIDENCE</span>
                      <span>CS50P</span>
                    </div>

                    <figure className="mt-6 border border-[#D4D3CC] bg-white p-2">
                      <img
                        src={certCs50Img}
                        alt={cs50Details.certAlt}
                        loading="lazy"
                        decoding="async"
                        width={1100}
                        height={847}
                        className="block w-full object-contain"
                      />
                    </figure>

                    <dl className="mt-6 divide-y divide-[#DEDDD6] border-y border-[#D4D3CC] text-[12.5px]">
                      <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-3">
                        <dt className="font-mono text-[11px] text-[#66666E]">Issuer</dt>
                        <dd className="sm:col-span-2 font-medium">{cs50Details.issuer}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-3">
                        <dt className="font-mono text-[11px] text-[#66666E]">{cs50Details.verificationLabel}</dt>
                        <dd className="break-all font-mono text-[11px] text-ink sm:col-span-2">{cs50Details.verificationId}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-3">
                        <dt className="font-mono text-[11px] text-[#66666E]">{cs50Details.completionLabel}</dt>
                        <dd className="font-medium sm:col-span-2">{cs50Details.completionDate}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-3">
                        <dt className="font-mono text-[11px] text-[#66666E]">{cs50Details.scopeLabel}</dt>
                        <dd className="leading-snug text-ink sm:col-span-2">{cs50Details.scope}</dd>
                      </div>
                    </dl>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={cs50Details.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 font-sans text-xs font-semibold text-paper hover:bg-black"
                      >
                        {cs50Details.verifyLabel} <span aria-hidden="true">↗</span>
                      </a>
                      <a
                        href={identity.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-ink px-4 py-2.5 font-sans text-xs font-semibold text-ink hover:bg-ink hover:text-paper"
                      >
                        {cs50Details.githubLabel} <span aria-hidden="true">↗</span>
                      </a>
                    </div>

                    {/* Final project video walkthrough */}
                    <div className="mt-7 border border-[#D4D3CC] bg-white p-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#55555C]">
                        {cs50Details.videoTitle}
                      </div>
                      <a
                        href={cs50Details.youtubeWatch}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-3 flex items-center gap-4"
                      >
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-colors group-hover:bg-accent">
                          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                            <path d="M4 2.5L13 8L4 13.5V2.5Z" fill="currentColor" />
                          </svg>
                        </span>
                        <span>
                          <span className="block font-sans text-sm font-semibold text-ink group-hover:underline">
                            Watch video walkthrough on YouTube
                          </span>
                          <span className="mt-0.5 block font-mono text-[11px] text-[#66666E]">
                            CS50P Final Project · Video ID p3opb0EcqPY
                          </span>
                        </span>
                      </a>
                      <p className="mt-4 text-[12.5px] leading-relaxed text-[#45454D]">{cs50Details.codeNote}</p>
                    </div>
                  </div>

                  <PageFooter number="02" url={project.url!} linkLabel="Open published project page" />
                </article>
              </>
            ) : (
              <>
                {/* ELEMENTS PAGE 1 */}
                <article className="relative flex min-h-[70vh] flex-col justify-between border border-[#D4D3CC] bg-paper p-6 text-ink sm:p-9">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#55555C]">
                      <span>PAGE 01 — CREDENTIAL</span>
                      <span>{project.status}</span>
                    </div>
                    <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      {elementsDetails.issuerLine}
                    </p>
                    <h3 className="mt-3 font-sans text-[clamp(1.7rem,2.6vw,2.35rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
                      {elementsDetails.detailTitle}
                    </h3>
                    <p className="mt-4 text-[14px] leading-[1.7] text-[#33333A]">{elementsDetails.lead}</p>
                    <p className="mt-3 text-[14px] leading-[1.7] text-[#33333A]">{project.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((t) => (
                        <span key={t} className="border border-[#D2D1CA] bg-white px-2.5 py-1 font-mono text-[10px] text-ink">
                          {t}
                        </span>
                      ))}
                    </div>

                    <figure className="mt-6 border border-[#D4D3CC] bg-white p-2">
                      <img
                        src={certAiImg}
                        alt={elementsDetails.certAlt}
                        loading="lazy"
                        decoding="async"
                        width={1100}
                        height={781}
                        className="block w-full object-contain"
                      />
                    </figure>

                    <dl className="mt-5 divide-y divide-[#DEDDD6] border-y border-[#D4D3CC] text-[12.5px]">
                      <div className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-3">
                        <dt className="font-mono text-[11px] text-[#66666E]">Issuer</dt>
                        <dd className="font-medium sm:col-span-2">{elementsDetails.issuer}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-3">
                        <dt className="font-mono text-[11px] text-[#66666E]">Verification ID</dt>
                        <dd className="font-mono text-[11px] sm:col-span-2">{elementsDetails.verificationId}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-3">
                        <dt className="font-mono text-[11px] text-[#66666E]">Completion Date</dt>
                        <dd className="font-medium sm:col-span-2">{elementsDetails.completionDate}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-3">
                        <dt className="font-mono text-[11px] text-[#66666E]">Course Scope</dt>
                        <dd className="font-medium sm:col-span-2">{elementsDetails.scope}</dd>
                      </div>
                    </dl>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={elementsDetails.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 font-sans text-xs font-semibold text-paper hover:bg-black"
                      >
                        {elementsDetails.verifyLabel} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>

                  <PageFooter number="01" url={project.url!} linkLabel="Open published project page" />
                </article>

                {/* ELEMENTS PAGE 2 — All 6 chapters verbatim */}
                <article className="relative flex min-h-[70vh] flex-col justify-between border border-[#D4D3CC] bg-paper p-6 text-ink sm:p-9">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#55555C]">
                      <span>PAGE 02 — ANALYTICAL REFLECTIONS</span>
                      <span>06 CHAPTERS</span>
                    </div>
                    <h3 className="mt-5 font-sans text-[clamp(1.6rem,2.4vw,2.2rem)] font-semibold tracking-[-0.03em]">
                      {elementsDetails.analysisTitle}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-[13px] leading-relaxed text-[#4A4A52]">{elementsDetails.analysisIntro}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenChapters(allOpen ? [] : elementsDetails.chapters.map((_, i) => i))
                      }
                      className="mt-4 border border-[#BDBCB5] bg-white px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-ink"
                    >
                      {allOpen ? 'Collapse all chapters' : 'Expand all 6 chapters'}
                    </button>

                    <div className="mt-5 border-t border-[#D4D3CC]">
                      {elementsDetails.chapters.map((ch, i) => {
                        const isOpen = openChapters.includes(i);
                        const btnId = `ch-btn-${ch.number}`;
                        const panelId = `ch-panel-${ch.number}`;
                        return (
                          <div key={ch.number} className="border-b border-[#D4D3CC]">
                            <h4>
                              <button
                                type="button"
                                id={btnId}
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => toggleChapter(i)}
                                className="flex w-full items-start justify-between gap-4 py-4 text-left"
                              >
                                <span className="flex items-baseline gap-3">
                                  <span className="font-mono text-xs font-medium text-accent">{ch.number}</span>
                                  <span className="font-sans text-[15.5px] font-semibold leading-snug text-ink">
                                    {ch.title}
                                  </span>
                                </span>
                                <span className="mt-0.5 font-mono text-base text-ink" aria-hidden="true">
                                  {isOpen ? '−' : '+'}
                                </span>
                              </button>
                            </h4>
                            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen} className="pb-5 pl-7">
                              <p className="text-xs leading-relaxed text-[#55555E]">
                                <span className="font-mono text-[10px] uppercase tracking-wider text-[#66666E]">
                                  Core Concepts:{' '}
                                </span>
                                {ch.concepts}
                              </p>
                              <div className="mt-4 space-y-4">
                                {ch.notes.map((note) => (
                                  <blockquote
                                    key={note.label}
                                    className="border-l-2 border-accent bg-white px-4 py-3"
                                  >
                                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                                      {note.label}
                                    </p>
                                    <p className="mt-2 text-[13.5px] leading-[1.68] text-[#242429]">“{note.quote}”</p>
                                  </blockquote>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <PageFooter number="02" url={project.url!} linkLabel="Open published project page" />
                </article>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PageFooter({
  number,
  url,
  linkLabel,
  projectLabel,
}: {
  number: string;
  url?: string | null;
  linkLabel?: string;
  projectLabel?: string;
}) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4D3CC] pt-4 font-mono text-[10px] tracking-wider text-[#66666E]">
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-accent underline-offset-4 hover:text-accent"
        >
          {linkLabel} ↗
        </a>
      ) : (
        <span className="uppercase">{projectLabel || 'AMIRALI ZAREI'}</span>
      )}
      <span>PAGE {number}</span>
    </div>
  );
}
