import { essays, writing, type EssayItem } from '../data/portfolio';
import { Reveal } from './Motion';

function DiagramMotif({ variant }: { variant: 'circuits' | 'ai' }) {
  if (variant === 'circuits') {
    return (
      <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
        <rect width="280" height="200" fill="#F5F4EF" />
        {/* Circuit frame */}
        <path d="M36 40 H244 V160 H36 Z" fill="none" stroke="#0B0B0D" strokeWidth="1.8" />
        {/* Battery symbol left */}
        <line x1="30" y1="92" x2="42" y2="92" stroke="#F5F4EF" strokeWidth="6" />
        <line x1="32" y1="84" x2="32" y2="116" stroke="#0B0B0D" strokeWidth="2.5" />
        <line x1="40" y1="90" x2="40" y2="110" stroke="#0B0B0D" strokeWidth="2" />
        <text x="16" y="132" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#555">ΔV</text>

        {/* 3 parallel branches */}
        {[0, 1, 2].map((i) => {
          const y = 74 + i * 28;
          return (
            <g key={i}>
              <line x1="68" y1={y} x2="108" y2={y} stroke="#0B0B0D" strokeWidth="1.6" />
              <rect x="108" y={y - 7} width="28" height="14" fill="#F5F4EF" stroke="#0B0B0D" strokeWidth="1.6" />
              <line x1="136" y1={y} x2="182" y2={y} stroke="#0B0B0D" strokeWidth="1.6" />
              <circle cx="196" cy={y} r="9" fill="#F5F4EF" stroke="#0B0B0D" strokeWidth="1.6" />
              <line x1="205" y1={y} x2="216" y2={y} stroke="#0B0B0D" strokeWidth="1.6" />
              {/* Flowing current dash overlay on hover */}
              <line
                x1="68"
                y1={y}
                x2="216"
                y2={y}
                stroke="#4D7CFE"
                strokeWidth="2.4"
                strokeDasharray="6 14"
                className="wire-flow"
              />
            </g>
          );
        })}
        <line x1="68" y1="60" x2="68" y2="140" stroke="#0B0B0D" strokeWidth="1.6" />
        <line x1="216" y1="60" x2="216" y2="140" stroke="#0B0B0D" strokeWidth="1.6" />
        <line x1="68" y1="60" x2="212" y2="60" stroke="#0B0B0D" strokeOpacity="0" />

        <text x="196" y="186" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#0B0B0D" textAnchor="end">
          V = IR
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <rect width="280" height="200" fill="#F5F4EF" />
      <g className="venn-group" style={{ transition: 'transform .8s cubic-bezier(.2,.8,.2,1)' }}>
        <circle
          cx="112"
          cy="82"
          r="48"
          fill="rgba(77,124,254,0.07)"
          stroke="#0B0B0D"
          strokeWidth="1.5"
          className="venn-c1"
        />
        <circle
          cx="168"
          cy="82"
          r="48"
          fill="rgba(77,124,254,0.07)"
          stroke="#0B0B0D"
          strokeWidth="1.5"
          className="venn-c2"
        />
        <circle
          cx="140"
          cy="126"
          r="48"
          fill="rgba(77,124,254,0.07)"
          stroke="#0B0B0D"
          strokeWidth="1.5"
          className="venn-c3"
        />
        <circle cx="140" cy="100" r="7" fill="#4D7CFE" />
      </g>
      <text x="80" y="46" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#242429">SYSTEMS</text>
      <text x="166" y="46" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#242429">AI / PY</text>
      <text x="106" y="188" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#242429">LEADERSHIP</text>
    </svg>
  );
}

export function Writing({ onReadEssay }: { onReadEssay: (essay: EssayItem) => void }) {
  return (
    <section
      id="writing"
      className="section-anchor relative bg-paper text-ink"
      aria-labelledby="writing-heading"
    >
      <div className="shell py-24 sm:py-32 lg:py-36">
        <Reveal className="flex items-center justify-between border-t border-[#CFCFC8] pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#55555D]">
          <span>{writing.label}</span>
          <span>By Amirali Zarei</span>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <h2
            id="writing-heading"
            className="lg:col-span-8 font-sans text-[clamp(2.8rem,7.2vw,6.4rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink"
          >
            Analytical{' '}
            <span className="font-serif font-normal italic tracking-[-0.01em]">Essays</span>
          </h2>
          <p className="text-[15px] leading-relaxed text-[#4B4B53] lg:col-span-4">{writing.intro}</p>
        </div>

        <div className="mt-16 border-b border-[#CFCEC7] lg:mt-20">
          {essays.map((essay, i) => (
            <Reveal key={essay.id} delay={i * 80}>
              <article className="essay-row group border-t border-[#CFCEC7] py-12 transition-colors duration-500 hover:bg-[#ECEBE5] lg:py-16">
                <div className="grid grid-cols-1 gap-10 px-1 sm:px-4 lg:grid-cols-12 lg:gap-8">
                  {/* Index & publication metadata */}
                  <div className="lg:col-span-3">
                    <div className="font-serif text-6xl italic leading-none text-[#2D2D33] transition-colors duration-300 group-hover:text-accent sm:text-7xl">
                      {essay.number}
                    </div>
                    <dl className="mt-8 space-y-4 font-mono text-xs">
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-[#7A7A82]">Status</dt>
                        <dd className="mt-1.5">
                          <span className="inline-flex items-center gap-2 border border-[#C8C7C0] bg-white px-2.5 py-1 text-[11px] text-ink">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                            {essay.status}
                          </span>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-[#7A7A82]">Category</dt>
                        <dd className="mt-1 font-sans text-sm font-medium text-ink">{essay.category}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-[#7A7A82]">Topic</dt>
                        <dd className="mt-1 font-sans text-xs leading-snug text-[#4B4B53]">{essay.topic}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.16em] text-[#7A7A82]">Author</dt>
                        <dd className="mt-1 font-sans text-xs text-ink">{essay.author}</dd>
                      </div>
                    </dl>
                  </div>

                  {/* Headline, excerpt and actions */}
                  <div className="lg:col-span-6">
                    <h3 className="font-sans text-[clamp(1.85rem,3.3vw,3.3rem)] font-semibold leading-[1.07] tracking-[-0.035em] text-ink transition-transform duration-500 ease-out group-hover:translate-x-1.5">
                      {essay.title}
                    </h3>
                    {essay.subtitle && (
                      <p className="mt-4 font-serif text-lg italic leading-snug text-[#3E3E46]">{essay.subtitle}</p>
                    )}
                    <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7A7A82]">Excerpt</p>
                    <p className="mt-2 text-[15px] leading-[1.8] text-[#3B3B42]">{essay.excerpt}</p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onReadEssay(essay)}
                        className="group/btn inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 font-sans text-sm font-semibold text-paper transition-colors duration-300 hover:bg-accent"
                      >
                        Read essay
                        <span className="font-mono text-xs transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden="true">
                          →
                        </span>
                      </button>

                      <a
                        href={essay.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-b border-[#B9B8B1] px-1 py-2 font-sans text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        Read Article on site
                        <span className="font-mono text-xs text-accent" aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>

                  {/* Geometric illustration panel */}
                  <div className="lg:col-span-3">
                    <div className="border border-[#D2D1CA] bg-[#F5F4EF] p-3 transition-transform duration-500 group-hover:-translate-y-1">
                      <div className="aspect-[280/200] w-full">
                        <DiagramMotif variant={i === 0 ? 'circuits' : 'ai'} />
                      </div>
                      <div className="mt-2 flex items-center justify-between px-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#6E6E76]">
                        <span>Diagram {essay.number}</span>
                        <span>{essay.status}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
