import { useState } from 'react';
import { skills } from '../data/portfolio';
import { Reveal, WordReveal } from './Motion';

/**
 * Skills — structured typographic console.
 * Zero percentages, zero progress bars. All items and qualifiers always visible.
 */
export function Skills() {
  const [hovered, setHovered] = useState<string | null>(null);

  const groupSpans = ['lg:col-span-5', 'lg:col-span-4', 'lg:col-span-3'];
  const prefixes = ['T', 'C', 'L'];

  return (
    <section
      id="skills"
      className="section-anchor relative bg-ink text-paper"
      aria-labelledby="skills-heading"
    >
      <div className="shell py-24 sm:py-32 lg:py-36">
        <Reveal className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <span>04 / Skills</span>
          <span>3 Categories · 10 Entries</span>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <h2
            id="skills-heading"
            className="lg:col-span-8 font-sans text-[clamp(2.8rem,7.4vw,6.6rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-paper"
          >
            <WordReveal
              words={[
                { text: 'Skills' },
                { text: '&' },
                { text: 'Strengths', className: 'font-serif font-normal italic tracking-normal' },
              ]}
              step={80}
              duration={850}
            />
          </h2>
          <p className="font-mono text-xs leading-relaxed text-muted lg:col-span-4">
            Python · Mathematical Modeling · Systems Optimization
          </p>
        </div>

        {/* Continuous hairline matrix grid — not generic rounded cards */}
        <div className="mt-16 grid grid-cols-1 border border-rule lg:grid-cols-12 lg:gap-0">
          {skills.map((group, gi) => (
            <Reveal
              key={group.title}
              delay={gi * 90}
              className={`${groupSpans[gi]} border-b border-rule last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0 ${
                gi > 0 ? 'border-t lg:border-t-0' : ''
              }`}
            >
              <div className="flex h-full flex-col bg-ink">
                <div className="flex items-center justify-between border-b border-rule bg-surface px-6 py-5">
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-paper">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[11px] text-accent">0{gi + 1}</span>
                </div>

                <ul className="flex flex-1 flex-col">
                  {group.items.map((item, ii) => {
                    const key = `${gi}-${ii}`;
                    const isHot = hovered === key;
                    const idxLabel = `${prefixes[gi]}${String(ii + 1).padStart(2, '0')}`;
                    return (
                      <li
                        key={item}
                        onMouseEnter={() => setHovered(key)}
                        onMouseLeave={() => setHovered(null)}
                        className={`group relative flex items-baseline justify-between gap-4 border-b border-rule/80 px-6 py-5 transition-colors duration-300 last:border-b-0 ${
                          isHot ? 'bg-[#16161C]' : 'bg-transparent'
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className={`font-mono text-[11px] transition-colors ${isHot ? 'text-accent' : 'text-muted'}`}>
                            {idxLabel}
                          </span>
                          <span className="font-sans text-[17px] font-medium leading-snug text-paper sm:text-[19px]">
                            {item}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`shrink-0 font-mono text-sm leading-none transition-all duration-300 ${
                            isHot ? 'rotate-90 text-accent' : 'text-[#4C4C58]'
                          }`}
                        >
                          +
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Interactive geometric connection map (decorative mirror of hovered row) */}
        <Reveal className="mt-12 border border-rule bg-surface/60 px-6 py-6 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <span>System Map — Categories &amp; Entries</span>
            <span className="text-paper">{hovered ? 'Selected node connected' : 'Hover a row above'}</span>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-6" aria-hidden="true">
            {skills.map((g, gi) => (
              <div key={g.title} className="border-t border-rule pt-3">
                <div className="font-sans text-xs font-semibold text-paper">{g.title}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((it, ii) => {
                    const on = hovered === `${gi}-${ii}`;
                    return (
                      <span
                        key={it}
                        className={`h-2.5 w-2.5 transition-transform duration-300 ${
                          on ? 'scale-125 bg-accent' : 'bg-[#3A3A46]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
