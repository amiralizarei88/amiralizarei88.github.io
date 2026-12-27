import { useState } from 'react';
import { identity, aboutSegments, aboutParts } from '../data/portfolio';
import { Reveal, WordReveal } from './Motion';

const nodeLabels = [
  { short: 'Components', tag: '01', phrase: aboutParts.phrases[0] },
  { short: 'Logic', tag: '02', phrase: aboutParts.phrases[1] },
  { short: 'Solution', tag: '03', phrase: aboutParts.phrases[2] },
];

export function About() {
  const [activeNode, setActiveNode] = useState<number | null>(null);

  return (
    <section
      id="about"
      className="section-anchor relative bg-paper text-ink"
      aria-labelledby="about-heading"
    >
      <div className="shell py-24 sm:py-32 lg:py-40">
        {/* Chapter meta */}
        <Reveal className="flex items-center justify-between border-t border-[#CFCFC8] pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#4F4F56]">
          <span>{identity.aboutLabel}</span>
          <span className="hidden sm:inline">Fig. 01 — Decomposition Diagram</span>
        </Reveal>

        {/* Oversized editorial headline */}
        <h2
          id="about-heading"
          className="mt-10 font-sans text-[clamp(3rem,9.4vw,8.8rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-ink sm:mt-14"
        >
          <span className="block">
            <WordReveal words={[{ text: 'A' }, { text: 'structured,' }]} step={70} duration={900} />
          </span>
          <span className="mt-1 block">
            <WordReveal
              words={[
                { text: 'analytical', className: 'serif-word text-[1.12em]' },
                { text: 'mind', className: 'serif-word text-[1.12em]' },
              ]}
              baseDelay={140}
              step={80}
              duration={950}
            />
            <span
              className="ml-3 inline-block h-[0.14em] w-[0.14em] bg-accent align-baseline"
              aria-hidden="true"
            />
          </span>
        </h2>

        {/* Asymmetric editorial body */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          {/* Left: interactive decomposition diagram */}
          <div className="lg:col-span-4">
            <Reveal className="border border-[#D4D3CD] bg-[#FAF9F6] p-6 sm:p-7 lg:sticky lg:top-28">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#5A5A62]">
                <span>METHOD / APPROACH</span>
                <span className="text-accent">ACTIVE</span>
              </div>

              {/* SVG system map (decorative mirror of accessible buttons below) */}
              <svg
                viewBox="0 0 300 268"
                className="mt-4 h-auto w-full"
                aria-hidden="true"
                focusable="false"
              >
                {/* Root problem block */}
                <rect
                  x="60"
                  y="12"
                  width="180"
                  height="38"
                  fill={activeNode === null ? '#0B0B0D' : '#FFFFFF'}
                  stroke="#0B0B0D"
                  strokeWidth="1.5"
                />
                <text
                  x="150"
                  y="36"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="12"
                  letterSpacing="1.8"
                  fill={activeNode === null ? '#F3F3F0' : '#0B0B0D'}
                >
                  PHYSICS MINDSET
                </text>

                {/* Trunk & branches */}
                <path d="M150 50 L150 76 L52 76 L52 96" fill="none" stroke="#0B0B0D" strokeWidth="1.4" />
                <path d="M150 50 L150 76 L248 76 L248 96" fill="none" stroke="#0B0B0D" strokeWidth="1.4" />
                <path d="M150 50 L150 96" fill="none" stroke="#0B0B0D" strokeWidth="1.4" />

                {/* 3 nodes */}
                {nodeLabels.map((n, i) => {
                  const xs = [52, 150, 248];
                  const x = xs[i];
                  const isActive = activeNode === i;
                  return (
                    <g
                      key={n.tag}
                      style={{
                        transition: 'transform .35s ease',
                        transform: isActive ? `translate(${x * 0.0}px, -4px)` : undefined,
                      }}
                    >
                      <rect
                        x={x - 40}
                        y="96"
                        width="80"
                        height="76"
                        fill={isActive ? '#4D7CFE' : '#FFFFFF'}
                        stroke="#0B0B0D"
                        strokeWidth="1.5"
                      />
                      <text
                        x={x}
                        y="122"
                        textAnchor="middle"
                        fontFamily="IBM Plex Mono, monospace"
                        fontSize="11"
                        fill={isActive ? '#FFFFFF' : '#55555D'}
                      >
                        {n.tag}
                      </text>
                      <text
                        x={x}
                        y="150"
                        textAnchor="middle"
                        fontFamily="Inter Tight, sans-serif"
                        fontWeight="600"
                        fontSize={n.short.length > 8 ? '11' : '13'}
                        fill={isActive ? '#FFFFFF' : '#0B0B0D'}
                      >
                        {n.short}
                      </text>

                      {/* Connector to bottom summary line */}
                      <path
                        d={`M${x} 172 L${x} 204`}
                        stroke={isActive ? '#4D7CFE' : '#0B0B0D'}
                        strokeWidth={isActive ? 2.4 : 1.3}
                      />
                    </g>
                  );
                })}

                <line x1="52" y1="204" x2="248" y2="204" stroke="#0B0B0D" strokeWidth="1.4" />
                <line x1="150" y1="204" x2="150" y2="224" stroke="#0B0B0D" strokeWidth="1.4" />
                <rect x="36" y="224" width="228" height="32" fill="#0B0B0D" />
                <text
                  x="150"
                  y="245"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="11"
                  letterSpacing="1.5"
                  fill="#F3F3F0"
                >
                  CLEAN SOLUTION
                </text>
              </svg>

              {/* Accessible interactive buttons */}
              <div className="mt-5 grid grid-cols-2 gap-2" role="group" aria-label="Highlight phrases in biography">
                <button
                  type="button"
                  aria-pressed={activeNode === null}
                  onClick={() => setActiveNode(null)}
                  className={`col-span-2 border px-3 py-2.5 font-mono text-[11px] tracking-wider transition-colors ${
                    activeNode === null
                      ? 'border-ink bg-ink text-paper'
                      : 'border-[#D4D3CD] bg-white text-ink hover:border-ink'
                  }`}
                >
                  Full Biography
                </button>
                {nodeLabels.map((n, i) => {
                  const on = activeNode === i;
                  return (
                    <button
                      key={n.tag}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActiveNode(on ? null : i)}
                      className={`border px-2 py-2.5 text-left font-sans text-xs font-medium transition-all ${
                        on
                          ? 'border-accent bg-accent text-white'
                          : 'border-[#D4D3CD] bg-white text-ink hover:border-ink'
                      } ${i === 2 ? 'col-span-2' : ''}`}
                    >
                      <span className="mr-1.5 font-mono text-[10px] opacity-80">{n.tag}</span>
                      {n.short}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Right: verbatim biography with phrase-linked highlighters */}
          <div className="lg:col-span-8">
            <Reveal delay={100}>
              <p className="font-sans text-[clamp(1.35rem,2.35vw,2.2rem)] font-medium leading-[1.46] tracking-[-0.025em] text-ink">
                {aboutSegments.map((seg, i) => {
                  if (seg.node === undefined) {
                    return <span key={i}>{seg.text}</span>;
                  }
                  const active = activeNode === seg.node;
                  return (
                    <span
                      key={i}
                      className="transition-[box-shadow,background-color] duration-400 rounded-[2px]"
                      style={{
                        boxDecorationBreak: 'clone',
                        WebkitBoxDecorationBreak: 'clone',
                        boxShadow: active
                          ? 'inset 0 -0.42em 0 rgba(77,124,254,0.32)'
                          : 'inset 0 -0.42em 0 rgba(77,124,254,0)',
                      }}
                    >
                      {seg.text}
                    </span>
                  );
                })}
              </p>
            </Reveal>

            <Reveal delay={180} className="mt-14 grid grid-cols-1 gap-6 border-t border-[#D4D3CD] pt-8 sm:grid-cols-3">
              {[
                ['01', 'Break it down', 'Components'],
                ['02', 'Understand logic', 'Underlying structure'],
                ['03', 'Build cleanly', 'Iterative solutions'],
              ].map(([num, t, sub]) => (
                <div key={num} className="group">
                  <div className="font-mono text-xs text-accent">{num}</div>
                  <div className="mt-2 font-sans text-base font-semibold text-ink">{t}</div>
                  <div className="mt-1 font-mono text-xs text-[#66666D]">{sub}</div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
