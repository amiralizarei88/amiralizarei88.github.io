import { useCallback, useRef } from 'react';
import { essayIntroParagraphs, type EssayItem } from '../data/portfolio';
import { useDialogFocus } from '../hooks/useDialogFocus';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function EssayReader({
  essay,
  otherEssay,
  onSelectOther,
  onClose,
}: {
  essay: EssayItem;
  otherEssay: EssayItem;
  onSelectOther: (essay: EssayItem) => void;
  onClose: () => void;
}) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const close = useCallback(() => onClose(), [onClose]);

  useDialogFocus(boxRef, true, close);

  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el || !progressRef.current) return;
    const max = el.scrollHeight - el.clientHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0;
    progressRef.current.style.transform = `scaleX(${p})`;
  };

  const jumpTo = (id: string) => {
    const target = scrollerRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
    target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const intro = essayIntroParagraphs[essay.id] || [essay.excerpt];

  return (
    <div className="fixed inset-0 z-[180] bg-ink/80 backdrop-blur-md">
      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="essay-reader-title"
        className={`relative flex h-full w-full flex-col bg-paper text-ink ${reduced ? '' : 'reader-enter'}`}
      >
        {/* Reading progress bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[3px] bg-transparent">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-accent will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        <div
          ref={scrollerRef}
          onScroll={onScroll}
          className="h-full overflow-y-auto overscroll-contain"
        >
          <header className="sticky top-0 z-20 border-b border-[#D6D5CF] bg-paper/95 backdrop-blur">
            <div className="shell flex flex-wrap items-center justify-between gap-3 py-3.5">
              <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.16em] text-[#55555D]">
                <span className="text-accent">WRITING {essay.number}</span>
                <span className="hidden sm:inline">{essay.category}</span>
              </div>
              <div className="flex items-center gap-3 sm:gap-5">
                <a
                  href={essay.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden font-sans text-xs font-medium text-ink underline decoration-accent underline-offset-4 hover:text-accent sm:inline-block"
                >
                  Original article ↗
                </a>
                <button
                  type="button"
                  onClick={close}
                  data-autofocus
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-full bg-ink px-4 py-1.5 font-mono text-xs text-paper transition-colors hover:bg-accent"
                >
                  Close <span aria-hidden="true">✕</span>
                </button>
              </div>
            </div>
          </header>

          <div className="shell grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:py-20">
            {/* Sticky section index on desktop */}
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#77777E]">Contents</p>
                <ol className="mt-4 space-y-2.5 border-t border-[#D6D5CF] pt-4">
                  {essay.sections.map((s) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => jumpTo(s.id)}
                        className="flex w-full items-baseline gap-2 text-left font-sans text-[12.5px] leading-snug text-[#4B4B52] transition-colors hover:text-accent"
                      >
                        <span className="font-mono text-[10px] text-accent">{s.number}</span>
                        <span>{s.title}</span>
                      </button>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 hidden border-t border-[#D6D5CF] pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E76] lg:block">
                  <p>{essay.category}</p>
                  <p className="mt-2 text-accent">{essay.status}</p>
                </div>
              </div>
            </aside>

            {/* Article body */}
            <article className="max-w-[74ch] lg:col-span-9">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#55555D]">
                <span className="text-accent">{essay.topic}</span>
                <span aria-hidden="true">·</span>
                <span>{essay.status}</span>
              </div>

              <h2
                id="essay-reader-title"
                className="mt-5 font-sans text-[clamp(2rem,4.4vw,4rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink"
              >
                {essay.title}
              </h2>

              {essay.subtitle && (
                <p className="mt-5 font-serif text-[clamp(1.25rem,2.2vw,1.75rem)] italic leading-snug text-[#3A3A42]">
                  {essay.subtitle}
                </p>
              )}

              <div className="mt-6 flex items-center gap-3 border-y border-[#D6D5CF] py-4 font-mono text-xs text-[#4E4E56]">
                <span>{essay.author}</span>
              </div>

              <div className="mt-10 space-y-6">
                {intro.map((p, i) => (
                  <p
                    key={i}
                    className={`leading-[1.85] ${
                      i === 0
                        ? 'font-sans text-[19px] font-medium tracking-[-0.015em] text-ink sm:text-[21px]'
                        : 'text-[16.5px] text-[#2D2D34]'
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </div>

              {essay.sections.map((s) => (
                <section key={s.id} id={s.id} className="mt-16 scroll-mt-28">
                  <div className="flex items-baseline gap-4 border-t border-[#D6D5CF] pt-6">
                    <span className="font-mono text-sm text-accent">{s.number}</span>
                    <h3 className="font-sans text-[clamp(1.35rem,2.4vw,1.9rem)] font-semibold leading-snug tracking-[-0.025em] text-ink">
                      {s.title}
                    </h3>
                  </div>

                  {s.formula && (
                    <div className="my-7 overflow-x-auto border-l-2 border-accent bg-[#ECEBE4] px-5 py-5 font-mono text-[clamp(13px,1.8vw,17px)] leading-relaxed text-ink">
                      {s.formula}
                    </div>
                  )}

                  <div className="mt-5 space-y-5 text-[16px] leading-[1.85] text-[#2C2C33]">
                    {s.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  {s.bullets && s.bullets.length > 0 && (
                    <ul className="mt-5 space-y-4 pl-5 text-[16px] leading-[1.8] text-[#2C2C33] [list-style-type:square] marker:text-accent">
                      {s.bullets.map((b, i) => (
                        <li key={i} className="pl-1">
                          {b.lead && <strong className="font-semibold text-ink">{b.lead} </strong>}
                          {b.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Conclusion bookend */}
              <section className="mt-20 bg-ink p-7 text-paper sm:p-10" aria-label="Conclusion">
                <p className="font-mono text-xs tracking-[0.2em] text-accent">— Conclusion</p>
                <p className="mt-5 font-serif text-[clamp(1.4rem,2.5vw,2rem)] italic leading-[1.5] text-paper">
                  {essay.conclusion}
                </p>
              </section>

              <footer className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-[#D6D5CF] py-10">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6E76]">Next in Writing</p>
                  <button
                    type="button"
                    onClick={() => onSelectOther(otherEssay)}
                    className="mt-2 max-w-[46ch] text-left font-sans text-lg font-semibold leading-snug text-ink hover:text-accent hover:underline"
                  >
                    {otherEssay.title}
                  </button>
                </div>
                <a
                  href={essay.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-sans text-xs font-semibold text-paper hover:bg-accent"
                >
                  View published article ↗
                </a>
              </footer>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
