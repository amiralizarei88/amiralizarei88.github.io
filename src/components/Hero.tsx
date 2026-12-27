import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { identity } from '../data/portfolio';
import portraitUrl from '../assets/img/profile.jpg';
import { Monogram } from './Logo';
import { WordReveal, Magnetic } from './Motion';
import { anchorClick } from '../utils/scroll';
import { useReducedMotion } from '../hooks/useReducedMotion';

const formulaPositions = [
  'f-pos-0',
  'f-pos-1',
  'f-pos-2',
  'f-pos-3',
  'f-pos-4',
  'f-pos-5',
];

const heroIntroCopy = "I’m passionate about computer science, AI, and software that turns ideas into practical intelligent tools. I enjoy learning independently and solving problems analytically, and I value teamwork, creativity, and continuous learning.";

export function Hero({ active, instant = false }: { active: boolean; instant?: boolean }) {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgMarkRef = useRef<HTMLDivElement | null>(null);
  const tiltCardRef = useRef<HTMLDivElement | null>(null);
  const [formulasOn, setFormulasOn] = useState(false);
  const [lockedFormulas, setLockedFormulas] = useState(false);

  const showFormulas = formulasOn || lockedFormulas;

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => {
      if (!bgMarkRef.current) return;
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        bgMarkRef.current.style.transform = `translate3d(0, ${(y * 0.16).toFixed(1)}px, 0)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  const onHeroPointer = (e: ReactPointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty('--hx', `${(nx * 16).toFixed(1)}px`);
    e.currentTarget.style.setProperty('--hy', `${(ny * 12).toFixed(1)}px`);
  };

  const onTiltMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const el = tiltCardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${(px * 9).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${(-py * 9).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    const el = tiltCardRef.current;
    if (el) {
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--rx', '0deg');
    }
    setFormulasOn(false);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={onHeroPointer}
      className="section-anchor relative flex min-h-[100svh] flex-col justify-between overflow-clip bg-ink pt-[108px] text-paper sm:pt-[118px]"
      aria-label="Introduction — Amirali Zarei"
    >
      {/* Architectural background grid + floating monogram geometry */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg className="h-full w-full opacity-[0.55]" preserveAspectRatio="none">
          <defs>
            <pattern id="hero-grid" width="96" height="96" patternUnits="userSpaceOnUse">
              <path d="M 96 0 L 0 0 0 96" fill="none" stroke="#F3F3F0" strokeOpacity="0.028" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
        <div className="hero-bg-monogram absolute -right-[12%] top-[10%] hidden text-paper lg:block">
          <div ref={bgMarkRef} className="will-change-transform">
          <svg viewBox="0 0 146 116" className="h-[540px] w-[680px]" fill="none">
            <path
              d="M16 108L50.31 8L84.62 108"
              stroke="currentColor"
              strokeOpacity="0.07"
              strokeWidth="0.6"
            />
            <path
              d="M50.31 8L139 8L60 108L139 108"
              stroke="currentColor"
              strokeOpacity="0.07"
              strokeWidth="0.6"
            />
            <path
              d="M31 54L70 54"
              stroke="#4D7CFE"
              strokeOpacity="0.18"
              strokeWidth="0.8"
            />
            <line x1="0" y1="8" x2="146" y2="8" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="3 5" />
            <line x1="0" y1="108" x2="146" y2="108" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="3 5" />
          </svg>
          </div>
        </div>
      </div>

      {/* Main hero grid */}
      <div className="shell relative z-10 my-auto pb-14 pt-4">
        {/* Top meta bar */}
        <div
          className="hero-fade flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-[11px]"
          style={{
            opacity: active ? 1 : 0,
            transition: instant ? 'none' : 'opacity .8s ease .1s',
          }}
        >
          <div className="flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 bg-accent" aria-hidden="true" />
            <span>Portfolio — Python / Systems Thinking</span>
          </div>
          <div className="text-[#D8D8DC]">{identity.gradeLabel}</div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10 lg:pt-4 xl:mt-10">
          {/* Left: monumental type + bio + CTAs */}
          <div className="lg:col-span-8">
            <h1 className="hero-headline font-sans font-semibold uppercase text-paper">
              <span className="block">
                <WordReveal
                  words={[{ text: 'AMIRALI' }]}
                  active={active}
                  baseDelay={instant ? 0 : 120}
                  duration={instant ? 0 : 950}
                />
              </span>
              <span className="block">
                <WordReveal
                  words={[
                    { text: 'ZAREI', className: 'hero-zarei' },
                  ]}
                  active={active}
                  baseDelay={instant ? 0 : 240}
                  duration={instant ? 0 : 950}
                />
              </span>
            </h1>

            <div className="mt-8 grid max-w-[860px] grid-cols-1 gap-7 sm:mt-10 md:grid-cols-12 md:gap-8">
              <div
                className="hero-rise md:col-span-6"
                style={{
                  opacity: active ? 1 : 0,
                  transform: active ? 'translateY(0)' : 'translateY(24px)',
                  transition: instant ? 'none' : 'opacity .85s ease .55s, transform .85s cubic-bezier(.22,1,.36,1) .55s',
                }}
              >
                <p className="font-sans text-[19px] font-medium leading-snug text-[#D9D9DE] sm:text-[21px]">
                  High School Student
                  <span className="block font-serif text-[26px] italic leading-tight text-paper sm:text-[31px]">
                    Exploring Computer Science, AI &amp; Software
                  </span>
                </p>
              </div>

              <div
                className="hero-rise md:col-span-6"
                style={{
                  opacity: active ? 1 : 0,
                  transform: active ? 'translateY(0)' : 'translateY(24px)',
                  transition: instant ? 'none' : 'opacity .85s ease .7s, transform .85s cubic-bezier(.22,1,.36,1) .7s',
                }}
              >
                <p className="max-w-[52ch] text-[15px] leading-[1.75] text-muted sm:text-[16px]">
                  {heroIntroCopy}
                </p>
              </div>
            </div>

            <div
              className="hero-rise mt-9 flex flex-wrap items-center gap-4"
              style={{
                opacity: active ? 1 : 0,
                transform: active ? 'translateY(0)' : 'translateY(20px)',
                transition: instant ? 'none' : 'opacity .8s ease .88s, transform .8s cubic-bezier(.22,1,.36,1) .88s',
              }}
            >
              <Magnetic>
                <a
                  href="#projects"
                  onClick={(e) => anchorClick(e, '#projects', reduced)}
                  className="btn-solid group inline-flex items-center gap-5 rounded-full bg-paper px-7 py-4 font-sans text-sm font-semibold tracking-[0.02em] text-ink"
                >
                  View Projects
                  <span className="arrow-diagonal inline-flex" aria-hidden="true">
                    ↘
                  </span>
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={identity.emailHref}
                  className="btn-ghost group inline-flex items-center gap-4 rounded-full border border-[#3B3B46] bg-transparent px-7 py-4 font-sans text-sm font-medium tracking-[0.02em] text-paper transition-colors duration-300 hover:border-paper hover:bg-[#141418]"
                >
                  Get in Touch
                  <span className="font-mono text-xs text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Right: full-color circular portrait with physics formulas */}
          <div
            className="lg:col-span-4"
            style={{
              opacity: active ? 1 : 0,
              transform: active ? 'translateY(0)' : 'translateY(32px)',
              transition: instant ? 'none' : 'opacity .95s ease .62s, transform .95s cubic-bezier(.22,1,.36,1) .62s',
            }}
          >
            <div className="mx-auto w-full max-w-[330px] sm:max-w-[360px] lg:max-w-[370px]">
              <div
                className="portrait-stage relative p-6 sm:p-7"
                onMouseEnter={() => setFormulasOn(true)}
                onMouseLeave={() => setFormulasOn(false)}
                onFocus={() => setFormulasOn(true)}
                onBlur={() => setFormulasOn(false)}
              >
                <div
                  ref={tiltCardRef}
                  className="portrait-tilt relative aspect-square w-full rounded-full border border-[#3C3C47] bg-surface p-2 shadow-2xl"
                  style={{
                    transform: 'perspective(950px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
                  }}
                  onPointerMove={onTiltMove}
                  onPointerLeave={resetTilt}
                >
                  <button
                    type="button"
                    className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-full bg-surface focus-visible:outline-2 focus-visible:outline-accent"
                    aria-pressed={showFormulas}
                    aria-label="Toggle physics formulas on portrait"
                    onClick={() => setLockedFormulas((v) => !v)}
                  >
                    <img
                      src={portraitUrl}
                      alt="Portrait of Amirali Zarei"
                      width={752}
                      height={857}
                      fetchPriority="high"
                      decoding="async"
                      className={`block h-full w-full rounded-full object-cover transition-transform duration-700 ease-out ${
                        showFormulas ? 'scale-[1.05]' : 'scale-100'
                      }`}
                      style={{ objectPosition: '50% 42%' }}
                    />
                    <span className="pointer-events-none absolute inset-0 rounded-full bg-ink/0 transition-colors duration-500 group-aria-pressed:bg-ink/15" />
                  </button>
                </div>

                {/* Six original formulas floating around the circular frame */}
                <div
                  className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-500 ${
                    showFormulas ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden={!showFormulas}
                >
                  {identity.formulas.map((f, i) => (
                    <span
                      key={f}
                      className={`formula-tag ${formulaPositions[i]} font-mono text-[10px] tracking-wide text-[#DCE6FF] sm:text-[11px]`}
                      style={{
                        transitionDelay: showFormulas ? `${i * 45}ms` : '0ms',
                        transform: showFormulas
                          ? 'translate3d(0,0,0) scale(1)'
                          : `translate3d(${i % 2 === 0 ? '10px' : '-10px'}, 6px, 0) scale(0.92)`,
                        opacity: showFormulas ? 1 : 0,
                      }}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-2 flex items-center justify-center gap-3 font-mono text-[10px] tracking-[0.14em] text-muted">
                <span>{lockedFormulas ? 'FORMULAS ON — TAP TO HIDE' : 'HOVER OR TAP PORTRAIT'}</span>
                <Monogram className="h-4 w-auto text-paper/60" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Professional interests & Hero bottom separator */}
      <div className="shell relative z-10 pb-7">
        <ul
          aria-label="Professional interests"
          className="mb-5 grid grid-cols-2 gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[#D6D6DD] sm:grid-cols-3 sm:text-[11px]"
        >
          {[
            'Computer Science',
            'Artificial Intelligence',
            'Software Development',
            'Self-Directed Learning',
            'Analytical Thinking',
            'Teamwork & Collaboration',
          ].map((interest) => (
            <li key={interest} className="flex items-start gap-2 leading-relaxed">
              <span className="mt-[7px] h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
              {interest}
            </li>
          ))}
        </ul>
        <div
          className="origin-left border-t border-rule pt-4"
          style={{
            transform: active ? 'scaleX(1)' : 'scaleX(0.2)',
            transition: 'transform 1.1s cubic-bezier(.22,1,.36,1) 1s',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <a
              href="#about"
              onClick={(e) => anchorClick(e, '#about', reduced)}
              className="group inline-flex items-center gap-3 py-1 text-[#CFCFD5] transition-colors hover:text-paper"
            >
              <span className="scroll-cue-dot inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Scroll to About
            </a>
            <span>01 — 05</span>
          </div>
        </div>
      </div>
    </section>
  );
}
